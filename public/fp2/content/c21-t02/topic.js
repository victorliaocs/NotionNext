window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c21-t02"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c04-review); NOT this FP2 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c04-review）视频，并非本节 FP2 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Parametric equations · Explore 1",
        "zh": "参数方程 · 探究 1"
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
        "en": "Parametric equations · Explore 2",
        "zh": "参数方程 · 探究 2"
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
    "en": "<h2>Parametric equations</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Parametric equations</li></ul><h3>02 · Core concepts and derivation</h3><h4>21.2 Parametric equations</h4><p>For x=x(t), y=y(t), divide the derivatives to obtain dy/dx when dx/dt≠0. Differentiate the slope with respect to t and divide again by dx/dt to obtain the second derivative.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt},\\quad\\frac{d^2y}{dx^2}=\\frac{d}{dt}(dy/dx)\\bigg/\\frac{dx}{dt}\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>x=t², y=t³. Find dy/dx at t=3.</p><p>dx/dt=2t, dy/dt=3t², slope=3t/2, second derivative=3/(4t), y=t³. At t=3: 4.5.</p><p><b>Answer: 4.5</b></p><h4>Example 2</h4><p>x=t², y=t³. Find d²y/dx² at t=3.</p><p>dx/dt=2t, dy/dt=3t², slope=3t/2, second derivative=3/(4t), y=t³. At t=3: 0.25.</p><p><b>Answer: 0.25</b></p><h4>Example 3</h4><p>x=t², y=t³. Find y at t=3.</p><p>dx/dt=2t, dy/dt=3t², slope=3t/2, second derivative=3/(4t), y=t³. At t=3: 27.</p><p><b>Answer: 27</b></p><h4>Example 4</h4><p>x=t², y=t³. Find dy/dx at t=4.</p><p>dx/dt=2t, dy/dt=3t², slope=3t/2, second derivative=3/(4t), y=t³. At t=4: 6.</p><p><b>Answer: 6</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>Second derivatives are not the ratio of the second parameter derivatives.</li></ul><h3>05 · Independent practice</h3><p>Identify domains and assumptions, choose the appropriate mathematical method, and verify the result by substitution or an independent calculation. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>参数方程</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：参数方程</li></ul><h3>02 · 核心知识与推导思路</h3><h4>21.2 参数方程</h4><p>对于参数方程 x=x(t), y=y(t)，当 dx/dt≠0 时两导数相除得 dy/dx；斜率再对 t 求导并除以 dx/dt，得到二阶导数。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt},\\quad\\frac{d^2y}{dx^2}=\\frac{d}{dt}(dy/dx)\\bigg/\\frac{dx}{dt}\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>x=t²，y=t³，求 t=3 时 dy/dx。</p><p>dx/dt=2t，dy/dt=3t²，斜率 3t/2，二阶导数 3/(4t)，y=t³；代入得 4.5。</p><p><b>答案: 4.5</b></p><h4>例题 2</h4><p>x=t²，y=t³，求 t=3 时 d²y/dx²。</p><p>dx/dt=2t，dy/dt=3t²，斜率 3t/2，二阶导数 3/(4t)，y=t³；代入得 0.25。</p><p><b>答案: 0.25</b></p><h4>例题 3</h4><p>x=t²，y=t³，求 t=3 时 y。</p><p>dx/dt=2t，dy/dt=3t²，斜率 3t/2，二阶导数 3/(4t)，y=t³；代入得 27。</p><p><b>答案: 27</b></p><h4>例题 4</h4><p>x=t²，y=t³，求 t=4 时 dy/dx。</p><p>dx/dt=2t，dy/dt=3t²，斜率 3t/2，二阶导数 3/(4t)，y=t³；代入得 6。</p><p><b>答案: 6</b></p><h3>04 · 易错点与建模假设</h3><ul><li>二阶导数不是两个参数二阶导数之比。</li></ul><h3>05 · 自主练习</h3><p>明确数学定义域及条件，选择适当方法，通过代入或独立计算检验结果。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c21-t02-q01",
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
          "en": "0.3438",
          "zh": "0.3438"
        },
        {
          "en": "-0.1562",
          "zh": "-0.1562"
        },
        {
          "en": "0.0938",
          "zh": "0.0938"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "dx/dt=2t, dy/dt=3t², slope=3t/2, second derivative=3/(4t), y=t³. At t=8: 0.0938.",
        "zh": "dx/dt=2t，dy/dt=3t²，斜率 3t/2，二阶导数 3/(4t)，y=t³；代入得 0.0938。"
      }
    },
    {
      "id": "c21-t02-q02",
      "question": {
        "en": "x=t², y=t³. Find y at t=8.",
        "zh": "x=t²，y=t³，求 t=8 时 y。"
      },
      "options": [
        {
          "en": "384",
          "zh": "384"
        },
        {
          "en": "768",
          "zh": "768"
        },
        {
          "en": "640",
          "zh": "640"
        },
        {
          "en": "512",
          "zh": "512"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "dx/dt=2t, dy/dt=3t², slope=3t/2, second derivative=3/(4t), y=t³. At t=8: 512.",
        "zh": "dx/dt=2t，dy/dt=3t²，斜率 3t/2，二阶导数 3/(4t)，y=t³；代入得 512。"
      }
    },
    {
      "id": "c21-t02-q03",
      "question": {
        "en": "x=t², y=t³. Find dy/dx at t=9.",
        "zh": "x=t²，y=t³，求 t=9 时 dy/dx。"
      },
      "options": [
        {
          "en": "10.125",
          "zh": "10.125"
        },
        {
          "en": "16.875",
          "zh": "16.875"
        },
        {
          "en": "20.25",
          "zh": "20.25"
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
      "id": "c21-t02-q04",
      "question": {
        "en": "x=t², y=t³. Find d²y/dx² at t=9. (Choose the closest value.)",
        "zh": "x=t²，y=t³，求 t=9 时 d²y/dx²。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.0833",
          "zh": "0.0833"
        },
        {
          "en": "-0.1667",
          "zh": "-0.1667"
        },
        {
          "en": "0.3333",
          "zh": "0.3333"
        },
        {
          "en": "0.5833",
          "zh": "0.5833"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "dx/dt=2t, dy/dt=3t², slope=3t/2, second derivative=3/(4t), y=t³. At t=9: 0.0833.",
        "zh": "dx/dt=2t，dy/dt=3t²，斜率 3t/2，二阶导数 3/(4t)，y=t³；代入得 0.0833。"
      }
    },
    {
      "id": "c21-t02-q05",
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
          "en": "546.75",
          "zh": "546.75"
        },
        {
          "en": "911.25",
          "zh": "911.25"
        },
        {
          "en": "729",
          "zh": "729"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "dx/dt=2t, dy/dt=3t², slope=3t/2, second derivative=3/(4t), y=t³. At t=9: 729.",
        "zh": "dx/dt=2t，dy/dt=3t²，斜率 3t/2，二阶导数 3/(4t)，y=t³；代入得 729。"
      }
    },
    {
      "id": "c21-t02-q06",
      "question": {
        "en": "x=t², y=t³. Find dy/dx at t=10.",
        "zh": "x=t²，y=t³，求 t=10 时 dy/dx。"
      },
      "options": [
        {
          "en": "18.75",
          "zh": "18.75"
        },
        {
          "en": "22.5",
          "zh": "22.5"
        },
        {
          "en": "15",
          "zh": "15"
        },
        {
          "en": "11.25",
          "zh": "11.25"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "dx/dt=2t, dy/dt=3t², slope=3t/2, second derivative=3/(4t), y=t³. At t=10: 15.",
        "zh": "dx/dt=2t，dy/dt=3t²，斜率 3t/2，二阶导数 3/(4t)，y=t³；代入得 15。"
      }
    },
    {
      "id": "c21-t02-q07",
      "question": {
        "en": "x=t², y=t³. Find d²y/dx² at t=10.",
        "zh": "x=t²，y=t³，求 t=10 时 d²y/dx²。"
      },
      "options": [
        {
          "en": "-0.175",
          "zh": "-0.175"
        },
        {
          "en": "0.075",
          "zh": "0.075"
        },
        {
          "en": "0.325",
          "zh": "0.325"
        },
        {
          "en": "0.575",
          "zh": "0.575"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "dx/dt=2t, dy/dt=3t², slope=3t/2, second derivative=3/(4t), y=t³. At t=10: 0.075.",
        "zh": "dx/dt=2t，dy/dt=3t²，斜率 3t/2，二阶导数 3/(4t)，y=t³；代入得 0.075。"
      }
    },
    {
      "id": "c21-t02-q08",
      "question": {
        "en": "x=t², y=t³. Find y at t=10.",
        "zh": "x=t²，y=t³，求 t=10 时 y。"
      },
      "options": [
        {
          "en": "1000",
          "zh": "1000"
        },
        {
          "en": "1250",
          "zh": "1250"
        },
        {
          "en": "1500",
          "zh": "1500"
        },
        {
          "en": "750",
          "zh": "750"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "dx/dt=2t, dy/dt=3t², slope=3t/2, second derivative=3/(4t), y=t³. At t=10: 1000.",
        "zh": "dx/dt=2t，dy/dt=3t²，斜率 3t/2，二阶导数 3/(4t)，y=t³；代入得 1000。"
      }
    },
    {
      "id": "c21-t02-q09",
      "question": {
        "en": "x=t², y=t³. Find dy/dx at t=11.",
        "zh": "x=t²，y=t³，求 t=11 时 dy/dx。"
      },
      "options": [
        {
          "en": "16.5",
          "zh": "16.5"
        },
        {
          "en": "24.75",
          "zh": "24.75"
        },
        {
          "en": "12.375",
          "zh": "12.375"
        },
        {
          "en": "20.625",
          "zh": "20.625"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "dx/dt=2t, dy/dt=3t², slope=3t/2, second derivative=3/(4t), y=t³. At t=11: 16.5.",
        "zh": "dx/dt=2t，dy/dt=3t²，斜率 3t/2，二阶导数 3/(4t)，y=t³；代入得 16.5。"
      }
    },
    {
      "id": "c21-t02-q10",
      "question": {
        "en": "x=t², y=t³. Find d²y/dx² at t=11. (Choose the closest value.)",
        "zh": "x=t²，y=t³，求 t=11 时 d²y/dx²。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.3182",
          "zh": "0.3182"
        },
        {
          "en": "0.0682",
          "zh": "0.0682"
        },
        {
          "en": "-0.1818",
          "zh": "-0.1818"
        },
        {
          "en": "0.5682",
          "zh": "0.5682"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "dx/dt=2t, dy/dt=3t², slope=3t/2, second derivative=3/(4t), y=t³. At t=11: 0.0682.",
        "zh": "dx/dt=2t，dy/dt=3t²，斜率 3t/2，二阶导数 3/(4t)，y=t³；代入得 0.0682。"
      }
    },
    {
      "id": "c21-t02-q11",
      "question": {
        "en": "x=t², y=t³. Find y at t=11.",
        "zh": "x=t²，y=t³，求 t=11 时 y。"
      },
      "options": [
        {
          "en": "1996.5",
          "zh": "1996.5"
        },
        {
          "en": "998.25",
          "zh": "998.25"
        },
        {
          "en": "1331",
          "zh": "1331"
        },
        {
          "en": "1663.75",
          "zh": "1663.75"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "dx/dt=2t, dy/dt=3t², slope=3t/2, second derivative=3/(4t), y=t³. At t=11: 1331.",
        "zh": "dx/dt=2t，dy/dt=3t²，斜率 3t/2，二阶导数 3/(4t)，y=t³；代入得 1331。"
      }
    },
    {
      "id": "c21-t02-q12",
      "question": {
        "en": "x=t², y=t³. Find dy/dx at t=12.",
        "zh": "x=t²，y=t³，求 t=12 时 dy/dx。"
      },
      "options": [
        {
          "en": "13.5",
          "zh": "13.5"
        },
        {
          "en": "27",
          "zh": "27"
        },
        {
          "en": "18",
          "zh": "18"
        },
        {
          "en": "22.5",
          "zh": "22.5"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "dx/dt=2t, dy/dt=3t², slope=3t/2, second derivative=3/(4t), y=t³. At t=12: 18.",
        "zh": "dx/dt=2t，dy/dt=3t²，斜率 3t/2，二阶导数 3/(4t)，y=t³；代入得 18。"
      }
    },
    {
      "id": "c21-t02-q13",
      "question": {
        "en": "x=t², y=t³. Find d²y/dx² at t=12.",
        "zh": "x=t²，y=t³，求 t=12 时 d²y/dx²。"
      },
      "options": [
        {
          "en": "0.3125",
          "zh": "0.3125"
        },
        {
          "en": "0.0625",
          "zh": "0.0625"
        },
        {
          "en": "0.5625",
          "zh": "0.5625"
        },
        {
          "en": "-0.1875",
          "zh": "-0.1875"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "dx/dt=2t, dy/dt=3t², slope=3t/2, second derivative=3/(4t), y=t³. At t=12: 0.0625.",
        "zh": "dx/dt=2t，dy/dt=3t²，斜率 3t/2，二阶导数 3/(4t)，y=t³；代入得 0.0625。"
      }
    },
    {
      "id": "c21-t02-q14",
      "question": {
        "en": "x=t², y=t³. Find y at t=12.",
        "zh": "x=t²，y=t³，求 t=12 时 y。"
      },
      "options": [
        {
          "en": "1728",
          "zh": "1728"
        },
        {
          "en": "1296",
          "zh": "1296"
        },
        {
          "en": "2160",
          "zh": "2160"
        },
        {
          "en": "2592",
          "zh": "2592"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "dx/dt=2t, dy/dt=3t², slope=3t/2, second derivative=3/(4t), y=t³. At t=12: 1728.",
        "zh": "dx/dt=2t，dy/dt=3t²，斜率 3t/2，二阶导数 3/(4t)，y=t³；代入得 1728。"
      }
    },
    {
      "id": "c21-t02-q15",
      "question": {
        "en": "x=t², y=t³. Find dy/dx at t=13.",
        "zh": "x=t²，y=t³，求 t=13 时 dy/dx。"
      },
      "options": [
        {
          "en": "29.25",
          "zh": "29.25"
        },
        {
          "en": "19.5",
          "zh": "19.5"
        },
        {
          "en": "24.375",
          "zh": "24.375"
        },
        {
          "en": "14.625",
          "zh": "14.625"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "dx/dt=2t, dy/dt=3t², slope=3t/2, second derivative=3/(4t), y=t³. At t=13: 19.5.",
        "zh": "dx/dt=2t，dy/dt=3t²，斜率 3t/2，二阶导数 3/(4t)，y=t³；代入得 19.5。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Parametric equations",
        "zh": "1. 参数方程"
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
        "en": "2. Parametric equations",
        "zh": "2. 参数方程"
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
    },
    {
      "title": {
        "en": "3. Parametric equations",
        "zh": "3. 参数方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>x=t², y=t³. Find y at t=15.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>x=t²，y=t³，求 t=15 时 y。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>dx/dt=2t, dy/dt=3t², slope=3t/2, second derivative=3/(4t), y=t³. At t=15: 3375.</p><p><b>Answer: 3375</b></p>",
        "zh": "<p>dx/dt=2t，dy/dt=3t²，斜率 3t/2，二阶导数 3/(4t)，y=t³；代入得 3375。</p><p><b>答案：3375</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Parametric equations",
        "zh": "4. 参数方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>x=t², y=t³. Find dy/dx at t=16.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>x=t²，y=t³，求 t=16 时 dy/dx。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>dx/dt=2t, dy/dt=3t², slope=3t/2, second derivative=3/(4t), y=t³. At t=16: 24.</p><p><b>Answer: 24</b></p>",
        "zh": "<p>dx/dt=2t，dy/dt=3t²，斜率 3t/2，二阶导数 3/(4t)，y=t³；代入得 24。</p><p><b>答案：24</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Parametric equations",
        "zh": "5. 参数方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>x=t², y=t³. Find d²y/dx² at t=16.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>x=t²，y=t³，求 t=16 时 d²y/dx²。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>dx/dt=2t, dy/dt=3t², slope=3t/2, second derivative=3/(4t), y=t³. At t=16: 0.0469.</p><p><b>Answer: 0.0469</b></p>",
        "zh": "<p>dx/dt=2t，dy/dt=3t²，斜率 3t/2，二阶导数 3/(4t)，y=t³；代入得 0.0469。</p><p><b>答案：0.0469</b></p>"
      }
    }
  ],
  "references": []
};
