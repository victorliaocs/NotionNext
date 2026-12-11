window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c23-t02"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c06-t01); NOT this FP2 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c06-t01）视频，并非本节 FP2 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Powers of sine and cosine · Explore 1",
        "zh": "正弦与余弦的幂 · 探究 1"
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
        "en": "Powers of sine and cosine · Explore 2",
        "zh": "正弦与余弦的幂 · 探究 2"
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
    "en": "<h2>Powers of sine and cosine</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Powers of sine and cosine</li></ul><h3>02 · Core concepts and derivation</h3><h4>23.2 Powers of sine and cosine</h4><p>Use z=e^(iθ), so cosθ=(z+z⁻¹)/2 and sinθ=(z−z⁻¹)/(2i). Expand powers by the binomial theorem and pair conjugate terms to obtain multiple-angle expressions.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\cos^3\\theta=\\frac{3\\cos\\theta+\\cos3\\theta}{4},\\quad\\sin^3\\theta=\\frac{3\\sin\\theta-\\sin3\\theta}{4},\\quad\\cos^2\\theta=\\frac{1+\\cos2\\theta}{2}\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Express 3 cos^2 θ as a cosine sum. Find the coefficient of cos(2θ).</p><p>Expand 3(e^(iθ)+e^(−iθ))^2/2^2. The two extreme terms combine into 3×2/2^2 cos(2θ). Coefficient 1.5.</p><p><b>Answer: 1.5</b></p><h4>Example 2</h4><p>Express 3 sin³ θ as a sine sum. Find the coefficient of sin(3θ).</p><p>From de Moivre, sin(3θ)=3sinθ−4sin³θ; rearrange to 3sin³θ=(3×3sinθ−3sin3θ)/4. Coefficient -0.75.</p><p><b>Answer: -0.75</b></p><h4>Example 3</h4><p>Express 3 cos^4 θ as a cosine sum. Find the coefficient of cos(4θ).</p><p>Expand 3(e^(iθ)+e^(−iθ))^4/2^4. The two extreme terms combine into 3×2/2^4 cos(4θ). Coefficient 0.375.</p><p><b>Answer: 0.375</b></p><h4>Example 4</h4><p>Express 4 cos^2 θ as a cosine sum. Find the coefficient of cos(2θ).</p><p>Expand 4(e^(iθ)+e^(−iθ))^2/2^2. The two extreme terms combine into 4×2/2^2 cos(2θ). Coefficient 2.</p><p><b>Answer: 2</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>Pair conjugates carefully; the signs of sine terms differ from cosine terms.</li></ul><h3>05 · Independent practice</h3><p>Identify domains and assumptions, choose the appropriate mathematical method, and verify the result by substitution or an independent calculation. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>正弦与余弦的幂</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：正弦与余弦的幂</li></ul><h3>02 · 核心知识与推导思路</h3><h4>23.2 正弦与余弦的幂</h4><p>令 z=e^(iθ)，则 cosθ=(z+z⁻¹)/2，sinθ=(z−z⁻¹)/(2i)。二项展开后合并共轭项，得到多倍角表达式。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\cos^3\\theta=\\frac{3\\cos\\theta+\\cos3\\theta}{4},\\quad\\sin^3\\theta=\\frac{3\\sin\\theta-\\sin3\\theta}{4},\\quad\\cos^2\\theta=\\frac{1+\\cos2\\theta}{2}\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>将 3 cos^2 θ 表示为余弦和，求 cos(2θ) 的系数。</p><p>展开指数形式，首尾项配对得 3×2/2^2 cos(2θ)，系数为 1.5。</p><p><b>答案: 1.5</b></p><h4>例题 2</h4><p>将 3 sin³ θ 表示为正弦和，求 sin(3θ) 的系数。</p><p>由棣莫弗定理 sin(3θ)=3sinθ−4sin³θ，移项得系数 −3/4=-0.75。</p><p><b>答案: -0.75</b></p><h4>例题 3</h4><p>将 3 cos^4 θ 表示为余弦和，求 cos(4θ) 的系数。</p><p>展开指数形式，首尾项配对得 3×2/2^4 cos(4θ)，系数为 0.375。</p><p><b>答案: 0.375</b></p><h4>例题 4</h4><p>将 4 cos^2 θ 表示为余弦和，求 cos(2θ) 的系数。</p><p>展开指数形式，首尾项配对得 4×2/2^2 cos(2θ)，系数为 2。</p><p><b>答案: 2</b></p><h3>04 · 易错点与建模假设</h3><ul><li>合并共轭项时注意正弦项和余弦项的符号区别。</li></ul><h3>05 · 自主练习</h3><p>明确数学定义域及条件，选择适当方法，通过代入或独立计算检验结果。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c23-t02-q01",
      "question": {
        "en": "Express 8 sin³ θ as a sine sum. Find the coefficient of sin(3θ).",
        "zh": "将 8 sin³ θ 表示为正弦和，求 sin(3θ) 的系数。"
      },
      "options": [
        {
          "en": "-1.5",
          "zh": "-1.5"
        },
        {
          "en": "-2",
          "zh": "-2"
        },
        {
          "en": "-2.5",
          "zh": "-2.5"
        },
        {
          "en": "-1",
          "zh": "-1"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "From de Moivre, sin(3θ)=3sinθ−4sin³θ; rearrange to 8sin³θ=(3×8sinθ−8sin3θ)/4. Coefficient -2.",
        "zh": "由棣莫弗定理 sin(3θ)=3sinθ−4sin³θ，移项得系数 −8/4=-2。"
      }
    },
    {
      "id": "c23-t02-q02",
      "question": {
        "en": "Express 8 cos^4 θ as a cosine sum. Find the coefficient of cos(4θ).",
        "zh": "将 8 cos^4 θ 表示为余弦和，求 cos(4θ) 的系数。"
      },
      "options": [
        {
          "en": "1.25",
          "zh": "1.25"
        },
        {
          "en": "1",
          "zh": "1"
        },
        {
          "en": "1.5",
          "zh": "1.5"
        },
        {
          "en": "0.75",
          "zh": "0.75"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Expand 8(e^(iθ)+e^(−iθ))^4/2^4. The two extreme terms combine into 8×2/2^4 cos(4θ). Coefficient 1.",
        "zh": "展开指数形式，首尾项配对得 8×2/2^4 cos(4θ)，系数为 1。"
      }
    },
    {
      "id": "c23-t02-q03",
      "question": {
        "en": "Express 9 cos^2 θ as a cosine sum. Find the coefficient of cos(2θ).",
        "zh": "将 9 cos^2 θ 表示为余弦和，求 cos(2θ) 的系数。"
      },
      "options": [
        {
          "en": "3.375",
          "zh": "3.375"
        },
        {
          "en": "5.625",
          "zh": "5.625"
        },
        {
          "en": "4.5",
          "zh": "4.5"
        },
        {
          "en": "6.75",
          "zh": "6.75"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Expand 9(e^(iθ)+e^(−iθ))^2/2^2. The two extreme terms combine into 9×2/2^2 cos(2θ). Coefficient 4.5.",
        "zh": "展开指数形式，首尾项配对得 9×2/2^2 cos(2θ)，系数为 4.5。"
      }
    },
    {
      "id": "c23-t02-q04",
      "question": {
        "en": "Express 9 sin³ θ as a sine sum. Find the coefficient of sin(3θ).",
        "zh": "将 9 sin³ θ 表示为正弦和，求 sin(3θ) 的系数。"
      },
      "options": [
        {
          "en": "-2.8125",
          "zh": "-2.8125"
        },
        {
          "en": "-1.6875",
          "zh": "-1.6875"
        },
        {
          "en": "-1.125",
          "zh": "-1.125"
        },
        {
          "en": "-2.25",
          "zh": "-2.25"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "From de Moivre, sin(3θ)=3sinθ−4sin³θ; rearrange to 9sin³θ=(3×9sinθ−9sin3θ)/4. Coefficient -2.25.",
        "zh": "由棣莫弗定理 sin(3θ)=3sinθ−4sin³θ，移项得系数 −9/4=-2.25。"
      }
    },
    {
      "id": "c23-t02-q05",
      "question": {
        "en": "Express 9 cos^4 θ as a cosine sum. Find the coefficient of cos(4θ).",
        "zh": "将 9 cos^4 θ 表示为余弦和，求 cos(4θ) 的系数。"
      },
      "options": [
        {
          "en": "0.8438",
          "zh": "0.8438"
        },
        {
          "en": "1.6875",
          "zh": "1.6875"
        },
        {
          "en": "1.125",
          "zh": "1.125"
        },
        {
          "en": "1.4062",
          "zh": "1.4062"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Expand 9(e^(iθ)+e^(−iθ))^4/2^4. The two extreme terms combine into 9×2/2^4 cos(4θ). Coefficient 1.125.",
        "zh": "展开指数形式，首尾项配对得 9×2/2^4 cos(4θ)，系数为 1.125。"
      }
    },
    {
      "id": "c23-t02-q06",
      "question": {
        "en": "Express 10 cos^2 θ as a cosine sum. Find the coefficient of cos(2θ).",
        "zh": "将 10 cos^2 θ 表示为余弦和，求 cos(2θ) 的系数。"
      },
      "options": [
        {
          "en": "7.5",
          "zh": "7.5"
        },
        {
          "en": "6.25",
          "zh": "6.25"
        },
        {
          "en": "5",
          "zh": "5"
        },
        {
          "en": "3.75",
          "zh": "3.75"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Expand 10(e^(iθ)+e^(−iθ))^2/2^2. The two extreme terms combine into 10×2/2^2 cos(2θ). Coefficient 5.",
        "zh": "展开指数形式，首尾项配对得 10×2/2^2 cos(2θ)，系数为 5。"
      }
    },
    {
      "id": "c23-t02-q07",
      "question": {
        "en": "Express 10 sin³ θ as a sine sum. Find the coefficient of sin(3θ).",
        "zh": "将 10 sin³ θ 表示为正弦和，求 sin(3θ) 的系数。"
      },
      "options": [
        {
          "en": "-2.5",
          "zh": "-2.5"
        },
        {
          "en": "-3.125",
          "zh": "-3.125"
        },
        {
          "en": "-1.25",
          "zh": "-1.25"
        },
        {
          "en": "-1.875",
          "zh": "-1.875"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "From de Moivre, sin(3θ)=3sinθ−4sin³θ; rearrange to 10sin³θ=(3×10sinθ−10sin3θ)/4. Coefficient -2.5.",
        "zh": "由棣莫弗定理 sin(3θ)=3sinθ−4sin³θ，移项得系数 −10/4=-2.5。"
      }
    },
    {
      "id": "c23-t02-q08",
      "question": {
        "en": "Express 10 cos^4 θ as a cosine sum. Find the coefficient of cos(4θ).",
        "zh": "将 10 cos^4 θ 表示为余弦和，求 cos(4θ) 的系数。"
      },
      "options": [
        {
          "en": "1.5625",
          "zh": "1.5625"
        },
        {
          "en": "0.9375",
          "zh": "0.9375"
        },
        {
          "en": "1.875",
          "zh": "1.875"
        },
        {
          "en": "1.25",
          "zh": "1.25"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Expand 10(e^(iθ)+e^(−iθ))^4/2^4. The two extreme terms combine into 10×2/2^4 cos(4θ). Coefficient 1.25.",
        "zh": "展开指数形式，首尾项配对得 10×2/2^4 cos(4θ)，系数为 1.25。"
      }
    },
    {
      "id": "c23-t02-q09",
      "question": {
        "en": "Express 11 cos^2 θ as a cosine sum. Find the coefficient of cos(2θ).",
        "zh": "将 11 cos^2 θ 表示为余弦和，求 cos(2θ) 的系数。"
      },
      "options": [
        {
          "en": "4.125",
          "zh": "4.125"
        },
        {
          "en": "8.25",
          "zh": "8.25"
        },
        {
          "en": "5.5",
          "zh": "5.5"
        },
        {
          "en": "6.875",
          "zh": "6.875"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Expand 11(e^(iθ)+e^(−iθ))^2/2^2. The two extreme terms combine into 11×2/2^2 cos(2θ). Coefficient 5.5.",
        "zh": "展开指数形式，首尾项配对得 11×2/2^2 cos(2θ)，系数为 5.5。"
      }
    },
    {
      "id": "c23-t02-q10",
      "question": {
        "en": "Express 11 sin³ θ as a sine sum. Find the coefficient of sin(3θ).",
        "zh": "将 11 sin³ θ 表示为正弦和，求 sin(3θ) 的系数。"
      },
      "options": [
        {
          "en": "-2.0625",
          "zh": "-2.0625"
        },
        {
          "en": "-1.375",
          "zh": "-1.375"
        },
        {
          "en": "-2.75",
          "zh": "-2.75"
        },
        {
          "en": "-3.4375",
          "zh": "-3.4375"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "From de Moivre, sin(3θ)=3sinθ−4sin³θ; rearrange to 11sin³θ=(3×11sinθ−11sin3θ)/4. Coefficient -2.75.",
        "zh": "由棣莫弗定理 sin(3θ)=3sinθ−4sin³θ，移项得系数 −11/4=-2.75。"
      }
    },
    {
      "id": "c23-t02-q11",
      "question": {
        "en": "Express 11 cos^4 θ as a cosine sum. Find the coefficient of cos(4θ).",
        "zh": "将 11 cos^4 θ 表示为余弦和，求 cos(4θ) 的系数。"
      },
      "options": [
        {
          "en": "1.0312",
          "zh": "1.0312"
        },
        {
          "en": "1.7188",
          "zh": "1.7188"
        },
        {
          "en": "1.375",
          "zh": "1.375"
        },
        {
          "en": "2.0625",
          "zh": "2.0625"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Expand 11(e^(iθ)+e^(−iθ))^4/2^4. The two extreme terms combine into 11×2/2^4 cos(4θ). Coefficient 1.375.",
        "zh": "展开指数形式，首尾项配对得 11×2/2^4 cos(4θ)，系数为 1.375。"
      }
    },
    {
      "id": "c23-t02-q12",
      "question": {
        "en": "Express 12 cos^2 θ as a cosine sum. Find the coefficient of cos(2θ).",
        "zh": "将 12 cos^2 θ 表示为余弦和，求 cos(2θ) 的系数。"
      },
      "options": [
        {
          "en": "7.5",
          "zh": "7.5"
        },
        {
          "en": "4.5",
          "zh": "4.5"
        },
        {
          "en": "9",
          "zh": "9"
        },
        {
          "en": "6",
          "zh": "6"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Expand 12(e^(iθ)+e^(−iθ))^2/2^2. The two extreme terms combine into 12×2/2^2 cos(2θ). Coefficient 6.",
        "zh": "展开指数形式，首尾项配对得 12×2/2^2 cos(2θ)，系数为 6。"
      }
    },
    {
      "id": "c23-t02-q13",
      "question": {
        "en": "Express 12 sin³ θ as a sine sum. Find the coefficient of sin(3θ).",
        "zh": "将 12 sin³ θ 表示为正弦和，求 sin(3θ) 的系数。"
      },
      "options": [
        {
          "en": "-2.25",
          "zh": "-2.25"
        },
        {
          "en": "-1.5",
          "zh": "-1.5"
        },
        {
          "en": "-3",
          "zh": "-3"
        },
        {
          "en": "-3.75",
          "zh": "-3.75"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "From de Moivre, sin(3θ)=3sinθ−4sin³θ; rearrange to 12sin³θ=(3×12sinθ−12sin3θ)/4. Coefficient -3.",
        "zh": "由棣莫弗定理 sin(3θ)=3sinθ−4sin³θ，移项得系数 −12/4=-3。"
      }
    },
    {
      "id": "c23-t02-q14",
      "question": {
        "en": "Express 12 cos^4 θ as a cosine sum. Find the coefficient of cos(4θ).",
        "zh": "将 12 cos^4 θ 表示为余弦和，求 cos(4θ) 的系数。"
      },
      "options": [
        {
          "en": "1.5",
          "zh": "1.5"
        },
        {
          "en": "1.125",
          "zh": "1.125"
        },
        {
          "en": "1.875",
          "zh": "1.875"
        },
        {
          "en": "2.25",
          "zh": "2.25"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Expand 12(e^(iθ)+e^(−iθ))^4/2^4. The two extreme terms combine into 12×2/2^4 cos(4θ). Coefficient 1.5.",
        "zh": "展开指数形式，首尾项配对得 12×2/2^4 cos(4θ)，系数为 1.5。"
      }
    },
    {
      "id": "c23-t02-q15",
      "question": {
        "en": "Express 13 cos^2 θ as a cosine sum. Find the coefficient of cos(2θ).",
        "zh": "将 13 cos^2 θ 表示为余弦和，求 cos(2θ) 的系数。"
      },
      "options": [
        {
          "en": "9.75",
          "zh": "9.75"
        },
        {
          "en": "6.5",
          "zh": "6.5"
        },
        {
          "en": "8.125",
          "zh": "8.125"
        },
        {
          "en": "4.875",
          "zh": "4.875"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Expand 13(e^(iθ)+e^(−iθ))^2/2^2. The two extreme terms combine into 13×2/2^2 cos(2θ). Coefficient 6.5.",
        "zh": "展开指数形式，首尾项配对得 13×2/2^2 cos(2θ)，系数为 6.5。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Powers of sine and cosine",
        "zh": "1. 正弦与余弦的幂"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Express 15 cos^2 θ as a cosine sum. Find the coefficient of cos(2θ).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>将 15 cos^2 θ 表示为余弦和，求 cos(2θ) 的系数。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Expand 15(e^(iθ)+e^(−iθ))^2/2^2. The two extreme terms combine into 15×2/2^2 cos(2θ). Coefficient 7.5.</p><p><b>Answer: 7.5</b></p>",
        "zh": "<p>展开指数形式，首尾项配对得 15×2/2^2 cos(2θ)，系数为 7.5。</p><p><b>答案：7.5</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Powers of sine and cosine",
        "zh": "2. 正弦与余弦的幂"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Express 15 sin³ θ as a sine sum. Find the coefficient of sin(3θ).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>将 15 sin³ θ 表示为正弦和，求 sin(3θ) 的系数。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>From de Moivre, sin(3θ)=3sinθ−4sin³θ; rearrange to 15sin³θ=(3×15sinθ−15sin3θ)/4. Coefficient -3.75.</p><p><b>Answer: -3.75</b></p>",
        "zh": "<p>由棣莫弗定理 sin(3θ)=3sinθ−4sin³θ，移项得系数 −15/4=-3.75。</p><p><b>答案：-3.75</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Powers of sine and cosine",
        "zh": "3. 正弦与余弦的幂"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Express 15 cos^4 θ as a cosine sum. Find the coefficient of cos(4θ).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>将 15 cos^4 θ 表示为余弦和，求 cos(4θ) 的系数。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Expand 15(e^(iθ)+e^(−iθ))^4/2^4. The two extreme terms combine into 15×2/2^4 cos(4θ). Coefficient 1.875.</p><p><b>Answer: 1.875</b></p>",
        "zh": "<p>展开指数形式，首尾项配对得 15×2/2^4 cos(4θ)，系数为 1.875。</p><p><b>答案：1.875</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Powers of sine and cosine",
        "zh": "4. 正弦与余弦的幂"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Express 16 cos^2 θ as a cosine sum. Find the coefficient of cos(2θ).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>将 16 cos^2 θ 表示为余弦和，求 cos(2θ) 的系数。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Expand 16(e^(iθ)+e^(−iθ))^2/2^2. The two extreme terms combine into 16×2/2^2 cos(2θ). Coefficient 8.</p><p><b>Answer: 8</b></p>",
        "zh": "<p>展开指数形式，首尾项配对得 16×2/2^2 cos(2θ)，系数为 8。</p><p><b>答案：8</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Powers of sine and cosine",
        "zh": "5. 正弦与余弦的幂"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Express 16 sin³ θ as a sine sum. Find the coefficient of sin(3θ).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>将 16 sin³ θ 表示为正弦和，求 sin(3θ) 的系数。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>From de Moivre, sin(3θ)=3sinθ−4sin³θ; rearrange to 16sin³θ=(3×16sinθ−16sin3θ)/4. Coefficient -4.</p><p><b>Answer: -4</b></p>",
        "zh": "<p>由棣莫弗定理 sin(3θ)=3sinθ−4sin³θ，移项得系数 −16/4=-4。</p><p><b>答案：-4</b></p>"
      }
    }
  ],
  "references": []
};
