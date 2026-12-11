window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c09-review"] = {
  "videos": [
    {
      "title": {
        "en": "End-of-chapter review exercise 9 · temporary S1 preview",
        "zh": "第 9 章章末复习 · S1 临时占位视频"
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
        "en": "End-of-chapter review exercise 9 · Mixed visual review",
        "zh": "第 9 章章末复习 · 综合可视化复习"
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
    "en": "<h2>End-of-chapter review exercise 9</h2><p>Review the following concepts and methods.</p><h3><a href=\"#c09-t01\">9.1 Integration as the reverse of differentiation</a></h3><p>An antiderivative has the given function as its derivative. Add an arbitrary constant for indefinite integration.</p><p>\\(\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}+C\\quad(n\\ne-1)\\)</p><p>Increase the exponent and divide by the new exponent.</p><h3><a href=\"#c09-t02\">9.2 Finding the constant of integration</a></h3><p>Use an initial condition or a point on the curve to determine C after integration.</p><p>\\(y=F(x)+C,\\quad C=y_0-F(x_0)\\)</p><p>Substitute into the integrated function, not the derivative.</p><h3><a href=\"#c09-t03\">9.3 Integration of expressions of the form (ax + b)^n</a></h3><p>Reverse the chain rule for powers of linear expressions by dividing by the inner gradient.</p><p>\\(\\int(ax+b)^n\\,dx=\\frac{(ax+b)^{n+1}}{a(n+1)}+C\\quad(n\\ne-1, a\\ne0)\\)</p><p>Do not multiply by a; divide by a.</p><h3><a href=\"#c09-t04\">9.4 Further indefinite integration</a></h3><p>Expand products or rewrite radicals and reciprocals as powers before integrating.</p><p>\\(\\int x^{1/2}\\,dx=\\frac23x^{3/2}+C\\)</p><p>The power rule excludes exponent −1.</p><h3><a href=\"#c09-t05\">9.5 Definite integration</a></h3><p>The fundamental theorem evaluates a definite integral by subtracting antiderivative values at the bounds.</p><p>\\(\\int_p^q f(x)\\,dx=F(q)-F(p)\\)</p><p>Subtract the entire lower-limit value.</p><h3><a href=\"#c09-t06\">9.6 Area under a curve</a></h3><p>Integrate above the x-axis, negate integrals below it, and split at sign changes to find geometric area.</p><p>\\(A=\\int_p^q |f(x)|\\,dx\\)</p><p>Signed integral and geometric area may differ.</p><h3><a href=\"#c09-t07\">9.7 Area bounded by a curve and a line or by two curves</a></h3><p>Find intersections, then integrate upper minus lower curve over each interval.</p><p>\\(A=\\int_p^q[f(x)-g(x)]\\,dx\\quad(f\\geq g)\\)</p><p>The upper and lower functions may exchange roles.</p><h3><a href=\"#c09-t08\">9.8 Improper integrals</a></h3><p>A definite integral with an infinite bound or singular endpoint is defined via a limit; convergence requires a finite limit.</p><p>\\(\\int_a^\\infty f(x)\\,dx=\\lim_{B\\to\\infty}\\int_a^B f(x)\\,dx\\)</p><p>Never substitute infinity as though it were a real number. This section follows the textbook; check syllabus scope for exams.</p><h3><a href=\"#c09-t09\">9.9 Volumes of revolution</a></h3><p>Rotating around the x-axis gives circular cross-sections of radius |y|. Integrate cross-sectional area.</p><p>\\(V=\\pi\\int_p^q y^2\\,dx\\)</p><p>Square the radius inside the integral, not the final integral.</p>",
    "zh": "<h2>第 9 章章末复习</h2><p>本页复习覆盖以下知识点。</p><h3><a href=\"#c09-t01\">9.1 积分是微分的逆运算</a></h3><p>原函数的导数是被积函数。不定积分要加任意积分常数。</p><p>\\(\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}+C\\quad(n\\ne-1)\\)</p><p>指数加一，再除以新指数。</p><h3><a href=\"#c09-t02\">9.2 求积分常数</a></h3><p>积分后利用初始条件或曲线上的点确定 C。</p><p>\\(y=F(x)+C,\\quad C=y_0-F(x_0)\\)</p><p>代入积分后的原函数，而非导函数。</p><h3><a href=\"#c09-t03\">9.3 线性式幂函数的积分</a></h3><p>对一次式的幂积分，逆用链式法则并除以内层斜率。</p><p>\\(\\int(ax+b)^n\\,dx=\\frac{(ax+b)^{n+1}}{a(n+1)}+C\\quad(n\\ne-1, a\\ne0)\\)</p><p>应除以 a，而不是乘 a。</p><h3><a href=\"#c09-t04\">9.4 不定积分进阶</a></h3><p>先展开乘积，或将根式与倒数改写为幂，再逐项积分。</p><p>\\(\\int x^{1/2}\\,dx=\\frac23x^{3/2}+C\\)</p><p>幂函数积分法则不适用于指数 −1。</p><h3><a href=\"#c09-t05\">9.5 定积分</a></h3><p>微积分基本定理：定积分等于原函数在上限与下限的函数值之差。</p><p>\\(\\int_p^q f(x)\\,dx=F(q)-F(p)\\)</p><p>减去完整的下限代入值。</p><h3><a href=\"#c09-t06\">9.6 曲线下的面积</a></h3><p>横轴上方直接积分，下方取负；变号处拆分求几何面积。</p><p>\\(A=\\int_p^q |f(x)|\\,dx\\)</p><p>定积分的有符号值与几何面积可能不同。</p><h3><a href=\"#c09-t07\">9.7 两曲线之间的面积</a></h3><p>先求交点，再分区间积分上方曲线减下方曲线。</p><p>\\(A=\\int_p^q[f(x)-g(x)]\\,dx\\quad(f\\geq g)\\)</p><p>上下曲线的位置可能互换。</p><h3><a href=\"#c09-t08\">9.8 反常积分</a></h3><p>含无穷积分限或奇异端点的积分以极限定义；有限极限才收敛。</p><p>\\(\\int_a^\\infty f(x)\\,dx=\\lim_{B\\to\\infty}\\int_a^B f(x)\\,dx\\)</p><p>不能将无穷当作实数代入。本节遵循教材目录，备考时请核对考试大纲范围。</p><h3><a href=\"#c09-t09\">9.9 旋转体体积</a></h3><p>绕 x 轴旋转得到半径 |y| 的圆截面，对截面积积分。</p><p>\\(V=\\pi\\int_p^q y^2\\,dx\\)</p><p>在积分内部平方半径，而不是将积分结果平方。</p>"
  },
  "quiz": [
    {
      "id": "c09-review-q01",
      "question": {
        "en": "Find the antiderivative of \\(15 x^{2} + 14\\), excluding the arbitrary constant.",
        "zh": "求 \\(15 x^{2} + 14\\) 的一个原函数（不写任意常数）。"
      },
      "options": [
        {
          "en": "\\(15 x^{3} + 14 x\\)",
          "zh": "\\(15 x^{3} + 14 x\\)"
        },
        {
          "en": "\\(5 x^{3} + 14 x\\)",
          "zh": "\\(5 x^{3} + 14 x\\)"
        },
        {
          "en": "\\(30 x\\)",
          "zh": "\\(30 x\\)"
        },
        {
          "en": "\\(\\frac{15 x^{2}}{2} + 14 x\\)",
          "zh": "\\(\\frac{15 x^{2}}{2} + 14 x\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Integrate term by term: \\(5 x^{3} + 14 x\\) + C. Differentiate to check.",
        "zh": "逐项积分得 \\(5 x^{3} + 14 x\\) + C，求导可验证。"
      }
    },
    {
      "id": "c09-review-q02",
      "question": {
        "en": "Find the antiderivative of \\(7 x^{2} + 14\\), excluding the arbitrary constant.",
        "zh": "求 \\(7 x^{2} + 14\\) 的一个原函数（不写任意常数）。"
      },
      "options": [
        {
          "en": "\\(\\frac{7 x^{3}}{3} + 14 x\\)",
          "zh": "\\(\\frac{7 x^{3}}{3} + 14 x\\)"
        },
        {
          "en": "\\(\\frac{7 x^{2}}{2} + 14 x\\)",
          "zh": "\\(\\frac{7 x^{2}}{2} + 14 x\\)"
        },
        {
          "en": "\\(14 x\\)",
          "zh": "\\(14 x\\)"
        },
        {
          "en": "\\(7 x^{3} + 14 x\\)",
          "zh": "\\(7 x^{3} + 14 x\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Integrate term by term: \\(\\frac{7 x^{3}}{3} + 14 x\\) + C. Differentiate to check.",
        "zh": "逐项积分得 \\(\\frac{7 x^{3}}{3} + 14 x\\) + C，求导可验证。"
      }
    },
    {
      "id": "c09-review-q03",
      "question": {
        "en": "Given dy/dx=\\(14 x\\) and y=\\(2\\) when x=1, find y.",
        "zh": "已知 dy/dx=\\(14 x\\) 且 x=1 时 y=\\(2\\)，求 y。"
      },
      "options": [
        {
          "en": "\\(7 x^{2} + 2\\)",
          "zh": "\\(7 x^{2} + 2\\)"
        },
        {
          "en": "\\(7 x^{2} - 5\\)",
          "zh": "\\(7 x^{2} - 5\\)"
        },
        {
          "en": "\\(14 x^{2} - 5\\)",
          "zh": "\\(14 x^{2} - 5\\)"
        },
        {
          "en": "\\(7 x^{2} + 5\\)",
          "zh": "\\(7 x^{2} + 5\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Integrate: y=\\(7 x^{2}\\)+C. At x=1, \\(2\\)=\\(7\\)+C, so C=\\(-5\\).",
        "zh": "积分得 y=\\(7 x^{2}\\)+C，代入 x=1、y=\\(2\\) 得 C=\\(-5\\)。"
      }
    },
    {
      "id": "c09-review-q04",
      "question": {
        "en": "Given dy/dx=\\(16 x\\) and y=\\(11\\) when x=1, find y.",
        "zh": "已知 dy/dx=\\(16 x\\) 且 x=1 时 y=\\(11\\)，求 y。"
      },
      "options": [
        {
          "en": "\\(8 x^{2} + 11\\)",
          "zh": "\\(8 x^{2} + 11\\)"
        },
        {
          "en": "\\(8 x^{2} - 3\\)",
          "zh": "\\(8 x^{2} - 3\\)"
        },
        {
          "en": "\\(16 x^{2} + 3\\)",
          "zh": "\\(16 x^{2} + 3\\)"
        },
        {
          "en": "\\(8 x^{2} + 3\\)",
          "zh": "\\(8 x^{2} + 3\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Integrate: y=\\(8 x^{2}\\)+C. At x=1, \\(11\\)=\\(8\\)+C, so C=\\(3\\).",
        "zh": "积分得 y=\\(8 x^{2}\\)+C，代入 x=1、y=\\(11\\) 得 C=\\(3\\)。"
      }
    },
    {
      "id": "c09-review-q05",
      "question": {
        "en": "Integrate \\(\\left(8 x + 10\\right)^{2}\\), ignoring the integration constant.",
        "zh": "求 \\(\\left(8 x + 10\\right)^{2}\\) 的不定积分（不写积分常数）。"
      },
      "options": [
        {
          "en": "\\(\\frac{\\left(8 x + 10\\right)^{3}}{3}\\)",
          "zh": "\\(\\frac{\\left(8 x + 10\\right)^{3}}{3}\\)"
        },
        {
          "en": "\\(\\frac{8 \\left(8 x + 10\\right)^{3}}{3}\\)",
          "zh": "\\(\\frac{8 \\left(8 x + 10\\right)^{3}}{3}\\)"
        },
        {
          "en": "\\(\\frac{\\left(8 x + 10\\right)^{2}}{16}\\)",
          "zh": "\\(\\frac{\\left(8 x + 10\\right)^{2}}{16}\\)"
        },
        {
          "en": "\\(\\frac{\\left(8 x + 10\\right)^{3}}{24}\\)",
          "zh": "\\(\\frac{\\left(8 x + 10\\right)^{3}}{24}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Increase exponent to 3 and divide by 3 times the inner gradient \\(8\\): \\(\\frac{\\left(8 x + 10\\right)^{3}}{24}\\).",
        "zh": "指数增至 3，再除以 3 与内层斜率 \\(8\\) 的乘积，得 \\(\\frac{\\left(8 x + 10\\right)^{3}}{24}\\)。"
      }
    },
    {
      "id": "c09-review-q06",
      "question": {
        "en": "Integrate \\(\\left(12 x + 7\\right)^{2}\\), ignoring the integration constant.",
        "zh": "求 \\(\\left(12 x + 7\\right)^{2}\\) 的不定积分（不写积分常数）。"
      },
      "options": [
        {
          "en": "\\(\\frac{\\left(12 x + 7\\right)^{3}}{36}\\)",
          "zh": "\\(\\frac{\\left(12 x + 7\\right)^{3}}{36}\\)"
        },
        {
          "en": "\\(\\frac{\\left(12 x + 7\\right)^{2}}{24}\\)",
          "zh": "\\(\\frac{\\left(12 x + 7\\right)^{2}}{24}\\)"
        },
        {
          "en": "\\(\\frac{\\left(12 x + 7\\right)^{3}}{3}\\)",
          "zh": "\\(\\frac{\\left(12 x + 7\\right)^{3}}{3}\\)"
        },
        {
          "en": "\\(4 \\left(12 x + 7\\right)^{3}\\)",
          "zh": "\\(4 \\left(12 x + 7\\right)^{3}\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Increase exponent to 3 and divide by 3 times the inner gradient \\(12\\): \\(\\frac{\\left(12 x + 7\\right)^{3}}{36}\\).",
        "zh": "指数增至 3，再除以 3 与内层斜率 \\(12\\) 的乘积，得 \\(\\frac{\\left(12 x + 7\\right)^{3}}{36}\\)。"
      }
    },
    {
      "id": "c09-review-q07",
      "question": {
        "en": "For x>0, integrate \\(12 \\sqrt{x} + \\frac{10}{x^{2}}\\), ignoring C.",
        "zh": "在 x>0 时求 \\(12 \\sqrt{x} + \\frac{10}{x^{2}}\\) 的不定积分（不写 C）。"
      },
      "options": [
        {
          "en": "\\(12 \\sqrt{x} - \\frac{10}{x}\\)",
          "zh": "\\(12 \\sqrt{x} - \\frac{10}{x}\\)"
        },
        {
          "en": "\\(8 x^{\\frac{3}{2}} - \\frac{10}{x}\\)",
          "zh": "\\(8 x^{\\frac{3}{2}} - \\frac{10}{x}\\)"
        },
        {
          "en": "\\(8 x^{\\frac{3}{2}} + \\frac{10}{x}\\)",
          "zh": "\\(8 x^{\\frac{3}{2}} + \\frac{10}{x}\\)"
        },
        {
          "en": "\\(12 x^{\\frac{3}{2}} - \\frac{10}{x}\\)",
          "zh": "\\(12 x^{\\frac{3}{2}} - \\frac{10}{x}\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Rewrite as ax^(1/2)+bx^(−2). Increase each exponent by one and divide by the new exponent: \\(8 x^{\\frac{3}{2}} - \\frac{10}{x}\\).",
        "zh": "改写为 ax^(1/2)+bx^(−2)，逐项指数加一并除以新指数，得 \\(8 x^{\\frac{3}{2}} - \\frac{10}{x}\\)。"
      }
    },
    {
      "id": "c09-review-q08",
      "question": {
        "en": "For x>0, integrate \\(10 \\sqrt{x} + \\frac{12}{x^{2}}\\), ignoring C.",
        "zh": "在 x>0 时求 \\(10 \\sqrt{x} + \\frac{12}{x^{2}}\\) 的不定积分（不写 C）。"
      },
      "options": [
        {
          "en": "\\(10 \\sqrt{x} - \\frac{12}{x}\\)",
          "zh": "\\(10 \\sqrt{x} - \\frac{12}{x}\\)"
        },
        {
          "en": "\\(\\frac{20 x^{\\frac{3}{2}}}{3} - \\frac{12}{x}\\)",
          "zh": "\\(\\frac{20 x^{\\frac{3}{2}}}{3} - \\frac{12}{x}\\)"
        },
        {
          "en": "\\(\\frac{20 x^{\\frac{3}{2}}}{3} + \\frac{12}{x}\\)",
          "zh": "\\(\\frac{20 x^{\\frac{3}{2}}}{3} + \\frac{12}{x}\\)"
        },
        {
          "en": "\\(10 x^{\\frac{3}{2}} - \\frac{12}{x}\\)",
          "zh": "\\(10 x^{\\frac{3}{2}} - \\frac{12}{x}\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Rewrite as ax^(1/2)+bx^(−2). Increase each exponent by one and divide by the new exponent: \\(\\frac{20 x^{\\frac{3}{2}}}{3} - \\frac{12}{x}\\).",
        "zh": "改写为 ax^(1/2)+bx^(−2)，逐项指数加一并除以新指数，得 \\(\\frac{20 x^{\\frac{3}{2}}}{3} - \\frac{12}{x}\\)。"
      }
    },
    {
      "id": "c09-review-q09",
      "question": {
        "en": "Evaluate \\(\\int\\limits_{1}^{3} \\left(20 x + 4\\right)\\, dx\\).",
        "zh": "计算 \\(\\int\\limits_{1}^{3} \\left(20 x + 4\\right)\\, dx\\)。"
      },
      "options": [
        {
          "en": "\\(88\\)",
          "zh": "\\(88\\)"
        },
        {
          "en": "\\(116\\)",
          "zh": "\\(116\\)"
        },
        {
          "en": "\\(92\\)",
          "zh": "\\(92\\)"
        },
        {
          "en": "\\(102\\)",
          "zh": "\\(102\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "An antiderivative is \\(10 x^{2} + 4 x\\). Its values at 3 and 1 are \\(102\\) and \\(14\\); subtract to get \\(88\\).",
        "zh": "原函数 \\(10 x^{2} + 4 x\\)，在 3 和 1 处分别为 \\(102\\)、\\(14\\)，相减得 \\(88\\)。"
      }
    },
    {
      "id": "c09-review-q10",
      "question": {
        "en": "Evaluate \\(\\int\\limits_{1}^{3} \\left(16 x + 10\\right)\\, dx\\).",
        "zh": "计算 \\(\\int\\limits_{1}^{3} \\left(16 x + 10\\right)\\, dx\\)。"
      },
      "options": [
        {
          "en": "\\(102\\)",
          "zh": "\\(102\\)"
        },
        {
          "en": "\\(94\\)",
          "zh": "\\(94\\)"
        },
        {
          "en": "\\(120\\)",
          "zh": "\\(120\\)"
        },
        {
          "en": "\\(84\\)",
          "zh": "\\(84\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "An antiderivative is \\(8 x^{2} + 10 x\\). Its values at 3 and 1 are \\(102\\) and \\(18\\); subtract to get \\(84\\).",
        "zh": "原函数 \\(8 x^{2} + 10 x\\)，在 3 和 1 处分别为 \\(102\\)、\\(18\\)，相减得 \\(84\\)。"
      }
    },
    {
      "id": "c09-review-q11",
      "question": {
        "en": "Find the area between y=\\(14 x + 12\\), the x-axis, x=0 and x=2.",
        "zh": "求 y=\\(14 x + 12\\)、x 轴、x=0 与 x=2 围成的面积。"
      },
      "options": [
        {
          "en": "\\(38\\)",
          "zh": "\\(38\\)"
        },
        {
          "en": "\\(52\\)",
          "zh": "\\(52\\)"
        },
        {
          "en": "\\(40\\)",
          "zh": "\\(40\\)"
        },
        {
          "en": "\\(80\\)",
          "zh": "\\(80\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The line is positive on [0,2]. Integrate \\(14 x + 12\\) from 0 to 2: \\(7 x^{2} + 12 x\\) evaluated at the endpoints gives \\(52\\).",
        "zh": "直线在 [0,2] 上方，积分 \\(14 x + 12\\)，原函数 \\(7 x^{2} + 12 x\\) 上下限相减得 \\(52\\)。"
      }
    },
    {
      "id": "c09-review-q12",
      "question": {
        "en": "Find the area between y=\\(12 x + 15\\), the x-axis, x=0 and x=2.",
        "zh": "求 y=\\(12 x + 15\\)、x 轴、x=0 与 x=2 围成的面积。"
      },
      "options": [
        {
          "en": "\\(42\\)",
          "zh": "\\(42\\)"
        },
        {
          "en": "\\(54\\)",
          "zh": "\\(54\\)"
        },
        {
          "en": "\\(39\\)",
          "zh": "\\(39\\)"
        },
        {
          "en": "\\(78\\)",
          "zh": "\\(78\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The line is positive on [0,2]. Integrate \\(12 x + 15\\) from 0 to 2: \\(6 x^{2} + 15 x\\) evaluated at the endpoints gives \\(54\\).",
        "zh": "直线在 [0,2] 上方，积分 \\(12 x + 15\\)，原函数 \\(6 x^{2} + 15 x\\) 上下限相减得 \\(54\\)。"
      }
    },
    {
      "id": "c09-review-q13",
      "question": {
        "en": "Find the bounded area between y=\\(12 x\\) and y=x².",
        "zh": "求 y=\\(12 x\\) 与 y=x² 所围面积。"
      },
      "options": [
        {
          "en": "\\(576\\)",
          "zh": "\\(576\\)"
        },
        {
          "en": "\\(288\\)",
          "zh": "\\(288\\)"
        },
        {
          "en": "\\(864\\)",
          "zh": "\\(864\\)"
        },
        {
          "en": "\\(24\\)",
          "zh": "\\(24\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Intersections are x=0 and x=\\(12\\). The line is higher between them. Integrate \\(- x^{2} + 12 x\\): \\(- \\frac{x^{3}}{3} + 6 x^{2}\\), giving \\(288\\).",
        "zh": "交点横坐标 0、\\(12\\)，区间内直线在上。积分 \\(- x^{2} + 12 x\\)，原函数 \\(- \\frac{x^{3}}{3} + 6 x^{2}\\)，得 \\(288\\)。"
      }
    },
    {
      "id": "c09-review-q14",
      "question": {
        "en": "Find the bounded area between y=\\(5 x\\) and y=x².",
        "zh": "求 y=\\(5 x\\) 与 y=x² 所围面积。"
      },
      "options": [
        {
          "en": "\\(\\frac{125}{6}\\)",
          "zh": "\\(\\frac{125}{6}\\)"
        },
        {
          "en": "\\(\\frac{125}{3}\\)",
          "zh": "\\(\\frac{125}{3}\\)"
        },
        {
          "en": "\\(\\frac{25}{6}\\)",
          "zh": "\\(\\frac{25}{6}\\)"
        },
        {
          "en": "\\(\\frac{125}{2}\\)",
          "zh": "\\(\\frac{125}{2}\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Intersections are x=0 and x=\\(5\\). The line is higher between them. Integrate \\(- x^{2} + 5 x\\): \\(- \\frac{x^{3}}{3} + \\frac{5 x^{2}}{2}\\), giving \\(\\frac{125}{6}\\).",
        "zh": "交点横坐标 0、\\(5\\)，区间内直线在上。积分 \\(- x^{2} + 5 x\\)，原函数 \\(- \\frac{x^{3}}{3} + \\frac{5 x^{2}}{2}\\)，得 \\(\\frac{125}{6}\\)。"
      }
    },
    {
      "id": "c09-review-q15",
      "question": {
        "en": "Evaluate \\(\\int\\limits_{8}^{\\infty} \\frac{7}{x^{2}}\\, dx\\).",
        "zh": "计算 \\(\\int\\limits_{8}^{\\infty} \\frac{7}{x^{2}}\\, dx\\)。"
      },
      "options": [
        {
          "en": "\\(56\\)",
          "zh": "\\(56\\)"
        },
        {
          "en": "\\(\\frac{7}{64}\\)",
          "zh": "\\(\\frac{7}{64}\\)"
        },
        {
          "en": "\\(\\frac{7}{8}\\)",
          "zh": "\\(\\frac{7}{8}\\)"
        },
        {
          "en": "\\(- \\frac{7}{8}\\)",
          "zh": "\\(- \\frac{7}{8}\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Integrate to −a/x. From \\(8\\) to B the value is \\(\\frac{7}{8}\\)−\\(7\\)/B; as B tends to infinity the second term vanishes.",
        "zh": "原函数为 −a/x。从 \\(8\\) 到 B 积分为 \\(\\frac{7}{8}\\)−\\(7\\)/B，令 B 趋于无穷，第二项趋零。"
      }
    },
    {
      "id": "c09-review-q16",
      "question": {
        "en": "Evaluate \\(\\int\\limits_{11}^{\\infty} \\frac{4}{x^{2}}\\, dx\\).",
        "zh": "计算 \\(\\int\\limits_{11}^{\\infty} \\frac{4}{x^{2}}\\, dx\\)。"
      },
      "options": [
        {
          "en": "\\(- \\frac{4}{11}\\)",
          "zh": "\\(- \\frac{4}{11}\\)"
        },
        {
          "en": "\\(\\frac{4}{121}\\)",
          "zh": "\\(\\frac{4}{121}\\)"
        },
        {
          "en": "\\(44\\)",
          "zh": "\\(44\\)"
        },
        {
          "en": "\\(\\frac{4}{11}\\)",
          "zh": "\\(\\frac{4}{11}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Integrate to −a/x. From \\(11\\) to B the value is \\(\\frac{4}{11}\\)−\\(4\\)/B; as B tends to infinity the second term vanishes.",
        "zh": "原函数为 −a/x。从 \\(11\\) 到 B 积分为 \\(\\frac{4}{11}\\)−\\(4\\)/B，令 B 趋于无穷，第二项趋零。"
      }
    },
    {
      "id": "c09-review-q17",
      "question": {
        "en": "The region under y=\\(9 x\\) from x=0 to x=\\(10\\) rotates about the x-axis. Find the volume.",
        "zh": "y=\\(9 x\\) 在 x=0 至 x=\\(10\\) 下方区域绕 x 轴旋转，求体积。"
      },
      "options": [
        {
          "en": "\\(54000 \\pi\\)",
          "zh": "\\(54000 \\pi\\)"
        },
        {
          "en": "\\(450 \\pi\\)",
          "zh": "\\(450 \\pi\\)"
        },
        {
          "en": "\\(4050 \\pi\\)",
          "zh": "\\(4050 \\pi\\)"
        },
        {
          "en": "\\(27000 \\pi\\)",
          "zh": "\\(27000 \\pi\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Each cross-section has area πa²x². Integrate from 0 to \\(10\\): \\(27000 \\pi\\).",
        "zh": "圆截面积为 πa²x²，在 0 至 \\(10\\) 上积分得 \\(27000 \\pi\\)。"
      }
    },
    {
      "id": "c09-review-q18",
      "question": {
        "en": "The region under y=\\(2 x\\) from x=0 to x=\\(12\\) rotates about the x-axis. Find the volume.",
        "zh": "y=\\(2 x\\) 在 x=0 至 x=\\(12\\) 下方区域绕 x 轴旋转，求体积。"
      },
      "options": [
        {
          "en": "\\(144 \\pi\\)",
          "zh": "\\(144 \\pi\\)"
        },
        {
          "en": "\\(2304 \\pi\\)",
          "zh": "\\(2304 \\pi\\)"
        },
        {
          "en": "\\(4608 \\pi\\)",
          "zh": "\\(4608 \\pi\\)"
        },
        {
          "en": "\\(288 \\pi\\)",
          "zh": "\\(288 \\pi\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Each cross-section has area πa²x². Integrate from 0 to \\(12\\): \\(2304 \\pi\\).",
        "zh": "圆截面积为 πa²x²，在 0 至 \\(12\\) 上积分得 \\(2304 \\pi\\)。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "Integration as the reverse of differentiation · 1",
        "zh": "积分是微分的逆运算 · 1"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c09-review-P01 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c09-review-P01 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the antiderivative of \\(4 x^{2} + 2\\), excluding the arbitrary constant.</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 \\(4 x^{2} + 2\\) 的一个原函数（不写任意常数）。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Integrate term by term: \\(\\frac{4 x^{3}}{3} + 2 x\\) + C. Differentiate to check.</p><p><b>Answer: \\(\\frac{4 x^{3}}{3} + 2 x\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>逐项积分得 \\(\\frac{4 x^{3}}{3} + 2 x\\) + C，求导可验证。</p><p><b>答案：\\(\\frac{4 x^{3}}{3} + 2 x\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Finding the constant of integration · 2",
        "zh": "求积分常数 · 2"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c09-review-P02 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c09-review-P02 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Given dy/dx=\\(14 x\\) and y=\\(6\\) when x=1, find y.</p><p><small>Show your working.</small></p>",
        "zh": "<p>已知 dy/dx=\\(14 x\\) 且 x=1 时 y=\\(6\\)，求 y。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Integrate: y=\\(7 x^{2}\\)+C. At x=1, \\(6\\)=\\(7\\)+C, so C=\\(-1\\).</p><p><b>Answer: \\(7 x^{2} - 1\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>积分得 y=\\(7 x^{2}\\)+C，代入 x=1、y=\\(6\\) 得 C=\\(-1\\)。</p><p><b>答案：\\(7 x^{2} - 1\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Integration of expressions of the form (ax + b)^n · 3",
        "zh": "线性式幂函数的积分 · 3"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c09-review-P03 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c09-review-P03 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Integrate \\(\\left(6 x + 14\\right)^{2}\\), ignoring the integration constant.</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 \\(\\left(6 x + 14\\right)^{2}\\) 的不定积分（不写积分常数）。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Increase exponent to 3 and divide by 3 times the inner gradient \\(6\\): \\(\\frac{\\left(6 x + 14\\right)^{3}}{18}\\).</p><p><b>Answer: \\(\\frac{\\left(6 x + 14\\right)^{3}}{18}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>指数增至 3，再除以 3 与内层斜率 \\(6\\) 的乘积，得 \\(\\frac{\\left(6 x + 14\\right)^{3}}{18}\\)。</p><p><b>答案：\\(\\frac{\\left(6 x + 14\\right)^{3}}{18}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Further indefinite integration · 4",
        "zh": "不定积分进阶 · 4"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c09-review-P04 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c09-review-P04 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>For x&gt;0, integrate \\(6 \\sqrt{x} + \\frac{15}{x^{2}}\\), ignoring C.</p><p><small>Show your working.</small></p>",
        "zh": "<p>在 x&gt;0 时求 \\(6 \\sqrt{x} + \\frac{15}{x^{2}}\\) 的不定积分（不写 C）。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Rewrite as ax^(1/2)+bx^(−2). Increase each exponent by one and divide by the new exponent: \\(4 x^{\\frac{3}{2}} - \\frac{15}{x}\\).</p><p><b>Answer: \\(4 x^{\\frac{3}{2}} - \\frac{15}{x}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>改写为 ax^(1/2)+bx^(−2)，逐项指数加一并除以新指数，得 \\(4 x^{\\frac{3}{2}} - \\frac{15}{x}\\)。</p><p><b>答案：\\(4 x^{\\frac{3}{2}} - \\frac{15}{x}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Definite integration · 5",
        "zh": "定积分 · 5"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c09-review-P05 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c09-review-P05 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Evaluate \\(\\int\\limits_{1}^{3} \\left(4 x + 14\\right)\\, dx\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>计算 \\(\\int\\limits_{1}^{3} \\left(4 x + 14\\right)\\, dx\\)。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>An antiderivative is \\(2 x^{2} + 14 x\\). Its values at 3 and 1 are \\(60\\) and \\(16\\); subtract to get \\(44\\).</p><p><b>Answer: \\(44\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>原函数 \\(2 x^{2} + 14 x\\)，在 3 和 1 处分别为 \\(60\\)、\\(16\\)，相减得 \\(44\\)。</p><p><b>答案：\\(44\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Area under a curve · 6",
        "zh": "曲线下的面积 · 6"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c09-review-P06 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c09-review-P06 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the area between y=\\(6 x + 10\\), the x-axis, x=0 and x=2.</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 y=\\(6 x + 10\\)、x 轴、x=0 与 x=2 围成的面积。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>The line is positive on [0,2]. Integrate \\(6 x + 10\\) from 0 to 2: \\(3 x^{2} + 10 x\\) evaluated at the endpoints gives \\(32\\).</p><p><b>Answer: \\(32\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>直线在 [0,2] 上方，积分 \\(6 x + 10\\)，原函数 \\(3 x^{2} + 10 x\\) 上下限相减得 \\(32\\)。</p><p><b>答案：\\(32\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Area bounded by a curve and a line or by two curves · 7",
        "zh": "两曲线之间的面积 · 7"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c09-review-P07 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c09-review-P07 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the bounded area between y=\\(8 x\\) and y=x².</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 y=\\(8 x\\) 与 y=x² 所围面积。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Intersections are x=0 and x=\\(8\\). The line is higher between them. Integrate \\(- x^{2} + 8 x\\): \\(- \\frac{x^{3}}{3} + 4 x^{2}\\), giving \\(\\frac{256}{3}\\).</p><p><b>Answer: \\(\\frac{256}{3}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>交点横坐标 0、\\(8\\)，区间内直线在上。积分 \\(- x^{2} + 8 x\\)，原函数 \\(- \\frac{x^{3}}{3} + 4 x^{2}\\)，得 \\(\\frac{256}{3}\\)。</p><p><b>答案：\\(\\frac{256}{3}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Improper integrals · 8",
        "zh": "反常积分 · 8"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c09-review-P08 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c09-review-P08 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Evaluate \\(\\int\\limits_{9}^{\\infty} \\frac{3}{x^{2}}\\, dx\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>计算 \\(\\int\\limits_{9}^{\\infty} \\frac{3}{x^{2}}\\, dx\\)。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Integrate to −a/x. From \\(9\\) to B the value is \\(\\frac{1}{3}\\)−\\(3\\)/B; as B tends to infinity the second term vanishes.</p><p><b>Answer: \\(\\frac{1}{3}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>原函数为 −a/x。从 \\(9\\) 到 B 积分为 \\(\\frac{1}{3}\\)−\\(3\\)/B，令 B 趋于无穷，第二项趋零。</p><p><b>答案：\\(\\frac{1}{3}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Volumes of revolution · 9",
        "zh": "旋转体体积 · 9"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c09-review-P09 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c09-review-P09 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>The region under y=\\(3 x\\) from x=0 to x=\\(2\\) rotates about the x-axis. Find the volume.</p><p><small>Show your working.</small></p>",
        "zh": "<p>y=\\(3 x\\) 在 x=0 至 x=\\(2\\) 下方区域绕 x 轴旋转，求体积。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Each cross-section has area πa²x². Integrate from 0 to \\(2\\): \\(24 \\pi\\).</p><p><b>Answer: \\(24 \\pi\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>圆截面积为 πa²x²，在 0 至 \\(2\\) 上积分得 \\(24 \\pi\\)。</p><p><b>答案：\\(24 \\pi\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    }
  ],
  "references": []
};
