window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["cross-review-4"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c08-t04); NOT this FP2 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c08-t04）视频，并非本节 FP2 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Cross-topic review exercise 4 · Explore 1",
        "zh": "跨章节综合复习 4 · 探究 1"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Eight scenarios: change parameters, inspect diagrams or graphs, predict and reveal reasoning.",
        "zh": "八组情境：切换参数、观察示意图或图像、预测并揭晓推理。"
      }
    }
  ],
  "notes": {
    "en": "<h2>Cross-topic review exercise 4</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Exponential forms of hyperbolic functions</li><li>Explain, model and solve problems involving Hyperbolic identities</li><li>Explain, model and solve problems involving Inverse hyperbolic functions</li><li>Explain, model and solve problems involving Logarithmic form for inverse hyperbolic functions</li><li>Explain, model and solve problems involving Eigenvalues and eigenvectors</li><li>Explain, model and solve problems involving Matrix algebra</li><li>Explain, model and solve problems involving Diagonalisation</li><li>Explain, model and solve problems involving Systems of equations</li><li>Explain, model and solve problems involving Implicit functions</li><li>Explain, model and solve problems involving Parametric equations</li><li>Explain, model and solve problems involving Hyperbolic and inverse functions</li><li>Explain, model and solve problems involving Maclaurin series</li><li>Explain, model and solve problems involving Integration techniques</li><li>Explain, model and solve problems involving Reduction formulae</li><li>Explain, model and solve problems involving Arc length and surface areas</li><li>Explain, model and solve problems involving Limits of areas</li><li>Explain, model and solve problems involving de Moivre’s theorem</li><li>Explain, model and solve problems involving Powers of sine and cosine</li><li>Explain, model and solve problems involving The roots of unity</li><li>Explain, model and solve problems involving Complex summations</li><li>Explain, model and solve problems involving First order differential equations</li><li>Explain, model and solve problems involving Second order differential equations: The homogeneous case</li><li>Explain, model and solve problems involving Second order differential equations: The inhomogeneous case</li><li>Explain, model and solve problems involving Substitution methods for differential equations</li></ul><h3>02 · Core concepts and derivation</h3><h4>19.1 Exponential forms of hyperbolic functions</h4><p>Define sinh and cosh by combining e^x and e^(−x). Adding gives e^x and subtracting gives e^(−x). Sinh is odd, cosh even; tanh is their ratio with range (−1,1).</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\sinh x=\\frac{e^x-e^{-x}}2,\\quad\\cosh x=\\frac{e^x+e^{-x}}2,\\quad\\tanh x=\\frac{\\sinh x}{\\cosh x}\\)</div><h4>19.2 Hyperbolic identities</h4><p>Subtract the squares of the exponential definitions to obtain cosh²x−sinh²x=1. Multiply the exponential expressions at two arguments to derive addition formulae. Set both arguments equal for double-angle identities.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\cosh^2x-\\sinh^2x=1,\\quad\\sinh(2x)=2\\sinh x\\cosh x,\\quad\\cosh(2x)=2\\cosh^2x-1\\)</div><h4>19.3 Inverse hyperbolic functions</h4><p>Sinh is strictly increasing on R. Cosh is one-to-one only after restricting x≥0 for its principal inverse. Tanh is strictly increasing from −1 to 1. Inverse graphs are reflections across y=x.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\operatorname{arsinh}:\\mathbb R\\to\\mathbb R,\\quad\\operatorname{arcosh}:[1,\\infty)\\to[0,\\infty),\\quad\\operatorname{artanh}:(-1,1)\\to\\mathbb R\\)</div><h4>19.4 Logarithmic form for inverse hyperbolic functions</h4><p>Set t=e^y&gt;0 in x=sinh y or x=cosh y, solve the quadratic in t, then take logarithms. For tanh, solve for e^(2y). Select the positive t and principal branch.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\operatorname{arsinh}x=\\ln(x+\\sqrt{x^2+1}),\\quad\\operatorname{arcosh}x=\\ln(x+\\sqrt{x^2-1}),\\quad\\operatorname{artanh}x=\\tfrac12\\ln\\frac{1+x}{1-x}\\)</div><h4>20.1 Eigenvalues and eigenvectors</h4><p>An eigenvector is a nonzero vector whose image under A is a scalar multiple of itself. Nonzero solutions of (A−λI)v=0 require determinant zero. For a 2×2 matrix the characteristic polynomial is λ²−tr(A)λ+det(A).</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(A\\mathbf v=\\lambda\\mathbf v,\\quad\\det(A-\\lambda I)=0\\)</div><h4>20.2 Matrix algebra</h4><p>Matrix addition and multiplication obey distributivity and associativity but multiplication is generally not commutative. The inverse reverses product order. The Cayley–Hamilton identity for 2×2 matrices follows from direct multiplication.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\((AB)^{-1}=B^{-1}A^{-1},\\quad A^2-\\operatorname{tr}(A)A+\\det(A)I=0\\)</div><h4>20.3 Diagonalisation</h4><p>If A has a basis of eigenvectors, put them as columns of P and corresponding eigenvalues in D. Then AP=PD, so A=PDP⁻¹ and powers reduce to powers of diagonal entries. Distinct eigenvalues guarantee independent eigenvectors.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(A=PDP^{-1},\\quad A^n=PD^nP^{-1}\\)</div><h4>20.4 Systems of equations</h4><p>Write simultaneous linear equations as Ax=b. If det A≠0, a unique solution is A⁻¹b. Row reduction of [A|b] identifies contradictions or free variables when A is singular.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(A\\mathbf x=\\mathbf b,\\quad \\mathbf x=A^{-1}\\mathbf b\\ (\\det A\\ne0)\\)</div><h4>21.1 Implicit functions</h4><p>Differentiate both sides of F(x,y)=0 treating y as a function of x; every derivative of a y expression requires the chain rule. Solve for y′ where F_y≠0; differentiate again for y″.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(F_x+F_y y\\prime=0,\\quad y\\prime=-\\frac{F_x}{F_y}\\)</div><h4>21.2 Parametric equations</h4><p>For x=x(t), y=y(t), divide the derivatives to obtain dy/dx when dx/dt≠0. Differentiate the slope with respect to t and divide again by dx/dt to obtain the second derivative.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt},\\quad\\frac{d^2y}{dx^2}=\\frac{d}{dt}(dy/dx)\\bigg/\\frac{dx}{dt}\\)</div><h4>21.3 Hyperbolic and inverse functions</h4><p>Differentiate exponential definitions to obtain hyperbolic derivatives. Differentiate y=f⁻¹(x) implicitly to obtain the inverse derivatives, choosing the correct branch and domain.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\((\\sinh x)\\prime=\\cosh x,\\quad (\\tanh x)\\prime=\\operatorname{sech}^2x,\\quad(\\operatorname{arsinh}x)\\prime=(1+x^2)^{-1/2},\\quad(\\operatorname{arcosh}x)\\prime=(x^2-1)^{-1/2},\\quad(\\operatorname{artanh}x)\\prime=(1-x^2)^{-1}\\)</div><h4>21.4 Maclaurin series</h4><p>Maclaurin coefficients are derivatives at zero divided by factorials. Use standard expansions and substitute, multiply or differentiate within their intervals of convergence. Taylor polynomial accuracy depends on x and order.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(f(x)=\\sum_{n=0}^\\infty\\frac{f^{(n)}(0)}{n!}x^n,\\quad e^x=1+x+\\frac{x^2}{2!}+\\cdots,\\quad \\ln(1+x)=x-\\frac{x^2}{2}+\\cdots\\)</div><h4>22.1 Integration techniques</h4><p>Choose substitution when an integrand contains an inner function and its derivative; use integration by parts for suitable products. Recognise inverse hyperbolic forms and complete the square before choosing substitutions.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\int u\\,dv=uv-\\int v\\,du,\\quad\\int\\frac{dx}{\\sqrt{x^2+a^2}}=\\operatorname{arsinh}(x/a)+C\\ (a&gt;0)\\)</div><h4>22.2 Reduction formulae</h4><p>A reduction formula expresses an integral with index n in terms of a smaller index, often obtained by integration by parts. Base cases and boundary terms complete the recurrence. For I_n=∫₀^(π/2)sinⁿx dx, integration by parts gives I_n=(n−1)I_(n−2)/n.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(I_n=\\frac{n-1}{n}I_{n-2},\\quad I_0=\\frac\\pi2,\\ I_1=1\\quad(n\\ge2)\\)</div><h4>22.3 Arc length and surface areas</h4><p>Arc length is the integral of the speed of a parametrised curve; for y=f(x), ds=√(1+y′²)dx. Rotating a curve about an axis gives surface element 2πr ds, where r is perpendicular distance to the axis.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(L=\\int_a^b\\sqrt{1+(y\\prime)^2}\\,dx,\\quad S=2\\pi\\int_a^b|y|\\sqrt{1+(y\\prime)^2}\\,dx\\)</div><h4>22.4 Limits of areas</h4><p>Approximate the area under a continuous curve by rectangles. For uniform partitions, the limit of the Riemann sum is the definite integral; standard sums evaluate polynomial examples. For an infinite interval use an improper integral limit.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\lim_{n\\to\\infty}\\frac{b-a}{n}\\sum_{r=1}^{n}f\\left(a+\\frac{r(b-a)}n\\right)=\\int_a^b f(x)\\,dx\\)</div><h4>23.1 de Moivre’s theorem</h4><p>For integer n, multiplication of complex numbers in polar form adds arguments and multiplies moduli. Repeated multiplication yields de Moivre’s theorem, useful for powers and roots.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\((\\cos\\theta+i\\sin\\theta)^n=\\cos(n\\theta)+i\\sin(n\\theta),\\quad z^n=r^ne^{in\\theta}\\)</div><h4>23.2 Powers of sine and cosine</h4><p>Use z=e^(iθ), so cosθ=(z+z⁻¹)/2 and sinθ=(z−z⁻¹)/(2i). Expand powers by the binomial theorem and pair conjugate terms to obtain multiple-angle expressions.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\cos^3\\theta=\\frac{3\\cos\\theta+\\cos3\\theta}{4},\\quad\\sin^3\\theta=\\frac{3\\sin\\theta-\\sin3\\theta}{4},\\quad\\cos^2\\theta=\\frac{1+\\cos2\\theta}{2}\\)</div><h4>23.3 The roots of unity</h4><p>The n roots of z^n=1 lie at equal angular intervals on the unit circle. For n&gt;1 their sum is zero by the geometric series formula. More generally the roots of z^n=w have modulus |w|^(1/n) and arguments (arg w+2πk)/n.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(z_k=e^{2\\pi ik/n},\\quad k=0,1,\\ldots,n-1,\\quad\\sum_{k=0}^{n-1}z_k=0\\ (n&gt;1)\\)</div><h4>23.4 Complex summations</h4><p>Replace trigonometric sums by the real or imaginary part of a complex geometric series. For ratio q≠1, sum from k=0 to N−1 is (1−q^N)/(1−q). The exceptional ratio q=1 gives N.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\sum_{k=0}^{N-1}e^{ik\\theta}=\\frac{1-e^{iN\\theta}}{1-e^{i\\theta}},\\quad\\sum\\cos(k\\theta)=\\Re S,\\quad\\sum\\sin(k\\theta)=\\Im S\\)</div><h4>24.1 First order differential equations</h4><p>Separate variables if y′=g(x)h(y), retaining constant solutions lost by division. For linear y′+P(x)y=Q(x), multiply by integrating factor μ=e^(∫P dx) so the left side becomes (μy)′. Apply initial conditions after integration.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\mu=e^{\\int P(x)\\,dx},\\quad y=\\mu^{-1}\\left(\\int\\mu Q\\,dx+C\\right)\\)</div><h4>24.2 Second order differential equations: The homogeneous case</h4><p>For ay″+by′+cy=0 with constant coefficients, solve ar²+br+c=0. Distinct real roots give exponentials; a repeated root gives (C+Dx)e^(rx); complex roots α±iβ give e^(αx)(C cosβx+D sinβx).</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(ar^2+br+c=0,\\quad y_h=C_1e^{r_1x}+C_2e^{r_2x}\\ (r_1\\ne r_2\\in\\mathbb R)\\)</div><h4>24.3 Second order differential equations: The inhomogeneous case</h4><p>Solve the complementary homogeneous equation, then find one particular solution by matching coefficients or another suitable method. Add them. If the trial term duplicates a complementary term, multiply by x enough times to remove overlap.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(ay\\prime\\prime+by\\prime+cy=f(x),\\quad y=y_h+y_p\\)</div><h4>24.4 Substitution methods for differential equations</h4><p>Choose a substitution to simplify the differential equation: Bernoulli y′+Py=Qy^n becomes linear with v=y^(1−n) (where valid); a homogeneous first-order equation y′=F(y/x) uses y=xv. Transform derivatives and initial conditions consistently.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(v=y^{1-n}:\\ v\\prime+(1-n)Pv=(1-n)Q;\\quad y=xv:\\ y\\prime=v+xv\\prime\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Given x=ln 3, find sinh x.</p><p>eˣ=3, e⁻ˣ=1/3. Thus sinh x=(3−1/3)/2=1.3333.</p><p><b>Answer: 1.3333</b></p><h4>Example 2</h4><p>Given sinh x=3, find cosh x.</p><p>cosh²x−sinh²x=1; cosh x&gt;0. Use double-angle identities: cosh x=√(1+3²)=3.1623.</p><p><b>Answer: 3.1623</b></p><h4>Example 3</h4><p>Find arsinh(sinh(0.25)).</p><p>The forward function is one-to-one. The inverse returns 0.25.</p><p><b>Answer: 0.25</b></p><h4>Example 4</h4><p>Evaluate arsinh(3) using logarithms.</p><p>Use the principal logarithmic form: ln(3+√(3²+1))≈1.8184.</p><p><b>Answer: 1.8184</b></p><h4>Example 5</h4><p>Find the smaller eigenvalue of A=[[3,1],[0,4]].</p><p>det(A−λI)=(3−λ)(4−λ). For λ=4, first row gives −1+c=0. Answer 3.</p><p><b>Answer: 3</b></p><h4>Example 6</h4><p>For A=[[3,1],[1,2]], B=[[1,0],[4,1]], find entry (1,1) of AB.</p><p>Row 1 of A dot column 1 of B: 3+4=7.</p><p><b>Answer: 7</b></p><h4>Example 7</h4><p>A=[[3,1],[0,4]]. Find entry (1,2) of A^2 using diagonalisation.</p><p>P=[[1,1],[0,1]], D=diag(3,4), P⁻¹=[[1,−1],[0,1]]. PD^2P⁻¹ has upper-right entry 4^2−3^2=7.</p><p><b>Answer: 7</b></p><h4>Example 8</h4><p>For 2x+y=10, x+3y=15, find x.</p><p>det A=6−1=5; elimination gives x=(3×10−15)/5=3, y=(2×15−10)/5=4.</p><p><b>Answer: 3</b></p><h4>Example 9</h4><p>Find dy/dx at (3,4) on x²+y²=25.</p><p>x²+y²=25 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -0.75.</p><p><b>Answer: -0.75</b></p><h4>Example 10</h4><p>x=t², y=t³. Find dy/dx at t=3.</p><p>dx/dt=2t, dy/dt=3t², slope=3t/2, second derivative=3/(4t), y=t³. At t=3: 4.5.</p><p><b>Answer: 4.5</b></p><h4>Example 11</h4><p>For y=sinh(3x), evaluate dy/dx at x=0.2.</p><p>Chain rule gives y′=3 cosh(3x). At x=0.2, y′≈3.5564.</p><p><b>Answer: 3.5564</b></p><h4>Example 12</h4><p>Find the coefficient of x^2 in the Maclaurin expansion of e^(3x).</p><p>Substitute 3x into the standard series. The coefficient is 3^2/2!=4.5.</p><p><b>Answer: 4.5</b></p><h4>Example 13</h4><p>Evaluate ∫₀^3 x/(1+x²) dx.</p><p>Substitute u=1+x²: antiderivative ½ ln(1+x²). Evaluate at both limits: 1.1513.</p><p><b>Answer: 1.1513</b></p><h4>Example 14</h4><p>Let Iₙ=∫₀^(π/2) sinⁿx dx. Find 3 I_4.</p><p>I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=4 gives I_4≈0.589; multiply by 3 to get 1.7671.</p><p><b>Answer: 1.7671</b></p><h4>Example 15</h4><p>Find arc length of y=2x on 0≤x≤3.</p><p>L=∫₀^3√5 dx=3√5. ≈6.7082.</p><p><b>Answer: 6.7082</b></p><h4>Example 16</h4><p>Find lim n→∞ Σ(k=1 to n) (3/n)·(3k/n).</p><p>Riemann sum for ∫₀^3 x dx=3²/2. Result 4.5.</p><p><b>Answer: 4.5</b></p><h4>Example 17</h4><p>z=3(cos(π/3)+i sin(π/3)). Find the modulus of z^2.</p><p>De Moivre: z^2=3^2[cos(2π/3)+i sin(2π/3)]. The requested value is 9.</p><p><b>Answer: 9</b></p><h4>Example 18</h4><p>Express 3 cos^2 θ as a cosine sum. Find the coefficient of cos(2θ).</p><p>Expand 3(e^(iθ)+e^(−iθ))^2/2^2. The two extreme terms combine into 3×2/2^2 cos(2θ). Coefficient 1.5.</p><p><b>Answer: 1.5</b></p><h4>Example 19</h4><p>The 5th roots of unity are indexed by k=0,…,4 counterclockwise from 1. Find the argument in radians (in [0,2π)) of z_1.</p><p>z_k=cos(2πk/5)+i sin(2πk/5). At k=1, the requested value is 1.2566.</p><p><b>Answer: 1.2566</b></p><h4>Example 20</h4><p>For k=0,…,2, evaluate Σ cos(kπ/4).</p><p>Let q=e^(iπ/4). S=(1−q^3)/(1−q)≈1.7071+(1.7071)i. Take the requested component: 1.7071.</p><p><b>Answer: 1.7071</b></p><h4>Example 21</h4><p>Solve y′=−3y, y(0)=4; find y(0.2).</p><p>Separate: ln|y|=−3x+C. y=4e^(−3x). Substitute x: 2.1952.</p><p><b>Answer: 2.1952</b></p><h4>Example 22</h4><p>Solve y″+(7)y′+12y=0, y(0)=2, y′(0)=−7. Find y(0.2).</p><p>Roots −3,−4; initial conditions give y=e^(−3x)+e^(−4x). Substitute: 0.9981.</p><p><b>Answer: 0.9981</b></p><h4>Example 23</h4><p>For y″+9y=36, use yₚ=C. Find C.</p><p>Substitute yₚ=C: 9C=36, so C=4.</p><p><b>Answer: 4</b></p><h4>Example 24</h4><p>Solve y′=y/x+3, y(1)=4 by substitution. Find y(1.2).</p><p>Set y=xv; v+xv′=v+3, so v=3ln x+4; y=x(4+3ln x). Substitute to get 5.4564.</p><p><b>Answer: 5.4564</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>Cosh is never below 1; tanh never equals ±1 at finite x.</li><li>The hyperbolic subtraction identity has a minus sign, unlike circular trig.</li><li>An inverse function is not a reciprocal; arcosh uses the nonnegative branch.</li><li>Respect x≥1 for arcosh and |x|&lt;1 for artanh.</li><li>The zero vector cannot be an eigenvector; λ=0 can be an eigenvalue.</li><li>Do not cancel a singular matrix or apply scalar factorisation to noncommuting matrices.</li><li>Repeated eigenvalues do not guarantee diagonalisation; check the dimension of eigenspaces.</li><li>A singular coefficient matrix can give no solution or infinitely many solutions.</li><li>At F_y=0 the slope formula is not valid; inspect the curve locally.</li><li>Second derivatives are not the ratio of the second parameter derivatives.</li><li>For arcosh the derivative formula requires x&gt;1. Apply the chain rule to scaled arguments.</li><li>The power series need not converge everywhere; the displayed equality assumes analyticity and convergence to f.</li><li>For definite integrals change both limits when substituting; do not add C to a definite integral.</li><li>Do not omit boundary terms when deriving a new recurrence on different limits.</li><li>Surface area differs from volume; include end caps only if requested.</li><li>Signed integral is not always geometric area. An improper integral needs a finite limit to converge.</li><li>Arguments are defined modulo 2π; roots require all branches.</li><li>Pair conjugates carefully; the signs of sine terms differ from cosine terms.</li><li>List exactly n distinct roots for nonzero w, not just the principal root.</li><li>Check the starting index and the q=1 case before dividing.</li><li>Do not lose equilibrium solutions by dividing by a factor that may vanish.</li><li>Two independent constants are needed; repeated roots require an extra x factor.</li><li>A particular solution alone does not satisfy arbitrary initial conditions.</li><li>Check domain restrictions and recover any solutions excluded by substitution.</li></ul><h3>05 · Independent practice</h3><p>Identify domains and assumptions, choose the appropriate mathematical method, and verify the result by substitution or an independent calculation. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>跨章节综合复习 4</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：双曲函数的指数形式</li><li>理解、建模并解决：双曲恒等式</li><li>理解、建模并解决：反双曲函数</li><li>理解、建模并解决：反双曲函数的对数形式</li><li>理解、建模并解决：特征值与特征向量</li><li>理解、建模并解决：矩阵代数</li><li>理解、建模并解决：对角化</li><li>理解、建模并解决：方程组</li><li>理解、建模并解决：隐函数</li><li>理解、建模并解决：参数方程</li><li>理解、建模并解决：双曲函数与反函数的微分</li><li>理解、建模并解决：麦克劳林级数</li><li>理解、建模并解决：积分技巧</li><li>理解、建模并解决：递推积分公式</li><li>理解、建模并解决：弧长与旋转曲面面积</li><li>理解、建模并解决：面积的极限</li><li>理解、建模并解决：棣莫弗定理</li><li>理解、建模并解决：正弦与余弦的幂</li><li>理解、建模并解决：单位根</li><li>理解、建模并解决：复数求和</li><li>理解、建模并解决：一阶微分方程</li><li>理解、建模并解决：二阶齐次微分方程</li><li>理解、建模并解决：二阶非齐次微分方程</li><li>理解、建模并解决：微分方程的代换法</li></ul><h3>02 · 核心知识与推导思路</h3><h4>19.1 双曲函数的指数形式</h4><p>由指数函数的和与差定义 sinh、cosh；相加得 e^x，相减得 e^(−x)。sinh 为奇函数，cosh 为偶函数；tanh 为二者之比，值域 (−1,1)。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\sinh x=\\frac{e^x-e^{-x}}2,\\quad\\cosh x=\\frac{e^x+e^{-x}}2,\\quad\\tanh x=\\frac{\\sinh x}{\\cosh x}\\)</div><h4>19.2 双曲恒等式</h4><p>指数定义平方相减得到 cosh²x−sinh²x=1。将两个自变量的指数表达式相乘可推导和角公式；令两角相等得倍角公式。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\cosh^2x-\\sinh^2x=1,\\quad\\sinh(2x)=2\\sinh x\\cosh x,\\quad\\cosh(2x)=2\\cosh^2x-1\\)</div><h4>19.3 反双曲函数</h4><p>sinh 在实数上严格递增；cosh 取主反函数时限制 x≥0；tanh 严格递增，值域 (−1,1)。反函数图像关于 y=x 对称。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\operatorname{arsinh}:\\mathbb R\\to\\mathbb R,\\quad\\operatorname{arcosh}:[1,\\infty)\\to[0,\\infty),\\quad\\operatorname{artanh}:(-1,1)\\to\\mathbb R\\)</div><h4>19.4 反双曲函数的对数形式</h4><p>设 t=e^y&gt;0，将 x=sinh y 或 x=cosh y 化为 t 的二次方程，再取对数；tanh 则解出 e^(2y)。注意正根与主支。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\operatorname{arsinh}x=\\ln(x+\\sqrt{x^2+1}),\\quad\\operatorname{arcosh}x=\\ln(x+\\sqrt{x^2-1}),\\quad\\operatorname{artanh}x=\\tfrac12\\ln\\frac{1+x}{1-x}\\)</div><h4>20.1 特征值与特征向量</h4><p>特征向量为非零向量，经过 A 变换后与原向量成比例。方程 (A−λI)v=0 有非零解要求行列式为零；二阶矩阵特征多项式为 λ²−tr(A)λ+det(A)。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(A\\mathbf v=\\lambda\\mathbf v,\\quad\\det(A-\\lambda I)=0\\)</div><h4>20.2 矩阵代数</h4><p>矩阵加乘满足分配律与结合律，但乘法一般不可交换。乘积求逆须反序。二阶矩阵可直接乘法验证 Cayley–Hamilton 恒等式。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\((AB)^{-1}=B^{-1}A^{-1},\\quad A^2-\\operatorname{tr}(A)A+\\det(A)I=0\\)</div><h4>20.3 对角化</h4><p>若 A 有一组特征向量基，将其作为 P 的列，对应特征值放在 D 的对角线。由 AP=PD 得 A=PDP⁻¹，幂运算化为对角元素乘方。不同特征值对应的特征向量线性无关。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(A=PDP^{-1},\\quad A^n=PD^nP^{-1}\\)</div><h4>20.4 方程组</h4><p>线性方程组写成 Ax=b。若 det A≠0，则唯一解 A⁻¹b。A 奇异时通过增广矩阵行化简判断矛盾或自由变量。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(A\\mathbf x=\\mathbf b,\\quad \\mathbf x=A^{-1}\\mathbf b\\ (\\det A\\ne0)\\)</div><h4>21.1 隐函数</h4><p>对 F(x,y)=0 两边求导，将 y 当作 x 的函数；含 y 的项使用链式法则。F_y≠0 时解出 y′，再求导得到 y″。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(F_x+F_y y\\prime=0,\\quad y\\prime=-\\frac{F_x}{F_y}\\)</div><h4>21.2 参数方程</h4><p>对于参数方程 x=x(t), y=y(t)，当 dx/dt≠0 时两导数相除得 dy/dx；斜率再对 t 求导并除以 dx/dt，得到二阶导数。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt},\\quad\\frac{d^2y}{dx^2}=\\frac{d}{dt}(dy/dx)\\bigg/\\frac{dx}{dt}\\)</div><h4>21.3 双曲函数与反函数的微分</h4><p>通过指数定义求双曲函数导数；对 y=f⁻¹(x) 隐式求导得到反函数导数，注意定义域及分支。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\((\\sinh x)\\prime=\\cosh x,\\quad (\\tanh x)\\prime=\\operatorname{sech}^2x,\\quad(\\operatorname{arsinh}x)\\prime=(1+x^2)^{-1/2},\\quad(\\operatorname{arcosh}x)\\prime=(x^2-1)^{-1/2},\\quad(\\operatorname{artanh}x)\\prime=(1-x^2)^{-1}\\)</div><h4>21.4 麦克劳林级数</h4><p>麦克劳林系数是零点处各阶导数除以阶乘。利用标准展开，在收敛区间内进行代换、乘法或求导；误差取决于 x 与截断阶数。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(f(x)=\\sum_{n=0}^\\infty\\frac{f^{(n)}(0)}{n!}x^n,\\quad e^x=1+x+\\frac{x^2}{2!}+\\cdots,\\quad \\ln(1+x)=x-\\frac{x^2}{2}+\\cdots\\)</div><h4>22.1 积分技巧</h4><p>被积函数含内函数及其导数时选换元法；适合的乘积选分部积分。识别反双曲形式，必要时先配方。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\int u\\,dv=uv-\\int v\\,du,\\quad\\int\\frac{dx}{\\sqrt{x^2+a^2}}=\\operatorname{arsinh}(x/a)+C\\ (a&gt;0)\\)</div><h4>22.2 递推积分公式</h4><p>递推积分公式用低阶积分表示高阶积分，常由分部积分得到。必须保留边界项并计算初始积分。对 I_n=∫₀^(π/2)sinⁿx dx，分部积分可得递推式。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(I_n=\\frac{n-1}{n}I_{n-2},\\quad I_0=\\frac\\pi2,\\ I_1=1\\quad(n\\ge2)\\)</div><h4>22.3 弧长与旋转曲面面积</h4><p>弧长是参数曲线速率的积分；对 y=f(x)，ds=√(1+y′²)dx。绕轴旋转的侧面积元为 2πr ds，r 为到旋转轴的垂距。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(L=\\int_a^b\\sqrt{1+(y\\prime)^2}\\,dx,\\quad S=2\\pi\\int_a^b|y|\\sqrt{1+(y\\prime)^2}\\,dx\\)</div><h4>22.4 面积的极限</h4><p>用矩形逼近连续曲线下的面积。均匀分割的黎曼和极限等于定积分；多项式可用标准求和公式。无穷区间则用反常积分极限。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\lim_{n\\to\\infty}\\frac{b-a}{n}\\sum_{r=1}^{n}f\\left(a+\\frac{r(b-a)}n\\right)=\\int_a^b f(x)\\,dx\\)</div><h4>23.1 棣莫弗定理</h4><p>整数次幂中，复数极形式相乘时模相乘、辐角相加；反复相乘得到棣莫弗定理，可用于乘方与开方。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\((\\cos\\theta+i\\sin\\theta)^n=\\cos(n\\theta)+i\\sin(n\\theta),\\quad z^n=r^ne^{in\\theta}\\)</div><h4>23.2 正弦与余弦的幂</h4><p>令 z=e^(iθ)，则 cosθ=(z+z⁻¹)/2，sinθ=(z−z⁻¹)/(2i)。二项展开后合并共轭项，得到多倍角表达式。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\cos^3\\theta=\\frac{3\\cos\\theta+\\cos3\\theta}{4},\\quad\\sin^3\\theta=\\frac{3\\sin\\theta-\\sin3\\theta}{4},\\quad\\cos^2\\theta=\\frac{1+\\cos2\\theta}{2}\\)</div><h4>23.3 单位根</h4><p>z^n=1 的 n 个根均匀分布在单位圆上；n&gt;1 时由等比求和知其和为零。一般 z^n=w 的根模长为 |w|^(1/n)，辐角为 (arg w+2πk)/n。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(z_k=e^{2\\pi ik/n},\\quad k=0,1,\\ldots,n-1,\\quad\\sum_{k=0}^{n-1}z_k=0\\ (n&gt;1)\\)</div><h4>23.4 复数求和</h4><p>把三角求和转化为复数等比级数的实部或虚部。公比 q≠1 时，从 k=0 到 N−1 的和为 (1−q^N)/(1−q)，q=1 时和为 N。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\sum_{k=0}^{N-1}e^{ik\\theta}=\\frac{1-e^{iN\\theta}}{1-e^{i\\theta}},\\quad\\sum\\cos(k\\theta)=\\Re S,\\quad\\sum\\sin(k\\theta)=\\Im S\\)</div><h4>24.1 一阶微分方程</h4><p>若 y′=g(x)h(y)，可分离变量，并保留因除法丢失的常值解。线性方程 y′+P(x)y=Q(x) 乘积分因子 μ=e^(∫P dx)，左侧成为 (μy)′；积分后使用初始条件。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\mu=e^{\\int P(x)\\,dx},\\quad y=\\mu^{-1}\\left(\\int\\mu Q\\,dx+C\\right)\\)</div><h4>24.2 二阶齐次微分方程</h4><p>常系数二阶齐次方程 ay″+by′+cy=0 对应特征方程 ar²+br+c=0。不同实根给指数解；重根给 (C+Dx)e^(rx)；共轭复根给 e^(αx)(C cosβx+D sinβx)。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(ar^2+br+c=0,\\quad y_h=C_1e^{r_1x}+C_2e^{r_2x}\\ (r_1\\ne r_2\\in\\mathbb R)\\)</div><h4>24.3 二阶非齐次微分方程</h4><p>先求对应齐次方程的互补解，再通过待定系数等方法求一个特解，两者相加。试探项与互补解重叠时，乘足够次 x 消除重复。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(ay\\prime\\prime+by\\prime+cy=f(x),\\quad y=y_h+y_p\\)</div><h4>24.4 微分方程的代换法</h4><p>选择代换简化微分方程：Bernoulli 方程 y′+Py=Qy^n 在适用区间令 v=y^(1−n) 化为线性方程；一阶齐次型 y′=F(y/x) 令 y=xv。同步转换导数和初始条件。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(v=y^{1-n}:\\ v\\prime+(1-n)Pv=(1-n)Q;\\quad y=xv:\\ y\\prime=v+xv\\prime\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>已知 x=ln 3，求 sinh x。</p><p>由指数定义，sinh x=(3−1/3)/2=1.3333。</p><p><b>答案: 1.3333</b></p><h4>例题 2</h4><p>已知 sinh x=3，求 cosh x。</p><p>由平方恒等式取 cosh 的正根，再用倍角公式，cosh x=√(1+3²)=3.1623。</p><p><b>答案: 3.1623</b></p><h4>例题 3</h4><p>求 arsinh(sinh(0.25))。</p><p>原函数为一一对应，反函数还原为 0.25。</p><p><b>答案: 0.25</b></p><h4>例题 4</h4><p>利用对数形式计算 arsinh(3)。</p><p>使用主支对数公式：ln(3+√(3²+1))≈1.8184。</p><p><b>答案: 1.8184</b></p><h4>例题 5</h4><p>求 A=[[3,1],[0,4]] 的较小特征值。</p><p>特征方程为 (3−λ)(4−λ)=0；λ=4 时第一行给出 −1+c=0。答案 3。</p><p><b>答案: 3</b></p><h4>例题 6</h4><p>已知 A=[[3,1],[1,2]]，B=[[1,0],[4,1]]，求 AB 的 (1,1) 元。</p><p>按行乘列计算：3+4=7.</p><p><b>答案: 7</b></p><h4>例题 7</h4><p>A=[[3,1],[0,4]]，用对角化求 A^2 的 (1,2) 元。</p><p>P=[[1,1],[0,1]]，D=diag(3,4)，P⁻¹=[[1,−1],[0,1]]。由 PD^2P⁻¹ 得右上元 4^2−3^2=7。</p><p><b>答案: 7</b></p><h4>例题 8</h4><p>方程组 2x+y=10，x+3y=15，求x。</p><p>det A=5，消元得 x=(3×10−15)/5=3，y=(2×15−10)/5=4。</p><p><b>答案: 3</b></p><h4>例题 9</h4><p>曲线 x²+y²=25 上，求 (3,4) 处 dy/dx。</p><p>隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -0.75。</p><p><b>答案: -0.75</b></p><h4>例题 10</h4><p>x=t²，y=t³，求 t=3 时 dy/dx。</p><p>dx/dt=2t，dy/dt=3t²，斜率 3t/2，二阶导数 3/(4t)，y=t³；代入得 4.5。</p><p><b>答案: 4.5</b></p><h4>例题 11</h4><p>y=sinh(3x)，求 x=0.2 时的导数。</p><p>链式法则得 y′=3 cosh(3x)，代入得 3.5564。</p><p><b>答案: 3.5564</b></p><h4>例题 12</h4><p>求 e^(3x) 的麦克劳林展开中 x^2 的系数。</p><p>将 3x 代入标准展开，系数为 3^2/2!=4.5。</p><p><b>答案: 4.5</b></p><h4>例题 13</h4><p>计算 ∫₀^3 x/(1+x²) dx。</p><p>令 u=1+x²，原函数为 ½ ln(1+x²)。代入上下限得 1.1513。</p><p><b>答案: 1.1513</b></p><h4>例题 14</h4><p>设 Iₙ=∫₀^(π/2) sinⁿx dx，求 3 I_4。</p><p>利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_4，再乘 3 得 1.7671。</p><p><b>答案: 1.7671</b></p><h4>例题 15</h4><p>求 y=2x 在 0≤x≤3 的弧长。</p><p>使用弧长或曲面积公式：L=∫₀^3√5 dx=3√5.≈6.7082。</p><p><b>答案: 6.7082</b></p><h4>例题 16</h4><p>求极限 lim n→∞ Σ(k=1 到 n) (3/n)·(3k/n)。</p><p>将和式化为定积分或取反常积分上限：Riemann sum for ∫₀^3 x dx=3²/2. 结果 4.5。</p><p><b>答案: 4.5</b></p><h4>例题 17</h4><p>z=3(cos(π/3)+i sin(π/3))，求 z^2 的模。</p><p>由棣莫弗定理，模乘方、辐角乘指数；所求为 9。</p><p><b>答案: 9</b></p><h4>例题 18</h4><p>将 3 cos^2 θ 表示为余弦和，求 cos(2θ) 的系数。</p><p>展开指数形式，首尾项配对得 3×2/2^2 cos(2θ)，系数为 1.5。</p><p><b>答案: 1.5</b></p><h4>例题 19</h4><p>将 5 次单位根从 1 开始逆时针编号 k=0,…,4，求 z_1 的辐角（弧度，[0,2π)）。</p><p>单位根辐角为 2πk/n，代入 k=1 得 1.2566。</p><p><b>答案: 1.2566</b></p><h4>例题 20</h4><p>k=0,…,2，计算 Σ cos(kπ/4)。</p><p>将和写成复数等比级数 S=(1−qᴺ)/(1−q)，取相应实部、虚部或模，得 1.7071。</p><p><b>答案: 1.7071</b></p><h4>例题 21</h4><p>解 y′=−3y, y(0)=4，求 y(0.2)。</p><p>分离变量得 ln|y|=−3x+C，代入初值后 y=4e^(−3x)。代入得 2.1952。</p><p><b>答案: 2.1952</b></p><h4>例题 22</h4><p>解 y″+(7)y′+12y=0, y(0)=2, y′(0)=−7，求 y(0.2)。</p><p>特征根 −3、−4，由初值解得 y=e^(−3x)+e^(−4x)。代入得 0.9981。</p><p><b>答案: 0.9981</b></p><h4>例题 23</h4><p>对 y″+9y=36，取特解形式 yₚ=C，求 C。</p><p>将试探特解代入方程，比较系数得 C=4。</p><p><b>答案: 4</b></p><h4>例题 24</h4><p>利用代换法解 y′=y/x+3, y(1)=4，求 y(1.2)。</p><p>令 y=xv，得 v+xv′=v+3，由初值求得 v=3ln x+4，还原 y=x(4+3ln x)。代入得 5.4564。</p><p><b>答案: 5.4564</b></p><h3>04 · 易错点与建模假设</h3><ul><li>cosh 不小于 1，有限 x 时 tanh 不等于 ±1。</li><li>双曲平方恒等式为差，不同于三角函数平方和。</li><li>反函数不是倒数；arcosh 采用非负主支。</li><li>arcosh 要求 x≥1，artanh 要求 |x|&lt;1。</li><li>零向量不是特征向量；零可以是特征值。</li><li>不可约去奇异矩阵；不可将标量因式分解直接用于不可交换的矩阵。</li><li>重特征值不保证可对角化，必须检查特征空间维数。</li><li>系数矩阵奇异时可能无解，也可能有无穷多解。</li><li>F_y=0 时斜率公式不适用，需局部分析曲线。</li><li>二阶导数不是两个参数二阶导数之比。</li><li>arcosh 导数公式要求 x&gt;1；复合函数需链式法则。</li><li>幂级数不一定处处收敛；等式需函数解析且级数收敛到原函数。</li><li>定积分换元时同时更换上下限；定积分不加 C。</li><li>更换积分区间时不能忽略边界项。</li><li>曲面面积不同于体积；仅在题目要求时计入端面。</li><li>有向积分不总是几何面积；反常积分必须有有限极限才收敛。</li><li>辐角相差 2π 等价；开方必须考虑所有分支。</li><li>合并共轭项时注意正弦项和余弦项的符号区别。</li><li>非零 w 的 n 次方根恰有 n 个不同根，不能只给主根。</li><li>除法前检查起始下标和 q=1 的特殊情况。</li><li>除以可能为零的因子时勿遗漏平衡解。</li><li>通解需两个独立常数；重根必须额外乘 x。</li><li>仅特解通常不能满足任意初始条件。</li><li>检查定义域限制，并恢复代换排除的解。</li></ul><h3>05 · 自主练习</h3><p>明确数学定义域及条件，选择适当方法，通过代入或独立计算检验结果。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "cross-review-4-q01",
      "question": {
        "en": "Given x=ln 8, find cosh x.",
        "zh": "已知 x=ln 8，求 cosh x。"
      },
      "options": [
        {
          "en": "3.0469",
          "zh": "3.0469"
        },
        {
          "en": "5.0781",
          "zh": "5.0781"
        },
        {
          "en": "4.0625",
          "zh": "4.0625"
        },
        {
          "en": "6.0938",
          "zh": "6.0938"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "eˣ=8, e⁻ˣ=1/8. Thus cosh x=(8+1/8)/2=4.0625.",
        "zh": "由指数定义，cosh x=(8+1/8)/2=4.0625。"
      }
    },
    {
      "id": "cross-review-4-q02",
      "question": {
        "en": "Given sinh x=8, find sinh(2x). (Choose the closest value.)",
        "zh": "已知 sinh x=8，求 sinh(2x)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "96.7471",
          "zh": "96.7471"
        },
        {
          "en": "193.4942",
          "zh": "193.4942"
        },
        {
          "en": "128.9961",
          "zh": "128.9961"
        },
        {
          "en": "161.2452",
          "zh": "161.2452"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "cosh²x−sinh²x=1; cosh x>0. Use double-angle identities: sinh(2x)=2×8×√(1+8²)=128.9961.",
        "zh": "由平方恒等式取 cosh 的正根，再用倍角公式，sinh(2x)=2×8×√(1+8²)=128.9961。"
      }
    },
    {
      "id": "cross-review-4-q03",
      "question": {
        "en": "Find arcosh(cosh(-1.5)).",
        "zh": "求 arcosh(cosh(-1.5))。"
      },
      "options": [
        {
          "en": "1.125",
          "zh": "1.125"
        },
        {
          "en": "1.5",
          "zh": "1.5"
        },
        {
          "en": "2.25",
          "zh": "2.25"
        },
        {
          "en": "1.875",
          "zh": "1.875"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Cosh is even and arcosh returns the nonnegative principal value 1.5.",
        "zh": "cosh 为偶函数，arcosh 返回非负主值 1.5。"
      }
    },
    {
      "id": "cross-review-4-q04",
      "question": {
        "en": "Evaluate arcosh(8) using logarithms. (Choose the closest value.)",
        "zh": "利用对数形式计算 arcosh(8)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "4.153",
          "zh": "4.153"
        },
        {
          "en": "2.0765",
          "zh": "2.0765"
        },
        {
          "en": "2.7687",
          "zh": "2.7687"
        },
        {
          "en": "3.4608",
          "zh": "3.4608"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Use the principal logarithmic form: ln(8+√(8²−1))≈2.7687.",
        "zh": "使用主支对数公式：ln(8+√(8²−1))≈2.7687。"
      }
    },
    {
      "id": "cross-review-4-q05",
      "question": {
        "en": "Find the larger eigenvalue of A=[[8,1],[0,9]].",
        "zh": "求 A=[[8,1],[0,9]] 的较大特征值。"
      },
      "options": [
        {
          "en": "13.5",
          "zh": "13.5"
        },
        {
          "en": "9",
          "zh": "9"
        },
        {
          "en": "6.75",
          "zh": "6.75"
        },
        {
          "en": "11.25",
          "zh": "11.25"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "det(A−λI)=(8−λ)(9−λ). For λ=9, first row gives −1+c=0. Answer 9.",
        "zh": "特征方程为 (8−λ)(9−λ)=0；λ=9 时第一行给出 −1+c=0。答案 9。"
      }
    },
    {
      "id": "cross-review-4-q06",
      "question": {
        "en": "For A=[[8,1],[1,2]], B=[[1,0],[9,1]], find entry (1,2) of BA.",
        "zh": "已知 A=[[8,1],[1,2]]，B=[[1,0],[9,1]]，求 BA 的 (1,2) 元。"
      },
      "options": [
        {
          "en": "1",
          "zh": "1"
        },
        {
          "en": "1.5",
          "zh": "1.5"
        },
        {
          "en": "1.25",
          "zh": "1.25"
        },
        {
          "en": "0.75",
          "zh": "0.75"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Row 1 of B dot column 2 of A: 1×1+0×2=1.",
        "zh": "按行乘列计算：1×1+0×2=1."
      }
    },
    {
      "id": "cross-review-4-q07",
      "question": {
        "en": "A=[[8,1],[0,9]]. Find entry (1,2) of A^3 using diagonalisation.",
        "zh": "A=[[8,1],[0,9]]，用对角化求 A^3 的 (1,2) 元。"
      },
      "options": [
        {
          "en": "217",
          "zh": "217"
        },
        {
          "en": "271.25",
          "zh": "271.25"
        },
        {
          "en": "162.75",
          "zh": "162.75"
        },
        {
          "en": "325.5",
          "zh": "325.5"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "P=[[1,1],[0,1]], D=diag(8,9), P⁻¹=[[1,−1],[0,1]]. PD^3P⁻¹ has upper-right entry 9^3−8^3=217.",
        "zh": "P=[[1,1],[0,1]]，D=diag(8,9)，P⁻¹=[[1,−1],[0,1]]。由 PD^3P⁻¹ 得右上元 9^3−8^3=217。"
      }
    },
    {
      "id": "cross-review-4-q08",
      "question": {
        "en": "For 2x+y=26, x+3y=38, find y.",
        "zh": "方程组 2x+y=26，x+3y=38，求y。"
      },
      "options": [
        {
          "en": "10",
          "zh": "10"
        },
        {
          "en": "7.5",
          "zh": "7.5"
        },
        {
          "en": "15",
          "zh": "15"
        },
        {
          "en": "12.5",
          "zh": "12.5"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "det A=6−1=5; elimination gives x=(3×26−38)/5=8, y=(2×38−26)/5=10.",
        "zh": "det A=5，消元得 x=(3×26−38)/5=8，y=(2×38−26)/5=10。"
      }
    },
    {
      "id": "cross-review-4-q09",
      "question": {
        "en": "Find d²y/dx² at (8,9) on x²+y²=145. (Choose the closest value.)",
        "zh": "曲线 x²+y²=145 上，求 (8,9) 处 d²y/dx²。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.3011",
          "zh": "0.3011"
        },
        {
          "en": "-0.4489",
          "zh": "-0.4489"
        },
        {
          "en": "-0.1989",
          "zh": "-0.1989"
        },
        {
          "en": "0.0511",
          "zh": "0.0511"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "x²+y²=145 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -0.1989.",
        "zh": "隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -0.1989。"
      }
    },
    {
      "id": "cross-review-4-q10",
      "question": {
        "en": "x=t², y=t³. Find d²y/dx² at t=8. (Choose the closest value.)",
        "zh": "x=t²，y=t³，求 t=8 时 d²y/dx²。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.0938",
          "zh": "0.0938"
        },
        {
          "en": "0.5938",
          "zh": "0.5938"
        },
        {
          "en": "0.3438",
          "zh": "0.3438"
        },
        {
          "en": "-0.1562",
          "zh": "-0.1562"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "dx/dt=2t, dy/dt=3t², slope=3t/2, second derivative=3/(4t), y=t³. At t=8: 0.0938.",
        "zh": "dx/dt=2t，dy/dt=3t²，斜率 3t/2，二阶导数 3/(4t)，y=t³；代入得 0.0938。"
      }
    },
    {
      "id": "cross-review-4-q11",
      "question": {
        "en": "For y=arsinh(8x), evaluate dy/dx at x=0.7. (Choose the closest value.)",
        "zh": "y=arsinh(8x)，求 x=0.7 时的导数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1.0547",
          "zh": "1.0547"
        },
        {
          "en": "1.7579",
          "zh": "1.7579"
        },
        {
          "en": "1.4063",
          "zh": "1.4063"
        },
        {
          "en": "2.1095",
          "zh": "2.1095"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Chain rule gives y′=8/√(1+(8x)²). At x=0.7, y′≈1.4063.",
        "zh": "链式法则得 y′=8/√(1+(8x)²)，代入得 1.4063。"
      }
    },
    {
      "id": "cross-review-4-q12",
      "question": {
        "en": "Find the coefficient of x^3 in the Maclaurin expansion of ln(1+8x). (Choose the closest value.)",
        "zh": "求 ln(1+8x) 的麦克劳林展开中 x^3 的系数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "128",
          "zh": "128"
        },
        {
          "en": "213.3333",
          "zh": "213.3333"
        },
        {
          "en": "170.6667",
          "zh": "170.6667"
        },
        {
          "en": "256",
          "zh": "256"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Substitute 8x into the standard series. The coefficient is (−1)^(3+1)×8^3/3=170.6667.",
        "zh": "将 8x 代入标准展开，系数为 (−1)^(3+1)×8^3/3=170.6667。"
      }
    },
    {
      "id": "cross-review-4-q13",
      "question": {
        "en": "Evaluate ∫₀^8 xeˣ dx. (Choose the closest value.)",
        "zh": "计算 ∫₀^8 xeˣ dx。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "20867.7059",
          "zh": "20867.7059"
        },
        {
          "en": "31301.5589",
          "zh": "31301.5589"
        },
        {
          "en": "15650.7794",
          "zh": "15650.7794"
        },
        {
          "en": "26084.6324",
          "zh": "26084.6324"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "By parts, ∫xeˣdx=(x−1)eˣ+C. Evaluate at both limits: 20867.7059.",
        "zh": "分部积分得 (x−1)eˣ+C。代入上下限得 20867.7059。"
      }
    },
    {
      "id": "cross-review-4-q14",
      "question": {
        "en": "Let Iₙ=∫₀^(π/2) sinⁿx dx. Find 8 I_5. (Choose the closest value.)",
        "zh": "设 Iₙ=∫₀^(π/2) sinⁿx dx，求 8 I_5。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "5.3333",
          "zh": "5.3333"
        },
        {
          "en": "4.2667",
          "zh": "4.2667"
        },
        {
          "en": "3.2",
          "zh": "3.2"
        },
        {
          "en": "6.4",
          "zh": "6.4"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=5 gives I_5≈0.5333; multiply by 8 to get 4.2667.",
        "zh": "利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_5，再乘 8 得 4.2667。"
      }
    },
    {
      "id": "cross-review-4-q15",
      "question": {
        "en": "Find lateral surface area formed by revolving y=2x, 0≤x≤8, about the x-axis. (Choose the closest value.)",
        "zh": "将 y=2x（0≤x≤8）绕 x 轴旋转，求侧面积。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "674.3822",
          "zh": "674.3822"
        },
        {
          "en": "899.1763",
          "zh": "899.1763"
        },
        {
          "en": "1123.9704",
          "zh": "1123.9704"
        },
        {
          "en": "1348.7644",
          "zh": "1348.7644"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "S=2π∫₀^82x√5 dx=2π√5×8². ≈899.1763.",
        "zh": "使用弧长或曲面积公式：S=2π∫₀^82x√5 dx=2π√5×8².≈899.1763。"
      }
    },
    {
      "id": "cross-review-4-q16",
      "question": {
        "en": "Find lim n→∞ Σ(k=1 to n) (8/n)·(8k/n)². (Choose the closest value.)",
        "zh": "求极限 lim n→∞ Σ(k=1 到 n) (8/n)·(8k/n)²。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "170.6667",
          "zh": "170.6667"
        },
        {
          "en": "128",
          "zh": "128"
        },
        {
          "en": "213.3333",
          "zh": "213.3333"
        },
        {
          "en": "256",
          "zh": "256"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Riemann sum for ∫₀^8 x² dx=8³/3. Result 170.6667.",
        "zh": "将和式化为定积分或取反常积分上限：Riemann sum for ∫₀^8 x² dx=8³/3. 结果 170.6667。"
      }
    },
    {
      "id": "cross-review-4-q17",
      "question": {
        "en": "z=8(cos(π/4)+i sin(π/4)). Find the real part of z^3. (Choose the closest value.)",
        "zh": "z=8(cos(π/4)+i sin(π/4))，求 z^3 的实部。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-452.5483",
          "zh": "-452.5483"
        },
        {
          "en": "-181.0193",
          "zh": "-181.0193"
        },
        {
          "en": "-362.0387",
          "zh": "-362.0387"
        },
        {
          "en": "-271.529",
          "zh": "-271.529"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "De Moivre: z^3=8^3[cos(3π/4)+i sin(3π/4)]. The requested value is -362.0387.",
        "zh": "由棣莫弗定理，模乘方、辐角乘指数；所求为 -362.0387。"
      }
    },
    {
      "id": "cross-review-4-q18",
      "question": {
        "en": "Express 8 sin³ θ as a sine sum. Find the coefficient of sin(3θ).",
        "zh": "将 8 sin³ θ 表示为正弦和，求 sin(3θ) 的系数。"
      },
      "options": [
        {
          "en": "-2",
          "zh": "-2"
        },
        {
          "en": "-2.5",
          "zh": "-2.5"
        },
        {
          "en": "-1.5",
          "zh": "-1.5"
        },
        {
          "en": "-1",
          "zh": "-1"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "From de Moivre, sin(3θ)=3sinθ−4sin³θ; rearrange to 8sin³θ=(3×8sinθ−8sin3θ)/4. Coefficient -2.",
        "zh": "由棣莫弗定理 sin(3θ)=3sinθ−4sin³θ，移项得系数 −8/4=-2。"
      }
    },
    {
      "id": "cross-review-4-q19",
      "question": {
        "en": "The 10th roots of unity are indexed by k=0,…,9 counterclockwise from 1. Find the real part of z_2. (Choose the closest value.)",
        "zh": "将 10 次单位根从 1 开始逆时针编号 k=0,…,9，求 z_2 的实部。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.309",
          "zh": "0.309"
        },
        {
          "en": "0.809",
          "zh": "0.809"
        },
        {
          "en": "0.559",
          "zh": "0.559"
        },
        {
          "en": "0.059",
          "zh": "0.059"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "z_k=cos(2πk/10)+i sin(2πk/10). At k=2, the requested value is 0.309.",
        "zh": "单位根辐角为 2πk/n，代入 k=2 得 0.309。"
      }
    },
    {
      "id": "cross-review-4-q20",
      "question": {
        "en": "For k=0,…,7, evaluate Σ sin(kπ/10). (Choose the closest value.)",
        "zh": "k=0,…,7，计算 Σ sin(kπ/10)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "6.7712",
          "zh": "6.7712"
        },
        {
          "en": "8.1254",
          "zh": "8.1254"
        },
        {
          "en": "5.4169",
          "zh": "5.4169"
        },
        {
          "en": "4.0627",
          "zh": "4.0627"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Let q=e^(iπ/10). S=(1−q^8)/(1−q)≈2.7601+(5.4169)i. Take the requested component: 5.4169.",
        "zh": "将和写成复数等比级数 S=(1−qᴺ)/(1−q)，取相应实部、虚部或模，得 5.4169。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Exponential forms of hyperbolic functions",
        "zh": "1. 双曲函数的指数形式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Given x=ln 15, find sinh x.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>已知 x=ln 15，求 sinh x。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>eˣ=15, e⁻ˣ=1/15. Thus sinh x=(15−1/15)/2=7.4667.</p><p><b>Answer: 7.4667</b></p>",
        "zh": "<p>由指数定义，sinh x=(15−1/15)/2=7.4667。</p><p><b>答案：7.4667</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Hyperbolic identities",
        "zh": "2. 双曲恒等式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Given sinh x=15, find cosh x.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>已知 sinh x=15，求 cosh x。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>cosh²x−sinh²x=1; cosh x&gt;0. Use double-angle identities: cosh x=√(1+15²)=15.0333.</p><p><b>Answer: 15.0333</b></p>",
        "zh": "<p>由平方恒等式取 cosh 的正根，再用倍角公式，cosh x=√(1+15²)=15.0333。</p><p><b>答案：15.0333</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Inverse hyperbolic functions",
        "zh": "3. 反双曲函数"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find arsinh(sinh(3.25)).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>求 arsinh(sinh(3.25))。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>The forward function is one-to-one. The inverse returns 3.25.</p><p><b>Answer: 3.25</b></p>",
        "zh": "<p>原函数为一一对应，反函数还原为 3.25。</p><p><b>答案：3.25</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Logarithmic form for inverse hyperbolic functions",
        "zh": "4. 反双曲函数的对数形式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Evaluate arsinh(15) using logarithms.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>利用对数形式计算 arsinh(15)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Use the principal logarithmic form: ln(15+√(15²+1))≈3.4023.</p><p><b>Answer: 3.4023</b></p>",
        "zh": "<p>使用主支对数公式：ln(15+√(15²+1))≈3.4023。</p><p><b>答案：3.4023</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Eigenvalues and eigenvectors",
        "zh": "5. 特征值与特征向量"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find the smaller eigenvalue of A=[[15,1],[0,16]].</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>求 A=[[15,1],[0,16]] 的较小特征值。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>det(A−λI)=(15−λ)(16−λ). For λ=16, first row gives −1+c=0. Answer 15.</p><p><b>Answer: 15</b></p>",
        "zh": "<p>特征方程为 (15−λ)(16−λ)=0；λ=16 时第一行给出 −1+c=0。答案 15。</p><p><b>答案：15</b></p>"
      }
    },
    {
      "title": {
        "en": "6. Matrix algebra",
        "zh": "6. 矩阵代数"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For A=[[15,1],[1,2]], B=[[1,0],[16,1]], find entry (1,1) of AB.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>已知 A=[[15,1],[1,2]]，B=[[1,0],[16,1]]，求 AB 的 (1,1) 元。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Row 1 of A dot column 1 of B: 15+16=31.</p><p><b>Answer: 31</b></p>",
        "zh": "<p>按行乘列计算：15+16=31.</p><p><b>答案：31</b></p>"
      }
    }
  ],
  "references": []
};
