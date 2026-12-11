window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c08-t02"] = {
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
        "en": "The cumulative distribution function · Explore 1",
        "zh": "累积分布函数 · 方法探究 1"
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
        "en": "The cumulative distribution function · Explore 2",
        "zh": "累积分布函数 · 方法探究 2"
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
    "en": "<h2>The cumulative distribution function</h2><h3>01 · Learning objectives</h3><p>Understand the definitions, select a valid method, calculate accurately, and interpret results in context.</p><h3>02 · Core concepts</h3><h4>8.2 The cumulative distribution function</h4><p>The CDF gives the probability to the left of x. It is non-decreasing, ranges from zero to one, and for a continuous density is obtained by integration. Quantiles are found by solving F(x)=p.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>8.2</b> \\(F(x)=P(X\\le x)=\\int_{-\\infty}^x f(u)du,\\quad f(x)=F\\prime(x),\\quad P(a<X<b)=F(b)-F(a)\\)</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>F(x)=(x/5)^4 for 0≤x≤5, with F=0 below and F=1 above. Find the 40th percentile.</p><p>Solve (x/5)^4=0.4; x=5·0.4^(1/4)=3.9764.</p><p><strong>Answer: 3.9764</strong></p><h4>Example 2</h4><p>F(x)=(x/9)^4 for 0≤x≤9, with F=0 below and F=1 above. Find the density at x=6.</p><p>Differentiate: f(x)=4x^3/9^4; substitute 6 to obtain 0.13169.</p><p><strong>Answer: 0.13169</strong></p><h4>Example 3</h4><p>F(x)=(x/8)^3 for 0≤x≤8, with F=0 below and F=1 above. Find F(4).</p><p>Substitute x=4: (4/8)^3=0.125.</p><p><strong>Answer: 0.125</strong></p><h3>05 · Common errors and exam advice</h3><ul><li>Use the correct piecewise branch; do not integrate beyond the support as though the density continued.</li></ul><h3>06 · Check your understanding</h3><p>Complete the labs, then the mastery quiz; reattempt every wrong answer until mastery. Attempt the original exam-style practice without opening the solutions. Numerical options are rounded to 5 significant figures.</p><h3>07 · Further reading</h3><p>Refer to the textbook section listed at the top of this page. This is original supplementary material, not the textbook or official past papers.</p>",
    "zh": "<h2>累积分布函数</h2><h3>01 · 学习目标</h3><p>理解定义、选择适用方法、准确计算并结合情境解释结论。</p><h3>02 · 核心知识</h3><h4>8.2 累积分布函数</h4><p>CDF 表示 x 左侧的概率，单调不减，取值从 0 到 1；对连续密度积分得到 CDF，解 F(x)=p 得分位数。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>8.2</b> \\(F(x)=P(X\\le x)=\\int_{-\\infty}^x f(u)du,\\quad f(x)=F\\prime(x),\\quad P(a<X<b)=F(b)-F(a)\\)</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>0≤x≤5 时 F(x)=(x/5)^4，左侧为 0，右侧为 1。 求第 40 百分位数。</p><p>解 (x/5)^4=0.4，得 x=3.9764。</p><p><strong>答案：3.9764</strong></p><h4>例题 2</h4><p>0≤x≤9 时 F(x)=(x/9)^4，左侧为 0，右侧为 1。 求 x=6 处的密度。</p><p>求导：f(x)=4x^3/9^4；代入 6 得 0.13169。</p><p><strong>答案：0.13169</strong></p><h4>例题 3</h4><p>0≤x≤8 时 F(x)=(x/8)^3，左侧为 0，右侧为 1。 求 F(4)。</p><p>代入 x=4：(4/8)^3=0.125。</p><p><strong>答案：0.125</strong></p><h3>05 · 常见错误与考试建议</h3><ul><li>使用正确的分段表达式，不能把支撑集内密度延伸到区间之外。</li></ul><h3>06 · 自我检查</h3><p>完成互动实验和错题循环，直至全部答对。独立完成原创考试风格练习后再看解析。数值选项按 5 位有效数字显示。</p><h3>07 · 延伸阅读</h3><p>参阅本页顶部对应的教材章节。本讲义为原创辅助材料，不是教材原文或官方真题。</p>"
  },
  "quiz": [
    {
      "id": "c08-t02-q01",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "A CDF has total area 1.",
          "zh": "CDF 的总面积必须为 1。"
        },
        {
          "en": "A CDF must be linear.",
          "zh": "CDF 必须是线性的。"
        },
        {
          "en": "A CDF is non-decreasing.",
          "zh": "CDF 单调不减。"
        },
        {
          "en": "A CDF may decrease.",
          "zh": "CDF 可以下降。"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "A CDF is non-decreasing. The CDF gives the probability to the left of x. It is non-decreasing, ranges from zero to one, and for a continuous density is obtained by integration. Quantiles are found by solving F(x)=p.",
        "zh": "CDF 单调不减。CDF 表示 x 左侧的概率，单调不减，取值从 0 到 1；对连续密度积分得到 CDF，解 F(x)=p 得分位数。"
      }
    },
    {
      "id": "c08-t02-q02",
      "question": {
        "en": "F(x)=(x/9)^2 for 0≤x≤9, with F=0 below and F=1 above. Find the 30th percentile.",
        "zh": "0≤x≤9 时 F(x)=(x/9)^2，左侧为 0，右侧为 1。 求第 30 百分位数。"
      },
      "options": [
        {
          "en": "4.9295",
          "zh": "4.9295"
        },
        {
          "en": "3.6971",
          "zh": "3.6971"
        },
        {
          "en": "6.1619",
          "zh": "6.1619"
        },
        {
          "en": "7.3942",
          "zh": "7.3942"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Solve (x/9)^2=0.3; x=9·0.3^(1/2)=4.9295.",
        "zh": "解 (x/9)^2=0.3，得 x=4.9295。"
      }
    },
    {
      "id": "c08-t02-q03",
      "question": {
        "en": "F(x)=(x/8)^4 for 0≤x≤8, with F=0 below and F=1 above. Find the density at x=1.",
        "zh": "0≤x≤8 时 F(x)=(x/8)^4，左侧为 0，右侧为 1。 求 x=1 处的密度。"
      },
      "options": [
        {
          "en": "0.00048828",
          "zh": "0.00048828"
        },
        {
          "en": "0.00097656",
          "zh": "0.00097656"
        },
        {
          "en": "0.00073242",
          "zh": "0.00073242"
        },
        {
          "en": "0.33065",
          "zh": "0.33065"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Differentiate: f(x)=4x^3/8^4; substitute 1 to obtain 0.00097656.",
        "zh": "求导：f(x)=4x^3/8^4；代入 1 得 0.00097656。"
      }
    },
    {
      "id": "c08-t02-q04",
      "question": {
        "en": "F(x)=(x/8)^4 for 0≤x≤8, with F=0 below and F=1 above. Find F(3).",
        "zh": "0≤x≤8 时 F(x)=(x/8)^4，左侧为 0，右侧为 1。 求 F(3)。"
      },
      "options": [
        {
          "en": "0.019775",
          "zh": "0.019775"
        },
        {
          "en": "0.34325",
          "zh": "0.34325"
        },
        {
          "en": "0.0098875",
          "zh": "0.0098875"
        },
        {
          "en": "0.014831",
          "zh": "0.014831"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Substitute x=3: (3/8)^4=0.019775.",
        "zh": "代入 x=3：(3/8)^4=0.019775。"
      }
    },
    {
      "id": "c08-t02-q05",
      "question": {
        "en": "F(x)=(x/5)^2 for 0≤x≤5, with F=0 below and F=1 above. Find the 60th percentile.",
        "zh": "0≤x≤5 时 F(x)=(x/5)^2，左侧为 0，右侧为 1。 求第 60 百分位数。"
      },
      "options": [
        {
          "en": "4.8413",
          "zh": "4.8413"
        },
        {
          "en": "3.873",
          "zh": "3.873"
        },
        {
          "en": "5.8095",
          "zh": "5.8095"
        },
        {
          "en": "2.9047",
          "zh": "2.9047"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Solve (x/5)^2=0.6; x=5·0.6^(1/2)=3.873.",
        "zh": "解 (x/5)^2=0.6，得 x=3.873。"
      }
    },
    {
      "id": "c08-t02-q06",
      "question": {
        "en": "F(x)=(x/3)^3 for 0≤x≤3, with F=0 below and F=1 above. Find the density at x=1.",
        "zh": "0≤x≤3 时 F(x)=(x/3)^3，左侧为 0，右侧为 1。 求 x=1 处的密度。"
      },
      "options": [
        {
          "en": "0.055555",
          "zh": "0.055555"
        },
        {
          "en": "0.40444",
          "zh": "0.40444"
        },
        {
          "en": "0.083333",
          "zh": "0.083333"
        },
        {
          "en": "0.11111",
          "zh": "0.11111"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Differentiate: f(x)=3x^2/3^3; substitute 1 to obtain 0.11111.",
        "zh": "求导：f(x)=3x^2/3^3；代入 1 得 0.11111。"
      }
    },
    {
      "id": "c08-t02-q07",
      "question": {
        "en": "F(x)=(x/6)^3 for 0≤x≤6, with F=0 below and F=1 above. Find F(3).",
        "zh": "0≤x≤6 时 F(x)=(x/6)^3，左侧为 0，右侧为 1。 求 F(3)。"
      },
      "options": [
        {
          "en": "0.125",
          "zh": "0.125"
        },
        {
          "en": "0.41375",
          "zh": "0.41375"
        },
        {
          "en": "0.09375",
          "zh": "0.09375"
        },
        {
          "en": "0.0625",
          "zh": "0.0625"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Substitute x=3: (3/6)^3=0.125.",
        "zh": "代入 x=3：(3/6)^3=0.125。"
      }
    },
    {
      "id": "c08-t02-q08",
      "question": {
        "en": "F(x)=(x/4)^3 for 0≤x≤4, with F=0 below and F=1 above. Find the 30th percentile.",
        "zh": "0≤x≤4 时 F(x)=(x/4)^3，左侧为 0，右侧为 1。 求第 30 百分位数。"
      },
      "options": [
        {
          "en": "4.0166",
          "zh": "4.0166"
        },
        {
          "en": "2.6777",
          "zh": "2.6777"
        },
        {
          "en": "2.0083",
          "zh": "2.0083"
        },
        {
          "en": "3.3471",
          "zh": "3.3471"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Solve (x/4)^3=0.3; x=4·0.3^(1/3)=2.6777.",
        "zh": "解 (x/4)^3=0.3，得 x=2.6777。"
      }
    },
    {
      "id": "c08-t02-q09",
      "question": {
        "en": "F(x)=(x/9)^2 for 0≤x≤9, with F=0 below and F=1 above. Find the density at x=2.",
        "zh": "0≤x≤9 时 F(x)=(x/9)^2，左侧为 0，右侧为 1。 求 x=2 处的密度。"
      },
      "options": [
        {
          "en": "0.049383",
          "zh": "0.049383"
        },
        {
          "en": "0.037037",
          "zh": "0.037037"
        },
        {
          "en": "0.024692",
          "zh": "0.024692"
        },
        {
          "en": "0.36309",
          "zh": "0.36309"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Differentiate: f(x)=2x^1/9^2; substitute 2 to obtain 0.049383.",
        "zh": "求导：f(x)=2x^1/9^2；代入 2 得 0.049383。"
      }
    },
    {
      "id": "c08-t02-q10",
      "question": {
        "en": "F(x)=(x/5)^4 for 0≤x≤5, with F=0 below and F=1 above. Find F(4).",
        "zh": "0≤x≤5 时 F(x)=(x/5)^4，左侧为 0，右侧为 1。 求 F(4)。"
      },
      "options": [
        {
          "en": "0.2048",
          "zh": "0.2048"
        },
        {
          "en": "0.60443",
          "zh": "0.60443"
        },
        {
          "en": "0.3072",
          "zh": "0.3072"
        },
        {
          "en": "0.4096",
          "zh": "0.4096"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Substitute x=4: (4/5)^4=0.4096.",
        "zh": "代入 x=4：(4/5)^4=0.4096。"
      }
    },
    {
      "id": "c08-t02-q11",
      "question": {
        "en": "F(x)=(x/5)^2 for 0≤x≤5, with F=0 below and F=1 above. Find the 30th percentile.",
        "zh": "0≤x≤5 时 F(x)=(x/5)^2，左侧为 0，右侧为 1。 求第 30 百分位数。"
      },
      "options": [
        {
          "en": "3.4232",
          "zh": "3.4232"
        },
        {
          "en": "4.1079",
          "zh": "4.1079"
        },
        {
          "en": "2.7386",
          "zh": "2.7386"
        },
        {
          "en": "2.0539",
          "zh": "2.0539"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Solve (x/5)^2=0.3; x=5·0.3^(1/2)=2.7386.",
        "zh": "解 (x/5)^2=0.3，得 x=2.7386。"
      }
    },
    {
      "id": "c08-t02-q12",
      "question": {
        "en": "F(x)=(x/3)^4 for 0≤x≤3, with F=0 below and F=1 above. Find the density at x=1.",
        "zh": "0≤x≤3 时 F(x)=(x/3)^4，左侧为 0，右侧为 1。 求 x=1 处的密度。"
      },
      "options": [
        {
          "en": "0.024692",
          "zh": "0.024692"
        },
        {
          "en": "0.049383",
          "zh": "0.049383"
        },
        {
          "en": "0.36309",
          "zh": "0.36309"
        },
        {
          "en": "0.037037",
          "zh": "0.037037"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Differentiate: f(x)=4x^3/3^4; substitute 1 to obtain 0.049383.",
        "zh": "求导：f(x)=4x^3/3^4；代入 1 得 0.049383。"
      }
    },
    {
      "id": "c08-t02-q13",
      "question": {
        "en": "F(x)=(x/6)^3 for 0≤x≤6, with F=0 below and F=1 above. Find F(4).",
        "zh": "0≤x≤6 时 F(x)=(x/6)^3，左侧为 0，右侧为 1。 求 F(4)。"
      },
      "options": [
        {
          "en": "0.22223",
          "zh": "0.22223"
        },
        {
          "en": "0.2963",
          "zh": "0.2963"
        },
        {
          "en": "0.52852",
          "zh": "0.52852"
        },
        {
          "en": "0.14815",
          "zh": "0.14815"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Substitute x=4: (4/6)^3=0.2963.",
        "zh": "代入 x=4：(4/6)^3=0.2963。"
      }
    },
    {
      "id": "c08-t02-q14",
      "question": {
        "en": "F(x)=(x/6)^4 for 0≤x≤6, with F=0 below and F=1 above. Find the 50th percentile.",
        "zh": "0≤x≤6 时 F(x)=(x/6)^4，左侧为 0，右侧为 1。 求第 50 百分位数。"
      },
      "options": [
        {
          "en": "7.5681",
          "zh": "7.5681"
        },
        {
          "en": "5.0454",
          "zh": "5.0454"
        },
        {
          "en": "6.3068",
          "zh": "6.3068"
        },
        {
          "en": "3.784",
          "zh": "3.784"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Solve (x/6)^4=0.5; x=6·0.5^(1/4)=5.0454.",
        "zh": "解 (x/6)^4=0.5，得 x=5.0454。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. The cumulative distribution function",
        "zh": "1. 累积分布函数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-t02-P1 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c08-t02-P1 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>F(x)=(x/7)^2 for 0≤x≤7, with F=0 below and F=1 above. Find the 30th percentile.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>0≤x≤7 时 F(x)=(x/7)^2，左侧为 0，右侧为 1。 求第 30 百分位数。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(F(x)=P(X\\le x)=\\int_{-\\infty}^x f(u)du,\\quad f(x)=F\\prime(x),\\quad P(a<X<b)=F(b)-F(a)\\) [1]</p><p><b>(b)</b> Solve (x/7)^2=0.3; x=7·0.3^(1/2)=3.8341. <strong>3.8341</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(F(x)=P(X\\le x)=\\int_{-\\infty}^x f(u)du,\\quad f(x)=F\\prime(x),\\quad P(a<X<b)=F(b)-F(a)\\) [1]</p><p><b>(b)</b> 解 (x/7)^2=0.3，得 x=3.8341。 <strong>3.8341</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "2. The cumulative distribution function",
        "zh": "2. 累积分布函数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-t02-P2 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c08-t02-P2 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>F(x)=(x/4)^4 for 0≤x≤4, with F=0 below and F=1 above. Find the density at x=3.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>0≤x≤4 时 F(x)=(x/4)^4，左侧为 0，右侧为 1。 求 x=3 处的密度。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(F(x)=P(X\\le x)=\\int_{-\\infty}^x f(u)du,\\quad f(x)=F\\prime(x),\\quad P(a<X<b)=F(b)-F(a)\\) [1]</p><p><b>(b)</b> Differentiate: f(x)=4x^3/4^4; substitute 3 to obtain 0.42188. <strong>0.42188</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(F(x)=P(X\\le x)=\\int_{-\\infty}^x f(u)du,\\quad f(x)=F\\prime(x),\\quad P(a<X<b)=F(b)-F(a)\\) [1]</p><p><b>(b)</b> 求导：f(x)=4x^3/4^4；代入 3 得 0.42188。 <strong>0.42188</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "3. The cumulative distribution function",
        "zh": "3. 累积分布函数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-t02-P3 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c08-t02-P3 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>F(x)=(x/8)^4 for 0≤x≤8, with F=0 below and F=1 above. Find F(3).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>0≤x≤8 时 F(x)=(x/8)^4，左侧为 0，右侧为 1。 求 F(3)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(F(x)=P(X\\le x)=\\int_{-\\infty}^x f(u)du,\\quad f(x)=F\\prime(x),\\quad P(a<X<b)=F(b)-F(a)\\) [1]</p><p><b>(b)</b> Substitute x=3: (3/8)^4=0.019775. <strong>0.019775</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(F(x)=P(X\\le x)=\\int_{-\\infty}^x f(u)du,\\quad f(x)=F\\prime(x),\\quad P(a<X<b)=F(b)-F(a)\\) [1]</p><p><b>(b)</b> 代入 x=3：(3/8)^4=0.019775。 <strong>0.019775</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "4. The cumulative distribution function",
        "zh": "4. 累积分布函数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-t02-P4 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c08-t02-P4 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>F(x)=(x/4)^4 for 0≤x≤4, with F=0 below and F=1 above. Find the 40th percentile.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>0≤x≤4 时 F(x)=(x/4)^4，左侧为 0，右侧为 1。 求第 40 百分位数。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(F(x)=P(X\\le x)=\\int_{-\\infty}^x f(u)du,\\quad f(x)=F\\prime(x),\\quad P(a<X<b)=F(b)-F(a)\\) [1]</p><p><b>(b)</b> Solve (x/4)^4=0.4; x=4·0.4^(1/4)=3.1811. <strong>3.1811</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(F(x)=P(X\\le x)=\\int_{-\\infty}^x f(u)du,\\quad f(x)=F\\prime(x),\\quad P(a<X<b)=F(b)-F(a)\\) [1]</p><p><b>(b)</b> 解 (x/4)^4=0.4，得 x=3.1811。 <strong>3.1811</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "5. The cumulative distribution function",
        "zh": "5. 累积分布函数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-t02-P5 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c08-t02-P5 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>F(x)=(x/6)^2 for 0≤x≤6, with F=0 below and F=1 above. Find the density at x=4.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>0≤x≤6 时 F(x)=(x/6)^2，左侧为 0，右侧为 1。 求 x=4 处的密度。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(F(x)=P(X\\le x)=\\int_{-\\infty}^x f(u)du,\\quad f(x)=F\\prime(x),\\quad P(a<X<b)=F(b)-F(a)\\) [1]</p><p><b>(b)</b> Differentiate: f(x)=2x^1/6^2; substitute 4 to obtain 0.22222. <strong>0.22222</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(F(x)=P(X\\le x)=\\int_{-\\infty}^x f(u)du,\\quad f(x)=F\\prime(x),\\quad P(a<X<b)=F(b)-F(a)\\) [1]</p><p><b>(b)</b> 求导：f(x)=2x^1/6^2；代入 4 得 0.22222。 <strong>0.22222</strong> [3]</p>"
      }
    }
  ],
  "references": []
};
