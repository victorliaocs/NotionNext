window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["cross-02"] = {
  "videos": [
    {
      "title": {
        "en": "Cross-topic review exercise 2 · temporary S1 preview",
        "zh": "跨章节复习 2 · S1 临时占位视频"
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
        "en": "Cross-topic review exercise 2 · Mixed visual review",
        "zh": "跨章节复习 2 · 综合可视化复习"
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
    "en": "<h2>Cross-topic review exercise 2</h2><p>Review the following concepts and methods.</p><h3><a href=\"#c04-t01\">4.1 The product rule</a></h3><p>Differentiate one factor at a time and add the two products.</p><p>\\((uv)'=u'v+uv'\\)</p><p>Do not omit the inner derivative; check the original domain.</p><h3><a href=\"#c04-t02\">4.2 The quotient rule</a></h3><p>For a quotient, subtract the numerator times the derivative of the denominator from the reverse product.</p><p>\\(\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}\\)</p><p>Do not omit the inner derivative; check the original domain.</p><h3><a href=\"#c04-t03\">4.3 Derivatives of exponential functions</a></h3><p>Differentiate e to a function by multiplying by the derivative of its exponent.</p><p>\\(\\frac d{dx}e^{u}=u'e^{u}\\)</p><p>Do not omit the inner derivative; check the original domain.</p><h3><a href=\"#c04-t04\">4.4 Derivatives of natural logarithmic functions</a></h3><p>For positive u, the derivative of ln u is u′/u.</p><p>\\(\\frac d{dx}\\ln u=\\frac{u'}u\\)</p><p>Do not omit the inner derivative; check the original domain.</p><h3><a href=\"#c04-t05\">4.5 Derivatives of trigonometric functions</a></h3><p>Use radians, standard derivatives and the chain rule.</p><p>\\((\\sin u)'=u'\\cos u,\\quad(\\cos u)'=-u'\\sin u\\)</p><p>Do not omit the inner derivative; check the original domain.</p><h3><a href=\"#c04-t06\">4.6 Implicit differentiation</a></h3><p>Differentiate both sides with respect to x, multiplying every derivative in y by dy/dx.</p><p>\\(\\frac d{dx}y^n=ny^{n-1}\\frac{dy}{dx}\\)</p><p>Do not omit the inner derivative; check the original domain.</p><h3><a href=\"#c04-t07\">4.7 Parametric differentiation</a></h3><p>Divide dy/dt by dx/dt when dx/dt is nonzero.</p><p>\\(\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}\\)</p><p>Do not omit the inner derivative; check the original domain.</p><h3><a href=\"#c05-t01\">5.1 Integration of exponential functions</a></h3><p>Reverse the chain rule for an exponential with linear exponent.</p><p>\\(\\int e^{kx+c}\\,dx=\\frac1k e^{kx+c}+C\\)</p><p>Differentiate your antiderivative; include C for indefinite integrals.</p><h3><a href=\"#c05-t02\">5.2 Integration of 1/(ax+b)</a></h3><p>The logarithm is the antiderivative of a reciprocal linear expression, with an absolute value for the general domain.</p><p>\\(\\int\\frac{dx}{ax+b}=\\frac1a\\ln\\lvert ax+b\\rvert+C\\)</p><p>Differentiate your antiderivative; include C for indefinite integrals.</p><h3><a href=\"#c05-t03\">5.3 Integration of sin(ax+b), cos(ax+b) and sec²(ax+b)</a></h3><p>Reverse the trigonometric derivatives and divide by the linear inner derivative.</p><p>\\(\\int\\sin(kx+c)dx=-\\frac{\\cos(kx+c)}k+C\\)</p><p>Differentiate your antiderivative; include C for indefinite integrals.</p><h3><a href=\"#c05-t04\">5.4 Further integration of trigonometric functions</a></h3><p>Rewrite squared trigonometric functions using double-angle identities before integrating.</p><p>\\(\\sin^2 x=\\frac{1-\\cos 2x}{2}\\)</p><p>Differentiate your antiderivative; include C for indefinite integrals.</p><h3><a href=\"#c06-t01\">6.1 Finding a starting point</a></h3><p>For a continuous function, opposite signs at endpoints guarantee at least one root between them.</p><p>\\(f(l)f(r)<0\\Rightarrow\\exists c\\in(l,r):f(c)=0\\)</p><p>Keep sufficient digits and check convergence or endpoint signs.</p><h3><a href=\"#c06-t02\">6.2 Improving your solution</a></h3><p>Rearrange into x=g(x), then repeatedly substitute; convergence is not automatic.</p><p>\\(x_{n+1}=g(x_n),\\quad \\lvert g'(r)\\rvert<1\\text{ locally sufficient}\\)</p><p>Keep sufficient digits and check convergence or endpoint signs.</p><h3><a href=\"#c06-t03\">6.3 Iterative processes in other areas of mathematics</a></h3><p>Model the target equation first, then apply a suitable iteration and check the residual.</p><p>\\(x_{n+1}=\\tfrac12(x_n+N/x_n)\\)</p><p>Keep sufficient digits and check convergence or endpoint signs.</p>",
    "zh": "<h2>跨章节复习 2</h2><p>本页复习覆盖以下知识点。</p><h3><a href=\"#c04-t01\">4.1 乘积求导法则</a></h3><p>每次对一个因子求导，两个乘积相加。</p><p>\\((uv)'=u'v+uv'\\)</p><p>不要漏掉内函数导数，检查定义域。</p><h3><a href=\"#c04-t02\">4.2 商的求导法则</a></h3><p>商求导的分子为分子导数乘分母减去分子乘分母导数，分母为原分母平方。</p><p>\\(\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}\\)</p><p>不要漏掉内函数导数，检查定义域。</p><h3><a href=\"#c04-t03\">4.3 指数函数求导</a></h3><p>对 e 的复合指数函数求导时，乘上指数的导数。</p><p>\\(\\frac d{dx}e^{u}=u'e^{u}\\)</p><p>不要漏掉内函数导数，检查定义域。</p><h3><a href=\"#c04-t04\">4.4 自然对数函数求导</a></h3><p>当 u 为正时，ln u 的导数为 u′/u。</p><p>\\(\\frac d{dx}\\ln u=\\frac{u'}u\\)</p><p>不要漏掉内函数导数，检查定义域。</p><h3><a href=\"#c04-t05\">4.5 三角函数求导</a></h3><p>使用弧度制、基本导数和链式法则。</p><p>\\((\\sin u)'=u'\\cos u,\\quad(\\cos u)'=-u'\\sin u\\)</p><p>不要漏掉内函数导数，检查定义域。</p><h3><a href=\"#c04-t06\">4.6 隐函数求导</a></h3><p>两边对 x 求导，每个含 y 的求导项均需乘 dy/dx。</p><p>\\(\\frac d{dx}y^n=ny^{n-1}\\frac{dy}{dx}\\)</p><p>不要漏掉内函数导数，检查定义域。</p><h3><a href=\"#c04-t07\">4.7 参数方程求导</a></h3><p>当 dx/dt 非零时，用 dy/dt 除以 dx/dt。</p><p>\\(\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}\\)</p><p>不要漏掉内函数导数，检查定义域。</p><h3><a href=\"#c05-t01\">5.1 指数函数积分</a></h3><p>对线性指数的指数函数逆用链式法则。</p><p>\\(\\int e^{kx+c}\\,dx=\\frac1k e^{kx+c}+C\\)</p><p>对原函数求导检验；不定积分别漏 C。</p><h3><a href=\"#c05-t02\">5.2 线性式倒数积分</a></h3><p>线性式倒数的原函数为对数，一般定义域需使用绝对值。</p><p>\\(\\int\\frac{dx}{ax+b}=\\frac1a\\ln\\lvert ax+b\\rvert+C\\)</p><p>对原函数求导检验；不定积分别漏 C。</p><h3><a href=\"#c05-t03\">5.3 基本三角函数积分</a></h3><p>逆用三角函数导数公式，并除以线性内函数的导数。</p><p>\\(\\int\\sin(kx+c)dx=-\\frac{\\cos(kx+c)}k+C\\)</p><p>对原函数求导检验；不定积分别漏 C。</p><h3><a href=\"#c05-t04\">5.4 三角函数积分进阶</a></h3><p>先用二倍角公式改写三角函数的平方，再积分。</p><p>\\(\\sin^2 x=\\frac{1-\\cos 2x}{2}\\)</p><p>对原函数求导检验；不定积分别漏 C。</p><h3><a href=\"#c06-t01\">6.1 数值解的初始区间</a></h3><p>连续函数在区间端点异号，保证区间内至少有一个零点。</p><p>\\(f(l)f(r)<0\\Rightarrow\\exists c\\in(l,r):f(c)=0\\)</p><p>保留足够有效数字，并检验收敛性或端点符号。</p><h3><a href=\"#c06-t02\">6.2 迭代改进近似解</a></h3><p>将方程改写为 x=g(x)，反复代入；迭代不一定收敛。</p><p>\\(x_{n+1}=g(x_n),\\quad \\lvert g'(r)\\rvert<1\\text{ locally sufficient}\\)</p><p>保留足够有效数字，并检验收敛性或端点符号。</p><h3><a href=\"#c06-t03\">6.3 迭代法的综合应用</a></h3><p>先建立目标方程，再选择迭代式，并检验残差。</p><p>\\(x_{n+1}=\\tfrac12(x_n+N/x_n)\\)</p><p>保留足够有效数字，并检验收敛性或端点符号。</p>"
  },
  "quiz": [
    {
      "id": "cross-02-q01",
      "question": {
        "en": "Differentiate \\(x^{16} \\left(x + 8\\right)\\).",
        "zh": "对 \\(x^{16} \\left(x + 8\\right)\\) 求导。"
      },
      "options": [
        {
          "en": "\\(- x^{16} - 16 x^{15} \\left(x + 8\\right)\\)",
          "zh": "\\(- x^{16} - 16 x^{15} \\left(x + 8\\right)\\)"
        },
        {
          "en": "\\(x^{16} + 16 x^{15} \\left(x + 8\\right) + x\\)",
          "zh": "\\(x^{16} + 16 x^{15} \\left(x + 8\\right) + x\\)"
        },
        {
          "en": "\\(x^{16} + 16 x^{15} \\left(x + 8\\right)\\)",
          "zh": "\\(x^{16} + 16 x^{15} \\left(x + 8\\right)\\)"
        },
        {
          "en": "\\(2 x^{16} + 32 x^{15} \\left(x + 8\\right)\\)",
          "zh": "\\(2 x^{16} + 32 x^{15} \\left(x + 8\\right)\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Use u=x^\\(16\\), v=x+\\(8\\). Then u′=\\(16 x^{15}\\), v′=1. Apply the product rule.",
        "zh": "令 u=x^\\(16\\)，v=x+\\(8\\)，则 u′=\\(16 x^{15}\\)，v′=1，使用乘积法则。"
      }
    },
    {
      "id": "cross-02-q02",
      "question": {
        "en": "Differentiate \\(\\frac{15 x + 16}{x + 1}\\).",
        "zh": "对 \\(\\frac{15 x + 16}{x + 1}\\) 求导。"
      },
      "options": [
        {
          "en": "\\(- \\frac{1}{\\left(x + 1\\right)^{2}}\\)",
          "zh": "\\(- \\frac{1}{\\left(x + 1\\right)^{2}}\\)"
        },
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
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "The numerator of the derivative is \\(15\\)(x+1)−(\\(15\\)x+\\(16\\))=\\(-1\\). Divide by (x+1)².",
        "zh": "导数分子为 \\(15\\)(x+1)−(\\(15\\)x+\\(16\\))=\\(-1\\)，再除以 (x+1)²。"
      }
    },
    {
      "id": "cross-02-q03",
      "question": {
        "en": "Differentiate \\(e^{7 x + 11}\\).",
        "zh": "对 \\(e^{7 x + 11}\\) 求导。"
      },
      "options": [
        {
          "en": "\\(x + 7 e^{7 x + 11}\\)",
          "zh": "\\(x + 7 e^{7 x + 11}\\)"
        },
        {
          "en": "\\(7 e^{7 x + 11}\\)",
          "zh": "\\(7 e^{7 x + 11}\\)"
        },
        {
          "en": "\\(- 7 e^{7 x + 11}\\)",
          "zh": "\\(- 7 e^{7 x + 11}\\)"
        },
        {
          "en": "\\(14 e^{7 x + 11}\\)",
          "zh": "\\(14 e^{7 x + 11}\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The exponent derivative is \\(7\\). Multiply by the original exponential.",
        "zh": "指数的导数为 \\(7\\)，乘以原指数函数即可。"
      }
    },
    {
      "id": "cross-02-q04",
      "question": {
        "en": "Differentiate \\(\\log{\\left(16 x + 8 \\right)}\\) on its real domain.",
        "zh": "在实数定义域内对 \\(\\log{\\left(16 x + 8 \\right)}\\) 求导。"
      },
      "options": [
        {
          "en": "\\(- \\frac{16}{16 x + 8}\\)",
          "zh": "\\(- \\frac{16}{16 x + 8}\\)"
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
          "en": "\\(x + \\frac{16}{16 x + 8}\\)",
          "zh": "\\(x + \\frac{16}{16 x + 8}\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The inner derivative is \\(16\\); divide it by \\(16 x + 8\\).",
        "zh": "内函数导数为 \\(16\\)，除以 \\(16 x + 8\\)。"
      }
    },
    {
      "id": "cross-02-q05",
      "question": {
        "en": "Differentiate \\(\\sin{\\left(9 x + 13 \\right)}\\).",
        "zh": "对 \\(\\sin{\\left(9 x + 13 \\right)}\\) 求导。"
      },
      "options": [
        {
          "en": "\\(9 \\cos{\\left(9 x + 13 \\right)}\\)",
          "zh": "\\(9 \\cos{\\left(9 x + 13 \\right)}\\)"
        },
        {
          "en": "\\(18 \\cos{\\left(9 x + 13 \\right)}\\)",
          "zh": "\\(18 \\cos{\\left(9 x + 13 \\right)}\\)"
        },
        {
          "en": "\\(x + 9 \\cos{\\left(9 x + 13 \\right)}\\)",
          "zh": "\\(x + 9 \\cos{\\left(9 x + 13 \\right)}\\)"
        },
        {
          "en": "\\(- 9 \\cos{\\left(9 x + 13 \\right)}\\)",
          "zh": "\\(- 9 \\cos{\\left(9 x + 13 \\right)}\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Differentiate sine to cosine and multiply by the inner derivative \\(9\\).",
        "zh": "正弦求导为余弦，再乘以内函数导数 \\(9\\)。"
      }
    },
    {
      "id": "cross-02-q06",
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
          "en": "\\(- \\frac{4}{7}\\)",
          "zh": "\\(- \\frac{4}{7}\\)"
        },
        {
          "en": "\\(\\frac{3}{7}\\)",
          "zh": "\\(\\frac{3}{7}\\)"
        },
        {
          "en": "\\(\\frac{4}{7}\\)",
          "zh": "\\(\\frac{4}{7}\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Differentiate to 2x+2y y′=0, hence y′=−x/y. Substitute the point.",
        "zh": "求导得 2x+2y y′=0，故 y′=−x/y，代入该点。"
      }
    },
    {
      "id": "cross-02-q07",
      "question": {
        "en": "Given x=\\(4\\)t, y=\\(6\\)t², find dy/dx at t=2.",
        "zh": "已知 x=\\(4\\)t，y=\\(6\\)t²，求 t=2 时 dy/dx。"
      },
      "options": [
        {
          "en": "\\(6\\)",
          "zh": "\\(6\\)"
        },
        {
          "en": "\\(7\\)",
          "zh": "\\(7\\)"
        },
        {
          "en": "\\(-6\\)",
          "zh": "\\(-6\\)"
        },
        {
          "en": "\\(5\\)",
          "zh": "\\(5\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "dx/dt=\\(4\\), dy/dt=\\(12\\)t. At t=2 the ratio is \\(6\\).",
        "zh": "dx/dt=\\(4\\)，dy/dt=\\(12\\)t，t=2 时其比值为 \\(6\\)。"
      }
    },
    {
      "id": "cross-02-q08",
      "question": {
        "en": "Integrate \\(e^{8 x + 13}\\), omitting C.",
        "zh": "求 \\(e^{8 x + 13}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(\\frac{e^{8 x + 13}}{4}\\)",
          "zh": "\\(\\frac{e^{8 x + 13}}{4}\\)"
        },
        {
          "en": "\\(x + \\frac{e^{8 x + 13}}{8}\\)",
          "zh": "\\(x + \\frac{e^{8 x + 13}}{8}\\)"
        },
        {
          "en": "\\(- \\frac{e^{8 x + 13}}{8}\\)",
          "zh": "\\(- \\frac{e^{8 x + 13}}{8}\\)"
        },
        {
          "en": "\\(\\frac{e^{8 x + 13}}{8}\\)",
          "zh": "\\(\\frac{e^{8 x + 13}}{8}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Divide the exponential by the inner derivative \\(8\\). Differentiating the result recovers the integrand.",
        "zh": "指数函数除以内函数导数 \\(8\\)，将结果求导即可还原被积函数。"
      }
    },
    {
      "id": "cross-02-q09",
      "question": {
        "en": "Integrate \\(\\frac{1}{15 x + 7}\\) for x>0, omitting C.",
        "zh": "在 x>0 时求 \\(\\frac{1}{15 x + 7}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(- \\frac{\\log{\\left(15 x + 7 \\right)}}{15}\\)",
          "zh": "\\(- \\frac{\\log{\\left(15 x + 7 \\right)}}{15}\\)"
        },
        {
          "en": "\\(\\frac{\\log{\\left(15 x + 7 \\right)}}{15}\\)",
          "zh": "\\(\\frac{\\log{\\left(15 x + 7 \\right)}}{15}\\)"
        },
        {
          "en": "\\(x + \\frac{\\log{\\left(15 x + 7 \\right)}}{15}\\)",
          "zh": "\\(x + \\frac{\\log{\\left(15 x + 7 \\right)}}{15}\\)"
        },
        {
          "en": "\\(\\frac{2 \\log{\\left(15 x + 7 \\right)}}{15}\\)",
          "zh": "\\(\\frac{2 \\log{\\left(15 x + 7 \\right)}}{15}\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The derivative of ln(\\(15 x + 7\\)) is \\(\\frac{15}{15 x + 7}\\). Divide by \\(15\\).",
        "zh": "ln(\\(15 x + 7\\)) 的导数为 \\(\\frac{15}{15 x + 7}\\)，所以除以 \\(15\\)。"
      }
    },
    {
      "id": "cross-02-q10",
      "question": {
        "en": "Integrate \\(\\sin{\\left(8 x + 7 \\right)}\\), omitting C.",
        "zh": "求 \\(\\sin{\\left(8 x + 7 \\right)}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(\\frac{\\cos{\\left(8 x + 7 \\right)}}{8}\\)",
          "zh": "\\(\\frac{\\cos{\\left(8 x + 7 \\right)}}{8}\\)"
        },
        {
          "en": "\\(x - \\frac{\\cos{\\left(8 x + 7 \\right)}}{8}\\)",
          "zh": "\\(x - \\frac{\\cos{\\left(8 x + 7 \\right)}}{8}\\)"
        },
        {
          "en": "\\(- \\frac{\\cos{\\left(8 x + 7 \\right)}}{8}\\)",
          "zh": "\\(- \\frac{\\cos{\\left(8 x + 7 \\right)}}{8}\\)"
        },
        {
          "en": "\\(- \\frac{\\cos{\\left(8 x + 7 \\right)}}{4}\\)",
          "zh": "\\(- \\frac{\\cos{\\left(8 x + 7 \\right)}}{4}\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The derivative of cosine is negative sine. Divide by \\(8\\) and change sign.",
        "zh": "余弦的导数为负正弦；除以 \\(8\\) 并变号。"
      }
    },
    {
      "id": "cross-02-q11",
      "question": {
        "en": "Integrate \\(12 \\sin^{2}{\\left(8 x \\right)}\\), omitting C.",
        "zh": "求 \\(12 \\sin^{2}{\\left(8 x \\right)}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(6 x - \\frac{3 \\sin{\\left(16 x \\right)}}{8}\\)",
          "zh": "\\(6 x - \\frac{3 \\sin{\\left(16 x \\right)}}{8}\\)"
        },
        {
          "en": "\\(- 6 x + \\frac{3 \\sin{\\left(16 x \\right)}}{8}\\)",
          "zh": "\\(- 6 x + \\frac{3 \\sin{\\left(16 x \\right)}}{8}\\)"
        },
        {
          "en": "\\(7 x - \\frac{3 \\sin{\\left(16 x \\right)}}{8}\\)",
          "zh": "\\(7 x - \\frac{3 \\sin{\\left(16 x \\right)}}{8}\\)"
        },
        {
          "en": "\\(12 x - \\frac{3 \\sin{\\left(16 x \\right)}}{4}\\)",
          "zh": "\\(12 x - \\frac{3 \\sin{\\left(16 x \\right)}}{4}\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Rewrite the integrand as \\(6 - 6 \\cos{\\left(16 x \\right)}\\). Integrate the constant and cosine separately.",
        "zh": "改写为 \\(6 - 6 \\cos{\\left(16 x \\right)}\\)，分别积分常数项和余弦项。"
      }
    },
    {
      "id": "cross-02-q12",
      "question": {
        "en": "For f(x)=\\(x^{2} - 259\\), find f(\\(16\\)).",
        "zh": "设 f(x)=\\(x^{2} - 259\\)，求 f(\\(16\\))。"
      },
      "options": [
        {
          "en": "\\(-4\\)",
          "zh": "\\(-4\\)"
        },
        {
          "en": "\\(3\\)",
          "zh": "\\(3\\)"
        },
        {
          "en": "\\(-2\\)",
          "zh": "\\(-2\\)"
        },
        {
          "en": "\\(-3\\)",
          "zh": "\\(-3\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Substitute x=\\(16\\): \\(256\\)−\\(259\\)=\\(-3\\). Compare the sign with a second endpoint to bracket a root.",
        "zh": "代入 x=\\(16\\)：\\(256\\)−\\(259\\)=\\(-3\\)，可与另一个端点的符号比较以确定零点区间。"
      }
    },
    {
      "id": "cross-02-q13",
      "question": {
        "en": "For xₙ₊₁=√(\\(6\\)+xₙ) with x₀=\\(4\\), find x₁ exactly.",
        "zh": "设 xₙ₊₁=√(\\(6\\)+xₙ)，x₀=\\(4\\)，精确求 x₁。"
      },
      "options": [
        {
          "en": "\\(\\sqrt{10}\\)",
          "zh": "\\(\\sqrt{10}\\)"
        },
        {
          "en": "\\(1 + \\sqrt{10}\\)",
          "zh": "\\(1 + \\sqrt{10}\\)"
        },
        {
          "en": "\\(- \\sqrt{10}\\)",
          "zh": "\\(- \\sqrt{10}\\)"
        },
        {
          "en": "\\(-1 + \\sqrt{10}\\)",
          "zh": "\\(-1 + \\sqrt{10}\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Insert the starting value into the iteration formula: √(\\(6\\)+\\(4\\))=\\(\\sqrt{10}\\).",
        "zh": "将初始值代入迭代式：√(\\(6\\)+\\(4\\))=\\(\\sqrt{10}\\)。"
      }
    },
    {
      "id": "cross-02-q14",
      "question": {
        "en": "To approximate √\\(86\\), use xₙ₊₁=(xₙ+\\(86\\)/xₙ)/2. Find x₁ for x₀=\\(9\\).",
        "zh": "为近似 √\\(86\\)，使用 xₙ₊₁=(xₙ+\\(86\\)/xₙ)/2。若 x₀=\\(9\\)，求 x₁。"
      },
      "options": [
        {
          "en": "\\(- \\frac{167}{18}\\)",
          "zh": "\\(- \\frac{167}{18}\\)"
        },
        {
          "en": "\\(\\frac{167}{18}\\)",
          "zh": "\\(\\frac{167}{18}\\)"
        },
        {
          "en": "\\(\\frac{149}{18}\\)",
          "zh": "\\(\\frac{149}{18}\\)"
        },
        {
          "en": "\\(\\frac{185}{18}\\)",
          "zh": "\\(\\frac{185}{18}\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Substitution gives half of \\(9\\)+\\(\\frac{86}{9}\\), which is \\(\\frac{167}{18}\\).",
        "zh": "代入得 \\(9\\) 与 \\(\\frac{86}{9}\\) 的平均值，即 \\(\\frac{167}{18}\\)。"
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
        "en": "Math1234567 original short-answer practice · cross-02-P01 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · cross-02-P01 · 非 Cambridge 真题"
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
        "en": "Math1234567 original short-answer practice · cross-02-P02 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · cross-02-P02 · 非 Cambridge 真题"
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
        "en": "Derivatives of natural logarithmic functions · 3",
        "zh": "自然对数函数求导 · 3"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · cross-02-P03 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · cross-02-P03 · 非 Cambridge 真题"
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
        "en": "Derivatives of trigonometric functions · 4",
        "zh": "三角函数求导 · 4"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · cross-02-P04 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · cross-02-P04 · 非 Cambridge 真题"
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
        "en": "Parametric differentiation · 5",
        "zh": "参数方程求导 · 5"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · cross-02-P05 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · cross-02-P05 · 非 Cambridge 真题"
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
    },
    {
      "title": {
        "en": "Integration of exponential functions · 6",
        "zh": "指数函数积分 · 6"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · cross-02-P06 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · cross-02-P06 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Integrate \\(e^{14 x + 8}\\), omitting C.</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 \\(e^{14 x + 8}\\) 的不定积分（省略 C）。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Divide the exponential by the inner derivative \\(14\\). Differentiating the result recovers the integrand.</p><p><b>Answer: \\(\\frac{e^{14 x + 8}}{14}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>指数函数除以内函数导数 \\(14\\)，将结果求导即可还原被积函数。</p><p><b>答案：\\(\\frac{e^{14 x + 8}}{14}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Integration of sin(ax+b), cos(ax+b) and sec²(ax+b) · 7",
        "zh": "基本三角函数积分 · 7"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · cross-02-P07 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · cross-02-P07 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Integrate \\(\\sin{\\left(6 x + 5 \\right)}\\), omitting C.</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 \\(\\sin{\\left(6 x + 5 \\right)}\\) 的不定积分（省略 C）。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>The derivative of cosine is negative sine. Divide by \\(6\\) and change sign.</p><p><b>Answer: \\(- \\frac{\\cos{\\left(6 x + 5 \\right)}}{6}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>余弦的导数为负正弦；除以 \\(6\\) 并变号。</p><p><b>答案：\\(- \\frac{\\cos{\\left(6 x + 5 \\right)}}{6}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Further integration of trigonometric functions · 8",
        "zh": "三角函数积分进阶 · 8"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · cross-02-P08 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · cross-02-P08 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Integrate \\(15 \\sin^{2}{\\left(4 x \\right)}\\), omitting C.</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 \\(15 \\sin^{2}{\\left(4 x \\right)}\\) 的不定积分（省略 C）。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Rewrite the integrand as \\(\\frac{15}{2} - \\frac{15 \\cos{\\left(8 x \\right)}}{2}\\). Integrate the constant and cosine separately.</p><p><b>Answer: \\(\\frac{15 x}{2} - \\frac{15 \\sin{\\left(8 x \\right)}}{16}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>改写为 \\(\\frac{15}{2} - \\frac{15 \\cos{\\left(8 x \\right)}}{2}\\)，分别积分常数项和余弦项。</p><p><b>答案：\\(\\frac{15 x}{2} - \\frac{15 \\sin{\\left(8 x \\right)}}{16}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Improving your solution · 9",
        "zh": "迭代改进近似解 · 9"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · cross-02-P09 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · cross-02-P09 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>For xₙ₊₁=√(\\(11\\)+xₙ) with x₀=\\(5\\), find x₁ exactly.</p><p><small>Show your working.</small></p>",
        "zh": "<p>设 xₙ₊₁=√(\\(11\\)+xₙ)，x₀=\\(5\\)，精确求 x₁。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Insert the starting value into the iteration formula: √(\\(11\\)+\\(5\\))=\\(4\\).</p><p><b>Answer: \\(4\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>将初始值代入迭代式：√(\\(11\\)+\\(5\\))=\\(4\\)。</p><p><b>答案：\\(4\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Iterative processes in other areas of mathematics · 10",
        "zh": "迭代法的综合应用 · 10"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · cross-02-P10 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · cross-02-P10 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>To approximate √\\(128\\), use xₙ₊₁=(xₙ+\\(128\\)/xₙ)/2. Find x₁ for x₀=\\(11\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>为近似 √\\(128\\)，使用 xₙ₊₁=(xₙ+\\(128\\)/xₙ)/2。若 x₀=\\(11\\)，求 x₁。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Substitution gives half of \\(11\\)+\\(\\frac{128}{11}\\), which is \\(\\frac{249}{22}\\).</p><p><b>Answer: \\(\\frac{249}{22}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>代入得 \\(11\\) 与 \\(\\frac{128}{11}\\) 的平均值，即 \\(\\frac{249}{22}\\)。</p><p><b>答案：\\(\\frac{249}{22}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    }
  ],
  "references": []
};
