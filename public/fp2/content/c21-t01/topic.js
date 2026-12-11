window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c21-t01"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c03-t03); NOT this FP2 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c03-t03）视频，并非本节 FP2 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Implicit functions · Explore 1",
        "zh": "隐函数 · 探究 1"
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
        "en": "Implicit functions · Explore 2",
        "zh": "隐函数 · 探究 2"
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
    "en": "<h2>Implicit functions</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Implicit functions</li></ul><h3>02 · Core concepts and derivation</h3><h4>21.1 Implicit functions</h4><p>Differentiate both sides of F(x,y)=0 treating y as a function of x; every derivative of a y expression requires the chain rule. Solve for y′ where F_y≠0; differentiate again for y″.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(F_x+F_y y\\prime=0,\\quad y\\prime=-\\frac{F_x}{F_y}\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Find dy/dx at (3,4) on x²+y²=25.</p><p>x²+y²=25 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -0.75.</p><p><b>Answer: -0.75</b></p><h4>Example 2</h4><p>Find d²y/dx² at (3,4) on x²+y²=25.</p><p>x²+y²=25 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -0.3906.</p><p><b>Answer: -0.3906</b></p><h4>Example 3</h4><p>Find dx/dy at (3,4) on x²+y²=25.</p><p>x²+y²=25 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -1.3333.</p><p><b>Answer: -1.3333</b></p><h4>Example 4</h4><p>Find dy/dx at (4,5) on x²+y²=41.</p><p>x²+y²=41 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -0.8.</p><p><b>Answer: -0.8</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>At F_y=0 the slope formula is not valid; inspect the curve locally.</li></ul><h3>05 · Independent practice</h3><p>Identify domains and assumptions, choose the appropriate mathematical method, and verify the result by substitution or an independent calculation. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>隐函数</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：隐函数</li></ul><h3>02 · 核心知识与推导思路</h3><h4>21.1 隐函数</h4><p>对 F(x,y)=0 两边求导，将 y 当作 x 的函数；含 y 的项使用链式法则。F_y≠0 时解出 y′，再求导得到 y″。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(F_x+F_y y\\prime=0,\\quad y\\prime=-\\frac{F_x}{F_y}\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>曲线 x²+y²=25 上，求 (3,4) 处 dy/dx。</p><p>隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -0.75。</p><p><b>答案: -0.75</b></p><h4>例题 2</h4><p>曲线 x²+y²=25 上，求 (3,4) 处 d²y/dx²。</p><p>隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -0.3906。</p><p><b>答案: -0.3906</b></p><h4>例题 3</h4><p>曲线 x²+y²=25 上，求 (3,4) 处 dx/dy。</p><p>隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -1.3333。</p><p><b>答案: -1.3333</b></p><h4>例题 4</h4><p>曲线 x²+y²=41 上，求 (4,5) 处 dy/dx。</p><p>隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -0.8。</p><p><b>答案: -0.8</b></p><h3>04 · 易错点与建模假设</h3><ul><li>F_y=0 时斜率公式不适用，需局部分析曲线。</li></ul><h3>05 · 自主练习</h3><p>明确数学定义域及条件，选择适当方法，通过代入或独立计算检验结果。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c21-t01-q01",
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
          "en": "-0.1989",
          "zh": "-0.1989"
        },
        {
          "en": "-0.4489",
          "zh": "-0.4489"
        },
        {
          "en": "0.0511",
          "zh": "0.0511"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "x²+y²=145 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -0.1989.",
        "zh": "隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -0.1989。"
      }
    },
    {
      "id": "c21-t01-q02",
      "question": {
        "en": "Find dx/dy at (8,9) on x²+y²=145.",
        "zh": "曲线 x²+y²=145 上，求 (8,9) 处 dx/dy。"
      },
      "options": [
        {
          "en": "-1.4062",
          "zh": "-1.4062"
        },
        {
          "en": "-1.125",
          "zh": "-1.125"
        },
        {
          "en": "-0.8438",
          "zh": "-0.8438"
        },
        {
          "en": "-0.5625",
          "zh": "-0.5625"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "x²+y²=145 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -1.125.",
        "zh": "隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -1.125。"
      }
    },
    {
      "id": "c21-t01-q03",
      "question": {
        "en": "Find dy/dx at (9,10) on x²+y²=181.",
        "zh": "曲线 x²+y²=181 上，求 (9,10) 处 dy/dx。"
      },
      "options": [
        {
          "en": "-0.65",
          "zh": "-0.65"
        },
        {
          "en": "-0.9",
          "zh": "-0.9"
        },
        {
          "en": "-0.4",
          "zh": "-0.4"
        },
        {
          "en": "-1.15",
          "zh": "-1.15"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "x²+y²=181 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -0.9.",
        "zh": "隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -0.9。"
      }
    },
    {
      "id": "c21-t01-q04",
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
          "en": "-0.431",
          "zh": "-0.431"
        },
        {
          "en": "0.319",
          "zh": "0.319"
        },
        {
          "en": "-0.181",
          "zh": "-0.181"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "x²+y²=181 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -0.181.",
        "zh": "隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -0.181。"
      }
    },
    {
      "id": "c21-t01-q05",
      "question": {
        "en": "Find dx/dy at (9,10) on x²+y²=181. (Choose the closest value.)",
        "zh": "曲线 x²+y²=181 上，求 (9,10) 处 dx/dy。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-0.5556",
          "zh": "-0.5556"
        },
        {
          "en": "-1.1111",
          "zh": "-1.1111"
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
      "correct": 1,
      "explanation": {
        "en": "x²+y²=181 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -1.1111.",
        "zh": "隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -1.1111。"
      }
    },
    {
      "id": "c21-t01-q06",
      "question": {
        "en": "Find dy/dx at (10,11) on x²+y²=221. (Choose the closest value.)",
        "zh": "曲线 x²+y²=221 上，求 (10,11) 处 dy/dx。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-0.6591",
          "zh": "-0.6591"
        },
        {
          "en": "-0.9091",
          "zh": "-0.9091"
        },
        {
          "en": "-1.1591",
          "zh": "-1.1591"
        },
        {
          "en": "-0.4091",
          "zh": "-0.4091"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "x²+y²=221 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -0.9091.",
        "zh": "隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -0.9091。"
      }
    },
    {
      "id": "c21-t01-q07",
      "question": {
        "en": "Find d²y/dx² at (10,11) on x²+y²=221. (Choose the closest value.)",
        "zh": "曲线 x²+y²=221 上，求 (10,11) 处 d²y/dx²。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-0.166",
          "zh": "-0.166"
        },
        {
          "en": "0.084",
          "zh": "0.084"
        },
        {
          "en": "0.334",
          "zh": "0.334"
        },
        {
          "en": "-0.416",
          "zh": "-0.416"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "x²+y²=221 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -0.166.",
        "zh": "隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -0.166。"
      }
    },
    {
      "id": "c21-t01-q08",
      "question": {
        "en": "Find dx/dy at (10,11) on x²+y²=221.",
        "zh": "曲线 x²+y²=221 上，求 (10,11) 处 dx/dy。"
      },
      "options": [
        {
          "en": "-1.375",
          "zh": "-1.375"
        },
        {
          "en": "-1.1",
          "zh": "-1.1"
        },
        {
          "en": "-0.55",
          "zh": "-0.55"
        },
        {
          "en": "-0.825",
          "zh": "-0.825"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "x²+y²=221 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -1.1.",
        "zh": "隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -1.1。"
      }
    },
    {
      "id": "c21-t01-q09",
      "question": {
        "en": "Find dy/dx at (11,12) on x²+y²=265. (Choose the closest value.)",
        "zh": "曲线 x²+y²=265 上，求 (11,12) 处 dy/dx。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-0.6667",
          "zh": "-0.6667"
        },
        {
          "en": "-0.4167",
          "zh": "-0.4167"
        },
        {
          "en": "-0.9167",
          "zh": "-0.9167"
        },
        {
          "en": "-1.1667",
          "zh": "-1.1667"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "x²+y²=265 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -0.9167.",
        "zh": "隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -0.9167。"
      }
    },
    {
      "id": "c21-t01-q10",
      "question": {
        "en": "Find d²y/dx² at (11,12) on x²+y²=265. (Choose the closest value.)",
        "zh": "曲线 x²+y²=265 上，求 (11,12) 处 d²y/dx²。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-0.1534",
          "zh": "-0.1534"
        },
        {
          "en": "-0.4034",
          "zh": "-0.4034"
        },
        {
          "en": "0.3466",
          "zh": "0.3466"
        },
        {
          "en": "0.0966",
          "zh": "0.0966"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "x²+y²=265 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -0.1534.",
        "zh": "隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -0.1534。"
      }
    },
    {
      "id": "c21-t01-q11",
      "question": {
        "en": "Find dx/dy at (11,12) on x²+y²=265. (Choose the closest value.)",
        "zh": "曲线 x²+y²=265 上，求 (11,12) 处 dx/dy。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-1.3636",
          "zh": "-1.3636"
        },
        {
          "en": "-1.0909",
          "zh": "-1.0909"
        },
        {
          "en": "-0.8182",
          "zh": "-0.8182"
        },
        {
          "en": "-0.5455",
          "zh": "-0.5455"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "x²+y²=265 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -1.0909.",
        "zh": "隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -1.0909。"
      }
    },
    {
      "id": "c21-t01-q12",
      "question": {
        "en": "Find dy/dx at (12,13) on x²+y²=313. (Choose the closest value.)",
        "zh": "曲线 x²+y²=313 上，求 (12,13) 处 dy/dx。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-0.4231",
          "zh": "-0.4231"
        },
        {
          "en": "-0.6731",
          "zh": "-0.6731"
        },
        {
          "en": "-1.1731",
          "zh": "-1.1731"
        },
        {
          "en": "-0.9231",
          "zh": "-0.9231"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "x²+y²=313 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -0.9231.",
        "zh": "隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -0.9231。"
      }
    },
    {
      "id": "c21-t01-q13",
      "question": {
        "en": "Find d²y/dx² at (12,13) on x²+y²=313. (Choose the closest value.)",
        "zh": "曲线 x²+y²=313 上，求 (12,13) 处 d²y/dx²。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.1075",
          "zh": "0.1075"
        },
        {
          "en": "-0.1425",
          "zh": "-0.1425"
        },
        {
          "en": "0.3575",
          "zh": "0.3575"
        },
        {
          "en": "-0.3925",
          "zh": "-0.3925"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "x²+y²=313 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -0.1425.",
        "zh": "隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -0.1425。"
      }
    },
    {
      "id": "c21-t01-q14",
      "question": {
        "en": "Find dx/dy at (12,13) on x²+y²=313. (Choose the closest value.)",
        "zh": "曲线 x²+y²=313 上，求 (12,13) 处 dx/dy。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-1.3542",
          "zh": "-1.3542"
        },
        {
          "en": "-0.5417",
          "zh": "-0.5417"
        },
        {
          "en": "-1.0833",
          "zh": "-1.0833"
        },
        {
          "en": "-0.8125",
          "zh": "-0.8125"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "x²+y²=313 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -1.0833.",
        "zh": "隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -1.0833。"
      }
    },
    {
      "id": "c21-t01-q15",
      "question": {
        "en": "Find dy/dx at (13,14) on x²+y²=365. (Choose the closest value.)",
        "zh": "曲线 x²+y²=365 上，求 (13,14) 处 dy/dx。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-0.9286",
          "zh": "-0.9286"
        },
        {
          "en": "-0.4286",
          "zh": "-0.4286"
        },
        {
          "en": "-0.6786",
          "zh": "-0.6786"
        },
        {
          "en": "-1.1786",
          "zh": "-1.1786"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "x²+y²=365 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -0.9286.",
        "zh": "隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -0.9286。"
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
        "en": "2. Implicit functions",
        "zh": "2. 隐函数"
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
        "en": "3. Implicit functions",
        "zh": "3. 隐函数"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find dx/dy at (15,16) on x²+y²=481.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>曲线 x²+y²=481 上，求 (15,16) 处 dx/dy。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>x²+y²=481 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -1.0667.</p><p><b>Answer: -1.0667</b></p>",
        "zh": "<p>隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -1.0667。</p><p><b>答案：-1.0667</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Implicit functions",
        "zh": "4. 隐函数"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find dy/dx at (16,17) on x²+y²=545.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>曲线 x²+y²=545 上，求 (16,17) 处 dy/dx。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>x²+y²=545 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -0.9412.</p><p><b>Answer: -0.9412</b></p>",
        "zh": "<p>隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -0.9412。</p><p><b>答案：-0.9412</b></p>"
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
        "en": "<p>Find d²y/dx² at (16,17) on x²+y²=545.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>曲线 x²+y²=545 上，求 (16,17) 处 d²y/dx²。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>x²+y²=545 ⇒ y′=−x/y, y″=−(x²+y²)/y³, dx/dy=−y/x. Substitute the point: -0.1109.</p><p><b>Answer: -0.1109</b></p>",
        "zh": "<p>隐式求导得 y′=−x/y，y″=−(x²+y²)/y³，dx/dy=−y/x；代入得 -0.1109。</p><p><b>答案：-0.1109</b></p>"
      }
    }
  ],
  "references": []
};
