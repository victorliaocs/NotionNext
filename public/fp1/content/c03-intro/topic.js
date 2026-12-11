window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c03-intro"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c03-t02). It is not this FP1 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c03-t02）视频，并非本节 FP1 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "What is the summation of series? · Explore 1",
        "zh": "什么是级数求和？ · 探究 1"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Eight adjustable scenarios with mathematical visualisation and worked reasoning.",
        "zh": "八组可切换参数情境，配数学图形及计算推理。"
      }
    }
  ],
  "notes": {
    "en": "<h2>What is the summation of series?</h2><h3>01 · Learning objectives</h3><ul><li>Explain and apply The summation formulae Σr, Σr², Σr³.</li><li>Explain and apply Converging series.</li></ul><h3>02 · Core concepts and derivation</h3><h4>3.1 The summation formulae Σr, Σr², Σr³</h4><p>Expand a summand into powers of r, then apply linearity and standard finite sum formulae. For a range m to n subtract the first m−1 terms.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\sum_{r=1}^n r=\\frac{n(n+1)}2,\\quad\\sum r^2=\\frac{n(n+1)(2n+1)}6,\\quad\\sum r^3=\\left(\\frac{n(n+1)}2\\right)^2\\)</div><h4>3.2 Converging series</h4><p>A series converges if its partial sums approach a finite limit. In a telescoping series, write a term as the difference of adjacent terms; most terms cancel. A geometric series converges for |q|&lt;1.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\sum_{r=1}^n(a_r-a_{r+1})=a_1-a_{n+1},\\quad\\sum_{r=0}^{\\infty} aq^r=\\frac a{1-q}\\ (|q|<1)\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Find Σ(r^1+1r+2) for r=1,…,5.</p><p>Power sum=15; linear sum=15; constant sum=10. Total 15+1·15+10=40.</p><p><b>Answer: 40</b></p><h4>Example 2</h4><p>For uᵣ=2/((r+1)(r+2)), r≥1, find the first 3 terms.</p><p>Partial fractions: 2(1/(r+1)−1/(r+2)). Sₙ=2/(2)−2/(n+2); limit=1. Hence 3/5.</p><p><b>Answer: 3/5</b></p><h3>04 · Common errors</h3><ul><li>A constant summed n times becomes n times that constant.</li><li>Terms tending to zero alone do not guarantee convergence.</li></ul><h3>05 · Independent practice</h3><p>Try the two learning modes: interactive exploration and one-question-at-a-time mastery practice. Then complete the original exam-style questions without looking at the solutions. Source alignment: textbook contents only.</p>",
    "zh": "<h2>什么是级数求和？</h2><h3>01 · 学习目标</h3><ul><li>理解并运用自然数、平方及立方和公式。</li><li>理解并运用收敛级数。</li></ul><h3>02 · 核心知识与推导思路</h3><h4>3.1 自然数、平方及立方和公式</h4><p>将通项展开成 r 的幂，利用求和线性性质与标准公式；从 m 到 n 的和减去前 m−1 项。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\sum_{r=1}^n r=\\frac{n(n+1)}2,\\quad\\sum r^2=\\frac{n(n+1)(2n+1)}6,\\quad\\sum r^3=\\left(\\frac{n(n+1)}2\\right)^2\\)</div><h4>3.2 收敛级数</h4><p>部分和趋于有限极限时级数收敛；裂项相消级数将通项写成相邻项之差；等比级数在 |q|&lt;1 时收敛。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\sum_{r=1}^n(a_r-a_{r+1})=a_1-a_{n+1},\\quad\\sum_{r=0}^{\\infty} aq^r=\\frac a{1-q}\\ (|q|<1)\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>求 Σ(r^1+1r+2)，r=1,…,5。</p><p>幂和=15，一次和=15，常数和=10；总和为 40。</p><p><b>答案: 40</b></p><h4>例题 2</h4><p>对 uᵣ=2/((r+1)(r+2))，r≥1，求前3项和。</p><p>裂项得 2(1/(r+1)−1/(r+2))；Sₙ=2/(2)−2/(n+2)，极限=1，故为 3/5。</p><p><b>答案: 3/5</b></p><h3>04 · 常见错误</h3><ul><li>常数求和 n 次得到 n 倍常数。</li><li>通项趋于零并不足以保证级数收敛。</li></ul><h3>05 · 自主练习</h3><p>先通过互动实验探究，再逐题完成错题循环测评。独立做完原创考试风格练习后再看解析。教材依据仅为所提供的目录。</p>"
  },
  "quiz": [
    {
      "id": "c03-intro-q01",
      "question": {
        "en": "What is Σ from r=1 to n of 1?",
        "zh": "从 r=1 到 n 对 1 求和？"
      },
      "options": [
        {
          "en": "0",
          "zh": "0"
        },
        {
          "en": "n",
          "zh": "n"
        },
        {
          "en": "n²",
          "zh": "n²"
        },
        {
          "en": "1",
          "zh": "1"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Expand a summand into powers of r, then apply linearity and standard finite sum formulae. For a range m to n subtract the first m−1 terms. A constant summed n times becomes n times that constant.",
        "zh": "将通项展开成 r 的幂，利用求和线性性质与标准公式；从 m 到 n 的和减去前 m−1 项。 常数求和 n 次得到 n 倍常数。"
      }
    },
    {
      "id": "c03-intro-q02",
      "question": {
        "en": "Which is sufficient for a geometric series to converge?",
        "zh": "等比级数的收敛条件？"
      },
      "options": [
        {
          "en": "|q|<1",
          "zh": "|q|<1"
        },
        {
          "en": "q>1",
          "zh": "q>1"
        },
        {
          "en": "|q|>1",
          "zh": "|q|>1"
        },
        {
          "en": "q=1",
          "zh": "q=1"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "A series converges if its partial sums approach a finite limit. In a telescoping series, write a term as the difference of adjacent terms; most terms cancel. A geometric series converges for |q|<1. Terms tending to zero alone do not guarantee convergence.",
        "zh": "部分和趋于有限极限时级数收敛；裂项相消级数将通项写成相邻项之差；等比级数在 |q|<1 时收敛。 通项趋于零并不足以保证级数收敛。"
      }
    },
    {
      "id": "c03-intro-q03",
      "question": {
        "en": "Find Σ(r^2+3r+4) for r=1,…,9.",
        "zh": "求 Σ(r^2+3r+4)，r=1,…,9。"
      },
      "options": [
        {
          "en": "455",
          "zh": "455"
        },
        {
          "en": "456",
          "zh": "456"
        },
        {
          "en": "-456",
          "zh": "-456"
        },
        {
          "en": "457",
          "zh": "457"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Power sum=285; linear sum=45; constant sum=36. Total 285+3·45+36=456.",
        "zh": "幂和=285，一次和=45，常数和=36；总和为 456。"
      }
    },
    {
      "id": "c03-intro-q04",
      "question": {
        "en": "For uᵣ=4/((r+3)(r+4)), r≥1, find the infinite sum.",
        "zh": "对 uᵣ=4/((r+3)(r+4))，r≥1，求无穷和。"
      },
      "options": [
        {
          "en": "1",
          "zh": "1"
        },
        {
          "en": "-1",
          "zh": "-1"
        },
        {
          "en": "0",
          "zh": "0"
        },
        {
          "en": "2",
          "zh": "2"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Partial fractions: 4(1/(r+3)−1/(r+4)). Sₙ=4/(4)−4/(n+4); limit=1. Hence 1.",
        "zh": "裂项得 4(1/(r+3)−1/(r+4))；Sₙ=4/(4)−4/(n+4)，极限=1，故为 1。"
      }
    },
    {
      "id": "c03-intro-q05",
      "question": {
        "en": "Find Σ(r^3+3r+5) for r=1,…,10.",
        "zh": "求 Σ(r^3+3r+5)，r=1,…,10。"
      },
      "options": [
        {
          "en": "3240",
          "zh": "3240"
        },
        {
          "en": "3239",
          "zh": "3239"
        },
        {
          "en": "-3240",
          "zh": "-3240"
        },
        {
          "en": "3241",
          "zh": "3241"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Power sum=3025; linear sum=55; constant sum=50. Total 3025+3·55+50=3240.",
        "zh": "幂和=3025，一次和=55，常数和=50；总和为 3240。"
      }
    },
    {
      "id": "c03-intro-q06",
      "question": {
        "en": "For uᵣ=5/((r+3)(r+4)), r≥1, find the remainder after 8 terms.",
        "zh": "对 uᵣ=5/((r+3)(r+4))，r≥1，求前 8 项之后的余项。"
      },
      "options": [
        {
          "en": "5/12",
          "zh": "5/12"
        },
        {
          "en": "-7/12",
          "zh": "-7/12"
        },
        {
          "en": "-5/12",
          "zh": "-5/12"
        },
        {
          "en": "17/12",
          "zh": "17/12"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Partial fractions: 5(1/(r+3)−1/(r+4)). Sₙ=5/(4)−5/(n+4); limit=5/4. Hence 5/12.",
        "zh": "裂项得 5(1/(r+3)−1/(r+4))；Sₙ=5/(4)−5/(n+4)，极限=5/4，故为 5/12。"
      }
    },
    {
      "id": "c03-intro-q07",
      "question": {
        "en": "Find Σ(r^1+3r+6) for r=1,…,11.",
        "zh": "求 Σ(r^1+3r+6)，r=1,…,11。"
      },
      "options": [
        {
          "en": "330",
          "zh": "330"
        },
        {
          "en": "331",
          "zh": "331"
        },
        {
          "en": "329",
          "zh": "329"
        },
        {
          "en": "-330",
          "zh": "-330"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Power sum=66; linear sum=66; constant sum=66. Total 66+3·66+66=330.",
        "zh": "幂和=66，一次和=66，常数和=66；总和为 330。"
      }
    },
    {
      "id": "c03-intro-q08",
      "question": {
        "en": "For uᵣ=6/((r+3)(r+4)), r≥1, find the first 9 terms.",
        "zh": "对 uᵣ=6/((r+3)(r+4))，r≥1，求前9项和。"
      },
      "options": [
        {
          "en": "1/26",
          "zh": "1/26"
        },
        {
          "en": "-27/26",
          "zh": "-27/26"
        },
        {
          "en": "53/26",
          "zh": "53/26"
        },
        {
          "en": "27/26",
          "zh": "27/26"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Partial fractions: 6(1/(r+3)−1/(r+4)). Sₙ=6/(4)−6/(n+4); limit=3/2. Hence 27/26.",
        "zh": "裂项得 6(1/(r+3)−1/(r+4))；Sₙ=6/(4)−6/(n+4)，极限=3/2，故为 27/26。"
      }
    },
    {
      "id": "c03-intro-q09",
      "question": {
        "en": "Find Σ(r^2+3r+7) for r=1,…,12.",
        "zh": "求 Σ(r^2+3r+7)，r=1,…,12。"
      },
      "options": [
        {
          "en": "968",
          "zh": "968"
        },
        {
          "en": "969",
          "zh": "969"
        },
        {
          "en": "-968",
          "zh": "-968"
        },
        {
          "en": "967",
          "zh": "967"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Power sum=650; linear sum=78; constant sum=84. Total 650+3·78+84=968.",
        "zh": "幂和=650，一次和=78，常数和=84；总和为 968。"
      }
    },
    {
      "id": "c03-intro-q10",
      "question": {
        "en": "Find the infinite geometric sum 3+3/7+3/49+⋯.",
        "zh": "求无穷等比级数 3+3/7+3/49+⋯ 的和。"
      },
      "options": [
        {
          "en": "9/2",
          "zh": "9/2"
        },
        {
          "en": "-7/2",
          "zh": "-7/2"
        },
        {
          "en": "5/2",
          "zh": "5/2"
        },
        {
          "en": "7/2",
          "zh": "7/2"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Common ratio=1/7, |q|<1. Sum=3/(1−1/7)=7/2.",
        "zh": "公比=1/7，绝对值小于 1；和=3/(1−1/7)=7/2。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. The summation formulae Σr, Σr², Σr³",
        "zh": "1. 自然数、平方及立方和公式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find Σ(r^3+1r+8) for r=1,…,11.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求 Σ(r^3+1r+8)，r=1,…,11。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\sum_{r=1}^n r=\\frac{n(n+1)}2,\\quad\\sum r^2=\\frac{n(n+1)(2n+1)}6,\\quad\\sum r^3=\\left(\\frac{n(n+1)}2\\right)^2\\)</p><p>Power sum=4356; linear sum=66; constant sum=88. Total 4356+1·66+88=4510.</p><p><b>Answer: 4510</b></p>",
        "zh": "<p><b>方法:</b> \\(\\sum_{r=1}^n r=\\frac{n(n+1)}2,\\quad\\sum r^2=\\frac{n(n+1)(2n+1)}6,\\quad\\sum r^3=\\left(\\frac{n(n+1)}2\\right)^2\\)</p><p>幂和=4356，一次和=66，常数和=88；总和为 4510。</p><p><b>答案: 4510</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Converging series",
        "zh": "2. 收敛级数"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For uᵣ=2/((r+2)(r+3)), r≥1, find the first 4 terms.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>对 uᵣ=2/((r+2)(r+3))，r≥1，求前4项和。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\sum_{r=1}^n(a_r-a_{r+1})=a_1-a_{n+1},\\quad\\sum_{r=0}^{\\infty} aq^r=\\frac a{1-q}\\ (|q|<1)\\)</p><p>Partial fractions: 2(1/(r+2)−1/(r+3)). Sₙ=2/(3)−2/(n+3); limit=2/3. Hence 8/21.</p><p><b>Answer: 8/21</b></p>",
        "zh": "<p><b>方法:</b> \\(\\sum_{r=1}^n(a_r-a_{r+1})=a_1-a_{n+1},\\quad\\sum_{r=0}^{\\infty} aq^r=\\frac a{1-q}\\ (|q|<1)\\)</p><p>裂项得 2(1/(r+2)−1/(r+3))；Sₙ=2/(3)−2/(n+3)，极限=2/3，故为 8/21。</p><p><b>答案: 8/21</b></p>"
      }
    },
    {
      "title": {
        "en": "3. The summation formulae Σr, Σr², Σr³",
        "zh": "3. 自然数、平方及立方和公式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find Σ(r^2+2r+3) for r=1,…,7.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求 Σ(r^2+2r+3)，r=1,…,7。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\sum_{r=1}^n r=\\frac{n(n+1)}2,\\quad\\sum r^2=\\frac{n(n+1)(2n+1)}6,\\quad\\sum r^3=\\left(\\frac{n(n+1)}2\\right)^2\\)</p><p>Power sum=140; linear sum=28; constant sum=21. Total 140+2·28+21=217.</p><p><b>Answer: 217</b></p>",
        "zh": "<p><b>方法:</b> \\(\\sum_{r=1}^n r=\\frac{n(n+1)}2,\\quad\\sum r^2=\\frac{n(n+1)(2n+1)}6,\\quad\\sum r^3=\\left(\\frac{n(n+1)}2\\right)^2\\)</p><p>幂和=140，一次和=28，常数和=21；总和为 217。</p><p><b>答案: 217</b></p>"
      }
    }
  ],
  "references": []
};
