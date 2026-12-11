window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c01-review"] = {
  "videos": [
    {
      "title": {
        "en": "End-of-chapter review exercise 1 · temporary S1 preview",
        "zh": "第 1 章章末复习 · S1 临时占位视频"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Placeholder from S1 (cumulative frequency graphs). This is not a P1 teaching video; replace with the matching P1 video before public release.",
        "zh": "借用 S1 累积频数图视频占位，并非 P1 本课视频；正式发布前请替换成相应 P1 视频。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "End-of-chapter review exercise 1 · Mixed visual review",
        "zh": "第 1 章章末复习 · 综合可视化复习"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Interactive case slider, mathematical graph, prediction and worked solution.",
        "zh": "情境滑块、数学图像、答案预测与详细推导。"
      }
    }
  ],
  "notes": {
    "en": "<h2>End-of-chapter review exercise 1</h2><p>Review the following concepts and methods.</p><h3><a href=\"#c01-t01\">1.1 Solving quadratic equations by factorisation</a></h3><p>Rewrite the equation with zero on one side, factorise, then apply the zero-product rule.</p><p>\\((x-p)(x-q)=0\\Rightarrow x=p\\text{ or }x=q\\)</p><p>Do not divide by an expression that may equal zero.</p><h3><a href=\"#c01-t02\">1.2 Completing the square</a></h3><p>Halve the coefficient of x after making the leading coefficient one; add and subtract its square.</p><p>\\(ax^2+bx+c=a\\left(x+\\frac b{2a}\\right)^2+c-\\frac{b^2}{4a}\\)</p><p>When the leading coefficient is not one, factor it out first.</p><h3><a href=\"#c01-t03\">1.3 The quadratic formula</a></h3><p>Use the quadratic formula when factorisation is difficult. The discriminant controls whether real roots exist.</p><p>\\(x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}\\)</p><p>The denominator is 2a for the entire numerator.</p><h3><a href=\"#c01-t04\">1.4 Solving simultaneous equations (one linear and one quadratic)</a></h3><p>Substitute the linear equation into the quadratic equation; solve for x and recover y for each root.</p><p>\\(y=f(x),\\ y=mx+c\\Rightarrow f(x)=mx+c\\)</p><p>Report paired coordinates rather than two unpaired lists.</p><h3><a href=\"#c01-t05\">1.5 Solving more complex quadratic equations</a></h3><p>Use a substitution such as u=x²; solve the quadratic in u and enforce the allowed values of u.</p><p>\\(u=x^2\\geq0,\\quad x=\\pm\\sqrt u\\)</p><p>Negative values of x² cannot produce real solutions.</p><h3><a href=\"#c01-t06\">1.6 Maximum and minimum values of a quadratic function</a></h3><p>The vertex form gives the turning point. A positive leading coefficient gives a minimum; a negative one gives a maximum.</p><p>\\(y=a(x-h)^2+k\\Rightarrow (h,k)\\)</p><p>Distinguish the extremum value k from its location h.</p><h3><a href=\"#c01-t07\">1.7 Solving quadratic inequalities</a></h3><p>Find boundary roots; use the sign of the leading coefficient and test intervals.</p><p>\\((x-p)(x-q)<0\\Rightarrow p<x<q\\quad(p<q)\\)</p><p>Strict inequalities exclude endpoints.</p><h3><a href=\"#c01-t08\">1.8 The number of roots of a quadratic equation</a></h3><p>The discriminant is positive for two distinct real roots, zero for a repeated root, negative for no real root.</p><p>\\(\\Delta=b^2-4ac\\)</p><p>Zero discriminant gives one distinct real root, not two distinct roots.</p><h3><a href=\"#c01-t09\">1.9 Intersection of a line and a quadratic curve</a></h3><p>Equate line and curve and use the resulting discriminant to decide whether they intersect or touch.</p><p>\\(f(x)=mx+c,\\quad \\Delta=0\\text{ for tangency}\\)</p><p>The tangent condition applies to the equation after substitution.</p>",
    "zh": "<h2>第 1 章章末复习</h2><p>本页复习覆盖以下知识点。</p><h3><a href=\"#c01-t01\">1.1 因式分解法解二次方程</a></h3><p>将方程整理为一边等于零，因式分解，再用零乘积法则。</p><p>\\((x-p)(x-q)=0\\Rightarrow x=p\\text{ or }x=q\\)</p><p>不要除以可能为零的含未知数的式子。</p><h3><a href=\"#c01-t02\">1.2 配方法</a></h3><p>先使二次项系数为1，一次项系数减半后平方，再加上并减去该平方。</p><p>\\(ax^2+bx+c=a\\left(x+\\frac b{2a}\\right)^2+c-\\frac{b^2}{4a}\\)</p><p>二次项系数不为1时，先提取系数。</p><h3><a href=\"#c01-t03\">1.3 求根公式</a></h3><p>难以因式分解时使用求根公式。判别式决定是否存在实根。</p><p>\\(x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}\\)</p><p>整个分子都要除以 2a。</p><h3><a href=\"#c01-t04\">1.4 一次与二次联立方程</a></h3><p>将一次方程代入二次方程，解出 x，再逐一求 y。</p><p>\\(y=f(x),\\ y=mx+c\\Rightarrow f(x)=mx+c\\)</p><p>答案应为对应坐标对。</p><h3><a href=\"#c01-t05\">1.5 解可化为二次方程的方程</a></h3><p>设 u=x² 等，将原式化为关于 u 的二次方程，并检验 u 的范围。</p><p>\\(u=x^2\\geq0,\\quad x=\\pm\\sqrt u\\)</p><p>x² 的负值不能产生实数解。</p><h3><a href=\"#c01-t06\">1.6 二次函数的最大值与最小值</a></h3><p>顶点式直接给出顶点。二次项系数正时有最小值，负时有最大值。</p><p>\\(y=a(x-h)^2+k\\Rightarrow (h,k)\\)</p><p>区别最值 k 与取得最值的位置 h。</p><h3><a href=\"#c01-t07\">1.7 解二次不等式</a></h3><p>先求边界根，根据二次项系数及区间符号确定解集。</p><p>\\((x-p)(x-q)<0\\Rightarrow p<x<q\\quad(p<q)\\)</p><p>严格不等式不包含端点。</p><h3><a href=\"#c01-t08\">1.8 二次方程实根个数</a></h3><p>判别式大于零有两个不同实根，等于零有重根，小于零无实根。</p><p>\\(\\Delta=b^2-4ac\\)</p><p>判别式为零时只有一个不同的实根。</p><h3><a href=\"#c01-t09\">1.9 直线与二次曲线的交点</a></h3><p>联立直线与曲线，用所得二次方程的判别式判断交点数或相切。</p><p>\\(f(x)=mx+c,\\quad \\Delta=0\\text{ for tangency}\\)</p><p>相切条件应施加在联立后的方程上。</p>"
  },
  "quiz": [
    {
      "id": "c01-review-q01",
      "question": {
        "en": "Solve \\(x^{2} + 6 x - 135\\)=0.",
        "zh": "解方程 \\(x^{2} + 6 x - 135\\)=0。"
      },
      "options": [
        {
          "en": "\\(\\left( -9, \\  15\\right)\\)",
          "zh": "\\(\\left( -9, \\  15\\right)\\)"
        },
        {
          "en": "\\(\\left( 9, \\  -15\\right)\\)",
          "zh": "\\(\\left( 9, \\  -15\\right)\\)"
        },
        {
          "en": "\\(\\left( -9, \\  -15\\right)\\)",
          "zh": "\\(\\left( -9, \\  -15\\right)\\)"
        },
        {
          "en": "\\(\\left( 9, \\  15\\right)\\)",
          "zh": "\\(\\left( 9, \\  15\\right)\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Factorise as \\(\\left(x - 9\\right) \\left(x + 15\\right)\\)=0. Set each factor equal to zero: the roots are \\(\\left( 9, \\  -15\\right)\\).",
        "zh": "分解为 \\(\\left(x - 9\\right) \\left(x + 15\\right)\\)=0，分别令两因式为零，得 \\(\\left( 9, \\  -15\\right)\\)。"
      }
    },
    {
      "id": "c01-review-q02",
      "question": {
        "en": "Solve \\(x^{2} + 12 x - 28\\)=0.",
        "zh": "解方程 \\(x^{2} + 12 x - 28\\)=0。"
      },
      "options": [
        {
          "en": "\\(\\left( -2, \\  -14\\right)\\)",
          "zh": "\\(\\left( -2, \\  -14\\right)\\)"
        },
        {
          "en": "\\(\\left( -2, \\  14\\right)\\)",
          "zh": "\\(\\left( -2, \\  14\\right)\\)"
        },
        {
          "en": "\\(\\left( 2, \\  14\\right)\\)",
          "zh": "\\(\\left( 2, \\  14\\right)\\)"
        },
        {
          "en": "\\(\\left( 2, \\  -14\\right)\\)",
          "zh": "\\(\\left( 2, \\  -14\\right)\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Factorise as \\(\\left(x - 2\\right) \\left(x + 14\\right)\\)=0. Set each factor equal to zero: the roots are \\(\\left( 2, \\  -14\\right)\\).",
        "zh": "分解为 \\(\\left(x - 2\\right) \\left(x + 14\\right)\\)=0，分别令两因式为零，得 \\(\\left( 2, \\  -14\\right)\\)。"
      }
    },
    {
      "id": "c01-review-q03",
      "question": {
        "en": "Write \\(x^{2} + 8 x + 22\\) in completed-square form.",
        "zh": "将 \\(x^{2} + 8 x + 22\\) 写成配方形式。"
      },
      "options": [
        {
          "en": "\\(\\left(x + 4\\right)^{2} - 6\\)",
          "zh": "\\(\\left(x + 4\\right)^{2} - 6\\)"
        },
        {
          "en": "\\(\\left(x + 8\\right)^{2} + 6\\)",
          "zh": "\\(\\left(x + 8\\right)^{2} + 6\\)"
        },
        {
          "en": "\\(\\left(x - 4\\right)^{2} + 6\\)",
          "zh": "\\(\\left(x - 4\\right)^{2} + 6\\)"
        },
        {
          "en": "\\(\\left(x + 4\\right)^{2} + 6\\)",
          "zh": "\\(\\left(x + 4\\right)^{2} + 6\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Half the linear coefficient is \\(4\\). Add and subtract \\(16\\) to obtain \\(\\left(x + 4\\right)^{2} + 6\\).",
        "zh": "一次项系数的一半为 \\(4\\)，加减 \\(16\\)，得到 \\(\\left(x + 4\\right)^{2} + 6\\)。"
      }
    },
    {
      "id": "c01-review-q04",
      "question": {
        "en": "Write \\(x^{2} + 22 x + 126\\) in completed-square form.",
        "zh": "将 \\(x^{2} + 22 x + 126\\) 写成配方形式。"
      },
      "options": [
        {
          "en": "\\(\\left(x + 11\\right)^{2} - 5\\)",
          "zh": "\\(\\left(x + 11\\right)^{2} - 5\\)"
        },
        {
          "en": "\\(\\left(x + 11\\right)^{2} + 5\\)",
          "zh": "\\(\\left(x + 11\\right)^{2} + 5\\)"
        },
        {
          "en": "\\(\\left(x + 22\\right)^{2} + 5\\)",
          "zh": "\\(\\left(x + 22\\right)^{2} + 5\\)"
        },
        {
          "en": "\\(\\left(x - 11\\right)^{2} + 5\\)",
          "zh": "\\(\\left(x - 11\\right)^{2} + 5\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Half the linear coefficient is \\(11\\). Add and subtract \\(121\\) to obtain \\(\\left(x + 11\\right)^{2} + 5\\).",
        "zh": "一次项系数的一半为 \\(11\\)，加减 \\(121\\)，得到 \\(\\left(x + 11\\right)^{2} + 5\\)。"
      }
    },
    {
      "id": "c01-review-q05",
      "question": {
        "en": "Solve \\(x^{2} + 24 x - 7\\)=0 exactly.",
        "zh": "精确求解 \\(x^{2} + 24 x - 7\\)=0。"
      },
      "options": [
        {
          "en": "\\(\\left( -12 - \\sqrt{7}, \\  -12 + \\sqrt{7}\\right)\\)",
          "zh": "\\(\\left( -12 - \\sqrt{7}, \\  -12 + \\sqrt{7}\\right)\\)"
        },
        {
          "en": "\\(\\left( 12 - \\sqrt{151}, \\  12 + \\sqrt{151}\\right)\\)",
          "zh": "\\(\\left( 12 - \\sqrt{151}, \\  12 + \\sqrt{151}\\right)\\)"
        },
        {
          "en": "\\(\\left( -24 - \\sqrt{151}, \\  -24 + \\sqrt{151}\\right)\\)",
          "zh": "\\(\\left( -24 - \\sqrt{151}, \\  -24 + \\sqrt{151}\\right)\\)"
        },
        {
          "en": "\\(\\left( - \\sqrt{151} - 12, \\  -12 + \\sqrt{151}\\right)\\)",
          "zh": "\\(\\left( - \\sqrt{151} - 12, \\  -12 + \\sqrt{151}\\right)\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The discriminant is \\(604\\). Substitute in the quadratic formula and simplify to \\(\\left( - \\sqrt{151} - 12, \\  -12 + \\sqrt{151}\\right)\\).",
        "zh": "判别式为 \\(604\\)，代入求根公式化简得到 \\(\\left( - \\sqrt{151} - 12, \\  -12 + \\sqrt{151}\\right)\\)。"
      }
    },
    {
      "id": "c01-review-q06",
      "question": {
        "en": "Solve \\(x^{2} + 12 x - 5\\)=0 exactly.",
        "zh": "精确求解 \\(x^{2} + 12 x - 5\\)=0。"
      },
      "options": [
        {
          "en": "\\(\\left( 6 - \\sqrt{41}, \\  6 + \\sqrt{41}\\right)\\)",
          "zh": "\\(\\left( 6 - \\sqrt{41}, \\  6 + \\sqrt{41}\\right)\\)"
        },
        {
          "en": "\\(\\left( -6 - \\sqrt{5}, \\  -6 + \\sqrt{5}\\right)\\)",
          "zh": "\\(\\left( -6 - \\sqrt{5}, \\  -6 + \\sqrt{5}\\right)\\)"
        },
        {
          "en": "\\(\\left( -12 - \\sqrt{41}, \\  -12 + \\sqrt{41}\\right)\\)",
          "zh": "\\(\\left( -12 - \\sqrt{41}, \\  -12 + \\sqrt{41}\\right)\\)"
        },
        {
          "en": "\\(\\left( - \\sqrt{41} - 6, \\  -6 + \\sqrt{41}\\right)\\)",
          "zh": "\\(\\left( - \\sqrt{41} - 6, \\  -6 + \\sqrt{41}\\right)\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The discriminant is \\(164\\). Substitute in the quadratic formula and simplify to \\(\\left( - \\sqrt{41} - 6, \\  -6 + \\sqrt{41}\\right)\\).",
        "zh": "判别式为 \\(164\\)，代入求根公式化简得到 \\(\\left( - \\sqrt{41} - 6, \\  -6 + \\sqrt{41}\\right)\\)。"
      }
    },
    {
      "id": "c01-review-q07",
      "question": {
        "en": "Find the x-coordinates where y=\\(x^{2}\\) meets y=\\(13 x - 30\\).",
        "zh": "求曲线 y=\\(x^{2}\\) 与直线 y=\\(13 x - 30\\) 交点的横坐标。"
      },
      "options": [
        {
          "en": "\\(\\left( -3, \\  -10\\right)\\)",
          "zh": "\\(\\left( -3, \\  -10\\right)\\)"
        },
        {
          "en": "\\(\\left( -3, \\  10\\right)\\)",
          "zh": "\\(\\left( -3, \\  10\\right)\\)"
        },
        {
          "en": "\\(\\left( 3, \\  -10\\right)\\)",
          "zh": "\\(\\left( 3, \\  -10\\right)\\)"
        },
        {
          "en": "\\(\\left( 3, \\  10\\right)\\)",
          "zh": "\\(\\left( 3, \\  10\\right)\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Equate the expressions: \\(x^{2} - 13 x + 30\\)=0. Factorise to get \\(\\left( 3, \\  10\\right)\\), then use y=x² to find the ordinates.",
        "zh": "令两式相等得 \\(x^{2} - 13 x + 30\\)=0，因式分解得 \\(\\left( 3, \\  10\\right)\\)，再代入 y=x² 求纵坐标。"
      }
    },
    {
      "id": "c01-review-q08",
      "question": {
        "en": "Find the x-coordinates where y=\\(x^{2}\\) meets y=\\(28 x - 195\\).",
        "zh": "求曲线 y=\\(x^{2}\\) 与直线 y=\\(28 x - 195\\) 交点的横坐标。"
      },
      "options": [
        {
          "en": "\\(\\left( 15, \\  13\\right)\\)",
          "zh": "\\(\\left( 15, \\  13\\right)\\)"
        },
        {
          "en": "\\(\\left( -15, \\  -13\\right)\\)",
          "zh": "\\(\\left( -15, \\  -13\\right)\\)"
        },
        {
          "en": "\\(\\left( -15, \\  13\\right)\\)",
          "zh": "\\(\\left( -15, \\  13\\right)\\)"
        },
        {
          "en": "\\(\\left( 15, \\  -13\\right)\\)",
          "zh": "\\(\\left( 15, \\  -13\\right)\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Equate the expressions: \\(x^{2} - 28 x + 195\\)=0. Factorise to get \\(\\left( 15, \\  13\\right)\\), then use y=x² to find the ordinates.",
        "zh": "令两式相等得 \\(x^{2} - 28 x + 195\\)=0，因式分解得 \\(\\left( 15, \\  13\\right)\\)，再代入 y=x² 求纵坐标。"
      }
    },
    {
      "id": "c01-review-q09",
      "question": {
        "en": "Find the real roots of \\(x^{4} - 22 x^{2} - 75\\)=0.",
        "zh": "求 \\(x^{4} - 22 x^{2} - 75\\)=0 的实数根。"
      },
      "options": [
        {
          "en": "\\(\\left( 0, \\  5\\right)\\)",
          "zh": "\\(\\left( 0, \\  5\\right)\\)"
        },
        {
          "en": "\\(\\left( -5, \\  0\\right)\\)",
          "zh": "\\(\\left( -5, \\  0\\right)\\)"
        },
        {
          "en": "\\(\\left( -5, \\  5\\right)\\)",
          "zh": "\\(\\left( -5, \\  5\\right)\\)"
        },
        {
          "en": "\\(\\left( -3, \\  3\\right)\\)",
          "zh": "\\(\\left( -3, \\  3\\right)\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Factor as \\(\\left(x^{2} - 25\\right) \\left(x^{2} + 3\\right)\\). Since x²≥0, reject x²=\\(-3\\). Hence x²=\\(25\\) and x=\\(\\left( -5, \\  5\\right)\\).",
        "zh": "因式分解为 \\(\\left(x^{2} - 25\\right) \\left(x^{2} + 3\\right)\\)。因 x²≥0，舍去 x²=\\(-3\\)，由 x²=\\(25\\) 得 \\(\\left( -5, \\  5\\right)\\)。"
      }
    },
    {
      "id": "c01-review-q10",
      "question": {
        "en": "Find the real roots of \\(x^{4} - 4 x^{2} - 192\\)=0.",
        "zh": "求 \\(x^{4} - 4 x^{2} - 192\\)=0 的实数根。"
      },
      "options": [
        {
          "en": "\\(\\left( -4, \\  4\\right)\\)",
          "zh": "\\(\\left( -4, \\  4\\right)\\)"
        },
        {
          "en": "\\(\\left( -4, \\  0\\right)\\)",
          "zh": "\\(\\left( -4, \\  0\\right)\\)"
        },
        {
          "en": "\\(\\left( -12, \\  12\\right)\\)",
          "zh": "\\(\\left( -12, \\  12\\right)\\)"
        },
        {
          "en": "\\(\\left( 0, \\  4\\right)\\)",
          "zh": "\\(\\left( 0, \\  4\\right)\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Factor as \\(\\left(x^{2} - 16\\right) \\left(x^{2} + 12\\right)\\). Since x²≥0, reject x²=\\(-12\\). Hence x²=\\(16\\) and x=\\(\\left( -4, \\  4\\right)\\).",
        "zh": "因式分解为 \\(\\left(x^{2} - 16\\right) \\left(x^{2} + 12\\right)\\)。因 x²≥0，舍去 x²=\\(-12\\)，由 x²=\\(16\\) 得 \\(\\left( -4, \\  4\\right)\\)。"
      }
    },
    {
      "id": "c01-review-q11",
      "question": {
        "en": "Find the minimum value of \\(x^{2} - 12 x + 26\\).",
        "zh": "求 \\(x^{2} - 12 x + 26\\) 的最小值。"
      },
      "options": [
        {
          "en": "\\(6\\)",
          "zh": "\\(6\\)"
        },
        {
          "en": "\\(-10\\)",
          "zh": "\\(-10\\)"
        },
        {
          "en": "\\(-46\\)",
          "zh": "\\(-46\\)"
        },
        {
          "en": "\\(10\\)",
          "zh": "\\(10\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Complete the square: \\(\\left(x - 6\\right)^{2} - 10\\). The square is non-negative and vanishes at x=\\(6\\), so the minimum is \\(-10\\).",
        "zh": "配方得 \\(\\left(x - 6\\right)^{2} - 10\\)。平方项非负且在 x=\\(6\\) 时为零，故最小值为 \\(-10\\)。"
      }
    },
    {
      "id": "c01-review-q12",
      "question": {
        "en": "Find the minimum value of \\(x^{2} - 18 x + 74\\).",
        "zh": "求 \\(x^{2} - 18 x + 74\\) 的最小值。"
      },
      "options": [
        {
          "en": "\\(9\\)",
          "zh": "\\(9\\)"
        },
        {
          "en": "\\(-7\\)",
          "zh": "\\(-7\\)"
        },
        {
          "en": "\\(-88\\)",
          "zh": "\\(-88\\)"
        },
        {
          "en": "\\(7\\)",
          "zh": "\\(7\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Complete the square: \\(\\left(x - 9\\right)^{2} - 7\\). The square is non-negative and vanishes at x=\\(9\\), so the minimum is \\(-7\\).",
        "zh": "配方得 \\(\\left(x - 9\\right)^{2} - 7\\)。平方项非负且在 x=\\(9\\) 时为零，故最小值为 \\(-7\\)。"
      }
    },
    {
      "id": "c01-review-q13",
      "question": {
        "en": "Solve \\(x^{2} - 9 x - 52\\) < 0.",
        "zh": "解不等式 \\(x^{2} - 9 x - 52\\) < 0。"
      },
      "options": [
        {
          "en": "\\(\\left[-4, 13\\right]\\)",
          "zh": "\\(\\left[-4, 13\\right]\\)"
        },
        {
          "en": "\\(\\left(-4, 13\\right)\\)",
          "zh": "\\(\\left(-4, 13\\right)\\)"
        },
        {
          "en": "\\(\\left(-\\infty, -4\\right) \\cup \\left(13, \\infty\\right)\\)",
          "zh": "\\(\\left(-\\infty, -4\\right) \\cup \\left(13, \\infty\\right)\\)"
        },
        {
          "en": "\\(\\left(-13, 4\\right)\\)",
          "zh": "\\(\\left(-13, 4\\right)\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The roots are \\(-4\\) and \\(13\\). The upward parabola lies below the axis between the roots, with endpoints excluded: \\(\\left(-4, 13\\right)\\).",
        "zh": "两根为 \\(-4\\) 与 \\(13\\)。开口向上的抛物线在两根之间位于横轴下方，且不含端点：\\(\\left(-4, 13\\right)\\)。"
      }
    },
    {
      "id": "c01-review-q14",
      "question": {
        "en": "Solve \\(x^{2} + 8 x - 105\\) < 0.",
        "zh": "解不等式 \\(x^{2} + 8 x - 105\\) < 0。"
      },
      "options": [
        {
          "en": "\\(\\left(-7, 15\\right)\\)",
          "zh": "\\(\\left(-7, 15\\right)\\)"
        },
        {
          "en": "\\(\\left(-\\infty, -15\\right) \\cup \\left(7, \\infty\\right)\\)",
          "zh": "\\(\\left(-\\infty, -15\\right) \\cup \\left(7, \\infty\\right)\\)"
        },
        {
          "en": "\\(\\left(-15, 7\\right)\\)",
          "zh": "\\(\\left(-15, 7\\right)\\)"
        },
        {
          "en": "\\(\\left[-15, 7\\right]\\)",
          "zh": "\\(\\left[-15, 7\\right]\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The roots are \\(-15\\) and \\(7\\). The upward parabola lies below the axis between the roots, with endpoints excluded: \\(\\left(-15, 7\\right)\\).",
        "zh": "两根为 \\(-15\\) 与 \\(7\\)。开口向上的抛物线在两根之间位于横轴下方，且不含端点：\\(\\left(-15, 7\\right)\\)。"
      }
    },
    {
      "id": "c01-review-q15",
      "question": {
        "en": "Find k such that x² + \\(20\\)x + k = 0 has a repeated root.",
        "zh": "求 k，使 x² + \\(20\\)x + k = 0 有重根。"
      },
      "options": [
        {
          "en": "\\(20\\)",
          "zh": "\\(20\\)"
        },
        {
          "en": "\\(-100\\)",
          "zh": "\\(-100\\)"
        },
        {
          "en": "\\(400\\)",
          "zh": "\\(400\\)"
        },
        {
          "en": "\\(100\\)",
          "zh": "\\(100\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Set Δ= \\(400\\) − 4k = 0. Therefore k=\\(100\\).",
        "zh": "令 Δ=\\(400\\) − 4k = 0，得 k=\\(100\\)。"
      }
    },
    {
      "id": "c01-review-q16",
      "question": {
        "en": "Find k such that x² + \\(26\\)x + k = 0 has a repeated root.",
        "zh": "求 k，使 x² + \\(26\\)x + k = 0 有重根。"
      },
      "options": [
        {
          "en": "\\(-169\\)",
          "zh": "\\(-169\\)"
        },
        {
          "en": "\\(676\\)",
          "zh": "\\(676\\)"
        },
        {
          "en": "\\(26\\)",
          "zh": "\\(26\\)"
        },
        {
          "en": "\\(169\\)",
          "zh": "\\(169\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Set Δ= \\(676\\) − 4k = 0. Therefore k=\\(169\\).",
        "zh": "令 Δ=\\(676\\) − 4k = 0，得 k=\\(169\\)。"
      }
    },
    {
      "id": "c01-review-q17",
      "question": {
        "en": "For which k is y=\\(24 x\\)+k tangent to y=x²?",
        "zh": "当 k 为何值时，y=\\(24 x\\)+k 与 y=x² 相切？"
      },
      "options": [
        {
          "en": "\\(-576\\)",
          "zh": "\\(-576\\)"
        },
        {
          "en": "\\(144\\)",
          "zh": "\\(144\\)"
        },
        {
          "en": "\\(-144\\)",
          "zh": "\\(-144\\)"
        },
        {
          "en": "\\(-24\\)",
          "zh": "\\(-24\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The equation x²−\\(24\\)x−k=0 must have Δ=0, so \\(576\\)+4k=0 and k=\\(-144\\).",
        "zh": "联立得 x²−\\(24\\)x−k=0，令 Δ=0，则 \\(576\\)+4k=0，k=\\(-144\\)。"
      }
    },
    {
      "id": "c01-review-q18",
      "question": {
        "en": "For which k is y=\\(22 x\\)+k tangent to y=x²?",
        "zh": "当 k 为何值时，y=\\(22 x\\)+k 与 y=x² 相切？"
      },
      "options": [
        {
          "en": "\\(-121\\)",
          "zh": "\\(-121\\)"
        },
        {
          "en": "\\(-484\\)",
          "zh": "\\(-484\\)"
        },
        {
          "en": "\\(121\\)",
          "zh": "\\(121\\)"
        },
        {
          "en": "\\(-22\\)",
          "zh": "\\(-22\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "The equation x²−\\(22\\)x−k=0 must have Δ=0, so \\(484\\)+4k=0 and k=\\(-121\\).",
        "zh": "联立得 x²−\\(22\\)x−k=0，令 Δ=0，则 \\(484\\)+4k=0，k=\\(-121\\)。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "Solving quadratic equations by factorisation · 1",
        "zh": "因式分解法解二次方程 · 1"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c01-review-P01 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c01-review-P01 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Solve \\(x^{2} + 12 x - 64\\)=0.</p><p><small>Show your working.</small></p>",
        "zh": "<p>解方程 \\(x^{2} + 12 x - 64\\)=0。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Factorise as \\(\\left(x - 4\\right) \\left(x + 16\\right)\\)=0. Set each factor equal to zero: the roots are \\(\\left( 4, \\  -16\\right)\\).</p><p><b>Answer: \\(\\left( 4, \\  -16\\right)\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>分解为 \\(\\left(x - 4\\right) \\left(x + 16\\right)\\)=0，分别令两因式为零，得 \\(\\left( 4, \\  -16\\right)\\)。</p><p><b>答案：\\(\\left( 4, \\  -16\\right)\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Completing the square · 2",
        "zh": "配方法 · 2"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c01-review-P02 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c01-review-P02 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Write \\(x^{2} + 6 x + 23\\) in completed-square form.</p><p><small>Show your working.</small></p>",
        "zh": "<p>将 \\(x^{2} + 6 x + 23\\) 写成配方形式。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Half the linear coefficient is \\(3\\). Add and subtract \\(9\\) to obtain \\(\\left(x + 3\\right)^{2} + 14\\).</p><p><b>Answer: \\(\\left(x + 3\\right)^{2} + 14\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>一次项系数的一半为 \\(3\\)，加减 \\(9\\)，得到 \\(\\left(x + 3\\right)^{2} + 14\\)。</p><p><b>答案：\\(\\left(x + 3\\right)^{2} + 14\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "The quadratic formula · 3",
        "zh": "求根公式 · 3"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c01-review-P03 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c01-review-P03 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Solve \\(x^{2} + 30 x - 9\\)=0 exactly.</p><p><small>Show your working.</small></p>",
        "zh": "<p>精确求解 \\(x^{2} + 30 x - 9\\)=0。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>The discriminant is \\(936\\). Substitute in the quadratic formula and simplify to \\(\\left( - 3 \\sqrt{26} - 15, \\  -15 + 3 \\sqrt{26}\\right)\\).</p><p><b>Answer: \\(\\left( - 3 \\sqrt{26} - 15, \\  -15 + 3 \\sqrt{26}\\right)\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>判别式为 \\(936\\)，代入求根公式化简得到 \\(\\left( - 3 \\sqrt{26} - 15, \\  -15 + 3 \\sqrt{26}\\right)\\)。</p><p><b>答案：\\(\\left( - 3 \\sqrt{26} - 15, \\  -15 + 3 \\sqrt{26}\\right)\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Solving simultaneous equations (one linear and one quadratic) · 4",
        "zh": "一次与二次联立方程 · 4"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c01-review-P04 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c01-review-P04 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the x-coordinates where y=\\(x^{2}\\) meets y=\\(18 x - 80\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>求曲线 y=\\(x^{2}\\) 与直线 y=\\(18 x - 80\\) 交点的横坐标。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Equate the expressions: \\(x^{2} - 18 x + 80\\)=0. Factorise to get \\(\\left( 8, \\  10\\right)\\), then use y=x² to find the ordinates.</p><p><b>Answer: \\(\\left( 8, \\  10\\right)\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>令两式相等得 \\(x^{2} - 18 x + 80\\)=0，因式分解得 \\(\\left( 8, \\  10\\right)\\)，再代入 y=x² 求纵坐标。</p><p><b>答案：\\(\\left( 8, \\  10\\right)\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Solving more complex quadratic equations · 5",
        "zh": "解可化为二次方程的方程 · 5"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c01-review-P05 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c01-review-P05 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the real roots of \\(x^{4} + x^{2} - 20\\)=0.</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 \\(x^{4} + x^{2} - 20\\)=0 的实数根。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Factor as \\(\\left(x^{2} - 4\\right) \\left(x^{2} + 5\\right)\\). Since x²≥0, reject x²=\\(-5\\). Hence x²=\\(4\\) and x=\\(\\left( -2, \\  2\\right)\\).</p><p><b>Answer: \\(\\left( -2, \\  2\\right)\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>因式分解为 \\(\\left(x^{2} - 4\\right) \\left(x^{2} + 5\\right)\\)。因 x²≥0，舍去 x²=\\(-5\\)，由 x²=\\(4\\) 得 \\(\\left( -2, \\  2\\right)\\)。</p><p><b>答案：\\(\\left( -2, \\  2\\right)\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Maximum and minimum values of a quadratic function · 6",
        "zh": "二次函数的最大值与最小值 · 6"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c01-review-P06 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c01-review-P06 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the minimum value of \\(x^{2} - 24 x + 137\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 \\(x^{2} - 24 x + 137\\) 的最小值。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Complete the square: \\(\\left(x - 12\\right)^{2} - 7\\). The square is non-negative and vanishes at x=\\(12\\), so the minimum is \\(-7\\).</p><p><b>Answer: \\(-7\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>配方得 \\(\\left(x - 12\\right)^{2} - 7\\)。平方项非负且在 x=\\(12\\) 时为零，故最小值为 \\(-7\\)。</p><p><b>答案：\\(-7\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Solving quadratic inequalities · 7",
        "zh": "解二次不等式 · 7"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c01-review-P07 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c01-review-P07 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Solve \\(x^{2} - 7 x - 60\\) &lt; 0.</p><p><small>Show your working.</small></p>",
        "zh": "<p>解不等式 \\(x^{2} - 7 x - 60\\) &lt; 0。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>The roots are \\(-5\\) and \\(12\\). The upward parabola lies below the axis between the roots, with endpoints excluded: \\(\\left(-5, 12\\right)\\).</p><p><b>Answer: \\(\\left(-5, 12\\right)\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>两根为 \\(-5\\) 与 \\(12\\)。开口向上的抛物线在两根之间位于横轴下方，且不含端点：\\(\\left(-5, 12\\right)\\)。</p><p><b>答案：\\(\\left(-5, 12\\right)\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "The number of roots of a quadratic equation · 8",
        "zh": "二次方程实根个数 · 8"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c01-review-P08 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c01-review-P08 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find k such that x² + \\(30\\)x + k = 0 has a repeated root.</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 k，使 x² + \\(30\\)x + k = 0 有重根。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Set Δ= \\(900\\) − 4k = 0. Therefore k=\\(225\\).</p><p><b>Answer: \\(225\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>令 Δ=\\(900\\) − 4k = 0，得 k=\\(225\\)。</p><p><b>答案：\\(225\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Intersection of a line and a quadratic curve · 9",
        "zh": "直线与二次曲线的交点 · 9"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c01-review-P09 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c01-review-P09 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>For which k is y=\\(26 x\\)+k tangent to y=x²?</p><p><small>Show your working.</small></p>",
        "zh": "<p>当 k 为何值时，y=\\(26 x\\)+k 与 y=x² 相切？</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>The equation x²−\\(26\\)x−k=0 must have Δ=0, so \\(676\\)+4k=0 and k=\\(-169\\).</p><p><b>Answer: \\(-169\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>联立得 x²−\\(26\\)x−k=0，令 Δ=0，则 \\(676\\)+4k=0，k=\\(-169\\)。</p><p><b>答案：\\(-169\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    }
  ],
  "references": []
};
