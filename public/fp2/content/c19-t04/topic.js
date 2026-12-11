window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c19-t04"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c01-t04); NOT this FP2 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c01-t04）视频，并非本节 FP2 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Logarithmic form for inverse hyperbolic functions · Explore 1",
        "zh": "反双曲函数的对数形式 · 探究 1"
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
        "en": "Logarithmic form for inverse hyperbolic functions · Explore 2",
        "zh": "反双曲函数的对数形式 · 探究 2"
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
    "en": "<h2>Logarithmic form for inverse hyperbolic functions</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Logarithmic form for inverse hyperbolic functions</li></ul><h3>02 · Core concepts and derivation</h3><h4>19.4 Logarithmic form for inverse hyperbolic functions</h4><p>Set t=e^y&gt;0 in x=sinh y or x=cosh y, solve the quadratic in t, then take logarithms. For tanh, solve for e^(2y). Select the positive t and principal branch.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\operatorname{arsinh}x=\\ln(x+\\sqrt{x^2+1}),\\quad\\operatorname{arcosh}x=\\ln(x+\\sqrt{x^2-1}),\\quad\\operatorname{artanh}x=\\tfrac12\\ln\\frac{1+x}{1-x}\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Evaluate arsinh(3) using logarithms.</p><p>Use the principal logarithmic form: ln(3+√(3²+1))≈1.8184.</p><p><b>Answer: 1.8184</b></p><h4>Example 2</h4><p>Evaluate arcosh(3) using logarithms.</p><p>Use the principal logarithmic form: ln(3+√(3²−1))≈1.7627.</p><p><b>Answer: 1.7627</b></p><h4>Example 3</h4><p>Evaluate artanh(0.166666666667) using logarithms.</p><p>Use the principal logarithmic form: ½ ln((1+0.166666666667)/(1−0.166666666667))≈0.1682.</p><p><b>Answer: 0.1682</b></p><h4>Example 4</h4><p>Evaluate arsinh(4) using logarithms.</p><p>Use the principal logarithmic form: ln(4+√(4²+1))≈2.0947.</p><p><b>Answer: 2.0947</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>Respect x≥1 for arcosh and |x|&lt;1 for artanh.</li></ul><h3>05 · Independent practice</h3><p>Identify domains and assumptions, choose the appropriate mathematical method, and verify the result by substitution or an independent calculation. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>反双曲函数的对数形式</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：反双曲函数的对数形式</li></ul><h3>02 · 核心知识与推导思路</h3><h4>19.4 反双曲函数的对数形式</h4><p>设 t=e^y&gt;0，将 x=sinh y 或 x=cosh y 化为 t 的二次方程，再取对数；tanh 则解出 e^(2y)。注意正根与主支。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\operatorname{arsinh}x=\\ln(x+\\sqrt{x^2+1}),\\quad\\operatorname{arcosh}x=\\ln(x+\\sqrt{x^2-1}),\\quad\\operatorname{artanh}x=\\tfrac12\\ln\\frac{1+x}{1-x}\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>利用对数形式计算 arsinh(3)。</p><p>使用主支对数公式：ln(3+√(3²+1))≈1.8184。</p><p><b>答案: 1.8184</b></p><h4>例题 2</h4><p>利用对数形式计算 arcosh(3)。</p><p>使用主支对数公式：ln(3+√(3²−1))≈1.7627。</p><p><b>答案: 1.7627</b></p><h4>例题 3</h4><p>利用对数形式计算 artanh(0.166666666667)。</p><p>使用主支对数公式：½ ln((1+0.166666666667)/(1−0.166666666667))≈0.1682。</p><p><b>答案: 0.1682</b></p><h4>例题 4</h4><p>利用对数形式计算 arsinh(4)。</p><p>使用主支对数公式：ln(4+√(4²+1))≈2.0947。</p><p><b>答案: 2.0947</b></p><h3>04 · 易错点与建模假设</h3><ul><li>arcosh 要求 x≥1，artanh 要求 |x|&lt;1。</li></ul><h3>05 · 自主练习</h3><p>明确数学定义域及条件，选择适当方法，通过代入或独立计算检验结果。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c19-t04-q01",
      "question": {
        "en": "Evaluate arcosh(8) using logarithms. (Choose the closest value.)",
        "zh": "利用对数形式计算 arcosh(8)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "3.4608",
          "zh": "3.4608"
        },
        {
          "en": "4.153",
          "zh": "4.153"
        },
        {
          "en": "2.7687",
          "zh": "2.7687"
        },
        {
          "en": "2.0765",
          "zh": "2.0765"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Use the principal logarithmic form: ln(8+√(8²−1))≈2.7687.",
        "zh": "使用主支对数公式：ln(8+√(8²−1))≈2.7687。"
      }
    },
    {
      "id": "c19-t04-q02",
      "question": {
        "en": "Evaluate artanh(0.411764705882) using logarithms. (Choose the closest value.)",
        "zh": "利用对数形式计算 artanh(0.411764705882)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.9377",
          "zh": "0.9377"
        },
        {
          "en": "0.6877",
          "zh": "0.6877"
        },
        {
          "en": "0.1877",
          "zh": "0.1877"
        },
        {
          "en": "0.4377",
          "zh": "0.4377"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Use the principal logarithmic form: ½ ln((1+0.411764705882)/(1−0.411764705882))≈0.4377.",
        "zh": "使用主支对数公式：½ ln((1+0.411764705882)/(1−0.411764705882))≈0.4377。"
      }
    },
    {
      "id": "c19-t04-q03",
      "question": {
        "en": "Evaluate arsinh(9) using logarithms. (Choose the closest value.)",
        "zh": "利用对数形式计算 arsinh(9)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "3.6168",
          "zh": "3.6168"
        },
        {
          "en": "4.3402",
          "zh": "4.3402"
        },
        {
          "en": "2.1701",
          "zh": "2.1701"
        },
        {
          "en": "2.8934",
          "zh": "2.8934"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Use the principal logarithmic form: ln(9+√(9²+1))≈2.8934.",
        "zh": "使用主支对数公式：ln(9+√(9²+1))≈2.8934。"
      }
    },
    {
      "id": "c19-t04-q04",
      "question": {
        "en": "Evaluate arcosh(9) using logarithms. (Choose the closest value.)",
        "zh": "利用对数形式计算 arcosh(9)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "2.1655",
          "zh": "2.1655"
        },
        {
          "en": "3.6091",
          "zh": "3.6091"
        },
        {
          "en": "4.3309",
          "zh": "4.3309"
        },
        {
          "en": "2.8873",
          "zh": "2.8873"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Use the principal logarithmic form: ln(9+√(9²−1))≈2.8873.",
        "zh": "使用主支对数公式：ln(9+√(9²−1))≈2.8873。"
      }
    },
    {
      "id": "c19-t04-q05",
      "question": {
        "en": "Evaluate artanh(0.444444444444) using logarithms. (Choose the closest value.)",
        "zh": "利用对数形式计算 artanh(0.444444444444)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.9778",
          "zh": "0.9778"
        },
        {
          "en": "0.2278",
          "zh": "0.2278"
        },
        {
          "en": "0.4778",
          "zh": "0.4778"
        },
        {
          "en": "0.7278",
          "zh": "0.7278"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Use the principal logarithmic form: ½ ln((1+0.444444444444)/(1−0.444444444444))≈0.4778.",
        "zh": "使用主支对数公式：½ ln((1+0.444444444444)/(1−0.444444444444))≈0.4778。"
      }
    },
    {
      "id": "c19-t04-q06",
      "question": {
        "en": "Evaluate arsinh(10) using logarithms. (Choose the closest value.)",
        "zh": "利用对数形式计算 arsinh(10)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "2.9982",
          "zh": "2.9982"
        },
        {
          "en": "2.2487",
          "zh": "2.2487"
        },
        {
          "en": "3.7478",
          "zh": "3.7478"
        },
        {
          "en": "4.4973",
          "zh": "4.4973"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Use the principal logarithmic form: ln(10+√(10²+1))≈2.9982.",
        "zh": "使用主支对数公式：ln(10+√(10²+1))≈2.9982。"
      }
    },
    {
      "id": "c19-t04-q07",
      "question": {
        "en": "Evaluate arcosh(10) using logarithms. (Choose the closest value.)",
        "zh": "利用对数形式计算 arcosh(10)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "2.9932",
          "zh": "2.9932"
        },
        {
          "en": "4.4898",
          "zh": "4.4898"
        },
        {
          "en": "3.7415",
          "zh": "3.7415"
        },
        {
          "en": "2.2449",
          "zh": "2.2449"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Use the principal logarithmic form: ln(10+√(10²−1))≈2.9932.",
        "zh": "使用主支对数公式：ln(10+√(10²−1))≈2.9932。"
      }
    },
    {
      "id": "c19-t04-q08",
      "question": {
        "en": "Evaluate artanh(0.473684210526) using logarithms. (Choose the closest value.)",
        "zh": "利用对数形式计算 artanh(0.473684210526)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.2648",
          "zh": "0.2648"
        },
        {
          "en": "0.7648",
          "zh": "0.7648"
        },
        {
          "en": "1.0148",
          "zh": "1.0148"
        },
        {
          "en": "0.5148",
          "zh": "0.5148"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Use the principal logarithmic form: ½ ln((1+0.473684210526)/(1−0.473684210526))≈0.5148.",
        "zh": "使用主支对数公式：½ ln((1+0.473684210526)/(1−0.473684210526))≈0.5148。"
      }
    },
    {
      "id": "c19-t04-q09",
      "question": {
        "en": "Evaluate arsinh(11) using logarithms. (Choose the closest value.)",
        "zh": "利用对数形式计算 arsinh(11)。（选择最接近的值。）"
      },
      "options": [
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
        },
        {
          "en": "3.0931",
          "zh": "3.0931"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Use the principal logarithmic form: ln(11+√(11²+1))≈3.0931.",
        "zh": "使用主支对数公式：ln(11+√(11²+1))≈3.0931。"
      }
    },
    {
      "id": "c19-t04-q10",
      "question": {
        "en": "Evaluate arcosh(11) using logarithms. (Choose the closest value.)",
        "zh": "利用对数形式计算 arcosh(11)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "2.3167",
          "zh": "2.3167"
        },
        {
          "en": "3.8612",
          "zh": "3.8612"
        },
        {
          "en": "3.089",
          "zh": "3.089"
        },
        {
          "en": "4.6335",
          "zh": "4.6335"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Use the principal logarithmic form: ln(11+√(11²−1))≈3.089.",
        "zh": "使用主支对数公式：ln(11+√(11²−1))≈3.089。"
      }
    },
    {
      "id": "c19-t04-q11",
      "question": {
        "en": "Evaluate artanh(0.5) using logarithms. (Choose the closest value.)",
        "zh": "利用对数形式计算 artanh(0.5)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.2993",
          "zh": "0.2993"
        },
        {
          "en": "0.7993",
          "zh": "0.7993"
        },
        {
          "en": "1.0493",
          "zh": "1.0493"
        },
        {
          "en": "0.5493",
          "zh": "0.5493"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Use the principal logarithmic form: ½ ln((1+0.5)/(1−0.5))≈0.5493.",
        "zh": "使用主支对数公式：½ ln((1+0.5)/(1−0.5))≈0.5493。"
      }
    },
    {
      "id": "c19-t04-q12",
      "question": {
        "en": "Evaluate arsinh(12) using logarithms. (Choose the closest value.)",
        "zh": "利用对数形式计算 arsinh(12)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "4.7697",
          "zh": "4.7697"
        },
        {
          "en": "3.9747",
          "zh": "3.9747"
        },
        {
          "en": "2.3848",
          "zh": "2.3848"
        },
        {
          "en": "3.1798",
          "zh": "3.1798"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Use the principal logarithmic form: ln(12+√(12²+1))≈3.1798.",
        "zh": "使用主支对数公式：ln(12+√(12²+1))≈3.1798。"
      }
    },
    {
      "id": "c19-t04-q13",
      "question": {
        "en": "Evaluate arcosh(12) using logarithms. (Choose the closest value.)",
        "zh": "利用对数形式计算 arcosh(12)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "4.7645",
          "zh": "4.7645"
        },
        {
          "en": "3.1763",
          "zh": "3.1763"
        },
        {
          "en": "2.3822",
          "zh": "2.3822"
        },
        {
          "en": "3.9704",
          "zh": "3.9704"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Use the principal logarithmic form: ln(12+√(12²−1))≈3.1763.",
        "zh": "使用主支对数公式：ln(12+√(12²−1))≈3.1763。"
      }
    },
    {
      "id": "c19-t04-q14",
      "question": {
        "en": "Evaluate artanh(0.52380952381) using logarithms. (Choose the closest value.)",
        "zh": "利用对数形式计算 artanh(0.52380952381)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.3316",
          "zh": "0.3316"
        },
        {
          "en": "1.0816",
          "zh": "1.0816"
        },
        {
          "en": "0.5816",
          "zh": "0.5816"
        },
        {
          "en": "0.8316",
          "zh": "0.8316"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Use the principal logarithmic form: ½ ln((1+0.52380952381)/(1−0.52380952381))≈0.5816.",
        "zh": "使用主支对数公式：½ ln((1+0.52380952381)/(1−0.52380952381))≈0.5816。"
      }
    },
    {
      "id": "c19-t04-q15",
      "question": {
        "en": "Evaluate arsinh(13) using logarithms. (Choose the closest value.)",
        "zh": "利用对数形式计算 arsinh(13)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "4.8894",
          "zh": "4.8894"
        },
        {
          "en": "3.2596",
          "zh": "3.2596"
        },
        {
          "en": "4.0745",
          "zh": "4.0745"
        },
        {
          "en": "2.4447",
          "zh": "2.4447"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Use the principal logarithmic form: ln(13+√(13²+1))≈3.2596.",
        "zh": "使用主支对数公式：ln(13+√(13²+1))≈3.2596。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Logarithmic form for inverse hyperbolic functions",
        "zh": "1. 反双曲函数的对数形式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Evaluate arsinh(15) using logarithms.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>利用对数形式计算 arsinh(15)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Use the principal logarithmic form: ln(15+√(15²+1))≈3.4023.</p><p><b>Answer: 3.4023</b></p>",
        "zh": "<p>使用主支对数公式：ln(15+√(15²+1))≈3.4023。</p><p><b>答案：3.4023</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Logarithmic form for inverse hyperbolic functions",
        "zh": "2. 反双曲函数的对数形式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Evaluate arcosh(15) using logarithms.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>利用对数形式计算 arcosh(15)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Use the principal logarithmic form: ln(15+√(15²−1))≈3.4001.</p><p><b>Answer: 3.4001</b></p>",
        "zh": "<p>使用主支对数公式：ln(15+√(15²−1))≈3.4001。</p><p><b>答案：3.4001</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Logarithmic form for inverse hyperbolic functions",
        "zh": "3. 反双曲函数的对数形式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Evaluate artanh(0.583333333333) using logarithms.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>利用对数形式计算 artanh(0.583333333333)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Use the principal logarithmic form: ½ ln((1+0.583333333333)/(1−0.583333333333))≈0.6675.</p><p><b>Answer: 0.6675</b></p>",
        "zh": "<p>使用主支对数公式：½ ln((1+0.583333333333)/(1−0.583333333333))≈0.6675。</p><p><b>答案：0.6675</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Logarithmic form for inverse hyperbolic functions",
        "zh": "4. 反双曲函数的对数形式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Evaluate arsinh(16) using logarithms.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>利用对数形式计算 arsinh(16)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Use the principal logarithmic form: ln(16+√(16²+1))≈3.4667.</p><p><b>Answer: 3.4667</b></p>",
        "zh": "<p>使用主支对数公式：ln(16+√(16²+1))≈3.4667。</p><p><b>答案：3.4667</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Logarithmic form for inverse hyperbolic functions",
        "zh": "5. 反双曲函数的对数形式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Evaluate arcosh(16) using logarithms.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>利用对数形式计算 arcosh(16)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Use the principal logarithmic form: ln(16+√(16²−1))≈3.4648.</p><p><b>Answer: 3.4648</b></p>",
        "zh": "<p>使用主支对数公式：ln(16+√(16²−1))≈3.4648。</p><p><b>答案：3.4648</b></p>"
      }
    }
  ],
  "references": []
};
