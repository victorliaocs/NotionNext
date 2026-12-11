window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c03-t02"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c04-review). It is not this FP1 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c04-review）视频，并非本节 FP1 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Converging series · Explore 1",
        "zh": "收敛级数 · 探究 1"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Eight adjustable scenarios with mathematical visualisation and worked reasoning.",
        "zh": "八组可切换参数情境，配数学图形及计算推理。"
      }
    },
    {
      "title": {
        "en": "Converging series · Explore 2",
        "zh": "收敛级数 · 探究 2"
      },
      "src": "lab02.html",
      "embed": true,
      "description": {
        "en": "Eight adjustable scenarios with mathematical visualisation and worked reasoning.",
        "zh": "八组可切换参数情境，配数学图形及计算推理。"
      }
    }
  ],
  "notes": {
    "en": "<h2>Converging series</h2><h3>01 · Learning objectives</h3><ul><li>Explain and apply Converging series.</li></ul><h3>02 · Core concepts and derivation</h3><h4>3.2 Converging series</h4><p>A series converges if its partial sums approach a finite limit. In a telescoping series, write a term as the difference of adjacent terms; most terms cancel. A geometric series converges for |q|&lt;1.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\sum_{r=1}^n(a_r-a_{r+1})=a_1-a_{n+1},\\quad\\sum_{r=0}^{\\infty} aq^r=\\frac a{1-q}\\ (|q|<1)\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>For uᵣ=2/((r+1)(r+2)), r≥1, find the first 3 terms.</p><p>Partial fractions: 2(1/(r+1)−1/(r+2)). Sₙ=2/(2)−2/(n+2); limit=1. Hence 3/5.</p><p><b>Answer: 3/5</b></p><h4>Example 2</h4><p>For uᵣ=3/((r+1)(r+2)), r≥1, find the infinite sum.</p><p>Partial fractions: 3(1/(r+1)−1/(r+2)). Sₙ=3/(2)−3/(n+2); limit=3/2. Hence 3/2.</p><p><b>Answer: 3/2</b></p><h4>Example 3</h4><p>For uᵣ=4/((r+1)(r+2)), r≥1, find the remainder after 5 terms.</p><p>Partial fractions: 4(1/(r+1)−1/(r+2)). Sₙ=4/(2)−4/(n+2); limit=2. Hence 4/7.</p><p><b>Answer: 4/7</b></p><h4>Example 4</h4><p>Find the infinite geometric sum 1+1/6+1/36+⋯.</p><p>Common ratio=1/6, |q|&lt;1. Sum=1/(1−1/6)=6/5.</p><p><b>Answer: 6/5</b></p><h3>04 · Common errors</h3><ul><li>Terms tending to zero alone do not guarantee convergence.</li></ul><h3>05 · Independent practice</h3><p>Try the two learning modes: interactive exploration and one-question-at-a-time mastery practice. Then complete the original exam-style questions without looking at the solutions. Source alignment: textbook contents only.</p>",
    "zh": "<h2>收敛级数</h2><h3>01 · 学习目标</h3><ul><li>理解并运用收敛级数。</li></ul><h3>02 · 核心知识与推导思路</h3><h4>3.2 收敛级数</h4><p>部分和趋于有限极限时级数收敛；裂项相消级数将通项写成相邻项之差；等比级数在 |q|&lt;1 时收敛。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\sum_{r=1}^n(a_r-a_{r+1})=a_1-a_{n+1},\\quad\\sum_{r=0}^{\\infty} aq^r=\\frac a{1-q}\\ (|q|<1)\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>对 uᵣ=2/((r+1)(r+2))，r≥1，求前3项和。</p><p>裂项得 2(1/(r+1)−1/(r+2))；Sₙ=2/(2)−2/(n+2)，极限=1，故为 3/5。</p><p><b>答案: 3/5</b></p><h4>例题 2</h4><p>对 uᵣ=3/((r+1)(r+2))，r≥1，求无穷和。</p><p>裂项得 3(1/(r+1)−1/(r+2))；Sₙ=3/(2)−3/(n+2)，极限=3/2，故为 3/2。</p><p><b>答案: 3/2</b></p><h4>例题 3</h4><p>对 uᵣ=4/((r+1)(r+2))，r≥1，求前 5 项之后的余项。</p><p>裂项得 4(1/(r+1)−1/(r+2))；Sₙ=4/(2)−4/(n+2)，极限=2，故为 4/7。</p><p><b>答案: 4/7</b></p><h4>例题 4</h4><p>求无穷等比级数 1+1/6+1/36+⋯ 的和。</p><p>公比=1/6，绝对值小于 1；和=1/(1−1/6)=6/5。</p><p><b>答案: 6/5</b></p><h3>04 · 常见错误</h3><ul><li>通项趋于零并不足以保证级数收敛。</li></ul><h3>05 · 自主练习</h3><p>先通过互动实验探究，再逐题完成错题循环测评。独立做完原创考试风格练习后再看解析。教材依据仅为所提供的目录。</p>"
  },
  "quiz": [
    {
      "id": "c03-t02-q01",
      "question": {
        "en": "Which is sufficient for a geometric series to converge?",
        "zh": "等比级数的收敛条件？"
      },
      "options": [
        {
          "en": "q>1",
          "zh": "q>1"
        },
        {
          "en": "|q|<1",
          "zh": "|q|<1"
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
      "correct": 1,
      "explanation": {
        "en": "A series converges if its partial sums approach a finite limit. In a telescoping series, write a term as the difference of adjacent terms; most terms cancel. A geometric series converges for |q|<1. Terms tending to zero alone do not guarantee convergence.",
        "zh": "部分和趋于有限极限时级数收敛；裂项相消级数将通项写成相邻项之差；等比级数在 |q|<1 时收敛。 通项趋于零并不足以保证级数收敛。"
      }
    },
    {
      "id": "c03-t02-q02",
      "question": {
        "en": "For uᵣ=8/((r+1)(r+2)), r≥1, find the first 9 terms.",
        "zh": "对 uᵣ=8/((r+1)(r+2))，r≥1，求前9项和。"
      },
      "options": [
        {
          "en": "47/11",
          "zh": "47/11"
        },
        {
          "en": "-36/11",
          "zh": "-36/11"
        },
        {
          "en": "25/11",
          "zh": "25/11"
        },
        {
          "en": "36/11",
          "zh": "36/11"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Partial fractions: 8(1/(r+1)−1/(r+2)). Sₙ=8/(2)−8/(n+2); limit=4. Hence 36/11.",
        "zh": "裂项得 8(1/(r+1)−1/(r+2))；Sₙ=8/(2)−8/(n+2)，极限=4，故为 36/11。"
      }
    },
    {
      "id": "c03-t02-q03",
      "question": {
        "en": "For uᵣ=2/((r+2)(r+3)), r≥1, find the infinite sum.",
        "zh": "对 uᵣ=2/((r+2)(r+3))，r≥1，求无穷和。"
      },
      "options": [
        {
          "en": "-2/3",
          "zh": "-2/3"
        },
        {
          "en": "-1/3",
          "zh": "-1/3"
        },
        {
          "en": "2/3",
          "zh": "2/3"
        },
        {
          "en": "5/3",
          "zh": "5/3"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Partial fractions: 2(1/(r+2)−1/(r+3)). Sₙ=2/(3)−2/(n+3); limit=2/3. Hence 2/3.",
        "zh": "裂项得 2(1/(r+2)−1/(r+3))；Sₙ=2/(3)−2/(n+3)，极限=2/3，故为 2/3。"
      }
    },
    {
      "id": "c03-t02-q04",
      "question": {
        "en": "For uᵣ=3/((r+2)(r+3)), r≥1, find the remainder after 5 terms.",
        "zh": "对 uᵣ=3/((r+2)(r+3))，r≥1，求前 5 项之后的余项。"
      },
      "options": [
        {
          "en": "3/8",
          "zh": "3/8"
        },
        {
          "en": "-5/8",
          "zh": "-5/8"
        },
        {
          "en": "11/8",
          "zh": "11/8"
        },
        {
          "en": "-3/8",
          "zh": "-3/8"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Partial fractions: 3(1/(r+2)−1/(r+3)). Sₙ=3/(3)−3/(n+3); limit=1. Hence 3/8.",
        "zh": "裂项得 3(1/(r+2)−1/(r+3))；Sₙ=3/(3)−3/(n+3)，极限=1，故为 3/8。"
      }
    },
    {
      "id": "c03-t02-q05",
      "question": {
        "en": "Find the infinite geometric sum 2+2/4+2/16+⋯.",
        "zh": "求无穷等比级数 2+2/4+2/16+⋯ 的和。"
      },
      "options": [
        {
          "en": "5/3",
          "zh": "5/3"
        },
        {
          "en": "-8/3",
          "zh": "-8/3"
        },
        {
          "en": "11/3",
          "zh": "11/3"
        },
        {
          "en": "8/3",
          "zh": "8/3"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Common ratio=1/4, |q|<1. Sum=2/(1−1/4)=8/3.",
        "zh": "公比=1/4，绝对值小于 1；和=2/(1−1/4)=8/3。"
      }
    },
    {
      "id": "c03-t02-q06",
      "question": {
        "en": "For uᵣ=5/((r+2)(r+3)), r≥1, find the infinite sum.",
        "zh": "对 uᵣ=5/((r+2)(r+3))，r≥1，求无穷和。"
      },
      "options": [
        {
          "en": "-5/3",
          "zh": "-5/3"
        },
        {
          "en": "2/3",
          "zh": "2/3"
        },
        {
          "en": "5/3",
          "zh": "5/3"
        },
        {
          "en": "8/3",
          "zh": "8/3"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Partial fractions: 5(1/(r+2)−1/(r+3)). Sₙ=5/(3)−5/(n+3); limit=5/3. Hence 5/3.",
        "zh": "裂项得 5(1/(r+2)−1/(r+3))；Sₙ=5/(3)−5/(n+3)，极限=5/3，故为 5/3。"
      }
    },
    {
      "id": "c03-t02-q07",
      "question": {
        "en": "For uᵣ=6/((r+2)(r+3)), r≥1, find the remainder after 8 terms.",
        "zh": "对 uᵣ=6/((r+2)(r+3))，r≥1，求前 8 项之后的余项。"
      },
      "options": [
        {
          "en": "-5/11",
          "zh": "-5/11"
        },
        {
          "en": "-6/11",
          "zh": "-6/11"
        },
        {
          "en": "6/11",
          "zh": "6/11"
        },
        {
          "en": "17/11",
          "zh": "17/11"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Partial fractions: 6(1/(r+2)−1/(r+3)). Sₙ=6/(3)−6/(n+3); limit=2. Hence 6/11.",
        "zh": "裂项得 6(1/(r+2)−1/(r+3))；Sₙ=6/(3)−6/(n+3)，极限=2，故为 6/11。"
      }
    },
    {
      "id": "c03-t02-q08",
      "question": {
        "en": "For uᵣ=7/((r+2)(r+3)), r≥1, find the first 9 terms.",
        "zh": "对 uᵣ=7/((r+2)(r+3))，r≥1，求前9项和。"
      },
      "options": [
        {
          "en": "-7/4",
          "zh": "-7/4"
        },
        {
          "en": "3/4",
          "zh": "3/4"
        },
        {
          "en": "7/4",
          "zh": "7/4"
        },
        {
          "en": "11/4",
          "zh": "11/4"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Partial fractions: 7(1/(r+2)−1/(r+3)). Sₙ=7/(3)−7/(n+3); limit=7/3. Hence 7/4.",
        "zh": "裂项得 7(1/(r+2)−1/(r+3))；Sₙ=7/(3)−7/(n+3)，极限=7/3，故为 7/4。"
      }
    },
    {
      "id": "c03-t02-q09",
      "question": {
        "en": "For uᵣ=8/((r+2)(r+3)), r≥1, find the infinite sum.",
        "zh": "对 uᵣ=8/((r+2)(r+3))，r≥1，求无穷和。"
      },
      "options": [
        {
          "en": "-8/3",
          "zh": "-8/3"
        },
        {
          "en": "8/3",
          "zh": "8/3"
        },
        {
          "en": "11/3",
          "zh": "11/3"
        },
        {
          "en": "5/3",
          "zh": "5/3"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Partial fractions: 8(1/(r+2)−1/(r+3)). Sₙ=8/(3)−8/(n+3); limit=8/3. Hence 8/3.",
        "zh": "裂项得 8(1/(r+2)−1/(r+3))；Sₙ=8/(3)−8/(n+3)，极限=8/3，故为 8/3。"
      }
    },
    {
      "id": "c03-t02-q10",
      "question": {
        "en": "Find the infinite geometric sum 3+3/2+3/4+⋯.",
        "zh": "求无穷等比级数 3+3/2+3/4+⋯ 的和。"
      },
      "options": [
        {
          "en": "5",
          "zh": "5"
        },
        {
          "en": "7",
          "zh": "7"
        },
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "-6",
          "zh": "-6"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Common ratio=1/2, |q|<1. Sum=3/(1−1/2)=6.",
        "zh": "公比=1/2，绝对值小于 1；和=3/(1−1/2)=6。"
      }
    },
    {
      "id": "c03-t02-q11",
      "question": {
        "en": "For uᵣ=3/((r+3)(r+4)), r≥1, find the first 6 terms.",
        "zh": "对 uᵣ=3/((r+3)(r+4))，r≥1，求前6项和。"
      },
      "options": [
        {
          "en": "-11/20",
          "zh": "-11/20"
        },
        {
          "en": "-9/20",
          "zh": "-9/20"
        },
        {
          "en": "9/20",
          "zh": "9/20"
        },
        {
          "en": "29/20",
          "zh": "29/20"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Partial fractions: 3(1/(r+3)−1/(r+4)). Sₙ=3/(4)−3/(n+4); limit=3/4. Hence 9/20.",
        "zh": "裂项得 3(1/(r+3)−1/(r+4))；Sₙ=3/(4)−3/(n+4)，极限=3/4，故为 9/20。"
      }
    },
    {
      "id": "c03-t02-q12",
      "question": {
        "en": "For uᵣ=4/((r+3)(r+4)), r≥1, find the infinite sum.",
        "zh": "对 uᵣ=4/((r+3)(r+4))，r≥1，求无穷和。"
      },
      "options": [
        {
          "en": "2",
          "zh": "2"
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
          "en": "1",
          "zh": "1"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Partial fractions: 4(1/(r+3)−1/(r+4)). Sₙ=4/(4)−4/(n+4); limit=1. Hence 1.",
        "zh": "裂项得 4(1/(r+3)−1/(r+4))；Sₙ=4/(4)−4/(n+4)，极限=1，故为 1。"
      }
    },
    {
      "id": "c03-t02-q13",
      "question": {
        "en": "For uᵣ=5/((r+3)(r+4)), r≥1, find the remainder after 8 terms.",
        "zh": "对 uᵣ=5/((r+3)(r+4))，r≥1，求前 8 项之后的余项。"
      },
      "options": [
        {
          "en": "-7/12",
          "zh": "-7/12"
        },
        {
          "en": "17/12",
          "zh": "17/12"
        },
        {
          "en": "5/12",
          "zh": "5/12"
        },
        {
          "en": "-5/12",
          "zh": "-5/12"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Partial fractions: 5(1/(r+3)−1/(r+4)). Sₙ=5/(4)−5/(n+4); limit=5/4. Hence 5/12.",
        "zh": "裂项得 5(1/(r+3)−1/(r+4))；Sₙ=5/(4)−5/(n+4)，极限=5/4，故为 5/12。"
      }
    },
    {
      "id": "c03-t02-q14",
      "question": {
        "en": "For uᵣ=6/((r+3)(r+4)), r≥1, find the first 9 terms.",
        "zh": "对 uᵣ=6/((r+3)(r+4))，r≥1，求前9项和。"
      },
      "options": [
        {
          "en": "53/26",
          "zh": "53/26"
        },
        {
          "en": "-27/26",
          "zh": "-27/26"
        },
        {
          "en": "27/26",
          "zh": "27/26"
        },
        {
          "en": "1/26",
          "zh": "1/26"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Partial fractions: 6(1/(r+3)−1/(r+4)). Sₙ=6/(4)−6/(n+4); limit=3/2. Hence 27/26.",
        "zh": "裂项得 6(1/(r+3)−1/(r+4))；Sₙ=6/(4)−6/(n+4)，极限=3/2，故为 27/26。"
      }
    },
    {
      "id": "c03-t02-q15",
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
          "en": "7/2",
          "zh": "7/2"
        },
        {
          "en": "5/2",
          "zh": "5/2"
        },
        {
          "en": "-7/2",
          "zh": "-7/2"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Common ratio=1/7, |q|<1. Sum=3/(1−1/7)=7/2.",
        "zh": "公比=1/7，绝对值小于 1；和=3/(1−1/7)=7/2。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Converging series",
        "zh": "1. 收敛级数"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For uᵣ=5/((r+5)(r+6)), r≥1, find the infinite sum.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>对 uᵣ=5/((r+5)(r+6))，r≥1，求无穷和。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\sum_{r=1}^n(a_r-a_{r+1})=a_1-a_{n+1},\\quad\\sum_{r=0}^{\\infty} aq^r=\\frac a{1-q}\\ (|q|<1)\\)</p><p>Partial fractions: 5(1/(r+5)−1/(r+6)). Sₙ=5/(6)−5/(n+6); limit=5/6. Hence 5/6.</p><p><b>Answer: 5/6</b></p>",
        "zh": "<p><b>方法:</b> \\(\\sum_{r=1}^n(a_r-a_{r+1})=a_1-a_{n+1},\\quad\\sum_{r=0}^{\\infty} aq^r=\\frac a{1-q}\\ (|q|<1)\\)</p><p>裂项得 5(1/(r+5)−1/(r+6))；Sₙ=5/(6)−5/(n+6)，极限=5/6，故为 5/6。</p><p><b>答案: 5/6</b></p>"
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
        "en": "<p>For uᵣ=6/((r+5)(r+6)), r≥1, find the remainder after 11 terms.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>对 uᵣ=6/((r+5)(r+6))，r≥1，求前 11 项之后的余项。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\sum_{r=1}^n(a_r-a_{r+1})=a_1-a_{n+1},\\quad\\sum_{r=0}^{\\infty} aq^r=\\frac a{1-q}\\ (|q|<1)\\)</p><p>Partial fractions: 6(1/(r+5)−1/(r+6)). Sₙ=6/(6)−6/(n+6); limit=1. Hence 6/17.</p><p><b>Answer: 6/17</b></p>",
        "zh": "<p><b>方法:</b> \\(\\sum_{r=1}^n(a_r-a_{r+1})=a_1-a_{n+1},\\quad\\sum_{r=0}^{\\infty} aq^r=\\frac a{1-q}\\ (|q|<1)\\)</p><p>裂项得 6(1/(r+5)−1/(r+6))；Sₙ=6/(6)−6/(n+6)，极限=1，故为 6/17。</p><p><b>答案: 6/17</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Converging series",
        "zh": "3. 收敛级数"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For uᵣ=7/((r+5)(r+6)), r≥1, find the first 12 terms.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>对 uᵣ=7/((r+5)(r+6))，r≥1，求前12项和。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\sum_{r=1}^n(a_r-a_{r+1})=a_1-a_{n+1},\\quad\\sum_{r=0}^{\\infty} aq^r=\\frac a{1-q}\\ (|q|<1)\\)</p><p>Partial fractions: 7(1/(r+5)−1/(r+6)). Sₙ=7/(6)−7/(n+6); limit=7/6. Hence 7/9.</p><p><b>Answer: 7/9</b></p>",
        "zh": "<p><b>方法:</b> \\(\\sum_{r=1}^n(a_r-a_{r+1})=a_1-a_{n+1},\\quad\\sum_{r=0}^{\\infty} aq^r=\\frac a{1-q}\\ (|q|<1)\\)</p><p>裂项得 7(1/(r+5)−1/(r+6))；Sₙ=7/(6)−7/(n+6)，极限=7/6，故为 7/9。</p><p><b>答案: 7/9</b></p>"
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
        "en": "<p>Find the infinite geometric sum 5+5/8+5/64+⋯.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求无穷等比级数 5+5/8+5/64+⋯ 的和。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\sum_{r=1}^n(a_r-a_{r+1})=a_1-a_{n+1},\\quad\\sum_{r=0}^{\\infty} aq^r=\\frac a{1-q}\\ (|q|<1)\\)</p><p>Common ratio=1/8, |q|&lt;1. Sum=5/(1−1/8)=40/7.</p><p><b>Answer: 40/7</b></p>",
        "zh": "<p><b>方法:</b> \\(\\sum_{r=1}^n(a_r-a_{r+1})=a_1-a_{n+1},\\quad\\sum_{r=0}^{\\infty} aq^r=\\frac a{1-q}\\ (|q|<1)\\)</p><p>公比=1/8，绝对值小于 1；和=5/(1−1/8)=40/7。</p><p><b>答案: 40/7</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Converging series",
        "zh": "5. 收敛级数"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For uᵣ=2/((r+1)(r+2)), r≥1, find the remainder after 3 terms.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>对 uᵣ=2/((r+1)(r+2))，r≥1，求前 3 项之后的余项。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\sum_{r=1}^n(a_r-a_{r+1})=a_1-a_{n+1},\\quad\\sum_{r=0}^{\\infty} aq^r=\\frac a{1-q}\\ (|q|<1)\\)</p><p>Partial fractions: 2(1/(r+1)−1/(r+2)). Sₙ=2/(2)−2/(n+2); limit=1. Hence 2/5.</p><p><b>Answer: 2/5</b></p>",
        "zh": "<p><b>方法:</b> \\(\\sum_{r=1}^n(a_r-a_{r+1})=a_1-a_{n+1},\\quad\\sum_{r=0}^{\\infty} aq^r=\\frac a{1-q}\\ (|q|<1)\\)</p><p>裂项得 2(1/(r+1)−1/(r+2))；Sₙ=2/(2)−2/(n+2)，极限=1，故为 2/5。</p><p><b>答案: 2/5</b></p>"
      }
    }
  ],
  "references": []
};
