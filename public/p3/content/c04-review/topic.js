window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c04-review"] = {
  "videos": [
    {
      "title": {
        "en": "End-of-chapter review exercise 4 · temporary S1 preview",
        "zh": "第 4 章章末复习 · S1 临时占位视频"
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
        "en": "End-of-chapter review exercise 4 · Mixed visual review",
        "zh": "第 4 章章末复习 · 综合可视化复习"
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
    "en": "<h2>End-of-chapter review exercise 4</h2><p>Review the following concepts and methods.</p><h3><a href=\"#c04-t01\">4.1 The product rule</a></h3><p>Differentiate one factor at a time and add the two products.</p><p>\\((uv)'=u'v+uv'\\)</p><p>Do not omit the inner derivative; check the original domain.</p><h3><a href=\"#c04-t02\">4.2 The quotient rule</a></h3><p>For a quotient, subtract the numerator times the derivative of the denominator from the reverse product.</p><p>\\(\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}\\)</p><p>Do not omit the inner derivative; check the original domain.</p><h3><a href=\"#c04-t03\">4.3 Derivatives of exponential functions</a></h3><p>Differentiate e to a function by multiplying by the derivative of its exponent.</p><p>\\(\\frac d{dx}e^{u}=u'e^{u}\\)</p><p>Do not omit the inner derivative; check the original domain.</p><h3><a href=\"#c04-t04\">4.4 Derivatives of natural logarithmic functions</a></h3><p>For positive u, the derivative of ln u is u′/u.</p><p>\\(\\frac d{dx}\\ln u=\\frac{u'}u\\)</p><p>Do not omit the inner derivative; check the original domain.</p><h3><a href=\"#c04-t05\">4.5 Derivatives of trigonometric functions</a></h3><p>Use radians, standard derivatives and the chain rule.</p><p>\\((\\sin u)'=u'\\cos u,\\quad(\\cos u)'=-u'\\sin u\\)</p><p>Do not omit the inner derivative; check the original domain.</p><h3><a href=\"#c04-t06\">4.6 Implicit differentiation</a></h3><p>Differentiate both sides with respect to x, multiplying every derivative in y by dy/dx.</p><p>\\(\\frac d{dx}y^n=ny^{n-1}\\frac{dy}{dx}\\)</p><p>Do not omit the inner derivative; check the original domain.</p><h3><a href=\"#c04-t07\">4.7 Parametric differentiation</a></h3><p>Divide dy/dt by dx/dt when dx/dt is nonzero.</p><p>\\(\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}\\)</p><p>Do not omit the inner derivative; check the original domain.</p>",
    "zh": "<h2>第 4 章章末复习</h2><p>本页复习覆盖以下知识点。</p><h3><a href=\"#c04-t01\">4.1 乘积求导法则</a></h3><p>每次对一个因子求导，两个乘积相加。</p><p>\\((uv)'=u'v+uv'\\)</p><p>不要漏掉内函数导数，检查定义域。</p><h3><a href=\"#c04-t02\">4.2 商的求导法则</a></h3><p>商求导的分子为分子导数乘分母减去分子乘分母导数，分母为原分母平方。</p><p>\\(\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}\\)</p><p>不要漏掉内函数导数，检查定义域。</p><h3><a href=\"#c04-t03\">4.3 指数函数求导</a></h3><p>对 e 的复合指数函数求导时，乘上指数的导数。</p><p>\\(\\frac d{dx}e^{u}=u'e^{u}\\)</p><p>不要漏掉内函数导数，检查定义域。</p><h3><a href=\"#c04-t04\">4.4 自然对数函数求导</a></h3><p>当 u 为正时，ln u 的导数为 u′/u。</p><p>\\(\\frac d{dx}\\ln u=\\frac{u'}u\\)</p><p>不要漏掉内函数导数，检查定义域。</p><h3><a href=\"#c04-t05\">4.5 三角函数求导</a></h3><p>使用弧度制、基本导数和链式法则。</p><p>\\((\\sin u)'=u'\\cos u,\\quad(\\cos u)'=-u'\\sin u\\)</p><p>不要漏掉内函数导数，检查定义域。</p><h3><a href=\"#c04-t06\">4.6 隐函数求导</a></h3><p>两边对 x 求导，每个含 y 的求导项均需乘 dy/dx。</p><p>\\(\\frac d{dx}y^n=ny^{n-1}\\frac{dy}{dx}\\)</p><p>不要漏掉内函数导数，检查定义域。</p><h3><a href=\"#c04-t07\">4.7 参数方程求导</a></h3><p>当 dx/dt 非零时，用 dy/dt 除以 dx/dt。</p><p>\\(\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}\\)</p><p>不要漏掉内函数导数，检查定义域。</p>"
  },
  "quiz": [
    {
      "id": "c04-review-q01",
      "question": {
        "en": "Differentiate \\(x^{16} \\left(x + 8\\right)\\).",
        "zh": "对 \\(x^{16} \\left(x + 8\\right)\\) 求导。"
      },
      "options": [
        {
          "en": "\\(x^{16} + 16 x^{15} \\left(x + 8\\right)\\)",
          "zh": "\\(x^{16} + 16 x^{15} \\left(x + 8\\right)\\)"
        },
        {
          "en": "\\(- x^{16} - 16 x^{15} \\left(x + 8\\right)\\)",
          "zh": "\\(- x^{16} - 16 x^{15} \\left(x + 8\\right)\\)"
        },
        {
          "en": "\\(2 x^{16} + 32 x^{15} \\left(x + 8\\right)\\)",
          "zh": "\\(2 x^{16} + 32 x^{15} \\left(x + 8\\right)\\)"
        },
        {
          "en": "\\(x^{16} + 16 x^{15} \\left(x + 8\\right) + x\\)",
          "zh": "\\(x^{16} + 16 x^{15} \\left(x + 8\\right) + x\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Use u=x^\\(16\\), v=x+\\(8\\). Then u′=\\(16 x^{15}\\), v′=1. Apply the product rule.",
        "zh": "令 u=x^\\(16\\)，v=x+\\(8\\)，则 u′=\\(16 x^{15}\\)，v′=1，使用乘积法则。"
      }
    },
    {
      "id": "c04-review-q02",
      "question": {
        "en": "Differentiate \\(x^{16} \\left(x + 14\\right)\\).",
        "zh": "对 \\(x^{16} \\left(x + 14\\right)\\) 求导。"
      },
      "options": [
        {
          "en": "\\(x^{16} + 16 x^{15} \\left(x + 14\\right)\\)",
          "zh": "\\(x^{16} + 16 x^{15} \\left(x + 14\\right)\\)"
        },
        {
          "en": "\\(x^{16} + 16 x^{15} \\left(x + 14\\right) + x\\)",
          "zh": "\\(x^{16} + 16 x^{15} \\left(x + 14\\right) + x\\)"
        },
        {
          "en": "\\(- x^{16} - 16 x^{15} \\left(x + 14\\right)\\)",
          "zh": "\\(- x^{16} - 16 x^{15} \\left(x + 14\\right)\\)"
        },
        {
          "en": "\\(2 x^{16} + 32 x^{15} \\left(x + 14\\right)\\)",
          "zh": "\\(2 x^{16} + 32 x^{15} \\left(x + 14\\right)\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Use u=x^\\(16\\), v=x+\\(14\\). Then u′=\\(16 x^{15}\\), v′=1. Apply the product rule.",
        "zh": "令 u=x^\\(16\\)，v=x+\\(14\\)，则 u′=\\(16 x^{15}\\)，v′=1，使用乘积法则。"
      }
    },
    {
      "id": "c04-review-q03",
      "question": {
        "en": "Differentiate \\(\\frac{15 x + 16}{x + 1}\\).",
        "zh": "对 \\(\\frac{15 x + 16}{x + 1}\\) 求导。"
      },
      "options": [
        {
          "en": "\\(\\frac{1}{\\left(x + 1\\right)^{2}}\\)",
          "zh": "\\(\\frac{1}{\\left(x + 1\\right)^{2}}\\)"
        },
        {
          "en": "\\(x - \\frac{1}{\\left(x + 1\\right)^{2}}\\)",
          "zh": "\\(x - \\frac{1}{\\left(x + 1\\right)^{2}}\\)"
        },
        {
          "en": "\\(- \\frac{2}{\\left(x + 1\\right)^{2}}\\)",
          "zh": "\\(- \\frac{2}{\\left(x + 1\\right)^{2}}\\)"
        },
        {
          "en": "\\(- \\frac{1}{\\left(x + 1\\right)^{2}}\\)",
          "zh": "\\(- \\frac{1}{\\left(x + 1\\right)^{2}}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The numerator of the derivative is \\(15\\)(x+1)−(\\(15\\)x+\\(16\\))=\\(-1\\). Divide by (x+1)².",
        "zh": "导数分子为 \\(15\\)(x+1)−(\\(15\\)x+\\(16\\))=\\(-1\\)，再除以 (x+1)²。"
      }
    },
    {
      "id": "c04-review-q04",
      "question": {
        "en": "Differentiate \\(\\frac{5 x + 2}{x + 1}\\).",
        "zh": "对 \\(\\frac{5 x + 2}{x + 1}\\) 求导。"
      },
      "options": [
        {
          "en": "\\(x + \\frac{3}{\\left(x + 1\\right)^{2}}\\)",
          "zh": "\\(x + \\frac{3}{\\left(x + 1\\right)^{2}}\\)"
        },
        {
          "en": "\\(\\frac{6}{\\left(x + 1\\right)^{2}}\\)",
          "zh": "\\(\\frac{6}{\\left(x + 1\\right)^{2}}\\)"
        },
        {
          "en": "\\(\\frac{3}{\\left(x + 1\\right)^{2}}\\)",
          "zh": "\\(\\frac{3}{\\left(x + 1\\right)^{2}}\\)"
        },
        {
          "en": "\\(- \\frac{3}{\\left(x + 1\\right)^{2}}\\)",
          "zh": "\\(- \\frac{3}{\\left(x + 1\\right)^{2}}\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The numerator of the derivative is \\(5\\)(x+1)−(\\(5\\)x+\\(2\\))=\\(3\\). Divide by (x+1)².",
        "zh": "导数分子为 \\(5\\)(x+1)−(\\(5\\)x+\\(2\\))=\\(3\\)，再除以 (x+1)²。"
      }
    },
    {
      "id": "c04-review-q05",
      "question": {
        "en": "Differentiate \\(e^{7 x + 11}\\).",
        "zh": "对 \\(e^{7 x + 11}\\) 求导。"
      },
      "options": [
        {
          "en": "\\(7 e^{7 x + 11}\\)",
          "zh": "\\(7 e^{7 x + 11}\\)"
        },
        {
          "en": "\\(x + 7 e^{7 x + 11}\\)",
          "zh": "\\(x + 7 e^{7 x + 11}\\)"
        },
        {
          "en": "\\(14 e^{7 x + 11}\\)",
          "zh": "\\(14 e^{7 x + 11}\\)"
        },
        {
          "en": "\\(- 7 e^{7 x + 11}\\)",
          "zh": "\\(- 7 e^{7 x + 11}\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "The exponent derivative is \\(7\\). Multiply by the original exponential.",
        "zh": "指数的导数为 \\(7\\)，乘以原指数函数即可。"
      }
    },
    {
      "id": "c04-review-q06",
      "question": {
        "en": "Differentiate \\(e^{3 x + 5}\\).",
        "zh": "对 \\(e^{3 x + 5}\\) 求导。"
      },
      "options": [
        {
          "en": "\\(3 e^{3 x + 5}\\)",
          "zh": "\\(3 e^{3 x + 5}\\)"
        },
        {
          "en": "\\(- 3 e^{3 x + 5}\\)",
          "zh": "\\(- 3 e^{3 x + 5}\\)"
        },
        {
          "en": "\\(6 e^{3 x + 5}\\)",
          "zh": "\\(6 e^{3 x + 5}\\)"
        },
        {
          "en": "\\(x + 3 e^{3 x + 5}\\)",
          "zh": "\\(x + 3 e^{3 x + 5}\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "The exponent derivative is \\(3\\). Multiply by the original exponential.",
        "zh": "指数的导数为 \\(3\\)，乘以原指数函数即可。"
      }
    },
    {
      "id": "c04-review-q07",
      "question": {
        "en": "Differentiate \\(\\log{\\left(16 x + 8 \\right)}\\) on its real domain.",
        "zh": "在实数定义域内对 \\(\\log{\\left(16 x + 8 \\right)}\\) 求导。"
      },
      "options": [
        {
          "en": "\\(x + \\frac{16}{16 x + 8}\\)",
          "zh": "\\(x + \\frac{16}{16 x + 8}\\)"
        },
        {
          "en": "\\(\\frac{32}{16 x + 8}\\)",
          "zh": "\\(\\frac{32}{16 x + 8}\\)"
        },
        {
          "en": "\\(\\frac{16}{16 x + 8}\\)",
          "zh": "\\(\\frac{16}{16 x + 8}\\)"
        },
        {
          "en": "\\(- \\frac{16}{16 x + 8}\\)",
          "zh": "\\(- \\frac{16}{16 x + 8}\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The inner derivative is \\(16\\); divide it by \\(16 x + 8\\).",
        "zh": "内函数导数为 \\(16\\)，除以 \\(16 x + 8\\)。"
      }
    },
    {
      "id": "c04-review-q08",
      "question": {
        "en": "Differentiate \\(\\log{\\left(11 x + 14 \\right)}\\) on its real domain.",
        "zh": "在实数定义域内对 \\(\\log{\\left(11 x + 14 \\right)}\\) 求导。"
      },
      "options": [
        {
          "en": "\\(x + \\frac{11}{11 x + 14}\\)",
          "zh": "\\(x + \\frac{11}{11 x + 14}\\)"
        },
        {
          "en": "\\(\\frac{11}{11 x + 14}\\)",
          "zh": "\\(\\frac{11}{11 x + 14}\\)"
        },
        {
          "en": "\\(- \\frac{11}{11 x + 14}\\)",
          "zh": "\\(- \\frac{11}{11 x + 14}\\)"
        },
        {
          "en": "\\(\\frac{22}{11 x + 14}\\)",
          "zh": "\\(\\frac{22}{11 x + 14}\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The inner derivative is \\(11\\); divide it by \\(11 x + 14\\).",
        "zh": "内函数导数为 \\(11\\)，除以 \\(11 x + 14\\)。"
      }
    },
    {
      "id": "c04-review-q09",
      "question": {
        "en": "Differentiate \\(\\sin{\\left(9 x + 13 \\right)}\\).",
        "zh": "对 \\(\\sin{\\left(9 x + 13 \\right)}\\) 求导。"
      },
      "options": [
        {
          "en": "\\(- 9 \\cos{\\left(9 x + 13 \\right)}\\)",
          "zh": "\\(- 9 \\cos{\\left(9 x + 13 \\right)}\\)"
        },
        {
          "en": "\\(9 \\cos{\\left(9 x + 13 \\right)}\\)",
          "zh": "\\(9 \\cos{\\left(9 x + 13 \\right)}\\)"
        },
        {
          "en": "\\(x + 9 \\cos{\\left(9 x + 13 \\right)}\\)",
          "zh": "\\(x + 9 \\cos{\\left(9 x + 13 \\right)}\\)"
        },
        {
          "en": "\\(18 \\cos{\\left(9 x + 13 \\right)}\\)",
          "zh": "\\(18 \\cos{\\left(9 x + 13 \\right)}\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Differentiate sine to cosine and multiply by the inner derivative \\(9\\).",
        "zh": "正弦求导为余弦，再乘以内函数导数 \\(9\\)。"
      }
    },
    {
      "id": "c04-review-q10",
      "question": {
        "en": "Differentiate \\(\\sin{\\left(9 x + 12 \\right)}\\).",
        "zh": "对 \\(\\sin{\\left(9 x + 12 \\right)}\\) 求导。"
      },
      "options": [
        {
          "en": "\\(18 \\cos{\\left(9 x + 12 \\right)}\\)",
          "zh": "\\(18 \\cos{\\left(9 x + 12 \\right)}\\)"
        },
        {
          "en": "\\(x + 9 \\cos{\\left(9 x + 12 \\right)}\\)",
          "zh": "\\(x + 9 \\cos{\\left(9 x + 12 \\right)}\\)"
        },
        {
          "en": "\\(9 \\cos{\\left(9 x + 12 \\right)}\\)",
          "zh": "\\(9 \\cos{\\left(9 x + 12 \\right)}\\)"
        },
        {
          "en": "\\(- 9 \\cos{\\left(9 x + 12 \\right)}\\)",
          "zh": "\\(- 9 \\cos{\\left(9 x + 12 \\right)}\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Differentiate sine to cosine and multiply by the inner derivative \\(9\\).",
        "zh": "正弦求导为余弦，再乘以内函数导数 \\(9\\)。"
      }
    },
    {
      "id": "c04-review-q11",
      "question": {
        "en": "On x²+y²=\\(260\\), find dy/dx at \\(\\left( 8, \\  14\\right)\\).",
        "zh": "在 x²+y²=\\(260\\) 上，求点 \\(\\left( 8, \\  14\\right)\\) 处的 dy/dx。"
      },
      "options": [
        {
          "en": "\\(- \\frac{11}{7}\\)",
          "zh": "\\(- \\frac{11}{7}\\)"
        },
        {
          "en": "\\(\\frac{3}{7}\\)",
          "zh": "\\(\\frac{3}{7}\\)"
        },
        {
          "en": "\\(\\frac{4}{7}\\)",
          "zh": "\\(\\frac{4}{7}\\)"
        },
        {
          "en": "\\(- \\frac{4}{7}\\)",
          "zh": "\\(- \\frac{4}{7}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Differentiate to 2x+2y y′=0, hence y′=−x/y. Substitute the point.",
        "zh": "求导得 2x+2y y′=0，故 y′=−x/y，代入该点。"
      }
    },
    {
      "id": "c04-review-q12",
      "question": {
        "en": "On x²+y²=\\(109\\), find dy/dx at \\(\\left( 3, \\  10\\right)\\).",
        "zh": "在 x²+y²=\\(109\\) 上，求点 \\(\\left( 3, \\  10\\right)\\) 处的 dy/dx。"
      },
      "options": [
        {
          "en": "\\(- \\frac{3}{10}\\)",
          "zh": "\\(- \\frac{3}{10}\\)"
        },
        {
          "en": "\\(- \\frac{13}{10}\\)",
          "zh": "\\(- \\frac{13}{10}\\)"
        },
        {
          "en": "\\(\\frac{3}{10}\\)",
          "zh": "\\(\\frac{3}{10}\\)"
        },
        {
          "en": "\\(\\frac{7}{10}\\)",
          "zh": "\\(\\frac{7}{10}\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Differentiate to 2x+2y y′=0, hence y′=−x/y. Substitute the point.",
        "zh": "求导得 2x+2y y′=0，故 y′=−x/y，代入该点。"
      }
    },
    {
      "id": "c04-review-q13",
      "question": {
        "en": "Given x=\\(4\\)t, y=\\(6\\)t², find dy/dx at t=2.",
        "zh": "已知 x=\\(4\\)t，y=\\(6\\)t²，求 t=2 时 dy/dx。"
      },
      "options": [
        {
          "en": "\\(-6\\)",
          "zh": "\\(-6\\)"
        },
        {
          "en": "\\(6\\)",
          "zh": "\\(6\\)"
        },
        {
          "en": "\\(7\\)",
          "zh": "\\(7\\)"
        },
        {
          "en": "\\(5\\)",
          "zh": "\\(5\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "dx/dt=\\(4\\), dy/dt=\\(12\\)t. At t=2 the ratio is \\(6\\).",
        "zh": "dx/dt=\\(4\\)，dy/dt=\\(12\\)t，t=2 时其比值为 \\(6\\)。"
      }
    },
    {
      "id": "c04-review-q14",
      "question": {
        "en": "Given x=\\(15\\)t, y=\\(10\\)t², find dy/dx at t=2.",
        "zh": "已知 x=\\(15\\)t，y=\\(10\\)t²，求 t=2 时 dy/dx。"
      },
      "options": [
        {
          "en": "\\(\\frac{11}{3}\\)",
          "zh": "\\(\\frac{11}{3}\\)"
        },
        {
          "en": "\\(\\frac{8}{3}\\)",
          "zh": "\\(\\frac{8}{3}\\)"
        },
        {
          "en": "\\(- \\frac{8}{3}\\)",
          "zh": "\\(- \\frac{8}{3}\\)"
        },
        {
          "en": "\\(\\frac{5}{3}\\)",
          "zh": "\\(\\frac{5}{3}\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "dx/dt=\\(15\\), dy/dt=\\(20\\)t. At t=2 the ratio is \\(\\frac{8}{3}\\).",
        "zh": "dx/dt=\\(15\\)，dy/dt=\\(20\\)t，t=2 时其比值为 \\(\\frac{8}{3}\\)。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "The product rule · 1",
        "zh": "乘积求导法则 · 1"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c04-review-P01 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c04-review-P01 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Differentiate \\(x^{5} \\left(x + 9\\right)\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>对 \\(x^{5} \\left(x + 9\\right)\\) 求导。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Use u=x^\\(5\\), v=x+\\(9\\). Then u′=\\(5 x^{4}\\), v′=1. Apply the product rule.</p><p><b>Answer: \\(x^{5} + 5 x^{4} \\left(x + 9\\right)\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>令 u=x^\\(5\\)，v=x+\\(9\\)，则 u′=\\(5 x^{4}\\)，v′=1，使用乘积法则。</p><p><b>答案：\\(x^{5} + 5 x^{4} \\left(x + 9\\right)\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "The quotient rule · 2",
        "zh": "商的求导法则 · 2"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c04-review-P02 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c04-review-P02 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Differentiate \\(\\frac{8 x + 2}{x + 1}\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>对 \\(\\frac{8 x + 2}{x + 1}\\) 求导。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>The numerator of the derivative is \\(8\\)(x+1)−(\\(8\\)x+\\(2\\))=\\(6\\). Divide by (x+1)².</p><p><b>Answer: \\(\\frac{6}{\\left(x + 1\\right)^{2}}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>导数分子为 \\(8\\)(x+1)−(\\(8\\)x+\\(2\\))=\\(6\\)，再除以 (x+1)²。</p><p><b>答案：\\(\\frac{6}{\\left(x + 1\\right)^{2}}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Derivatives of exponential functions · 3",
        "zh": "指数函数求导 · 3"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c04-review-P03 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c04-review-P03 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Differentiate \\(e^{13 x + 5}\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>对 \\(e^{13 x + 5}\\) 求导。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>The exponent derivative is \\(13\\). Multiply by the original exponential.</p><p><b>Answer: \\(13 e^{13 x + 5}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>指数的导数为 \\(13\\)，乘以原指数函数即可。</p><p><b>答案：\\(13 e^{13 x + 5}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Derivatives of natural logarithmic functions · 4",
        "zh": "自然对数函数求导 · 4"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c04-review-P04 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c04-review-P04 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Differentiate \\(\\log{\\left(13 x + 8 \\right)}\\) on its real domain.</p><p><small>Show your working.</small></p>",
        "zh": "<p>在实数定义域内对 \\(\\log{\\left(13 x + 8 \\right)}\\) 求导。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>The inner derivative is \\(13\\); divide it by \\(13 x + 8\\).</p><p><b>Answer: \\(\\frac{13}{13 x + 8}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>内函数导数为 \\(13\\)，除以 \\(13 x + 8\\)。</p><p><b>答案：\\(\\frac{13}{13 x + 8}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Derivatives of trigonometric functions · 5",
        "zh": "三角函数求导 · 5"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c04-review-P05 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c04-review-P05 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Differentiate \\(\\sin{\\left(6 x + 9 \\right)}\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>对 \\(\\sin{\\left(6 x + 9 \\right)}\\) 求导。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Differentiate sine to cosine and multiply by the inner derivative \\(6\\).</p><p><b>Answer: \\(6 \\cos{\\left(6 x + 9 \\right)}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>正弦求导为余弦，再乘以内函数导数 \\(6\\)。</p><p><b>答案：\\(6 \\cos{\\left(6 x + 9 \\right)}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Implicit differentiation · 6",
        "zh": "隐函数求导 · 6"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c04-review-P06 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c04-review-P06 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>On x²+y²=\\(169\\), find dy/dx at \\(\\left( 12, \\  5\\right)\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>在 x²+y²=\\(169\\) 上，求点 \\(\\left( 12, \\  5\\right)\\) 处的 dy/dx。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Differentiate to 2x+2y y′=0, hence y′=−x/y. Substitute the point.</p><p><b>Answer: \\(- \\frac{12}{5}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>求导得 2x+2y y′=0，故 y′=−x/y，代入该点。</p><p><b>答案：\\(- \\frac{12}{5}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Parametric differentiation · 7",
        "zh": "参数方程求导 · 7"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c04-review-P07 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c04-review-P07 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Given x=\\(9\\)t, y=\\(11\\)t², find dy/dx at t=2.</p><p><small>Show your working.</small></p>",
        "zh": "<p>已知 x=\\(9\\)t，y=\\(11\\)t²，求 t=2 时 dy/dx。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>dx/dt=\\(9\\), dy/dt=\\(22\\)t. At t=2 the ratio is \\(\\frac{44}{9}\\).</p><p><b>Answer: \\(\\frac{44}{9}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>dx/dt=\\(9\\)，dy/dt=\\(22\\)t，t=2 时其比值为 \\(\\frac{44}{9}\\)。</p><p><b>答案：\\(\\frac{44}{9}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    }
  ],
  "references": []
};
