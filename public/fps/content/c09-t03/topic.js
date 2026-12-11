window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c09-t03"] = {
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
        "en": "Paired t-tests · Explore 1",
        "zh": "配对 t 检验 · 方法探究 1"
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
        "en": "Paired t-tests · Explore 2",
        "zh": "配对 t 检验 · 方法探究 2"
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
    "en": "<h2>Paired t-tests</h2><h3>01 · Learning objectives</h3><p>Understand the definitions, select a valid method, calculate accurately, and interpret results in context.</p><h3>02 · Core concepts</h3><h4>9.3 Paired t-tests</h4><p>For paired measurements compute within-pair differences, then perform a one-sample t test on the differences. The differences must be independent across pairs and normally distributed for the exact small-sample test.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>9.3</b> \\(d_i=x_i-y_i,\\quad t=\\frac{\\bar d-\\mu_{d,0}}{s_d/\\sqrt n},\\quad \\nu=n-1\\)</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>Independent normally distributed paired differences (after−before): 7, -4, -4, -2, 8, -3, -4, 0, 6, 0, 7, 4, -1. Find the t statistic for zero mean difference.</p><p>Mean d=1.0769, s_d=4.663, ν=12; t=d̄/(s_d/√13)=0.8327.</p><p><strong>Answer: 0.8327</strong></p><h4>Example 2</h4><p>Independent normally distributed paired differences (after−before): -1, 0, -1, 8, -3, -5, 4. Find the two-sided p-value for zero mean difference.</p><p>Mean d=0.28571, s_d=4.3861, ν=6; t=d̄/(s_d/√7)=0.17235. p=2P(T≥|t|)=0.86883.</p><p><strong>Answer: 0.86883</strong></p><h4>Example 3</h4><p>Independent normally distributed paired differences (after−before): -1, 6, 2, 7, 4, 1, 3, -2, 6, 7, 3, 2, 4, -1, 7, 5, -3, 9. Find the mean difference.</p><p>Mean d=3.2778, s_d=3.4778, ν=17; t=d̄/(s_d/√18)=3.9987.</p><p><strong>Answer: 3.2778</strong></p><h3>05 · Common errors and exam advice</h3><ul><li>Use the SD of differences, not the two separate SDs.</li></ul><h3>06 · Check your understanding</h3><p>Complete the labs, then the mastery quiz; reattempt every wrong answer until mastery. Attempt the original exam-style practice without opening the solutions. Numerical options are rounded to 5 significant figures.</p><h3>07 · Further reading</h3><p>Refer to the textbook section listed at the top of this page. This is original supplementary material, not the textbook or official past papers.</p>",
    "zh": "<h2>配对 t 检验</h2><h3>01 · 学习目标</h3><p>理解定义、选择适用方法、准确计算并结合情境解释结论。</p><h3>02 · 核心知识</h3><h4>9.3 配对 t 检验</h4><p>对于配对测量，先计算每对差值，再对差值作单样本 t 检验。精确小样本检验要求各对差值独立且服从正态分布。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>9.3</b> \\(d_i=x_i-y_i,\\quad t=\\frac{\\bar d-\\mu_{d,0}}{s_d/\\sqrt n},\\quad \\nu=n-1\\)</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>各对差值独立且服从正态分布（后−前）：7, -4, -4, -2, 8, -3, -4, 0, 6, 0, 7, 4, -1。 检验差值总体均值为零，求 t 统计量。</p><p>差值均值=1.0769，s_d=4.663，ν=12；t=d̄/(s_d/√13)=0.8327。</p><p><strong>答案：0.8327</strong></p><h4>例题 2</h4><p>各对差值独立且服从正态分布（后−前）：-1, 0, -1, 8, -3, -5, 4。 检验差值总体均值为零，求双侧 p 值。</p><p>差值均值=0.28571，s_d=4.3861，ν=6；t=d̄/(s_d/√7)=0.17235。 p=2P(T≥|t|)=0.86883。</p><p><strong>答案：0.86883</strong></p><h4>例题 3</h4><p>各对差值独立且服从正态分布（后−前）：-1, 6, 2, 7, 4, 1, 3, -2, 6, 7, 3, 2, 4, -1, 7, 5, -3, 9。 求差值均值。</p><p>差值均值=3.2778，s_d=3.4778，ν=17；t=d̄/(s_d/√18)=3.9987。</p><p><strong>答案：3.2778</strong></p><h3>05 · 常见错误与考试建议</h3><ul><li>使用差值的标准差，而非两组分别的标准差。</li></ul><h3>06 · 自我检查</h3><p>完成互动实验和错题循环，直至全部答对。独立完成原创考试风格练习后再看解析。数值选项按 5 位有效数字显示。</p><h3>07 · 延伸阅读</h3><p>参阅本页顶部对应的教材章节。本讲义为原创辅助材料，不是教材原文或官方真题。</p>"
  },
  "quiz": [
    {
      "id": "c09-t03-q01",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "A paired test ignores matching.",
          "zh": "配对检验忽略配对关系。"
        },
        {
          "en": "The two sample SDs must be equal.",
          "zh": "两组样本标准差必须相等。"
        },
        {
          "en": "Use n₁+n₂−2 degrees of freedom.",
          "zh": "使用 n₁+n₂−2 个自由度。"
        },
        {
          "en": "A paired test uses within-pair differences.",
          "zh": "配对检验使用每对的差值。"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "A paired test uses within-pair differences. For paired measurements compute within-pair differences, then perform a one-sample t test on the differences. The differences must be independent across pairs and normally distributed for the exact small-sample test.",
        "zh": "配对检验使用每对的差值。对于配对测量，先计算每对差值，再对差值作单样本 t 检验。精确小样本检验要求各对差值独立且服从正态分布。"
      }
    },
    {
      "id": "c09-t03-q02",
      "question": {
        "en": "Independent normally distributed paired differences (after−before): -2, 10, 0, -3, -5, 10, 10, 10, -5, 1, 4, 3, -4, -3, -1. Find the t statistic for zero mean difference.",
        "zh": "各对差值独立且服从正态分布（后−前）：-2, 10, 0, -3, -5, 10, 10, 10, -5, 1, 4, 3, -4, -3, -1。 检验差值总体均值为零，求 t 统计量。"
      },
      "options": [
        {
          "en": "1.6652",
          "zh": "1.6652"
        },
        {
          "en": "0.83258",
          "zh": "0.83258"
        },
        {
          "en": "1.3876",
          "zh": "1.3876"
        },
        {
          "en": "1.1101",
          "zh": "1.1101"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Mean d=1.6667, s_d=5.8146, ν=14; t=d̄/(s_d/√15)=1.1101.",
        "zh": "差值均值=1.6667，s_d=5.8146，ν=14；t=d̄/(s_d/√15)=1.1101。"
      }
    },
    {
      "id": "c09-t03-q03",
      "question": {
        "en": "Independent normally distributed paired differences (after−before): 6, 7, 2, -1, -1, 10, -2, 2, 9, -5, 7, 3, -5, -3, 7, -1, -1, 5, -3, 6. Find the two-sided p-value for zero mean difference.",
        "zh": "各对差值独立且服从正态分布（后−前）：6, 7, 2, -1, -1, 10, -2, 2, 9, -5, 7, 3, -5, -3, 7, -1, -1, 5, -3, 6。 检验差值总体均值为零，求双侧 p 值。"
      },
      "options": [
        {
          "en": "0.37223",
          "zh": "0.37223"
        },
        {
          "en": "0.031515",
          "zh": "0.031515"
        },
        {
          "en": "0.063029",
          "zh": "0.063029"
        },
        {
          "en": "0.047272",
          "zh": "0.047272"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Mean d=2.1, s_d=4.7562, ν=19; t=d̄/(s_d/√20)=1.9746. p=2P(T≥|t|)=0.063029.",
        "zh": "差值均值=2.1，s_d=4.7562，ν=19；t=d̄/(s_d/√20)=1.9746。 p=2P(T≥|t|)=0.063029。"
      }
    },
    {
      "id": "c09-t03-q04",
      "question": {
        "en": "Independent normally distributed paired differences (after−before): 3, -5, 1, 6, -4, 8, 5, 3, 0, 10, 8, 4, -5, -3, 4, -3, 2. Find the mean difference.",
        "zh": "各对差值独立且服从正态分布（后−前）：3, -5, 1, 6, -4, 8, 5, 3, 0, 10, 8, 4, -5, -3, 4, -3, 2。 求差值均值。"
      },
      "options": [
        {
          "en": "2",
          "zh": "2"
        },
        {
          "en": "3",
          "zh": "3"
        },
        {
          "en": "1",
          "zh": "1"
        },
        {
          "en": "4",
          "zh": "4"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Mean d=2, s_d=4.7434, ν=16; t=d̄/(s_d/√17)=1.7385.",
        "zh": "差值均值=2，s_d=4.7434，ν=16；t=d̄/(s_d/√17)=1.7385。"
      }
    },
    {
      "id": "c09-t03-q05",
      "question": {
        "en": "Independent normally distributed paired differences (after−before): 10, 9, -2, 4, -5, -5, -2, 2, -1, 1, 9, -4, -3, 4, 10, -5. Find the t statistic for zero mean difference.",
        "zh": "各对差值独立且服从正态分布（后−前）：10, 9, -2, 4, -5, -5, -2, 2, -1, 1, 9, -4, -3, 4, 10, -5。 检验差值总体均值为零，求 t 统计量。"
      },
      "options": [
        {
          "en": "0.73092",
          "zh": "0.73092"
        },
        {
          "en": "0.48728",
          "zh": "0.48728"
        },
        {
          "en": "0.97456",
          "zh": "0.97456"
        },
        {
          "en": "0.98296",
          "zh": "0.98296"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Mean d=1.375, s_d=5.6436, ν=15; t=d̄/(s_d/√16)=0.97456.",
        "zh": "差值均值=1.375，s_d=5.6436，ν=15；t=d̄/(s_d/√16)=0.97456。"
      }
    },
    {
      "id": "c09-t03-q06",
      "question": {
        "en": "Independent normally distributed paired differences (after−before): 9, -4, 2, 2, 5, -1, 8, 2, 1, -5, 10. Find the two-sided p-value for zero mean difference.",
        "zh": "各对差值独立且服从正态分布（后−前）：9, -4, 2, 2, 5, -1, 8, 2, 1, -5, 10。 检验差值总体均值为零，求双侧 p 值。"
      },
      "options": [
        {
          "en": "0.054995",
          "zh": "0.054995"
        },
        {
          "en": "0.082492",
          "zh": "0.082492"
        },
        {
          "en": "0.10999",
          "zh": "0.10999"
        },
        {
          "en": "0.40369",
          "zh": "0.40369"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Mean d=2.6364, s_d=4.9854, ν=10; t=d̄/(s_d/√11)=1.7539. p=2P(T≥|t|)=0.10999.",
        "zh": "差值均值=2.6364，s_d=4.9854，ν=10；t=d̄/(s_d/√11)=1.7539。 p=2P(T≥|t|)=0.10999。"
      }
    },
    {
      "id": "c09-t03-q07",
      "question": {
        "en": "Independent normally distributed paired differences (after−before): -4, -4, 10, -1, -3, 6, 10, 5, 7, -1, -5. Find the mean difference.",
        "zh": "各对差值独立且服从正态分布（后−前）：-4, -4, 10, -1, -3, 6, 10, 5, 7, -1, -5。 求差值均值。"
      },
      "options": [
        {
          "en": "2.2728",
          "zh": "2.2728"
        },
        {
          "en": "1.3637",
          "zh": "1.3637"
        },
        {
          "en": "2.7273",
          "zh": "2.7273"
        },
        {
          "en": "1.8182",
          "zh": "1.8182"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Mean d=1.8182, s_d=5.845, ν=10; t=d̄/(s_d/√11)=1.0317.",
        "zh": "差值均值=1.8182，s_d=5.845，ν=10；t=d̄/(s_d/√11)=1.0317。"
      }
    },
    {
      "id": "c09-t03-q08",
      "question": {
        "en": "Independent normally distributed paired differences (after−before): 4, 10, -5, 4, -2, 2, -3, 0, 9, 7, 5, 9, -3, -5, 3, -2, -1, -5, -5, 2. Find the t statistic for zero mean difference.",
        "zh": "各对差值独立且服从正态分布（后−前）：4, 10, -5, 4, -2, 2, -3, 0, 9, 7, 5, 9, -3, -5, 3, -2, -1, -5, -5, 2。 检验差值总体均值为零，求 t 统计量。"
      },
      "options": [
        {
          "en": "1.3302",
          "zh": "1.3302"
        },
        {
          "en": "1.5963",
          "zh": "1.5963"
        },
        {
          "en": "1.0642",
          "zh": "1.0642"
        },
        {
          "en": "0.79815",
          "zh": "0.79815"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Mean d=1.2, s_d=5.043, ν=19; t=d̄/(s_d/√20)=1.0642.",
        "zh": "差值均值=1.2，s_d=5.043，ν=19；t=d̄/(s_d/√20)=1.0642。"
      }
    },
    {
      "id": "c09-t03-q09",
      "question": {
        "en": "Independent normally distributed paired differences (after−before): 10, 0, -1, 2, -5, 8, 6, 3, 9, 9, -3, -2, 3, 8, 8, 3, 2, 2, 9, 4. Find the two-sided p-value for zero mean difference.",
        "zh": "各对差值独立且服从正态分布（后−前）：10, 0, -1, 2, -5, 8, 6, 3, 9, 9, -3, -2, 3, 8, 8, 3, 2, 2, 9, 4。 检验差值总体均值为零，求双侧 p 值。"
      },
      "options": [
        {
          "en": "0.0010605",
          "zh": "0.0010605"
        },
        {
          "en": "0.001414",
          "zh": "0.001414"
        },
        {
          "en": "0.33095",
          "zh": "0.33095"
        },
        {
          "en": "0.000707",
          "zh": "0.000707"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Mean d=3.75, s_d=4.4941, ν=19; t=d̄/(s_d/√20)=3.7316. p=2P(T≥|t|)=0.001414.",
        "zh": "差值均值=3.75，s_d=4.4941，ν=19；t=d̄/(s_d/√20)=3.7316。 p=2P(T≥|t|)=0.001414。"
      }
    },
    {
      "id": "c09-t03-q10",
      "question": {
        "en": "Independent normally distributed paired differences (after−before): -4, -5, -1, -3, 5, -3, 0, -3, 5, 5, 3, 6, 2, -2, 1, -3, 8, -5, 4. Find the mean difference.",
        "zh": "各对差值独立且服从正态分布（后−前）：-4, -5, -1, -3, 5, -3, 0, -3, 5, 5, 3, 6, 2, -2, 1, -3, 8, -5, 4。 求差值均值。"
      },
      "options": [
        {
          "en": "0.52632",
          "zh": "0.52632"
        },
        {
          "en": "0.39474",
          "zh": "0.39474"
        },
        {
          "en": "0.26316",
          "zh": "0.26316"
        },
        {
          "en": "0.68263",
          "zh": "0.68263"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Mean d=0.52632, s_d=4.1281, ν=18; t=d̄/(s_d/√19)=0.55575.",
        "zh": "差值均值=0.52632，s_d=4.1281，ν=18；t=d̄/(s_d/√19)=0.55575。"
      }
    },
    {
      "id": "c09-t03-q11",
      "question": {
        "en": "Independent normally distributed paired differences (after−before): 3, 3, 0, -1, 1, 7, 9, 2, 7, 0, 9, -1, 0, 4. Find the t statistic for zero mean difference.",
        "zh": "各对差值独立且服从正态分布（后−前）：3, 3, 0, -1, 1, 7, 9, 2, 7, 0, 9, -1, 0, 4。 检验差值总体均值为零，求 t 统计量。"
      },
      "options": [
        {
          "en": "3.985",
          "zh": "3.985"
        },
        {
          "en": "3.188",
          "zh": "3.188"
        },
        {
          "en": "2.391",
          "zh": "2.391"
        },
        {
          "en": "4.782",
          "zh": "4.782"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Mean d=3.0714, s_d=3.6048, ν=13; t=d̄/(s_d/√14)=3.188.",
        "zh": "差值均值=3.0714，s_d=3.6048，ν=13；t=d̄/(s_d/√14)=3.188。"
      }
    },
    {
      "id": "c09-t03-q12",
      "question": {
        "en": "Independent normally distributed paired differences (after−before): 10, 2, -1, 6, 2, 3, -2, 8, 3, 10, 3, -3, 8, 3. Find the two-sided p-value for zero mean difference.",
        "zh": "各对差值独立且服从正态分布（后−前）：10, 2, -1, 6, 2, 3, -2, 8, 3, 10, 3, -3, 8, 3。 检验差值总体均值为零，求双侧 p 值。"
      },
      "options": [
        {
          "en": "0.00421",
          "zh": "0.00421"
        },
        {
          "en": "0.33376",
          "zh": "0.33376"
        },
        {
          "en": "0.0056134",
          "zh": "0.0056134"
        },
        {
          "en": "0.0028067",
          "zh": "0.0028067"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Mean d=3.7143, s_d=4.1958, ν=13; t=d̄/(s_d/√14)=3.3123. p=2P(T≥|t|)=0.0056134.",
        "zh": "差值均值=3.7143，s_d=4.1958，ν=13；t=d̄/(s_d/√14)=3.3123。 p=2P(T≥|t|)=0.0056134。"
      }
    },
    {
      "id": "c09-t03-q13",
      "question": {
        "en": "Independent normally distributed paired differences (after−before): 0, 9, 8, 6, -3, 5, 2, 5, 0, 10, 5, 4. Find the mean difference.",
        "zh": "各对差值独立且服从正态分布（后−前）：0, 9, 8, 6, -3, 5, 2, 5, 0, 10, 5, 4。 求差值均值。"
      },
      "options": [
        {
          "en": "6.375",
          "zh": "6.375"
        },
        {
          "en": "4.25",
          "zh": "4.25"
        },
        {
          "en": "3.1875",
          "zh": "3.1875"
        },
        {
          "en": "5.3125",
          "zh": "5.3125"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Mean d=4.25, s_d=3.9109, ν=11; t=d̄/(s_d/√12)=3.7644.",
        "zh": "差值均值=4.25，s_d=3.9109，ν=11；t=d̄/(s_d/√12)=3.7644。"
      }
    },
    {
      "id": "c09-t03-q14",
      "question": {
        "en": "Independent normally distributed paired differences (after−before): 2, 0, -2, 6, 9, 8, 10, 2, 7, -1, 9, -3, 4, 0, 4, 8, 6, -4, 4. Find the t statistic for zero mean difference.",
        "zh": "各对差值独立且服从正态分布（后−前）：2, 0, -2, 6, 9, 8, 10, 2, 7, -1, 9, -3, 4, 0, 4, 8, 6, -4, 4。 检验差值总体均值为零，求 t 统计量。"
      },
      "options": [
        {
          "en": "2.7062",
          "zh": "2.7062"
        },
        {
          "en": "5.4124",
          "zh": "5.4124"
        },
        {
          "en": "3.6083",
          "zh": "3.6083"
        },
        {
          "en": "4.5104",
          "zh": "4.5104"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Mean d=3.6316, s_d=4.387, ν=18; t=d̄/(s_d/√19)=3.6083.",
        "zh": "差值均值=3.6316，s_d=4.387，ν=18；t=d̄/(s_d/√19)=3.6083。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Paired t-tests",
        "zh": "1. 配对 t 检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c09-t03-P1 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c09-t03-P1 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent normally distributed paired differences (after−before): -4, 3, 5, -4, 8, 9, 6, -1. Find the t statistic for zero mean difference.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>各对差值独立且服从正态分布（后−前）：-4, 3, 5, -4, 8, 9, 6, -1。 检验差值总体均值为零，求 t 统计量。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(d_i=x_i-y_i,\\quad t=\\frac{\\bar d-\\mu_{d,0}}{s_d/\\sqrt n},\\quad \\nu=n-1\\) [1]</p><p><b>(b)</b> Mean d=2.75, s_d=5.1755, ν=7; t=d̄/(s_d/√8)=1.5029. <strong>1.5029</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(d_i=x_i-y_i,\\quad t=\\frac{\\bar d-\\mu_{d,0}}{s_d/\\sqrt n},\\quad \\nu=n-1\\) [1]</p><p><b>(b)</b> 差值均值=2.75，s_d=5.1755，ν=7；t=d̄/(s_d/√8)=1.5029。 <strong>1.5029</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "2. Paired t-tests",
        "zh": "2. 配对 t 检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c09-t03-P2 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c09-t03-P2 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent normally distributed paired differences (after−before): 7, 10, 6, 4, -5, 3, -2, 9, 6, 9, 4. Find the two-sided p-value for zero mean difference.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>各对差值独立且服从正态分布（后−前）：7, 10, 6, 4, -5, 3, -2, 9, 6, 9, 4。 检验差值总体均值为零，求双侧 p 值。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(d_i=x_i-y_i,\\quad t=\\frac{\\bar d-\\mu_{d,0}}{s_d/\\sqrt n},\\quad \\nu=n-1\\) [1]</p><p><b>(b)</b> Mean d=4.6364, s_d=4.6534, ν=10; t=d̄/(s_d/√11)=3.3045. p=2P(T≥|t|)=0.0079535. <strong>0.0079535</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(d_i=x_i-y_i,\\quad t=\\frac{\\bar d-\\mu_{d,0}}{s_d/\\sqrt n},\\quad \\nu=n-1\\) [1]</p><p><b>(b)</b> 差值均值=4.6364，s_d=4.6534，ν=10；t=d̄/(s_d/√11)=3.3045。 p=2P(T≥|t|)=0.0079535。 <strong>0.0079535</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "3. Paired t-tests",
        "zh": "3. 配对 t 检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c09-t03-P3 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c09-t03-P3 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent normally distributed paired differences (after−before): -1, 8, -2, -3, -3, 8, -5, 10, 5, -1, 10, -2, 8, 6, 2, 7, 4, -4, 0, 4. Find the mean difference.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>各对差值独立且服从正态分布（后−前）：-1, 8, -2, -3, -3, 8, -5, 10, 5, -1, 10, -2, 8, 6, 2, 7, 4, -4, 0, 4。 求差值均值。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(d_i=x_i-y_i,\\quad t=\\frac{\\bar d-\\mu_{d,0}}{s_d/\\sqrt n},\\quad \\nu=n-1\\) [1]</p><p><b>(b)</b> Mean d=2.55, s_d=5.0103, ν=19; t=d̄/(s_d/√20)=2.2761. <strong>2.55</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(d_i=x_i-y_i,\\quad t=\\frac{\\bar d-\\mu_{d,0}}{s_d/\\sqrt n},\\quad \\nu=n-1\\) [1]</p><p><b>(b)</b> 差值均值=2.55，s_d=5.0103，ν=19；t=d̄/(s_d/√20)=2.2761。 <strong>2.55</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "4. Paired t-tests",
        "zh": "4. 配对 t 检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c09-t03-P4 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c09-t03-P4 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent normally distributed paired differences (after−before): 6, 8, -1, 3, 1, -1, 9, 2. Find the t statistic for zero mean difference.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>各对差值独立且服从正态分布（后−前）：6, 8, -1, 3, 1, -1, 9, 2。 检验差值总体均值为零，求 t 统计量。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(d_i=x_i-y_i,\\quad t=\\frac{\\bar d-\\mu_{d,0}}{s_d/\\sqrt n},\\quad \\nu=n-1\\) [1]</p><p><b>(b)</b> Mean d=3.375, s_d=3.8891, ν=7; t=d̄/(s_d/√8)=2.4545. <strong>2.4545</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(d_i=x_i-y_i,\\quad t=\\frac{\\bar d-\\mu_{d,0}}{s_d/\\sqrt n},\\quad \\nu=n-1\\) [1]</p><p><b>(b)</b> 差值均值=3.375，s_d=3.8891，ν=7；t=d̄/(s_d/√8)=2.4545。 <strong>2.4545</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "5. Paired t-tests",
        "zh": "5. 配对 t 检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c09-t03-P5 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c09-t03-P5 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent normally distributed paired differences (after−before): -1, 1, 0, 8, 2, 8, 6, -5, 0, -3, 3, -4, 5, -1, -4, 3, -2. Find the two-sided p-value for zero mean difference.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>各对差值独立且服从正态分布（后−前）：-1, 1, 0, 8, 2, 8, 6, -5, 0, -3, 3, -4, 5, -1, -4, 3, -2。 检验差值总体均值为零，求双侧 p 值。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(d_i=x_i-y_i,\\quad t=\\frac{\\bar d-\\mu_{d,0}}{s_d/\\sqrt n},\\quad \\nu=n-1\\) [1]</p><p><b>(b)</b> Mean d=0.94118, s_d=4.0999, ν=16; t=d̄/(s_d/√17)=0.94651. p=2P(T≥|t|)=0.35796. <strong>0.35796</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(d_i=x_i-y_i,\\quad t=\\frac{\\bar d-\\mu_{d,0}}{s_d/\\sqrt n},\\quad \\nu=n-1\\) [1]</p><p><b>(b)</b> 差值均值=0.94118，s_d=4.0999，ν=16；t=d̄/(s_d/√17)=0.94651。 p=2P(T≥|t|)=0.35796。 <strong>0.35796</strong> [3]</p>"
      }
    }
  ],
  "references": []
};
