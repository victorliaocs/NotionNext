window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c12-t03"] = {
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
        "en": "The sum of independent random variables · Explore 1",
        "zh": "独立随机变量之和 · 方法探究 1"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Eight interactive scenarios: change the data, predict and reveal the computation.",
        "zh": "八组互动情境：切换数据、预测结果、揭晓计算。"
      }
    },
    {
      "title": {
        "en": "The sum of independent random variables · Explore 2",
        "zh": "独立随机变量之和 · 方法探究 2"
      },
      "src": "lab02.html",
      "embed": true,
      "description": {
        "en": "Eight interactive scenarios: change the data, predict and reveal the computation.",
        "zh": "八组互动情境：切换数据、预测结果、揭晓计算。"
      }
    }
  ],
  "notes": {
    "en": "<h2>The sum of independent random variables</h2><h3>01 · Learning objectives</h3><p>Understand the definitions, select a valid method, calculate accurately, and interpret results in context.</p><h3>02 · Core concepts</h3><h4>12.3 The sum of independent random variables</h4><p>For independent nonnegative integer-valued X and Y, the PGF of their sum is the product of the PGFs. Coefficients of the product give the convolution probabilities.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>12.3</b> \\(G_{X+Y}(t)=G_X(t)G_Y(t),\\quad P(X+Y=k)=\\sum_j P(X=j)P(Y=k-j)\\)</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>Independent X,Y with G_X(t)=(8+4t+5t²)/17, G_Y(t)=0.6+0.4t. Find P(X+Y=0).</p><p>Multiply the two PGFs; coefficients in ascending order: 0.28235, 0.32941, 0.27059, 0.11765. Coefficient of t^0=0.28235.</p><p><strong>Answer: 0.28235</strong></p><h4>Example 2</h4><p>Independent X,Y with G_X(t)=(5+5t+6t²)/16, G_Y(t)=0.7+0.3t. Find P(X+Y=1).</p><p>Multiply the two PGFs; coefficients in ascending order: 0.21875, 0.3125, 0.35625, 0.1125. Coefficient of t^1=0.3125.</p><p><strong>Answer: 0.3125</strong></p><h4>Example 3</h4><p>Independent X,Y with G_X(t)=(3+5t+8t²)/16, G_Y(t)=0.6+0.4t. Find P(X+Y=2).</p><p>Multiply the two PGFs; coefficients in ascending order: 0.1125, 0.2625, 0.425, 0.2. Coefficient of t^2=0.425.</p><p><strong>Answer: 0.425</strong></p><h3>05 · Common errors and exam advice</h3><ul><li>Multiply generating functions, not add them; independence matters.</li></ul><h3>06 · Check your understanding</h3><p>Complete the labs, then the mastery quiz; reattempt every wrong answer until mastery. Attempt the original exam-style practice without opening the solutions. Numerical options are rounded to 5 significant figures.</p><h3>07 · Further reading</h3><p>Refer to the textbook section listed at the top of this page. This is original supplementary material, not the textbook or official past papers.</p>",
    "zh": "<h2>独立随机变量之和</h2><h3>01 · 学习目标</h3><p>理解定义、选择适用方法、准确计算并结合情境解释结论。</p><h3>02 · 核心知识</h3><h4>12.3 独立随机变量之和</h4><p>对于独立的非负整数值随机变量 X 和 Y，和的 PGF 为各自 PGF 的乘积，乘积系数即卷积概率。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>12.3</b> \\(G_{X+Y}(t)=G_X(t)G_Y(t),\\quad P(X+Y=k)=\\sum_j P(X=j)P(Y=k-j)\\)</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>X、Y 独立，G_X(t)=(8+4t+5t²)/17，G_Y(t)=0.6+0.4t。 求 P(X+Y=0)。</p><p>将两个 PGF 相乘；按幂次升序的系数为 0.28235, 0.32941, 0.27059, 0.11765。t^0 的系数为 0.28235。</p><p><strong>答案：0.28235</strong></p><h4>例题 2</h4><p>X、Y 独立，G_X(t)=(5+5t+6t²)/16，G_Y(t)=0.7+0.3t。 求 P(X+Y=1)。</p><p>将两个 PGF 相乘；按幂次升序的系数为 0.21875, 0.3125, 0.35625, 0.1125。t^1 的系数为 0.3125。</p><p><strong>答案：0.3125</strong></p><h4>例题 3</h4><p>X、Y 独立，G_X(t)=(3+5t+8t²)/16，G_Y(t)=0.6+0.4t。 求 P(X+Y=2)。</p><p>将两个 PGF 相乘；按幂次升序的系数为 0.1125, 0.2625, 0.425, 0.2。t^2 的系数为 0.425。</p><p><strong>答案：0.425</strong></p><h3>05 · 常见错误与考试建议</h3><ul><li>生成函数应相乘而非相加；独立性至关重要。</li></ul><h3>06 · 自我检查</h3><p>完成互动实验和错题循环，直至全部答对。独立完成原创考试风格练习后再看解析。数值选项按 5 位有效数字显示。</p><h3>07 · 延伸阅读</h3><p>参阅本页顶部对应的教材章节。本讲义为原创辅助材料，不是教材原文或官方真题。</p>"
  },
  "quiz": [
    {
      "id": "c12-t03-q01",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "Independent sums have a product PGF.",
          "zh": "独立变量之和具有乘积 PGF。"
        },
        {
          "en": "Add the PGFs of independent sums.",
          "zh": "独立变量之和的 PGF 为各 PGF 相加。"
        },
        {
          "en": "Independence is never relevant.",
          "zh": "独立性永远无关。"
        },
        {
          "en": "Multiply the means to find the mean of a sum.",
          "zh": "求和的均值应将均值相乘。"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Independent sums have a product PGF. For independent nonnegative integer-valued X and Y, the PGF of their sum is the product of the PGFs. Coefficients of the product give the convolution probabilities.",
        "zh": "独立变量之和具有乘积 PGF。对于独立的非负整数值随机变量 X 和 Y，和的 PGF 为各自 PGF 的乘积，乘积系数即卷积概率。"
      }
    },
    {
      "id": "c12-t03-q02",
      "question": {
        "en": "Independent X,Y with G_X(t)=(7+7t+1t²)/15, G_Y(t)=0.8+0.2t. Find P(X+Y=1).",
        "zh": "X、Y 独立，G_X(t)=(7+7t+1t²)/15，G_Y(t)=0.8+0.2t。 求 P(X+Y=1)。"
      },
      "options": [
        {
          "en": "0.64267",
          "zh": "0.64267"
        },
        {
          "en": "0.23333",
          "zh": "0.23333"
        },
        {
          "en": "0.46667",
          "zh": "0.46667"
        },
        {
          "en": "0.35",
          "zh": "0.35"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Multiply the two PGFs; coefficients in ascending order: 0.37333, 0.46667, 0.14667, 0.013333. Coefficient of t^1=0.46667.",
        "zh": "将两个 PGF 相乘；按幂次升序的系数为 0.37333, 0.46667, 0.14667, 0.013333。t^1 的系数为 0.46667。"
      }
    },
    {
      "id": "c12-t03-q03",
      "question": {
        "en": "Independent X,Y with G_X(t)=(4+3t+2t²)/9, G_Y(t)=0.25+0.75t. Find P(X+Y=2).",
        "zh": "X、Y 独立，G_X(t)=(4+3t+2t²)/9，G_Y(t)=0.25+0.75t。 求 P(X+Y=2)。"
      },
      "options": [
        {
          "en": "0.22917",
          "zh": "0.22917"
        },
        {
          "en": "0.30556",
          "zh": "0.30556"
        },
        {
          "en": "0.15278",
          "zh": "0.15278"
        },
        {
          "en": "0.53473",
          "zh": "0.53473"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Multiply the two PGFs; coefficients in ascending order: 0.11111, 0.41667, 0.30556, 0.16667. Coefficient of t^2=0.30556.",
        "zh": "将两个 PGF 相乘；按幂次升序的系数为 0.11111, 0.41667, 0.30556, 0.16667。t^2 的系数为 0.30556。"
      }
    },
    {
      "id": "c12-t03-q04",
      "question": {
        "en": "Independent X,Y with G_X(t)=(2+3t+3t²)/8, G_Y(t)=0.6+0.4t. Find P(X+Y=3).",
        "zh": "X、Y 独立，G_X(t)=(2+3t+3t²)/8，G_Y(t)=0.6+0.4t。 求 P(X+Y=3)。"
      },
      "options": [
        {
          "en": "0.4305",
          "zh": "0.4305"
        },
        {
          "en": "0.15",
          "zh": "0.15"
        },
        {
          "en": "0.1125",
          "zh": "0.1125"
        },
        {
          "en": "0.075",
          "zh": "0.075"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Multiply the two PGFs; coefficients in ascending order: 0.15, 0.325, 0.375, 0.15. Coefficient of t^3=0.15.",
        "zh": "将两个 PGF 相乘；按幂次升序的系数为 0.15, 0.325, 0.375, 0.15。t^3 的系数为 0.15。"
      }
    },
    {
      "id": "c12-t03-q05",
      "question": {
        "en": "Independent X,Y with G_X(t)=(3+6t+3t²)/12, G_Y(t)=0.7+0.3t. Find P(X+Y=0).",
        "zh": "X、Y 独立，G_X(t)=(3+6t+3t²)/12，G_Y(t)=0.7+0.3t。 求 P(X+Y=0)。"
      },
      "options": [
        {
          "en": "0.0875",
          "zh": "0.0875"
        },
        {
          "en": "0.175",
          "zh": "0.175"
        },
        {
          "en": "0.13125",
          "zh": "0.13125"
        },
        {
          "en": "0.44725",
          "zh": "0.44725"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Multiply the two PGFs; coefficients in ascending order: 0.175, 0.425, 0.325, 0.075. Coefficient of t^0=0.175.",
        "zh": "将两个 PGF 相乘；按幂次升序的系数为 0.175, 0.425, 0.325, 0.075。t^0 的系数为 0.175。"
      }
    },
    {
      "id": "c12-t03-q06",
      "question": {
        "en": "Independent X,Y with G_X(t)=(2+4t+5t²)/11, G_Y(t)=0.7+0.3t. Find P(X+Y=1).",
        "zh": "X、Y 独立，G_X(t)=(2+4t+5t²)/11，G_Y(t)=0.7+0.3t。 求 P(X+Y=1)。"
      },
      "options": [
        {
          "en": "0.30909",
          "zh": "0.30909"
        },
        {
          "en": "0.15454",
          "zh": "0.15454"
        },
        {
          "en": "0.23182",
          "zh": "0.23182"
        },
        {
          "en": "0.53709",
          "zh": "0.53709"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Multiply the two PGFs; coefficients in ascending order: 0.12727, 0.30909, 0.42727, 0.13636. Coefficient of t^1=0.30909.",
        "zh": "将两个 PGF 相乘；按幂次升序的系数为 0.12727, 0.30909, 0.42727, 0.13636。t^1 的系数为 0.30909。"
      }
    },
    {
      "id": "c12-t03-q07",
      "question": {
        "en": "Independent X,Y with G_X(t)=(4+6t+8t²)/18, G_Y(t)=0.6+0.4t. Find P(X+Y=2).",
        "zh": "X、Y 独立，G_X(t)=(4+6t+8t²)/18，G_Y(t)=0.6+0.4t。 求 P(X+Y=2)。"
      },
      "options": [
        {
          "en": "0.598",
          "zh": "0.598"
        },
        {
          "en": "0.4",
          "zh": "0.4"
        },
        {
          "en": "0.2",
          "zh": "0.2"
        },
        {
          "en": "0.3",
          "zh": "0.3"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Multiply the two PGFs; coefficients in ascending order: 0.13333, 0.28889, 0.4, 0.17778. Coefficient of t^2=0.4.",
        "zh": "将两个 PGF 相乘；按幂次升序的系数为 0.13333, 0.28889, 0.4, 0.17778。t^2 的系数为 0.4。"
      }
    },
    {
      "id": "c12-t03-q08",
      "question": {
        "en": "Independent X,Y with G_X(t)=(6+2t+1t²)/9, G_Y(t)=0.7+0.3t. Find P(X+Y=3).",
        "zh": "X、Y 独立，G_X(t)=(6+2t+1t²)/9，G_Y(t)=0.7+0.3t。 求 P(X+Y=3)。"
      },
      "options": [
        {
          "en": "0.35233",
          "zh": "0.35233"
        },
        {
          "en": "0.033333",
          "zh": "0.033333"
        },
        {
          "en": "0.016667",
          "zh": "0.016667"
        },
        {
          "en": "0.025",
          "zh": "0.025"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Multiply the two PGFs; coefficients in ascending order: 0.46667, 0.35556, 0.14444, 0.033333. Coefficient of t^3=0.033333.",
        "zh": "将两个 PGF 相乘；按幂次升序的系数为 0.46667, 0.35556, 0.14444, 0.033333。t^3 的系数为 0.033333。"
      }
    },
    {
      "id": "c12-t03-q09",
      "question": {
        "en": "Independent X,Y with G_X(t)=(1+3t+5t²)/9, G_Y(t)=0.5+0.5t. Find P(X+Y=0).",
        "zh": "X、Y 独立，G_X(t)=(1+3t+5t²)/9，G_Y(t)=0.5+0.5t。 求 P(X+Y=0)。"
      },
      "options": [
        {
          "en": "0.041667",
          "zh": "0.041667"
        },
        {
          "en": "0.027778",
          "zh": "0.027778"
        },
        {
          "en": "0.36722",
          "zh": "0.36722"
        },
        {
          "en": "0.055556",
          "zh": "0.055556"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Multiply the two PGFs; coefficients in ascending order: 0.055556, 0.22222, 0.44444, 0.27778. Coefficient of t^0=0.055556.",
        "zh": "将两个 PGF 相乘；按幂次升序的系数为 0.055556, 0.22222, 0.44444, 0.27778。t^0 的系数为 0.055556。"
      }
    },
    {
      "id": "c12-t03-q10",
      "question": {
        "en": "Independent X,Y with G_X(t)=(4+1t+2t²)/7, G_Y(t)=0.5+0.5t. Find P(X+Y=1).",
        "zh": "X、Y 独立，G_X(t)=(4+1t+2t²)/7，G_Y(t)=0.5+0.5t。 求 P(X+Y=1)。"
      },
      "options": [
        {
          "en": "0.26786",
          "zh": "0.26786"
        },
        {
          "en": "0.56928",
          "zh": "0.56928"
        },
        {
          "en": "0.17857",
          "zh": "0.17857"
        },
        {
          "en": "0.35714",
          "zh": "0.35714"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Multiply the two PGFs; coefficients in ascending order: 0.28571, 0.35714, 0.21429, 0.14286. Coefficient of t^1=0.35714.",
        "zh": "将两个 PGF 相乘；按幂次升序的系数为 0.28571, 0.35714, 0.21429, 0.14286。t^1 的系数为 0.35714。"
      }
    },
    {
      "id": "c12-t03-q11",
      "question": {
        "en": "Independent X,Y with G_X(t)=(8+8t+4t²)/20, G_Y(t)=0.4+0.6t. Find P(X+Y=2).",
        "zh": "X、Y 独立，G_X(t)=(8+8t+4t²)/20，G_Y(t)=0.4+0.6t。 求 P(X+Y=2)。"
      },
      "options": [
        {
          "en": "0.5444",
          "zh": "0.5444"
        },
        {
          "en": "0.24",
          "zh": "0.24"
        },
        {
          "en": "0.16",
          "zh": "0.16"
        },
        {
          "en": "0.32",
          "zh": "0.32"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Multiply the two PGFs; coefficients in ascending order: 0.16, 0.4, 0.32, 0.12. Coefficient of t^2=0.32.",
        "zh": "将两个 PGF 相乘；按幂次升序的系数为 0.16, 0.4, 0.32, 0.12。t^2 的系数为 0.32。"
      }
    },
    {
      "id": "c12-t03-q12",
      "question": {
        "en": "Independent X,Y with G_X(t)=(6+7t+7t²)/20, G_Y(t)=0.25+0.75t. Find P(X+Y=3).",
        "zh": "X、Y 独立，G_X(t)=(6+7t+7t²)/20，G_Y(t)=0.25+0.75t。 求 P(X+Y=3)。"
      },
      "options": [
        {
          "en": "0.2625",
          "zh": "0.2625"
        },
        {
          "en": "0.19688",
          "zh": "0.19688"
        },
        {
          "en": "0.13125",
          "zh": "0.13125"
        },
        {
          "en": "0.50588",
          "zh": "0.50588"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Multiply the two PGFs; coefficients in ascending order: 0.075, 0.3125, 0.35, 0.2625. Coefficient of t^3=0.2625.",
        "zh": "将两个 PGF 相乘；按幂次升序的系数为 0.075, 0.3125, 0.35, 0.2625。t^3 的系数为 0.2625。"
      }
    },
    {
      "id": "c12-t03-q13",
      "question": {
        "en": "Independent X,Y with G_X(t)=(3+8t+6t²)/17, G_Y(t)=0.75+0.25t. Find P(X+Y=0).",
        "zh": "X、Y 独立，G_X(t)=(3+8t+6t²)/17，G_Y(t)=0.75+0.25t。 求 P(X+Y=0)。"
      },
      "options": [
        {
          "en": "0.13235",
          "zh": "0.13235"
        },
        {
          "en": "0.099263",
          "zh": "0.099263"
        },
        {
          "en": "0.066175",
          "zh": "0.066175"
        },
        {
          "en": "0.41867",
          "zh": "0.41867"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Multiply the two PGFs; coefficients in ascending order: 0.13235, 0.39706, 0.38235, 0.088235. Coefficient of t^0=0.13235.",
        "zh": "将两个 PGF 相乘；按幂次升序的系数为 0.13235, 0.39706, 0.38235, 0.088235。t^0 的系数为 0.13235。"
      }
    },
    {
      "id": "c12-t03-q14",
      "question": {
        "en": "Independent X,Y with G_X(t)=(7+1t+1t²)/9, G_Y(t)=0.6+0.4t. Find P(X+Y=1).",
        "zh": "X、Y 独立，G_X(t)=(7+1t+1t²)/9，G_Y(t)=0.6+0.4t。 求 P(X+Y=1)。"
      },
      "options": [
        {
          "en": "0.58311",
          "zh": "0.58311"
        },
        {
          "en": "0.37778",
          "zh": "0.37778"
        },
        {
          "en": "0.28334",
          "zh": "0.28334"
        },
        {
          "en": "0.18889",
          "zh": "0.18889"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Multiply the two PGFs; coefficients in ascending order: 0.46667, 0.37778, 0.11111, 0.044444. Coefficient of t^1=0.37778.",
        "zh": "将两个 PGF 相乘；按幂次升序的系数为 0.46667, 0.37778, 0.11111, 0.044444。t^1 的系数为 0.37778。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. The sum of independent random variables",
        "zh": "1. 独立随机变量之和"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c12-t03-P1 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c12-t03-P1 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent X,Y with G_X(t)=(1+5t+3t²)/9, G_Y(t)=0.5+0.5t. Find P(X+Y=2).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>X、Y 独立，G_X(t)=(1+5t+3t²)/9，G_Y(t)=0.5+0.5t。 求 P(X+Y=2)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(G_{X+Y}(t)=G_X(t)G_Y(t),\\quad P(X+Y=k)=\\sum_j P(X=j)P(Y=k-j)\\) [1]</p><p><b>(b)</b> Multiply the two PGFs; coefficients in ascending order: 0.055556, 0.33333, 0.44444, 0.16667. Coefficient of t^2=0.44444. <strong>0.44444</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(G_{X+Y}(t)=G_X(t)G_Y(t),\\quad P(X+Y=k)=\\sum_j P(X=j)P(Y=k-j)\\) [1]</p><p><b>(b)</b> 将两个 PGF 相乘；按幂次升序的系数为 0.055556, 0.33333, 0.44444, 0.16667。t^2 的系数为 0.44444。 <strong>0.44444</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "2. The sum of independent random variables",
        "zh": "2. 独立随机变量之和"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c12-t03-P2 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c12-t03-P2 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent X,Y with G_X(t)=(1+4t+3t²)/8, G_Y(t)=0.75+0.25t. Find P(X+Y=3).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>X、Y 独立，G_X(t)=(1+4t+3t²)/8，G_Y(t)=0.75+0.25t。 求 P(X+Y=3)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(G_{X+Y}(t)=G_X(t)G_Y(t),\\quad P(X+Y=k)=\\sum_j P(X=j)P(Y=k-j)\\) [1]</p><p><b>(b)</b> Multiply the two PGFs; coefficients in ascending order: 0.09375, 0.40625, 0.40625, 0.09375. Coefficient of t^3=0.09375. <strong>0.09375</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(G_{X+Y}(t)=G_X(t)G_Y(t),\\quad P(X+Y=k)=\\sum_j P(X=j)P(Y=k-j)\\) [1]</p><p><b>(b)</b> 将两个 PGF 相乘；按幂次升序的系数为 0.09375, 0.40625, 0.40625, 0.09375。t^3 的系数为 0.09375。 <strong>0.09375</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "3. The sum of independent random variables",
        "zh": "3. 独立随机变量之和"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c12-t03-P3 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c12-t03-P3 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent X,Y with G_X(t)=(3+7t+3t²)/13, G_Y(t)=0.7+0.3t. Find P(X+Y=0).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>X、Y 独立，G_X(t)=(3+7t+3t²)/13，G_Y(t)=0.7+0.3t。 求 P(X+Y=0)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(G_{X+Y}(t)=G_X(t)G_Y(t),\\quad P(X+Y=k)=\\sum_j P(X=j)P(Y=k-j)\\) [1]</p><p><b>(b)</b> Multiply the two PGFs; coefficients in ascending order: 0.16154, 0.44615, 0.32308, 0.069231. Coefficient of t^0=0.16154. <strong>0.16154</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(G_{X+Y}(t)=G_X(t)G_Y(t),\\quad P(X+Y=k)=\\sum_j P(X=j)P(Y=k-j)\\) [1]</p><p><b>(b)</b> 将两个 PGF 相乘；按幂次升序的系数为 0.16154, 0.44615, 0.32308, 0.069231。t^0 的系数为 0.16154。 <strong>0.16154</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "4. The sum of independent random variables",
        "zh": "4. 独立随机变量之和"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c12-t03-P4 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c12-t03-P4 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent X,Y with G_X(t)=(4+1t+7t²)/12, G_Y(t)=0.7+0.3t. Find P(X+Y=1).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>X、Y 独立，G_X(t)=(4+1t+7t²)/12，G_Y(t)=0.7+0.3t。 求 P(X+Y=1)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(G_{X+Y}(t)=G_X(t)G_Y(t),\\quad P(X+Y=k)=\\sum_j P(X=j)P(Y=k-j)\\) [1]</p><p><b>(b)</b> Multiply the two PGFs; coefficients in ascending order: 0.23333, 0.15833, 0.43333, 0.175. Coefficient of t^1=0.15833. <strong>0.15833</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(G_{X+Y}(t)=G_X(t)G_Y(t),\\quad P(X+Y=k)=\\sum_j P(X=j)P(Y=k-j)\\) [1]</p><p><b>(b)</b> 将两个 PGF 相乘；按幂次升序的系数为 0.23333, 0.15833, 0.43333, 0.175。t^1 的系数为 0.15833。 <strong>0.15833</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "5. The sum of independent random variables",
        "zh": "5. 独立随机变量之和"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c12-t03-P5 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c12-t03-P5 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent X,Y with G_X(t)=(4+5t+1t²)/10, G_Y(t)=0.25+0.75t. Find P(X+Y=2).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>X、Y 独立，G_X(t)=(4+5t+1t²)/10，G_Y(t)=0.25+0.75t。 求 P(X+Y=2)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(G_{X+Y}(t)=G_X(t)G_Y(t),\\quad P(X+Y=k)=\\sum_j P(X=j)P(Y=k-j)\\) [1]</p><p><b>(b)</b> Multiply the two PGFs; coefficients in ascending order: 0.1, 0.425, 0.4, 0.075. Coefficient of t^2=0.4. <strong>0.4</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(G_{X+Y}(t)=G_X(t)G_Y(t),\\quad P(X+Y=k)=\\sum_j P(X=j)P(Y=k-j)\\) [1]</p><p><b>(b)</b> 将两个 PGF 相乘；按幂次升序的系数为 0.1, 0.425, 0.4, 0.075。t^2 的系数为 0.4。 <strong>0.4</strong> [3]</p>"
      }
    }
  ],
  "references": []
};
