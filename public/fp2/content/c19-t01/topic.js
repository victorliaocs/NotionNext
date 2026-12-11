window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c19-t01"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/301150ca5001834830673799930/B0Xj12SmstcA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c01-t01); NOT this FP2 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c01-t01）视频，并非本节 FP2 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Exponential forms of hyperbolic functions · Explore 1",
        "zh": "双曲函数的指数形式 · 探究 1"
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
        "en": "Exponential forms of hyperbolic functions · Explore 2",
        "zh": "双曲函数的指数形式 · 探究 2"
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
    "en": "<h2>Exponential forms of hyperbolic functions</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Exponential forms of hyperbolic functions</li></ul><h3>02 · Core concepts and derivation</h3><h4>19.1 Exponential forms of hyperbolic functions</h4><p>Define sinh and cosh by combining e^x and e^(−x). Adding gives e^x and subtracting gives e^(−x). Sinh is odd, cosh even; tanh is their ratio with range (−1,1).</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\sinh x=\\frac{e^x-e^{-x}}2,\\quad\\cosh x=\\frac{e^x+e^{-x}}2,\\quad\\tanh x=\\frac{\\sinh x}{\\cosh x}\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Given x=ln 3, find sinh x.</p><p>eˣ=3, e⁻ˣ=1/3. Thus sinh x=(3−1/3)/2=1.3333.</p><p><b>Answer: 1.3333</b></p><h4>Example 2</h4><p>Given x=ln 3, find cosh x.</p><p>eˣ=3, e⁻ˣ=1/3. Thus cosh x=(3+1/3)/2=1.6667.</p><p><b>Answer: 1.6667</b></p><h4>Example 3</h4><p>Given x=ln 3, find tanh x.</p><p>eˣ=3, e⁻ˣ=1/3. Thus tanh x=(3²−1)/(3²+1)=0.8.</p><p><b>Answer: 0.8</b></p><h4>Example 4</h4><p>Given x=ln 4, find sinh x.</p><p>eˣ=4, e⁻ˣ=1/4. Thus sinh x=(4−1/4)/2=1.875.</p><p><b>Answer: 1.875</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>Cosh is never below 1; tanh never equals ±1 at finite x.</li></ul><h3>05 · Independent practice</h3><p>Identify domains and assumptions, choose the appropriate mathematical method, and verify the result by substitution or an independent calculation. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>双曲函数的指数形式</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：双曲函数的指数形式</li></ul><h3>02 · 核心知识与推导思路</h3><h4>19.1 双曲函数的指数形式</h4><p>由指数函数的和与差定义 sinh、cosh；相加得 e^x，相减得 e^(−x)。sinh 为奇函数，cosh 为偶函数；tanh 为二者之比，值域 (−1,1)。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\sinh x=\\frac{e^x-e^{-x}}2,\\quad\\cosh x=\\frac{e^x+e^{-x}}2,\\quad\\tanh x=\\frac{\\sinh x}{\\cosh x}\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>已知 x=ln 3，求 sinh x。</p><p>由指数定义，sinh x=(3−1/3)/2=1.3333。</p><p><b>答案: 1.3333</b></p><h4>例题 2</h4><p>已知 x=ln 3，求 cosh x。</p><p>由指数定义，cosh x=(3+1/3)/2=1.6667。</p><p><b>答案: 1.6667</b></p><h4>例题 3</h4><p>已知 x=ln 3，求 tanh x。</p><p>由指数定义，tanh x=(3²−1)/(3²+1)=0.8。</p><p><b>答案: 0.8</b></p><h4>例题 4</h4><p>已知 x=ln 4，求 sinh x。</p><p>由指数定义，sinh x=(4−1/4)/2=1.875。</p><p><b>答案: 1.875</b></p><h3>04 · 易错点与建模假设</h3><ul><li>cosh 不小于 1，有限 x 时 tanh 不等于 ±1。</li></ul><h3>05 · 自主练习</h3><p>明确数学定义域及条件，选择适当方法，通过代入或独立计算检验结果。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c19-t01-q01",
      "question": {
        "en": "Given x=ln 8, find cosh x.",
        "zh": "已知 x=ln 8，求 cosh x。"
      },
      "options": [
        {
          "en": "5.0781",
          "zh": "5.0781"
        },
        {
          "en": "6.0938",
          "zh": "6.0938"
        },
        {
          "en": "3.0469",
          "zh": "3.0469"
        },
        {
          "en": "4.0625",
          "zh": "4.0625"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "eˣ=8, e⁻ˣ=1/8. Thus cosh x=(8+1/8)/2=4.0625.",
        "zh": "由指数定义，cosh x=(8+1/8)/2=4.0625。"
      }
    },
    {
      "id": "c19-t01-q02",
      "question": {
        "en": "Given x=ln 8, find tanh x. (Choose the closest value.)",
        "zh": "已知 x=ln 8，求 tanh x。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.9692",
          "zh": "0.9692"
        },
        {
          "en": "1.4692",
          "zh": "1.4692"
        },
        {
          "en": "1.2192",
          "zh": "1.2192"
        },
        {
          "en": "0.7192",
          "zh": "0.7192"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "eˣ=8, e⁻ˣ=1/8. Thus tanh x=(8²−1)/(8²+1)=0.9692.",
        "zh": "由指数定义，tanh x=(8²−1)/(8²+1)=0.9692。"
      }
    },
    {
      "id": "c19-t01-q03",
      "question": {
        "en": "Given x=ln 9, find sinh x. (Choose the closest value.)",
        "zh": "已知 x=ln 9，求 sinh x。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "4.4444",
          "zh": "4.4444"
        },
        {
          "en": "5.5556",
          "zh": "5.5556"
        },
        {
          "en": "3.3333",
          "zh": "3.3333"
        },
        {
          "en": "6.6667",
          "zh": "6.6667"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "eˣ=9, e⁻ˣ=1/9. Thus sinh x=(9−1/9)/2=4.4444.",
        "zh": "由指数定义，sinh x=(9−1/9)/2=4.4444。"
      }
    },
    {
      "id": "c19-t01-q04",
      "question": {
        "en": "Given x=ln 9, find cosh x. (Choose the closest value.)",
        "zh": "已知 x=ln 9，求 cosh x。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "4.5556",
          "zh": "4.5556"
        },
        {
          "en": "5.6944",
          "zh": "5.6944"
        },
        {
          "en": "3.4167",
          "zh": "3.4167"
        },
        {
          "en": "6.8333",
          "zh": "6.8333"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "eˣ=9, e⁻ˣ=1/9. Thus cosh x=(9+1/9)/2=4.5556.",
        "zh": "由指数定义，cosh x=(9+1/9)/2=4.5556。"
      }
    },
    {
      "id": "c19-t01-q05",
      "question": {
        "en": "Given x=ln 9, find tanh x. (Choose the closest value.)",
        "zh": "已知 x=ln 9，求 tanh x。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.9756",
          "zh": "0.9756"
        },
        {
          "en": "1.4756",
          "zh": "1.4756"
        },
        {
          "en": "0.7256",
          "zh": "0.7256"
        },
        {
          "en": "1.2256",
          "zh": "1.2256"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "eˣ=9, e⁻ˣ=1/9. Thus tanh x=(9²−1)/(9²+1)=0.9756.",
        "zh": "由指数定义，tanh x=(9²−1)/(9²+1)=0.9756。"
      }
    },
    {
      "id": "c19-t01-q06",
      "question": {
        "en": "Given x=ln 10, find sinh x.",
        "zh": "已知 x=ln 10，求 sinh x。"
      },
      "options": [
        {
          "en": "7.425",
          "zh": "7.425"
        },
        {
          "en": "3.7125",
          "zh": "3.7125"
        },
        {
          "en": "4.95",
          "zh": "4.95"
        },
        {
          "en": "6.1875",
          "zh": "6.1875"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "eˣ=10, e⁻ˣ=1/10. Thus sinh x=(10−1/10)/2=4.95.",
        "zh": "由指数定义，sinh x=(10−1/10)/2=4.95。"
      }
    },
    {
      "id": "c19-t01-q07",
      "question": {
        "en": "Given x=ln 10, find cosh x.",
        "zh": "已知 x=ln 10，求 cosh x。"
      },
      "options": [
        {
          "en": "6.3125",
          "zh": "6.3125"
        },
        {
          "en": "5.05",
          "zh": "5.05"
        },
        {
          "en": "3.7875",
          "zh": "3.7875"
        },
        {
          "en": "7.575",
          "zh": "7.575"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "eˣ=10, e⁻ˣ=1/10. Thus cosh x=(10+1/10)/2=5.05.",
        "zh": "由指数定义，cosh x=(10+1/10)/2=5.05。"
      }
    },
    {
      "id": "c19-t01-q08",
      "question": {
        "en": "Given x=ln 10, find tanh x. (Choose the closest value.)",
        "zh": "已知 x=ln 10，求 tanh x。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1.4802",
          "zh": "1.4802"
        },
        {
          "en": "1.2302",
          "zh": "1.2302"
        },
        {
          "en": "0.7302",
          "zh": "0.7302"
        },
        {
          "en": "0.9802",
          "zh": "0.9802"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "eˣ=10, e⁻ˣ=1/10. Thus tanh x=(10²−1)/(10²+1)=0.9802.",
        "zh": "由指数定义，tanh x=(10²−1)/(10²+1)=0.9802。"
      }
    },
    {
      "id": "c19-t01-q09",
      "question": {
        "en": "Given x=ln 11, find sinh x. (Choose the closest value.)",
        "zh": "已知 x=ln 11，求 sinh x。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "5.4545",
          "zh": "5.4545"
        },
        {
          "en": "8.1818",
          "zh": "8.1818"
        },
        {
          "en": "4.0909",
          "zh": "4.0909"
        },
        {
          "en": "6.8182",
          "zh": "6.8182"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "eˣ=11, e⁻ˣ=1/11. Thus sinh x=(11−1/11)/2=5.4545.",
        "zh": "由指数定义，sinh x=(11−1/11)/2=5.4545。"
      }
    },
    {
      "id": "c19-t01-q10",
      "question": {
        "en": "Given x=ln 11, find cosh x. (Choose the closest value.)",
        "zh": "已知 x=ln 11，求 cosh x。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "4.1591",
          "zh": "4.1591"
        },
        {
          "en": "6.9318",
          "zh": "6.9318"
        },
        {
          "en": "5.5455",
          "zh": "5.5455"
        },
        {
          "en": "8.3182",
          "zh": "8.3182"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "eˣ=11, e⁻ˣ=1/11. Thus cosh x=(11+1/11)/2=5.5455.",
        "zh": "由指数定义，cosh x=(11+1/11)/2=5.5455。"
      }
    },
    {
      "id": "c19-t01-q11",
      "question": {
        "en": "Given x=ln 11, find tanh x. (Choose the closest value.)",
        "zh": "已知 x=ln 11，求 tanh x。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1.2336",
          "zh": "1.2336"
        },
        {
          "en": "0.7336",
          "zh": "0.7336"
        },
        {
          "en": "1.4836",
          "zh": "1.4836"
        },
        {
          "en": "0.9836",
          "zh": "0.9836"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "eˣ=11, e⁻ˣ=1/11. Thus tanh x=(11²−1)/(11²+1)=0.9836.",
        "zh": "由指数定义，tanh x=(11²−1)/(11²+1)=0.9836。"
      }
    },
    {
      "id": "c19-t01-q12",
      "question": {
        "en": "Given x=ln 12, find sinh x. (Choose the closest value.)",
        "zh": "已知 x=ln 12，求 sinh x。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "8.9375",
          "zh": "8.9375"
        },
        {
          "en": "4.4688",
          "zh": "4.4688"
        },
        {
          "en": "5.9583",
          "zh": "5.9583"
        },
        {
          "en": "7.4479",
          "zh": "7.4479"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "eˣ=12, e⁻ˣ=1/12. Thus sinh x=(12−1/12)/2=5.9583.",
        "zh": "由指数定义，sinh x=(12−1/12)/2=5.9583。"
      }
    },
    {
      "id": "c19-t01-q13",
      "question": {
        "en": "Given x=ln 12, find cosh x. (Choose the closest value.)",
        "zh": "已知 x=ln 12，求 cosh x。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "7.5521",
          "zh": "7.5521"
        },
        {
          "en": "4.5312",
          "zh": "4.5312"
        },
        {
          "en": "6.0417",
          "zh": "6.0417"
        },
        {
          "en": "9.0625",
          "zh": "9.0625"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "eˣ=12, e⁻ˣ=1/12. Thus cosh x=(12+1/12)/2=6.0417.",
        "zh": "由指数定义，cosh x=(12+1/12)/2=6.0417。"
      }
    },
    {
      "id": "c19-t01-q14",
      "question": {
        "en": "Given x=ln 12, find tanh x. (Choose the closest value.)",
        "zh": "已知 x=ln 12，求 tanh x。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.7362",
          "zh": "0.7362"
        },
        {
          "en": "1.2362",
          "zh": "1.2362"
        },
        {
          "en": "1.4862",
          "zh": "1.4862"
        },
        {
          "en": "0.9862",
          "zh": "0.9862"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "eˣ=12, e⁻ˣ=1/12. Thus tanh x=(12²−1)/(12²+1)=0.9862.",
        "zh": "由指数定义，tanh x=(12²−1)/(12²+1)=0.9862。"
      }
    },
    {
      "id": "c19-t01-q15",
      "question": {
        "en": "Given x=ln 13, find sinh x. (Choose the closest value.)",
        "zh": "已知 x=ln 13，求 sinh x。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "4.8462",
          "zh": "4.8462"
        },
        {
          "en": "8.0769",
          "zh": "8.0769"
        },
        {
          "en": "6.4615",
          "zh": "6.4615"
        },
        {
          "en": "9.6923",
          "zh": "9.6923"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "eˣ=13, e⁻ˣ=1/13. Thus sinh x=(13−1/13)/2=6.4615.",
        "zh": "由指数定义，sinh x=(13−1/13)/2=6.4615。"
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
        "en": "2. Exponential forms of hyperbolic functions",
        "zh": "2. 双曲函数的指数形式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Given x=ln 15, find cosh x.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>已知 x=ln 15，求 cosh x。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>eˣ=15, e⁻ˣ=1/15. Thus cosh x=(15+1/15)/2=7.5333.</p><p><b>Answer: 7.5333</b></p>",
        "zh": "<p>由指数定义，cosh x=(15+1/15)/2=7.5333。</p><p><b>答案：7.5333</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Exponential forms of hyperbolic functions",
        "zh": "3. 双曲函数的指数形式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Given x=ln 15, find tanh x.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>已知 x=ln 15，求 tanh x。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>eˣ=15, e⁻ˣ=1/15. Thus tanh x=(15²−1)/(15²+1)=0.9912.</p><p><b>Answer: 0.9912</b></p>",
        "zh": "<p>由指数定义，tanh x=(15²−1)/(15²+1)=0.9912。</p><p><b>答案：0.9912</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Exponential forms of hyperbolic functions",
        "zh": "4. 双曲函数的指数形式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Given x=ln 16, find sinh x.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>已知 x=ln 16，求 sinh x。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>eˣ=16, e⁻ˣ=1/16. Thus sinh x=(16−1/16)/2=7.9688.</p><p><b>Answer: 7.9688</b></p>",
        "zh": "<p>由指数定义，sinh x=(16−1/16)/2=7.9688。</p><p><b>答案：7.9688</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Exponential forms of hyperbolic functions",
        "zh": "5. 双曲函数的指数形式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Given x=ln 16, find cosh x.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>已知 x=ln 16，求 cosh x。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>eˣ=16, e⁻ˣ=1/16. Thus cosh x=(16+1/16)/2=8.0312.</p><p><b>Answer: 8.0312</b></p>",
        "zh": "<p>由指数定义，cosh x=(16+1/16)/2=8.0312。</p><p><b>答案：8.0312</b></p>"
      }
    }
  ],
  "references": []
};
