window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c01-t02"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/bb32e4375001834830753021709/Gk3SAi3l3kkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c01-t02). It is not this FP1 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c01-t02）视频，并非本节 FP1 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Cubics · Explore 1",
        "zh": "三次方程 · 探究 1"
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
        "en": "Cubics · Explore 2",
        "zh": "三次方程 · 探究 2"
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
    "en": "<h2>Cubics</h2><h3>01 · Learning objectives</h3><ul><li>Explain and apply Cubics.</li></ul><h3>02 · Core concepts and derivation</h3><h4>1.2 Cubics</h4><p>A cubic has three complex roots counted with multiplicity. The elementary symmetric sums are obtained by expanding a(x−α)(x−β)(x−γ).</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\alpha+\\beta+\\gamma=-b/a,\\quad \\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=c/a,\\quad \\alpha\\beta\\gamma=-d/a\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>For x^3 - 3x^2 + 4=0, find the sum of the roots.</p><p>By Vieta, e1=(-1)^1·(-3)/(1)=3.</p><p><b>Answer: 3</b></p><h4>Example 2</h4><p>For 2x^3 - 8x^2 + 2x + 12=0, find the product of the roots.</p><p>By Vieta, e3=(-1)^3·(12)/(2)=-6.</p><p><b>Answer: -6</b></p><h4>Example 3</h4><p>For x^3 - 5x^2 + 2x + 8=0, find the sum of all pairwise products of roots.</p><p>By Vieta, e2=(-1)^2·(2)/(1)=2.</p><p><b>Answer: 2</b></p><h4>Example 4</h4><p>For x^3 - 7x^2 + 4x + 12=0, find the sum of the squares of all roots.</p><p>Vieta gives e₁=7, e₂=4. Use Σα²=e₁²−2e₂=41.</p><p><b>Answer: 41</b></p><h3>04 · Common errors</h3><ul><li>The middle sum is a sum of pairwise products, not the product of all roots.</li></ul><h3>05 · Independent practice</h3><p>Try the two learning modes: interactive exploration and one-question-at-a-time mastery practice. Then complete the original exam-style questions without looking at the solutions. Source alignment: textbook contents only.</p>",
    "zh": "<h2>三次方程</h2><h3>01 · 学习目标</h3><ul><li>理解并运用三次方程。</li></ul><h3>02 · 核心知识与推导思路</h3><h4>1.2 三次方程</h4><p>三次方程按重数计算有三个复根。展开因式乘积得到基本对称和。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\alpha+\\beta+\\gamma=-b/a,\\quad \\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=c/a,\\quad \\alpha\\beta\\gamma=-d/a\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>对方程 x^3 - 3x^2 + 4=0，求根之和。</p><p>由韦达定理，e1=(-1)^1·(-3)/(1)=3.</p><p><b>答案: 3</b></p><h4>例题 2</h4><p>对方程 2x^3 - 8x^2 + 2x + 12=0，求根之积。</p><p>由韦达定理，e3=(-1)^3·(12)/(2)=-6.</p><p><b>答案: -6</b></p><h4>例题 3</h4><p>对方程 x^3 - 5x^2 + 2x + 8=0，求两两根乘积之和。</p><p>由韦达定理，e2=(-1)^2·(2)/(1)=2.</p><p><b>答案: 2</b></p><h4>例题 4</h4><p>对方程 x^3 - 7x^2 + 4x + 12=0，求所有根的平方和。</p><p>韦达定理给出 e₁=7、e₂=4；平方和=e₁²−2e₂=41。</p><p><b>答案: 41</b></p><h3>04 · 常见错误</h3><ul><li>中间系数对应两两乘积之和，而非三根之积。</li></ul><h3>05 · 自主练习</h3><p>先通过互动实验探究，再逐题完成错题循环测评。独立做完原创考试风格练习后再看解析。教材依据仅为所提供的目录。</p>"
  },
  "quiz": [
    {
      "id": "c01-t02-q01",
      "question": {
        "en": "For x³+bx²+cx+d=0, what is the product of roots?",
        "zh": "三次首一方程根之积？"
      },
      "options": [
        {
          "en": "c",
          "zh": "c"
        },
        {
          "en": "d",
          "zh": "d"
        },
        {
          "en": "−b",
          "zh": "−b"
        },
        {
          "en": "−d",
          "zh": "−d"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "A cubic has three complex roots counted with multiplicity. The elementary symmetric sums are obtained by expanding a(x−α)(x−β)(x−γ). The middle sum is a sum of pairwise products, not the product of all roots.",
        "zh": "三次方程按重数计算有三个复根。展开因式乘积得到基本对称和。 中间系数对应两两乘积之和，而非三根之积。"
      }
    },
    {
      "id": "c01-t02-q02",
      "question": {
        "en": "For x^3 - 9x^2 + 6x + 16=0, find the sum of the roots.",
        "zh": "对方程 x^3 - 9x^2 + 6x + 16=0，求根之和。"
      },
      "options": [
        {
          "en": "10",
          "zh": "10"
        },
        {
          "en": "8",
          "zh": "8"
        },
        {
          "en": "-9",
          "zh": "-9"
        },
        {
          "en": "9",
          "zh": "9"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "By Vieta, e1=(-1)^1·(-9)/(1)=9.",
        "zh": "由韦达定理，e1=(-1)^1·(-9)/(1)=9."
      }
    },
    {
      "id": "c01-t02-q03",
      "question": {
        "en": "For 2x^3 - 6x^2 - 8x + 24=0, find the product of the roots.",
        "zh": "对方程 2x^3 - 6x^2 - 8x + 24=0，求根之积。"
      },
      "options": [
        {
          "en": "-13",
          "zh": "-13"
        },
        {
          "en": "-11",
          "zh": "-11"
        },
        {
          "en": "-12",
          "zh": "-12"
        },
        {
          "en": "12",
          "zh": "12"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "By Vieta, e3=(-1)^3·(24)/(2)=-12.",
        "zh": "由韦达定理，e3=(-1)^3·(24)/(2)=-12."
      }
    },
    {
      "id": "c01-t02-q04",
      "question": {
        "en": "For x^3 - 4x^2 - 3x + 18=0, find the sum of all pairwise products of roots.",
        "zh": "对方程 x^3 - 4x^2 - 3x + 18=0，求两两根乘积之和。"
      },
      "options": [
        {
          "en": "-3",
          "zh": "-3"
        },
        {
          "en": "3",
          "zh": "3"
        },
        {
          "en": "-2",
          "zh": "-2"
        },
        {
          "en": "-4",
          "zh": "-4"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "By Vieta, e2=(-1)^2·(-3)/(1)=-3.",
        "zh": "由韦达定理，e2=(-1)^2·(-3)/(1)=-3."
      }
    },
    {
      "id": "c01-t02-q05",
      "question": {
        "en": "For x^3 - 5x^2 - 2x + 24=0, find the sum of the squares of all roots.",
        "zh": "对方程 x^3 - 5x^2 - 2x + 24=0，求所有根的平方和。"
      },
      "options": [
        {
          "en": "-29",
          "zh": "-29"
        },
        {
          "en": "30",
          "zh": "30"
        },
        {
          "en": "29",
          "zh": "29"
        },
        {
          "en": "28",
          "zh": "28"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Vieta gives e₁=5, e₂=-2. Use Σα²=e₁²−2e₂=29.",
        "zh": "韦达定理给出 e₁=5、e₂=-2；平方和=e₁²−2e₂=29。"
      }
    },
    {
      "id": "c01-t02-q06",
      "question": {
        "en": "For x^3 - 6x^2 - x + 30=0, find the product of the roots.",
        "zh": "对方程 x^3 - 6x^2 - x + 30=0，求根之积。"
      },
      "options": [
        {
          "en": "-31",
          "zh": "-31"
        },
        {
          "en": "-30",
          "zh": "-30"
        },
        {
          "en": "30",
          "zh": "30"
        },
        {
          "en": "-29",
          "zh": "-29"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "By Vieta, e3=(-1)^3·(30)/(1)=-30.",
        "zh": "由韦达定理，e3=(-1)^3·(30)/(1)=-30."
      }
    },
    {
      "id": "c01-t02-q07",
      "question": {
        "en": "For 2x^3 - 14x^2 + 72=0, find the sum of all pairwise products of roots.",
        "zh": "对方程 2x^3 - 14x^2 + 72=0，求两两根乘积之和。"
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
          "en": "-1",
          "zh": "-1"
        },
        {
          "en": "2",
          "zh": "2"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "By Vieta, e2=(-1)^2·(0)/(2)=0.",
        "zh": "由韦达定理，e2=(-1)^2·(0)/(2)=0."
      }
    },
    {
      "id": "c01-t02-q08",
      "question": {
        "en": "For x^3 - 8x^2 + x + 42=0, find the sum of the roots.",
        "zh": "对方程 x^3 - 8x^2 + x + 42=0，求根之和。"
      },
      "options": [
        {
          "en": "7",
          "zh": "7"
        },
        {
          "en": "8",
          "zh": "8"
        },
        {
          "en": "-8",
          "zh": "-8"
        },
        {
          "en": "9",
          "zh": "9"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "By Vieta, e1=(-1)^1·(-8)/(1)=8.",
        "zh": "由韦达定理，e1=(-1)^1·(-8)/(1)=8."
      }
    },
    {
      "id": "c01-t02-q09",
      "question": {
        "en": "For 2x^3 - 18x^2 + 4x + 96=0, find the product of the roots.",
        "zh": "对方程 2x^3 - 18x^2 + 4x + 96=0，求根之积。"
      },
      "options": [
        {
          "en": "-48",
          "zh": "-48"
        },
        {
          "en": "-47",
          "zh": "-47"
        },
        {
          "en": "48",
          "zh": "48"
        },
        {
          "en": "-49",
          "zh": "-49"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "By Vieta, e3=(-1)^3·(96)/(2)=-48.",
        "zh": "由韦达定理，e3=(-1)^3·(96)/(2)=-48."
      }
    },
    {
      "id": "c01-t02-q10",
      "question": {
        "en": "For x^3 - 3x^2 - 10x + 24=0, find the sum of the squares of all roots.",
        "zh": "对方程 x^3 - 3x^2 - 10x + 24=0，求所有根的平方和。"
      },
      "options": [
        {
          "en": "30",
          "zh": "30"
        },
        {
          "en": "-29",
          "zh": "-29"
        },
        {
          "en": "28",
          "zh": "28"
        },
        {
          "en": "29",
          "zh": "29"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Vieta gives e₁=3, e₂=-10. Use Σα²=e₁²−2e₂=29.",
        "zh": "韦达定理给出 e₁=3、e₂=-10；平方和=e₁²−2e₂=29。"
      }
    },
    {
      "id": "c01-t02-q11",
      "question": {
        "en": "For 2x^3 - 8x^2 - 18x + 72=0, find the sum of the roots.",
        "zh": "对方程 2x^3 - 8x^2 - 18x + 72=0，求根之和。"
      },
      "options": [
        {
          "en": "-4",
          "zh": "-4"
        },
        {
          "en": "5",
          "zh": "5"
        },
        {
          "en": "3",
          "zh": "3"
        },
        {
          "en": "4",
          "zh": "4"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "By Vieta, e1=(-1)^1·(-8)/(2)=4.",
        "zh": "由韦达定理，e1=(-1)^1·(-8)/(2)=4."
      }
    },
    {
      "id": "c01-t02-q12",
      "question": {
        "en": "For x^3 - 5x^2 - 8x + 48=0, find the product of the roots.",
        "zh": "对方程 x^3 - 5x^2 - 8x + 48=0，求根之积。"
      },
      "options": [
        {
          "en": "48",
          "zh": "48"
        },
        {
          "en": "-47",
          "zh": "-47"
        },
        {
          "en": "-49",
          "zh": "-49"
        },
        {
          "en": "-48",
          "zh": "-48"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "By Vieta, e3=(-1)^3·(48)/(1)=-48.",
        "zh": "由韦达定理，e3=(-1)^3·(48)/(1)=-48."
      }
    },
    {
      "id": "c01-t02-q13",
      "question": {
        "en": "For 2x^3 - 12x^2 - 14x + 120=0, find the sum of all pairwise products of roots.",
        "zh": "对方程 2x^3 - 12x^2 - 14x + 120=0，求两两根乘积之和。"
      },
      "options": [
        {
          "en": "7",
          "zh": "7"
        },
        {
          "en": "-7",
          "zh": "-7"
        },
        {
          "en": "-8",
          "zh": "-8"
        },
        {
          "en": "-6",
          "zh": "-6"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "By Vieta, e2=(-1)^2·(-14)/(2)=-7.",
        "zh": "由韦达定理，e2=(-1)^2·(-14)/(2)=-7."
      }
    },
    {
      "id": "c01-t02-q14",
      "question": {
        "en": "For x^3 - 7x^2 - 6x + 72=0, find the sum of the roots.",
        "zh": "对方程 x^3 - 7x^2 - 6x + 72=0，求根之和。"
      },
      "options": [
        {
          "en": "-7",
          "zh": "-7"
        },
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "7",
          "zh": "7"
        },
        {
          "en": "8",
          "zh": "8"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "By Vieta, e1=(-1)^1·(-7)/(1)=7.",
        "zh": "由韦达定理，e1=(-1)^1·(-7)/(1)=7."
      }
    },
    {
      "id": "c01-t02-q15",
      "question": {
        "en": "For x^3 - 8x^2 - 5x + 84=0, find the sum of the squares of all roots.",
        "zh": "对方程 x^3 - 8x^2 - 5x + 84=0，求所有根的平方和。"
      },
      "options": [
        {
          "en": "75",
          "zh": "75"
        },
        {
          "en": "74",
          "zh": "74"
        },
        {
          "en": "-74",
          "zh": "-74"
        },
        {
          "en": "73",
          "zh": "73"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Vieta gives e₁=8, e₂=-5. Use Σα²=e₁²−2e₂=74.",
        "zh": "韦达定理给出 e₁=8、e₂=-5；平方和=e₁²−2e₂=74。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Cubics",
        "zh": "1. 三次方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For 2x^3 - 12x^2 - 50x + 300=0, find the product of the roots.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>对方程 2x^3 - 12x^2 - 50x + 300=0，求根之积。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\alpha+\\beta+\\gamma=-b/a,\\quad \\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=c/a,\\quad \\alpha\\beta\\gamma=-d/a\\)</p><p>By Vieta, e3=(-1)^3·(300)/(2)=-150.</p><p><b>Answer: -150</b></p>",
        "zh": "<p><b>方法:</b> \\(\\alpha+\\beta+\\gamma=-b/a,\\quad \\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=c/a,\\quad \\alpha\\beta\\gamma=-d/a\\)</p><p>由韦达定理，e3=(-1)^3·(300)/(2)=-150.</p><p><b>答案: -150</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Cubics",
        "zh": "2. 三次方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For x^3 - 7x^2 - 24x + 180=0, find the sum of all pairwise products of roots.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>对方程 x^3 - 7x^2 - 24x + 180=0，求两两根乘积之和。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\alpha+\\beta+\\gamma=-b/a,\\quad \\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=c/a,\\quad \\alpha\\beta\\gamma=-d/a\\)</p><p>By Vieta, e2=(-1)^2·(-24)/(1)=-24.</p><p><b>Answer: -24</b></p>",
        "zh": "<p><b>方法:</b> \\(\\alpha+\\beta+\\gamma=-b/a,\\quad \\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=c/a,\\quad \\alpha\\beta\\gamma=-d/a\\)</p><p>由韦达定理，e2=(-1)^2·(-24)/(1)=-24.</p><p><b>答案: -24</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Cubics",
        "zh": "3. 三次方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For 2x^3 - 16x^2 - 46x + 420=0, find the sum of the roots.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>对方程 2x^3 - 16x^2 - 46x + 420=0，求根之和。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\alpha+\\beta+\\gamma=-b/a,\\quad \\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=c/a,\\quad \\alpha\\beta\\gamma=-d/a\\)</p><p>By Vieta, e1=(-1)^1·(-16)/(2)=8.</p><p><b>Answer: 8</b></p>",
        "zh": "<p><b>方法:</b> \\(\\alpha+\\beta+\\gamma=-b/a,\\quad \\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=c/a,\\quad \\alpha\\beta\\gamma=-d/a\\)</p><p>由韦达定理，e1=(-1)^1·(-16)/(2)=8.</p><p><b>答案: 8</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Cubics",
        "zh": "4. 三次方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For x^3 - 9x^2 - 22x + 240=0, find the sum of the squares of all roots.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>对方程 x^3 - 9x^2 - 22x + 240=0，求所有根的平方和。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\alpha+\\beta+\\gamma=-b/a,\\quad \\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=c/a,\\quad \\alpha\\beta\\gamma=-d/a\\)</p><p>Vieta gives e₁=9, e₂=-22. Use Σα²=e₁²−2e₂=125.</p><p><b>Answer: 125</b></p>",
        "zh": "<p><b>方法:</b> \\(\\alpha+\\beta+\\gamma=-b/a,\\quad \\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=c/a,\\quad \\alpha\\beta\\gamma=-d/a\\)</p><p>韦达定理给出 e₁=9、e₂=-22；平方和=e₁²−2e₂=125。</p><p><b>答案: 125</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Cubics",
        "zh": "5. 三次方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For 2x^3 - 6x^2 + 8=0, find the sum of all pairwise products of roots.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>对方程 2x^3 - 6x^2 + 8=0，求两两根乘积之和。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\alpha+\\beta+\\gamma=-b/a,\\quad \\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=c/a,\\quad \\alpha\\beta\\gamma=-d/a\\)</p><p>By Vieta, e2=(-1)^2·(0)/(2)=0.</p><p><b>Answer: 0</b></p>",
        "zh": "<p><b>方法:</b> \\(\\alpha+\\beta+\\gamma=-b/a,\\quad \\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=c/a,\\quad \\alpha\\beta\\gamma=-d/a\\)</p><p>由韦达定理，e2=(-1)^2·(0)/(2)=0.</p><p><b>答案: 0</b></p>"
      }
    }
  ],
  "references": []
};
