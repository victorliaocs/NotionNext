window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c12-t01"] = {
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
        "en": "The probability generating function · Explore 1",
        "zh": "概率生成函数 · 方法探究 1"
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
        "en": "The probability generating function · Explore 2",
        "zh": "概率生成函数 · 方法探究 2"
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
    "en": "<h2>The probability generating function</h2><h3>01 · Learning objectives</h3><p>Understand the definitions, select a valid method, calculate accurately, and interpret results in context.</p><h3>02 · Core concepts</h3><h4>12.1 The probability generating function</h4><p>For a nonnegative integer-valued random variable the PGF encodes probabilities as coefficients of powers of t. Its value at t=1 is one. For a finite distribution the PGF is a polynomial.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>12.1</b> \\(G_X(t)=E(t^X)=\\sum_{k\\ge0}P(X=k)t^k,\\quad G_X(1)=1\\)</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>G_X(t)=(5+3t+1t²)/9. Find G_X(0.5).</p><p>Substitute t=0.5: (5+3·0.5+1·0.25)/9.</p><p><strong>Answer: 0.75</strong></p><h4>Example 2</h4><p>G_X(t)=c(7+1t+3t²). Find c.</p><p>G_X(1)=c·11=1; c=1/11=0.090909.</p><p><strong>Answer: 0.090909</strong></p><h4>Example 3</h4><p>G_X(t)=(8+3t+6t²)/17. Find P(X=2).</p><p>The coefficient of t^2 is 6/17=0.35294.</p><p><strong>Answer: 0.35294</strong></p><h3>05 · Common errors and exam advice</h3><ul><li>The coefficient of t^k is P(X=k), not G(k).</li></ul><h3>06 · Check your understanding</h3><p>Complete the labs, then the mastery quiz; reattempt every wrong answer until mastery. Attempt the original exam-style practice without opening the solutions. Numerical options are rounded to 5 significant figures.</p><h3>07 · Further reading</h3><p>Refer to the textbook section listed at the top of this page. This is original supplementary material, not the textbook or official past papers.</p>",
    "zh": "<h2>概率生成函数</h2><h3>01 · 学习目标</h3><p>理解定义、选择适用方法、准确计算并结合情境解释结论。</p><h3>02 · 核心知识</h3><h4>12.1 概率生成函数</h4><p>对于非负整数值随机变量，PGF 将各概率编码为 t 的幂的系数，且 t=1 时函数值为 1。有限分布的 PGF 是多项式。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>12.1</b> \\(G_X(t)=E(t^X)=\\sum_{k\\ge0}P(X=k)t^k,\\quad G_X(1)=1\\)</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>G_X(t)=(5+3t+1t²)/9. 求 G_X(0.5)。</p><p>代入 t=0.5：(5+3·0.5+1·0.25)/9。</p><p><strong>答案：0.75</strong></p><h4>例题 2</h4><p>G_X(t)=c(7+1t+3t²)。求 c。</p><p>G_X(1)=c·11=1，c=1/11=0.090909。</p><p><strong>答案：0.090909</strong></p><h4>例题 3</h4><p>G_X(t)=(8+3t+6t²)/17. 求 P(X=2)。</p><p>t^2 的系数为 6/17=0.35294。</p><p><strong>答案：0.35294</strong></p><h3>05 · 常见错误与考试建议</h3><ul><li>t^k 的系数是 P(X=k)，而非 G(k)。</li></ul><h3>06 · 自我检查</h3><p>完成互动实验和错题循环，直至全部答对。独立完成原创考试风格练习后再看解析。数值选项按 5 位有效数字显示。</p><h3>07 · 延伸阅读</h3><p>参阅本页顶部对应的教材章节。本讲义为原创辅助材料，不是教材原文或官方真题。</p>"
  },
  "quiz": [
    {
      "id": "c12-t01-q01",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "G(2) must equal P(X=2).",
          "zh": "G(2) 必须等于 P(X=2)。"
        },
        {
          "en": "G(0) is always zero.",
          "zh": "G(0) 总为零。"
        },
        {
          "en": "Coefficients may be negative probabilities.",
          "zh": "系数可以是负概率。"
        },
        {
          "en": "G(1)=1 for a PGF.",
          "zh": "PGF 满足 G(1)=1。"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "G(1)=1 for a PGF. For a nonnegative integer-valued random variable the PGF encodes probabilities as coefficients of powers of t. Its value at t=1 is one. For a finite distribution the PGF is a polynomial.",
        "zh": "PGF 满足 G(1)=1。对于非负整数值随机变量，PGF 将各概率编码为 t 的幂的系数，且 t=1 时函数值为 1。有限分布的 PGF 是多项式。"
      }
    },
    {
      "id": "c12-t01-q02",
      "question": {
        "en": "G_X(t)=(2+7t+6t²)/15. Find G_X(0.5).",
        "zh": "G_X(t)=(2+7t+6t²)/15. 求 G_X(0.5)。"
      },
      "options": [
        {
          "en": "0.64267",
          "zh": "0.64267"
        },
        {
          "en": "0.46667",
          "zh": "0.46667"
        },
        {
          "en": "0.35",
          "zh": "0.35"
        },
        {
          "en": "0.23333",
          "zh": "0.23333"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Substitute t=0.5: (2+7·0.5+6·0.25)/15.",
        "zh": "代入 t=0.5：(2+7·0.5+6·0.25)/15。"
      }
    },
    {
      "id": "c12-t01-q03",
      "question": {
        "en": "G_X(t)=c(2+6t+3t²). Find c.",
        "zh": "G_X(t)=c(2+6t+3t²)。求 c。"
      },
      "options": [
        {
          "en": "0.39091",
          "zh": "0.39091"
        },
        {
          "en": "0.090909",
          "zh": "0.090909"
        },
        {
          "en": "0.045455",
          "zh": "0.045455"
        },
        {
          "en": "0.068182",
          "zh": "0.068182"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "G_X(1)=c·11=1; c=1/11=0.090909.",
        "zh": "G_X(1)=c·11=1，c=1/11=0.090909。"
      }
    },
    {
      "id": "c12-t01-q04",
      "question": {
        "en": "G_X(t)=(7+6t+2t²)/15. Find P(X=1).",
        "zh": "G_X(t)=(7+6t+2t²)/15. 求 P(X=1)。"
      },
      "options": [
        {
          "en": "0.2",
          "zh": "0.2"
        },
        {
          "en": "0.3",
          "zh": "0.3"
        },
        {
          "en": "0.4",
          "zh": "0.4"
        },
        {
          "en": "0.598",
          "zh": "0.598"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The coefficient of t^1 is 6/15=0.4.",
        "zh": "t^1 的系数为 6/15=0.4。"
      }
    },
    {
      "id": "c12-t01-q05",
      "question": {
        "en": "G_X(t)=(2+1t+6t²)/9. Find G_X(0.5).",
        "zh": "G_X(t)=(2+1t+6t²)/9. 求 G_X(0.5)。"
      },
      "options": [
        {
          "en": "0.22222",
          "zh": "0.22222"
        },
        {
          "en": "0.62777",
          "zh": "0.62777"
        },
        {
          "en": "0.33333",
          "zh": "0.33333"
        },
        {
          "en": "0.44444",
          "zh": "0.44444"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Substitute t=0.5: (2+1·0.5+6·0.25)/9.",
        "zh": "代入 t=0.5：(2+1·0.5+6·0.25)/9。"
      }
    },
    {
      "id": "c12-t01-q06",
      "question": {
        "en": "G_X(t)=c(8+4t+8t²). Find c.",
        "zh": "G_X(t)=c(8+4t+8t²)。求 c。"
      },
      "options": [
        {
          "en": "0.0375",
          "zh": "0.0375"
        },
        {
          "en": "0.3635",
          "zh": "0.3635"
        },
        {
          "en": "0.05",
          "zh": "0.05"
        },
        {
          "en": "0.025",
          "zh": "0.025"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "G_X(1)=c·20=1; c=1/20=0.05.",
        "zh": "G_X(1)=c·20=1，c=1/20=0.05。"
      }
    },
    {
      "id": "c12-t01-q07",
      "question": {
        "en": "G_X(t)=(3+3t+7t²)/13. Find P(X=2).",
        "zh": "G_X(t)=(3+3t+7t²)/13. 求 P(X=2)。"
      },
      "options": [
        {
          "en": "0.53846",
          "zh": "0.53846"
        },
        {
          "en": "0.40385",
          "zh": "0.40385"
        },
        {
          "en": "0.69077",
          "zh": "0.69077"
        },
        {
          "en": "0.26923",
          "zh": "0.26923"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "The coefficient of t^2 is 7/13=0.53846.",
        "zh": "t^2 的系数为 7/13=0.53846。"
      }
    },
    {
      "id": "c12-t01-q08",
      "question": {
        "en": "G_X(t)=(5+3t+3t²)/11. Find G_X(0.5).",
        "zh": "G_X(t)=(5+3t+3t²)/11. 求 G_X(0.5)。"
      },
      "options": [
        {
          "en": "0.77159",
          "zh": "0.77159"
        },
        {
          "en": "0.32954",
          "zh": "0.32954"
        },
        {
          "en": "0.49432",
          "zh": "0.49432"
        },
        {
          "en": "0.65909",
          "zh": "0.65909"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Substitute t=0.5: (5+3·0.5+3·0.25)/11.",
        "zh": "代入 t=0.5：(5+3·0.5+3·0.25)/11。"
      }
    },
    {
      "id": "c12-t01-q09",
      "question": {
        "en": "G_X(t)=c(1+8t+1t²). Find c.",
        "zh": "G_X(t)=c(1+8t+1t²)。求 c。"
      },
      "options": [
        {
          "en": "0.075",
          "zh": "0.075"
        },
        {
          "en": "0.397",
          "zh": "0.397"
        },
        {
          "en": "0.1",
          "zh": "0.1"
        },
        {
          "en": "0.05",
          "zh": "0.05"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "G_X(1)=c·10=1; c=1/10=0.1.",
        "zh": "G_X(1)=c·10=1，c=1/10=0.1。"
      }
    },
    {
      "id": "c12-t01-q10",
      "question": {
        "en": "G_X(t)=(3+1t+6t²)/10. Find P(X=0).",
        "zh": "G_X(t)=(3+1t+6t²)/10. 求 P(X=0)。"
      },
      "options": [
        {
          "en": "0.531",
          "zh": "0.531"
        },
        {
          "en": "0.15",
          "zh": "0.15"
        },
        {
          "en": "0.225",
          "zh": "0.225"
        },
        {
          "en": "0.3",
          "zh": "0.3"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The coefficient of t^0 is 3/10=0.3.",
        "zh": "t^0 的系数为 3/10=0.3。"
      }
    },
    {
      "id": "c12-t01-q11",
      "question": {
        "en": "G_X(t)=(4+8t+6t²)/18. Find G_X(0.5).",
        "zh": "G_X(t)=(4+8t+6t²)/18. 求 G_X(0.5)。"
      },
      "options": [
        {
          "en": "0.39584",
          "zh": "0.39584"
        },
        {
          "en": "0.26389",
          "zh": "0.26389"
        },
        {
          "en": "0.52778",
          "zh": "0.52778"
        },
        {
          "en": "0.68361",
          "zh": "0.68361"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Substitute t=0.5: (4+8·0.5+6·0.25)/18.",
        "zh": "代入 t=0.5：(4+8·0.5+6·0.25)/18。"
      }
    },
    {
      "id": "c12-t01-q12",
      "question": {
        "en": "G_X(t)=c(6+3t+3t²). Find c.",
        "zh": "G_X(t)=c(6+3t+3t²)。求 c。"
      },
      "options": [
        {
          "en": "0.041667",
          "zh": "0.041667"
        },
        {
          "en": "0.38583",
          "zh": "0.38583"
        },
        {
          "en": "0.0625",
          "zh": "0.0625"
        },
        {
          "en": "0.083333",
          "zh": "0.083333"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "G_X(1)=c·12=1; c=1/12=0.083333.",
        "zh": "G_X(1)=c·12=1，c=1/12=0.083333。"
      }
    },
    {
      "id": "c12-t01-q13",
      "question": {
        "en": "G_X(t)=(4+8t+6t²)/18. Find P(X=1).",
        "zh": "G_X(t)=(4+8t+6t²)/18. 求 P(X=1)。"
      },
      "options": [
        {
          "en": "0.22222",
          "zh": "0.22222"
        },
        {
          "en": "0.33333",
          "zh": "0.33333"
        },
        {
          "en": "0.62777",
          "zh": "0.62777"
        },
        {
          "en": "0.44444",
          "zh": "0.44444"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The coefficient of t^1 is 8/18=0.44444.",
        "zh": "t^1 的系数为 8/18=0.44444。"
      }
    },
    {
      "id": "c12-t01-q14",
      "question": {
        "en": "G_X(t)=(7+6t+1t²)/14. Find G_X(0.5).",
        "zh": "G_X(t)=(7+6t+1t²)/14. 求 G_X(0.5)。"
      },
      "options": [
        {
          "en": "0.73214",
          "zh": "0.73214"
        },
        {
          "en": "0.5491",
          "zh": "0.5491"
        },
        {
          "en": "0.82053",
          "zh": "0.82053"
        },
        {
          "en": "0.36607",
          "zh": "0.36607"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Substitute t=0.5: (7+6·0.5+1·0.25)/14.",
        "zh": "代入 t=0.5：(7+6·0.5+1·0.25)/14。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. The probability generating function",
        "zh": "1. 概率生成函数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c12-t01-P1 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c12-t01-P1 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>G_X(t)=(4+3t+4t²)/11. Find G_X(0.5).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>G_X(t)=(4+3t+4t²)/11. 求 G_X(0.5)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(G_X(t)=E(t^X)=\\sum_{k\\ge0}P(X=k)t^k,\\quad G_X(1)=1\\) [1]</p><p><b>(b)</b> Substitute t=0.5: (4+3·0.5+4·0.25)/11. <strong>0.59091</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(G_X(t)=E(t^X)=\\sum_{k\\ge0}P(X=k)t^k,\\quad G_X(1)=1\\) [1]</p><p><b>(b)</b> 代入 t=0.5：(4+3·0.5+4·0.25)/11。 <strong>0.59091</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "2. The probability generating function",
        "zh": "2. 概率生成函数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c12-t01-P2 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c12-t01-P2 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>G_X(t)=c(1+4t+8t²). Find c.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>G_X(t)=c(1+4t+8t²)。求 c。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(G_X(t)=E(t^X)=\\sum_{k\\ge0}P(X=k)t^k,\\quad G_X(1)=1\\) [1]</p><p><b>(b)</b> G_X(1)=c·13=1; c=1/13=0.076923. <strong>0.076923</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(G_X(t)=E(t^X)=\\sum_{k\\ge0}P(X=k)t^k,\\quad G_X(1)=1\\) [1]</p><p><b>(b)</b> G_X(1)=c·13=1，c=1/13=0.076923。 <strong>0.076923</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "3. The probability generating function",
        "zh": "3. 概率生成函数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c12-t01-P3 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c12-t01-P3 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>G_X(t)=(3+7t+4t²)/14. Find P(X=0).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>G_X(t)=(3+7t+4t²)/14. 求 P(X=0)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(G_X(t)=E(t^X)=\\sum_{k\\ge0}P(X=k)t^k,\\quad G_X(1)=1\\) [1]</p><p><b>(b)</b> The coefficient of t^0 is 3/14=0.21429. <strong>0.21429</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(G_X(t)=E(t^X)=\\sum_{k\\ge0}P(X=k)t^k,\\quad G_X(1)=1\\) [1]</p><p><b>(b)</b> t^0 的系数为 3/14=0.21429。 <strong>0.21429</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "4. The probability generating function",
        "zh": "4. 概率生成函数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c12-t01-P4 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c12-t01-P4 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>G_X(t)=(6+5t+2t²)/13. Find G_X(0.5).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>G_X(t)=(6+5t+2t²)/13. 求 G_X(0.5)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(G_X(t)=E(t^X)=\\sum_{k\\ge0}P(X=k)t^k,\\quad G_X(1)=1\\) [1]</p><p><b>(b)</b> Substitute t=0.5: (6+5·0.5+2·0.25)/13. <strong>0.69231</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(G_X(t)=E(t^X)=\\sum_{k\\ge0}P(X=k)t^k,\\quad G_X(1)=1\\) [1]</p><p><b>(b)</b> 代入 t=0.5：(6+5·0.5+2·0.25)/13。 <strong>0.69231</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "5. The probability generating function",
        "zh": "5. 概率生成函数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c12-t01-P5 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c12-t01-P5 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>G_X(t)=c(5+1t+5t²). Find c.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>G_X(t)=c(5+1t+5t²)。求 c。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(G_X(t)=E(t^X)=\\sum_{k\\ge0}P(X=k)t^k,\\quad G_X(1)=1\\) [1]</p><p><b>(b)</b> G_X(1)=c·11=1; c=1/11=0.090909. <strong>0.090909</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(G_X(t)=E(t^X)=\\sum_{k\\ge0}P(X=k)t^k,\\quad G_X(1)=1\\) [1]</p><p><b>(b)</b> G_X(1)=c·11=1，c=1/11=0.090909。 <strong>0.090909</strong> [3]</p>"
      }
    }
  ],
  "references": []
};
