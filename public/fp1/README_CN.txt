Math1234567 · Further Pure Mathematics 1 (FP1) · MITS 1.1
部署：将本 fp1 文件夹整体复制至与 s1、fps 平级的 public 目录，再 Commit / Push。入口 /fp1/，如 /fp1/#c01-t01，独立测评 /fp1/quiz.html?topic=c01-t01。
本地预览：打开 index.html，或从 fp1 文件夹运行 python -m http.server 8000 后访问 http://localhost:8000/。
视频：全部暂借上传的 s1 视频，非 FP1 教学视频。打开 content/对应 ID/topic.js 修改 videos 的 src、title、description、type。docs/VIDEO_LINKS.csv 提供替换清单。
所有讲义、例题、选择题、实验、考试练习为原创，教材页码及章节名依据上传目录，不是官方真题或原书全文。实验为预计算情境滑块，3D 图形是 2D 投影；不能用于直接证明。选择题含参数变式。
学习记录前缀 mits-fp1-v1，与其他课程隔离。公式通过 CDN MathJax 加载，需要网络；视频播放需要对应外部地址可访问。首页默认进入讲义，以免临时视频误导学生。

验收：35 个 topic.js 及 56 个实验页面的 JS 语法、目录文件、525 道选择题选项和答案索引检查通过。当前浏览器环境限制访问，未完成端到端浏览器测试；外部视频及 MathJax CDN 未实测。正式发布前请本地抽查。
