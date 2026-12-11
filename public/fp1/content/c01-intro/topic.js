window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c01-intro"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c01-review). It is not this FP1 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c01-review）视频，并非本节 FP1 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "What are polynomials? · Explore 1",
        "zh": "什么是多项式？ · 探究 1"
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
    "en": "<h2>What are polynomials?</h2><h3>01 · Learning objectives</h3><ul><li>Explain and apply Quadratics.</li><li>Explain and apply Cubics.</li><li>Explain and apply Quartics.</li><li>Explain and apply Substitutions.</li></ul><h3>02 · Core concepts and derivation</h3><h4>1.1 Quadratics</h4><p>For a quadratic ax²+bx+c=0 with a≠0, comparing coefficients after factorisation gives the sum and product of its roots. The identities hold even for complex roots.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\alpha+\\beta=-b/a,\\quad \\alpha\\beta=c/a;\\quad \\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta\\)</div><h4>1.2 Cubics</h4><p>A cubic has three complex roots counted with multiplicity. The elementary symmetric sums are obtained by expanding a(x−α)(x−β)(x−γ).</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\alpha+\\beta+\\gamma=-b/a,\\quad \\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=c/a,\\quad \\alpha\\beta\\gamma=-d/a\\)</div><h4>1.3 Quartics</h4><p>Expand the product of four linear factors. Coefficients alternate in sign and describe all elementary symmetric sums, from single roots to their full product.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(e_1=-b/a,\\ e_2=c/a,\\ e_3=-d/a,\\ e_4=e/a\\)</div><h4>1.4 Substitutions</h4><p>To form an equation for transformed roots, substitute the inverse transformation into the original equation. Clear denominators and check excluded values for reciprocal roots.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(y=kx+h\\Rightarrow P((y-h)/k)=0;\\quad y=1/x\\Rightarrow y^mP(1/y)=0\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>For x^2 - x - 2=0, find the sum of the roots.</p><p>By Vieta, e1=(-1)^1·(-1)/(1)=1.</p><p><b>Answer: 1</b></p><h4>Example 2</h4><p>For x^3 - 3x^2 + 4=0, find the sum of the roots.</p><p>By Vieta, e1=(-1)^1·(-3)/(1)=3.</p><p><b>Answer: 3</b></p><h4>Example 3</h4><p>For x^4 + x^3 - 12x^2 + 4x + 16=0, find the sum of the roots.</p><p>By Vieta, e1=(-1)^1·(1)/(1)=-1.</p><p><b>Answer: -1</b></p><h4>Example 4</h4><p>Roots α, β satisfy x^2 - x - 2=0. For the monic equation with roots α+2, β+2, find the constant term.</p><p>Substitute x=y−2, clear denominators and divide by the leading coefficient: y^2 - 5y + 4=0. The requested coefficient is 4.</p><p><b>Answer: 4</b></p><h3>04 · Common errors</h3><ul><li>Do not omit the leading coefficient or the minus sign.</li><li>The middle sum is a sum of pairwise products, not the product of all roots.</li><li>A quartic need not have four distinct real roots.</li><li>For roots α+h, substitute x=y−h, not y+h.</li></ul><h3>05 · Independent practice</h3><p>Try the two learning modes: interactive exploration and one-question-at-a-time mastery practice. Then complete the original exam-style questions without looking at the solutions. Source alignment: textbook contents only.</p>",
    "zh": "<h2>什么是多项式？</h2><h3>01 · 学习目标</h3><ul><li>理解并运用二次方程。</li><li>理解并运用三次方程。</li><li>理解并运用四次方程。</li><li>理解并运用根的变换与代换。</li></ul><h3>02 · 核心知识与推导思路</h3><h4>1.1 二次方程</h4><p>对于 a≠0 的二次方程，因式分解后比较系数可得两根之和与积；复根也适用。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\alpha+\\beta=-b/a,\\quad \\alpha\\beta=c/a;\\quad \\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta\\)</div><h4>1.2 三次方程</h4><p>三次方程按重数计算有三个复根。展开因式乘积得到基本对称和。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\alpha+\\beta+\\gamma=-b/a,\\quad \\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=c/a,\\quad \\alpha\\beta\\gamma=-d/a\\)</div><h4>1.3 四次方程</h4><p>展开四个一次因式；系数符号交替，对应单根之和、两两乘积和、三根乘积和及四根积。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(e_1=-b/a,\\ e_2=c/a,\\ e_3=-d/a,\\ e_4=e/a\\)</div><h4>1.4 根的变换与代换</h4><p>构造变换后根的方程时，将反变换代入原方程；倒数变换须清除分母并检查排除值。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(y=kx+h\\Rightarrow P((y-h)/k)=0;\\quad y=1/x\\Rightarrow y^mP(1/y)=0\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>对方程 x^2 - x - 2=0，求根之和。</p><p>由韦达定理，e1=(-1)^1·(-1)/(1)=1.</p><p><b>答案: 1</b></p><h4>例题 2</h4><p>对方程 x^3 - 3x^2 + 4=0，求根之和。</p><p>由韦达定理，e1=(-1)^1·(-3)/(1)=3.</p><p><b>答案: 3</b></p><h4>例题 3</h4><p>对方程 x^4 + x^3 - 12x^2 + 4x + 16=0，求根之和。</p><p>由韦达定理，e1=(-1)^1·(1)/(1)=-1.</p><p><b>答案: -1</b></p><h4>例题 4</h4><p>α、β 是 x^2 - x - 2=0 的根。以 α+2, β+2 为根的首一方程中，求常数项。</p><p>代入 x=y−2，清除分母并化为首一：y^2 - 5y + 4=0，所求系数为 4。</p><p><b>答案: 4</b></p><h3>04 · 常见错误</h3><ul><li>不要遗漏首项系数或负号。</li><li>中间系数对应两两乘积之和，而非三根之积。</li><li>四次方程不一定有四个不同实根。</li><li>若新根为 α+h，应代入 x=y−h 而非 y+h。</li></ul><h3>05 · 自主练习</h3><p>先通过互动实验探究，再逐题完成错题循环测评。独立做完原创考试风格练习后再看解析。教材依据仅为所提供的目录。</p>"
  },
  "quiz": [
    {
      "id": "c01-intro-q01",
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
          "en": "b/a",
          "zh": "b/a"
        },
        {
          "en": "c/a",
          "zh": "c/a"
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
      "id": "c01-intro-q02",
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
          "en": "c",
          "zh": "c"
        },
        {
          "en": "−b",
          "zh": "−b"
        },
        {
          "en": "d",
          "zh": "d"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "A cubic has three complex roots counted with multiplicity. The elementary symmetric sums are obtained by expanding a(x−α)(x−β)(x−γ). The middle sum is a sum of pairwise products, not the product of all roots.",
        "zh": "三次方程按重数计算有三个复根。展开因式乘积得到基本对称和。 中间系数对应两两乘积之和，而非三根之积。"
      }
    },
    {
      "id": "c01-intro-q03",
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
          "en": "−e/a",
          "zh": "−e/a"
        },
        {
          "en": "d/a",
          "zh": "d/a"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Expand the product of four linear factors. Coefficients alternate in sign and describe all elementary symmetric sums, from single roots to their full product. A quartic need not have four distinct real roots.",
        "zh": "展开四个一次因式；系数符号交替，对应单根之和、两两乘积和、三根乘积和及四根积。 四次方程不一定有四个不同实根。"
      }
    },
    {
      "id": "c01-intro-q04",
      "question": {
        "en": "For roots shifted by +3, what substitution is used?",
        "zh": "根整体加 3，应如何代换？"
      },
      "options": [
        {
          "en": "x=3y",
          "zh": "x=3y"
        },
        {
          "en": "x=y+3",
          "zh": "x=y+3"
        },
        {
          "en": "x=y−3",
          "zh": "x=y−3"
        },
        {
          "en": "x=y/3",
          "zh": "x=y/3"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "To form an equation for transformed roots, substitute the inverse transformation into the original equation. Clear denominators and check excluded values for reciprocal roots. For roots α+h, substitute x=y−h, not y+h.",
        "zh": "构造变换后根的方程时，将反变换代入原方程；倒数变换须清除分母并检查排除值。 若新根为 α+h，应代入 x=y−h 而非 y+h。"
      }
    },
    {
      "id": "c01-intro-q05",
      "question": {
        "en": "For x^2 - x - 12=0, find the product of the roots.",
        "zh": "对方程 x^2 - x - 12=0，求根之积。"
      },
      "options": [
        {
          "en": "12",
          "zh": "12"
        },
        {
          "en": "-13",
          "zh": "-13"
        },
        {
          "en": "-12",
          "zh": "-12"
        },
        {
          "en": "-11",
          "zh": "-11"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "By Vieta, e2=(-1)^2·(-12)/(1)=-12.",
        "zh": "由韦达定理，e2=(-1)^2·(-12)/(1)=-12."
      }
    },
    {
      "id": "c01-intro-q06",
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
          "en": "-49",
          "zh": "-49"
        },
        {
          "en": "-48",
          "zh": "-48"
        },
        {
          "en": "-47",
          "zh": "-47"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "By Vieta, e3=(-1)^3·(48)/(1)=-48.",
        "zh": "由韦达定理，e3=(-1)^3·(48)/(1)=-48."
      }
    },
    {
      "id": "c01-intro-q07",
      "question": {
        "en": "For x^4 + x^3 - 38x^2 + 288=0, find the product of the roots.",
        "zh": "对方程 x^4 + x^3 - 38x^2 + 288=0，求根之积。"
      },
      "options": [
        {
          "en": "-288",
          "zh": "-288"
        },
        {
          "en": "288",
          "zh": "288"
        },
        {
          "en": "289",
          "zh": "289"
        },
        {
          "en": "287",
          "zh": "287"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "By Vieta, e4=(-1)^4·(288)/(1)=288.",
        "zh": "由韦达定理，e4=(-1)^4·(288)/(1)=288."
      }
    },
    {
      "id": "c01-intro-q08",
      "question": {
        "en": "Roots α, β satisfy x^2 - x - 12=0. For the monic equation with roots 2α, 2β, find the constant term.",
        "zh": "α、β 是 x^2 - x - 12=0 的根。以 2α, 2β 为根的首一方程中，求常数项。"
      },
      "options": [
        {
          "en": "-48",
          "zh": "-48"
        },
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
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Substitute x=y/2, clear denominators and divide by the leading coefficient: y^2 - 2y - 48=0. The requested coefficient is -48.",
        "zh": "代入 x=y/2，清除分母并化为首一：y^2 - 2y - 48=0，所求系数为 -48。"
      }
    },
    {
      "id": "c01-intro-q09",
      "question": {
        "en": "For 2x^2 - 4x - 30=0, find the sum of all pairwise products of roots.",
        "zh": "对方程 2x^2 - 4x - 30=0，求两两根乘积之和。"
      },
      "options": [
        {
          "en": "-14",
          "zh": "-14"
        },
        {
          "en": "-16",
          "zh": "-16"
        },
        {
          "en": "15",
          "zh": "15"
        },
        {
          "en": "-15",
          "zh": "-15"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "By Vieta, e2=(-1)^2·(-30)/(2)=-15.",
        "zh": "由韦达定理，e2=(-1)^2·(-30)/(2)=-15."
      }
    },
    {
      "id": "c01-intro-q10",
      "question": {
        "en": "For 2x^3 - 12x^2 - 14x + 120=0, find the sum of all pairwise products of roots.",
        "zh": "对方程 2x^3 - 12x^2 - 14x + 120=0，求两两根乘积之和。"
      },
      "options": [
        {
          "en": "-8",
          "zh": "-8"
        },
        {
          "en": "-7",
          "zh": "-7"
        },
        {
          "en": "-6",
          "zh": "-6"
        },
        {
          "en": "7",
          "zh": "7"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "By Vieta, e2=(-1)^2·(-14)/(2)=-7.",
        "zh": "由韦达定理，e2=(-1)^2·(-14)/(2)=-7."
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
        "en": "<p>For 2x^2 - 14x - 16=0, find the sum of all pairwise products of roots.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>对方程 2x^2 - 14x - 16=0，求两两根乘积之和。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\alpha+\\beta=-b/a,\\quad \\alpha\\beta=c/a;\\quad \\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta\\)</p><p>By Vieta, e2=(-1)^2·(-16)/(2)=-8.</p><p><b>Answer: -8</b></p>",
        "zh": "<p><b>方法:</b> \\(\\alpha+\\beta=-b/a,\\quad \\alpha\\beta=c/a;\\quad \\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta\\)</p><p>由韦达定理，e2=(-1)^2·(-16)/(2)=-8.</p><p><b>答案: -8</b></p>"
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
        "en": "<p>For x^3 - 3x^2 - 4x + 12=0, find the sum of the roots.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>对方程 x^3 - 3x^2 - 4x + 12=0，求根之和。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\alpha+\\beta+\\gamma=-b/a,\\quad \\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=c/a,\\quad \\alpha\\beta\\gamma=-d/a\\)</p><p>By Vieta, e1=(-1)^1·(-3)/(1)=3.</p><p><b>Answer: 3</b></p>",
        "zh": "<p><b>方法:</b> \\(\\alpha+\\beta+\\gamma=-b/a,\\quad \\alpha\\beta+\\beta\\gamma+\\gamma\\alpha=c/a,\\quad \\alpha\\beta\\gamma=-d/a\\)</p><p>由韦达定理，e1=(-1)^1·(-3)/(1)=3.</p><p><b>答案: 3</b></p>"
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
        "en": "<p>For 2x^4 + 2x^3 - 46x^2 + 6x + 180=0, find the product of the roots.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>对方程 2x^4 + 2x^3 - 46x^2 + 6x + 180=0，求根之积。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(e_1=-b/a,\\ e_2=c/a,\\ e_3=-d/a,\\ e_4=e/a\\)</p><p>By Vieta, e4=(-1)^4·(180)/(2)=90.</p><p><b>Answer: 90</b></p>",
        "zh": "<p><b>方法:</b> \\(e_1=-b/a,\\ e_2=c/a,\\ e_3=-d/a,\\ e_4=e/a\\)</p><p>由韦达定理，e4=(-1)^4·(180)/(2)=90.</p><p><b>答案: 90</b></p>"
      }
    }
  ],
  "references": []
};
