window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["cross-review-3"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c06-t03); NOT this FM lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c06-t03）视频，并非本节 FM 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Cross-topic review exercise 3 · Explore 1",
        "zh": "跨章节综合复习 3 · 探究 1"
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
    "en": "<h2>Cross-topic review exercise 3</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Motion in the vertical plane</li><li>Explain, model and solve problems involving The Cartesian equation of the trajectory</li><li>Explain, model and solve problems involving The moment of a force</li><li>Explain, model and solve problems involving Centres of mass of rods and laminas</li><li>Explain, model and solve problems involving Centres of mass of solids</li><li>Explain, model and solve problems involving Objects in equilibrium</li><li>Explain, model and solve problems involving Horizontal circles</li><li>Explain, model and solve problems involving The 3-dimensional case</li><li>Explain, model and solve problems involving Vertical circles</li><li>Explain, model and solve problems involving Hooke’s law</li><li>Explain, model and solve problems involving Elastic potential energy</li><li>Explain, model and solve problems involving The work–energy principle</li><li>Explain, model and solve problems involving Acceleration with respect to time</li><li>Explain, model and solve problems involving Acceleration with respect to displacement</li><li>Explain, model and solve problems involving Impulse and the conservation of momentum</li><li>Explain, model and solve problems involving Oblique collisions and other examples</li></ul><h3>02 · Core concepts and derivation</h3><h4>13.1 Motion in the vertical plane</h4><p>Resolve the initial velocity into horizontal and vertical components. With no air resistance and constant gravity, horizontal acceleration is zero and vertical acceleration is −g. The horizontal and vertical equations share the same time.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(x=u_x t,\\quad y=y_0+u_y t-\\frac12gt^2,\\quad v_y=u_y-gt\\)</div><h4>13.2 The Cartesian equation of the trajectory</h4><p>Eliminate time using x=u cosθ·t (nonzero horizontal component). The trajectory is a parabola. At a target point, substitute the coordinates into the trajectory equation; its slope is the ratio vᵧ/vₓ.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(y=y_0+x\\tan\\theta-\\frac{gx^2}{2u^2\\cos^2\\theta},\\quad \\frac{dy}{dx}=\\frac{v_y}{v_x}\\)</div><h4>14.1 The moment of a force</h4><p>A moment measures the turning effect of a force about a specified point. Its magnitude equals force times perpendicular distance to the line of action. In a plane use a consistent clockwise/anticlockwise sign convention; a couple has moment independent of the reference point.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(M=Fd_\\perp,\\quad M_z=xF_y-yF_x\\)</div><h4>14.2 Centres of mass of rods and laminas</h4><p>For a uniform rod or lamina, use mass-weighted coordinates of components, or integrate along length/over area. For a hole, subtract the mass and its first moment. A triangular uniform lamina has its centroid at the average of its vertices.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\bar x=\\frac{\\sum m_i x_i}{\\sum m_i}=\\frac{\\int x\\,dm}{\\int dm},\\quad \\bar y=\\frac{\\int y\\,dm}{\\int dm}\\)</div><h4>14.3 Centres of mass of solids</h4><p>Slice a uniform solid along an axis. A slice with cross-sectional area A(x) has volume A(x)dx, so its first moment is xA(x)dx. For rotation around the x-axis, A=πr². Symmetry places the centre of mass on the axis.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\bar x=\\frac{\\int_a^b xA(x)\\,dx}{\\int_a^b A(x)\\,dx},\\quad A(x)=\\pi r(x)^2\\)</div><h4>14.4 Objects in equilibrium</h4><p>A rigid body in static equilibrium has zero resultant force and zero resultant moment. Draw all forces, including weights through centres of mass, contact reactions and friction. At limiting equilibrium the friction magnitude is μR; otherwise it can be smaller.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\sum F_x=0,\\quad\\sum F_y=0,\\quad\\sum M=0,\\quad |F_f|\\leq\\mu R\\)</div><h4>15.1 Horizontal circles</h4><p>Uniform circular motion has constant speed but continuously changing velocity direction. The acceleration points towards the centre, and the resultant radial force equals mv²/r. Angular speed is in radians per second.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(v=r\\omega,\\quad a_r=\\frac{v^2}{r}=r\\omega^2,\\quad T=\\frac{2\\pi}{\\omega}\\)</div><h4>15.2 The 3-dimensional case</h4><p>For a conical pendulum the bob travels in a horizontal circle. The string makes an angle θ to the vertical, with radius l sinθ. Vertical acceleration is zero; the horizontal component of tension provides centripetal acceleration. A smooth banked surface similarly resolves its normal reaction.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(T\\cos\\theta=mg,\\quad T\\sin\\theta=mv^2/r,\\quad v^2=rg\\tan\\theta\\)</div><h4>15.3 Vertical circles</h4><p>In vertical circular motion speed changes with height. For a particle attached to a light inextensible string, use energy conservation and the inward component of Newton’s second law. At the top, T+mg=mv²/r; at the bottom, T−mg=mv²/r. A string cannot push.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(v^2=u^2-2gh,\\quad v_{\\rm top}^2\\geq gr,\\quad u_{\\rm bottom}^2\\geq5gr\\)</div><h4>16.1 Hooke’s law</h4><p>Within the elastic limit, the tension in a stretched elastic string is proportional to extension x. For modulus of elasticity λ and natural length l, k=λ/l. A light elastic string becomes slack when its length is below l; an ideal spring can also compress.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(T=\\frac{\\lambda x}{l}=kx\\quad(x\\geq0)\\)</div><h4>16.2 Elastic potential energy</h4><p>Work done stretching a Hookean elastic object from its natural length is the area under its force–extension graph. Integrate kx to obtain elastic potential energy. Between two extensions use the difference of their squared terms.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(E_e=\\int_0^x ks\\,ds=\\frac12kx^2=\\frac{\\lambda x^2}{2l}\\)</div><h4>16.3 The work–energy principle</h4><p>The work–energy principle says net work equals change in kinetic energy. If gravity and ideal elastic forces are included in potential energy, only other forces contribute work to the change in total mechanical energy. Turning points have zero speed, not necessarily zero acceleration.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\Delta K=W_{\\rm net},\\quad \\Delta(K+mgh+\\tfrac12kx^2)=W_{\\rm other}\\)</div><h4>17.1 Acceleration with respect to time</h4><p>If acceleration is a function of time, integrate it to obtain velocity, then integrate velocity to obtain displacement. Use initial conditions at each integration step. For a constant mass a=F(t)/m.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(v(t)=v_0+\\int_0^t a(s)\\,ds,\\quad x(t)=x_0+\\int_0^t v(s)\\,ds\\)</div><h4>17.2 Acceleration with respect to displacement</h4><p>When acceleration depends on displacement, use the chain rule a=dv/dt=v dv/dx. Integrate with respect to position, using initial speed to determine the constant. Choose the sign of velocity from the actual direction of motion.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(a=v\\frac{dv}{dx},\\quad v^2=u^2+2\\int_{x_0}^x a(s)\\,ds\\)</div><h4>18.1 Impulse and the conservation of momentum</h4><p>Impulse is the time integral of force and equals change in momentum. In an isolated system total vector momentum is conserved. For a direct impact the coefficient of restitution is separation speed divided by approach speed along the line of impact.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\mathbf J=\\Delta\\mathbf p,\\quad m_1u_1+m_2u_2=m_1v_1+m_2v_2,\\quad v_2-v_1=e(u_1-u_2)\\)</div><h4>18.2 Oblique collisions and other examples</h4><p>For smooth oblique impact, resolve velocities into normal and tangential components relative to the contact surface or line of centres. The tangential component is unchanged because there is no tangential impulse. Apply restitution only in the normal direction; conserve system momentum when external impulse is negligible.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(v_n=-eu_n\\ \\text{(fixed smooth wall)},\\quad v_t=u_t,\\quad |\\mathbf v|=\\sqrt{v_n^2+v_t^2}\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Launch from ground with horizontal velocity 7 m/s and vertical velocity 12 m/s; g=10 m/s². Find flight time to ground.</p><p>T=2uᵧ/g=2×12/10=2.4.</p><p><b>Answer: 2.4 s</b></p><h4>Example 2</h4><p>Launch from ground with horizontal velocity 7 m/s and vertical velocity 12 m/s; g=10 m/s². Find the coefficient of x² in y(x).</p><p>Eliminate t=x/7; coefficient=−5/7²=-0.102.</p><p><b>Answer: -0.102</b></p><h4>Example 3</h4><p>A 12 N upward force acts 3 m right of a pivot. Find anticlockwise moment.</p><p>M=Fd=12×3=36.</p><p><b>Answer: 36 N m</b></p><h4>Example 4</h4><p>Masses 2 kg and 4 kg lie at x=0 and x=4 m. Find centre of mass x.</p><p>x̄=(0+4×4)/6=2.6667.</p><p><b>Answer: 2.6667 m</b></p><h4>Example 5</h4><p>Uniform solid has radius r(x)=2·(x/4)^1 for 0≤x≤4 m. Find centroid x.</p><p>A∝x^2; x̄=(∫x^3dx)/(∫x^2dx)=3/4×4=3.</p><p><b>Answer: 3 m</b></p><h4>Example 6</h4><p>A uniform beam of length 8 m and weight 24 N rests on supports at both ends. A 12 N load is 3 m from left. Find right reaction.</p><p>Moments about left: Rᵣ×8=24×4+12×3; Rᵣ=16.5. Vertical balance: Rₗ=19.5, sum=36.</p><p><b>Answer: 16.5 N</b></p><h4>Example 7</h4><p>A 2 kg particle moves in radius 3 m at angular speed 2 rad/s. Find speed.</p><p>v=rω=3×2=6.</p><p><b>Answer: 6 m/s</b></p><h4>Example 8</h4><p>A conical pendulum of length 3 m and mass 2 kg makes 30° with the vertical; g=10. Find radius.</p><p>r=l sin30°=1.5.</p><p><b>Answer: 1.5 m</b></p><h4>Example 9</h4><p>A 2 kg particle on a light string of length 2 m moves in a vertical circle; bottom speed √120 m/s; g=10. Find speed at the top.</p><p>Energy: v²=u²−4gr=40, v=6.3246.</p><p><b>Answer: 6.3246 m/s</b></p><h4>Example 10</h4><p>An elastic string of natural length 1 m has stiffness 30 N/m and extension 0.2 m. Find tension.</p><p>T=kx=30×0.2=6.</p><p><b>Answer: 6 N</b></p><h4>Example 11</h4><p>A Hookean spring has stiffness 30 N/m; x=0.2 m. Find elastic energy at x.</p><p>E=½kx²=0.6.</p><p><b>Answer: 0.6 J</b></p><h4>Example 12</h4><p>A 2 kg block attached to an ideal spring (k=30 N/m) on a smooth horizontal surface is released from rest at extension 0.2 m. Find speed at natural length.</p><p>½mv²=½kx²; v=0.7746.</p><p><b>Answer: 0.7746 m/s</b></p><h4>Example 13</h4><p>A particle has a(t)=2t m/s² and v(0)=3 m/s. At t=2.5 s find velocity.</p><p>v=u+∫At dt=3+2t²/2=9.25.</p><p><b>Answer: 9.25 m/s</b></p><h4>Example 14</h4><p>A particle moves in positive x with a(x)=2x m/s², v(0)=4 m/s. At x=3 m find speed.</p><p>v²=u²+2∫Ax dx=34; speed=5.831.</p><p><b>Answer: 5.831 m/s</b></p><h4>Example 15</h4><p>On a smooth line, A (2 kg) moving at 5 m/s hits stationary B (3 kg); e=0.5. Find A’s final signed velocity.</p><p>Momentum: 2vA+3vB=10. Restitution: vB−vA=2.5. Solve vA=0.5, vB=3; impulse on B=9.</p><p><b>Answer: 0.5 m/s</b></p><h4>Example 16</h4><p>A 2 kg ball hits a fixed smooth wall with normal velocity +6 m/s and tangential velocity +3 m/s; e=0.5. Find outgoing normal velocity.</p><p>vₙ=−e uₙ=-3, vₜ=3; speed=√(vₙ²+vₜ²)=4.2426; Jₙ=m(vₙ−uₙ)=-18.</p><p><b>Answer: -3 m/s</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>The vertical velocity, not the total speed, is zero at the highest point. Equal launch and landing heights are required for T=2uᵧ/g.</li><li>The trajectory equation describes position, not time or speed. The range formula assumes equal heights.</li><li>Use the perpendicular distance, not the distance to the application point unless the force is perpendicular.</li><li>Centres of mass are not always inside the material; weight by mass, not just the number of pieces.</li><li>A solid cone has centre of mass h/4 from the base, not h/3 (which is the centroid of a triangular lamina measured from its base).</li><li>A zero resultant force alone does not guarantee equilibrium. Check whether each reaction is physically admissible.</li><li>Centripetal force is a name for the inward resultant, not an extra force to add to the diagram.</li><li>The radius is not the string length. For a banked road θ is the banking angle to the horizontal.</li><li>The minimum speed condition is for a string or suitable inside track, not a rigid rod capable of compression.</li><li>Extension is the current length minus natural length. λ is measured in newtons, whereas k is in N/m.</li><li>Do not use final tension times extension: the force increases from zero.</li><li>Avoid counting elastic or gravitational work twice when potential energy is already included.</li><li>Displacement may be negative; total distance is the integral of speed, splitting at velocity zeros if necessary.</li><li>A negative calculated v² means that position is inaccessible on the assumed motion branch.</li><li>Momentum conservation does not imply kinetic energy conservation. Use signed velocities.</li><li>Angles measured to the wall and to its normal are complementary. Do not multiply the total speed by e unless the impact is normal.</li></ul><h3>05 · Independent practice</h3><p>Draw a diagram, state the sign convention and assumptions, use consistent SI units, and check whether your result is physically possible. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>跨章节综合复习 3</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：竖直平面内的运动</li><li>理解、建模并解决：轨迹的直角坐标方程</li><li>理解、建模并解决：力矩</li><li>理解、建模并解决：细杆与薄片的质心</li><li>理解、建模并解决：立体的质心</li><li>理解、建模并解决：物体的平衡</li><li>理解、建模并解决：水平圆周运动</li><li>理解、建模并解决：三维情形</li><li>理解、建模并解决：竖直圆周运动</li><li>理解、建模并解决：胡克定律</li><li>理解、建模并解决：弹性势能</li><li>理解、建模并解决：功—能原理</li><li>理解、建模并解决：加速度与时间的关系</li><li>理解、建模并解决：加速度与位移的关系</li><li>理解、建模并解决：冲量与动量守恒</li><li>理解、建模并解决：斜碰撞及其他例子</li></ul><h3>02 · 核心知识与推导思路</h3><h4>13.1 竖直平面内的运动</h4><p>忽略空气阻力且重力加速度恒定，将初速度分解为水平与竖直分量。水平方向匀速，竖直方向加速度为 −g；两方向共用同一个时间。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(x=u_x t,\\quad y=y_0+u_y t-\\frac12gt^2,\\quad v_y=u_y-gt\\)</div><h4>13.2 轨迹的直角坐标方程</h4><p>当水平初速度非零时，由 x=u cosθ·t 消去时间，轨迹为抛物线。将目标坐标代入轨迹方程；切线斜率等于 vᵧ/vₓ。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(y=y_0+x\\tan\\theta-\\frac{gx^2}{2u^2\\cos^2\\theta},\\quad \\frac{dy}{dx}=\\frac{v_y}{v_x}\\)</div><h4>14.1 力矩</h4><p>力矩描述力相对于指定点的转动效应，大小等于力与力的作用线到该点的垂距之积。平面问题统一顺、逆时针符号；力偶矩与参考点无关。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(M=Fd_\\perp,\\quad M_z=xF_y-yF_x\\)</div><h4>14.2 细杆与薄片的质心</h4><p>均匀细杆或薄片可用各部分质量加权平均，也可对长度或面积积分。挖孔应减去该部分质量及其一阶矩。均匀三角形薄片质心为三个顶点坐标的平均。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\bar x=\\frac{\\sum m_i x_i}{\\sum m_i}=\\frac{\\int x\\,dm}{\\int dm},\\quad \\bar y=\\frac{\\int y\\,dm}{\\int dm}\\)</div><h4>14.3 立体的质心</h4><p>将均匀立体沿轴切成薄片，截面积 A(x) 对应体积 A(x)dx，一阶矩为 xA(x)dx。绕 x 轴旋转时 A=πr²，对称性使质心位于轴上。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\bar x=\\frac{\\int_a^b xA(x)\\,dx}{\\int_a^b A(x)\\,dx},\\quad A(x)=\\pi r(x)^2\\)</div><h4>14.4 物体的平衡</h4><p>静止刚体平衡要求合力与合力矩均为零。画出重力（通过质心）、接触反力及摩擦力。临界平衡时摩擦力大小为 μR，非临界时可能更小。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\sum F_x=0,\\quad\\sum F_y=0,\\quad\\sum M=0,\\quad |F_f|\\leq\\mu R\\)</div><h4>15.1 水平圆周运动</h4><p>匀速圆周运动速率恒定但速度方向不断改变。加速度指向圆心，径向合力为 mv²/r。角速度单位为弧度每秒。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(v=r\\omega,\\quad a_r=\\frac{v^2}{r}=r\\omega^2,\\quad T=\\frac{2\\pi}{\\omega}\\)</div><h4>15.2 三维情形</h4><p>圆锥摆的摆球沿水平圆运动。绳与竖直方向夹角 θ，半径为 l sinθ；竖直加速度为零，张力水平分量提供向心加速度。光滑倾斜弯道可类似分解支持力。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(T\\cos\\theta=mg,\\quad T\\sin\\theta=mv^2/r,\\quad v^2=rg\\tan\\theta\\)</div><h4>15.3 竖直圆周运动</h4><p>竖直圆周运动的速率随高度改变。轻质不可伸长绳约束的质点满足机械能守恒和径向牛顿第二定律。最高点 T+mg=mv²/r，最低点 T−mg=mv²/r。绳不能提供推力。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(v^2=u^2-2gh,\\quad v_{\\rm top}^2\\geq gr,\\quad u_{\\rm bottom}^2\\geq5gr\\)</div><h4>16.1 胡克定律</h4><p>在弹性限度内，拉伸的弹性绳张力与伸长量 x 成正比。弹性模量 λ、原长 l 给出 k=λ/l。弹性绳长度小于原长时松弛；理想弹簧还可受压。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(T=\\frac{\\lambda x}{l}=kx\\quad(x\\geq0)\\)</div><h4>16.2 弹性势能</h4><p>将胡克弹性物体从原长拉伸所做的功是力—伸长图下的面积。积分 kx 得弹性势能；两个伸长量之间用平方项的差。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(E_e=\\int_0^x ks\\,ds=\\frac12kx^2=\\frac{\\lambda x^2}{2l}\\)</div><h4>16.3 功—能原理</h4><p>功—能原理：合力做功等于动能变化。将重力与理想弹性力计入势能后，其他力做功等于机械能变化。转折点速度为零，但加速度未必为零。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\Delta K=W_{\\rm net},\\quad \\Delta(K+mgh+\\tfrac12kx^2)=W_{\\rm other}\\)</div><h4>17.1 加速度与时间的关系</h4><p>加速度是时间函数时，先积分得到速度，再积分得到位移。每次积分都要使用初始条件。质量恒定时 a=F(t)/m。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(v(t)=v_0+\\int_0^t a(s)\\,ds,\\quad x(t)=x_0+\\int_0^t v(s)\\,ds\\)</div><h4>17.2 加速度与位移的关系</h4><p>加速度依赖位移时用链式法则 a=dv/dt=v dv/dx。对位置积分，并用初速度确定常数；根据运动实际方向选择速度的符号。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(a=v\\frac{dv}{dx},\\quad v^2=u^2+2\\int_{x_0}^x a(s)\\,ds\\)</div><h4>18.1 冲量与动量守恒</h4><p>冲量是力对时间的积分，等于动量变化。孤立系统的总矢量动量守恒。正碰的恢复系数为沿碰撞法线的分离速率与接近速率之比。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\mathbf J=\\Delta\\mathbf p,\\quad m_1u_1+m_2u_2=m_1v_1+m_2v_2,\\quad v_2-v_1=e(u_1-u_2)\\)</div><h4>18.2 斜碰撞及其他例子</h4><p>光滑斜碰时相对于接触面（或球心连线）分解速度为法向和切向。无切向冲量，切向分量不变；恢复系数仅用于法向，外冲量可忽略时系统动量守恒。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(v_n=-eu_n\\ \\text{(fixed smooth wall)},\\quad v_t=u_t,\\quad |\\mathbf v|=\\sqrt{v_n^2+v_t^2}\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>从地面抛出，水平初速度 7 m/s、竖直初速度 12 m/s，g=10 m/s²。求落地时间。</p><p>由 y=0 得 T=2uᵧ/g=2.4。</p><p><b>答案: 2.4 s</b></p><h4>例题 2</h4><p>从地面抛出，水平初速度 7 m/s、竖直初速度 12 m/s，g=10 m/s²。求 y(x) 中 x² 的系数。</p><p>消去 t=x/7，二次项系数 −5/uₓ²=-0.102。</p><p><b>答案: -0.102</b></p><h4>例题 3</h4><p>支点右侧 3 m 处施加向上 12 N 的力，求逆时针力矩。</p><p>M=Fd=12×3=36。</p><p><b>答案: 36 N m</b></p><h4>例题 4</h4><p>质量 2 kg、4 kg 位于 x=0 与 x=4 m，求质心横坐标。</p><p>质量加权平均 x̄=2.6667。</p><p><b>答案: 2.6667 m</b></p><h4>例题 5</h4><p>均匀旋转体半径 r(x)=2·(x/4)^1，0≤x≤4 m，求质心 x。</p><p>截面积正比于 x^2，对 xA 与 A 积分取比得 3。</p><p><b>答案: 3 m</b></p><h4>例题 6</h4><p>长 8 m、重 24 N 的均匀梁两端支撑，12 N 载荷距左端 3 m。求右端支持力。</p><p>对左端取矩：Rᵣ=16.5；竖直平衡 Rₗ=19.5，合支持力=36。</p><p><b>答案: 16.5 N</b></p><h4>例题 7</h4><p>2 kg 质点以角速度 2 rad/s 沿半径 3 m 圆周运动，求速率。</p><p>v=rω=6。</p><p><b>答案: 6 m/s</b></p><h4>例题 8</h4><p>圆锥摆绳长 3 m、质量 2 kg，与竖直夹角 30°，g=10。求半径。</p><p>r=l sin30°=1.5。</p><p><b>答案: 1.5 m</b></p><h4>例题 9</h4><p>2 kg 质点由长 2 m 轻绳约束做竖直圆周运动，最低点速率 √120 m/s，g=10。求最高点速率。</p><p>机械能守恒 v²=u²−4gr，v=6.3246。</p><p><b>答案: 6.3246 m/s</b></p><h4>例题 10</h4><p>弹性绳原长 1 m，劲度系数 30 N/m，伸长量 0.2 m。求张力。</p><p>T=kx=6。</p><p><b>答案: 6 N</b></p><h4>例题 11</h4><p>胡克弹簧劲度系数 30 N/m，x=0.2 m。求在 x 处的弹性势能。</p><p>E=½kx²=0.6。</p><p><b>答案: 0.6 J</b></p><h4>例题 12</h4><p>2 kg 物块在光滑水平面上与劲度 30 N/m 的理想弹簧相连，从伸长 0.2 m 处静止释放。求到达原长时的速率。</p><p>机械能守恒 ½mv²=½kx²，v=0.7746。</p><p><b>答案: 0.7746 m/s</b></p><h4>例题 13</h4><p>质点 a(t)=2t m/s²，v(0)=3 m/s，在 t=2.5 s 求速度。</p><p>v=u+∫At dt=9.25。</p><p><b>答案: 9.25 m/s</b></p><h4>例题 14</h4><p>质点沿 x 正向运动，a(x)=2x m/s²，v(0)=4 m/s。在 x=3 m 求速率。</p><p>v²=u²+2∫Ax dx，速率=5.831。</p><p><b>答案: 5.831 m/s</b></p><h4>例题 15</h4><p>光滑直线上 A（2 kg）以 5 m/s 撞静止 B（3 kg），e=0.5。求 A 碰后带符号速度。</p><p>动量守恒：2vA+3vB=10；恢复系数：vB−vA=2.5。联立得 vA=0.5、vB=3；B 的冲量=9。</p><p><b>答案: 0.5 m/s</b></p><h4>例题 16</h4><p>2 kg 球与固定光滑墙斜碰，碰前法向速度 +6 m/s、切向速度 +3 m/s，e=0.5。求碰后法向速度。</p><p>法向 vₙ=−e uₙ=-3，切向 vₜ=3；速率=4.2426；法向冲量 Jₙ=m(vₙ−uₙ)=-18。</p><p><b>答案: -3 m/s</b></p><h3>04 · 易错点与建模假设</h3><ul><li>最高点竖直速度为零，但总速度通常不为零。只有起落高度相同，飞行时间才为 2uᵧ/g。</li><li>轨迹方程描述位置，而不是时间或速度；射程公式要求起落高度相同。</li><li>使用垂直力臂，不一定是到作用点的距离。</li><li>质心不一定在材料内部；应按质量加权而不是按块数平均。</li><li>实心圆锥质心距底面 h/4，而非三角形薄片的 h/3。</li><li>合力为零并不足以保证平衡；还应检查反力是否符合物理约束。</li><li>向心力是径向合力的名称，不是需要额外添加的一种力。</li><li>圆周半径不等于绳长；倾斜弯道的 θ 指路面与水平面的夹角。</li><li>最小速率条件适用于绳或相应内侧轨道，不适用于可受压的刚性杆。</li><li>伸长量为现长减原长。λ 单位为 N，k 单位为 N/m。</li><li>不能用末张力直接乘伸长量，因为力从零逐渐增大。</li><li>若已计入弹性势能或重力势能，不要再次把相应的力做功计入。</li><li>位移可为负；总路程应对速率积分，必要时在速度为零处分段。</li><li>若算得 v² 为负，说明该运动分支无法到达该位置。</li><li>动量守恒不代表动能守恒；必须使用带符号的速度。</li><li>与壁面和法线的夹角互余。只有正碰时才可将总速率直接乘 e。</li></ul><h3>05 · 自主练习</h3><p>画示意图、注明正方向与建模假设、统一国际单位，并检查结果是否符合物理约束。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "cross-review-3-q01",
      "question": {
        "en": "Launch from ground with horizontal velocity 11 m/s and vertical velocity 20 m/s; g=10 m/s². Find flight time to ground.",
        "zh": "从地面抛出，水平初速度 11 m/s、竖直初速度 20 m/s，g=10 m/s²。求落地时间。"
      },
      "options": [
        {
          "en": "5 s",
          "zh": "5 s"
        },
        {
          "en": "6 s",
          "zh": "6 s"
        },
        {
          "en": "3 s",
          "zh": "3 s"
        },
        {
          "en": "4 s",
          "zh": "4 s"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "T=2uᵧ/g=2×20/10=4.",
        "zh": "由 y=0 得 T=2uᵧ/g=4。"
      }
    },
    {
      "id": "cross-review-3-q02",
      "question": {
        "en": "Launch from ground with horizontal velocity 11 m/s and vertical velocity 20 m/s; g=10 m/s². Find the coefficient of x² in y(x). (Choose the closest value.)",
        "zh": "从地面抛出，水平初速度 11 m/s、竖直初速度 20 m/s，g=10 m/s²。求 y(x) 中 x² 的系数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.2087",
          "zh": "0.2087"
        },
        {
          "en": "-0.2913",
          "zh": "-0.2913"
        },
        {
          "en": "-0.0413",
          "zh": "-0.0413"
        },
        {
          "en": "0.4587",
          "zh": "0.4587"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Eliminate t=x/11; coefficient=−5/11²=-0.0413.",
        "zh": "消去 t=x/11，二次项系数 −5/uₓ²=-0.0413。"
      }
    },
    {
      "id": "cross-review-3-q03",
      "question": {
        "en": "A 20 N upward force acts 7 m right of a pivot. Find anticlockwise moment.",
        "zh": "支点右侧 7 m 处施加向上 20 N 的力，求逆时针力矩。"
      },
      "options": [
        {
          "en": "210 N m",
          "zh": "210 N m"
        },
        {
          "en": "105 N m",
          "zh": "105 N m"
        },
        {
          "en": "175 N m",
          "zh": "175 N m"
        },
        {
          "en": "140 N m",
          "zh": "140 N m"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "M=Fd=20×7=140.",
        "zh": "M=Fd=20×7=140。"
      }
    },
    {
      "id": "cross-review-3-q04",
      "question": {
        "en": "Masses 6 kg and 12 kg lie at x=0 and x=8 m. Find centre of mass x. (Choose the closest value.)",
        "zh": "质量 6 kg、12 kg 位于 x=0 与 x=8 m，求质心横坐标。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "5.3333 m",
          "zh": "5.3333 m"
        },
        {
          "en": "4 m",
          "zh": "4 m"
        },
        {
          "en": "8 m",
          "zh": "8 m"
        },
        {
          "en": "6.6667 m",
          "zh": "6.6667 m"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "x̄=(0+12×8)/18=5.3333.",
        "zh": "质量加权平均 x̄=5.3333。"
      }
    },
    {
      "id": "cross-review-3-q05",
      "question": {
        "en": "Uniform solid has radius r(x)=6·(x/8)^1 for 0≤x≤8 m. Find centroid x.",
        "zh": "均匀旋转体半径 r(x)=6·(x/8)^1，0≤x≤8 m，求质心 x。"
      },
      "options": [
        {
          "en": "9 m",
          "zh": "9 m"
        },
        {
          "en": "6 m",
          "zh": "6 m"
        },
        {
          "en": "7.5 m",
          "zh": "7.5 m"
        },
        {
          "en": "4.5 m",
          "zh": "4.5 m"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "A∝x^2; x̄=(∫x^3dx)/(∫x^2dx)=3/4×8=6.",
        "zh": "截面积正比于 x^2，对 xA 与 A 积分取比得 6。"
      }
    },
    {
      "id": "cross-review-3-q06",
      "question": {
        "en": "A uniform beam of length 16 m and weight 40 N rests on supports at both ends. A 20 N load is 7 m from left. Find right reaction.",
        "zh": "长 16 m、重 40 N 的均匀梁两端支撑，20 N 载荷距左端 7 m。求右端支持力。"
      },
      "options": [
        {
          "en": "21.5625 N",
          "zh": "21.5625 N"
        },
        {
          "en": "28.75 N",
          "zh": "28.75 N"
        },
        {
          "en": "43.125 N",
          "zh": "43.125 N"
        },
        {
          "en": "35.9375 N",
          "zh": "35.9375 N"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Moments about left: Rᵣ×16=40×8+20×7; Rᵣ=28.75. Vertical balance: Rₗ=31.25, sum=60.",
        "zh": "对左端取矩：Rᵣ=28.75；竖直平衡 Rₗ=31.25，合支持力=60。"
      }
    },
    {
      "id": "cross-review-3-q07",
      "question": {
        "en": "A 2 kg particle moves in radius 7 m at angular speed 6 rad/s. Find speed.",
        "zh": "2 kg 质点以角速度 6 rad/s 沿半径 7 m 圆周运动，求速率。"
      },
      "options": [
        {
          "en": "31.5 m/s",
          "zh": "31.5 m/s"
        },
        {
          "en": "63 m/s",
          "zh": "63 m/s"
        },
        {
          "en": "52.5 m/s",
          "zh": "52.5 m/s"
        },
        {
          "en": "42 m/s",
          "zh": "42 m/s"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "v=rω=7×6=42.",
        "zh": "v=rω=42。"
      }
    },
    {
      "id": "cross-review-3-q08",
      "question": {
        "en": "A conical pendulum of length 7 m and mass 6 kg makes 30° with the vertical; g=10. Find radius.",
        "zh": "圆锥摆绳长 7 m、质量 6 kg，与竖直夹角 30°，g=10。求半径。"
      },
      "options": [
        {
          "en": "2.625 m",
          "zh": "2.625 m"
        },
        {
          "en": "5.25 m",
          "zh": "5.25 m"
        },
        {
          "en": "4.375 m",
          "zh": "4.375 m"
        },
        {
          "en": "3.5 m",
          "zh": "3.5 m"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "r=l sin30°=3.5.",
        "zh": "r=l sin30°=3.5。"
      }
    },
    {
      "id": "cross-review-3-q09",
      "question": {
        "en": "A 2 kg particle on a light string of length 6 m moves in a vertical circle; bottom speed √360 m/s; g=10. Find speed at the top. (Choose the closest value.)",
        "zh": "2 kg 质点由长 6 m 轻绳约束做竖直圆周运动，最低点速率 √360 m/s，g=10。求最高点速率。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "10.9545 m/s",
          "zh": "10.9545 m/s"
        },
        {
          "en": "13.6931 m/s",
          "zh": "13.6931 m/s"
        },
        {
          "en": "8.2158 m/s",
          "zh": "8.2158 m/s"
        },
        {
          "en": "16.4317 m/s",
          "zh": "16.4317 m/s"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Energy: v²=u²−4gr=120, v=10.9545.",
        "zh": "机械能守恒 v²=u²−4gr，v=10.9545。"
      }
    },
    {
      "id": "cross-review-3-q10",
      "question": {
        "en": "An elastic string of natural length 1 m has stiffness 70 N/m and extension 0.6 m. Find tension.",
        "zh": "弹性绳原长 1 m，劲度系数 70 N/m，伸长量 0.6 m。求张力。"
      },
      "options": [
        {
          "en": "42 N",
          "zh": "42 N"
        },
        {
          "en": "31.5 N",
          "zh": "31.5 N"
        },
        {
          "en": "52.5 N",
          "zh": "52.5 N"
        },
        {
          "en": "63 N",
          "zh": "63 N"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "T=kx=70×0.6=42.",
        "zh": "T=kx=42。"
      }
    },
    {
      "id": "cross-review-3-q11",
      "question": {
        "en": "A Hookean spring has stiffness 70 N/m; x=0.6 m. Find elastic energy at x.",
        "zh": "胡克弹簧劲度系数 70 N/m，x=0.6 m。求在 x 处的弹性势能。"
      },
      "options": [
        {
          "en": "12.6 J",
          "zh": "12.6 J"
        },
        {
          "en": "9.45 J",
          "zh": "9.45 J"
        },
        {
          "en": "15.75 J",
          "zh": "15.75 J"
        },
        {
          "en": "18.9 J",
          "zh": "18.9 J"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "E=½kx²=12.6.",
        "zh": "E=½kx²=12.6。"
      }
    },
    {
      "id": "cross-review-3-q12",
      "question": {
        "en": "A 2 kg block attached to an ideal spring (k=70 N/m) on a smooth horizontal surface is released from rest at extension 0.6 m. Find speed at natural length. (Choose the closest value.)",
        "zh": "2 kg 物块在光滑水平面上与劲度 70 N/m 的理想弹簧相连，从伸长 0.6 m 处静止释放。求到达原长时的速率。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "4.4371 m/s",
          "zh": "4.4371 m/s"
        },
        {
          "en": "5.3245 m/s",
          "zh": "5.3245 m/s"
        },
        {
          "en": "3.5496 m/s",
          "zh": "3.5496 m/s"
        },
        {
          "en": "2.6622 m/s",
          "zh": "2.6622 m/s"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "½mv²=½kx²; v=3.5496.",
        "zh": "机械能守恒 ½mv²=½kx²，v=3.5496。"
      }
    },
    {
      "id": "cross-review-3-q13",
      "question": {
        "en": "A particle has a(t)=6t m/s² and v(0)=7 m/s. At t=4.5 s find velocity.",
        "zh": "质点 a(t)=6t m/s²，v(0)=7 m/s，在 t=4.5 s 求速度。"
      },
      "options": [
        {
          "en": "84.6875 m/s",
          "zh": "84.6875 m/s"
        },
        {
          "en": "67.75 m/s",
          "zh": "67.75 m/s"
        },
        {
          "en": "50.8125 m/s",
          "zh": "50.8125 m/s"
        },
        {
          "en": "101.625 m/s",
          "zh": "101.625 m/s"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "v=u+∫At dt=7+6t²/2=67.75.",
        "zh": "v=u+∫At dt=67.75。"
      }
    },
    {
      "id": "cross-review-3-q14",
      "question": {
        "en": "A particle moves in positive x with a(x)=6x m/s², v(0)=8 m/s. At x=7 m find speed. (Choose the closest value.)",
        "zh": "质点沿 x 正向运动，a(x)=6x m/s²，v(0)=8 m/s。在 x=7 m 求速率。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "23.6511 m/s",
          "zh": "23.6511 m/s"
        },
        {
          "en": "14.1907 m/s",
          "zh": "14.1907 m/s"
        },
        {
          "en": "18.9209 m/s",
          "zh": "18.9209 m/s"
        },
        {
          "en": "28.3813 m/s",
          "zh": "28.3813 m/s"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "v²=u²+2∫Ax dx=358; speed=18.9209.",
        "zh": "v²=u²+2∫Ax dx，速率=18.9209。"
      }
    },
    {
      "id": "cross-review-3-q15",
      "question": {
        "en": "On a smooth line, A (6 kg) moving at 9 m/s hits stationary B (7 kg); e=0.5. Find A’s final signed velocity. (Choose the closest value.)",
        "zh": "光滑直线上 A（6 kg）以 9 m/s 撞静止 B（7 kg），e=0.5。求 A 碰后带符号速度。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1.7308 m/s",
          "zh": "1.7308 m/s"
        },
        {
          "en": "2.1635 m/s",
          "zh": "2.1635 m/s"
        },
        {
          "en": "1.2981 m/s",
          "zh": "1.2981 m/s"
        },
        {
          "en": "2.5962 m/s",
          "zh": "2.5962 m/s"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Momentum: 6vA+7vB=54. Restitution: vB−vA=4.5. Solve vA=1.7308, vB=6.2308; impulse on B=43.6154.",
        "zh": "动量守恒：6vA+7vB=54；恢复系数：vB−vA=4.5。联立得 vA=1.7308、vB=6.2308；B 的冲量=43.6154。"
      }
    },
    {
      "id": "cross-review-3-q16",
      "question": {
        "en": "A 2 kg ball hits a fixed smooth wall with normal velocity +14 m/s and tangential velocity +7 m/s; e=0.5. Find outgoing normal velocity.",
        "zh": "2 kg 球与固定光滑墙斜碰，碰前法向速度 +14 m/s、切向速度 +7 m/s，e=0.5。求碰后法向速度。"
      },
      "options": [
        {
          "en": "-7 m/s",
          "zh": "-7 m/s"
        },
        {
          "en": "-8.75 m/s",
          "zh": "-8.75 m/s"
        },
        {
          "en": "-5.25 m/s",
          "zh": "-5.25 m/s"
        },
        {
          "en": "-3.5 m/s",
          "zh": "-3.5 m/s"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "vₙ=−e uₙ=-7, vₜ=7; speed=√(vₙ²+vₜ²)=9.8995; Jₙ=m(vₙ−uₙ)=-42.",
        "zh": "法向 vₙ=−e uₙ=-7，切向 vₜ=7；速率=9.8995；法向冲量 Jₙ=m(vₙ−uₙ)=-42。"
      }
    },
    {
      "id": "cross-review-3-q17",
      "question": {
        "en": "Launch from ground with horizontal velocity 11 m/s and vertical velocity 20 m/s; g=10 m/s². Find maximum height.",
        "zh": "从地面抛出，水平初速度 11 m/s、竖直初速度 20 m/s，g=10 m/s²。求最大高度。"
      },
      "options": [
        {
          "en": "30 m",
          "zh": "30 m"
        },
        {
          "en": "15 m",
          "zh": "15 m"
        },
        {
          "en": "20 m",
          "zh": "20 m"
        },
        {
          "en": "25 m",
          "zh": "25 m"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "At vᵧ=0, H=uᵧ²/(2g)=20.",
        "zh": "最高点 vᵧ=0，H=uᵧ²/(2g)=20。"
      }
    },
    {
      "id": "cross-review-3-q18",
      "question": {
        "en": "Launch from ground with horizontal velocity 11 m/s and vertical velocity 20 m/s; g=10 m/s². Find height at x=11 m.",
        "zh": "从地面抛出，水平初速度 11 m/s、竖直初速度 20 m/s，g=10 m/s²。求 x=11 m 时的高度。"
      },
      "options": [
        {
          "en": "11.25 m",
          "zh": "11.25 m"
        },
        {
          "en": "15 m",
          "zh": "15 m"
        },
        {
          "en": "18.75 m",
          "zh": "18.75 m"
        },
        {
          "en": "22.5 m",
          "zh": "22.5 m"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "t=x/uₓ=1; y=20−5=15.",
        "zh": "t=x/uₓ=1，y=20−5=15。"
      }
    },
    {
      "id": "cross-review-3-q19",
      "question": {
        "en": "A force of 20 N acts at 30° above a 7 m horizontal lever. Find moment magnitude.",
        "zh": "20 N 的力与长 7 m 的水平杠杆夹角 30°，求力矩大小。"
      },
      "options": [
        {
          "en": "105 N m",
          "zh": "105 N m"
        },
        {
          "en": "70 N m",
          "zh": "70 N m"
        },
        {
          "en": "52.5 N m",
          "zh": "52.5 N m"
        },
        {
          "en": "87.5 N m",
          "zh": "87.5 N m"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "M=Fd sin30°=70.",
        "zh": "M=Fd sin30°=70。"
      }
    },
    {
      "id": "cross-review-3-q20",
      "question": {
        "en": "A uniform triangular lamina has vertices (0,0), (8,0), (0,7) m. Find centroid x. (Choose the closest value.)",
        "zh": "均匀三角形薄片顶点为 (0,0)、(8,0)、(0,7) m，求质心横坐标。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "3.3333 m",
          "zh": "3.3333 m"
        },
        {
          "en": "4 m",
          "zh": "4 m"
        },
        {
          "en": "2.6667 m",
          "zh": "2.6667 m"
        },
        {
          "en": "2 m",
          "zh": "2 m"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "x̄=(0+8+0)/3=2.6667.",
        "zh": "三角形质心为顶点平均，x̄=2.6667。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Motion in the vertical plane",
        "zh": "1. 竖直平面内的运动"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>From a platform 10 m above ground a particle is projected with components (14, 5) m/s. g=10. Find time to ground.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>从高 10 m 平台抛出质点，初速度分量 (14, 5) m/s，g=10。求落地时间。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Set y=10+5t−5t²=0; positive root t=2.</p><p><b>Answer: 2 s</b></p>",
        "zh": "<p>令 y=10+5t−5t²=0，取正根 t=2。</p><p><b>答案：2 s</b></p>"
      }
    },
    {
      "title": {
        "en": "2. The Cartesian equation of the trajectory",
        "zh": "2. 轨迹的直角坐标方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Launch from ground with horizontal velocity 16 m/s and vertical velocity 30 m/s; g=10 m/s². Find the coefficient of x² in y(x).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>从地面抛出，水平初速度 16 m/s、竖直初速度 30 m/s，g=10 m/s²。求 y(x) 中 x² 的系数。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Eliminate t=x/16; coefficient=−5/16²=-0.0195.</p><p><b>Answer: -0.0195</b></p>",
        "zh": "<p>消去 t=x/16，二次项系数 −5/uₓ²=-0.0195。</p><p><b>答案：-0.0195</b></p>"
      }
    },
    {
      "title": {
        "en": "3. The moment of a force",
        "zh": "3. 力矩"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A 30 N upward force acts 12 m right of a pivot. Find anticlockwise moment.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>支点右侧 12 m 处施加向上 30 N 的力，求逆时针力矩。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>M=Fd=30×12=360.</p><p><b>Answer: 360 N m</b></p>",
        "zh": "<p>M=Fd=30×12=360。</p><p><b>答案：360 N m</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Centres of mass of rods and laminas",
        "zh": "4. 细杆与薄片的质心"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Masses 11 kg and 22 kg lie at x=0 and x=13 m. Find centre of mass x.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>质量 11 kg、22 kg 位于 x=0 与 x=13 m，求质心横坐标。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>x̄=(0+22×13)/33=8.6667.</p><p><b>Answer: 8.6667 m</b></p>",
        "zh": "<p>质量加权平均 x̄=8.6667。</p><p><b>答案：8.6667 m</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Centres of mass of solids",
        "zh": "5. 立体的质心"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Uniform solid has radius r(x)=11·(x/13)^1 for 0≤x≤13 m. Find centroid x.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>均匀旋转体半径 r(x)=11·(x/13)^1，0≤x≤13 m，求质心 x。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>A∝x^2; x̄=(∫x^3dx)/(∫x^2dx)=3/4×13=9.75.</p><p><b>Answer: 9.75 m</b></p>",
        "zh": "<p>截面积正比于 x^2，对 xA 与 A 积分取比得 9.75。</p><p><b>答案：9.75 m</b></p>"
      }
    },
    {
      "title": {
        "en": "6. Objects in equilibrium",
        "zh": "6. 物体的平衡"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A uniform beam of length 26 m and weight 60 N rests on supports at both ends. A 30 N load is 12 m from left. Find right reaction.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>长 26 m、重 60 N 的均匀梁两端支撑，30 N 载荷距左端 12 m。求右端支持力。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Moments about left: Rᵣ×26=60×13+30×12; Rᵣ=43.8462. Vertical balance: Rₗ=46.1538, sum=90.</p><p><b>Answer: 43.8462 N</b></p>",
        "zh": "<p>对左端取矩：Rᵣ=43.8462；竖直平衡 Rₗ=46.1538，合支持力=90。</p><p><b>答案：43.8462 N</b></p>"
      }
    }
  ],
  "references": []
};
