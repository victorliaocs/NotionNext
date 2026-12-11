window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c08-review"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video from S1 (c01-review), NOT the current Further Statistics lesson. Replace the src in this topic.js.",
        "zh": "临时借用 S1（c01-review）视频，并非本节 Further Statistics 教学内容。请替换本 topic.js 的 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "End-of-chapter review exercise 8 · Explore 1",
        "zh": "第 8 章章末复习 · 方法探究 1"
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
    "en": "<h2>End-of-chapter review exercise 8</h2><h3>01 · Learning objectives</h3><p>Understand the definitions, select a valid method, calculate accurately, and interpret results in context.</p><h3>02 · Core concepts</h3><h4>8.1 The probability density function</h4><p>A density is non-negative and integrates to one over its support. Probability is area, not the height of the curve. A continuous variable has zero probability at any individual point.</p><h4>8.2 The cumulative distribution function</h4><p>The CDF gives the probability to the left of x. It is non-decreasing, ranges from zero to one, and for a continuous density is obtained by integration. Quantiles are found by solving F(x)=p.</p><h4>8.3 Calculating E(g(X)) for a continuous random variable</h4><p>To find the mean of a transformation, weight g(x) by the original density. No new density is needed. Variance is the second moment minus the squared first moment.</p><h4>8.4 Finding the probability density function and cumulative distribution function of Y = g(X)</h4><p>For a monotone transformation first find the support of Y, express F_Y(y) as an event involving X, and differentiate. For a decreasing transformation reverse the inequality; for a non-monotone map combine all inverse branches.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>8.1</b> \\(f(x)\\ge0,\\quad \\int_{-\\infty}^{\\infty} f(x)\\,dx=1,\\quad P(a<X<b)=\\int_a^b f(x)\\,dx\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>8.2</b> \\(F(x)=P(X\\le x)=\\int_{-\\infty}^x f(u)du,\\quad f(x)=F\\prime(x),\\quad P(a<X<b)=F(b)-F(a)\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>8.3</b> \\(E[g(X)]=\\int g(x)f(x)dx,\\quad \\operatorname{Var}(X)=E(X^2)-[E(X)]^2\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>8.4</b> \\(F_Y(y)=P(g(X)\\le y),\\quad f_Y(y)=f_X(g^{-1}(y))\\left|\\frac{d}{dy}g^{-1}(y)\\right|\\) (monotone / 单调)</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>f(x)=kx^1 on 0≤x≤4, zero elsewhere. Find P(1&lt;X&lt;2).</p><p>k=0.125. Integrate: (2^2−1^2)/4^2=0.1875.</p><p><strong>Answer: 0.1875</strong></p><h4>Example 2</h4><p>F(x)=(x/9)^4 for 0≤x≤9, with F=0 below and F=1 above. Find the density at x=6.</p><p>Differentiate: f(x)=4x^3/9^4; substitute 6 to obtain 0.13169.</p><p><strong>Answer: 0.13169</strong></p><h4>Example 3</h4><p>X has density f(x)=3x^2/3^3 on [0,3]. Find E(X^2).</p><p>Integrate x^2f(x): (3)·3^2/(5)=5.4.</p><p><strong>Answer: 5.4</strong></p><h4>Example 4</h4><p>X is uniform on [0,3], Y=X^3. Find F_Y(1).</p><p>P(Y≤1)=P(X≤1)=1/3=0.33333.</p><p><strong>Answer: 0.33333</strong></p><h3>05 · Common errors and exam advice</h3><ul><li>A density can exceed 1; an interval probability cannot. Set the density to zero outside the support.</li><li>Use the correct piecewise branch; do not integrate beyond the support as though the density continued.</li><li>In general E[g(X)] is not g(E[X]).</li><li>The Jacobian uses the derivative of the inverse, with absolute value.</li></ul><h3>06 · Check your understanding</h3><p>Complete the labs, then the mastery quiz; reattempt every wrong answer until mastery. Attempt the original exam-style practice without opening the solutions. Numerical options are rounded to 5 significant figures.</p><h3>07 · Further reading</h3><p>Refer to the textbook section listed at the top of this page. This is original supplementary material, not the textbook or official past papers.</p>",
    "zh": "<h2>第 8 章章末复习</h2><h3>01 · 学习目标</h3><p>理解定义、选择适用方法、准确计算并结合情境解释结论。</p><h3>02 · 核心知识</h3><h4>8.1 概率密度函数</h4><p>概率密度非负，且在支撑集上的积分为 1。概率是曲线下的面积，而非曲线高度；连续变量在单点的概率为零。</p><h4>8.2 累积分布函数</h4><p>CDF 表示 x 左侧的概率，单调不减，取值从 0 到 1；对连续密度积分得到 CDF，解 F(x)=p 得分位数。</p><h4>8.3 计算连续随机变量的 E(g(X))</h4><p>求变换后随机变量的期望时，用原密度对 g(x) 加权积分，无需求新密度；方差为二阶原点矩减去均值的平方。</p><h4>8.4 求 Y = g(X) 的概率密度与累积分布函数</h4><p>单调变换先确定 Y 的支撑集，再把 F_Y(y) 转化成关于 X 的事件，最后求导。递减变换需反转不等号；非单调变换需合并各逆分支。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>8.1</b> \\(f(x)\\ge0,\\quad \\int_{-\\infty}^{\\infty} f(x)\\,dx=1,\\quad P(a<X<b)=\\int_a^b f(x)\\,dx\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>8.2</b> \\(F(x)=P(X\\le x)=\\int_{-\\infty}^x f(u)du,\\quad f(x)=F\\prime(x),\\quad P(a<X<b)=F(b)-F(a)\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>8.3</b> \\(E[g(X)]=\\int g(x)f(x)dx,\\quad \\operatorname{Var}(X)=E(X^2)-[E(X)]^2\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>8.4</b> \\(F_Y(y)=P(g(X)\\le y),\\quad f_Y(y)=f_X(g^{-1}(y))\\left|\\frac{d}{dy}g^{-1}(y)\\right|\\) (monotone / 单调)</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>在 0≤x≤4 上 f(x)=kx^1，其他位置为 0。 求 P(1&lt;X&lt;2)。</p><p>k=0.125。积分得 (2^2−1^2)/4^2=0.1875。</p><p><strong>答案：0.1875</strong></p><h4>例题 2</h4><p>0≤x≤9 时 F(x)=(x/9)^4，左侧为 0，右侧为 1。 求 x=6 处的密度。</p><p>求导：f(x)=4x^3/9^4；代入 6 得 0.13169。</p><p><strong>答案：0.13169</strong></p><h4>例题 3</h4><p>X 的密度为 f(x)=3x^2/3^3，支撑集 [0,3]。 求 E(X^2)。</p><p>积分 x^2f(x)：(3)·3^2/(5)=5.4。</p><p><strong>答案：5.4</strong></p><h4>例题 4</h4><p>X 在 [0,3] 上均匀分布，Y=X^3。 求 F_Y(1)。</p><p>P(Y≤1)=P(X≤1)=1/3=0.33333。</p><p><strong>答案：0.33333</strong></p><h3>05 · 常见错误与考试建议</h3><ul><li>密度可以大于 1，但区间概率不能；支撑集外密度为零。</li><li>使用正确的分段表达式，不能把支撑集内密度延伸到区间之外。</li><li>一般情况下 E[g(X)] 不等于 g(E[X])。</li><li>雅可比因子是逆函数导数的绝对值。</li></ul><h3>06 · 自我检查</h3><p>完成互动实验和错题循环，直至全部答对。独立完成原创考试风格练习后再看解析。数值选项按 5 位有效数字显示。</p><h3>07 · 延伸阅读</h3><p>参阅本页顶部对应的教材章节。本讲义为原创辅助材料，不是教材原文或官方真题。</p>"
  },
  "quiz": [
    {
      "id": "c08-review-q01",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "Its height is always a probability.",
          "zh": "密度高度总是概率。"
        },
        {
          "en": "A valid PDF may exceed 1.",
          "zh": "合法 PDF 的高度可以超过 1。"
        },
        {
          "en": "Its integral over all real numbers is 0.",
          "zh": "在实数域的积分为 0。"
        },
        {
          "en": "It can be negative on an interval.",
          "zh": "密度可在区间内为负。"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "A valid PDF may exceed 1. A density is non-negative and integrates to one over its support. Probability is area, not the height of the curve. A continuous variable has zero probability at any individual point.",
        "zh": "合法 PDF 的高度可以超过 1。概率密度非负，且在支撑集上的积分为 1。概率是曲线下的面积，而非曲线高度；连续变量在单点的概率为零。"
      }
    },
    {
      "id": "c08-review-q02",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "A CDF is non-decreasing.",
          "zh": "CDF 单调不减。"
        },
        {
          "en": "A CDF must be linear.",
          "zh": "CDF 必须是线性的。"
        },
        {
          "en": "A CDF has total area 1.",
          "zh": "CDF 的总面积必须为 1。"
        },
        {
          "en": "A CDF may decrease.",
          "zh": "CDF 可以下降。"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "A CDF is non-decreasing. The CDF gives the probability to the left of x. It is non-decreasing, ranges from zero to one, and for a continuous density is obtained by integration. Quantiles are found by solving F(x)=p.",
        "zh": "CDF 单调不减。CDF 表示 x 左侧的概率，单调不减，取值从 0 到 1；对连续密度积分得到 CDF，解 F(x)=p 得分位数。"
      }
    },
    {
      "id": "c08-review-q03",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "E(X²)=E(X)² for all X.",
          "zh": "任意 X 都有 E(X²)=E(X)²。"
        },
        {
          "en": "E(X²)−E(X)² equals Var(X).",
          "zh": "E(X²)−E(X)² 等于方差。"
        },
        {
          "en": "E(g(X))=g(E(X)) always.",
          "zh": "总有 E(g(X))=g(E(X))。"
        },
        {
          "en": "Variance may be negative.",
          "zh": "方差可以为负。"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "E(X²)−E(X)² equals Var(X). To find the mean of a transformation, weight g(x) by the original density. No new density is needed. Variance is the second moment minus the squared first moment.",
        "zh": "E(X²)−E(X)² 等于方差。求变换后随机变量的期望时，用原密度对 g(x) 加权积分，无需求新密度；方差为二阶原点矩减去均值的平方。"
      }
    },
    {
      "id": "c08-review-q04",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "Y always has the same support as X.",
          "zh": "Y 与 X 总有相同支撑集。"
        },
        {
          "en": "For a decreasing transformation, the inequality reverses.",
          "zh": "递减变换会反转不等号。"
        },
        {
          "en": "F_Y(y)=f_X(y) always.",
          "zh": "总有 F_Y(y)=f_X(y)。"
        },
        {
          "en": "The Jacobian can be negative.",
          "zh": "雅可比因子可以为负。"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "For a decreasing transformation, the inequality reverses. For a monotone transformation first find the support of Y, express F_Y(y) as an event involving X, and differentiate. For a decreasing transformation reverse the inequality; for a non-monotone map combine all inverse branches.",
        "zh": "递减变换会反转不等号。单调变换先确定 Y 的支撑集，再把 F_Y(y) 转化成关于 X 的事件，最后求导。递减变换需反转不等号；非单调变换需合并各逆分支。"
      }
    },
    {
      "id": "c08-review-q05",
      "question": {
        "en": "f(x)=kx^2 on 0≤x≤9, zero elsewhere. Find P(7<X<9).",
        "zh": "在 0≤x≤9 上 f(x)=kx^2，其他位置为 0。 求 P(7<X<9)。"
      },
      "options": [
        {
          "en": "0.52949",
          "zh": "0.52949"
        },
        {
          "en": "0.39712",
          "zh": "0.39712"
        },
        {
          "en": "0.68476",
          "zh": "0.68476"
        },
        {
          "en": "0.26475",
          "zh": "0.26475"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "k=0.0041152. Integrate: (9^3−7^3)/9^3=0.52949.",
        "zh": "k=0.0041152。积分得 (9^3−7^3)/9^3=0.52949。"
      }
    },
    {
      "id": "c08-review-q06",
      "question": {
        "en": "F(x)=(x/3)^3 for 0≤x≤3, with F=0 below and F=1 above. Find the density at x=1.",
        "zh": "0≤x≤3 时 F(x)=(x/3)^3，左侧为 0，右侧为 1。 求 x=1 处的密度。"
      },
      "options": [
        {
          "en": "0.40444",
          "zh": "0.40444"
        },
        {
          "en": "0.083333",
          "zh": "0.083333"
        },
        {
          "en": "0.055555",
          "zh": "0.055555"
        },
        {
          "en": "0.11111",
          "zh": "0.11111"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Differentiate: f(x)=3x^2/3^3; substitute 1 to obtain 0.11111.",
        "zh": "求导：f(x)=3x^2/3^3；代入 1 得 0.11111。"
      }
    },
    {
      "id": "c08-review-q07",
      "question": {
        "en": "X has density f(x)=3x^2/9^3 on [0,9]. Find E(X^2).",
        "zh": "X 的密度为 f(x)=3x^2/9^3，支撑集 [0,9]。 求 E(X^2)。"
      },
      "options": [
        {
          "en": "72.9",
          "zh": "72.9"
        },
        {
          "en": "36.45",
          "zh": "36.45"
        },
        {
          "en": "48.6",
          "zh": "48.6"
        },
        {
          "en": "60.75",
          "zh": "60.75"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Integrate x^2f(x): (3)·9^2/(5)=48.6.",
        "zh": "积分 x^2f(x)：(3)·9^2/(5)=48.6。"
      }
    },
    {
      "id": "c08-review-q08",
      "question": {
        "en": "X is uniform on [0,6], Y=X^4. Find F_Y(16).",
        "zh": "X 在 [0,6] 上均匀分布，Y=X^4。 求 F_Y(16)。"
      },
      "options": [
        {
          "en": "0.16667",
          "zh": "0.16667"
        },
        {
          "en": "0.25",
          "zh": "0.25"
        },
        {
          "en": "0.33333",
          "zh": "0.33333"
        },
        {
          "en": "0.55333",
          "zh": "0.55333"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "P(Y≤16)=P(X≤2)=2/6=0.33333.",
        "zh": "P(Y≤16)=P(X≤2)=2/6=0.33333。"
      }
    },
    {
      "id": "c08-review-q09",
      "question": {
        "en": "f(x)=kx^1 on 0≤x≤8, zero elsewhere. Find P(X>1).",
        "zh": "在 0≤x≤8 上 f(x)=kx^1，其他位置为 0。 求 P(X>1)。"
      },
      "options": [
        {
          "en": "0.73829",
          "zh": "0.73829"
        },
        {
          "en": "0.98438",
          "zh": "0.98438"
        },
        {
          "en": "0.49219",
          "zh": "0.49219"
        },
        {
          "en": "0.98953",
          "zh": "0.98953"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Normalise, then subtract the left area: 1−(1/8)^2=0.98438.",
        "zh": "归一化后用 1 减左侧面积：1−(1/8)^2=0.98438。"
      }
    },
    {
      "id": "c08-review-q10",
      "question": {
        "en": "F(x)=(x/5)^4 for 0≤x≤5, with F=0 below and F=1 above. Find F(4).",
        "zh": "0≤x≤5 时 F(x)=(x/5)^4，左侧为 0，右侧为 1。 求 F(4)。"
      },
      "options": [
        {
          "en": "0.3072",
          "zh": "0.3072"
        },
        {
          "en": "0.2048",
          "zh": "0.2048"
        },
        {
          "en": "0.4096",
          "zh": "0.4096"
        },
        {
          "en": "0.60443",
          "zh": "0.60443"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Substitute x=4: (4/5)^4=0.4096.",
        "zh": "代入 x=4：(4/5)^4=0.4096。"
      }
    },
    {
      "id": "c08-review-q11",
      "question": {
        "en": "X has density f(x)=2x^1/4^2 on [0,4]. Find Var(X).",
        "zh": "X 的密度为 f(x)=2x^1/4^2，支撑集 [0,4]。 求 Var(X)。"
      },
      "options": [
        {
          "en": "0.44444",
          "zh": "0.44444"
        },
        {
          "en": "0.66667",
          "zh": "0.66667"
        },
        {
          "en": "0.92556",
          "zh": "0.92556"
        },
        {
          "en": "0.88889",
          "zh": "0.88889"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "E(X)=2.6667; E(X²)=8; subtract the square of the mean: 0.88889.",
        "zh": "E(X)=2.6667，E(X²)=8；减去均值平方得 0.88889。"
      }
    },
    {
      "id": "c08-review-q12",
      "question": {
        "en": "X is uniform on [0,3], Y=X^4. Find f_Y(16).",
        "zh": "X 在 [0,3] 上均匀分布，Y=X^4。 求 f_Y(16)。"
      },
      "options": [
        {
          "en": "0.0078128",
          "zh": "0.0078128"
        },
        {
          "en": "0.010417",
          "zh": "0.010417"
        },
        {
          "en": "0.33698",
          "zh": "0.33698"
        },
        {
          "en": "0.0052085",
          "zh": "0.0052085"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "F_Y(y)=y^(1/4)/3. Differentiate and evaluate: 1/(3·4·2^3)=0.010417.",
        "zh": "F_Y(y)=y^(1/4)/3，求导后代入得 1/(3·4·2^3)=0.010417。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. The probability density function",
        "zh": "1. 概率密度函数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-review-P1 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c08-review-P1 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>f(x)=kx^3 on 0≤x≤7, zero elsewhere. Find P(1&lt;X&lt;6).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>在 0≤x≤7 上 f(x)=kx^3，其他位置为 0。 求 P(1&lt;X&lt;6)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(f(x)\\ge0,\\quad \\int_{-\\infty}^{\\infty} f(x)\\,dx=1,\\quad P(a<X<b)=\\int_a^b f(x)\\,dx\\) [1]</p><p><b>(b)</b> k=0.001666. Integrate: (6^4−1^4)/7^4=0.53936. <strong>0.53936</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(f(x)\\ge0,\\quad \\int_{-\\infty}^{\\infty} f(x)\\,dx=1,\\quad P(a<X<b)=\\int_a^b f(x)\\,dx\\) [1]</p><p><b>(b)</b> k=0.001666。积分得 (6^4−1^4)/7^4=0.53936。 <strong>0.53936</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "2. The cumulative distribution function",
        "zh": "2. 累积分布函数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-review-P2 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c08-review-P2 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>F(x)=(x/4)^4 for 0≤x≤4, with F=0 below and F=1 above. Find the density at x=3.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>0≤x≤4 时 F(x)=(x/4)^4，左侧为 0，右侧为 1。 求 x=3 处的密度。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(F(x)=P(X\\le x)=\\int_{-\\infty}^x f(u)du,\\quad f(x)=F\\prime(x),\\quad P(a<X<b)=F(b)-F(a)\\) [1]</p><p><b>(b)</b> Differentiate: f(x)=4x^3/4^4; substitute 3 to obtain 0.42188. <strong>0.42188</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(F(x)=P(X\\le x)=\\int_{-\\infty}^x f(u)du,\\quad f(x)=F\\prime(x),\\quad P(a<X<b)=F(b)-F(a)\\) [1]</p><p><b>(b)</b> 求导：f(x)=4x^3/4^4；代入 3 得 0.42188。 <strong>0.42188</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "3. Calculating E(g(X)) for a continuous random variable",
        "zh": "3. 计算连续随机变量的 E(g(X))"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-review-P3 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c08-review-P3 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>X has density f(x)=3x^2/3^3 on [0,3]. Find E(X^2).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>X 的密度为 f(x)=3x^2/3^3，支撑集 [0,3]。 求 E(X^2)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(E[g(X)]=\\int g(x)f(x)dx,\\quad \\operatorname{Var}(X)=E(X^2)-[E(X)]^2\\) [1]</p><p><b>(b)</b> Integrate x^2f(x): (3)·3^2/(5)=5.4. <strong>5.4</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(E[g(X)]=\\int g(x)f(x)dx,\\quad \\operatorname{Var}(X)=E(X^2)-[E(X)]^2\\) [1]</p><p><b>(b)</b> 积分 x^2f(x)：(3)·3^2/(5)=5.4。 <strong>5.4</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "4. Finding the probability density function and cumulative distribution function of Y = g(X)",
        "zh": "4. 求 Y = g(X) 的概率密度与累积分布函数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-review-P4 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c08-review-P4 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>X is uniform on [0,8], Y=X^2. Find F_Y(4).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>X 在 [0,8] 上均匀分布，Y=X^2。 求 F_Y(4)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(F_Y(y)=P(g(X)\\le y),\\quad f_Y(y)=f_X(g^{-1}(y))\\left|\\frac{d}{dy}g^{-1}(y)\\right|\\) (monotone / 单调) [1]</p><p><b>(b)</b> P(Y≤4)=P(X≤2)=2/8=0.25. <strong>0.25</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(F_Y(y)=P(g(X)\\le y),\\quad f_Y(y)=f_X(g^{-1}(y))\\left|\\frac{d}{dy}g^{-1}(y)\\right|\\) (monotone / 单调) [1]</p><p><b>(b)</b> P(Y≤4)=P(X≤2)=2/8=0.25。 <strong>0.25</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "5. The probability density function",
        "zh": "5. 概率密度函数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-review-P5 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c08-review-P5 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>f(x)=kx^2 on 0≤x≤6, zero elsewhere. Find P(X&gt;2).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>在 0≤x≤6 上 f(x)=kx^2，其他位置为 0。 求 P(X&gt;2)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(f(x)\\ge0,\\quad \\int_{-\\infty}^{\\infty} f(x)\\,dx=1,\\quad P(a<X<b)=\\int_a^b f(x)\\,dx\\) [1]</p><p><b>(b)</b> Normalise, then subtract the left area: 1−(2/6)^3=0.96296. <strong>0.96296</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(f(x)\\ge0,\\quad \\int_{-\\infty}^{\\infty} f(x)\\,dx=1,\\quad P(a<X<b)=\\int_a^b f(x)\\,dx\\) [1]</p><p><b>(b)</b> 归一化后用 1 减左侧面积：1−(2/6)^3=0.96296。 <strong>0.96296</strong> [3]</p>"
      }
    }
  ],
  "references": []
};
