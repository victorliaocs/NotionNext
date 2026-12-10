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
      "title": {
        "en": "1. Manufacturing tolerance",
        "zh": "1. 制造公差"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-t03-P1 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c08-t03-P1 · 非 Cambridge 真题"
      },
      "marks": 7,
      "questionHtml": {
        "en": "<p>The diameter X in mm of a component is modelled by N(20, 0.4²). Acceptable diameters lie between 19.5 and 20.5.</p><div style=\"margin:10px 0\"><b>(a)</b> Estimate the probability of acceptance to 3 s.f. <small>[4]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Estimate the expected number rejected out of 1000 components. <small>[3]</small></div>",
        "zh": "<p>部件直径X（mm）服从N(20, 0.4²)，合格直径介于19.5和20.5。</p><div style=\"margin:10px 0\"><b>(a)</b> 估计合格概率，保留3位有效数字。 <small>[4]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 估计1000个部件中不合格数的期望。 <small>[3]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> z=±1.25; probability 2Φ(1.25)−1≈0.789.<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 540 205\" width=\"100%\" style=\"max-width:540px;background:#fff\" role=\"img\" aria-label=\"Standard normal density with shaded probability\"><polygon points=\"195.0,164 195.0,107.38 196.5,105.6 198.0,103.8 199.5,101.99 201.0,100.16 202.5,98.32 204.0,96.47 205.5,94.6 207.0,92.74 208.5,90.86 210.0,88.99 211.5,87.11 213.0,85.24 214.5,83.37 216.0,81.51 217.5,79.66 219.0,77.82 220.5,76.0 222.0,74.2 223.5,72.41 225.0,70.65 226.5,68.91 228.0,67.2 229.5,65.52 231.0,63.88 232.5,62.27 234.0,60.7 235.5,59.17 237.0,57.69 238.5,56.25 240.0,54.86 241.5,53.52 243.0,52.24 244.5,51.01 246.0,49.84 247.5,48.72 249.0,47.68 250.5,46.69 252.0,45.77 253.5,44.92 255.0,44.13 256.5,43.42 258.0,42.78 259.5,42.21 261.0,41.71 262.5,41.29 264.0,40.94 265.5,40.68 267.0,40.48 268.5,40.37 270.0,40.33 271.5,40.37 273.0,40.48 274.5,40.68 276.0,40.94 277.5,41.29 279.0,41.71 280.5,42.21 282.0,42.78 283.5,43.42 285.0,44.13 286.5,44.92 288.0,45.77 289.5,46.69 291.0,47.68 292.5,48.72 294.0,49.84 295.5,51.01 297.0,52.24 298.5,53.52 300.0,54.86 301.5,56.25 303.0,57.69 304.5,59.17 306.0,60.7 307.5,62.27 309.0,63.88 310.5,65.52 312.0,67.2 313.5,68.91 315.0,70.65 316.5,72.41 318.0,74.2 319.5,76.0 321.0,77.82 322.5,79.66 324.0,81.51 325.5,83.37 327.0,85.24 328.5,87.11 330.0,88.99 331.5,90.86 333.0,92.74 334.5,94.6 336.0,96.47 337.5,98.32 339.0,100.16 340.5,101.99 342.0,103.8 343.5,105.6 345.0,107.38 345.0,164\" fill=\"#93c5fd\" opacity=\"0.8\"/><polyline points=\"30.0,163.96 33.0,163.95 36.0,163.94 39.0,163.93 42.0,163.91 45.0,163.89 48.0,163.87 51.0,163.84 54.0,163.81 57.0,163.77 60.0,163.73 63.0,163.68 66.0,163.62 69.0,163.55 72.0,163.47 75.0,163.37 78.0,163.26 81.0,163.13 84.0,162.99 87.0,162.82 90.0,162.63 93.0,162.41 96.0,162.15 99.0,161.87 102.0,161.55 105.0,161.18 108.0,160.77 111.0,160.31 114.0,159.79 117.0,159.21 120.0,158.57 123.0,157.85 126.0,157.06 129.0,156.18 132.0,155.22 135.0,154.16 138.0,153.0 141.0,151.74 144.0,150.37 147.0,148.87 150.0,147.26 153.0,145.53 156.0,143.66 159.0,141.66 162.0,139.53 165.0,137.25 168.0,134.84 171.0,132.3 174.0,129.61 177.0,126.8 180.0,123.85 183.0,120.78 186.0,117.58 189.0,114.28 192.0,110.88 195.0,107.38 198.0,103.8 201.0,100.16 204.0,96.47 207.0,92.74 210.0,88.99 213.0,85.24 216.0,81.51 219.0,77.82 222.0,74.2 225.0,70.65 228.0,67.2 231.0,63.88 234.0,60.7 237.0,57.69 240.0,54.86 243.0,52.24 246.0,49.84 249.0,47.68 252.0,45.77 255.0,44.13 258.0,42.78 261.0,41.71 264.0,40.94 267.0,40.48 270.0,40.33 273.0,40.48 276.0,40.94 279.0,41.71 282.0,42.78 285.0,44.13 288.0,45.77 291.0,47.68 294.0,49.84 297.0,52.24 300.0,54.86 303.0,57.69 306.0,60.7 309.0,63.88 312.0,67.2 315.0,70.65 318.0,74.2 321.0,77.82 324.0,81.51 327.0,85.24 330.0,88.99 333.0,92.74 336.0,96.47 339.0,100.16 342.0,103.8 345.0,107.38 348.0,110.88 351.0,114.28 354.0,117.58 357.0,120.78 360.0,123.85 363.0,126.8 366.0,129.61 369.0,132.3 372.0,134.84 375.0,137.25 378.0,139.53 381.0,141.66 384.0,143.66 387.0,145.53 390.0,147.26 393.0,148.87 396.0,150.37 399.0,151.74 402.0,153.0 405.0,154.16 408.0,155.22 411.0,156.18 414.0,157.06 417.0,157.85 420.0,158.57 423.0,159.21 426.0,159.79 429.0,160.31 432.0,160.77 435.0,161.18 438.0,161.55 441.0,161.87 444.0,162.15 447.0,162.41 450.0,162.63 453.0,162.82 456.0,162.99 459.0,163.13 462.0,163.26 465.0,163.37 468.0,163.47 471.0,163.55 474.0,163.62 477.0,163.68 480.0,163.73 483.0,163.77 486.0,163.81 489.0,163.84 492.0,163.87 495.0,163.89 498.0,163.91 501.0,163.93 504.0,163.94 507.0,163.95 510.0,163.96\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><path d=\"M25 164 H520\" stroke=\"#475569\"/><path d=\"M30 164 v5\" stroke=\"#475569\"/><text x=\"30\" y=\"184\" font-size=\"11\" text-anchor=\"middle\" fill=\"#334155\">-4</text><path d=\"M90 164 v5\" stroke=\"#475569\"/><text x=\"90\" y=\"184\" font-size=\"11\" text-anchor=\"middle\" fill=\"#334155\">-3</text><path d=\"M150 164 v5\" stroke=\"#475569\"/><text x=\"150\" y=\"184\" font-size=\"11\" text-anchor=\"middle\" fill=\"#334155\">-2</text><path d=\"M210 164 v5\" stroke=\"#475569\"/><text x=\"210\" y=\"184\" font-size=\"11\" text-anchor=\"middle\" fill=\"#334155\">-1</text><path d=\"M270 164 v5\" stroke=\"#475569\"/><text x=\"270\" y=\"184\" font-size=\"11\" text-anchor=\"middle\" fill=\"#334155\">0</text><path d=\"M330 164 v5\" stroke=\"#475569\"/><text x=\"330\" y=\"184\" font-size=\"11\" text-anchor=\"middle\" fill=\"#334155\">1</text><path d=\"M390 164 v5\" stroke=\"#475569\"/><text x=\"390\" y=\"184\" font-size=\"11\" text-anchor=\"middle\" fill=\"#334155\">2</text><path d=\"M450 164 v5\" stroke=\"#475569\"/><text x=\"450\" y=\"184\" font-size=\"11\" text-anchor=\"middle\" fill=\"#334155\">3</text><path d=\"M510 164 v5\" stroke=\"#475569\"/><text x=\"510\" y=\"184\" font-size=\"11\" text-anchor=\"middle\" fill=\"#334155\">4</text><path d=\"M195.0 107.38 V164\" stroke=\"#0f766e\" stroke-dasharray=\"4 3\"/><text x=\"195.0\" y=\"102.38\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f766e\">-1.25</text><path d=\"M345.0 107.38 V164\" stroke=\"#0f766e\" stroke-dasharray=\"4 3\"/><text x=\"345.0\" y=\"102.38\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f766e\">1.25</text><text x=\"520\" y=\"199\" font-size=\"12\" fill=\"#334155\">z</text></svg> <small>[4]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 1000×2[1−Φ(1.25)]≈211.3, about 211. <small>[3]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> z=±1.25；概率≈0.789。<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 540 205\" width=\"100%\" style=\"max-width:540px;background:#fff\" role=\"img\" aria-label=\"Standard normal density with shaded probability\"><polygon points=\"195.0,164 195.0,107.38 196.5,105.6 198.0,103.8 199.5,101.99 201.0,100.16 202.5,98.32 204.0,96.47 205.5,94.6 207.0,92.74 208.5,90.86 210.0,88.99 211.5,87.11 213.0,85.24 214.5,83.37 216.0,81.51 217.5,79.66 219.0,77.82 220.5,76.0 222.0,74.2 223.5,72.41 225.0,70.65 226.5,68.91 228.0,67.2 229.5,65.52 231.0,63.88 232.5,62.27 234.0,60.7 235.5,59.17 237.0,57.69 238.5,56.25 240.0,54.86 241.5,53.52 243.0,52.24 244.5,51.01 246.0,49.84 247.5,48.72 249.0,47.68 250.5,46.69 252.0,45.77 253.5,44.92 255.0,44.13 256.5,43.42 258.0,42.78 259.5,42.21 261.0,41.71 262.5,41.29 264.0,40.94 265.5,40.68 267.0,40.48 268.5,40.37 270.0,40.33 271.5,40.37 273.0,40.48 274.5,40.68 276.0,40.94 277.5,41.29 279.0,41.71 280.5,42.21 282.0,42.78 283.5,43.42 285.0,44.13 286.5,44.92 288.0,45.77 289.5,46.69 291.0,47.68 292.5,48.72 294.0,49.84 295.5,51.01 297.0,52.24 298.5,53.52 300.0,54.86 301.5,56.25 303.0,57.69 304.5,59.17 306.0,60.7 307.5,62.27 309.0,63.88 310.5,65.52 312.0,67.2 313.5,68.91 315.0,70.65 316.5,72.41 318.0,74.2 319.5,76.0 321.0,77.82 322.5,79.66 324.0,81.51 325.5,83.37 327.0,85.24 328.5,87.11 330.0,88.99 331.5,90.86 333.0,92.74 334.5,94.6 336.0,96.47 337.5,98.32 339.0,100.16 340.5,101.99 342.0,103.8 343.5,105.6 345.0,107.38 345.0,164\" fill=\"#93c5fd\" opacity=\"0.8\"/><polyline points=\"30.0,163.96 33.0,163.95 36.0,163.94 39.0,163.93 42.0,163.91 45.0,163.89 48.0,163.87 51.0,163.84 54.0,163.81 57.0,163.77 60.0,163.73 63.0,163.68 66.0,163.62 69.0,163.55 72.0,163.47 75.0,163.37 78.0,163.26 81.0,163.13 84.0,162.99 87.0,162.82 90.0,162.63 93.0,162.41 96.0,162.15 99.0,161.87 102.0,161.55 105.0,161.18 108.0,160.77 111.0,160.31 114.0,159.79 117.0,159.21 120.0,158.57 123.0,157.85 126.0,157.06 129.0,156.18 132.0,155.22 135.0,154.16 138.0,153.0 141.0,151.74 144.0,150.37 147.0,148.87 150.0,147.26 153.0,145.53 156.0,143.66 159.0,141.66 162.0,139.53 165.0,137.25 168.0,134.84 171.0,132.3 174.0,129.61 177.0,126.8 180.0,123.85 183.0,120.78 186.0,117.58 189.0,114.28 192.0,110.88 195.0,107.38 198.0,103.8 201.0,100.16 204.0,96.47 207.0,92.74 210.0,88.99 213.0,85.24 216.0,81.51 219.0,77.82 222.0,74.2 225.0,70.65 228.0,67.2 231.0,63.88 234.0,60.7 237.0,57.69 240.0,54.86 243.0,52.24 246.0,49.84 249.0,47.68 252.0,45.77 255.0,44.13 258.0,42.78 261.0,41.71 264.0,40.94 267.0,40.48 270.0,40.33 273.0,40.48 276.0,40.94 279.0,41.71 282.0,42.78 285.0,44.13 288.0,45.77 291.0,47.68 294.0,49.84 297.0,52.24 300.0,54.86 303.0,57.69 306.0,60.7 309.0,63.88 312.0,67.2 315.0,70.65 318.0,74.2 321.0,77.82 324.0,81.51 327.0,85.24 330.0,88.99 333.0,92.74 336.0,96.47 339.0,100.16 342.0,103.8 345.0,107.38 348.0,110.88 351.0,114.28 354.0,117.58 357.0,120.78 360.0,123.85 363.0,126.8 366.0,129.61 369.0,132.3 372.0,134.84 375.0,137.25 378.0,139.53 381.0,141.66 384.0,143.66 387.0,145.53 390.0,147.26 393.0,148.87 396.0,150.37 399.0,151.74 402.0,153.0 405.0,154.16 408.0,155.22 411.0,156.18 414.0,157.06 417.0,157.85 420.0,158.57 423.0,159.21 426.0,159.79 429.0,160.31 432.0,160.77 435.0,161.18 438.0,161.55 441.0,161.87 444.0,162.15 447.0,162.41 450.0,162.63 453.0,162.82 456.0,162.99 459.0,163.13 462.0,163.26 465.0,163.37 468.0,163.47 471.0,163.55 474.0,163.62 477.0,163.68 480.0,163.73 483.0,163.77 486.0,163.81 489.0,163.84 492.0,163.87 495.0,163.89 498.0,163.91 501.0,163.93 504.0,163.94 507.0,163.95 510.0,163.96\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><path d=\"M25 164 H520\" stroke=\"#475569\"/><path d=\"M30 164 v5\" stroke=\"#475569\"/><text x=\"30\" y=\"184\" font-size=\"11\" text-anchor=\"middle\" fill=\"#334155\">-4</text><path d=\"M90 164 v5\" stroke=\"#475569\"/><text x=\"90\" y=\"184\" font-size=\"11\" text-anchor=\"middle\" fill=\"#334155\">-3</text><path d=\"M150 164 v5\" stroke=\"#475569\"/><text x=\"150\" y=\"184\" font-size=\"11\" text-anchor=\"middle\" fill=\"#334155\">-2</text><path d=\"M210 164 v5\" stroke=\"#475569\"/><text x=\"210\" y=\"184\" font-size=\"11\" text-anchor=\"middle\" fill=\"#334155\">-1</text><path d=\"M270 164 v5\" stroke=\"#475569\"/><text x=\"270\" y=\"184\" font-size=\"11\" text-anchor=\"middle\" fill=\"#334155\">0</text><path d=\"M330 164 v5\" stroke=\"#475569\"/><text x=\"330\" y=\"184\" font-size=\"11\" text-anchor=\"middle\" fill=\"#334155\">1</text><path d=\"M390 164 v5\" stroke=\"#475569\"/><text x=\"390\" y=\"184\" font-size=\"11\" text-anchor=\"middle\" fill=\"#334155\">2</text><path d=\"M450 164 v5\" stroke=\"#475569\"/><text x=\"450\" y=\"184\" font-size=\"11\" text-anchor=\"middle\" fill=\"#334155\">3</text><path d=\"M510 164 v5\" stroke=\"#475569\"/><text x=\"510\" y=\"184\" font-size=\"11\" text-anchor=\"middle\" fill=\"#334155\">4</text><path d=\"M195.0 107.38 V164\" stroke=\"#0f766e\" stroke-dasharray=\"4 3\"/><text x=\"195.0\" y=\"102.38\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f766e\">-1.25</text><path d=\"M345.0 107.38 V164\" stroke=\"#0f766e\" stroke-dasharray=\"4 3\"/><text x=\"345.0\" y=\"102.38\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f766e\">1.25</text><text x=\"520\" y=\"199\" font-size=\"12\" fill=\"#334155\">z</text></svg> <small>[4]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 1000×2[1−Φ(1.25)]≈211.3，约211个。 <small>[3]</small></div>"
      }
    },
    {
      "title": {
        "en": "2. Finding a percentile",
        "zh": "2. 反求百分位数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-t03-P2 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c08-t03-P2 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<p>Exam scores are modelled by X~N(68, 12²).</p><div style=\"margin:10px 0\"><b>(a)</b> Find the cutoff for the highest 10%, to 3 s.f. <small>[4]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Explain why this is a model-based cutoff, not necessarily an attainable integer score. <small>[2]</small></div>",
        "zh": "<p>考试成绩模型X~N(68, 12²)。</p><div style=\"margin:10px 0\"><b>(a)</b> 求最高10%的分数界限，保留3位有效数字。 <small>[4]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 解释为何这是模型界限，不一定是实际可取得的整数成绩。 <small>[2]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> Φ(z)=0.90 ⇒ z≈1.28155. x=68+12z≈83.4. <small>[4]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Normal scores form a continuous model; real exam marks may be discrete and bounded. <small>[2]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> Φ(z)=0.90，得z≈1.28155；x=68+12z≈83.4。 <small>[4]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 正态模型是连续的；实际考试成绩可能离散且有上下界。 <small>[2]</small></div>"
      }
    },
    {
      "title": {
        "en": "3. Recovering the mean",
        "zh": "3. 反求均值"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-t03-P3 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c08-t03-P3 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<p>X is normal with SD 6. P(X≤50)=0.158655 (approximately).</p><div style=\"margin:10px 0\"><b>(a)</b> Find the corresponding z-score. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Find the mean and P(X≥62). <small>[4]</small></div>",
        "zh": "<p>X服从正态分布，标准差为6，P(X≤50)≈0.158655。</p><div style=\"margin:10px 0\"><b>(a)</b> 求对应z分数。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 求均值及P(X≥62)。 <small>[4]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> Inverse normal: z≈−1. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> (50−μ)/6≈−1 ⇒ μ≈56. At 62, z≈1; right tail≈0.159. <small>[4]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> 逆正态计算得z≈−1。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> (50−μ)/6≈−1，得μ≈56；62对应z≈1，右尾≈0.159。 <small>[4]</small></div>"
      }
    },
    {
      "title": {
        "en": "4. Recovering the standard deviation",
        "zh": "4. 反求标准差"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-t03-P4 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c08-t03-P4 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<p>X is normal with mean 120. P(X≤136)≈0.977250.</p><div style=\"margin:10px 0\"><b>(a)</b> Find the SD. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Estimate P(112&lt;X&lt;128). <small>[3]</small></div>",
        "zh": "<p>X服从正态分布，均值120，P(X≤136)≈0.977250。</p><div style=\"margin:10px 0\"><b>(a)</b> 求标准差。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 估计P(112&lt;X&lt;128)。 <small>[3]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> Φ(z)≈0.977250 ⇒ z≈2. (136−120)/σ≈2 ⇒ σ≈8. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> z limits −1,1; probability≈0.683. <small>[3]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> z≈2，16/σ≈2，得σ≈8。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> z界限−1、1；概率≈0.683。 <small>[3]</small></div>"
      }
    },
    {
      "title": {
        "en": "5. Two percentile equations",
        "zh": "5. 两个百分位数方程"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-t03-P5 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c08-t03-P5 · 非 Cambridge 真题"
      },
      "marks": 8,
      "questionHtml": {
        "en": "<p>For a normal variable X, P(X≤30)≈0.158655 and P(X≤54)≈0.977250.</p><div style=\"margin:10px 0\"><b>(a)</b> Use standard normal quantiles to form two equations in μ and σ. <small>[4]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Find estimates for μ and σ. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(c)</b> Estimate P(X&gt;46). <small>[2]</small></div>",
        "zh": "<p>正态变量X满足P(X≤30)≈0.158655，P(X≤54)≈0.977250。</p><div style=\"margin:10px 0\"><b>(a)</b> 使用标准正态分位数建立关于μ、σ的两个方程。 <small>[4]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 估计μ和σ。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(c)</b> 估计P(X&gt;46)。 <small>[2]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> z values are approximately −1 and 2. Thus 30=μ−σ and 54=μ+2σ approximately. <small>[4]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Subtract: 24≈3σ ⇒ σ≈8; μ≈38. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(c)</b> z≈(46−38)/8=1; right tail≈0.159. <small>[2]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> z约为−1和2，因此30≈μ−σ，54≈μ+2σ。 <small>[4]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 相减得24≈3σ，σ≈8；μ≈38。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(c)</b> z≈1；右尾≈0.159。 <small>[2]</small></div>"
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
