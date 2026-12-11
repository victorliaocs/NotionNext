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
        "en": "Placeholder from S1 (cumulative frequency graphs). This is not a P3 teaching video; replace with the matching P3 video before public release.",
        "zh": "借用 S1 累积频数图视频占位，并非 P3 本课视频；正式发布前请替换成相应 P3 视频。"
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
    "en": "<h2>End-of-chapter review exercise 1</h2><p>Review the following concepts and methods.</p><h3><a href=\"#c01-t01\">1.1 The modulus function</a></h3><p>Modulus measures distance from zero; split at the sign-change point.</p><p>\\(\\lvert u\\rvert=\\begin{cases}u&u\\ge0\\\\-u&u<0\\end{cases}\\)</p><p>Check signs, restrictions and the original expression.</p><h3><a href=\"#c01-t02\">1.2 Graphs of the modulus of a linear function</a></h3><p>Reflect the negative part of the line in the x-axis; retain its positive part.</p><p>\\(y=\\lvert mx+c\\rvert\\)</p><p>Check signs, restrictions and the original expression.</p><h3><a href=\"#c01-t03\">1.3 Solving modulus inequalities</a></h3><p>A modulus less than a positive radius describes an interval; greater than describes its exterior.</p><p>\\(\\lvert x-h\\rvert<r\\iff h-r<x<h+r\\)</p><p>Check signs, restrictions and the original expression.</p><h3><a href=\"#c01-t04\">1.4 Division of polynomials</a></h3><p>Write dividend = divisor × quotient + remainder; the remainder degree is smaller than the divisor degree.</p><p>\\(P(x)=D(x)Q(x)+R(x)\\)</p><p>Check signs, restrictions and the original expression.</p><h3><a href=\"#c01-t05\">1.5 The factor theorem</a></h3><p>A linear factor x−r divides P precisely when P(r)=0.</p><p>\\((x-r)\\mid P(x)\\iff P(r)=0\\)</p><p>Check signs, restrictions and the original expression.</p><h3><a href=\"#c01-t06\">1.6 The remainder theorem</a></h3><p>The remainder on division by x−r is P(r), without long division.</p><p>\\(P(x)=(x-r)Q(x)+P(r)\\)</p><p>Check signs, restrictions and the original expression.</p>",
    "zh": "<h2>第 1 章章末复习</h2><p>本页复习覆盖以下知识点。</p><h3><a href=\"#c01-t01\">1.1 绝对值函数</a></h3><p>绝对值表示到零的距离；在变号点分段。</p><p>\\(\\lvert u\\rvert=\\begin{cases}u&u\\ge0\\\\-u&u<0\\end{cases}\\)</p><p>检查符号、限制条件与原式。</p><h3><a href=\"#c01-t02\">1.2 一次函数绝对值的图像</a></h3><p>将直线位于横轴下方的部分向上反射，保留正值部分。</p><p>\\(y=\\lvert mx+c\\rvert\\)</p><p>检查符号、限制条件与原式。</p><h3><a href=\"#c01-t03\">1.3 绝对值不等式</a></h3><p>绝对值小于正半径表示区间内部，大于则表示外部。</p><p>\\(\\lvert x-h\\rvert<r\\iff h-r<x<h+r\\)</p><p>检查符号、限制条件与原式。</p><h3><a href=\"#c01-t04\">1.4 多项式除法</a></h3><p>被除式等于除式乘商加余式，余式次数小于除式次数。</p><p>\\(P(x)=D(x)Q(x)+R(x)\\)</p><p>检查符号、限制条件与原式。</p><h3><a href=\"#c01-t05\">1.5 因式定理</a></h3><p>当且仅当 P(r)=0 时，x−r 是 P 的因式。</p><p>\\((x-r)\\mid P(x)\\iff P(r)=0\\)</p><p>检查符号、限制条件与原式。</p><h3><a href=\"#c01-t06\">1.6 余式定理</a></h3><p>多项式除以 x−r 的余数就是 P(r)，无需长除法。</p><p>\\(P(x)=(x-r)Q(x)+P(r)\\)</p><p>检查符号、限制条件与原式。</p>"
  },
  "quiz": [
    {
      "id": "c01-review-q01",
      "question": {
        "en": "Find the value of the modulus of \\(9\\)−\\(24\\).",
        "zh": "求 \\(9\\)−\\(24\\) 的绝对值。"
      },
      "options": [
        {
          "en": "\\(-15\\)",
          "zh": "\\(-15\\)"
        },
        {
          "en": "\\(15\\)",
          "zh": "\\(15\\)"
        },
        {
          "en": "\\(14\\)",
          "zh": "\\(14\\)"
        },
        {
          "en": "\\(16\\)",
          "zh": "\\(16\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Inside the modulus the value is \\(-15\\); its distance from zero is \\(15\\).",
        "zh": "绝对值内为 \\(-15\\)，到零距离为 \\(15\\)。"
      }
    },
    {
      "id": "c01-review-q02",
      "question": {
        "en": "Find the value of the modulus of \\(2\\)−\\(16\\).",
        "zh": "求 \\(2\\)−\\(16\\) 的绝对值。"
      },
      "options": [
        {
          "en": "\\(13\\)",
          "zh": "\\(13\\)"
        },
        {
          "en": "\\(-14\\)",
          "zh": "\\(-14\\)"
        },
        {
          "en": "\\(15\\)",
          "zh": "\\(15\\)"
        },
        {
          "en": "\\(14\\)",
          "zh": "\\(14\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Inside the modulus the value is \\(-14\\); its distance from zero is \\(14\\).",
        "zh": "绝对值内为 \\(-14\\)，到零距离为 \\(14\\)。"
      }
    },
    {
      "id": "c01-review-q03",
      "question": {
        "en": "Find the x-coordinate of the vertex of y= \\(\\left|{4 x - 6}\\right|\\).",
        "zh": "求 y= \\(\\left|{4 x - 6}\\right|\\) 的顶点横坐标。"
      },
      "options": [
        {
          "en": "\\(\\frac{5}{2}\\)",
          "zh": "\\(\\frac{5}{2}\\)"
        },
        {
          "en": "\\(\\frac{1}{2}\\)",
          "zh": "\\(\\frac{1}{2}\\)"
        },
        {
          "en": "\\(- \\frac{3}{2}\\)",
          "zh": "\\(- \\frac{3}{2}\\)"
        },
        {
          "en": "\\(\\frac{3}{2}\\)",
          "zh": "\\(\\frac{3}{2}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The vertex occurs when \\(4 x - 6\\)=0, so x=\\(\\frac{3}{2}\\).",
        "zh": "顶点处 \\(4 x - 6\\)=0，因此 x=\\(\\frac{3}{2}\\)。"
      }
    },
    {
      "id": "c01-review-q04",
      "question": {
        "en": "Find the x-coordinate of the vertex of y= \\(\\left|{11 x - 5}\\right|\\).",
        "zh": "求 y= \\(\\left|{11 x - 5}\\right|\\) 的顶点横坐标。"
      },
      "options": [
        {
          "en": "\\(\\frac{16}{11}\\)",
          "zh": "\\(\\frac{16}{11}\\)"
        },
        {
          "en": "\\(\\frac{5}{11}\\)",
          "zh": "\\(\\frac{5}{11}\\)"
        },
        {
          "en": "\\(- \\frac{6}{11}\\)",
          "zh": "\\(- \\frac{6}{11}\\)"
        },
        {
          "en": "\\(- \\frac{5}{11}\\)",
          "zh": "\\(- \\frac{5}{11}\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The vertex occurs when \\(11 x - 5\\)=0, so x=\\(\\frac{5}{11}\\).",
        "zh": "顶点处 \\(11 x - 5\\)=0，因此 x=\\(\\frac{5}{11}\\)。"
      }
    },
    {
      "id": "c01-review-q05",
      "question": {
        "en": "Solve \\(\\left|{x - 12}\\right|\\) < \\(7\\). Give the interval.",
        "zh": "解 \\(\\left|{x - 12}\\right|\\) < \\(7\\)，给出区间。"
      },
      "options": [
        {
          "en": "\\(\\left(6, 20\\right)\\)",
          "zh": "\\(\\left(6, 20\\right)\\)"
        },
        {
          "en": "\\(\\left[5, 19\\right)\\)",
          "zh": "\\(\\left[5, 19\\right)\\)"
        },
        {
          "en": "\\(\\left(-\\infty, 5\\right)\\)",
          "zh": "\\(\\left(-\\infty, 5\\right)\\)"
        },
        {
          "en": "\\(\\left(5, 19\\right)\\)",
          "zh": "\\(\\left(5, 19\\right)\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The double inequality is \\(-7\\) < x−\\(12\\) < \\(7\\). Add \\(12\\) to all three parts.",
        "zh": "等价于 \\(-7\\) < x−\\(12\\) < \\(7\\)，三边同时加 \\(12\\)。"
      }
    },
    {
      "id": "c01-review-q06",
      "question": {
        "en": "Solve \\(\\left|{x - 6}\\right|\\) < \\(5\\). Give the interval.",
        "zh": "解 \\(\\left|{x - 6}\\right|\\) < \\(5\\)，给出区间。"
      },
      "options": [
        {
          "en": "\\(\\left[1, 11\\right)\\)",
          "zh": "\\(\\left[1, 11\\right)\\)"
        },
        {
          "en": "\\(\\left(2, 12\\right)\\)",
          "zh": "\\(\\left(2, 12\\right)\\)"
        },
        {
          "en": "\\(\\left(-\\infty, 1\\right)\\)",
          "zh": "\\(\\left(-\\infty, 1\\right)\\)"
        },
        {
          "en": "\\(\\left(1, 11\\right)\\)",
          "zh": "\\(\\left(1, 11\\right)\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The double inequality is \\(-5\\) < x−\\(6\\) < \\(5\\). Add \\(6\\) to all three parts.",
        "zh": "等价于 \\(-5\\) < x−\\(6\\) < \\(5\\)，三边同时加 \\(6\\)。"
      }
    },
    {
      "id": "c01-review-q07",
      "question": {
        "en": "Find the quotient when \\(x^{2} + 7 x - 28\\) is divided by \\(x - 3\\).",
        "zh": "求 \\(x^{2} + 7 x - 28\\) 除以 \\(x - 3\\) 的商。"
      },
      "options": [
        {
          "en": "\\(- x - 10\\)",
          "zh": "\\(- x - 10\\)"
        },
        {
          "en": "\\(2 x + 10\\)",
          "zh": "\\(2 x + 10\\)"
        },
        {
          "en": "\\(2 x + 20\\)",
          "zh": "\\(2 x + 20\\)"
        },
        {
          "en": "\\(x + 10\\)",
          "zh": "\\(x + 10\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Rewrite the dividend as \\(\\left(x - 3\\right) \\left(x + 10\\right)\\)+2. The quotient is \\(x + 10\\) and remainder 2.",
        "zh": "被除式可写为 \\(\\left(x - 3\\right) \\left(x + 10\\right)\\)+2，商为 \\(x + 10\\)，余数为2。"
      }
    },
    {
      "id": "c01-review-q08",
      "question": {
        "en": "Find the quotient when \\(x^{2} + 8 x - 46\\) is divided by \\(x - 4\\).",
        "zh": "求 \\(x^{2} + 8 x - 46\\) 除以 \\(x - 4\\) 的商。"
      },
      "options": [
        {
          "en": "\\(x + 12\\)",
          "zh": "\\(x + 12\\)"
        },
        {
          "en": "\\(- x - 12\\)",
          "zh": "\\(- x - 12\\)"
        },
        {
          "en": "\\(2 x + 12\\)",
          "zh": "\\(2 x + 12\\)"
        },
        {
          "en": "\\(2 x + 24\\)",
          "zh": "\\(2 x + 24\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Rewrite the dividend as \\(\\left(x - 4\\right) \\left(x + 12\\right)\\)+2. The quotient is \\(x + 12\\) and remainder 2.",
        "zh": "被除式可写为 \\(\\left(x - 4\\right) \\left(x + 12\\right)\\)+2，商为 \\(x + 12\\)，余数为2。"
      }
    },
    {
      "id": "c01-review-q09",
      "question": {
        "en": "Find k if x−\\(5\\) is a factor of x²+\\(3\\)x+k.",
        "zh": "若 x−\\(5\\) 是 x²+\\(3\\)x+k 的因式，求 k。"
      },
      "options": [
        {
          "en": "\\(-39\\)",
          "zh": "\\(-39\\)"
        },
        {
          "en": "\\(-41\\)",
          "zh": "\\(-41\\)"
        },
        {
          "en": "\\(-40\\)",
          "zh": "\\(-40\\)"
        },
        {
          "en": "\\(40\\)",
          "zh": "\\(40\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Substitute x=\\(5\\): \\(40\\)+k=0, giving k=\\(-40\\).",
        "zh": "代入 x=\\(5\\) 得 \\(40\\)+k=0，故 k=\\(-40\\)。"
      }
    },
    {
      "id": "c01-review-q10",
      "question": {
        "en": "Find k if x−\\(4\\) is a factor of x²+\\(12\\)x+k.",
        "zh": "若 x−\\(4\\) 是 x²+\\(12\\)x+k 的因式，求 k。"
      },
      "options": [
        {
          "en": "\\(-64\\)",
          "zh": "\\(-64\\)"
        },
        {
          "en": "\\(-65\\)",
          "zh": "\\(-65\\)"
        },
        {
          "en": "\\(64\\)",
          "zh": "\\(64\\)"
        },
        {
          "en": "\\(-63\\)",
          "zh": "\\(-63\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Substitute x=\\(4\\): \\(64\\)+k=0, giving k=\\(-64\\).",
        "zh": "代入 x=\\(4\\) 得 \\(64\\)+k=0，故 k=\\(-64\\)。"
      }
    },
    {
      "id": "c01-review-q11",
      "question": {
        "en": "Find the remainder of \\(x^{2} + 6 x + 10\\) divided by \\(x - 2\\).",
        "zh": "求 \\(x^{2} + 6 x + 10\\) 除以 \\(x - 2\\) 的余数。"
      },
      "options": [
        {
          "en": "\\(-26\\)",
          "zh": "\\(-26\\)"
        },
        {
          "en": "\\(26\\)",
          "zh": "\\(26\\)"
        },
        {
          "en": "\\(25\\)",
          "zh": "\\(25\\)"
        },
        {
          "en": "\\(27\\)",
          "zh": "\\(27\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Evaluate P(2)=4+\\(12\\)+\\(10\\)=\\(26\\).",
        "zh": "代入 x=2：P(2)=4+\\(12\\)+\\(10\\)=\\(26\\)。"
      }
    },
    {
      "id": "c01-review-q12",
      "question": {
        "en": "Find the remainder of \\(x^{2} + 9 x + 7\\) divided by \\(x - 2\\).",
        "zh": "求 \\(x^{2} + 9 x + 7\\) 除以 \\(x - 2\\) 的余数。"
      },
      "options": [
        {
          "en": "\\(-29\\)",
          "zh": "\\(-29\\)"
        },
        {
          "en": "\\(29\\)",
          "zh": "\\(29\\)"
        },
        {
          "en": "\\(28\\)",
          "zh": "\\(28\\)"
        },
        {
          "en": "\\(30\\)",
          "zh": "\\(30\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Evaluate P(2)=4+\\(18\\)+\\(7\\)=\\(29\\).",
        "zh": "代入 x=2：P(2)=4+\\(18\\)+\\(7\\)=\\(29\\)。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "The modulus function · 1",
        "zh": "绝对值函数 · 1"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c01-review-P01 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c01-review-P01 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the value of the modulus of \\(4\\)−\\(20\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 \\(4\\)−\\(20\\) 的绝对值。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Inside the modulus the value is \\(-16\\); its distance from zero is \\(16\\).</p><p><b>Answer: \\(16\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>绝对值内为 \\(-16\\)，到零距离为 \\(16\\)。</p><p><b>答案：\\(16\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Graphs of the modulus of a linear function · 2",
        "zh": "一次函数绝对值的图像 · 2"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c01-review-P02 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c01-review-P02 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the x-coordinate of the vertex of y= \\(\\left|{3 x - 14}\\right|\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 y= \\(\\left|{3 x - 14}\\right|\\) 的顶点横坐标。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>The vertex occurs when \\(3 x - 14\\)=0, so x=\\(\\frac{14}{3}\\).</p><p><b>Answer: \\(\\frac{14}{3}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>顶点处 \\(3 x - 14\\)=0，因此 x=\\(\\frac{14}{3}\\)。</p><p><b>答案：\\(\\frac{14}{3}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Solving modulus inequalities · 3",
        "zh": "绝对值不等式 · 3"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c01-review-P03 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c01-review-P03 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Solve \\(\\left|{x - 15}\\right|\\) &lt; \\(9\\). Give the interval.</p><p><small>Show your working.</small></p>",
        "zh": "<p>解 \\(\\left|{x - 15}\\right|\\) &lt; \\(9\\)，给出区间。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>The double inequality is \\(-9\\) &lt; x−\\(15\\) &lt; \\(9\\). Add \\(15\\) to all three parts.</p><p><b>Answer: \\(\\left(6, 24\\right)\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>等价于 \\(-9\\) &lt; x−\\(15\\) &lt; \\(9\\)，三边同时加 \\(15\\)。</p><p><b>答案：\\(\\left(6, 24\\right)\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Division of polynomials · 4",
        "zh": "多项式除法 · 4"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c01-review-P04 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c01-review-P04 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the quotient when \\(x^{2} + 2 x - 78\\) is divided by \\(x - 8\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 \\(x^{2} + 2 x - 78\\) 除以 \\(x - 8\\) 的商。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Rewrite the dividend as \\(\\left(x - 8\\right) \\left(x + 10\\right)\\)+2. The quotient is \\(x + 10\\) and remainder 2.</p><p><b>Answer: \\(x + 10\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>被除式可写为 \\(\\left(x - 8\\right) \\left(x + 10\\right)\\)+2，商为 \\(x + 10\\)，余数为2。</p><p><b>答案：\\(x + 10\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "The factor theorem · 5",
        "zh": "因式定理 · 5"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c01-review-P05 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c01-review-P05 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find k if x−\\(2\\) is a factor of x²+\\(5\\)x+k.</p><p><small>Show your working.</small></p>",
        "zh": "<p>若 x−\\(2\\) 是 x²+\\(5\\)x+k 的因式，求 k。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Substitute x=\\(2\\): \\(14\\)+k=0, giving k=\\(-14\\).</p><p><b>Answer: \\(-14\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>代入 x=\\(2\\) 得 \\(14\\)+k=0，故 k=\\(-14\\)。</p><p><b>答案：\\(-14\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "The remainder theorem · 6",
        "zh": "余式定理 · 6"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c01-review-P06 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c01-review-P06 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the remainder of \\(x^{2} + 12 x + 7\\) divided by \\(x - 2\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 \\(x^{2} + 12 x + 7\\) 除以 \\(x - 2\\) 的余数。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Evaluate P(2)=4+\\(24\\)+\\(7\\)=\\(35\\).</p><p><b>Answer: \\(35\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>代入 x=2：P(2)=4+\\(24\\)+\\(7\\)=\\(35\\)。</p><p><b>答案：\\(35\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    }
  ],
  "references": []
};
