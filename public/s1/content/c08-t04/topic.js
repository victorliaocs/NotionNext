window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c08-t04"] = {
  "videos": [
    {
      "title": {
        "en": "The normal approximation to the binomial distribution",
        "zh": "二项分布的正态近似"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "The normal approximation to the binomial distribution · CIE 9709 S1 · Bilingual mathematics video by Math1234567.",
        "zh": "二项分布的正态近似 · CIE 9709 S1 · Math1234567 双语数学教学视频。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "The normal approximation to the binomial distribution · Explore method 1",
        "zh": "二项分布的正态近似 · 方法探究1"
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
        "en": "The normal approximation to the binomial distribution · Explore methods 2–3",
        "zh": "二项分布的正态近似 · 方法探究2–3"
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
    "en": "<h2>The normal approximation to the binomial distribution</h2><h3>01 · Learning objectives</h3><p>Explain the concept, apply the method to data, and interpret the result in context.</p><h3>02 · Core concepts</h3><p>For sufficiently large n with both np and n(1−p) sufficiently large, a binomial distribution is approximated by a normal distribution with matching mean and variance. Continuity correction represents each integer by a unit-width interval.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\">\\(B(n,p)\\approx N(np,np(1-p))\\). \\(P(X\\le k)\\approx P(Y<k+0.5)\\), \\(P(X\\ge k)\\approx P(Y>k-0.5)\\).</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>X ~ B(120, 0.4). Use a normal approximation with continuity correction to estimate P(X≤50). (3 s.f.).</p><p>Φ((50.5−48)/√28.8) ≈ 0.679. Exact binomial probability for comparison: 0.680991.</p><p><strong>Answer: 0.679</strong></p><h4>Example 2</h4><p>X ~ B(130, 0.4). Use a normal approximation with continuity correction to estimate P(X≥54). (3 s.f.).</p><p>1−Φ((53.5−52)/√31.2) ≈ 0.394. Exact binomial probability for comparison: 0.392068.</p><p><strong>Answer: 0.394</strong></p><h4>Example 3</h4><p>X ~ B(140, 0.4). Use a normal approximation with continuity correction to estimate P(53≤X≤58). (3 s.f.).</p><p>Φ((58.5−56)/√33.6)−Φ((52.5−56)/√33.6) ≈ 0.394. Exact binomial probability for comparison: 0.394212.</p><p><strong>Answer: 0.394</strong></p><h3>05 · Common errors and exam advice</h3><p>A common adequacy check is np and n(1−p) both greater than 5; follow exam guidance. Apply continuity correction before standardising.</p><h3>06 · Check your understanding</h3><p>Complete both labs and the mastery quiz. Reattempt every incorrect question; then attempt the exam-style practice without opening solutions.</p><h3>07 · Official exam resources</h3><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge official past papers and specimen papers</a></p>",
    "zh": "<h2>二项分布的正态近似</h2><h3>01 · 学习目标</h3><p>解释核心概念，应用方法解决数据问题，并结合情境解释结果。</p><h3>02 · 核心知识</h3><p>当 n 足够大且 np、n(1−p) 都足够大时，可用具有相同期望和方差的正态分布近似二项分布。连续性修正把每个整数对应到宽为1的区间。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\">B(n,p)≈N(np,np(1−p))；≤k 用 k+0.5，≥k 用 k−0.5。</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>X ~ B(120, 0.4)。用带连续性修正的正态近似估计 P(X≤50)。（3位有效数字）。</p><p>Φ((50.5−48)/√28.8) ≈ 0.679。 精确二项概率（对照）：0.680991。</p><p><strong>答案：0.679</strong></p><h4>例题 2</h4><p>X ~ B(130, 0.4)。用带连续性修正的正态近似估计 P(X≥54)。（3位有效数字）。</p><p>1−Φ((53.5−52)/√31.2) ≈ 0.394。 精确二项概率（对照）：0.392068。</p><p><strong>答案：0.394</strong></p><h4>例题 3</h4><p>X ~ B(140, 0.4)。用带连续性修正的正态近似估计 P(53≤X≤58)。（3位有效数字）。</p><p>Φ((58.5−56)/√33.6)−Φ((52.5−56)/√33.6) ≈ 0.394。 精确二项概率（对照）：0.394212。</p><p><strong>答案：0.394</strong></p><h3>05 · 常见错误与考试建议</h3><p>常见适用性判断为 np 与 n(1−p) 均大于5，按考试要求；先连续性修正再标准化。</p><h3>06 · 自我检查</h3><p>完成两个互动实验及错题循环测评；重做每道错题，然后独立完成考试风格练习，最后查看解析。</p><h3>07 · 官方考试资源</h3><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge 官方历年真题及样卷入口</a></p>"
  },
  "quiz": [
    {
      "id": "c08-t04-q01",
      "question": {
        "en": "X ~ B(80, 0.4). Use a normal approximation with continuity correction to estimate P(X≤34). (3 s.f.).",
        "zh": "X ~ B(80, 0.4)。用带连续性修正的正态近似估计 P(X≤34)。（3位有效数字）。"
      },
      "options": [
        "0.358",
        "0.716",
        "0.284",
        "0.999999"
      ],
      "correct": 1,
      "explanation": {
        "en": "Φ((34.5−32)/√19.2) ≈ 0.716. Exact binomial probability for comparison: 0.717457.",
        "zh": "Φ((34.5−32)/√19.2) ≈ 0.716。 精确二项概率（对照）：0.717457。"
      }
    },
    {
      "id": "c08-t04-q02",
      "question": {
        "en": "X ~ B(80, 0.4). Use a normal approximation with continuity correction to estimate P(X≥34). (3 s.f.).",
        "zh": "X ~ B(80, 0.4)。用带连续性修正的正态近似估计 P(X≥34)。（3位有效数字）。"
      },
      "options": [
        "0.634",
        "0.549",
        "0.366",
        "0.183"
      ],
      "correct": 2,
      "explanation": {
        "en": "1−Φ((33.5−32)/√19.2) ≈ 0.366. Exact binomial probability for comparison: 0.363637.",
        "zh": "1−Φ((33.5−32)/√19.2) ≈ 0.366。 精确二项概率（对照）：0.363637。"
      }
    },
    {
      "id": "c08-t04-q03",
      "question": {
        "en": "X ~ B(80, 0.4). Use a normal approximation with continuity correction to estimate P(29≤X≤34). (3 s.f.).",
        "zh": "X ~ B(80, 0.4)。用带连续性修正的正态近似估计 P(29≤X≤34)。（3位有效数字）。"
      },
      "options": [
        "0.252",
        "0.504",
        "0.496",
        "0.756"
      ],
      "correct": 1,
      "explanation": {
        "en": "Φ((34.5−32)/√19.2)−Φ((28.5−32)/√19.2) ≈ 0.504. Exact binomial probability for comparison: 0.504347.",
        "zh": "Φ((34.5−32)/√19.2)−Φ((28.5−32)/√19.2) ≈ 0.504。 精确二项概率（对照）：0.504347。"
      }
    },
    {
      "id": "c08-t04-q04",
      "question": {
        "en": "X ~ B(90, 0.4). Use a normal approximation with continuity correction to estimate P(X≤38). (3 s.f.).",
        "zh": "X ~ B(90, 0.4)。用带连续性修正的正态近似估计 P(X≤38)。（3位有效数字）。"
      },
      "options": [
        "0.3525",
        "0.295",
        "0.705",
        "0.999999"
      ],
      "correct": 2,
      "explanation": {
        "en": "Φ((38.5−36)/√21.6) ≈ 0.705. Exact binomial probability for comparison: 0.706325.",
        "zh": "Φ((38.5−36)/√21.6) ≈ 0.705。 精确二项概率（对照）：0.706325。"
      }
    },
    {
      "id": "c08-t04-q05",
      "question": {
        "en": "X ~ B(90, 0.4). Use a normal approximation with continuity correction to estimate P(X≥38). (3 s.f.).",
        "zh": "X ~ B(90, 0.4)。用带连续性修正的正态近似估计 P(X≥38)。（3位有效数字）。"
      },
      "options": [
        "0.5595",
        "0.1865",
        "0.627",
        "0.373"
      ],
      "correct": 3,
      "explanation": {
        "en": "1−Φ((37.5−36)/√21.6) ≈ 0.373. Exact binomial probability for comparison: 0.371105.",
        "zh": "1−Φ((37.5−36)/√21.6) ≈ 0.373。 精确二项概率（对照）：0.371105。"
      }
    },
    {
      "id": "c08-t04-q06",
      "question": {
        "en": "X ~ B(90, 0.4). Use a normal approximation with continuity correction to estimate P(33≤X≤38). (3 s.f.).",
        "zh": "X ~ B(90, 0.4)。用带连续性修正的正态近似估计 P(33≤X≤38)。（3位有效数字）。"
      },
      "options": [
        "0.2395",
        "0.7185",
        "0.521",
        "0.479"
      ],
      "correct": 3,
      "explanation": {
        "en": "Φ((38.5−36)/√21.6)−Φ((32.5−36)/√21.6) ≈ 0.479. Exact binomial probability for comparison: 0.479589.",
        "zh": "Φ((38.5−36)/√21.6)−Φ((32.5−36)/√21.6) ≈ 0.479。 精确二项概率（对照）：0.479589。"
      }
    },
    {
      "id": "c08-t04-q07",
      "question": {
        "en": "X ~ B(100, 0.4). Use a normal approximation with continuity correction to estimate P(X≤42). (3 s.f.).",
        "zh": "X ~ B(100, 0.4)。用带连续性修正的正态近似估计 P(X≤42)。（3位有效数字）。"
      },
      "options": [
        "0.3475",
        "0.695",
        "0.305",
        "0.999999"
      ],
      "correct": 1,
      "explanation": {
        "en": "Φ((42.5−40)/√24) ≈ 0.695. Exact binomial probability for comparison: 0.69674.",
        "zh": "Φ((42.5−40)/√24) ≈ 0.695。 精确二项概率（对照）：0.69674。"
      }
    },
    {
      "id": "c08-t04-q08",
      "question": {
        "en": "X ~ B(100, 0.4). Use a normal approximation with continuity correction to estimate P(X≥42). (3 s.f.).",
        "zh": "X ~ B(100, 0.4)。用带连续性修正的正态近似估计 P(X≥42)。（3位有效数字）。"
      },
      "options": [
        "0.19",
        "0.38",
        "0.57",
        "0.62"
      ],
      "correct": 1,
      "explanation": {
        "en": "1−Φ((41.5−40)/√24) ≈ 0.38. Exact binomial probability for comparison: 0.377467.",
        "zh": "1−Φ((41.5−40)/√24) ≈ 0.38。 精确二项概率（对照）：0.377467。"
      }
    },
    {
      "id": "c08-t04-q09",
      "question": {
        "en": "X ~ B(100, 0.4). Use a normal approximation with continuity correction to estimate P(37≤X≤42). (3 s.f.).",
        "zh": "X ~ B(100, 0.4)。用带连续性修正的正态近似估计 P(37≤X≤42)。（3位有效数字）。"
      },
      "options": [
        "0.458",
        "0.229",
        "0.687",
        "0.542"
      ],
      "correct": 0,
      "explanation": {
        "en": "Φ((42.5−40)/√24)−Φ((36.5−40)/√24) ≈ 0.458. Exact binomial probability for comparison: 0.458129.",
        "zh": "Φ((42.5−40)/√24)−Φ((36.5−40)/√24) ≈ 0.458。 精确二项概率（对照）：0.458129。"
      }
    },
    {
      "id": "c08-t04-q10",
      "question": {
        "en": "X ~ B(110, 0.4). Use a normal approximation with continuity correction to estimate P(X≤46). (3 s.f.).",
        "zh": "X ~ B(110, 0.4)。用带连续性修正的正态近似估计 P(X≤46)。（3位有效数字）。"
      },
      "options": [
        "0.999999",
        "0.313",
        "0.687",
        "0.3435"
      ],
      "correct": 2,
      "explanation": {
        "en": "Φ((46.5−44)/√26.4) ≈ 0.687. Exact binomial probability for comparison: 0.688374.",
        "zh": "Φ((46.5−44)/√26.4) ≈ 0.687。 精确二项概率（对照）：0.688374。"
      }
    },
    {
      "id": "c08-t04-q11",
      "question": {
        "en": "X ~ B(110, 0.4). Use a normal approximation with continuity correction to estimate P(X≥46). (3 s.f.).",
        "zh": "X ~ B(110, 0.4)。用带连续性修正的正态近似估计 P(X≥46)。（3位有效数字）。"
      },
      "options": [
        "0.615",
        "0.385",
        "0.1925",
        "0.5775"
      ],
      "correct": 1,
      "explanation": {
        "en": "1−Φ((45.5−44)/√26.4) ≈ 0.385. Exact binomial probability for comparison: 0.382972.",
        "zh": "1−Φ((45.5−44)/√26.4) ≈ 0.385。 精确二项概率（对照）：0.382972。"
      }
    },
    {
      "id": "c08-t04-q12",
      "question": {
        "en": "X ~ B(110, 0.4). Use a normal approximation with continuity correction to estimate P(41≤X≤46). (3 s.f.).",
        "zh": "X ~ B(110, 0.4)。用带连续性修正的正态近似估计 P(41≤X≤46)。（3位有效数字）。"
      },
      "options": [
        "0.439",
        "0.2195",
        "0.561",
        "0.6585"
      ],
      "correct": 0,
      "explanation": {
        "en": "Φ((46.5−44)/√26.4)−Φ((40.5−44)/√26.4) ≈ 0.439. Exact binomial probability for comparison: 0.439299.",
        "zh": "Φ((46.5−44)/√26.4)−Φ((40.5−44)/√26.4) ≈ 0.439。 精确二项概率（对照）：0.439299。"
      }
    },
    {
      "id": "c08-t04-concept-1",
      "question": {
        "en": "Which continuity-corrected event approximates X≤12?",
        "zh": "哪项连续性修正近似 X≤12？"
      },
      "options": [
        {
          "en": "Y<11.5",
          "zh": "Y<11.5"
        },
        {
          "en": "Y=12",
          "zh": "Y=12"
        },
        {
          "en": "Y<12.5",
          "zh": "Y<12.5"
        },
        {
          "en": "Y>12.5",
          "zh": "Y>12.5"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The interval for integer 12 extends up to 12.5.",
        "zh": "整数12对应区间延伸至12.5。"
      }
    },
    {
      "id": "c08-t04-concept-2",
      "question": {
        "en": "Which variance is used for the approximating normal distribution?",
        "zh": "用于正态近似的方差是哪项？"
      },
      "options": [
        {
          "en": "np",
          "zh": "np"
        },
        {
          "en": "np(1−p)",
          "zh": "np(1−p)"
        },
        {
          "en": "√(np(1−p))",
          "zh": "√(np(1−p))"
        },
        {
          "en": "p",
          "zh": "p"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Match the binomial mean np and variance np(1−p).",
        "zh": "匹配二项分布期望np及方差np(1−p)。"
      }
    }
  ],
  "pastpapers": [
    {
      "id": "c08-t04-QB-O1",
      "title": {
        "en": "The normal approximation to the binomial distribution",
        "zh": "二项分布的正态近似"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>X~B(120,0.4). Use a normal approximation to estimate P(X≤52).</p>",
        "zh": "<p>设 X~B(120,0.4)，用正态近似估计 P(X≤52)。</p>"
      },
      "solutionHtml": {
        "en": "<p>np=48, n(1−p)=72, both large. Y~N(48,28.8). Continuity correction: P(Y≤52.5). z=(52.5−48)/5.36656≈0.838525. Probability≈0.799132.</p>",
        "zh": "<p>np=48、n(1−p)=72均较大。近似 Y~N(48,28.8)。连续性修正使用52.5，标准化后概率约0.799132。</p>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c08-t04"
      }
    },
    {
      "id": "c08-t04-QB-O2",
      "title": {
        "en": "The normal approximation to the binomial distribution",
        "zh": "二项分布的正态近似"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>X~B(130,0.4). Use a normal approximation to estimate P(X≤56).</p>",
        "zh": "<p>设 X~B(130,0.4)，用正态近似估计 P(X≤56)。</p>"
      },
      "solutionHtml": {
        "en": "<p>np=52, n(1−p)=78, both large. Y~N(52,31.2). Continuity correction: P(Y≤56.5). z=(56.5−52)/5.5857≈0.805629. Probability≈0.789772.</p>",
        "zh": "<p>np=52、n(1−p)=78均较大。近似 Y~N(52,31.2)。连续性修正使用56.5，标准化后概率约0.789772。</p>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c08-t04"
      }
    },
    {
      "id": "c08-t04-QB-O3",
      "title": {
        "en": "The normal approximation to the binomial distribution",
        "zh": "二项分布的正态近似"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>X~B(140,0.4). Use a normal approximation to estimate P(X≤60).</p>",
        "zh": "<p>设 X~B(140,0.4)，用正态近似估计 P(X≤60)。</p>"
      },
      "solutionHtml": {
        "en": "<p>np=56, n(1−p)=84, both large. Y~N(56,33.6). Continuity correction: P(Y≤60.5). z=(60.5−56)/5.79655≈0.776324. Probability≈0.781221.</p>",
        "zh": "<p>np=56、n(1−p)=84均较大。近似 Y~N(56,33.6)。连续性修正使用60.5，标准化后概率约0.781221。</p>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c08-t04"
      }
    },
    {
      "id": "c08-t04-QB-O4",
      "title": {
        "en": "The normal approximation to the binomial distribution",
        "zh": "二项分布的正态近似"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>X~B(150,0.4). Use a normal approximation to estimate P(X≤64).</p>",
        "zh": "<p>设 X~B(150,0.4)，用正态近似估计 P(X≤64)。</p>"
      },
      "solutionHtml": {
        "en": "<p>np=60, n(1−p)=90, both large. Y~N(60,36). Continuity correction: P(Y≤64.5). z=(64.5−60)/6≈0.75. Probability≈0.773373.</p>",
        "zh": "<p>np=60、n(1−p)=90均较大。近似 Y~N(60,36)。连续性修正使用64.5，标准化后概率约0.773373。</p>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c08-t04"
      }
    },
    {
      "id": "c08-t04-QB-O5",
      "title": {
        "en": "The normal approximation to the binomial distribution",
        "zh": "二项分布的正态近似"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>X~B(160,0.4). Use a normal approximation to estimate P(X≤68).</p>",
        "zh": "<p>设 X~B(160,0.4)，用正态近似估计 P(X≤68)。</p>"
      },
      "solutionHtml": {
        "en": "<p>np=64, n(1−p)=96, both large. Y~N(64,38.4). Continuity correction: P(Y≤68.5). z=(68.5−64)/6.19677≈0.726184. Probability≈0.766137.</p>",
        "zh": "<p>np=64、n(1−p)=96均较大。近似 Y~N(64,38.4)。连续性修正使用68.5，标准化后概率约0.766137。</p>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c08-t04"
      }
    }
  ],
  "references": []
};

// MITS AUTO PLACEHOLDER NOTICE BEGIN
(function () {
  var v = window.MITS_CONTENT["c08-t04"].videos[0];
  if (v && typeof v.src === "string" && v.src.split(/[?#]/)[0].endsWith("/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4")) {
    v.description = {en: "Temporary preview: this video is from Topic 1.4 (cumulative frequency graphs), not the current lesson.", zh: "临时预览：当前视频来自 1.4 累积频数图，并非本课对应视频。"};
  }
})();
// MITS AUTO PLACEHOLDER NOTICE END
