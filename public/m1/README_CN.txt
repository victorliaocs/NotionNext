Math1234567 · MITS 1.1 · CIE 9709 M1

1. 解压后双击 m1/index.html；建议在本地静态 HTTP 服务或正式静态网站测试。
2. 部署：整个 m1 文件夹放在网站 public/m1/，与 s1 同级；不要覆盖 s1。
3. 教程路径：/m1/；独立测评：/m1/quiz.html?topic=c01-t01。
4. 视频：docs/VIDEO_LINKS.csv 列明全部位置；编辑对应 topic.js 的 videos[0].src 与标题/描述，替换真实 M1 视频。本包借用 S1 视频，仅用于占位。
5. 目录：M1.pdf 原书目录（PDF第1–3页，书内iii–v）；原书正文与原书答案未复制。
6. 原创题型以参数变式为主，部分复习素材复用同类变式；模拟考试为48分原创简答练习组合，不是官方格式模拟卷。保留目录中全部36节；3.3、4.4 标注拓展；第7章动量保留为教材补充，综合模拟练习不纳入这四节。考试范围请核对适用年份官方大纲。
7. 讲义与答案使用 MathJax 在线加载，视频也需网络。交互与学习记录为本地静态网页功能，无服务器后台。
8. 修改题库保持 topic ID 与 JSON schema 不变；M1 与 S1 使用独立 localStorage 命名空间。
9. docs/topic-list.csv、CONTENT_INVENTORY.csv、BUILD_STATS.json 用于后续生产管理。content.zip 是独立素材备份，不必上传到网站。
