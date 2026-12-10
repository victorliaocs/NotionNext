window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["practice-exam"] = {
  "videos": [
    {
      "title": {
        "en": "Practice exam-style paper",
        "zh": "模拟考试"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Practice exam-style paper · CIE 9709 S1 · Bilingual mathematics video by Math1234567.",
        "zh": "模拟考试 · CIE 9709 S1 · Math1234567 双语数学教学视频。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Mixed revision explorer",
        "zh": "综合复习探究"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Explore eight input scenarios; predict, visualise and reveal the calculation.",
        "zh": "探索八种输入情境；预测、观察并显示计算过程。"
      }
    }
  ],
  "notes": {
    "en": "<h2>Practice exam-style paper</h2><p>Original practice paper · 50 suggested marks, 75-minute practice target. This is not an official Cambridge paper or a validated mock exam.</p><h3>Types of data</h3><p>Count → discrete; measure → continuous; labels → categorical.</p><p>A rounded height is still a continuous measurement. A numerical ID is a label, not a quantity.</p><a href=\"#c01-t01\">Return to lesson</a><h3>Representation of discrete data: stem-and-leaf diagrams</h3><p>2 | 7 = 27 (example key); count leaves, not stems.</p><p>Include a key, repeat duplicate leaves, and keep an empty stem if needed. For a back-to-back diagram the left leaves run in reverse visual order.</p><a href=\"#c01-t02\">Return to lesson</a><h3>Representation of continuous data: histograms</h3><p>\\(\\text{density}=f/w,\\quad f=w\\times\\text{density}\\).</p><p>Use actual class boundaries. If the vertical scale is an area-proportional scale rather than density, find the scale factor first.</p><a href=\"#c01-t03\">Return to lesson</a><h3>Representation of continuous data: cumulative frequency graphs</h3><p>\\(Q_1: N/4,\\ Q_2:N/2,\\ Q_3:3N/4\\); \\(x=L+w(t-C)/f\\).</p><p>Read percentiles horizontally to the graph then vertically down. The grouped-data result is an estimate; follow the required plotting convention.</p><a href=\"#c01-t04\">Return to lesson</a><h3>Comparing different data representations</h3><p>Compare shape, centre, spread and unusual values; use consistent scales.</p><p>Do not compare histogram heights as frequencies when widths differ. A cumulative frequency graph is not a frequency histogram.</p><a href=\"#c01-t05\">Return to lesson</a><h3>The mode and the modal class</h3><p>Mode ≠ mean; modal class is an interval, not its midpoint.</p><p>State an interval when asked for a class. Avoid treating the tallest unequal-width histogram bar as necessarily having the greatest frequency.</p><a href=\"#c02-t01\">Return to lesson</a><h3>The mean</h3><p>\\(\\bar x=\\frac{\\sum x}{n}=\\frac{\\sum fx}{\\sum f}\\). For combined data use total sums.</p><p>Adding c to all observations adds c to the mean; scaling by a multiplies it by a. Extreme observations can strongly affect the mean.</p><a href=\"#c02-t02\">Return to lesson</a><h3>The median</h3><p>\\(\\text{median position}=(n+1)/2\\) for ordered individual data; grouped estimate at \\(N/2\\).</p><p>Median is resistant to extreme observations; do not take the mean of the smallest and largest values.</p><a href=\"#c02-t03\">Return to lesson</a><h3>The range</h3><p>\\(R=x_{\\max}-x_{\\min};\\ R(aX+b)=|a|R(X)\\).</p><p>Range is sensitive to outliers and does not reveal the distribution of middle values. Grouped boundaries only allow approximate range information.</p><a href=\"#c03-t01\">Return to lesson</a><h3>The interquartile range and percentiles</h3><p>\\(IQR=Q_3-Q_1\\); grouped percentile at \\(pN/100\\).</p><p>Quartile conventions for raw data vary; follow the specified convention. An outlier rule sometimes used is outside Q1−1.5 IQR or Q3+1.5 IQR.</p><a href=\"#c03-t02\">Return to lesson</a><h3>Variance and standard deviation</h3><p>\\(s^2=\\frac{\\sum fx^2}{\\sum f}-\\bar x^2,\\ s=\\sqrt{s^2}\\). \\(Var(aX+b)=a^2Var(X)\\).</p><p>Do not round the mean early; variance cannot be negative. A shift changes the mean but not the variance.</p><a href=\"#c03-t03\">Return to lesson</a><h3>Experiments, events and outcomes</h3><p>\\(0\\le P(A)\\le1,\\ P(A^c)=1-P(A)\\).</p><p>List outcomes systematically, and only use counting ratios when outcomes are equally likely.</p><a href=\"#c04-t01\">Return to lesson</a><h3>Mutually exclusive events and the addition law</h3><p>\\(P(A\\cup B)=P(A)+P(B)-P(A\\cap B)\\). If disjoint, intersection is zero.</p><p>Mutually exclusive is not the same as independent. Nonzero disjoint events are dependent.</p><a href=\"#c04-t02\">Return to lesson</a><h3>Independent events and the multiplication law</h3><p>\\(P(A\\cap B)=P(A)P(B)\\); for independent A,B, \\(P(A|B)=P(A)\\) when P(B)>0.</p><p>Check independence before multiplying marginal probabilities. Use the complement for at least one.</p><a href=\"#c04-t03\">Return to lesson</a><h3>Conditional probability</h3><p>\\(P(A|B)=P(A\\cap B)/P(B)\\), provided P(B)>0.</p><p>P(A|B) and P(B|A) generally differ. In a two-way table, find the correct row or column total.</p><a href=\"#c04-t04\">Return to lesson</a><h3>Dependent events and conditional probability</h3><p>\\(P(A\\cap B)=P(A)P(B|A)\\). Total probability is the sum of disjoint path probabilities.</p><p>Update the denominator after each draw. For one of each colour, include both orders.</p><a href=\"#c04-t05\">Return to lesson</a><h3>The factorial function</h3><p>\\(n!=n(n-1)!,\\quad 0!=1\\).</p><p>Cancel factorials before evaluating large numbers. Factorial is not a power.</p><a href=\"#c05-t01\">Return to lesson</a><h3>Permutations</h3><p>\\({}^nP_r=n!/(n-r)!\\); repeated objects: \\(n!/(a!b!\\cdots)\\).</p><p>Check whether objects are distinct and whether order matters; subtract forbidden arrangements for a not-together condition.</p><a href=\"#c05-t02\">Return to lesson</a><h3>Combinations</h3><p>\\({}^nC_r=\\frac{n!}{r!(n-r)!},\\quad {}^nC_r={}^nC_{n-r}\\).</p><p>Choosing a committee is a combination; choosing a chair and secretary is an ordered selection.</p><a href=\"#c05-t03\">Return to lesson</a><h3>Problem solving with permutations and combinations</h3><p>\\(P(A)=\\frac{\\#\\text{ favourable selections}}{\\#\\text{ equally likely selections}}\\).</p><p>Identify whether each case is ordered or unordered; do not double-count the same selection.</p><a href=\"#c05-t04\">Return to lesson</a><h3>Discrete random variables</h3><p>List possible values x and associated P(X=x). Distinguish outcomes from values of X.</p><p>Do not assume values of a random variable are equally likely just because individual outcomes are.</p><a href=\"#c06-t01\">Return to lesson</a><h3>Probability distributions</h3><p>\\(\\sum_x P(X=x)=1,\\ P(X\\in A)=\\sum_{x\\in A}P(X=x)\\).</p><p>Distinguish strict and non-strict inequalities; include only values satisfying the condition.</p><a href=\"#c06-t02\">Return to lesson</a><h3>Expectation and variance of a discrete random variable</h3><p>\\(E(X)=\\sum xp,\\ E(X^2)=\\sum x^2p,\\ Var(X)=E(X^2)-[E(X)]^2\\).</p><p>For aX+b, expectation becomes aE(X)+b and variance becomes a²Var(X). Never square probabilities in E(X²).</p><a href=\"#c06-t03\">Return to lesson</a><h3>The binomial distribution</h3><p>\\(P(X=r)={}^nC_r p^r(1-p)^{n-r},\\ E(X)=np,\\ Var(X)=np(1-p)\\).</p><p>For at least r use 1−P(X≤r−1). Check fixed n, independence, two outcomes and constant p.</p><a href=\"#c07-t01\">Return to lesson</a><h3>The geometric distribution</h3><p>\\(P(X=r)=(1-p)^{r-1}p,\\ P(X>r)=(1-p)^r,\\ E(X)=1/p\\).</p><p>A first success on trial r requires r−1 failures followed by success. Do not use a binomial coefficient.</p><a href=\"#c07-t02\">Return to lesson</a><h3>Continuous random variables</h3><p>P(a<X<b) = area under the density between a and b; endpoints do not change the probability.</p><p>A density height is not a probability. The uniform example is an illustration of area, not an additional required distribution formula.</p><a href=\"#c08-t01\">Return to lesson</a><h3>The normal distribution</h3><p>\\(X\\sim N(\\mu,\\sigma^2),\\quad Z=(X-\\mu)/\\sigma,\\quad \\Phi(z)=P(Z\\le z)\\).</p><p>The second parameter is variance, not standard deviation. Sketch the desired region and subtract CDFs for an interval.</p><a href=\"#c08-t02\">Return to lesson</a><h3>Modelling with the normal distribution</h3><p>\\(x=\\mu+\\sigma\\Phi^{-1}(p)\\); for two known percentiles, \\(x_i=\\mu+\\sigma z_i\\).</p><p>Convert upper-tail probabilities to left-tail probabilities before inversion. Check σ>0 and interpret units.</p><a href=\"#c08-t03\">Return to lesson</a><h3>The normal approximation to the binomial distribution</h3><p>\\(B(n,p)\\approx N(np,np(1-p))\\). \\(P(X\\le k)\\approx P(Y<k+0.5)\\), \\(P(X\\ge k)\\approx P(Y>k-0.5)\\).</p><p>A common adequacy check is np and n(1−p) both greater than 5; follow exam guidance. Apply continuity correction before standardising.</p><a href=\"#c08-t04\">Return to lesson</a><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge official past papers and specimen papers</a></p>",
    "zh": "<h2>模拟考试</h2><p>原创模拟卷 · 建议50分、75分钟练习目标，并非 Cambridge 官方试卷或经过正式校准的模拟考试。</p><h3>数据类型</h3><p>计数→离散；测量→连续；标签→类别。</p><p>四舍五入的身高仍是连续变量；数字编号是标签，不是数量。</p><a href=\"#c01-t01\">返回课程</a><h3>离散数据的表示：茎叶图</h3><p>示例键：2 | 7 = 27；数叶而不是茎。</p><p>写键；重复数据不能省略；必要时保留空茎。背靠背茎叶图左侧叶的视觉顺序与右侧相反。</p><a href=\"#c01-t02\">返回课程</a><h3>连续数据的表示：直方图</h3><p>频数密度=频数÷组距；频数=组距×频数密度。</p><p>使用真实组界。若题目纵轴为其他面积比例尺度，先确定比例系数。</p><a href=\"#c01-t03\">返回课程</a><h3>连续数据的表示：累积频数图</h3><p>在 N/4、N/2、3N/4 处读四分位数；组内线性插值 x=L+w(t−C)/f。</p><p>求百分位数先横向到图，再向下读数；分组结果为估计值，按题目要求作图。</p><a href=\"#c01-t04\">返回课程</a><h3>比较不同的数据表示方法</h3><p>比较形状、中心、离散程度和异常值；保持尺度一致。</p><p>组距不同时不能把柱高直接当频数；累积频数图并非直方图。</p><a href=\"#c01-t05\">返回课程</a><h3>众数与众数组</h3><p>众数不等于平均数；众数组是区间，不是组中值。</p><p>题目要求组时写区间；不等宽柱最高并不必然频数最大。</p><a href=\"#c02-t01\">返回课程</a><h3>平均数</h3><p>平均数=总和÷个数；频数表使用 Σfx/Σf；合并数据先加总和。</p><p>每个值加c，均值加c；乘a，均值乘a。极端值会明显影响均值。</p><a href=\"#c02-t02\">返回课程</a><h3>中位数</h3><p>原始排序数据中位位置 (n+1)/2；分组估计在 N/2。</p><p>中位数不易受极端值影响；不要把最小与最大值的平均数当中位数。</p><a href=\"#c02-t03\">返回课程</a><h3>极差</h3><p>极差=最大值−最小值；乘a后极差乘 |a|，平移不变。</p><p>极差对异常值敏感，不能描述中间数据；分组边界只能提供近似极差信息。</p><a href=\"#c03-t01\">返回课程</a><h3>四分位距与百分位数</h3><p>IQR=Q3−Q1；分组数据第 p 百分位在 pN/100 处。</p><p>原始数据四分位数约定可能不同，按题意；常见异常值判断为低于 Q1−1.5IQR 或高于 Q3+1.5IQR。</p><a href=\"#c03-t02\">返回课程</a><h3>方差与标准差</h3><p>方差=平方的加权平均−均值平方；标准差=方差开方；乘a后方差乘a²。</p><p>中间步骤不要过早舍入；方差不能为负；平移改变均值但不改变方差。</p><a href=\"#c03-t03\">返回课程</a><h3>试验、事件与结果</h3><p>概率在0与1之间；对立事件概率为1−P(A)。</p><p>系统地列举结果；仅当结果等可能时才能使用计数比例。</p><a href=\"#c04-t01\">返回课程</a><h3>互斥事件与加法法则</h3><p>并集概率=P(A)+P(B)−P(A∩B)；互斥时交集为0。</p><p>互斥不等于独立；概率均非零的互斥事件不独立。</p><a href=\"#c04-t02\">返回课程</a><h3>独立事件与乘法法则</h3><p>独立时 P(A∩B)=P(A)P(B)，若 P(B)>0，则 P(A|B)=P(A)。</p><p>先判断独立再乘边缘概率；至少一个事件可用对立事件求解。</p><a href=\"#c04-t03\">返回课程</a><h3>条件概率</h3><p>P(A|B)=P(A∩B)/P(B)，要求 P(B)>0。</p><p>P(A|B) 与 P(B|A) 一般不同；双向表中选择正确行或列的总数。</p><a href=\"#c04-t04\">返回课程</a><h3>相依事件与条件概率</h3><p>P(A∩B)=P(A)P(B|A)；总概率为互斥路径概率之和。</p><p>每抽一次更新分母；恰好一红一蓝要考虑两种顺序。</p><a href=\"#c04-t05\">返回课程</a><h3>阶乘函数</h3><p>n!=n(n−1)!；0!=1。</p><p>大阶乘相除先约分；阶乘不是乘方。</p><a href=\"#c05-t01\">返回课程</a><h3>排列</h3><p>排列数 n!/(n−r)!；重复物体排列 n!/(a!b!…)。</p><p>检查物体是否互异、顺序是否重要；不相邻可用总数减相邻数。</p><a href=\"#c05-t02\">返回课程</a><h3>组合</h3><p>组合数 n!/[r!(n−r)!]；选 r 与不选 n−r 对称。</p><p>选委员会是组合；选主席和秘书是有序选择。</p><a href=\"#c05-t03\">返回课程</a><h3>排列组合问题求解</h3><p>等可能选择下概率=有利选择数/总选择数。</p><p>先区分各情形是否有序；避免重复计数。</p><a href=\"#c05-t04\">返回课程</a><h3>离散随机变量</h3><p>列出 x 及 P(X=x)；区分基本结果与随机变量取值。</p><p>即使基本结果等可能，随机变量的各取值也未必等可能。</p><a href=\"#c06-t01\">返回课程</a><h3>概率分布</h3><p>概率和为1；属于某集合的概率为对应概率之和。</p><p>区分严格和非严格不等号，只累加满足条件的取值。</p><a href=\"#c06-t02\">返回课程</a><h3>离散随机变量的期望与方差</h3><p>E(X)=Σxp；E(X²)=Σx²p；Var(X)=E(X²)−[E(X)]²。</p><p>aX+b的期望为aE(X)+b，方差为a²Var(X)；计算 E(X²) 时不要平方概率。</p><a href=\"#c06-t03\">返回课程</a><h3>二项分布</h3><p>P(X=r)=C(n,r)pʳ(1−p)ⁿ⁻ʳ；期望 np，方差 np(1−p)。</p><p>至少 r 用 1−P(X≤r−1)。检查固定次数、独立、两结果、恒定 p。</p><a href=\"#c07-t01\">返回课程</a><h3>几何分布</h3><p>P(X=r)=(1−p)ʳ⁻¹p；P(X>r)=(1−p)ʳ；期望 1/p。</p><p>第 r 次首次成功需前 r−1 次失败，第 r 次成功；无需二项式系数。</p><a href=\"#c07-t02\">返回课程</a><h3>连续随机变量</h3><p>P(a<X<b) 等于 a 到 b 间密度曲线下的面积；端点不改变概率。</p><p>密度高度不是概率；均匀模型仅用于理解面积，不额外要求掌握该分布公式。</p><a href=\"#c08-t01\">返回课程</a><h3>正态分布</h3><p>X~N(μ,σ²)，Z=(X−μ)/σ；Φ(z)=P(Z≤z)。</p><p>第二参数为方差而非标准差；先画阴影区域，区间概率用两个累积概率相减。</p><a href=\"#c08-t02\">返回课程</a><h3>正态分布建模</h3><p>x=μ+σΦ⁻¹(p)；两个已知分位数满足 xᵢ=μ+σzᵢ。</p><p>逆运算前将右尾概率转为左尾概率；检查 σ>0 并解释单位。</p><a href=\"#c08-t03\">返回课程</a><h3>二项分布的正态近似</h3><p>B(n,p)≈N(np,np(1−p))；≤k 用 k+0.5，≥k 用 k−0.5。</p><p>常见适用性判断为 np 与 n(1−p) 均大于5，按考试要求；先连续性修正再标准化。</p><a href=\"#c08-t04\">返回课程</a><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge 官方历年真题及样卷入口</a></p>"
  },
  "quiz": [
    {
      "id": "practice-exam-q01",
      "question": {
        "en": "Classify the variable: number of defects.",
        "zh": "判断变量类型：缺陷个数。"
      },
      "options": [
        {
          "en": "Continuous",
          "zh": "连续型"
        },
        {
          "en": "Categorical",
          "zh": "类别型"
        },
        {
          "en": "All are continuous",
          "zh": "全部为连续型"
        },
        {
          "en": "Discrete",
          "zh": "离散型"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "It is a count with separated possible values.",
        "zh": "它是计数，取值彼此分离。"
      }
    },
    {
      "id": "practice-exam-q02",
      "question": {
        "en": "Stem-and-leaf (key 2|4 = 24): 2 | 1, 4, 4; 3 | 1, 5, 8; 4 | 2; 6 | 0. How many values are there?",
        "zh": "茎叶图（键 2|4 = 24）：2 | 1, 4, 4; 3 | 1, 5, 8; 4 | 2; 6 | 0。共有多少数据？"
      },
      "options": [
        "16",
        "9",
        "7",
        "8"
      ],
      "correct": 3,
      "explanation": {
        "en": "Count all 8 leaves = 8.",
        "zh": "Count all 8 leaves = 8。"
      }
    },
    {
      "id": "practice-exam-q03",
      "question": {
        "en": "Class widths: 5, 15, 15; frequencies: 35, 30, 45. Find the first frequency density.",
        "zh": "组距：5, 15, 15；频数：35, 30, 45。求第一组频数密度。"
      },
      "options": [
        "8",
        "6",
        "14",
        "7"
      ],
      "correct": 3,
      "explanation": {
        "en": "35/5 = 7.",
        "zh": "35/5 = 7。"
      }
    },
    {
      "id": "practice-exam-q04",
      "question": {
        "en": "Classes 0–10, 10–20, 20–30, 30–40, 40–50 have frequencies 10, 8, 16, 8, 7. Estimate Q1 by linear interpolation.",
        "zh": "组距为10，从0到50的五组频数为 10, 8, 16, 8, 7。线性插值估计 下四分位数。"
      },
      "options": [
        "6.40625",
        "12.8125",
        "25.625",
        "13.8125"
      ],
      "correct": 1,
      "explanation": {
        "en": "10 + 10 × (12.25 − 10)/8 = 12.8125.",
        "zh": "10 + 10 × (12.25 − 10)/8 = 12.8125。"
      }
    },
    {
      "id": "practice-exam-q05",
      "question": {
        "en": "Which display is most appropriate to recover every original listed observation?",
        "zh": "哪种图最适合恢复所有原始列出的观测值？"
      },
      "options": [
        {
          "en": "Scatter diagram",
          "zh": "散点图"
        },
        {
          "en": "Cumulative frequency",
          "zh": "累积频数图"
        },
        {
          "en": "Histogram",
          "zh": "直方图"
        },
        {
          "en": "Stem-and-leaf",
          "zh": "茎叶图"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Stem-and-leaf is the appropriate display for this purpose.",
        "zh": "茎叶图最适合此目的。"
      }
    },
    {
      "id": "practice-exam-q06",
      "question": {
        "en": "Find the mode of 10, 11, 11, 11, 13, 15.",
        "zh": "求 10, 11, 11, 11, 13, 15 的众数。"
      },
      "options": [
        "12",
        "10",
        "11",
        "22"
      ],
      "correct": 2,
      "explanation": {
        "en": "The most frequent value is 11 / 出现次数最多的值 = 11.",
        "zh": "The most frequent value is 11 / 出现次数最多的值 = 11。"
      }
    },
    {
      "id": "practice-exam-q07",
      "question": {
        "en": "Find the mean of 11, 13, 14, 18, 19.",
        "zh": "求 11, 13, 14, 18, 19 的平均数。"
      },
      "options": [
        "15",
        "14",
        "16",
        "30"
      ],
      "correct": 0,
      "explanation": {
        "en": "(11 + 13 + 14 + 18 + 19)/5 = 15.",
        "zh": "(11 + 13 + 14 + 18 + 19)/5 = 15。"
      }
    },
    {
      "id": "practice-exam-q08",
      "question": {
        "en": "Find the median of 30, 22, 18, 15, 13.",
        "zh": "求 30, 22, 18, 15, 13 的中位数。"
      },
      "options": [
        "17",
        "18",
        "19",
        "36"
      ],
      "correct": 1,
      "explanation": {
        "en": "18 = 18.",
        "zh": "18 = 18。"
      }
    },
    {
      "id": "practice-exam-q09",
      "question": {
        "en": "Data: 2, 6, 8, 11, 26. Find the range.",
        "zh": "数据 2, 6, 8, 11, 26，求极差。"
      },
      "options": [
        "48",
        "24",
        "25",
        "23"
      ],
      "correct": 1,
      "explanation": {
        "en": "26 − 2 = 24.",
        "zh": "26 − 2 = 24。"
      }
    },
    {
      "id": "practice-exam-q10",
      "question": {
        "en": "Ordered data: 7, 9, 11, 13, 15, 24, 28, 32. Using medians of the lower and upper halves, find Q1.",
        "zh": "排序数据：7, 9, 11, 13, 15, 24, 28, 32。采用上下半组中位数法求 Q1。"
      },
      "options": [
        "9",
        "11",
        "20",
        "10"
      ],
      "correct": 3,
      "explanation": {
        "en": "(9+11)/2 = 10.",
        "zh": "(9+11)/2 = 10。"
      }
    },
    {
      "id": "practice-exam-q11",
      "question": {
        "en": "Data 8, 10, 12, 20. Using divisor n, find the variance.",
        "zh": "数据 8, 10, 12, 20，使用分母 n，求 方差。"
      },
      "options": [
        "20.75",
        "41.5",
        "10.375",
        "21.75"
      ],
      "correct": 0,
      "explanation": {
        "en": "(64+100+144+400)/4 − 12.5² = 20.75.",
        "zh": "(64+100+144+400)/4 − 12.5² = 20.75。"
      }
    },
    {
      "id": "practice-exam-q12",
      "question": {
        "en": "A bag has 10 red, 5 blue and 2 green balls. One is selected at random. Find P(red). Give up to 6 significant figures if needed.",
        "zh": "袋中红球 10 个、蓝球 5 个、绿球 2 个，随机取一球。求 P(红)。 必要时保留6位有效数字。"
      },
      "options": [
        "0.294117",
        "0.411765",
        "0.882352",
        "0.588235"
      ],
      "correct": 3,
      "explanation": {
        "en": "10/17 ≈ 0.588235.",
        "zh": "10/17 ≈ 0.588235。"
      }
    },
    {
      "id": "practice-exam-q13",
      "question": {
        "en": "A and B are mutually exclusive, P(A)=0.36, P(B)=0.35. Find P(A∪B).",
        "zh": "A与B互斥，P(A)=0.36，P(B)=0.35。求 P(A∪B)。"
      },
      "options": [
        "0.71",
        "0.29",
        "0.355",
        "0.999999"
      ],
      "correct": 0,
      "explanation": {
        "en": "0.36+0.35 = 0.71.",
        "zh": "0.36+0.35 = 0.71。"
      }
    },
    {
      "id": "practice-exam-q14",
      "question": {
        "en": "Independent events A and B have P(A)=0.65 and P(B)=0.4. Find P(A∩B).",
        "zh": "独立事件 A、B 的 P(A)=0.65、P(B)=0.4。求 P(A∩B)。"
      },
      "options": [
        "0.39",
        "0.13",
        "0.74",
        "0.26"
      ],
      "correct": 3,
      "explanation": {
        "en": "0.65×0.4 = 0.26.",
        "zh": "0.65×0.4 = 0.26。"
      }
    },
    {
      "id": "practice-exam-q15",
      "question": {
        "en": "In a survey of 46 people, 24 like A, 28 like B and 16 like both. Find P(A|B). Give up to 6 significant figures if needed.",
        "zh": "调查 46 人，喜欢A的 24 人、喜欢B的 28 人、两者都喜欢的 16 人。求 P(A|B)。 必要时保留6位有效数字。"
      },
      "options": [
        "0.428571",
        "0.571429",
        "0.857143",
        "0.285714"
      ],
      "correct": 1,
      "explanation": {
        "en": "16/28 ≈ 0.571429.",
        "zh": "16/28 ≈ 0.571429。"
      }
    },
    {
      "id": "practice-exam-q16",
      "question": {
        "en": "A bag contains 15 red and 5 blue balls. Two are drawn without replacement. Find P(both red). Give up to 6 significant figures if needed.",
        "zh": "袋中红球 15 个、蓝球 5 个，不放回抽两次。求 P(均红)。 必要时保留6位有效数字。"
      },
      "options": [
        "0.552632",
        "0.447368",
        "0.276316",
        "0.828948"
      ],
      "correct": 0,
      "explanation": {
        "en": "15/20×14/19 ≈ 0.552632.",
        "zh": "15/20×14/19 ≈ 0.552632。"
      }
    },
    {
      "id": "practice-exam-q17",
      "question": {
        "en": "Evaluate 9!.",
        "zh": "计算 9!。"
      },
      "options": [
        "362879",
        "362881",
        "362880",
        "725760"
      ],
      "correct": 2,
      "explanation": {
        "en": "9×8×…×1 = 362880.",
        "zh": "9×8×…×1 = 362880。"
      }
    },
    {
      "id": "practice-exam-q18",
      "question": {
        "en": "Choose and arrange 3 of 11 distinct objects. How many ordered selections?",
        "zh": "从 11 个互异物体中选3个并排列，有多少种？"
      },
      "options": [
        "989",
        "991",
        "1980",
        "990"
      ],
      "correct": 3,
      "explanation": {
        "en": "11×10×9 = 990.",
        "zh": "11×10×9 = 990。"
      }
    },
    {
      "id": "practice-exam-q19",
      "question": {
        "en": "How many unordered groups of 3 can be chosen from 13 people?",
        "zh": "从 13 人中选3人组成无序小组，有多少种？"
      },
      "options": [
        "285",
        "287",
        "286",
        "572"
      ],
      "correct": 2,
      "explanation": {
        "en": "13!/(3!×10!) = 286.",
        "zh": "13!/(3!×10!) = 286。"
      }
    },
    {
      "id": "practice-exam-q20",
      "question": {
        "en": "Choose 2 from 12 boys and 2 from 5 girls. How many committees?",
        "zh": "从 12 名男生中选2名、5 名女生中选2名，有多少委员会？"
      },
      "options": [
        "660",
        "659",
        "1320",
        "661"
      ],
      "correct": 0,
      "explanation": {
        "en": "C(12,2)×C(5,2) = 660.",
        "zh": "C(12,2)×C(5,2) = 660。"
      }
    },
    {
      "id": "practice-exam-q21",
      "question": {
        "en": "A fair coin is tossed 11 times. X counts heads. How many possible values can X take?",
        "zh": "公平硬币抛 11 次，X 为正面次数。X有多少种可能取值？"
      },
      "options": [
        "24",
        "11",
        "13",
        "12"
      ],
      "correct": 3,
      "explanation": {
        "en": "11+1 = 12.",
        "zh": "11+1 = 12。"
      }
    },
    {
      "id": "practice-exam-q22",
      "question": {
        "en": "X takes values 0, 1, 2 with probabilities 0.4, 0.3, k. Find k.",
        "zh": "X取0、1、2，概率依次为 0.4、0.3、k。求 k。"
      },
      "options": [
        "0.3",
        "0.7",
        "0.45",
        "0.15"
      ],
      "correct": 0,
      "explanation": {
        "en": "1−0.4−0.3 = 0.3.",
        "zh": "1−0.4−0.3 = 0.3。"
      }
    },
    {
      "id": "practice-exam-q23",
      "question": {
        "en": "X takes 0, 1, 3 with probabilities 0.32, 0.4, 0.28. Find E(X).",
        "zh": "X取0、1、3，概率依次为 0.32, 0.4, 0.28。求 E(X)。"
      },
      "options": [
        "1.24",
        "2.24",
        "2.48",
        "0.62"
      ],
      "correct": 0,
      "explanation": {
        "en": "0×0.32+1×0.4+3×0.28 = 1.24.",
        "zh": "0×0.32+1×0.4+3×0.28 = 1.24。"
      }
    },
    {
      "id": "practice-exam-q24",
      "question": {
        "en": "X ~ B(11, 0.3). Find P(X=2). Give 3 significant figures.",
        "zh": "X ~ B(11, 0.3)。求 P(X=2)。 保留3位有效数字。"
      },
      "options": [
        "0.1",
        "0.8",
        "0.3",
        "0.2"
      ],
      "correct": 3,
      "explanation": {
        "en": "C(11,2)×0.3²×0.7^9 ≈ 0.2.",
        "zh": "C(11,2)×0.3²×0.7^9 ≈ 0.2。"
      }
    },
    {
      "id": "practice-exam-q25",
      "question": {
        "en": "Independent trials have success probability 0.38. X is the trial number of the first success. Find P(X=9). Give 3 significant figures.",
        "zh": "独立试验每次成功概率 0.38，X 为首次成功的试验序号。求 P(X=9)。 保留3位有效数字。"
      },
      "options": [
        "0.9917",
        "0.00415",
        "0.01245",
        "0.0083"
      ],
      "correct": 3,
      "explanation": {
        "en": "(1−0.38)^8×0.38 ≈ 0.0083.",
        "zh": "(1−0.38)^8×0.38 ≈ 0.0083。"
      }
    },
    {
      "id": "practice-exam-q26",
      "question": {
        "en": "X is uniformly distributed on [9, 19] (a simple continuous model). Find P(X=11).",
        "zh": "X 在 [9, 19] 上均匀分布（简单连续模型）。求 P(X=11)。"
      },
      "options": [
        "0.2",
        "0.1",
        "0.5",
        "0"
      ],
      "correct": 3,
      "explanation": {
        "en": "A point has zero area / 单点面积为0 = 0.",
        "zh": "A point has zero area / 单点面积为0 = 0。"
      }
    },
    {
      "id": "practice-exam-q27",
      "question": {
        "en": "X ~ N(58, 49). Find P(X<48.9). Give 3 significant figures.",
        "zh": "X ~ N(58, 49)。求 P(X<48.9)。 保留3位有效数字。"
      },
      "options": [
        "0.0484",
        "0.1452",
        "0.9032",
        "0.0968"
      ],
      "correct": 3,
      "explanation": {
        "en": "Φ(-1.3) ≈ 0.0968.",
        "zh": "Φ(-1.3) ≈ 0.0968。"
      }
    },
    {
      "id": "practice-exam-q28",
      "question": {
        "en": "X ~ N(78, 64). Find the 90th percentile (3 s.f.).",
        "zh": "X ~ N(78, 64)。求第90百分位数（3位有效数字）。"
      },
      "options": [
        "44.15",
        "88.3",
        "176.6",
        "89.3"
      ],
      "correct": 1,
      "explanation": {
        "en": "78+8×Φ⁻¹(0.9) ≈ 88.3.",
        "zh": "78+8×Φ⁻¹(0.9) ≈ 88.3。"
      }
    },
    {
      "id": "practice-exam-q29",
      "question": {
        "en": "X ~ B(180, 0.4). Use a normal approximation with continuity correction to estimate P(X≤74). (3 s.f.).",
        "zh": "X ~ B(180, 0.4)。用带连续性修正的正态近似估计 P(X≤74)。（3位有效数字）。"
      },
      "options": [
        "0.972",
        "0.324",
        "0.352",
        "0.648"
      ],
      "correct": 3,
      "explanation": {
        "en": "Φ((74.5−72)/√43.2) ≈ 0.648. Exact binomial probability for comparison: 0.649717.",
        "zh": "Φ((74.5−72)/√43.2) ≈ 0.648。 精确二项概率（对照）：0.649717。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "Original practice paper · Question 1",
        "zh": "原创模拟卷 · 第1题"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · practice-exam-P01 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · practice-exam-P01 · 非 Cambridge 真题"
      },
      "marks": 5,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>Class widths: 5, 15, 15; frequencies: 35, 30, 45. Find the first frequency density.</p></div><div><b>(b)</b> <p>A histogram bar has width 15 and frequency density 2.0. Find its frequency.</p></div><div><b>(c)</b> <p>Class widths: 5, 15, 15; frequencies: 35, 30, 45. Find the total frequency.</p></div>",
        "zh": "<div><b>(a)</b> <p>组距：5, 15, 15；频数：35, 30, 45。求第一组频数密度。</p></div><div><b>(b)</b> <p>直方图某柱组距 15，频数密度 2.0，求频数。</p></div><div><b>(c)</b> <p>组距：5, 15, 15；频数：35, 30, 45。求总频数。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>35/5 = 7.</p><p><strong>Answer: 7</strong></p></div><div><b>(b)</b> <p>15 × 2.0 = 30.</p><p><strong>Answer: 30</strong></p></div><div><b>(c)</b> <p>35 + 30 + 45 = 110.</p><p><strong>Answer: 110</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>35/5 = 7。</p><p><strong>答案：7</strong></p></div><div><b>(b)</b> <p>15 × 2.0 = 30。</p><p><strong>答案：30</strong></p></div><div><b>(c)</b> <p>35 + 30 + 45 = 110。</p><p><strong>答案：110</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "Original practice paper · Question 2",
        "zh": "原创模拟卷 · 第2题"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · practice-exam-P02 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · practice-exam-P02 · 非 Cambridge 真题"
      },
      "marks": 5,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>Classes 0–10, 10–20, 20–30, 30–40, 40–50 have frequencies 10, 8, 16, 8, 7. Estimate Q1 by linear interpolation.</p></div><div><b>(b)</b> <p>Classes 0–10, 10–20, 20–30, 30–40, 40–50 have frequencies 10, 8, 16, 8, 7. Estimate the median by linear interpolation.</p></div><div><b>(c)</b> <p>Classes 0–10, 10–20, 20–30, 30–40, 40–50 have frequencies 10, 8, 16, 8, 7. Estimate Q3 by linear interpolation.</p></div>",
        "zh": "<div><b>(a)</b> <p>组距为10，从0到50的五组频数为 10, 8, 16, 8, 7。线性插值估计 下四分位数。</p></div><div><b>(b)</b> <p>组距为10，从0到50的五组频数为 10, 8, 16, 8, 7。线性插值估计 中位数。</p></div><div><b>(c)</b> <p>组距为10，从0到50的五组频数为 10, 8, 16, 8, 7。线性插值估计 上四分位数。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>10 + 10 × (12.25 − 10)/8 = 12.8125.</p><p><strong>Answer: 12.8125</strong></p></div><div><b>(b)</b> <p>20 + 10 × (24.5 − 18)/16 = 24.0625.</p><p><strong>Answer: 24.0625</strong></p></div><div><b>(c)</b> <p>30 + 10 × (36.75 − 34)/8 = 33.4375.</p><p><strong>Answer: 33.4375</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>10 + 10 × (12.25 − 10)/8 = 12.8125。</p><p><strong>答案：12.8125</strong></p></div><div><b>(b)</b> <p>20 + 10 × (24.5 − 18)/16 = 24.0625。</p><p><strong>答案：24.0625</strong></p></div><div><b>(c)</b> <p>30 + 10 × (36.75 − 34)/8 = 33.4375。</p><p><strong>答案：33.4375</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "Original practice paper · Question 3",
        "zh": "原创模拟卷 · 第3题"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · practice-exam-P03 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · practice-exam-P03 · 非 Cambridge 真题"
      },
      "marks": 5,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>Find the mean of 9, 11, 12, 16, 17.</p></div><div><b>(b)</b> <p>Grouped classes 0–10, 10–20, 20–30 have frequencies 9, 4, 6. Estimate the mean.</p></div><div><b>(c)</b> <p>Group A: 17 values, mean 12; group B: 5 values, mean 18. Find the combined mean. Give up to 6 significant figures if needed.</p></div>",
        "zh": "<div><b>(a)</b> <p>求 9, 11, 12, 16, 17 的平均数。</p></div><div><b>(b)</b> <p>三组 0–10、10–20、20–30 的频数为 9, 4, 6，估计平均数。</p></div><div><b>(c)</b> <p>A组 17 个数，均值 12；B组 5 个数，均值 18。求合并均值。 必要时保留6位有效数字。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>(9 + 11 + 12 + 16 + 17)/5 = 13.</p><p><strong>Answer: 13</strong></p></div><div><b>(b)</b> <p>(5×9 + 15×4 + 25×6)/19 ≈ 13.4211.</p><p><strong>Answer: 13.4211</strong></p></div><div><b>(c)</b> <p>(17×12+5×18)/22 ≈ 13.3636.</p><p><strong>Answer: 13.3636</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>(9 + 11 + 12 + 16 + 17)/5 = 13。</p><p><strong>答案：13</strong></p></div><div><b>(b)</b> <p>(5×9 + 15×4 + 25×6)/19 ≈ 13.4211。</p><p><strong>答案：13.4211</strong></p></div><div><b>(c)</b> <p>(17×12+5×18)/22 ≈ 13.3636。</p><p><strong>答案：13.3636</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "Original practice paper · Question 4",
        "zh": "原创模拟卷 · 第4题"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · practice-exam-P04 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · practice-exam-P04 · 非 Cambridge 真题"
      },
      "marks": 5,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>Data 10, 12, 14, 24. Using divisor n, find the variance.</p></div><div><b>(b)</b> <p>Data 10, 12, 14, 24. Using divisor n, find the standard deviation. Give up to 6 significant figures if needed.</p></div><div><b>(c)</b> <p>Data 10, 12, 14, 24. Using divisor n, find the variance after multiplying every value by 3.</p></div>",
        "zh": "<div><b>(a)</b> <p>数据 10, 12, 14, 24，使用分母 n，求 方差。</p></div><div><b>(b)</b> <p>数据 10, 12, 14, 24，使用分母 n，求 标准差。 必要时保留6位有效数字。</p></div><div><b>(c)</b> <p>数据 10, 12, 14, 24，使用分母 n，求 每个值乘3后的方差。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>(100+144+196+576)/4 − 15² = 29.</p><p><strong>Answer: 29</strong></p></div><div><b>(b)</b> <p>√29 ≈ 5.38516.</p><p><strong>Answer: 5.38516</strong></p></div><div><b>(c)</b> <p>3² × 29 = 261.</p><p><strong>Answer: 261</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>(100+144+196+576)/4 − 15² = 29。</p><p><strong>答案：29</strong></p></div><div><b>(b)</b> <p>√29 ≈ 5.38516。</p><p><strong>答案：5.38516</strong></p></div><div><b>(c)</b> <p>3² × 29 = 261。</p><p><strong>答案：261</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "Original practice paper · Question 5",
        "zh": "原创模拟卷 · 第5题"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · practice-exam-P05 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · practice-exam-P05 · 非 Cambridge 真题"
      },
      "marks": 5,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>A bag contains 9 red and 5 blue balls. Two are drawn without replacement. Find P(both red). Give up to 6 significant figures if needed.</p></div><div><b>(b)</b> <p>A bag contains 9 red and 5 blue balls. Two are drawn without replacement. Find P(exactly one red). Give up to 6 significant figures if needed.</p></div><div><b>(c)</b> <p>A bag contains 9 red and 5 blue balls. Two are drawn without replacement. Find P(at least one red). Give up to 6 significant figures if needed.</p></div>",
        "zh": "<div><b>(a)</b> <p>袋中红球 9 个、蓝球 5 个，不放回抽两次。求 P(均红)。 必要时保留6位有效数字。</p></div><div><b>(b)</b> <p>袋中红球 9 个、蓝球 5 个，不放回抽两次。求 P(恰一红)。 必要时保留6位有效数字。</p></div><div><b>(c)</b> <p>袋中红球 9 个、蓝球 5 个，不放回抽两次。求 P(至少一红)。 必要时保留6位有效数字。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>9/14×8/13 ≈ 0.395604.</p><p><strong>Answer: 0.395604</strong></p></div><div><b>(b)</b> <p>2×9/14×5/13 ≈ 0.494505.</p><p><strong>Answer: 0.494505</strong></p></div><div><b>(c)</b> <p>1−5/14×4/13 ≈ 0.89011.</p><p><strong>Answer: 0.89011</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>9/14×8/13 ≈ 0.395604。</p><p><strong>答案：0.395604</strong></p></div><div><b>(b)</b> <p>2×9/14×5/13 ≈ 0.494505。</p><p><strong>答案：0.494505</strong></p></div><div><b>(c)</b> <p>1−5/14×4/13 ≈ 0.89011。</p><p><strong>答案：0.89011</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "Original practice paper · Question 6",
        "zh": "原创模拟卷 · 第6题"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · practice-exam-P06 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · practice-exam-P06 · 非 Cambridge 真题"
      },
      "marks": 5,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>Choose 2 from 10 boys and 2 from 5 girls. How many committees?</p></div><div><b>(b)</b> <p>Choose 3 from 10 boys and 5 girls, with at least one boy. How many groups?</p></div><div><b>(c)</b> <p>A group of 3 is selected uniformly from 10 boys and 5 girls. Find P(exactly 2 boys). Give up to 6 significant figures if needed.</p></div>",
        "zh": "<div><b>(a)</b> <p>从 10 名男生中选2名、5 名女生中选2名，有多少委员会？</p></div><div><b>(b)</b> <p>从 10 名男生、5 名女生中选3名，至少一名男生，有多少组？</p></div><div><b>(c)</b> <p>从 10 名男生、5 名女生中等可能选3人，求恰有2名男生的概率。 必要时保留6位有效数字。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>C(10,2)×C(5,2) = 450.</p><p><strong>Answer: 450</strong></p></div><div><b>(b)</b> <p>C(15,3)−C(5,3) = 445.</p><p><strong>Answer: 445</strong></p></div><div><b>(c)</b> <p>C(10,2)×C(5,1)/C(15,3) ≈ 0.494505.</p><p><strong>Answer: 0.494505</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>C(10,2)×C(5,2) = 450。</p><p><strong>答案：450</strong></p></div><div><b>(b)</b> <p>C(15,3)−C(5,3) = 445。</p><p><strong>答案：445</strong></p></div><div><b>(c)</b> <p>C(10,2)×C(5,1)/C(15,3) ≈ 0.494505。</p><p><strong>答案：0.494505</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "Original practice paper · Question 7",
        "zh": "原创模拟卷 · 第7题"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · practice-exam-P07 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · practice-exam-P07 · 非 Cambridge 真题"
      },
      "marks": 5,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>X takes 0, 1, 3 with probabilities 0.24, 0.4, 0.36. Find E(X).</p></div><div><b>(b)</b> <p>X takes 0, 1, 3 with probabilities 0.24, 0.4, 0.36. Find E(X²).</p></div><div><b>(c)</b> <p>X takes 0, 1, 3 with probabilities 0.24, 0.4, 0.36. Find Var(X).</p></div>",
        "zh": "<div><b>(a)</b> <p>X取0、1、3，概率依次为 0.24, 0.4, 0.36。求 E(X)。</p></div><div><b>(b)</b> <p>X取0、1、3，概率依次为 0.24, 0.4, 0.36。求 E(X²)。</p></div><div><b>(c)</b> <p>X取0、1、3，概率依次为 0.24, 0.4, 0.36。求 Var(X)。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>0×0.24+1×0.4+3×0.36 = 1.48.</p><p><strong>Answer: 1.48</strong></p></div><div><b>(b)</b> <p>0²×0.24+1²×0.4+3²×0.36 = 3.64.</p><p><strong>Answer: 3.64</strong></p></div><div><b>(c)</b> <p>3.64−1.48² = 1.4496.</p><p><strong>Answer: 1.4496</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>0×0.24+1×0.4+3×0.36 = 1.48。</p><p><strong>答案：1.48</strong></p></div><div><b>(b)</b> <p>0²×0.24+1²×0.4+3²×0.36 = 3.64。</p><p><strong>答案：3.64</strong></p></div><div><b>(c)</b> <p>3.64−1.48² = 1.4496。</p><p><strong>答案：1.4496</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "Original practice paper · Question 8",
        "zh": "原创模拟卷 · 第8题"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · practice-exam-P08 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · practice-exam-P08 · 非 Cambridge 真题"
      },
      "marks": 5,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>X ~ B(14, 0.3). Find P(X=2). Give 3 significant figures.</p></div><div><b>(b)</b> <p>X ~ B(14, 0.3). Find P(X≤2). Give 3 significant figures.</p></div><div><b>(c)</b> <p>X ~ B(14, 0.3). Find P(X≥1). Give 3 significant figures.</p></div>",
        "zh": "<div><b>(a)</b> <p>X ~ B(14, 0.3)。求 P(X=2)。 保留3位有效数字。</p></div><div><b>(b)</b> <p>X ~ B(14, 0.3)。求 P(X≤2)。 保留3位有效数字。</p></div><div><b>(c)</b> <p>X ~ B(14, 0.3)。求 P(X≥1)。 保留3位有效数字。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>C(14,2)×0.3²×0.7^12 ≈ 0.113.</p><p><strong>Answer: 0.113</strong></p></div><div><b>(b)</b> <p>Σ(k=0…2) C(14,k)×0.3^k×0.7^(14−k) ≈ 0.161.</p><p><strong>Answer: 0.161</strong></p></div><div><b>(c)</b> <p>1−0.7^14 ≈ 0.993.</p><p><strong>Answer: 0.993</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>C(14,2)×0.3²×0.7^12 ≈ 0.113。</p><p><strong>答案：0.113</strong></p></div><div><b>(b)</b> <p>Σ(k=0…2) C(14,k)×0.3^k×0.7^(14−k) ≈ 0.161。</p><p><strong>答案：0.161</strong></p></div><div><b>(c)</b> <p>1−0.7^14 ≈ 0.993。</p><p><strong>答案：0.993</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "Original practice paper · Question 9",
        "zh": "原创模拟卷 · 第9题"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · practice-exam-P09 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · practice-exam-P09 · 非 Cambridge 真题"
      },
      "marks": 5,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>Independent trials have success probability 0.35. X is the trial number of the first success. Find P(X=8). Give 3 significant figures.</p></div><div><b>(b)</b> <p>Independent trials have success probability 0.35. X is the trial number of the first success. Find P(X&gt;8). Give 3 significant figures.</p></div><div><b>(c)</b> <p>Independent trials have success probability 0.35. X is the trial number of the first success. Find E(X). Give 3 significant figures.</p></div>",
        "zh": "<div><b>(a)</b> <p>独立试验每次成功概率 0.35，X 为首次成功的试验序号。求 P(X=8)。 保留3位有效数字。</p></div><div><b>(b)</b> <p>独立试验每次成功概率 0.35，X 为首次成功的试验序号。求 P(X&gt;8)。 保留3位有效数字。</p></div><div><b>(c)</b> <p>独立试验每次成功概率 0.35，X 为首次成功的试验序号。求 E(X)。 保留3位有效数字。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>(1−0.35)^7×0.35 ≈ 0.0172.</p><p><strong>Answer: 0.0172</strong></p></div><div><b>(b)</b> <p>(1−0.35)^8 ≈ 0.0319.</p><p><strong>Answer: 0.0319</strong></p></div><div><b>(c)</b> <p>1/0.35 ≈ 2.86.</p><p><strong>Answer: 2.86</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>(1−0.35)^7×0.35 ≈ 0.0172。</p><p><strong>答案：0.0172</strong></p></div><div><b>(b)</b> <p>(1−0.35)^8 ≈ 0.0319。</p><p><strong>答案：0.0319</strong></p></div><div><b>(c)</b> <p>1/0.35 ≈ 2.86。</p><p><strong>答案：2.86</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "Original practice paper · Question 10",
        "zh": "原创模拟卷 · 第10题"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · practice-exam-P10 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · practice-exam-P10 · 非 Cambridge 真题"
      },
      "marks": 5,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>X ~ B(140, 0.4). Use a normal approximation with continuity correction to estimate P(X≤58). (3 s.f.).</p></div><div><b>(b)</b> <p>X ~ B(140, 0.4). Use a normal approximation with continuity correction to estimate P(X≥58). (3 s.f.).</p></div><div><b>(c)</b> <p>X ~ B(140, 0.4). Use a normal approximation with continuity correction to estimate P(53≤X≤58). (3 s.f.).</p></div>",
        "zh": "<div><b>(a)</b> <p>X ~ B(140, 0.4)。用带连续性修正的正态近似估计 P(X≤58)。（3位有效数字）。</p></div><div><b>(b)</b> <p>X ~ B(140, 0.4)。用带连续性修正的正态近似估计 P(X≥58)。（3位有效数字）。</p></div><div><b>(c)</b> <p>X ~ B(140, 0.4)。用带连续性修正的正态近似估计 P(53≤X≤58)。（3位有效数字）。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>Φ((58.5−56)/√33.6) ≈ 0.667. Exact binomial probability for comparison: 0.668499.</p><p><strong>Answer: 0.667</strong></p></div><div><b>(b)</b> <p>1−Φ((57.5−56)/√33.6) ≈ 0.398. Exact binomial probability for comparison: 0.395887.</p><p><strong>Answer: 0.398</strong></p></div><div><b>(c)</b> <p>Φ((58.5−56)/√33.6)−Φ((52.5−56)/√33.6) ≈ 0.394. Exact binomial probability for comparison: 0.394212.</p><p><strong>Answer: 0.394</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>Φ((58.5−56)/√33.6) ≈ 0.667。 精确二项概率（对照）：0.668499。</p><p><strong>答案：0.667</strong></p></div><div><b>(b)</b> <p>1−Φ((57.5−56)/√33.6) ≈ 0.398。 精确二项概率（对照）：0.395887。</p><p><strong>答案：0.398</strong></p></div><div><b>(c)</b> <p>Φ((58.5−56)/√33.6)−Φ((52.5−56)/√33.6) ≈ 0.394。 精确二项概率（对照）：0.394212。</p><p><strong>答案：0.394</strong></p></div>"
      }
    }
  ],
  "references": []
};

// MITS AUTO PLACEHOLDER NOTICE BEGIN
(function () {
  var v = window.MITS_CONTENT["practice-exam"].videos[0];
  if (v && typeof v.src === "string" && v.src.split(/[?#]/)[0].endsWith("/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4")) {
    v.description = {en: "Temporary preview: this video is from Topic 1.4 (cumulative frequency graphs), not the current lesson.", zh: "临时预览：当前视频来自 1.4 累积频数图，并非本课对应视频。"};
  }
})();
// MITS AUTO PLACEHOLDER NOTICE END
