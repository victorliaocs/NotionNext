window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c03-review"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c04-t01). It is not this FP1 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c04-t01）视频，并非本节 FP1 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "End-of-chapter review exercise 3 · Explore 1",
        "zh": "第 3 章章末复习 · 探究 1"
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
    "en": "<h2>End-of-chapter review exercise 3</h2><h3>01 · Learning objectives</h3><ul><li>Explain and apply The summation formulae Σr, Σr², Σr³.</li><li>Explain and apply Converging series.</li></ul><h3>02 · Core concepts and derivation</h3><h4>3.1 The summation formulae Σr, Σr², Σr³</h4><p>Expand a summand into powers of r, then apply linearity and standard finite sum formulae. For a range m to n subtract the first m−1 terms.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\sum_{r=1}^n r=\\frac{n(n+1)}2,\\quad\\sum r^2=\\frac{n(n+1)(2n+1)}6,\\quad\\sum r^3=\\left(\\frac{n(n+1)}2\\right)^2\\)</div><h4>3.2 Converging series</h4><p>A series converges if its partial sums approach a finite limit. In a telescoping series, write a term as the difference of adjacent terms; most terms cancel. A geometric series converges for |q|&lt;1.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\sum_{r=1}^n(a_r-a_{r+1})=a_1-a_{n+1},\\quad\\sum_{r=0}^{\\infty} aq^r=\\frac a{1-q}\\ (|q|<1)\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Find Σ(r^2+1r+6) for r=1,…,9.</p><p>Power sum=285; linear sum=45; constant sum=54. Total 285+1·45+54=384.</p><p><b>Answer: 384</b></p><h4>Example 2</h4><p>Find the infinite geometric sum 1+1/6+1/36+⋯.</p><p>Common ratio=1/6, |q|&lt;1. Sum=1/(1−1/6)=6/5.</p><p><b>Answer: 6/5</b></p><h3>04 · Common errors</h3><ul><li>A constant summed n times becomes n times that constant.</li><li>Terms tending to zero alone do not guarantee convergence.</li></ul><h3>05 · Independent practice</h3><p>Try the two learning modes: interactive exploration and one-question-at-a-time mastery practice. Then complete the original exam-style questions without looking at the solutions. Source alignment: textbook contents only.</p>",
    "zh": "<h2>第 3 章章末复习</h2><h3>01 · 学习目标</h3><ul><li>理解并运用自然数、平方及立方和公式。</li><li>理解并运用收敛级数。</li></ul><h3>02 · 核心知识与推导思路</h3><h4>3.1 自然数、平方及立方和公式</h4><p>将通项展开成 r 的幂，利用求和线性性质与标准公式；从 m 到 n 的和减去前 m−1 项。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\sum_{r=1}^n r=\\frac{n(n+1)}2,\\quad\\sum r^2=\\frac{n(n+1)(2n+1)}6,\\quad\\sum r^3=\\left(\\frac{n(n+1)}2\\right)^2\\)</div><h4>3.2 收敛级数</h4><p>部分和趋于有限极限时级数收敛；裂项相消级数将通项写成相邻项之差；等比级数在 |q|&lt;1 时收敛。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\sum_{r=1}^n(a_r-a_{r+1})=a_1-a_{n+1},\\quad\\sum_{r=0}^{\\infty} aq^r=\\frac a{1-q}\\ (|q|<1)\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>求 Σ(r^2+1r+6)，r=1,…,9。</p><p>幂和=285，一次和=45，常数和=54；总和为 384。</p><p><b>答案: 384</b></p><h4>例题 2</h4><p>求无穷等比级数 1+1/6+1/36+⋯ 的和。</p><p>公比=1/6，绝对值小于 1；和=1/(1−1/6)=6/5。</p><p><b>答案: 6/5</b></p><h3>04 · 常见错误</h3><ul><li>常数求和 n 次得到 n 倍常数。</li><li>通项趋于零并不足以保证级数收敛。</li></ul><h3>05 · 自主练习</h3><p>先通过互动实验探究，再逐题完成错题循环测评。独立做完原创考试风格练习后再看解析。教材依据仅为所提供的目录。</p>"
  },
  "quiz": [
    {
      "id": "c03-review-q01",
      "question": {
        "en": "What is Σ from r=1 to n of 1?",
        "zh": "从 r=1 到 n 对 1 求和？"
      },
      "options": [
        {
          "en": "n",
          "zh": "n"
        },
        {
          "en": "1",
          "zh": "1"
        },
        {
          "en": "n²",
          "zh": "n²"
        },
        {
          "en": "0",
          "zh": "0"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Expand a summand into powers of r, then apply linearity and standard finite sum formulae. For a range m to n subtract the first m−1 terms. A constant summed n times becomes n times that constant.",
        "zh": "将通项展开成 r 的幂，利用求和线性性质与标准公式；从 m 到 n 的和减去前 m−1 项。 常数求和 n 次得到 n 倍常数。"
      }
    },
    {
      "id": "c03-review-q02",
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
          "en": "q=1",
          "zh": "q=1"
        },
        {
          "en": "|q|>1",
          "zh": "|q|>1"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "A series converges if its partial sums approach a finite limit. In a telescoping series, write a term as the difference of adjacent terms; most terms cancel. A geometric series converges for |q|<1. Terms tending to zero alone do not guarantee convergence.",
        "zh": "部分和趋于有限极限时级数收敛；裂项相消级数将通项写成相邻项之差；等比级数在 |q|<1 时收敛。 通项趋于零并不足以保证级数收敛。"
      }
    },
    {
      "id": "c03-review-q03",
      "question": {
        "en": "Find Σ(r^3+4r+7) for r=1,…,13.",
        "zh": "求 Σ(r^3+4r+7)，r=1,…,13。"
      },
      "options": [
        {
          "en": "8735",
          "zh": "8735"
        },
        {
          "en": "-8736",
          "zh": "-8736"
        },
        {
          "en": "8736",
          "zh": "8736"
        },
        {
          "en": "8737",
          "zh": "8737"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Power sum=8281; linear sum=91; constant sum=91. Total 8281+4·91+91=8736.",
        "zh": "幂和=8281，一次和=91，常数和=91；总和为 8736。"
      }
    },
    {
      "id": "c03-review-q04",
      "question": {
        "en": "For uᵣ=7/((r+4)(r+5)), r≥1, find the remainder after 11 terms.",
        "zh": "对 uᵣ=7/((r+4)(r+5))，r≥1，求前 11 项之后的余项。"
      },
      "options": [
        {
          "en": "23/16",
          "zh": "23/16"
        },
        {
          "en": "7/16",
          "zh": "7/16"
        },
        {
          "en": "-9/16",
          "zh": "-9/16"
        },
        {
          "en": "-7/16",
          "zh": "-7/16"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Partial fractions: 7(1/(r+4)−1/(r+5)). Sₙ=7/(5)−7/(n+5); limit=7/5. Hence 7/16.",
        "zh": "裂项得 7(1/(r+4)−1/(r+5))；Sₙ=7/(5)−7/(n+5)，极限=7/5，故为 7/16。"
      }
    },
    {
      "id": "c03-review-q05",
      "question": {
        "en": "Find Σ(r^1+4r+8) for r=1,…,14.",
        "zh": "求 Σ(r^1+4r+8)，r=1,…,14。"
      },
      "options": [
        {
          "en": "-637",
          "zh": "-637"
        },
        {
          "en": "636",
          "zh": "636"
        },
        {
          "en": "637",
          "zh": "637"
        },
        {
          "en": "638",
          "zh": "638"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Power sum=105; linear sum=105; constant sum=112. Total 105+4·105+112=637.",
        "zh": "幂和=105，一次和=105，常数和=112；总和为 637。"
      }
    },
    {
      "id": "c03-review-q06",
      "question": {
        "en": "For uᵣ=8/((r+4)(r+5)), r≥1, find the first 12 terms.",
        "zh": "对 uᵣ=8/((r+4)(r+5))，r≥1，求前12项和。"
      },
      "options": [
        {
          "en": "-96/85",
          "zh": "-96/85"
        },
        {
          "en": "181/85",
          "zh": "181/85"
        },
        {
          "en": "11/85",
          "zh": "11/85"
        },
        {
          "en": "96/85",
          "zh": "96/85"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Partial fractions: 8(1/(r+4)−1/(r+5)). Sₙ=8/(5)−8/(n+5); limit=8/5. Hence 96/85.",
        "zh": "裂项得 8(1/(r+4)−1/(r+5))；Sₙ=8/(5)−8/(n+5)，极限=8/5，故为 96/85。"
      }
    },
    {
      "id": "c03-review-q07",
      "question": {
        "en": "Find Σ(r^2+5r+2) for r=1,…,9.",
        "zh": "求 Σ(r^2+5r+2)，r=1,…,9。"
      },
      "options": [
        {
          "en": "-528",
          "zh": "-528"
        },
        {
          "en": "527",
          "zh": "527"
        },
        {
          "en": "529",
          "zh": "529"
        },
        {
          "en": "528",
          "zh": "528"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Power sum=285; linear sum=45; constant sum=18. Total 285+5·45+18=528.",
        "zh": "幂和=285，一次和=45，常数和=18；总和为 528。"
      }
    },
    {
      "id": "c03-review-q08",
      "question": {
        "en": "For uᵣ=2/((r+5)(r+6)), r≥1, find the infinite sum.",
        "zh": "对 uᵣ=2/((r+5)(r+6))，r≥1，求无穷和。"
      },
      "options": [
        {
          "en": "1/3",
          "zh": "1/3"
        },
        {
          "en": "4/3",
          "zh": "4/3"
        },
        {
          "en": "-1/3",
          "zh": "-1/3"
        },
        {
          "en": "-2/3",
          "zh": "-2/3"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Partial fractions: 2(1/(r+5)−1/(r+6)). Sₙ=2/(6)−2/(n+6); limit=1/3. Hence 1/3.",
        "zh": "裂项得 2(1/(r+5)−1/(r+6))；Sₙ=2/(6)−2/(n+6)，极限=1/3，故为 1/3。"
      }
    },
    {
      "id": "c03-review-q09",
      "question": {
        "en": "Find Σ(r^3+5r+3) for r=1,…,10.",
        "zh": "求 Σ(r^3+5r+3)，r=1,…,10。"
      },
      "options": [
        {
          "en": "3329",
          "zh": "3329"
        },
        {
          "en": "-3330",
          "zh": "-3330"
        },
        {
          "en": "3330",
          "zh": "3330"
        },
        {
          "en": "3331",
          "zh": "3331"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Power sum=3025; linear sum=55; constant sum=30. Total 3025+5·55+30=3330.",
        "zh": "幂和=3025，一次和=55，常数和=30；总和为 3330。"
      }
    },
    {
      "id": "c03-review-q10",
      "question": {
        "en": "Find the infinite geometric sum 5+5/3+5/9+⋯.",
        "zh": "求无穷等比级数 5+5/3+5/9+⋯ 的和。"
      },
      "options": [
        {
          "en": "17/2",
          "zh": "17/2"
        },
        {
          "en": "-15/2",
          "zh": "-15/2"
        },
        {
          "en": "15/2",
          "zh": "15/2"
        },
        {
          "en": "13/2",
          "zh": "13/2"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Common ratio=1/3, |q|<1. Sum=5/(1−1/3)=15/2.",
        "zh": "公比=1/3，绝对值小于 1；和=5/(1−1/3)=15/2。"
      }
    },
    {
      "id": "c03-review-q11",
      "question": {
        "en": "Find Σ(r^1+5r+4) for r=1,…,11.",
        "zh": "求 Σ(r^1+5r+4)，r=1,…,11。"
      },
      "options": [
        {
          "en": "439",
          "zh": "439"
        },
        {
          "en": "441",
          "zh": "441"
        },
        {
          "en": "-440",
          "zh": "-440"
        },
        {
          "en": "440",
          "zh": "440"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Power sum=66; linear sum=66; constant sum=44. Total 66+5·66+44=440.",
        "zh": "幂和=66，一次和=66，常数和=44；总和为 440。"
      }
    },
    {
      "id": "c03-review-q12",
      "question": {
        "en": "For uᵣ=4/((r+5)(r+6)), r≥1, find the first 9 terms.",
        "zh": "对 uᵣ=4/((r+5)(r+6))，r≥1，求前9项和。"
      },
      "options": [
        {
          "en": "2/5",
          "zh": "2/5"
        },
        {
          "en": "-2/5",
          "zh": "-2/5"
        },
        {
          "en": "7/5",
          "zh": "7/5"
        },
        {
          "en": "-3/5",
          "zh": "-3/5"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Partial fractions: 4(1/(r+5)−1/(r+6)). Sₙ=4/(6)−4/(n+6); limit=2/3. Hence 2/5.",
        "zh": "裂项得 4(1/(r+5)−1/(r+6))；Sₙ=4/(6)−4/(n+6)，极限=2/3，故为 2/5。"
      }
    },
    {
      "id": "c03-review-q13",
      "question": {
        "en": "Find Σ(r^2+5r+5) for r=1,…,12.",
        "zh": "求 Σ(r^2+5r+5)，r=1,…,12。"
      },
      "options": [
        {
          "en": "1101",
          "zh": "1101"
        },
        {
          "en": "1100",
          "zh": "1100"
        },
        {
          "en": "-1100",
          "zh": "-1100"
        },
        {
          "en": "1099",
          "zh": "1099"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Power sum=650; linear sum=78; constant sum=60. Total 650+5·78+60=1100.",
        "zh": "幂和=650，一次和=78，常数和=60；总和为 1100。"
      }
    },
    {
      "id": "c03-review-q14",
      "question": {
        "en": "For uᵣ=5/((r+5)(r+6)), r≥1, find the infinite sum.",
        "zh": "对 uᵣ=5/((r+5)(r+6))，r≥1，求无穷和。"
      },
      "options": [
        {
          "en": "-5/6",
          "zh": "-5/6"
        },
        {
          "en": "5/6",
          "zh": "5/6"
        },
        {
          "en": "-1/6",
          "zh": "-1/6"
        },
        {
          "en": "11/6",
          "zh": "11/6"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Partial fractions: 5(1/(r+5)−1/(r+6)). Sₙ=5/(6)−5/(n+6); limit=5/6. Hence 5/6.",
        "zh": "裂项得 5(1/(r+5)−1/(r+6))；Sₙ=5/(6)−5/(n+6)，极限=5/6，故为 5/6。"
      }
    },
    {
      "id": "c03-review-q15",
      "question": {
        "en": "Find Σ(r^3+5r+6) for r=1,…,13.",
        "zh": "求 Σ(r^3+5r+6)，r=1,…,13。"
      },
      "options": [
        {
          "en": "8813",
          "zh": "8813"
        },
        {
          "en": "8814",
          "zh": "8814"
        },
        {
          "en": "8815",
          "zh": "8815"
        },
        {
          "en": "-8814",
          "zh": "-8814"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Power sum=8281; linear sum=91; constant sum=78. Total 8281+5·91+78=8814.",
        "zh": "幂和=8281，一次和=91，常数和=78；总和为 8814。"
      }
    },
    {
      "id": "c03-review-q16",
      "question": {
        "en": "For uᵣ=6/((r+5)(r+6)), r≥1, find the remainder after 11 terms.",
        "zh": "对 uᵣ=6/((r+5)(r+6))，r≥1，求前 11 项之后的余项。"
      },
      "options": [
        {
          "en": "-11/17",
          "zh": "-11/17"
        },
        {
          "en": "23/17",
          "zh": "23/17"
        },
        {
          "en": "-6/17",
          "zh": "-6/17"
        },
        {
          "en": "6/17",
          "zh": "6/17"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Partial fractions: 6(1/(r+5)−1/(r+6)). Sₙ=6/(6)−6/(n+6); limit=1. Hence 6/17.",
        "zh": "裂项得 6(1/(r+5)−1/(r+6))；Sₙ=6/(6)−6/(n+6)，极限=1，故为 6/17。"
      }
    },
    {
      "id": "c03-review-q17",
      "question": {
        "en": "Find Σ(r^1+5r+7) for r=1,…,14.",
        "zh": "求 Σ(r^1+5r+7)，r=1,…,14。"
      },
      "options": [
        {
          "en": "728",
          "zh": "728"
        },
        {
          "en": "-728",
          "zh": "-728"
        },
        {
          "en": "729",
          "zh": "729"
        },
        {
          "en": "727",
          "zh": "727"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Power sum=105; linear sum=105; constant sum=98. Total 105+5·105+98=728.",
        "zh": "幂和=105，一次和=105，常数和=98；总和为 728。"
      }
    },
    {
      "id": "c03-review-q18",
      "question": {
        "en": "For uᵣ=7/((r+5)(r+6)), r≥1, find the first 12 terms.",
        "zh": "对 uᵣ=7/((r+5)(r+6))，r≥1，求前12项和。"
      },
      "options": [
        {
          "en": "7/9",
          "zh": "7/9"
        },
        {
          "en": "16/9",
          "zh": "16/9"
        },
        {
          "en": "-7/9",
          "zh": "-7/9"
        },
        {
          "en": "-2/9",
          "zh": "-2/9"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Partial fractions: 7(1/(r+5)−1/(r+6)). Sₙ=7/(6)−7/(n+6); limit=7/6. Hence 7/9.",
        "zh": "裂项得 7(1/(r+5)−1/(r+6))；Sₙ=7/(6)−7/(n+6)，极限=7/6，故为 7/9。"
      }
    },
    {
      "id": "c03-review-q19",
      "question": {
        "en": "Find Σ(r^2+5r+8) for r=1,…,15.",
        "zh": "求 Σ(r^2+5r+8)，r=1,…,15。"
      },
      "options": [
        {
          "en": "1959",
          "zh": "1959"
        },
        {
          "en": "-1960",
          "zh": "-1960"
        },
        {
          "en": "1960",
          "zh": "1960"
        },
        {
          "en": "1961",
          "zh": "1961"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Power sum=1240; linear sum=120; constant sum=120. Total 1240+5·120+120=1960.",
        "zh": "幂和=1240，一次和=120，常数和=120；总和为 1960。"
      }
    },
    {
      "id": "c03-review-q20",
      "question": {
        "en": "Find the infinite geometric sum 5+5/8+5/64+⋯.",
        "zh": "求无穷等比级数 5+5/8+5/64+⋯ 的和。"
      },
      "options": [
        {
          "en": "-40/7",
          "zh": "-40/7"
        },
        {
          "en": "47/7",
          "zh": "47/7"
        },
        {
          "en": "33/7",
          "zh": "33/7"
        },
        {
          "en": "40/7",
          "zh": "40/7"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Common ratio=1/8, |q|<1. Sum=5/(1−1/8)=40/7.",
        "zh": "公比=1/8，绝对值小于 1；和=5/(1−1/8)=40/7。"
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
        "en": "<p>Find Σ(r^1+3r+4) for r=1,…,9.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求 Σ(r^1+3r+4)，r=1,…,9。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\sum_{r=1}^n r=\\frac{n(n+1)}2,\\quad\\sum r^2=\\frac{n(n+1)(2n+1)}6,\\quad\\sum r^3=\\left(\\frac{n(n+1)}2\\right)^2\\)</p><p>Power sum=45; linear sum=45; constant sum=36. Total 45+3·45+36=216.</p><p><b>Answer: 216</b></p>",
        "zh": "<p><b>方法:</b> \\(\\sum_{r=1}^n r=\\frac{n(n+1)}2,\\quad\\sum r^2=\\frac{n(n+1)(2n+1)}6,\\quad\\sum r^3=\\left(\\frac{n(n+1)}2\\right)^2\\)</p><p>幂和=45，一次和=45，常数和=36；总和为 216。</p><p><b>答案: 216</b></p>"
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
        "en": "<p>For uᵣ=5/((r+3)(r+4)), r≥1, find the infinite sum.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>对 uᵣ=5/((r+3)(r+4))，r≥1，求无穷和。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\sum_{r=1}^n(a_r-a_{r+1})=a_1-a_{n+1},\\quad\\sum_{r=0}^{\\infty} aq^r=\\frac a{1-q}\\ (|q|<1)\\)</p><p>Partial fractions: 5(1/(r+3)−1/(r+4)). Sₙ=5/(4)−5/(n+4); limit=5/4. Hence 5/4.</p><p><b>Answer: 5/4</b></p>",
        "zh": "<p><b>方法:</b> \\(\\sum_{r=1}^n(a_r-a_{r+1})=a_1-a_{n+1},\\quad\\sum_{r=0}^{\\infty} aq^r=\\frac a{1-q}\\ (|q|<1)\\)</p><p>裂项得 5(1/(r+3)−1/(r+4))；Sₙ=5/(4)−5/(n+4)，极限=5/4，故为 5/4。</p><p><b>答案: 5/4</b></p>"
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
        "en": "<p>Find Σ(r^3+3r+6) for r=1,…,11.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求 Σ(r^3+3r+6)，r=1,…,11。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\sum_{r=1}^n r=\\frac{n(n+1)}2,\\quad\\sum r^2=\\frac{n(n+1)(2n+1)}6,\\quad\\sum r^3=\\left(\\frac{n(n+1)}2\\right)^2\\)</p><p>Power sum=4356; linear sum=66; constant sum=66. Total 4356+3·66+66=4620.</p><p><b>Answer: 4620</b></p>",
        "zh": "<p><b>方法:</b> \\(\\sum_{r=1}^n r=\\frac{n(n+1)}2,\\quad\\sum r^2=\\frac{n(n+1)(2n+1)}6,\\quad\\sum r^3=\\left(\\frac{n(n+1)}2\\right)^2\\)</p><p>幂和=4356，一次和=66，常数和=66；总和为 4620。</p><p><b>答案: 4620</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Converging series",
        "zh": "4. 收敛级数"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find the infinite geometric sum 3+3/7+3/49+⋯.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求无穷等比级数 3+3/7+3/49+⋯ 的和。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\sum_{r=1}^n(a_r-a_{r+1})=a_1-a_{n+1},\\quad\\sum_{r=0}^{\\infty} aq^r=\\frac a{1-q}\\ (|q|<1)\\)</p><p>Common ratio=1/7, |q|&lt;1. Sum=3/(1−1/7)=7/2.</p><p><b>Answer: 7/2</b></p>",
        "zh": "<p><b>方法:</b> \\(\\sum_{r=1}^n(a_r-a_{r+1})=a_1-a_{n+1},\\quad\\sum_{r=0}^{\\infty} aq^r=\\frac a{1-q}\\ (|q|<1)\\)</p><p>公比=1/7，绝对值小于 1；和=3/(1−1/7)=7/2。</p><p><b>答案: 7/2</b></p>"
      }
    },
    {
      "title": {
        "en": "5. The summation formulae Σr, Σr², Σr³",
        "zh": "5. 自然数、平方及立方和公式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find Σ(r^2+3r+8) for r=1,…,13.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求 Σ(r^2+3r+8)，r=1,…,13。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\sum_{r=1}^n r=\\frac{n(n+1)}2,\\quad\\sum r^2=\\frac{n(n+1)(2n+1)}6,\\quad\\sum r^3=\\left(\\frac{n(n+1)}2\\right)^2\\)</p><p>Power sum=819; linear sum=91; constant sum=104. Total 819+3·91+104=1196.</p><p><b>Answer: 1196</b></p>",
        "zh": "<p><b>方法:</b> \\(\\sum_{r=1}^n r=\\frac{n(n+1)}2,\\quad\\sum r^2=\\frac{n(n+1)(2n+1)}6,\\quad\\sum r^3=\\left(\\frac{n(n+1)}2\\right)^2\\)</p><p>幂和=819，一次和=91，常数和=104；总和为 1196。</p><p><b>答案: 1196</b></p>"
      }
    },
    {
      "title": {
        "en": "6. Converging series",
        "zh": "6. 收敛级数"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For uᵣ=2/((r+4)(r+5)), r≥1, find the remainder after 6 terms.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>对 uᵣ=2/((r+4)(r+5))，r≥1，求前 6 项之后的余项。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\sum_{r=1}^n(a_r-a_{r+1})=a_1-a_{n+1},\\quad\\sum_{r=0}^{\\infty} aq^r=\\frac a{1-q}\\ (|q|<1)\\)</p><p>Partial fractions: 2(1/(r+4)−1/(r+5)). Sₙ=2/(5)−2/(n+5); limit=2/5. Hence 2/11.</p><p><b>Answer: 2/11</b></p>",
        "zh": "<p><b>方法:</b> \\(\\sum_{r=1}^n(a_r-a_{r+1})=a_1-a_{n+1},\\quad\\sum_{r=0}^{\\infty} aq^r=\\frac a{1-q}\\ (|q|<1)\\)</p><p>裂项得 2(1/(r+4)−1/(r+5))；Sₙ=2/(5)−2/(n+5)，极限=2/5，故为 2/11。</p><p><b>答案: 2/11</b></p>"
      }
    }
  ],
  "references": []
};
