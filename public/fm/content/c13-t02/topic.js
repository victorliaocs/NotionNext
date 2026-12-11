window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c13-t02"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/bb32e4375001834830753021709/Gk3SAi3l3kkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c01-t02); NOT this FM lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c01-t02）视频，并非本节 FM 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "The Cartesian equation of the trajectory · Explore 1",
        "zh": "轨迹的直角坐标方程 · 探究 1"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Eight scenarios: change parameters, inspect diagrams or graphs, predict and reveal reasoning.",
        "zh": "八组情境：切换参数、观察示意图或图像、预测并揭晓推理。"
      }
    },
    {
      "title": {
        "en": "The Cartesian equation of the trajectory · Explore 2",
        "zh": "轨迹的直角坐标方程 · 探究 2"
      },
      "src": "lab02.html",
      "embed": true,
      "description": {
        "en": "Eight scenarios: change parameters, inspect diagrams or graphs, predict and reveal reasoning.",
        "zh": "八组情境：切换参数、观察示意图或图像、预测并揭晓推理。"
      }
    }
  ],
  "notes": {
    "en": "<h2>The Cartesian equation of the trajectory</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving The Cartesian equation of the trajectory</li></ul><h3>02 · Core concepts and derivation</h3><h4>13.2 The Cartesian equation of the trajectory</h4><p>Eliminate time using x=u cosθ·t (nonzero horizontal component). The trajectory is a parabola. At a target point, substitute the coordinates into the trajectory equation; its slope is the ratio vᵧ/vₓ.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(y=y_0+x\\tan\\theta-\\frac{gx^2}{2u^2\\cos^2\\theta},\\quad \\frac{dy}{dx}=\\frac{v_y}{v_x}\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Launch from ground with horizontal velocity 7 m/s and vertical velocity 12 m/s; g=10 m/s². Find the coefficient of x² in y(x).</p><p>Eliminate t=x/7; coefficient=−5/7²=-0.102.</p><p><b>Answer: -0.102</b></p><h4>Example 2</h4><p>Launch from ground with horizontal velocity 7 m/s and vertical velocity 12 m/s; g=10 m/s². Find height at x=7 m.</p><p>t=x/uₓ=1; y=12−5=7.</p><p><b>Answer: 7 m</b></p><h4>Example 3</h4><p>Launch from ground with horizontal velocity 7 m/s and vertical velocity 12 m/s; g=10 m/s². Find the initial slope dy/dx.</p><p>Initial slope=uᵧ/uₓ=12/7=1.7143.</p><p><b>Answer: 1.7143</b></p><h4>Example 4</h4><p>Launch from ground with horizontal velocity 7 m/s and vertical velocity 12 m/s; g=10 m/s². Find the x-coordinate of the vertex.</p><p>The vertex is at t=uᵧ/g=1.2, x=8.4.</p><p><b>Answer: 8.4 m</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>The trajectory equation describes position, not time or speed. The range formula assumes equal heights.</li></ul><h3>05 · Independent practice</h3><p>Draw a diagram, state the sign convention and assumptions, use consistent SI units, and check whether your result is physically possible. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>轨迹的直角坐标方程</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：轨迹的直角坐标方程</li></ul><h3>02 · 核心知识与推导思路</h3><h4>13.2 轨迹的直角坐标方程</h4><p>当水平初速度非零时，由 x=u cosθ·t 消去时间，轨迹为抛物线。将目标坐标代入轨迹方程；切线斜率等于 vᵧ/vₓ。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(y=y_0+x\\tan\\theta-\\frac{gx^2}{2u^2\\cos^2\\theta},\\quad \\frac{dy}{dx}=\\frac{v_y}{v_x}\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>从地面抛出，水平初速度 7 m/s、竖直初速度 12 m/s，g=10 m/s²。求 y(x) 中 x² 的系数。</p><p>消去 t=x/7，二次项系数 −5/uₓ²=-0.102。</p><p><b>答案: -0.102</b></p><h4>例题 2</h4><p>从地面抛出，水平初速度 7 m/s、竖直初速度 12 m/s，g=10 m/s²。求 x=7 m 时的高度。</p><p>t=x/uₓ=1，y=12−5=7。</p><p><b>答案: 7 m</b></p><h4>例题 3</h4><p>从地面抛出，水平初速度 7 m/s、竖直初速度 12 m/s，g=10 m/s²。求初始切线斜率。</p><p>初始斜率=uᵧ/uₓ=12/7=1.7143。</p><p><b>答案: 1.7143</b></p><h4>例题 4</h4><p>从地面抛出，水平初速度 7 m/s、竖直初速度 12 m/s，g=10 m/s²。求顶点横坐标。</p><p>最高点 t=uᵧ/g，x=uₓt=8.4。</p><p><b>答案: 8.4 m</b></p><h3>04 · 易错点与建模假设</h3><ul><li>轨迹方程描述位置，而不是时间或速度；射程公式要求起落高度相同。</li></ul><h3>05 · 自主练习</h3><p>画示意图、注明正方向与建模假设、统一国际单位，并检查结果是否符合物理约束。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c13-t02-q01",
      "question": {
        "en": "Launch from ground with horizontal velocity 11 m/s and vertical velocity 20 m/s; g=10 m/s². Find the coefficient of x² in y(x). (Choose the closest value.)",
        "zh": "从地面抛出，水平初速度 11 m/s、竖直初速度 20 m/s，g=10 m/s²。求 y(x) 中 x² 的系数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-0.0413",
          "zh": "-0.0413"
        },
        {
          "en": "-0.2913",
          "zh": "-0.2913"
        },
        {
          "en": "0.4587",
          "zh": "0.4587"
        },
        {
          "en": "0.2087",
          "zh": "0.2087"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Eliminate t=x/11; coefficient=−5/11²=-0.0413.",
        "zh": "消去 t=x/11，二次项系数 −5/uₓ²=-0.0413。"
      }
    },
    {
      "id": "c13-t02-q02",
      "question": {
        "en": "Launch from ground with horizontal velocity 11 m/s and vertical velocity 20 m/s; g=10 m/s². Find height at x=11 m.",
        "zh": "从地面抛出，水平初速度 11 m/s、竖直初速度 20 m/s，g=10 m/s²。求 x=11 m 时的高度。"
      },
      "options": [
        {
          "en": "15 m",
          "zh": "15 m"
        },
        {
          "en": "11.25 m",
          "zh": "11.25 m"
        },
        {
          "en": "22.5 m",
          "zh": "22.5 m"
        },
        {
          "en": "18.75 m",
          "zh": "18.75 m"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "t=x/uₓ=1; y=20−5=15.",
        "zh": "t=x/uₓ=1，y=20−5=15。"
      }
    },
    {
      "id": "c13-t02-q03",
      "question": {
        "en": "Launch from ground with horizontal velocity 11 m/s and vertical velocity 20 m/s; g=10 m/s². Find the initial slope dy/dx. (Choose the closest value.)",
        "zh": "从地面抛出，水平初速度 11 m/s、竖直初速度 20 m/s，g=10 m/s²。求初始切线斜率。（选择最接近的值。）"
      },
      "options": [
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
        },
        {
          "en": "2.2727",
          "zh": "2.2727"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Initial slope=uᵧ/uₓ=20/11=1.8182.",
        "zh": "初始斜率=uᵧ/uₓ=20/11=1.8182。"
      }
    },
    {
      "id": "c13-t02-q04",
      "question": {
        "en": "Launch from ground with horizontal velocity 11 m/s and vertical velocity 20 m/s; g=10 m/s². Find the x-coordinate of the vertex.",
        "zh": "从地面抛出，水平初速度 11 m/s、竖直初速度 20 m/s，g=10 m/s²。求顶点横坐标。"
      },
      "options": [
        {
          "en": "33 m",
          "zh": "33 m"
        },
        {
          "en": "27.5 m",
          "zh": "27.5 m"
        },
        {
          "en": "16.5 m",
          "zh": "16.5 m"
        },
        {
          "en": "22 m",
          "zh": "22 m"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The vertex is at t=uᵧ/g=2, x=22.",
        "zh": "最高点 t=uᵧ/g，x=uₓt=22。"
      }
    },
    {
      "id": "c13-t02-q05",
      "question": {
        "en": "Launch from ground with horizontal velocity 12 m/s and vertical velocity 22 m/s; g=10 m/s². Find the coefficient of x² in y(x). (Choose the closest value.)",
        "zh": "从地面抛出，水平初速度 12 m/s、竖直初速度 22 m/s，g=10 m/s²。求 y(x) 中 x² 的系数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-0.2847",
          "zh": "-0.2847"
        },
        {
          "en": "0.2153",
          "zh": "0.2153"
        },
        {
          "en": "-0.0347",
          "zh": "-0.0347"
        },
        {
          "en": "0.4653",
          "zh": "0.4653"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Eliminate t=x/12; coefficient=−5/12²=-0.0347.",
        "zh": "消去 t=x/12，二次项系数 −5/uₓ²=-0.0347。"
      }
    },
    {
      "id": "c13-t02-q06",
      "question": {
        "en": "A projectile from ground has horizontal component 11 m/s, passes through (16.5, 3.75) m, and g=10. Find its initial vertical component.",
        "zh": "地面抛体的水平初速度 11 m/s，经过 (16.5, 3.75) m，g=10。求竖直初速度。"
      },
      "options": [
        {
          "en": "10 m/s",
          "zh": "10 m/s"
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
          "en": "12.5 m/s",
          "zh": "12.5 m/s"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Time=x/uₓ=1.5; uᵧ=(y+5t²)/t=10.",
        "zh": "t=x/uₓ=1.5；uᵧ=(y+5t²)/t=10。"
      }
    },
    {
      "id": "c13-t02-q07",
      "question": {
        "en": "Launch from ground with horizontal velocity 12 m/s and vertical velocity 22 m/s; g=10 m/s². Find the initial slope dy/dx. (Choose the closest value.)",
        "zh": "从地面抛出，水平初速度 12 m/s、竖直初速度 22 m/s，g=10 m/s²。求初始切线斜率。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "2.75",
          "zh": "2.75"
        },
        {
          "en": "1.8333",
          "zh": "1.8333"
        },
        {
          "en": "2.2917",
          "zh": "2.2917"
        },
        {
          "en": "1.375",
          "zh": "1.375"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Initial slope=uᵧ/uₓ=22/12=1.8333.",
        "zh": "初始斜率=uᵧ/uₓ=22/12=1.8333。"
      }
    },
    {
      "id": "c13-t02-q08",
      "question": {
        "en": "Launch from ground with horizontal velocity 12 m/s and vertical velocity 22 m/s; g=10 m/s². Find the x-coordinate of the vertex.",
        "zh": "从地面抛出，水平初速度 12 m/s、竖直初速度 22 m/s，g=10 m/s²。求顶点横坐标。"
      },
      "options": [
        {
          "en": "33 m",
          "zh": "33 m"
        },
        {
          "en": "26.4 m",
          "zh": "26.4 m"
        },
        {
          "en": "19.8 m",
          "zh": "19.8 m"
        },
        {
          "en": "39.6 m",
          "zh": "39.6 m"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The vertex is at t=uᵧ/g=2.2, x=26.4.",
        "zh": "最高点 t=uᵧ/g，x=uₓt=26.4。"
      }
    },
    {
      "id": "c13-t02-q09",
      "question": {
        "en": "Launch from ground with horizontal velocity 13 m/s and vertical velocity 24 m/s; g=10 m/s². Find the coefficient of x² in y(x). (Choose the closest value.)",
        "zh": "从地面抛出，水平初速度 13 m/s、竖直初速度 24 m/s，g=10 m/s²。求 y(x) 中 x² 的系数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.2204",
          "zh": "0.2204"
        },
        {
          "en": "0.4704",
          "zh": "0.4704"
        },
        {
          "en": "-0.0296",
          "zh": "-0.0296"
        },
        {
          "en": "-0.2796",
          "zh": "-0.2796"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Eliminate t=x/13; coefficient=−5/13²=-0.0296.",
        "zh": "消去 t=x/13，二次项系数 −5/uₓ²=-0.0296。"
      }
    },
    {
      "id": "c13-t02-q10",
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
          "en": "14.25 m",
          "zh": "14.25 m"
        },
        {
          "en": "23.75 m",
          "zh": "23.75 m"
        },
        {
          "en": "19 m",
          "zh": "19 m"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "t=x/uₓ=1; y=24−5=19.",
        "zh": "t=x/uₓ=1，y=24−5=19。"
      }
    },
    {
      "id": "c13-t02-q11",
      "question": {
        "en": "Launch from ground with horizontal velocity 13 m/s and vertical velocity 24 m/s; g=10 m/s². Find the initial slope dy/dx. (Choose the closest value.)",
        "zh": "从地面抛出，水平初速度 13 m/s、竖直初速度 24 m/s，g=10 m/s²。求初始切线斜率。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1.3846",
          "zh": "1.3846"
        },
        {
          "en": "1.8462",
          "zh": "1.8462"
        },
        {
          "en": "2.7692",
          "zh": "2.7692"
        },
        {
          "en": "2.3077",
          "zh": "2.3077"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Initial slope=uᵧ/uₓ=24/13=1.8462.",
        "zh": "初始斜率=uᵧ/uₓ=24/13=1.8462。"
      }
    },
    {
      "id": "c13-t02-q12",
      "question": {
        "en": "Launch from ground with horizontal velocity 13 m/s and vertical velocity 24 m/s; g=10 m/s². Find the x-coordinate of the vertex.",
        "zh": "从地面抛出，水平初速度 13 m/s、竖直初速度 24 m/s，g=10 m/s²。求顶点横坐标。"
      },
      "options": [
        {
          "en": "39 m",
          "zh": "39 m"
        },
        {
          "en": "23.4 m",
          "zh": "23.4 m"
        },
        {
          "en": "46.8 m",
          "zh": "46.8 m"
        },
        {
          "en": "31.2 m",
          "zh": "31.2 m"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The vertex is at t=uᵧ/g=2.4, x=31.2.",
        "zh": "最高点 t=uᵧ/g，x=uₓt=31.2。"
      }
    },
    {
      "id": "c13-t02-q13",
      "question": {
        "en": "Launch from ground with horizontal velocity 14 m/s and vertical velocity 26 m/s; g=10 m/s². Find the coefficient of x² in y(x). (Choose the closest value.)",
        "zh": "从地面抛出，水平初速度 14 m/s、竖直初速度 26 m/s，g=10 m/s²。求 y(x) 中 x² 的系数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-0.0255",
          "zh": "-0.0255"
        },
        {
          "en": "-0.2755",
          "zh": "-0.2755"
        },
        {
          "en": "0.4745",
          "zh": "0.4745"
        },
        {
          "en": "0.2245",
          "zh": "0.2245"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Eliminate t=x/14; coefficient=−5/14²=-0.0255.",
        "zh": "消去 t=x/14，二次项系数 −5/uₓ²=-0.0255。"
      }
    },
    {
      "id": "c13-t02-q14",
      "question": {
        "en": "A projectile from ground has horizontal component 13 m/s, passes through (19.5, 3.75) m, and g=10. Find its initial vertical component.",
        "zh": "地面抛体的水平初速度 13 m/s，经过 (19.5, 3.75) m，g=10。求竖直初速度。"
      },
      "options": [
        {
          "en": "10 m/s",
          "zh": "10 m/s"
        },
        {
          "en": "12.5 m/s",
          "zh": "12.5 m/s"
        },
        {
          "en": "7.5 m/s",
          "zh": "7.5 m/s"
        },
        {
          "en": "15 m/s",
          "zh": "15 m/s"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Time=x/uₓ=1.5; uᵧ=(y+5t²)/t=10.",
        "zh": "t=x/uₓ=1.5；uᵧ=(y+5t²)/t=10。"
      }
    },
    {
      "id": "c13-t02-q15",
      "question": {
        "en": "Launch from ground with horizontal velocity 14 m/s and vertical velocity 26 m/s; g=10 m/s². Find the initial slope dy/dx. (Choose the closest value.)",
        "zh": "从地面抛出，水平初速度 14 m/s、竖直初速度 26 m/s，g=10 m/s²。求初始切线斜率。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "2.7857",
          "zh": "2.7857"
        },
        {
          "en": "2.3214",
          "zh": "2.3214"
        },
        {
          "en": "1.8571",
          "zh": "1.8571"
        },
        {
          "en": "1.3929",
          "zh": "1.3929"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Initial slope=uᵧ/uₓ=26/14=1.8571.",
        "zh": "初始斜率=uᵧ/uₓ=26/14=1.8571。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. The Cartesian equation of the trajectory",
        "zh": "1. 轨迹的直角坐标方程"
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
        "en": "2. The Cartesian equation of the trajectory",
        "zh": "2. 轨迹的直角坐标方程"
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
        "en": "3. The Cartesian equation of the trajectory",
        "zh": "3. 轨迹的直角坐标方程"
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
        "en": "<p>Launch from ground with horizontal velocity 16 m/s and vertical velocity 30 m/s; g=10 m/s². Find the x-coordinate of the vertex.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>从地面抛出，水平初速度 16 m/s、竖直初速度 30 m/s，g=10 m/s²。求顶点横坐标。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>The vertex is at t=uᵧ/g=3, x=48.</p><p><b>Answer: 48 m</b></p>",
        "zh": "<p>最高点 t=uᵧ/g，x=uₓt=48。</p><p><b>答案：48 m</b></p>"
      }
    },
    {
      "title": {
        "en": "5. The Cartesian equation of the trajectory",
        "zh": "5. 轨迹的直角坐标方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Launch from ground with horizontal velocity 17 m/s and vertical velocity 32 m/s; g=10 m/s². Find the coefficient of x² in y(x).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>从地面抛出，水平初速度 17 m/s、竖直初速度 32 m/s，g=10 m/s²。求 y(x) 中 x² 的系数。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Eliminate t=x/17; coefficient=−5/17²=-0.0173.</p><p><b>Answer: -0.0173</b></p>",
        "zh": "<p>消去 t=x/17，二次项系数 −5/uₓ²=-0.0173。</p><p><b>答案：-0.0173</b></p>"
      }
    }
  ],
  "references": []
};
