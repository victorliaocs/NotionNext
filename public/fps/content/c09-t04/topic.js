window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c09-t04"] = {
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
        "en": "Confidence intervals for the mean of a small sample · Explore 1",
        "zh": "小样本均值的置信区间 · 方法探究 1"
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
        "en": "Confidence intervals for the mean of a small sample · Explore 2",
        "zh": "小样本均值的置信区间 · 方法探究 2"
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
    "en": "<h2>Confidence intervals for the mean of a small sample</h2><h3>01 · Learning objectives</h3><p>Understand the definitions, select a valid method, calculate accurately, and interpret results in context.</p><h3>02 · Core concepts</h3><h4>9.4 Confidence intervals for the mean of a small sample</h4><p>With an independent normal sample and unknown population standard deviation, a two-sided t confidence interval uses the sample mean, standard error and a critical value. Confidence refers to long-run coverage of the procedure, not a probability assigned to a fixed parameter after observing the interval.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>9.4</b> \\(\\bar x\\pm t_{1-\\alpha/2,n-1}\\frac{s}{\\sqrt n}\\)</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>An independent normal sample has n=20, mean=17, s=2 (population SD unknown). Find the lower endpoint of a 98% two-sided CI.</p><p>ν=19; t*=2.5395; SE=2/√20=0.44721. CI = 17±1.1357 = (15.864, 18.136).</p><p><strong>Answer: 15.864</strong></p><h4>Example 2</h4><p>An independent normal sample has n=20, mean=24, s=3 (population SD unknown). Find the upper endpoint of a 98% two-sided CI.</p><p>ν=19; t*=2.5395; SE=3/√20=0.67082. CI = 24±1.7035 = (22.296, 25.704).</p><p><strong>Answer: 25.704</strong></p><h4>Example 3</h4><p>An independent normal sample has n=13, mean=24, s=3 (population SD unknown). Find the half-width of a 95% two-sided CI.</p><p>ν=12; t*=2.1788; SE=3/√13=0.83205. CI = 24±1.8129 = (22.187, 25.813).</p><p><strong>Answer: 1.8129</strong></p><h3>05 · Common errors and exam advice</h3><ul><li>Use s/√n, not s; the critical value depends on degrees of freedom.</li></ul><h3>06 · Check your understanding</h3><p>Complete the labs, then the mastery quiz; reattempt every wrong answer until mastery. Attempt the original exam-style practice without opening the solutions. Numerical options are rounded to 5 significant figures.</p><h3>07 · Further reading</h3><p>Refer to the textbook section listed at the top of this page. This is original supplementary material, not the textbook or official past papers.</p>",
    "zh": "<h2>小样本均值的置信区间</h2><h3>01 · 学习目标</h3><p>理解定义、选择适用方法、准确计算并结合情境解释结论。</p><h3>02 · 核心知识</h3><h4>9.4 小样本均值的置信区间</h4><p>独立正态样本且总体标准差未知时，双侧 t 置信区间由样本均值、标准误与临界值构成。置信水平表示方法的长期覆盖率，而非观测区间后给固定参数赋予概率。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>9.4</b> \\(\\bar x\\pm t_{1-\\alpha/2,n-1}\\frac{s}{\\sqrt n}\\)</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>独立正态样本 n=20，样本均值=17，s=2（总体标准差未知）。 求 98% 双侧置信区间的下限。</p><p>ν=19，t*=2.5395，标准误=0.44721。区间为 17±1.1357=(15.864, 18.136)。</p><p><strong>答案：15.864</strong></p><h4>例题 2</h4><p>独立正态样本 n=20，样本均值=24，s=3（总体标准差未知）。 求 98% 双侧置信区间的上限。</p><p>ν=19，t*=2.5395，标准误=0.67082。区间为 24±1.7035=(22.296, 25.704)。</p><p><strong>答案：25.704</strong></p><h4>例题 3</h4><p>独立正态样本 n=13，样本均值=24，s=3（总体标准差未知）。 求 95% 双侧置信区间的半宽。</p><p>ν=12，t*=2.1788，标准误=0.83205。区间为 24±1.8129=(22.187, 25.813)。</p><p><strong>答案：1.8129</strong></p><h3>05 · 常见错误与考试建议</h3><ul><li>使用 s/√n 而非 s，临界值取决于自由度。</li></ul><h3>06 · 自我检查</h3><p>完成互动实验和错题循环，直至全部答对。独立完成原创考试风格练习后再看解析。数值选项按 5 位有效数字显示。</p><h3>07 · 延伸阅读</h3><p>参阅本页顶部对应的教材章节。本讲义为原创辅助材料，不是教材原文或官方真题。</p>"
  },
  "quiz": [
    {
      "id": "c09-t04-q01",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "A 95% CI contains 95% of observations.",
          "zh": "95% 置信区间包含 95% 的观测值。"
        },
        {
          "en": "The population mean changes after sampling.",
          "zh": "抽样后总体均值改变。"
        },
        {
          "en": "Confidence describes long-run coverage.",
          "zh": "置信水平描述长期覆盖率。"
        },
        {
          "en": "The standard error is always s.",
          "zh": "标准误总为 s。"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Confidence describes long-run coverage. With an independent normal sample and unknown population standard deviation, a two-sided t confidence interval uses the sample mean, standard error and a critical value. Confidence refers to long-run coverage of the procedure, not a probability assigned to a fixed parameter after observing the interval.",
        "zh": "置信水平描述长期覆盖率。独立正态样本且总体标准差未知时，双侧 t 置信区间由样本均值、标准误与临界值构成。置信水平表示方法的长期覆盖率，而非观测区间后给固定参数赋予概率。"
      }
    },
    {
      "id": "c09-t04-q02",
      "question": {
        "en": "An independent normal sample has n=13, mean=18, s=4 (population SD unknown). Find the lower endpoint of a 95% two-sided CI.",
        "zh": "独立正态样本 n=13，样本均值=18，s=4（总体标准差未知）。 求 95% 双侧置信区间的下限。"
      },
      "options": [
        {
          "en": "11.687",
          "zh": "11.687"
        },
        {
          "en": "15.583",
          "zh": "15.583"
        },
        {
          "en": "19.479",
          "zh": "19.479"
        },
        {
          "en": "23.375",
          "zh": "23.375"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "ν=12; t*=2.1788; SE=4/√13=1.1094. CI = 18±2.4172 = (15.583, 20.417).",
        "zh": "ν=12，t*=2.1788，标准误=1.1094。区间为 18±2.4172=(15.583, 20.417)。"
      }
    },
    {
      "id": "c09-t04-q03",
      "question": {
        "en": "An independent normal sample has n=14, mean=16, s=3 (population SD unknown). Find the upper endpoint of a 98% two-sided CI.",
        "zh": "独立正态样本 n=14，样本均值=16，s=3（总体标准差未知）。 求 98% 双侧置信区间的上限。"
      },
      "options": [
        {
          "en": "13.594",
          "zh": "13.594"
        },
        {
          "en": "18.125",
          "zh": "18.125"
        },
        {
          "en": "27.188",
          "zh": "27.188"
        },
        {
          "en": "22.656",
          "zh": "22.656"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "ν=13; t*=2.6503; SE=3/√14=0.80178. CI = 16±2.125 = (13.875, 18.125).",
        "zh": "ν=13，t*=2.6503，标准误=0.80178。区间为 16±2.125=(13.875, 18.125)。"
      }
    },
    {
      "id": "c09-t04-q04",
      "question": {
        "en": "An independent normal sample has n=12, mean=22, s=6 (population SD unknown). Find the half-width of a 95% two-sided CI.",
        "zh": "独立正态样本 n=12，样本均值=22，s=6（总体标准差未知）。 求 95% 双侧置信区间的半宽。"
      },
      "options": [
        {
          "en": "2.8591",
          "zh": "2.8591"
        },
        {
          "en": "3.8122",
          "zh": "3.8122"
        },
        {
          "en": "4.7652",
          "zh": "4.7652"
        },
        {
          "en": "5.7183",
          "zh": "5.7183"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "ν=11; t*=2.201; SE=6/√12=1.7321. CI = 22±3.8122 = (18.188, 25.812).",
        "zh": "ν=11，t*=2.201，标准误=1.7321。区间为 22±3.8122=(18.188, 25.812)。"
      }
    },
    {
      "id": "c09-t04-q05",
      "question": {
        "en": "An independent normal sample has n=17, mean=16, s=7 (population SD unknown). Find the lower endpoint of a 90% two-sided CI.",
        "zh": "独立正态样本 n=17，样本均值=16，s=7（总体标准差未知）。 求 90% 双侧置信区间的下限。"
      },
      "options": [
        {
          "en": "16.295",
          "zh": "16.295"
        },
        {
          "en": "9.777",
          "zh": "9.777"
        },
        {
          "en": "19.554",
          "zh": "19.554"
        },
        {
          "en": "13.036",
          "zh": "13.036"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "ν=16; t*=1.7459; SE=7/√17=1.6977. CI = 16±2.9641 = (13.036, 18.964).",
        "zh": "ν=16，t*=1.7459，标准误=1.6977。区间为 16±2.9641=(13.036, 18.964)。"
      }
    },
    {
      "id": "c09-t04-q06",
      "question": {
        "en": "An independent normal sample has n=15, mean=23, s=3 (population SD unknown). Find the upper endpoint of a 90% two-sided CI.",
        "zh": "独立正态样本 n=15，样本均值=23，s=3（总体标准差未知）。 求 90% 双侧置信区间的上限。"
      },
      "options": [
        {
          "en": "36.546",
          "zh": "36.546"
        },
        {
          "en": "24.364",
          "zh": "24.364"
        },
        {
          "en": "30.455",
          "zh": "30.455"
        },
        {
          "en": "18.273",
          "zh": "18.273"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "ν=14; t*=1.7613; SE=3/√15=0.7746. CI = 23±1.3643 = (21.636, 24.364).",
        "zh": "ν=14，t*=1.7613，标准误=0.7746。区间为 23±1.3643=(21.636, 24.364)。"
      }
    },
    {
      "id": "c09-t04-q07",
      "question": {
        "en": "An independent normal sample has n=8, mean=16, s=4 (population SD unknown). Find the half-width of a 90% two-sided CI.",
        "zh": "独立正态样本 n=8，样本均值=16，s=4（总体标准差未知）。 求 90% 双侧置信区间的半宽。"
      },
      "options": [
        {
          "en": "2.0095",
          "zh": "2.0095"
        },
        {
          "en": "3.3491",
          "zh": "3.3491"
        },
        {
          "en": "4.019",
          "zh": "4.019"
        },
        {
          "en": "2.6793",
          "zh": "2.6793"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "ν=7; t*=1.8946; SE=4/√8=1.4142. CI = 16±2.6793 = (13.321, 18.679).",
        "zh": "ν=7，t*=1.8946，标准误=1.4142。区间为 16±2.6793=(13.321, 18.679)。"
      }
    },
    {
      "id": "c09-t04-q08",
      "question": {
        "en": "An independent normal sample has n=18, mean=22, s=6 (population SD unknown). Find the lower endpoint of a 95% two-sided CI.",
        "zh": "独立正态样本 n=18，样本均值=22，s=6（总体标准差未知）。 求 95% 双侧置信区间的下限。"
      },
      "options": [
        {
          "en": "28.524",
          "zh": "28.524"
        },
        {
          "en": "23.77",
          "zh": "23.77"
        },
        {
          "en": "14.262",
          "zh": "14.262"
        },
        {
          "en": "19.016",
          "zh": "19.016"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "ν=17; t*=2.1098; SE=6/√18=1.4142. CI = 22±2.9837 = (19.016, 24.984).",
        "zh": "ν=17，t*=2.1098，标准误=1.4142。区间为 22±2.9837=(19.016, 24.984)。"
      }
    },
    {
      "id": "c09-t04-q09",
      "question": {
        "en": "An independent normal sample has n=14, mean=24, s=6 (population SD unknown). Find the upper endpoint of a 90% two-sided CI.",
        "zh": "独立正态样本 n=14，样本均值=24，s=6（总体标准差未知）。 求 90% 双侧置信区间的上限。"
      },
      "options": [
        {
          "en": "20.13",
          "zh": "20.13"
        },
        {
          "en": "26.84",
          "zh": "26.84"
        },
        {
          "en": "40.26",
          "zh": "40.26"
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
      "id": "c09-t04-q10",
      "question": {
        "en": "An independent normal sample has n=19, mean=23, s=4 (population SD unknown). Find the half-width of a 90% two-sided CI.",
        "zh": "独立正态样本 n=19，样本均值=23，s=4（总体标准差未知）。 求 90% 双侧置信区间的半宽。"
      },
      "options": [
        {
          "en": "2.3869",
          "zh": "2.3869"
        },
        {
          "en": "1.1935",
          "zh": "1.1935"
        },
        {
          "en": "1.5913",
          "zh": "1.5913"
        },
        {
          "en": "1.9891",
          "zh": "1.9891"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "ν=18; t*=1.7341; SE=4/√19=0.91766. CI = 23±1.5913 = (21.409, 24.591).",
        "zh": "ν=18，t*=1.7341，标准误=0.91766。区间为 23±1.5913=(21.409, 24.591)。"
      }
    },
    {
      "id": "c09-t04-q11",
      "question": {
        "en": "An independent normal sample has n=15, mean=25, s=6 (population SD unknown). Find the lower endpoint of a 98% two-sided CI.",
        "zh": "独立正态样本 n=15，样本均值=25，s=6（总体标准差未知）。 求 98% 双侧置信区间的下限。"
      },
      "options": [
        {
          "en": "15.701",
          "zh": "15.701"
        },
        {
          "en": "26.168",
          "zh": "26.168"
        },
        {
          "en": "31.401",
          "zh": "31.401"
        },
        {
          "en": "20.934",
          "zh": "20.934"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "ν=14; t*=2.6245; SE=6/√15=1.5492. CI = 25±4.0658 = (20.934, 29.066).",
        "zh": "ν=14，t*=2.6245，标准误=1.5492。区间为 25±4.0658=(20.934, 29.066)。"
      }
    },
    {
      "id": "c09-t04-q12",
      "question": {
        "en": "An independent normal sample has n=18, mean=22, s=7 (population SD unknown). Find the upper endpoint of a 95% two-sided CI.",
        "zh": "独立正态样本 n=18，样本均值=22，s=7（总体标准差未知）。 求 95% 双侧置信区间的上限。"
      },
      "options": [
        {
          "en": "19.111",
          "zh": "19.111"
        },
        {
          "en": "25.481",
          "zh": "25.481"
        },
        {
          "en": "38.222",
          "zh": "38.222"
        },
        {
          "en": "31.851",
          "zh": "31.851"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "ν=17; t*=2.1098; SE=7/√18=1.6499. CI = 22±3.481 = (18.519, 25.481).",
        "zh": "ν=17，t*=2.1098，标准误=1.6499。区间为 22±3.481=(18.519, 25.481)。"
      }
    },
    {
      "id": "c09-t04-q13",
      "question": {
        "en": "An independent normal sample has n=16, mean=17, s=3 (population SD unknown). Find the half-width of a 90% two-sided CI.",
        "zh": "独立正态样本 n=16，样本均值=17，s=3（总体标准差未知）。 求 90% 双侧置信区间的半宽。"
      },
      "options": [
        {
          "en": "1.6435",
          "zh": "1.6435"
        },
        {
          "en": "1.9722",
          "zh": "1.9722"
        },
        {
          "en": "0.9861",
          "zh": "0.9861"
        },
        {
          "en": "1.3148",
          "zh": "1.3148"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "ν=15; t*=1.7531; SE=3/√16=0.75. CI = 17±1.3148 = (15.685, 18.315).",
        "zh": "ν=15，t*=1.7531，标准误=0.75。区间为 17±1.3148=(15.685, 18.315)。"
      }
    },
    {
      "id": "c09-t04-q14",
      "question": {
        "en": "An independent normal sample has n=17, mean=23, s=5 (population SD unknown). Find the lower endpoint of a 98% two-sided CI.",
        "zh": "独立正态样本 n=17，样本均值=23，s=5（总体标准差未知）。 求 98% 双侧置信区间的下限。"
      },
      "options": [
        {
          "en": "19.867",
          "zh": "19.867"
        },
        {
          "en": "24.834",
          "zh": "24.834"
        },
        {
          "en": "14.9",
          "zh": "14.9"
        },
        {
          "en": "29.8",
          "zh": "29.8"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "ν=16; t*=2.5835; SE=5/√17=1.2127. CI = 23±3.1329 = (19.867, 26.133).",
        "zh": "ν=16，t*=2.5835，标准误=1.2127。区间为 23±3.1329=(19.867, 26.133)。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Confidence intervals for the mean of a small sample",
        "zh": "1. 小样本均值的置信区间"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c09-t04-P1 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c09-t04-P1 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>An independent normal sample has n=18, mean=21, s=7 (population SD unknown). Find the lower endpoint of a 98% two-sided CI.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>独立正态样本 n=18，样本均值=21，s=7（总体标准差未知）。 求 98% 双侧置信区间的下限。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(\\bar x\\pm t_{1-\\alpha/2,n-1}\\frac{s}{\\sqrt n}\\) [1]</p><p><b>(b)</b> ν=17; t*=2.5669; SE=7/√18=1.6499. CI = 21±4.2352 = (16.765, 25.235). <strong>16.765</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(\\bar x\\pm t_{1-\\alpha/2,n-1}\\frac{s}{\\sqrt n}\\) [1]</p><p><b>(b)</b> ν=17，t*=2.5669，标准误=1.6499。区间为 21±4.2352=(16.765, 25.235)。 <strong>16.765</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "2. Confidence intervals for the mean of a small sample",
        "zh": "2. 小样本均值的置信区间"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c09-t04-P2 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c09-t04-P2 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>An independent normal sample has n=14, mean=25, s=7 (population SD unknown). Find the upper endpoint of a 95% two-sided CI.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>独立正态样本 n=14，样本均值=25，s=7（总体标准差未知）。 求 95% 双侧置信区间的上限。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(\\bar x\\pm t_{1-\\alpha/2,n-1}\\frac{s}{\\sqrt n}\\) [1]</p><p><b>(b)</b> ν=13; t*=2.1604; SE=7/√14=1.8708. CI = 25±4.0417 = (20.958, 29.042). <strong>29.042</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(\\bar x\\pm t_{1-\\alpha/2,n-1}\\frac{s}{\\sqrt n}\\) [1]</p><p><b>(b)</b> ν=13，t*=2.1604，标准误=1.8708。区间为 25±4.0417=(20.958, 29.042)。 <strong>29.042</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "3. Confidence intervals for the mean of a small sample",
        "zh": "3. 小样本均值的置信区间"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c09-t04-P3 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c09-t04-P3 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>An independent normal sample has n=20, mean=21, s=4 (population SD unknown). Find the half-width of a 95% two-sided CI.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>独立正态样本 n=20，样本均值=21，s=4（总体标准差未知）。 求 95% 双侧置信区间的半宽。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(\\bar x\\pm t_{1-\\alpha/2,n-1}\\frac{s}{\\sqrt n}\\) [1]</p><p><b>(b)</b> ν=19; t*=2.093; SE=4/√20=0.89443. CI = 21±1.8721 = (19.128, 22.872). <strong>1.8721</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(\\bar x\\pm t_{1-\\alpha/2,n-1}\\frac{s}{\\sqrt n}\\) [1]</p><p><b>(b)</b> ν=19，t*=2.093，标准误=0.89443。区间为 21±1.8721=(19.128, 22.872)。 <strong>1.8721</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "4. Confidence intervals for the mean of a small sample",
        "zh": "4. 小样本均值的置信区间"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c09-t04-P4 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c09-t04-P4 · 非官方真题"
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
        "en": "5. Confidence intervals for the mean of a small sample",
        "zh": "5. 小样本均值的置信区间"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c09-t04-P5 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c09-t04-P5 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>An independent normal sample has n=11, mean=21, s=7 (population SD unknown). Find the upper endpoint of a 90% two-sided CI.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>独立正态样本 n=11，样本均值=21，s=7（总体标准差未知）。 求 90% 双侧置信区间的上限。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(\\bar x\\pm t_{1-\\alpha/2,n-1}\\frac{s}{\\sqrt n}\\) [1]</p><p><b>(b)</b> ν=10; t*=1.8125; SE=7/√11=2.1106. CI = 21±3.8253 = (17.175, 24.825). <strong>24.825</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(\\bar x\\pm t_{1-\\alpha/2,n-1}\\frac{s}{\\sqrt n}\\) [1]</p><p><b>(b)</b> ν=10，t*=1.8125，标准误=2.1106。区间为 21±3.8253=(17.175, 24.825)。 <strong>24.825</strong> [3]</p>"
      }
    }
  ],
  "references": []
};
