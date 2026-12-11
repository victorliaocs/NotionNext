window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c10-t01"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/d81af2bc5001834830736690314/5Td5ugmIdw0A.mp4",
      "description": {
        "en": "Temporary video from S1 (c08-t02), NOT the current Further Statistics lesson. Replace the src in this topic.js.",
        "zh": "临时借用 S1（c08-t02）视频，并非本节 Further Statistics 教学内容。请替换本 topic.js 的 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Forming hypotheses · Explore 1",
        "zh": "建立假设 · 方法探究 1"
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
        "en": "Forming hypotheses · Explore 2",
        "zh": "建立假设 · 方法探究 2"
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
    "en": "<h2>Forming hypotheses</h2><h3>01 · Learning objectives</h3><p>Understand the definitions, select a valid method, calculate accurately, and interpret results in context.</p><h3>02 · Core concepts</h3><h4>10.1 Forming hypotheses</h4><p>A goodness-of-fit null specifies a proposed distribution; the alternative is that the distribution is not the proposed one. For association, the null asserts independence. Pearson’s statistic compares observed and expected counts; large values indicate poor fit.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>10.1</b> \\(H_0:\\ p_i=p_{i,0}\\ (\\text{all }i),\\quad \\chi^2=\\sum_i\\frac{(O_i-E_i)^2}{E_i}\\)</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>A model specifies 3 equally likely categories, with no estimated parameters. N=60, observed counts: 20, 20, 20. Find Pearson χ².</p><p>Under H₀ each expected count is 60/3=20; χ²=Σ(O−20)²/20=0, df=2.</p><p><strong>Answer: 0</strong></p><h4>Example 2</h4><p>A model specifies 3 equally likely categories, with no estimated parameters. N=60, observed counts: 23, 14, 23. Find the asymptotic upper-tail p-value.</p><p>Under H₀ each expected count is 60/3=20; χ²=Σ(O−20)²/20=2.7, df=2. p=P(χ²_df≥2.7)=0.25924.</p><p><strong>Answer: 0.25924</strong></p><h4>Example 3</h4><p>A model specifies 5 equally likely categories, with no estimated parameters. N=100, observed counts: 17, 23, 14, 26, 20. Which null hypothesis is appropriate?</p><p>Under H₀ each expected count is 100/5=20; χ²=Σ(O−20)²/20=4.5, df=4.</p><p><strong>Answer: All category probabilities equal 1/5</strong></p><h3>05 · Common errors and exam advice</h3><ul><li>The χ² test rejects in the upper tail; do not claim that non-rejection proves the model.</li></ul><h3>06 · Check your understanding</h3><p>Complete the labs, then the mastery quiz; reattempt every wrong answer until mastery. Attempt the original exam-style practice without opening the solutions. Numerical options are rounded to 5 significant figures.</p><h3>07 · Further reading</h3><p>Refer to the textbook section listed at the top of this page. This is original supplementary material, not the textbook or official past papers.</p>",
    "zh": "<h2>建立假设</h2><h3>01 · 学习目标</h3><p>理解定义、选择适用方法、准确计算并结合情境解释结论。</p><h3>02 · 核心知识</h3><h4>10.1 建立假设</h4><p>拟合优度检验的原假设指定一个分布，备择假设为分布不符合该模型；关联性检验原假设为独立。Pearson 统计量比较观测与期望频数，值大表示拟合较差。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>10.1</b> \\(H_0:\\ p_i=p_{i,0}\\ (\\text{all }i),\\quad \\chi^2=\\sum_i\\frac{(O_i-E_i)^2}{E_i}\\)</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>模型指定 3 个等概率类别，无估计参数。N=60，观测频数：20, 20, 20。 求 Pearson χ²。</p><p>H₀ 下各期望频数为 60/3=20；χ²=Σ(O−20)²/20=0，df=2。</p><p><strong>答案：0</strong></p><h4>例题 2</h4><p>模型指定 3 个等概率类别，无估计参数。N=60，观测频数：23, 14, 23。 求渐近右尾 p 值。</p><p>H₀ 下各期望频数为 60/3=20；χ²=Σ(O−20)²/20=2.7，df=2。 p=P(χ²_df≥2.7)=0.25924。</p><p><strong>答案：0.25924</strong></p><h4>例题 3</h4><p>模型指定 5 个等概率类别，无估计参数。N=100，观测频数：17, 23, 14, 26, 20。 哪个原假设适当？</p><p>H₀ 下各期望频数为 100/5=20；χ²=Σ(O−20)²/20=4.5，df=4。</p><p><strong>答案：各类别概率均为 1/5</strong></p><h3>05 · 常见错误与考试建议</h3><ul><li>卡方检验在右尾拒绝；不拒绝不代表证明模型成立。</li></ul><h3>06 · 自我检查</h3><p>完成互动实验和错题循环，直至全部答对。独立完成原创考试风格练习后再看解析。数值选项按 5 位有效数字显示。</p><h3>07 · 延伸阅读</h3><p>参阅本页顶部对应的教材章节。本讲义为原创辅助材料，不是教材原文或官方真题。</p>"
  },
  "quiz": [
    {
      "id": "c10-t01-q01",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "Large Pearson χ² values count against H₀.",
          "zh": "较大的 Pearson χ² 值提供反对 H₀ 的证据。"
        },
        {
          "en": "Reject only in the lower tail.",
          "zh": "仅在左尾拒绝。"
        },
        {
          "en": "χ² is negative when fit is poor.",
          "zh": "拟合差时 χ² 为负。"
        },
        {
          "en": "H₀ requires observed and expected counts to be identical.",
          "zh": "H₀ 要求观测频数与期望频数完全相同。"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Large Pearson χ² values count against H₀. A goodness-of-fit null specifies a proposed distribution; the alternative is that the distribution is not the proposed one. For association, the null asserts independence. Pearson’s statistic compares observed and expected counts; large values indicate poor fit.",
        "zh": "较大的 Pearson χ² 值提供反对 H₀ 的证据。拟合优度检验的原假设指定一个分布，备择假设为分布不符合该模型；关联性检验原假设为独立。Pearson 统计量比较观测与期望频数，值大表示拟合较差。"
      }
    },
    {
      "id": "c10-t01-q02",
      "question": {
        "en": "A model specifies 5 equally likely categories, with no estimated parameters. N=100, observed counts: 13, 18, 19, 17, 33. Find Pearson χ².",
        "zh": "模型指定 5 个等概率类别，无估计参数。N=100，观测频数：13, 18, 19, 17, 33。 求 Pearson χ²。"
      },
      "options": [
        {
          "en": "8.7",
          "zh": "8.7"
        },
        {
          "en": "17.4",
          "zh": "17.4"
        },
        {
          "en": "14.5",
          "zh": "14.5"
        },
        {
          "en": "11.6",
          "zh": "11.6"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Under H₀ each expected count is 100/5=20; χ²=Σ(O−20)²/20=11.6, df=4.",
        "zh": "H₀ 下各期望频数为 100/5=20；χ²=Σ(O−20)²/20=11.6，df=4。"
      }
    },
    {
      "id": "c10-t01-q03",
      "question": {
        "en": "A model specifies 4 equally likely categories, with no estimated parameters. N=80, observed counts: 20, 21, 21, 18. Find the asymptotic upper-tail p-value.",
        "zh": "模型指定 4 个等概率类别，无估计参数。N=80，观测频数：20, 21, 21, 18。 求渐近右尾 p 值。"
      },
      "options": [
        {
          "en": "0.96003",
          "zh": "0.96003"
        },
        {
          "en": "0.97322",
          "zh": "0.97322"
        },
        {
          "en": "0.72002",
          "zh": "0.72002"
        },
        {
          "en": "0.48002",
          "zh": "0.48002"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Under H₀ each expected count is 80/4=20; χ²=Σ(O−20)²/20=0.3, df=3. p=P(χ²_df≥0.3)=0.96003.",
        "zh": "H₀ 下各期望频数为 80/4=20；χ²=Σ(O−20)²/20=0.3，df=3。 p=P(χ²_df≥0.3)=0.96003。"
      }
    },
    {
      "id": "c10-t01-q04",
      "question": {
        "en": "A model specifies 3 equally likely categories, with no estimated parameters. N=60, observed counts: 18, 18, 24. Which null hypothesis is appropriate?",
        "zh": "模型指定 3 个等概率类别，无估计参数。N=60，观测频数：18, 18, 24。 哪个原假设适当？"
      },
      "options": [
        {
          "en": "All observed counts must be equal",
          "zh": "所有观测频数必须相等"
        },
        {
          "en": "All category probabilities equal 1/3",
          "zh": "各类别概率均为 1/3"
        },
        {
          "en": "The statistic equals 1",
          "zh": "统计量等于 1"
        },
        {
          "en": "At least one category probability differs",
          "zh": "至少一个类别概率不同"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Under H₀ each expected count is 60/3=20; χ²=Σ(O−20)²/20=1.2, df=2.",
        "zh": "H₀ 下各期望频数为 60/3=20；χ²=Σ(O−20)²/20=1.2，df=2。"
      }
    },
    {
      "id": "c10-t01-q05",
      "question": {
        "en": "A model specifies 3 equally likely categories, with no estimated parameters. N=60, observed counts: 18, 22, 20. Find Pearson χ².",
        "zh": "模型指定 3 个等概率类别，无估计参数。N=60，观测频数：18, 22, 20。 求 Pearson χ²。"
      },
      "options": [
        {
          "en": "0.598",
          "zh": "0.598"
        },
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
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Under H₀ each expected count is 60/3=20; χ²=Σ(O−20)²/20=0.4, df=2.",
        "zh": "H₀ 下各期望频数为 60/3=20；χ²=Σ(O−20)²/20=0.4，df=2。"
      }
    },
    {
      "id": "c10-t01-q06",
      "question": {
        "en": "A model specifies 4 equally likely categories, with no estimated parameters. N=80, observed counts: 13, 19, 16, 32. Find the asymptotic upper-tail p-value.",
        "zh": "模型指定 4 个等概率类别，无估计参数。N=80，观测频数：13, 19, 16, 32。 求渐近右尾 p 值。"
      },
      "options": [
        {
          "en": "0.011071",
          "zh": "0.011071"
        },
        {
          "en": "0.014761",
          "zh": "0.014761"
        },
        {
          "en": "0.0073805",
          "zh": "0.0073805"
        },
        {
          "en": "0.33989",
          "zh": "0.33989"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Under H₀ each expected count is 80/4=20; χ²=Σ(O−20)²/20=10.5, df=3. p=P(χ²_df≥10.5)=0.014761.",
        "zh": "H₀ 下各期望频数为 80/4=20；χ²=Σ(O−20)²/20=10.5，df=3。 p=P(χ²_df≥10.5)=0.014761。"
      }
    },
    {
      "id": "c10-t01-q07",
      "question": {
        "en": "A model specifies 5 equally likely categories, with no estimated parameters. N=100, observed counts: 24, 25, 19, 26, 6. Which null hypothesis is appropriate?",
        "zh": "模型指定 5 个等概率类别，无估计参数。N=100，观测频数：24, 25, 19, 26, 6。 哪个原假设适当？"
      },
      "options": [
        {
          "en": "All observed counts must be equal",
          "zh": "所有观测频数必须相等"
        },
        {
          "en": "At least one category probability differs",
          "zh": "至少一个类别概率不同"
        },
        {
          "en": "The statistic equals 1",
          "zh": "统计量等于 1"
        },
        {
          "en": "All category probabilities equal 1/5",
          "zh": "各类别概率均为 1/5"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Under H₀ each expected count is 100/5=20; χ²=Σ(O−20)²/20=13.7, df=4.",
        "zh": "H₀ 下各期望频数为 100/5=20；χ²=Σ(O−20)²/20=13.7，df=4。"
      }
    },
    {
      "id": "c10-t01-q08",
      "question": {
        "en": "A model specifies 4 equally likely categories, with no estimated parameters. N=80, observed counts: 25, 27, 23, 5. Find Pearson χ².",
        "zh": "模型指定 4 个等概率类别，无估计参数。N=80，观测频数：25, 27, 23, 5。 求 Pearson χ²。"
      },
      "options": [
        {
          "en": "19.25",
          "zh": "19.25"
        },
        {
          "en": "11.55",
          "zh": "11.55"
        },
        {
          "en": "23.1",
          "zh": "23.1"
        },
        {
          "en": "15.4",
          "zh": "15.4"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Under H₀ each expected count is 80/4=20; χ²=Σ(O−20)²/20=15.4, df=3.",
        "zh": "H₀ 下各期望频数为 80/4=20；χ²=Σ(O−20)²/20=15.4，df=3。"
      }
    },
    {
      "id": "c10-t01-q09",
      "question": {
        "en": "A model specifies 4 equally likely categories, with no estimated parameters. N=80, observed counts: 23, 23, 19, 15. Find the asymptotic upper-tail p-value.",
        "zh": "模型指定 4 个等概率类别，无估计参数。N=80，观测频数：23, 23, 19, 15。 求渐近右尾 p 值。"
      },
      "options": [
        {
          "en": "0.53195",
          "zh": "0.53195"
        },
        {
          "en": "0.39896",
          "zh": "0.39896"
        },
        {
          "en": "0.68641",
          "zh": "0.68641"
        },
        {
          "en": "0.26598",
          "zh": "0.26598"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Under H₀ each expected count is 80/4=20; χ²=Σ(O−20)²/20=2.2, df=3. p=P(χ²_df≥2.2)=0.53195.",
        "zh": "H₀ 下各期望频数为 80/4=20；χ²=Σ(O−20)²/20=2.2，df=3。 p=P(χ²_df≥2.2)=0.53195。"
      }
    },
    {
      "id": "c10-t01-q10",
      "question": {
        "en": "A model specifies 4 equally likely categories, with no estimated parameters. N=80, observed counts: 27, 18, 18, 17. Which null hypothesis is appropriate?",
        "zh": "模型指定 4 个等概率类别，无估计参数。N=80，观测频数：27, 18, 18, 17。 哪个原假设适当？"
      },
      "options": [
        {
          "en": "All category probabilities equal 1/4",
          "zh": "各类别概率均为 1/4"
        },
        {
          "en": "At least one category probability differs",
          "zh": "至少一个类别概率不同"
        },
        {
          "en": "The statistic equals 1",
          "zh": "统计量等于 1"
        },
        {
          "en": "All observed counts must be equal",
          "zh": "所有观测频数必须相等"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Under H₀ each expected count is 80/4=20; χ²=Σ(O−20)²/20=3.3, df=3.",
        "zh": "H₀ 下各期望频数为 80/4=20；χ²=Σ(O−20)²/20=3.3，df=3。"
      }
    },
    {
      "id": "c10-t01-q11",
      "question": {
        "en": "A model specifies 4 equally likely categories, with no estimated parameters. N=80, observed counts: 15, 21, 17, 27. Find Pearson χ².",
        "zh": "模型指定 4 个等概率类别，无估计参数。N=80，观测频数：15, 21, 17, 27。 求 Pearson χ²。"
      },
      "options": [
        {
          "en": "4.2",
          "zh": "4.2"
        },
        {
          "en": "5.25",
          "zh": "5.25"
        },
        {
          "en": "6.3",
          "zh": "6.3"
        },
        {
          "en": "3.15",
          "zh": "3.15"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Under H₀ each expected count is 80/4=20; χ²=Σ(O−20)²/20=4.2, df=3.",
        "zh": "H₀ 下各期望频数为 80/4=20；χ²=Σ(O−20)²/20=4.2，df=3。"
      }
    },
    {
      "id": "c10-t01-q12",
      "question": {
        "en": "A model specifies 5 equally likely categories, with no estimated parameters. N=100, observed counts: 19, 25, 27, 22, 7. Find the asymptotic upper-tail p-value.",
        "zh": "模型指定 5 个等概率类别，无估计参数。N=100，观测频数：19, 25, 27, 22, 7。 求渐近右尾 p 值。"
      },
      "options": [
        {
          "en": "0.33979",
          "zh": "0.33979"
        },
        {
          "en": "0.007306",
          "zh": "0.007306"
        },
        {
          "en": "0.010959",
          "zh": "0.010959"
        },
        {
          "en": "0.014612",
          "zh": "0.014612"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Under H₀ each expected count is 100/5=20; χ²=Σ(O−20)²/20=12.4, df=4. p=P(χ²_df≥12.4)=0.014612.",
        "zh": "H₀ 下各期望频数为 100/5=20；χ²=Σ(O−20)²/20=12.4，df=4。 p=P(χ²_df≥12.4)=0.014612。"
      }
    },
    {
      "id": "c10-t01-q13",
      "question": {
        "en": "A model specifies 4 equally likely categories, with no estimated parameters. N=80, observed counts: 22, 22, 18, 18. Which null hypothesis is appropriate?",
        "zh": "模型指定 4 个等概率类别，无估计参数。N=80，观测频数：22, 22, 18, 18。 哪个原假设适当？"
      },
      "options": [
        {
          "en": "All observed counts must be equal",
          "zh": "所有观测频数必须相等"
        },
        {
          "en": "All category probabilities equal 1/4",
          "zh": "各类别概率均为 1/4"
        },
        {
          "en": "At least one category probability differs",
          "zh": "至少一个类别概率不同"
        },
        {
          "en": "The statistic equals 1",
          "zh": "统计量等于 1"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Under H₀ each expected count is 80/4=20; χ²=Σ(O−20)²/20=0.8, df=3.",
        "zh": "H₀ 下各期望频数为 80/4=20；χ²=Σ(O−20)²/20=0.8，df=3。"
      }
    },
    {
      "id": "c10-t01-q14",
      "question": {
        "en": "A model specifies 4 equally likely categories, with no estimated parameters. N=80, observed counts: 25, 21, 26, 8. Find Pearson χ².",
        "zh": "模型指定 4 个等概率类别，无估计参数。N=80，观测频数：25, 21, 26, 8。 求 Pearson χ²。"
      },
      "options": [
        {
          "en": "7.725",
          "zh": "7.725"
        },
        {
          "en": "10.3",
          "zh": "10.3"
        },
        {
          "en": "12.875",
          "zh": "12.875"
        },
        {
          "en": "15.45",
          "zh": "15.45"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Under H₀ each expected count is 80/4=20; χ²=Σ(O−20)²/20=10.3, df=3.",
        "zh": "H₀ 下各期望频数为 80/4=20；χ²=Σ(O−20)²/20=10.3，df=3。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Forming hypotheses",
        "zh": "1. 建立假设"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c10-t01-P1 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c10-t01-P1 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>A model specifies 4 equally likely categories, with no estimated parameters. N=80, observed counts: 24, 22, 23, 11. Find Pearson χ².</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>模型指定 4 个等概率类别，无估计参数。N=80，观测频数：24, 22, 23, 11。 求 Pearson χ²。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(H_0:\\ p_i=p_{i,0}\\ (\\text{all }i),\\quad \\chi^2=\\sum_i\\frac{(O_i-E_i)^2}{E_i}\\) [1]</p><p><b>(b)</b> Under H₀ each expected count is 80/4=20; χ²=Σ(O−20)²/20=5.5, df=3. <strong>5.5</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(H_0:\\ p_i=p_{i,0}\\ (\\text{all }i),\\quad \\chi^2=\\sum_i\\frac{(O_i-E_i)^2}{E_i}\\) [1]</p><p><b>(b)</b> H₀ 下各期望频数为 80/4=20；χ²=Σ(O−20)²/20=5.5，df=3。 <strong>5.5</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "2. Forming hypotheses",
        "zh": "2. 建立假设"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c10-t01-P2 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c10-t01-P2 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>A model specifies 3 equally likely categories, with no estimated parameters. N=60, observed counts: 21, 24, 15. Find the asymptotic upper-tail p-value.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>模型指定 3 个等概率类别，无估计参数。N=60，观测频数：21, 24, 15。 求渐近右尾 p 值。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(H_0:\\ p_i=p_{i,0}\\ (\\text{all }i),\\quad \\chi^2=\\sum_i\\frac{(O_i-E_i)^2}{E_i}\\) [1]</p><p><b>(b)</b> Under H₀ each expected count is 60/3=20; χ²=Σ(O−20)²/20=2.1, df=2. p=P(χ²_df≥2.1)=0.34994. <strong>0.34994</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(H_0:\\ p_i=p_{i,0}\\ (\\text{all }i),\\quad \\chi^2=\\sum_i\\frac{(O_i-E_i)^2}{E_i}\\) [1]</p><p><b>(b)</b> H₀ 下各期望频数为 60/3=20；χ²=Σ(O−20)²/20=2.1，df=2。 p=P(χ²_df≥2.1)=0.34994。 <strong>0.34994</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "3. Forming hypotheses",
        "zh": "3. 建立假设"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c10-t01-P3 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c10-t01-P3 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>A model specifies 5 equally likely categories, with no estimated parameters. N=100, observed counts: 15, 22, 13, 20, 30. Which null hypothesis is appropriate?</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>模型指定 5 个等概率类别，无估计参数。N=100，观测频数：15, 22, 13, 20, 30。 哪个原假设适当？</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(H_0:\\ p_i=p_{i,0}\\ (\\text{all }i),\\quad \\chi^2=\\sum_i\\frac{(O_i-E_i)^2}{E_i}\\) [1]</p><p><b>(b)</b> Under H₀ each expected count is 100/5=20; χ²=Σ(O−20)²/20=8.9, df=4. <strong>All category probabilities equal 1/5</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(H_0:\\ p_i=p_{i,0}\\ (\\text{all }i),\\quad \\chi^2=\\sum_i\\frac{(O_i-E_i)^2}{E_i}\\) [1]</p><p><b>(b)</b> H₀ 下各期望频数为 100/5=20；χ²=Σ(O−20)²/20=8.9，df=4。 <strong>各类别概率均为 1/5</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "4. Forming hypotheses",
        "zh": "4. 建立假设"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c10-t01-P4 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c10-t01-P4 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>A model specifies 5 equally likely categories, with no estimated parameters. N=100, observed counts: 27, 13, 23, 23, 14. Find Pearson χ².</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>模型指定 5 个等概率类别，无估计参数。N=100，观测频数：27, 13, 23, 23, 14。 求 Pearson χ²。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(H_0:\\ p_i=p_{i,0}\\ (\\text{all }i),\\quad \\chi^2=\\sum_i\\frac{(O_i-E_i)^2}{E_i}\\) [1]</p><p><b>(b)</b> Under H₀ each expected count is 100/5=20; χ²=Σ(O−20)²/20=7.6, df=4. <strong>7.6</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(H_0:\\ p_i=p_{i,0}\\ (\\text{all }i),\\quad \\chi^2=\\sum_i\\frac{(O_i-E_i)^2}{E_i}\\) [1]</p><p><b>(b)</b> H₀ 下各期望频数为 100/5=20；χ²=Σ(O−20)²/20=7.6，df=4。 <strong>7.6</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "5. Forming hypotheses",
        "zh": "5. 建立假设"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c10-t01-P5 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c10-t01-P5 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>A model specifies 4 equally likely categories, with no estimated parameters. N=80, observed counts: 18, 21, 14, 27. Find the asymptotic upper-tail p-value.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>模型指定 4 个等概率类别，无估计参数。N=80，观测频数：18, 21, 14, 27。 求渐近右尾 p 值。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(H_0:\\ p_i=p_{i,0}\\ (\\text{all }i),\\quad \\chi^2=\\sum_i\\frac{(O_i-E_i)^2}{E_i}\\) [1]</p><p><b>(b)</b> Under H₀ each expected count is 80/4=20; χ²=Σ(O−20)²/20=4.5, df=3. p=P(χ²_df≥4.5)=0.21229. <strong>0.21229</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(H_0:\\ p_i=p_{i,0}\\ (\\text{all }i),\\quad \\chi^2=\\sum_i\\frac{(O_i-E_i)^2}{E_i}\\) [1]</p><p><b>(b)</b> H₀ 下各期望频数为 80/4=20；χ²=Σ(O−20)²/20=4.5，df=3。 p=P(χ²_df≥4.5)=0.21229。 <strong>0.21229</strong> [3]</p>"
      }
    }
  ],
  "references": []
};
