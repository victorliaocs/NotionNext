window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c11-t03"] = {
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
        "en": "Single-sample Wilcoxon signed-rank test · Explore 1",
        "zh": "单样本 Wilcoxon 符号秩检验 · 方法探究 1"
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
        "en": "Single-sample Wilcoxon signed-rank test · Explore 2",
        "zh": "单样本 Wilcoxon 符号秩检验 · 方法探究 2"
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
    "en": "<h2>Single-sample Wilcoxon signed-rank test</h2><h3>01 · Learning objectives</h3><p>Understand the definitions, select a valid method, calculate accurately, and interpret results in context.</p><h3>02 · Core concepts</h3><h4>11.3 Single-sample Wilcoxon signed-rank test</h4><p>For a continuous distribution symmetric about the hypothesised centre, subtract that centre, discard zero differences, rank absolute differences (average ranks for ties), and sum positive and negative ranks. Under the null the signs are equiprobable conditional on magnitudes.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.3</b> \\(W^+=\\sum_{d_i>0}r_i,\\quad W^-=\\sum_{d_i<0}r_i,\\quad W^++W^-=n(n+1)/2\\)</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>Observations: 1, 8, 15, 7, 9, 4, 45. Test symmetric centre 20. Find min(W⁺,W⁻).</p><p>Order the absolute differences: 5, 11, 12, 13, 16, 19, 25; assign ranks 1 through 7. Positive rank sum=7; negative rank sum=21; total=28.</p><p><strong>Answer: 7</strong></p><h4>Example 2</h4><p>Observations: 65, 10, 34, 42, 12, 5, -11, 13, 19, -32, -3, 37, 56. Test symmetric centre 20. Find the exact two-sided signed-rank p-value.</p><p>Order the absolute differences: 1, 7, 8, 10, 14, 15, 17, 22, 23, 31, 36, 45, 52; assign ranks 1 through 13. Positive rank sum=43; negative rank sum=48; total=91. Of 2^13 equally likely sign assignments, 3656 have W⁺≤43; double the lower tail (cap at 1): 0.89258.</p><p><strong>Answer: 0.89258</strong></p><h4>Example 3</h4><p>Observations: 22, 49, 50, 38, 52, 23, 39, 51, 19. Test symmetric centre 20. Find W⁺.</p><p>Order the absolute differences: 1, 2, 3, 18, 19, 29, 30, 31, 32; assign ranks 1 through 9. Positive rank sum=44; negative rank sum=1; total=45.</p><p><strong>Answer: 44</strong></p><h3>05 · Common errors and exam advice</h3><ul><li>Rank absolute differences, not signed differences; standard exact tables usually assume no ties.</li></ul><h3>06 · Check your understanding</h3><p>Complete the labs, then the mastery quiz; reattempt every wrong answer until mastery. Attempt the original exam-style practice without opening the solutions. Numerical options are rounded to 5 significant figures.</p><h3>07 · Further reading</h3><p>Refer to the textbook section listed at the top of this page. This is original supplementary material, not the textbook or official past papers.</p>",
    "zh": "<h2>单样本 Wilcoxon 符号秩检验</h2><h3>01 · 学习目标</h3><p>理解定义、选择适用方法、准确计算并结合情境解释结论。</p><h3>02 · 核心知识</h3><h4>11.3 单样本 Wilcoxon 符号秩检验</h4><p>对关于假设中心对称的连续分布，减去中心，剔除零差，按绝对差排序（并列取平均秩），分别求正负秩和。原假设下给定差值大小时正负符号等概率。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.3</b> \\(W^+=\\sum_{d_i>0}r_i,\\quad W^-=\\sum_{d_i<0}r_i,\\quad W^++W^-=n(n+1)/2\\)</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>观测值：1, 8, 15, 7, 9, 4, 45。检验对称中心 20。 求 min(W⁺,W⁻)。</p><p>绝对差升序为 5, 11, 12, 13, 16, 19, 25；依次赋秩 1 至 7。正秩和=7，负秩和=21，总和=28。</p><p><strong>答案：7</strong></p><h4>例题 2</h4><p>观测值：65, 10, 34, 42, 12, 5, -11, 13, 19, -32, -3, 37, 56。检验对称中心 20。 求精确双侧符号秩检验 p 值。</p><p>绝对差升序为 1, 7, 8, 10, 14, 15, 17, 22, 23, 31, 36, 45, 52；依次赋秩 1 至 13。正秩和=43，负秩和=48，总和=91。 在 2^13 种等概率符号组合中，有 3656 种使 W⁺≤43；双尾概率为 0.89258。</p><p><strong>答案：0.89258</strong></p><h4>例题 3</h4><p>观测值：22, 49, 50, 38, 52, 23, 39, 51, 19。检验对称中心 20。 求正秩和 W⁺。</p><p>绝对差升序为 1, 2, 3, 18, 19, 29, 30, 31, 32；依次赋秩 1 至 9。正秩和=44，负秩和=1，总和=45。</p><p><strong>答案：44</strong></p><h3>05 · 常见错误与考试建议</h3><ul><li>对绝对差排序，而非带符号差；标准精确表通常要求无并列。</li></ul><h3>06 · 自我检查</h3><p>完成互动实验和错题循环，直至全部答对。独立完成原创考试风格练习后再看解析。数值选项按 5 位有效数字显示。</p><h3>07 · 延伸阅读</h3><p>参阅本页顶部对应的教材章节。本讲义为原创辅助材料，不是教材原文或官方真题。</p>"
  },
  "quiz": [
    {
      "id": "c11-t03-q01",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "Rank signed differences.",
          "zh": "对带符号差排序。"
        },
        {
          "en": "Include zeros as the largest ranks.",
          "zh": "将零差作为最大秩。"
        },
        {
          "en": "Rank absolute nonzero differences.",
          "zh": "对非零差的绝对值排序。"
        },
        {
          "en": "The sum of positive and negative rank magnitudes is always zero.",
          "zh": "正负秩和的大小之和总为零。"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Rank absolute nonzero differences. For a continuous distribution symmetric about the hypothesised centre, subtract that centre, discard zero differences, rank absolute differences (average ranks for ties), and sum positive and negative ranks. Under the null the signs are equiprobable conditional on magnitudes.",
        "zh": "对非零差的绝对值排序。对关于假设中心对称的连续分布，减去中心，剔除零差，按绝对差排序（并列取平均秩），分别求正负秩和。原假设下给定差值大小时正负符号等概率。"
      }
    },
    {
      "id": "c11-t03-q02",
      "question": {
        "en": "Observations: 33, 34, 5, 57, 46, 1, 18, 16, 49, 23, -24. Test symmetric centre 20. Find min(W⁺,W⁻).",
        "zh": "观测值：33, 34, 5, 57, 46, 1, 18, 16, 49, 23, -24。检验对称中心 20。 求 min(W⁺,W⁻)。"
      },
      "options": [
        {
          "en": "28",
          "zh": "28"
        },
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
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Order the absolute differences: 2, 3, 4, 13, 14, 15, 19, 26, 29, 37, 44; assign ranks 1 through 11. Positive rank sum=38; negative rank sum=28; total=66.",
        "zh": "绝对差升序为 2, 3, 4, 13, 14, 15, 19, 26, 29, 37, 44；依次赋秩 1 至 11。正秩和=38，负秩和=28，总和=66。"
      }
    },
    {
      "id": "c11-t03-q03",
      "question": {
        "en": "Observations: -2, -14, -24, 25, 17, 9, 44, 26, 62, 49, 24, 3. Test symmetric centre 20. Find the exact two-sided signed-rank p-value.",
        "zh": "观测值：-2, -14, -24, 25, 17, 9, 44, 26, 62, 49, 24, 3。检验对称中心 20。 求精确双侧符号秩检验 p 值。"
      },
      "options": [
        {
          "en": "0.93948",
          "zh": "0.93948"
        },
        {
          "en": "0.68225",
          "zh": "0.68225"
        },
        {
          "en": "0.90967",
          "zh": "0.90967"
        },
        {
          "en": "0.45483",
          "zh": "0.45483"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Order the absolute differences: 3, 4, 5, 6, 11, 17, 22, 24, 29, 34, 42, 44; assign ranks 1 through 12. Positive rank sum=37; negative rank sum=41; total=78. Of 2^12 equally likely sign assignments, 1863 have W⁺≤37; double the lower tail (cap at 1): 0.90967.",
        "zh": "绝对差升序为 3, 4, 5, 6, 11, 17, 22, 24, 29, 34, 42, 44；依次赋秩 1 至 12。正秩和=37，负秩和=41，总和=78。 在 2^12 种等概率符号组合中，有 1863 种使 W⁺≤37；双尾概率为 0.90967。"
      }
    },
    {
      "id": "c11-t03-q04",
      "question": {
        "en": "Observations: 40, -15, 57, 28, 42, 63, 51, 30, 43, 8, 35, 2, -14. Test symmetric centre 20. Find W⁺.",
        "zh": "观测值：40, -15, 57, 28, 42, 63, 51, 30, 43, 8, 35, 2, -14。检验对称中心 20。 求正秩和 W⁺。"
      },
      "options": [
        {
          "en": "62",
          "zh": "62"
        },
        {
          "en": "71",
          "zh": "71"
        },
        {
          "en": "80",
          "zh": "80"
        },
        {
          "en": "53",
          "zh": "53"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Order the absolute differences: 8, 10, 12, 15, 18, 20, 22, 23, 31, 34, 35, 37, 43; assign ranks 1 through 13. Positive rank sum=62; negative rank sum=29; total=91.",
        "zh": "绝对差升序为 8, 10, 12, 15, 18, 20, 22, 23, 31, 34, 35, 37, 43；依次赋秩 1 至 13。正秩和=62，负秩和=29，总和=91。"
      }
    },
    {
      "id": "c11-t03-q05",
      "question": {
        "en": "Observations: 13, 14, -5, 37, 43, -4, 11. Test symmetric centre 20. Find min(W⁺,W⁻).",
        "zh": "观测值：13, 14, -5, 37, 43, -4, 11。检验对称中心 20。 求 min(W⁺,W⁻)。"
      },
      "options": [
        {
          "en": "8",
          "zh": "8"
        },
        {
          "en": "9",
          "zh": "9"
        },
        {
          "en": "11",
          "zh": "11"
        },
        {
          "en": "10",
          "zh": "10"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Order the absolute differences: 6, 7, 9, 17, 23, 24, 25; assign ranks 1 through 7. Positive rank sum=9; negative rank sum=19; total=28.",
        "zh": "绝对差升序为 6, 7, 9, 17, 23, 24, 25；依次赋秩 1 至 7。正秩和=9，负秩和=19，总和=28。"
      }
    },
    {
      "id": "c11-t03-q06",
      "question": {
        "en": "Observations: 5, -19, 52, 36, -8, 7, 21, 40, -17, 49. Test symmetric centre 20. Find the exact two-sided signed-rank p-value.",
        "zh": "观测值：5, -19, 52, 36, -8, 7, 21, 40, -17, 49。检验对称中心 20。 求精确双侧符号秩检验 p 值。"
      },
      "options": [
        {
          "en": "0.89662",
          "zh": "0.89662"
        },
        {
          "en": "0.8457",
          "zh": "0.8457"
        },
        {
          "en": "0.42285",
          "zh": "0.42285"
        },
        {
          "en": "0.63428",
          "zh": "0.63428"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Order the absolute differences: 1, 13, 15, 16, 20, 28, 29, 32, 37, 39; assign ranks 1 through 10. Positive rank sum=25; negative rank sum=30; total=55. Of 2^10 equally likely sign assignments, 433 have W⁺≤25; double the lower tail (cap at 1): 0.8457.",
        "zh": "绝对差升序为 1, 13, 15, 16, 20, 28, 29, 32, 37, 39；依次赋秩 1 至 10。正秩和=25，负秩和=30，总和=55。 在 2^10 种等概率符号组合中，有 433 种使 W⁺≤25；双尾概率为 0.8457。"
      }
    },
    {
      "id": "c11-t03-q07",
      "question": {
        "en": "Observations: 39, 11, 40, 48, 33, 14, 10. Test symmetric centre 20. Find W⁺.",
        "zh": "观测值：39, 11, 40, 48, 33, 14, 10。检验对称中心 20。 求正秩和 W⁺。"
      },
      "options": [
        {
          "en": "28",
          "zh": "28"
        },
        {
          "en": "22",
          "zh": "22"
        },
        {
          "en": "19",
          "zh": "19"
        },
        {
          "en": "25",
          "zh": "25"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Order the absolute differences: 6, 9, 10, 13, 19, 20, 28; assign ranks 1 through 7. Positive rank sum=22; negative rank sum=6; total=28.",
        "zh": "绝对差升序为 6, 9, 10, 13, 19, 20, 28；依次赋秩 1 至 7。正秩和=22，负秩和=6，总和=28。"
      }
    },
    {
      "id": "c11-t03-q08",
      "question": {
        "en": "Observations: 55, 40, 64, -22, -11, -32, 71, 37, -25, 57, 38, 8, 15. Test symmetric centre 20. Find min(W⁺,W⁻).",
        "zh": "观测值：55, 40, 64, -22, -11, -32, 71, 37, -25, 57, 38, 8, 15。检验对称中心 20。 求 min(W⁺,W⁻)。"
      },
      "options": [
        {
          "en": "54",
          "zh": "54"
        },
        {
          "en": "42",
          "zh": "42"
        },
        {
          "en": "36",
          "zh": "36"
        },
        {
          "en": "48",
          "zh": "48"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Order the absolute differences: 5, 12, 17, 18, 20, 31, 35, 37, 42, 44, 45, 51, 52; assign ranks 1 through 13. Positive rank sum=49; negative rank sum=42; total=91.",
        "zh": "绝对差升序为 5, 12, 17, 18, 20, 31, 35, 37, 42, 44, 45, 51, 52；依次赋秩 1 至 13。正秩和=49，负秩和=42，总和=91。"
      }
    },
    {
      "id": "c11-t03-q09",
      "question": {
        "en": "Observations: 31, 21, 1, 23, 15, 58, -12, 62, 40, -8, 44, -15. Test symmetric centre 20. Find the exact two-sided signed-rank p-value.",
        "zh": "观测值：31, 21, 1, 23, 15, 58, -12, 62, 40, -8, 44, -15。检验对称中心 20。 求精确双侧符号秩检验 p 值。"
      },
      "options": [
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
        },
        {
          "en": "0.39551",
          "zh": "0.39551"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Order the absolute differences: 1, 3, 5, 11, 19, 20, 24, 28, 32, 35, 38, 42; assign ranks 1 through 12. Positive rank sum=43; negative rank sum=35; total=78. Of 2^12 equally likely sign assignments, 1620 have W⁺≤35; double the lower tail (cap at 1): 0.79102.",
        "zh": "绝对差升序为 1, 3, 5, 11, 19, 20, 24, 28, 32, 35, 38, 42；依次赋秩 1 至 12。正秩和=43，负秩和=35，总和=78。 在 2^12 种等概率符号组合中，有 1620 种使 W⁺≤35；双尾概率为 0.79102。"
      }
    },
    {
      "id": "c11-t03-q10",
      "question": {
        "en": "Observations: 38, 39, 6, -6, -5, 50, 24, 28, 10, 9. Test symmetric centre 20. Find W⁺.",
        "zh": "观测值：38, 39, 6, -6, -5, 50, 24, 28, 10, 9。检验对称中心 20。 求正秩和 W⁺。"
      },
      "options": [
        {
          "en": "22",
          "zh": "22"
        },
        {
          "en": "30",
          "zh": "30"
        },
        {
          "en": "34",
          "zh": "34"
        },
        {
          "en": "26",
          "zh": "26"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Order the absolute differences: 4, 8, 10, 11, 14, 18, 19, 25, 26, 30; assign ranks 1 through 10. Positive rank sum=26; negative rank sum=29; total=55.",
        "zh": "绝对差升序为 4, 8, 10, 11, 14, 18, 19, 25, 26, 30；依次赋秩 1 至 10。正秩和=26，负秩和=29，总和=55。"
      }
    },
    {
      "id": "c11-t03-q11",
      "question": {
        "en": "Observations: 21, 42, -26, -36, 73, 72, 12, 40, 64, 32, -4, 60, 57, 56. Test symmetric centre 20. Find min(W⁺,W⁻).",
        "zh": "观测值：21, 42, -26, -36, 73, 72, 12, 40, 64, 32, -4, 60, 57, 56。检验对称中心 20。 求 min(W⁺,W⁻)。"
      },
      "options": [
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
        },
        {
          "en": "28",
          "zh": "28"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Order the absolute differences: 1, 8, 12, 20, 22, 24, 36, 37, 40, 44, 46, 52, 53, 56; assign ranks 1 through 14. Positive rank sum=72; negative rank sum=33; total=105.",
        "zh": "绝对差升序为 1, 8, 12, 20, 22, 24, 36, 37, 40, 44, 46, 52, 53, 56；依次赋秩 1 至 14。正秩和=72，负秩和=33，总和=105。"
      }
    },
    {
      "id": "c11-t03-q12",
      "question": {
        "en": "Observations: -3, 44, 24, -12, 27, 41, 51, 7. Test symmetric centre 20. Find the exact two-sided signed-rank p-value.",
        "zh": "观测值：-3, 44, 24, -12, 27, 41, 51, 7。检验对称中心 20。 求精确双侧符号秩检验 p 值。"
      },
      "options": [
        {
          "en": "0.84375",
          "zh": "0.84375"
        },
        {
          "en": "0.42188",
          "zh": "0.42188"
        },
        {
          "en": "0.63281",
          "zh": "0.63281"
        },
        {
          "en": "0.89531",
          "zh": "0.89531"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Order the absolute differences: 4, 7, 13, 21, 23, 24, 31, 32; assign ranks 1 through 8. Positive rank sum=20; negative rank sum=16; total=36. Of 2^8 equally likely sign assignments, 108 have W⁺≤16; double the lower tail (cap at 1): 0.84375.",
        "zh": "绝对差升序为 4, 7, 13, 21, 23, 24, 31, 32；依次赋秩 1 至 8。正秩和=20，负秩和=16，总和=36。 在 2^8 种等概率符号组合中，有 108 种使 W⁺≤16；双尾概率为 0.84375。"
      }
    },
    {
      "id": "c11-t03-q13",
      "question": {
        "en": "Observations: 61, 18, 17, 40, 24, 15, -3, -5, -12, -19, 49. Test symmetric centre 20. Find W⁺.",
        "zh": "观测值：61, 18, 17, 40, 24, 15, -3, -5, -12, -19, 49。检验对称中心 20。 求正秩和 W⁺。"
      },
      "options": [
        {
          "en": "27",
          "zh": "27"
        },
        {
          "en": "23",
          "zh": "23"
        },
        {
          "en": "31",
          "zh": "31"
        },
        {
          "en": "35",
          "zh": "35"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Order the absolute differences: 2, 3, 4, 5, 20, 23, 25, 29, 32, 39, 41; assign ranks 1 through 11. Positive rank sum=27; negative rank sum=39; total=66.",
        "zh": "绝对差升序为 2, 3, 4, 5, 20, 23, 25, 29, 32, 39, 41；依次赋秩 1 至 11。正秩和=27，负秩和=39，总和=66。"
      }
    },
    {
      "id": "c11-t03-q14",
      "question": {
        "en": "Observations: 16, 41, 43, 11, -18, 9, 53, 5, 46, -8, 63. Test symmetric centre 20. Find min(W⁺,W⁻).",
        "zh": "观测值：16, 41, 43, 11, -18, 9, 53, 5, 46, -8, 63。检验对称中心 20。 求 min(W⁺,W⁻)。"
      },
      "options": [
        {
          "en": "32",
          "zh": "32"
        },
        {
          "en": "24",
          "zh": "24"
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
        "en": "Order the absolute differences: 4, 9, 11, 15, 21, 23, 26, 28, 33, 38, 43; assign ranks 1 through 11. Positive rank sum=38; negative rank sum=28; total=66.",
        "zh": "绝对差升序为 4, 9, 11, 15, 21, 23, 26, 28, 33, 38, 43；依次赋秩 1 至 11。正秩和=38，负秩和=28，总和=66。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Single-sample Wilcoxon signed-rank test",
        "zh": "1. 单样本 Wilcoxon 符号秩检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-t03-P1 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-t03-P1 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Observations: 15, -17, -32, -19, 60, 40, 54, -18, 64, 38, -29, -25, 39. Test symmetric centre 20. Find min(W⁺,W⁻).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>观测值：15, -17, -32, -19, 60, 40, 54, -18, 64, 38, -29, -25, 39。检验对称中心 20。 求 min(W⁺,W⁻)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(W^+=\\sum_{d_i>0}r_i,\\quad W^-=\\sum_{d_i<0}r_i,\\quad W^++W^-=n(n+1)/2\\) [1]</p><p><b>(b)</b> Order the absolute differences: 5, 18, 19, 20, 34, 37, 38, 39, 40, 44, 45, 49, 52; assign ranks 1 through 13. Positive rank sum=33; negative rank sum=58; total=91. <strong>33</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(W^+=\\sum_{d_i>0}r_i,\\quad W^-=\\sum_{d_i<0}r_i,\\quad W^++W^-=n(n+1)/2\\) [1]</p><p><b>(b)</b> 绝对差升序为 5, 18, 19, 20, 34, 37, 38, 39, 40, 44, 45, 49, 52；依次赋秩 1 至 13。正秩和=33，负秩和=58，总和=91。 <strong>33</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "2. Single-sample Wilcoxon signed-rank test",
        "zh": "2. 单样本 Wilcoxon 符号秩检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-t03-P2 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-t03-P2 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Observations: 2, 12, 50, 35, 75, -25, 3, 24, -29, 59, -32, 13, 46, 54. Test symmetric centre 20. Find the exact two-sided signed-rank p-value.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>观测值：2, 12, 50, 35, 75, -25, 3, 24, -29, 59, -32, 13, 46, 54。检验对称中心 20。 求精确双侧符号秩检验 p 值。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(W^+=\\sum_{d_i>0}r_i,\\quad W^-=\\sum_{d_i<0}r_i,\\quad W^++W^-=n(n+1)/2\\) [1]</p><p><b>(b)</b> Order the absolute differences: 4, 7, 8, 15, 17, 18, 26, 30, 34, 39, 45, 49, 52, 55; assign ranks 1 through 14. Positive rank sum=53; negative rank sum=52; total=105. Of 2^14 equally likely sign assignments, 8192 have W⁺≤52; double the lower tail (cap at 1): 1. <strong>1</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(W^+=\\sum_{d_i>0}r_i,\\quad W^-=\\sum_{d_i<0}r_i,\\quad W^++W^-=n(n+1)/2\\) [1]</p><p><b>(b)</b> 绝对差升序为 4, 7, 8, 15, 17, 18, 26, 30, 34, 39, 45, 49, 52, 55；依次赋秩 1 至 14。正秩和=53，负秩和=52，总和=105。 在 2^14 种等概率符号组合中，有 8192 种使 W⁺≤52；双尾概率为 1。 <strong>1</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "3. Single-sample Wilcoxon signed-rank test",
        "zh": "3. 单样本 Wilcoxon 符号秩检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-t03-P3 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-t03-P3 · 非官方真题"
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
        "en": "4. Single-sample Wilcoxon signed-rank test",
        "zh": "4. 单样本 Wilcoxon 符号秩检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-t03-P4 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-t03-P4 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Observations: 16, 10, -9, -6, -5, -3, 21, -20, 38, 56. Test symmetric centre 20. Find min(W⁺,W⁻).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>观测值：16, 10, -9, -6, -5, -3, 21, -20, 38, 56。检验对称中心 20。 求 min(W⁺,W⁻)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(W^+=\\sum_{d_i>0}r_i,\\quad W^-=\\sum_{d_i<0}r_i,\\quad W^++W^-=n(n+1)/2\\) [1]</p><p><b>(b)</b> Order the absolute differences: 1, 4, 10, 18, 23, 25, 26, 29, 36, 40; assign ranks 1 through 10. Positive rank sum=14; negative rank sum=41; total=55. <strong>14</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(W^+=\\sum_{d_i>0}r_i,\\quad W^-=\\sum_{d_i<0}r_i,\\quad W^++W^-=n(n+1)/2\\) [1]</p><p><b>(b)</b> 绝对差升序为 1, 4, 10, 18, 23, 25, 26, 29, 36, 40；依次赋秩 1 至 10。正秩和=14，负秩和=41，总和=55。 <strong>14</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "5. Single-sample Wilcoxon signed-rank test",
        "zh": "5. 单样本 Wilcoxon 符号秩检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-t03-P5 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-t03-P5 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Observations: 4, -7, 55, 32, 48, -14, 64, 44, 16, 18, 27, 26. Test symmetric centre 20. Find the exact two-sided signed-rank p-value.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>观测值：4, -7, 55, 32, 48, -14, 64, 44, 16, 18, 27, 26。检验对称中心 20。 求精确双侧符号秩检验 p 值。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(W^+=\\sum_{d_i>0}r_i,\\quad W^-=\\sum_{d_i<0}r_i,\\quad W^++W^-=n(n+1)/2\\) [1]</p><p><b>(b)</b> Order the absolute differences: 2, 4, 6, 7, 12, 16, 24, 27, 28, 34, 35, 44; assign ranks 1 through 12. Positive rank sum=51; negative rank sum=27; total=78. Of 2^12 equally likely sign assignments, 779 have W⁺≤27; double the lower tail (cap at 1): 0.38037. <strong>0.38037</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(W^+=\\sum_{d_i>0}r_i,\\quad W^-=\\sum_{d_i<0}r_i,\\quad W^++W^-=n(n+1)/2\\) [1]</p><p><b>(b)</b> 绝对差升序为 2, 4, 6, 7, 12, 16, 24, 27, 28, 34, 35, 44；依次赋秩 1 至 12。正秩和=51，负秩和=27，总和=78。 在 2^12 种等概率符号组合中，有 779 种使 W⁺≤27；双尾概率为 0.38037。 <strong>0.38037</strong> [3]</p>"
      }
    }
  ],
  "references": []
};
