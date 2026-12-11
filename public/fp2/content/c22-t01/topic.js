window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c22-t01"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c04-t05); NOT this FP2 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c04-t05）视频，并非本节 FP2 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Integration techniques · Explore 1",
        "zh": "积分技巧 · 探究 1"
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
        "en": "Integration techniques · Explore 2",
        "zh": "积分技巧 · 探究 2"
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
    "en": "<h2>Integration techniques</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Integration techniques</li></ul><h3>02 · Core concepts and derivation</h3><h4>22.1 Integration techniques</h4><p>Choose substitution when an integrand contains an inner function and its derivative; use integration by parts for suitable products. Recognise inverse hyperbolic forms and complete the square before choosing substitutions.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\int u\\,dv=uv-\\int v\\,du,\\quad\\int\\frac{dx}{\\sqrt{x^2+a^2}}=\\operatorname{arsinh}(x/a)+C\\ (a&gt;0)\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Evaluate ∫₀^3 x/(1+x²) dx.</p><p>Substitute u=1+x²: antiderivative ½ ln(1+x²). Evaluate at both limits: 1.1513.</p><p><b>Answer: 1.1513</b></p><h4>Example 2</h4><p>Evaluate ∫₀^3 xeˣ dx.</p><p>By parts, ∫xeˣdx=(x−1)eˣ+C. Evaluate at both limits: 41.1711.</p><p><b>Answer: 41.1711</b></p><h4>Example 3</h4><p>Evaluate ∫₀^3 dx/√(1+x²).</p><p>Use arsinh x=ln(x+√(1+x²)). Evaluate at both limits: 1.8184.</p><p><b>Answer: 1.8184</b></p><h4>Example 4</h4><p>Evaluate ∫₀^4 x/(1+x²) dx.</p><p>Substitute u=1+x²: antiderivative ½ ln(1+x²). Evaluate at both limits: 1.4166.</p><p><b>Answer: 1.4166</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>For definite integrals change both limits when substituting; do not add C to a definite integral.</li></ul><h3>05 · Independent practice</h3><p>Identify domains and assumptions, choose the appropriate mathematical method, and verify the result by substitution or an independent calculation. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>积分技巧</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：积分技巧</li></ul><h3>02 · 核心知识与推导思路</h3><h4>22.1 积分技巧</h4><p>被积函数含内函数及其导数时选换元法；适合的乘积选分部积分。识别反双曲形式，必要时先配方。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\int u\\,dv=uv-\\int v\\,du,\\quad\\int\\frac{dx}{\\sqrt{x^2+a^2}}=\\operatorname{arsinh}(x/a)+C\\ (a&gt;0)\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>计算 ∫₀^3 x/(1+x²) dx。</p><p>令 u=1+x²，原函数为 ½ ln(1+x²)。代入上下限得 1.1513。</p><p><b>答案: 1.1513</b></p><h4>例题 2</h4><p>计算 ∫₀^3 xeˣ dx。</p><p>分部积分得 (x−1)eˣ+C。代入上下限得 41.1711。</p><p><b>答案: 41.1711</b></p><h4>例题 3</h4><p>计算 ∫₀^3 dx/√(1+x²)。</p><p>使用 arsinh x=ln(x+√(1+x²))。代入上下限得 1.8184。</p><p><b>答案: 1.8184</b></p><h4>例题 4</h4><p>计算 ∫₀^4 x/(1+x²) dx。</p><p>令 u=1+x²，原函数为 ½ ln(1+x²)。代入上下限得 1.4166。</p><p><b>答案: 1.4166</b></p><h3>04 · 易错点与建模假设</h3><ul><li>定积分换元时同时更换上下限；定积分不加 C。</li></ul><h3>05 · 自主练习</h3><p>明确数学定义域及条件，选择适当方法，通过代入或独立计算检验结果。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c22-t01-q01",
      "question": {
        "en": "Evaluate ∫₀^8 xeˣ dx. (Choose the closest value.)",
        "zh": "计算 ∫₀^8 xeˣ dx。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "31301.5589",
          "zh": "31301.5589"
        },
        {
          "en": "20867.7059",
          "zh": "20867.7059"
        },
        {
          "en": "15650.7794",
          "zh": "15650.7794"
        },
        {
          "en": "26084.6324",
          "zh": "26084.6324"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "By parts, ∫xeˣdx=(x−1)eˣ+C. Evaluate at both limits: 20867.7059.",
        "zh": "分部积分得 (x−1)eˣ+C。代入上下限得 20867.7059。"
      }
    },
    {
      "id": "c22-t01-q02",
      "question": {
        "en": "Evaluate ∫₀^8 dx/√(1+x²). (Choose the closest value.)",
        "zh": "计算 ∫₀^8 dx/√(1+x²)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "4.1647",
          "zh": "4.1647"
        },
        {
          "en": "3.4706",
          "zh": "3.4706"
        },
        {
          "en": "2.7765",
          "zh": "2.7765"
        },
        {
          "en": "2.0824",
          "zh": "2.0824"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Use arsinh x=ln(x+√(1+x²)). Evaluate at both limits: 2.7765.",
        "zh": "使用 arsinh x=ln(x+√(1+x²))。代入上下限得 2.7765。"
      }
    },
    {
      "id": "c22-t01-q03",
      "question": {
        "en": "Evaluate ∫₀^9 x/(1+x²) dx. (Choose the closest value.)",
        "zh": "计算 ∫₀^9 x/(1+x²) dx。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "2.2034",
          "zh": "2.2034"
        },
        {
          "en": "3.305",
          "zh": "3.305"
        },
        {
          "en": "2.7542",
          "zh": "2.7542"
        },
        {
          "en": "1.6525",
          "zh": "1.6525"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Substitute u=1+x²: antiderivative ½ ln(1+x²). Evaluate at both limits: 2.2034.",
        "zh": "令 u=1+x²，原函数为 ½ ln(1+x²)。代入上下限得 2.2034。"
      }
    },
    {
      "id": "c22-t01-q04",
      "question": {
        "en": "Evaluate ∫₀^9 xeˣ dx. (Choose the closest value.)",
        "zh": "计算 ∫₀^9 xeˣ dx。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "48619.2536",
          "zh": "48619.2536"
        },
        {
          "en": "64825.6714",
          "zh": "64825.6714"
        },
        {
          "en": "81032.0893",
          "zh": "81032.0893"
        },
        {
          "en": "97238.5071",
          "zh": "97238.5071"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "By parts, ∫xeˣdx=(x−1)eˣ+C. Evaluate at both limits: 64825.6714.",
        "zh": "分部积分得 (x−1)eˣ+C。代入上下限得 64825.6714。"
      }
    },
    {
      "id": "c22-t01-q05",
      "question": {
        "en": "Evaluate ∫₀^9 dx/√(1+x²). (Choose the closest value.)",
        "zh": "计算 ∫₀^9 dx/√(1+x²)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "3.6168",
          "zh": "3.6168"
        },
        {
          "en": "2.1701",
          "zh": "2.1701"
        },
        {
          "en": "2.8934",
          "zh": "2.8934"
        },
        {
          "en": "4.3402",
          "zh": "4.3402"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Use arsinh x=ln(x+√(1+x²)). Evaluate at both limits: 2.8934.",
        "zh": "使用 arsinh x=ln(x+√(1+x²))。代入上下限得 2.8934。"
      }
    },
    {
      "id": "c22-t01-q06",
      "question": {
        "en": "Evaluate ∫₀^10 x/(1+x²) dx. (Choose the closest value.)",
        "zh": "计算 ∫₀^10 x/(1+x²) dx。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1.7307",
          "zh": "1.7307"
        },
        {
          "en": "3.4613",
          "zh": "3.4613"
        },
        {
          "en": "2.8845",
          "zh": "2.8845"
        },
        {
          "en": "2.3076",
          "zh": "2.3076"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Substitute u=1+x²: antiderivative ½ ln(1+x²). Evaluate at both limits: 2.3076.",
        "zh": "令 u=1+x²，原函数为 ½ ln(1+x²)。代入上下限得 2.3076。"
      }
    },
    {
      "id": "c22-t01-q07",
      "question": {
        "en": "Evaluate ∫₀^10 xeˣ dx. (Choose the closest value.)",
        "zh": "计算 ∫₀^10 xeˣ dx。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "198239.1922",
          "zh": "198239.1922"
        },
        {
          "en": "247798.9902",
          "zh": "247798.9902"
        },
        {
          "en": "148679.3941",
          "zh": "148679.3941"
        },
        {
          "en": "297358.7882",
          "zh": "297358.7882"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "By parts, ∫xeˣdx=(x−1)eˣ+C. Evaluate at both limits: 198239.1922.",
        "zh": "分部积分得 (x−1)eˣ+C。代入上下限得 198239.1922。"
      }
    },
    {
      "id": "c22-t01-q08",
      "question": {
        "en": "Evaluate ∫₀^10 dx/√(1+x²). (Choose the closest value.)",
        "zh": "计算 ∫₀^10 dx/√(1+x²)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "2.2487",
          "zh": "2.2487"
        },
        {
          "en": "4.4973",
          "zh": "4.4973"
        },
        {
          "en": "2.9982",
          "zh": "2.9982"
        },
        {
          "en": "3.7478",
          "zh": "3.7478"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Use arsinh x=ln(x+√(1+x²)). Evaluate at both limits: 2.9982.",
        "zh": "使用 arsinh x=ln(x+√(1+x²))。代入上下限得 2.9982。"
      }
    },
    {
      "id": "c22-t01-q09",
      "question": {
        "en": "Evaluate ∫₀^11 x/(1+x²) dx. (Choose the closest value.)",
        "zh": "计算 ∫₀^11 x/(1+x²) dx。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "3.603",
          "zh": "3.603"
        },
        {
          "en": "2.402",
          "zh": "2.402"
        },
        {
          "en": "3.0025",
          "zh": "3.0025"
        },
        {
          "en": "1.8015",
          "zh": "1.8015"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Substitute u=1+x²: antiderivative ½ ln(1+x²). Evaluate at both limits: 2.402.",
        "zh": "令 u=1+x²，原函数为 ½ ln(1+x²)。代入上下限得 2.402。"
      }
    },
    {
      "id": "c22-t01-q10",
      "question": {
        "en": "Evaluate ∫₀^11 xeˣ dx. (Choose the closest value.)",
        "zh": "计算 ∫₀^11 xeˣ dx。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "748428.0214",
          "zh": "748428.0214"
        },
        {
          "en": "449056.8129",
          "zh": "449056.8129"
        },
        {
          "en": "598742.4172",
          "zh": "598742.4172"
        },
        {
          "en": "898113.6257",
          "zh": "898113.6257"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "By parts, ∫xeˣdx=(x−1)eˣ+C. Evaluate at both limits: 598742.4172.",
        "zh": "分部积分得 (x−1)eˣ+C。代入上下限得 598742.4172。"
      }
    },
    {
      "id": "c22-t01-q11",
      "question": {
        "en": "Evaluate ∫₀^11 dx/√(1+x²). (Choose the closest value.)",
        "zh": "计算 ∫₀^11 dx/√(1+x²)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "3.0931",
          "zh": "3.0931"
        },
        {
          "en": "3.8664",
          "zh": "3.8664"
        },
        {
          "en": "4.6397",
          "zh": "4.6397"
        },
        {
          "en": "2.3198",
          "zh": "2.3198"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Use arsinh x=ln(x+√(1+x²)). Evaluate at both limits: 3.0931.",
        "zh": "使用 arsinh x=ln(x+√(1+x²))。代入上下限得 3.0931。"
      }
    },
    {
      "id": "c22-t01-q12",
      "question": {
        "en": "Evaluate ∫₀^12 x/(1+x²) dx. (Choose the closest value.)",
        "zh": "计算 ∫₀^12 x/(1+x²) dx。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1.8663",
          "zh": "1.8663"
        },
        {
          "en": "3.7326",
          "zh": "3.7326"
        },
        {
          "en": "3.1105",
          "zh": "3.1105"
        },
        {
          "en": "2.4884",
          "zh": "2.4884"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Substitute u=1+x²: antiderivative ½ ln(1+x²). Evaluate at both limits: 2.4884.",
        "zh": "令 u=1+x²，原函数为 ½ ln(1+x²)。代入上下限得 2.4884。"
      }
    },
    {
      "id": "c22-t01-q13",
      "question": {
        "en": "Evaluate ∫₀^12 xeˣ dx. (Choose the closest value.)",
        "zh": "计算 ∫₀^12 xeˣ dx。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1790303.7056",
          "zh": "1790303.7056"
        },
        {
          "en": "2685455.5584",
          "zh": "2685455.5584"
        },
        {
          "en": "2237879.632",
          "zh": "2237879.632"
        },
        {
          "en": "1342727.7792",
          "zh": "1342727.7792"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "By parts, ∫xeˣdx=(x−1)eˣ+C. Evaluate at both limits: 1790303.7056.",
        "zh": "分部积分得 (x−1)eˣ+C。代入上下限得 1790303.7056。"
      }
    },
    {
      "id": "c22-t01-q14",
      "question": {
        "en": "Evaluate ∫₀^12 dx/√(1+x²). (Choose the closest value.)",
        "zh": "计算 ∫₀^12 dx/√(1+x²)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "2.3848",
          "zh": "2.3848"
        },
        {
          "en": "3.1798",
          "zh": "3.1798"
        },
        {
          "en": "3.9747",
          "zh": "3.9747"
        },
        {
          "en": "4.7697",
          "zh": "4.7697"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Use arsinh x=ln(x+√(1+x²)). Evaluate at both limits: 3.1798.",
        "zh": "使用 arsinh x=ln(x+√(1+x²))。代入上下限得 3.1798。"
      }
    },
    {
      "id": "c22-t01-q15",
      "question": {
        "en": "Evaluate ∫₀^13 x/(1+x²) dx. (Choose the closest value.)",
        "zh": "计算 ∫₀^13 x/(1+x²) dx。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "3.2099",
          "zh": "3.2099"
        },
        {
          "en": "1.9259",
          "zh": "1.9259"
        },
        {
          "en": "3.8518",
          "zh": "3.8518"
        },
        {
          "en": "2.5679",
          "zh": "2.5679"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Substitute u=1+x²: antiderivative ½ ln(1+x²). Evaluate at both limits: 2.5679.",
        "zh": "令 u=1+x²，原函数为 ½ ln(1+x²)。代入上下限得 2.5679。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Integration techniques",
        "zh": "1. 积分技巧"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Evaluate ∫₀^15 x/(1+x²) dx.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>计算 ∫₀^15 x/(1+x²) dx。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Substitute u=1+x²: antiderivative ½ ln(1+x²). Evaluate at both limits: 2.7103.</p><p><b>Answer: 2.7103</b></p>",
        "zh": "<p>令 u=1+x²，原函数为 ½ ln(1+x²)。代入上下限得 2.7103。</p><p><b>答案：2.7103</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Integration techniques",
        "zh": "2. 积分技巧"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Evaluate ∫₀^15 xeˣ dx.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>计算 ∫₀^15 xeˣ dx。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>By parts, ∫xeˣdx=(x−1)eˣ+C. Evaluate at both limits: 45766244.2146.</p><p><b>Answer: 45766244.2146</b></p>",
        "zh": "<p>分部积分得 (x−1)eˣ+C。代入上下限得 45766244.2146。</p><p><b>答案：45766244.2146</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Integration techniques",
        "zh": "3. 积分技巧"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Evaluate ∫₀^15 dx/√(1+x²).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>计算 ∫₀^15 dx/√(1+x²)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Use arsinh x=ln(x+√(1+x²)). Evaluate at both limits: 3.4023.</p><p><b>Answer: 3.4023</b></p>",
        "zh": "<p>使用 arsinh x=ln(x+√(1+x²))。代入上下限得 3.4023。</p><p><b>答案：3.4023</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Integration techniques",
        "zh": "4. 积分技巧"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Evaluate ∫₀^16 x/(1+x²) dx.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>计算 ∫₀^16 x/(1+x²) dx。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Substitute u=1+x²: antiderivative ½ ln(1+x²). Evaluate at both limits: 2.7745.</p><p><b>Answer: 2.7745</b></p>",
        "zh": "<p>令 u=1+x²，原函数为 ½ ln(1+x²)。代入上下限得 2.7745。</p><p><b>答案：2.7745</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Integration techniques",
        "zh": "5. 积分技巧"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Evaluate ∫₀^16 xeˣ dx.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>计算 ∫₀^16 xeˣ dx。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>By parts, ∫xeˣdx=(x−1)eˣ+C. Evaluate at both limits: 133291658.8076.</p><p><b>Answer: 133291658.8076</b></p>",
        "zh": "<p>分部积分得 (x−1)eˣ+C。代入上下限得 133291658.8076。</p><p><b>答案：133291658.8076</b></p>"
      }
    }
  ],
  "references": []
};
