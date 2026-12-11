window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c24-t02"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c08-review); NOT this FP2 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c08-review）视频，并非本节 FP2 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Second order differential equations: The homogeneous case · Explore 1",
        "zh": "二阶齐次微分方程 · 探究 1"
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
        "en": "Second order differential equations: The homogeneous case · Explore 2",
        "zh": "二阶齐次微分方程 · 探究 2"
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
    "en": "<h2>Second order differential equations: The homogeneous case</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Second order differential equations: The homogeneous case</li></ul><h3>02 · Core concepts and derivation</h3><h4>24.2 Second order differential equations: The homogeneous case</h4><p>For ay″+by′+cy=0 with constant coefficients, solve ar²+br+c=0. Distinct real roots give exponentials; a repeated root gives (C+Dx)e^(rx); complex roots α±iβ give e^(αx)(C cosβx+D sinβx).</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(ar^2+br+c=0,\\quad y_h=C_1e^{r_1x}+C_2e^{r_2x}\\ (r_1\\ne r_2\\in\\mathbb R)\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Solve y″+(7)y′+12y=0, y(0)=2, y′(0)=−7. Find y(0.2).</p><p>Roots −3,−4; initial conditions give y=e^(−3x)+e^(−4x). Substitute: 0.9981.</p><p><b>Answer: 0.9981</b></p><h4>Example 2</h4><p>Solve y″+6y′+9y=0, y(0)=1, y′(0)=-2. Find y(0.2).</p><p>Double root −3. y=(C+Dx)e^(−3x), C=D=1. Substitute: 0.6586.</p><p><b>Answer: 0.6586</b></p><h4>Example 3</h4><p>Solve y″+9y=0, y(0)=1, y′(0)=0. Find y(0.2).</p><p>Roots ±3i; y=cos(3x) by the initial conditions. Substitute: 0.8253.</p><p><b>Answer: 0.8253</b></p><h4>Example 4</h4><p>Solve y″+(9)y′+20y=0, y(0)=2, y′(0)=−9. Find y(0.3).</p><p>Roots −4,−5; initial conditions give y=e^(−4x)+e^(−5x). Substitute: 0.5243.</p><p><b>Answer: 0.5243</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>Two independent constants are needed; repeated roots require an extra x factor.</li></ul><h3>05 · Independent practice</h3><p>Identify domains and assumptions, choose the appropriate mathematical method, and verify the result by substitution or an independent calculation. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>二阶齐次微分方程</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：二阶齐次微分方程</li></ul><h3>02 · 核心知识与推导思路</h3><h4>24.2 二阶齐次微分方程</h4><p>常系数二阶齐次方程 ay″+by′+cy=0 对应特征方程 ar²+br+c=0。不同实根给指数解；重根给 (C+Dx)e^(rx)；共轭复根给 e^(αx)(C cosβx+D sinβx)。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(ar^2+br+c=0,\\quad y_h=C_1e^{r_1x}+C_2e^{r_2x}\\ (r_1\\ne r_2\\in\\mathbb R)\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>解 y″+(7)y′+12y=0, y(0)=2, y′(0)=−7，求 y(0.2)。</p><p>特征根 −3、−4，由初值解得 y=e^(−3x)+e^(−4x)。代入得 0.9981。</p><p><b>答案: 0.9981</b></p><h4>例题 2</h4><p>解 y″+6y′+9y=0, y(0)=1, y′(0)=-2，求 y(0.2)。</p><p>二重根 −3，由初值确定 y=(1+x)e^(−3x)。代入得 0.6586。</p><p><b>答案: 0.6586</b></p><h4>例题 3</h4><p>解 y″+9y=0, y(0)=1, y′(0)=0，求 y(0.2)。</p><p>特征根 ±3i，由初值确定 y=cos(3x)。代入得 0.8253。</p><p><b>答案: 0.8253</b></p><h4>例题 4</h4><p>解 y″+(9)y′+20y=0, y(0)=2, y′(0)=−9，求 y(0.3)。</p><p>特征根 −4、−5，由初值解得 y=e^(−4x)+e^(−5x)。代入得 0.5243。</p><p><b>答案: 0.5243</b></p><h3>04 · 易错点与建模假设</h3><ul><li>通解需两个独立常数；重根必须额外乘 x。</li></ul><h3>05 · 自主练习</h3><p>明确数学定义域及条件，选择适当方法，通过代入或独立计算检验结果。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c24-t02-q01",
      "question": {
        "en": "Solve y″+16y′+64y=0, y(0)=1, y′(0)=-7. Find y(0.7). (Choose the closest value.)",
        "zh": "解 y″+16y′+64y=0, y(0)=1, y′(0)=-7，求 y(0.7)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-0.2437",
          "zh": "-0.2437"
        },
        {
          "en": "0.5063",
          "zh": "0.5063"
        },
        {
          "en": "0.0063",
          "zh": "0.0063"
        },
        {
          "en": "0.2563",
          "zh": "0.2563"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Double root −8. y=(C+Dx)e^(−8x), C=D=1. Substitute: 0.0063.",
        "zh": "二重根 −8，由初值确定 y=(1+x)e^(−8x)。代入得 0.0063。"
      }
    },
    {
      "id": "c24-t02-q02",
      "question": {
        "en": "Solve y″+64y=0, y(0)=1, y′(0)=0. Find y(0.7). (Choose the closest value.)",
        "zh": "解 y″+64y=0, y(0)=1, y′(0)=0，求 y(0.7)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1.2756",
          "zh": "1.2756"
        },
        {
          "en": "0.5256",
          "zh": "0.5256"
        },
        {
          "en": "0.7756",
          "zh": "0.7756"
        },
        {
          "en": "1.0256",
          "zh": "1.0256"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Roots ±8i; y=cos(8x) by the initial conditions. Substitute: 0.7756.",
        "zh": "特征根 ±8i，由初值确定 y=cos(8x)。代入得 0.7756。"
      }
    },
    {
      "id": "c24-t02-q03",
      "question": {
        "en": "Solve y″+(19)y′+90y=0, y(0)=2, y′(0)=−19. Find y(0.8). (Choose the closest value.)",
        "zh": "解 y″+(19)y′+90y=0, y(0)=2, y′(0)=−19，求 y(0.8)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.5011",
          "zh": "0.5011"
        },
        {
          "en": "0.0011",
          "zh": "0.0011"
        },
        {
          "en": "0.2511",
          "zh": "0.2511"
        },
        {
          "en": "-0.2489",
          "zh": "-0.2489"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Roots −9,−10; initial conditions give y=e^(−9x)+e^(−10x). Substitute: 0.0011.",
        "zh": "特征根 −9、−10，由初值解得 y=e^(−9x)+e^(−10x)。代入得 0.0011。"
      }
    },
    {
      "id": "c24-t02-q04",
      "question": {
        "en": "Solve y″+18y′+81y=0, y(0)=1, y′(0)=-8. Find y(0.8). (Choose the closest value.)",
        "zh": "解 y″+18y′+81y=0, y(0)=1, y′(0)=-8，求 y(0.8)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-0.2487",
          "zh": "-0.2487"
        },
        {
          "en": "0.5013",
          "zh": "0.5013"
        },
        {
          "en": "0.0013",
          "zh": "0.0013"
        },
        {
          "en": "0.2513",
          "zh": "0.2513"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Double root −9. y=(C+Dx)e^(−9x), C=D=1. Substitute: 0.0013.",
        "zh": "二重根 −9，由初值确定 y=(1+x)e^(−9x)。代入得 0.0013。"
      }
    },
    {
      "id": "c24-t02-q05",
      "question": {
        "en": "Solve y″+81y=0, y(0)=1, y′(0)=0. Find y(0.8). (Choose the closest value.)",
        "zh": "解 y″+81y=0, y(0)=1, y′(0)=0，求 y(0.8)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.8584",
          "zh": "0.8584"
        },
        {
          "en": "0.6084",
          "zh": "0.6084"
        },
        {
          "en": "0.3584",
          "zh": "0.3584"
        },
        {
          "en": "1.1084",
          "zh": "1.1084"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Roots ±9i; y=cos(9x) by the initial conditions. Substitute: 0.6084.",
        "zh": "特征根 ±9i，由初值确定 y=cos(9x)。代入得 0.6084。"
      }
    },
    {
      "id": "c24-t02-q06",
      "question": {
        "en": "Solve y″+(21)y′+110y=0, y(0)=2, y′(0)=−21. Find y(0.9). (Choose the closest value.)",
        "zh": "解 y″+(21)y′+110y=0, y(0)=2, y′(0)=−21，求 y(0.9)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.5002",
          "zh": "0.5002"
        },
        {
          "en": "0.2502",
          "zh": "0.2502"
        },
        {
          "en": "0.0002",
          "zh": "0.0002"
        },
        {
          "en": "-0.2498",
          "zh": "-0.2498"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Roots −10,−11; initial conditions give y=e^(−10x)+e^(−11x). Substitute: 0.0002.",
        "zh": "特征根 −10、−11，由初值解得 y=e^(−10x)+e^(−11x)。代入得 0.0002。"
      }
    },
    {
      "id": "c24-t02-q07",
      "question": {
        "en": "Solve y″+20y′+100y=0, y(0)=1, y′(0)=-9. Find y(0.9). (Choose the closest value.)",
        "zh": "解 y″+20y′+100y=0, y(0)=1, y′(0)=-9，求 y(0.9)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.2502",
          "zh": "0.2502"
        },
        {
          "en": "-0.2498",
          "zh": "-0.2498"
        },
        {
          "en": "0.0002",
          "zh": "0.0002"
        },
        {
          "en": "0.5002",
          "zh": "0.5002"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Double root −10. y=(C+Dx)e^(−10x), C=D=1. Substitute: 0.0002.",
        "zh": "二重根 −10，由初值确定 y=(1+x)e^(−10x)。代入得 0.0002。"
      }
    },
    {
      "id": "c24-t02-q08",
      "question": {
        "en": "Solve y″+100y=0, y(0)=1, y′(0)=0. Find y(0.9). (Choose the closest value.)",
        "zh": "解 y″+100y=0, y(0)=1, y′(0)=0，求 y(0.9)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-0.9111",
          "zh": "-0.9111"
        },
        {
          "en": "-1.1611",
          "zh": "-1.1611"
        },
        {
          "en": "-0.4111",
          "zh": "-0.4111"
        },
        {
          "en": "-0.6611",
          "zh": "-0.6611"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Roots ±10i; y=cos(10x) by the initial conditions. Substitute: -0.9111.",
        "zh": "特征根 ±10i，由初值确定 y=cos(10x)。代入得 -0.9111。"
      }
    },
    {
      "id": "c24-t02-q09",
      "question": {
        "en": "Solve y″+(23)y′+132y=0, y(0)=2, y′(0)=−23. Find y(1). (Choose the closest value.)",
        "zh": "解 y″+(23)y′+132y=0, y(0)=2, y′(0)=−23，求 y(1)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0",
          "zh": "0"
        },
        {
          "en": "-0.25",
          "zh": "-0.25"
        },
        {
          "en": "0.25",
          "zh": "0.25"
        },
        {
          "en": "0.5",
          "zh": "0.5"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Roots −11,−12; initial conditions give y=e^(−11x)+e^(−12x). Substitute: 0.",
        "zh": "特征根 −11、−12，由初值解得 y=e^(−11x)+e^(−12x)。代入得 0。"
      }
    },
    {
      "id": "c24-t02-q10",
      "question": {
        "en": "Solve y″+22y′+121y=0, y(0)=1, y′(0)=-10. Find y(1). (Choose the closest value.)",
        "zh": "解 y″+22y′+121y=0, y(0)=1, y′(0)=-10，求 y(1)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.25",
          "zh": "0.25"
        },
        {
          "en": "0",
          "zh": "0"
        },
        {
          "en": "0.5",
          "zh": "0.5"
        },
        {
          "en": "-0.25",
          "zh": "-0.25"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Double root −11. y=(C+Dx)e^(−11x), C=D=1. Substitute: 0.",
        "zh": "二重根 −11，由初值确定 y=(1+x)e^(−11x)。代入得 0。"
      }
    },
    {
      "id": "c24-t02-q11",
      "question": {
        "en": "Solve y″+121y=0, y(0)=1, y′(0)=0. Find y(1). (Choose the closest value.)",
        "zh": "解 y″+121y=0, y(0)=1, y′(0)=0，求 y(1)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.2544",
          "zh": "0.2544"
        },
        {
          "en": "-0.2456",
          "zh": "-0.2456"
        },
        {
          "en": "0.0044",
          "zh": "0.0044"
        },
        {
          "en": "0.5044",
          "zh": "0.5044"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Roots ±11i; y=cos(11x) by the initial conditions. Substitute: 0.0044.",
        "zh": "特征根 ±11i，由初值确定 y=cos(11x)。代入得 0.0044。"
      }
    },
    {
      "id": "c24-t02-q12",
      "question": {
        "en": "Solve y″+(25)y′+156y=0, y(0)=2, y′(0)=−25. Find y(1.1). (Choose the closest value.)",
        "zh": "解 y″+(25)y′+156y=0, y(0)=2, y′(0)=−25，求 y(1.1)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.25",
          "zh": "0.25"
        },
        {
          "en": "0",
          "zh": "0"
        },
        {
          "en": "0.5",
          "zh": "0.5"
        },
        {
          "en": "-0.25",
          "zh": "-0.25"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Roots −12,−13; initial conditions give y=e^(−12x)+e^(−13x). Substitute: 0.",
        "zh": "特征根 −12、−13，由初值解得 y=e^(−12x)+e^(−13x)。代入得 0。"
      }
    },
    {
      "id": "c24-t02-q13",
      "question": {
        "en": "Solve y″+24y′+144y=0, y(0)=1, y′(0)=-11. Find y(1.1). (Choose the closest value.)",
        "zh": "解 y″+24y′+144y=0, y(0)=1, y′(0)=-11，求 y(1.1)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.5",
          "zh": "0.5"
        },
        {
          "en": "0",
          "zh": "0"
        },
        {
          "en": "0.25",
          "zh": "0.25"
        },
        {
          "en": "-0.25",
          "zh": "-0.25"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Double root −12. y=(C+Dx)e^(−12x), C=D=1. Substitute: 0.",
        "zh": "二重根 −12，由初值确定 y=(1+x)e^(−12x)。代入得 0。"
      }
    },
    {
      "id": "c24-t02-q14",
      "question": {
        "en": "Solve y″+144y=0, y(0)=1, y′(0)=0. Find y(1.1). (Choose the closest value.)",
        "zh": "解 y″+144y=0, y(0)=1, y′(0)=0，求 y(1.1)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1.3059",
          "zh": "1.3059"
        },
        {
          "en": "1.0559",
          "zh": "1.0559"
        },
        {
          "en": "0.8059",
          "zh": "0.8059"
        },
        {
          "en": "0.5559",
          "zh": "0.5559"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Roots ±12i; y=cos(12x) by the initial conditions. Substitute: 0.8059.",
        "zh": "特征根 ±12i，由初值确定 y=cos(12x)。代入得 0.8059。"
      }
    },
    {
      "id": "c24-t02-q15",
      "question": {
        "en": "Solve y″+(27)y′+182y=0, y(0)=2, y′(0)=−27. Find y(1.2). (Choose the closest value.)",
        "zh": "解 y″+(27)y′+182y=0, y(0)=2, y′(0)=−27，求 y(1.2)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.5",
          "zh": "0.5"
        },
        {
          "en": "0.25",
          "zh": "0.25"
        },
        {
          "en": "-0.25",
          "zh": "-0.25"
        },
        {
          "en": "0",
          "zh": "0"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Roots −13,−14; initial conditions give y=e^(−13x)+e^(−14x). Substitute: 0.",
        "zh": "特征根 −13、−14，由初值解得 y=e^(−13x)+e^(−14x)。代入得 0。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Second order differential equations: The homogeneous case",
        "zh": "1. 二阶齐次微分方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Solve y″+(31)y′+240y=0, y(0)=2, y′(0)=−31. Find y(1.4).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>解 y″+(31)y′+240y=0, y(0)=2, y′(0)=−31，求 y(1.4)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Roots −15,−16; initial conditions give y=e^(−15x)+e^(−16x). Substitute: 0.</p><p><b>Answer: 0</b></p>",
        "zh": "<p>特征根 −15、−16，由初值解得 y=e^(−15x)+e^(−16x)。代入得 0。</p><p><b>答案：0</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Second order differential equations: The homogeneous case",
        "zh": "2. 二阶齐次微分方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Solve y″+30y′+225y=0, y(0)=1, y′(0)=-14. Find y(1.4).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>解 y″+30y′+225y=0, y(0)=1, y′(0)=-14，求 y(1.4)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Double root −15. y=(C+Dx)e^(−15x), C=D=1. Substitute: 0.</p><p><b>Answer: 0</b></p>",
        "zh": "<p>二重根 −15，由初值确定 y=(1+x)e^(−15x)。代入得 0。</p><p><b>答案：0</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Second order differential equations: The homogeneous case",
        "zh": "3. 二阶齐次微分方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Solve y″+225y=0, y(0)=1, y′(0)=0. Find y(1.4).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>解 y″+225y=0, y(0)=1, y′(0)=0，求 y(1.4)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Roots ±15i; y=cos(15x) by the initial conditions. Substitute: -0.5477.</p><p><b>Answer: -0.5477</b></p>",
        "zh": "<p>特征根 ±15i，由初值确定 y=cos(15x)。代入得 -0.5477。</p><p><b>答案：-0.5477</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Second order differential equations: The homogeneous case",
        "zh": "4. 二阶齐次微分方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Solve y″+(33)y′+272y=0, y(0)=2, y′(0)=−33. Find y(1.5).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>解 y″+(33)y′+272y=0, y(0)=2, y′(0)=−33，求 y(1.5)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Roots −16,−17; initial conditions give y=e^(−16x)+e^(−17x). Substitute: 0.</p><p><b>Answer: 0</b></p>",
        "zh": "<p>特征根 −16、−17，由初值解得 y=e^(−16x)+e^(−17x)。代入得 0。</p><p><b>答案：0</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Second order differential equations: The homogeneous case",
        "zh": "5. 二阶齐次微分方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Solve y″+32y′+256y=0, y(0)=1, y′(0)=-15. Find y(1.5).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>解 y″+32y′+256y=0, y(0)=1, y′(0)=-15，求 y(1.5)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Double root −16. y=(C+Dx)e^(−16x), C=D=1. Substitute: 0.</p><p><b>Answer: 0</b></p>",
        "zh": "<p>二重根 −16，由初值确定 y=(1+x)e^(−16x)。代入得 0。</p><p><b>答案：0</b></p>"
      }
    }
  ],
  "references": []
};
