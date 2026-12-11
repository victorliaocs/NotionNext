window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c10-review"] = {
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
        "en": "End-of-chapter review exercise 10 · Explore 1",
        "zh": "第 10 章章末复习 · 方法探究 1"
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
    "en": "<h2>End-of-chapter review exercise 10</h2><h3>01 · Learning objectives</h3><p>Understand the definitions, select a valid method, calculate accurately, and interpret results in context.</p><h3>02 · Core concepts</h3><h4>10.1 Forming hypotheses</h4><p>A goodness-of-fit null specifies a proposed distribution; the alternative is that the distribution is not the proposed one. For association, the null asserts independence. Pearson’s statistic compares observed and expected counts; large values indicate poor fit.</p><h4>10.2 Goodness of fit for discrete distributions</h4><p>Multiply each model probability by the sample size for expected counts. Combine small expected categories when necessary; subtract the number of estimated parameters from k−1 to obtain degrees of freedom.</p><h4>10.3 Goodness of fit for continuous distributions</h4><p>Group observations into exhaustive intervals. Use CDF differences to compute model probabilities, including tail intervals. The same Pearson statistic and degrees-of-freedom correction apply.</p><h4>10.4 Testing association through contingency tables</h4><p>Under independence, the expected count in a cell is row total times column total divided by grand total. Compare the observed and expected tables with Pearson’s statistic.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>10.1</b> \\(H_0:\\ p_i=p_{i,0}\\ (\\text{all }i),\\quad \\chi^2=\\sum_i\\frac{(O_i-E_i)^2}{E_i}\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>10.2</b> \\(E_i=Np_i,\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>10.3</b> \\(E_i=N[F(b_i)-F(a_i)],\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>10.4</b> \\(E_{ij}=\\frac{R_i C_j}{N},\\quad \\chi^2=\\sum_{ij}\\frac{(O_{ij}-E_{ij})^2}{E_{ij}},\\quad \\nu=(r-1)(c-1)\\)</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>A model specifies 3 equally likely categories, with no estimated parameters. N=60, observed counts: 20, 20, 20. Find Pearson χ².</p><p>Under H₀ each expected count is 60/3=20; χ²=Σ(O−20)²/20=0, df=2.</p><p><strong>Answer: 0</strong></p><h4>Example 2</h4><p>A specified Bin(3,0.5) model has N=200 independent observations for X=0,1,2,3. Observed counts: 21, 79, 78, 22. Find the asymptotic p-value.</p><p>Model probabilities: 0.125, 0.375, 0.375, 0.125. Multiply by N=200: E=(25, 75, 75, 25). χ²=Σ(O−E)²/E=1.3333; df=3. Upper-tail p=0.72123.</p><p><strong>Answer: 0.72123</strong></p><h4>Example 3</h4><p>A specified continuous model partitions its support into 3 intervals of equal probability 1/3. N=60; counts: 17, 26, 17. Find the degrees of freedom.</p><p>Under H₀ each expected count is 60/3=20; χ²=Σ(O−20)²/20=2.7, df=2.</p><p><strong>Answer: 2</strong></p><h4>Example 4</h4><p>Observed 2×2 table (row 1: 19, 32; row 2: 41, 37). Find Pearson χ² (no continuity correction).</p><p>Row totals 51, 78, column totals 60, 69, total 129. Expected table: [23.721, 27.279; 36.279, 41.721]. χ²=2.9051.</p><p><strong>Answer: 2.9051</strong></p><h3>05 · Common errors and exam advice</h3><ul><li>The χ² test rejects in the upper tail; do not claim that non-rejection proves the model.</li><li>Check expected counts, not observed counts; use the combined categories to determine df.</li><li>Do not substitute a density height for an interval probability.</li><li>Association is not causation. Use expected counts and check adequacy of the approximation.</li></ul><h3>06 · Check your understanding</h3><p>Complete the labs, then the mastery quiz; reattempt every wrong answer until mastery. Attempt the original exam-style practice without opening the solutions. Numerical options are rounded to 5 significant figures.</p><h3>07 · Further reading</h3><p>Refer to the textbook section listed at the top of this page. This is original supplementary material, not the textbook or official past papers.</p>",
    "zh": "<h2>第 10 章章末复习</h2><h3>01 · 学习目标</h3><p>理解定义、选择适用方法、准确计算并结合情境解释结论。</p><h3>02 · 核心知识</h3><h4>10.1 建立假设</h4><p>拟合优度检验的原假设指定一个分布，备择假设为分布不符合该模型；关联性检验原假设为独立。Pearson 统计量比较观测与期望频数，值大表示拟合较差。</p><h4>10.2 离散分布的拟合优度检验</h4><p>将各模型概率乘样本容量得到期望频数；必要时合并期望频数过小的类别，自由度为合并后的类别数减 1 再减去由样本估计的参数数。</p><h4>10.3 连续分布的拟合优度检验</h4><p>将观测值划分为覆盖全部支撑集的区间；利用 CDF 差计算模型概率，包括两端尾区间。使用相同 Pearson 统计量及自由度修正。</p><h4>10.4 列联表的关联性检验</h4><p>独立假设下，单元格的期望频数为行合计乘列合计除以总数。使用 Pearson 统计量比较观测表和期望表。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>10.1</b> \\(H_0:\\ p_i=p_{i,0}\\ (\\text{all }i),\\quad \\chi^2=\\sum_i\\frac{(O_i-E_i)^2}{E_i}\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>10.2</b> \\(E_i=Np_i,\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>10.3</b> \\(E_i=N[F(b_i)-F(a_i)],\\quad \\chi^2=\\sum (O_i-E_i)^2/E_i,\\quad \\nu=k-1-m\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>10.4</b> \\(E_{ij}=\\frac{R_i C_j}{N},\\quad \\chi^2=\\sum_{ij}\\frac{(O_{ij}-E_{ij})^2}{E_{ij}},\\quad \\nu=(r-1)(c-1)\\)</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>模型指定 3 个等概率类别，无估计参数。N=60，观测频数：20, 20, 20。 求 Pearson χ²。</p><p>H₀ 下各期望频数为 60/3=20；χ²=Σ(O−20)²/20=0，df=2。</p><p><strong>答案：0</strong></p><h4>例题 2</h4><p>指定 Bin(3,0.5) 模型，N=200 个独立观测，对应 X=0,1,2,3。 观测频数：21, 79, 78, 22。 求渐近 p 值。</p><p>模型概率：0.125, 0.375, 0.375, 0.125。乘以 N=200 得期望频数 (25, 75, 75, 25)；χ²=Σ(O−E)²/E=1.3333，自由度=3。 右尾 p=0.72123。</p><p><strong>答案：0.72123</strong></p><h4>例题 3</h4><p>指定连续分布模型将支撑集划分成 3 个等概率区间，每段概率为 1/3。N=60，观测频数：17, 26, 17。 求自由度。</p><p>H₀ 下各期望频数为 60/3=20；χ²=Σ(O−20)²/20=2.7，df=2。</p><p><strong>答案：2</strong></p><h4>例题 4</h4><p>观测 2×2 列联表（第 1 行：19, 32；第 2 行：41, 37）。 求 Pearson χ²（不作连续性修正）。</p><p>行合计 51, 78，列合计 60, 69，总计 129。期望表：[23.721, 27.279；36.279, 41.721]。χ²=2.9051。</p><p><strong>答案：2.9051</strong></p><h3>05 · 常见错误与考试建议</h3><ul><li>卡方检验在右尾拒绝；不拒绝不代表证明模型成立。</li><li>检查期望频数而非观测频数，用合并后的类别数确定自由度。</li><li>不能用概率密度高度代替区间概率。</li><li>关联不等于因果；检查期望频数及近似的适用性。</li></ul><h3>06 · 自我检查</h3><p>完成互动实验和错题循环，直至全部答对。独立完成原创考试风格练习后再看解析。数值选项按 5 位有效数字显示。</p><h3>07 · 延伸阅读</h3><p>参阅本页顶部对应的教材章节。本讲义为原创辅助材料，不是教材原文或官方真题。</p>"
  },
  "quiz": [
    {
      "id": "c10-review-q01",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "H₀ requires observed and expected counts to be identical.",
          "zh": "H₀ 要求观测频数与期望频数完全相同。"
        },
        {
          "en": "Reject only in the lower tail.",
          "zh": "仅在左尾拒绝。"
        },
        {
          "en": "Large Pearson χ² values count against H₀.",
          "zh": "较大的 Pearson χ² 值提供反对 H₀ 的证据。"
        },
        {
          "en": "χ² is negative when fit is poor.",
          "zh": "拟合差时 χ² 为负。"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Large Pearson χ² values count against H₀. A goodness-of-fit null specifies a proposed distribution; the alternative is that the distribution is not the proposed one. For association, the null asserts independence. Pearson’s statistic compares observed and expected counts; large values indicate poor fit.",
        "zh": "较大的 Pearson χ² 值提供反对 H₀ 的证据。拟合优度检验的原假设指定一个分布，备择假设为分布不符合该模型；关联性检验原假设为独立。Pearson 统计量比较观测与期望频数，值大表示拟合较差。"
      }
    },
    {
      "id": "c10-review-q02",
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
          "en": "Expected counts need not sum to N.",
          "zh": "期望频数之和不必为 N。"
        },
        {
          "en": "Estimated parameters reduce degrees of freedom.",
          "zh": "估计参数会减少自由度。"
        },
        {
          "en": "Combine classes after deciding to reject.",
          "zh": "决定拒绝后再合并类别。"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Estimated parameters reduce degrees of freedom. Multiply each model probability by the sample size for expected counts. Combine small expected categories when necessary; subtract the number of estimated parameters from k−1 to obtain degrees of freedom.",
        "zh": "估计参数会减少自由度。将各模型概率乘样本容量得到期望频数；必要时合并期望频数过小的类别，自由度为合并后的类别数减 1 再减去由样本估计的参数数。"
      }
    },
    {
      "id": "c10-review-q03",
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
          "en": "Expected frequencies use probabilities of intervals.",
          "zh": "期望频数使用区间概率。"
        },
        {
          "en": "All intervals must have equal width.",
          "zh": "所有区间必须等宽。"
        },
        {
          "en": "Omit observations in the tails.",
          "zh": "忽略尾部观测。"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Expected frequencies use probabilities of intervals. Group observations into exhaustive intervals. Use CDF differences to compute model probabilities, including tail intervals. The same Pearson statistic and degrees-of-freedom correction apply.",
        "zh": "期望频数使用区间概率。将观测值划分为覆盖全部支撑集的区间；利用 CDF 差计算模型概率，包括两端尾区间。使用相同 Pearson 统计量及自由度修正。"
      }
    },
    {
      "id": "c10-review-q04",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "Independence implies every cell has the same expected count.",
          "zh": "独立意味着每个格子的期望频数相同。"
        },
        {
          "en": "The null hypothesis states independence.",
          "zh": "原假设为独立。"
        },
        {
          "en": "Degrees of freedom always equal rc.",
          "zh": "自由度总等于 rc。"
        },
        {
          "en": "Association establishes causality.",
          "zh": "关联可以证明因果。"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The null hypothesis states independence. Under independence, the expected count in a cell is row total times column total divided by grand total. Compare the observed and expected tables with Pearson’s statistic.",
        "zh": "原假设为独立。独立假设下，单元格的期望频数为行合计乘列合计除以总数。使用 Pearson 统计量比较观测表和期望表。"
      }
    },
    {
      "id": "c10-review-q05",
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
          "en": "0.4",
          "zh": "0.4"
        },
        {
          "en": "0.3",
          "zh": "0.3"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Under H₀ each expected count is 60/3=20; χ²=Σ(O−20)²/20=0.4, df=2.",
        "zh": "H₀ 下各期望频数为 60/3=20；χ²=Σ(O−20)²/20=0.4，df=2。"
      }
    },
    {
      "id": "c10-review-q06",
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
          "en": "0.97811",
          "zh": "0.97811"
        },
        {
          "en": "0.98533",
          "zh": "0.98533"
        },
        {
          "en": "0.48906",
          "zh": "0.48906"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Model probabilities: 0.216, 0.432, 0.288, 0.064. Multiply by N=200: E=(43.2, 86.4, 57.6, 12.8). χ²=Σ(O−E)²/E=0.19676; df=3. Upper-tail p=0.97811.",
        "zh": "模型概率：0.216, 0.432, 0.288, 0.064。乘以 N=200 得期望频数 (43.2, 86.4, 57.6, 12.8)；χ²=Σ(O−E)²/E=0.19676，自由度=3。 右尾 p=0.97811。"
      }
    },
    {
      "id": "c10-review-q07",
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
          "en": "4",
          "zh": "4"
        },
        {
          "en": "3",
          "zh": "3"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Under H₀ each expected count is 100/5=20; χ²=Σ(O−20)²/20=12.3, df=4.",
        "zh": "H₀ 下各期望频数为 100/5=20；χ²=Σ(O−20)²/20=12.3，df=4。"
      }
    },
    {
      "id": "c10-review-q08",
      "question": {
        "en": "Observed 2×2 table (row 1: 17, 29; row 2: 22, 40). Find Pearson χ² (no continuity correction).",
        "zh": "观测 2×2 列联表（第 1 行：17, 29；第 2 行：22, 40）。 求 Pearson χ²（不作连续性修正）。"
      },
      "options": [
        {
          "en": "0.024823",
          "zh": "0.024823"
        },
        {
          "en": "0.018617",
          "zh": "0.018617"
        },
        {
          "en": "0.012412",
          "zh": "0.012412"
        },
        {
          "en": "0.34663",
          "zh": "0.34663"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Row totals 46, 62, column totals 39, 69, total 108. Expected table: [16.611, 29.389; 22.389, 39.611]. χ²=0.024823.",
        "zh": "行合计 46, 62，列合计 39, 69，总计 108。期望表：[16.611, 29.389；22.389, 39.611]。χ²=0.024823。"
      }
    },
    {
      "id": "c10-review-q09",
      "question": {
        "en": "A model specifies 4 equally likely categories, with no estimated parameters. N=80, observed counts: 23, 23, 19, 15. Find the asymptotic upper-tail p-value.",
        "zh": "模型指定 4 个等概率类别，无估计参数。N=80，观测频数：23, 23, 19, 15。 求渐近右尾 p 值。"
      },
      "options": [
        {
          "en": "0.68641",
          "zh": "0.68641"
        },
        {
          "en": "0.39896",
          "zh": "0.39896"
        },
        {
          "en": "0.53195",
          "zh": "0.53195"
        },
        {
          "en": "0.26598",
          "zh": "0.26598"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Under H₀ each expected count is 80/4=20; χ²=Σ(O−20)²/20=2.2, df=3. p=P(χ²_df≥2.2)=0.53195.",
        "zh": "H₀ 下各期望频数为 80/4=20；χ²=Σ(O−20)²/20=2.2，df=3。 p=P(χ²_df≥2.2)=0.53195。"
      }
    },
    {
      "id": "c10-review-q10",
      "question": {
        "en": "A specified Bin(3,0.4) model has N=120 independent observations for X=0,1,2,3. Observed counts: 26, 54, 33, 7. Find expected count in category 1.",
        "zh": "指定 Bin(3,0.4) 模型，N=120 个独立观测，对应 X=0,1,2,3。 观测频数：26, 54, 33, 7。 求第 1 组的期望频数。"
      },
      "options": [
        {
          "en": "32.4",
          "zh": "32.4"
        },
        {
          "en": "25.92",
          "zh": "25.92"
        },
        {
          "en": "19.44",
          "zh": "19.44"
        },
        {
          "en": "38.88",
          "zh": "38.88"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Model probabilities: 0.216, 0.432, 0.288, 0.064. Multiply by N=120: E=(25.92, 51.84, 34.56, 7.68). χ²=Σ(O−E)²/E=0.22087; df=3.",
        "zh": "模型概率：0.216, 0.432, 0.288, 0.064。乘以 N=120 得期望频数 (25.92, 51.84, 34.56, 7.68)；χ²=Σ(O−E)²/E=0.22087，自由度=3。"
      }
    },
    {
      "id": "c10-review-q11",
      "question": {
        "en": "A specified continuous model partitions its support into 3 intervals of equal probability 1/3. N=60; counts: 14, 18, 28. Find Pearson χ².",
        "zh": "指定连续分布模型将支撑集划分成 3 个等概率区间，每段概率为 1/3。N=60，观测频数：14, 18, 28。 求 Pearson χ²。"
      },
      "options": [
        {
          "en": "5.2",
          "zh": "5.2"
        },
        {
          "en": "3.9",
          "zh": "3.9"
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
      "correct": 0,
      "explanation": {
        "en": "Under H₀ each expected count is 60/3=20; χ²=Σ(O−20)²/20=5.2, df=2.",
        "zh": "H₀ 下各期望频数为 60/3=20；χ²=Σ(O−20)²/20=5.2，df=2。"
      }
    },
    {
      "id": "c10-review-q12",
      "question": {
        "en": "Observed 2×2 table (row 1: 27, 38; row 2: 35, 38). Find the asymptotic p-value for independence (no correction).",
        "zh": "观测 2×2 列联表（第 1 行：27, 38；第 2 行：35, 38）。 求独立性检验的渐近 p 值（不作修正）。"
      },
      "options": [
        {
          "en": "0.33758",
          "zh": "0.33758"
        },
        {
          "en": "0.4501",
          "zh": "0.4501"
        },
        {
          "en": "0.22505",
          "zh": "0.22505"
        },
        {
          "en": "0.63157",
          "zh": "0.63157"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Row totals 65, 73, column totals 62, 76, total 138. Expected table: [29.203, 35.797; 32.797, 40.203]. χ²=0.57041. df=1; p=0.4501.",
        "zh": "行合计 65, 73，列合计 62, 76，总计 138。期望表：[29.203, 35.797；32.797, 40.203]。χ²=0.57041。 df=1；p=0.4501。"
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
        "en": "Math1234567 original exam-style practice · c10-review-P1 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c10-review-P1 · 非官方真题"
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
        "en": "2. Goodness of fit for discrete distributions",
        "zh": "2. 离散分布的拟合优度检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c10-review-P2 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c10-review-P2 · 非官方真题"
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
        "en": "3. Goodness of fit for continuous distributions",
        "zh": "3. 连续分布的拟合优度检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c10-review-P3 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c10-review-P3 · 非官方真题"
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
        "en": "4. Testing association through contingency tables",
        "zh": "4. 列联表的关联性检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c10-review-P4 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c10-review-P4 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Observed 2×2 table (row 1: 42, 28; row 2: 41, 35). Find Pearson χ² (no continuity correction).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>观测 2×2 列联表（第 1 行：42, 28；第 2 行：41, 35）。 求 Pearson χ²（不作连续性修正）。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(E_{ij}=\\frac{R_i C_j}{N},\\quad \\chi^2=\\sum_{ij}\\frac{(O_{ij}-E_{ij})^2}{E_{ij}},\\quad \\nu=(r-1)(c-1)\\) [1]</p><p><b>(b)</b> Row totals 70, 76, column totals 83, 63, total 146. Expected table: [39.795, 30.205; 43.205, 32.795]. χ²=0.54417. <strong>0.54417</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(E_{ij}=\\frac{R_i C_j}{N},\\quad \\chi^2=\\sum_{ij}\\frac{(O_{ij}-E_{ij})^2}{E_{ij}},\\quad \\nu=(r-1)(c-1)\\) [1]</p><p><b>(b)</b> 行合计 70, 76，列合计 83, 63，总计 146。期望表：[39.795, 30.205；43.205, 32.795]。χ²=0.54417。 <strong>0.54417</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "5. Forming hypotheses",
        "zh": "5. 建立假设"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c10-review-P5 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c10-review-P5 · 非官方真题"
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
