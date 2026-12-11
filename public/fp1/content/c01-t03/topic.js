window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c01-t03"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/7fc528a45001834831704798731/XvEu4KWtuDwA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c01-t03). It is not this FP1 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c01-t03）视频，并非本节 FP1 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Quartics · Explore 1",
        "zh": "四次方程 · 探究 1"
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
        "en": "Quartics · Explore 2",
        "zh": "四次方程 · 探究 2"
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
    "en": "<h2>Quartics</h2><h3>01 · Learning objectives</h3><ul><li>Explain and apply Quartics.</li></ul><h3>02 · Core concepts and derivation</h3><h4>1.3 Quartics</h4><p>Expand the product of four linear factors. Coefficients alternate in sign and describe all elementary symmetric sums, from single roots to their full product.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(e_1=-b/a,\\ e_2=c/a,\\ e_3=-d/a,\\ e_4=e/a\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>For x^4 + x^3 - 12x^2 + 4x + 16=0, find the sum of the roots.</p><p>By Vieta, e1=(-1)^1·(1)/(1)=-1.</p><p><b>Answer: -1</b></p><h4>Example 2</h4><p>For 2x^4 + 2x^3 - 38x^2 + 22x + 60=0, find the product of the roots.</p><p>By Vieta, e4=(-1)^4·(60)/(2)=30.</p><p><b>Answer: 30</b></p><h4>Example 3</h4><p>For x^4 + x^3 - 28x^2 + 20x + 48=0, find the sum of all pairwise products of roots.</p><p>By Vieta, e2=(-1)^2·(-28)/(1)=-28.</p><p><b>Answer: -28</b></p><h4>Example 4</h4><p>For x^4 + x^3 - 52x^2 + 44x + 96=0, find the sum of the squares of all roots.</p><p>Vieta gives e₁=-1, e₂=-52. Use Σα²=e₁²−2e₂=105.</p><p><b>Answer: 105</b></p><h3>04 · Common errors</h3><ul><li>A quartic need not have four distinct real roots.</li></ul><h3>05 · Independent practice</h3><p>Try the two learning modes: interactive exploration and one-question-at-a-time mastery practice. Then complete the original exam-style questions without looking at the solutions. Source alignment: textbook contents only.</p>",
    "zh": "<h2>四次方程</h2><h3>01 · 学习目标</h3><ul><li>理解并运用四次方程。</li></ul><h3>02 · 核心知识与推导思路</h3><h4>1.3 四次方程</h4><p>展开四个一次因式；系数符号交替，对应单根之和、两两乘积和、三根乘积和及四根积。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(e_1=-b/a,\\ e_2=c/a,\\ e_3=-d/a,\\ e_4=e/a\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>对方程 x^4 + x^3 - 12x^2 + 4x + 16=0，求根之和。</p><p>由韦达定理，e1=(-1)^1·(1)/(1)=-1.</p><p><b>答案: -1</b></p><h4>例题 2</h4><p>对方程 2x^4 + 2x^3 - 38x^2 + 22x + 60=0，求根之积。</p><p>由韦达定理，e4=(-1)^4·(60)/(2)=30.</p><p><b>答案: 30</b></p><h4>例题 3</h4><p>对方程 x^4 + x^3 - 28x^2 + 20x + 48=0，求两两根乘积之和。</p><p>由韦达定理，e2=(-1)^2·(-28)/(1)=-28.</p><p><b>答案: -28</b></p><h4>例题 4</h4><p>对方程 x^4 + x^3 - 52x^2 + 44x + 96=0，求所有根的平方和。</p><p>韦达定理给出 e₁=-1、e₂=-52；平方和=e₁²−2e₂=105。</p><p><b>答案: 105</b></p><h3>04 · 常见错误</h3><ul><li>四次方程不一定有四个不同实根。</li></ul><h3>05 · 自主练习</h3><p>先通过互动实验探究，再逐题完成错题循环测评。独立做完原创考试风格练习后再看解析。教材依据仅为所提供的目录。</p>"
  },
  "quiz": [
    {
      "id": "c01-t03-q01",
      "question": {
        "en": "What is the product of roots of ax⁴+bx³+cx²+dx+e=0?",
        "zh": "四次方程根之积？"
      },
      "options": [
        {
          "en": "−b/a",
          "zh": "−b/a"
        },
        {
          "en": "e/a",
          "zh": "e/a"
        },
        {
          "en": "d/a",
          "zh": "d/a"
        },
        {
          "en": "−e/a",
          "zh": "−e/a"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Expand the product of four linear factors. Coefficients alternate in sign and describe all elementary symmetric sums, from single roots to their full product. A quartic need not have four distinct real roots.",
        "zh": "展开四个一次因式；系数符号交替，对应单根之和、两两乘积和、三根乘积和及四根积。 四次方程不一定有四个不同实根。"
      }
    },
    {
      "id": "c01-t03-q02",
      "question": {
        "en": "For x^4 + x^3 - 84x^2 + 76x + 160=0, find the sum of the roots.",
        "zh": "对方程 x^4 + x^3 - 84x^2 + 76x + 160=0，求根之和。"
      },
      "options": [
        {
          "en": "1",
          "zh": "1"
        },
        {
          "en": "0",
          "zh": "0"
        },
        {
          "en": "-2",
          "zh": "-2"
        },
        {
          "en": "-1",
          "zh": "-1"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "By Vieta, e1=(-1)^1·(1)/(1)=-1.",
        "zh": "由韦达定理，e1=(-1)^1·(1)/(1)=-1."
      }
    },
    {
      "id": "c01-t03-q03",
      "question": {
        "en": "For 2x^4 + 2x^3 - 32x^2 - 8x + 96=0, find the product of the roots.",
        "zh": "对方程 2x^4 + 2x^3 - 32x^2 - 8x + 96=0，求根之积。"
      },
      "options": [
        {
          "en": "-48",
          "zh": "-48"
        },
        {
          "en": "47",
          "zh": "47"
        },
        {
          "en": "48",
          "zh": "48"
        },
        {
          "en": "49",
          "zh": "49"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "By Vieta, e4=(-1)^4·(96)/(2)=48.",
        "zh": "由韦达定理，e4=(-1)^4·(96)/(2)=48."
      }
    },
    {
      "id": "c01-t03-q04",
      "question": {
        "en": "For x^4 + x^3 - 23x^2 + 3x + 90=0, find the sum of all pairwise products of roots.",
        "zh": "对方程 x^4 + x^3 - 23x^2 + 3x + 90=0，求两两根乘积之和。"
      },
      "options": [
        {
          "en": "23",
          "zh": "23"
        },
        {
          "en": "-23",
          "zh": "-23"
        },
        {
          "en": "-22",
          "zh": "-22"
        },
        {
          "en": "-24",
          "zh": "-24"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "By Vieta, e2=(-1)^2·(-23)/(1)=-23.",
        "zh": "由韦达定理，e2=(-1)^2·(-23)/(1)=-23."
      }
    },
    {
      "id": "c01-t03-q05",
      "question": {
        "en": "For x^4 + x^3 - 32x^2 + 12x + 144=0, find the sum of the squares of all roots.",
        "zh": "对方程 x^4 + x^3 - 32x^2 + 12x + 144=0，求所有根的平方和。"
      },
      "options": [
        {
          "en": "65",
          "zh": "65"
        },
        {
          "en": "-65",
          "zh": "-65"
        },
        {
          "en": "64",
          "zh": "64"
        },
        {
          "en": "66",
          "zh": "66"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Vieta gives e₁=-1, e₂=-32. Use Σα²=e₁²−2e₂=65.",
        "zh": "韦达定理给出 e₁=-1、e₂=-32；平方和=e₁²−2e₂=65。"
      }
    },
    {
      "id": "c01-t03-q06",
      "question": {
        "en": "For x^4 + x^3 - 43x^2 + 23x + 210=0, find the product of the roots.",
        "zh": "对方程 x^4 + x^3 - 43x^2 + 23x + 210=0，求根之积。"
      },
      "options": [
        {
          "en": "-210",
          "zh": "-210"
        },
        {
          "en": "209",
          "zh": "209"
        },
        {
          "en": "211",
          "zh": "211"
        },
        {
          "en": "210",
          "zh": "210"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "By Vieta, e4=(-1)^4·(210)/(1)=210.",
        "zh": "由韦达定理，e4=(-1)^4·(210)/(1)=210."
      }
    },
    {
      "id": "c01-t03-q07",
      "question": {
        "en": "For 2x^4 + 2x^3 - 112x^2 + 72x + 576=0, find the sum of all pairwise products of roots.",
        "zh": "对方程 2x^4 + 2x^3 - 112x^2 + 72x + 576=0，求两两根乘积之和。"
      },
      "options": [
        {
          "en": "56",
          "zh": "56"
        },
        {
          "en": "-55",
          "zh": "-55"
        },
        {
          "en": "-56",
          "zh": "-56"
        },
        {
          "en": "-57",
          "zh": "-57"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "By Vieta, e2=(-1)^2·(-112)/(2)=-56.",
        "zh": "由韦达定理，e2=(-1)^2·(-112)/(2)=-56."
      }
    },
    {
      "id": "c01-t03-q08",
      "question": {
        "en": "For x^4 + x^3 - 71x^2 + 51x + 378=0, find the sum of the roots.",
        "zh": "对方程 x^4 + x^3 - 71x^2 + 51x + 378=0，求根之和。"
      },
      "options": [
        {
          "en": "1",
          "zh": "1"
        },
        {
          "en": "0",
          "zh": "0"
        },
        {
          "en": "-2",
          "zh": "-2"
        },
        {
          "en": "-1",
          "zh": "-1"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "By Vieta, e1=(-1)^1·(1)/(1)=-1.",
        "zh": "由韦达定理，e1=(-1)^1·(1)/(1)=-1."
      }
    },
    {
      "id": "c01-t03-q09",
      "question": {
        "en": "For 2x^4 + 2x^3 - 176x^2 + 136x + 960=0, find the product of the roots.",
        "zh": "对方程 2x^4 + 2x^3 - 176x^2 + 136x + 960=0，求根之积。"
      },
      "options": [
        {
          "en": "479",
          "zh": "479"
        },
        {
          "en": "481",
          "zh": "481"
        },
        {
          "en": "-480",
          "zh": "-480"
        },
        {
          "en": "480",
          "zh": "480"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "By Vieta, e4=(-1)^4·(960)/(2)=480.",
        "zh": "由韦达定理，e4=(-1)^4·(960)/(2)=480."
      }
    },
    {
      "id": "c01-t03-q10",
      "question": {
        "en": "For x^4 + x^3 - 22x^2 - 16x + 96=0, find the sum of the squares of all roots.",
        "zh": "对方程 x^4 + x^3 - 22x^2 - 16x + 96=0，求所有根的平方和。"
      },
      "options": [
        {
          "en": "44",
          "zh": "44"
        },
        {
          "en": "46",
          "zh": "46"
        },
        {
          "en": "-45",
          "zh": "-45"
        },
        {
          "en": "45",
          "zh": "45"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Vieta gives e₁=-1, e₂=-22. Use Σα²=e₁²−2e₂=45.",
        "zh": "韦达定理给出 e₁=-1、e₂=-22；平方和=e₁²−2e₂=45。"
      }
    },
    {
      "id": "c01-t03-q11",
      "question": {
        "en": "For 2x^4 + 2x^3 - 58x^2 - 18x + 360=0, find the sum of the roots.",
        "zh": "对方程 2x^4 + 2x^3 - 58x^2 - 18x + 360=0，求根之和。"
      },
      "options": [
        {
          "en": "0",
          "zh": "0"
        },
        {
          "en": "-1",
          "zh": "-1"
        },
        {
          "en": "-2",
          "zh": "-2"
        },
        {
          "en": "1",
          "zh": "1"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "By Vieta, e1=(-1)^1·(2)/(2)=-1.",
        "zh": "由韦达定理，e1=(-1)^1·(2)/(2)=-1."
      }
    },
    {
      "id": "c01-t03-q12",
      "question": {
        "en": "For x^4 + x^3 - 38x^2 + 288=0, find the product of the roots.",
        "zh": "对方程 x^4 + x^3 - 38x^2 + 288=0，求根之积。"
      },
      "options": [
        {
          "en": "289",
          "zh": "289"
        },
        {
          "en": "-288",
          "zh": "-288"
        },
        {
          "en": "288",
          "zh": "288"
        },
        {
          "en": "287",
          "zh": "287"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "By Vieta, e4=(-1)^4·(288)/(1)=288.",
        "zh": "由韦达定理，e4=(-1)^4·(288)/(1)=288."
      }
    },
    {
      "id": "c01-t03-q13",
      "question": {
        "en": "For 2x^4 + 2x^3 - 98x^2 + 22x + 840=0, find the sum of all pairwise products of roots.",
        "zh": "对方程 2x^4 + 2x^3 - 98x^2 + 22x + 840=0，求两两根乘积之和。"
      },
      "options": [
        {
          "en": "-49",
          "zh": "-49"
        },
        {
          "en": "49",
          "zh": "49"
        },
        {
          "en": "-50",
          "zh": "-50"
        },
        {
          "en": "-48",
          "zh": "-48"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "By Vieta, e2=(-1)^2·(-98)/(2)=-49.",
        "zh": "由韦达定理，e2=(-1)^2·(-98)/(2)=-49."
      }
    },
    {
      "id": "c01-t03-q14",
      "question": {
        "en": "For x^4 + x^3 - 62x^2 + 24x + 576=0, find the sum of the roots.",
        "zh": "对方程 x^4 + x^3 - 62x^2 + 24x + 576=0，求根之和。"
      },
      "options": [
        {
          "en": "0",
          "zh": "0"
        },
        {
          "en": "1",
          "zh": "1"
        },
        {
          "en": "-2",
          "zh": "-2"
        },
        {
          "en": "-1",
          "zh": "-1"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "By Vieta, e1=(-1)^1·(1)/(1)=-1.",
        "zh": "由韦达定理，e1=(-1)^1·(1)/(1)=-1."
      }
    },
    {
      "id": "c01-t03-q15",
      "question": {
        "en": "For x^4 + x^3 - 77x^2 + 39x + 756=0, find the sum of the squares of all roots.",
        "zh": "对方程 x^4 + x^3 - 77x^2 + 39x + 756=0，求所有根的平方和。"
      },
      "options": [
        {
          "en": "154",
          "zh": "154"
        },
        {
          "en": "156",
          "zh": "156"
        },
        {
          "en": "155",
          "zh": "155"
        },
        {
          "en": "-155",
          "zh": "-155"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Vieta gives e₁=-1, e₂=-77. Use Σα²=e₁²−2e₂=155.",
        "zh": "韦达定理给出 e₁=-1、e₂=-77；平方和=e₁²−2e₂=155。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Quartics",
        "zh": "1. 四次方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For 2x^4 + 2x^3 - 134x^2 - 50x + 2100=0, find the product of the roots.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>对方程 2x^4 + 2x^3 - 134x^2 - 50x + 2100=0，求根之积。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(e_1=-b/a,\\ e_2=c/a,\\ e_3=-d/a,\\ e_4=e/a\\)</p><p>By Vieta, e4=(-1)^4·(2100)/(2)=1050.</p><p><b>Answer: 1050</b></p>",
        "zh": "<p><b>方法:</b> \\(e_1=-b/a,\\ e_2=c/a,\\ e_3=-d/a,\\ e_4=e/a\\)</p><p>由韦达定理，e4=(-1)^4·(2100)/(2)=1050.</p><p><b>答案: 1050</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Quartics",
        "zh": "2. 四次方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For x^4 + x^3 - 80x^2 - 12x + 1440=0, find the sum of all pairwise products of roots.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>对方程 x^4 + x^3 - 80x^2 - 12x + 1440=0，求两两根乘积之和。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(e_1=-b/a,\\ e_2=c/a,\\ e_3=-d/a,\\ e_4=e/a\\)</p><p>By Vieta, e2=(-1)^2·(-80)/(1)=-80.</p><p><b>Answer: -80</b></p>",
        "zh": "<p><b>方法:</b> \\(e_1=-b/a,\\ e_2=c/a,\\ e_3=-d/a,\\ e_4=e/a\\)</p><p>由韦达定理，e2=(-1)^2·(-80)/(1)=-80.</p><p><b>答案: -80</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Quartics",
        "zh": "3. 四次方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For 2x^4 + 2x^3 - 190x^2 + 6x + 3780=0, find the sum of the roots.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>对方程 2x^4 + 2x^3 - 190x^2 + 6x + 3780=0，求根之和。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(e_1=-b/a,\\ e_2=c/a,\\ e_3=-d/a,\\ e_4=e/a\\)</p><p>By Vieta, e1=(-1)^1·(2)/(2)=-1.</p><p><b>Answer: -1</b></p>",
        "zh": "<p><b>方法:</b> \\(e_1=-b/a,\\ e_2=c/a,\\ e_3=-d/a,\\ e_4=e/a\\)</p><p>由韦达定理，e1=(-1)^1·(2)/(2)=-1.</p><p><b>答案: -1</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Quartics",
        "zh": "4. 四次方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For x^4 + x^3 - 112x^2 + 20x + 2400=0, find the sum of the squares of all roots.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>对方程 x^4 + x^3 - 112x^2 + 20x + 2400=0，求所有根的平方和。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(e_1=-b/a,\\ e_2=c/a,\\ e_3=-d/a,\\ e_4=e/a\\)</p><p>Vieta gives e₁=-1, e₂=-112. Use Σα²=e₁²−2e₂=225.</p><p><b>Answer: 225</b></p>",
        "zh": "<p><b>方法:</b> \\(e_1=-b/a,\\ e_2=c/a,\\ e_3=-d/a,\\ e_4=e/a\\)</p><p>韦达定理给出 e₁=-1、e₂=-112；平方和=e₁²−2e₂=225。</p><p><b>答案: 225</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Quartics",
        "zh": "5. 四次方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For 2x^4 + 2x^3 - 24x^2 + 8x + 32=0, find the sum of all pairwise products of roots.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>对方程 2x^4 + 2x^3 - 24x^2 + 8x + 32=0，求两两根乘积之和。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(e_1=-b/a,\\ e_2=c/a,\\ e_3=-d/a,\\ e_4=e/a\\)</p><p>By Vieta, e2=(-1)^2·(-24)/(2)=-12.</p><p><b>Answer: -12</b></p>",
        "zh": "<p><b>方法:</b> \\(e_1=-b/a,\\ e_2=c/a,\\ e_3=-d/a,\\ e_4=e/a\\)</p><p>由韦达定理，e2=(-1)^2·(-24)/(2)=-12.</p><p><b>答案: -12</b></p>"
      }
    }
  ],
  "references": []
};
