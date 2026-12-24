#!/usr/bin/env python3
"""Subtitle-timed video dubbing. Python 3.10+. Run from any directory."""
import argparse
import asyncio
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
import math
import time
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile
import wave

ROOT = Path(__file__).resolve().parent
RATE = 48000
VIDEOS = {"60s": 60, "10min": 600}
VOICES = {"en": "en-US-AriaNeural", "zh": "zh-CN-XiaoxiaoNeural"}
REQUEST_INTERVAL = 8.0
NEXT_REQUEST = 0.0
MAX_ATTEMPTS = 6

STAMP = r"(\d{2,}:\d{2}:\d{2}[,.]\d{3})"

def ms(stamp):
    h, m, s, fraction = map(int, re.split(r"[:,.]", stamp))
    if m > 59 or s > 59:
        raise ValueError(f"Invalid timestamp: {stamp}")
    return ((h * 60 + m) * 60 + s) * 1000 + fraction

def read_srt(path, duration):
    raw = path.read_text(encoding="utf-8-sig").strip()
    segments = []
    last_end = 0
    for block in re.split(r"\n\s*\n", raw):
        lines = block.splitlines()
        if len(lines) < 3 or not lines[0].strip().isdigit():
            raise ValueError(f"Invalid SRT block in {path.name}: {block[:90]}")
        match = re.fullmatch(STAMP + r"\s*-->\s*" + STAMP, lines[1].strip())
        if not match:
            raise ValueError(f"Invalid timing: {lines[1]}")
        start, end = map(ms, match.groups())
        message = re.sub(r"<[^>]+>", "", " ".join(lines[2:])).strip()
        if not message or start < last_end or end <= start or end > duration * 1000:
            raise ValueError(f"Invalid/overlapping cue {lines[0]} in {path.name}")
        segments.append((start, end, message))
        last_end = end
    if not segments:
        raise ValueError(f"No cues in {path}")
    return segments

def ffmpeg():
    local = ROOT / ("ffmpeg.exe" if os.name == "nt" else "ffmpeg")
    if local.is_file():
        return str(local)
    exe = shutil.which("ffmpeg")
    if exe:
        return exe
    import imageio_ffmpeg
    return imageio_ffmpeg.get_ffmpeg_exe()

def run(exe, *args, capture=False):
    p = subprocess.run([exe, "-hide_banner", "-loglevel", "error", "-nostdin",
                        *map(str, args)], stdout=subprocess.PIPE if capture else None,
                       stderr=subprocess.PIPE, timeout=180)
    if p.returncode:
        raise RuntimeError(p.stderr.decode("utf-8", "replace")[-2500:])
    return p.stdout

def pcm(exe, path, tempo=1.0):
    filters = []
    while tempo > 2:
        filters.append("atempo=2")
        tempo /= 2
    if abs(tempo - 1) > 0.0001:
        filters.append(f"atempo={tempo:.7f}")
    args = ["-i", path, "-vn"]
    if filters:
        args += ["-af", ",".join(filters)]
    data = run(exe, *args, "-ar", RATE, "-ac", 1, "-f", "s16le", "pipe:1", capture=True)
    if not data or len(data) % 2 or not any(data):
        raise ValueError(f"No usable audio: {path.name}")
    return data

def retry_after_seconds(exc):
    """HTTP Retry-After may contain seconds or a UTC HTTP date."""
    value = (getattr(exc, "headers", None) or {}).get("Retry-After")
    if not value:
        return 0.0
    try:
        result = float(value)
        return max(0.0, result) if math.isfinite(result) else 0.0
    except (TypeError, ValueError):
        try:
            when = parsedate_to_datetime(value)
            if when.tzinfo is None:
                when = when.replace(tzinfo=timezone.utc)
            return max(0.0, (when - datetime.now(timezone.utc)).total_seconds())
        except (TypeError, ValueError, OverflowError):
            return 0.0

async def synthesize(text, voice, speech_rate, target, exe):
    global NEXT_REQUEST, REQUEST_INTERVAL
    # Keep the V1 cache key unchanged so existing MP3s remain reusable.
    key = hashlib.sha256(json.dumps([voice, speech_rate, text], ensure_ascii=False).encode()).hexdigest()
    target.mkdir(parents=True, exist_ok=True)
    output = target / (key + ".mp3")
    if output.is_file():
        try:
            pcm(exe, output)
            print("  Cache hit (no TTS request)", flush=True)
            return output
        except (ValueError, RuntimeError):
            output.unlink()
    import edge_tts
    temp = output.with_suffix(".partial.mp3")
    for attempt in range(1, MAX_ATTEMPTS + 1):
        delay = max(0.0, NEXT_REQUEST - time.monotonic())
        if delay > 0.25:
            print(f"  Waiting {math.ceil(delay)}s before next online request...", flush=True)
            await asyncio.sleep(delay)
        try:
            await asyncio.wait_for(edge_tts.Communicate(text, voice, rate=speech_rate).save(str(temp)), timeout=90)
            pcm(exe, temp)
            temp.replace(output)
            NEXT_REQUEST = time.monotonic() + REQUEST_INTERVAL
            return output
        except Exception as exc:
            temp.unlink(missing_ok=True)
            status = getattr(exc, "status", None)
            if status == 429:
                # Reduce request rate for the remainder of this run.
                REQUEST_INTERVAL = max(REQUEST_INTERVAL, min(30.0, REQUEST_INTERVAL * 1.5))
                delay = max(30.0 * 2 ** (attempt - 1), retry_after_seconds(exc), REQUEST_INTERVAL)
                if attempt == MAX_ATTEMPTS or delay > 900:
                    raise RuntimeError(
                        "The speech service is still rate-limiting requests (HTTP 429). "
                        "Stop and wait before resuming. All completed cues are cached. "
                        "If Retry-After was supplied, wait at least that long "
                        f"({math.ceil(delay)}s)."
                    ) from None
                print(f"  HTTP 429 (attempt {attempt}/{MAX_ATTEMPTS}); cooling down {math.ceil(delay)}s.", flush=True)
            elif status in (401, 403, 400, 404):
                raise RuntimeError(f"TTS HTTP {status}. Check service availability and voice configuration. Cached cues are retained.") from None
            else:
                delay = max(10.0 * 2 ** (attempt - 1), retry_after_seconds(exc), REQUEST_INTERVAL)
                print(f"  TTS {type(exc).__name__} (attempt {attempt}/{MAX_ATTEMPTS}), retry in {math.ceil(delay)}s.", flush=True)
                if attempt == MAX_ATTEMPTS or delay > 900:
                    raise RuntimeError("TTS still unavailable; pause and resume later. Completed cues are cached.") from None
            NEXT_REQUEST = time.monotonic() + delay
    raise RuntimeError("TTS unavailable; completed cues are cached.")

