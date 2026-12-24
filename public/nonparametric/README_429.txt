MathAce TTS 修复补丁（V2）

无需重复安装任何依赖。先停止旧版脚本，然后把这个 ZIP 中的文件
解压到已有课程目录（与 Nonparametric_10min.mp4 同级），覆盖旧脚本。
切勿删除 .tts_cache 或 TTS_Output！原有缓存算法不变，直接复用。
双击 TTS_Resume_10min.bat 继续两段十分钟配音；短片已成功，无需重做。
也可在 CMD 执行 python dub.py --lang both --video 10min
如果希望更保守：python dub.py --lang both --video 10min --interval 15

默认每次在线请求后至少等待 8 秒；收到 HTTP 429 时按 30、60、
120、240、480 秒退避，若服务提供 Retry-After，则至少等待其指定时间。
并适当延长后续请求间隔。缓存命中不等待、不发送请求。
服务持续拒绝时安全停止，完成的语音保留，稍后恢复。
所有双击启动器均直接使用现有 Python，不安装依赖。
在线服务可用性无法保证；勿同时启动多个配音任务。
