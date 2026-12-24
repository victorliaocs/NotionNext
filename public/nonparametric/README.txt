MathAce · 非参数检验课程包
Non-parametric tests · Cambridge 9231 Further Statistics
制作日期：2026-12-22

一、最快开始
1. 将整个 ZIP 解压到一个文件夹。不要只在压缩软件里打开单个文件。
2. 双击 START.html，用 Microsoft Edge、Chrome 或其他现代浏览器打开。
3. 按首页进入视频、实验室、讲义或练习。保持文件之间的相对位置不变。
4. index.html 与 START.html 是同一入口，便于日后放到自己的静态网站。

本包按所提供的“11 Non-parametric tests”目录制作，即“非参数检验”。
11.1–11.6是所提供章节目录的编号；对应9231 (2026–2027) 大纲4.4。
课程内容、例题和练习为原创教学资料，不是官方教材或官方试卷。

二、课程范围
11.1 非参数检验：研究设计、适用条件、单双尾与结论
11.2 单样本符号检验
11.3 单样本 Wilcoxon 符号秩检验
11.4 配对样本符号检验
11.5 Wilcoxon 配对符号秩检验
11.6 Wilcoxon 秩和检验
补充：三种统计量的正态近似、连续性校正、MF19统计量与精确临界值
章末：6道综合复习题，40分，建议60分钟

三、主要文件
START.html / index.html       课程导航首页
Nonparametric_Lab.html        完整离线双语交互实验室
Video.html                   两段视频的本地播放器，带章节跳转
Nonparametric_60s.mp4         60秒竖屏开场视频
Nonparametric_10min.mp4       10分钟横屏全章导览
Nonparametric_Poster.jpg      视频封面
Notes.pdf / Notes.html        学生双语讲义：六节知识、六组例题、词汇和检查清单
Practice.pdf / Practice.html  24道原创专项题，共119分，保留作答空间
Review.pdf / Review.html      6道原创综合题，共40分
Reference.pdf / Reference.html 选法、公式与自行计算的精确临界值表
Teacher.pdf / Teacher.html    6×40分钟教学建议、全部答案、评分点与教师扩展
Sources.html                 课程依据、官方参考链接及适用范围说明

四、视频、字幕与配音
两段MP4均含真实合成英语配音、画面内嵌中英字幕及动态教学图形。
声线：Piper en_US-lessac-medium，与所提供正态分布样品采用同一声线。
10分钟视频定位为“全章导览”，完整教学结合讲义、实验室与练习展开。
字幕按实际逐句配音的起止时间生成，不将时间码念入语音。
每段同时附有：
  .srt          英文逐句字幕
  .zh.srt       对应中文字幕
  .vtt/.zh.vtt  WebVTT字幕
  _Script.txt   按时间轴编排的中英文讲稿，可供重新配音
视频画面中的文字不是可关闭的软字幕；外部字幕文件可用于播放器或后期制作。
MP4可直接播放，独立字幕和讲稿可用于后期编辑或重新配音。

五、交互实验室
- 中文/英文切换，课堂投影模式，隐藏/揭晓答案。
- 五种方法，共用讲义和视频中的E1–E5示例。
- 可修改原始数据、中位数、备择方向和显著性水平。
- 按步骤查看差值、符号、绝对差的秩或合并秩、统计量、分布与结论。
- 精确p值和拒绝域，以及带连续性校正的正态近似比较。
- 六步引导探究及与打印练习一致的24道双语题；按需展开答案。
- 精确计算范围：符号检验 n≤200；符号秩 n≤60；秩和两组总样本量≤50。
- 配对的两个列表必须等长；只接受有限数字。
- 考试模式不自动处理零差或并列秩；出现不适用的输入时会给出提示。
- 小样本以精确结果为准；正态近似只作比较，不暗示所有样本量都适合近似。
- 输入和学习进度仅在当前页面会话内保留；没有账号、云端同步或自动上传。

六、如何用于课堂
建议6课，每课40分钟：
1. 研究设计与符号检验
2. 单样本符号秩
3. 配对符号检验
4. 配对符号秩与方法比较
5. 独立样本秩和
6. 正态近似、综合复习与迁移
完整时间安排、追问、出口题和作业建议见教师指南。
打印：直接打开PDF打印；HTML也有打印按钮及正文语言切换。
PDF固定为双语排版，HTML语言按钮主要调整正文阅读；双语表格便于术语对照。

七、分发给学生
教师指南含全部答案，请按教学需要单独选择学生文件。
交互实验室含可主动展开的自学答案，不是保密测验系统。
建议课堂练习使用Practice.pdf，完成单元后使用Review.pdf及Reference.pdf。
SnapMark入口只是外部链接，需要用户主动打开并手动上传作答；可能需要登录和积分。
本课程包不会自动调用批改服务，也不会自动上传学生数据。

八、离线与联网
本地视频、PDF、HTML、统计计算与练习均可离线使用；无需安装Python或Node。
官方参考资料与SnapMark外链需要联网。
解压后若更改文件名或只复制一个首页，其他链接可能失效。
Nonparametric_Lab.html是单文件实验室，可独立复制；返回首页和打印练习链接需同目录文件。

九、统计约定与数值核对
- 正式计算前确定H1方向与显著性水平。
- 精确双尾p = min(1, 2×较小的包含观察值尾概率)。
- 单尾Wilcoxon检验必须核对方向，不能只看较小秩和。
- MF19秩和统计量使用 W=min(R_m, m(m+n+1)-R_m)，m≤n。
  它不是min(R_A,R_B)，也不是Mann–Whitney的U。
- 所有示例与数值题经过独立复算；实验室已对照精确计算与SciPy结果。
- 精确临界值表由符号分配/组标签分配的离散分布独立计算。
- 无显著证据不等于证明H0正确；统计显著也不代表效应一定很大。

English quick start
Extract the complete archive, then open START.html in a modern browser.
The core package works offline. The lab has English and Chinese modes.
Read Notes.pdf, use Practice.pdf by lesson, and complete Review.pdf after the unit.
Reference.pdf supplies formulae and exact critical values. Teacher.pdf contains all solutions.
The 10-minute video is an overview, supported by a full six-lesson teaching unit.
All questions and teaching explanations are original. Source links are in Sources.html.

十、一键 TTS 重新配音（新增）
完整解压后，双击 TTS_English.bat / TTS_Chinese.bat 生成对应语言的两段新视频，或 TTS_Both.bat 生成两种语言。需 Python 3.10+ 和互联网。详细步骤见 TTS_使用说明.txt。原始 MP4 不变；新视频输出至 TTS_Output，并可在 Video.html 切换。
