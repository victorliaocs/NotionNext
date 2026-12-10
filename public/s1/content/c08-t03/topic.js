window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c08-t03"] = {
  "videos": [
    {
      "title": {
        "en": "Modelling with the normal distribution",
        "zh": "正态分布建模"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Modelling with the normal distribution · CIE 9709 S1 · Bilingual mathematics video by Math1234567.",
        "zh": "正态分布建模 · CIE 9709 S1 · Math1234567 双语数学教学视频。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Modelling with the normal distribution · Explore method 1",
        "zh": "正态分布建模 · 方法探究1"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Explore eight input scenarios; predict, visualise and reveal the calculation.",
        "zh": "探索八种输入情境；预测、观察并显示计算过程。"
      }
    },
    {
      "title": {
        "en": "Modelling with the normal distribution · Explore methods 2–3",
        "zh": "正态分布建模 · 方法探究2–3"
      },
      "src": "lab02.html",
      "embed": true,
      "description": {
        "en": "Explore eight input scenarios; predict, visualise and reveal the calculation.",
        "zh": "探索八种输入情境；预测、观察并显示计算过程。"
      }
    }
  ],
  "notes": {
    "en": "<h2>Modelling with the normal distribution</h2><h3>01 · Learning objectives</h3><p>Explain the concept, apply the method to data, and interpret the result in context.</p><h3>02 · Core concepts</h3><p>Normal modelling requires choosing parameters and translating contextual statements into probability equations. Inverse normal calculations recover a boundary from a specified probability; two independent percentile equations can determine unknown μ and σ.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\">\\(x=\\mu+\\sigma\\Phi^{-1}(p)\\); for two known percentiles, \\(x_i=\\mu+\\sigma z_i\\).</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>X ~ N(68, 81). Find the 90th percentile (3 s.f.).</p><p>68+9×Φ⁻¹(0.9) ≈ 79.5.</p><p><strong>Answer: 79.5</strong></p><h4>Example 2</h4><p>X is normal with mean 70. P(X&lt;80)≈0.8413. Estimate σ.</p><p>(80−70)/1 = 10.</p><p><strong>Answer: 10</strong></p><h4>Example 3</h4><p>X is normal with σ=8. P(X&lt;64)≈0.1587. Estimate μ.</p><p>64−(−1)×8 = 72.</p><p><strong>Answer: 72</strong></p><h3>05 · Common errors and exam advice</h3><p>Convert upper-tail probabilities to left-tail probabilities before inversion. Check σ>0 and interpret units.</p><h3>06 · Check your understanding</h3><p>Complete both labs and the mastery quiz. Reattempt every incorrect question; then attempt the exam-style practice without opening solutions.</p><h3>07 · Official exam resources</h3><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge official past papers and specimen papers</a></p>",
    "zh": "<h2>正态分布建模</h2><h3>01 · 学习目标</h3><p>解释核心概念，应用方法解决数据问题，并结合情境解释结果。</p><h3>02 · 核心知识</h3><p>正态建模需选择参数并将情境转换为概率方程。逆正态计算由概率求边界；两个独立的分位数方程可以求未知 μ 和 σ。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\">x=μ+σΦ⁻¹(p)；两个已知分位数满足 xᵢ=μ+σzᵢ。</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>X ~ N(68, 81)。求第90百分位数（3位有效数字）。</p><p>68+9×Φ⁻¹(0.9) ≈ 79.5。</p><p><strong>答案：79.5</strong></p><h4>例题 2</h4><p>X 正态分布，均值 70，P(X&lt;80)≈0.8413。估计 σ。</p><p>(80−70)/1 = 10。</p><p><strong>答案：10</strong></p><h4>例题 3</h4><p>X 正态分布，σ=8，P(X&lt;64)≈0.1587。估计 μ。</p><p>64−(−1)×8 = 72。</p><p><strong>答案：72</strong></p><h3>05 · 常见错误与考试建议</h3><p>逆运算前将右尾概率转为左尾概率；检查 σ>0 并解释单位。</p><h3>06 · 自我检查</h3><p>完成两个互动实验及错题循环测评；重做每道错题，然后独立完成考试风格练习，最后查看解析。</p><h3>07 · 官方考试资源</h3><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge 官方历年真题及样卷入口</a></p>"
  },
  "quiz": [
    {
      "id": "c08-t03-q01",
      "question": {
        "en": "X ~ N(60, 64). Find the 90th percentile (3 s.f.).",
        "zh": "X ~ N(60, 64)。求第90百分位数（3位有效数字）。"
      },
      "options": [
        "70.3",
        "71.3",
        "140.6",
        "35.15"
      ],
      "correct": 0,
      "explanation": {
        "en": "60+8×Φ⁻¹(0.9) ≈ 70.3.",
        "zh": "60+8×Φ⁻¹(0.9) ≈ 70.3。"
      }
    },
    {
      "id": "c08-t03-q02",
      "question": {
        "en": "X is normal with mean 60. P(X<68)≈0.8413. Estimate σ.",
        "zh": "X 正态分布，均值 60，P(X<68)≈0.8413。估计 σ。"
      },
      "options": [
        "16",
        "9",
        "7",
        "8"
      ],
      "correct": 3,
      "explanation": {
        "en": "(68−60)/1 = 8.",
        "zh": "(68−60)/1 = 8。"
      }
    },
    {
      "id": "c08-t03-q03",
      "question": {
        "en": "X is normal with σ=8. P(X<52)≈0.1587. Estimate μ.",
        "zh": "X 正态分布，σ=8，P(X<52)≈0.1587。估计 μ。"
      },
      "options": [
        "120",
        "59",
        "60",
        "61"
      ],
      "correct": 2,
      "explanation": {
        "en": "52−(−1)×8 = 60.",
        "zh": "52−(−1)×8 = 60。"
      }
    },
    {
      "id": "c08-t03-q04",
      "question": {
        "en": "X ~ N(62, 81). Find the 90th percentile (3 s.f.).",
        "zh": "X ~ N(62, 81)。求第90百分位数（3位有效数字）。"
      },
      "options": [
        "36.75",
        "74.5",
        "147",
        "73.5"
      ],
      "correct": 3,
      "explanation": {
        "en": "62+9×Φ⁻¹(0.9) ≈ 73.5.",
        "zh": "62+9×Φ⁻¹(0.9) ≈ 73.5。"
      }
    },
    {
      "id": "c08-t03-q05",
      "question": {
        "en": "X is normal with mean 62. P(X<71)≈0.8413. Estimate σ.",
        "zh": "X 正态分布，均值 62，P(X<71)≈0.8413。估计 σ。"
      },
      "options": [
        "18",
        "10",
        "8",
        "9"
      ],
      "correct": 3,
      "explanation": {
        "en": "(71−62)/1 = 9.",
        "zh": "(71−62)/1 = 9。"
      }
    },
    {
      "id": "c08-t03-q06",
      "question": {
        "en": "X is normal with σ=9. P(X<53)≈0.1587. Estimate μ.",
        "zh": "X 正态分布，σ=9，P(X<53)≈0.1587。估计 μ。"
      },
      "options": [
        "124",
        "63",
        "62",
        "61"
      ],
      "correct": 2,
      "explanation": {
        "en": "53−(−1)×9 = 62.",
        "zh": "53−(−1)×9 = 62。"
      }
    },
    {
      "id": "c08-t03-q07",
      "question": {
        "en": "X ~ N(64, 100). Find the 90th percentile (3 s.f.).",
        "zh": "X ~ N(64, 100)。求第90百分位数（3位有效数字）。"
      },
      "options": [
        "38.4",
        "77.8",
        "153.6",
        "76.8"
      ],
      "correct": 3,
      "explanation": {
        "en": "64+10×Φ⁻¹(0.9) ≈ 76.8.",
        "zh": "64+10×Φ⁻¹(0.9) ≈ 76.8。"
      }
    },
    {
      "id": "c08-t03-q08",
      "question": {
        "en": "X is normal with mean 64. P(X<74)≈0.8413. Estimate σ.",
        "zh": "X 正态分布，均值 64，P(X<74)≈0.8413。估计 σ。"
      },
      "options": [
        "9",
        "11",
        "20",
        "10"
      ],
      "correct": 3,
      "explanation": {
        "en": "(74−64)/1 = 10.",
        "zh": "(74−64)/1 = 10。"
      }
    },
    {
      "id": "c08-t03-q09",
      "question": {
        "en": "X is normal with σ=10. P(X<54)≈0.1587. Estimate μ.",
        "zh": "X 正态分布，σ=10，P(X<54)≈0.1587。估计 μ。"
      },
      "options": [
        "65",
        "128",
        "64",
        "63"
      ],
      "correct": 2,
      "explanation": {
        "en": "54−(−1)×10 = 64.",
        "zh": "54−(−1)×10 = 64。"
      }
    },
    {
      "id": "c08-t03-q10",
      "question": {
        "en": "X ~ N(66, 64). Find the 90th percentile (3 s.f.).",
        "zh": "X ~ N(66, 64)。求第90百分位数（3位有效数字）。"
      },
      "options": [
        "77.3",
        "38.15",
        "152.6",
        "76.3"
      ],
      "correct": 3,
      "explanation": {
        "en": "66+8×Φ⁻¹(0.9) ≈ 76.3.",
        "zh": "66+8×Φ⁻¹(0.9) ≈ 76.3。"
      }
    },
    {
      "id": "c08-t03-q11",
      "question": {
        "en": "X is normal with mean 66. P(X<74)≈0.8413. Estimate σ.",
        "zh": "X 正态分布，均值 66，P(X<74)≈0.8413。估计 σ。"
      },
      "options": [
        "9",
        "8",
        "16",
        "7"
      ],
      "correct": 1,
      "explanation": {
        "en": "(74−66)/1 = 8.",
        "zh": "(74−66)/1 = 8。"
      }
    },
    {
      "id": "c08-t03-q12",
      "question": {
        "en": "X is normal with σ=8. P(X<58)≈0.1587. Estimate μ.",
        "zh": "X 正态分布，σ=8，P(X<58)≈0.1587。估计 μ。"
      },
      "options": [
        "66",
        "65",
        "67",
        "132"
      ],
      "correct": 0,
      "explanation": {
        "en": "58−(−1)×8 = 66.",
        "zh": "58−(−1)×8 = 66。"
      }
    },
    {
      "id": "c08-t03-concept-1",
      "question": {
        "en": "A value has 10% probability above it. Which left-tail probability is used for inverse normal?",
        "zh": "某值以上概率10%，逆正态使用哪个左尾概率？"
      },
      "options": [
        {
          "en": "0.10",
          "zh": "0.10"
        },
        {
          "en": "0.50",
          "zh": "0.50"
        },
        {
          "en": "1.10",
          "zh": "1.10"
        },
        {
          "en": "0.90",
          "zh": "0.90"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Left and right tail probabilities sum to one.",
        "zh": "左右尾概率和为1。"
      }
    },
    {
      "id": "c08-t03-concept-2",
      "question": {
        "en": "Which restriction must an estimated normal standard deviation satisfy?",
        "zh": "估计的正态标准差必须满足什么？"
      },
      "options": [
        {
          "en": "σ=0",
          "zh": "σ=0"
        },
        {
          "en": "σ<0",
          "zh": "σ<0"
        },
        {
          "en": "σ>0",
          "zh": "σ>0"
        },
        {
          "en": "σ=μ",
          "zh": "σ=μ"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "A nondegenerate normal distribution has positive standard deviation.",
        "zh": "非退化正态分布标准差为正。"
      }
    }
  ],
  "pastpapers": [
    {
      "id": "c08-t03-QB-H1956",
      "title": {
        "en": "Modelling with the normal distribution",
        "zh": "正态分布建模"
      },
      "source": {
        "en": "Giles Hayter · Five Thousand Questions · Q1956 · p. 117 · adapted wording",
        "zh": "Giles Hayter · 5000题题库 · 第1956题 · PDF第117页 · 题意改写"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>A normal variable Y satisfies P(Y&lt;0)=P(Y&gt;4)=0.2. Find its mean and standard deviation.</p>",
        "zh": "<p>正态变量Y满足P(Y&lt;0)=P(Y&gt;4)=0.2，求均值和标准差。</p>"
      },
      "solutionHtml": {
        "en": "<p>By symmetry, μ=2. Φ⁻¹(0.8)=0.841621. Hence (4−2)/σ=0.841621, giving σ≈2.3764.</p>",
        "zh": "<p>由对称性 μ=2。标准正态80%分位数约0.841621，因此(4−2)/σ=0.841621，得σ≈2.3764。</p>"
      },
      "bankMeta": {
        "sourceId": 1956,
        "origin": "source_adaptation",
        "review": "curated_needs_review",
        "topic": "c08-t03"
      }
    },
    {
      "id": "c08-t03-QB-O1",
      "title": {
        "en": "Modelling with the normal distribution",
        "zh": "正态分布建模"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>The mass of a product is normally distributed with mean 60 g and standard deviation 5 g. Estimate the proportion exceeding 70 g.</p>",
        "zh": "<p>产品质量服从正态分布，均值60克，标准差5克。估计超过70克的比例。</p>"
      },
      "solutionHtml": {
        "en": "<p>Standardise: z=(70−60)/5=2. Take 1−Φ(z)=0.022750.</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 224\" style=\"width:100%;max-width:500px;background:white;color:#17283b\" role=\"img\" aria-label=\"Density / 密度\"><path d=\"M50 20V176H340\" fill=\"none\" stroke=\"#26374b\"/><path d=\"M50 176.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"180.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0</text><path d=\"M50 147.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"151.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.018</text><path d=\"M50 118.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"122.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.036</text><path d=\"M50 89.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"93.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.054</text><path d=\"M50 60.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"64.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.071</text><path d=\"M50 31.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"35.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.089</text><polyline points=\"50.00,175.96 53.62,175.94 57.25,175.91 60.88,175.86 64.50,175.80 68.12,175.72 71.75,175.60 75.38,175.44 79.00,175.23 82.62,174.94 86.25,174.56 89.88,174.07 93.50,173.43 97.12,172.62 100.75,171.59 104.38,170.31 108.00,168.73 111.62,166.81 115.25,164.49 118.88,161.73 122.50,158.48 126.12,154.71 129.75,150.38 133.38,145.48 137.00,140.00 140.62,133.97 144.25,127.41 147.88,120.39 151.50,112.98 155.12,105.30 158.75,97.48 162.38,89.65 166.00,81.99 169.62,74.67 173.25,67.86 176.88,61.75 180.50,56.49 184.12,52.23 187.75,49.10 191.38,47.18 195.00,46.54 198.62,47.18 202.25,49.10 205.88,52.23 209.50,56.49 213.12,61.75 216.75,67.86 220.38,74.67 224.00,81.99 227.62,89.65 231.25,97.48 234.88,105.30 238.50,112.98 242.12,120.39 245.75,127.41 249.38,133.97 253.00,140.00 256.62,145.48 260.25,150.38 263.88,154.71 267.50,158.48 271.12,161.73 274.75,164.49 278.38,166.81 282.00,168.73 285.62,170.31 289.25,171.59 292.88,172.62 296.50,173.43 300.12,174.07 303.75,174.56 307.38,174.94 311.00,175.23 314.62,175.44 318.25,175.60 321.88,175.72 325.50,175.80 329.12,175.86 332.75,175.91 336.38,175.94 340.00,175.96\" fill=\"none\" stroke=\"#266da5\" stroke-width=\"2.5\"/><text x=\"50.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">40</text><text x=\"195.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">60</text><text x=\"340.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">80</text><text x=\"195\" y=\"214\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">x</text><text x=\"10\" y=\"104\" transform=\"rotate(-90 10 104)\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">Density / 密度</text></svg>",
        "zh": "<p>标准化 z=(70−60)/5=2。求右尾1−Φ(z)=0.022750。</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 224\" style=\"width:100%;max-width:500px;background:white;color:#17283b\" role=\"img\" aria-label=\"Density / 密度\"><path d=\"M50 20V176H340\" fill=\"none\" stroke=\"#26374b\"/><path d=\"M50 176.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"180.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0</text><path d=\"M50 147.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"151.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.018</text><path d=\"M50 118.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"122.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.036</text><path d=\"M50 89.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"93.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.054</text><path d=\"M50 60.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"64.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.071</text><path d=\"M50 31.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"35.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.089</text><polyline points=\"50.00,175.96 53.62,175.94 57.25,175.91 60.88,175.86 64.50,175.80 68.12,175.72 71.75,175.60 75.38,175.44 79.00,175.23 82.62,174.94 86.25,174.56 89.88,174.07 93.50,173.43 97.12,172.62 100.75,171.59 104.38,170.31 108.00,168.73 111.62,166.81 115.25,164.49 118.88,161.73 122.50,158.48 126.12,154.71 129.75,150.38 133.38,145.48 137.00,140.00 140.62,133.97 144.25,127.41 147.88,120.39 151.50,112.98 155.12,105.30 158.75,97.48 162.38,89.65 166.00,81.99 169.62,74.67 173.25,67.86 176.88,61.75 180.50,56.49 184.12,52.23 187.75,49.10 191.38,47.18 195.00,46.54 198.62,47.18 202.25,49.10 205.88,52.23 209.50,56.49 213.12,61.75 216.75,67.86 220.38,74.67 224.00,81.99 227.62,89.65 231.25,97.48 234.88,105.30 238.50,112.98 242.12,120.39 245.75,127.41 249.38,133.97 253.00,140.00 256.62,145.48 260.25,150.38 263.88,154.71 267.50,158.48 271.12,161.73 274.75,164.49 278.38,166.81 282.00,168.73 285.62,170.31 289.25,171.59 292.88,172.62 296.50,173.43 300.12,174.07 303.75,174.56 307.38,174.94 311.00,175.23 314.62,175.44 318.25,175.60 321.88,175.72 325.50,175.80 329.12,175.86 332.75,175.91 336.38,175.94 340.00,175.96\" fill=\"none\" stroke=\"#266da5\" stroke-width=\"2.5\"/><text x=\"50.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">40</text><text x=\"195.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">60</text><text x=\"340.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">80</text><text x=\"195\" y=\"214\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">x</text><text x=\"10\" y=\"104\" transform=\"rotate(-90 10 104)\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">Density / 密度</text></svg>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c08-t03"
      }
    },
    {
      "id": "c08-t03-QB-O2",
      "title": {
        "en": "Modelling with the normal distribution",
        "zh": "正态分布建模"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>The mass of a product is normally distributed with mean 65 g and standard deviation 6 g. Estimate the proportion exceeding 71 g.</p>",
        "zh": "<p>产品质量服从正态分布，均值65克，标准差6克。估计超过71克的比例。</p>"
      },
      "solutionHtml": {
        "en": "<p>Standardise: z=(71−65)/6=1. Take 1−Φ(z)=0.158655.</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 224\" style=\"width:100%;max-width:500px;background:white;color:#17283b\" role=\"img\" aria-label=\"Density / 密度\"><path d=\"M50 20V176H340\" fill=\"none\" stroke=\"#26374b\"/><path d=\"M50 176.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"180.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0</text><path d=\"M50 147.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"151.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.015</text><path d=\"M50 118.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"122.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.03</text><path d=\"M50 89.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"93.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.045</text><path d=\"M50 60.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"64.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.06</text><path d=\"M50 31.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"35.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.074</text><polyline points=\"50.00,175.96 53.63,175.94 57.25,175.91 60.87,175.86 64.50,175.80 68.12,175.72 71.75,175.60 75.38,175.44 79.00,175.23 82.62,174.94 86.25,174.56 89.88,174.07 93.50,173.43 97.12,172.62 100.75,171.59 104.38,170.31 108.00,168.73 111.63,166.81 115.25,164.49 118.87,161.73 122.50,158.48 126.13,154.71 129.75,150.38 133.38,145.48 137.00,140.00 140.62,133.97 144.25,127.41 147.88,120.39 151.50,112.98 155.12,105.30 158.75,97.48 162.38,89.65 166.00,81.99 169.62,74.67 173.25,67.86 176.88,61.75 180.50,56.49 184.13,52.23 187.75,49.10 191.38,47.18 195.00,46.54 198.62,47.18 202.25,49.10 205.87,52.23 209.50,56.49 213.12,61.75 216.75,67.86 220.38,74.67 224.00,81.99 227.63,89.65 231.25,97.48 234.87,105.30 238.50,112.98 242.12,120.39 245.75,127.41 249.38,133.97 253.00,140.00 256.62,145.48 260.25,150.38 263.88,154.71 267.50,158.48 271.12,161.73 274.75,164.49 278.38,166.81 282.00,168.73 285.62,170.31 289.25,171.59 292.88,172.62 296.50,173.43 300.12,174.07 303.75,174.56 307.37,174.94 311.00,175.23 314.62,175.44 318.25,175.60 321.88,175.72 325.50,175.80 329.12,175.86 332.75,175.91 336.38,175.94 340.00,175.96\" fill=\"none\" stroke=\"#266da5\" stroke-width=\"2.5\"/><text x=\"50.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">41</text><text x=\"195.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">65</text><text x=\"340.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">89</text><text x=\"195\" y=\"214\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">x</text><text x=\"10\" y=\"104\" transform=\"rotate(-90 10 104)\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">Density / 密度</text></svg>",
        "zh": "<p>标准化 z=(71−65)/6=1。求右尾1−Φ(z)=0.158655。</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 224\" style=\"width:100%;max-width:500px;background:white;color:#17283b\" role=\"img\" aria-label=\"Density / 密度\"><path d=\"M50 20V176H340\" fill=\"none\" stroke=\"#26374b\"/><path d=\"M50 176.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"180.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0</text><path d=\"M50 147.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"151.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.015</text><path d=\"M50 118.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"122.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.03</text><path d=\"M50 89.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"93.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.045</text><path d=\"M50 60.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"64.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.06</text><path d=\"M50 31.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"35.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.074</text><polyline points=\"50.00,175.96 53.63,175.94 57.25,175.91 60.87,175.86 64.50,175.80 68.12,175.72 71.75,175.60 75.38,175.44 79.00,175.23 82.62,174.94 86.25,174.56 89.88,174.07 93.50,173.43 97.12,172.62 100.75,171.59 104.38,170.31 108.00,168.73 111.63,166.81 115.25,164.49 118.87,161.73 122.50,158.48 126.13,154.71 129.75,150.38 133.38,145.48 137.00,140.00 140.62,133.97 144.25,127.41 147.88,120.39 151.50,112.98 155.12,105.30 158.75,97.48 162.38,89.65 166.00,81.99 169.62,74.67 173.25,67.86 176.88,61.75 180.50,56.49 184.13,52.23 187.75,49.10 191.38,47.18 195.00,46.54 198.62,47.18 202.25,49.10 205.87,52.23 209.50,56.49 213.12,61.75 216.75,67.86 220.38,74.67 224.00,81.99 227.63,89.65 231.25,97.48 234.87,105.30 238.50,112.98 242.12,120.39 245.75,127.41 249.38,133.97 253.00,140.00 256.62,145.48 260.25,150.38 263.88,154.71 267.50,158.48 271.12,161.73 274.75,164.49 278.38,166.81 282.00,168.73 285.62,170.31 289.25,171.59 292.88,172.62 296.50,173.43 300.12,174.07 303.75,174.56 307.37,174.94 311.00,175.23 314.62,175.44 318.25,175.60 321.88,175.72 325.50,175.80 329.12,175.86 332.75,175.91 336.38,175.94 340.00,175.96\" fill=\"none\" stroke=\"#266da5\" stroke-width=\"2.5\"/><text x=\"50.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">41</text><text x=\"195.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">65</text><text x=\"340.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">89</text><text x=\"195\" y=\"214\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">x</text><text x=\"10\" y=\"104\" transform=\"rotate(-90 10 104)\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">Density / 密度</text></svg>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c08-t03"
      }
    },
    {
      "id": "c08-t03-QB-O3",
      "title": {
        "en": "Modelling with the normal distribution",
        "zh": "正态分布建模"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>The mass of a product is normally distributed with mean 70 g and standard deviation 7 g. Estimate the proportion exceeding 84 g.</p>",
        "zh": "<p>产品质量服从正态分布，均值70克，标准差7克。估计超过84克的比例。</p>"
      },
      "solutionHtml": {
        "en": "<p>Standardise: z=(84−70)/7=2. Take 1−Φ(z)=0.022750.</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 224\" style=\"width:100%;max-width:500px;background:white;color:#17283b\" role=\"img\" aria-label=\"Density / 密度\"><path d=\"M50 20V176H340\" fill=\"none\" stroke=\"#26374b\"/><path d=\"M50 176.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"180.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0</text><path d=\"M50 147.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"151.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.013</text><path d=\"M50 118.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"122.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.026</text><path d=\"M50 89.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"93.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.038</text><path d=\"M50 60.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"64.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.051</text><path d=\"M50 31.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"35.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.064</text><polyline points=\"50.00,175.96 53.63,175.94 57.25,175.91 60.88,175.86 64.50,175.80 68.12,175.72 71.75,175.60 75.38,175.44 79.00,175.23 82.62,174.94 86.25,174.56 89.88,174.07 93.50,173.43 97.12,172.62 100.75,171.59 104.38,170.31 108.00,168.73 111.62,166.81 115.25,164.49 118.87,161.73 122.50,158.48 126.13,154.71 129.75,150.38 133.38,145.48 137.00,140.00 140.62,133.97 144.25,127.41 147.88,120.39 151.50,112.98 155.12,105.30 158.75,97.48 162.38,89.65 166.00,81.99 169.62,74.67 173.25,67.86 176.88,61.75 180.50,56.49 184.13,52.23 187.75,49.10 191.37,47.18 195.00,46.54 198.62,47.18 202.25,49.10 205.87,52.23 209.50,56.49 213.12,61.75 216.75,67.86 220.38,74.67 224.00,81.99 227.62,89.65 231.25,97.48 234.88,105.30 238.50,112.98 242.12,120.39 245.75,127.41 249.38,133.97 253.00,140.00 256.62,145.48 260.25,150.38 263.88,154.71 267.50,158.48 271.12,161.73 274.75,164.49 278.38,166.81 282.00,168.73 285.62,170.31 289.25,171.59 292.88,172.62 296.50,173.43 300.12,174.07 303.75,174.56 307.38,174.94 311.00,175.23 314.62,175.44 318.25,175.60 321.88,175.72 325.50,175.80 329.13,175.86 332.75,175.91 336.38,175.94 340.00,175.96\" fill=\"none\" stroke=\"#266da5\" stroke-width=\"2.5\"/><text x=\"50.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">42</text><text x=\"195.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">70</text><text x=\"340.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">98</text><text x=\"195\" y=\"214\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">x</text><text x=\"10\" y=\"104\" transform=\"rotate(-90 10 104)\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">Density / 密度</text></svg>",
        "zh": "<p>标准化 z=(84−70)/7=2。求右尾1−Φ(z)=0.022750。</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 224\" style=\"width:100%;max-width:500px;background:white;color:#17283b\" role=\"img\" aria-label=\"Density / 密度\"><path d=\"M50 20V176H340\" fill=\"none\" stroke=\"#26374b\"/><path d=\"M50 176.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"180.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0</text><path d=\"M50 147.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"151.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.013</text><path d=\"M50 118.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"122.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.026</text><path d=\"M50 89.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"93.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.038</text><path d=\"M50 60.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"64.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.051</text><path d=\"M50 31.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"35.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.064</text><polyline points=\"50.00,175.96 53.63,175.94 57.25,175.91 60.88,175.86 64.50,175.80 68.12,175.72 71.75,175.60 75.38,175.44 79.00,175.23 82.62,174.94 86.25,174.56 89.88,174.07 93.50,173.43 97.12,172.62 100.75,171.59 104.38,170.31 108.00,168.73 111.62,166.81 115.25,164.49 118.87,161.73 122.50,158.48 126.13,154.71 129.75,150.38 133.38,145.48 137.00,140.00 140.62,133.97 144.25,127.41 147.88,120.39 151.50,112.98 155.12,105.30 158.75,97.48 162.38,89.65 166.00,81.99 169.62,74.67 173.25,67.86 176.88,61.75 180.50,56.49 184.13,52.23 187.75,49.10 191.37,47.18 195.00,46.54 198.62,47.18 202.25,49.10 205.87,52.23 209.50,56.49 213.12,61.75 216.75,67.86 220.38,74.67 224.00,81.99 227.62,89.65 231.25,97.48 234.88,105.30 238.50,112.98 242.12,120.39 245.75,127.41 249.38,133.97 253.00,140.00 256.62,145.48 260.25,150.38 263.88,154.71 267.50,158.48 271.12,161.73 274.75,164.49 278.38,166.81 282.00,168.73 285.62,170.31 289.25,171.59 292.88,172.62 296.50,173.43 300.12,174.07 303.75,174.56 307.38,174.94 311.00,175.23 314.62,175.44 318.25,175.60 321.88,175.72 325.50,175.80 329.13,175.86 332.75,175.91 336.38,175.94 340.00,175.96\" fill=\"none\" stroke=\"#266da5\" stroke-width=\"2.5\"/><text x=\"50.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">42</text><text x=\"195.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">70</text><text x=\"340.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">98</text><text x=\"195\" y=\"214\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">x</text><text x=\"10\" y=\"104\" transform=\"rotate(-90 10 104)\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">Density / 密度</text></svg>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c08-t03"
      }
    },
    {
      "id": "c08-t03-QB-O4",
      "title": {
        "en": "Modelling with the normal distribution",
        "zh": "正态分布建模"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>The mass of a product is normally distributed with mean 75 g and standard deviation 8 g. Estimate the proportion exceeding 83 g.</p>",
        "zh": "<p>产品质量服从正态分布，均值75克，标准差8克。估计超过83克的比例。</p>"
      },
      "solutionHtml": {
        "en": "<p>Standardise: z=(83−75)/8=1. Take 1−Φ(z)=0.158655.</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 224\" style=\"width:100%;max-width:500px;background:white;color:#17283b\" role=\"img\" aria-label=\"Density / 密度\"><path d=\"M50 20V176H340\" fill=\"none\" stroke=\"#26374b\"/><path d=\"M50 176.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"180.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0</text><path d=\"M50 147.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"151.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.011</text><path d=\"M50 118.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"122.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.022</text><path d=\"M50 89.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"93.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.034</text><path d=\"M50 60.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"64.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.045</text><path d=\"M50 31.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"35.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.056</text><polyline points=\"50.00,175.96 53.62,175.94 57.25,175.91 60.87,175.86 64.50,175.80 68.12,175.72 71.75,175.60 75.38,175.44 79.00,175.23 82.63,174.94 86.25,174.56 89.87,174.07 93.50,173.43 97.12,172.62 100.75,171.59 104.38,170.31 108.00,168.73 111.62,166.81 115.25,164.49 118.88,161.73 122.50,158.48 126.12,154.71 129.75,150.38 133.38,145.48 137.00,140.00 140.62,133.97 144.25,127.41 147.87,120.39 151.50,112.98 155.12,105.30 158.75,97.48 162.38,89.65 166.00,81.99 169.63,74.67 173.25,67.86 176.88,61.75 180.50,56.49 184.12,52.23 187.75,49.10 191.38,47.18 195.00,46.54 198.62,47.18 202.25,49.10 205.88,52.23 209.50,56.49 213.12,61.75 216.75,67.86 220.37,74.67 224.00,81.99 227.62,89.65 231.25,97.48 234.88,105.30 238.50,112.98 242.13,120.39 245.75,127.41 249.38,133.97 253.00,140.00 256.62,145.48 260.25,150.38 263.88,154.71 267.50,158.48 271.12,161.73 274.75,164.49 278.38,166.81 282.00,168.73 285.62,170.31 289.25,171.59 292.88,172.62 296.50,173.43 300.12,174.07 303.75,174.56 307.38,174.94 311.00,175.23 314.62,175.44 318.25,175.60 321.88,175.72 325.50,175.80 329.12,175.86 332.75,175.91 336.38,175.94 340.00,175.96\" fill=\"none\" stroke=\"#266da5\" stroke-width=\"2.5\"/><text x=\"50.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">43</text><text x=\"195.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">75</text><text x=\"340.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">107</text><text x=\"195\" y=\"214\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">x</text><text x=\"10\" y=\"104\" transform=\"rotate(-90 10 104)\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">Density / 密度</text></svg>",
        "zh": "<p>标准化 z=(83−75)/8=1。求右尾1−Φ(z)=0.158655。</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 224\" style=\"width:100%;max-width:500px;background:white;color:#17283b\" role=\"img\" aria-label=\"Density / 密度\"><path d=\"M50 20V176H340\" fill=\"none\" stroke=\"#26374b\"/><path d=\"M50 176.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"180.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0</text><path d=\"M50 147.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"151.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.011</text><path d=\"M50 118.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"122.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.022</text><path d=\"M50 89.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"93.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.034</text><path d=\"M50 60.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"64.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.045</text><path d=\"M50 31.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"35.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.056</text><polyline points=\"50.00,175.96 53.62,175.94 57.25,175.91 60.87,175.86 64.50,175.80 68.12,175.72 71.75,175.60 75.38,175.44 79.00,175.23 82.63,174.94 86.25,174.56 89.87,174.07 93.50,173.43 97.12,172.62 100.75,171.59 104.38,170.31 108.00,168.73 111.62,166.81 115.25,164.49 118.88,161.73 122.50,158.48 126.12,154.71 129.75,150.38 133.38,145.48 137.00,140.00 140.62,133.97 144.25,127.41 147.87,120.39 151.50,112.98 155.12,105.30 158.75,97.48 162.38,89.65 166.00,81.99 169.63,74.67 173.25,67.86 176.88,61.75 180.50,56.49 184.12,52.23 187.75,49.10 191.38,47.18 195.00,46.54 198.62,47.18 202.25,49.10 205.88,52.23 209.50,56.49 213.12,61.75 216.75,67.86 220.37,74.67 224.00,81.99 227.62,89.65 231.25,97.48 234.88,105.30 238.50,112.98 242.13,120.39 245.75,127.41 249.38,133.97 253.00,140.00 256.62,145.48 260.25,150.38 263.88,154.71 267.50,158.48 271.12,161.73 274.75,164.49 278.38,166.81 282.00,168.73 285.62,170.31 289.25,171.59 292.88,172.62 296.50,173.43 300.12,174.07 303.75,174.56 307.38,174.94 311.00,175.23 314.62,175.44 318.25,175.60 321.88,175.72 325.50,175.80 329.12,175.86 332.75,175.91 336.38,175.94 340.00,175.96\" fill=\"none\" stroke=\"#266da5\" stroke-width=\"2.5\"/><text x=\"50.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">43</text><text x=\"195.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">75</text><text x=\"340.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">107</text><text x=\"195\" y=\"214\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">x</text><text x=\"10\" y=\"104\" transform=\"rotate(-90 10 104)\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">Density / 密度</text></svg>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c08-t03"
      }
    }
  ],
  "references": []
};

// MITS AUTO PLACEHOLDER NOTICE BEGIN
(function () {
  var v = window.MITS_CONTENT["c08-t03"].videos[0];
  if (v && typeof v.src === "string" && v.src.split(/[?#]/)[0].endsWith("/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4")) {
    v.description = {en: "Temporary preview: this video is from Topic 1.4 (cumulative frequency graphs), not the current lesson.", zh: "临时预览：当前视频来自 1.4 累积频数图，并非本课对应视频。"};
  }
})();
// MITS AUTO PLACEHOLDER NOTICE END
