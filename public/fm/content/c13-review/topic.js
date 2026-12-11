window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c13-review"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/7fc528a45001834831704798731/XvEu4KWtuDwA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c01-t03); NOT this FM lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c01-t03）视频，并非本节 FM 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "End-of-chapter review exercise 13 · Explore 1",
        "zh": "第 13 章章末复习 · 探究 1"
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
    "en": "<h2>End-of-chapter review exercise 13</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Motion in the vertical plane</li><li>Explain, model and solve problems involving The Cartesian equation of the trajectory</li></ul><h3>02 · Core concepts and derivation</h3><h4>13.1 Motion in the vertical plane</h4><p>Resolve the initial velocity into horizontal and vertical components. With no air resistance and constant gravity, horizontal acceleration is zero and vertical acceleration is −g. The horizontal and vertical equations share the same time.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(x=u_x t,\\quad y=y_0+u_y t-\\frac12gt^2,\\quad v_y=u_y-gt\\)</div><h4>13.2 The Cartesian equation of the trajectory</h4><p>Eliminate time using x=u cosθ·t (nonzero horizontal component). The trajectory is a parabola. At a target point, substitute the coordinates into the trajectory equation; its slope is the ratio vᵧ/vₓ.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(y=y_0+x\\tan\\theta-\\frac{gx^2}{2u^2\\cos^2\\theta},\\quad \\frac{dy}{dx}=\\frac{v_y}{v_x}\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Launch from ground with horizontal velocity 7 m/s and vertical velocity 12 m/s; g=10 m/s². Find flight time to ground.</p><p>T=2uᵧ/g=2×12/10=2.4.</p><p><b>Answer: 2.4 s</b></p><h4>Example 2</h4><p>Launch from ground with horizontal velocity 7 m/s and vertical velocity 12 m/s; g=10 m/s². Find the coefficient of x² in y(x).</p><p>Eliminate t=x/7; coefficient=−5/7²=-0.102.</p><p><b>Answer: -0.102</b></p><h4>Example 3</h4><p>Launch from ground with horizontal velocity 7 m/s and vertical velocity 12 m/s; g=10 m/s². Find maximum height.</p><p>At vᵧ=0, H=uᵧ²/(2g)=7.2.</p><p><b>Answer: 7.2 m</b></p><h4>Example 4</h4><p>Launch from ground with horizontal velocity 7 m/s and vertical velocity 12 m/s; g=10 m/s². Find height at x=7 m.</p><p>t=x/uₓ=1; y=12−5=7.</p><p><b>Answer: 7 m</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>The vertical velocity, not the total speed, is zero at the highest point. Equal launch and landing heights are required for T=2uᵧ/g.</li><li>The trajectory equation describes position, not time or speed. The range formula assumes equal heights.</li></ul><h3>05 · Independent practice</h3><p>Draw a diagram, state the sign convention and assumptions, use consistent SI units, and check whether your result is physically possible. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>第 13 章章末复习</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：竖直平面内的运动</li><li>理解、建模并解决：轨迹的直角坐标方程</li></ul><h3>02 · 核心知识与推导思路</h3><h4>13.1 竖直平面内的运动</h4><p>忽略空气阻力且重力加速度恒定，将初速度分解为水平与竖直分量。水平方向匀速，竖直方向加速度为 −g；两方向共用同一个时间。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(x=u_x t,\\quad y=y_0+u_y t-\\frac12gt^2,\\quad v_y=u_y-gt\\)</div><h4>13.2 轨迹的直角坐标方程</h4><p>当水平初速度非零时，由 x=u cosθ·t 消去时间，轨迹为抛物线。将目标坐标代入轨迹方程；切线斜率等于 vᵧ/vₓ。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(y=y_0+x\\tan\\theta-\\frac{gx^2}{2u^2\\cos^2\\theta},\\quad \\frac{dy}{dx}=\\frac{v_y}{v_x}\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>从地面抛出，水平初速度 7 m/s、竖直初速度 12 m/s，g=10 m/s²。求落地时间。</p><p>由 y=0 得 T=2uᵧ/g=2.4。</p><p><b>答案: 2.4 s</b></p><h4>例题 2</h4><p>从地面抛出，水平初速度 7 m/s、竖直初速度 12 m/s，g=10 m/s²。求 y(x) 中 x² 的系数。</p><p>消去 t=x/7，二次项系数 −5/uₓ²=-0.102。</p><p><b>答案: -0.102</b></p><h4>例题 3</h4><p>从地面抛出，水平初速度 7 m/s、竖直初速度 12 m/s，g=10 m/s²。求最大高度。</p><p>最高点 vᵧ=0，H=uᵧ²/(2g)=7.2。</p><p><b>答案: 7.2 m</b></p><h4>例题 4</h4><p>从地面抛出，水平初速度 7 m/s、竖直初速度 12 m/s，g=10 m/s²。求 x=7 m 时的高度。</p><p>t=x/uₓ=1，y=12−5=7。</p><p><b>答案: 7 m</b></p><h3>04 · 易错点与建模假设</h3><ul><li>最高点竖直速度为零，但总速度通常不为零。只有起落高度相同，飞行时间才为 2uᵧ/g。</li><li>轨迹方程描述位置，而不是时间或速度；射程公式要求起落高度相同。</li></ul><h3>05 · 自主练习</h3><p>画示意图、注明正方向与建模假设、统一国际单位，并检查结果是否符合物理约束。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c13-review-q01",
      "question": {
        "en": "Launch from ground with horizontal velocity 11 m/s and vertical velocity 20 m/s; g=10 m/s². Find flight time to ground.",
        "zh": "从地面抛出，水平初速度 11 m/s、竖直初速度 20 m/s，g=10 m/s²。求落地时间。"
      },
      "options": [
        {
          "en": "6 s",
          "zh": "6 s"
        },
        {
          "en": "3 s",
          "zh": "3 s"
        },
        {
          "en": "5 s",
          "zh": "5 s"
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
      "id": "c13-review-q02",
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
          "en": "0.4587",
          "zh": "0.4587"
        },
        {
          "en": "-0.0413",
          "zh": "-0.0413"
        },
        {
          "en": "-0.2913",
          "zh": "-0.2913"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Eliminate t=x/11; coefficient=−5/11²=-0.0413.",
        "zh": "消去 t=x/11，二次项系数 −5/uₓ²=-0.0413。"
      }
    },
    {
      "id": "c13-review-q03",
      "question": {
        "en": "Launch from ground with horizontal velocity 11 m/s and vertical velocity 20 m/s; g=10 m/s². Find maximum height.",
        "zh": "从地面抛出，水平初速度 11 m/s、竖直初速度 20 m/s，g=10 m/s²。求最大高度。"
      },
      "options": [
        {
          "en": "25 m",
          "zh": "25 m"
        },
        {
          "en": "30 m",
          "zh": "30 m"
        },
        {
          "en": "20 m",
          "zh": "20 m"
        },
        {
          "en": "15 m",
          "zh": "15 m"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "At vᵧ=0, H=uᵧ²/(2g)=20.",
        "zh": "最高点 vᵧ=0，H=uᵧ²/(2g)=20。"
      }
    },
    {
      "id": "c13-review-q04",
      "question": {
        "en": "Launch from ground with horizontal velocity 11 m/s and vertical velocity 20 m/s; g=10 m/s². Find height at x=11 m.",
        "zh": "从地面抛出，水平初速度 11 m/s、竖直初速度 20 m/s，g=10 m/s²。求 x=11 m 时的高度。"
      },
      "options": [
        {
          "en": "22.5 m",
          "zh": "22.5 m"
        },
        {
          "en": "18.75 m",
          "zh": "18.75 m"
        },
        {
          "en": "15 m",
          "zh": "15 m"
        },
        {
          "en": "11.25 m",
          "zh": "11.25 m"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "t=x/uₓ=1; y=20−5=15.",
        "zh": "t=x/uₓ=1，y=20−5=15。"
      }
    },
    {
      "id": "c13-review-q05",
      "question": {
        "en": "Launch from ground with horizontal velocity 11 m/s and vertical velocity 20 m/s; g=10 m/s². Find horizontal range.",
        "zh": "从地面抛出，水平初速度 11 m/s、竖直初速度 20 m/s，g=10 m/s²。求水平射程。"
      },
      "options": [
        {
          "en": "44 m",
          "zh": "44 m"
        },
        {
          "en": "55 m",
          "zh": "55 m"
        },
        {
          "en": "66 m",
          "zh": "66 m"
        },
        {
          "en": "33 m",
          "zh": "33 m"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "T=4, R=uₓT=44.",
        "zh": "飞行时间 4，射程 uₓT=44。"
      }
    },
    {
      "id": "c13-review-q06",
      "question": {
        "en": "Launch from ground with horizontal velocity 11 m/s and vertical velocity 20 m/s; g=10 m/s². Find the initial slope dy/dx. (Choose the closest value.)",
        "zh": "从地面抛出，水平初速度 11 m/s、竖直初速度 20 m/s，g=10 m/s²。求初始切线斜率。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "2.2727",
          "zh": "2.2727"
        },
        {
          "en": "1.8182",
          "zh": "1.8182"
        },
        {
          "en": "2.7273",
          "zh": "2.7273"
        },
        {
          "en": "1.3636",
          "zh": "1.3636"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Initial slope=uᵧ/uₓ=20/11=1.8182.",
        "zh": "初始斜率=uᵧ/uₓ=20/11=1.8182。"
      }
    },
    {
      "id": "c13-review-q07",
      "question": {
        "en": "Launch from ground with horizontal velocity 11 m/s and vertical velocity 20 m/s; g=10 m/s². Find vertical velocity at t=1 s.",
        "zh": "从地面抛出，水平初速度 11 m/s、竖直初速度 20 m/s，g=10 m/s²。求 t=1 s 的竖直速度。"
      },
      "options": [
        {
          "en": "7.5 m/s",
          "zh": "7.5 m/s"
        },
        {
          "en": "10 m/s",
          "zh": "10 m/s"
        },
        {
          "en": "15 m/s",
          "zh": "15 m/s"
        },
        {
          "en": "12.5 m/s",
          "zh": "12.5 m/s"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "vᵧ=20−10×1=10.",
        "zh": "vᵧ=uᵧ−gt=10。"
      }
    },
    {
      "id": "c13-review-q08",
      "question": {
        "en": "Launch from ground with horizontal velocity 11 m/s and vertical velocity 20 m/s; g=10 m/s². Find the x-coordinate of the vertex.",
        "zh": "从地面抛出，水平初速度 11 m/s、竖直初速度 20 m/s，g=10 m/s²。求顶点横坐标。"
      },
      "options": [
        {
          "en": "27.5 m",
          "zh": "27.5 m"
        },
        {
          "en": "22 m",
          "zh": "22 m"
        },
        {
          "en": "33 m",
          "zh": "33 m"
        },
        {
          "en": "16.5 m",
          "zh": "16.5 m"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The vertex is at t=uᵧ/g=2, x=22.",
        "zh": "最高点 t=uᵧ/g，x=uₓt=22。"
      }
    },
    {
      "id": "c13-review-q09",
      "question": {
        "en": "From a platform 10 m above ground a particle is projected with components (10, 5) m/s. g=10. Find time to ground.",
        "zh": "从高 10 m 平台抛出质点，初速度分量 (10, 5) m/s，g=10。求落地时间。"
      },
      "options": [
        {
          "en": "2 s",
          "zh": "2 s"
        },
        {
          "en": "1.5 s",
          "zh": "1.5 s"
        },
        {
          "en": "3 s",
          "zh": "3 s"
        },
        {
          "en": "2.5 s",
          "zh": "2.5 s"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Set y=10+5t−5t²=0; positive root t=2.",
        "zh": "令 y=10+5t−5t²=0，取正根 t=2。"
      }
    },
    {
      "id": "c13-review-q10",
      "question": {
        "en": "Launch from ground with horizontal velocity 12 m/s and vertical velocity 22 m/s; g=10 m/s². Find the coefficient of x² in y(x). (Choose the closest value.)",
        "zh": "从地面抛出，水平初速度 12 m/s、竖直初速度 22 m/s，g=10 m/s²。求 y(x) 中 x² 的系数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.4653",
          "zh": "0.4653"
        },
        {
          "en": "0.2153",
          "zh": "0.2153"
        },
        {
          "en": "-0.2847",
          "zh": "-0.2847"
        },
        {
          "en": "-0.0347",
          "zh": "-0.0347"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Eliminate t=x/12; coefficient=−5/12²=-0.0347.",
        "zh": "消去 t=x/12，二次项系数 −5/uₓ²=-0.0347。"
      }
    },
    {
      "id": "c13-review-q11",
      "question": {
        "en": "Launch from ground with horizontal velocity 12 m/s and vertical velocity 22 m/s; g=10 m/s². Find maximum height.",
        "zh": "从地面抛出，水平初速度 12 m/s、竖直初速度 22 m/s，g=10 m/s²。求最大高度。"
      },
      "options": [
        {
          "en": "30.25 m",
          "zh": "30.25 m"
        },
        {
          "en": "18.15 m",
          "zh": "18.15 m"
        },
        {
          "en": "36.3 m",
          "zh": "36.3 m"
        },
        {
          "en": "24.2 m",
          "zh": "24.2 m"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "At vᵧ=0, H=uᵧ²/(2g)=24.2.",
        "zh": "最高点 vᵧ=0，H=uᵧ²/(2g)=24.2。"
      }
    },
    {
      "id": "c13-review-q12",
      "question": {
        "en": "A projectile from ground has horizontal component 11 m/s, passes through (16.5, 3.75) m, and g=10. Find its initial vertical component.",
        "zh": "地面抛体的水平初速度 11 m/s，经过 (16.5, 3.75) m，g=10。求竖直初速度。"
      },
      "options": [
        {
          "en": "12.5 m/s",
          "zh": "12.5 m/s"
        },
        {
          "en": "15 m/s",
          "zh": "15 m/s"
        },
        {
          "en": "7.5 m/s",
          "zh": "7.5 m/s"
        },
        {
          "en": "10 m/s",
          "zh": "10 m/s"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Time=x/uₓ=1.5; uᵧ=(y+5t²)/t=10.",
        "zh": "t=x/uₓ=1.5；uᵧ=(y+5t²)/t=10。"
      }
    },
    {
      "id": "c13-review-q13",
      "question": {
        "en": "Launch from ground with horizontal velocity 12 m/s and vertical velocity 22 m/s; g=10 m/s². Find horizontal range.",
        "zh": "从地面抛出，水平初速度 12 m/s、竖直初速度 22 m/s，g=10 m/s²。求水平射程。"
      },
      "options": [
        {
          "en": "66 m",
          "zh": "66 m"
        },
        {
          "en": "79.2 m",
          "zh": "79.2 m"
        },
        {
          "en": "52.8 m",
          "zh": "52.8 m"
        },
        {
          "en": "39.6 m",
          "zh": "39.6 m"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "T=4.4, R=uₓT=52.8.",
        "zh": "飞行时间 4.4，射程 uₓT=52.8。"
      }
    },
    {
      "id": "c13-review-q14",
      "question": {
        "en": "Launch from ground with horizontal velocity 12 m/s and vertical velocity 22 m/s; g=10 m/s². Find the initial slope dy/dx. (Choose the closest value.)",
        "zh": "从地面抛出，水平初速度 12 m/s、竖直初速度 22 m/s，g=10 m/s²。求初始切线斜率。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "2.2917",
          "zh": "2.2917"
        },
        {
          "en": "1.375",
          "zh": "1.375"
        },
        {
          "en": "2.75",
          "zh": "2.75"
        },
        {
          "en": "1.8333",
          "zh": "1.8333"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Initial slope=uᵧ/uₓ=22/12=1.8333.",
        "zh": "初始斜率=uᵧ/uₓ=22/12=1.8333。"
      }
    },
    {
      "id": "c13-review-q15",
      "question": {
        "en": "Launch from ground with horizontal velocity 12 m/s and vertical velocity 22 m/s; g=10 m/s². Find vertical velocity at t=1 s.",
        "zh": "从地面抛出，水平初速度 12 m/s、竖直初速度 22 m/s，g=10 m/s²。求 t=1 s 的竖直速度。"
      },
      "options": [
        {
          "en": "9 m/s",
          "zh": "9 m/s"
        },
        {
          "en": "12 m/s",
          "zh": "12 m/s"
        },
        {
          "en": "15 m/s",
          "zh": "15 m/s"
        },
        {
          "en": "18 m/s",
          "zh": "18 m/s"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "vᵧ=22−10×1=12.",
        "zh": "vᵧ=uᵧ−gt=12。"
      }
    },
    {
      "id": "c13-review-q16",
      "question": {
        "en": "Launch from ground with horizontal velocity 12 m/s and vertical velocity 22 m/s; g=10 m/s². Find the x-coordinate of the vertex.",
        "zh": "从地面抛出，水平初速度 12 m/s、竖直初速度 22 m/s，g=10 m/s²。求顶点横坐标。"
      },
      "options": [
        {
          "en": "26.4 m",
          "zh": "26.4 m"
        },
        {
          "en": "19.8 m",
          "zh": "19.8 m"
        },
        {
          "en": "33 m",
          "zh": "33 m"
        },
        {
          "en": "39.6 m",
          "zh": "39.6 m"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "The vertex is at t=uᵧ/g=2.2, x=26.4.",
        "zh": "最高点 t=uᵧ/g，x=uₓt=26.4。"
      }
    },
    {
      "id": "c13-review-q17",
      "question": {
        "en": "Launch from ground with horizontal velocity 13 m/s and vertical velocity 24 m/s; g=10 m/s². Find flight time to ground.",
        "zh": "从地面抛出，水平初速度 13 m/s、竖直初速度 24 m/s，g=10 m/s²。求落地时间。"
      },
      "options": [
        {
          "en": "4.8 s",
          "zh": "4.8 s"
        },
        {
          "en": "7.2 s",
          "zh": "7.2 s"
        },
        {
          "en": "6 s",
          "zh": "6 s"
        },
        {
          "en": "3.6 s",
          "zh": "3.6 s"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "T=2uᵧ/g=2×24/10=4.8.",
        "zh": "由 y=0 得 T=2uᵧ/g=4.8。"
      }
    },
    {
      "id": "c13-review-q18",
      "question": {
        "en": "Launch from ground with horizontal velocity 13 m/s and vertical velocity 24 m/s; g=10 m/s². Find the coefficient of x² in y(x). (Choose the closest value.)",
        "zh": "从地面抛出，水平初速度 13 m/s、竖直初速度 24 m/s，g=10 m/s²。求 y(x) 中 x² 的系数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.4704",
          "zh": "0.4704"
        },
        {
          "en": "-0.2796",
          "zh": "-0.2796"
        },
        {
          "en": "0.2204",
          "zh": "0.2204"
        },
        {
          "en": "-0.0296",
          "zh": "-0.0296"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Eliminate t=x/13; coefficient=−5/13²=-0.0296.",
        "zh": "消去 t=x/13，二次项系数 −5/uₓ²=-0.0296。"
      }
    },
    {
      "id": "c13-review-q19",
      "question": {
        "en": "Launch from ground with horizontal velocity 13 m/s and vertical velocity 24 m/s; g=10 m/s². Find maximum height.",
        "zh": "从地面抛出，水平初速度 13 m/s、竖直初速度 24 m/s，g=10 m/s²。求最大高度。"
      },
      "options": [
        {
          "en": "43.2 m",
          "zh": "43.2 m"
        },
        {
          "en": "36 m",
          "zh": "36 m"
        },
        {
          "en": "21.6 m",
          "zh": "21.6 m"
        },
        {
          "en": "28.8 m",
          "zh": "28.8 m"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "At vᵧ=0, H=uᵧ²/(2g)=28.8.",
        "zh": "最高点 vᵧ=0，H=uᵧ²/(2g)=28.8。"
      }
    },
    {
      "id": "c13-review-q20",
      "question": {
        "en": "Launch from ground with horizontal velocity 13 m/s and vertical velocity 24 m/s; g=10 m/s². Find height at x=13 m.",
        "zh": "从地面抛出，水平初速度 13 m/s、竖直初速度 24 m/s，g=10 m/s²。求 x=13 m 时的高度。"
      },
      "options": [
        {
          "en": "28.5 m",
          "zh": "28.5 m"
        },
        {
          "en": "19 m",
          "zh": "19 m"
        },
        {
          "en": "14.25 m",
          "zh": "14.25 m"
        },
        {
          "en": "23.75 m",
          "zh": "23.75 m"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "t=x/uₓ=1; y=24−5=19.",
        "zh": "t=x/uₓ=1，y=24−5=19。"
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
        "en": "3. Motion in the vertical plane",
        "zh": "3. 竖直平面内的运动"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Launch from ground with horizontal velocity 16 m/s and vertical velocity 30 m/s; g=10 m/s². Find maximum height.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>从地面抛出，水平初速度 16 m/s、竖直初速度 30 m/s，g=10 m/s²。求最大高度。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>At vᵧ=0, H=uᵧ²/(2g)=45.</p><p><b>Answer: 45 m</b></p>",
        "zh": "<p>最高点 vᵧ=0，H=uᵧ²/(2g)=45。</p><p><b>答案：45 m</b></p>"
      }
    },
    {
      "title": {
        "en": "4. The Cartesian equation of the trajectory",
        "zh": "4. 轨迹的直角坐标方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A projectile from ground has horizontal component 15 m/s, passes through (22.5, 3.75) m, and g=10. Find its initial vertical component.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>地面抛体的水平初速度 15 m/s，经过 (22.5, 3.75) m，g=10。求竖直初速度。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Time=x/uₓ=1.5; uᵧ=(y+5t²)/t=10.</p><p><b>Answer: 10 m/s</b></p>",
        "zh": "<p>t=x/uₓ=1.5；uᵧ=(y+5t²)/t=10。</p><p><b>答案：10 m/s</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Motion in the vertical plane",
        "zh": "5. 竖直平面内的运动"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Launch from ground with horizontal velocity 16 m/s and vertical velocity 30 m/s; g=10 m/s². Find horizontal range.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>从地面抛出，水平初速度 16 m/s、竖直初速度 30 m/s，g=10 m/s²。求水平射程。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>T=6, R=uₓT=96.</p><p><b>Answer: 96 m</b></p>",
        "zh": "<p>飞行时间 6，射程 uₓT=96。</p><p><b>答案：96 m</b></p>"
      }
    },
    {
      "title": {
        "en": "6. The Cartesian equation of the trajectory",
        "zh": "6. 轨迹的直角坐标方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Launch from ground with horizontal velocity 16 m/s and vertical velocity 30 m/s; g=10 m/s². Find the initial slope dy/dx.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>从地面抛出，水平初速度 16 m/s、竖直初速度 30 m/s，g=10 m/s²。求初始切线斜率。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Initial slope=uᵧ/uₓ=30/16=1.875.</p><p><b>Answer: 1.875</b></p>",
        "zh": "<p>初始斜率=uᵧ/uₓ=30/16=1.875。</p><p><b>答案：1.875</b></p>"
      }
    }
  ],
  "references": []
};
