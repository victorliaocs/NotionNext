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
      "title": {
        "en": "1. Approximating a lower tail",
        "zh": "1. 近似左尾概率"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-t04-P1 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c08-t04-P1 · 非 Cambridge 真题"
      },
      "marks": 8,
      "questionHtml": {
        "en": "<p>X~B(200,0.35). Use a normal approximation and give probabilities to 3 s.f.</p><div style=\"margin:10px 0\"><b>(a)</b> Check whether a normal approximation is reasonable, using np and n(1−p)≥5. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> State the approximating normal distribution. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(c)</b> Estimate P(X≤75) using continuity correction. <small>[4]</small></div>",
        "zh": "<p>X~B(200,0.35)，使用正态近似，概率保留3位有效数字。</p><div style=\"margin:10px 0\"><b>(a)</b> 用np和n(1−p)≥5检查正态近似是否合理。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 写出近似正态分布。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(c)</b> 用连续性修正估计P(X≤75)。 <small>[4]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> np=70, n(1−p)=130, both exceed 5. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Y~N(70,45.5), where variance=np(1−p)=45.5. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(c)</b> P(Y&lt;75.5); z=(75.5−70)/√45.5≈0.81537; Φ(z)≈0.793. <small>[4]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> np=70，n(1−p)=130，均超过5。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Y~N(70,45.5)，方差45.5。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(c)</b> 修正为P(Y&lt;75.5)；z≈0.81537；Φ(z)≈0.793。 <small>[4]</small></div>"
      }
    },
    {
      "title": {
        "en": "2. Approximating an upper tail",
        "zh": "2. 近似右尾概率"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-t04-P2 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c08-t04-P2 · 非 Cambridge 真题"
      },
      "marks": 8,
      "questionHtml": {
        "en": "<p>X~B(120,0.4).</p><div style=\"margin:10px 0\"><b>(a)</b> Find the mean and variance. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Use a continuity correction to estimate P(X≥55). <small>[4]</small></div><div style=\"margin:10px 0\"><b>(c)</b> Explain why 54.5, not 55.5, is used. <small>[2]</small></div>",
        "zh": "<p>X~B(120,0.4)。</p><div style=\"margin:10px 0\"><b>(a)</b> 求均值与方差。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 用连续性修正估计P(X≥55)。 <small>[4]</small></div><div style=\"margin:10px 0\"><b>(c)</b> 解释为何使用54.5而非55.5。 <small>[2]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> μ=48; variance=28.8. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Approximate P(Y&gt;54.5). z=(54.5−48)/√28.8≈1.21120; 1−Φ(z)≈0.113. <small>[4]</small></div><div style=\"margin:10px 0\"><b>(c)</b> The bin for integer 55 starts at 54.5, and the event includes 55. <small>[2]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> μ=48；方差28.8。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 修正为P(Y&gt;54.5)，z≈1.21120；右尾≈0.113。 <small>[4]</small></div><div style=\"margin:10px 0\"><b>(c)</b> 整数55对应区间从54.5开始，而事件包含55。 <small>[2]</small></div>"
      }
    },
    {
      "title": {
        "en": "3. Approximating an interval",
        "zh": "3. 近似区间概率"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-t04-P3 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c08-t04-P3 · 非 Cambridge 真题"
      },
      "marks": 8,
      "questionHtml": {
        "en": "<p>X~B(150,0.6).</p><div style=\"margin:10px 0\"><b>(a)</b> State the approximating normal model. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Use continuity correction to estimate P(85≤X≤95). <small>[4]</small></div><div style=\"margin:10px 0\"><b>(c)</b> Estimate P(X&lt;85 or X&gt;95). <small>[2]</small></div>",
        "zh": "<p>X~B(150,0.6)。</p><div style=\"margin:10px 0\"><b>(a)</b> 写出近似正态模型。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 用连续性修正估计P(85≤X≤95)。 <small>[4]</small></div><div style=\"margin:10px 0\"><b>(c)</b> 估计P(X&lt;85或X&gt;95)。 <small>[2]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> Y~N(90,36), SD=6. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> P(84.5&lt;Y&lt;95.5); z limits -0.91667 and 0.91667; difference≈0.641. <small>[4]</small></div><div style=\"margin:10px 0\"><b>(c)</b> Complement≈0.359. <small>[2]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> Y~N(90,36)，标准差6。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 修正为84.5&lt;Y&lt;95.5；z界限-0.91667与0.91667；概率≈0.641。 <small>[4]</small></div><div style=\"margin:10px 0\"><b>(c)</b> 取补集≈0.359。 <small>[2]</small></div>"
      }
    },
    {
      "title": {
        "en": "4. Single-value probability",
        "zh": "4. 单个整数的概率"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-t04-P4 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c08-t04-P4 · 非 Cambridge 真题"
      },
      "marks": 8,
      "questionHtml": {
        "en": "<p>X~B(100,0.5).</p><div style=\"margin:10px 0\"><b>(a)</b> Estimate P(X=50) using a continuity correction. <small>[4]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Calculate the exact binomial probability and compare. <small>[4]</small></div>",
        "zh": "<p>X~B(100,0.5)。</p><div style=\"margin:10px 0\"><b>(a)</b> 使用连续性修正估计P(X=50)。 <small>[4]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 求精确二项概率并比较。 <small>[4]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> Y~N(50,25); use 49.5&lt;Y&lt;50.5, z limits ±0.1. Approximation≈0.0797. <small>[4]</small></div><div style=\"margin:10px 0\"><b>(b)</b> C(100,50)/2¹⁰⁰≈0.079589; normal≈0.079656. Absolute difference≈0.000066. <small>[4]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> Y~N(50,25)；修正为49.5&lt;Y&lt;50.5，z界限±0.1；近似≈0.0797。 <small>[4]</small></div><div style=\"margin:10px 0\"><b>(b)</b> C(100,50)/2¹⁰⁰≈0.079589；正态≈0.079656；绝对误差≈0.000066。 <small>[4]</small></div>"
      }
    },
    {
      "title": {
        "en": "5. When not to approximate",
        "zh": "5. 何时不宜近似"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-t04-P5 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c08-t04-P5 · 非 Cambridge 真题"
      },
      "marks": 8,
      "questionHtml": {
        "en": "<p>A~B(80,0.02) and B~B(80,0.45). Use the rule np≥5 and n(1−p)≥5.</p><div style=\"margin:10px 0\"><b>(a)</b> Decide which model meets the rule. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> For A, calculate P(A≥1) exactly (then round to 3 s.f.). <small>[3]</small></div><div style=\"margin:10px 0\"><b>(c)</b> Explain why the normal distribution can be a poor model for A. <small>[2]</small></div>",
        "zh": "<p>A~B(80,0.02)，B~B(80,0.45)，采用np≥5及n(1−p)≥5的经验规则。</p><div style=\"margin:10px 0\"><b>(a)</b> 判断哪一模型符合规则。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 对于A，精确计算P(A≥1)后保留3位有效数字。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(c)</b> 解释正态分布为何可能不适合A。 <small>[2]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> A: np=1.6, nq=78.4, fails. B: np=36, nq=44, passes. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 1−0.98⁸⁰≈0.801. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(c)</b> The binomial with small np is strongly right-skewed and bounded below by zero; a symmetric continuous normal may misrepresent the tail. <small>[2]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> A：1.6、78.4，不满足；B：36、44，满足。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 1−0.98⁸⁰≈0.801。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(c)</b> np较小的二项分布明显右偏且有零下界；对称连续正态模型可能不能准确表示尾部。 <small>[2]</small></div>"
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
