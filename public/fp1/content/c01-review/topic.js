window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c01-review"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c01-t05). It is not this FP1 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c01-t05）视频，并非本节 FP1 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "End-of-chapter review exercise 1 · Explore 1",
        "zh": "第 1 章章末复习 · 探究 1"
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
    "en": "<h2>End-of-chapter review exercise 1</h2><h3>01 · Learning objectives</h3><ul><li>Explain and apply Quadratics.</li><li>Explain and apply Cubics.</li><li>Explain and apply Quartics.</li><li>Explain and apply Substitutions.</li></ul><h3>02 · Core concepts and derivation</h3><h4>1.1 Quadratics</h4><p>For a quadratic ax²+bx+c=0 with a≠0, comparing coefficients after factorisation gives the sum and product of its roots. The identities hold even for complex roots.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\alpha+\\beta=-b/a,\\quad \\alpha\\beta=c/a;\\quad \\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta\\)</div><h4>1.2 Cubics</h4><p>A cubic has three complex roots counted with multiplicity. The elementary symmetric sums are obtained by expanding a(x−α)(x−β)(x−γ).</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\alpha+\\beta+\\gamma=-b/a,\\quad \\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=c/a,\\quad \\alpha\\beta\\gamma=-d/a\\)</div><h4>1.3 Quartics</h4><p>Expand the product of four linear factors. Coefficients alternate in sign and describe all elementary symmetric sums, from single roots to their full product.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(e_1=-b/a,\\ e_2=c/a,\\ e_3=-d/a,\\ e_4=e/a\\)</div><h4>1.4 Substitutions</h4><p>To form an equation for transformed roots, substitute the inverse transformation into the original equation. Clear denominators and check excluded values for reciprocal roots.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(y=kx+h\\Rightarrow P((y-h)/k)=0;\\quad y=1/x\\Rightarrow y^mP(1/y)=0\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>For x^2 - 5x - 6=0, find the sum of the squares of all roots.</p><p>Vieta gives e₁=5, e₂=-6. Use Σα²=e₁²−2e₂=37.</p><p><b>Answer: 37</b></p><h4>Example 2</h4><p>For x^3 - 7x^2 + 4x + 12=0, find the sum of the squares of all roots.</p><p>Vieta gives e₁=7, e₂=4. Use Σα²=e₁²−2e₂=41.</p><p><b>Answer: 41</b></p><h4>Example 3</h4><p>For x^4 + x^3 - 52x^2 + 44x + 96=0, find the sum of the squares of all roots.</p><p>Vieta gives e₁=-1, e₂=-52. Use Σα²=e₁²−2e₂=105.</p><p><b>Answer: 105</b></p><h4>Example 4</h4><p>Roots α, β satisfy x^2 - 5x - 6=0. For the monic equation with roots 2α, 2β, find the constant term.</p><p>Substitute x=y/2, clear denominators and divide by the leading coefficient: y^2 - 10y - 24=0. The requested coefficient is -24.</p><p><b>Answer: -24</b></p><h3>04 · Common errors</h3><ul><li>Do not omit the leading coefficient or the minus sign.</li><li>The middle sum is a sum of pairwise products, not the product of all roots.</li><li>A quartic need not have four distinct real roots.</li><li>For roots α+h, substitute x=y−h, not y+h.</li></ul><h3>05 · Independent practice</h3><p>Try the two learning modes: interactive exploration and one-question-at-a-time mastery practice. Then complete the original exam-style questions without looking at the solutions. Source alignment: textbook contents only.</p>",
    "zh": "<h2>第 1 章章末复习</h2><h3>01 · 学习目标</h3><ul><li>理解并运用二次方程。</li><li>理解并运用三次方程。</li><li>理解并运用四次方程。</li><li>理解并运用根的变换与代换。</li></ul><h3>02 · 核心知识与推导思路</h3><h4>1.1 二次方程</h4><p>对于 a≠0 的二次方程，因式分解后比较系数可得两根之和与积；复根也适用。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\alpha+\\beta=-b/a,\\quad \\alpha\\beta=c/a;\\quad \\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta\\)</div><h4>1.2 三次方程</h4><p>三次方程按重数计算有三个复根。展开因式乘积得到基本对称和。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\alpha+\\beta+\\gamma=-b/a,\\quad \\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=c/a,\\quad \\alpha\\beta\\gamma=-d/a\\)</div><h4>1.3 四次方程</h4><p>展开四个一次因式；系数符号交替，对应单根之和、两两乘积和、三根乘积和及四根积。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(e_1=-b/a,\\ e_2=c/a,\\ e_3=-d/a,\\ e_4=e/a\\)</div><h4>1.4 根的变换与代换</h4><p>构造变换后根的方程时，将反变换代入原方程；倒数变换须清除分母并检查排除值。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(y=kx+h\\Rightarrow P((y-h)/k)=0;\\quad y=1/x\\Rightarrow y^mP(1/y)=0\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>对方程 x^2 - 5x - 6=0，求所有根的平方和。</p><p>韦达定理给出 e₁=5、e₂=-6；平方和=e₁²−2e₂=37。</p><p><b>答案: 37</b></p><h4>例题 2</h4><p>对方程 x^3 - 7x^2 + 4x + 12=0，求所有根的平方和。</p><p>韦达定理给出 e₁=7、e₂=4；平方和=e₁²−2e₂=41。</p><p><b>答案: 41</b></p><h4>例题 3</h4><p>对方程 x^4 + x^3 - 52x^2 + 44x + 96=0，求所有根的平方和。</p><p>韦达定理给出 e₁=-1、e₂=-52；平方和=e₁²−2e₂=105。</p><p><b>答案: 105</b></p><h4>例题 4</h4><p>α、β 是 x^2 - 5x - 6=0 的根。以 2α, 2β 为根的首一方程中，求常数项。</p><p>代入 x=y/2，清除分母并化为首一：y^2 - 10y - 24=0，所求系数为 -24。</p><p><b>答案: -24</b></p><h3>04 · 常见错误</h3><ul><li>不要遗漏首项系数或负号。</li><li>中间系数对应两两乘积之和，而非三根之积。</li><li>四次方程不一定有四个不同实根。</li><li>若新根为 α+h，应代入 x=y−h 而非 y+h。</li></ul><h3>05 · 自主练习</h3><p>先通过互动实验探究，再逐题完成错题循环测评。独立做完原创考试风格练习后再看解析。教材依据仅为所提供的目录。</p>"
  },
  "quiz": [
    {
      "id": "c01-review-q01",
      "question": {
        "en": "For ax²+bx+c=0, what is the sum of roots?",
        "zh": "方程 ax²+bx+c=0 的根之和？"
      },
      "options": [
        {
          "en": "−c/a",
          "zh": "−c/a"
        },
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
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "For a quadratic ax²+bx+c=0 with a≠0, comparing coefficients after factorisation gives the sum and product of its roots. The identities hold even for complex roots. Do not omit the leading coefficient or the minus sign.",
        "zh": "对于 a≠0 的二次方程，因式分解后比较系数可得两根之和与积；复根也适用。 不要遗漏首项系数或负号。"
      }
    },
    {
      "id": "c01-review-q02",
      "question": {
        "en": "For x³+bx²+cx+d=0, what is the product of roots?",
        "zh": "三次首一方程根之积？"
      },
      "options": [
        {
          "en": "−d",
          "zh": "−d"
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
          "en": "c",
          "zh": "c"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "A cubic has three complex roots counted with multiplicity. The elementary symmetric sums are obtained by expanding a(x−α)(x−β)(x−γ). The middle sum is a sum of pairwise products, not the product of all roots.",
        "zh": "三次方程按重数计算有三个复根。展开因式乘积得到基本对称和。 中间系数对应两两乘积之和，而非三根之积。"
      }
    },
    {
      "id": "c01-review-q03",
      "question": {
        "en": "What is the product of roots of ax⁴+bx³+cx²+dx+e=0?",
        "zh": "四次方程根之积？"
      },
      "options": [
        {
          "en": "−e/a",
          "zh": "−e/a"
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
          "en": "−b/a",
          "zh": "−b/a"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Expand the product of four linear factors. Coefficients alternate in sign and describe all elementary symmetric sums, from single roots to their full product. A quartic need not have four distinct real roots.",
        "zh": "展开四个一次因式；系数符号交替，对应单根之和、两两乘积和、三根乘积和及四根积。 四次方程不一定有四个不同实根。"
      }
    },
    {
      "id": "c01-review-q04",
      "question": {
        "en": "For roots shifted by +3, what substitution is used?",
        "zh": "根整体加 3，应如何代换？"
      },
      "options": [
        {
          "en": "x=y−3",
          "zh": "x=y−3"
        },
        {
          "en": "x=3y",
          "zh": "x=3y"
        },
        {
          "en": "x=y+3",
          "zh": "x=y+3"
        },
        {
          "en": "x=y/3",
          "zh": "x=y/3"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "To form an equation for transformed roots, substitute the inverse transformation into the original equation. Clear denominators and check excluded values for reciprocal roots. For roots α+h, substitute x=y−h, not y+h.",
        "zh": "构造变换后根的方程时，将反变换代入原方程；倒数变换须清除分母并检查排除值。 若新根为 α+h，应代入 x=y−h 而非 y+h。"
      }
    },
    {
      "id": "c01-review-q05",
      "question": {
        "en": "For x^2 - 3x - 28=0, find the sum of all pairwise products of roots.",
        "zh": "对方程 x^2 - 3x - 28=0，求两两根乘积之和。"
      },
      "options": [
        {
          "en": "-28",
          "zh": "-28"
        },
        {
          "en": "-27",
          "zh": "-27"
        },
        {
          "en": "-29",
          "zh": "-29"
        },
        {
          "en": "28",
          "zh": "28"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "By Vieta, e2=(-1)^2·(-28)/(1)=-28.",
        "zh": "由韦达定理，e2=(-1)^2·(-28)/(1)=-28."
      }
    },
    {
      "id": "c01-review-q06",
      "question": {
        "en": "For x^3 - 8x^2 - 13x + 140=0, find the sum of all pairwise products of roots.",
        "zh": "对方程 x^3 - 8x^2 - 13x + 140=0，求两两根乘积之和。"
      },
      "options": [
        {
          "en": "-14",
          "zh": "-14"
        },
        {
          "en": "13",
          "zh": "13"
        },
        {
          "en": "-13",
          "zh": "-13"
        },
        {
          "en": "-12",
          "zh": "-12"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "By Vieta, e2=(-1)^2·(-13)/(1)=-13.",
        "zh": "由韦达定理，e2=(-1)^2·(-13)/(1)=-13."
      }
    },
    {
      "id": "c01-review-q07",
      "question": {
        "en": "For x^4 + x^3 - 85x^2 + 23x + 1260=0, find the sum of all pairwise products of roots.",
        "zh": "对方程 x^4 + x^3 - 85x^2 + 23x + 1260=0，求两两根乘积之和。"
      },
      "options": [
        {
          "en": "-84",
          "zh": "-84"
        },
        {
          "en": "85",
          "zh": "85"
        },
        {
          "en": "-85",
          "zh": "-85"
        },
        {
          "en": "-86",
          "zh": "-86"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "By Vieta, e2=(-1)^2·(-85)/(1)=-85.",
        "zh": "由韦达定理，e2=(-1)^2·(-85)/(1)=-85."
      }
    },
    {
      "id": "c01-review-q08",
      "question": {
        "en": "Roots α, β satisfy x^2 - 3x - 28=0. For the monic equation with roots 1/α, 1/β, find the constant term.",
        "zh": "α、β 是 x^2 - 3x - 28=0 的根。以 1/α, 1/β 为根的首一方程中，求常数项。"
      },
      "options": [
        {
          "en": "1/28",
          "zh": "1/28"
        },
        {
          "en": "27/28",
          "zh": "27/28"
        },
        {
          "en": "-29/28",
          "zh": "-29/28"
        },
        {
          "en": "-1/28",
          "zh": "-1/28"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Substitute x=1/y, clear denominators and divide by the leading coefficient: y^2 + 3y/28 - 1/28=0. The requested coefficient is -1/28.",
        "zh": "代入 x=1/y，清除分母并化为首一：y^2 + 3y/28 - 1/28=0，所求系数为 -1/28。"
      }
    },
    {
      "id": "c01-review-q09",
      "question": {
        "en": "For 2x^2 - 8x - 64=0, find the sum of the roots.",
        "zh": "对方程 2x^2 - 8x - 64=0，求根之和。"
      },
      "options": [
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
        },
        {
          "en": "-4",
          "zh": "-4"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "By Vieta, e1=(-1)^1·(-8)/(2)=4.",
        "zh": "由韦达定理，e1=(-1)^1·(-8)/(2)=4."
      }
    },
    {
      "id": "c01-review-q10",
      "question": {
        "en": "For 2x^3 - 18x^2 - 24x + 320=0, find the sum of the roots.",
        "zh": "对方程 2x^3 - 18x^2 - 24x + 320=0，求根之和。"
      },
      "options": [
        {
          "en": "10",
          "zh": "10"
        },
        {
          "en": "9",
          "zh": "9"
        },
        {
          "en": "-9",
          "zh": "-9"
        },
        {
          "en": "8",
          "zh": "8"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "By Vieta, e1=(-1)^1·(-18)/(2)=9.",
        "zh": "由韦达定理，e1=(-1)^1·(-18)/(2)=9."
      }
    },
    {
      "id": "c01-review-q11",
      "question": {
        "en": "For 2x^4 + 2x^3 - 204x^2 + 80x + 3200=0, find the sum of the roots.",
        "zh": "对方程 2x^4 + 2x^3 - 204x^2 + 80x + 3200=0，求根之和。"
      },
      "options": [
        {
          "en": "-2",
          "zh": "-2"
        },
        {
          "en": "1",
          "zh": "1"
        },
        {
          "en": "0",
          "zh": "0"
        },
        {
          "en": "-1",
          "zh": "-1"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "By Vieta, e1=(-1)^1·(2)/(2)=-1.",
        "zh": "由韦达定理，e1=(-1)^1·(2)/(2)=-1."
      }
    },
    {
      "id": "c01-review-q12",
      "question": {
        "en": "Roots α, β satisfy x^2 - 4x - 32=0. For the monic equation with roots α+5, β+5, find the coefficient of y.",
        "zh": "α、β 是 x^2 - 4x - 32=0 的根。以 α+5, β+5 为根的首一方程中，求y 的系数。"
      },
      "options": [
        {
          "en": "-14",
          "zh": "-14"
        },
        {
          "en": "-15",
          "zh": "-15"
        },
        {
          "en": "14",
          "zh": "14"
        },
        {
          "en": "-13",
          "zh": "-13"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Substitute x=y−5, clear denominators and divide by the leading coefficient: y^2 - 14y + 13=0. The requested coefficient is -14.",
        "zh": "代入 x=y−5，清除分母并化为首一：y^2 - 14y + 13=0，所求系数为 -14。"
      }
    },
    {
      "id": "c01-review-q13",
      "question": {
        "en": "For x^2 + 3x - 10=0, find the product of the roots.",
        "zh": "对方程 x^2 + 3x - 10=0，求根之积。"
      },
      "options": [
        {
          "en": "-9",
          "zh": "-9"
        },
        {
          "en": "-10",
          "zh": "-10"
        },
        {
          "en": "10",
          "zh": "10"
        },
        {
          "en": "-11",
          "zh": "-11"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "By Vieta, e2=(-1)^2·(-10)/(1)=-10.",
        "zh": "由韦达定理，e2=(-1)^2·(-10)/(1)=-10."
      }
    },
    {
      "id": "c01-review-q14",
      "question": {
        "en": "For x^3 - 3x^2 - 28x + 60=0, find the product of the roots.",
        "zh": "对方程 x^3 - 3x^2 - 28x + 60=0，求根之积。"
      },
      "options": [
        {
          "en": "60",
          "zh": "60"
        },
        {
          "en": "-60",
          "zh": "-60"
        },
        {
          "en": "-61",
          "zh": "-61"
        },
        {
          "en": "-59",
          "zh": "-59"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "By Vieta, e3=(-1)^3·(60)/(1)=-60.",
        "zh": "由韦达定理，e3=(-1)^3·(60)/(1)=-60."
      }
    },
    {
      "id": "c01-review-q15",
      "question": {
        "en": "For x^4 + x^3 - 40x^2 - 52x + 240=0, find the product of the roots.",
        "zh": "对方程 x^4 + x^3 - 40x^2 - 52x + 240=0，求根之积。"
      },
      "options": [
        {
          "en": "240",
          "zh": "240"
        },
        {
          "en": "241",
          "zh": "241"
        },
        {
          "en": "-240",
          "zh": "-240"
        },
        {
          "en": "239",
          "zh": "239"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "By Vieta, e4=(-1)^4·(240)/(1)=240.",
        "zh": "由韦达定理，e4=(-1)^4·(240)/(1)=240."
      }
    },
    {
      "id": "c01-review-q16",
      "question": {
        "en": "Roots α, β satisfy x^2 + 3x - 10=0. For the monic equation with roots 2α, 2β, find the constant term.",
        "zh": "α、β 是 x^2 + 3x - 10=0 的根。以 2α, 2β 为根的首一方程中，求常数项。"
      },
      "options": [
        {
          "en": "-40",
          "zh": "-40"
        },
        {
          "en": "40",
          "zh": "40"
        },
        {
          "en": "-39",
          "zh": "-39"
        },
        {
          "en": "-41",
          "zh": "-41"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Substitute x=y/2, clear denominators and divide by the leading coefficient: y^2 + 6y - 40=0. The requested coefficient is -40.",
        "zh": "代入 x=y/2，清除分母并化为首一：y^2 + 6y - 40=0，所求系数为 -40。"
      }
    },
    {
      "id": "c01-review-q17",
      "question": {
        "en": "For x^2 + 2x - 15=0, find the sum of the squares of all roots.",
        "zh": "对方程 x^2 + 2x - 15=0，求所有根的平方和。"
      },
      "options": [
        {
          "en": "35",
          "zh": "35"
        },
        {
          "en": "34",
          "zh": "34"
        },
        {
          "en": "-34",
          "zh": "-34"
        },
        {
          "en": "33",
          "zh": "33"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Vieta gives e₁=-2, e₂=-15. Use Σα²=e₁²−2e₂=34.",
        "zh": "韦达定理给出 e₁=-2、e₂=-15；平方和=e₁²−2e₂=34。"
      }
    },
    {
      "id": "c01-review-q18",
      "question": {
        "en": "For x^3 - 4x^2 - 27x + 90=0, find the sum of the squares of all roots.",
        "zh": "对方程 x^3 - 4x^2 - 27x + 90=0，求所有根的平方和。"
      },
      "options": [
        {
          "en": "71",
          "zh": "71"
        },
        {
          "en": "69",
          "zh": "69"
        },
        {
          "en": "70",
          "zh": "70"
        },
        {
          "en": "-70",
          "zh": "-70"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Vieta gives e₁=4, e₂=-27. Use Σα²=e₁²−2e₂=70.",
        "zh": "韦达定理给出 e₁=4、e₂=-27；平方和=e₁²−2e₂=70。"
      }
    },
    {
      "id": "c01-review-q19",
      "question": {
        "en": "For x^4 + x^3 - 47x^2 - 45x + 450=0, find the sum of the squares of all roots.",
        "zh": "对方程 x^4 + x^3 - 47x^2 - 45x + 450=0，求所有根的平方和。"
      },
      "options": [
        {
          "en": "95",
          "zh": "95"
        },
        {
          "en": "94",
          "zh": "94"
        },
        {
          "en": "96",
          "zh": "96"
        },
        {
          "en": "-95",
          "zh": "-95"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Vieta gives e₁=-1, e₂=-47. Use Σα²=e₁²−2e₂=95.",
        "zh": "韦达定理给出 e₁=-1、e₂=-47；平方和=e₁²−2e₂=95。"
      }
    },
    {
      "id": "c01-review-q20",
      "question": {
        "en": "Roots α, β satisfy x^2 + 2x - 15=0. For the monic equation with roots 1/α, 1/β, find the coefficient of y.",
        "zh": "α、β 是 x^2 + 2x - 15=0 的根。以 1/α, 1/β 为根的首一方程中，求y 的系数。"
      },
      "options": [
        {
          "en": "2/15",
          "zh": "2/15"
        },
        {
          "en": "-17/15",
          "zh": "-17/15"
        },
        {
          "en": "-2/15",
          "zh": "-2/15"
        },
        {
          "en": "13/15",
          "zh": "13/15"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Substitute x=1/y, clear denominators and divide by the leading coefficient: y^2 - 2y/15 - 1/15=0. The requested coefficient is -2/15.",
        "zh": "代入 x=1/y，清除分母并化为首一：y^2 - 2y/15 - 1/15=0，所求系数为 -2/15。"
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
        "en": "<p>For 2x^2 - 2x - 24=0, find the sum of the roots.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>对方程 2x^2 - 2x - 24=0，求根之和。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\alpha+\\beta=-b/a,\\quad \\alpha\\beta=c/a;\\quad \\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta\\)</p><p>By Vieta, e1=(-1)^1·(-2)/(2)=1.</p><p><b>Answer: 1</b></p>",
        "zh": "<p><b>方法:</b> \\(\\alpha+\\beta=-b/a,\\quad \\alpha\\beta=c/a;\\quad \\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta\\)</p><p>由韦达定理，e1=(-1)^1·(-2)/(2)=1.</p><p><b>答案: 1</b></p>"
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
        "en": "<p>For x^3 - 6x^2 - 7x + 60=0, find the product of the roots.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>对方程 x^3 - 6x^2 - 7x + 60=0，求根之积。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\alpha+\\beta+\\gamma=-b/a,\\quad \\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=c/a,\\quad \\alpha\\beta\\gamma=-d/a\\)</p><p>By Vieta, e3=(-1)^3·(60)/(1)=-60.</p><p><b>Answer: -60</b></p>",
        "zh": "<p><b>方法:</b> \\(\\alpha+\\beta+\\gamma=-b/a,\\quad \\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=c/a,\\quad \\alpha\\beta\\gamma=-d/a\\)</p><p>由韦达定理，e3=(-1)^3·(60)/(1)=-60.</p><p><b>答案: -60</b></p>"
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
        "en": "<p>For 2x^4 + 2x^3 - 124x^2 + 48x + 1152=0, find the sum of all pairwise products of roots.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>对方程 2x^4 + 2x^3 - 124x^2 + 48x + 1152=0，求两两根乘积之和。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(e_1=-b/a,\\ e_2=c/a,\\ e_3=-d/a,\\ e_4=e/a\\)</p><p>By Vieta, e2=(-1)^2·(-124)/(2)=-62.</p><p><b>Answer: -62</b></p>",
        "zh": "<p><b>方法:</b> \\(e_1=-b/a,\\ e_2=c/a,\\ e_3=-d/a,\\ e_4=e/a\\)</p><p>由韦达定理，e2=(-1)^2·(-124)/(2)=-62.</p><p><b>答案: -62</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Substitutions",
        "zh": "4. 根的变换与代换"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Roots α, β satisfy x^2 - 4x - 21=0. For the monic equation with roots α+4, β+4, find the constant term.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>α、β 是 x^2 - 4x - 21=0 的根。以 α+4, β+4 为根的首一方程中，求常数项。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(y=kx+h\\Rightarrow P((y-h)/k)=0;\\quad y=1/x\\Rightarrow y^mP(1/y)=0\\)</p><p>Substitute x=y−4, clear denominators and divide by the leading coefficient: y^2 - 12y + 11=0. The requested coefficient is 11.</p><p><b>Answer: 11</b></p>",
        "zh": "<p><b>方法:</b> \\(y=kx+h\\Rightarrow P((y-h)/k)=0;\\quad y=1/x\\Rightarrow y^mP(1/y)=0\\)</p><p>代入 x=y−4，清除分母并化为首一：y^2 - 12y + 11=0，所求系数为 11。</p><p><b>答案: 11</b></p>"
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
        "en": "<p>For 2x^2 - 10x - 48=0, find the product of the roots.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>对方程 2x^2 - 10x - 48=0，求根之积。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\alpha+\\beta=-b/a,\\quad \\alpha\\beta=c/a;\\quad \\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta\\)</p><p>By Vieta, e2=(-1)^2·(-48)/(2)=-24.</p><p><b>Answer: -24</b></p>",
        "zh": "<p><b>方法:</b> \\(\\alpha+\\beta=-b/a,\\quad \\alpha\\beta=c/a;\\quad \\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta\\)</p><p>由韦达定理，e2=(-1)^2·(-48)/(2)=-24.</p><p><b>答案: -24</b></p>"
      }
    },
    {
      "title": {
        "en": "6. Cubics",
        "zh": "6. 三次方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For x^3 - 3x^2 - 18x + 40=0, find the sum of all pairwise products of roots.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>对方程 x^3 - 3x^2 - 18x + 40=0，求两两根乘积之和。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\alpha+\\beta+\\gamma=-b/a,\\quad \\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=c/a,\\quad \\alpha\\beta\\gamma=-d/a\\)</p><p>By Vieta, e2=(-1)^2·(-18)/(1)=-18.</p><p><b>Answer: -18</b></p>",
        "zh": "<p><b>方法:</b> \\(\\alpha+\\beta+\\gamma=-b/a,\\quad \\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=c/a,\\quad \\alpha\\beta\\gamma=-d/a\\)</p><p>由韦达定理，e2=(-1)^2·(-18)/(1)=-18.</p><p><b>答案: -18</b></p>"
      }
    }
  ],
  "references": []
};
