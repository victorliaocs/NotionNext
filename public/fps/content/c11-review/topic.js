window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c11-review"] = {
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
        "en": "End-of-chapter review exercise 11 · Explore 1",
        "zh": "第 11 章章末复习 · 方法探究 1"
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
    "en": "<h2>End-of-chapter review exercise 11</h2><h3>01 · Learning objectives</h3><p>Understand the definitions, select a valid method, calculate accurately, and interpret results in context.</p><h3>02 · Core concepts</h3><h4>11.1 Non-parametric tests</h4><p>Non-parametric tests reduce reliance on a specified population distribution. Sign tests use directions; signed-rank tests additionally use magnitudes through ranks; rank-sum tests compare independent groups. These tests still require sampling assumptions.</p><h4>11.2 Single-sample sign test</h4><p>To test a specified median for a continuous population, compare every observation to the hypothesised median. Drop equal observations; under equal sign probabilities the positive count has an exact binomial distribution.</p><h4>11.3 Single-sample Wilcoxon signed-rank test</h4><p>For a continuous distribution symmetric about the hypothesised centre, subtract that centre, discard zero differences, rank absolute differences (average ranks for ties), and sum positive and negative ranks. Under the null the signs are equiprobable conditional on magnitudes.</p><h4>11.4 Paired-sample sign test</h4><p>For paired observations, calculate a difference for each pair. Drop zero differences, count positive differences and use the binomial model under equal sign probabilities.</p><h4>11.5 Wilcoxon matched-pairs signed-rank test</h4><p>Compute paired differences and apply the signed-rank procedure to them. The null concerns the centre of a symmetric distribution of differences, not the separate sample medians.</p><h4>11.6 Wilcoxon rank-sum test</h4><p>Pool two independent samples, assign ranks from smallest to largest, and sum ranks for one group. Under identical continuous distributions the group labels are exchangeable. With similar shapes a location-shift interpretation is possible.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.1</b> \\(S=\\#\\{d_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,1/2)\\) (sign test / 符号检验)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.2</b> \\(S\\sim\\operatorname{Bin}(n,0.5),\\quad p_{2}=\\min(1,2P(S\\le\\min(s,n-s)))\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.3</b> \\(W^+=\\sum_{d_i>0}r_i,\\quad W^-=\\sum_{d_i<0}r_i,\\quad W^++W^-=n(n+1)/2\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.4</b> \\(D_i=X_i-Y_i,\\quad S=\\#\\{D_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,0.5)\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.5</b> \\(D_i=X_i-Y_i,\\quad r_i=\\operatorname{rank}(|D_i|),\\quad W=\\min(W^+,W^-)\\) (two-sided / 双侧)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.6</b> \\(R_A=\\sum_{i\\in A}r_i,\\quad U_A=R_A-n_A(n_A+1)/2,\\quad U_A+U_B=n_A n_B\\)</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>A single sample compared with a hypothesised median; only signs are used. Which test? (Study 41)</p><p>The sampling structure and information used identify the Single-sample sign test.</p><p><strong>Answer: Single-sample sign test</strong></p><h4>Example 2</h4><p>Observations: 14, 25, 13, 29, 20, 24, 23, 19, 18, 10, 28. Test median 20. Find the exact two-sided sign-test p-value.</p><p>Discard zero differences: n=10; positive signs=5; negative signs=5. Under equal sign probabilities S~Bin(10,0.5). p=min(1,2P(S≤5))=1.</p><p><strong>Answer: 1</strong></p><h4>Example 3</h4><p>Observations: 22, 49, 50, 38, 52, 23, 39, 51, 19. Test symmetric centre 20. Find W⁺.</p><p>Order the absolute differences: 1, 2, 3, 18, 19, 29, 30, 31, 32; assign ranks 1 through 9. Positive rank sum=44; negative rank sum=1; total=45.</p><p><strong>Answer: 44</strong></p><h4>Example 4</h4><p>Paired differences (after−before): 7, 1, 0, -5, 2, 6, -3, -4, 8. Test zero median difference. Find the positive sign count.</p><p>Discard zero differences: n=8; positive signs=5; negative signs=3. Under equal sign probabilities S~Bin(8,0.5).</p><p><strong>Answer: 5</strong></p><h4>Example 5</h4><p>Paired differences (after−before): -2, -17, -32, 51, -34, -35, 45, 26, -36, 19, -4, 14, 22. Assume a symmetric continuous difference distribution. Find the exact two-sided signed-rank p-value.</p><p>Order the absolute differences: 2, 4, 14, 17, 19, 22, 26, 32, 34, 35, 36, 45, 51; assign ranks 1 through 13. Positive rank sum=46; negative rank sum=45; total=91. Of 2^13 equally likely sign assignments, 4096 have W⁺≤45; double the lower tail (cap at 1): 1.</p><p><strong>Answer: 1</strong></p><h4>Example 6</h4><p>Independent samples A: 10, 12, 13, 65, 74; B: 22, 34, 38, 45, 57, 60, 75 (no ties). Find R_A.</p><p>Combined ranks for A: 1, 2, 3, 10, 11; R_A=27; U_A=27−5(5+1)/2=12.</p><p><strong>Answer: 27</strong></p><h3>05 · Common errors and exam advice</h3><ul><li>Non-parametric does not mean assumption-free.</li><li>Use the number of nonzero signs, not the original sample size.</li><li>Rank absolute differences, not signed differences; standard exact tables usually assume no ties.</li><li>A paired sign test uses pairs, not the total number of measurements.</li><li>Remove zeros before ranking; preserve pairing.</li><li>Do not use the signed-rank test on unrelated samples.</li></ul><h3>06 · Check your understanding</h3><p>Complete the labs, then the mastery quiz; reattempt every wrong answer until mastery. Attempt the original exam-style practice without opening the solutions. Numerical options are rounded to 5 significant figures.</p><h3>07 · Further reading</h3><p>Refer to the textbook section listed at the top of this page. This is original supplementary material, not the textbook or official past papers.</p>",
    "zh": "<h2>第 11 章章末复习</h2><h3>01 · 学习目标</h3><p>理解定义、选择适用方法、准确计算并结合情境解释结论。</p><h3>02 · 核心知识</h3><h4>11.1 非参数检验</h4><p>非参数检验减少对特定总体分布的依赖。符号检验使用方向，符号秩检验还利用大小的秩，秩和检验比较独立样本。仍需满足相应抽样假设。</p><h4>11.2 单样本符号检验</h4><p>检验连续总体的指定中位数时，将每个观测值与假设中位数比较，剔除相等项；在正负符号等概率的原假设下，正号数服从精确二项分布。</p><h4>11.3 单样本 Wilcoxon 符号秩检验</h4><p>对关于假设中心对称的连续分布，减去中心，剔除零差，按绝对差排序（并列取平均秩），分别求正负秩和。原假设下给定差值大小时正负符号等概率。</p><h4>11.4 配对样本符号检验</h4><p>配对观测先计算每一对差值，剔除零差，统计正差个数；在正负等概率的原假设下使用二项模型。</p><h4>11.5 Wilcoxon 配对符号秩检验</h4><p>计算配对差值并对其实施符号秩检验。原假设针对对称差值分布的中心，而非两个样本各自的中位数。</p><h4>11.6 Wilcoxon 秩和检验</h4><p>合并两个独立样本，从小到大排序，求其中一组的秩和。相同连续分布的原假设下组标签可交换；分布形状相似时可解释为位置差异。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.1</b> \\(S=\\#\\{d_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,1/2)\\) (sign test / 符号检验)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.2</b> \\(S\\sim\\operatorname{Bin}(n,0.5),\\quad p_{2}=\\min(1,2P(S\\le\\min(s,n-s)))\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.3</b> \\(W^+=\\sum_{d_i>0}r_i,\\quad W^-=\\sum_{d_i<0}r_i,\\quad W^++W^-=n(n+1)/2\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.4</b> \\(D_i=X_i-Y_i,\\quad S=\\#\\{D_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,0.5)\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.5</b> \\(D_i=X_i-Y_i,\\quad r_i=\\operatorname{rank}(|D_i|),\\quad W=\\min(W^+,W^-)\\) (two-sided / 双侧)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.6</b> \\(R_A=\\sum_{i\\in A}r_i,\\quad U_A=R_A-n_A(n_A+1)/2,\\quad U_A+U_B=n_A n_B\\)</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>单样本与假设中位数比较，仅使用符号。 应使用哪种检验？（情境 41）</p><p>根据抽样结构及使用的信息，选择单样本符号检验。</p><p><strong>答案：单样本符号检验</strong></p><h4>例题 2</h4><p>观测值：14, 25, 13, 29, 20, 24, 23, 19, 18, 10, 28。检验中位数为 20。 求精确双侧符号检验 p 值。</p><p>剔除零差：n=10；正号=5，负号=5。原假设下 S~Bin(10,0.5)。 p=min(1,2P(S≤5))=1。</p><p><strong>答案：1</strong></p><h4>例题 3</h4><p>观测值：22, 49, 50, 38, 52, 23, 39, 51, 19。检验对称中心 20。 求正秩和 W⁺。</p><p>绝对差升序为 1, 2, 3, 18, 19, 29, 30, 31, 32；依次赋秩 1 至 9。正秩和=44，负秩和=1，总和=45。</p><p><strong>答案：44</strong></p><h4>例题 4</h4><p>配对差值（后−前）：7, 1, 0, -5, 2, 6, -3, -4, 8。检验差值中位数为 0。 求正号个数。</p><p>剔除零差：n=8；正号=5，负号=3。原假设下 S~Bin(8,0.5)。</p><p><strong>答案：5</strong></p><h4>例题 5</h4><p>配对差值（后−前）：-2, -17, -32, 51, -34, -35, 45, 26, -36, 19, -4, 14, 22。假定差值分布连续且对称。 求精确双侧符号秩检验 p 值。</p><p>绝对差升序为 2, 4, 14, 17, 19, 22, 26, 32, 34, 35, 36, 45, 51；依次赋秩 1 至 13。正秩和=46，负秩和=45，总和=91。 在 2^13 种等概率符号组合中，有 4096 种使 W⁺≤45；双尾概率为 1。</p><p><strong>答案：1</strong></p><h4>例题 6</h4><p>独立样本 A：10, 12, 13, 65, 74；B：22, 34, 38, 45, 57, 60, 75（无并列）。 求 A 的秩和 R_A。</p><p>A 的合并秩：1, 2, 3, 10, 11；R_A=27；U_A=27−5(5+1)/2=12。</p><p><strong>答案：27</strong></p><h3>05 · 常见错误与考试建议</h3><ul><li>非参数并不意味着没有任何假设。</li><li>使用非零符号数，而非原始样本容量。</li><li>对绝对差排序，而非带符号差；标准精确表通常要求无并列。</li><li>配对符号检验的样本单位是配对，而不是测量总次数。</li><li>排序前剔除零差；保持配对关系。</li><li>不要对无配对关系的独立样本使用符号秩检验。</li></ul><h3>06 · 自我检查</h3><p>完成互动实验和错题循环，直至全部答对。独立完成原创考试风格练习后再看解析。数值选项按 5 位有效数字显示。</p><h3>07 · 延伸阅读</h3><p>参阅本页顶部对应的教材章节。本讲义为原创辅助材料，不是教材原文或官方真题。</p>"
  },
  "quiz": [
    {
      "id": "c11-review-q01",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "All non-parametric tests compare means.",
          "zh": "所有非参数检验都比较均值。"
        },
        {
          "en": "They require normality in every case.",
          "zh": "任何情形都要求正态性。"
        },
        {
          "en": "Non-parametric tests still require sampling assumptions.",
          "zh": "非参数检验仍需抽样假设。"
        },
        {
          "en": "They never use ranks.",
          "zh": "从不使用秩。"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Non-parametric tests still require sampling assumptions. Non-parametric tests reduce reliance on a specified population distribution. Sign tests use directions; signed-rank tests additionally use magnitudes through ranks; rank-sum tests compare independent groups. These tests still require sampling assumptions.",
        "zh": "非参数检验仍需抽样假设。非参数检验减少对特定总体分布的依赖。符号检验使用方向，符号秩检验还利用大小的秩，秩和检验比较独立样本。仍需满足相应抽样假设。"
      }
    },
    {
      "id": "c11-review-q02",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "Rank all differences before counting signs.",
          "zh": "统计符号前需对全部差值排序。"
        },
        {
          "en": "Discard observations equal to the hypothesised median.",
          "zh": "剔除等于假设中位数的观测。"
        },
        {
          "en": "The null binomial probability is always 0.25.",
          "zh": "原假设二项概率总为 0.25。"
        },
        {
          "en": "Treat every zero as positive.",
          "zh": "将所有零差记为正号。"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Discard observations equal to the hypothesised median. To test a specified median for a continuous population, compare every observation to the hypothesised median. Drop equal observations; under equal sign probabilities the positive count has an exact binomial distribution.",
        "zh": "剔除等于假设中位数的观测。检验连续总体的指定中位数时，将每个观测值与假设中位数比较，剔除相等项；在正负符号等概率的原假设下，正号数服从精确二项分布。"
      }
    },
    {
      "id": "c11-review-q03",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "The sum of positive and negative rank magnitudes is always zero.",
          "zh": "正负秩和的大小之和总为零。"
        },
        {
          "en": "Rank absolute nonzero differences.",
          "zh": "对非零差的绝对值排序。"
        },
        {
          "en": "Rank signed differences.",
          "zh": "对带符号差排序。"
        },
        {
          "en": "Include zeros as the largest ranks.",
          "zh": "将零差作为最大秩。"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Rank absolute nonzero differences. For a continuous distribution symmetric about the hypothesised centre, subtract that centre, discard zero differences, rank absolute differences (average ranks for ties), and sum positive and negative ranks. Under the null the signs are equiprobable conditional on magnitudes.",
        "zh": "对非零差的绝对值排序。对关于假设中心对称的连续分布，减去中心，剔除零差，按绝对差排序（并列取平均秩），分别求正负秩和。原假设下给定差值大小时正负符号等概率。"
      }
    },
    {
      "id": "c11-review-q04",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "The sign test uses squared differences.",
          "zh": "符号检验使用差值平方。"
        },
        {
          "en": "The sample size is twice the number of pairs.",
          "zh": "样本量为配对数的两倍。"
        },
        {
          "en": "The unit of analysis is a matched pair.",
          "zh": "分析单位为一对配对观测。"
        },
        {
          "en": "Zero differences count as negative.",
          "zh": "零差计为负号。"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The unit of analysis is a matched pair. For paired observations, calculate a difference for each pair. Drop zero differences, count positive differences and use the binomial model under equal sign probabilities.",
        "zh": "分析单位为一对配对观测。配对观测先计算每一对差值，剔除零差，统计正差个数；在正负等概率的原假设下使用二项模型。"
      }
    },
    {
      "id": "c11-review-q05",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "The standard test requires equal separate SDs.",
          "zh": "标准检验要求两组标准差相等。"
        },
        {
          "en": "The differences should be symmetric for the standard signed-rank test.",
          "zh": "标准符号秩检验要求差值分布对称。"
        },
        {
          "en": "Only the signs matter; ranks are discarded.",
          "zh": "只用符号，丢弃秩。"
        },
        {
          "en": "Ignore the pairing and pool all ranks.",
          "zh": "忽略配对并合并全部观测排序。"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The differences should be symmetric for the standard signed-rank test. Compute paired differences and apply the signed-rank procedure to them. The null concerns the centre of a symmetric distribution of differences, not the separate sample medians.",
        "zh": "标准符号秩检验要求差值分布对称。计算配对差值并对其实施符号秩检验。原假设针对对称差值分布的中心，而非两个样本各自的中位数。"
      }
    },
    {
      "id": "c11-review-q06",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "U_A+U_B=0.",
          "zh": "U_A+U_B=0。"
        },
        {
          "en": "Compute arbitrary paired differences.",
          "zh": "任意构造配对差值。"
        },
        {
          "en": "Rank the two groups separately.",
          "zh": "两组分别排序。"
        },
        {
          "en": "The rank-sum test pools independent groups for ranking.",
          "zh": "秩和检验合并独立样本进行排序。"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The rank-sum test pools independent groups for ranking. Pool two independent samples, assign ranks from smallest to largest, and sum ranks for one group. Under identical continuous distributions the group labels are exchangeable. With similar shapes a location-shift interpretation is possible.",
        "zh": "秩和检验合并独立样本进行排序。合并两个独立样本，从小到大排序，求其中一组的秩和。相同连续分布的原假设下组标签可交换；分布形状相似时可解释为位置差异。"
      }
    },
    {
      "id": "c11-review-q07",
      "question": {
        "en": "Two independent samples; compare ranks in pooled data. Which test? (Study 7)",
        "zh": "两个独立样本，比较合并数据中的秩。 应使用哪种检验？（情境 7）"
      },
      "options": [
        {
          "en": "Rank-sum test",
          "zh": "秩和检验"
        },
        {
          "en": "Matched-pairs signed-rank test",
          "zh": "配对符号秩检验"
        },
        {
          "en": "Single-sample sign test",
          "zh": "单样本符号检验"
        },
        {
          "en": "Single-sample signed-rank test",
          "zh": "单样本符号秩检验"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "The sampling structure and information used identify the Rank-sum test.",
        "zh": "根据抽样结构及使用的信息，选择秩和检验。"
      }
    },
    {
      "id": "c11-review-q08",
      "question": {
        "en": "Observations: 24, 20, 14, 17, 13, 18, 19, 15. Test median 20. Find the positive sign count.",
        "zh": "观测值：24, 20, 14, 17, 13, 18, 19, 15。检验中位数为 20。 求正号个数。"
      },
      "options": [
        {
          "en": "0",
          "zh": "0"
        },
        {
          "en": "1",
          "zh": "1"
        },
        {
          "en": "3",
          "zh": "3"
        },
        {
          "en": "2",
          "zh": "2"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Discard zero differences: n=7; positive signs=1; negative signs=6. Under equal sign probabilities S~Bin(7,0.5).",
        "zh": "剔除零差：n=7；正号=1，负号=6。原假设下 S~Bin(7,0.5)。"
      }
    },
    {
      "id": "c11-review-q09",
      "question": {
        "en": "Observations: 31, 21, 1, 23, 15, 58, -12, 62, 40, -8, 44, -15. Test symmetric centre 20. Find the exact two-sided signed-rank p-value.",
        "zh": "观测值：31, 21, 1, 23, 15, 58, -12, 62, 40, -8, 44, -15。检验对称中心 20。 求精确双侧符号秩检验 p 值。"
      },
      "options": [
        {
          "en": "0.39551",
          "zh": "0.39551"
        },
        {
          "en": "0.85998",
          "zh": "0.85998"
        },
        {
          "en": "0.59326",
          "zh": "0.59326"
        },
        {
          "en": "0.79102",
          "zh": "0.79102"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Order the absolute differences: 1, 3, 5, 11, 19, 20, 24, 28, 32, 35, 38, 42; assign ranks 1 through 12. Positive rank sum=43; negative rank sum=35; total=78. Of 2^12 equally likely sign assignments, 1620 have W⁺≤35; double the lower tail (cap at 1): 0.79102.",
        "zh": "绝对差升序为 1, 3, 5, 11, 19, 20, 24, 28, 32, 35, 38, 42；依次赋秩 1 至 12。正秩和=43，负秩和=35，总和=78。 在 2^12 种等概率符号组合中，有 1620 种使 W⁺≤35；双尾概率为 0.79102。"
      }
    },
    {
      "id": "c11-review-q10",
      "question": {
        "en": "Paired differences (after−before): 11, 2, 8, 3, -6, 5, -4, -9, -10, 0, 12, -1, -7. Test zero median difference. Find the effective sample size.",
        "zh": "配对差值（后−前）：11, 2, 8, 3, -6, 5, -4, -9, -10, 0, 12, -1, -7。检验差值中位数为 0。 求有效样本容量。"
      },
      "options": [
        {
          "en": "12",
          "zh": "12"
        },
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
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Discard zero differences: n=12; positive signs=6; negative signs=6. Under equal sign probabilities S~Bin(12,0.5).",
        "zh": "剔除零差：n=12；正号=6，负号=6。原假设下 S~Bin(12,0.5)。"
      }
    },
    {
      "id": "c11-review-q11",
      "question": {
        "en": "Paired differences (after−before): -10, -28, -12, 19, 7, 6, -13, -5. Assume a symmetric continuous difference distribution. Find min(W⁺,W⁻).",
        "zh": "配对差值（后−前）：-10, -28, -12, 19, 7, 6, -13, -5。假定差值分布连续且对称。 求 min(W⁺,W⁻)。"
      },
      "options": [
        {
          "en": "10",
          "zh": "10"
        },
        {
          "en": "12",
          "zh": "12"
        },
        {
          "en": "14",
          "zh": "14"
        },
        {
          "en": "16",
          "zh": "16"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Order the absolute differences: 5, 6, 7, 10, 12, 13, 19, 28; assign ranks 1 through 8. Positive rank sum=12; negative rank sum=24; total=36.",
        "zh": "绝对差升序为 5, 6, 7, 10, 12, 13, 19, 28；依次赋秩 1 至 8。正秩和=12，负秩和=24，总和=36。"
      }
    },
    {
      "id": "c11-review-q12",
      "question": {
        "en": "Independent samples A: 24, 42, 43, 52, 55; B: 26, 27, 45, 46, 57, 67, 71 (no ties). Find the exact two-sided rank-sum p-value.",
        "zh": "独立样本 A：24, 42, 43, 52, 55；B：26, 27, 45, 46, 57, 67, 71（无并列）。 求精确双侧秩和检验 p 值。"
      },
      "options": [
        {
          "en": "0.21591",
          "zh": "0.21591"
        },
        {
          "en": "0.61932",
          "zh": "0.61932"
        },
        {
          "en": "0.43182",
          "zh": "0.43182"
        },
        {
          "en": "0.32386",
          "zh": "0.32386"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Combined ranks for A: 1, 4, 5, 8, 9; R_A=27; U_A=27−5(5+1)/2=12. Enumerate the C(12,5) possible allocations of ranks to A under H₀; the two-sided tail probability is 0.43182.",
        "zh": "A 的合并秩：1, 4, 5, 8, 9；R_A=27；U_A=27−5(5+1)/2=12。 在 H₀ 下枚举 C(12,5) 种秩分配，双侧尾概率为 0.43182。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Non-parametric tests",
        "zh": "1. 非参数检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-review-P1 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-review-P1 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Two independent samples; compare ranks in pooled data. Which test? (Study 71)</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>两个独立样本，比较合并数据中的秩。 应使用哪种检验？（情境 71）</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(S=\\#\\{d_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,1/2)\\) (sign test / 符号检验) [1]</p><p><b>(b)</b> The sampling structure and information used identify the Rank-sum test. <strong>Rank-sum test</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(S=\\#\\{d_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,1/2)\\) (sign test / 符号检验) [1]</p><p><b>(b)</b> 根据抽样结构及使用的信息，选择秩和检验。 <strong>秩和检验</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "2. Single-sample sign test",
        "zh": "2. 单样本符号检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-review-P2 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-review-P2 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Observations: 20, 15, 26, 29, 7, 17, 9, 19, 27, 18, 32, 30, 28, 24. Test median 20. Find the exact two-sided sign-test p-value.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>观测值：20, 15, 26, 29, 7, 17, 9, 19, 27, 18, 32, 30, 28, 24。检验中位数为 20。 求精确双侧符号检验 p 值。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(S\\sim\\operatorname{Bin}(n,0.5),\\quad p_{2}=\\min(1,2P(S\\le\\min(s,n-s)))\\) [1]</p><p><b>(b)</b> Discard zero differences: n=13; positive signs=7; negative signs=6. Under equal sign probabilities S~Bin(13,0.5). p=min(1,2P(S≤6))=1. <strong>1</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(S\\sim\\operatorname{Bin}(n,0.5),\\quad p_{2}=\\min(1,2P(S\\le\\min(s,n-s)))\\) [1]</p><p><b>(b)</b> 剔除零差：n=13；正号=7，负号=6。原假设下 S~Bin(13,0.5)。 p=min(1,2P(S≤6))=1。 <strong>1</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "3. Single-sample Wilcoxon signed-rank test",
        "zh": "3. 单样本 Wilcoxon 符号秩检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-review-P3 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-review-P3 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Observations: 13, 16, -3, 71, -11, 54, 1, -2, 25, 14, -18, 41, -19. Test symmetric centre 20. Find W⁺.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>观测值：13, 16, -3, 71, -11, 54, 1, -2, 25, 14, -18, 41, -19。检验对称中心 20。 求正秩和 W⁺。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(W^+=\\sum_{d_i>0}r_i,\\quad W^-=\\sum_{d_i<0}r_i,\\quad W^++W^-=n(n+1)/2\\) [1]</p><p><b>(b)</b> Order the absolute differences: 4, 5, 6, 7, 19, 21, 22, 23, 31, 34, 38, 39, 51; assign ranks 1 through 13. Positive rank sum=31; negative rank sum=60; total=91. <strong>31</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(W^+=\\sum_{d_i>0}r_i,\\quad W^-=\\sum_{d_i<0}r_i,\\quad W^++W^-=n(n+1)/2\\) [1]</p><p><b>(b)</b> 绝对差升序为 4, 5, 6, 7, 19, 21, 22, 23, 31, 34, 38, 39, 51；依次赋秩 1 至 13。正秩和=31，负秩和=60，总和=91。 <strong>31</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "4. Paired-sample sign test",
        "zh": "4. 配对样本符号检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-review-P4 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-review-P4 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Paired differences (after−before): 0, 4, -3, -6, 5, -2, 1, 7. Test zero median difference. Find the positive sign count.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>配对差值（后−前）：0, 4, -3, -6, 5, -2, 1, 7。检验差值中位数为 0。 求正号个数。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(D_i=X_i-Y_i,\\quad S=\\#\\{D_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,0.5)\\) [1]</p><p><b>(b)</b> Discard zero differences: n=7; positive signs=4; negative signs=3. Under equal sign probabilities S~Bin(7,0.5). <strong>4</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(D_i=X_i-Y_i,\\quad S=\\#\\{D_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,0.5)\\) [1]</p><p><b>(b)</b> 剔除零差：n=7；正号=4，负号=3。原假设下 S~Bin(7,0.5)。 <strong>4</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "5. Wilcoxon matched-pairs signed-rank test",
        "zh": "5. Wilcoxon 配对符号秩检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-review-P5 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-review-P5 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Paired differences (after−before): 16, 32, -27, -31, 14, 12, 23, -2, 1. Assume a symmetric continuous difference distribution. Find the exact two-sided signed-rank p-value.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>配对差值（后−前）：16, 32, -27, -31, 14, 12, 23, -2, 1。假定差值分布连续且对称。 求精确双侧符号秩检验 p 值。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(D_i=X_i-Y_i,\\quad r_i=\\operatorname{rank}(|D_i|),\\quad W=\\min(W^+,W^-)\\) (two-sided / 双侧) [1]</p><p><b>(b)</b> Order the absolute differences: 1, 2, 12, 14, 16, 23, 27, 31, 32; assign ranks 1 through 9. Positive rank sum=28; negative rank sum=17; total=45. Of 2^9 equally likely sign assignments, 146 have W⁺≤17; double the lower tail (cap at 1): 0.57031. <strong>0.57031</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(D_i=X_i-Y_i,\\quad r_i=\\operatorname{rank}(|D_i|),\\quad W=\\min(W^+,W^-)\\) (two-sided / 双侧) [1]</p><p><b>(b)</b> 绝对差升序为 1, 2, 12, 14, 16, 23, 27, 31, 32；依次赋秩 1 至 9。正秩和=28，负秩和=17，总和=45。 在 2^9 种等概率符号组合中，有 146 种使 W⁺≤17；双尾概率为 0.57031。 <strong>0.57031</strong> [3]</p>"
      }
    }
  ],
  "references": []
};
