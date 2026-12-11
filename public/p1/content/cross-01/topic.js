window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["cross-01"] = {
  "videos": [
    {
      "title": {
        "en": "Cross-topic review exercise 1 · temporary S1 preview",
        "zh": "跨章节复习 1 · S1 临时占位视频"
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
        "en": "Cross-topic review exercise 1 · Mixed visual review",
        "zh": "跨章节复习 1 · 综合可视化复习"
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
    "en": "<h2>Cross-topic review exercise 1</h2><p>Review the following concepts and methods.</p><h3><a href=\"#c01-t01\">1.1 Solving quadratic equations by factorisation</a></h3><p>Rewrite the equation with zero on one side, factorise, then apply the zero-product rule.</p><p>\\((x-p)(x-q)=0\\Rightarrow x=p\\text{ or }x=q\\)</p><p>Do not divide by an expression that may equal zero.</p><h3><a href=\"#c01-t02\">1.2 Completing the square</a></h3><p>Halve the coefficient of x after making the leading coefficient one; add and subtract its square.</p><p>\\(ax^2+bx+c=a\\left(x+\\frac b{2a}\\right)^2+c-\\frac{b^2}{4a}\\)</p><p>When the leading coefficient is not one, factor it out first.</p><h3><a href=\"#c01-t03\">1.3 The quadratic formula</a></h3><p>Use the quadratic formula when factorisation is difficult. The discriminant controls whether real roots exist.</p><p>\\(x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}\\)</p><p>The denominator is 2a for the entire numerator.</p><h3><a href=\"#c01-t04\">1.4 Solving simultaneous equations (one linear and one quadratic)</a></h3><p>Substitute the linear equation into the quadratic equation; solve for x and recover y for each root.</p><p>\\(y=f(x),\\ y=mx+c\\Rightarrow f(x)=mx+c\\)</p><p>Report paired coordinates rather than two unpaired lists.</p><h3><a href=\"#c01-t05\">1.5 Solving more complex quadratic equations</a></h3><p>Use a substitution such as u=x²; solve the quadratic in u and enforce the allowed values of u.</p><p>\\(u=x^2\\geq0,\\quad x=\\pm\\sqrt u\\)</p><p>Negative values of x² cannot produce real solutions.</p><h3><a href=\"#c01-t06\">1.6 Maximum and minimum values of a quadratic function</a></h3><p>The vertex form gives the turning point. A positive leading coefficient gives a minimum; a negative one gives a maximum.</p><p>\\(y=a(x-h)^2+k\\Rightarrow (h,k)\\)</p><p>Distinguish the extremum value k from its location h.</p><h3><a href=\"#c01-t07\">1.7 Solving quadratic inequalities</a></h3><p>Find boundary roots; use the sign of the leading coefficient and test intervals.</p><p>\\((x-p)(x-q)<0\\Rightarrow p<x<q\\quad(p<q)\\)</p><p>Strict inequalities exclude endpoints.</p><h3><a href=\"#c01-t08\">1.8 The number of roots of a quadratic equation</a></h3><p>The discriminant is positive for two distinct real roots, zero for a repeated root, negative for no real root.</p><p>\\(\\Delta=b^2-4ac\\)</p><p>Zero discriminant gives one distinct real root, not two distinct roots.</p><h3><a href=\"#c01-t09\">1.9 Intersection of a line and a quadratic curve</a></h3><p>Equate line and curve and use the resulting discriminant to decide whether they intersect or touch.</p><p>\\(f(x)=mx+c,\\quad \\Delta=0\\text{ for tangency}\\)</p><p>The tangent condition applies to the equation after substitution.</p><h3><a href=\"#c02-t01\">2.1 Definition of a function</a></h3><p>A function assigns exactly one output to every input in its domain. Range means the actual outputs.</p><p>\\(f:D\\to R,\\quad \\mathrm{range}=\\{f(x):x\\in D\\}\\)</p><p>A square root needs a non-negative radicand; a denominator cannot be zero.</p><h3><a href=\"#c02-t02\">2.2 Composite functions</a></h3><p>Composition means applying the inner function first, checking that its output lies in the outer domain.</p><p>\\((f\\circ g)(x)=f(g(x))\\)</p><p>fg is not usually equal to gf.</p><h3><a href=\"#c02-t03\">2.3 Inverse functions</a></h3><p>An inverse reverses a one-to-one mapping; swap input and output and solve.</p><p>\\(f^{-1}(f(x))=x\\)</p><p>The inverse is not the reciprocal. Restrict domains if needed.</p><h3><a href=\"#c02-t04\">2.4 The graph of a function and its inverse</a></h3><p>The graph of an inverse is the reflection of the original graph across y=x. Domain and range are exchanged.</p><p>\\((p,q)\\in f\\Rightarrow(q,p)\\in f^{-1}\\)</p><p>Reflect across y=x, not across either coordinate axis.</p><h3><a href=\"#c02-t05\">2.5 Transformations of functions</a></h3><p>Translations change inputs or outputs: f(x−h)+k shifts the graph right h and up k.</p><p>\\(y=f(x-h)+k\\)</p><p>Horizontal input changes have the opposite sign to the translation.</p><h3><a href=\"#c02-t06\">2.6 Reflections</a></h3><p>Changing the sign of x reflects across the y-axis; changing the sign of y reflects across the x-axis.</p><p>\\(y=f(-x),\\qquad y=-f(x)\\)</p><p>Do not confuse horizontal and vertical reflection.</p><h3><a href=\"#c02-t07\">2.7 Stretches</a></h3><p>Multiplying outputs scales vertical distances; multiplying inputs by a scales horizontal distances by 1/a.</p><p>\\(y=af(x),\\quad y=f(ax)\\)</p><p>A horizontal scale factor a uses f(x/a).</p><h3><a href=\"#c02-t08\">2.8 Combined transformations</a></h3><p>Work from the parent function, track input changes, then output changes. The order of transformations can matter.</p><p>\\(y=A f(B(x-h))+k\\)</p><p>Translation and scaling need not commute.</p><h3><a href=\"#c03-t01\">3.1 Length of a line segment and midpoint</a></h3><p>Use Pythagoras for distance and average each coordinate for the midpoint.</p><p>\\(d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2},\\quad M=\\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2}\\right)\\)</p><p>Distance is non-negative; average x and y separately.</p><h3><a href=\"#c03-t02\">3.2 Parallel and perpendicular lines</a></h3><p>Nonvertical parallel lines have equal gradients; perpendicular nonvertical lines have gradients whose product is −1.</p><p>\\(m_1=m_2\\text{ (parallel)},\\quad m_1m_2=-1\\text{ (perpendicular)}\\)</p><p>A horizontal line is perpendicular to a vertical line.</p><h3><a href=\"#c03-t03\">3.3 Equations of straight lines</a></h3><p>Use a known point and gradient in point-slope form, then rearrange if required.</p><p>\\(y-y_1=m(x-x_1)\\)</p><p>A vertical line has equation x=constant.</p><h3><a href=\"#c03-t04\">3.4 The equation of a circle</a></h3><p>A circle consists of points at fixed distance r from centre (h,k). Complete squares to recover centre and radius.</p><p>\\((x-h)^2+(y-k)^2=r^2\\)</p><p>The right-hand side is the square of the radius.</p><h3><a href=\"#c03-t05\">3.5 Problems involving intersections of lines and circles</a></h3><p>Substitute the line equation into the circle and solve; a tangent gives a repeated solution.</p><p>\\(x^2+y^2=r^2,\\ y=k\\Rightarrow x^2=r^2-k^2\\)</p><p>Check whether the resulting squared quantity is non-negative.</p>",
    "zh": "<h2>跨章节复习 1</h2><p>本页复习覆盖以下知识点。</p><h3><a href=\"#c01-t01\">1.1 因式分解法解二次方程</a></h3><p>将方程整理为一边等于零，因式分解，再用零乘积法则。</p><p>\\((x-p)(x-q)=0\\Rightarrow x=p\\text{ or }x=q\\)</p><p>不要除以可能为零的含未知数的式子。</p><h3><a href=\"#c01-t02\">1.2 配方法</a></h3><p>先使二次项系数为1，一次项系数减半后平方，再加上并减去该平方。</p><p>\\(ax^2+bx+c=a\\left(x+\\frac b{2a}\\right)^2+c-\\frac{b^2}{4a}\\)</p><p>二次项系数不为1时，先提取系数。</p><h3><a href=\"#c01-t03\">1.3 求根公式</a></h3><p>难以因式分解时使用求根公式。判别式决定是否存在实根。</p><p>\\(x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}\\)</p><p>整个分子都要除以 2a。</p><h3><a href=\"#c01-t04\">1.4 一次与二次联立方程</a></h3><p>将一次方程代入二次方程，解出 x，再逐一求 y。</p><p>\\(y=f(x),\\ y=mx+c\\Rightarrow f(x)=mx+c\\)</p><p>答案应为对应坐标对。</p><h3><a href=\"#c01-t05\">1.5 解可化为二次方程的方程</a></h3><p>设 u=x² 等，将原式化为关于 u 的二次方程，并检验 u 的范围。</p><p>\\(u=x^2\\geq0,\\quad x=\\pm\\sqrt u\\)</p><p>x² 的负值不能产生实数解。</p><h3><a href=\"#c01-t06\">1.6 二次函数的最大值与最小值</a></h3><p>顶点式直接给出顶点。二次项系数正时有最小值，负时有最大值。</p><p>\\(y=a(x-h)^2+k\\Rightarrow (h,k)\\)</p><p>区别最值 k 与取得最值的位置 h。</p><h3><a href=\"#c01-t07\">1.7 解二次不等式</a></h3><p>先求边界根，根据二次项系数及区间符号确定解集。</p><p>\\((x-p)(x-q)<0\\Rightarrow p<x<q\\quad(p<q)\\)</p><p>严格不等式不包含端点。</p><h3><a href=\"#c01-t08\">1.8 二次方程实根个数</a></h3><p>判别式大于零有两个不同实根，等于零有重根，小于零无实根。</p><p>\\(\\Delta=b^2-4ac\\)</p><p>判别式为零时只有一个不同的实根。</p><h3><a href=\"#c01-t09\">1.9 直线与二次曲线的交点</a></h3><p>联立直线与曲线，用所得二次方程的判别式判断交点数或相切。</p><p>\\(f(x)=mx+c,\\quad \\Delta=0\\text{ for tangency}\\)</p><p>相切条件应施加在联立后的方程上。</p><h3><a href=\"#c02-t01\">2.1 函数的定义</a></h3><p>函数给定义域中每个输入唯一的输出；值域是实际输出的集合。</p><p>\\(f:D\\to R,\\quad \\mathrm{range}=\\{f(x):x\\in D\\}\\)</p><p>平方根内非负；分母不能为零。</p><h3><a href=\"#c02-t02\">2.2 复合函数</a></h3><p>复合函数先作用内函数，再检查其输出是否属于外函数定义域。</p><p>\\((f\\circ g)(x)=f(g(x))\\)</p><p>fg 通常不等于 gf。</p><h3><a href=\"#c02-t03\">2.3 反函数</a></h3><p>反函数逆转一一对应的映射，交换输入与输出后求解。</p><p>\\(f^{-1}(f(x))=x\\)</p><p>反函数不是倒数；必要时限制定义域。</p><h3><a href=\"#c02-t04\">2.4 函数与反函数的图像</a></h3><p>反函数图像是原函数图像关于 y=x 的对称图像，定义域和值域互换。</p><p>\\((p,q)\\in f\\Rightarrow(q,p)\\in f^{-1}\\)</p><p>关于 y=x 对称，而非坐标轴。</p><h3><a href=\"#c02-t05\">2.5 函数的平移变换</a></h3><p>平移改变输入或输出：f(x−h)+k 表示向右 h、向上 k。</p><p>\\(y=f(x-h)+k\\)</p><p>横向输入变化的符号与平移方向相反。</p><h3><a href=\"#c02-t06\">2.6 图像的对称变换</a></h3><p>输入 x 变号表示关于 y 轴对称；输出 y 变号表示关于 x 轴对称。</p><p>\\(y=f(-x),\\qquad y=-f(x)\\)</p><p>不要混淆关于横轴和纵轴的反射。</p><h3><a href=\"#c02-t07\">2.7 图像的伸缩变换</a></h3><p>输出乘 a 表示纵向伸缩；输入乘 a 表示横向距离变为 1/a。</p><p>\\(y=af(x),\\quad y=f(ax)\\)</p><p>横向伸缩因子 a 对应 f(x/a)。</p><h3><a href=\"#c02-t08\">2.8 组合图像变换</a></h3><p>从母函数出发，跟踪输入变换，再处理输出变换；顺序可能影响结果。</p><p>\\(y=A f(B(x-h))+k\\)</p><p>平移与伸缩一般不可随意交换顺序。</p><h3><a href=\"#c03-t01\">3.1 线段长度与中点</a></h3><p>用勾股定理求距离，对横纵坐标分别取平均求中点。</p><p>\\(d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2},\\quad M=\\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2}\\right)\\)</p><p>距离非负；横纵坐标分别平均。</p><h3><a href=\"#c03-t02\">3.2 平行线与垂直线</a></h3><p>非竖直平行线斜率相等；非竖直垂直线的斜率乘积为 −1。</p><p>\\(m_1=m_2\\text{ (parallel)},\\quad m_1m_2=-1\\text{ (perpendicular)}\\)</p><p>水平线与竖直线垂直。</p><h3><a href=\"#c03-t03\">3.3 直线方程</a></h3><p>利用已知点与斜率写点斜式，按需整理。</p><p>\\(y-y_1=m(x-x_1)\\)</p><p>竖直线的方程为 x=常数。</p><h3><a href=\"#c03-t04\">3.4 圆的方程</a></h3><p>圆上各点到圆心 (h,k) 距离固定为 r。配方可求圆心及半径。</p><p>\\((x-h)^2+(y-k)^2=r^2\\)</p><p>等式右端是半径的平方。</p><h3><a href=\"#c03-t05\">3.5 直线与圆的交点问题</a></h3><p>将直线方程代入圆方程，求解；相切时得到重根。</p><p>\\(x^2+y^2=r^2,\\ y=k\\Rightarrow x^2=r^2-k^2\\)</p><p>检查所得平方量是否非负。</p>"
  },
  "quiz": [
    {
      "id": "cross-01-q01",
      "question": {
        "en": "Solve \\(x^{2} + 6 x - 135\\)=0.",
        "zh": "解方程 \\(x^{2} + 6 x - 135\\)=0。"
      },
      "options": [
        {
          "en": "\\(\\left( -9, \\  -15\\right)\\)",
          "zh": "\\(\\left( -9, \\  -15\\right)\\)"
        },
        {
          "en": "\\(\\left( 9, \\  15\\right)\\)",
          "zh": "\\(\\left( 9, \\  15\\right)\\)"
        },
        {
          "en": "\\(\\left( 9, \\  -15\\right)\\)",
          "zh": "\\(\\left( 9, \\  -15\\right)\\)"
        },
        {
          "en": "\\(\\left( -9, \\  15\\right)\\)",
          "zh": "\\(\\left( -9, \\  15\\right)\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Factorise as \\(\\left(x - 9\\right) \\left(x + 15\\right)\\)=0. Set each factor equal to zero: the roots are \\(\\left( 9, \\  -15\\right)\\).",
        "zh": "分解为 \\(\\left(x - 9\\right) \\left(x + 15\\right)\\)=0，分别令两因式为零，得 \\(\\left( 9, \\  -15\\right)\\)。"
      }
    },
    {
      "id": "cross-01-q02",
      "question": {
        "en": "Write \\(x^{2} + 8 x + 22\\) in completed-square form.",
        "zh": "将 \\(x^{2} + 8 x + 22\\) 写成配方形式。"
      },
      "options": [
        {
          "en": "\\(\\left(x - 4\\right)^{2} + 6\\)",
          "zh": "\\(\\left(x - 4\\right)^{2} + 6\\)"
        },
        {
          "en": "\\(\\left(x + 8\\right)^{2} + 6\\)",
          "zh": "\\(\\left(x + 8\\right)^{2} + 6\\)"
        },
        {
          "en": "\\(\\left(x + 4\\right)^{2} + 6\\)",
          "zh": "\\(\\left(x + 4\\right)^{2} + 6\\)"
        },
        {
          "en": "\\(\\left(x + 4\\right)^{2} - 6\\)",
          "zh": "\\(\\left(x + 4\\right)^{2} - 6\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Half the linear coefficient is \\(4\\). Add and subtract \\(16\\) to obtain \\(\\left(x + 4\\right)^{2} + 6\\).",
        "zh": "一次项系数的一半为 \\(4\\)，加减 \\(16\\)，得到 \\(\\left(x + 4\\right)^{2} + 6\\)。"
      }
    },
    {
      "id": "cross-01-q03",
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
          "en": "\\(\\left( -24 - \\sqrt{151}, \\  -24 + \\sqrt{151}\\right)\\)",
          "zh": "\\(\\left( -24 - \\sqrt{151}, \\  -24 + \\sqrt{151}\\right)\\)"
        },
        {
          "en": "\\(\\left( 12 - \\sqrt{151}, \\  12 + \\sqrt{151}\\right)\\)",
          "zh": "\\(\\left( 12 - \\sqrt{151}, \\  12 + \\sqrt{151}\\right)\\)"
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
      "id": "cross-01-q04",
      "question": {
        "en": "Find the x-coordinates where y=\\(x^{2}\\) meets y=\\(13 x - 30\\).",
        "zh": "求曲线 y=\\(x^{2}\\) 与直线 y=\\(13 x - 30\\) 交点的横坐标。"
      },
      "options": [
        {
          "en": "\\(\\left( -3, \\  10\\right)\\)",
          "zh": "\\(\\left( -3, \\  10\\right)\\)"
        },
        {
          "en": "\\(\\left( -3, \\  -10\\right)\\)",
          "zh": "\\(\\left( -3, \\  -10\\right)\\)"
        },
        {
          "en": "\\(\\left( 3, \\  10\\right)\\)",
          "zh": "\\(\\left( 3, \\  10\\right)\\)"
        },
        {
          "en": "\\(\\left( 3, \\  -10\\right)\\)",
          "zh": "\\(\\left( 3, \\  -10\\right)\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Equate the expressions: \\(x^{2} - 13 x + 30\\)=0. Factorise to get \\(\\left( 3, \\  10\\right)\\), then use y=x² to find the ordinates.",
        "zh": "令两式相等得 \\(x^{2} - 13 x + 30\\)=0，因式分解得 \\(\\left( 3, \\  10\\right)\\)，再代入 y=x² 求纵坐标。"
      }
    },
    {
      "id": "cross-01-q05",
      "question": {
        "en": "Find the real roots of \\(x^{4} - 22 x^{2} - 75\\)=0.",
        "zh": "求 \\(x^{4} - 22 x^{2} - 75\\)=0 的实数根。"
      },
      "options": [
        {
          "en": "\\(\\left( -5, \\  0\\right)\\)",
          "zh": "\\(\\left( -5, \\  0\\right)\\)"
        },
        {
          "en": "\\(\\left( -3, \\  3\\right)\\)",
          "zh": "\\(\\left( -3, \\  3\\right)\\)"
        },
        {
          "en": "\\(\\left( -5, \\  5\\right)\\)",
          "zh": "\\(\\left( -5, \\  5\\right)\\)"
        },
        {
          "en": "\\(\\left( 0, \\  5\\right)\\)",
          "zh": "\\(\\left( 0, \\  5\\right)\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Factor as \\(\\left(x^{2} - 25\\right) \\left(x^{2} + 3\\right)\\). Since x²≥0, reject x²=\\(-3\\). Hence x²=\\(25\\) and x=\\(\\left( -5, \\  5\\right)\\).",
        "zh": "因式分解为 \\(\\left(x^{2} - 25\\right) \\left(x^{2} + 3\\right)\\)。因 x²≥0，舍去 x²=\\(-3\\)，由 x²=\\(25\\) 得 \\(\\left( -5, \\  5\\right)\\)。"
      }
    },
    {
      "id": "cross-01-q06",
      "question": {
        "en": "Find the minimum value of \\(x^{2} - 12 x + 26\\).",
        "zh": "求 \\(x^{2} - 12 x + 26\\) 的最小值。"
      },
      "options": [
        {
          "en": "\\(-10\\)",
          "zh": "\\(-10\\)"
        },
        {
          "en": "\\(-46\\)",
          "zh": "\\(-46\\)"
        },
        {
          "en": "\\(6\\)",
          "zh": "\\(6\\)"
        },
        {
          "en": "\\(10\\)",
          "zh": "\\(10\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Complete the square: \\(\\left(x - 6\\right)^{2} - 10\\). The square is non-negative and vanishes at x=\\(6\\), so the minimum is \\(-10\\).",
        "zh": "配方得 \\(\\left(x - 6\\right)^{2} - 10\\)。平方项非负且在 x=\\(6\\) 时为零，故最小值为 \\(-10\\)。"
      }
    },
    {
      "id": "cross-01-q07",
      "question": {
        "en": "Solve \\(x^{2} - 9 x - 52\\) < 0.",
        "zh": "解不等式 \\(x^{2} - 9 x - 52\\) < 0。"
      },
      "options": [
        {
          "en": "\\(\\left(-\\infty, -4\\right) \\cup \\left(13, \\infty\\right)\\)",
          "zh": "\\(\\left(-\\infty, -4\\right) \\cup \\left(13, \\infty\\right)\\)"
        },
        {
          "en": "\\(\\left[-4, 13\\right]\\)",
          "zh": "\\(\\left[-4, 13\\right]\\)"
        },
        {
          "en": "\\(\\left(-4, 13\\right)\\)",
          "zh": "\\(\\left(-4, 13\\right)\\)"
        },
        {
          "en": "\\(\\left(-13, 4\\right)\\)",
          "zh": "\\(\\left(-13, 4\\right)\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The roots are \\(-4\\) and \\(13\\). The upward parabola lies below the axis between the roots, with endpoints excluded: \\(\\left(-4, 13\\right)\\).",
        "zh": "两根为 \\(-4\\) 与 \\(13\\)。开口向上的抛物线在两根之间位于横轴下方，且不含端点：\\(\\left(-4, 13\\right)\\)。"
      }
    },
    {
      "id": "cross-01-q08",
      "question": {
        "en": "Find k such that x² + \\(20\\)x + k = 0 has a repeated root.",
        "zh": "求 k，使 x² + \\(20\\)x + k = 0 有重根。"
      },
      "options": [
        {
          "en": "\\(-100\\)",
          "zh": "\\(-100\\)"
        },
        {
          "en": "\\(400\\)",
          "zh": "\\(400\\)"
        },
        {
          "en": "\\(20\\)",
          "zh": "\\(20\\)"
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
      "id": "cross-01-q09",
      "question": {
        "en": "For which k is y=\\(24 x\\)+k tangent to y=x²?",
        "zh": "当 k 为何值时，y=\\(24 x\\)+k 与 y=x² 相切？"
      },
      "options": [
        {
          "en": "\\(-144\\)",
          "zh": "\\(-144\\)"
        },
        {
          "en": "\\(144\\)",
          "zh": "\\(144\\)"
        },
        {
          "en": "\\(-576\\)",
          "zh": "\\(-576\\)"
        },
        {
          "en": "\\(-24\\)",
          "zh": "\\(-24\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "The equation x²−\\(24\\)x−k=0 must have Δ=0, so \\(576\\)+4k=0 and k=\\(-144\\).",
        "zh": "联立得 x²−\\(24\\)x−k=0，令 Δ=0，则 \\(576\\)+4k=0，k=\\(-144\\)。"
      }
    },
    {
      "id": "cross-01-q10",
      "question": {
        "en": "Find the real domain of f(x)=\\(\\sqrt{x - 14}\\).",
        "zh": "求 f(x)=\\(\\sqrt{x - 14}\\) 的实数定义域。"
      },
      "options": [
        {
          "en": "\\(\\left(14, \\infty\\right)\\)",
          "zh": "\\(\\left(14, \\infty\\right)\\)"
        },
        {
          "en": "\\(\\left(-\\infty, 14\\right]\\)",
          "zh": "\\(\\left(-\\infty, 14\\right]\\)"
        },
        {
          "en": "\\(\\left[14, \\infty\\right)\\)",
          "zh": "\\(\\left[14, \\infty\\right)\\)"
        },
        {
          "en": "\\(\\left[-14, \\infty\\right)\\)",
          "zh": "\\(\\left[-14, \\infty\\right)\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Require x−\\(14\\)≥0; hence x≥\\(14\\), including the endpoint.",
        "zh": "根号内要求 x−\\(14\\)≥0，因此 x≥\\(14\\)，含端点。"
      }
    },
    {
      "id": "cross-01-q11",
      "question": {
        "en": "Given f(x)=\\(16 x + 13\\) and g(x)=x², find f(g(x)).",
        "zh": "已知 f(x)=\\(16 x + 13\\)，g(x)=x²，求 f(g(x))。"
      },
      "options": [
        {
          "en": "\\(16 x + 13\\)",
          "zh": "\\(16 x + 13\\)"
        },
        {
          "en": "\\(\\left(16 x + 13\\right)^{2}\\)",
          "zh": "\\(\\left(16 x + 13\\right)^{2}\\)"
        },
        {
          "en": "\\(16 x^{2} - 13\\)",
          "zh": "\\(16 x^{2} - 13\\)"
        },
        {
          "en": "\\(16 x^{2} + 13\\)",
          "zh": "\\(16 x^{2} + 13\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Replace x in f by x²: f(g(x))=\\(16 x^{2} + 13\\).",
        "zh": "在 f 中用 x² 替换 x，得到 \\(16 x^{2} + 13\\)。"
      }
    },
    {
      "id": "cross-01-q12",
      "question": {
        "en": "Find the inverse of f(x)=\\(13 x + 2\\).",
        "zh": "求 f(x)=\\(13 x + 2\\) 的反函数。"
      },
      "options": [
        {
          "en": "\\(13 x - 2\\)",
          "zh": "\\(13 x - 2\\)"
        },
        {
          "en": "\\(\\frac{x}{13} + \\frac{2}{13}\\)",
          "zh": "\\(\\frac{x}{13} + \\frac{2}{13}\\)"
        },
        {
          "en": "\\(\\frac{x}{13} - \\frac{2}{13}\\)",
          "zh": "\\(\\frac{x}{13} - \\frac{2}{13}\\)"
        },
        {
          "en": "\\(\\frac{1}{13 x + 2}\\)",
          "zh": "\\(\\frac{1}{13 x + 2}\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Set y=\\(13 x + 2\\), solve x=(y−\\(2\\))/\\(13\\), and rename the input: \\(\\frac{x}{13} - \\frac{2}{13}\\).",
        "zh": "令 y=\\(13 x + 2\\)，解出 x=(y−\\(2\\))/\\(13\\)，将输入改名为 x，得到 \\(\\frac{x}{13} - \\frac{2}{13}\\)。"
      }
    },
    {
      "id": "cross-01-q13",
      "question": {
        "en": "The point \\(\\left( 5, \\  8\\right)\\) lies on a one-to-one function. Which point lies on its inverse?",
        "zh": "一一函数图像经过 \\(\\left( 5, \\  8\\right)\\)，其反函数经过哪个点？"
      },
      "options": [
        {
          "en": "\\(\\left( 8, \\  5\\right)\\)",
          "zh": "\\(\\left( 8, \\  5\\right)\\)"
        },
        {
          "en": "\\(\\left( 5, \\  8\\right)\\)",
          "zh": "\\(\\left( 5, \\  8\\right)\\)"
        },
        {
          "en": "\\(\\left( -5, \\  8\\right)\\)",
          "zh": "\\(\\left( -5, \\  8\\right)\\)"
        },
        {
          "en": "\\(\\left( 8, \\  -5\\right)\\)",
          "zh": "\\(\\left( 8, \\  -5\\right)\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Exchange the coordinates of the given point: \\(\\left( 8, \\  5\\right)\\).",
        "zh": "交换原点的横纵坐标，得到 \\(\\left( 8, \\  5\\right)\\)。"
      }
    },
    {
      "id": "cross-01-q14",
      "question": {
        "en": "The graph y=x² is moved \\(10\\) units right and \\(9\\) units up. Find the new equation.",
        "zh": "将 y=x² 向右平移 \\(10\\) 个单位、向上平移 \\(9\\) 个单位，求新方程右端。"
      },
      "options": [
        {
          "en": "\\(\\left(x + 10\\right)^{2} + 9\\)",
          "zh": "\\(\\left(x + 10\\right)^{2} + 9\\)"
        },
        {
          "en": "\\(\\left(x - 10\\right)^{2} - 9\\)",
          "zh": "\\(\\left(x - 10\\right)^{2} - 9\\)"
        },
        {
          "en": "\\(\\left(x - 10\\right)^{2} + 9\\)",
          "zh": "\\(\\left(x - 10\\right)^{2} + 9\\)"
        },
        {
          "en": "\\(x^{2} + 19\\)",
          "zh": "\\(x^{2} + 19\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Replace x by x−\\(10\\), then add \\(9\\): \\(\\left(x - 10\\right)^{2} + 9\\).",
        "zh": "用 x−\\(10\\) 替换 x，再加 \\(9\\)，得到 \\(\\left(x - 10\\right)^{2} + 9\\)。"
      }
    },
    {
      "id": "cross-01-q15",
      "question": {
        "en": "Reflect y=\\(x^{2} + 12 x + 16\\) in the y-axis. Find the new right-hand side.",
        "zh": "将 y=\\(x^{2} + 12 x + 16\\) 关于 y 轴对称，求新方程右端。"
      },
      "options": [
        {
          "en": "\\(x^{2} + 12 x - 16\\)",
          "zh": "\\(x^{2} + 12 x - 16\\)"
        },
        {
          "en": "\\(- x^{2} - 12 x - 16\\)",
          "zh": "\\(- x^{2} - 12 x - 16\\)"
        },
        {
          "en": "\\(- x^{2} + 12 x + 16\\)",
          "zh": "\\(- x^{2} + 12 x + 16\\)"
        },
        {
          "en": "\\(x^{2} - 12 x + 16\\)",
          "zh": "\\(x^{2} - 12 x + 16\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Replace x by −x: \\(x^{2} - 12 x + 16\\).",
        "zh": "以 −x 替换 x，化简得 \\(x^{2} - 12 x + 16\\)。"
      }
    },
    {
      "id": "cross-01-q16",
      "question": {
        "en": "Stretch the graph y=\\(x^{2} + 10\\) parallel to the x-axis by factor \\(13\\). Find the new right-hand side.",
        "zh": "将 y=\\(x^{2} + 10\\) 沿 x 方向伸缩，因子为 \\(13\\)，求新方程右端。"
      },
      "options": [
        {
          "en": "\\(169 x^{2} + 10\\)",
          "zh": "\\(169 x^{2} + 10\\)"
        },
        {
          "en": "\\(x^{2} + 0.769230769230769\\)",
          "zh": "\\(x^{2} + 0.769230769230769\\)"
        },
        {
          "en": "\\(13 x^{2} + 130\\)",
          "zh": "\\(13 x^{2} + 130\\)"
        },
        {
          "en": "\\(\\frac{x^{2}}{169} + 10\\)",
          "zh": "\\(\\frac{x^{2}}{169} + 10\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Each original x-coordinate is multiplied by \\(13\\), so use x/\\(13\\) inside f: \\(\\frac{x^{2}}{169} + 10\\).",
        "zh": "每个原横坐标乘 \\(13\\)，故在 f 内用 x/\\(13\\)，得到 \\(\\frac{x^{2}}{169} + 10\\)。"
      }
    },
    {
      "id": "cross-01-q17",
      "question": {
        "en": "For y=\\(10 \\left(x - 9\\right)^{2} + 1\\), find the vertex.",
        "zh": "求 y=\\(10 \\left(x - 9\\right)^{2} + 1\\) 的顶点。"
      },
      "options": [
        {
          "en": "\\(\\left( 1, \\  9\\right)\\)",
          "zh": "\\(\\left( 1, \\  9\\right)\\)"
        },
        {
          "en": "\\(\\left( 9, \\  1\\right)\\)",
          "zh": "\\(\\left( 9, \\  1\\right)\\)"
        },
        {
          "en": "\\(\\left( -9, \\  1\\right)\\)",
          "zh": "\\(\\left( -9, \\  1\\right)\\)"
        },
        {
          "en": "\\(\\left( 9, \\  10\\right)\\)",
          "zh": "\\(\\left( 9, \\  10\\right)\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The squared term is zero at x=\\(9\\), and the output is 1, so the vertex is \\(\\left( 9, \\  1\\right)\\).",
        "zh": "平方项在 x=\\(9\\) 时为零，此时 y=1，故顶点为 \\(\\left( 9, \\  1\\right)\\)。"
      }
    },
    {
      "id": "cross-01-q18",
      "question": {
        "en": "Find the distance from (1,2) to \\(\\left( 5, \\  8\\right)\\).",
        "zh": "求 (1,2) 到 \\(\\left( 5, \\  8\\right)\\) 的距离。"
      },
      "options": [
        {
          "en": "\\(2 \\sqrt{13}\\)",
          "zh": "\\(2 \\sqrt{13}\\)"
        },
        {
          "en": "\\(2 \\sqrt{6}\\)",
          "zh": "\\(2 \\sqrt{6}\\)"
        },
        {
          "en": "\\(10\\)",
          "zh": "\\(10\\)"
        },
        {
          "en": "\\(52\\)",
          "zh": "\\(52\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "The horizontal and vertical differences are \\(4\\) and \\(6\\). Pythagoras gives \\(2 \\sqrt{13}\\).",
        "zh": "横纵坐标差分别是 \\(4\\) 与 \\(6\\)，由勾股定理得 \\(2 \\sqrt{13}\\)。"
      }
    },
    {
      "id": "cross-01-q19",
      "question": {
        "en": "Find the gradient of a line perpendicular to y=\\(16 x + 10\\).",
        "zh": "求垂直于 y=\\(16 x + 10\\) 的直线斜率。"
      },
      "options": [
        {
          "en": "\\(-16\\)",
          "zh": "\\(-16\\)"
        },
        {
          "en": "\\(16\\)",
          "zh": "\\(16\\)"
        },
        {
          "en": "\\(- \\frac{1}{16}\\)",
          "zh": "\\(- \\frac{1}{16}\\)"
        },
        {
          "en": "\\(\\frac{1}{16}\\)",
          "zh": "\\(\\frac{1}{16}\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The given gradient is \\(16\\). Its negative reciprocal is \\(- \\frac{1}{16}\\).",
        "zh": "原斜率为 \\(16\\)，取负倒数得 \\(- \\frac{1}{16}\\)。"
      }
    },
    {
      "id": "cross-01-q20",
      "question": {
        "en": "A line has gradient \\(3\\) and passes through \\(\\left( 7, \\  1\\right)\\). Find its y-intercept.",
        "zh": "直线斜率为 \\(3\\)，经过 \\(\\left( 7, \\  1\\right)\\)，求纵截距。"
      },
      "options": [
        {
          "en": "\\(4\\)",
          "zh": "\\(4\\)"
        },
        {
          "en": "\\(22\\)",
          "zh": "\\(22\\)"
        },
        {
          "en": "\\(21\\)",
          "zh": "\\(21\\)"
        },
        {
          "en": "\\(-20\\)",
          "zh": "\\(-20\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Use y−1=\\(3\\)(x−\\(7\\)); expand and set x=0 to get \\(-20\\).",
        "zh": "点斜式 y−1=\\(3\\)(x−\\(7\\))，展开并令 x=0 得 \\(-20\\)。"
      }
    },
    {
      "id": "cross-01-q21",
      "question": {
        "en": "Find the centre of the circle (x−\\(13\\))²+(y+\\(5\\))²=9.",
        "zh": "求圆 (x−\\(13\\))²+(y+\\(5\\))²=9 的圆心。"
      },
      "options": [
        {
          "en": "\\(\\left( -13, \\  -5\\right)\\)",
          "zh": "\\(\\left( -13, \\  -5\\right)\\)"
        },
        {
          "en": "\\(\\left( 13, \\  -5\\right)\\)",
          "zh": "\\(\\left( 13, \\  -5\\right)\\)"
        },
        {
          "en": "\\(\\left( 13, \\  5\\right)\\)",
          "zh": "\\(\\left( 13, \\  5\\right)\\)"
        },
        {
          "en": "\\(\\left( -13, \\  5\\right)\\)",
          "zh": "\\(\\left( -13, \\  5\\right)\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Compare with (x−h)²+(y−k)²=r²: h=\\(13\\), k=\\(-5\\), r=3.",
        "zh": "对照标准式得 h=\\(13\\)，k=\\(-5\\)，r=3。"
      }
    },
    {
      "id": "cross-01-q22",
      "question": {
        "en": "Find the x-coordinates where y=\\(10\\) intersects x²+y²=\\(256\\).",
        "zh": "求 y=\\(10\\) 与 x²+y²=\\(256\\) 交点的横坐标。"
      },
      "options": [
        {
          "en": "\\(\\left( - 2 \\sqrt{89}, \\  2 \\sqrt{89}\\right)\\)",
          "zh": "\\(\\left( - 2 \\sqrt{89}, \\  2 \\sqrt{89}\\right)\\)"
        },
        {
          "en": "\\(\\left( -16, \\  16\\right)\\)",
          "zh": "\\(\\left( -16, \\  16\\right)\\)"
        },
        {
          "en": "\\(\\left( -6, \\  6\\right)\\)",
          "zh": "\\(\\left( -6, \\  6\\right)\\)"
        },
        {
          "en": "\\(\\left( - 2 \\sqrt{39}, \\  2 \\sqrt{39}\\right)\\)",
          "zh": "\\(\\left( - 2 \\sqrt{39}, \\  2 \\sqrt{39}\\right)\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Substitute y=\\(10\\) to get x²=\\(156\\), then take both square roots.",
        "zh": "代入 y=\\(10\\)，得到 x²=\\(156\\)，取正负两个平方根。"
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
        "en": "Math1234567 original short-answer practice · cross-01-P01 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · cross-01-P01 · 非 Cambridge 真题"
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
        "en": "The quadratic formula · 2",
        "zh": "求根公式 · 2"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · cross-01-P02 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · cross-01-P02 · 非 Cambridge 真题"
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
        "en": "Maximum and minimum values of a quadratic function · 3",
        "zh": "二次函数的最大值与最小值 · 3"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · cross-01-P03 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · cross-01-P03 · 非 Cambridge 真题"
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
        "en": "The number of roots of a quadratic equation · 4",
        "zh": "二次方程实根个数 · 4"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · cross-01-P04 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · cross-01-P04 · 非 Cambridge 真题"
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
        "en": "Definition of a function · 5",
        "zh": "函数的定义 · 5"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · cross-01-P05 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · cross-01-P05 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the real domain of f(x)=\\(\\sqrt{x - 16}\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 f(x)=\\(\\sqrt{x - 16}\\) 的实数定义域。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Require x−\\(16\\)≥0; hence x≥\\(16\\), including the endpoint.</p><p><b>Answer: \\(\\left[16, \\infty\\right)\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>根号内要求 x−\\(16\\)≥0，因此 x≥\\(16\\)，含端点。</p><p><b>答案：\\(\\left[16, \\infty\\right)\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "The graph of a function and its inverse · 6",
        "zh": "函数与反函数的图像 · 6"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · cross-01-P06 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · cross-01-P06 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>The point \\(\\left( 7, \\  11\\right)\\) lies on a one-to-one function. Which point lies on its inverse?</p><p><small>Show your working.</small></p>",
        "zh": "<p>一一函数图像经过 \\(\\left( 7, \\  11\\right)\\)，其反函数经过哪个点？</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Exchange the coordinates of the given point: \\(\\left( 11, \\  7\\right)\\).</p><p><b>Answer: \\(\\left( 11, \\  7\\right)\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>交换原点的横纵坐标，得到 \\(\\left( 11, \\  7\\right)\\)。</p><p><b>答案：\\(\\left( 11, \\  7\\right)\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Reflections · 7",
        "zh": "图像的对称变换 · 7"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · cross-01-P07 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · cross-01-P07 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Reflect y=\\(x^{2} + 12 x + 2\\) in the y-axis. Find the new right-hand side.</p><p><small>Show your working.</small></p>",
        "zh": "<p>将 y=\\(x^{2} + 12 x + 2\\) 关于 y 轴对称，求新方程右端。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Replace x by −x: \\(x^{2} - 12 x + 2\\).</p><p><b>Answer: \\(x^{2} - 12 x + 2\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>以 −x 替换 x，化简得 \\(x^{2} - 12 x + 2\\)。</p><p><b>答案：\\(x^{2} - 12 x + 2\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Combined transformations · 8",
        "zh": "组合图像变换 · 8"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · cross-01-P08 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · cross-01-P08 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>For y=\\(13 \\left(x - 5\\right)^{2} + 1\\), find the vertex.</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 y=\\(13 \\left(x - 5\\right)^{2} + 1\\) 的顶点。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>The squared term is zero at x=\\(5\\), and the output is 1, so the vertex is \\(\\left( 5, \\  1\\right)\\).</p><p><b>Answer: \\(\\left( 5, \\  1\\right)\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>平方项在 x=\\(5\\) 时为零，此时 y=1，故顶点为 \\(\\left( 5, \\  1\\right)\\)。</p><p><b>答案：\\(\\left( 5, \\  1\\right)\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Equations of straight lines · 9",
        "zh": "直线方程 · 9"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · cross-01-P09 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · cross-01-P09 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>A line has gradient \\(11\\) and passes through \\(\\left( 2, \\  1\\right)\\). Find its y-intercept.</p><p><small>Show your working.</small></p>",
        "zh": "<p>直线斜率为 \\(11\\)，经过 \\(\\left( 2, \\  1\\right)\\)，求纵截距。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Use y−1=\\(11\\)(x−\\(2\\)); expand and set x=0 to get \\(-21\\).</p><p><b>Answer: \\(-21\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>点斜式 y−1=\\(11\\)(x−\\(2\\))，展开并令 x=0 得 \\(-21\\)。</p><p><b>答案：\\(-21\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Problems involving intersections of lines and circles · 10",
        "zh": "直线与圆的交点问题 · 10"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · cross-01-P10 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · cross-01-P10 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the x-coordinates where y=\\(15\\) intersects x²+y²=\\(784\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 y=\\(15\\) 与 x²+y²=\\(784\\) 交点的横坐标。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Substitute y=\\(15\\) to get x²=\\(559\\), then take both square roots.</p><p><b>Answer: \\(\\left( - \\sqrt{559}, \\  \\sqrt{559}\\right)\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>代入 y=\\(15\\)，得到 x²=\\(559\\)，取正负两个平方根。</p><p><b>答案：\\(\\left( - \\sqrt{559}, \\  \\sqrt{559}\\right)\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    }
  ],
  "references": []
};
