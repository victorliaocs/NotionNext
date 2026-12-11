window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c01-t01"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/301150ca5001834830673799930/B0Xj12SmstcA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c01-t01). It is not this FP1 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c01-t01）视频，并非本节 FP1 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Quadratics · Explore 1",
        "zh": "二次方程 · 探究 1"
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
        "en": "Quadratics · Explore 2",
        "zh": "二次方程 · 探究 2"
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
    "en": "<h2>Quadratics</h2><h3>01 · Learning objectives</h3><ul><li>Explain and apply Quadratics.</li></ul><h3>02 · Core concepts and derivation</h3><h4>1.1 Quadratics</h4><p>For a quadratic ax²+bx+c=0 with a≠0, comparing coefficients after factorisation gives the sum and product of its roots. The identities hold even for complex roots.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\alpha+\\beta=-b/a,\\quad \\alpha\\beta=c/a;\\quad \\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>For x^2 - x - 2=0, find the sum of the roots.</p><p>By Vieta, e1=(-1)^1·(-1)/(1)=1.</p><p><b>Answer: 1</b></p><h4>Example 2</h4><p>For 2x^2 - 4x - 6=0, find the product of the roots.</p><p>By Vieta, e2=(-1)^2·(-6)/(2)=-3.</p><p><b>Answer: -3</b></p><h4>Example 3</h4><p>For x^2 - 3x - 4=0, find the sum of all pairwise products of roots.</p><p>By Vieta, e2=(-1)^2·(-4)/(1)=-4.</p><p><b>Answer: -4</b></p><h4>Example 4</h4><p>For x^2 - 5x - 6=0, find the sum of the squares of all roots.</p><p>Vieta gives e₁=5, e₂=-6. Use Σα²=e₁²−2e₂=37.</p><p><b>Answer: 37</b></p><h3>04 · Common errors</h3><ul><li>Do not omit the leading coefficient or the minus sign.</li></ul><h3>05 · Independent practice</h3><p>Try the two learning modes: interactive exploration and one-question-at-a-time mastery practice. Then complete the original exam-style questions without looking at the solutions. Source alignment: textbook contents only.</p>",
    "zh": "<h2>二次方程</h2><h3>01 · 学习目标</h3><ul><li>理解并运用二次方程。</li></ul><h3>02 · 核心知识与推导思路</h3><h4>1.1 二次方程</h4><p>对于 a≠0 的二次方程，因式分解后比较系数可得两根之和与积；复根也适用。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\alpha+\\beta=-b/a,\\quad \\alpha\\beta=c/a;\\quad \\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>对方程 x^2 - x - 2=0，求根之和。</p><p>由韦达定理，e1=(-1)^1·(-1)/(1)=1.</p><p><b>答案: 1</b></p><h4>例题 2</h4><p>对方程 2x^2 - 4x - 6=0，求根之积。</p><p>由韦达定理，e2=(-1)^2·(-6)/(2)=-3.</p><p><b>答案: -3</b></p><h4>例题 3</h4><p>对方程 x^2 - 3x - 4=0，求两两根乘积之和。</p><p>由韦达定理，e2=(-1)^2·(-4)/(1)=-4.</p><p><b>答案: -4</b></p><h4>例题 4</h4><p>对方程 x^2 - 5x - 6=0，求所有根的平方和。</p><p>韦达定理给出 e₁=5、e₂=-6；平方和=e₁²−2e₂=37。</p><p><b>答案: 37</b></p><h3>04 · 常见错误</h3><ul><li>不要遗漏首项系数或负号。</li></ul><h3>05 · 自主练习</h3><p>先通过互动实验探究，再逐题完成错题循环测评。独立做完原创考试风格练习后再看解析。教材依据仅为所提供的目录。</p>"
  },
  "quiz": [
    {
      "id": "c01-t01-q01",
      "question": {
        "en": "For ax²+bx+c=0, what is the sum of roots?",
        "zh": "方程 ax²+bx+c=0 的根之和？"
      },
      "options": [
        {
          "en": "c/a",
          "zh": "c/a"
        },
        {
          "en": "b/a",
          "zh": "b/a"
        },
        {
          "en": "−b/a",
          "zh": "−b/a"
        },
        {
          "en": "−c/a",
          "zh": "−c/a"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "For a quadratic ax²+bx+c=0 with a≠0, comparing coefficients after factorisation gives the sum and product of its roots. The identities hold even for complex roots. Do not omit the leading coefficient or the minus sign.",
        "zh": "对于 a≠0 的二次方程，因式分解后比较系数可得两根之和与积；复根也适用。 不要遗漏首项系数或负号。"
      }
    },
    {
      "id": "c01-t01-q02",
      "question": {
        "en": "For x^2 - 7x - 8=0, find the sum of the roots.",
        "zh": "对方程 x^2 - 7x - 8=0，求根之和。"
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
          "en": "8",
          "zh": "8"
        },
        {
          "en": "7",
          "zh": "7"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "By Vieta, e1=(-1)^1·(-7)/(1)=7.",
        "zh": "由韦达定理，e1=(-1)^1·(-7)/(1)=7."
      }
    },
    {
      "id": "c01-t01-q03",
      "question": {
        "en": "For 2x^2 - 8=0, find the product of the roots.",
        "zh": "对方程 2x^2 - 8=0，求根之积。"
      },
      "options": [
        {
          "en": "-4",
          "zh": "-4"
        },
        {
          "en": "4",
          "zh": "4"
        },
        {
          "en": "-5",
          "zh": "-5"
        },
        {
          "en": "-3",
          "zh": "-3"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "By Vieta, e2=(-1)^2·(-8)/(2)=-4.",
        "zh": "由韦达定理，e2=(-1)^2·(-8)/(2)=-4."
      }
    },
    {
      "id": "c01-t01-q04",
      "question": {
        "en": "For x^2 - x - 6=0, find the sum of all pairwise products of roots.",
        "zh": "对方程 x^2 - x - 6=0，求两两根乘积之和。"
      },
      "options": [
        {
          "en": "-5",
          "zh": "-5"
        },
        {
          "en": "-6",
          "zh": "-6"
        },
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "-7",
          "zh": "-7"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "By Vieta, e2=(-1)^2·(-6)/(1)=-6.",
        "zh": "由韦达定理，e2=(-1)^2·(-6)/(1)=-6."
      }
    },
    {
      "id": "c01-t01-q05",
      "question": {
        "en": "For x^2 - 2x - 8=0, find the sum of the squares of all roots.",
        "zh": "对方程 x^2 - 2x - 8=0，求所有根的平方和。"
      },
      "options": [
        {
          "en": "20",
          "zh": "20"
        },
        {
          "en": "21",
          "zh": "21"
        },
        {
          "en": "19",
          "zh": "19"
        },
        {
          "en": "-20",
          "zh": "-20"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Vieta gives e₁=2, e₂=-8. Use Σα²=e₁²−2e₂=20.",
        "zh": "韦达定理给出 e₁=2、e₂=-8；平方和=e₁²−2e₂=20。"
      }
    },
    {
      "id": "c01-t01-q06",
      "question": {
        "en": "For x^2 - 3x - 10=0, find the product of the roots.",
        "zh": "对方程 x^2 - 3x - 10=0，求根之积。"
      },
      "options": [
        {
          "en": "-10",
          "zh": "-10"
        },
        {
          "en": "-9",
          "zh": "-9"
        },
        {
          "en": "-11",
          "zh": "-11"
        },
        {
          "en": "10",
          "zh": "10"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "By Vieta, e2=(-1)^2·(-10)/(1)=-10.",
        "zh": "由韦达定理，e2=(-1)^2·(-10)/(1)=-10."
      }
    },
    {
      "id": "c01-t01-q07",
      "question": {
        "en": "For 2x^2 - 8x - 24=0, find the sum of all pairwise products of roots.",
        "zh": "对方程 2x^2 - 8x - 24=0，求两两根乘积之和。"
      },
      "options": [
        {
          "en": "12",
          "zh": "12"
        },
        {
          "en": "-12",
          "zh": "-12"
        },
        {
          "en": "-11",
          "zh": "-11"
        },
        {
          "en": "-13",
          "zh": "-13"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "By Vieta, e2=(-1)^2·(-24)/(2)=-12.",
        "zh": "由韦达定理，e2=(-1)^2·(-24)/(2)=-12."
      }
    },
    {
      "id": "c01-t01-q08",
      "question": {
        "en": "For x^2 - 5x - 14=0, find the sum of the roots.",
        "zh": "对方程 x^2 - 5x - 14=0，求根之和。"
      },
      "options": [
        {
          "en": "4",
          "zh": "4"
        },
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "5",
          "zh": "5"
        },
        {
          "en": "-5",
          "zh": "-5"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "By Vieta, e1=(-1)^1·(-5)/(1)=5.",
        "zh": "由韦达定理，e1=(-1)^1·(-5)/(1)=5."
      }
    },
    {
      "id": "c01-t01-q09",
      "question": {
        "en": "For 2x^2 - 12x - 32=0, find the product of the roots.",
        "zh": "对方程 2x^2 - 12x - 32=0，求根之积。"
      },
      "options": [
        {
          "en": "-15",
          "zh": "-15"
        },
        {
          "en": "16",
          "zh": "16"
        },
        {
          "en": "-16",
          "zh": "-16"
        },
        {
          "en": "-17",
          "zh": "-17"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "By Vieta, e2=(-1)^2·(-32)/(2)=-16.",
        "zh": "由韦达定理，e2=(-1)^2·(-32)/(2)=-16."
      }
    },
    {
      "id": "c01-t01-q10",
      "question": {
        "en": "For x^2 + x - 6=0, find the sum of the squares of all roots.",
        "zh": "对方程 x^2 + x - 6=0，求所有根的平方和。"
      },
      "options": [
        {
          "en": "-13",
          "zh": "-13"
        },
        {
          "en": "14",
          "zh": "14"
        },
        {
          "en": "12",
          "zh": "12"
        },
        {
          "en": "13",
          "zh": "13"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Vieta gives e₁=-1, e₂=-6. Use Σα²=e₁²−2e₂=13.",
        "zh": "韦达定理给出 e₁=-1、e₂=-6；平方和=e₁²−2e₂=13。"
      }
    },
    {
      "id": "c01-t01-q11",
      "question": {
        "en": "For 2x^2 - 18=0, find the sum of the roots.",
        "zh": "对方程 2x^2 - 18=0，求根之和。"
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
          "en": "2",
          "zh": "2"
        },
        {
          "en": "-1",
          "zh": "-1"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "By Vieta, e1=(-1)^1·(0)/(2)=0.",
        "zh": "由韦达定理，e1=(-1)^1·(0)/(2)=0."
      }
    },
    {
      "id": "c01-t01-q12",
      "question": {
        "en": "For x^2 - x - 12=0, find the product of the roots.",
        "zh": "对方程 x^2 - x - 12=0，求根之积。"
      },
      "options": [
        {
          "en": "-12",
          "zh": "-12"
        },
        {
          "en": "-11",
          "zh": "-11"
        },
        {
          "en": "12",
          "zh": "12"
        },
        {
          "en": "-13",
          "zh": "-13"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "By Vieta, e2=(-1)^2·(-12)/(1)=-12.",
        "zh": "由韦达定理，e2=(-1)^2·(-12)/(1)=-12."
      }
    },
    {
      "id": "c01-t01-q13",
      "question": {
        "en": "For 2x^2 - 4x - 30=0, find the sum of all pairwise products of roots.",
        "zh": "对方程 2x^2 - 4x - 30=0，求两两根乘积之和。"
      },
      "options": [
        {
          "en": "15",
          "zh": "15"
        },
        {
          "en": "-14",
          "zh": "-14"
        },
        {
          "en": "-15",
          "zh": "-15"
        },
        {
          "en": "-16",
          "zh": "-16"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "By Vieta, e2=(-1)^2·(-30)/(2)=-15.",
        "zh": "由韦达定理，e2=(-1)^2·(-30)/(2)=-15."
      }
    },
    {
      "id": "c01-t01-q14",
      "question": {
        "en": "For x^2 - 3x - 18=0, find the sum of the roots.",
        "zh": "对方程 x^2 - 3x - 18=0，求根之和。"
      },
      "options": [
        {
          "en": "4",
          "zh": "4"
        },
        {
          "en": "2",
          "zh": "2"
        },
        {
          "en": "3",
          "zh": "3"
        },
        {
          "en": "-3",
          "zh": "-3"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "By Vieta, e1=(-1)^1·(-3)/(1)=3.",
        "zh": "由韦达定理，e1=(-1)^1·(-3)/(1)=3."
      }
    },
    {
      "id": "c01-t01-q15",
      "question": {
        "en": "For x^2 - 4x - 21=0, find the sum of the squares of all roots.",
        "zh": "对方程 x^2 - 4x - 21=0，求所有根的平方和。"
      },
      "options": [
        {
          "en": "59",
          "zh": "59"
        },
        {
          "en": "57",
          "zh": "57"
        },
        {
          "en": "58",
          "zh": "58"
        },
        {
          "en": "-58",
          "zh": "-58"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Vieta gives e₁=4, e₂=-21. Use Σα²=e₁²−2e₂=58.",
        "zh": "韦达定理给出 e₁=4、e₂=-21；平方和=e₁²−2e₂=58。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Quadratics",
        "zh": "1. 二次方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For 2x^2 - 50=0, find the product of the roots.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>对方程 2x^2 - 50=0，求根之积。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\alpha+\\beta=-b/a,\\quad \\alpha\\beta=c/a;\\quad \\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta\\)</p><p>By Vieta, e2=(-1)^2·(-50)/(2)=-25.</p><p><b>Answer: -25</b></p>",
        "zh": "<p><b>方法:</b> \\(\\alpha+\\beta=-b/a,\\quad \\alpha\\beta=c/a;\\quad \\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta\\)</p><p>由韦达定理，e2=(-1)^2·(-50)/(2)=-25.</p><p><b>答案: -25</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Quadratics",
        "zh": "2. 二次方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For x^2 - x - 30=0, find the sum of all pairwise products of roots.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>对方程 x^2 - x - 30=0，求两两根乘积之和。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\alpha+\\beta=-b/a,\\quad \\alpha\\beta=c/a;\\quad \\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta\\)</p><p>By Vieta, e2=(-1)^2·(-30)/(1)=-30.</p><p><b>Answer: -30</b></p>",
        "zh": "<p><b>方法:</b> \\(\\alpha+\\beta=-b/a,\\quad \\alpha\\beta=c/a;\\quad \\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta\\)</p><p>由韦达定理，e2=(-1)^2·(-30)/(1)=-30.</p><p><b>答案: -30</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Quadratics",
        "zh": "3. 二次方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For 2x^2 - 4x - 70=0, find the sum of the roots.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>对方程 2x^2 - 4x - 70=0，求根之和。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\alpha+\\beta=-b/a,\\quad \\alpha\\beta=c/a;\\quad \\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta\\)</p><p>By Vieta, e1=(-1)^1·(-4)/(2)=2.</p><p><b>Answer: 2</b></p>",
        "zh": "<p><b>方法:</b> \\(\\alpha+\\beta=-b/a,\\quad \\alpha\\beta=c/a;\\quad \\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta\\)</p><p>由韦达定理，e1=(-1)^1·(-4)/(2)=2.</p><p><b>答案: 2</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Quadratics",
        "zh": "4. 二次方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For x^2 - 3x - 40=0, find the sum of the squares of all roots.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>对方程 x^2 - 3x - 40=0，求所有根的平方和。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\alpha+\\beta=-b/a,\\quad \\alpha\\beta=c/a;\\quad \\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta\\)</p><p>Vieta gives e₁=3, e₂=-40. Use Σα²=e₁²−2e₂=89.</p><p><b>Answer: 89</b></p>",
        "zh": "<p><b>方法:</b> \\(\\alpha+\\beta=-b/a,\\quad \\alpha\\beta=c/a;\\quad \\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta\\)</p><p>韦达定理给出 e₁=3、e₂=-40；平方和=e₁²−2e₂=89。</p><p><b>答案: 89</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Quadratics",
        "zh": "5. 二次方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For 2x^2 - 2x - 4=0, find the sum of all pairwise products of roots.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>对方程 2x^2 - 2x - 4=0，求两两根乘积之和。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\alpha+\\beta=-b/a,\\quad \\alpha\\beta=c/a;\\quad \\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta\\)</p><p>By Vieta, e2=(-1)^2·(-4)/(2)=-2.</p><p><b>Answer: -2</b></p>",
        "zh": "<p><b>方法:</b> \\(\\alpha+\\beta=-b/a,\\quad \\alpha\\beta=c/a;\\quad \\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta\\)</p><p>由韦达定理，e2=(-1)^2·(-4)/(2)=-2.</p><p><b>答案: -2</b></p>"
      }
    }
  ],
  "references": []
};
