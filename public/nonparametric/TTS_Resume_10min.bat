@echo off
cd /d "%~dp0"
set "PYTHONUTF8=1"
python dub.py --lang both --video 10min
if errorlevel 1 (
  echo TTS paused. Completed audio is cached. Resume after waiting.
  pause
  exit /b 1
)
start "" "%CD%\TTS_Output"
pause
