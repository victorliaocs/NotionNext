window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c09-t01"] = {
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
        "en": "t-distribution · Explore 1",
        "zh": "t 分布 · 方法探究 1"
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
        "en": "t-distribution · Explore 2",
        "zh": "t 分布 · 方法探究 2"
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
    "en": "<h2>t-distribution</h2><h3>01 · Learning objectives</h3><p>Understand the definitions, select a valid method, calculate accurately, and interpret results in context.</p><h3>02 · Core concepts</h3><h4>9.1 t-distribution</h4><p>For an independent normal sample with unknown population variance, standardising the sample mean using the sample standard deviation gives a Student t statistic with n−1 degrees of freedom under the null. The t distribution is symmetric with heavier tails than the normal.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>9.1</b> \\(T=\\frac{\\bar X-\\mu_0}{S/\\sqrt n}\\sim t_{n-1},\\quad S^2=\\frac{\\sum(x_i-\\bar x)^2}{n-1}\\)</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>An independent normal sample has n=10, mean=17, s=2 (population SD unknown). Test H₀: μ=20. Find t.</p><p>t=(17−20)/(2/√10)=-4.7434.</p><p><strong>Answer: -4.7434</strong></p><h4>Example 2</h4><p>An independent normal sample has n=20, mean=18, s=4 (population SD unknown). For H₀: μ=20 vs μ≠20, find the two-sided p-value.</p><p>t=-2.2361, ν=19. p=2P(T≥|-2.2361|)=0.037541.</p><p><strong>Answer: 0.037541</strong></p><h4>Example 3</h4><p>An independent normal sample has n=14, mean=18, s=7 (population SD unknown). Find the degrees of freedom.</p><p>ν=n−1=14−1=13.</p><p><strong>Answer: 13</strong></p><h3>05 · Common errors and exam advice</h3><ul><li>For a two-tailed test, split α between both tails.</li></ul><h3>06 · Check your understanding</h3><p>Complete the labs, then the mastery quiz; reattempt every wrong answer until mastery. Attempt the original exam-style practice without opening the solutions. Numerical options are rounded to 5 significant figures.</p><h3>07 · Further reading</h3><p>Refer to the textbook section listed at the top of this page. This is original supplementary material, not the textbook or official past papers.</p>",
    "zh": "<h2>t 分布</h2><h3>01 · 学习目标</h3><p>理解定义、选择适用方法、准确计算并结合情境解释结论。</p><h3>02 · 核心知识</h3><h4>9.1 t 分布</h4><p>独立正态样本、总体方差未知时，以样本标准差标准化样本均值，在原假设下得到自由度 n−1 的 t 统计量。t 分布对称，尾部比正态分布更厚。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>9.1</b> \\(T=\\frac{\\bar X-\\mu_0}{S/\\sqrt n}\\sim t_{n-1},\\quad S^2=\\frac{\\sum(x_i-\\bar x)^2}{n-1}\\)</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>独立正态样本 n=10，样本均值=17，s=2（总体标准差未知）。 检验 H₀: μ=20，求 t。</p><p>t=(17−20)/(2/√10)=-4.7434。</p><p><strong>答案：-4.7434</strong></p><h4>例题 2</h4><p>独立正态样本 n=20，样本均值=18，s=4（总体标准差未知）。 H₀: μ=20，H₁: μ≠20，求双侧 p 值。</p><p>t=-2.2361，ν=19。p=2P(T≥|-2.2361|)=0.037541。</p><p><strong>答案：0.037541</strong></p><h4>例题 3</h4><p>独立正态样本 n=14，样本均值=18，s=7（总体标准差未知）。 求自由度。</p><p>ν=n−1=14−1=13。</p><p><strong>答案：13</strong></p><h3>05 · 常见错误与考试建议</h3><ul><li>双尾检验需将显著性水平 α 分配到两尾。</li></ul><h3>06 · 自我检查</h3><p>完成互动实验和错题循环，直至全部答对。独立完成原创考试风格练习后再看解析。数值选项按 5 位有效数字显示。</p><h3>07 · 延伸阅读</h3><p>参阅本页顶部对应的教材章节。本讲义为原创辅助材料，不是教材原文或官方真题。</p>"
  },
  "quiz": [
    {
      "id": "c09-t01-q01",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "Degrees of freedom always equal n.",
          "zh": "自由度总为 n。"
        },
        {
          "en": "The t distribution is asymmetric.",
          "zh": "t 分布不对称。"
        },
        {
          "en": "A t distribution has heavier tails than the standard normal.",
          "zh": "t 分布的尾部比标准正态更厚。"
        },
        {
          "en": "A two-tailed test uses α in each tail.",
          "zh": "双侧检验每尾均用 α。"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "A t distribution has heavier tails than the standard normal. For an independent normal sample with unknown population variance, standardising the sample mean using the sample standard deviation gives a Student t statistic with n−1 degrees of freedom under the null. The t distribution is symmetric with heavier tails than the normal.",
        "zh": "t 分布的尾部比标准正态更厚。独立正态样本、总体方差未知时，以样本标准差标准化样本均值，在原假设下得到自由度 n−1 的 t 统计量。t 分布对称，尾部比正态分布更厚。"
      }
    },
    {
      "id": "c09-t01-q02",
      "question": {
        "en": "An independent normal sample has n=13, mean=16, s=3 (population SD unknown). Test H₀: μ=20. Find t.",
        "zh": "独立正态样本 n=13，样本均值=16，s=3（总体标准差未知）。 检验 H₀: μ=20，求 t。"
      },
      "options": [
        {
          "en": "-2.4037",
          "zh": "-2.4037"
        },
        {
          "en": "-4.8074",
          "zh": "-4.8074"
        },
        {
          "en": "-3.6056",
          "zh": "-3.6056"
        },
        {
          "en": "-6.0093",
          "zh": "-6.0093"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "t=(16−20)/(3/√13)=-4.8074.",
        "zh": "t=(16−20)/(3/√13)=-4.8074。"
      }
    },
    {
      "id": "c09-t01-q03",
      "question": {
        "en": "An independent normal sample has n=12, mean=22, s=2 (population SD unknown). For H₀: μ=20 vs μ≠20, find the two-sided p-value.",
        "zh": "独立正态样本 n=12，样本均值=22，s=2（总体标准差未知）。 H₀: μ=20，H₁: μ≠20，求双侧 p 值。"
      },
      "options": [
        {
          "en": "0.33355",
          "zh": "0.33355"
        },
        {
          "en": "0.0052947",
          "zh": "0.0052947"
        },
        {
          "en": "0.0026474",
          "zh": "0.0026474"
        },
        {
          "en": "0.003971",
          "zh": "0.003971"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "t=3.4641, ν=11. p=2P(T≥|3.4641|)=0.0052947.",
        "zh": "t=3.4641，ν=11。p=2P(T≥|3.4641|)=0.0052947。"
      }
    },
    {
      "id": "c09-t01-q04",
      "question": {
        "en": "An independent normal sample has n=8, mean=18, s=8 (population SD unknown). Find the degrees of freedom.",
        "zh": "独立正态样本 n=8，样本均值=18，s=8（总体标准差未知）。 求自由度。"
      },
      "options": [
        {
          "en": "8",
          "zh": "8"
        },
        {
          "en": "7",
          "zh": "7"
        },
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "9",
          "zh": "9"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "ν=n−1=8−1=7.",
        "zh": "ν=n−1=8−1=7。"
      }
    },
    {
      "id": "c09-t01-q05",
      "question": {
        "en": "An independent normal sample has n=16, mean=18, s=3 (population SD unknown). Test H₀: μ=20. Find t.",
        "zh": "独立正态样本 n=16，样本均值=18，s=3（总体标准差未知）。 检验 H₀: μ=20，求 t。"
      },
      "options": [
        {
          "en": "-1.3334",
          "zh": "-1.3334"
        },
        {
          "en": "-3.3334",
          "zh": "-3.3334"
        },
        {
          "en": "-2",
          "zh": "-2"
        },
        {
          "en": "-2.6667",
          "zh": "-2.6667"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "t=(18−20)/(3/√16)=-2.6667.",
        "zh": "t=(18−20)/(3/√16)=-2.6667。"
      }
    },
    {
      "id": "c09-t01-q06",
      "question": {
        "en": "An independent normal sample has n=18, mean=23, s=5 (population SD unknown). For H₀: μ=20 vs μ≠20, find the two-sided p-value.",
        "zh": "独立正态样本 n=18，样本均值=23，s=5（总体标准差未知）。 H₀: μ=20，H₁: μ≠20，求双侧 p 值。"
      },
      "options": [
        {
          "en": "0.015674",
          "zh": "0.015674"
        },
        {
          "en": "0.01045",
          "zh": "0.01045"
        },
        {
          "en": "0.020899",
          "zh": "0.020899"
        },
        {
          "en": "0.344",
          "zh": "0.344"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "t=2.5456, ν=17. p=2P(T≥|2.5456|)=0.020899.",
        "zh": "t=2.5456，ν=17。p=2P(T≥|2.5456|)=0.020899。"
      }
    },
    {
      "id": "c09-t01-q07",
      "question": {
        "en": "An independent normal sample has n=13, mean=24, s=8 (population SD unknown). Find the degrees of freedom.",
        "zh": "独立正态样本 n=13，样本均值=24，s=8（总体标准差未知）。 求自由度。"
      },
      "options": [
        {
          "en": "14",
          "zh": "14"
        },
        {
          "en": "16",
          "zh": "16"
        },
        {
          "en": "10",
          "zh": "10"
        },
        {
          "en": "12",
          "zh": "12"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "ν=n−1=13−1=12.",
        "zh": "ν=n−1=13−1=12。"
      }
    },
    {
      "id": "c09-t01-q08",
      "question": {
        "en": "An independent normal sample has n=18, mean=23, s=2 (population SD unknown). Test H₀: μ=20. Find t.",
        "zh": "独立正态样本 n=18，样本均值=23，s=2（总体标准差未知）。 检验 H₀: μ=20，求 t。"
      },
      "options": [
        {
          "en": "9.546",
          "zh": "9.546"
        },
        {
          "en": "7.955",
          "zh": "7.955"
        },
        {
          "en": "6.364",
          "zh": "6.364"
        },
        {
          "en": "4.773",
          "zh": "4.773"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "t=(23−20)/(2/√18)=6.364.",
        "zh": "t=(23−20)/(2/√18)=6.364。"
      }
    },
    {
      "id": "c09-t01-q09",
      "question": {
        "en": "An independent normal sample has n=11, mean=22, s=3 (population SD unknown). For H₀: μ=20 vs μ≠20, find the two-sided p-value.",
        "zh": "独立正态样本 n=11，样本均值=22，s=3（总体标准差未知）。 H₀: μ=20，H₁: μ≠20，求双侧 p 值。"
      },
      "options": [
        {
          "en": "0.038599",
          "zh": "0.038599"
        },
        {
          "en": "0.36448",
          "zh": "0.36448"
        },
        {
          "en": "0.025733",
          "zh": "0.025733"
        },
        {
          "en": "0.051466",
          "zh": "0.051466"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "t=2.2111, ν=10. p=2P(T≥|2.2111|)=0.051466.",
        "zh": "t=2.2111，ν=10。p=2P(T≥|2.2111|)=0.051466。"
      }
    },
    {
      "id": "c09-t01-q10",
      "question": {
        "en": "An independent normal sample has n=7, mean=17, s=2 (population SD unknown). Find the degrees of freedom.",
        "zh": "独立正态样本 n=7，样本均值=17，s=2（总体标准差未知）。 求自由度。"
      },
      "options": [
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "8",
          "zh": "8"
        },
        {
          "en": "5",
          "zh": "5"
        },
        {
          "en": "7",
          "zh": "7"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "ν=n−1=7−1=6.",
        "zh": "ν=n−1=7−1=6。"
      }
    },
    {
      "id": "c09-t01-q11",
      "question": {
        "en": "An independent normal sample has n=9, mean=21, s=8 (population SD unknown). Test H₀: μ=20. Find t.",
        "zh": "独立正态样本 n=9，样本均值=21，s=8（总体标准差未知）。 检验 H₀: μ=20，求 t。"
      },
      "options": [
        {
          "en": "0.58125",
          "zh": "0.58125"
        },
        {
          "en": "0.28125",
          "zh": "0.28125"
        },
        {
          "en": "0.375",
          "zh": "0.375"
        },
        {
          "en": "0.1875",
          "zh": "0.1875"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "t=(21−20)/(8/√9)=0.375.",
        "zh": "t=(21−20)/(8/√9)=0.375。"
      }
    },
    {
      "id": "c09-t01-q12",
      "question": {
        "en": "An independent normal sample has n=11, mean=25, s=2 (population SD unknown). For H₀: μ=20 vs μ≠20, find the two-sided p-value.",
        "zh": "独立正态样本 n=11，样本均值=25，s=2（总体标准差未知）。 H₀: μ=20，H₁: μ≠20，求双侧 p 值。"
      },
      "options": [
        {
          "en": "4.297e-06",
          "zh": "4.297e-06"
        },
        {
          "en": "6.4456e-06",
          "zh": "6.4456e-06"
        },
        {
          "en": "0.33001",
          "zh": "0.33001"
        },
        {
          "en": "8.5941e-06",
          "zh": "8.5941e-06"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "t=8.2916, ν=10. p=2P(T≥|8.2916|)=8.5941e-06.",
        "zh": "t=8.2916，ν=10。p=2P(T≥|8.2916|)=8.5941e-06。"
      }
    },
    {
      "id": "c09-t01-q13",
      "question": {
        "en": "An independent normal sample has n=14, mean=17, s=7 (population SD unknown). Find the degrees of freedom.",
        "zh": "独立正态样本 n=14，样本均值=17，s=7（总体标准差未知）。 求自由度。"
      },
      "options": [
        {
          "en": "17",
          "zh": "17"
        },
        {
          "en": "15",
          "zh": "15"
        },
        {
          "en": "13",
          "zh": "13"
        },
        {
          "en": "11",
          "zh": "11"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "ν=n−1=14−1=13.",
        "zh": "ν=n−1=14−1=13。"
      }
    },
    {
      "id": "c09-t01-q14",
      "question": {
        "en": "An independent normal sample has n=14, mean=18, s=5 (population SD unknown). Test H₀: μ=20. Find t.",
        "zh": "独立正态样本 n=14，样本均值=18，s=5（总体标准差未知）。 检验 H₀: μ=20，求 t。"
      },
      "options": [
        {
          "en": "-1.1225",
          "zh": "-1.1225"
        },
        {
          "en": "-1.8709",
          "zh": "-1.8709"
        },
        {
          "en": "-0.74835",
          "zh": "-0.74835"
        },
        {
          "en": "-1.4967",
          "zh": "-1.4967"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "t=(18−20)/(5/√14)=-1.4967.",
        "zh": "t=(18−20)/(5/√14)=-1.4967。"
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
        "en": "Math1234567 original exam-style practice · c09-t01-P1 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c09-t01-P1 · 非官方真题"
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
        "en": "2. t-distribution",
        "zh": "2. t 分布"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c09-t01-P2 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c09-t01-P2 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>An independent normal sample has n=19, mean=18, s=7 (population SD unknown). For H₀: μ=20 vs μ≠20, find the two-sided p-value.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>独立正态样本 n=19，样本均值=18，s=7（总体标准差未知）。 H₀: μ=20，H₁: μ≠20，求双侧 p 值。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(T=\\frac{\\bar X-\\mu_0}{S/\\sqrt n}\\sim t_{n-1},\\quad S^2=\\frac{\\sum(x_i-\\bar x)^2}{n-1}\\) [1]</p><p><b>(b)</b> t=-1.2454, ν=18. p=2P(T≥|-1.2454|)=0.22895. <strong>0.22895</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(T=\\frac{\\bar X-\\mu_0}{S/\\sqrt n}\\sim t_{n-1},\\quad S^2=\\frac{\\sum(x_i-\\bar x)^2}{n-1}\\) [1]</p><p><b>(b)</b> t=-1.2454，ν=18。p=2P(T≥|-1.2454|)=0.22895。 <strong>0.22895</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "3. t-distribution",
        "zh": "3. t 分布"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c09-t01-P3 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c09-t01-P3 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>An independent normal sample has n=8, mean=17, s=8 (population SD unknown). Find the degrees of freedom.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>独立正态样本 n=8，样本均值=17，s=8（总体标准差未知）。 求自由度。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(T=\\frac{\\bar X-\\mu_0}{S/\\sqrt n}\\sim t_{n-1},\\quad S^2=\\frac{\\sum(x_i-\\bar x)^2}{n-1}\\) [1]</p><p><b>(b)</b> ν=n−1=8−1=7. <strong>7</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(T=\\frac{\\bar X-\\mu_0}{S/\\sqrt n}\\sim t_{n-1},\\quad S^2=\\frac{\\sum(x_i-\\bar x)^2}{n-1}\\) [1]</p><p><b>(b)</b> ν=n−1=8−1=7。 <strong>7</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "4. t-distribution",
        "zh": "4. t 分布"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c09-t01-P4 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c09-t01-P4 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>An independent normal sample has n=13, mean=21, s=2 (population SD unknown). Test H₀: μ=20. Find t.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>独立正态样本 n=13，样本均值=21，s=2（总体标准差未知）。 检验 H₀: μ=20，求 t。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(T=\\frac{\\bar X-\\mu_0}{S/\\sqrt n}\\sim t_{n-1},\\quad S^2=\\frac{\\sum(x_i-\\bar x)^2}{n-1}\\) [1]</p><p><b>(b)</b> t=(21−20)/(2/√13)=1.8028. <strong>1.8028</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(T=\\frac{\\bar X-\\mu_0}{S/\\sqrt n}\\sim t_{n-1},\\quad S^2=\\frac{\\sum(x_i-\\bar x)^2}{n-1}\\) [1]</p><p><b>(b)</b> t=(21−20)/(2/√13)=1.8028。 <strong>1.8028</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "5. t-distribution",
        "zh": "5. t 分布"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c09-t01-P5 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c09-t01-P5 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>An independent normal sample has n=11, mean=23, s=7 (population SD unknown). For H₀: μ=20 vs μ≠20, find the two-sided p-value.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>独立正态样本 n=11，样本均值=23，s=7（总体标准差未知）。 H₀: μ=20，H₁: μ≠20，求双侧 p 值。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(T=\\frac{\\bar X-\\mu_0}{S/\\sqrt n}\\sim t_{n-1},\\quad S^2=\\frac{\\sum(x_i-\\bar x)^2}{n-1}\\) [1]</p><p><b>(b)</b> t=1.4214, ν=10. p=2P(T≥|1.4214|)=0.18562. <strong>0.18562</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(T=\\frac{\\bar X-\\mu_0}{S/\\sqrt n}\\sim t_{n-1},\\quad S^2=\\frac{\\sum(x_i-\\bar x)^2}{n-1}\\) [1]</p><p><b>(b)</b> t=1.4214，ν=10。p=2P(T≥|1.4214|)=0.18562。 <strong>0.18562</strong> [3]</p>"
      }
    }
  ],
  "references": []
};
