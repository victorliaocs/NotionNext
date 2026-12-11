window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c11-t06"] = {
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
        "en": "Wilcoxon rank-sum test · Explore 1",
        "zh": "Wilcoxon 秩和检验 · 方法探究 1"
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
        "en": "Wilcoxon rank-sum test · Explore 2",
        "zh": "Wilcoxon 秩和检验 · 方法探究 2"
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
    "en": "<h2>Wilcoxon rank-sum test</h2><h3>01 · Learning objectives</h3><p>Understand the definitions, select a valid method, calculate accurately, and interpret results in context.</p><h3>02 · Core concepts</h3><h4>11.6 Wilcoxon rank-sum test</h4><p>Pool two independent samples, assign ranks from smallest to largest, and sum ranks for one group. Under identical continuous distributions the group labels are exchangeable. With similar shapes a location-shift interpretation is possible.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.6</b> \\(R_A=\\sum_{i\\in A}r_i,\\quad U_A=R_A-n_A(n_A+1)/2,\\quad U_A+U_B=n_A n_B\\)</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>Independent samples A: 11, 15, 31, 66; B: 19, 28, 40, 43, 49, 65 (no ties). Find U_A.</p><p>Combined ranks for A: 1, 2, 5, 10; R_A=18; U_A=18−4(4+1)/2=8.</p><p><strong>Answer: 8</strong></p><h4>Example 2</h4><p>Independent samples A: 34, 42, 53, 63, 67, 68; B: 14, 28, 55, 58, 62 (no ties). Find the exact two-sided rank-sum p-value.</p><p>Combined ranks for A: 3, 4, 5, 9, 10, 11; R_A=42; U_A=42−6(6+1)/2=21. Enumerate the C(11,6) possible allocations of ranks to A under H₀; the two-sided tail probability is 0.329.</p><p><strong>Answer: 0.329</strong></p><h4>Example 3</h4><p>Independent samples A: 12, 31, 39, 58, 61, 68, 73; B: 22, 32, 40, 77, 78 (no ties). Find R_A.</p><p>Combined ranks for A: 1, 3, 5, 7, 8, 9, 10; R_A=43; U_A=43−7(7+1)/2=15.</p><p><strong>Answer: 43</strong></p><h3>05 · Common errors and exam advice</h3><ul><li>Do not use the signed-rank test on unrelated samples.</li></ul><h3>06 · Check your understanding</h3><p>Complete the labs, then the mastery quiz; reattempt every wrong answer until mastery. Attempt the original exam-style practice without opening the solutions. Numerical options are rounded to 5 significant figures.</p><h3>07 · Further reading</h3><p>Refer to the textbook section listed at the top of this page. This is original supplementary material, not the textbook or official past papers.</p>",
    "zh": "<h2>Wilcoxon 秩和检验</h2><h3>01 · 学习目标</h3><p>理解定义、选择适用方法、准确计算并结合情境解释结论。</p><h3>02 · 核心知识</h3><h4>11.6 Wilcoxon 秩和检验</h4><p>合并两个独立样本，从小到大排序，求其中一组的秩和。相同连续分布的原假设下组标签可交换；分布形状相似时可解释为位置差异。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.6</b> \\(R_A=\\sum_{i\\in A}r_i,\\quad U_A=R_A-n_A(n_A+1)/2,\\quad U_A+U_B=n_A n_B\\)</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>独立样本 A：11, 15, 31, 66；B：19, 28, 40, 43, 49, 65（无并列）。 求 U_A。</p><p>A 的合并秩：1, 2, 5, 10；R_A=18；U_A=18−4(4+1)/2=8。</p><p><strong>答案：8</strong></p><h4>例题 2</h4><p>独立样本 A：34, 42, 53, 63, 67, 68；B：14, 28, 55, 58, 62（无并列）。 求精确双侧秩和检验 p 值。</p><p>A 的合并秩：3, 4, 5, 9, 10, 11；R_A=42；U_A=42−6(6+1)/2=21。 在 H₀ 下枚举 C(11,6) 种秩分配，双侧尾概率为 0.329。</p><p><strong>答案：0.329</strong></p><h4>例题 3</h4><p>独立样本 A：12, 31, 39, 58, 61, 68, 73；B：22, 32, 40, 77, 78（无并列）。 求 A 的秩和 R_A。</p><p>A 的合并秩：1, 3, 5, 7, 8, 9, 10；R_A=43；U_A=43−7(7+1)/2=15。</p><p><strong>答案：43</strong></p><h3>05 · 常见错误与考试建议</h3><ul><li>不要对无配对关系的独立样本使用符号秩检验。</li></ul><h3>06 · 自我检查</h3><p>完成互动实验和错题循环，直至全部答对。独立完成原创考试风格练习后再看解析。数值选项按 5 位有效数字显示。</p><h3>07 · 延伸阅读</h3><p>参阅本页顶部对应的教材章节。本讲义为原创辅助材料，不是教材原文或官方真题。</p>"
  },
  "quiz": [
    {
      "id": "c11-t06-q01",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "Compute arbitrary paired differences.",
          "zh": "任意构造配对差值。"
        },
        {
          "en": "U_A+U_B=0.",
          "zh": "U_A+U_B=0。"
        },
        {
          "en": "The rank-sum test pools independent groups for ranking.",
          "zh": "秩和检验合并独立样本进行排序。"
        },
        {
          "en": "Rank the two groups separately.",
          "zh": "两组分别排序。"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The rank-sum test pools independent groups for ranking. Pool two independent samples, assign ranks from smallest to largest, and sum ranks for one group. Under identical continuous distributions the group labels are exchangeable. With similar shapes a location-shift interpretation is possible.",
        "zh": "秩和检验合并独立样本进行排序。合并两个独立样本，从小到大排序，求其中一组的秩和。相同连续分布的原假设下组标签可交换；分布形状相似时可解释为位置差异。"
      }
    },
    {
      "id": "c11-t06-q02",
      "question": {
        "en": "Independent samples A: 17, 40, 46, 57; B: 18, 58, 65, 77, 78 (no ties). Find U_A.",
        "zh": "独立样本 A：17, 40, 46, 57；B：18, 58, 65, 77, 78（无并列）。 求 U_A。"
      },
      "options": [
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
        },
        {
          "en": "2",
          "zh": "2"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Combined ranks for A: 1, 3, 4, 5; R_A=13; U_A=13−4(4+1)/2=3.",
        "zh": "A 的合并秩：1, 3, 4, 5；R_A=13；U_A=13−4(4+1)/2=3。"
      }
    },
    {
      "id": "c11-t06-q03",
      "question": {
        "en": "Independent samples A: 20, 22, 31, 54, 64, 66, 73; B: 11, 14, 30, 39, 65, 78 (no ties). Find the exact two-sided rank-sum p-value.",
        "zh": "独立样本 A：20, 22, 31, 54, 64, 66, 73；B：11, 14, 30, 39, 65, 78（无并列）。 求精确双侧秩和检验 p 值。"
      },
      "options": [
        {
          "en": "0.7509",
          "zh": "0.7509"
        },
        {
          "en": "0.47116",
          "zh": "0.47116"
        },
        {
          "en": "0.31411",
          "zh": "0.31411"
        },
        {
          "en": "0.62821",
          "zh": "0.62821"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Combined ranks for A: 3, 4, 6, 8, 9, 11, 12; R_A=53; U_A=53−7(7+1)/2=25. Enumerate the C(13,7) possible allocations of ranks to A under H₀; the two-sided tail probability is 0.62821.",
        "zh": "A 的合并秩：3, 4, 6, 8, 9, 11, 12；R_A=53；U_A=53−7(7+1)/2=25。 在 H₀ 下枚举 C(13,7) 种秩分配，双侧尾概率为 0.62821。"
      }
    },
    {
      "id": "c11-t06-q04",
      "question": {
        "en": "Independent samples A: 13, 24, 36, 49, 53, 67; B: 14, 29, 40, 57, 63, 65, 72 (no ties). Find R_A.",
        "zh": "独立样本 A：13, 24, 36, 49, 53, 67；B：14, 29, 40, 57, 63, 65, 72（无并列）。 求 A 的秩和 R_A。"
      },
      "options": [
        {
          "en": "46",
          "zh": "46"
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
          "en": "36",
          "zh": "36"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Combined ranks for A: 1, 3, 5, 7, 8, 12; R_A=36; U_A=36−6(6+1)/2=15.",
        "zh": "A 的合并秩：1, 3, 5, 7, 8, 12；R_A=36；U_A=36−6(6+1)/2=15。"
      }
    },
    {
      "id": "c11-t06-q05",
      "question": {
        "en": "Independent samples A: 14, 20, 27, 31, 64, 68; B: 24, 47, 51, 53, 57, 67 (no ties). Find U_A.",
        "zh": "独立样本 A：14, 20, 27, 31, 64, 68；B：24, 47, 51, 53, 57, 67（无并列）。 求 U_A。"
      },
      "options": [
        {
          "en": "17",
          "zh": "17"
        },
        {
          "en": "11",
          "zh": "11"
        },
        {
          "en": "13",
          "zh": "13"
        },
        {
          "en": "15",
          "zh": "15"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Combined ranks for A: 1, 2, 4, 5, 10, 12; R_A=34; U_A=34−6(6+1)/2=13.",
        "zh": "A 的合并秩：1, 2, 4, 5, 10, 12；R_A=34；U_A=34−6(6+1)/2=13。"
      }
    },
    {
      "id": "c11-t06-q06",
      "question": {
        "en": "Independent samples A: 17, 47, 52, 61, 68, 72; B: 23, 35, 38, 43, 56 (no ties). Find the exact two-sided rank-sum p-value.",
        "zh": "独立样本 A：17, 47, 52, 61, 68, 72；B：23, 35, 38, 43, 56（无并列）。 求精确双侧秩和检验 p 值。"
      },
      "options": [
        {
          "en": "0.44892",
          "zh": "0.44892"
        },
        {
          "en": "0.17749",
          "zh": "0.17749"
        },
        {
          "en": "0.088745",
          "zh": "0.088745"
        },
        {
          "en": "0.13312",
          "zh": "0.13312"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Combined ranks for A: 1, 6, 7, 9, 10, 11; R_A=44; U_A=44−6(6+1)/2=23. Enumerate the C(11,6) possible allocations of ranks to A under H₀; the two-sided tail probability is 0.17749.",
        "zh": "A 的合并秩：1, 6, 7, 9, 10, 11；R_A=44；U_A=44−6(6+1)/2=23。 在 H₀ 下枚举 C(11,6) 种秩分配，双侧尾概率为 0.17749。"
      }
    },
    {
      "id": "c11-t06-q07",
      "question": {
        "en": "Independent samples A: 12, 25, 41, 42, 50, 57, 68; B: 20, 23, 47, 55, 64, 65 (no ties). Find R_A.",
        "zh": "独立样本 A：12, 25, 41, 42, 50, 57, 68；B：20, 23, 47, 55, 64, 65（无并列）。 求 A 的秩和 R_A。"
      },
      "options": [
        {
          "en": "40",
          "zh": "40"
        },
        {
          "en": "54",
          "zh": "54"
        },
        {
          "en": "61",
          "zh": "61"
        },
        {
          "en": "47",
          "zh": "47"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Combined ranks for A: 1, 4, 5, 6, 8, 10, 13; R_A=47; U_A=47−7(7+1)/2=19.",
        "zh": "A 的合并秩：1, 4, 5, 6, 8, 10, 13；R_A=47；U_A=47−7(7+1)/2=19。"
      }
    },
    {
      "id": "c11-t06-q08",
      "question": {
        "en": "Independent samples A: 14, 27, 28, 33, 66; B: 30, 31, 36, 44, 52, 54, 68 (no ties). Find U_A.",
        "zh": "独立样本 A：14, 27, 28, 33, 66；B：30, 31, 36, 44, 52, 54, 68（无并列）。 求 U_A。"
      },
      "options": [
        {
          "en": "7",
          "zh": "7"
        },
        {
          "en": "9",
          "zh": "9"
        },
        {
          "en": "10",
          "zh": "10"
        },
        {
          "en": "8",
          "zh": "8"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Combined ranks for A: 1, 2, 3, 6, 11; R_A=23; U_A=23−5(5+1)/2=8.",
        "zh": "A 的合并秩：1, 2, 3, 6, 11；R_A=23；U_A=23−5(5+1)/2=8。"
      }
    },
    {
      "id": "c11-t06-q09",
      "question": {
        "en": "Independent samples A: 13, 19, 36, 41, 50, 60; B: 25, 30, 74, 79 (no ties). Find the exact two-sided rank-sum p-value.",
        "zh": "独立样本 A：13, 19, 36, 41, 50, 60；B：25, 30, 74, 79（无并列）。 求精确双侧秩和检验 p 值。"
      },
      "options": [
        {
          "en": "0.47619",
          "zh": "0.47619"
        },
        {
          "en": "0.35714",
          "zh": "0.35714"
        },
        {
          "en": "0.2381",
          "zh": "0.2381"
        },
        {
          "en": "0.64905",
          "zh": "0.64905"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Combined ranks for A: 1, 2, 5, 6, 7, 8; R_A=29; U_A=29−6(6+1)/2=8. Enumerate the C(10,6) possible allocations of ranks to A under H₀; the two-sided tail probability is 0.47619.",
        "zh": "A 的合并秩：1, 2, 5, 6, 7, 8；R_A=29；U_A=29−6(6+1)/2=8。 在 H₀ 下枚举 C(10,6) 种秩分配，双侧尾概率为 0.47619。"
      }
    },
    {
      "id": "c11-t06-q10",
      "question": {
        "en": "Independent samples A: 13, 19, 40, 64; B: 10, 32, 34, 36, 51, 55, 59 (no ties). Find R_A.",
        "zh": "独立样本 A：13, 19, 40, 64；B：10, 32, 34, 36, 51, 55, 59（无并列）。 求 A 的秩和 R_A。"
      },
      "options": [
        {
          "en": "29",
          "zh": "29"
        },
        {
          "en": "23",
          "zh": "23"
        },
        {
          "en": "20",
          "zh": "20"
        },
        {
          "en": "26",
          "zh": "26"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Combined ranks for A: 2, 3, 7, 11; R_A=23; U_A=23−4(4+1)/2=13.",
        "zh": "A 的合并秩：2, 3, 7, 11；R_A=23；U_A=23−4(4+1)/2=13。"
      }
    },
    {
      "id": "c11-t06-q11",
      "question": {
        "en": "Independent samples A: 13, 27, 31, 35, 39, 55; B: 36, 45, 49, 63, 65 (no ties). Find U_A.",
        "zh": "独立样本 A：13, 27, 31, 35, 39, 55；B：36, 45, 49, 63, 65（无并列）。 求 U_A。"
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
        "en": "Combined ranks for A: 1, 2, 3, 4, 6, 9; R_A=25; U_A=25−6(6+1)/2=4.",
        "zh": "A 的合并秩：1, 2, 3, 4, 6, 9；R_A=25；U_A=25−6(6+1)/2=4。"
      }
    },
    {
      "id": "c11-t06-q12",
      "question": {
        "en": "Independent samples A: 24, 42, 43, 52, 55; B: 26, 27, 45, 46, 57, 67, 71 (no ties). Find the exact two-sided rank-sum p-value.",
        "zh": "独立样本 A：24, 42, 43, 52, 55；B：26, 27, 45, 46, 57, 67, 71（无并列）。 求精确双侧秩和检验 p 值。"
      },
      "options": [
        {
          "en": "0.43182",
          "zh": "0.43182"
        },
        {
          "en": "0.61932",
          "zh": "0.61932"
        },
        {
          "en": "0.21591",
          "zh": "0.21591"
        },
        {
          "en": "0.32386",
          "zh": "0.32386"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Combined ranks for A: 1, 4, 5, 8, 9; R_A=27; U_A=27−5(5+1)/2=12. Enumerate the C(12,5) possible allocations of ranks to A under H₀; the two-sided tail probability is 0.43182.",
        "zh": "A 的合并秩：1, 4, 5, 8, 9；R_A=27；U_A=27−5(5+1)/2=12。 在 H₀ 下枚举 C(12,5) 种秩分配，双侧尾概率为 0.43182。"
      }
    },
    {
      "id": "c11-t06-q13",
      "question": {
        "en": "Independent samples A: 25, 36, 50, 69; B: 10, 12, 53, 58, 77 (no ties). Find R_A.",
        "zh": "独立样本 A：25, 36, 50, 69；B：10, 12, 53, 58, 77（无并列）。 求 A 的秩和 R_A。"
      },
      "options": [
        {
          "en": "23",
          "zh": "23"
        },
        {
          "en": "17",
          "zh": "17"
        },
        {
          "en": "26",
          "zh": "26"
        },
        {
          "en": "20",
          "zh": "20"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Combined ranks for A: 3, 4, 5, 8; R_A=20; U_A=20−4(4+1)/2=10.",
        "zh": "A 的合并秩：3, 4, 5, 8；R_A=20；U_A=20−4(4+1)/2=10。"
      }
    },
    {
      "id": "c11-t06-q14",
      "question": {
        "en": "Independent samples A: 20, 52, 53, 58, 76; B: 12, 13, 44, 49, 77 (no ties). Find U_A.",
        "zh": "独立样本 A：20, 52, 53, 58, 76；B：12, 13, 44, 49, 77（无并列）。 求 U_A。"
      },
      "options": [
        {
          "en": "18",
          "zh": "18"
        },
        {
          "en": "21",
          "zh": "21"
        },
        {
          "en": "24",
          "zh": "24"
        },
        {
          "en": "15",
          "zh": "15"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Combined ranks for A: 3, 6, 7, 8, 9; R_A=33; U_A=33−5(5+1)/2=18.",
        "zh": "A 的合并秩：3, 6, 7, 8, 9；R_A=33；U_A=33−5(5+1)/2=18。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Wilcoxon rank-sum test",
        "zh": "1. Wilcoxon 秩和检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-t06-P1 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-t06-P1 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent samples A: 11, 19, 26, 28, 36, 68, 71; B: 42, 43, 67, 74 (no ties). Find U_A.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>独立样本 A：11, 19, 26, 28, 36, 68, 71；B：42, 43, 67, 74（无并列）。 求 U_A。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(R_A=\\sum_{i\\in A}r_i,\\quad U_A=R_A-n_A(n_A+1)/2,\\quad U_A+U_B=n_A n_B\\) [1]</p><p><b>(b)</b> Combined ranks for A: 1, 2, 3, 4, 5, 9, 10; R_A=34; U_A=34−7(7+1)/2=6. <strong>6</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(R_A=\\sum_{i\\in A}r_i,\\quad U_A=R_A-n_A(n_A+1)/2,\\quad U_A+U_B=n_A n_B\\) [1]</p><p><b>(b)</b> A 的合并秩：1, 2, 3, 4, 5, 9, 10；R_A=34；U_A=34−7(7+1)/2=6。 <strong>6</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "2. Wilcoxon rank-sum test",
        "zh": "2. Wilcoxon 秩和检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-t06-P2 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-t06-P2 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent samples A: 20, 23, 43, 45, 56, 75, 79; B: 41, 47, 62, 77 (no ties). Find the exact two-sided rank-sum p-value.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>独立样本 A：20, 23, 43, 45, 56, 75, 79；B：41, 47, 62, 77（无并列）。 求精确双侧秩和检验 p 值。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(R_A=\\sum_{i\\in A}r_i,\\quad U_A=R_A-n_A(n_A+1)/2,\\quad U_A+U_B=n_A n_B\\) [1]</p><p><b>(b)</b> Combined ranks for A: 1, 2, 4, 5, 7, 9, 11; R_A=39; U_A=39−7(7+1)/2=11. Enumerate the C(11,7) possible allocations of ranks to A under H₀; the two-sided tail probability is 0.64848. <strong>0.64848</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(R_A=\\sum_{i\\in A}r_i,\\quad U_A=R_A-n_A(n_A+1)/2,\\quad U_A+U_B=n_A n_B\\) [1]</p><p><b>(b)</b> A 的合并秩：1, 2, 4, 5, 7, 9, 11；R_A=39；U_A=39−7(7+1)/2=11。 在 H₀ 下枚举 C(11,7) 种秩分配，双侧尾概率为 0.64848。 <strong>0.64848</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "3. Wilcoxon rank-sum test",
        "zh": "3. Wilcoxon 秩和检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-t06-P3 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-t06-P3 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent samples A: 13, 15, 23, 36, 66, 76; B: 19, 34, 39, 57, 73 (no ties). Find R_A.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>独立样本 A：13, 15, 23, 36, 66, 76；B：19, 34, 39, 57, 73（无并列）。 求 A 的秩和 R_A。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(R_A=\\sum_{i\\in A}r_i,\\quad U_A=R_A-n_A(n_A+1)/2,\\quad U_A+U_B=n_A n_B\\) [1]</p><p><b>(b)</b> Combined ranks for A: 1, 2, 4, 6, 9, 11; R_A=33; U_A=33−6(6+1)/2=12. <strong>33</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(R_A=\\sum_{i\\in A}r_i,\\quad U_A=R_A-n_A(n_A+1)/2,\\quad U_A+U_B=n_A n_B\\) [1]</p><p><b>(b)</b> A 的合并秩：1, 2, 4, 6, 9, 11；R_A=33；U_A=33−6(6+1)/2=12。 <strong>33</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "4. Wilcoxon rank-sum test",
        "zh": "4. Wilcoxon 秩和检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-t06-P4 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-t06-P4 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent samples A: 21, 43, 44, 55, 58, 79; B: 14, 22, 23, 25, 33, 47, 61 (no ties). Find U_A.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>独立样本 A：21, 43, 44, 55, 58, 79；B：14, 22, 23, 25, 33, 47, 61（无并列）。 求 U_A。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(R_A=\\sum_{i\\in A}r_i,\\quad U_A=R_A-n_A(n_A+1)/2,\\quad U_A+U_B=n_A n_B\\) [1]</p><p><b>(b)</b> Combined ranks for A: 2, 7, 8, 10, 11, 13; R_A=51; U_A=51−6(6+1)/2=30. <strong>30</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(R_A=\\sum_{i\\in A}r_i,\\quad U_A=R_A-n_A(n_A+1)/2,\\quad U_A+U_B=n_A n_B\\) [1]</p><p><b>(b)</b> A 的合并秩：2, 7, 8, 10, 11, 13；R_A=51；U_A=51−6(6+1)/2=30。 <strong>30</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "5. Wilcoxon rank-sum test",
        "zh": "5. Wilcoxon 秩和检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-t06-P5 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-t06-P5 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent samples A: 13, 22, 58, 65, 66, 76; B: 32, 41, 48, 59, 70, 79 (no ties). Find the exact two-sided rank-sum p-value.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>独立样本 A：13, 22, 58, 65, 66, 76；B：32, 41, 48, 59, 70, 79（无并列）。 求精确双侧秩和检验 p 值。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(R_A=\\sum_{i\\in A}r_i,\\quad U_A=R_A-n_A(n_A+1)/2,\\quad U_A+U_B=n_A n_B\\) [1]</p><p><b>(b)</b> Combined ranks for A: 1, 2, 6, 8, 9, 11; R_A=37; U_A=37−6(6+1)/2=16. Enumerate the C(12,6) possible allocations of ranks to A under H₀; the two-sided tail probability is 0.81818. <strong>0.81818</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(R_A=\\sum_{i\\in A}r_i,\\quad U_A=R_A-n_A(n_A+1)/2,\\quad U_A+U_B=n_A n_B\\) [1]</p><p><b>(b)</b> A 的合并秩：1, 2, 6, 8, 9, 11；R_A=37；U_A=37−6(6+1)/2=16。 在 H₀ 下枚举 C(12,6) 种秩分配，双侧尾概率为 0.81818。 <strong>0.81818</strong> [3]</p>"
      }
    }
  ],
  "references": []
};
