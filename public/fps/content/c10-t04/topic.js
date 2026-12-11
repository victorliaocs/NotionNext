window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c10-t04"] = {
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
        "en": "Testing association through contingency tables · Explore 1",
        "zh": "列联表的关联性检验 · 方法探究 1"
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
        "en": "Testing association through contingency tables · Explore 2",
        "zh": "列联表的关联性检验 · 方法探究 2"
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
    "en": "<h2>Testing association through contingency tables</h2><h3>01 · Learning objectives</h3><p>Understand the definitions, select a valid method, calculate accurately, and interpret results in context.</p><h3>02 · Core concepts</h3><h4>10.4 Testing association through contingency tables</h4><p>Under independence, the expected count in a cell is row total times column total divided by grand total. Compare the observed and expected tables with Pearson’s statistic.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>10.4</b> \\(E_{ij}=\\frac{R_i C_j}{N},\\quad \\chi^2=\\sum_{ij}\\frac{(O_{ij}-E_{ij})^2}{E_{ij}},\\quad \\nu=(r-1)(c-1)\\)</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>Observed 2×2 table (row 1: 31, 25; row 2: 43, 21). Find Pearson χ² (no continuity correction).</p><p>Row totals 56, 64, column totals 74, 46, total 120. Expected table: [34.533, 21.467; 39.467, 24.533]. χ²=1.7683.</p><p><strong>Answer: 1.7683</strong></p><h4>Example 2</h4><p>Observed 2×2 table (row 1: 25, 44; row 2: 22, 42). Find the asymptotic p-value for independence (no correction).</p><p>Row totals 69, 64, column totals 47, 86, total 133. Expected table: [24.383, 44.617; 22.617, 41.383]. χ²=0.050102. df=1; p=0.82289.</p><p><strong>Answer: 0.82289</strong></p><h4>Example 3</h4><p>Observed 2×2 table (row 1: 33, 36; row 2: 21, 45). Find expected count (row 1, column 1) under independence.</p><p>Row totals 69, 66, column totals 54, 81, total 135. Expected table: [27.6, 41.4; 26.4, 39.6]. χ²=3.6018.</p><p><strong>Answer: 27.6</strong></p><h3>05 · Common errors and exam advice</h3><ul><li>Association is not causation. Use expected counts and check adequacy of the approximation.</li></ul><h3>06 · Check your understanding</h3><p>Complete the labs, then the mastery quiz; reattempt every wrong answer until mastery. Attempt the original exam-style practice without opening the solutions. Numerical options are rounded to 5 significant figures.</p><h3>07 · Further reading</h3><p>Refer to the textbook section listed at the top of this page. This is original supplementary material, not the textbook or official past papers.</p>",
    "zh": "<h2>列联表的关联性检验</h2><h3>01 · 学习目标</h3><p>理解定义、选择适用方法、准确计算并结合情境解释结论。</p><h3>02 · 核心知识</h3><h4>10.4 列联表的关联性检验</h4><p>独立假设下，单元格的期望频数为行合计乘列合计除以总数。使用 Pearson 统计量比较观测表和期望表。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>10.4</b> \\(E_{ij}=\\frac{R_i C_j}{N},\\quad \\chi^2=\\sum_{ij}\\frac{(O_{ij}-E_{ij})^2}{E_{ij}},\\quad \\nu=(r-1)(c-1)\\)</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>观测 2×2 列联表（第 1 行：31, 25；第 2 行：43, 21）。 求 Pearson χ²（不作连续性修正）。</p><p>行合计 56, 64，列合计 74, 46，总计 120。期望表：[34.533, 21.467；39.467, 24.533]。χ²=1.7683。</p><p><strong>答案：1.7683</strong></p><h4>例题 2</h4><p>观测 2×2 列联表（第 1 行：25, 44；第 2 行：22, 42）。 求独立性检验的渐近 p 值（不作修正）。</p><p>行合计 69, 64，列合计 47, 86，总计 133。期望表：[24.383, 44.617；22.617, 41.383]。χ²=0.050102。 df=1；p=0.82289。</p><p><strong>答案：0.82289</strong></p><h4>例题 3</h4><p>观测 2×2 列联表（第 1 行：33, 36；第 2 行：21, 45）。 求独立假设下第 1 行第 1 列的期望频数。</p><p>行合计 69, 66，列合计 54, 81，总计 135。期望表：[27.6, 41.4；26.4, 39.6]。χ²=3.6018。</p><p><strong>答案：27.6</strong></p><h3>05 · 常见错误与考试建议</h3><ul><li>关联不等于因果；检查期望频数及近似的适用性。</li></ul><h3>06 · 自我检查</h3><p>完成互动实验和错题循环，直至全部答对。独立完成原创考试风格练习后再看解析。数值选项按 5 位有效数字显示。</p><h3>07 · 延伸阅读</h3><p>参阅本页顶部对应的教材章节。本讲义为原创辅助材料，不是教材原文或官方真题。</p>"
  },
  "quiz": [
    {
      "id": "c10-t04-q01",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "Degrees of freedom always equal rc.",
          "zh": "自由度总等于 rc。"
        },
        {
          "en": "The null hypothesis states independence.",
          "zh": "原假设为独立。"
        },
        {
          "en": "Association establishes causality.",
          "zh": "关联可以证明因果。"
        },
        {
          "en": "Independence implies every cell has the same expected count.",
          "zh": "独立意味着每个格子的期望频数相同。"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The null hypothesis states independence. Under independence, the expected count in a cell is row total times column total divided by grand total. Compare the observed and expected tables with Pearson’s statistic.",
        "zh": "原假设为独立。独立假设下，单元格的期望频数为行合计乘列合计除以总数。使用 Pearson 统计量比较观测表和期望表。"
      }
    },
    {
      "id": "c10-t04-q02",
      "question": {
        "en": "Observed 2×2 table (row 1: 43, 13; row 2: 33, 14). Find Pearson χ² (no continuity correction).",
        "zh": "观测 2×2 列联表（第 1 行：43, 13；第 2 行：33, 14）。 求 Pearson χ²（不作连续性修正）。"
      },
      "options": [
        {
          "en": "0.57078",
          "zh": "0.57078"
        },
        {
          "en": "0.28539",
          "zh": "0.28539"
        },
        {
          "en": "0.42808",
          "zh": "0.42808"
        },
        {
          "en": "0.71242",
          "zh": "0.71242"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Row totals 56, 47, column totals 76, 27, total 103. Expected table: [41.32, 14.68; 34.68, 12.32]. χ²=0.57078.",
        "zh": "行合计 56, 47，列合计 76, 27，总计 103。期望表：[41.32, 14.68；34.68, 12.32]。χ²=0.57078。"
      }
    },
    {
      "id": "c10-t04-q03",
      "question": {
        "en": "Observed 2×2 table (row 1: 14, 18; row 2: 43, 24). Find the asymptotic p-value for independence (no correction).",
        "zh": "观测 2×2 列联表（第 1 行：14, 18；第 2 行：43, 24）。 求独立性检验的渐近 p 值（不作修正）。"
      },
      "options": [
        {
          "en": "0.027201",
          "zh": "0.027201"
        },
        {
          "en": "0.054403",
          "zh": "0.054403"
        },
        {
          "en": "0.36645",
          "zh": "0.36645"
        },
        {
          "en": "0.040802",
          "zh": "0.040802"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Row totals 32, 67, column totals 57, 42, total 99. Expected table: [18.424, 13.576; 38.576, 28.424]. χ²=3.7003. df=1; p=0.054403.",
        "zh": "行合计 32, 67，列合计 57, 42，总计 99。期望表：[18.424, 13.576；38.576, 28.424]。χ²=3.7003。 df=1；p=0.054403。"
      }
    },
    {
      "id": "c10-t04-q04",
      "question": {
        "en": "Observed 2×2 table (row 1: 16, 13; row 2: 26, 36). Find expected count (row 1, column 1) under independence.",
        "zh": "观测 2×2 列联表（第 1 行：16, 13；第 2 行：26, 36）。 求独立假设下第 1 行第 1 列的期望频数。"
      },
      "options": [
        {
          "en": "20.078",
          "zh": "20.078"
        },
        {
          "en": "16.731",
          "zh": "16.731"
        },
        {
          "en": "13.385",
          "zh": "13.385"
        },
        {
          "en": "10.039",
          "zh": "10.039"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Row totals 29, 62, column totals 42, 49, total 91. Expected table: [13.385, 15.615; 28.615, 33.385]. χ²=1.393.",
        "zh": "行合计 29, 62，列合计 42, 49，总计 91。期望表：[13.385, 15.615；28.615, 33.385]。χ²=1.393。"
      }
    },
    {
      "id": "c10-t04-q05",
      "question": {
        "en": "Observed 2×2 table (row 1: 13, 35; row 2: 19, 40). Find Pearson χ² (no continuity correction).",
        "zh": "观测 2×2 列联表（第 1 行：13, 35；第 2 行：19, 40）。 求 Pearson χ²（不作连续性修正）。"
      },
      "options": [
        {
          "en": "0.24824",
          "zh": "0.24824"
        },
        {
          "en": "0.55176",
          "zh": "0.55176"
        },
        {
          "en": "0.33099",
          "zh": "0.33099"
        },
        {
          "en": "0.1655",
          "zh": "0.1655"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Row totals 48, 59, column totals 32, 75, total 107. Expected table: [14.355, 33.645; 17.645, 41.355]. χ²=0.33099.",
        "zh": "行合计 48, 59，列合计 32, 75，总计 107。期望表：[14.355, 33.645；17.645, 41.355]。χ²=0.33099。"
      }
    },
    {
      "id": "c10-t04-q06",
      "question": {
        "en": "Observed 2×2 table (row 1: 41, 26; row 2: 33, 40). Find the asymptotic p-value for independence (no correction).",
        "zh": "观测 2×2 列联表（第 1 行：41, 26；第 2 行：33, 40）。 求独立性检验的渐近 p 值（不作修正）。"
      },
      "options": [
        {
          "en": "0.029169",
          "zh": "0.029169"
        },
        {
          "en": "0.058338",
          "zh": "0.058338"
        },
        {
          "en": "0.36909",
          "zh": "0.36909"
        },
        {
          "en": "0.043754",
          "zh": "0.043754"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Row totals 67, 73, column totals 74, 66, total 140. Expected table: [35.414, 31.586; 38.586, 34.414]. χ²=3.584. df=1; p=0.058338.",
        "zh": "行合计 67, 73，列合计 74, 66，总计 140。期望表：[35.414, 31.586；38.586, 34.414]。χ²=3.584。 df=1；p=0.058338。"
      }
    },
    {
      "id": "c10-t04-q07",
      "question": {
        "en": "Observed 2×2 table (row 1: 33, 20; row 2: 43, 38). Find expected count (row 1, column 1) under independence.",
        "zh": "观测 2×2 列联表（第 1 行：33, 20；第 2 行：43, 38）。 求独立假设下第 1 行第 1 列的期望频数。"
      },
      "options": [
        {
          "en": "22.545",
          "zh": "22.545"
        },
        {
          "en": "30.06",
          "zh": "30.06"
        },
        {
          "en": "45.09",
          "zh": "45.09"
        },
        {
          "en": "37.575",
          "zh": "37.575"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Row totals 53, 81, column totals 76, 58, total 134. Expected table: [30.06, 22.94; 45.94, 35.06]. χ²=1.0992.",
        "zh": "行合计 53, 81，列合计 76, 58，总计 134。期望表：[30.06, 22.94；45.94, 35.06]。χ²=1.0992。"
      }
    },
    {
      "id": "c10-t04-q08",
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
          "en": "0.012412",
          "zh": "0.012412"
        },
        {
          "en": "0.34663",
          "zh": "0.34663"
        },
        {
          "en": "0.018617",
          "zh": "0.018617"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Row totals 46, 62, column totals 39, 69, total 108. Expected table: [16.611, 29.389; 22.389, 39.611]. χ²=0.024823.",
        "zh": "行合计 46, 62，列合计 39, 69，总计 108。期望表：[16.611, 29.389；22.389, 39.611]。χ²=0.024823。"
      }
    },
    {
      "id": "c10-t04-q09",
      "question": {
        "en": "Observed 2×2 table (row 1: 42, 41; row 2: 22, 15). Find the asymptotic p-value for independence (no correction).",
        "zh": "观测 2×2 列联表（第 1 行：42, 41；第 2 行：22, 15）。 求独立性检验的渐近 p 值（不作修正）。"
      },
      "options": [
        {
          "en": "0.18456",
          "zh": "0.18456"
        },
        {
          "en": "0.36912",
          "zh": "0.36912"
        },
        {
          "en": "0.57731",
          "zh": "0.57731"
        },
        {
          "en": "0.27684",
          "zh": "0.27684"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Row totals 83, 37, column totals 64, 56, total 120. Expected table: [44.267, 38.733; 19.733, 17.267]. χ²=0.80662. df=1; p=0.36912.",
        "zh": "行合计 83, 37，列合计 64, 56，总计 120。期望表：[44.267, 38.733；19.733, 17.267]。χ²=0.80662。 df=1；p=0.36912。"
      }
    },
    {
      "id": "c10-t04-q10",
      "question": {
        "en": "Observed 2×2 table (row 1: 36, 42; row 2: 22, 44). Find expected count (row 1, column 1) under independence.",
        "zh": "观测 2×2 列联表（第 1 行：36, 42；第 2 行：22, 44）。 求独立假设下第 1 行第 1 列的期望频数。"
      },
      "options": [
        {
          "en": "39.271",
          "zh": "39.271"
        },
        {
          "en": "31.417",
          "zh": "31.417"
        },
        {
          "en": "47.126",
          "zh": "47.126"
        },
        {
          "en": "23.563",
          "zh": "23.563"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Row totals 78, 66, column totals 58, 86, total 144. Expected table: [31.417, 46.583; 26.583, 39.417]. χ²=2.4428.",
        "zh": "行合计 78, 66，列合计 58, 86，总计 144。期望表：[31.417, 46.583；26.583, 39.417]。χ²=2.4428。"
      }
    },
    {
      "id": "c10-t04-q11",
      "question": {
        "en": "Observed 2×2 table (row 1: 39, 17; row 2: 23, 42). Find Pearson χ² (no continuity correction).",
        "zh": "观测 2×2 列联表（第 1 行：39, 17；第 2 行：23, 42）。 求 Pearson χ²（不作连续性修正）。"
      },
      "options": [
        {
          "en": "17.664",
          "zh": "17.664"
        },
        {
          "en": "21.197",
          "zh": "21.197"
        },
        {
          "en": "14.131",
          "zh": "14.131"
        },
        {
          "en": "10.598",
          "zh": "10.598"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Row totals 56, 65, column totals 62, 59, total 121. Expected table: [28.694, 27.306; 33.306, 31.694]. χ²=14.131.",
        "zh": "行合计 56, 65，列合计 62, 59，总计 121。期望表：[28.694, 27.306；33.306, 31.694]。χ²=14.131。"
      }
    },
    {
      "id": "c10-t04-q12",
      "question": {
        "en": "Observed 2×2 table (row 1: 27, 38; row 2: 35, 38). Find the asymptotic p-value for independence (no correction).",
        "zh": "观测 2×2 列联表（第 1 行：27, 38；第 2 行：35, 38）。 求独立性检验的渐近 p 值（不作修正）。"
      },
      "options": [
        {
          "en": "0.22505",
          "zh": "0.22505"
        },
        {
          "en": "0.4501",
          "zh": "0.4501"
        },
        {
          "en": "0.63157",
          "zh": "0.63157"
        },
        {
          "en": "0.33758",
          "zh": "0.33758"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Row totals 65, 73, column totals 62, 76, total 138. Expected table: [29.203, 35.797; 32.797, 40.203]. χ²=0.57041. df=1; p=0.4501.",
        "zh": "行合计 65, 73，列合计 62, 76，总计 138。期望表：[29.203, 35.797；32.797, 40.203]。χ²=0.57041。 df=1；p=0.4501。"
      }
    },
    {
      "id": "c10-t04-q13",
      "question": {
        "en": "Observed 2×2 table (row 1: 22, 39; row 2: 32, 25). Find expected count (row 1, column 1) under independence.",
        "zh": "观测 2×2 列联表（第 1 行：22, 39；第 2 行：32, 25）。 求独立假设下第 1 行第 1 列的期望频数。"
      },
      "options": [
        {
          "en": "34.894",
          "zh": "34.894"
        },
        {
          "en": "20.936",
          "zh": "20.936"
        },
        {
          "en": "41.873",
          "zh": "41.873"
        },
        {
          "en": "27.915",
          "zh": "27.915"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Row totals 61, 57, column totals 54, 64, total 118. Expected table: [27.915, 33.085; 26.085, 30.915]. χ²=4.7843.",
        "zh": "行合计 61, 57，列合计 54, 64，总计 118。期望表：[27.915, 33.085；26.085, 30.915]。χ²=4.7843。"
      }
    },
    {
      "id": "c10-t04-q14",
      "question": {
        "en": "Observed 2×2 table (row 1: 14, 36; row 2: 27, 21). Find Pearson χ² (no continuity correction).",
        "zh": "观测 2×2 列联表（第 1 行：14, 36；第 2 行：27, 21）。 求 Pearson χ²（不作连续性修正）。"
      },
      "options": [
        {
          "en": "8.0318",
          "zh": "8.0318"
        },
        {
          "en": "6.0239",
          "zh": "6.0239"
        },
        {
          "en": "10.04",
          "zh": "10.04"
        },
        {
          "en": "12.048",
          "zh": "12.048"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Row totals 50, 48, column totals 41, 57, total 98. Expected table: [20.918, 29.082; 20.082, 27.918]. χ²=8.0318.",
        "zh": "行合计 50, 48，列合计 41, 57，总计 98。期望表：[20.918, 29.082；20.082, 27.918]。χ²=8.0318。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Testing association through contingency tables",
        "zh": "1. 列联表的关联性检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c10-t04-P1 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c10-t04-P1 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Observed 2×2 table (row 1: 44, 37; row 2: 37, 20). Find Pearson χ² (no continuity correction).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>观测 2×2 列联表（第 1 行：44, 37；第 2 行：37, 20）。 求 Pearson χ²（不作连续性修正）。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(E_{ij}=\\frac{R_i C_j}{N},\\quad \\chi^2=\\sum_{ij}\\frac{(O_{ij}-E_{ij})^2}{E_{ij}},\\quad \\nu=(r-1)(c-1)\\) [1]</p><p><b>(b)</b> Row totals 81, 57, column totals 81, 57, total 138. Expected table: [47.543, 33.457; 33.457, 23.543]. χ²=1.548. <strong>1.548</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(E_{ij}=\\frac{R_i C_j}{N},\\quad \\chi^2=\\sum_{ij}\\frac{(O_{ij}-E_{ij})^2}{E_{ij}},\\quad \\nu=(r-1)(c-1)\\) [1]</p><p><b>(b)</b> 行合计 81, 57，列合计 81, 57，总计 138。期望表：[47.543, 33.457；33.457, 23.543]。χ²=1.548。 <strong>1.548</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "2. Testing association through contingency tables",
        "zh": "2. 列联表的关联性检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c10-t04-P2 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c10-t04-P2 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Observed 2×2 table (row 1: 30, 43; row 2: 14, 32). Find the asymptotic p-value for independence (no correction).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>观测 2×2 列联表（第 1 行：30, 43；第 2 行：14, 32）。 求独立性检验的渐近 p 值（不作修正）。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(E_{ij}=\\frac{R_i C_j}{N},\\quad \\chi^2=\\sum_{ij}\\frac{(O_{ij}-E_{ij})^2}{E_{ij}},\\quad \\nu=(r-1)(c-1)\\) [1]</p><p><b>(b)</b> Row totals 73, 46, column totals 44, 75, total 119. Expected table: [26.992, 46.008; 17.008, 28.992]. χ²=1.3763. df=1; p=0.24073. <strong>0.24073</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(E_{ij}=\\frac{R_i C_j}{N},\\quad \\chi^2=\\sum_{ij}\\frac{(O_{ij}-E_{ij})^2}{E_{ij}},\\quad \\nu=(r-1)(c-1)\\) [1]</p><p><b>(b)</b> 行合计 73, 46，列合计 44, 75，总计 119。期望表：[26.992, 46.008；17.008, 28.992]。χ²=1.3763。 df=1；p=0.24073。 <strong>0.24073</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "3. Testing association through contingency tables",
        "zh": "3. 列联表的关联性检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c10-t04-P3 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c10-t04-P3 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Observed 2×2 table (row 1: 31, 45; row 2: 26, 24). Find expected count (row 1, column 1) under independence.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>观测 2×2 列联表（第 1 行：31, 45；第 2 行：26, 24）。 求独立假设下第 1 行第 1 列的期望频数。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(E_{ij}=\\frac{R_i C_j}{N},\\quad \\chi^2=\\sum_{ij}\\frac{(O_{ij}-E_{ij})^2}{E_{ij}},\\quad \\nu=(r-1)(c-1)\\) [1]</p><p><b>(b)</b> Row totals 76, 50, column totals 57, 69, total 126. Expected table: [34.381, 41.619; 22.619, 27.381]. χ²=1.53. <strong>34.381</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(E_{ij}=\\frac{R_i C_j}{N},\\quad \\chi^2=\\sum_{ij}\\frac{(O_{ij}-E_{ij})^2}{E_{ij}},\\quad \\nu=(r-1)(c-1)\\) [1]</p><p><b>(b)</b> 行合计 76, 50，列合计 57, 69，总计 126。期望表：[34.381, 41.619；22.619, 27.381]。χ²=1.53。 <strong>34.381</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "4. Testing association through contingency tables",
        "zh": "4. 列联表的关联性检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c10-t04-P4 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c10-t04-P4 · 非官方真题"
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
        "en": "5. Testing association through contingency tables",
        "zh": "5. 列联表的关联性检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c10-t04-P5 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c10-t04-P5 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Observed 2×2 table (row 1: 36, 39; row 2: 12, 39). Find the asymptotic p-value for independence (no correction).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>观测 2×2 列联表（第 1 行：36, 39；第 2 行：12, 39）。 求独立性检验的渐近 p 值（不作修正）。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(E_{ij}=\\frac{R_i C_j}{N},\\quad \\chi^2=\\sum_{ij}\\frac{(O_{ij}-E_{ij})^2}{E_{ij}},\\quad \\nu=(r-1)(c-1)\\) [1]</p><p><b>(b)</b> Row totals 75, 51, column totals 48, 78, total 126. Expected table: [28.571, 46.429; 19.429, 31.571]. χ²=7.7082. df=1; p=0.0054969. <strong>0.0054969</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(E_{ij}=\\frac{R_i C_j}{N},\\quad \\chi^2=\\sum_{ij}\\frac{(O_{ij}-E_{ij})^2}{E_{ij}},\\quad \\nu=(r-1)(c-1)\\) [1]</p><p><b>(b)</b> 行合计 75, 51，列合计 48, 78，总计 126。期望表：[28.571, 46.429；19.429, 31.571]。χ²=7.7082。 df=1；p=0.0054969。 <strong>0.0054969</strong> [3]</p>"
      }
    }
  ],
  "references": []
};
