window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["practice-exam"] = {
  "videos": [
    {
      "title": {
        "en": "Practice exam-style paper · temporary S1 preview",
        "zh": "模拟考试 · S1 临时占位视频"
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
        "en": "Practice exam-style paper · Mixed visual review",
        "zh": "模拟考试 · 综合可视化复习"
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
    "en": "<h2>Practice exam-style paper</h2><p>This is an original 75-mark short-answer practice set, not an official or format-matched exam.</p><h3><a href=\"#c01-t01\">1.1 Solving quadratic equations by factorisation</a></h3><p>Rewrite the equation with zero on one side, factorise, then apply the zero-product rule.</p><p>\\((x-p)(x-q)=0\\Rightarrow x=p\\text{ or }x=q\\)</p><p>Do not divide by an expression that may equal zero.</p><h3><a href=\"#c01-t02\">1.2 Completing the square</a></h3><p>Halve the coefficient of x after making the leading coefficient one; add and subtract its square.</p><p>\\(ax^2+bx+c=a\\left(x+\\frac b{2a}\\right)^2+c-\\frac{b^2}{4a}\\)</p><p>When the leading coefficient is not one, factor it out first.</p><h3><a href=\"#c01-t03\">1.3 The quadratic formula</a></h3><p>Use the quadratic formula when factorisation is difficult. The discriminant controls whether real roots exist.</p><p>\\(x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}\\)</p><p>The denominator is 2a for the entire numerator.</p><h3><a href=\"#c01-t04\">1.4 Solving simultaneous equations (one linear and one quadratic)</a></h3><p>Substitute the linear equation into the quadratic equation; solve for x and recover y for each root.</p><p>\\(y=f(x),\\ y=mx+c\\Rightarrow f(x)=mx+c\\)</p><p>Report paired coordinates rather than two unpaired lists.</p><h3><a href=\"#c01-t05\">1.5 Solving more complex quadratic equations</a></h3><p>Use a substitution such as u=x²; solve the quadratic in u and enforce the allowed values of u.</p><p>\\(u=x^2\\geq0,\\quad x=\\pm\\sqrt u\\)</p><p>Negative values of x² cannot produce real solutions.</p><h3><a href=\"#c01-t06\">1.6 Maximum and minimum values of a quadratic function</a></h3><p>The vertex form gives the turning point. A positive leading coefficient gives a minimum; a negative one gives a maximum.</p><p>\\(y=a(x-h)^2+k\\Rightarrow (h,k)\\)</p><p>Distinguish the extremum value k from its location h.</p><h3><a href=\"#c01-t07\">1.7 Solving quadratic inequalities</a></h3><p>Find boundary roots; use the sign of the leading coefficient and test intervals.</p><p>\\((x-p)(x-q)<0\\Rightarrow p<x<q\\quad(p<q)\\)</p><p>Strict inequalities exclude endpoints.</p><h3><a href=\"#c01-t08\">1.8 The number of roots of a quadratic equation</a></h3><p>The discriminant is positive for two distinct real roots, zero for a repeated root, negative for no real root.</p><p>\\(\\Delta=b^2-4ac\\)</p><p>Zero discriminant gives one distinct real root, not two distinct roots.</p><h3><a href=\"#c01-t09\">1.9 Intersection of a line and a quadratic curve</a></h3><p>Equate line and curve and use the resulting discriminant to decide whether they intersect or touch.</p><p>\\(f(x)=mx+c,\\quad \\Delta=0\\text{ for tangency}\\)</p><p>The tangent condition applies to the equation after substitution.</p><h3><a href=\"#c02-t01\">2.1 Definition of a function</a></h3><p>A function assigns exactly one output to every input in its domain. Range means the actual outputs.</p><p>\\(f:D\\to R,\\quad \\mathrm{range}=\\{f(x):x\\in D\\}\\)</p><p>A square root needs a non-negative radicand; a denominator cannot be zero.</p><h3><a href=\"#c02-t02\">2.2 Composite functions</a></h3><p>Composition means applying the inner function first, checking that its output lies in the outer domain.</p><p>\\((f\\circ g)(x)=f(g(x))\\)</p><p>fg is not usually equal to gf.</p><h3><a href=\"#c02-t03\">2.3 Inverse functions</a></h3><p>An inverse reverses a one-to-one mapping; swap input and output and solve.</p><p>\\(f^{-1}(f(x))=x\\)</p><p>The inverse is not the reciprocal. Restrict domains if needed.</p><h3><a href=\"#c02-t04\">2.4 The graph of a function and its inverse</a></h3><p>The graph of an inverse is the reflection of the original graph across y=x. Domain and range are exchanged.</p><p>\\((p,q)\\in f\\Rightarrow(q,p)\\in f^{-1}\\)</p><p>Reflect across y=x, not across either coordinate axis.</p><h3><a href=\"#c02-t05\">2.5 Transformations of functions</a></h3><p>Translations change inputs or outputs: f(x−h)+k shifts the graph right h and up k.</p><p>\\(y=f(x-h)+k\\)</p><p>Horizontal input changes have the opposite sign to the translation.</p><h3><a href=\"#c02-t06\">2.6 Reflections</a></h3><p>Changing the sign of x reflects across the y-axis; changing the sign of y reflects across the x-axis.</p><p>\\(y=f(-x),\\qquad y=-f(x)\\)</p><p>Do not confuse horizontal and vertical reflection.</p><h3><a href=\"#c02-t07\">2.7 Stretches</a></h3><p>Multiplying outputs scales vertical distances; multiplying inputs by a scales horizontal distances by 1/a.</p><p>\\(y=af(x),\\quad y=f(ax)\\)</p><p>A horizontal scale factor a uses f(x/a).</p><h3><a href=\"#c02-t08\">2.8 Combined transformations</a></h3><p>Work from the parent function, track input changes, then output changes. The order of transformations can matter.</p><p>\\(y=A f(B(x-h))+k\\)</p><p>Translation and scaling need not commute.</p><h3><a href=\"#c03-t01\">3.1 Length of a line segment and midpoint</a></h3><p>Use Pythagoras for distance and average each coordinate for the midpoint.</p><p>\\(d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2},\\quad M=\\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2}\\right)\\)</p><p>Distance is non-negative; average x and y separately.</p><h3><a href=\"#c03-t02\">3.2 Parallel and perpendicular lines</a></h3><p>Nonvertical parallel lines have equal gradients; perpendicular nonvertical lines have gradients whose product is −1.</p><p>\\(m_1=m_2\\text{ (parallel)},\\quad m_1m_2=-1\\text{ (perpendicular)}\\)</p><p>A horizontal line is perpendicular to a vertical line.</p><h3><a href=\"#c03-t03\">3.3 Equations of straight lines</a></h3><p>Use a known point and gradient in point-slope form, then rearrange if required.</p><p>\\(y-y_1=m(x-x_1)\\)</p><p>A vertical line has equation x=constant.</p><h3><a href=\"#c03-t04\">3.4 The equation of a circle</a></h3><p>A circle consists of points at fixed distance r from centre (h,k). Complete squares to recover centre and radius.</p><p>\\((x-h)^2+(y-k)^2=r^2\\)</p><p>The right-hand side is the square of the radius.</p><h3><a href=\"#c03-t05\">3.5 Problems involving intersections of lines and circles</a></h3><p>Substitute the line equation into the circle and solve; a tangent gives a repeated solution.</p><p>\\(x^2+y^2=r^2,\\ y=k\\Rightarrow x^2=r^2-k^2\\)</p><p>Check whether the resulting squared quantity is non-negative.</p><h3><a href=\"#c04-t01\">4.1 Radians</a></h3><p>One radian subtends an arc whose length equals the radius. A full turn is 2π radians.</p><p>\\(\\theta_{rad}=\\theta_{deg}\\frac{\\pi}{180}\\)</p><p>Use radians in arc and sector formulae.</p><h3><a href=\"#c04-t02\">4.2 Length of an arc</a></h3><p>Arc length is proportional to the radius and central angle in radians.</p><p>\\(s=r\\theta\\)</p><p>Convert degrees before using s=rθ.</p><h3><a href=\"#c04-t03\">4.3 Area of a sector</a></h3><p>A sector occupies a fraction θ/(2π) of a circle.</p><p>\\(A=\\frac12r^2\\theta\\)</p><p>Square the radius; for a segment subtract the triangle area.</p><h3><a href=\"#c05-t01\">5.1 Angles between 0° and 90°</a></h3><p>In a right triangle, sine is opposite/hypotenuse, cosine is adjacent/hypotenuse, and tangent is opposite/adjacent.</p><p>\\(\\sin\\theta=\\frac{O}{H},\\quad\\cos\\theta=\\frac{A}{H},\\quad\\tan\\theta=\\frac{O}{A}\\)</p><p>Identify the sides relative to the specified angle.</p><h3><a href=\"#c05-t02\">5.2 The general definition of an angle</a></h3><p>A directed angle is measured anticlockwise from the positive x-axis; clockwise rotations are negative. Coterminal angles differ by whole turns.</p><p>\\(\\theta+360^\\circ k,\\quad k\\in\\mathbb Z\\)</p><p>A negative angle can have a positive coterminal angle.</p><h3><a href=\"#c05-t03\">5.3 Trigonometric ratios of general angles</a></h3><p>On the unit circle, cosine is the x-coordinate and sine is the y-coordinate; tangent is their ratio.</p><p>\\(\\sin(\\pi-\\theta)=\\sin\\theta,\\quad\\cos(\\pi-\\theta)=-\\cos\\theta\\)</p><p>Use the quadrant to determine the sign.</p><h3><a href=\"#c05-t04\">5.4 Graphs of trigonometric functions</a></h3><p>For A sin(Bx)+C, the amplitude is |A|, period is 2π/|B|, and midline is y=C.</p><p>\\(T=\\frac{2\\pi}{|B|}\\ (\\sin,\\cos),\\qquad T=\\frac{\\pi}{|B|}\\ (\\tan)\\)</p><p>Amplitude is not peak-to-peak height.</p><h3><a href=\"#c05-t05\">5.5 Inverse trigonometric functions</a></h3><p>Inverse sine returns a principal value in [−π/2,π/2], inverse cosine in [0,π], and inverse tangent in (−π/2,π/2).</p><p>\\(\\arcsin:[-1,1]\\to[-\\pi/2,\\pi/2]\\)</p><p>Inverse trig gives one principal value, not all solutions.</p><h3><a href=\"#c05-t06\">5.6 Trigonometric equations</a></h3><p>Find the reference angle, use quadrant signs, and list all solutions in the stated interval.</p><p>\\(\\sin x=\\sin\\alpha\\Rightarrow x=\\alpha+2k\\pi\\text{ or }x=\\pi-\\alpha+2k\\pi\\)</p><p>A calculator principal value is only one possible solution.</p><h3><a href=\"#c05-t07\">5.7 Trigonometric identities</a></h3><p>Use the Pythagorean identity and quotient identity to rewrite expressions.</p><p>\\(\\sin^2x+\\cos^2x=1,\\quad\\tan x=\\frac{\\sin x}{\\cos x}\\)</p><p>An identity holds wherever both sides are defined.</p><h3><a href=\"#c05-t08\">5.8 Further trigonometric equations</a></h3><p>Rewrite equations into one trigonometric function, solve algebraically, and reject values outside the range.</p><p>\\(u=\\sin x,\\quad -1\\leq u\\leq 1\\)</p><p>Do not cancel sin x without checking sin x=0.</p><h3><a href=\"#c06-t01\">6.1 Binomial expansion of (a + b)^n</a></h3><p>For a nonnegative integer power, each term uses a binomial coefficient with complementary exponents.</p><p>\\((u+v)^n=\\sum_{r=0}^{n}\\binom nr u^{n-r}v^r\\)</p><p>Include both the coefficient and the power of each factor.</p><h3><a href=\"#c06-t02\">6.2 Binomial coefficients</a></h3><p>Binomial coefficients count selections and are symmetric in r and n−r.</p><p>\\(\\binom nr=\\frac{n!}{r!(n-r)!}\\)</p><p>Do not use permutations when order is irrelevant.</p><h3><a href=\"#c06-t03\">6.3 Arithmetic progressions</a></h3><p>An arithmetic progression has constant difference d; its sum is the number of terms times the mean of the first and last terms.</p><p>\\(u_n=u_1+(n-1)d,\\quad S_n=\\frac n2[2u_1+(n-1)d]\\)</p><p>Use n−1 increments, not n.</p><h3><a href=\"#c06-t04\">6.4 Geometric progressions</a></h3><p>A geometric progression has constant ratio r. The finite sum follows by subtracting r times the sum from the sum.</p><p>\\(u_n=u_1r^{n-1},\\quad S_n=u_1\\frac{1-r^n}{1-r}\\ (r\\ne1)\\)</p><p>Use S_n=nu_1 when r=1.</p><h3><a href=\"#c06-t05\">6.5 Infinite geometric series</a></h3><p>An infinite geometric series has a finite sum when |r|&lt;1; its partial sums approach u₁/(1−r).</p><p>\\(S_\\infty=\\frac{u_1}{1-r}\\quad(|r|<1)\\)</p><p>A negative ratio may converge; its absolute value must be less than one.</p><h3><a href=\"#c06-t06\">6.6 Further arithmetic and geometric series</a></h3><p>Use the given terms or sums to set up equations for the first term and common difference or ratio.</p><p>\\(u_q-u_p=(q-p)d,\\qquad u_q/u_p=r^{q-p}\\)</p><p>Do not confuse the term number with the term value.</p><h3><a href=\"#c07-t01\">7.1 Derivatives and gradient functions</a></h3><p>The derivative is the limiting gradient of a secant; for powers multiply by the exponent and reduce it by one.</p><p>\\(f\\prime(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}h,\\quad (x^n)\\prime=nx^{n-1}\\)</p><p>The derivative of a constant is zero.</p><h3><a href=\"#c07-t02\">7.2 The chain rule</a></h3><p>For a composite function differentiate the outside with the inside unchanged, then multiply by the derivative of the inside.</p><p>\\(\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\)</p><p>Remember the derivative of the inner expression.</p><h3><a href=\"#c07-t03\">7.3 Tangents and normals</a></h3><p>The tangent gradient at x=p is f′(p); the normal gradient is its negative reciprocal when nonzero.</p><p>\\(y-f(p)=f\\prime(p)(x-p),\\quad m_N=-1/f\\prime(p)\\)</p><p>Use the original function to obtain the point, not its derivative.</p><h3><a href=\"#c07-t04\">7.4 Second derivatives</a></h3><p>The second derivative is the derivative of the first derivative; it describes the rate of change of gradient.</p><p>\\(f\\prime\\prime(x)=\\frac{d^2y}{dx^2}\\)</p><p>Do not square the first derivative.</p><h3><a href=\"#c08-t01\">8.1 Increasing and decreasing functions</a></h3><p>A positive derivative on an interval implies increasing behaviour; a negative derivative implies decreasing behaviour.</p><p>\\(f\\prime(x)>0\\Rightarrow f\\text{ increasing}\\)</p><p>A negative function value does not imply a negative gradient.</p><h3><a href=\"#c08-t02\">8.2 Stationary points</a></h3><p>A stationary point has derivative zero. A positive second derivative gives a local minimum; a negative one gives a local maximum.</p><p>\\(f\\prime(p)=0,\\quad f\\prime\\prime(p)>0\\Rightarrow\\text{local minimum}\\)</p><p>If the second derivative is zero, investigate the gradient sign on both sides.</p><h3><a href=\"#c08-t03\">8.3 Practical maximum and minimum problems</a></h3><p>Express the objective in one variable using constraints, find critical points and compare with feasible endpoints.</p><p>\\(A=x(L-x),\\quad A\\prime=L-2x\\)</p><p>Check the feasible domain and the requested units.</p><h3><a href=\"#c08-t04\">8.4 Rates of change</a></h3><p>A derivative with respect to time gives an instantaneous rate of change.</p><p>\\(v=\\frac{ds}{dt},\\quad a=\\frac{dv}{dt}\\)</p><p>Keep the units of the derivative consistent with the variables.</p><h3><a href=\"#c08-t05\">8.5 Practical applications of connected rates of change</a></h3><p>Differentiate a relationship between variables with respect to time, applying the chain rule.</p><p>\\(\\frac{dA}{dt}=\\frac{dA}{dr}\\frac{dr}{dt}\\)</p><p>Substitute instantaneous values after differentiating.</p><h3><a href=\"#c09-t01\">9.1 Integration as the reverse of differentiation</a></h3><p>An antiderivative has the given function as its derivative. Add an arbitrary constant for indefinite integration.</p><p>\\(\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}+C\\quad(n\\ne-1)\\)</p><p>Increase the exponent and divide by the new exponent.</p><h3><a href=\"#c09-t02\">9.2 Finding the constant of integration</a></h3><p>Use an initial condition or a point on the curve to determine C after integration.</p><p>\\(y=F(x)+C,\\quad C=y_0-F(x_0)\\)</p><p>Substitute into the integrated function, not the derivative.</p><h3><a href=\"#c09-t03\">9.3 Integration of expressions of the form (ax + b)^n</a></h3><p>Reverse the chain rule for powers of linear expressions by dividing by the inner gradient.</p><p>\\(\\int(ax+b)^n\\,dx=\\frac{(ax+b)^{n+1}}{a(n+1)}+C\\quad(n\\ne-1, a\\ne0)\\)</p><p>Do not multiply by a; divide by a.</p><h3><a href=\"#c09-t04\">9.4 Further indefinite integration</a></h3><p>Expand products or rewrite radicals and reciprocals as powers before integrating.</p><p>\\(\\int x^{1/2}\\,dx=\\frac23x^{3/2}+C\\)</p><p>The power rule excludes exponent −1.</p><h3><a href=\"#c09-t05\">9.5 Definite integration</a></h3><p>The fundamental theorem evaluates a definite integral by subtracting antiderivative values at the bounds.</p><p>\\(\\int_p^q f(x)\\,dx=F(q)-F(p)\\)</p><p>Subtract the entire lower-limit value.</p><h3><a href=\"#c09-t06\">9.6 Area under a curve</a></h3><p>Integrate above the x-axis, negate integrals below it, and split at sign changes to find geometric area.</p><p>\\(A=\\int_p^q |f(x)|\\,dx\\)</p><p>Signed integral and geometric area may differ.</p><h3><a href=\"#c09-t07\">9.7 Area bounded by a curve and a line or by two curves</a></h3><p>Find intersections, then integrate upper minus lower curve over each interval.</p><p>\\(A=\\int_p^q[f(x)-g(x)]\\,dx\\quad(f\\geq g)\\)</p><p>The upper and lower functions may exchange roles.</p><h3><a href=\"#c09-t08\">9.8 Improper integrals</a></h3><p>A definite integral with an infinite bound or singular endpoint is defined via a limit; convergence requires a finite limit.</p><p>\\(\\int_a^\\infty f(x)\\,dx=\\lim_{B\\to\\infty}\\int_a^B f(x)\\,dx\\)</p><p>Never substitute infinity as though it were a real number. This section follows the textbook; check syllabus scope for exams.</p><h3><a href=\"#c09-t09\">9.9 Volumes of revolution</a></h3><p>Rotating around the x-axis gives circular cross-sections of radius |y|. Integrate cross-sectional area.</p><p>\\(V=\\pi\\int_p^q y^2\\,dx\\)</p><p>Square the radius inside the integral, not the final integral.</p>",
    "zh": "<h2>模拟考试</h2><p>本页综合练习为原创，非官方真题。模拟卷为75分简答练习组合，不代表正式考试题型结构。</p><h3><a href=\"#c01-t01\">1.1 因式分解法解二次方程</a></h3><p>将方程整理为一边等于零，因式分解，再用零乘积法则。</p><p>\\((x-p)(x-q)=0\\Rightarrow x=p\\text{ or }x=q\\)</p><p>不要除以可能为零的含未知数的式子。</p><h3><a href=\"#c01-t02\">1.2 配方法</a></h3><p>先使二次项系数为1，一次项系数减半后平方，再加上并减去该平方。</p><p>\\(ax^2+bx+c=a\\left(x+\\frac b{2a}\\right)^2+c-\\frac{b^2}{4a}\\)</p><p>二次项系数不为1时，先提取系数。</p><h3><a href=\"#c01-t03\">1.3 求根公式</a></h3><p>难以因式分解时使用求根公式。判别式决定是否存在实根。</p><p>\\(x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}\\)</p><p>整个分子都要除以 2a。</p><h3><a href=\"#c01-t04\">1.4 一次与二次联立方程</a></h3><p>将一次方程代入二次方程，解出 x，再逐一求 y。</p><p>\\(y=f(x),\\ y=mx+c\\Rightarrow f(x)=mx+c\\)</p><p>答案应为对应坐标对。</p><h3><a href=\"#c01-t05\">1.5 解可化为二次方程的方程</a></h3><p>设 u=x² 等，将原式化为关于 u 的二次方程，并检验 u 的范围。</p><p>\\(u=x^2\\geq0,\\quad x=\\pm\\sqrt u\\)</p><p>x² 的负值不能产生实数解。</p><h3><a href=\"#c01-t06\">1.6 二次函数的最大值与最小值</a></h3><p>顶点式直接给出顶点。二次项系数正时有最小值，负时有最大值。</p><p>\\(y=a(x-h)^2+k\\Rightarrow (h,k)\\)</p><p>区别最值 k 与取得最值的位置 h。</p><h3><a href=\"#c01-t07\">1.7 解二次不等式</a></h3><p>先求边界根，根据二次项系数及区间符号确定解集。</p><p>\\((x-p)(x-q)<0\\Rightarrow p<x<q\\quad(p<q)\\)</p><p>严格不等式不包含端点。</p><h3><a href=\"#c01-t08\">1.8 二次方程实根个数</a></h3><p>判别式大于零有两个不同实根，等于零有重根，小于零无实根。</p><p>\\(\\Delta=b^2-4ac\\)</p><p>判别式为零时只有一个不同的实根。</p><h3><a href=\"#c01-t09\">1.9 直线与二次曲线的交点</a></h3><p>联立直线与曲线，用所得二次方程的判别式判断交点数或相切。</p><p>\\(f(x)=mx+c,\\quad \\Delta=0\\text{ for tangency}\\)</p><p>相切条件应施加在联立后的方程上。</p><h3><a href=\"#c02-t01\">2.1 函数的定义</a></h3><p>函数给定义域中每个输入唯一的输出；值域是实际输出的集合。</p><p>\\(f:D\\to R,\\quad \\mathrm{range}=\\{f(x):x\\in D\\}\\)</p><p>平方根内非负；分母不能为零。</p><h3><a href=\"#c02-t02\">2.2 复合函数</a></h3><p>复合函数先作用内函数，再检查其输出是否属于外函数定义域。</p><p>\\((f\\circ g)(x)=f(g(x))\\)</p><p>fg 通常不等于 gf。</p><h3><a href=\"#c02-t03\">2.3 反函数</a></h3><p>反函数逆转一一对应的映射，交换输入与输出后求解。</p><p>\\(f^{-1}(f(x))=x\\)</p><p>反函数不是倒数；必要时限制定义域。</p><h3><a href=\"#c02-t04\">2.4 函数与反函数的图像</a></h3><p>反函数图像是原函数图像关于 y=x 的对称图像，定义域和值域互换。</p><p>\\((p,q)\\in f\\Rightarrow(q,p)\\in f^{-1}\\)</p><p>关于 y=x 对称，而非坐标轴。</p><h3><a href=\"#c02-t05\">2.5 函数的平移变换</a></h3><p>平移改变输入或输出：f(x−h)+k 表示向右 h、向上 k。</p><p>\\(y=f(x-h)+k\\)</p><p>横向输入变化的符号与平移方向相反。</p><h3><a href=\"#c02-t06\">2.6 图像的对称变换</a></h3><p>输入 x 变号表示关于 y 轴对称；输出 y 变号表示关于 x 轴对称。</p><p>\\(y=f(-x),\\qquad y=-f(x)\\)</p><p>不要混淆关于横轴和纵轴的反射。</p><h3><a href=\"#c02-t07\">2.7 图像的伸缩变换</a></h3><p>输出乘 a 表示纵向伸缩；输入乘 a 表示横向距离变为 1/a。</p><p>\\(y=af(x),\\quad y=f(ax)\\)</p><p>横向伸缩因子 a 对应 f(x/a)。</p><h3><a href=\"#c02-t08\">2.8 组合图像变换</a></h3><p>从母函数出发，跟踪输入变换，再处理输出变换；顺序可能影响结果。</p><p>\\(y=A f(B(x-h))+k\\)</p><p>平移与伸缩一般不可随意交换顺序。</p><h3><a href=\"#c03-t01\">3.1 线段长度与中点</a></h3><p>用勾股定理求距离，对横纵坐标分别取平均求中点。</p><p>\\(d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2},\\quad M=\\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2}\\right)\\)</p><p>距离非负；横纵坐标分别平均。</p><h3><a href=\"#c03-t02\">3.2 平行线与垂直线</a></h3><p>非竖直平行线斜率相等；非竖直垂直线的斜率乘积为 −1。</p><p>\\(m_1=m_2\\text{ (parallel)},\\quad m_1m_2=-1\\text{ (perpendicular)}\\)</p><p>水平线与竖直线垂直。</p><h3><a href=\"#c03-t03\">3.3 直线方程</a></h3><p>利用已知点与斜率写点斜式，按需整理。</p><p>\\(y-y_1=m(x-x_1)\\)</p><p>竖直线的方程为 x=常数。</p><h3><a href=\"#c03-t04\">3.4 圆的方程</a></h3><p>圆上各点到圆心 (h,k) 距离固定为 r。配方可求圆心及半径。</p><p>\\((x-h)^2+(y-k)^2=r^2\\)</p><p>等式右端是半径的平方。</p><h3><a href=\"#c03-t05\">3.5 直线与圆的交点问题</a></h3><p>将直线方程代入圆方程，求解；相切时得到重根。</p><p>\\(x^2+y^2=r^2,\\ y=k\\Rightarrow x^2=r^2-k^2\\)</p><p>检查所得平方量是否非负。</p><h3><a href=\"#c04-t01\">4.1 弧度</a></h3><p>一弧度所对弧长等于半径。一周为 2π 弧度。</p><p>\\(\\theta_{rad}=\\theta_{deg}\\frac{\\pi}{180}\\)</p><p>弧长与扇形公式使用弧度。</p><h3><a href=\"#c04-t02\">4.2 弧长</a></h3><p>弧长与半径及圆心角的弧度数成正比。</p><p>\\(s=r\\theta\\)</p><p>先将角度转为弧度。</p><h3><a href=\"#c04-t03\">4.3 扇形面积</a></h3><p>扇形面积占整个圆面积的 θ/(2π)。</p><p>\\(A=\\frac12r^2\\theta\\)</p><p>半径要平方；弓形面积需减三角形面积。</p><h3><a href=\"#c05-t01\">5.1 锐角三角比</a></h3><p>直角三角形中，正弦=对边/斜边，余弦=邻边/斜边，正切=对边/邻边。</p><p>\\(\\sin\\theta=\\frac{O}{H},\\quad\\cos\\theta=\\frac{A}{H},\\quad\\tan\\theta=\\frac{O}{A}\\)</p><p>相对于指定角确定对边与邻边。</p><h3><a href=\"#c05-t02\">5.2 角的推广</a></h3><p>从 x 轴正向逆时针度量为正，顺时针为负；终边相同的角相差整周。</p><p>\\(\\theta+360^\\circ k,\\quad k\\in\\mathbb Z\\)</p><p>负角可以有正的同终边角。</p><h3><a href=\"#c05-t03\">5.3 任意角的三角比</a></h3><p>单位圆上余弦为横坐标，正弦为纵坐标，正切为两者之比。</p><p>\\(\\sin(\\pi-\\theta)=\\sin\\theta,\\quad\\cos(\\pi-\\theta)=-\\cos\\theta\\)</p><p>根据象限确定符号。</p><h3><a href=\"#c05-t04\">5.4 三角函数图像</a></h3><p>A sin(Bx)+C 的振幅为 |A|，周期为 2π/|B|，中线为 y=C。</p><p>\\(T=\\frac{2\\pi}{|B|}\\ (\\sin,\\cos),\\qquad T=\\frac{\\pi}{|B|}\\ (\\tan)\\)</p><p>振幅不是峰到峰的高度。</p><h3><a href=\"#c05-t05\">5.5 反三角函数</a></h3><p>反正弦主值在 [−π/2,π/2]，反余弦在 [0,π]，反正切在 (−π/2,π/2)。</p><p>\\(\\arcsin:[-1,1]\\to[-\\pi/2,\\pi/2]\\)</p><p>反三角函数给出一个主值，不是方程全部解。</p><h3><a href=\"#c05-t06\">5.6 三角方程</a></h3><p>先求参考角，根据象限符号列出指定区间内全部解。</p><p>\\(\\sin x=\\sin\\alpha\\Rightarrow x=\\alpha+2k\\pi\\text{ or }x=\\pi-\\alpha+2k\\pi\\)</p><p>计算器主值通常只是其中一解。</p><h3><a href=\"#c05-t07\">5.7 三角恒等式</a></h3><p>用平方和恒等式及商恒等式变形。</p><p>\\(\\sin^2x+\\cos^2x=1,\\quad\\tan x=\\frac{\\sin x}{\\cos x}\\)</p><p>恒等式在两边均有定义的范围内成立。</p><h3><a href=\"#c05-t08\">5.8 进阶三角方程</a></h3><p>将方程化为单一三角函数的代数方程，求解并舍去超出值域的根。</p><p>\\(u=\\sin x,\\quad -1\\leq u\\leq 1\\)</p><p>不要约去 sin x 而漏掉 sin x=0。</p><h3><a href=\"#c06-t01\">6.1 二项式展开</a></h3><p>非负整数次幂的展开中，每项使用二项式系数，两因子的幂次之和为 n。</p><p>\\((u+v)^n=\\sum_{r=0}^{n}\\binom nr u^{n-r}v^r\\)</p><p>注意系数与每个因子的幂次。</p><h3><a href=\"#c06-t02\">6.2 二项式系数</a></h3><p>二项式系数计算选取方式数，关于 r 与 n−r 对称。</p><p>\\(\\binom nr=\\frac{n!}{r!(n-r)!}\\)</p><p>顺序无关时不要使用排列数。</p><h3><a href=\"#c06-t03\">6.3 等差数列</a></h3><p>等差数列公差固定；前 n 项和等于项数乘首末项平均数。</p><p>\\(u_n=u_1+(n-1)d,\\quad S_n=\\frac n2[2u_1+(n-1)d]\\)</p><p>从首项到第 n 项只有 n−1 次增量。</p><h3><a href=\"#c06-t04\">6.4 等比数列</a></h3><p>等比数列的公比固定；有限项和可由原和式减去公比倍的和式导出。</p><p>\\(u_n=u_1r^{n-1},\\quad S_n=u_1\\frac{1-r^n}{1-r}\\ (r\\ne1)\\)</p><p>当 r=1 时，使用 S_n=nu_1。</p><h3><a href=\"#c06-t05\">6.5 无穷等比级数</a></h3><p>当 |r|&lt;1 时无穷等比级数收敛，部分和趋于 u₁/(1−r)。</p><p>\\(S_\\infty=\\frac{u_1}{1-r}\\quad(|r|<1)\\)</p><p>负公比也可收敛，关键是绝对值小于 1。</p><h3><a href=\"#c06-t06\">6.6 等差与等比级数进阶</a></h3><p>利用给定项或和建立关于首项、公差或公比的方程。</p><p>\\(u_q-u_p=(q-p)d,\\qquad u_q/u_p=r^{q-p}\\)</p><p>不要混淆项数与项的数值。</p><h3><a href=\"#c07-t01\">7.1 导数与斜率函数</a></h3><p>导数是割线斜率的极限；幂函数求导时指数作为系数，指数减一。</p><p>\\(f\\prime(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}h,\\quad (x^n)\\prime=nx^{n-1}\\)</p><p>常数的导数为零。</p><h3><a href=\"#c07-t02\">7.2 链式法则</a></h3><p>复合函数求导先求外函数导数并保留内函数，再乘内函数导数。</p><p>\\(\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\)</p><p>不要漏乘内函数导数。</p><h3><a href=\"#c07-t03\">7.3 切线与法线</a></h3><p>x=p 处切线斜率为 f′(p)；不为零时法线斜率为其负倒数。</p><p>\\(y-f(p)=f\\prime(p)(x-p),\\quad m_N=-1/f\\prime(p)\\)</p><p>用原函数求切点坐标，不是导数。</p><h3><a href=\"#c07-t04\">7.4 二阶导数</a></h3><p>二阶导数是一阶导数的导数，刻画斜率的变化率。</p><p>\\(f\\prime\\prime(x)=\\frac{d^2y}{dx^2}\\)</p><p>二阶导数不是一阶导数的平方。</p><h3><a href=\"#c08-t01\">8.1 函数的增减性</a></h3><p>区间内导数为正则函数递增，为负则递减。</p><p>\\(f\\prime(x)>0\\Rightarrow f\\text{ increasing}\\)</p><p>函数值为负不表示斜率为负。</p><h3><a href=\"#c08-t02\">8.2 驻点</a></h3><p>驻点的一阶导数为零；二阶导数正则局部极小，负则局部极大。</p><p>\\(f\\prime(p)=0,\\quad f\\prime\\prime(p)>0\\Rightarrow\\text{local minimum}\\)</p><p>二阶导数为零时需检查两侧导数符号。</p><h3><a href=\"#c08-t03\">8.3 实际最优化问题</a></h3><p>利用约束将目标写成单变量函数，求临界点并与可行端点比较。</p><p>\\(A=x(L-x),\\quad A\\prime=L-2x\\)</p><p>检查可行域及题目要求的单位。</p><h3><a href=\"#c08-t04\">8.4 变化率</a></h3><p>对时间求导得到瞬时变化率。</p><p>\\(v=\\frac{ds}{dt},\\quad a=\\frac{dv}{dt}\\)</p><p>导数单位需与变量单位一致。</p><h3><a href=\"#c08-t05\">8.5 相关变化率的实际应用</a></h3><p>对变量之间的关系关于时间求导，应用链式法则。</p><p>\\(\\frac{dA}{dt}=\\frac{dA}{dr}\\frac{dr}{dt}\\)</p><p>先求导，再代入瞬时数值。</p><h3><a href=\"#c09-t01\">9.1 积分是微分的逆运算</a></h3><p>原函数的导数是被积函数。不定积分要加任意积分常数。</p><p>\\(\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}+C\\quad(n\\ne-1)\\)</p><p>指数加一，再除以新指数。</p><h3><a href=\"#c09-t02\">9.2 求积分常数</a></h3><p>积分后利用初始条件或曲线上的点确定 C。</p><p>\\(y=F(x)+C,\\quad C=y_0-F(x_0)\\)</p><p>代入积分后的原函数，而非导函数。</p><h3><a href=\"#c09-t03\">9.3 线性式幂函数的积分</a></h3><p>对一次式的幂积分，逆用链式法则并除以内层斜率。</p><p>\\(\\int(ax+b)^n\\,dx=\\frac{(ax+b)^{n+1}}{a(n+1)}+C\\quad(n\\ne-1, a\\ne0)\\)</p><p>应除以 a，而不是乘 a。</p><h3><a href=\"#c09-t04\">9.4 不定积分进阶</a></h3><p>先展开乘积，或将根式与倒数改写为幂，再逐项积分。</p><p>\\(\\int x^{1/2}\\,dx=\\frac23x^{3/2}+C\\)</p><p>幂函数积分法则不适用于指数 −1。</p><h3><a href=\"#c09-t05\">9.5 定积分</a></h3><p>微积分基本定理：定积分等于原函数在上限与下限的函数值之差。</p><p>\\(\\int_p^q f(x)\\,dx=F(q)-F(p)\\)</p><p>减去完整的下限代入值。</p><h3><a href=\"#c09-t06\">9.6 曲线下的面积</a></h3><p>横轴上方直接积分，下方取负；变号处拆分求几何面积。</p><p>\\(A=\\int_p^q |f(x)|\\,dx\\)</p><p>定积分的有符号值与几何面积可能不同。</p><h3><a href=\"#c09-t07\">9.7 两曲线之间的面积</a></h3><p>先求交点，再分区间积分上方曲线减下方曲线。</p><p>\\(A=\\int_p^q[f(x)-g(x)]\\,dx\\quad(f\\geq g)\\)</p><p>上下曲线的位置可能互换。</p><h3><a href=\"#c09-t08\">9.8 反常积分</a></h3><p>含无穷积分限或奇异端点的积分以极限定义；有限极限才收敛。</p><p>\\(\\int_a^\\infty f(x)\\,dx=\\lim_{B\\to\\infty}\\int_a^B f(x)\\,dx\\)</p><p>不能将无穷当作实数代入。本节遵循教材目录，备考时请核对考试大纲范围。</p><h3><a href=\"#c09-t09\">9.9 旋转体体积</a></h3><p>绕 x 轴旋转得到半径 |y| 的圆截面，对截面积积分。</p><p>\\(V=\\pi\\int_p^q y^2\\,dx\\)</p><p>在积分内部平方半径，而不是将积分结果平方。</p>"
  },
  "quiz": [
    {
      "id": "practice-exam-q01",
      "question": {
        "en": "Solve \\(x^{2} + 6 x - 135\\)=0.",
        "zh": "解方程 \\(x^{2} + 6 x - 135\\)=0。"
      },
      "options": [
        {
          "en": "\\(\\left( 9, \\  -15\\right)\\)",
          "zh": "\\(\\left( 9, \\  -15\\right)\\)"
        },
        {
          "en": "\\(\\left( -9, \\  15\\right)\\)",
          "zh": "\\(\\left( -9, \\  15\\right)\\)"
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
      "correct": 0,
      "explanation": {
        "en": "Factorise as \\(\\left(x - 9\\right) \\left(x + 15\\right)\\)=0. Set each factor equal to zero: the roots are \\(\\left( 9, \\  -15\\right)\\).",
        "zh": "分解为 \\(\\left(x - 9\\right) \\left(x + 15\\right)\\)=0，分别令两因式为零，得 \\(\\left( 9, \\  -15\\right)\\)。"
      }
    },
    {
      "id": "practice-exam-q02",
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
          "en": "\\(\\left(x + 4\\right)^{2} - 6\\)",
          "zh": "\\(\\left(x + 4\\right)^{2} - 6\\)"
        },
        {
          "en": "\\(\\left(x + 8\\right)^{2} + 6\\)",
          "zh": "\\(\\left(x + 8\\right)^{2} + 6\\)"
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
      "id": "practice-exam-q03",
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
          "en": "\\(\\left( - \\sqrt{151} - 12, \\  -12 + \\sqrt{151}\\right)\\)",
          "zh": "\\(\\left( - \\sqrt{151} - 12, \\  -12 + \\sqrt{151}\\right)\\)"
        },
        {
          "en": "\\(\\left( -24 - \\sqrt{151}, \\  -24 + \\sqrt{151}\\right)\\)",
          "zh": "\\(\\left( -24 - \\sqrt{151}, \\  -24 + \\sqrt{151}\\right)\\)"
        },
        {
          "en": "\\(\\left( 12 - \\sqrt{151}, \\  12 + \\sqrt{151}\\right)\\)",
          "zh": "\\(\\left( 12 - \\sqrt{151}, \\  12 + \\sqrt{151}\\right)\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The discriminant is \\(604\\). Substitute in the quadratic formula and simplify to \\(\\left( - \\sqrt{151} - 12, \\  -12 + \\sqrt{151}\\right)\\).",
        "zh": "判别式为 \\(604\\)，代入求根公式化简得到 \\(\\left( - \\sqrt{151} - 12, \\  -12 + \\sqrt{151}\\right)\\)。"
      }
    },
    {
      "id": "practice-exam-q04",
      "question": {
        "en": "Find the x-coordinates where y=\\(x^{2}\\) meets y=\\(13 x - 30\\).",
        "zh": "求曲线 y=\\(x^{2}\\) 与直线 y=\\(13 x - 30\\) 交点的横坐标。"
      },
      "options": [
        {
          "en": "\\(\\left( 3, \\  10\\right)\\)",
          "zh": "\\(\\left( 3, \\  10\\right)\\)"
        },
        {
          "en": "\\(\\left( 3, \\  -10\\right)\\)",
          "zh": "\\(\\left( 3, \\  -10\\right)\\)"
        },
        {
          "en": "\\(\\left( -3, \\  10\\right)\\)",
          "zh": "\\(\\left( -3, \\  10\\right)\\)"
        },
        {
          "en": "\\(\\left( -3, \\  -10\\right)\\)",
          "zh": "\\(\\left( -3, \\  -10\\right)\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Equate the expressions: \\(x^{2} - 13 x + 30\\)=0. Factorise to get \\(\\left( 3, \\  10\\right)\\), then use y=x² to find the ordinates.",
        "zh": "令两式相等得 \\(x^{2} - 13 x + 30\\)=0，因式分解得 \\(\\left( 3, \\  10\\right)\\)，再代入 y=x² 求纵坐标。"
      }
    },
    {
      "id": "practice-exam-q05",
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
          "en": "\\(\\left( -3, \\  3\\right)\\)",
          "zh": "\\(\\left( -3, \\  3\\right)\\)"
        },
        {
          "en": "\\(\\left( -5, \\  0\\right)\\)",
          "zh": "\\(\\left( -5, \\  0\\right)\\)"
        },
        {
          "en": "\\(\\left( -5, \\  5\\right)\\)",
          "zh": "\\(\\left( -5, \\  5\\right)\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Factor as \\(\\left(x^{2} - 25\\right) \\left(x^{2} + 3\\right)\\). Since x²≥0, reject x²=\\(-3\\). Hence x²=\\(25\\) and x=\\(\\left( -5, \\  5\\right)\\).",
        "zh": "因式分解为 \\(\\left(x^{2} - 25\\right) \\left(x^{2} + 3\\right)\\)。因 x²≥0，舍去 x²=\\(-3\\)，由 x²=\\(25\\) 得 \\(\\left( -5, \\  5\\right)\\)。"
      }
    },
    {
      "id": "practice-exam-q06",
      "question": {
        "en": "Find the minimum value of \\(x^{2} - 12 x + 26\\).",
        "zh": "求 \\(x^{2} - 12 x + 26\\) 的最小值。"
      },
      "options": [
        {
          "en": "\\(-46\\)",
          "zh": "\\(-46\\)"
        },
        {
          "en": "\\(-10\\)",
          "zh": "\\(-10\\)"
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
      "correct": 1,
      "explanation": {
        "en": "Complete the square: \\(\\left(x - 6\\right)^{2} - 10\\). The square is non-negative and vanishes at x=\\(6\\), so the minimum is \\(-10\\).",
        "zh": "配方得 \\(\\left(x - 6\\right)^{2} - 10\\)。平方项非负且在 x=\\(6\\) 时为零，故最小值为 \\(-10\\)。"
      }
    },
    {
      "id": "practice-exam-q07",
      "question": {
        "en": "Solve \\(x^{2} - 9 x - 52\\) < 0.",
        "zh": "解不等式 \\(x^{2} - 9 x - 52\\) < 0。"
      },
      "options": [
        {
          "en": "\\(\\left(-13, 4\\right)\\)",
          "zh": "\\(\\left(-13, 4\\right)\\)"
        },
        {
          "en": "\\(\\left(-\\infty, -4\\right) \\cup \\left(13, \\infty\\right)\\)",
          "zh": "\\(\\left(-\\infty, -4\\right) \\cup \\left(13, \\infty\\right)\\)"
        },
        {
          "en": "\\(\\left(-4, 13\\right)\\)",
          "zh": "\\(\\left(-4, 13\\right)\\)"
        },
        {
          "en": "\\(\\left[-4, 13\\right]\\)",
          "zh": "\\(\\left[-4, 13\\right]\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The roots are \\(-4\\) and \\(13\\). The upward parabola lies below the axis between the roots, with endpoints excluded: \\(\\left(-4, 13\\right)\\).",
        "zh": "两根为 \\(-4\\) 与 \\(13\\)。开口向上的抛物线在两根之间位于横轴下方，且不含端点：\\(\\left(-4, 13\\right)\\)。"
      }
    },
    {
      "id": "practice-exam-q08",
      "question": {
        "en": "Find k such that x² + \\(20\\)x + k = 0 has a repeated root.",
        "zh": "求 k，使 x² + \\(20\\)x + k = 0 有重根。"
      },
      "options": [
        {
          "en": "\\(400\\)",
          "zh": "\\(400\\)"
        },
        {
          "en": "\\(100\\)",
          "zh": "\\(100\\)"
        },
        {
          "en": "\\(20\\)",
          "zh": "\\(20\\)"
        },
        {
          "en": "\\(-100\\)",
          "zh": "\\(-100\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Set Δ= \\(400\\) − 4k = 0. Therefore k=\\(100\\).",
        "zh": "令 Δ=\\(400\\) − 4k = 0，得 k=\\(100\\)。"
      }
    },
    {
      "id": "practice-exam-q09",
      "question": {
        "en": "For which k is y=\\(24 x\\)+k tangent to y=x²?",
        "zh": "当 k 为何值时，y=\\(24 x\\)+k 与 y=x² 相切？"
      },
      "options": [
        {
          "en": "\\(-24\\)",
          "zh": "\\(-24\\)"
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
          "en": "\\(-576\\)",
          "zh": "\\(-576\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The equation x²−\\(24\\)x−k=0 must have Δ=0, so \\(576\\)+4k=0 and k=\\(-144\\).",
        "zh": "联立得 x²−\\(24\\)x−k=0，令 Δ=0，则 \\(576\\)+4k=0，k=\\(-144\\)。"
      }
    },
    {
      "id": "practice-exam-q10",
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
      "id": "practice-exam-q11",
      "question": {
        "en": "Given f(x)=\\(16 x + 13\\) and g(x)=x², find f(g(x)).",
        "zh": "已知 f(x)=\\(16 x + 13\\)，g(x)=x²，求 f(g(x))。"
      },
      "options": [
        {
          "en": "\\(16 x^{2} - 13\\)",
          "zh": "\\(16 x^{2} - 13\\)"
        },
        {
          "en": "\\(16 x + 13\\)",
          "zh": "\\(16 x + 13\\)"
        },
        {
          "en": "\\(16 x^{2} + 13\\)",
          "zh": "\\(16 x^{2} + 13\\)"
        },
        {
          "en": "\\(\\left(16 x + 13\\right)^{2}\\)",
          "zh": "\\(\\left(16 x + 13\\right)^{2}\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Replace x in f by x²: f(g(x))=\\(16 x^{2} + 13\\).",
        "zh": "在 f 中用 x² 替换 x，得到 \\(16 x^{2} + 13\\)。"
      }
    },
    {
      "id": "practice-exam-q12",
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
          "en": "\\(\\frac{1}{13 x + 2}\\)",
          "zh": "\\(\\frac{1}{13 x + 2}\\)"
        },
        {
          "en": "\\(\\frac{x}{13} - \\frac{2}{13}\\)",
          "zh": "\\(\\frac{x}{13} - \\frac{2}{13}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Set y=\\(13 x + 2\\), solve x=(y−\\(2\\))/\\(13\\), and rename the input: \\(\\frac{x}{13} - \\frac{2}{13}\\).",
        "zh": "令 y=\\(13 x + 2\\)，解出 x=(y−\\(2\\))/\\(13\\)，将输入改名为 x，得到 \\(\\frac{x}{13} - \\frac{2}{13}\\)。"
      }
    },
    {
      "id": "practice-exam-q13",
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
          "en": "\\(\\left( -5, \\  8\\right)\\)",
          "zh": "\\(\\left( -5, \\  8\\right)\\)"
        },
        {
          "en": "\\(\\left( 5, \\  8\\right)\\)",
          "zh": "\\(\\left( 5, \\  8\\right)\\)"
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
      "id": "practice-exam-q14",
      "question": {
        "en": "The graph y=x² is moved \\(10\\) units right and \\(9\\) units up. Find the new equation.",
        "zh": "将 y=x² 向右平移 \\(10\\) 个单位、向上平移 \\(9\\) 个单位，求新方程右端。"
      },
      "options": [
        {
          "en": "\\(\\left(x - 10\\right)^{2} + 9\\)",
          "zh": "\\(\\left(x - 10\\right)^{2} + 9\\)"
        },
        {
          "en": "\\(\\left(x + 10\\right)^{2} + 9\\)",
          "zh": "\\(\\left(x + 10\\right)^{2} + 9\\)"
        },
        {
          "en": "\\(x^{2} + 19\\)",
          "zh": "\\(x^{2} + 19\\)"
        },
        {
          "en": "\\(\\left(x - 10\\right)^{2} - 9\\)",
          "zh": "\\(\\left(x - 10\\right)^{2} - 9\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Replace x by x−\\(10\\), then add \\(9\\): \\(\\left(x - 10\\right)^{2} + 9\\).",
        "zh": "用 x−\\(10\\) 替换 x，再加 \\(9\\)，得到 \\(\\left(x - 10\\right)^{2} + 9\\)。"
      }
    },
    {
      "id": "practice-exam-q15",
      "question": {
        "en": "Reflect y=\\(x^{2} + 12 x + 16\\) in the y-axis. Find the new right-hand side.",
        "zh": "将 y=\\(x^{2} + 12 x + 16\\) 关于 y 轴对称，求新方程右端。"
      },
      "options": [
        {
          "en": "\\(- x^{2} + 12 x + 16\\)",
          "zh": "\\(- x^{2} + 12 x + 16\\)"
        },
        {
          "en": "\\(- x^{2} - 12 x - 16\\)",
          "zh": "\\(- x^{2} - 12 x - 16\\)"
        },
        {
          "en": "\\(x^{2} - 12 x + 16\\)",
          "zh": "\\(x^{2} - 12 x + 16\\)"
        },
        {
          "en": "\\(x^{2} + 12 x - 16\\)",
          "zh": "\\(x^{2} + 12 x - 16\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Replace x by −x: \\(x^{2} - 12 x + 16\\).",
        "zh": "以 −x 替换 x，化简得 \\(x^{2} - 12 x + 16\\)。"
      }
    },
    {
      "id": "practice-exam-q16",
      "question": {
        "en": "Stretch the graph y=\\(x^{2} + 10\\) parallel to the x-axis by factor \\(13\\). Find the new right-hand side.",
        "zh": "将 y=\\(x^{2} + 10\\) 沿 x 方向伸缩，因子为 \\(13\\)，求新方程右端。"
      },
      "options": [
        {
          "en": "\\(\\frac{x^{2}}{169} + 10\\)",
          "zh": "\\(\\frac{x^{2}}{169} + 10\\)"
        },
        {
          "en": "\\(169 x^{2} + 10\\)",
          "zh": "\\(169 x^{2} + 10\\)"
        },
        {
          "en": "\\(13 x^{2} + 130\\)",
          "zh": "\\(13 x^{2} + 130\\)"
        },
        {
          "en": "\\(x^{2} + 0.769230769230769\\)",
          "zh": "\\(x^{2} + 0.769230769230769\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Each original x-coordinate is multiplied by \\(13\\), so use x/\\(13\\) inside f: \\(\\frac{x^{2}}{169} + 10\\).",
        "zh": "每个原横坐标乘 \\(13\\)，故在 f 内用 x/\\(13\\)，得到 \\(\\frac{x^{2}}{169} + 10\\)。"
      }
    },
    {
      "id": "practice-exam-q17",
      "question": {
        "en": "For y=\\(10 \\left(x - 9\\right)^{2} + 1\\), find the vertex.",
        "zh": "求 y=\\(10 \\left(x - 9\\right)^{2} + 1\\) 的顶点。"
      },
      "options": [
        {
          "en": "\\(\\left( 9, \\  1\\right)\\)",
          "zh": "\\(\\left( 9, \\  1\\right)\\)"
        },
        {
          "en": "\\(\\left( -9, \\  1\\right)\\)",
          "zh": "\\(\\left( -9, \\  1\\right)\\)"
        },
        {
          "en": "\\(\\left( 1, \\  9\\right)\\)",
          "zh": "\\(\\left( 1, \\  9\\right)\\)"
        },
        {
          "en": "\\(\\left( 9, \\  10\\right)\\)",
          "zh": "\\(\\left( 9, \\  10\\right)\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "The squared term is zero at x=\\(9\\), and the output is 1, so the vertex is \\(\\left( 9, \\  1\\right)\\).",
        "zh": "平方项在 x=\\(9\\) 时为零，此时 y=1，故顶点为 \\(\\left( 9, \\  1\\right)\\)。"
      }
    },
    {
      "id": "practice-exam-q18",
      "question": {
        "en": "Find the distance from (1,2) to \\(\\left( 5, \\  8\\right)\\).",
        "zh": "求 (1,2) 到 \\(\\left( 5, \\  8\\right)\\) 的距离。"
      },
      "options": [
        {
          "en": "\\(2 \\sqrt{6}\\)",
          "zh": "\\(2 \\sqrt{6}\\)"
        },
        {
          "en": "\\(52\\)",
          "zh": "\\(52\\)"
        },
        {
          "en": "\\(10\\)",
          "zh": "\\(10\\)"
        },
        {
          "en": "\\(2 \\sqrt{13}\\)",
          "zh": "\\(2 \\sqrt{13}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The horizontal and vertical differences are \\(4\\) and \\(6\\). Pythagoras gives \\(2 \\sqrt{13}\\).",
        "zh": "横纵坐标差分别是 \\(4\\) 与 \\(6\\)，由勾股定理得 \\(2 \\sqrt{13}\\)。"
      }
    },
    {
      "id": "practice-exam-q19",
      "question": {
        "en": "Find the gradient of a line perpendicular to y=\\(16 x + 10\\).",
        "zh": "求垂直于 y=\\(16 x + 10\\) 的直线斜率。"
      },
      "options": [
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
        },
        {
          "en": "\\(-16\\)",
          "zh": "\\(-16\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The given gradient is \\(16\\). Its negative reciprocal is \\(- \\frac{1}{16}\\).",
        "zh": "原斜率为 \\(16\\)，取负倒数得 \\(- \\frac{1}{16}\\)。"
      }
    },
    {
      "id": "practice-exam-q20",
      "question": {
        "en": "A line has gradient \\(3\\) and passes through \\(\\left( 7, \\  1\\right)\\). Find its y-intercept.",
        "zh": "直线斜率为 \\(3\\)，经过 \\(\\left( 7, \\  1\\right)\\)，求纵截距。"
      },
      "options": [
        {
          "en": "\\(-20\\)",
          "zh": "\\(-20\\)"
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
          "en": "\\(4\\)",
          "zh": "\\(4\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Use y−1=\\(3\\)(x−\\(7\\)); expand and set x=0 to get \\(-20\\).",
        "zh": "点斜式 y−1=\\(3\\)(x−\\(7\\))，展开并令 x=0 得 \\(-20\\)。"
      }
    },
    {
      "id": "practice-exam-q21",
      "question": {
        "en": "Find the centre of the circle (x−\\(13\\))²+(y+\\(5\\))²=9.",
        "zh": "求圆 (x−\\(13\\))²+(y+\\(5\\))²=9 的圆心。"
      },
      "options": [
        {
          "en": "\\(\\left( -13, \\  5\\right)\\)",
          "zh": "\\(\\left( -13, \\  5\\right)\\)"
        },
        {
          "en": "\\(\\left( -13, \\  -5\\right)\\)",
          "zh": "\\(\\left( -13, \\  -5\\right)\\)"
        },
        {
          "en": "\\(\\left( 13, \\  5\\right)\\)",
          "zh": "\\(\\left( 13, \\  5\\right)\\)"
        },
        {
          "en": "\\(\\left( 13, \\  -5\\right)\\)",
          "zh": "\\(\\left( 13, \\  -5\\right)\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Compare with (x−h)²+(y−k)²=r²: h=\\(13\\), k=\\(-5\\), r=3.",
        "zh": "对照标准式得 h=\\(13\\)，k=\\(-5\\)，r=3。"
      }
    },
    {
      "id": "practice-exam-q22",
      "question": {
        "en": "Find the x-coordinates where y=\\(10\\) intersects x²+y²=\\(256\\).",
        "zh": "求 y=\\(10\\) 与 x²+y²=\\(256\\) 交点的横坐标。"
      },
      "options": [
        {
          "en": "\\(\\left( - 2 \\sqrt{39}, \\  2 \\sqrt{39}\\right)\\)",
          "zh": "\\(\\left( - 2 \\sqrt{39}, \\  2 \\sqrt{39}\\right)\\)"
        },
        {
          "en": "\\(\\left( - 2 \\sqrt{89}, \\  2 \\sqrt{89}\\right)\\)",
          "zh": "\\(\\left( - 2 \\sqrt{89}, \\  2 \\sqrt{89}\\right)\\)"
        },
        {
          "en": "\\(\\left( -6, \\  6\\right)\\)",
          "zh": "\\(\\left( -6, \\  6\\right)\\)"
        },
        {
          "en": "\\(\\left( -16, \\  16\\right)\\)",
          "zh": "\\(\\left( -16, \\  16\\right)\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Substitute y=\\(10\\) to get x²=\\(156\\), then take both square roots.",
        "zh": "代入 y=\\(10\\)，得到 x²=\\(156\\)，取正负两个平方根。"
      }
    },
    {
      "id": "practice-exam-q23",
      "question": {
        "en": "Convert \\(180\\)° to radians.",
        "zh": "将 \\(180\\)° 化为弧度。"
      },
      "options": [
        {
          "en": "\\(2 \\pi\\)",
          "zh": "\\(2 \\pi\\)"
        },
        {
          "en": "\\(\\frac{\\pi}{15}\\)",
          "zh": "\\(\\frac{\\pi}{15}\\)"
        },
        {
          "en": "\\(\\frac{\\pi}{2}\\)",
          "zh": "\\(\\frac{\\pi}{2}\\)"
        },
        {
          "en": "\\(\\pi\\)",
          "zh": "\\(\\pi\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Multiply the degree measure by π/180: \\(\\pi\\).",
        "zh": "角度数乘 π/180 得 \\(\\pi\\)。"
      }
    },
    {
      "id": "practice-exam-q24",
      "question": {
        "en": "A circle of radius \\(15\\) has central angle \\(\\frac{16}{3}\\) radians. Find the arc length.",
        "zh": "圆的半径为 \\(15\\)，圆心角为 \\(\\frac{16}{3}\\) 弧度，求弧长。"
      },
      "options": [
        {
          "en": "\\(40\\)",
          "zh": "\\(40\\)"
        },
        {
          "en": "\\(1200\\)",
          "zh": "\\(1200\\)"
        },
        {
          "en": "\\(\\frac{16}{45}\\)",
          "zh": "\\(\\frac{16}{45}\\)"
        },
        {
          "en": "\\(80\\)",
          "zh": "\\(80\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Apply s=rθ: \\(15\\) × \\(\\frac{16}{3}\\) = \\(80\\).",
        "zh": "代入 s=rθ：\\(15\\) × \\(\\frac{16}{3}\\) = \\(80\\)。"
      }
    },
    {
      "id": "practice-exam-q25",
      "question": {
        "en": "Find the area of a sector with radius \\(6\\) and angle \\(\\frac{16}{3}\\) radians.",
        "zh": "求半径 \\(6\\)、圆心角 \\(\\frac{16}{3}\\) 弧度的扇形面积。"
      },
      "options": [
        {
          "en": "\\(192\\)",
          "zh": "\\(192\\)"
        },
        {
          "en": "\\(16\\)",
          "zh": "\\(16\\)"
        },
        {
          "en": "\\(32\\)",
          "zh": "\\(32\\)"
        },
        {
          "en": "\\(96\\)",
          "zh": "\\(96\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Substitute into A=r²θ/2: \\(96\\).",
        "zh": "代入 A=r²θ/2 得 \\(96\\)。"
      }
    },
    {
      "id": "practice-exam-q26",
      "question": {
        "en": "A right triangle has opposite side \\(8\\) and adjacent side \\(13\\). Find tan θ.",
        "zh": "直角三角形相对于 θ 的对边为 \\(8\\)、邻边为 \\(13\\)，求 tan θ。"
      },
      "options": [
        {
          "en": "\\(\\frac{13 \\sqrt{233}}{233}\\)",
          "zh": "\\(\\frac{13 \\sqrt{233}}{233}\\)"
        },
        {
          "en": "\\(\\frac{8 \\sqrt{233}}{233}\\)",
          "zh": "\\(\\frac{8 \\sqrt{233}}{233}\\)"
        },
        {
          "en": "\\(\\frac{13}{8}\\)",
          "zh": "\\(\\frac{13}{8}\\)"
        },
        {
          "en": "\\(\\frac{8}{13}\\)",
          "zh": "\\(\\frac{8}{13}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Divide the opposite side by the adjacent side: \\(\\frac{8}{13}\\).",
        "zh": "对边除以邻边得 \\(\\frac{8}{13}\\)。"
      }
    },
    {
      "id": "practice-exam-q27",
      "question": {
        "en": "Find the angle in [0°,360°) coterminal with \\(2670\\)°.",
        "zh": "求与 \\(2670\\)° 同终边且在 [0°,360°) 内的角。"
      },
      "options": [
        {
          "en": "\\(150\\)",
          "zh": "\\(150\\)"
        },
        {
          "en": "\\(510\\)",
          "zh": "\\(510\\)"
        },
        {
          "en": "\\(105\\)",
          "zh": "\\(105\\)"
        },
        {
          "en": "\\(210\\)",
          "zh": "\\(210\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Subtract \\(2520\\)°, a whole number of revolutions, leaving \\(150\\)°.",
        "zh": "减去整周角 \\(2520\\)°，得 \\(150\\)°。"
      }
    },
    {
      "id": "practice-exam-q28",
      "question": {
        "en": "Evaluate cos(\\(\\frac{31 \\pi}{32}\\)) exactly.",
        "zh": "精确计算 cos(\\(\\frac{31 \\pi}{32}\\))。"
      },
      "options": [
        {
          "en": "\\(- \\sin{\\left(\\frac{\\pi}{32} \\right)}\\)",
          "zh": "\\(- \\sin{\\left(\\frac{\\pi}{32} \\right)}\\)"
        },
        {
          "en": "\\(\\cos{\\left(\\frac{\\pi}{32} \\right)}\\)",
          "zh": "\\(\\cos{\\left(\\frac{\\pi}{32} \\right)}\\)"
        },
        {
          "en": "\\(- \\cos{\\left(\\frac{\\pi}{32} \\right)}\\)",
          "zh": "\\(- \\cos{\\left(\\frac{\\pi}{32} \\right)}\\)"
        },
        {
          "en": "\\(\\sin{\\left(\\frac{\\pi}{32} \\right)}\\)",
          "zh": "\\(\\sin{\\left(\\frac{\\pi}{32} \\right)}\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The angle is in quadrant II. Use cos(π−θ)=−cos θ to get \\(- \\cos{\\left(\\frac{\\pi}{32} \\right)}\\).",
        "zh": "该角在第二象限，用 cos(π−θ)=−cos θ 得 \\(- \\cos{\\left(\\frac{\\pi}{32} \\right)}\\)."
      }
    },
    {
      "id": "practice-exam-q29",
      "question": {
        "en": "Find the period in radians of y=\\(15 \\sin{\\left(5 x \\right)}\\).",
        "zh": "求 y=\\(15 \\sin{\\left(5 x \\right)}\\) 的周期（弧度）。"
      },
      "options": [
        {
          "en": "\\(\\frac{2 \\pi}{5}\\)",
          "zh": "\\(\\frac{2 \\pi}{5}\\)"
        },
        {
          "en": "\\(\\frac{2 \\pi}{15}\\)",
          "zh": "\\(\\frac{2 \\pi}{15}\\)"
        },
        {
          "en": "\\(10 \\pi\\)",
          "zh": "\\(10 \\pi\\)"
        },
        {
          "en": "\\(\\frac{\\pi}{5}\\)",
          "zh": "\\(\\frac{\\pi}{5}\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Divide the sine parent period 2π by \\(5\\): \\(\\frac{2 \\pi}{5}\\).",
        "zh": "正弦基本周期 2π 除以 \\(5\\)，得 \\(\\frac{2 \\pi}{5}\\)。"
      }
    },
    {
      "id": "practice-exam-q30",
      "question": {
        "en": "Find the principal value of arcsin(\\(\\sin{\\left(\\frac{\\pi}{14} \\right)}\\)) in radians.",
        "zh": "求 arcsin(\\(\\sin{\\left(\\frac{\\pi}{14} \\right)}\\)) 的主值（弧度）。"
      },
      "options": [
        {
          "en": "\\(\\frac{15 \\pi}{14}\\)",
          "zh": "\\(\\frac{15 \\pi}{14}\\)"
        },
        {
          "en": "\\(\\frac{\\pi}{14}\\)",
          "zh": "\\(\\frac{\\pi}{14}\\)"
        },
        {
          "en": "\\(- \\frac{\\pi}{14}\\)",
          "zh": "\\(- \\frac{\\pi}{14}\\)"
        },
        {
          "en": "\\(\\frac{13 \\pi}{14}\\)",
          "zh": "\\(\\frac{13 \\pi}{14}\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The angle \\(\\frac{\\pi}{14}\\) lies inside the principal interval and has the given sine.",
        "zh": "角 \\(\\frac{\\pi}{14}\\) 在主值区间内且正弦符合条件。"
      }
    },
    {
      "id": "practice-exam-q31",
      "question": {
        "en": "Solve sin x = \\(\\frac{\\sqrt{2}}{2}\\) for 0≤x<2π.",
        "zh": "解 sin x = \\(\\frac{\\sqrt{2}}{2}\\)，其中 0≤x<2π。"
      },
      "options": [
        {
          "en": "\\(\\left( \\frac{3 \\pi}{4}, \\  \\frac{5 \\pi}{4}\\right)\\)",
          "zh": "\\(\\left( \\frac{3 \\pi}{4}, \\  \\frac{5 \\pi}{4}\\right)\\)"
        },
        {
          "en": "\\(\\left( \\frac{\\pi}{4}, \\  \\frac{7 \\pi}{4}\\right)\\)",
          "zh": "\\(\\left( \\frac{\\pi}{4}, \\  \\frac{7 \\pi}{4}\\right)\\)"
        },
        {
          "en": "\\(\\left( \\frac{\\pi}{4}, \\  \\frac{3 \\pi}{4}\\right)\\)",
          "zh": "\\(\\left( \\frac{\\pi}{4}, \\  \\frac{3 \\pi}{4}\\right)\\)"
        },
        {
          "en": "\\(\\left( - \\frac{\\pi}{4}, \\  \\frac{5 \\pi}{4}\\right)\\)",
          "zh": "\\(\\left( - \\frac{\\pi}{4}, \\  \\frac{5 \\pi}{4}\\right)\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Sine is positive in quadrants I and II. The reference angle is \\(\\frac{\\pi}{4}\\), giving \\(\\left( \\frac{\\pi}{4}, \\  \\frac{3 \\pi}{4}\\right)\\).",
        "zh": "正弦在第一、二象限为正，参考角 \\(\\frac{\\pi}{4}\\)，故解为 \\(\\left( \\frac{\\pi}{4}, \\  \\frac{3 \\pi}{4}\\right)\\)。"
      }
    },
    {
      "id": "practice-exam-q32",
      "question": {
        "en": "For acute θ, sin θ = \\(\\frac{11}{21}\\). Find cos θ.",
        "zh": "锐角 θ 满足 sin θ = \\(\\frac{11}{21}\\)，求 cos θ。"
      },
      "options": [
        {
          "en": "\\(\\frac{10}{21}\\)",
          "zh": "\\(\\frac{10}{21}\\)"
        },
        {
          "en": "\\(\\frac{320}{441}\\)",
          "zh": "\\(\\frac{320}{441}\\)"
        },
        {
          "en": "\\(- \\frac{8 \\sqrt{5}}{21}\\)",
          "zh": "\\(- \\frac{8 \\sqrt{5}}{21}\\)"
        },
        {
          "en": "\\(\\frac{8 \\sqrt{5}}{21}\\)",
          "zh": "\\(\\frac{8 \\sqrt{5}}{21}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Use cos²θ=1−sin²θ; choose the positive root for an acute angle: \\(\\frac{8 \\sqrt{5}}{21}\\).",
        "zh": "由 cos²θ=1−sin²θ，锐角取正根得 \\(\\frac{8 \\sqrt{5}}{21}\\)。"
      }
    },
    {
      "id": "practice-exam-q33",
      "question": {
        "en": "Solve \\(16\\) sin²x − sin x = 0 for 0≤x≤π.",
        "zh": "解 \\(16\\) sin²x − sin x = 0，0≤x≤π。"
      },
      "options": [
        {
          "en": "\\(\\left( 0, \\  \\operatorname{asin}{\\left(\\frac{1}{16} \\right)}, \\  \\pi - \\operatorname{asin}{\\left(\\frac{1}{16} \\right)}, \\  \\pi\\right)\\)",
          "zh": "\\(\\left( 0, \\  \\operatorname{asin}{\\left(\\frac{1}{16} \\right)}, \\  \\pi - \\operatorname{asin}{\\left(\\frac{1}{16} \\right)}, \\  \\pi\\right)\\)"
        },
        {
          "en": "\\(\\left( 0, \\  \\operatorname{asin}{\\left(\\frac{1}{16} \\right)}, \\  \\pi\\right)\\)",
          "zh": "\\(\\left( 0, \\  \\operatorname{asin}{\\left(\\frac{1}{16} \\right)}, \\  \\pi\\right)\\)"
        },
        {
          "en": "\\(\\left( \\operatorname{asin}{\\left(\\frac{1}{16} \\right)}, \\  \\pi - \\operatorname{asin}{\\left(\\frac{1}{16} \\right)}\\right)\\)",
          "zh": "\\(\\left( \\operatorname{asin}{\\left(\\frac{1}{16} \\right)}, \\  \\pi - \\operatorname{asin}{\\left(\\frac{1}{16} \\right)}\\right)\\)"
        },
        {
          "en": "\\(\\left( 0, \\  \\pi\\right)\\)",
          "zh": "\\(\\left( 0, \\  \\pi\\right)\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Factor as sin x (\\(16\\) sin x−1)=0. sin x=0 gives 0 and π; sin x=\\(\\frac{1}{16}\\) gives the two interior solutions.",
        "zh": "分解为 sin x (\\(16\\) sin x−1)=0。sin x=0 给出 0、π；sin x=\\(\\frac{1}{16}\\) 给出两个内部解。"
      }
    },
    {
      "id": "practice-exam-q34",
      "question": {
        "en": "Find the coefficient of x² in (1+\\(8\\)x)^\\(7\\).",
        "zh": "求 (1+\\(8\\)x)^\\(7\\) 展开式中 x² 的系数。"
      },
      "options": [
        {
          "en": "\\(168\\)",
          "zh": "\\(168\\)"
        },
        {
          "en": "\\(21\\)",
          "zh": "\\(21\\)"
        },
        {
          "en": "\\(1344\\)",
          "zh": "\\(1344\\)"
        },
        {
          "en": "\\(448\\)",
          "zh": "\\(448\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The r=2 term is C(\\(7\\),2) (\\(8\\)x)²; its coefficient is \\(1344\\).",
        "zh": "r=2 项为 C(\\(7\\),2) (\\(8\\)x)²，系数为 \\(1344\\)。"
      }
    },
    {
      "id": "practice-exam-q35",
      "question": {
        "en": "Evaluate C(\\(15\\),2).",
        "zh": "计算组合数 C(\\(15\\),2)。"
      },
      "options": [
        {
          "en": "\\(210\\)",
          "zh": "\\(210\\)"
        },
        {
          "en": "\\(105\\)",
          "zh": "\\(105\\)"
        },
        {
          "en": "\\(455\\)",
          "zh": "\\(455\\)"
        },
        {
          "en": "\\(15\\)",
          "zh": "\\(15\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Use n(n−1)/2 with n=\\(15\\), obtaining \\(105\\).",
        "zh": "将 n=\\(15\\) 代入 n(n−1)/2，得到 \\(105\\)."
      }
    },
    {
      "id": "practice-exam-q36",
      "question": {
        "en": "Find the sum of the first \\(7\\) terms of an AP with first term \\(9\\) and difference 3.",
        "zh": "等差数列首项 \\(9\\)，公差 3，求前 \\(7\\) 项和。"
      },
      "options": [
        {
          "en": "\\(189\\)",
          "zh": "\\(189\\)"
        },
        {
          "en": "\\(126\\)",
          "zh": "\\(126\\)"
        },
        {
          "en": "\\(\\frac{273}{2}\\)",
          "zh": "\\(\\frac{273}{2}\\)"
        },
        {
          "en": "\\(27\\)",
          "zh": "\\(27\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The last term is \\(27\\). Multiply the average of first and last by \\(7\\): \\(126\\).",
        "zh": "末项 \\(27\\)，首末项平均数乘项数 \\(7\\)，得 \\(126\\)。"
      }
    },
    {
      "id": "practice-exam-q37",
      "question": {
        "en": "Find the first \\(4\\) terms’ sum of a GP with first term \\(9\\) and ratio 2.",
        "zh": "等比数列首项 \\(9\\)，公比 2，求前 \\(4\\) 项和。"
      },
      "options": [
        {
          "en": "\\(72\\)",
          "zh": "\\(72\\)"
        },
        {
          "en": "\\(63\\)",
          "zh": "\\(63\\)"
        },
        {
          "en": "\\(135\\)",
          "zh": "\\(135\\)"
        },
        {
          "en": "\\(153\\)",
          "zh": "\\(153\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Use S_n=a(2ⁿ−1), with n=\\(4\\): \\(135\\).",
        "zh": "用 S_n=a(2ⁿ−1)，n=\\(4\\)，得到 \\(135\\)。"
      }
    },
    {
      "id": "practice-exam-q38",
      "question": {
        "en": "Find the infinite sum with first term \\(11\\) and ratio \\(\\frac{1}{3}\\).",
        "zh": "求首项 \\(11\\)、公比 \\(\\frac{1}{3}\\) 的无穷等比级数和。"
      },
      "options": [
        {
          "en": "\\(33\\)",
          "zh": "\\(33\\)"
        },
        {
          "en": "\\(\\frac{11}{3}\\)",
          "zh": "\\(\\frac{11}{3}\\)"
        },
        {
          "en": "\\(\\frac{33}{4}\\)",
          "zh": "\\(\\frac{33}{4}\\)"
        },
        {
          "en": "\\(\\frac{33}{2}\\)",
          "zh": "\\(\\frac{33}{2}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Since |r|<1, divide \\(11\\) by 1−\\(\\frac{1}{3}\\) to obtain \\(\\frac{33}{2}\\).",
        "zh": "因 |r|<1，将 \\(11\\) 除以 1−\\(\\frac{1}{3}\\) 得 \\(\\frac{33}{2}\\)。"
      }
    },
    {
      "id": "practice-exam-q39",
      "question": {
        "en": "An AP has u₂=\\(27\\) and u₅=\\(72\\). Find its common difference.",
        "zh": "等差数列 u₂=\\(27\\)、u₅=\\(72\\)，求公差。"
      },
      "options": [
        {
          "en": "\\(15\\)",
          "zh": "\\(15\\)"
        },
        {
          "en": "\\(5\\)",
          "zh": "\\(5\\)"
        },
        {
          "en": "\\(27\\)",
          "zh": "\\(27\\)"
        },
        {
          "en": "\\(45\\)",
          "zh": "\\(45\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Subtract the second term from the fifth; 3d=\\(45\\), hence d=\\(15\\).",
        "zh": "第五项减第二项得到 3d=\\(45\\)，故 d=\\(15\\)。"
      }
    },
    {
      "id": "practice-exam-q40",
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
      "id": "practice-exam-q41",
      "question": {
        "en": "Differentiate \\(\\left(10 x + 6\\right)^{3}\\).",
        "zh": "求 \\(\\left(10 x + 6\\right)^{3}\\) 的导数。"
      },
      "options": [
        {
          "en": "\\(30 \\left(10 x + 6\\right)^{2}\\)",
          "zh": "\\(30 \\left(10 x + 6\\right)^{2}\\)"
        },
        {
          "en": "\\(30 \\left(10 x + 6\\right)^{3}\\)",
          "zh": "\\(30 \\left(10 x + 6\\right)^{3}\\)"
        },
        {
          "en": "\\(3 \\left(10 x + 6\\right)^{2}\\)",
          "zh": "\\(3 \\left(10 x + 6\\right)^{2}\\)"
        },
        {
          "en": "\\(10 \\left(10 x + 6\\right)^{2}\\)",
          "zh": "\\(10 \\left(10 x + 6\\right)^{2}\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Let u=\\(10 x + 6\\), so du/dx=\\(10\\). Multiply 3u² by \\(10\\) to obtain \\(30 \\left(10 x + 6\\right)^{2}\\).",
        "zh": "令 u=\\(10 x + 6\\)，du/dx=\\(10\\)，将 3u² 乘 \\(10\\) 得 \\(30 \\left(10 x + 6\\right)^{2}\\)。"
      }
    },
    {
      "id": "practice-exam-q42",
      "question": {
        "en": "Find the normal gradient to y=\\(x^{2} + 16\\) at x=\\(7\\).",
        "zh": "求 y=\\(x^{2} + 16\\) 在 x=\\(7\\) 处的法线斜率。"
      },
      "options": [
        {
          "en": "\\(14\\)",
          "zh": "\\(14\\)"
        },
        {
          "en": "\\(- \\frac{1}{14}\\)",
          "zh": "\\(- \\frac{1}{14}\\)"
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
      "correct": 1,
      "explanation": {
        "en": "The tangent gradient is 2x=\\(14\\). Take its negative reciprocal: \\(- \\frac{1}{14}\\).",
        "zh": "切线斜率为 2x=\\(14\\)，取负倒数得 \\(- \\frac{1}{14}\\)。"
      }
    },
    {
      "id": "practice-exam-q43",
      "question": {
        "en": "Find the second derivative of \\(14 x^{4} + 13 x^{2}\\).",
        "zh": "求 \\(14 x^{4} + 13 x^{2}\\) 的二阶导数。"
      },
      "options": [
        {
          "en": "\\(56 x^{3} + 26 x\\)",
          "zh": "\\(56 x^{3} + 26 x\\)"
        },
        {
          "en": "\\(168 x^{2} + 13\\)",
          "zh": "\\(168 x^{2} + 13\\)"
        },
        {
          "en": "\\(168 x^{2} + 26\\)",
          "zh": "\\(168 x^{2} + 26\\)"
        },
        {
          "en": "\\(168 x^{2}\\)",
          "zh": "\\(168 x^{2}\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "First derivative: \\(56 x^{3} + 26 x\\). Differentiate again: \\(168 x^{2} + 26\\).",
        "zh": "一阶导数 \\(56 x^{3} + 26 x\\)，再次求导得 \\(168 x^{2} + 26\\)。"
      }
    },
    {
      "id": "practice-exam-q44",
      "question": {
        "en": "For which x is f(x)=\\(x^{2} - 30 x + 9\\) strictly decreasing with f′(x)<0?",
        "zh": "f(x)=\\(x^{2} - 30 x + 9\\) 在何范围满足 f′(x)<0？"
      },
      "options": [
        {
          "en": "\\(\\left(-15, 15\\right)\\)",
          "zh": "\\(\\left(-15, 15\\right)\\)"
        },
        {
          "en": "\\(\\left(-\\infty, 15\\right)\\)",
          "zh": "\\(\\left(-\\infty, 15\\right)\\)"
        },
        {
          "en": "\\(\\left(-\\infty, -15\\right)\\)",
          "zh": "\\(\\left(-\\infty, -15\\right)\\)"
        },
        {
          "en": "\\(\\left(15, \\infty\\right)\\)",
          "zh": "\\(\\left(15, \\infty\\right)\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Differentiate: f′(x)=\\(2 x - 30\\). Solve f′(x)<0 to obtain x<\\(15\\).",
        "zh": "求导 f′(x)=\\(2 x - 30\\)，解 f′(x)<0 得 x<\\(15\\)。"
      }
    },
    {
      "id": "practice-exam-q45",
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
          "en": "\\(\\left( 8, \\  12\\right)\\)",
          "zh": "\\(\\left( 8, \\  12\\right)\\)"
        },
        {
          "en": "\\(\\left( 12, \\  8\\right)\\)",
          "zh": "\\(\\left( 12, \\  8\\right)\\)"
        },
        {
          "en": "\\(\\left( 12, \\  -8\\right)\\)",
          "zh": "\\(\\left( 12, \\  -8\\right)\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Set y′=\\(2 x - 24\\)=0, so x=\\(12\\). Substitution gives y=\\(8\\); y″=2>0, a minimum.",
        "zh": "令 y′=\\(2 x - 24\\)=0，得 x=\\(12\\)，代入得 y=\\(8\\)；y″=2>0，为极小点。"
      }
    },
    {
      "id": "practice-exam-q46",
      "question": {
        "en": "A rectangle has perimeter \\(12\\) cm. What is its maximum area in cm²?",
        "zh": "矩形周长 \\(12\\) cm，求最大面积（cm²）。"
      },
      "options": [
        {
          "en": "\\(6\\)",
          "zh": "\\(6\\)"
        },
        {
          "en": "\\(18\\)",
          "zh": "\\(18\\)"
        },
        {
          "en": "\\(9\\)",
          "zh": "\\(9\\)"
        },
        {
          "en": "\\(36\\)",
          "zh": "\\(36\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Let sides be x and \\(6\\)−x. Area is \\(x \\left(6 - x\\right)\\). A′=0 at x=\\(3\\), and the endpoints give zero area, so maximum is \\(9\\).",
        "zh": "设两边为 x 与 \\(6\\)−x，面积 \\(x \\left(6 - x\\right)\\)。A′=0 得 x=\\(3\\)，端点面积为零，故最大面积 \\(9\\)。"
      }
    },
    {
      "id": "practice-exam-q47",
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
      "id": "practice-exam-q48",
      "question": {
        "en": "A circular disc has radius \\(6\\) cm and radius increasing at \\(15\\) cm/s. Find its instantaneous area growth rate.",
        "zh": "圆盘半径为 \\(6\\) cm，半径增长速率为 \\(15\\) cm/s，求瞬时面积增长率（cm²/s）。"
      },
      "options": [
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
        },
        {
          "en": "\\(180 \\pi\\)",
          "zh": "\\(180 \\pi\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "A=πr², so dA/dt=2πr dr/dt. Substitute r=\\(6\\), dr/dt=\\(15\\) to get \\(180 \\pi\\).",
        "zh": "A=πr²，故 dA/dt=2πr dr/dt。代入 r=\\(6\\)、dr/dt=\\(15\\) 得 \\(180 \\pi\\)。"
      }
    },
    {
      "id": "practice-exam-q49",
      "question": {
        "en": "Find the antiderivative of \\(15 x^{2} + 14\\), excluding the arbitrary constant.",
        "zh": "求 \\(15 x^{2} + 14\\) 的一个原函数（不写任意常数）。"
      },
      "options": [
        {
          "en": "\\(5 x^{3} + 14 x\\)",
          "zh": "\\(5 x^{3} + 14 x\\)"
        },
        {
          "en": "\\(15 x^{3} + 14 x\\)",
          "zh": "\\(15 x^{3} + 14 x\\)"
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
      "correct": 0,
      "explanation": {
        "en": "Integrate term by term: \\(5 x^{3} + 14 x\\) + C. Differentiate to check.",
        "zh": "逐项积分得 \\(5 x^{3} + 14 x\\) + C，求导可验证。"
      }
    },
    {
      "id": "practice-exam-q50",
      "question": {
        "en": "Given dy/dx=\\(14 x\\) and y=\\(2\\) when x=1, find y.",
        "zh": "已知 dy/dx=\\(14 x\\) 且 x=1 时 y=\\(2\\)，求 y。"
      },
      "options": [
        {
          "en": "\\(7 x^{2} + 5\\)",
          "zh": "\\(7 x^{2} + 5\\)"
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
          "en": "\\(7 x^{2} + 2\\)",
          "zh": "\\(7 x^{2} + 2\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Integrate: y=\\(7 x^{2}\\)+C. At x=1, \\(2\\)=\\(7\\)+C, so C=\\(-5\\).",
        "zh": "积分得 y=\\(7 x^{2}\\)+C，代入 x=1、y=\\(2\\) 得 C=\\(-5\\)。"
      }
    },
    {
      "id": "practice-exam-q51",
      "question": {
        "en": "Integrate \\(\\left(8 x + 10\\right)^{2}\\), ignoring the integration constant.",
        "zh": "求 \\(\\left(8 x + 10\\right)^{2}\\) 的不定积分（不写积分常数）。"
      },
      "options": [
        {
          "en": "\\(\\frac{\\left(8 x + 10\\right)^{3}}{24}\\)",
          "zh": "\\(\\frac{\\left(8 x + 10\\right)^{3}}{24}\\)"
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
          "en": "\\(\\frac{\\left(8 x + 10\\right)^{3}}{3}\\)",
          "zh": "\\(\\frac{\\left(8 x + 10\\right)^{3}}{3}\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Increase exponent to 3 and divide by 3 times the inner gradient \\(8\\): \\(\\frac{\\left(8 x + 10\\right)^{3}}{24}\\).",
        "zh": "指数增至 3，再除以 3 与内层斜率 \\(8\\) 的乘积，得 \\(\\frac{\\left(8 x + 10\\right)^{3}}{24}\\)。"
      }
    },
    {
      "id": "practice-exam-q52",
      "question": {
        "en": "For x>0, integrate \\(12 \\sqrt{x} + \\frac{10}{x^{2}}\\), ignoring C.",
        "zh": "在 x>0 时求 \\(12 \\sqrt{x} + \\frac{10}{x^{2}}\\) 的不定积分（不写 C）。"
      },
      "options": [
        {
          "en": "\\(12 x^{\\frac{3}{2}} - \\frac{10}{x}\\)",
          "zh": "\\(12 x^{\\frac{3}{2}} - \\frac{10}{x}\\)"
        },
        {
          "en": "\\(8 x^{\\frac{3}{2}} + \\frac{10}{x}\\)",
          "zh": "\\(8 x^{\\frac{3}{2}} + \\frac{10}{x}\\)"
        },
        {
          "en": "\\(8 x^{\\frac{3}{2}} - \\frac{10}{x}\\)",
          "zh": "\\(8 x^{\\frac{3}{2}} - \\frac{10}{x}\\)"
        },
        {
          "en": "\\(12 \\sqrt{x} - \\frac{10}{x}\\)",
          "zh": "\\(12 \\sqrt{x} - \\frac{10}{x}\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Rewrite as ax^(1/2)+bx^(−2). Increase each exponent by one and divide by the new exponent: \\(8 x^{\\frac{3}{2}} - \\frac{10}{x}\\).",
        "zh": "改写为 ax^(1/2)+bx^(−2)，逐项指数加一并除以新指数，得 \\(8 x^{\\frac{3}{2}} - \\frac{10}{x}\\)。"
      }
    },
    {
      "id": "practice-exam-q53",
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
          "en": "\\(88\\)",
          "zh": "\\(88\\)"
        },
        {
          "en": "\\(102\\)",
          "zh": "\\(102\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "An antiderivative is \\(10 x^{2} + 4 x\\). Its values at 3 and 1 are \\(102\\) and \\(14\\); subtract to get \\(88\\).",
        "zh": "原函数 \\(10 x^{2} + 4 x\\)，在 3 和 1 处分别为 \\(102\\)、\\(14\\)，相减得 \\(88\\)。"
      }
    },
    {
      "id": "practice-exam-q54",
      "question": {
        "en": "Find the area between y=\\(14 x + 12\\), the x-axis, x=0 and x=2.",
        "zh": "求 y=\\(14 x + 12\\)、x 轴、x=0 与 x=2 围成的面积。"
      },
      "options": [
        {
          "en": "\\(40\\)",
          "zh": "\\(40\\)"
        },
        {
          "en": "\\(52\\)",
          "zh": "\\(52\\)"
        },
        {
          "en": "\\(80\\)",
          "zh": "\\(80\\)"
        },
        {
          "en": "\\(38\\)",
          "zh": "\\(38\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The line is positive on [0,2]. Integrate \\(14 x + 12\\) from 0 to 2: \\(7 x^{2} + 12 x\\) evaluated at the endpoints gives \\(52\\).",
        "zh": "直线在 [0,2] 上方，积分 \\(14 x + 12\\)，原函数 \\(7 x^{2} + 12 x\\) 上下限相减得 \\(52\\)。"
      }
    },
    {
      "id": "practice-exam-q55",
      "question": {
        "en": "Find the bounded area between y=\\(12 x\\) and y=x².",
        "zh": "求 y=\\(12 x\\) 与 y=x² 所围面积。"
      },
      "options": [
        {
          "en": "\\(288\\)",
          "zh": "\\(288\\)"
        },
        {
          "en": "\\(24\\)",
          "zh": "\\(24\\)"
        },
        {
          "en": "\\(576\\)",
          "zh": "\\(576\\)"
        },
        {
          "en": "\\(864\\)",
          "zh": "\\(864\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Intersections are x=0 and x=\\(12\\). The line is higher between them. Integrate \\(- x^{2} + 12 x\\): \\(- \\frac{x^{3}}{3} + 6 x^{2}\\), giving \\(288\\).",
        "zh": "交点横坐标 0、\\(12\\)，区间内直线在上。积分 \\(- x^{2} + 12 x\\)，原函数 \\(- \\frac{x^{3}}{3} + 6 x^{2}\\)，得 \\(288\\)。"
      }
    },
    {
      "id": "practice-exam-q56",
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
          "en": "\\(- \\frac{7}{8}\\)",
          "zh": "\\(- \\frac{7}{8}\\)"
        },
        {
          "en": "\\(\\frac{7}{8}\\)",
          "zh": "\\(\\frac{7}{8}\\)"
        },
        {
          "en": "\\(\\frac{7}{64}\\)",
          "zh": "\\(\\frac{7}{64}\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Integrate to −a/x. From \\(8\\) to B the value is \\(\\frac{7}{8}\\)−\\(7\\)/B; as B tends to infinity the second term vanishes.",
        "zh": "原函数为 −a/x。从 \\(8\\) 到 B 积分为 \\(\\frac{7}{8}\\)−\\(7\\)/B，令 B 趋于无穷，第二项趋零。"
      }
    },
    {
      "id": "practice-exam-q57",
      "question": {
        "en": "The region under y=\\(9 x\\) from x=0 to x=\\(10\\) rotates about the x-axis. Find the volume.",
        "zh": "y=\\(9 x\\) 在 x=0 至 x=\\(10\\) 下方区域绕 x 轴旋转，求体积。"
      },
      "options": [
        {
          "en": "\\(4050 \\pi\\)",
          "zh": "\\(4050 \\pi\\)"
        },
        {
          "en": "\\(27000 \\pi\\)",
          "zh": "\\(27000 \\pi\\)"
        },
        {
          "en": "\\(54000 \\pi\\)",
          "zh": "\\(54000 \\pi\\)"
        },
        {
          "en": "\\(450 \\pi\\)",
          "zh": "\\(450 \\pi\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Each cross-section has area πa²x². Integrate from 0 to \\(10\\): \\(27000 \\pi\\).",
        "zh": "圆截面积为 πa²x²，在 0 至 \\(10\\) 上积分得 \\(27000 \\pi\\)。"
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
        "en": "Math1234567 original short-answer practice · practice-exam-P01 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · practice-exam-P01 · 非 Cambridge 真题"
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
        "en": "Math1234567 original short-answer practice · practice-exam-P02 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · practice-exam-P02 · 非 Cambridge 真题"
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
        "en": "Math1234567 original short-answer practice · practice-exam-P03 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · practice-exam-P03 · 非 Cambridge 真题"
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
        "en": "Math1234567 original short-answer practice · practice-exam-P04 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · practice-exam-P04 · 非 Cambridge 真题"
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
        "en": "Math1234567 original short-answer practice · practice-exam-P05 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · practice-exam-P05 · 非 Cambridge 真题"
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
        "en": "Math1234567 original short-answer practice · practice-exam-P06 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · practice-exam-P06 · 非 Cambridge 真题"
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
        "en": "Math1234567 original short-answer practice · practice-exam-P07 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · practice-exam-P07 · 非 Cambridge 真题"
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
        "en": "Math1234567 original short-answer practice · practice-exam-P08 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · practice-exam-P08 · 非 Cambridge 真题"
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
        "en": "Math1234567 original short-answer practice · practice-exam-P09 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · practice-exam-P09 · 非 Cambridge 真题"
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
        "en": "Math1234567 original short-answer practice · practice-exam-P10 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · practice-exam-P10 · 非 Cambridge 真题"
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
    },
    {
      "title": {
        "en": "Length of an arc · 11",
        "zh": "弧长 · 11"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · practice-exam-P11 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · practice-exam-P11 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>A circle of radius \\(8\\) has central angle \\(\\frac{2}{3}\\) radians. Find the arc length.</p><p><small>Show your working.</small></p>",
        "zh": "<p>圆的半径为 \\(8\\)，圆心角为 \\(\\frac{2}{3}\\) 弧度，求弧长。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Apply s=rθ: \\(8\\) × \\(\\frac{2}{3}\\) = \\(\\frac{16}{3}\\).</p><p><b>Answer: \\(\\frac{16}{3}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>代入 s=rθ：\\(8\\) × \\(\\frac{2}{3}\\) = \\(\\frac{16}{3}\\)。</p><p><b>答案：\\(\\frac{16}{3}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "The general definition of an angle · 12",
        "zh": "角的推广 · 12"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · practice-exam-P12 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · practice-exam-P12 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the angle in [0°,360°) coterminal with \\(2040\\)°.</p><p><small>Show your working.</small></p>",
        "zh": "<p>求与 \\(2040\\)° 同终边且在 [0°,360°) 内的角。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Subtract \\(1800\\)°, a whole number of revolutions, leaving \\(240\\)°.</p><p><b>Answer: \\(240\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>减去整周角 \\(1800\\)°，得 \\(240\\)°。</p><p><b>答案：\\(240\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Graphs of trigonometric functions · 13",
        "zh": "三角函数图像 · 13"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · practice-exam-P13 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · practice-exam-P13 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the period in radians of y=\\(8 \\sin{\\left(12 x \\right)}\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 y=\\(8 \\sin{\\left(12 x \\right)}\\) 的周期（弧度）。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Divide the sine parent period 2π by \\(12\\): \\(\\frac{\\pi}{6}\\).</p><p><b>Answer: \\(\\frac{\\pi}{6}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>正弦基本周期 2π 除以 \\(12\\)，得 \\(\\frac{\\pi}{6}\\)。</p><p><b>答案：\\(\\frac{\\pi}{6}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Trigonometric equations · 14",
        "zh": "三角方程 · 14"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · practice-exam-P14 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · practice-exam-P14 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Solve sin x = \\(\\sqrt{\\frac{1}{2} - \\frac{\\sqrt{2}}{4}}\\) for 0≤x&lt;2π.</p><p><small>Show your working.</small></p>",
        "zh": "<p>解 sin x = \\(\\sqrt{\\frac{1}{2} - \\frac{\\sqrt{2}}{4}}\\)，其中 0≤x&lt;2π。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Sine is positive in quadrants I and II. The reference angle is \\(\\frac{\\pi}{8}\\), giving \\(\\left( \\frac{\\pi}{8}, \\  \\frac{7 \\pi}{8}\\right)\\).</p><p><b>Answer: \\(\\left( \\frac{\\pi}{8}, \\  \\frac{7 \\pi}{8}\\right)\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>正弦在第一、二象限为正，参考角 \\(\\frac{\\pi}{8}\\)，故解为 \\(\\left( \\frac{\\pi}{8}, \\  \\frac{7 \\pi}{8}\\right)\\)。</p><p><b>答案：\\(\\left( \\frac{\\pi}{8}, \\  \\frac{7 \\pi}{8}\\right)\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Binomial expansion of (a + b)^n · 15",
        "zh": "二项式展开 · 15"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · practice-exam-P15 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · practice-exam-P15 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the coefficient of x² in (1+\\(16\\)x)^\\(5\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 (1+\\(16\\)x)^\\(5\\) 展开式中 x² 的系数。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>The r=2 term is C(\\(5\\),2) (\\(16\\)x)²; its coefficient is \\(2560\\).</p><p><b>Answer: \\(2560\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>r=2 项为 C(\\(5\\),2) (\\(16\\)x)²，系数为 \\(2560\\)。</p><p><b>答案：\\(2560\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Arithmetic progressions · 16",
        "zh": "等差数列 · 16"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · practice-exam-P16 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · practice-exam-P16 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the sum of the first \\(9\\) terms of an AP with first term \\(11\\) and difference 3.</p><p><small>Show your working.</small></p>",
        "zh": "<p>等差数列首项 \\(11\\)，公差 3，求前 \\(9\\) 项和。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>The last term is \\(35\\). Multiply the average of first and last by \\(9\\): \\(207\\).</p><p><b>Answer: \\(207\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>末项 \\(35\\)，首末项平均数乘项数 \\(9\\)，得 \\(207\\)。</p><p><b>答案：\\(207\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Infinite geometric series · 17",
        "zh": "无穷等比级数 · 17"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · practice-exam-P17 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · practice-exam-P17 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the infinite sum with first term \\(13\\) and ratio \\(\\frac{1}{11}\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>求首项 \\(13\\)、公比 \\(\\frac{1}{11}\\) 的无穷等比级数和。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Since |r|&lt;1, divide \\(13\\) by 1−\\(\\frac{1}{11}\\) to obtain \\(\\frac{143}{10}\\).</p><p><b>Answer: \\(\\frac{143}{10}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>因 |r|&lt;1，将 \\(13\\) 除以 1−\\(\\frac{1}{11}\\) 得 \\(\\frac{143}{10}\\)。</p><p><b>答案：\\(\\frac{143}{10}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "The chain rule · 18",
        "zh": "链式法则 · 18"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · practice-exam-P18 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · practice-exam-P18 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Differentiate \\(\\left(11 x + 16\\right)^{3}\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 \\(\\left(11 x + 16\\right)^{3}\\) 的导数。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Let u=\\(11 x + 16\\), so du/dx=\\(11\\). Multiply 3u² by \\(11\\) to obtain \\(33 \\left(11 x + 16\\right)^{2}\\).</p><p><b>Answer: \\(33 \\left(11 x + 16\\right)^{2}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>令 u=\\(11 x + 16\\)，du/dx=\\(11\\)，将 3u² 乘 \\(11\\) 得 \\(33 \\left(11 x + 16\\right)^{2}\\)。</p><p><b>答案：\\(33 \\left(11 x + 16\\right)^{2}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Second derivatives · 19",
        "zh": "二阶导数 · 19"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · practice-exam-P19 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · practice-exam-P19 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the second derivative of \\(12 x^{4} + 6 x^{2}\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 \\(12 x^{4} + 6 x^{2}\\) 的二阶导数。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>First derivative: \\(48 x^{3} + 12 x\\). Differentiate again: \\(144 x^{2} + 12\\).</p><p><b>Answer: \\(144 x^{2} + 12\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>一阶导数 \\(48 x^{3} + 12 x\\)，再次求导得 \\(144 x^{2} + 12\\)。</p><p><b>答案：\\(144 x^{2} + 12\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Stationary points · 20",
        "zh": "驻点 · 20"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · practice-exam-P20 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · practice-exam-P20 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the stationary point of y=\\(x^{2} - 10 x + 32\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 y=\\(x^{2} - 10 x + 32\\) 的驻点坐标。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Set y′=\\(2 x - 10\\)=0, so x=\\(5\\). Substitution gives y=\\(7\\); y″=2&gt;0, a minimum.</p><p><b>Answer: \\(\\left( 5, \\  7\\right)\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>令 y′=\\(2 x - 10\\)=0，得 x=\\(5\\)，代入得 y=\\(7\\)；y″=2&gt;0，为极小点。</p><p><b>答案：\\(\\left( 5, \\  7\\right)\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Practical applications of connected rates of change · 21",
        "zh": "相关变化率的实际应用 · 21"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · practice-exam-P21 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · practice-exam-P21 · 非 Cambridge 真题"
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
        "en": "Finding the constant of integration · 22",
        "zh": "求积分常数 · 22"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · practice-exam-P22 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · practice-exam-P22 · 非 Cambridge 真题"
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
        "en": "Further indefinite integration · 23",
        "zh": "不定积分进阶 · 23"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · practice-exam-P23 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · practice-exam-P23 · 非 Cambridge 真题"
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
        "en": "Area bounded by a curve and a line or by two curves · 24",
        "zh": "两曲线之间的面积 · 24"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · practice-exam-P24 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · practice-exam-P24 · 非 Cambridge 真题"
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
        "en": "Volumes of revolution · 25",
        "zh": "旋转体体积 · 25"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · practice-exam-P25 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · practice-exam-P25 · 非 Cambridge 真题"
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
