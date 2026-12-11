Math1234567 · MITS 1.1 · CIE 9709 P1

1. 解压后双击 p1/index.html；建议在本地静态 HTTP 服务或正式静态网站测试。
2. 部署：整个 p1 文件夹放在网站 public/p1/，与 s1 同级；不要覆盖 s1。
3. 教程路径：/p1/；独立测评：/p1/quiz.html?topic=c01-t01。
4. 视频：docs/VIDEO_LINKS.csv 列明全部位置；编辑对应 topic.js 的 videos[0].src 与标题/描述，替换真实 P1 视频。本包借用 S1 视频，仅用于占位。
5. 目录：P1A.pdf 原书目录（PDF第5–7页，书内iii–v）；原书正文与原书答案未复制。
6. 原创题型以参数变式为主，部分复习素材复用同类变式；模拟考试为75分原创简答练习组合，不是官方格式模拟卷。原教材9.8反常积分按目录保留，备考请核对适用考纲。
7. 讲义与答案使用 MathJax 在线加载，视频也需网络。交互与学习记录为本地静态网页功能，无服务器后台。
8. 修改题库保持 topic ID 与 JSON schema 不变；P1 与 S1 使用独立 localStorage 命名空间。
9. docs/topic-list.csv、CONTENT_INVENTORY.csv、BUILD_STATS.json 用于后续生产管理。content.zip 是独立素材备份，不必上传到网站。