def fit_clip(exe, path, target_samples):
    data = pcm(exe, path)
    actual = len(data) // 2
    if actual <= target_samples:
        return data, 1.0
    factor = actual / target_samples * 1.025
    for _ in range(6):
        data = pcm(exe, path, factor)
        if len(data) // 2 <= target_samples:
            return data, factor
        factor *= (len(data) // 2) / target_samples * 1.025
    raise RuntimeError(f"Could not fit audio without clipping: {path.name}")

def silence(wav, samples):
    if samples < 0:
        raise ValueError("Overlapping audio")
    while samples:
        n = min(samples, RATE * 10)
        wav.writeframesraw(b"\0" * (2 * n))
        samples -= n

async def dub(exe, language, name, voice, speech_rate, synth=synthesize):
    duration = VIDEOS[name]
    base = f"Nonparametric_{name}"
    video = ROOT / (base + ".mp4")
    subtitle = ROOT / (base + (".zh.srt" if language == "zh" else ".srt"))
    segments = read_srt(subtitle, duration)
    output_dir = ROOT / "TTS_Output"
    output_dir.mkdir(exist_ok=True)
    output = output_dir / f"{base}_{language}.mp4"
    temp_output = output.with_suffix(".partial.mp4")
    cache = ROOT / ".tts_cache"
    print(f"\n{base} | {language} | {voice} | {len(segments)} cues", flush=True)
    # Always rebuild from current subtitles and settings; cached speech avoids repeat requests.
    with tempfile.TemporaryDirectory(prefix="mathace_tts_", dir=output_dir) as tmp:
        wav_path = Path(tmp) / "narration.wav"
        with wave.open(str(wav_path), "wb") as wav:
            wav.setnchannels(1)
            wav.setsampwidth(2)
            wav.setframerate(RATE)
            cursor = 0
            for index, (start, end, message) in enumerate(segments, 1):
                start_samples = start * RATE // 1000
                end_samples = end * RATE // 1000
                # Maintain the original cue positions; never read subtitle timecodes.
                path = await synth(message, voice, speech_rate, cache, exe)
                data, tempo = fit_clip(exe, path, end_samples - start_samples)
                silence(wav, start_samples - cursor)
                wav.writeframesraw(data)
                cursor = start_samples + len(data) // 2
                print(f"  [{index:02}/{len(segments):02}] {start/1000:7.2f}s | speed x{tempo:.2f}" +
                      (" | fast: review this cue" if tempo > 1.4 else ""), flush=True)
            silence(wav, duration * RATE - cursor)
        with wave.open(str(wav_path), "rb") as wav:
            assert wav.getnframes() == duration * RATE
        try:
            # Keep original H.264 frames, replace all original audio with the new narration.
            run(exe, "-y", "-i", video, "-i", wav_path, "-map", "0:v:0", "-map", "1:a:0",
                "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart",
                "-t", str(duration), temp_output)
            # Decode the produced audio stream to catch muxing/decoding errors.
            run(exe, "-i", temp_output, "-map", "0:a:0", "-f", "null", "-")
            temp_output.replace(output)
        finally:
            temp_output.unlink(missing_ok=True)
    print(f"Saved: {output}", flush=True)
    return output

async def main():
    global REQUEST_INTERVAL
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--lang", choices=["en", "zh", "both"], default="en")
    parser.add_argument("--video", choices=["60s", "10min", "both"], default="both")
    parser.add_argument("--voice", help="Override Edge voice (one language only)")
    parser.add_argument("--rate", default="+0%", help="TTS speaking rate, e.g. --rate=+10%%")
    parser.add_argument("--interval", type=float, default=8.0, help="Minimum online cooldown after each request (seconds; >= 8)")
    args = parser.parse_args()
    if not math.isfinite(args.interval) or args.interval < 8:
        parser.error("--interval must be at least 8 seconds")
    REQUEST_INTERVAL = args.interval
    if args.voice and args.lang == "both":
        parser.error("--voice requires --lang en or zh")
    if not re.fullmatch(r"[+-]\d+%", args.rate):
        parser.error("--rate must look like +10% or -5%")
    exe = ffmpeg()
    languages = ["en", "zh"] if args.lang == "both" else [args.lang]
    names = list(VIDEOS) if args.video == "both" else [args.video]
    for language in languages:
        for name in names:
            await dub(exe, language, name, args.voice or VOICES[language], args.rate)
    print("\nDONE. Original videos are unchanged. Open TTS_Output to play the new files.")

if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        print("\nCancelled. Completed speech is cached.")
        sys.exit(130)
    except Exception as exc:
        print(f"\nERROR: {exc}", file=sys.stderr)
        sys.exit(1)
