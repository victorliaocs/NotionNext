window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["cross-03"] = {
  "videos": [
    {
      "title": {
        "en": "Cross-topic review exercise 3 · temporary S1 preview",
        "zh": "跨章节复习 3 · S1 临时占位视频"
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
        "en": "Cross-topic review exercise 3 · Mixed visual review",
        "zh": "跨章节复习 3 · 综合可视化复习"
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
    "en": "<h2>Cross-topic review exercise 3</h2><p>Review the following concepts and methods.</p><h3><a href=\"#c07-t01\">7.1 Derivatives and gradient functions</a></h3><p>The derivative is the limiting gradient of a secant; for powers multiply by the exponent and reduce it by one.</p><p>\\(f\\prime(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}h,\\quad (x^n)\\prime=nx^{n-1}\\)</p><p>The derivative of a constant is zero.</p><h3><a href=\"#c07-t02\">7.2 The chain rule</a></h3><p>For a composite function differentiate the outside with the inside unchanged, then multiply by the derivative of the inside.</p><p>\\(\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\)</p><p>Remember the derivative of the inner expression.</p><h3><a href=\"#c07-t03\">7.3 Tangents and normals</a></h3><p>The tangent gradient at x=p is f′(p); the normal gradient is its negative reciprocal when nonzero.</p><p>\\(y-f(p)=f\\prime(p)(x-p),\\quad m_N=-1/f\\prime(p)\\)</p><p>Use the original function to obtain the point, not its derivative.</p><h3><a href=\"#c07-t04\">7.4 Second derivatives</a></h3><p>The second derivative is the derivative of the first derivative; it describes the rate of change of gradient.</p><p>\\(f\\prime\\prime(x)=\\frac{d^2y}{dx^2}\\)</p><p>Do not square the first derivative.</p><h3><a href=\"#c08-t01\">8.1 Increasing and decreasing functions</a></h3><p>A positive derivative on an interval implies increasing behaviour; a negative derivative implies decreasing behaviour.</p><p>\\(f\\prime(x)>0\\Rightarrow f\\text{ increasing}\\)</p><p>A negative function value does not imply a negative gradient.</p><h3><a href=\"#c08-t02\">8.2 Stationary points</a></h3><p>A stationary point has derivative zero. A positive second derivative gives a local minimum; a negative one gives a local maximum.</p><p>\\(f\\prime(p)=0,\\quad f\\prime\\prime(p)>0\\Rightarrow\\text{local minimum}\\)</p><p>If the second derivative is zero, investigate the gradient sign on both sides.</p><h3><a href=\"#c08-t03\">8.3 Practical maximum and minimum problems</a></h3><p>Express the objective in one variable using constraints, find critical points and compare with feasible endpoints.</p><p>\\(A=x(L-x),\\quad A\\prime=L-2x\\)</p><p>Check the feasible domain and the requested units.</p><h3><a href=\"#c08-t04\">8.4 Rates of change</a></h3><p>A derivative with respect to time gives an instantaneous rate of change.</p><p>\\(v=\\frac{ds}{dt},\\quad a=\\frac{dv}{dt}\\)</p><p>Keep the units of the derivative consistent with the variables.</p><h3><a href=\"#c08-t05\">8.5 Practical applications of connected rates of change</a></h3><p>Differentiate a relationship between variables with respect to time, applying the chain rule.</p><p>\\(\\frac{dA}{dt}=\\frac{dA}{dr}\\frac{dr}{dt}\\)</p><p>Substitute instantaneous values after differentiating.</p><h3><a href=\"#c09-t01\">9.1 Integration as the reverse of differentiation</a></h3><p>An antiderivative has the given function as its derivative. Add an arbitrary constant for indefinite integration.</p><p>\\(\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}+C\\quad(n\\ne-1)\\)</p><p>Increase the exponent and divide by the new exponent.</p><h3><a href=\"#c09-t02\">9.2 Finding the constant of integration</a></h3><p>Use an initial condition or a point on the curve to determine C after integration.</p><p>\\(y=F(x)+C,\\quad C=y_0-F(x_0)\\)</p><p>Substitute into the integrated function, not the derivative.</p><h3><a href=\"#c09-t03\">9.3 Integration of expressions of the form (ax + b)^n</a></h3><p>Reverse the chain rule for powers of linear expressions by dividing by the inner gradient.</p><p>\\(\\int(ax+b)^n\\,dx=\\frac{(ax+b)^{n+1}}{a(n+1)}+C\\quad(n\\ne-1, a\\ne0)\\)</p><p>Do not multiply by a; divide by a.</p><h3><a href=\"#c09-t04\">9.4 Further indefinite integration</a></h3><p>Expand products or rewrite radicals and reciprocals as powers before integrating.</p><p>\\(\\int x^{1/2}\\,dx=\\frac23x^{3/2}+C\\)</p><p>The power rule excludes exponent −1.</p><h3><a href=\"#c09-t05\">9.5 Definite integration</a></h3><p>The fundamental theorem evaluates a definite integral by subtracting antiderivative values at the bounds.</p><p>\\(\\int_p^q f(x)\\,dx=F(q)-F(p)\\)</p><p>Subtract the entire lower-limit value.</p><h3><a href=\"#c09-t06\">9.6 Area under a curve</a></h3><p>Integrate above the x-axis, negate integrals below it, and split at sign changes to find geometric area.</p><p>\\(A=\\int_p^q |f(x)|\\,dx\\)</p><p>Signed integral and geometric area may differ.</p><h3><a href=\"#c09-t07\">9.7 Area bounded by a curve and a line or by two curves</a></h3><p>Find intersections, then integrate upper minus lower curve over each interval.</p><p>\\(A=\\int_p^q[f(x)-g(x)]\\,dx\\quad(f\\geq g)\\)</p><p>The upper and lower functions may exchange roles.</p><h3><a href=\"#c09-t08\">9.8 Improper integrals</a></h3><p>A definite integral with an infinite bound or singular endpoint is defined via a limit; convergence requires a finite limit.</p><p>\\(\\int_a^\\infty f(x)\\,dx=\\lim_{B\\to\\infty}\\int_a^B f(x)\\,dx\\)</p><p>Never substitute infinity as though it were a real number. This section follows the textbook; check syllabus scope for exams.</p><h3><a href=\"#c09-t09\">9.9 Volumes of revolution</a></h3><p>Rotating around the x-axis gives circular cross-sections of radius |y|. Integrate cross-sectional area.</p><p>\\(V=\\pi\\int_p^q y^2\\,dx\\)</p><p>Square the radius inside the integral, not the final integral.</p>",
    "zh": "<h2>跨章节复习 3</h2><p>本页复习覆盖以下知识点。</p><h3><a href=\"#c07-t01\">7.1 导数与斜率函数</a></h3><p>导数是割线斜率的极限；幂函数求导时指数作为系数，指数减一。</p><p>\\(f\\prime(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}h,\\quad (x^n)\\prime=nx^{n-1}\\)</p><p>常数的导数为零。</p><h3><a href=\"#c07-t02\">7.2 链式法则</a></h3><p>复合函数求导先求外函数导数并保留内函数，再乘内函数导数。</p><p>\\(\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\)</p><p>不要漏乘内函数导数。</p><h3><a href=\"#c07-t03\">7.3 切线与法线</a></h3><p>x=p 处切线斜率为 f′(p)；不为零时法线斜率为其负倒数。</p><p>\\(y-f(p)=f\\prime(p)(x-p),\\quad m_N=-1/f\\prime(p)\\)</p><p>用原函数求切点坐标，不是导数。</p><h3><a href=\"#c07-t04\">7.4 二阶导数</a></h3><p>二阶导数是一阶导数的导数，刻画斜率的变化率。</p><p>\\(f\\prime\\prime(x)=\\frac{d^2y}{dx^2}\\)</p><p>二阶导数不是一阶导数的平方。</p><h3><a href=\"#c08-t01\">8.1 函数的增减性</a></h3><p>区间内导数为正则函数递增，为负则递减。</p><p>\\(f\\prime(x)>0\\Rightarrow f\\text{ increasing}\\)</p><p>函数值为负不表示斜率为负。</p><h3><a href=\"#c08-t02\">8.2 驻点</a></h3><p>驻点的一阶导数为零；二阶导数正则局部极小，负则局部极大。</p><p>\\(f\\prime(p)=0,\\quad f\\prime\\prime(p)>0\\Rightarrow\\text{local minimum}\\)</p><p>二阶导数为零时需检查两侧导数符号。</p><h3><a href=\"#c08-t03\">8.3 实际最优化问题</a></h3><p>利用约束将目标写成单变量函数，求临界点并与可行端点比较。</p><p>\\(A=x(L-x),\\quad A\\prime=L-2x\\)</p><p>检查可行域及题目要求的单位。</p><h3><a href=\"#c08-t04\">8.4 变化率</a></h3><p>对时间求导得到瞬时变化率。</p><p>\\(v=\\frac{ds}{dt},\\quad a=\\frac{dv}{dt}\\)</p><p>导数单位需与变量单位一致。</p><h3><a href=\"#c08-t05\">8.5 相关变化率的实际应用</a></h3><p>对变量之间的关系关于时间求导，应用链式法则。</p><p>\\(\\frac{dA}{dt}=\\frac{dA}{dr}\\frac{dr}{dt}\\)</p><p>先求导，再代入瞬时数值。</p><h3><a href=\"#c09-t01\">9.1 积分是微分的逆运算</a></h3><p>原函数的导数是被积函数。不定积分要加任意积分常数。</p><p>\\(\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}+C\\quad(n\\ne-1)\\)</p><p>指数加一，再除以新指数。</p><h3><a href=\"#c09-t02\">9.2 求积分常数</a></h3><p>积分后利用初始条件或曲线上的点确定 C。</p><p>\\(y=F(x)+C,\\quad C=y_0-F(x_0)\\)</p><p>代入积分后的原函数，而非导函数。</p><h3><a href=\"#c09-t03\">9.3 线性式幂函数的积分</a></h3><p>对一次式的幂积分，逆用链式法则并除以内层斜率。</p><p>\\(\\int(ax+b)^n\\,dx=\\frac{(ax+b)^{n+1}}{a(n+1)}+C\\quad(n\\ne-1, a\\ne0)\\)</p><p>应除以 a，而不是乘 a。</p><h3><a href=\"#c09-t04\">9.4 不定积分进阶</a></h3><p>先展开乘积，或将根式与倒数改写为幂，再逐项积分。</p><p>\\(\\int x^{1/2}\\,dx=\\frac23x^{3/2}+C\\)</p><p>幂函数积分法则不适用于指数 −1。</p><h3><a href=\"#c09-t05\">9.5 定积分</a></h3><p>微积分基本定理：定积分等于原函数在上限与下限的函数值之差。</p><p>\\(\\int_p^q f(x)\\,dx=F(q)-F(p)\\)</p><p>减去完整的下限代入值。</p><h3><a href=\"#c09-t06\">9.6 曲线下的面积</a></h3><p>横轴上方直接积分，下方取负；变号处拆分求几何面积。</p><p>\\(A=\\int_p^q |f(x)|\\,dx\\)</p><p>定积分的有符号值与几何面积可能不同。</p><h3><a href=\"#c09-t07\">9.7 两曲线之间的面积</a></h3><p>先求交点，再分区间积分上方曲线减下方曲线。</p><p>\\(A=\\int_p^q[f(x)-g(x)]\\,dx\\quad(f\\geq g)\\)</p><p>上下曲线的位置可能互换。</p><h3><a href=\"#c09-t08\">9.8 反常积分</a></h3><p>含无穷积分限或奇异端点的积分以极限定义；有限极限才收敛。</p><p>\\(\\int_a^\\infty f(x)\\,dx=\\lim_{B\\to\\infty}\\int_a^B f(x)\\,dx\\)</p><p>不能将无穷当作实数代入。本节遵循教材目录，备考时请核对考试大纲范围。</p><h3><a href=\"#c09-t09\">9.9 旋转体体积</a></h3><p>绕 x 轴旋转得到半径 |y| 的圆截面，对截面积积分。</p><p>\\(V=\\pi\\int_p^q y^2\\,dx\\)</p><p>在积分内部平方半径，而不是将积分结果平方。</p>"
  },
  "quiz": [
    {
      "id": "cross-03-q01",
      "question": {
        "en": "Differentiate \\(5 x^{3} + 9 x + 2\\) with respect to x.",
        "zh": "求 \\(5 x^{3} + 9 x + 2\\) 关于 x 的导数。"
      },
      "options": [
        {
          "en": "\\(15 x^{2} + 11\\)",
          "zh": "\\(15 x^{2} + 11\\)"
        },
        {
          "en": "\\(15 x^{3} + 9\\)",
          "zh": "\\(15 x^{3} + 9\\)"
        },
        {
          "en": "\\(5 x^{2} + 9\\)",
          "zh": "\\(5 x^{2} + 9\\)"
        },
        {
          "en": "\\(15 x^{2} + 9\\)",
          "zh": "\\(15 x^{2} + 9\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Differentiate term by term: ax³ gives 3ax², bx gives b, and 2 gives zero. Result: \\(15 x^{2} + 9\\).",
        "zh": "逐项求导：ax³ 得 3ax²，bx 得 b，常数 2 得零，故为 \\(15 x^{2} + 9\\)。"
      }
    },
    {
      "id": "cross-03-q02",
      "question": {
        "en": "Differentiate \\(\\left(10 x + 6\\right)^{3}\\).",
        "zh": "求 \\(\\left(10 x + 6\\right)^{3}\\) 的导数。"
      },
      "options": [
        {
          "en": "\\(3 \\left(10 x + 6\\right)^{2}\\)",
          "zh": "\\(3 \\left(10 x + 6\\right)^{2}\\)"
        },
        {
          "en": "\\(10 \\left(10 x + 6\\right)^{2}\\)",
          "zh": "\\(10 \\left(10 x + 6\\right)^{2}\\)"
        },
        {
          "en": "\\(30 \\left(10 x + 6\\right)^{3}\\)",
          "zh": "\\(30 \\left(10 x + 6\\right)^{3}\\)"
        },
        {
          "en": "\\(30 \\left(10 x + 6\\right)^{2}\\)",
          "zh": "\\(30 \\left(10 x + 6\\right)^{2}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Let u=\\(10 x + 6\\), so du/dx=\\(10\\). Multiply 3u² by \\(10\\) to obtain \\(30 \\left(10 x + 6\\right)^{2}\\).",
        "zh": "令 u=\\(10 x + 6\\)，du/dx=\\(10\\)，将 3u² 乘 \\(10\\) 得 \\(30 \\left(10 x + 6\\right)^{2}\\)。"
      }
    },
    {
      "id": "cross-03-q03",
      "question": {
        "en": "Find the normal gradient to y=\\(x^{2} + 16\\) at x=\\(7\\).",
        "zh": "求 y=\\(x^{2} + 16\\) 在 x=\\(7\\) 处的法线斜率。"
      },
      "options": [
        {
          "en": "\\(- \\frac{1}{14}\\)",
          "zh": "\\(- \\frac{1}{14}\\)"
        },
        {
          "en": "\\(14\\)",
          "zh": "\\(14\\)"
        },
        {
          "en": "\\(\\frac{1}{14}\\)",
          "zh": "\\(\\frac{1}{14}\\)"
        },
        {
          "en": "\\(-14\\)",
          "zh": "\\(-14\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "The tangent gradient is 2x=\\(14\\). Take its negative reciprocal: \\(- \\frac{1}{14}\\).",
        "zh": "切线斜率为 2x=\\(14\\)，取负倒数得 \\(- \\frac{1}{14}\\)。"
      }
    },
    {
      "id": "cross-03-q04",
      "question": {
        "en": "Find the second derivative of \\(14 x^{4} + 13 x^{2}\\).",
        "zh": "求 \\(14 x^{4} + 13 x^{2}\\) 的二阶导数。"
      },
      "options": [
        {
          "en": "\\(168 x^{2} + 26\\)",
          "zh": "\\(168 x^{2} + 26\\)"
        },
        {
          "en": "\\(168 x^{2} + 13\\)",
          "zh": "\\(168 x^{2} + 13\\)"
        },
        {
          "en": "\\(168 x^{2}\\)",
          "zh": "\\(168 x^{2}\\)"
        },
        {
          "en": "\\(56 x^{3} + 26 x\\)",
          "zh": "\\(56 x^{3} + 26 x\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "First derivative: \\(56 x^{3} + 26 x\\). Differentiate again: \\(168 x^{2} + 26\\).",
        "zh": "一阶导数 \\(56 x^{3} + 26 x\\)，再次求导得 \\(168 x^{2} + 26\\)。"
      }
    },
    {
      "id": "cross-03-q05",
      "question": {
        "en": "For which x is f(x)=\\(x^{2} - 30 x + 9\\) strictly decreasing with f′(x)<0?",
        "zh": "f(x)=\\(x^{2} - 30 x + 9\\) 在何范围满足 f′(x)<0？"
      },
      "options": [
        {
          "en": "\\(\\left(-\\infty, -15\\right)\\)",
          "zh": "\\(\\left(-\\infty, -15\\right)\\)"
        },
        {
          "en": "\\(\\left(-\\infty, 15\\right)\\)",
          "zh": "\\(\\left(-\\infty, 15\\right)\\)"
        },
        {
          "en": "\\(\\left(15, \\infty\\right)\\)",
          "zh": "\\(\\left(15, \\infty\\right)\\)"
        },
        {
          "en": "\\(\\left(-15, 15\\right)\\)",
          "zh": "\\(\\left(-15, 15\\right)\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Differentiate: f′(x)=\\(2 x - 30\\). Solve f′(x)<0 to obtain x<\\(15\\).",
        "zh": "求导 f′(x)=\\(2 x - 30\\)，解 f′(x)<0 得 x<\\(15\\)。"
      }
    },
    {
      "id": "cross-03-q06",
      "question": {
        "en": "Find the stationary point of y=\\(x^{2} - 24 x + 152\\).",
        "zh": "求 y=\\(x^{2} - 24 x + 152\\) 的驻点坐标。"
      },
      "options": [
        {
          "en": "\\(\\left( -12, \\  8\\right)\\)",
          "zh": "\\(\\left( -12, \\  8\\right)\\)"
        },
        {
          "en": "\\(\\left( 12, \\  8\\right)\\)",
          "zh": "\\(\\left( 12, \\  8\\right)\\)"
        },
        {
          "en": "\\(\\left( 12, \\  -8\\right)\\)",
          "zh": "\\(\\left( 12, \\  -8\\right)\\)"
        },
        {
          "en": "\\(\\left( 8, \\  12\\right)\\)",
          "zh": "\\(\\left( 8, \\  12\\right)\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Set y′=\\(2 x - 24\\)=0, so x=\\(12\\). Substitution gives y=\\(8\\); y″=2>0, a minimum.",
        "zh": "令 y′=\\(2 x - 24\\)=0，得 x=\\(12\\)，代入得 y=\\(8\\)；y″=2>0，为极小点。"
      }
    },
    {
      "id": "cross-03-q07",
      "question": {
        "en": "A rectangle has perimeter \\(12\\) cm. What is its maximum area in cm²?",
        "zh": "矩形周长 \\(12\\) cm，求最大面积（cm²）。"
      },
      "options": [
        {
          "en": "\\(9\\)",
          "zh": "\\(9\\)"
        },
        {
          "en": "\\(36\\)",
          "zh": "\\(36\\)"
        },
        {
          "en": "\\(6\\)",
          "zh": "\\(6\\)"
        },
        {
          "en": "\\(18\\)",
          "zh": "\\(18\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Let sides be x and \\(6\\)−x. Area is \\(x \\left(6 - x\\right)\\). A′=0 at x=\\(3\\), and the endpoints give zero area, so maximum is \\(9\\).",
        "zh": "设两边为 x 与 \\(6\\)−x，面积 \\(x \\left(6 - x\\right)\\)。A′=0 得 x=\\(3\\)，端点面积为零，故最大面积 \\(9\\)。"
      }
    },
    {
      "id": "cross-03-q08",
      "question": {
        "en": "A particle has displacement s=\\(3 t^{2} + 9 t\\) metres. Find its velocity at t=2 seconds.",
        "zh": "质点位移 s=\\(3 t^{2} + 9 t\\) 米，求 t=2 秒时的速度（m/s）。"
      },
      "options": [
        {
          "en": "\\(21\\)",
          "zh": "\\(21\\)"
        },
        {
          "en": "\\(24\\)",
          "zh": "\\(24\\)"
        },
        {
          "en": "\\(15\\)",
          "zh": "\\(15\\)"
        },
        {
          "en": "\\(30\\)",
          "zh": "\\(30\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "v=ds/dt=\\(6 t + 9\\). At t=2, v=\\(21\\) m/s.",
        "zh": "v=ds/dt=\\(6 t + 9\\)，代 t=2 得 \\(21\\) m/s。"
      }
    },
    {
      "id": "cross-03-q09",
      "question": {
        "en": "A circular disc has radius \\(6\\) cm and radius increasing at \\(15\\) cm/s. Find its instantaneous area growth rate.",
        "zh": "圆盘半径为 \\(6\\) cm，半径增长速率为 \\(15\\) cm/s，求瞬时面积增长率（cm²/s）。"
      },
      "options": [
        {
          "en": "\\(180 \\pi\\)",
          "zh": "\\(180 \\pi\\)"
        },
        {
          "en": "\\(12 \\pi\\)",
          "zh": "\\(12 \\pi\\)"
        },
        {
          "en": "\\(540 \\pi\\)",
          "zh": "\\(540 \\pi\\)"
        },
        {
          "en": "\\(90 \\pi\\)",
          "zh": "\\(90 \\pi\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "A=πr², so dA/dt=2πr dr/dt. Substitute r=\\(6\\), dr/dt=\\(15\\) to get \\(180 \\pi\\).",
        "zh": "A=πr²，故 dA/dt=2πr dr/dt。代入 r=\\(6\\)、dr/dt=\\(15\\) 得 \\(180 \\pi\\)。"
      }
    },
    {
      "id": "cross-03-q10",
      "question": {
        "en": "Find the antiderivative of \\(15 x^{2} + 14\\), excluding the arbitrary constant.",
        "zh": "求 \\(15 x^{2} + 14\\) 的一个原函数（不写任意常数）。"
      },
      "options": [
        {
          "en": "\\(\\frac{15 x^{2}}{2} + 14 x\\)",
          "zh": "\\(\\frac{15 x^{2}}{2} + 14 x\\)"
        },
        {
          "en": "\\(30 x\\)",
          "zh": "\\(30 x\\)"
        },
        {
          "en": "\\(5 x^{3} + 14 x\\)",
          "zh": "\\(5 x^{3} + 14 x\\)"
        },
        {
          "en": "\\(15 x^{3} + 14 x\\)",
          "zh": "\\(15 x^{3} + 14 x\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Integrate term by term: \\(5 x^{3} + 14 x\\) + C. Differentiate to check.",
        "zh": "逐项积分得 \\(5 x^{3} + 14 x\\) + C，求导可验证。"
      }
    },
    {
      "id": "cross-03-q11",
      "question": {
        "en": "Given dy/dx=\\(14 x\\) and y=\\(2\\) when x=1, find y.",
        "zh": "已知 dy/dx=\\(14 x\\) 且 x=1 时 y=\\(2\\)，求 y。"
      },
      "options": [
        {
          "en": "\\(7 x^{2} - 5\\)",
          "zh": "\\(7 x^{2} - 5\\)"
        },
        {
          "en": "\\(7 x^{2} + 2\\)",
          "zh": "\\(7 x^{2} + 2\\)"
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
      "correct": 0,
      "explanation": {
        "en": "Integrate: y=\\(7 x^{2}\\)+C. At x=1, \\(2\\)=\\(7\\)+C, so C=\\(-5\\).",
        "zh": "积分得 y=\\(7 x^{2}\\)+C，代入 x=1、y=\\(2\\) 得 C=\\(-5\\)。"
      }
    },
    {
      "id": "cross-03-q12",
      "question": {
        "en": "Integrate \\(\\left(8 x + 10\\right)^{2}\\), ignoring the integration constant.",
        "zh": "求 \\(\\left(8 x + 10\\right)^{2}\\) 的不定积分（不写积分常数）。"
      },
      "options": [
        {
          "en": "\\(\\frac{8 \\left(8 x + 10\\right)^{3}}{3}\\)",
          "zh": "\\(\\frac{8 \\left(8 x + 10\\right)^{3}}{3}\\)"
        },
        {
          "en": "\\(\\frac{\\left(8 x + 10\\right)^{3}}{24}\\)",
          "zh": "\\(\\frac{\\left(8 x + 10\\right)^{3}}{24}\\)"
        },
        {
          "en": "\\(\\frac{\\left(8 x + 10\\right)^{2}}{16}\\)",
          "zh": "\\(\\frac{\\left(8 x + 10\\right)^{2}}{16}\\)"
        },
        {
          "en": "\\(\\frac{\\left(8 x + 10\\right)^{3}}{3}\\)",
          "zh": "\\(\\frac{\\left(8 x + 10\\right)^{3}}{3}\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Increase exponent to 3 and divide by 3 times the inner gradient \\(8\\): \\(\\frac{\\left(8 x + 10\\right)^{3}}{24}\\).",
        "zh": "指数增至 3，再除以 3 与内层斜率 \\(8\\) 的乘积，得 \\(\\frac{\\left(8 x + 10\\right)^{3}}{24}\\)。"
      }
    },
    {
      "id": "cross-03-q13",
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
          "en": "\\(12 x^{\\frac{3}{2}} - \\frac{10}{x}\\)",
          "zh": "\\(12 x^{\\frac{3}{2}} - \\frac{10}{x}\\)"
        },
        {
          "en": "\\(8 x^{\\frac{3}{2}} + \\frac{10}{x}\\)",
          "zh": "\\(8 x^{\\frac{3}{2}} + \\frac{10}{x}\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Rewrite as ax^(1/2)+bx^(−2). Increase each exponent by one and divide by the new exponent: \\(8 x^{\\frac{3}{2}} - \\frac{10}{x}\\).",
        "zh": "改写为 ax^(1/2)+bx^(−2)，逐项指数加一并除以新指数，得 \\(8 x^{\\frac{3}{2}} - \\frac{10}{x}\\)。"
      }
    },
    {
      "id": "cross-03-q14",
      "question": {
        "en": "Evaluate \\(\\int\\limits_{1}^{3} \\left(20 x + 4\\right)\\, dx\\).",
        "zh": "计算 \\(\\int\\limits_{1}^{3} \\left(20 x + 4\\right)\\, dx\\)。"
      },
      "options": [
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
        },
        {
          "en": "\\(88\\)",
          "zh": "\\(88\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "An antiderivative is \\(10 x^{2} + 4 x\\). Its values at 3 and 1 are \\(102\\) and \\(14\\); subtract to get \\(88\\).",
        "zh": "原函数 \\(10 x^{2} + 4 x\\)，在 3 和 1 处分别为 \\(102\\)、\\(14\\)，相减得 \\(88\\)。"
      }
    },
    {
      "id": "cross-03-q15",
      "question": {
        "en": "Find the area between y=\\(14 x + 12\\), the x-axis, x=0 and x=2.",
        "zh": "求 y=\\(14 x + 12\\)、x 轴、x=0 与 x=2 围成的面积。"
      },
      "options": [
        {
          "en": "\\(52\\)",
          "zh": "\\(52\\)"
        },
        {
          "en": "\\(80\\)",
          "zh": "\\(80\\)"
        },
        {
          "en": "\\(40\\)",
          "zh": "\\(40\\)"
        },
        {
          "en": "\\(38\\)",
          "zh": "\\(38\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "The line is positive on [0,2]. Integrate \\(14 x + 12\\) from 0 to 2: \\(7 x^{2} + 12 x\\) evaluated at the endpoints gives \\(52\\).",
        "zh": "直线在 [0,2] 上方，积分 \\(14 x + 12\\)，原函数 \\(7 x^{2} + 12 x\\) 上下限相减得 \\(52\\)。"
      }
    },
    {
      "id": "cross-03-q16",
      "question": {
        "en": "Find the bounded area between y=\\(12 x\\) and y=x².",
        "zh": "求 y=\\(12 x\\) 与 y=x² 所围面积。"
      },
      "options": [
        {
          "en": "\\(864\\)",
          "zh": "\\(864\\)"
        },
        {
          "en": "\\(288\\)",
          "zh": "\\(288\\)"
        },
        {
          "en": "\\(576\\)",
          "zh": "\\(576\\)"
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
      "id": "cross-03-q17",
      "question": {
        "en": "Evaluate \\(\\int\\limits_{8}^{\\infty} \\frac{7}{x^{2}}\\, dx\\).",
        "zh": "计算 \\(\\int\\limits_{8}^{\\infty} \\frac{7}{x^{2}}\\, dx\\)。"
      },
      "options": [
        {
          "en": "\\(\\frac{7}{8}\\)",
          "zh": "\\(\\frac{7}{8}\\)"
        },
        {
          "en": "\\(- \\frac{7}{8}\\)",
          "zh": "\\(- \\frac{7}{8}\\)"
        },
        {
          "en": "\\(56\\)",
          "zh": "\\(56\\)"
        },
        {
          "en": "\\(\\frac{7}{64}\\)",
          "zh": "\\(\\frac{7}{64}\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Integrate to −a/x. From \\(8\\) to B the value is \\(\\frac{7}{8}\\)−\\(7\\)/B; as B tends to infinity the second term vanishes.",
        "zh": "原函数为 −a/x。从 \\(8\\) 到 B 积分为 \\(\\frac{7}{8}\\)−\\(7\\)/B，令 B 趋于无穷，第二项趋零。"
      }
    },
    {
      "id": "cross-03-q18",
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
          "en": "\\(27000 \\pi\\)",
          "zh": "\\(27000 \\pi\\)"
        },
        {
          "en": "\\(4050 \\pi\\)",
          "zh": "\\(4050 \\pi\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Each cross-section has area πa²x². Integrate from 0 to \\(10\\): \\(27000 \\pi\\).",
        "zh": "圆截面积为 πa²x²，在 0 至 \\(10\\) 上积分得 \\(27000 \\pi\\)。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "Derivatives and gradient functions · 1",
        "zh": "导数与斜率函数 · 1"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · cross-03-P01 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · cross-03-P01 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Differentiate \\(16 x^{3} + 11 x + 2\\) with respect to x.</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 \\(16 x^{3} + 11 x + 2\\) 关于 x 的导数。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Differentiate term by term: ax³ gives 3ax², bx gives b, and 2 gives zero. Result: \\(48 x^{2} + 11\\).</p><p><b>Answer: \\(48 x^{2} + 11\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>逐项求导：ax³ 得 3ax²，bx 得 b，常数 2 得零，故为 \\(48 x^{2} + 11\\)。</p><p><b>答案：\\(48 x^{2} + 11\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Tangents and normals · 2",
        "zh": "切线与法线 · 2"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · cross-03-P02 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · cross-03-P02 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the normal gradient to y=\\(x^{2} + 15\\) at x=\\(13\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 y=\\(x^{2} + 15\\) 在 x=\\(13\\) 处的法线斜率。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>The tangent gradient is 2x=\\(26\\). Take its negative reciprocal: \\(- \\frac{1}{26}\\).</p><p><b>Answer: \\(- \\frac{1}{26}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>切线斜率为 2x=\\(26\\)，取负倒数得 \\(- \\frac{1}{26}\\)。</p><p><b>答案：\\(- \\frac{1}{26}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Increasing and decreasing functions · 3",
        "zh": "函数的增减性 · 3"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · cross-03-P03 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · cross-03-P03 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>For which x is f(x)=\\(x^{2} - 32 x + 5\\) strictly decreasing with f′(x)&lt;0?</p><p><small>Show your working.</small></p>",
        "zh": "<p>f(x)=\\(x^{2} - 32 x + 5\\) 在何范围满足 f′(x)&lt;0？</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Differentiate: f′(x)=\\(2 x - 32\\). Solve f′(x)&lt;0 to obtain x&lt;\\(16\\).</p><p><b>Answer: \\(\\left(-\\infty, 16\\right)\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>求导 f′(x)=\\(2 x - 32\\)，解 f′(x)&lt;0 得 x&lt;\\(16\\)。</p><p><b>答案：\\(\\left(-\\infty, 16\\right)\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Practical maximum and minimum problems · 4",
        "zh": "实际最优化问题 · 4"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · cross-03-P04 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · cross-03-P04 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>A rectangle has perimeter \\(32\\) cm. What is its maximum area in cm²?</p><p><small>Show your working.</small></p>",
        "zh": "<p>矩形周长 \\(32\\) cm，求最大面积（cm²）。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Let sides be x and \\(16\\)−x. Area is \\(x \\left(16 - x\\right)\\). A′=0 at x=\\(8\\), and the endpoints give zero area, so maximum is \\(64\\).</p><p><b>Answer: \\(64\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>设两边为 x 与 \\(16\\)−x，面积 \\(x \\left(16 - x\\right)\\)。A′=0 得 x=\\(8\\)，端点面积为零，故最大面积 \\(64\\)。</p><p><b>答案：\\(64\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Practical applications of connected rates of change · 5",
        "zh": "相关变化率的实际应用 · 5"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · cross-03-P05 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · cross-03-P05 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>A circular disc has radius \\(3\\) cm and radius increasing at \\(15\\) cm/s. Find its instantaneous area growth rate.</p><p><small>Show your working.</small></p>",
        "zh": "<p>圆盘半径为 \\(3\\) cm，半径增长速率为 \\(15\\) cm/s，求瞬时面积增长率（cm²/s）。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>A=πr², so dA/dt=2πr dr/dt. Substitute r=\\(3\\), dr/dt=\\(15\\) to get \\(90 \\pi\\).</p><p><b>Answer: \\(90 \\pi\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>A=πr²，故 dA/dt=2πr dr/dt。代入 r=\\(3\\)、dr/dt=\\(15\\) 得 \\(90 \\pi\\)。</p><p><b>答案：\\(90 \\pi\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Integration as the reverse of differentiation · 6",
        "zh": "积分是微分的逆运算 · 6"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · cross-03-P06 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · cross-03-P06 · 非 Cambridge 真题"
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
        "en": "Integration of expressions of the form (ax + b)^n · 7",
        "zh": "线性式幂函数的积分 · 7"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · cross-03-P07 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · cross-03-P07 · 非 Cambridge 真题"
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
        "en": "Definite integration · 8",
        "zh": "定积分 · 8"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · cross-03-P08 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · cross-03-P08 · 非 Cambridge 真题"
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
        "en": "Area bounded by a curve and a line or by two curves · 9",
        "zh": "两曲线之间的面积 · 9"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · cross-03-P09 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · cross-03-P09 · 非 Cambridge 真题"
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
        "en": "Volumes of revolution · 10",
        "zh": "旋转体体积 · 10"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · cross-03-P10 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · cross-03-P10 · 非 Cambridge 真题"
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
