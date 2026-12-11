window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c10-t02"] = {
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
        "en": "Goodness of fit for discrete distributions · Explore 1",
        "zh": "离散分布的拟合优度检验 · 方法探究 1"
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
        "en": "Goodness of fit for discrete distributions · Explore 2",
        "zh": "离散分布的拟合优度检验 · 方法探究 2"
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
    "en": "<h2>Goodness of fit for discrete distributions</h2><h3>01 · Learning objectives</h3><p>Understand the definitions, select a valid method, calculate accurately, and interpret results in context.</p><h3>02 · Core concepts</h3><h4>10.2 Goodness of fit for discrete distributions</h4><p>Multiply each model probability by the sample size for expected counts. Combine small expected categories when necessary; subtract the number of estimated parameters from k−1 to obtain degrees of freedom.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>10.2</b> \\(E_i=Np_i,\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\)</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>A fair 3-sided die is rolled 60 times. Counts: 25, 27, 8. Find Pearson χ².</p><p>Under H₀ each expected count is 60/3=20; χ²=Σ(O−20)²/20=10.9, df=2.</p><p><strong>Answer: 10.9</strong></p><h4>Example 2</h4><p>A specified Bin(3,0.5) model has N=200 independent observations for X=0,1,2,3. Observed counts: 21, 79, 78, 22. Find the asymptotic p-value.</p><p>Model probabilities: 0.125, 0.375, 0.375, 0.125. Multiply by N=200: E=(25, 75, 75, 25). χ²=Σ(O−E)²/E=1.3333; df=3. Upper-tail p=0.72123.</p><p><strong>Answer: 0.72123</strong></p><h4>Example 3</h4><p>A fair 5-sided die is rolled 100 times. Counts: 19, 27, 25, 18, 11. Find the degrees of freedom.</p><p>Under H₀ each expected count is 100/5=20; χ²=Σ(O−20)²/20=8, df=4.</p><p><strong>Answer: 4</strong></p><h3>05 · Common errors and exam advice</h3><ul><li>Check expected counts, not observed counts; use the combined categories to determine df.</li></ul><h3>06 · Check your understanding</h3><p>Complete the labs, then the mastery quiz; reattempt every wrong answer until mastery. Attempt the original exam-style practice without opening the solutions. Numerical options are rounded to 5 significant figures.</p><h3>07 · Further reading</h3><p>Refer to the textbook section listed at the top of this page. This is original supplementary material, not the textbook or official past papers.</p>",
    "zh": "<h2>离散分布的拟合优度检验</h2><h3>01 · 学习目标</h3><p>理解定义、选择适用方法、准确计算并结合情境解释结论。</p><h3>02 · 核心知识</h3><h4>10.2 离散分布的拟合优度检验</h4><p>将各模型概率乘样本容量得到期望频数；必要时合并期望频数过小的类别，自由度为合并后的类别数减 1 再减去由样本估计的参数数。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>10.2</b> \\(E_i=Np_i,\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\)</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>将均匀 3 面骰掷 60 次，各面频数为 25, 27, 8。 求 Pearson χ²。</p><p>H₀ 下各期望频数为 60/3=20；χ²=Σ(O−20)²/20=10.9，df=2。</p><p><strong>答案：10.9</strong></p><h4>例题 2</h4><p>指定 Bin(3,0.5) 模型，N=200 个独立观测，对应 X=0,1,2,3。 观测频数：21, 79, 78, 22。 求渐近 p 值。</p><p>模型概率：0.125, 0.375, 0.375, 0.125。乘以 N=200 得期望频数 (25, 75, 75, 25)；χ²=Σ(O−E)²/E=1.3333，自由度=3。 右尾 p=0.72123。</p><p><strong>答案：0.72123</strong></p><h4>例题 3</h4><p>将均匀 5 面骰掷 100 次，各面频数为 19, 27, 25, 18, 11。 求自由度。</p><p>H₀ 下各期望频数为 100/5=20；χ²=Σ(O−20)²/20=8，df=4。</p><p><strong>答案：4</strong></p><h3>05 · 常见错误与考试建议</h3><ul><li>检查期望频数而非观测频数，用合并后的类别数确定自由度。</li></ul><h3>06 · 自我检查</h3><p>完成互动实验和错题循环，直至全部答对。独立完成原创考试风格练习后再看解析。数值选项按 5 位有效数字显示。</p><h3>07 · 延伸阅读</h3><p>参阅本页顶部对应的教材章节。本讲义为原创辅助材料，不是教材原文或官方真题。</p>"
  },
  "quiz": [
    {
      "id": "c10-t02-q01",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "Use observed counts to check the minimum expected frequency.",
          "zh": "用观测频数检查最小期望频数。"
        },
        {
          "en": "Combine classes after deciding to reject.",
          "zh": "决定拒绝后再合并类别。"
        },
        {
          "en": "Expected counts need not sum to N.",
          "zh": "期望频数之和不必为 N。"
        },
        {
          "en": "Estimated parameters reduce degrees of freedom.",
          "zh": "估计参数会减少自由度。"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Estimated parameters reduce degrees of freedom. Multiply each model probability by the sample size for expected counts. Combine small expected categories when necessary; subtract the number of estimated parameters from k−1 to obtain degrees of freedom.",
        "zh": "估计参数会减少自由度。将各模型概率乘样本容量得到期望频数；必要时合并期望频数过小的类别，自由度为合并后的类别数减 1 再减去由样本估计的参数数。"
      }
    },
    {
      "id": "c10-t02-q02",
      "question": {
        "en": "A specified Bin(3,0.5) model has N=200 independent observations for X=0,1,2,3. Observed counts: 23, 77, 73, 27. Find Pearson χ².",
        "zh": "指定 Bin(3,0.5) 模型，N=200 个独立观测，对应 X=0,1,2,3。 观测频数：23, 77, 73, 27。 求 Pearson χ²。"
      },
      "options": [
        {
          "en": "0.42667",
          "zh": "0.42667"
        },
        {
          "en": "0.61587",
          "zh": "0.61587"
        },
        {
          "en": "0.32",
          "zh": "0.32"
        },
        {
          "en": "0.21333",
          "zh": "0.21333"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Model probabilities: 0.125, 0.375, 0.375, 0.125. Multiply by N=200: E=(25, 75, 75, 25). χ²=Σ(O−E)²/E=0.42667; df=3.",
        "zh": "模型概率：0.125, 0.375, 0.375, 0.125。乘以 N=200 得期望频数 (25, 75, 75, 25)；χ²=Σ(O−E)²/E=0.42667，自由度=3。"
      }
    },
    {
      "id": "c10-t02-q03",
      "question": {
        "en": "A fair 3-sided die is rolled 60 times. Counts: 22, 16, 22. Find the asymptotic upper-tail p-value.",
        "zh": "将均匀 3 面骰掷 60 次，各面频数为 22, 16, 22。 求渐近右尾 p 值。"
      },
      "options": [
        {
          "en": "0.54881",
          "zh": "0.54881"
        },
        {
          "en": "0.27441",
          "zh": "0.27441"
        },
        {
          "en": "0.41161",
          "zh": "0.41161"
        },
        {
          "en": "0.6977",
          "zh": "0.6977"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Under H₀ each expected count is 60/3=20; χ²=Σ(O−20)²/20=1.2, df=2. p=P(χ²_df≥1.2)=0.54881.",
        "zh": "H₀ 下各期望频数为 60/3=20；χ²=Σ(O−20)²/20=1.2，df=2。 p=P(χ²_df≥1.2)=0.54881。"
      }
    },
    {
      "id": "c10-t02-q04",
      "question": {
        "en": "A specified Bin(3,0.4) model has N=160 independent observations for X=0,1,2,3. Observed counts: 36, 71, 50, 3. Find expected count in category 3.",
        "zh": "指定 Bin(3,0.4) 模型，N=160 个独立观测，对应 X=0,1,2,3。 观测频数：36, 71, 50, 3。 求第 3 组的期望频数。"
      },
      "options": [
        {
          "en": "69.12",
          "zh": "69.12"
        },
        {
          "en": "34.56",
          "zh": "34.56"
        },
        {
          "en": "46.08",
          "zh": "46.08"
        },
        {
          "en": "57.6",
          "zh": "57.6"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Model probabilities: 0.216, 0.432, 0.288, 0.064. Multiply by N=160: E=(34.56, 69.12, 46.08, 10.24). χ²=Σ(O−E)²/E=5.5635; df=3.",
        "zh": "模型概率：0.216, 0.432, 0.288, 0.064。乘以 N=160 得期望频数 (34.56, 69.12, 46.08, 10.24)；χ²=Σ(O−E)²/E=5.5635，自由度=3。"
      }
    },
    {
      "id": "c10-t02-q05",
      "question": {
        "en": "A fair 3-sided die is rolled 60 times. Counts: 20, 15, 25. Find Pearson χ².",
        "zh": "将均匀 3 面骰掷 60 次，各面频数为 20, 15, 25。 求 Pearson χ²。"
      },
      "options": [
        {
          "en": "1.875",
          "zh": "1.875"
        },
        {
          "en": "3.125",
          "zh": "3.125"
        },
        {
          "en": "3.75",
          "zh": "3.75"
        },
        {
          "en": "2.5",
          "zh": "2.5"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Under H₀ each expected count is 60/3=20; χ²=Σ(O−20)²/20=2.5, df=2.",
        "zh": "H₀ 下各期望频数为 60/3=20；χ²=Σ(O−20)²/20=2.5，df=2。"
      }
    },
    {
      "id": "c10-t02-q06",
      "question": {
        "en": "A specified Bin(3,0.4) model has N=200 independent observations for X=0,1,2,3. Observed counts: 44, 84, 58, 14. Find the asymptotic p-value.",
        "zh": "指定 Bin(3,0.4) 模型，N=200 个独立观测，对应 X=0,1,2,3。 观测频数：44, 84, 58, 14。 求渐近 p 值。"
      },
      "options": [
        {
          "en": "0.73358",
          "zh": "0.73358"
        },
        {
          "en": "0.48906",
          "zh": "0.48906"
        },
        {
          "en": "0.97811",
          "zh": "0.97811"
        },
        {
          "en": "0.98533",
          "zh": "0.98533"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Model probabilities: 0.216, 0.432, 0.288, 0.064. Multiply by N=200: E=(43.2, 86.4, 57.6, 12.8). χ²=Σ(O−E)²/E=0.19676; df=3. Upper-tail p=0.97811.",
        "zh": "模型概率：0.216, 0.432, 0.288, 0.064。乘以 N=200 得期望频数 (43.2, 86.4, 57.6, 12.8)；χ²=Σ(O−E)²/E=0.19676，自由度=3。 右尾 p=0.97811。"
      }
    },
    {
      "id": "c10-t02-q07",
      "question": {
        "en": "A fair 3-sided die is rolled 60 times. Counts: 24, 27, 9. Find the degrees of freedom.",
        "zh": "将均匀 3 面骰掷 60 次，各面频数为 24, 27, 9。 求自由度。"
      },
      "options": [
        {
          "en": "1",
          "zh": "1"
        },
        {
          "en": "2",
          "zh": "2"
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
      "correct": 1,
      "explanation": {
        "en": "Under H₀ each expected count is 60/3=20; χ²=Σ(O−20)²/20=9.3, df=2.",
        "zh": "H₀ 下各期望频数为 60/3=20；χ²=Σ(O−20)²/20=9.3，df=2。"
      }
    },
    {
      "id": "c10-t02-q08",
      "question": {
        "en": "A specified Bin(3,0.6) model has N=200 independent observations for X=0,1,2,3. Observed counts: 14, 60, 88, 38. Find Pearson χ².",
        "zh": "指定 Bin(3,0.6) 模型，N=200 个独立观测，对应 X=0,1,2,3。 观测频数：14, 60, 88, 38。 求 Pearson χ²。"
      },
      "options": [
        {
          "en": "0.43403",
          "zh": "0.43403"
        },
        {
          "en": "0.65105",
          "zh": "0.65105"
        },
        {
          "en": "0.86806",
          "zh": "0.86806"
        },
        {
          "en": "0.9116",
          "zh": "0.9116"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Model probabilities: 0.064, 0.288, 0.432, 0.216. Multiply by N=200: E=(12.8, 57.6, 86.4, 43.2). χ²=Σ(O−E)²/E=0.86806; df=3.",
        "zh": "模型概率：0.064, 0.288, 0.432, 0.216。乘以 N=200 得期望频数 (12.8, 57.6, 86.4, 43.2)；χ²=Σ(O−E)²/E=0.86806，自由度=3。"
      }
    },
    {
      "id": "c10-t02-q09",
      "question": {
        "en": "A fair 4-sided die is rolled 80 times. Counts: 14, 23, 13, 30. Find the asymptotic upper-tail p-value.",
        "zh": "将均匀 4 面骰掷 80 次，各面频数为 14, 23, 13, 30。 求渐近右尾 p 值。"
      },
      "options": [
        {
          "en": "0.015972",
          "zh": "0.015972"
        },
        {
          "en": "0.021296",
          "zh": "0.021296"
        },
        {
          "en": "0.34427",
          "zh": "0.34427"
        },
        {
          "en": "0.010648",
          "zh": "0.010648"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Under H₀ each expected count is 80/4=20; χ²=Σ(O−20)²/20=9.7, df=3. p=P(χ²_df≥9.7)=0.021296.",
        "zh": "H₀ 下各期望频数为 80/4=20；χ²=Σ(O−20)²/20=9.7，df=3。 p=P(χ²_df≥9.7)=0.021296。"
      }
    },
    {
      "id": "c10-t02-q10",
      "question": {
        "en": "A specified Bin(3,0.4) model has N=120 independent observations for X=0,1,2,3. Observed counts: 26, 54, 33, 7. Find expected count in category 1.",
        "zh": "指定 Bin(3,0.4) 模型，N=120 个独立观测，对应 X=0,1,2,3。 观测频数：26, 54, 33, 7。 求第 1 组的期望频数。"
      },
      "options": [
        {
          "en": "38.88",
          "zh": "38.88"
        },
        {
          "en": "19.44",
          "zh": "19.44"
        },
        {
          "en": "32.4",
          "zh": "32.4"
        },
        {
          "en": "25.92",
          "zh": "25.92"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Model probabilities: 0.216, 0.432, 0.288, 0.064. Multiply by N=120: E=(25.92, 51.84, 34.56, 7.68). χ²=Σ(O−E)²/E=0.22087; df=3.",
        "zh": "模型概率：0.216, 0.432, 0.288, 0.064。乘以 N=120 得期望频数 (25.92, 51.84, 34.56, 7.68)；χ²=Σ(O−E)²/E=0.22087，自由度=3。"
      }
    },
    {
      "id": "c10-t02-q11",
      "question": {
        "en": "A fair 5-sided die is rolled 100 times. Counts: 24, 24, 25, 13, 14. Find Pearson χ².",
        "zh": "将均匀 5 面骰掷 100 次，各面频数为 24, 24, 25, 13, 14。 求 Pearson χ²。"
      },
      "options": [
        {
          "en": "7.1",
          "zh": "7.1"
        },
        {
          "en": "5.325",
          "zh": "5.325"
        },
        {
          "en": "10.65",
          "zh": "10.65"
        },
        {
          "en": "8.875",
          "zh": "8.875"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Under H₀ each expected count is 100/5=20; χ²=Σ(O−20)²/20=7.1, df=4.",
        "zh": "H₀ 下各期望频数为 100/5=20；χ²=Σ(O−20)²/20=7.1，df=4。"
      }
    },
    {
      "id": "c10-t02-q12",
      "question": {
        "en": "A specified Bin(3,0.5) model has N=200 independent observations for X=0,1,2,3. Observed counts: 27, 79, 75, 19. Find the asymptotic p-value.",
        "zh": "指定 Bin(3,0.5) 模型，N=200 个独立观测，对应 X=0,1,2,3。 观测频数：27, 79, 75, 19。 求渐近 p 值。"
      },
      "options": [
        {
          "en": "0.45903",
          "zh": "0.45903"
        },
        {
          "en": "0.74007",
          "zh": "0.74007"
        },
        {
          "en": "0.30602",
          "zh": "0.30602"
        },
        {
          "en": "0.61204",
          "zh": "0.61204"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Model probabilities: 0.125, 0.375, 0.375, 0.125. Multiply by N=200: E=(25, 75, 75, 25). χ²=Σ(O−E)²/E=1.8133; df=3. Upper-tail p=0.61204.",
        "zh": "模型概率：0.125, 0.375, 0.375, 0.125。乘以 N=200 得期望频数 (25, 75, 75, 25)；χ²=Σ(O−E)²/E=1.8133，自由度=3。 右尾 p=0.61204。"
      }
    },
    {
      "id": "c10-t02-q13",
      "question": {
        "en": "A fair 5-sided die is rolled 100 times. Counts: 19, 26, 25, 25, 5. Find the degrees of freedom.",
        "zh": "将均匀 5 面骰掷 100 次，各面频数为 19, 26, 25, 25, 5。 求自由度。"
      },
      "options": [
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "5",
          "zh": "5"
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
        "en": "Under H₀ each expected count is 100/5=20; χ²=Σ(O−20)²/20=15.6, df=4.",
        "zh": "H₀ 下各期望频数为 100/5=20；χ²=Σ(O−20)²/20=15.6，df=4。"
      }
    },
    {
      "id": "c10-t02-q14",
      "question": {
        "en": "A specified Bin(3,0.6) model has N=160 independent observations for X=0,1,2,3. Observed counts: 12, 47, 70, 31. Find Pearson χ².",
        "zh": "指定 Bin(3,0.6) 模型，N=160 个独立观测，对应 X=0,1,2,3。 观测频数：12, 47, 70, 31。 求 Pearson χ²。"
      },
      "options": [
        {
          "en": "0.69878",
          "zh": "0.69878"
        },
        {
          "en": "0.34939",
          "zh": "0.34939"
        },
        {
          "en": "0.79818",
          "zh": "0.79818"
        },
        {
          "en": "0.52408",
          "zh": "0.52408"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Model probabilities: 0.064, 0.288, 0.432, 0.216. Multiply by N=160: E=(10.24, 46.08, 69.12, 34.56). χ²=Σ(O−E)²/E=0.69878; df=3.",
        "zh": "模型概率：0.064, 0.288, 0.432, 0.216。乘以 N=160 得期望频数 (10.24, 46.08, 69.12, 34.56)；χ²=Σ(O−E)²/E=0.69878，自由度=3。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Goodness of fit for discrete distributions",
        "zh": "1. 离散分布的拟合优度检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c10-t02-P1 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c10-t02-P1 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>A fair 4-sided die is rolled 80 times. Counts: 19, 15, 21, 25. Find Pearson χ².</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>将均匀 4 面骰掷 80 次，各面频数为 19, 15, 21, 25。 求 Pearson χ²。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(E_i=Np_i,\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\) [1]</p><p><b>(b)</b> Under H₀ each expected count is 80/4=20; χ²=Σ(O−20)²/20=2.6, df=3. <strong>2.6</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(E_i=Np_i,\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\) [1]</p><p><b>(b)</b> H₀ 下各期望频数为 80/4=20；χ²=Σ(O−20)²/20=2.6，df=3。 <strong>2.6</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "2. Goodness of fit for discrete distributions",
        "zh": "2. 离散分布的拟合优度检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c10-t02-P2 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c10-t02-P2 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>A specified Bin(3,0.5) model has N=200 independent observations for X=0,1,2,3. Observed counts: 23, 78, 73, 26. Find the asymptotic p-value.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>指定 Bin(3,0.5) 模型，N=200 个独立观测，对应 X=0,1,2,3。 观测频数：23, 78, 73, 26。 求渐近 p 值。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(E_i=Np_i,\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\) [1]</p><p><b>(b)</b> Model probabilities: 0.125, 0.375, 0.375, 0.125. Multiply by N=200: E=(25, 75, 75, 25). χ²=Σ(O−E)²/E=0.37333; df=3. Upper-tail p=0.94569. <strong>0.94569</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(E_i=Np_i,\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\) [1]</p><p><b>(b)</b> 模型概率：0.125, 0.375, 0.375, 0.125。乘以 N=200 得期望频数 (25, 75, 75, 25)；χ²=Σ(O−E)²/E=0.37333，自由度=3。 右尾 p=0.94569。 <strong>0.94569</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "3. Goodness of fit for discrete distributions",
        "zh": "3. 离散分布的拟合优度检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c10-t02-P3 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c10-t02-P3 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>A fair 5-sided die is rolled 100 times. Counts: 19, 27, 20, 18, 16. Find the degrees of freedom.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>将均匀 5 面骰掷 100 次，各面频数为 19, 27, 20, 18, 16。 求自由度。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(E_i=Np_i,\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\) [1]</p><p><b>(b)</b> Under H₀ each expected count is 100/5=20; χ²=Σ(O−20)²/20=3.5, df=4. <strong>4</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(E_i=Np_i,\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\) [1]</p><p><b>(b)</b> H₀ 下各期望频数为 100/5=20；χ²=Σ(O−20)²/20=3.5，df=4。 <strong>4</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "4. Goodness of fit for discrete distributions",
        "zh": "4. 离散分布的拟合优度检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c10-t02-P4 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c10-t02-P4 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>A specified Bin(3,0.5) model has N=120 independent observations for X=0,1,2,3. Observed counts: 15, 45, 44, 16. Find Pearson χ².</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>指定 Bin(3,0.5) 模型，N=120 个独立观测，对应 X=0,1,2,3。 观测频数：15, 45, 44, 16。 求 Pearson χ²。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(E_i=Np_i,\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\) [1]</p><p><b>(b)</b> Model probabilities: 0.125, 0.375, 0.375, 0.125. Multiply by N=120: E=(15, 45, 45, 15). χ²=Σ(O−E)²/E=0.088889; df=3. <strong>0.088889</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(E_i=Np_i,\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\) [1]</p><p><b>(b)</b> 模型概率：0.125, 0.375, 0.375, 0.125。乘以 N=120 得期望频数 (15, 45, 45, 15)；χ²=Σ(O−E)²/E=0.088889，自由度=3。 <strong>0.088889</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "5. Goodness of fit for discrete distributions",
        "zh": "5. 离散分布的拟合优度检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c10-t02-P5 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c10-t02-P5 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>A fair 5-sided die is rolled 100 times. Counts: 20, 22, 21, 15, 22. Find the asymptotic upper-tail p-value.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>将均匀 5 面骰掷 100 次，各面频数为 20, 22, 21, 15, 22。 求渐近右尾 p 值。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(E_i=Np_i,\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\) [1]</p><p><b>(b)</b> Under H₀ each expected count is 100/5=20; χ²=Σ(O−20)²/20=1.7, df=4. p=P(χ²_df≥1.7)=0.79072. <strong>0.79072</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(E_i=Np_i,\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\) [1]</p><p><b>(b)</b> H₀ 下各期望频数为 100/5=20；χ²=Σ(O−20)²/20=1.7，df=4。 p=P(χ²_df≥1.7)=0.79072。 <strong>0.79072</strong> [3]</p>"
      }
    }
  ],
  "references": []
};
