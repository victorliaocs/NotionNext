window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c11-t05"] = {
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
        "en": "Wilcoxon matched-pairs signed-rank test · Explore 1",
        "zh": "Wilcoxon 配对符号秩检验 · 方法探究 1"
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
        "en": "Wilcoxon matched-pairs signed-rank test · Explore 2",
        "zh": "Wilcoxon 配对符号秩检验 · 方法探究 2"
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
    "en": "<h2>Wilcoxon matched-pairs signed-rank test</h2><h3>01 · Learning objectives</h3><p>Understand the definitions, select a valid method, calculate accurately, and interpret results in context.</p><h3>02 · Core concepts</h3><h4>11.5 Wilcoxon matched-pairs signed-rank test</h4><p>Compute paired differences and apply the signed-rank procedure to them. The null concerns the centre of a symmetric distribution of differences, not the separate sample medians.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.5</b> \\(D_i=X_i-Y_i,\\quad r_i=\\operatorname{rank}(|D_i|),\\quad W=\\min(W^+,W^-)\\) (two-sided / 双侧)</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>Paired differences (after−before): -11, -9, -26, 16, -23, 32, -17, 7. Assume a symmetric continuous difference distribution. Find min(W⁺,W⁻).</p><p>Order the absolute differences: 7, 9, 11, 16, 17, 23, 26, 32; assign ranks 1 through 8. Positive rank sum=13; negative rank sum=23; total=36.</p><p><strong>Answer: 13</strong></p><h4>Example 2</h4><p>Paired differences (after−before): -21, -3, -29, 19, -10, -28, 34, 15, -24. Assume a symmetric continuous difference distribution. Find the exact two-sided signed-rank p-value.</p><p>Order the absolute differences: 3, 10, 15, 19, 21, 24, 28, 29, 34; assign ranks 1 through 9. Positive rank sum=16; negative rank sum=29; total=45. Of 2^9 equally likely sign assignments, 127 have W⁺≤16; double the lower tail (cap at 1): 0.49609.</p><p><strong>Answer: 0.49609</strong></p><h4>Example 3</h4><p>Paired differences (after−before): -31, 11, 34, 45, 6, 23, -10, -19, 18, 15, -13, -33, 41. Assume a symmetric continuous difference distribution. Find W⁺.</p><p>Order the absolute differences: 6, 10, 11, 13, 15, 18, 19, 23, 31, 33, 34, 41, 45; assign ranks 1 through 13. Positive rank sum=59; negative rank sum=32; total=91.</p><p><strong>Answer: 59</strong></p><h3>05 · Common errors and exam advice</h3><ul><li>Remove zeros before ranking; preserve pairing.</li></ul><h3>06 · Check your understanding</h3><p>Complete the labs, then the mastery quiz; reattempt every wrong answer until mastery. Attempt the original exam-style practice without opening the solutions. Numerical options are rounded to 5 significant figures.</p><h3>07 · Further reading</h3><p>Refer to the textbook section listed at the top of this page. This is original supplementary material, not the textbook or official past papers.</p>",
    "zh": "<h2>Wilcoxon 配对符号秩检验</h2><h3>01 · 学习目标</h3><p>理解定义、选择适用方法、准确计算并结合情境解释结论。</p><h3>02 · 核心知识</h3><h4>11.5 Wilcoxon 配对符号秩检验</h4><p>计算配对差值并对其实施符号秩检验。原假设针对对称差值分布的中心，而非两个样本各自的中位数。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.5</b> \\(D_i=X_i-Y_i,\\quad r_i=\\operatorname{rank}(|D_i|),\\quad W=\\min(W^+,W^-)\\) (two-sided / 双侧)</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>配对差值（后−前）：-11, -9, -26, 16, -23, 32, -17, 7。假定差值分布连续且对称。 求 min(W⁺,W⁻)。</p><p>绝对差升序为 7, 9, 11, 16, 17, 23, 26, 32；依次赋秩 1 至 8。正秩和=13，负秩和=23，总和=36。</p><p><strong>答案：13</strong></p><h4>例题 2</h4><p>配对差值（后−前）：-21, -3, -29, 19, -10, -28, 34, 15, -24。假定差值分布连续且对称。 求精确双侧符号秩检验 p 值。</p><p>绝对差升序为 3, 10, 15, 19, 21, 24, 28, 29, 34；依次赋秩 1 至 9。正秩和=16，负秩和=29，总和=45。 在 2^9 种等概率符号组合中，有 127 种使 W⁺≤16；双尾概率为 0.49609。</p><p><strong>答案：0.49609</strong></p><h4>例题 3</h4><p>配对差值（后−前）：-31, 11, 34, 45, 6, 23, -10, -19, 18, 15, -13, -33, 41。假定差值分布连续且对称。 求正秩和 W⁺。</p><p>绝对差升序为 6, 10, 11, 13, 15, 18, 19, 23, 31, 33, 34, 41, 45；依次赋秩 1 至 13。正秩和=59，负秩和=32，总和=91。</p><p><strong>答案：59</strong></p><h3>05 · 常见错误与考试建议</h3><ul><li>排序前剔除零差；保持配对关系。</li></ul><h3>06 · 自我检查</h3><p>完成互动实验和错题循环，直至全部答对。独立完成原创考试风格练习后再看解析。数值选项按 5 位有效数字显示。</p><h3>07 · 延伸阅读</h3><p>参阅本页顶部对应的教材章节。本讲义为原创辅助材料，不是教材原文或官方真题。</p>"
  },
  "quiz": [
    {
      "id": "c11-t05-q01",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "Only the signs matter; ranks are discarded.",
          "zh": "只用符号，丢弃秩。"
        },
        {
          "en": "The standard test requires equal separate SDs.",
          "zh": "标准检验要求两组标准差相等。"
        },
        {
          "en": "The differences should be symmetric for the standard signed-rank test.",
          "zh": "标准符号秩检验要求差值分布对称。"
        },
        {
          "en": "Ignore the pairing and pool all ranks.",
          "zh": "忽略配对并合并全部观测排序。"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The differences should be symmetric for the standard signed-rank test. Compute paired differences and apply the signed-rank procedure to them. The null concerns the centre of a symmetric distribution of differences, not the separate sample medians.",
        "zh": "标准符号秩检验要求差值分布对称。计算配对差值并对其实施符号秩检验。原假设针对对称差值分布的中心，而非两个样本各自的中位数。"
      }
    },
    {
      "id": "c11-t05-q02",
      "question": {
        "en": "Paired differences (after−before): 29, -24, -34, 41, -15, -37, 47, -6, 5, 11, -20, -22. Assume a symmetric continuous difference distribution. Find min(W⁺,W⁻).",
        "zh": "配对差值（后−前）：29, -24, -34, 41, -15, -37, 47, -6, 5, 11, -20, -22。假定差值分布连续且对称。 求 min(W⁺,W⁻)。"
      },
      "options": [
        {
          "en": "30",
          "zh": "30"
        },
        {
          "en": "45",
          "zh": "45"
        },
        {
          "en": "40",
          "zh": "40"
        },
        {
          "en": "35",
          "zh": "35"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Order the absolute differences: 5, 6, 11, 15, 20, 22, 24, 29, 34, 37, 41, 47; assign ranks 1 through 12. Positive rank sum=35; negative rank sum=43; total=78.",
        "zh": "绝对差升序为 5, 6, 11, 15, 20, 22, 24, 29, 34, 37, 41, 47；依次赋秩 1 至 12。正秩和=35，负秩和=43，总和=78。"
      }
    },
    {
      "id": "c11-t05-q03",
      "question": {
        "en": "Paired differences (after−before): -31, 23, 20, -5, 56, -24, 6, -1, 43, 9, -8, 14, -39, 16. Assume a symmetric continuous difference distribution. Find the exact two-sided signed-rank p-value.",
        "zh": "配对差值（后−前）：-31, 23, 20, -5, 56, -24, 6, -1, 43, 9, -8, 14, -39, 16。假定差值分布连续且对称。 求精确双侧符号秩检验 p 值。"
      },
      "options": [
        {
          "en": "0.46313",
          "zh": "0.46313"
        },
        {
          "en": "0.23156",
          "zh": "0.23156"
        },
        {
          "en": "0.34735",
          "zh": "0.34735"
        },
        {
          "en": "0.6403",
          "zh": "0.6403"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Order the absolute differences: 1, 5, 6, 8, 9, 14, 16, 20, 23, 24, 31, 39, 43, 56; assign ranks 1 through 14. Positive rank sum=65; negative rank sum=40; total=105. Of 2^14 equally likely sign assignments, 3794 have W⁺≤40; double the lower tail (cap at 1): 0.46313.",
        "zh": "绝对差升序为 1, 5, 6, 8, 9, 14, 16, 20, 23, 24, 31, 39, 43, 56；依次赋秩 1 至 14。正秩和=65，负秩和=40，总和=105。 在 2^14 种等概率符号组合中，有 3794 种使 W⁺≤40；双尾概率为 0.46313。"
      }
    },
    {
      "id": "c11-t05-q04",
      "question": {
        "en": "Paired differences (after−before): -42, -17, -46, 38, 6, -41, 39, -43, 21, -47, 22, -3. Assume a symmetric continuous difference distribution. Find W⁺.",
        "zh": "配对差值（后−前）：-42, -17, -46, 38, 6, -41, 39, -43, 21, -47, 22, -3。假定差值分布连续且对称。 求正秩和 W⁺。"
      },
      "options": [
        {
          "en": "20",
          "zh": "20"
        },
        {
          "en": "28",
          "zh": "28"
        },
        {
          "en": "32",
          "zh": "32"
        },
        {
          "en": "24",
          "zh": "24"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Order the absolute differences: 3, 6, 17, 21, 22, 38, 39, 41, 42, 43, 46, 47; assign ranks 1 through 12. Positive rank sum=24; negative rank sum=54; total=78.",
        "zh": "绝对差升序为 3, 6, 17, 21, 22, 38, 39, 41, 42, 43, 46, 47；依次赋秩 1 至 12。正秩和=24，负秩和=54，总和=78。"
      }
    },
    {
      "id": "c11-t05-q05",
      "question": {
        "en": "Paired differences (after−before): -30, -35, -25, -13, 20, -18, -3, -10, 33. Assume a symmetric continuous difference distribution. Find min(W⁺,W⁻).",
        "zh": "配对差值（后−前）：-30, -35, -25, -13, 20, -18, -3, -10, 33。假定差值分布连续且对称。 求 min(W⁺,W⁻)。"
      },
      "options": [
        {
          "en": "15",
          "zh": "15"
        },
        {
          "en": "17",
          "zh": "17"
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
        "en": "Order the absolute differences: 3, 10, 13, 18, 20, 25, 30, 33, 35; assign ranks 1 through 9. Positive rank sum=13; negative rank sum=32; total=45.",
        "zh": "绝对差升序为 3, 10, 13, 18, 20, 25, 30, 33, 35；依次赋秩 1 至 9。正秩和=13，负秩和=32，总和=45。"
      }
    },
    {
      "id": "c11-t05-q06",
      "question": {
        "en": "Paired differences (after−before): -10, 11, -18, 33, -32, -4, 35, 19, 7. Assume a symmetric continuous difference distribution. Find the exact two-sided signed-rank p-value.",
        "zh": "配对差值（后−前）：-10, 11, -18, 33, -32, -4, 35, 19, 7。假定差值分布连续且对称。 求精确双侧符号秩检验 p 值。"
      },
      "options": [
        {
          "en": "0.49609",
          "zh": "0.49609"
        },
        {
          "en": "0.37207",
          "zh": "0.37207"
        },
        {
          "en": "0.66238",
          "zh": "0.66238"
        },
        {
          "en": "0.24804",
          "zh": "0.24804"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Order the absolute differences: 4, 7, 10, 11, 18, 19, 32, 33, 35; assign ranks 1 through 9. Positive rank sum=29; negative rank sum=16; total=45. Of 2^9 equally likely sign assignments, 127 have W⁺≤16; double the lower tail (cap at 1): 0.49609.",
        "zh": "绝对差升序为 4, 7, 10, 11, 18, 19, 32, 33, 35；依次赋秩 1 至 9。正秩和=29，负秩和=16，总和=45。 在 2^9 种等概率符号组合中，有 127 种使 W⁺≤16；双尾概率为 0.49609。"
      }
    },
    {
      "id": "c11-t05-q07",
      "question": {
        "en": "Paired differences (after−before): 11, 9, 5, 18, 24, 26, 4. Assume a symmetric continuous difference distribution. Find W⁺.",
        "zh": "配对差值（后−前）：11, 9, 5, 18, 24, 26, 4。假定差值分布连续且对称。 求正秩和 W⁺。"
      },
      "options": [
        {
          "en": "32",
          "zh": "32"
        },
        {
          "en": "28",
          "zh": "28"
        },
        {
          "en": "24",
          "zh": "24"
        },
        {
          "en": "36",
          "zh": "36"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Order the absolute differences: 4, 5, 9, 11, 18, 24, 26; assign ranks 1 through 7. Positive rank sum=28; negative rank sum=0; total=28.",
        "zh": "绝对差升序为 4, 5, 9, 11, 18, 24, 26；依次赋秩 1 至 7。正秩和=28，负秩和=0，总和=28。"
      }
    },
    {
      "id": "c11-t05-q08",
      "question": {
        "en": "Paired differences (after−before): -43, -4, -54, -36, 17, -39, -55, -10, 52, 16, -7, 6, 45, -23. Assume a symmetric continuous difference distribution. Find min(W⁺,W⁻).",
        "zh": "配对差值（后−前）：-43, -4, -54, -36, 17, -39, -55, -10, 52, 16, -7, 6, 45, -23。假定差值分布连续且对称。 求 min(W⁺,W⁻)。"
      },
      "options": [
        {
          "en": "36",
          "zh": "36"
        },
        {
          "en": "31",
          "zh": "31"
        },
        {
          "en": "41",
          "zh": "41"
        },
        {
          "en": "46",
          "zh": "46"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Order the absolute differences: 4, 6, 7, 10, 16, 17, 23, 36, 39, 43, 45, 52, 54, 55; assign ranks 1 through 14. Positive rank sum=36; negative rank sum=69; total=105.",
        "zh": "绝对差升序为 4, 6, 7, 10, 16, 17, 23, 36, 39, 43, 45, 52, 54, 55；依次赋秩 1 至 14。正秩和=36，负秩和=69，总和=105。"
      }
    },
    {
      "id": "c11-t05-q09",
      "question": {
        "en": "Paired differences (after−before): 7, -30, -6, 10, 23, -11, -32, -28, -13. Assume a symmetric continuous difference distribution. Find the exact two-sided signed-rank p-value.",
        "zh": "配对差值（后−前）：7, -30, -6, 10, 23, -11, -32, -28, -13。假定差值分布连续且对称。 求精确双侧符号秩检验 p 值。"
      },
      "options": [
        {
          "en": "0.10156",
          "zh": "0.10156"
        },
        {
          "en": "0.15234",
          "zh": "0.15234"
        },
        {
          "en": "0.20312",
          "zh": "0.20312"
        },
        {
          "en": "0.46609",
          "zh": "0.46609"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Order the absolute differences: 6, 7, 10, 11, 13, 23, 28, 30, 32; assign ranks 1 through 9. Positive rank sum=11; negative rank sum=34; total=45. Of 2^9 equally likely sign assignments, 52 have W⁺≤11; double the lower tail (cap at 1): 0.20312.",
        "zh": "绝对差升序为 6, 7, 10, 11, 13, 23, 28, 30, 32；依次赋秩 1 至 9。正秩和=11，负秩和=34，总和=45。 在 2^9 种等概率符号组合中，有 52 种使 W⁺≤11；双尾概率为 0.20312。"
      }
    },
    {
      "id": "c11-t05-q10",
      "question": {
        "en": "Paired differences (after−before): -15, 26, -5, 13, 32, 7, 25, 21. Assume a symmetric continuous difference distribution. Find W⁺.",
        "zh": "配对差值（后−前）：-15, 26, -5, 13, 32, 7, 25, 21。假定差值分布连续且对称。 求正秩和 W⁺。"
      },
      "options": [
        {
          "en": "41",
          "zh": "41"
        },
        {
          "en": "36",
          "zh": "36"
        },
        {
          "en": "31",
          "zh": "31"
        },
        {
          "en": "26",
          "zh": "26"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Order the absolute differences: 5, 7, 13, 15, 21, 25, 26, 32; assign ranks 1 through 8. Positive rank sum=31; negative rank sum=5; total=36.",
        "zh": "绝对差升序为 5, 7, 13, 15, 21, 25, 26, 32；依次赋秩 1 至 8。正秩和=31，负秩和=5，总和=36。"
      }
    },
    {
      "id": "c11-t05-q11",
      "question": {
        "en": "Paired differences (after−before): -10, -28, -12, 19, 7, 6, -13, -5. Assume a symmetric continuous difference distribution. Find min(W⁺,W⁻).",
        "zh": "配对差值（后−前）：-10, -28, -12, 19, 7, 6, -13, -5。假定差值分布连续且对称。 求 min(W⁺,W⁻)。"
      },
      "options": [
        {
          "en": "12",
          "zh": "12"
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
          "en": "14",
          "zh": "14"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Order the absolute differences: 5, 6, 7, 10, 12, 13, 19, 28; assign ranks 1 through 8. Positive rank sum=12; negative rank sum=24; total=36.",
        "zh": "绝对差升序为 5, 6, 7, 10, 12, 13, 19, 28；依次赋秩 1 至 8。正秩和=12，负秩和=24，总和=36。"
      }
    },
    {
      "id": "c11-t05-q12",
      "question": {
        "en": "Paired differences (after−before): -27, -43, 42, 28, 3, -55, -14, 51, -7, 10, 23, -18, -39, 15. Assume a symmetric continuous difference distribution. Find the exact two-sided signed-rank p-value.",
        "zh": "配对差值（后−前）：-27, -43, 42, 28, 3, -55, -14, 51, -7, 10, 23, -18, -39, 15。假定差值分布连续且对称。 求精确双侧符号秩检验 p 值。"
      },
      "options": [
        {
          "en": "0.85522",
          "zh": "0.85522"
        },
        {
          "en": "0.42761",
          "zh": "0.42761"
        },
        {
          "en": "0.903",
          "zh": "0.903"
        },
        {
          "en": "0.64141",
          "zh": "0.64141"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Order the absolute differences: 3, 7, 10, 14, 15, 18, 23, 27, 28, 39, 42, 43, 51, 55; assign ranks 1 through 14. Positive rank sum=49; negative rank sum=56; total=105. Of 2^14 equally likely sign assignments, 7006 have W⁺≤49; double the lower tail (cap at 1): 0.85522.",
        "zh": "绝对差升序为 3, 7, 10, 14, 15, 18, 23, 27, 28, 39, 42, 43, 51, 55；依次赋秩 1 至 14。正秩和=49，负秩和=56，总和=105。 在 2^14 种等概率符号组合中，有 7006 种使 W⁺≤49；双尾概率为 0.85522。"
      }
    },
    {
      "id": "c11-t05-q13",
      "question": {
        "en": "Paired differences (after−before): 23, 31, 11, -16, -1, 20, -41, 2, -32, 6, -53, -39, -18, -35. Assume a symmetric continuous difference distribution. Find W⁺.",
        "zh": "配对差值（后−前）：23, 31, 11, -16, -1, 20, -41, 2, -32, 6, -53, -39, -18, -35。假定差值分布连续且对称。 求正秩和 W⁺。"
      },
      "options": [
        {
          "en": "28",
          "zh": "28"
        },
        {
          "en": "33",
          "zh": "33"
        },
        {
          "en": "43",
          "zh": "43"
        },
        {
          "en": "38",
          "zh": "38"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Order the absolute differences: 1, 2, 6, 11, 16, 18, 20, 23, 31, 32, 35, 39, 41, 53; assign ranks 1 through 14. Positive rank sum=33; negative rank sum=72; total=105.",
        "zh": "绝对差升序为 1, 2, 6, 11, 16, 18, 20, 23, 31, 32, 35, 39, 41, 53；依次赋秩 1 至 14。正秩和=33，负秩和=72，总和=105。"
      }
    },
    {
      "id": "c11-t05-q14",
      "question": {
        "en": "Paired differences (after−before): -10, -30, 8, 7, -34, 43, 41, -33, -37, 13, -39. Assume a symmetric continuous difference distribution. Find min(W⁺,W⁻).",
        "zh": "配对差值（后−前）：-10, -30, 8, 7, -34, 43, 41, -33, -37, 13, -39。假定差值分布连续且对称。 求 min(W⁺,W⁻)。"
      },
      "options": [
        {
          "en": "24",
          "zh": "24"
        },
        {
          "en": "32",
          "zh": "32"
        },
        {
          "en": "36",
          "zh": "36"
        },
        {
          "en": "28",
          "zh": "28"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Order the absolute differences: 7, 8, 10, 13, 30, 33, 34, 37, 39, 41, 43; assign ranks 1 through 11. Positive rank sum=28; negative rank sum=38; total=66.",
        "zh": "绝对差升序为 7, 8, 10, 13, 30, 33, 34, 37, 39, 41, 43；依次赋秩 1 至 11。正秩和=28，负秩和=38，总和=66。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Wilcoxon matched-pairs signed-rank test",
        "zh": "1. Wilcoxon 配对符号秩检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-t05-P1 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-t05-P1 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Paired differences (after−before): -10, -29, 4, -26, 24, -38, -34, -49, 50, 18, -40, -13, -48. Assume a symmetric continuous difference distribution. Find min(W⁺,W⁻).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>配对差值（后−前）：-10, -29, 4, -26, 24, -38, -34, -49, 50, 18, -40, -13, -48。假定差值分布连续且对称。 求 min(W⁺,W⁻)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(D_i=X_i-Y_i,\\quad r_i=\\operatorname{rank}(|D_i|),\\quad W=\\min(W^+,W^-)\\) (two-sided / 双侧) [1]</p><p><b>(b)</b> Order the absolute differences: 4, 10, 13, 18, 24, 26, 29, 34, 38, 40, 48, 49, 50; assign ranks 1 through 13. Positive rank sum=23; negative rank sum=68; total=91. <strong>23</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(D_i=X_i-Y_i,\\quad r_i=\\operatorname{rank}(|D_i|),\\quad W=\\min(W^+,W^-)\\) (two-sided / 双侧) [1]</p><p><b>(b)</b> 绝对差升序为 4, 10, 13, 18, 24, 26, 29, 34, 38, 40, 48, 49, 50；依次赋秩 1 至 13。正秩和=23，负秩和=68，总和=91。 <strong>23</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "2. Wilcoxon matched-pairs signed-rank test",
        "zh": "2. Wilcoxon 配对符号秩检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-t05-P2 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-t05-P2 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Paired differences (after−before): 18, -24, -13, 37, -7, 31, 14, -6, -30, -25, -21, 34. Assume a symmetric continuous difference distribution. Find the exact two-sided signed-rank p-value.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>配对差值（后−前）：18, -24, -13, 37, -7, 31, 14, -6, -30, -25, -21, 34。假定差值分布连续且对称。 求精确双侧符号秩检验 p 值。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(D_i=X_i-Y_i,\\quad r_i=\\operatorname{rank}(|D_i|),\\quad W=\\min(W^+,W^-)\\) (two-sided / 双侧) [1]</p><p><b>(b)</b> Order the absolute differences: 6, 7, 13, 14, 18, 21, 24, 25, 30, 31, 34, 37; assign ranks 1 through 12. Positive rank sum=42; negative rank sum=36; total=78. Of 2^12 equally likely sign assignments, 1741 have W⁺≤36; double the lower tail (cap at 1): 0.8501. <strong>0.8501</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(D_i=X_i-Y_i,\\quad r_i=\\operatorname{rank}(|D_i|),\\quad W=\\min(W^+,W^-)\\) (two-sided / 双侧) [1]</p><p><b>(b)</b> 绝对差升序为 6, 7, 13, 14, 18, 21, 24, 25, 30, 31, 34, 37；依次赋秩 1 至 12。正秩和=42，负秩和=36，总和=78。 在 2^12 种等概率符号组合中，有 1741 种使 W⁺≤36；双尾概率为 0.8501。 <strong>0.8501</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "3. Wilcoxon matched-pairs signed-rank test",
        "zh": "3. Wilcoxon 配对符号秩检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-t05-P3 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-t05-P3 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Paired differences (after−before): -28, 16, -39, -24, 2, 3, 40, -7, 12, -32, 23, -36. Assume a symmetric continuous difference distribution. Find W⁺.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>配对差值（后−前）：-28, 16, -39, -24, 2, 3, 40, -7, 12, -32, 23, -36。假定差值分布连续且对称。 求正秩和 W⁺。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(D_i=X_i-Y_i,\\quad r_i=\\operatorname{rank}(|D_i|),\\quad W=\\min(W^+,W^-)\\) (two-sided / 双侧) [1]</p><p><b>(b)</b> Order the absolute differences: 2, 3, 7, 12, 16, 23, 24, 28, 32, 36, 39, 40; assign ranks 1 through 12. Positive rank sum=30; negative rank sum=48; total=78. <strong>30</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(D_i=X_i-Y_i,\\quad r_i=\\operatorname{rank}(|D_i|),\\quad W=\\min(W^+,W^-)\\) (two-sided / 双侧) [1]</p><p><b>(b)</b> 绝对差升序为 2, 3, 7, 12, 16, 23, 24, 28, 32, 36, 39, 40；依次赋秩 1 至 12。正秩和=30，负秩和=48，总和=78。 <strong>30</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "4. Wilcoxon matched-pairs signed-rank test",
        "zh": "4. Wilcoxon 配对符号秩检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-t05-P4 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-t05-P4 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Paired differences (after−before): -26, -25, 16, -31, 40, 13, -23, 1, -41, 12, -10. Assume a symmetric continuous difference distribution. Find min(W⁺,W⁻).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>配对差值（后−前）：-26, -25, 16, -31, 40, 13, -23, 1, -41, 12, -10。假定差值分布连续且对称。 求 min(W⁺,W⁻)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(D_i=X_i-Y_i,\\quad r_i=\\operatorname{rank}(|D_i|),\\quad W=\\min(W^+,W^-)\\) (two-sided / 双侧) [1]</p><p><b>(b)</b> Order the absolute differences: 1, 10, 12, 13, 16, 23, 25, 26, 31, 40, 41; assign ranks 1 through 11. Positive rank sum=23; negative rank sum=43; total=66. <strong>23</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(D_i=X_i-Y_i,\\quad r_i=\\operatorname{rank}(|D_i|),\\quad W=\\min(W^+,W^-)\\) (two-sided / 双侧) [1]</p><p><b>(b)</b> 绝对差升序为 1, 10, 12, 13, 16, 23, 25, 26, 31, 40, 41；依次赋秩 1 至 11。正秩和=23，负秩和=43，总和=66。 <strong>23</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "5. Wilcoxon matched-pairs signed-rank test",
        "zh": "5. Wilcoxon 配对符号秩检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-t05-P5 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-t05-P5 · 非官方真题"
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
