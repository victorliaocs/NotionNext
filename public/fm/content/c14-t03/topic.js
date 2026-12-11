window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c14-t03"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c02-t01); NOT this FM lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c02-t01）视频，并非本节 FM 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Centres of mass of solids · Explore 1",
        "zh": "立体的质心 · 探究 1"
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
        "en": "Centres of mass of solids · Explore 2",
        "zh": "立体的质心 · 探究 2"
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
    "en": "<h2>Centres of mass of solids</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Centres of mass of solids</li></ul><h3>02 · Core concepts and derivation</h3><h4>14.3 Centres of mass of solids</h4><p>Slice a uniform solid along an axis. A slice with cross-sectional area A(x) has volume A(x)dx, so its first moment is xA(x)dx. For rotation around the x-axis, A=πr². Symmetry places the centre of mass on the axis.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\bar x=\\frac{\\int_a^b xA(x)\\,dx}{\\int_a^b A(x)\\,dx},\\quad A(x)=\\pi r(x)^2\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Uniform solid has radius r(x)=2·(x/4)^1 for 0≤x≤4 m. Find centroid x.</p><p>A∝x^2; x̄=(∫x^3dx)/(∫x^2dx)=3/4×4=3.</p><p><b>Answer: 3 m</b></p><h4>Example 2</h4><p>Uniform solid has radius r(x)=2·(x/4)^0.5 for 0≤x≤4 m. Find centroid x.</p><p>A∝x^1; x̄=(∫x^2dx)/(∫x^1dx)=2/3×4=2.6667.</p><p><b>Answer: 2.6667 m</b></p><h4>Example 3</h4><p>Uniform cylinder has length 4 m. Find centroid distance from one end.</p><p>By symmetry x̄=h/2=2.</p><p><b>Answer: 2 m</b></p><h4>Example 4</h4><p>A uniform solid hemisphere has radius 2 m. Find centroid distance from its flat face.</p><p>A(x)=π(2²−x²); ratio of integrals ∫xA/∫A=3r/8=0.75.</p><p><b>Answer: 0.75 m</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>A solid cone has centre of mass h/4 from the base, not h/3 (which is the centroid of a triangular lamina measured from its base).</li></ul><h3>05 · Independent practice</h3><p>Draw a diagram, state the sign convention and assumptions, use consistent SI units, and check whether your result is physically possible. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>立体的质心</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：立体的质心</li></ul><h3>02 · 核心知识与推导思路</h3><h4>14.3 立体的质心</h4><p>将均匀立体沿轴切成薄片，截面积 A(x) 对应体积 A(x)dx，一阶矩为 xA(x)dx。绕 x 轴旋转时 A=πr²，对称性使质心位于轴上。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\bar x=\\frac{\\int_a^b xA(x)\\,dx}{\\int_a^b A(x)\\,dx},\\quad A(x)=\\pi r(x)^2\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>均匀旋转体半径 r(x)=2·(x/4)^1，0≤x≤4 m，求质心 x。</p><p>截面积正比于 x^2，对 xA 与 A 积分取比得 3。</p><p><b>答案: 3 m</b></p><h4>例题 2</h4><p>均匀旋转体半径 r(x)=2·(x/4)^0.5，0≤x≤4 m，求质心 x。</p><p>截面积正比于 x^1，对 xA 与 A 积分取比得 2.6667。</p><p><b>答案: 2.6667 m</b></p><h4>例题 3</h4><p>均匀圆柱长 4 m，求质心距一端的距离。</p><p>由对称性 x̄=h/2=2。</p><p><b>答案: 2 m</b></p><h4>例题 4</h4><p>均匀实心半球半径 2 m，求质心距平底面的距离。</p><p>截面积 A(x)=π(r²−x²)，从 0 到 r 积分，质心 3r/8=0.75。</p><p><b>答案: 0.75 m</b></p><h3>04 · 易错点与建模假设</h3><ul><li>实心圆锥质心距底面 h/4，而非三角形薄片的 h/3。</li></ul><h3>05 · 自主练习</h3><p>画示意图、注明正方向与建模假设、统一国际单位，并检查结果是否符合物理约束。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c14-t03-q01",
      "question": {
        "en": "Uniform solid has radius r(x)=6·(x/8)^1 for 0≤x≤8 m. Find centroid x.",
        "zh": "均匀旋转体半径 r(x)=6·(x/8)^1，0≤x≤8 m，求质心 x。"
      },
      "options": [
        {
          "en": "4.5 m",
          "zh": "4.5 m"
        },
        {
          "en": "7.5 m",
          "zh": "7.5 m"
        },
        {
          "en": "9 m",
          "zh": "9 m"
        },
        {
          "en": "6 m",
          "zh": "6 m"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "A∝x^2; x̄=(∫x^3dx)/(∫x^2dx)=3/4×8=6.",
        "zh": "截面积正比于 x^2，对 xA 与 A 积分取比得 6。"
      }
    },
    {
      "id": "c14-t03-q02",
      "question": {
        "en": "Uniform solid has radius r(x)=6·(x/8)^0.5 for 0≤x≤8 m. Find centroid x. (Choose the closest value.)",
        "zh": "均匀旋转体半径 r(x)=6·(x/8)^0.5，0≤x≤8 m，求质心 x。（选择最接近的值。）"
      },
      "options": [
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
        },
        {
          "en": "5.3333 m",
          "zh": "5.3333 m"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "A∝x^1; x̄=(∫x^2dx)/(∫x^1dx)=2/3×8=5.3333.",
        "zh": "截面积正比于 x^1，对 xA 与 A 积分取比得 5.3333。"
      }
    },
    {
      "id": "c14-t03-q03",
      "question": {
        "en": "Uniform cylinder has length 8 m. Find centroid distance from one end.",
        "zh": "均匀圆柱长 8 m，求质心距一端的距离。"
      },
      "options": [
        {
          "en": "3 m",
          "zh": "3 m"
        },
        {
          "en": "4 m",
          "zh": "4 m"
        },
        {
          "en": "5 m",
          "zh": "5 m"
        },
        {
          "en": "6 m",
          "zh": "6 m"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "By symmetry x̄=h/2=4.",
        "zh": "由对称性 x̄=h/2=4。"
      }
    },
    {
      "id": "c14-t03-q04",
      "question": {
        "en": "A uniform solid hemisphere has radius 6 m. Find centroid distance from its flat face.",
        "zh": "均匀实心半球半径 6 m，求质心距平底面的距离。"
      },
      "options": [
        {
          "en": "1.6875 m",
          "zh": "1.6875 m"
        },
        {
          "en": "2.8125 m",
          "zh": "2.8125 m"
        },
        {
          "en": "3.375 m",
          "zh": "3.375 m"
        },
        {
          "en": "2.25 m",
          "zh": "2.25 m"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "A(x)=π(6²−x²); ratio of integrals ∫xA/∫A=3r/8=2.25.",
        "zh": "截面积 A(x)=π(r²−x²)，从 0 到 r 积分，质心 3r/8=2.25。"
      }
    },
    {
      "id": "c14-t03-q05",
      "question": {
        "en": "Uniform solid has radius r(x)=7·(x/9)^1 for 0≤x≤9 m. Find centroid x.",
        "zh": "均匀旋转体半径 r(x)=7·(x/9)^1，0≤x≤9 m，求质心 x。"
      },
      "options": [
        {
          "en": "5.0625 m",
          "zh": "5.0625 m"
        },
        {
          "en": "8.4375 m",
          "zh": "8.4375 m"
        },
        {
          "en": "6.75 m",
          "zh": "6.75 m"
        },
        {
          "en": "10.125 m",
          "zh": "10.125 m"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "A∝x^2; x̄=(∫x^3dx)/(∫x^2dx)=3/4×9=6.75.",
        "zh": "截面积正比于 x^2，对 xA 与 A 积分取比得 6.75。"
      }
    },
    {
      "id": "c14-t03-q06",
      "question": {
        "en": "Uniform solid has radius r(x)=7·(x/9)^0.5 for 0≤x≤9 m. Find centroid x.",
        "zh": "均匀旋转体半径 r(x)=7·(x/9)^0.5，0≤x≤9 m，求质心 x。"
      },
      "options": [
        {
          "en": "6 m",
          "zh": "6 m"
        },
        {
          "en": "4.5 m",
          "zh": "4.5 m"
        },
        {
          "en": "7.5 m",
          "zh": "7.5 m"
        },
        {
          "en": "9 m",
          "zh": "9 m"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "A∝x^1; x̄=(∫x^2dx)/(∫x^1dx)=2/3×9=6.",
        "zh": "截面积正比于 x^1，对 xA 与 A 积分取比得 6。"
      }
    },
    {
      "id": "c14-t03-q07",
      "question": {
        "en": "Uniform cylinder has length 9 m. Find centroid distance from one end.",
        "zh": "均匀圆柱长 9 m，求质心距一端的距离。"
      },
      "options": [
        {
          "en": "5.625 m",
          "zh": "5.625 m"
        },
        {
          "en": "4.5 m",
          "zh": "4.5 m"
        },
        {
          "en": "6.75 m",
          "zh": "6.75 m"
        },
        {
          "en": "3.375 m",
          "zh": "3.375 m"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "By symmetry x̄=h/2=4.5.",
        "zh": "由对称性 x̄=h/2=4.5。"
      }
    },
    {
      "id": "c14-t03-q08",
      "question": {
        "en": "A uniform solid hemisphere has radius 7 m. Find centroid distance from its flat face.",
        "zh": "均匀实心半球半径 7 m，求质心距平底面的距离。"
      },
      "options": [
        {
          "en": "2.625 m",
          "zh": "2.625 m"
        },
        {
          "en": "3.9375 m",
          "zh": "3.9375 m"
        },
        {
          "en": "1.9688 m",
          "zh": "1.9688 m"
        },
        {
          "en": "3.2812 m",
          "zh": "3.2812 m"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "A(x)=π(7²−x²); ratio of integrals ∫xA/∫A=3r/8=2.625.",
        "zh": "截面积 A(x)=π(r²−x²)，从 0 到 r 积分，质心 3r/8=2.625。"
      }
    },
    {
      "id": "c14-t03-q09",
      "question": {
        "en": "Uniform solid has radius r(x)=8·(x/10)^1 for 0≤x≤10 m. Find centroid x.",
        "zh": "均匀旋转体半径 r(x)=8·(x/10)^1，0≤x≤10 m，求质心 x。"
      },
      "options": [
        {
          "en": "7.5 m",
          "zh": "7.5 m"
        },
        {
          "en": "11.25 m",
          "zh": "11.25 m"
        },
        {
          "en": "5.625 m",
          "zh": "5.625 m"
        },
        {
          "en": "9.375 m",
          "zh": "9.375 m"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "A∝x^2; x̄=(∫x^3dx)/(∫x^2dx)=3/4×10=7.5.",
        "zh": "截面积正比于 x^2，对 xA 与 A 积分取比得 7.5。"
      }
    },
    {
      "id": "c14-t03-q10",
      "question": {
        "en": "Uniform solid has radius r(x)=8·(x/10)^0.5 for 0≤x≤10 m. Find centroid x. (Choose the closest value.)",
        "zh": "均匀旋转体半径 r(x)=8·(x/10)^0.5，0≤x≤10 m，求质心 x。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "6.6667 m",
          "zh": "6.6667 m"
        },
        {
          "en": "10 m",
          "zh": "10 m"
        },
        {
          "en": "5 m",
          "zh": "5 m"
        },
        {
          "en": "8.3333 m",
          "zh": "8.3333 m"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "A∝x^1; x̄=(∫x^2dx)/(∫x^1dx)=2/3×10=6.6667.",
        "zh": "截面积正比于 x^1，对 xA 与 A 积分取比得 6.6667。"
      }
    },
    {
      "id": "c14-t03-q11",
      "question": {
        "en": "Uniform cylinder has length 10 m. Find centroid distance from one end.",
        "zh": "均匀圆柱长 10 m，求质心距一端的距离。"
      },
      "options": [
        {
          "en": "3.75 m",
          "zh": "3.75 m"
        },
        {
          "en": "6.25 m",
          "zh": "6.25 m"
        },
        {
          "en": "7.5 m",
          "zh": "7.5 m"
        },
        {
          "en": "5 m",
          "zh": "5 m"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "By symmetry x̄=h/2=5.",
        "zh": "由对称性 x̄=h/2=5。"
      }
    },
    {
      "id": "c14-t03-q12",
      "question": {
        "en": "A uniform solid hemisphere has radius 8 m. Find centroid distance from its flat face.",
        "zh": "均匀实心半球半径 8 m，求质心距平底面的距离。"
      },
      "options": [
        {
          "en": "2.25 m",
          "zh": "2.25 m"
        },
        {
          "en": "3 m",
          "zh": "3 m"
        },
        {
          "en": "4.5 m",
          "zh": "4.5 m"
        },
        {
          "en": "3.75 m",
          "zh": "3.75 m"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "A(x)=π(8²−x²); ratio of integrals ∫xA/∫A=3r/8=3.",
        "zh": "截面积 A(x)=π(r²−x²)，从 0 到 r 积分，质心 3r/8=3。"
      }
    },
    {
      "id": "c14-t03-q13",
      "question": {
        "en": "Uniform solid has radius r(x)=9·(x/11)^1 for 0≤x≤11 m. Find centroid x.",
        "zh": "均匀旋转体半径 r(x)=9·(x/11)^1，0≤x≤11 m，求质心 x。"
      },
      "options": [
        {
          "en": "6.1875 m",
          "zh": "6.1875 m"
        },
        {
          "en": "10.3125 m",
          "zh": "10.3125 m"
        },
        {
          "en": "12.375 m",
          "zh": "12.375 m"
        },
        {
          "en": "8.25 m",
          "zh": "8.25 m"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "A∝x^2; x̄=(∫x^3dx)/(∫x^2dx)=3/4×11=8.25.",
        "zh": "截面积正比于 x^2，对 xA 与 A 积分取比得 8.25。"
      }
    },
    {
      "id": "c14-t03-q14",
      "question": {
        "en": "Uniform solid has radius r(x)=9·(x/11)^0.5 for 0≤x≤11 m. Find centroid x. (Choose the closest value.)",
        "zh": "均匀旋转体半径 r(x)=9·(x/11)^0.5，0≤x≤11 m，求质心 x。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "7.3333 m",
          "zh": "7.3333 m"
        },
        {
          "en": "5.5 m",
          "zh": "5.5 m"
        },
        {
          "en": "9.1667 m",
          "zh": "9.1667 m"
        },
        {
          "en": "11 m",
          "zh": "11 m"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "A∝x^1; x̄=(∫x^2dx)/(∫x^1dx)=2/3×11=7.3333.",
        "zh": "截面积正比于 x^1，对 xA 与 A 积分取比得 7.3333。"
      }
    },
    {
      "id": "c14-t03-q15",
      "question": {
        "en": "Uniform cylinder has length 11 m. Find centroid distance from one end.",
        "zh": "均匀圆柱长 11 m，求质心距一端的距离。"
      },
      "options": [
        {
          "en": "4.125 m",
          "zh": "4.125 m"
        },
        {
          "en": "6.875 m",
          "zh": "6.875 m"
        },
        {
          "en": "5.5 m",
          "zh": "5.5 m"
        },
        {
          "en": "8.25 m",
          "zh": "8.25 m"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "By symmetry x̄=h/2=5.5.",
        "zh": "由对称性 x̄=h/2=5.5。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Centres of mass of solids",
        "zh": "1. 立体的质心"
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
        "en": "2. Centres of mass of solids",
        "zh": "2. 立体的质心"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Uniform solid has radius r(x)=11·(x/13)^0.5 for 0≤x≤13 m. Find centroid x.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>均匀旋转体半径 r(x)=11·(x/13)^0.5，0≤x≤13 m，求质心 x。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>A∝x^1; x̄=(∫x^2dx)/(∫x^1dx)=2/3×13=8.6667.</p><p><b>Answer: 8.6667 m</b></p>",
        "zh": "<p>截面积正比于 x^1，对 xA 与 A 积分取比得 8.6667。</p><p><b>答案：8.6667 m</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Centres of mass of solids",
        "zh": "3. 立体的质心"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Uniform cylinder has length 13 m. Find centroid distance from one end.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>均匀圆柱长 13 m，求质心距一端的距离。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>By symmetry x̄=h/2=6.5.</p><p><b>Answer: 6.5 m</b></p>",
        "zh": "<p>由对称性 x̄=h/2=6.5。</p><p><b>答案：6.5 m</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Centres of mass of solids",
        "zh": "4. 立体的质心"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A uniform solid hemisphere has radius 11 m. Find centroid distance from its flat face.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>均匀实心半球半径 11 m，求质心距平底面的距离。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>A(x)=π(11²−x²); ratio of integrals ∫xA/∫A=3r/8=4.125.</p><p><b>Answer: 4.125 m</b></p>",
        "zh": "<p>截面积 A(x)=π(r²−x²)，从 0 到 r 积分，质心 3r/8=4.125。</p><p><b>答案：4.125 m</b></p>"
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
        "en": "<p>Uniform solid has radius r(x)=12·(x/14)^1 for 0≤x≤14 m. Find centroid x.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>均匀旋转体半径 r(x)=12·(x/14)^1，0≤x≤14 m，求质心 x。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>A∝x^2; x̄=(∫x^3dx)/(∫x^2dx)=3/4×14=10.5.</p><p><b>Answer: 10.5 m</b></p>",
        "zh": "<p>截面积正比于 x^2，对 xA 与 A 积分取比得 10.5。</p><p><b>答案：10.5 m</b></p>"
      }
    }
  ],
  "references": []
};
