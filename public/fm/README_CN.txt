Math1234567 · Further Mechanics · MITS 1.1
部署：解压后将整个 fm 文件夹放在现有 public/ 下；不覆盖 s1、fps、fp1。通过 GitHub Desktop Commit + Push。入口 /fm/，例 /fm/#c13-t01，独立测评 /fm/quiz.html?topic=c13-t01。
保留原目录第13–18章及跨章节复习3的编号、页码。默认打开讲义，视频全部暂借原 s1 链接，并非对应力学内容。替换时修改 content/<ID>/topic.js 中 videos 的 src、title 和 description；docs/VIDEO_LINKS.csv 为清单。
双语讲义、实验及习题均依照目录原创编写，非教材原文或官方真题。多数题目采用参数变式；实验为八组预计算情境切换，不是连续物理仿真。使用 SI 单位，题设 g=10 m/s² 时按此值计算。学习记录保存在浏览器本地，前缀 mits-fm-v1，与其他课程隔离。MathJax 使用外部 CDN；视频及 CDN 需联网。建议本地先启动静态服务器预览（在 fm 上一级目录运行 python -m http.server 8000，再打开 http://localhost:8000/fm/）。
尚未逐题独立审校或完成实际浏览器端到端验收。正式教学前请抽检计算、外部视频、数学公式和手机显示。
