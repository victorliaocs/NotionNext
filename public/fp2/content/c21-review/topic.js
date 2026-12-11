window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c21-review"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c04-t03); NOT this FP2 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c04-t03）视频，并非本节 FP2 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "End-of-chapter review exercise 21 · Explore 1",
        "zh": "第 21 章章末复习 · 探究 1"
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
    "en": "<h2>End-of-chapter review exercise 21</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Implicit functions</li><li>Explain, model and solve problems involving Parametric equations</li><li>Explain, model and solve problems involving Hyperbolic and inverse functions</li><li>Explain, model and solve problems involving Maclaurin series</li></ul><h3>02 · Core concepts and derivation</h3><h4>21.1 Implicit functions</h4><p>Differentiate both sides of F(x,y)=0 treating y as a function of x; every derivative of a y expression requires the chain rule. Solve for y′ where F_y≠0; differentiate again for y″.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(F_x+F_y y\\prime=0,\\quad y\\prime=-\\frac{F_x}{F_y}\\)</div><h4>21.2 Parametric equations</h4><p>For x=x(t), y=y(t), divide the derivatives to obtain dy/dx when dx/dt≠0. Differentiate the slope with respect to t and divide again by dx/dt to obtain the second derivative.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt},\\quad\\frac{d^2y}{dx^2}=\\frac{d}{dt}(dy/dx)\\bigg/\\frac{dx}{dt}\\)</div><h4>21.3 Hyperbolic and inverse functions</h4><p>Differentiate exponential definitions to obtain hyperbolic derivatives. Differentiate y=f⁻¹(x) implicitly to obtain the inverse derivatives, choosing the correct branch and domain.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\((\\sinh x)\\prime=\\cosh x,\\quad (\\tanh x)\\prime=\\operatorname{sech}^2x,\\quad(\\operatorname{arsinh}x)\\prime=(1+x^2)^{-1/2},\\quad(\\operatorname{arcosh}x)\\prime=(x^2-1)^{-1/2},\\quad(\\operatorname{artanh}x)\\prime=(1-x^2)^{-1}\\)</div><h4>21.4 Maclaurin series</h4><p>Maclaurin coefficients are derivatives at zero divided by factorials. Use standard expansions and substitute, multiply or differentiate within their intervals of convergence. Taylor polynomial accuracy depends on x and order.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(f(x)=\\sum_{n=0}^\\infty\\frac{f^{(n)}(0)}{n!}x^n,\\quad e^x=1+x+\\frac{x^2}{2!}+\\cdots,\\quad \\ln(1+x)=x-\\frac{x^2}{2}+\\cdots\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Find dy/dx at (3,4) on x²+y²=25.</p><p>x²+y²=25 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -0.75.</p><p><b>Answer: -0.75</b></p><h4>Example 2</h4><p>x=t², y=t³. Find dy/dx at t=3.</p><p>dx/dt=2t, dy/dt=3t², slope=3t/2, second derivative=3/(4t), y=t³. At t=3: 4.5.</p><p><b>Answer: 4.5</b></p><h4>Example 3</h4><p>For y=sinh(3x), evaluate dy/dx at x=0.2.</p><p>Chain rule gives y′=3 cosh(3x). At x=0.2, y′≈3.5564.</p><p><b>Answer: 3.5564</b></p><h4>Example 4</h4><p>Find the coefficient of x^2 in the Maclaurin expansion of e^(3x).</p><p>Substitute 3x into the standard series. The coefficient is 3^2/2!=4.5.</p><p><b>Answer: 4.5</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>At F_y=0 the slope formula is not valid; inspect the curve locally.</li><li>Second derivatives are not the ratio of the second parameter derivatives.</li><li>For arcosh the derivative formula requires x&gt;1. Apply the chain rule to scaled arguments.</li><li>The power series need not converge everywhere; the displayed equality assumes analyticity and convergence to f.</li></ul><h3>05 · Independent practice</h3><p>Identify domains and assumptions, choose the appropriate mathematical method, and verify the result by substitution or an independent calculation. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>第 21 章章末复习</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：隐函数</li><li>理解、建模并解决：参数方程</li><li>理解、建模并解决：双曲函数与反函数的微分</li><li>理解、建模并解决：麦克劳林级数</li></ul><h3>02 · 核心知识与推导思路</h3><h4>21.1 隐函数</h4><p>对 F(x,y)=0 两边求导，将 y 当作 x 的函数；含 y 的项使用链式法则。F_y≠0 时解出 y′，再求导得到 y″。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(F_x+F_y y\\prime=0,\\quad y\\prime=-\\frac{F_x}{F_y}\\)</div><h4>21.2 参数方程</h4><p>对于参数方程 x=x(t), y=y(t)，当 dx/dt≠0 时两导数相除得 dy/dx；斜率再对 t 求导并除以 dx/dt，得到二阶导数。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt},\\quad\\frac{d^2y}{dx^2}=\\frac{d}{dt}(dy/dx)\\bigg/\\frac{dx}{dt}\\)</div><h4>21.3 双曲函数与反函数的微分</h4><p>通过指数定义求双曲函数导数；对 y=f⁻¹(x) 隐式求导得到反函数导数，注意定义域及分支。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\((\\sinh x)\\prime=\\cosh x,\\quad (\\tanh x)\\prime=\\operatorname{sech}^2x,\\quad(\\operatorname{arsinh}x)\\prime=(1+x^2)^{-1/2},\\quad(\\operatorname{arcosh}x)\\prime=(x^2-1)^{-1/2},\\quad(\\operatorname{artanh}x)\\prime=(1-x^2)^{-1}\\)</div><h4>21.4 麦克劳林级数</h4><p>麦克劳林系数是零点处各阶导数除以阶乘。利用标准展开，在收敛区间内进行代换、乘法或求导；误差取决于 x 与截断阶数。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(f(x)=\\sum_{n=0}^\\infty\\frac{f^{(n)}(0)}{n!}x^n,\\quad e^x=1+x+\\frac{x^2}{2!}+\\cdots,\\quad \\ln(1+x)=x-\\frac{x^2}{2}+\\cdots\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>曲线 x²+y²=25 上，求 (3,4) 处 dy/dx。</p><p>隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -0.75。</p><p><b>答案: -0.75</b></p><h4>例题 2</h4><p>x=t²，y=t³，求 t=3 时 dy/dx。</p><p>dx/dt=2t，dy/dt=3t²，斜率 3t/2，二阶导数 3/(4t)，y=t³；代入得 4.5。</p><p><b>答案: 4.5</b></p><h4>例题 3</h4><p>y=sinh(3x)，求 x=0.2 时的导数。</p><p>链式法则得 y′=3 cosh(3x)，代入得 3.5564。</p><p><b>答案: 3.5564</b></p><h4>例题 4</h4><p>求 e^(3x) 的麦克劳林展开中 x^2 的系数。</p><p>将 3x 代入标准展开，系数为 3^2/2!=4.5。</p><p><b>答案: 4.5</b></p><h3>04 · 易错点与建模假设</h3><ul><li>F_y=0 时斜率公式不适用，需局部分析曲线。</li><li>二阶导数不是两个参数二阶导数之比。</li><li>arcosh 导数公式要求 x&gt;1；复合函数需链式法则。</li><li>幂级数不一定处处收敛；等式需函数解析且级数收敛到原函数。</li></ul><h3>05 · 自主练习</h3><p>明确数学定义域及条件，选择适当方法，通过代入或独立计算检验结果。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c21-review-q01",
      "question": {
        "en": "Find d²y/dx² at (8,9) on x²+y²=145. (Choose the closest value.)",
        "zh": "曲线 x²+y²=145 上，求 (8,9) 处 d²y/dx²。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-0.1989",
          "zh": "-0.1989"
        },
        {
          "en": "0.0511",
          "zh": "0.0511"
        },
        {
          "en": "-0.4489",
          "zh": "-0.4489"
        },
        {
          "en": "0.3011",
          "zh": "0.3011"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "x²+y²=145 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -0.1989.",
        "zh": "隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -0.1989。"
      }
    },
    {
      "id": "c21-review-q02",
      "question": {
        "en": "x=t², y=t³. Find d²y/dx² at t=8. (Choose the closest value.)",
        "zh": "x=t²，y=t³，求 t=8 时 d²y/dx²。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.5938",
          "zh": "0.5938"
        },
        {
          "en": "0.0938",
          "zh": "0.0938"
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
      "correct": 1,
      "explanation": {
        "en": "dx/dt=2t, dy/dt=3t², slope=3t/2, second derivative=3/(4t), y=t³. At t=8: 0.0938.",
        "zh": "dx/dt=2t，dy/dt=3t²，斜率 3t/2，二阶导数 3/(4t)，y=t³；代入得 0.0938。"
      }
    },
    {
      "id": "c21-review-q03",
      "question": {
        "en": "For y=arsinh(8x), evaluate dy/dx at x=0.7. (Choose the closest value.)",
        "zh": "y=arsinh(8x)，求 x=0.7 时的导数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1.4063",
          "zh": "1.4063"
        },
        {
          "en": "1.7579",
          "zh": "1.7579"
        },
        {
          "en": "2.1095",
          "zh": "2.1095"
        },
        {
          "en": "1.0547",
          "zh": "1.0547"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Chain rule gives y′=8/√(1+(8x)²). At x=0.7, y′≈1.4063.",
        "zh": "链式法则得 y′=8/√(1+(8x)²)，代入得 1.4063。"
      }
    },
    {
      "id": "c21-review-q04",
      "question": {
        "en": "Find the coefficient of x^3 in the Maclaurin expansion of ln(1+8x). (Choose the closest value.)",
        "zh": "求 ln(1+8x) 的麦克劳林展开中 x^3 的系数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "256",
          "zh": "256"
        },
        {
          "en": "128",
          "zh": "128"
        },
        {
          "en": "170.6667",
          "zh": "170.6667"
        },
        {
          "en": "213.3333",
          "zh": "213.3333"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Substitute 8x into the standard series. The coefficient is (−1)^(3+1)×8^3/3=170.6667.",
        "zh": "将 8x 代入标准展开，系数为 (−1)^(3+1)×8^3/3=170.6667。"
      }
    },
    {
      "id": "c21-review-q05",
      "question": {
        "en": "Find dx/dy at (8,9) on x²+y²=145.",
        "zh": "曲线 x²+y²=145 上，求 (8,9) 处 dx/dy。"
      },
      "options": [
        {
          "en": "-1.125",
          "zh": "-1.125"
        },
        {
          "en": "-0.5625",
          "zh": "-0.5625"
        },
        {
          "en": "-1.4062",
          "zh": "-1.4062"
        },
        {
          "en": "-0.8438",
          "zh": "-0.8438"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "x²+y²=145 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -1.125.",
        "zh": "隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -1.125。"
      }
    },
    {
      "id": "c21-review-q06",
      "question": {
        "en": "x=t², y=t³. Find y at t=8.",
        "zh": "x=t²，y=t³，求 t=8 时 y。"
      },
      "options": [
        {
          "en": "768",
          "zh": "768"
        },
        {
          "en": "512",
          "zh": "512"
        },
        {
          "en": "384",
          "zh": "384"
        },
        {
          "en": "640",
          "zh": "640"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "dx/dt=2t, dy/dt=3t², slope=3t/2, second derivative=3/(4t), y=t³. At t=8: 512.",
        "zh": "dx/dt=2t，dy/dt=3t²，斜率 3t/2，二阶导数 3/(4t)，y=t³；代入得 512。"
      }
    },
    {
      "id": "c21-review-q07",
      "question": {
        "en": "For y=arctan(8x), evaluate dy/dx at x=0.7. (Choose the closest value.)",
        "zh": "y=arctan(8x)，求 x=0.7 时的导数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.7472",
          "zh": "0.7472"
        },
        {
          "en": "0.4972",
          "zh": "0.4972"
        },
        {
          "en": "0.2472",
          "zh": "0.2472"
        },
        {
          "en": "-0.0028",
          "zh": "-0.0028"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Chain rule gives y′=8/(1+(8x)²). At x=0.7, y′≈0.2472.",
        "zh": "链式法则得 y′=8/(1+(8x)²)，代入得 0.2472。"
      }
    },
    {
      "id": "c21-review-q08",
      "question": {
        "en": "Find the coefficient of x^6 in the Maclaurin expansion of cos(8x). (Choose the closest value.)",
        "zh": "求 cos(8x) 的麦克劳林展开中 x^6 的系数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-455.1111",
          "zh": "-455.1111"
        },
        {
          "en": "-364.0889",
          "zh": "-364.0889"
        },
        {
          "en": "-182.0444",
          "zh": "-182.0444"
        },
        {
          "en": "-273.0667",
          "zh": "-273.0667"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Substitute 8x into the standard series. The coefficient is (−1)^3×8^6/6!=-364.0889.",
        "zh": "将 8x 代入标准展开，系数为 (−1)^3×8^6/6!=-364.0889。"
      }
    },
    {
      "id": "c21-review-q09",
      "question": {
        "en": "Find dy/dx at (9,10) on x²+y²=181.",
        "zh": "曲线 x²+y²=181 上，求 (9,10) 处 dy/dx。"
      },
      "options": [
        {
          "en": "-0.4",
          "zh": "-0.4"
        },
        {
          "en": "-0.9",
          "zh": "-0.9"
        },
        {
          "en": "-1.15",
          "zh": "-1.15"
        },
        {
          "en": "-0.65",
          "zh": "-0.65"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "x²+y²=181 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -0.9.",
        "zh": "隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -0.9。"
      }
    },
    {
      "id": "c21-review-q10",
      "question": {
        "en": "x=t², y=t³. Find dy/dx at t=9.",
        "zh": "x=t²，y=t³，求 t=9 时 dy/dx。"
      },
      "options": [
        {
          "en": "20.25",
          "zh": "20.25"
        },
        {
          "en": "10.125",
          "zh": "10.125"
        },
        {
          "en": "16.875",
          "zh": "16.875"
        },
        {
          "en": "13.5",
          "zh": "13.5"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "dx/dt=2t, dy/dt=3t², slope=3t/2, second derivative=3/(4t), y=t³. At t=9: 13.5.",
        "zh": "dx/dt=2t，dy/dt=3t²，斜率 3t/2，二阶导数 3/(4t)，y=t³；代入得 13.5。"
      }
    },
    {
      "id": "c21-review-q11",
      "question": {
        "en": "For y=sinh(9x), evaluate dy/dx at x=0.8. (Choose the closest value.)",
        "zh": "y=sinh(9x)，求 x=0.8 时的导数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "9041.1627",
          "zh": "9041.1627"
        },
        {
          "en": "4520.5813",
          "zh": "4520.5813"
        },
        {
          "en": "6027.4418",
          "zh": "6027.4418"
        },
        {
          "en": "7534.3022",
          "zh": "7534.3022"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Chain rule gives y′=9 cosh(9x). At x=0.8, y′≈6027.4418.",
        "zh": "链式法则得 y′=9 cosh(9x)，代入得 6027.4418。"
      }
    },
    {
      "id": "c21-review-q12",
      "question": {
        "en": "Find the coefficient of x^2 in the Maclaurin expansion of e^(9x).",
        "zh": "求 e^(9x) 的麦克劳林展开中 x^2 的系数。"
      },
      "options": [
        {
          "en": "30.375",
          "zh": "30.375"
        },
        {
          "en": "50.625",
          "zh": "50.625"
        },
        {
          "en": "60.75",
          "zh": "60.75"
        },
        {
          "en": "40.5",
          "zh": "40.5"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Substitute 9x into the standard series. The coefficient is 9^2/2!=40.5.",
        "zh": "将 9x 代入标准展开，系数为 9^2/2!=40.5。"
      }
    },
    {
      "id": "c21-review-q13",
      "question": {
        "en": "Find d²y/dx² at (9,10) on x²+y²=181.",
        "zh": "曲线 x²+y²=181 上，求 (9,10) 处 d²y/dx²。"
      },
      "options": [
        {
          "en": "0.069",
          "zh": "0.069"
        },
        {
          "en": "0.319",
          "zh": "0.319"
        },
        {
          "en": "-0.181",
          "zh": "-0.181"
        },
        {
          "en": "-0.431",
          "zh": "-0.431"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "x²+y²=181 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -0.181.",
        "zh": "隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -0.181。"
      }
    },
    {
      "id": "c21-review-q14",
      "question": {
        "en": "x=t², y=t³. Find d²y/dx² at t=9. (Choose the closest value.)",
        "zh": "x=t²，y=t³，求 t=9 时 d²y/dx²。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.3333",
          "zh": "0.3333"
        },
        {
          "en": "0.0833",
          "zh": "0.0833"
        },
        {
          "en": "-0.1667",
          "zh": "-0.1667"
        },
        {
          "en": "0.5833",
          "zh": "0.5833"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "dx/dt=2t, dy/dt=3t², slope=3t/2, second derivative=3/(4t), y=t³. At t=9: 0.0833.",
        "zh": "dx/dt=2t，dy/dt=3t²，斜率 3t/2，二阶导数 3/(4t)，y=t³；代入得 0.0833。"
      }
    },
    {
      "id": "c21-review-q15",
      "question": {
        "en": "For y=arsinh(9x), evaluate dy/dx at x=0.8. (Choose the closest value.)",
        "zh": "y=arsinh(9x)，求 x=0.8 时的导数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1.5476",
          "zh": "1.5476"
        },
        {
          "en": "1.8572",
          "zh": "1.8572"
        },
        {
          "en": "0.9286",
          "zh": "0.9286"
        },
        {
          "en": "1.2381",
          "zh": "1.2381"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Chain rule gives y′=9/√(1+(9x)²). At x=0.8, y′≈1.2381.",
        "zh": "链式法则得 y′=9/√(1+(9x)²)，代入得 1.2381。"
      }
    },
    {
      "id": "c21-review-q16",
      "question": {
        "en": "Find the coefficient of x^3 in the Maclaurin expansion of ln(1+9x).",
        "zh": "求 ln(1+9x) 的麦克劳林展开中 x^3 的系数。"
      },
      "options": [
        {
          "en": "182.25",
          "zh": "182.25"
        },
        {
          "en": "243",
          "zh": "243"
        },
        {
          "en": "303.75",
          "zh": "303.75"
        },
        {
          "en": "364.5",
          "zh": "364.5"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Substitute 9x into the standard series. The coefficient is (−1)^(3+1)×9^3/3=243.",
        "zh": "将 9x 代入标准展开，系数为 (−1)^(3+1)×9^3/3=243。"
      }
    },
    {
      "id": "c21-review-q17",
      "question": {
        "en": "Find dx/dy at (9,10) on x²+y²=181. (Choose the closest value.)",
        "zh": "曲线 x²+y²=181 上，求 (9,10) 处 dx/dy。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-1.1111",
          "zh": "-1.1111"
        },
        {
          "en": "-0.5556",
          "zh": "-0.5556"
        },
        {
          "en": "-1.3889",
          "zh": "-1.3889"
        },
        {
          "en": "-0.8333",
          "zh": "-0.8333"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "x²+y²=181 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -1.1111.",
        "zh": "隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -1.1111。"
      }
    },
    {
      "id": "c21-review-q18",
      "question": {
        "en": "x=t², y=t³. Find y at t=9.",
        "zh": "x=t²，y=t³，求 t=9 时 y。"
      },
      "options": [
        {
          "en": "1093.5",
          "zh": "1093.5"
        },
        {
          "en": "911.25",
          "zh": "911.25"
        },
        {
          "en": "729",
          "zh": "729"
        },
        {
          "en": "546.75",
          "zh": "546.75"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "dx/dt=2t, dy/dt=3t², slope=3t/2, second derivative=3/(4t), y=t³. At t=9: 729.",
        "zh": "dx/dt=2t，dy/dt=3t²，斜率 3t/2，二阶导数 3/(4t)，y=t³；代入得 729。"
      }
    },
    {
      "id": "c21-review-q19",
      "question": {
        "en": "For y=arctan(9x), evaluate dy/dx at x=0.8. (Choose the closest value.)",
        "zh": "y=arctan(9x)，求 x=0.8 时的导数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.6703",
          "zh": "0.6703"
        },
        {
          "en": "-0.0797",
          "zh": "-0.0797"
        },
        {
          "en": "0.1703",
          "zh": "0.1703"
        },
        {
          "en": "0.4203",
          "zh": "0.4203"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Chain rule gives y′=9/(1+(9x)²). At x=0.8, y′≈0.1703.",
        "zh": "链式法则得 y′=9/(1+(9x)²)，代入得 0.1703。"
      }
    },
    {
      "id": "c21-review-q20",
      "question": {
        "en": "Find the coefficient of x^6 in the Maclaurin expansion of cos(9x).",
        "zh": "求 cos(9x) 的麦克劳林展开中 x^6 的系数。"
      },
      "options": [
        {
          "en": "-553.5844",
          "zh": "-553.5844"
        },
        {
          "en": "-922.6406",
          "zh": "-922.6406"
        },
        {
          "en": "-369.0562",
          "zh": "-369.0562"
        },
        {
          "en": "-738.1125",
          "zh": "-738.1125"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Substitute 9x into the standard series. The coefficient is (−1)^3×9^6/6!=-738.1125.",
        "zh": "将 9x 代入标准展开，系数为 (−1)^3×9^6/6!=-738.1125。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Implicit functions",
        "zh": "1. 隐函数"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find dy/dx at (15,16) on x²+y²=481.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>曲线 x²+y²=481 上，求 (15,16) 处 dy/dx。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>x²+y²=481 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -0.9375.</p><p><b>Answer: -0.9375</b></p>",
        "zh": "<p>隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -0.9375。</p><p><b>答案：-0.9375</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Parametric equations",
        "zh": "2. 参数方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>x=t², y=t³. Find dy/dx at t=15.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>x=t²，y=t³，求 t=15 时 dy/dx。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>dx/dt=2t, dy/dt=3t², slope=3t/2, second derivative=3/(4t), y=t³. At t=15: 22.5.</p><p><b>Answer: 22.5</b></p>",
        "zh": "<p>dx/dt=2t，dy/dt=3t²，斜率 3t/2，二阶导数 3/(4t)，y=t³；代入得 22.5。</p><p><b>答案：22.5</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Hyperbolic and inverse functions",
        "zh": "3. 双曲函数与反函数的微分"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For y=sinh(15x), evaluate dy/dx at x=1.4.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>y=sinh(15x)，求 x=1.4 时的导数。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Chain rule gives y′=15 cosh(15x). At x=1.4, y′≈9891118008.6241.</p><p><b>Answer: 9891118008.6241</b></p>",
        "zh": "<p>链式法则得 y′=15 cosh(15x)，代入得 9891118008.6241。</p><p><b>答案：9891118008.6241</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Maclaurin series",
        "zh": "4. 麦克劳林级数"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find the coefficient of x^2 in the Maclaurin expansion of e^(15x).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>求 e^(15x) 的麦克劳林展开中 x^2 的系数。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Substitute 15x into the standard series. The coefficient is 15^2/2!=112.5.</p><p><b>Answer: 112.5</b></p>",
        "zh": "<p>将 15x 代入标准展开，系数为 15^2/2!=112.5。</p><p><b>答案：112.5</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Implicit functions",
        "zh": "5. 隐函数"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find d²y/dx² at (15,16) on x²+y²=481.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>曲线 x²+y²=481 上，求 (15,16) 处 d²y/dx²。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>x²+y²=481 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -0.1174.</p><p><b>Answer: -0.1174</b></p>",
        "zh": "<p>隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -0.1174。</p><p><b>答案：-0.1174</b></p>"
      }
    },
    {
      "title": {
        "en": "6. Parametric equations",
        "zh": "6. 参数方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>x=t², y=t³. Find d²y/dx² at t=15.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>x=t²，y=t³，求 t=15 时 d²y/dx²。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>dx/dt=2t, dy/dt=3t², slope=3t/2, second derivative=3/(4t), y=t³. At t=15: 0.05.</p><p><b>Answer: 0.05</b></p>",
        "zh": "<p>dx/dt=2t，dy/dt=3t²，斜率 3t/2，二阶导数 3/(4t)，y=t³；代入得 0.05。</p><p><b>答案：0.05</b></p>"
      }
    }
  ],
  "references": []
};
