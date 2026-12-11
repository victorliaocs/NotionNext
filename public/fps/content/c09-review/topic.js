window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c09-review"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/bb32e4375001834830753021709/Gk3SAi3l3kkA.mp4",
      "description": {
        "en": "Temporary video from S1 (c01-t02), NOT the current Further Statistics lesson. Replace the src in this topic.js.",
        "zh": "临时借用 S1（c01-t02）视频，并非本节 Further Statistics 教学内容。请替换本 topic.js 的 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "End-of-chapter review exercise 9 · Explore 1",
        "zh": "第 9 章章末复习 · 方法探究 1"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Eight interactive scenarios: change the data, predict and reveal the computation.",
        "zh": "八组互动情境：切换数据、预测结果、揭晓计算。"
      }
    }
  ],
  "notes": {
    "en": "<h2>End-of-chapter review exercise 9</h2><h3>01 · Learning objectives</h3><p>Understand the definitions, select a valid method, calculate accurately, and interpret results in context.</p><h3>02 · Core concepts</h3><h4>9.1 t-distribution</h4><p>For an independent normal sample with unknown population variance, standardising the sample mean using the sample standard deviation gives a Student t statistic with n−1 degrees of freedom under the null. The t distribution is symmetric with heavier tails than the normal.</p><h4>9.2 Hypothesis tests concerning the difference in means</h4><p>For two independent normal populations with unknown but equal variances, pool the two sample variances. Under equal means the standardised difference follows a t distribution. If equal variances are not justified, the pooled method is not appropriate.</p><h4>9.3 Paired t-tests</h4><p>For paired measurements compute within-pair differences, then perform a one-sample t test on the differences. The differences must be independent across pairs and normally distributed for the exact small-sample test.</p><h4>9.4 Confidence intervals for the mean of a small sample</h4><p>With an independent normal sample and unknown population standard deviation, a two-sided t confidence interval uses the sample mean, standard error and a critical value. Confidence refers to long-run coverage of the procedure, not a probability assigned to a fixed parameter after observing the interval.</p><h4>9.5 Confidence intervals for the difference in means</h4><p>For independent normal samples with equal unknown variances, construct the pooled t interval for the difference of population means. For paired data use a one-sample interval for the differences instead.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>9.1</b> \\(T=\\frac{\\bar X-\\mu_0}{S/\\sqrt n}\\sim t_{n-1},\\quad S^2=\\frac{\\sum(x_i-\\bar x)^2}{n-1}\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>9.2</b> \\(s_p^2=\\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2},\\quad t=\\frac{\\bar x_1-\\bar x_2}{s_p\\sqrt{1/n_1+1/n_2}},\\quad \\nu=n_1+n_2-2\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>9.3</b> \\(d_i=x_i-y_i,\\quad t=\\frac{\\bar d-\\mu_{d,0}}{s_d/\\sqrt n},\\quad \\nu=n-1\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>9.4</b> \\(\\bar x\\pm t_{1-\\alpha/2,n-1}\\frac{s}{\\sqrt n}\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>9.5</b> \\((\\bar x_1-\\bar x_2)\\pm t_{1-\\alpha/2,\\nu}s_p\\sqrt{1/n_1+1/n_2}\\)</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>An independent normal sample has n=10, mean=17, s=2 (population SD unknown). Test H₀: μ=20. Find t.</p><p>t=(17−20)/(2/√10)=-4.7434.</p><p><strong>Answer: -4.7434</strong></p><h4>Example 2</h4><p>Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(10,18,3), (n₂,x̄₂,s₂)=(11,20,7). Find the two-sided p-value for equal means.</p><p>ν=19; sₚ²=[9·3²+10·7²]/19=30.053; SE=2.3953. t=-0.83498; p=0.41411.</p><p><strong>Answer: 0.41411</strong></p><h4>Example 3</h4><p>Independent normally distributed paired differences (after−before): -1, 6, 2, 7, 4, 1, 3, -2, 6, 7, 3, 2, 4, -1, 7, 5, -3, 9. Find the mean difference.</p><p>Mean d=3.2778, s_d=3.4778, ν=17; t=d̄/(s_d/√18)=3.9987.</p><p><strong>Answer: 3.2778</strong></p><h4>Example 4</h4><p>An independent normal sample has n=12, mean=22, s=6 (population SD unknown). Find the lower endpoint of a 98% two-sided CI.</p><p>ν=11; t*=2.7181; SE=6/√12=1.7321. CI = 22±4.7079 = (17.292, 26.708).</p><p><strong>Answer: 17.292</strong></p><h4>Example 5</h4><p>Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(13,16,5), (n₂,x̄₂,s₂)=(9,20,4). Find the upper endpoint of the 98% CI for μ₁−μ₂.</p><p>ν=20; sₚ²=[12·5²+8·4²]/20=21.4; SE=2.006. t*=2.528; CI=-4±5.0711=(-9.0711, 1.0711).</p><p><strong>Answer: 1.0711</strong></p><h3>05 · Common errors and exam advice</h3><ul><li>For a two-tailed test, split α between both tails.</li><li>Do not pool standard deviations directly; pool variances.</li><li>Use the SD of differences, not the two separate SDs.</li><li>Use s/√n, not s; the critical value depends on degrees of freedom.</li><li>A confidence interval containing zero does not prove equality.</li></ul><h3>06 · Check your understanding</h3><p>Complete the labs, then the mastery quiz; reattempt every wrong answer until mastery. Attempt the original exam-style practice without opening the solutions. Numerical options are rounded to 5 significant figures.</p><h3>07 · Further reading</h3><p>Refer to the textbook section listed at the top of this page. This is original supplementary material, not the textbook or official past papers.</p>",
    "zh": "<h2>第 9 章章末复习</h2><h3>01 · 学习目标</h3><p>理解定义、选择适用方法、准确计算并结合情境解释结论。</p><h3>02 · 核心知识</h3><h4>9.1 t 分布</h4><p>独立正态样本、总体方差未知时，以样本标准差标准化样本均值，在原假设下得到自由度 n−1 的 t 统计量。t 分布对称，尾部比正态分布更厚。</p><h4>9.2 关于均值差的假设检验</h4><p>两个独立正态总体的方差未知但相等时，合并样本方差；原假设均值相等时，标准化均值差服从 t 分布。若等方差假设不合理，不宜使用合并方差法。</p><h4>9.3 配对 t 检验</h4><p>对于配对测量，先计算每对差值，再对差值作单样本 t 检验。精确小样本检验要求各对差值独立且服从正态分布。</p><h4>9.4 小样本均值的置信区间</h4><p>独立正态样本且总体标准差未知时，双侧 t 置信区间由样本均值、标准误与临界值构成。置信水平表示方法的长期覆盖率，而非观测区间后给固定参数赋予概率。</p><h4>9.5 均值差的置信区间</h4><p>独立正态样本、总体方差未知但相等时，用合并 t 区间估计总体均值差；若为配对数据，应改用差值的单样本区间。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>9.1</b> \\(T=\\frac{\\bar X-\\mu_0}{S/\\sqrt n}\\sim t_{n-1},\\quad S^2=\\frac{\\sum(x_i-\\bar x)^2}{n-1}\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>9.2</b> \\(s_p^2=\\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2},\\quad t=\\frac{\\bar x_1-\\bar x_2}{s_p\\sqrt{1/n_1+1/n_2}},\\quad \\nu=n_1+n_2-2\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>9.3</b> \\(d_i=x_i-y_i,\\quad t=\\frac{\\bar d-\\mu_{d,0}}{s_d/\\sqrt n},\\quad \\nu=n-1\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>9.4</b> \\(\\bar x\\pm t_{1-\\alpha/2,n-1}\\frac{s}{\\sqrt n}\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>9.5</b> \\((\\bar x_1-\\bar x_2)\\pm t_{1-\\alpha/2,\\nu}s_p\\sqrt{1/n_1+1/n_2}\\)</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>独立正态样本 n=10，样本均值=17，s=2（总体标准差未知）。 检验 H₀: μ=20，求 t。</p><p>t=(17−20)/(2/√10)=-4.7434。</p><p><strong>答案：-4.7434</strong></p><h4>例题 2</h4><p>独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(10,18,3)，(n₂,x̄₂,s₂)=(11,20,7)。 检验均值相等，求双侧 p 值。</p><p>ν=19；sₚ²=[9·3²+10·7²]/19=30.053；标准误=2.3953。 t=-0.83498；p=0.41411。</p><p><strong>答案：0.41411</strong></p><h4>例题 3</h4><p>各对差值独立且服从正态分布（后−前）：-1, 6, 2, 7, 4, 1, 3, -2, 6, 7, 3, 2, 4, -1, 7, 5, -3, 9。 求差值均值。</p><p>差值均值=3.2778，s_d=3.4778，ν=17；t=d̄/(s_d/√18)=3.9987。</p><p><strong>答案：3.2778</strong></p><h4>例题 4</h4><p>独立正态样本 n=12，样本均值=22，s=6（总体标准差未知）。 求 98% 双侧置信区间的下限。</p><p>ν=11，t*=2.7181，标准误=1.7321。区间为 22±4.7079=(17.292, 26.708)。</p><p><strong>答案：17.292</strong></p><h4>例题 5</h4><p>独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(13,16,5)，(n₂,x̄₂,s₂)=(9,20,4)。 求 μ₁−μ₂ 的 98% 置信区间上限。</p><p>ν=20；sₚ²=[12·5²+8·4²]/20=21.4；标准误=2.006。 t*=2.528；区间=-4±5.0711=(-9.0711, 1.0711)。</p><p><strong>答案：1.0711</strong></p><h3>05 · 常见错误与考试建议</h3><ul><li>双尾检验需将显著性水平 α 分配到两尾。</li><li>不要直接合并标准差，应合并方差。</li><li>使用差值的标准差，而非两组分别的标准差。</li><li>使用 s/√n 而非 s，临界值取决于自由度。</li><li>置信区间包含零并不能证明均值相等。</li></ul><h3>06 · 自我检查</h3><p>完成互动实验和错题循环，直至全部答对。独立完成原创考试风格练习后再看解析。数值选项按 5 位有效数字显示。</p><h3>07 · 延伸阅读</h3><p>参阅本页顶部对应的教材章节。本讲义为原创辅助材料，不是教材原文或官方真题。</p>"
  },
  "quiz": [
    {
      "id": "c09-review-q01",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "A two-tailed test uses α in each tail.",
          "zh": "双侧检验每尾均用 α。"
        },
        {
          "en": "Degrees of freedom always equal n.",
          "zh": "自由度总为 n。"
        },
        {
          "en": "A t distribution has heavier tails than the standard normal.",
          "zh": "t 分布的尾部比标准正态更厚。"
        },
        {
          "en": "The t distribution is asymmetric.",
          "zh": "t 分布不对称。"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "A t distribution has heavier tails than the standard normal. For an independent normal sample with unknown population variance, standardising the sample mean using the sample standard deviation gives a Student t statistic with n−1 degrees of freedom under the null. The t distribution is symmetric with heavier tails than the normal.",
        "zh": "t 分布的尾部比标准正态更厚。独立正态样本、总体方差未知时，以样本标准差标准化样本均值，在原假设下得到自由度 n−1 的 t 统计量。t 分布对称，尾部比正态分布更厚。"
      }
    },
    {
      "id": "c09-review-q02",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "Pooled t requires equal sample sizes.",
          "zh": "合并 t 检验要求样本量相等。"
        },
        {
          "en": "Pooled t requires equal population variances.",
          "zh": "合并 t 检验要求总体方差相等。"
        },
        {
          "en": "The degrees of freedom are n₁+n₂.",
          "zh": "自由度为 n₁+n₂。"
        },
        {
          "en": "Pool the two sample means to compute t.",
          "zh": "求 t 应合并两个样本均值。"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Pooled t requires equal population variances. For two independent normal populations with unknown but equal variances, pool the two sample variances. Under equal means the standardised difference follows a t distribution. If equal variances are not justified, the pooled method is not appropriate.",
        "zh": "合并 t 检验要求总体方差相等。两个独立正态总体的方差未知但相等时，合并样本方差；原假设均值相等时，标准化均值差服从 t 分布。若等方差假设不合理，不宜使用合并方差法。"
      }
    },
    {
      "id": "c09-review-q03",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "A paired test ignores matching.",
          "zh": "配对检验忽略配对关系。"
        },
        {
          "en": "The two sample SDs must be equal.",
          "zh": "两组样本标准差必须相等。"
        },
        {
          "en": "Use n₁+n₂−2 degrees of freedom.",
          "zh": "使用 n₁+n₂−2 个自由度。"
        },
        {
          "en": "A paired test uses within-pair differences.",
          "zh": "配对检验使用每对的差值。"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "A paired test uses within-pair differences. For paired measurements compute within-pair differences, then perform a one-sample t test on the differences. The differences must be independent across pairs and normally distributed for the exact small-sample test.",
        "zh": "配对检验使用每对的差值。对于配对测量，先计算每对差值，再对差值作单样本 t 检验。精确小样本检验要求各对差值独立且服从正态分布。"
      }
    },
    {
      "id": "c09-review-q04",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "The population mean changes after sampling.",
          "zh": "抽样后总体均值改变。"
        },
        {
          "en": "The standard error is always s.",
          "zh": "标准误总为 s。"
        },
        {
          "en": "A 95% CI contains 95% of observations.",
          "zh": "95% 置信区间包含 95% 的观测值。"
        },
        {
          "en": "Confidence describes long-run coverage.",
          "zh": "置信水平描述长期覆盖率。"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Confidence describes long-run coverage. With an independent normal sample and unknown population standard deviation, a two-sided t confidence interval uses the sample mean, standard error and a critical value. Confidence refers to long-run coverage of the procedure, not a probability assigned to a fixed parameter after observing the interval.",
        "zh": "置信水平描述长期覆盖率。独立正态样本且总体标准差未知时，双侧 t 置信区间由样本均值、标准误与临界值构成。置信水平表示方法的长期覆盖率，而非观测区间后给固定参数赋予概率。"
      }
    },
    {
      "id": "c09-review-q05",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "A two-sided 95% CI excluding zero rejects equal means at 5% using the matching test.",
          "zh": "匹配检验条件下，95% 双侧区间不含零可在 5% 水平拒绝均值相等。"
        },
        {
          "en": "Containing zero proves equal means.",
          "zh": "包含零证明均值相等。"
        },
        {
          "en": "The interval estimates individual observations.",
          "zh": "区间估计单个观测值。"
        },
        {
          "en": "The CI centre is always zero.",
          "zh": "区间中心总为零。"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "A two-sided 95% CI excluding zero rejects equal means at 5% using the matching test. For independent normal samples with equal unknown variances, construct the pooled t interval for the difference of population means. For paired data use a one-sample interval for the differences instead.",
        "zh": "匹配检验条件下，95% 双侧区间不含零可在 5% 水平拒绝均值相等。独立正态样本、总体方差未知但相等时，用合并 t 区间估计总体均值差；若为配对数据，应改用差值的单样本区间。"
      }
    },
    {
      "id": "c09-review-q06",
      "question": {
        "en": "An independent normal sample has n=18, mean=23, s=5 (population SD unknown). For H₀: μ=20 vs μ≠20, find the two-sided p-value.",
        "zh": "独立正态样本 n=18，样本均值=23，s=5（总体标准差未知）。 H₀: μ=20，H₁: μ≠20，求双侧 p 值。"
      },
      "options": [
        {
          "en": "0.020899",
          "zh": "0.020899"
        },
        {
          "en": "0.344",
          "zh": "0.344"
        },
        {
          "en": "0.01045",
          "zh": "0.01045"
        },
        {
          "en": "0.015674",
          "zh": "0.015674"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "t=2.5456, ν=17. p=2P(T≥|2.5456|)=0.020899.",
        "zh": "t=2.5456，ν=17。p=2P(T≥|2.5456|)=0.020899。"
      }
    },
    {
      "id": "c09-review-q07",
      "question": {
        "en": "Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(14,16,7), (n₂,x̄₂,s₂)=(14,20,6). Find the pooled variance.",
        "zh": "独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(14,16,7)，(n₂,x̄₂,s₂)=(14,20,6)。 求合并方差。"
      },
      "options": [
        {
          "en": "53.125",
          "zh": "53.125"
        },
        {
          "en": "31.875",
          "zh": "31.875"
        },
        {
          "en": "42.5",
          "zh": "42.5"
        },
        {
          "en": "63.75",
          "zh": "63.75"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "ν=26; sₚ²=[13·7²+13·6²]/26=42.5; SE=2.464.",
        "zh": "ν=26；sₚ²=[13·7²+13·6²]/26=42.5；标准误=2.464。"
      }
    },
    {
      "id": "c09-review-q08",
      "question": {
        "en": "Independent normally distributed paired differences (after−before): 4, 10, -5, 4, -2, 2, -3, 0, 9, 7, 5, 9, -3, -5, 3, -2, -1, -5, -5, 2. Find the t statistic for zero mean difference.",
        "zh": "各对差值独立且服从正态分布（后−前）：4, 10, -5, 4, -2, 2, -3, 0, 9, 7, 5, 9, -3, -5, 3, -2, -1, -5, -5, 2。 检验差值总体均值为零，求 t 统计量。"
      },
      "options": [
        {
          "en": "0.79815",
          "zh": "0.79815"
        },
        {
          "en": "1.5963",
          "zh": "1.5963"
        },
        {
          "en": "1.0642",
          "zh": "1.0642"
        },
        {
          "en": "1.3302",
          "zh": "1.3302"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Mean d=1.2, s_d=5.043, ν=19; t=d̄/(s_d/√20)=1.0642.",
        "zh": "差值均值=1.2，s_d=5.043，ν=19；t=d̄/(s_d/√20)=1.0642。"
      }
    },
    {
      "id": "c09-review-q09",
      "question": {
        "en": "An independent normal sample has n=14, mean=24, s=6 (population SD unknown). Find the upper endpoint of a 90% two-sided CI.",
        "zh": "独立正态样本 n=14，样本均值=24，s=6（总体标准差未知）。 求 90% 双侧置信区间的上限。"
      },
      "options": [
        {
          "en": "40.26",
          "zh": "40.26"
        },
        {
          "en": "26.84",
          "zh": "26.84"
        },
        {
          "en": "20.13",
          "zh": "20.13"
        },
        {
          "en": "33.55",
          "zh": "33.55"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "ν=13; t*=1.7709; SE=6/√14=1.6036. CI = 24±2.8398 = (21.16, 26.84).",
        "zh": "ν=13，t*=1.7709，标准误=1.6036。区间为 24±2.8398=(21.16, 26.84)。"
      }
    },
    {
      "id": "c09-review-q10",
      "question": {
        "en": "Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(19,24,4), (n₂,x̄₂,s₂)=(17,20,2). Find the half-width of the 95% CI for μ₁−μ₂.",
        "zh": "独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(19,24,4)，(n₂,x̄₂,s₂)=(17,20,2)。 求 μ₁−μ₂ 的 95% 置信区间半宽。"
      },
      "options": [
        {
          "en": "2.7287",
          "zh": "2.7287"
        },
        {
          "en": "2.183",
          "zh": "2.183"
        },
        {
          "en": "3.2745",
          "zh": "3.2745"
        },
        {
          "en": "1.6372",
          "zh": "1.6372"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "ν=34; sₚ²=[18·4²+16·2²]/34=10.353; SE=1.0742. t*=2.0322; CI=4±2.183=(1.817, 6.183).",
        "zh": "ν=34；sₚ²=[18·4²+16·2²]/34=10.353；标准误=1.0742。 t*=2.0322；区间=4±2.183=(1.817, 6.183)。"
      }
    },
    {
      "id": "c09-review-q11",
      "question": {
        "en": "An independent normal sample has n=9, mean=21, s=8 (population SD unknown). Test H₀: μ=20. Find t.",
        "zh": "独立正态样本 n=9，样本均值=21，s=8（总体标准差未知）。 检验 H₀: μ=20，求 t。"
      },
      "options": [
        {
          "en": "0.375",
          "zh": "0.375"
        },
        {
          "en": "0.58125",
          "zh": "0.58125"
        },
        {
          "en": "0.1875",
          "zh": "0.1875"
        },
        {
          "en": "0.28125",
          "zh": "0.28125"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "t=(21−20)/(8/√9)=0.375.",
        "zh": "t=(21−20)/(8/√9)=0.375。"
      }
    },
    {
      "id": "c09-review-q12",
      "question": {
        "en": "Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(8,24,3), (n₂,x̄₂,s₂)=(18,20,2). Find the two-sided p-value for equal means.",
        "zh": "独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(8,24,3)，(n₂,x̄₂,s₂)=(18,20,2)。 检验均值相等，求双侧 p 值。"
      },
      "options": [
        {
          "en": "0.33033",
          "zh": "0.33033"
        },
        {
          "en": "0.00036701",
          "zh": "0.00036701"
        },
        {
          "en": "0.00048935",
          "zh": "0.00048935"
        },
        {
          "en": "0.00024468",
          "zh": "0.00024468"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "ν=24; sₚ²=[7·3²+17·2²]/24=5.4583; SE=0.99274. t=4.0293; p=0.00048935.",
        "zh": "ν=24；sₚ²=[7·3²+17·2²]/24=5.4583；标准误=0.99274。 t=4.0293；p=0.00048935。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. t-distribution",
        "zh": "1. t 分布"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c09-review-P1 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c09-review-P1 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>An independent normal sample has n=19, mean=25, s=5 (population SD unknown). Test H₀: μ=20. Find t.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>独立正态样本 n=19，样本均值=25，s=5（总体标准差未知）。 检验 H₀: μ=20，求 t。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(T=\\frac{\\bar X-\\mu_0}{S/\\sqrt n}\\sim t_{n-1},\\quad S^2=\\frac{\\sum(x_i-\\bar x)^2}{n-1}\\) [1]</p><p><b>(b)</b> t=(25−20)/(5/√19)=4.3589. <strong>4.3589</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(T=\\frac{\\bar X-\\mu_0}{S/\\sqrt n}\\sim t_{n-1},\\quad S^2=\\frac{\\sum(x_i-\\bar x)^2}{n-1}\\) [1]</p><p><b>(b)</b> t=(25−20)/(5/√19)=4.3589。 <strong>4.3589</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "2. Hypothesis tests concerning the difference in means",
        "zh": "2. 关于均值差的假设检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c09-review-P2 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c09-review-P2 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(13,18,7), (n₂,x̄₂,s₂)=(9,20,4). Find the two-sided p-value for equal means.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(13,18,7)，(n₂,x̄₂,s₂)=(9,20,4)。 检验均值相等，求双侧 p 值。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(s_p^2=\\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2},\\quad t=\\frac{\\bar x_1-\\bar x_2}{s_p\\sqrt{1/n_1+1/n_2}},\\quad \\nu=n_1+n_2-2\\) [1]</p><p><b>(b)</b> ν=20; sₚ²=[12·7²+8·4²]/20=35.8; SE=2.5945. t=-0.77085; p=0.44981. <strong>0.44981</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(s_p^2=\\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2},\\quad t=\\frac{\\bar x_1-\\bar x_2}{s_p\\sqrt{1/n_1+1/n_2}},\\quad \\nu=n_1+n_2-2\\) [1]</p><p><b>(b)</b> ν=20；sₚ²=[12·7²+8·4²]/20=35.8；标准误=2.5945。 t=-0.77085；p=0.44981。 <strong>0.44981</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "3. Paired t-tests",
        "zh": "3. 配对 t 检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c09-review-P3 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c09-review-P3 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent normally distributed paired differences (after−before): -1, 8, -2, -3, -3, 8, -5, 10, 5, -1, 10, -2, 8, 6, 2, 7, 4, -4, 0, 4. Find the mean difference.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>各对差值独立且服从正态分布（后−前）：-1, 8, -2, -3, -3, 8, -5, 10, 5, -1, 10, -2, 8, 6, 2, 7, 4, -4, 0, 4。 求差值均值。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(d_i=x_i-y_i,\\quad t=\\frac{\\bar d-\\mu_{d,0}}{s_d/\\sqrt n},\\quad \\nu=n-1\\) [1]</p><p><b>(b)</b> Mean d=2.55, s_d=5.0103, ν=19; t=d̄/(s_d/√20)=2.2761. <strong>2.55</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(d_i=x_i-y_i,\\quad t=\\frac{\\bar d-\\mu_{d,0}}{s_d/\\sqrt n},\\quad \\nu=n-1\\) [1]</p><p><b>(b)</b> 差值均值=2.55，s_d=5.0103，ν=19；t=d̄/(s_d/√20)=2.2761。 <strong>2.55</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "4. Confidence intervals for the mean of a small sample",
        "zh": "4. 小样本均值的置信区间"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c09-review-P4 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c09-review-P4 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>An independent normal sample has n=12, mean=18, s=8 (population SD unknown). Find the lower endpoint of a 98% two-sided CI.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>独立正态样本 n=12，样本均值=18，s=8（总体标准差未知）。 求 98% 双侧置信区间的下限。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(\\bar x\\pm t_{1-\\alpha/2,n-1}\\frac{s}{\\sqrt n}\\) [1]</p><p><b>(b)</b> ν=11; t*=2.7181; SE=8/√12=2.3094. CI = 18±6.2771 = (11.723, 24.277). <strong>11.723</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(\\bar x\\pm t_{1-\\alpha/2,n-1}\\frac{s}{\\sqrt n}\\) [1]</p><p><b>(b)</b> ν=11，t*=2.7181，标准误=2.3094。区间为 18±6.2771=(11.723, 24.277)。 <strong>11.723</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "5. Confidence intervals for the difference in means",
        "zh": "5. 均值差的置信区间"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c09-review-P5 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c09-review-P5 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(18,24,5), (n₂,x̄₂,s₂)=(11,20,4). Find the upper endpoint of the 90% CI for μ₁−μ₂.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(18,24,5)，(n₂,x̄₂,s₂)=(11,20,4)。 求 μ₁−μ₂ 的 90% 置信区间上限。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\((\\bar x_1-\\bar x_2)\\pm t_{1-\\alpha/2,\\nu}s_p\\sqrt{1/n_1+1/n_2}\\) [1]</p><p><b>(b)</b> ν=27; sₚ²=[17·5²+10·4²]/27=21.667; SE=1.7814. t*=1.7033; CI=4±3.0342=(0.96575, 7.0342). <strong>7.0342</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\((\\bar x_1-\\bar x_2)\\pm t_{1-\\alpha/2,\\nu}s_p\\sqrt{1/n_1+1/n_2}\\) [1]</p><p><b>(b)</b> ν=27；sₚ²=[17·5²+10·4²]/27=21.667；标准误=1.7814。 t*=1.7033；区间=4±3.0342=(0.96575, 7.0342)。 <strong>7.0342</strong> [3]</p>"
      }
    }
  ],
  "references": []
};
