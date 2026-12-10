window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c08-t02"] = {
  "videos": [
    {
      "title": {
        "en": "The normal distribution",
        "zh": "正态分布"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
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
      "title": {
        "en": "Exam-style practice 1",
        "zh": "考试风格练习 1"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · c08-t02-P1 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c08-t02-P1 · 非 Cambridge 真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>X ~ N(57, 36). Find P(X&lt;49.8). Give 3 significant figures.</p></div><div><b>(b)</b> <p>X ~ N(60, 36). Find P(51&lt;X&lt;72). Give 3 significant figures.</p></div>",
        "zh": "<div><b>(a)</b> <p>X ~ N(57, 36)。求 P(X&lt;49.8)。 保留3位有效数字。</p></div><div><b>(b)</b> <p>X ~ N(60, 36)。求 P(51&lt;X&lt;72)。 保留3位有效数字。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>Φ(-1.2) ≈ 0.115.</p><p><strong>Answer: 0.115</strong></p></div><div><b>(b)</b> <p>Φ(2)−Φ(-1.5) ≈ 0.91.</p><p><strong>Answer: 0.91</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>Φ(-1.2) ≈ 0.115。</p><p><strong>答案：0.115</strong></p></div><div><b>(b)</b> <p>Φ(2)−Φ(-1.5) ≈ 0.91。</p><p><strong>答案：0.91</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "Exam-style practice 2",
        "zh": "考试风格练习 2"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · c08-t02-P2 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c08-t02-P2 · 非 Cambridge 真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>X ~ N(58, 49). Find P(48.9&lt;X&lt;70.6). Give 3 significant figures.</p></div><div><b>(b)</b> <p>X ~ N(61, 49). Find P(X&gt;75.7). Give 3 significant figures.</p></div>",
        "zh": "<div><b>(a)</b> <p>X ~ N(58, 49)。求 P(48.9&lt;X&lt;70.6)。 保留3位有效数字。</p></div><div><b>(b)</b> <p>X ~ N(61, 49)。求 P(X&gt;75.7)。 保留3位有效数字。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>Φ(1.8)−Φ(-1.3) ≈ 0.867.</p><p><strong>Answer: 0.867</strong></p></div><div><b>(b)</b> <p>1−Φ(2.1) ≈ 0.0179.</p><p><strong>Answer: 0.0179</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>Φ(1.8)−Φ(-1.3) ≈ 0.867。</p><p><strong>答案：0.867</strong></p></div><div><b>(b)</b> <p>1−Φ(2.1) ≈ 0.0179。</p><p><strong>答案：0.0179</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "Exam-style practice 3",
        "zh": "考试风格练习 3"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · c08-t02-P3 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c08-t02-P3 · 非 Cambridge 真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>X ~ N(59, 25). Find P(X&gt;68.5). Give 3 significant figures.</p></div><div><b>(b)</b> <p>X ~ N(62, 25). Find P(X&lt;53.5). Give 3 significant figures.</p></div>",
        "zh": "<div><b>(a)</b> <p>X ~ N(59, 25)。求 P(X&gt;68.5)。 保留3位有效数字。</p></div><div><b>(b)</b> <p>X ~ N(62, 25)。求 P(X&lt;53.5)。 保留3位有效数字。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>1−Φ(1.9) ≈ 0.0287.</p><p><strong>Answer: 0.0287</strong></p></div><div><b>(b)</b> <p>Φ(-1.7) ≈ 0.0446.</p><p><strong>Answer: 0.0446</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>1−Φ(1.9) ≈ 0.0287。</p><p><strong>答案：0.0287</strong></p></div><div><b>(b)</b> <p>Φ(-1.7) ≈ 0.0446。</p><p><strong>答案：0.0446</strong></p></div>"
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
