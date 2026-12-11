window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c08-t03"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/7fc528a45001834831704798731/XvEu4KWtuDwA.mp4",
      "description": {
        "en": "Temporary video from S1 (c01-t03), NOT the current Further Statistics lesson. Replace the src in this topic.js.",
        "zh": "临时借用 S1（c01-t03）视频，并非本节 Further Statistics 教学内容。请替换本 topic.js 的 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Calculating E(g(X)) for a continuous random variable · Explore 1",
        "zh": "计算连续随机变量的 E(g(X)) · 方法探究 1"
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
        "en": "Calculating E(g(X)) for a continuous random variable · Explore 2",
        "zh": "计算连续随机变量的 E(g(X)) · 方法探究 2"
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
    "en": "<h2>Calculating E(g(X)) for a continuous random variable</h2><h3>01 · Learning objectives</h3><p>Understand the definitions, select a valid method, calculate accurately, and interpret results in context.</p><h3>02 · Core concepts</h3><h4>8.3 Calculating E(g(X)) for a continuous random variable</h4><p>To find the mean of a transformation, weight g(x) by the original density. No new density is needed. Variance is the second moment minus the squared first moment.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>8.3</b> \\(E[g(X)]=\\int g(x)f(x)dx,\\quad \\operatorname{Var}(X)=E(X^2)-[E(X)]^2\\)</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>X has density f(x)=3x^2/7^3 on [0,7]. Find Var(X).</p><p>E(X)=5.25; E(X²)=29.4; subtract the square of the mean: 1.8375.</p><p><strong>Answer: 1.8375</strong></p><h4>Example 2</h4><p>X has density f(x)=4x^3/4^4 on [0,4]. Find E(2X+4).</p><p>E(X)=3.2; by linearity 2E(X)+4=10.4.</p><p><strong>Answer: 10.4</strong></p><h4>Example 3</h4><p>X has density f(x)=3x^2/3^3 on [0,3]. Find E(X^2).</p><p>Integrate x^2f(x): (3)·3^2/(5)=5.4.</p><p><strong>Answer: 5.4</strong></p><h3>05 · Common errors and exam advice</h3><ul><li>In general E[g(X)] is not g(E[X]).</li></ul><h3>06 · Check your understanding</h3><p>Complete the labs, then the mastery quiz; reattempt every wrong answer until mastery. Attempt the original exam-style practice without opening the solutions. Numerical options are rounded to 5 significant figures.</p><h3>07 · Further reading</h3><p>Refer to the textbook section listed at the top of this page. This is original supplementary material, not the textbook or official past papers.</p>",
    "zh": "<h2>计算连续随机变量的 E(g(X))</h2><h3>01 · 学习目标</h3><p>理解定义、选择适用方法、准确计算并结合情境解释结论。</p><h3>02 · 核心知识</h3><h4>8.3 计算连续随机变量的 E(g(X))</h4><p>求变换后随机变量的期望时，用原密度对 g(x) 加权积分，无需求新密度；方差为二阶原点矩减去均值的平方。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>8.3</b> \\(E[g(X)]=\\int g(x)f(x)dx,\\quad \\operatorname{Var}(X)=E(X^2)-[E(X)]^2\\)</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>X 的密度为 f(x)=3x^2/7^3，支撑集 [0,7]。 求 Var(X)。</p><p>E(X)=5.25，E(X²)=29.4；减去均值平方得 1.8375。</p><p><strong>答案：1.8375</strong></p><h4>例题 2</h4><p>X 的密度为 f(x)=4x^3/4^4，支撑集 [0,4]。 求 E(2X+4)。</p><p>E(X)=3.2；由线性性质得 2E(X)+4=10.4。</p><p><strong>答案：10.4</strong></p><h4>例题 3</h4><p>X 的密度为 f(x)=3x^2/3^3，支撑集 [0,3]。 求 E(X^2)。</p><p>积分 x^2f(x)：(3)·3^2/(5)=5.4。</p><p><strong>答案：5.4</strong></p><h3>05 · 常见错误与考试建议</h3><ul><li>一般情况下 E[g(X)] 不等于 g(E[X])。</li></ul><h3>06 · 自我检查</h3><p>完成互动实验和错题循环，直至全部答对。独立完成原创考试风格练习后再看解析。数值选项按 5 位有效数字显示。</p><h3>07 · 延伸阅读</h3><p>参阅本页顶部对应的教材章节。本讲义为原创辅助材料，不是教材原文或官方真题。</p>"
  },
  "quiz": [
    {
      "id": "c08-t03-q01",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "E(X²)−E(X)² equals Var(X).",
          "zh": "E(X²)−E(X)² 等于方差。"
        },
        {
          "en": "Variance may be negative.",
          "zh": "方差可以为负。"
        },
        {
          "en": "E(X²)=E(X)² for all X.",
          "zh": "任意 X 都有 E(X²)=E(X)²。"
        },
        {
          "en": "E(g(X))=g(E(X)) always.",
          "zh": "总有 E(g(X))=g(E(X))。"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "E(X²)−E(X)² equals Var(X). To find the mean of a transformation, weight g(x) by the original density. No new density is needed. Variance is the second moment minus the squared first moment.",
        "zh": "E(X²)−E(X)² 等于方差。求变换后随机变量的期望时，用原密度对 g(x) 加权积分，无需求新密度；方差为二阶原点矩减去均值的平方。"
      }
    },
    {
      "id": "c08-t03-q02",
      "question": {
        "en": "X has density f(x)=4x^3/9^4 on [0,9]. Find Var(X).",
        "zh": "X 的密度为 f(x)=4x^3/9^4，支撑集 [0,9]。 求 Var(X)。"
      },
      "options": [
        {
          "en": "3.24",
          "zh": "3.24"
        },
        {
          "en": "1.62",
          "zh": "1.62"
        },
        {
          "en": "2.16",
          "zh": "2.16"
        },
        {
          "en": "2.7",
          "zh": "2.7"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "E(X)=7.2; E(X²)=54; subtract the square of the mean: 2.16.",
        "zh": "E(X)=7.2，E(X²)=54；减去均值平方得 2.16。"
      }
    },
    {
      "id": "c08-t03-q03",
      "question": {
        "en": "X has density f(x)=3x^2/7^3 on [0,7]. Find E(6X+4).",
        "zh": "X 的密度为 f(x)=3x^2/7^3，支撑集 [0,7]。 求 E(6X+4)。"
      },
      "options": [
        {
          "en": "44.375",
          "zh": "44.375"
        },
        {
          "en": "53.25",
          "zh": "53.25"
        },
        {
          "en": "26.625",
          "zh": "26.625"
        },
        {
          "en": "35.5",
          "zh": "35.5"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "E(X)=5.25; by linearity 6E(X)+4=35.5.",
        "zh": "E(X)=5.25；由线性性质得 6E(X)+4=35.5。"
      }
    },
    {
      "id": "c08-t03-q04",
      "question": {
        "en": "X has density f(x)=3x^2/7^3 on [0,7]. Find E(X^5).",
        "zh": "X 的密度为 f(x)=3x^2/7^3，支撑集 [0,7]。 求 E(X^5)。"
      },
      "options": [
        {
          "en": "7878.2",
          "zh": "7878.2"
        },
        {
          "en": "6302.6",
          "zh": "6302.6"
        },
        {
          "en": "4727",
          "zh": "4727"
        },
        {
          "en": "9453.9",
          "zh": "9453.9"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Integrate x^5f(x): (3)·7^5/(8)=6302.6.",
        "zh": "积分 x^5f(x)：(3)·7^5/(8)=6302.6。"
      }
    },
    {
      "id": "c08-t03-q05",
      "question": {
        "en": "X has density f(x)=4x^3/2^4 on [0,2]. Find Var(X).",
        "zh": "X 的密度为 f(x)=4x^3/2^4，支撑集 [0,2]。 求 Var(X)。"
      },
      "options": [
        {
          "en": "0.40147",
          "zh": "0.40147"
        },
        {
          "en": "0.080003",
          "zh": "0.080003"
        },
        {
          "en": "0.053335",
          "zh": "0.053335"
        },
        {
          "en": "0.10667",
          "zh": "0.10667"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "E(X)=1.6; E(X²)=2.6667; subtract the square of the mean: 0.10667.",
        "zh": "E(X)=1.6，E(X²)=2.6667；减去均值平方得 0.10667。"
      }
    },
    {
      "id": "c08-t03-q06",
      "question": {
        "en": "X has density f(x)=4x^3/9^4 on [0,9]. Find E(4X+1).",
        "zh": "X 的密度为 f(x)=4x^3/9^4，支撑集 [0,9]。 求 E(4X+1)。"
      },
      "options": [
        {
          "en": "44.7",
          "zh": "44.7"
        },
        {
          "en": "29.8",
          "zh": "29.8"
        },
        {
          "en": "37.25",
          "zh": "37.25"
        },
        {
          "en": "22.35",
          "zh": "22.35"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "E(X)=7.2; by linearity 4E(X)+1=29.8.",
        "zh": "E(X)=7.2；由线性性质得 4E(X)+1=29.8。"
      }
    },
    {
      "id": "c08-t03-q07",
      "question": {
        "en": "X has density f(x)=3x^2/9^3 on [0,9]. Find E(X^2).",
        "zh": "X 的密度为 f(x)=3x^2/9^3，支撑集 [0,9]。 求 E(X^2)。"
      },
      "options": [
        {
          "en": "48.6",
          "zh": "48.6"
        },
        {
          "en": "36.45",
          "zh": "36.45"
        },
        {
          "en": "72.9",
          "zh": "72.9"
        },
        {
          "en": "60.75",
          "zh": "60.75"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Integrate x^2f(x): (3)·9^2/(5)=48.6.",
        "zh": "积分 x^2f(x)：(3)·9^2/(5)=48.6。"
      }
    },
    {
      "id": "c08-t03-q08",
      "question": {
        "en": "X has density f(x)=4x^3/4^4 on [0,4]. Find Var(X).",
        "zh": "X 的密度为 f(x)=4x^3/4^4，支撑集 [0,4]。 求 Var(X)。"
      },
      "options": [
        {
          "en": "0.42667",
          "zh": "0.42667"
        },
        {
          "en": "0.32",
          "zh": "0.32"
        },
        {
          "en": "0.61587",
          "zh": "0.61587"
        },
        {
          "en": "0.21333",
          "zh": "0.21333"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "E(X)=3.2; E(X²)=10.667; subtract the square of the mean: 0.42667.",
        "zh": "E(X)=3.2，E(X²)=10.667；减去均值平方得 0.42667。"
      }
    },
    {
      "id": "c08-t03-q09",
      "question": {
        "en": "X has density f(x)=4x^3/6^4 on [0,6]. Find E(8X+3).",
        "zh": "X 的密度为 f(x)=4x^3/6^4，支撑集 [0,6]。 求 E(8X+3)。"
      },
      "options": [
        {
          "en": "41.4",
          "zh": "41.4"
        },
        {
          "en": "62.1",
          "zh": "62.1"
        },
        {
          "en": "31.05",
          "zh": "31.05"
        },
        {
          "en": "51.75",
          "zh": "51.75"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "E(X)=4.8; by linearity 8E(X)+3=41.4.",
        "zh": "E(X)=4.8；由线性性质得 8E(X)+3=41.4。"
      }
    },
    {
      "id": "c08-t03-q10",
      "question": {
        "en": "X has density f(x)=2x^1/2^2 on [0,2]. Find E(X^4).",
        "zh": "X 的密度为 f(x)=2x^1/2^2，支撑集 [0,2]。 求 E(X^4)。"
      },
      "options": [
        {
          "en": "4",
          "zh": "4"
        },
        {
          "en": "5.3333",
          "zh": "5.3333"
        },
        {
          "en": "8",
          "zh": "8"
        },
        {
          "en": "6.6666",
          "zh": "6.6666"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Integrate x^4f(x): (2)·2^4/(6)=5.3333.",
        "zh": "积分 x^4f(x)：(2)·2^4/(6)=5.3333。"
      }
    },
    {
      "id": "c08-t03-q11",
      "question": {
        "en": "X has density f(x)=2x^1/4^2 on [0,4]. Find Var(X).",
        "zh": "X 的密度为 f(x)=2x^1/4^2，支撑集 [0,4]。 求 Var(X)。"
      },
      "options": [
        {
          "en": "0.88889",
          "zh": "0.88889"
        },
        {
          "en": "0.66667",
          "zh": "0.66667"
        },
        {
          "en": "0.44444",
          "zh": "0.44444"
        },
        {
          "en": "0.92556",
          "zh": "0.92556"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "E(X)=2.6667; E(X²)=8; subtract the square of the mean: 0.88889.",
        "zh": "E(X)=2.6667，E(X²)=8；减去均值平方得 0.88889。"
      }
    },
    {
      "id": "c08-t03-q12",
      "question": {
        "en": "X has density f(x)=2x^1/6^2 on [0,6]. Find E(7X+1).",
        "zh": "X 的密度为 f(x)=2x^1/6^2，支撑集 [0,6]。 求 E(7X+1)。"
      },
      "options": [
        {
          "en": "37",
          "zh": "37"
        },
        {
          "en": "25",
          "zh": "25"
        },
        {
          "en": "29",
          "zh": "29"
        },
        {
          "en": "33",
          "zh": "33"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "E(X)=4; by linearity 7E(X)+1=29.",
        "zh": "E(X)=4；由线性性质得 7E(X)+1=29。"
      }
    },
    {
      "id": "c08-t03-q13",
      "question": {
        "en": "X has density f(x)=3x^2/7^3 on [0,7]. Find E(X^1).",
        "zh": "X 的密度为 f(x)=3x^2/7^3，支撑集 [0,7]。 求 E(X^1)。"
      },
      "options": [
        {
          "en": "5.25",
          "zh": "5.25"
        },
        {
          "en": "3.9375",
          "zh": "3.9375"
        },
        {
          "en": "6.5625",
          "zh": "6.5625"
        },
        {
          "en": "7.875",
          "zh": "7.875"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Integrate x^1f(x): (3)·7^1/(4)=5.25.",
        "zh": "积分 x^1f(x)：(3)·7^1/(4)=5.25。"
      }
    },
    {
      "id": "c08-t03-q14",
      "question": {
        "en": "X has density f(x)=3x^2/4^3 on [0,4]. Find Var(X).",
        "zh": "X 的密度为 f(x)=3x^2/4^3，支撑集 [0,4]。 求 Var(X)。"
      },
      "options": [
        {
          "en": "0.6",
          "zh": "0.6"
        },
        {
          "en": "0.3",
          "zh": "0.3"
        },
        {
          "en": "0.45",
          "zh": "0.45"
        },
        {
          "en": "0.732",
          "zh": "0.732"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "E(X)=3; E(X²)=9.6; subtract the square of the mean: 0.6.",
        "zh": "E(X)=3，E(X²)=9.6；减去均值平方得 0.6。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Calculating E(g(X)) for a continuous random variable",
        "zh": "1. 计算连续随机变量的 E(g(X))"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-t03-P1 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c08-t03-P1 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>X has density f(x)=3x^2/7^3 on [0,7]. Find Var(X).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>X 的密度为 f(x)=3x^2/7^3，支撑集 [0,7]。 求 Var(X)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(E[g(X)]=\\int g(x)f(x)dx,\\quad \\operatorname{Var}(X)=E(X^2)-[E(X)]^2\\) [1]</p><p><b>(b)</b> E(X)=5.25; E(X²)=29.4; subtract the square of the mean: 1.8375. <strong>1.8375</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(E[g(X)]=\\int g(x)f(x)dx,\\quad \\operatorname{Var}(X)=E(X^2)-[E(X)]^2\\) [1]</p><p><b>(b)</b> E(X)=5.25，E(X²)=29.4；减去均值平方得 1.8375。 <strong>1.8375</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "2. Calculating E(g(X)) for a continuous random variable",
        "zh": "2. 计算连续随机变量的 E(g(X))"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-t03-P2 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c08-t03-P2 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>X has density f(x)=4x^3/2^4 on [0,2]. Find E(4X+3).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>X 的密度为 f(x)=4x^3/2^4，支撑集 [0,2]。 求 E(4X+3)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(E[g(X)]=\\int g(x)f(x)dx,\\quad \\operatorname{Var}(X)=E(X^2)-[E(X)]^2\\) [1]</p><p><b>(b)</b> E(X)=1.6; by linearity 4E(X)+3=9.4. <strong>9.4</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(E[g(X)]=\\int g(x)f(x)dx,\\quad \\operatorname{Var}(X)=E(X^2)-[E(X)]^2\\) [1]</p><p><b>(b)</b> E(X)=1.6；由线性性质得 4E(X)+3=9.4。 <strong>9.4</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "3. Calculating E(g(X)) for a continuous random variable",
        "zh": "3. 计算连续随机变量的 E(g(X))"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-t03-P3 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c08-t03-P3 · 非官方真题"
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
        "en": "4. Calculating E(g(X)) for a continuous random variable",
        "zh": "4. 计算连续随机变量的 E(g(X))"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-t03-P4 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c08-t03-P4 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>X has density f(x)=3x^2/5^3 on [0,5]. Find Var(X).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>X 的密度为 f(x)=3x^2/5^3，支撑集 [0,5]。 求 Var(X)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(E[g(X)]=\\int g(x)f(x)dx,\\quad \\operatorname{Var}(X)=E(X^2)-[E(X)]^2\\) [1]</p><p><b>(b)</b> E(X)=3.75; E(X²)=15; subtract the square of the mean: 0.9375. <strong>0.9375</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(E[g(X)]=\\int g(x)f(x)dx,\\quad \\operatorname{Var}(X)=E(X^2)-[E(X)]^2\\) [1]</p><p><b>(b)</b> E(X)=3.75，E(X²)=15；减去均值平方得 0.9375。 <strong>0.9375</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "5. Calculating E(g(X)) for a continuous random variable",
        "zh": "5. 计算连续随机变量的 E(g(X))"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-t03-P5 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c08-t03-P5 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>X has density f(x)=2x^1/6^2 on [0,6]. Find E(2X+3).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>X 的密度为 f(x)=2x^1/6^2，支撑集 [0,6]。 求 E(2X+3)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(E[g(X)]=\\int g(x)f(x)dx,\\quad \\operatorname{Var}(X)=E(X^2)-[E(X)]^2\\) [1]</p><p><b>(b)</b> E(X)=4; by linearity 2E(X)+3=11. <strong>11</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(E[g(X)]=\\int g(x)f(x)dx,\\quad \\operatorname{Var}(X)=E(X^2)-[E(X)]^2\\) [1]</p><p><b>(b)</b> E(X)=4；由线性性质得 2E(X)+3=11。 <strong>11</strong> [3]</p>"
      }
    }
  ],
  "references": []
};
