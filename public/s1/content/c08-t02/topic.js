window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c08-t02"] = {
  "videos": [
    {
      "title": {
        "en": "The normal distribution",
        "zh": "正态分布"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/d81af2bc5001834830736690314/5Td5ugmIdw0A.mp4",
      "description": {
        "en": "The normal distribution · CIE 9709 S1 · Bilingual mathematics video by Math1234567.",
        "zh": "正态分布 · CIE 9709 S1 · Math1234567 双语数学教学视频。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "The normal distribution · Explore method 1",
        "zh": "正态分布 · 方法探究1"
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
        "en": "The normal distribution · Explore methods 2–3",
        "zh": "正态分布 · 方法探究2–3"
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
    "en": "<h2>The normal distribution</h2><h3>01 · Learning objectives</h3><p>Explain the concept, apply the method to data, and interpret the result in context.</p><h3>02 · Core concepts</h3><p>The normal distribution is continuous, symmetric and bell-shaped. Its mean μ fixes the centre and standard deviation σ fixes the spread. Standardising converts X into the standard normal variable Z.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\">\\(X\\sim N(\\mu,\\sigma^2),\\quad Z=(X-\\mu)/\\sigma,\\quad \\Phi(z)=P(Z\\le z)\\).</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>X ~ N(54, 36). Find P(X&lt;48.6). Give 3 significant figures.</p><p>Φ(-0.9) ≈ 0.184.</p><p><strong>Answer: 0.184</strong></p><h4>Example 2</h4><p>X ~ N(55, 49). Find P(48&lt;X&lt;65.5). Give 3 significant figures.</p><p>Φ(1.5)−Φ(-1) ≈ 0.775.</p><p><strong>Answer: 0.775</strong></p><h4>Example 3</h4><p>X ~ N(56, 25). Find P(X&gt;64). Give 3 significant figures.</p><p>1−Φ(1.6) ≈ 0.0548.</p><p><strong>Answer: 0.0548</strong></p><h3>05 · Common errors and exam advice</h3><p>The second parameter is variance, not standard deviation. Sketch the desired region and subtract CDFs for an interval.</p><h3>06 · Check your understanding</h3><p>Complete both labs and the mastery quiz. Reattempt every incorrect question; then attempt the exam-style practice without opening solutions.</p><h3>07 · Official exam resources</h3><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge official past papers and specimen papers</a></p>",
    "zh": "<h2>正态分布</h2><h3>01 · 学习目标</h3><p>解释核心概念，应用方法解决数据问题，并结合情境解释结果。</p><h3>02 · 核心知识</h3><p>正态分布连续、对称、钟形。均值 μ 决定中心，标准差 σ 决定离散程度；标准化将 X 转为标准正态变量 Z。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\">X~N(μ,σ²)，Z=(X−μ)/σ；Φ(z)=P(Z≤z)。</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>X ~ N(54, 36)。求 P(X&lt;48.6)。 保留3位有效数字。</p><p>Φ(-0.9) ≈ 0.184。</p><p><strong>答案：0.184</strong></p><h4>例题 2</h4><p>X ~ N(55, 49)。求 P(48&lt;X&lt;65.5)。 保留3位有效数字。</p><p>Φ(1.5)−Φ(-1) ≈ 0.775。</p><p><strong>答案：0.775</strong></p><h4>例题 3</h4><p>X ~ N(56, 25)。求 P(X&gt;64)。 保留3位有效数字。</p><p>1−Φ(1.6) ≈ 0.0548。</p><p><strong>答案：0.0548</strong></p><h3>05 · 常见错误与考试建议</h3><p>第二参数为方差而非标准差；先画阴影区域，区间概率用两个累积概率相减。</p><h3>06 · 自我检查</h3><p>完成两个互动实验及错题循环测评；重做每道错题，然后独立完成考试风格练习，最后查看解析。</p><h3>07 · 官方考试资源</h3><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge 官方历年真题及样卷入口</a></p>"
  },
  "quiz": [
    {
      "id": "c08-t02-q01",
      "question": {
        "en": "X ~ N(50, 25). Find P(X<47.5). Give 3 significant figures.",
        "zh": "X ~ N(50, 25)。求 P(X<47.5)。 保留3位有效数字。"
      },
      "options": [
        "0.309",
        "0.4635",
        "0.691",
        "0.1545"
      ],
      "correct": 0,
      "explanation": {
        "en": "Φ(-0.5) ≈ 0.309.",
        "zh": "Φ(-0.5) ≈ 0.309。"
      }
    },
    {
      "id": "c08-t02-q02",
      "question": {
        "en": "X ~ N(50, 25). Find P(47.5<X<55). Give 3 significant figures.",
        "zh": "X ~ N(50, 25)。求 P(47.5<X<55)。 保留3位有效数字。"
      },
      "options": [
        "0.467",
        "0.2665",
        "0.533",
        "0.7995"
      ],
      "correct": 2,
      "explanation": {
        "en": "Φ(1)−Φ(-0.5) ≈ 0.533.",
        "zh": "Φ(1)−Φ(-0.5) ≈ 0.533。"
      }
    },
    {
      "id": "c08-t02-q03",
      "question": {
        "en": "X ~ N(50, 25). Find P(X>55). Give 3 significant figures.",
        "zh": "X ~ N(50, 25)。求 P(X>55)。 保留3位有效数字。"
      },
      "options": [
        "0.841",
        "0.159",
        "0.2385",
        "0.0795"
      ],
      "correct": 1,
      "explanation": {
        "en": "1−Φ(1) ≈ 0.159.",
        "zh": "1−Φ(1) ≈ 0.159。"
      }
    },
    {
      "id": "c08-t02-q04",
      "question": {
        "en": "X ~ N(51, 36). Find P(X<47.4). Give 3 significant figures.",
        "zh": "X ~ N(51, 36)。求 P(X<47.4)。 保留3位有效数字。"
      },
      "options": [
        "0.274",
        "0.726",
        "0.137",
        "0.411"
      ],
      "correct": 0,
      "explanation": {
        "en": "Φ(-0.6) ≈ 0.274.",
        "zh": "Φ(-0.6) ≈ 0.274。"
      }
    },
    {
      "id": "c08-t02-q05",
      "question": {
        "en": "X ~ N(51, 36). Find P(47.4<X<57.6). Give 3 significant figures.",
        "zh": "X ~ N(51, 36)。求 P(47.4<X<57.6)。 保留3位有效数字。"
      },
      "options": [
        "0.295",
        "0.59",
        "0.885",
        "0.41"
      ],
      "correct": 1,
      "explanation": {
        "en": "Φ(1.1)−Φ(-0.6) ≈ 0.59.",
        "zh": "Φ(1.1)−Φ(-0.6) ≈ 0.59。"
      }
    },
    {
      "id": "c08-t02-q06",
      "question": {
        "en": "X ~ N(51, 36). Find P(X>57.6). Give 3 significant figures.",
        "zh": "X ~ N(51, 36)。求 P(X>57.6)。 保留3位有效数字。"
      },
      "options": [
        "0.204",
        "0.136",
        "0.864",
        "0.068"
      ],
      "correct": 1,
      "explanation": {
        "en": "1−Φ(1.1) ≈ 0.136.",
        "zh": "1−Φ(1.1) ≈ 0.136。"
      }
    },
    {
      "id": "c08-t02-q07",
      "question": {
        "en": "X ~ N(52, 49). Find P(X<47.1). Give 3 significant figures.",
        "zh": "X ~ N(52, 49)。求 P(X<47.1)。 保留3位有效数字。"
      },
      "options": [
        "0.363",
        "0.242",
        "0.121",
        "0.758"
      ],
      "correct": 1,
      "explanation": {
        "en": "Φ(-0.7) ≈ 0.242.",
        "zh": "Φ(-0.7) ≈ 0.242。"
      }
    },
    {
      "id": "c08-t02-q08",
      "question": {
        "en": "X ~ N(52, 49). Find P(47.1<X<60.4). Give 3 significant figures.",
        "zh": "X ~ N(52, 49)。求 P(47.1<X<60.4)。 保留3位有效数字。"
      },
      "options": [
        "0.357",
        "0.643",
        "0.9645",
        "0.3215"
      ],
      "correct": 1,
      "explanation": {
        "en": "Φ(1.2)−Φ(-0.7) ≈ 0.643.",
        "zh": "Φ(1.2)−Φ(-0.7) ≈ 0.643。"
      }
    },
    {
      "id": "c08-t02-q09",
      "question": {
        "en": "X ~ N(52, 49). Find P(X>60.4). Give 3 significant figures.",
        "zh": "X ~ N(52, 49)。求 P(X>60.4)。 保留3位有效数字。"
      },
      "options": [
        "0.885",
        "0.115",
        "0.0575",
        "0.1725"
      ],
      "correct": 1,
      "explanation": {
        "en": "1−Φ(1.2) ≈ 0.115.",
        "zh": "1−Φ(1.2) ≈ 0.115。"
      }
    },
    {
      "id": "c08-t02-q10",
      "question": {
        "en": "X ~ N(53, 25). Find P(X<49). Give 3 significant figures.",
        "zh": "X ~ N(53, 25)。求 P(X<49)。 保留3位有效数字。"
      },
      "options": [
        "0.106",
        "0.212",
        "0.318",
        "0.788"
      ],
      "correct": 1,
      "explanation": {
        "en": "Φ(-0.8) ≈ 0.212.",
        "zh": "Φ(-0.8) ≈ 0.212。"
      }
    },
    {
      "id": "c08-t02-q11",
      "question": {
        "en": "X ~ N(53, 25). Find P(49<X<59.5). Give 3 significant figures.",
        "zh": "X ~ N(53, 25)。求 P(49<X<59.5)。 保留3位有效数字。"
      },
      "options": [
        "0.3455",
        "0.309",
        "0.691",
        "0.999999"
      ],
      "correct": 2,
      "explanation": {
        "en": "Φ(1.3)−Φ(-0.8) ≈ 0.691.",
        "zh": "Φ(1.3)−Φ(-0.8) ≈ 0.691。"
      }
    },
    {
      "id": "c08-t02-q12",
      "question": {
        "en": "X ~ N(53, 25). Find P(X>59.5). Give 3 significant figures.",
        "zh": "X ~ N(53, 25)。求 P(X>59.5)。 保留3位有效数字。"
      },
      "options": [
        "0.0968",
        "0.9032",
        "0.1452",
        "0.0484"
      ],
      "correct": 0,
      "explanation": {
        "en": "1−Φ(1.3) ≈ 0.0968.",
        "zh": "1−Φ(1.3) ≈ 0.0968。"
      }
    },
    {
      "id": "c08-t02-concept-1",
      "question": {
        "en": "What does the second parameter in N(μ,σ²) represent?",
        "zh": "N(μ,σ²)中第二参数表示什么？"
      },
      "options": [
        {
          "en": "Median",
          "zh": "中位数"
        },
        {
          "en": "Variance",
          "zh": "方差"
        },
        {
          "en": "Standard deviation",
          "zh": "标准差"
        },
        {
          "en": "Probability",
          "zh": "概率"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "It is σ squared.",
        "zh": "它是σ的平方。"
      }
    },
    {
      "id": "c08-t02-concept-2",
      "question": {
        "en": "With fixed mean, what happens when σ increases?",
        "zh": "均值固定，σ增加时如何变化？"
      },
      "options": [
        {
          "en": "Total area increases",
          "zh": "总面积增加"
        },
        {
          "en": "Curve spreads out",
          "zh": "曲线更分散"
        },
        {
          "en": "Curve narrows",
          "zh": "曲线变窄"
        },
        {
          "en": "Curve shifts right",
          "zh": "曲线右移"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Standard deviation controls spread, not total area.",
        "zh": "标准差控制离散程度而非总面积。"
      }
    }
  ],
  "pastpapers": [
    {
      "id": "c08-t02-QB-H671",
      "title": {
        "en": "The normal distribution",
        "zh": "正态分布"
      },
      "source": {
        "en": "Giles Hayter · Five Thousand Questions · Q671 · p. 39 · adapted wording",
        "zh": "Giles Hayter · 5000题题库 · 第671题 · PDF第39页 · 题意改写"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the interquartile range of N(0,1).</p>",
        "zh": "<p>求标准正态分布 N(0,1) 的四分位距。</p>"
      },
      "solutionHtml": {
        "en": "<p>Q₁=Φ⁻¹(0.25)≈−0.67449, Q₃=Φ⁻¹(0.75)≈0.67449. IQR≈1.349.</p>",
        "zh": "<p>Q₁≈−0.67449，Q₃≈0.67449，因此四分位距约1.349。</p>"
      },
      "bankMeta": {
        "sourceId": 671,
        "origin": "source_adaptation",
        "review": "curated_needs_review",
        "topic": "c08-t02"
      }
    },
    {
      "id": "c08-t02-QB-O1",
      "title": {
        "en": "The normal distribution",
        "zh": "正态分布"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>X~N(60,5²). Find P(X≤70).</p>",
        "zh": "<p>设 X~N(60,5²)，求 P(X≤70)。</p>"
      },
      "solutionHtml": {
        "en": "<p>Standardise: z=(70−60)/5=2. Read Φ(z)=0.977250.</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 224\" style=\"width:100%;max-width:500px;background:white;color:#17283b\" role=\"img\" aria-label=\"Density / 密度\"><path d=\"M50 20V176H340\" fill=\"none\" stroke=\"#26374b\"/><path d=\"M50 176.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"180.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0</text><path d=\"M50 147.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"151.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.018</text><path d=\"M50 118.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"122.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.036</text><path d=\"M50 89.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"93.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.054</text><path d=\"M50 60.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"64.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.071</text><path d=\"M50 31.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"35.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.089</text><polyline points=\"50.00,175.96 53.62,175.94 57.25,175.91 60.88,175.86 64.50,175.80 68.12,175.72 71.75,175.60 75.38,175.44 79.00,175.23 82.62,174.94 86.25,174.56 89.88,174.07 93.50,173.43 97.12,172.62 100.75,171.59 104.38,170.31 108.00,168.73 111.62,166.81 115.25,164.49 118.88,161.73 122.50,158.48 126.12,154.71 129.75,150.38 133.38,145.48 137.00,140.00 140.62,133.97 144.25,127.41 147.88,120.39 151.50,112.98 155.12,105.30 158.75,97.48 162.38,89.65 166.00,81.99 169.62,74.67 173.25,67.86 176.88,61.75 180.50,56.49 184.12,52.23 187.75,49.10 191.38,47.18 195.00,46.54 198.62,47.18 202.25,49.10 205.88,52.23 209.50,56.49 213.12,61.75 216.75,67.86 220.38,74.67 224.00,81.99 227.62,89.65 231.25,97.48 234.88,105.30 238.50,112.98 242.12,120.39 245.75,127.41 249.38,133.97 253.00,140.00 256.62,145.48 260.25,150.38 263.88,154.71 267.50,158.48 271.12,161.73 274.75,164.49 278.38,166.81 282.00,168.73 285.62,170.31 289.25,171.59 292.88,172.62 296.50,173.43 300.12,174.07 303.75,174.56 307.38,174.94 311.00,175.23 314.62,175.44 318.25,175.60 321.88,175.72 325.50,175.80 329.12,175.86 332.75,175.91 336.38,175.94 340.00,175.96\" fill=\"none\" stroke=\"#266da5\" stroke-width=\"2.5\"/><text x=\"50.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">40</text><text x=\"195.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">60</text><text x=\"340.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">80</text><text x=\"195\" y=\"214\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">x</text><text x=\"10\" y=\"104\" transform=\"rotate(-90 10 104)\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">Density / 密度</text></svg>",
        "zh": "<p>标准化 z=(70−60)/5=2。查Φ(z)=0.977250。</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 224\" style=\"width:100%;max-width:500px;background:white;color:#17283b\" role=\"img\" aria-label=\"Density / 密度\"><path d=\"M50 20V176H340\" fill=\"none\" stroke=\"#26374b\"/><path d=\"M50 176.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"180.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0</text><path d=\"M50 147.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"151.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.018</text><path d=\"M50 118.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"122.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.036</text><path d=\"M50 89.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"93.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.054</text><path d=\"M50 60.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"64.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.071</text><path d=\"M50 31.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"35.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.089</text><polyline points=\"50.00,175.96 53.62,175.94 57.25,175.91 60.88,175.86 64.50,175.80 68.12,175.72 71.75,175.60 75.38,175.44 79.00,175.23 82.62,174.94 86.25,174.56 89.88,174.07 93.50,173.43 97.12,172.62 100.75,171.59 104.38,170.31 108.00,168.73 111.62,166.81 115.25,164.49 118.88,161.73 122.50,158.48 126.12,154.71 129.75,150.38 133.38,145.48 137.00,140.00 140.62,133.97 144.25,127.41 147.88,120.39 151.50,112.98 155.12,105.30 158.75,97.48 162.38,89.65 166.00,81.99 169.62,74.67 173.25,67.86 176.88,61.75 180.50,56.49 184.12,52.23 187.75,49.10 191.38,47.18 195.00,46.54 198.62,47.18 202.25,49.10 205.88,52.23 209.50,56.49 213.12,61.75 216.75,67.86 220.38,74.67 224.00,81.99 227.62,89.65 231.25,97.48 234.88,105.30 238.50,112.98 242.12,120.39 245.75,127.41 249.38,133.97 253.00,140.00 256.62,145.48 260.25,150.38 263.88,154.71 267.50,158.48 271.12,161.73 274.75,164.49 278.38,166.81 282.00,168.73 285.62,170.31 289.25,171.59 292.88,172.62 296.50,173.43 300.12,174.07 303.75,174.56 307.38,174.94 311.00,175.23 314.62,175.44 318.25,175.60 321.88,175.72 325.50,175.80 329.12,175.86 332.75,175.91 336.38,175.94 340.00,175.96\" fill=\"none\" stroke=\"#266da5\" stroke-width=\"2.5\"/><text x=\"50.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">40</text><text x=\"195.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">60</text><text x=\"340.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">80</text><text x=\"195\" y=\"214\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">x</text><text x=\"10\" y=\"104\" transform=\"rotate(-90 10 104)\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">Density / 密度</text></svg>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c08-t02"
      }
    },
    {
      "id": "c08-t02-QB-O2",
      "title": {
        "en": "The normal distribution",
        "zh": "正态分布"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>X~N(65,6²). Find P(X≤71).</p>",
        "zh": "<p>设 X~N(65,6²)，求 P(X≤71)。</p>"
      },
      "solutionHtml": {
        "en": "<p>Standardise: z=(71−65)/6=1. Read Φ(z)=0.841345.</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 224\" style=\"width:100%;max-width:500px;background:white;color:#17283b\" role=\"img\" aria-label=\"Density / 密度\"><path d=\"M50 20V176H340\" fill=\"none\" stroke=\"#26374b\"/><path d=\"M50 176.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"180.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0</text><path d=\"M50 147.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"151.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.015</text><path d=\"M50 118.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"122.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.03</text><path d=\"M50 89.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"93.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.045</text><path d=\"M50 60.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"64.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.06</text><path d=\"M50 31.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"35.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.074</text><polyline points=\"50.00,175.96 53.63,175.94 57.25,175.91 60.87,175.86 64.50,175.80 68.12,175.72 71.75,175.60 75.38,175.44 79.00,175.23 82.62,174.94 86.25,174.56 89.88,174.07 93.50,173.43 97.12,172.62 100.75,171.59 104.38,170.31 108.00,168.73 111.63,166.81 115.25,164.49 118.87,161.73 122.50,158.48 126.13,154.71 129.75,150.38 133.38,145.48 137.00,140.00 140.62,133.97 144.25,127.41 147.88,120.39 151.50,112.98 155.12,105.30 158.75,97.48 162.38,89.65 166.00,81.99 169.62,74.67 173.25,67.86 176.88,61.75 180.50,56.49 184.13,52.23 187.75,49.10 191.38,47.18 195.00,46.54 198.62,47.18 202.25,49.10 205.87,52.23 209.50,56.49 213.12,61.75 216.75,67.86 220.38,74.67 224.00,81.99 227.63,89.65 231.25,97.48 234.87,105.30 238.50,112.98 242.12,120.39 245.75,127.41 249.38,133.97 253.00,140.00 256.62,145.48 260.25,150.38 263.88,154.71 267.50,158.48 271.12,161.73 274.75,164.49 278.38,166.81 282.00,168.73 285.62,170.31 289.25,171.59 292.88,172.62 296.50,173.43 300.12,174.07 303.75,174.56 307.37,174.94 311.00,175.23 314.62,175.44 318.25,175.60 321.88,175.72 325.50,175.80 329.12,175.86 332.75,175.91 336.38,175.94 340.00,175.96\" fill=\"none\" stroke=\"#266da5\" stroke-width=\"2.5\"/><text x=\"50.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">41</text><text x=\"195.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">65</text><text x=\"340.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">89</text><text x=\"195\" y=\"214\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">x</text><text x=\"10\" y=\"104\" transform=\"rotate(-90 10 104)\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">Density / 密度</text></svg>",
        "zh": "<p>标准化 z=(71−65)/6=1。查Φ(z)=0.841345。</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 224\" style=\"width:100%;max-width:500px;background:white;color:#17283b\" role=\"img\" aria-label=\"Density / 密度\"><path d=\"M50 20V176H340\" fill=\"none\" stroke=\"#26374b\"/><path d=\"M50 176.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"180.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0</text><path d=\"M50 147.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"151.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.015</text><path d=\"M50 118.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"122.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.03</text><path d=\"M50 89.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"93.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.045</text><path d=\"M50 60.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"64.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.06</text><path d=\"M50 31.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"35.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.074</text><polyline points=\"50.00,175.96 53.63,175.94 57.25,175.91 60.87,175.86 64.50,175.80 68.12,175.72 71.75,175.60 75.38,175.44 79.00,175.23 82.62,174.94 86.25,174.56 89.88,174.07 93.50,173.43 97.12,172.62 100.75,171.59 104.38,170.31 108.00,168.73 111.63,166.81 115.25,164.49 118.87,161.73 122.50,158.48 126.13,154.71 129.75,150.38 133.38,145.48 137.00,140.00 140.62,133.97 144.25,127.41 147.88,120.39 151.50,112.98 155.12,105.30 158.75,97.48 162.38,89.65 166.00,81.99 169.62,74.67 173.25,67.86 176.88,61.75 180.50,56.49 184.13,52.23 187.75,49.10 191.38,47.18 195.00,46.54 198.62,47.18 202.25,49.10 205.87,52.23 209.50,56.49 213.12,61.75 216.75,67.86 220.38,74.67 224.00,81.99 227.63,89.65 231.25,97.48 234.87,105.30 238.50,112.98 242.12,120.39 245.75,127.41 249.38,133.97 253.00,140.00 256.62,145.48 260.25,150.38 263.88,154.71 267.50,158.48 271.12,161.73 274.75,164.49 278.38,166.81 282.00,168.73 285.62,170.31 289.25,171.59 292.88,172.62 296.50,173.43 300.12,174.07 303.75,174.56 307.37,174.94 311.00,175.23 314.62,175.44 318.25,175.60 321.88,175.72 325.50,175.80 329.12,175.86 332.75,175.91 336.38,175.94 340.00,175.96\" fill=\"none\" stroke=\"#266da5\" stroke-width=\"2.5\"/><text x=\"50.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">41</text><text x=\"195.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">65</text><text x=\"340.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">89</text><text x=\"195\" y=\"214\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">x</text><text x=\"10\" y=\"104\" transform=\"rotate(-90 10 104)\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">Density / 密度</text></svg>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c08-t02"
      }
    },
    {
      "id": "c08-t02-QB-O3",
      "title": {
        "en": "The normal distribution",
        "zh": "正态分布"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>X~N(70,7²). Find P(X≤84).</p>",
        "zh": "<p>设 X~N(70,7²)，求 P(X≤84)。</p>"
      },
      "solutionHtml": {
        "en": "<p>Standardise: z=(84−70)/7=2. Read Φ(z)=0.977250.</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 224\" style=\"width:100%;max-width:500px;background:white;color:#17283b\" role=\"img\" aria-label=\"Density / 密度\"><path d=\"M50 20V176H340\" fill=\"none\" stroke=\"#26374b\"/><path d=\"M50 176.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"180.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0</text><path d=\"M50 147.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"151.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.013</text><path d=\"M50 118.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"122.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.026</text><path d=\"M50 89.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"93.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.038</text><path d=\"M50 60.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"64.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.051</text><path d=\"M50 31.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"35.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.064</text><polyline points=\"50.00,175.96 53.63,175.94 57.25,175.91 60.88,175.86 64.50,175.80 68.12,175.72 71.75,175.60 75.38,175.44 79.00,175.23 82.62,174.94 86.25,174.56 89.88,174.07 93.50,173.43 97.12,172.62 100.75,171.59 104.38,170.31 108.00,168.73 111.62,166.81 115.25,164.49 118.87,161.73 122.50,158.48 126.13,154.71 129.75,150.38 133.38,145.48 137.00,140.00 140.62,133.97 144.25,127.41 147.88,120.39 151.50,112.98 155.12,105.30 158.75,97.48 162.38,89.65 166.00,81.99 169.62,74.67 173.25,67.86 176.88,61.75 180.50,56.49 184.13,52.23 187.75,49.10 191.37,47.18 195.00,46.54 198.62,47.18 202.25,49.10 205.87,52.23 209.50,56.49 213.12,61.75 216.75,67.86 220.38,74.67 224.00,81.99 227.62,89.65 231.25,97.48 234.88,105.30 238.50,112.98 242.12,120.39 245.75,127.41 249.38,133.97 253.00,140.00 256.62,145.48 260.25,150.38 263.88,154.71 267.50,158.48 271.12,161.73 274.75,164.49 278.38,166.81 282.00,168.73 285.62,170.31 289.25,171.59 292.88,172.62 296.50,173.43 300.12,174.07 303.75,174.56 307.38,174.94 311.00,175.23 314.62,175.44 318.25,175.60 321.88,175.72 325.50,175.80 329.13,175.86 332.75,175.91 336.38,175.94 340.00,175.96\" fill=\"none\" stroke=\"#266da5\" stroke-width=\"2.5\"/><text x=\"50.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">42</text><text x=\"195.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">70</text><text x=\"340.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">98</text><text x=\"195\" y=\"214\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">x</text><text x=\"10\" y=\"104\" transform=\"rotate(-90 10 104)\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">Density / 密度</text></svg>",
        "zh": "<p>标准化 z=(84−70)/7=2。查Φ(z)=0.977250。</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 224\" style=\"width:100%;max-width:500px;background:white;color:#17283b\" role=\"img\" aria-label=\"Density / 密度\"><path d=\"M50 20V176H340\" fill=\"none\" stroke=\"#26374b\"/><path d=\"M50 176.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"180.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0</text><path d=\"M50 147.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"151.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.013</text><path d=\"M50 118.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"122.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.026</text><path d=\"M50 89.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"93.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.038</text><path d=\"M50 60.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"64.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.051</text><path d=\"M50 31.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"35.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.064</text><polyline points=\"50.00,175.96 53.63,175.94 57.25,175.91 60.88,175.86 64.50,175.80 68.12,175.72 71.75,175.60 75.38,175.44 79.00,175.23 82.62,174.94 86.25,174.56 89.88,174.07 93.50,173.43 97.12,172.62 100.75,171.59 104.38,170.31 108.00,168.73 111.62,166.81 115.25,164.49 118.87,161.73 122.50,158.48 126.13,154.71 129.75,150.38 133.38,145.48 137.00,140.00 140.62,133.97 144.25,127.41 147.88,120.39 151.50,112.98 155.12,105.30 158.75,97.48 162.38,89.65 166.00,81.99 169.62,74.67 173.25,67.86 176.88,61.75 180.50,56.49 184.13,52.23 187.75,49.10 191.37,47.18 195.00,46.54 198.62,47.18 202.25,49.10 205.87,52.23 209.50,56.49 213.12,61.75 216.75,67.86 220.38,74.67 224.00,81.99 227.62,89.65 231.25,97.48 234.88,105.30 238.50,112.98 242.12,120.39 245.75,127.41 249.38,133.97 253.00,140.00 256.62,145.48 260.25,150.38 263.88,154.71 267.50,158.48 271.12,161.73 274.75,164.49 278.38,166.81 282.00,168.73 285.62,170.31 289.25,171.59 292.88,172.62 296.50,173.43 300.12,174.07 303.75,174.56 307.38,174.94 311.00,175.23 314.62,175.44 318.25,175.60 321.88,175.72 325.50,175.80 329.13,175.86 332.75,175.91 336.38,175.94 340.00,175.96\" fill=\"none\" stroke=\"#266da5\" stroke-width=\"2.5\"/><text x=\"50.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">42</text><text x=\"195.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">70</text><text x=\"340.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">98</text><text x=\"195\" y=\"214\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">x</text><text x=\"10\" y=\"104\" transform=\"rotate(-90 10 104)\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">Density / 密度</text></svg>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c08-t02"
      }
    },
    {
      "id": "c08-t02-QB-O4",
      "title": {
        "en": "The normal distribution",
        "zh": "正态分布"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>X~N(75,8²). Find P(X≤83).</p>",
        "zh": "<p>设 X~N(75,8²)，求 P(X≤83)。</p>"
      },
      "solutionHtml": {
        "en": "<p>Standardise: z=(83−75)/8=1. Read Φ(z)=0.841345.</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 224\" style=\"width:100%;max-width:500px;background:white;color:#17283b\" role=\"img\" aria-label=\"Density / 密度\"><path d=\"M50 20V176H340\" fill=\"none\" stroke=\"#26374b\"/><path d=\"M50 176.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"180.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0</text><path d=\"M50 147.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"151.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.011</text><path d=\"M50 118.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"122.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.022</text><path d=\"M50 89.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"93.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.034</text><path d=\"M50 60.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"64.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.045</text><path d=\"M50 31.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"35.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.056</text><polyline points=\"50.00,175.96 53.62,175.94 57.25,175.91 60.87,175.86 64.50,175.80 68.12,175.72 71.75,175.60 75.38,175.44 79.00,175.23 82.63,174.94 86.25,174.56 89.87,174.07 93.50,173.43 97.12,172.62 100.75,171.59 104.38,170.31 108.00,168.73 111.62,166.81 115.25,164.49 118.88,161.73 122.50,158.48 126.12,154.71 129.75,150.38 133.38,145.48 137.00,140.00 140.62,133.97 144.25,127.41 147.87,120.39 151.50,112.98 155.12,105.30 158.75,97.48 162.38,89.65 166.00,81.99 169.63,74.67 173.25,67.86 176.88,61.75 180.50,56.49 184.12,52.23 187.75,49.10 191.38,47.18 195.00,46.54 198.62,47.18 202.25,49.10 205.88,52.23 209.50,56.49 213.12,61.75 216.75,67.86 220.37,74.67 224.00,81.99 227.62,89.65 231.25,97.48 234.88,105.30 238.50,112.98 242.13,120.39 245.75,127.41 249.38,133.97 253.00,140.00 256.62,145.48 260.25,150.38 263.88,154.71 267.50,158.48 271.12,161.73 274.75,164.49 278.38,166.81 282.00,168.73 285.62,170.31 289.25,171.59 292.88,172.62 296.50,173.43 300.12,174.07 303.75,174.56 307.38,174.94 311.00,175.23 314.62,175.44 318.25,175.60 321.88,175.72 325.50,175.80 329.12,175.86 332.75,175.91 336.38,175.94 340.00,175.96\" fill=\"none\" stroke=\"#266da5\" stroke-width=\"2.5\"/><text x=\"50.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">43</text><text x=\"195.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">75</text><text x=\"340.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">107</text><text x=\"195\" y=\"214\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">x</text><text x=\"10\" y=\"104\" transform=\"rotate(-90 10 104)\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">Density / 密度</text></svg>",
        "zh": "<p>标准化 z=(83−75)/8=1。查Φ(z)=0.841345。</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 224\" style=\"width:100%;max-width:500px;background:white;color:#17283b\" role=\"img\" aria-label=\"Density / 密度\"><path d=\"M50 20V176H340\" fill=\"none\" stroke=\"#26374b\"/><path d=\"M50 176.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"180.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0</text><path d=\"M50 147.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"151.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.011</text><path d=\"M50 118.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"122.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.022</text><path d=\"M50 89.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"93.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.034</text><path d=\"M50 60.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"64.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.045</text><path d=\"M50 31.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"35.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0.056</text><polyline points=\"50.00,175.96 53.62,175.94 57.25,175.91 60.87,175.86 64.50,175.80 68.12,175.72 71.75,175.60 75.38,175.44 79.00,175.23 82.63,174.94 86.25,174.56 89.87,174.07 93.50,173.43 97.12,172.62 100.75,171.59 104.38,170.31 108.00,168.73 111.62,166.81 115.25,164.49 118.88,161.73 122.50,158.48 126.12,154.71 129.75,150.38 133.38,145.48 137.00,140.00 140.62,133.97 144.25,127.41 147.87,120.39 151.50,112.98 155.12,105.30 158.75,97.48 162.38,89.65 166.00,81.99 169.63,74.67 173.25,67.86 176.88,61.75 180.50,56.49 184.12,52.23 187.75,49.10 191.38,47.18 195.00,46.54 198.62,47.18 202.25,49.10 205.88,52.23 209.50,56.49 213.12,61.75 216.75,67.86 220.37,74.67 224.00,81.99 227.62,89.65 231.25,97.48 234.88,105.30 238.50,112.98 242.13,120.39 245.75,127.41 249.38,133.97 253.00,140.00 256.62,145.48 260.25,150.38 263.88,154.71 267.50,158.48 271.12,161.73 274.75,164.49 278.38,166.81 282.00,168.73 285.62,170.31 289.25,171.59 292.88,172.62 296.50,173.43 300.12,174.07 303.75,174.56 307.38,174.94 311.00,175.23 314.62,175.44 318.25,175.60 321.88,175.72 325.50,175.80 329.12,175.86 332.75,175.91 336.38,175.94 340.00,175.96\" fill=\"none\" stroke=\"#266da5\" stroke-width=\"2.5\"/><text x=\"50.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">43</text><text x=\"195.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">75</text><text x=\"340.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">107</text><text x=\"195\" y=\"214\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">x</text><text x=\"10\" y=\"104\" transform=\"rotate(-90 10 104)\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">Density / 密度</text></svg>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c08-t02"
      }
    }
  ],
  "references": []
};

// MITS AUTO PLACEHOLDER NOTICE BEGIN
(function () {
  var v = window.MITS_CONTENT["c08-t02"].videos[0];
  if (v && typeof v.src === "string" && v.src.split(/[?#]/)[0].endsWith("/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4")) {
    v.description = {en: "Temporary preview: this video is from Topic 1.4 (cumulative frequency graphs), not the current lesson.", zh: "临时预览：当前视频来自 1.4 累积频数图，并非本课对应视频。"};
  }
})();
// MITS AUTO PLACEHOLDER NOTICE END
