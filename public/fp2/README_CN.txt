Math1234567 · Further Pure Mathematics 2 · MITS 1.1

部署：解压后将整个 fp2 文件夹放在现有网站 public/ 下；不覆盖 s1、fps、fp1、fm。通过 GitHub Desktop Commit + Push。
入口 /fp2/；例如 /fp2/#c19-t01；独立测评 /fp2/quiz.html?topic=c19-t01。
保留教材目录第19–24章以及 Cross-topic review exercise 4 的编号和页码。默认打开讲义；37 个视频位置均暂借原 s1 的真实链接，不对应 FP2 教学内容。替换时修改 content/<ID>/topic.js 中 videos 的 src、title、description；docs/VIDEO_LINKS.csv 为清单。
每个核心知识点有 15 道选择题、5 道原创练习、2 个实验，实验各含 8 个预计算情境；章导读和章末复习另有独立题库。综合复习包含全部六章。题目以计算及参数变式为主，并非官方真题，也不是教材原文。公式和解析根据目录原创编写。实验采用情境滑块切换，并非连续仿真；图像坐标根据数据自动缩放，复平面、特征向量采用等比例坐标。
学习记录保存在当前浏览器本地，前缀 mits-fp2-v1，与其他课程隔离。MathJax 使用外部 CDN；视频及 CDN 需联网。建议先本地启动静态服务器预览（在 fp2 上一级目录运行 python -m http.server 8000，再访问 http://localhost:8000/fp2/）。
静态语法、目录、题目索引、选项唯一性、实验情境数量检查已完成。未逐题独立审校；实际浏览器访问被运行环境限制，端到端验收、MathJax、外部视频及手机显示仍需在本机检查。
