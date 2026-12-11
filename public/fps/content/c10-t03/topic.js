window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c10-t03"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/301150ca5001834830673799930/B0Xj12SmstcA.mp4",
      "description": {
        "en": "Temporary video from S1 (c01-t01), NOT the current Further Statistics lesson. Replace the src in this topic.js.",
        "zh": "临时借用 S1（c01-t01）视频，并非本节 Further Statistics 教学内容。请替换本 topic.js 的 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Goodness of fit for continuous distributions · Explore 1",
        "zh": "连续分布的拟合优度检验 · 方法探究 1"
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
        "en": "Goodness of fit for continuous distributions · Explore 2",
        "zh": "连续分布的拟合优度检验 · 方法探究 2"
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
    "en": "<h2>Goodness of fit for continuous distributions</h2><h3>01 · Learning objectives</h3><p>Understand the definitions, select a valid method, calculate accurately, and interpret results in context.</p><h3>02 · Core concepts</h3><h4>10.3 Goodness of fit for continuous distributions</h4><p>Group observations into exhaustive intervals. Use CDF differences to compute model probabilities, including tail intervals. The same Pearson statistic and degrees-of-freedom correction apply.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>10.3</b> \\(E_i=N[F(b_i)-F(a_i)],\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\)</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>A specified continuous model partitions its support into 3 intervals of equal probability 1/3. N=60; counts: 22, 21, 17. Find Pearson χ².</p><p>Under H₀ each expected count is 60/3=20; χ²=Σ(O−20)²/20=0.7, df=2.</p><p><strong>Answer: 0.7</strong></p><h4>Example 2</h4><p>A specified N(0,1) model groups N=160 observations using cut points -1.2, -0.2, 0.7, with both infinite tails. Observed counts: 15, 46, 49, 50. Find the asymptotic p-value.</p><p>Model probabilities: 0.11507, 0.30567, 0.3373, 0.24196. Multiply by N=160: E=(18.411, 48.907, 53.967, 38.714). χ²=Σ(O−E)²/E=4.552; df=3. Upper-tail p=0.20769.</p><p><strong>Answer: 0.20769</strong></p><h4>Example 3</h4><p>A specified continuous model partitions its support into 3 intervals of equal probability 1/3. N=60; counts: 17, 26, 17. Find the degrees of freedom.</p><p>Under H₀ each expected count is 60/3=20; χ²=Σ(O−20)²/20=2.7, df=2.</p><p><strong>Answer: 2</strong></p><h3>05 · Common errors and exam advice</h3><ul><li>Do not substitute a density height for an interval probability.</li></ul><h3>06 · Check your understanding</h3><p>Complete the labs, then the mastery quiz; reattempt every wrong answer until mastery. Attempt the original exam-style practice without opening the solutions. Numerical options are rounded to 5 significant figures.</p><h3>07 · Further reading</h3><p>Refer to the textbook section listed at the top of this page. This is original supplementary material, not the textbook or official past papers.</p>",
    "zh": "<h2>连续分布的拟合优度检验</h2><h3>01 · 学习目标</h3><p>理解定义、选择适用方法、准确计算并结合情境解释结论。</p><h3>02 · 核心知识</h3><h4>10.3 连续分布的拟合优度检验</h4><p>将观测值划分为覆盖全部支撑集的区间；利用 CDF 差计算模型概率，包括两端尾区间。使用相同 Pearson 统计量及自由度修正。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>10.3</b> \\(E_i=N[F(b_i)-F(a_i)],\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\)</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>指定连续分布模型将支撑集划分成 3 个等概率区间，每段概率为 1/3。N=60，观测频数：22, 21, 17。 求 Pearson χ²。</p><p>H₀ 下各期望频数为 60/3=20；χ²=Σ(O−20)²/20=0.7，df=2。</p><p><strong>答案：0.7</strong></p><h4>例题 2</h4><p>指定 N(0,1) 模型，对 N=160 个观测按分界点 -1.2, -0.2, 0.7 分组，包含两侧无限尾区间。 观测频数：15, 46, 49, 50。 求渐近 p 值。</p><p>模型概率：0.11507, 0.30567, 0.3373, 0.24196。乘以 N=160 得期望频数 (18.411, 48.907, 53.967, 38.714)；χ²=Σ(O−E)²/E=4.552，自由度=3。 右尾 p=0.20769。</p><p><strong>答案：0.20769</strong></p><h4>例题 3</h4><p>指定连续分布模型将支撑集划分成 3 个等概率区间，每段概率为 1/3。N=60，观测频数：17, 26, 17。 求自由度。</p><p>H₀ 下各期望频数为 60/3=20；χ²=Σ(O−20)²/20=2.7，df=2。</p><p><strong>答案：2</strong></p><h3>05 · 常见错误与考试建议</h3><ul><li>不能用概率密度高度代替区间概率。</li></ul><h3>06 · 自我检查</h3><p>完成互动实验和错题循环，直至全部答对。独立完成原创考试风格练习后再看解析。数值选项按 5 位有效数字显示。</p><h3>07 · 延伸阅读</h3><p>参阅本页顶部对应的教材章节。本讲义为原创辅助材料，不是教材原文或官方真题。</p>"
  },
  "quiz": [
    {
      "id": "c10-t03-q01",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "Use density height as interval probability.",
          "zh": "密度高度即区间概率。"
        },
        {
          "en": "Omit observations in the tails.",
          "zh": "忽略尾部观测。"
        },
        {
          "en": "All intervals must have equal width.",
          "zh": "所有区间必须等宽。"
        },
        {
          "en": "Expected frequencies use probabilities of intervals.",
          "zh": "期望频数使用区间概率。"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Expected frequencies use probabilities of intervals. Group observations into exhaustive intervals. Use CDF differences to compute model probabilities, including tail intervals. The same Pearson statistic and degrees-of-freedom correction apply.",
        "zh": "期望频数使用区间概率。将观测值划分为覆盖全部支撑集的区间；利用 CDF 差计算模型概率，包括两端尾区间。使用相同 Pearson 统计量及自由度修正。"
      }
    },
    {
      "id": "c10-t03-q02",
      "question": {
        "en": "A specified N(0,1) model groups N=120 observations using cut points -0.8, 0.1, 0.9, with both infinite tails. Observed counts: 24, 36, 32, 28. Find Pearson χ².",
        "zh": "指定 N(0,1) 模型，对 N=120 个观测按分界点 -0.8, 0.1, 0.9 分组，包含两侧无限尾区间。 观测频数：24, 36, 32, 28。 求 Pearson χ²。"
      },
      "options": [
        {
          "en": "1.4906",
          "zh": "1.4906"
        },
        {
          "en": "1.9875",
          "zh": "1.9875"
        },
        {
          "en": "2.4844",
          "zh": "2.4844"
        },
        {
          "en": "2.9813",
          "zh": "2.9813"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Model probabilities: 0.21186, 0.32797, 0.27611, 0.18406. Multiply by N=120: E=(25.423, 39.357, 33.133, 22.087). χ²=Σ(O−E)²/E=1.9875; df=3.",
        "zh": "模型概率：0.21186, 0.32797, 0.27611, 0.18406。乘以 N=120 得期望频数 (25.423, 39.357, 33.133, 22.087)；χ²=Σ(O−E)²/E=1.9875，自由度=3。"
      }
    },
    {
      "id": "c10-t03-q03",
      "question": {
        "en": "A specified continuous model partitions its support into 3 intervals of equal probability 1/3. N=60; counts: 18, 25, 17. Find the asymptotic upper-tail p-value.",
        "zh": "指定连续分布模型将支撑集划分成 3 个等概率区间，每段概率为 1/3。N=60，观测频数：18, 25, 17。 求渐近右尾 p 值。"
      },
      "options": [
        {
          "en": "0.29005",
          "zh": "0.29005"
        },
        {
          "en": "0.19337",
          "zh": "0.19337"
        },
        {
          "en": "0.58912",
          "zh": "0.58912"
        },
        {
          "en": "0.38674",
          "zh": "0.38674"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Under H₀ each expected count is 60/3=20; χ²=Σ(O−20)²/20=1.9, df=2. p=P(χ²_df≥1.9)=0.38674.",
        "zh": "H₀ 下各期望频数为 60/3=20；χ²=Σ(O−20)²/20=1.9，df=2。 p=P(χ²_df≥1.9)=0.38674。"
      }
    },
    {
      "id": "c10-t03-q04",
      "question": {
        "en": "A specified N(0,1) model groups N=240 observations using cut points -1, 0, 1, with both infinite tails. Observed counts: 34, 77, 80, 49. Find expected count in category 1.",
        "zh": "指定 N(0,1) 模型，对 N=240 个观测按分界点 -1, 0, 1 分组，包含两侧无限尾区间。 观测频数：34, 77, 80, 49。 求第 1 组的期望频数。"
      },
      "options": [
        {
          "en": "57.115",
          "zh": "57.115"
        },
        {
          "en": "47.596",
          "zh": "47.596"
        },
        {
          "en": "38.077",
          "zh": "38.077"
        },
        {
          "en": "28.558",
          "zh": "28.558"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Model probabilities: 0.15866, 0.34134, 0.34134, 0.15866. Multiply by N=240: E=(38.077, 81.923, 81.923, 38.077). χ²=Σ(O−E)²/E=3.9108; df=3.",
        "zh": "模型概率：0.15866, 0.34134, 0.34134, 0.15866。乘以 N=240 得期望频数 (38.077, 81.923, 81.923, 38.077)；χ²=Σ(O−E)²/E=3.9108，自由度=3。"
      }
    },
    {
      "id": "c10-t03-q05",
      "question": {
        "en": "A specified continuous model partitions its support into 3 intervals of equal probability 1/3. N=60; counts: 15, 17, 28. Find Pearson χ².",
        "zh": "指定连续分布模型将支撑集划分成 3 个等概率区间，每段概率为 1/3。N=60，观测频数：15, 17, 28。 求 Pearson χ²。"
      },
      "options": [
        {
          "en": "6.125",
          "zh": "6.125"
        },
        {
          "en": "4.9",
          "zh": "4.9"
        },
        {
          "en": "7.35",
          "zh": "7.35"
        },
        {
          "en": "3.675",
          "zh": "3.675"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Under H₀ each expected count is 60/3=20; χ²=Σ(O−20)²/20=4.9, df=2.",
        "zh": "H₀ 下各期望频数为 60/3=20；χ²=Σ(O−20)²/20=4.9，df=2。"
      }
    },
    {
      "id": "c10-t03-q06",
      "question": {
        "en": "A specified N(0,1) model groups N=120 observations using cut points -0.8, 0.1, 0.9, with both infinite tails. Observed counts: 25, 37, 35, 23. Find the asymptotic p-value.",
        "zh": "指定 N(0,1) 模型，对 N=120 个观测按分界点 -0.8, 0.1, 0.9 分组，包含两侧无限尾区间。 观测频数：25, 37, 35, 23。 求渐近 p 值。"
      },
      "options": [
        {
          "en": "0.48085",
          "zh": "0.48085"
        },
        {
          "en": "0.96171",
          "zh": "0.96171"
        },
        {
          "en": "0.97435",
          "zh": "0.97435"
        },
        {
          "en": "0.72128",
          "zh": "0.72128"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Model probabilities: 0.21186, 0.32797, 0.27611, 0.18406. Multiply by N=120: E=(25.423, 39.357, 33.133, 22.087). χ²=Σ(O−E)²/E=0.29102; df=3. Upper-tail p=0.96171.",
        "zh": "模型概率：0.21186, 0.32797, 0.27611, 0.18406。乘以 N=120 得期望频数 (25.423, 39.357, 33.133, 22.087)；χ²=Σ(O−E)²/E=0.29102，自由度=3。 右尾 p=0.96171。"
      }
    },
    {
      "id": "c10-t03-q07",
      "question": {
        "en": "A specified continuous model partitions its support into 5 intervals of equal probability 1/5. N=100; counts: 24, 23, 23, 24, 6. Find the degrees of freedom.",
        "zh": "指定连续分布模型将支撑集划分成 5 个等概率区间，每段概率为 1/5。N=100，观测频数：24, 23, 23, 24, 6。 求自由度。"
      },
      "options": [
        {
          "en": "5",
          "zh": "5"
        },
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "3",
          "zh": "3"
        },
        {
          "en": "4",
          "zh": "4"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Under H₀ each expected count is 100/5=20; χ²=Σ(O−20)²/20=12.3, df=4.",
        "zh": "H₀ 下各期望频数为 100/5=20；χ²=Σ(O−20)²/20=12.3，df=4。"
      }
    },
    {
      "id": "c10-t03-q08",
      "question": {
        "en": "A specified N(0,1) model groups N=200 observations using cut points -1.2, -0.2, 0.7, with both infinite tails. Observed counts: 26, 60, 63, 51. Find Pearson χ².",
        "zh": "指定 N(0,1) 模型，对 N=200 个观测按分界点 -1.2, -0.2, 0.7 分组，包含两侧无限尾区间。 观测频数：26, 60, 63, 51。 求 Pearson χ²。"
      },
      "options": [
        {
          "en": "0.84372",
          "zh": "0.84372"
        },
        {
          "en": "0.89529",
          "zh": "0.89529"
        },
        {
          "en": "0.63279",
          "zh": "0.63279"
        },
        {
          "en": "0.42186",
          "zh": "0.42186"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Model probabilities: 0.11507, 0.30567, 0.3373, 0.24196. Multiply by N=200: E=(23.014, 61.134, 67.459, 48.393). χ²=Σ(O−E)²/E=0.84372; df=3.",
        "zh": "模型概率：0.11507, 0.30567, 0.3373, 0.24196。乘以 N=200 得期望频数 (23.014, 61.134, 67.459, 48.393)；χ²=Σ(O−E)²/E=0.84372，自由度=3。"
      }
    },
    {
      "id": "c10-t03-q09",
      "question": {
        "en": "A specified continuous model partitions its support into 5 intervals of equal probability 1/5. N=100; counts: 21, 19, 22, 15, 23. Find the asymptotic upper-tail p-value.",
        "zh": "指定连续分布模型将支撑集划分成 5 个等概率区间，每段概率为 1/5。N=100，观测频数：21, 19, 22, 15, 23。 求渐近右尾 p 值。"
      },
      "options": [
        {
          "en": "0.82296",
          "zh": "0.82296"
        },
        {
          "en": "0.36788",
          "zh": "0.36788"
        },
        {
          "en": "0.73576",
          "zh": "0.73576"
        },
        {
          "en": "0.55182",
          "zh": "0.55182"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Under H₀ each expected count is 100/5=20; χ²=Σ(O−20)²/20=2, df=4. p=P(χ²_df≥2)=0.73576.",
        "zh": "H₀ 下各期望频数为 100/5=20；χ²=Σ(O−20)²/20=2，df=4。 p=P(χ²_df≥2)=0.73576。"
      }
    },
    {
      "id": "c10-t03-q10",
      "question": {
        "en": "A specified N(0,1) model groups N=160 observations using cut points -0.7, 0.3, 1.1, with both infinite tails. Observed counts: 34, 57, 40, 29. Find expected count in category 2.",
        "zh": "指定 N(0,1) 模型，对 N=160 个观测按分界点 -0.7, 0.3, 1.1 分组，包含两侧无限尾区间。 观测频数：34, 57, 40, 29。 求第 2 组的期望频数。"
      },
      "options": [
        {
          "en": "75.19",
          "zh": "75.19"
        },
        {
          "en": "60.152",
          "zh": "60.152"
        },
        {
          "en": "45.114",
          "zh": "45.114"
        },
        {
          "en": "90.228",
          "zh": "90.228"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Model probabilities: 0.24196, 0.37595, 0.24642, 0.13567. Multiply by N=160: E=(38.714, 60.152, 39.428, 21.707). χ²=Σ(O−E)²/E=3.1981; df=3.",
        "zh": "模型概率：0.24196, 0.37595, 0.24642, 0.13567。乘以 N=160 得期望频数 (38.714, 60.152, 39.428, 21.707)；χ²=Σ(O−E)²/E=3.1981，自由度=3。"
      }
    },
    {
      "id": "c10-t03-q11",
      "question": {
        "en": "A specified continuous model partitions its support into 3 intervals of equal probability 1/3. N=60; counts: 14, 18, 28. Find Pearson χ².",
        "zh": "指定连续分布模型将支撑集划分成 3 个等概率区间，每段概率为 1/3。N=60，观测频数：14, 18, 28。 求 Pearson χ²。"
      },
      "options": [
        {
          "en": "3.9",
          "zh": "3.9"
        },
        {
          "en": "5.2",
          "zh": "5.2"
        },
        {
          "en": "6.5",
          "zh": "6.5"
        },
        {
          "en": "7.8",
          "zh": "7.8"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Under H₀ each expected count is 60/3=20; χ²=Σ(O−20)²/20=5.2, df=2.",
        "zh": "H₀ 下各期望频数为 60/3=20；χ²=Σ(O−20)²/20=5.2，df=2。"
      }
    },
    {
      "id": "c10-t03-q12",
      "question": {
        "en": "A specified N(0,1) model groups N=160 observations using cut points -0.8, 0.1, 0.9, with both infinite tails. Observed counts: 37, 48, 46, 29. Find the asymptotic p-value.",
        "zh": "指定 N(0,1) 模型，对 N=160 个观测按分界点 -0.8, 0.1, 0.9 分组，包含两侧无限尾区间。 观测频数：37, 48, 46, 29。 求渐近 p 值。"
      },
      "options": [
        {
          "en": "0.90747",
          "zh": "0.90747"
        },
        {
          "en": "0.8619",
          "zh": "0.8619"
        },
        {
          "en": "0.64643",
          "zh": "0.64643"
        },
        {
          "en": "0.43095",
          "zh": "0.43095"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Model probabilities: 0.21186, 0.32797, 0.27611, 0.18406. Multiply by N=160: E=(33.897, 52.476, 44.178, 29.45). χ²=Σ(O−E)²/E=0.74781; df=3. Upper-tail p=0.8619.",
        "zh": "模型概率：0.21186, 0.32797, 0.27611, 0.18406。乘以 N=160 得期望频数 (33.897, 52.476, 44.178, 29.45)；χ²=Σ(O−E)²/E=0.74781，自由度=3。 右尾 p=0.8619。"
      }
    },
    {
      "id": "c10-t03-q13",
      "question": {
        "en": "A specified continuous model partitions its support into 3 intervals of equal probability 1/3. N=60; counts: 21, 26, 13. Find the degrees of freedom.",
        "zh": "指定连续分布模型将支撑集划分成 3 个等概率区间，每段概率为 1/3。N=60，观测频数：21, 26, 13。 求自由度。"
      },
      "options": [
        {
          "en": "1",
          "zh": "1"
        },
        {
          "en": "3",
          "zh": "3"
        },
        {
          "en": "4",
          "zh": "4"
        },
        {
          "en": "2",
          "zh": "2"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Under H₀ each expected count is 60/3=20; χ²=Σ(O−20)²/20=4.3, df=2.",
        "zh": "H₀ 下各期望频数为 60/3=20；χ²=Σ(O−20)²/20=4.3，df=2。"
      }
    },
    {
      "id": "c10-t03-q14",
      "question": {
        "en": "A specified N(0,1) model groups N=160 observations using cut points -0.8, 0.1, 0.9, with both infinite tails. Observed counts: 30, 50, 45, 35. Find Pearson χ².",
        "zh": "指定 N(0,1) 模型，对 N=160 个观测按分界点 -0.8, 0.1, 0.9 分组，包含两侧无限尾区间。 观测频数：30, 50, 45, 35。 求 Pearson χ²。"
      },
      "options": [
        {
          "en": "2.0328",
          "zh": "2.0328"
        },
        {
          "en": "2.4393",
          "zh": "2.4393"
        },
        {
          "en": "1.2197",
          "zh": "1.2197"
        },
        {
          "en": "1.6262",
          "zh": "1.6262"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Model probabilities: 0.21186, 0.32797, 0.27611, 0.18406. Multiply by N=160: E=(33.897, 52.476, 44.178, 29.45). χ²=Σ(O−E)²/E=1.6262; df=3.",
        "zh": "模型概率：0.21186, 0.32797, 0.27611, 0.18406。乘以 N=160 得期望频数 (33.897, 52.476, 44.178, 29.45)；χ²=Σ(O−E)²/E=1.6262，自由度=3。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Goodness of fit for continuous distributions",
        "zh": "1. 连续分布的拟合优度检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c10-t03-P1 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c10-t03-P1 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>A specified continuous model partitions its support into 3 intervals of equal probability 1/3. N=60; counts: 21, 23, 16. Find Pearson χ².</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>指定连续分布模型将支撑集划分成 3 个等概率区间，每段概率为 1/3。N=60，观测频数：21, 23, 16。 求 Pearson χ²。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(E_i=N[F(b_i)-F(a_i)],\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\) [1]</p><p><b>(b)</b> Under H₀ each expected count is 60/3=20; χ²=Σ(O−20)²/20=1.3, df=2. <strong>1.3</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(E_i=N[F(b_i)-F(a_i)],\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\) [1]</p><p><b>(b)</b> H₀ 下各期望频数为 60/3=20；χ²=Σ(O−20)²/20=1.3，df=2。 <strong>1.3</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "2. Goodness of fit for continuous distributions",
        "zh": "2. 连续分布的拟合优度检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c10-t03-P2 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c10-t03-P2 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>A specified N(0,1) model groups N=160 observations using cut points -0.8, 0.1, 0.9, with both infinite tails. Observed counts: 29, 49, 45, 37. Find the asymptotic p-value.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>指定 N(0,1) 模型，对 N=160 个观测按分界点 -0.8, 0.1, 0.9 分组，包含两侧无限尾区间。 观测频数：29, 49, 45, 37。 求渐近 p 值。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(E_i=N[F(b_i)-F(a_i)],\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\) [1]</p><p><b>(b)</b> Model probabilities: 0.21186, 0.32797, 0.27611, 0.18406. Multiply by N=160: E=(33.897, 52.476, 44.178, 29.45). χ²=Σ(O−E)²/E=2.8887; df=3. Upper-tail p=0.40911. <strong>0.40911</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(E_i=N[F(b_i)-F(a_i)],\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\) [1]</p><p><b>(b)</b> 模型概率：0.21186, 0.32797, 0.27611, 0.18406。乘以 N=160 得期望频数 (33.897, 52.476, 44.178, 29.45)；χ²=Σ(O−E)²/E=2.8887，自由度=3。 右尾 p=0.40911。 <strong>0.40911</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "3. Goodness of fit for continuous distributions",
        "zh": "3. 连续分布的拟合优度检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c10-t03-P3 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c10-t03-P3 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>A specified continuous model partitions its support into 3 intervals of equal probability 1/3. N=60; counts: 25, 14, 21. Find the degrees of freedom.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>指定连续分布模型将支撑集划分成 3 个等概率区间，每段概率为 1/3。N=60，观测频数：25, 14, 21。 求自由度。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(E_i=N[F(b_i)-F(a_i)],\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\) [1]</p><p><b>(b)</b> Under H₀ each expected count is 60/3=20; χ²=Σ(O−20)²/20=3.1, df=2. <strong>2</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(E_i=N[F(b_i)-F(a_i)],\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\) [1]</p><p><b>(b)</b> H₀ 下各期望频数为 60/3=20；χ²=Σ(O−20)²/20=3.1，df=2。 <strong>2</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "4. Goodness of fit for continuous distributions",
        "zh": "4. 连续分布的拟合优度检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c10-t03-P4 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c10-t03-P4 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>A specified N(0,1) model groups N=160 observations using cut points -0.8, 0.1, 0.9, with both infinite tails. Observed counts: 34, 56, 40, 30. Find Pearson χ².</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>指定 N(0,1) 模型，对 N=160 个观测按分界点 -0.8, 0.1, 0.9 分组，包含两侧无限尾区间。 观测频数：34, 56, 40, 30。 求 Pearson χ²。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(E_i=N[F(b_i)-F(a_i)],\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\) [1]</p><p><b>(b)</b> Model probabilities: 0.21186, 0.32797, 0.27611, 0.18406. Multiply by N=160: E=(33.897, 52.476, 44.178, 29.45). χ²=Σ(O−E)²/E=0.64242; df=3. <strong>0.64242</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(E_i=N[F(b_i)-F(a_i)],\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\) [1]</p><p><b>(b)</b> 模型概率：0.21186, 0.32797, 0.27611, 0.18406。乘以 N=160 得期望频数 (33.897, 52.476, 44.178, 29.45)；χ²=Σ(O−E)²/E=0.64242，自由度=3。 <strong>0.64242</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "5. Goodness of fit for continuous distributions",
        "zh": "5. 连续分布的拟合优度检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c10-t03-P5 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c10-t03-P5 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>A specified continuous model partitions its support into 3 intervals of equal probability 1/3. N=60; counts: 16, 15, 29. Find the asymptotic upper-tail p-value.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>指定连续分布模型将支撑集划分成 3 个等概率区间，每段概率为 1/3。N=60，观测频数：16, 15, 29。 求渐近右尾 p 值。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(E_i=N[F(b_i)-F(a_i)],\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\) [1]</p><p><b>(b)</b> Under H₀ each expected count is 60/3=20; χ²=Σ(O−20)²/20=6.1, df=2. p=P(χ²_df≥6.1)=0.047359. <strong>0.047359</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(E_i=N[F(b_i)-F(a_i)],\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\) [1]</p><p><b>(b)</b> H₀ 下各期望频数为 60/3=20；χ²=Σ(O−20)²/20=6.1，df=2。 p=P(χ²_df≥6.1)=0.047359。 <strong>0.047359</strong> [3]</p>"
      }
    }
  ],
  "references": []
};
