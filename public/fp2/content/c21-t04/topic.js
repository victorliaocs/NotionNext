window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c21-t04"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c04-t02); NOT this FP2 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c04-t02）视频，并非本节 FP2 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Maclaurin series · Explore 1",
        "zh": "麦克劳林级数 · 探究 1"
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
        "en": "Maclaurin series · Explore 2",
        "zh": "麦克劳林级数 · 探究 2"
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
    "en": "<h2>Maclaurin series</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Maclaurin series</li></ul><h3>02 · Core concepts and derivation</h3><h4>21.4 Maclaurin series</h4><p>Maclaurin coefficients are derivatives at zero divided by factorials. Use standard expansions and substitute, multiply or differentiate within their intervals of convergence. Taylor polynomial accuracy depends on x and order.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(f(x)=\\sum_{n=0}^\\infty\\frac{f^{(n)}(0)}{n!}x^n,\\quad e^x=1+x+\\frac{x^2}{2!}+\\cdots,\\quad \\ln(1+x)=x-\\frac{x^2}{2}+\\cdots\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Find the coefficient of x^2 in the Maclaurin expansion of e^(3x).</p><p>Substitute 3x into the standard series. The coefficient is 3^2/2!=4.5.</p><p><b>Answer: 4.5</b></p><h4>Example 2</h4><p>Find the coefficient of x^3 in the Maclaurin expansion of ln(1+3x).</p><p>Substitute 3x into the standard series. The coefficient is (−1)^(3+1)×3^3/3=9.</p><p><b>Answer: 9</b></p><h4>Example 3</h4><p>Find the coefficient of x^6 in the Maclaurin expansion of cos(3x).</p><p>Substitute 3x into the standard series. The coefficient is (−1)^3×3^6/6!=-1.0125.</p><p><b>Answer: -1.0125</b></p><h4>Example 4</h4><p>Find the coefficient of x^2 in the Maclaurin expansion of e^(4x).</p><p>Substitute 4x into the standard series. The coefficient is 4^2/2!=8.</p><p><b>Answer: 8</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>The power series need not converge everywhere; the displayed equality assumes analyticity and convergence to f.</li></ul><h3>05 · Independent practice</h3><p>Identify domains and assumptions, choose the appropriate mathematical method, and verify the result by substitution or an independent calculation. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>麦克劳林级数</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：麦克劳林级数</li></ul><h3>02 · 核心知识与推导思路</h3><h4>21.4 麦克劳林级数</h4><p>麦克劳林系数是零点处各阶导数除以阶乘。利用标准展开，在收敛区间内进行代换、乘法或求导；误差取决于 x 与截断阶数。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(f(x)=\\sum_{n=0}^\\infty\\frac{f^{(n)}(0)}{n!}x^n,\\quad e^x=1+x+\\frac{x^2}{2!}+\\cdots,\\quad \\ln(1+x)=x-\\frac{x^2}{2}+\\cdots\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>求 e^(3x) 的麦克劳林展开中 x^2 的系数。</p><p>将 3x 代入标准展开，系数为 3^2/2!=4.5。</p><p><b>答案: 4.5</b></p><h4>例题 2</h4><p>求 ln(1+3x) 的麦克劳林展开中 x^3 的系数。</p><p>将 3x 代入标准展开，系数为 (−1)^(3+1)×3^3/3=9。</p><p><b>答案: 9</b></p><h4>例题 3</h4><p>求 cos(3x) 的麦克劳林展开中 x^6 的系数。</p><p>将 3x 代入标准展开，系数为 (−1)^3×3^6/6!=-1.0125。</p><p><b>答案: -1.0125</b></p><h4>例题 4</h4><p>求 e^(4x) 的麦克劳林展开中 x^2 的系数。</p><p>将 4x 代入标准展开，系数为 4^2/2!=8。</p><p><b>答案: 8</b></p><h3>04 · 易错点与建模假设</h3><ul><li>幂级数不一定处处收敛；等式需函数解析且级数收敛到原函数。</li></ul><h3>05 · 自主练习</h3><p>明确数学定义域及条件，选择适当方法，通过代入或独立计算检验结果。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c21-t04-q01",
      "question": {
        "en": "Find the coefficient of x^3 in the Maclaurin expansion of ln(1+8x). (Choose the closest value.)",
        "zh": "求 ln(1+8x) 的麦克劳林展开中 x^3 的系数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "128",
          "zh": "128"
        },
        {
          "en": "256",
          "zh": "256"
        },
        {
          "en": "170.6667",
          "zh": "170.6667"
        },
        {
          "en": "213.3333",
          "zh": "213.3333"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Substitute 8x into the standard series. The coefficient is (−1)^(3+1)×8^3/3=170.6667.",
        "zh": "将 8x 代入标准展开，系数为 (−1)^(3+1)×8^3/3=170.6667。"
      }
    },
    {
      "id": "c21-t04-q02",
      "question": {
        "en": "Find the coefficient of x^6 in the Maclaurin expansion of cos(8x). (Choose the closest value.)",
        "zh": "求 cos(8x) 的麦克劳林展开中 x^6 的系数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-455.1111",
          "zh": "-455.1111"
        },
        {
          "en": "-273.0667",
          "zh": "-273.0667"
        },
        {
          "en": "-182.0444",
          "zh": "-182.0444"
        },
        {
          "en": "-364.0889",
          "zh": "-364.0889"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Substitute 8x into the standard series. The coefficient is (−1)^3×8^6/6!=-364.0889.",
        "zh": "将 8x 代入标准展开，系数为 (−1)^3×8^6/6!=-364.0889。"
      }
    },
    {
      "id": "c21-t04-q03",
      "question": {
        "en": "Find the coefficient of x^2 in the Maclaurin expansion of e^(9x).",
        "zh": "求 e^(9x) 的麦克劳林展开中 x^2 的系数。"
      },
      "options": [
        {
          "en": "40.5",
          "zh": "40.5"
        },
        {
          "en": "50.625",
          "zh": "50.625"
        },
        {
          "en": "30.375",
          "zh": "30.375"
        },
        {
          "en": "60.75",
          "zh": "60.75"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Substitute 9x into the standard series. The coefficient is 9^2/2!=40.5.",
        "zh": "将 9x 代入标准展开，系数为 9^2/2!=40.5。"
      }
    },
    {
      "id": "c21-t04-q04",
      "question": {
        "en": "Find the coefficient of x^3 in the Maclaurin expansion of ln(1+9x).",
        "zh": "求 ln(1+9x) 的麦克劳林展开中 x^3 的系数。"
      },
      "options": [
        {
          "en": "243",
          "zh": "243"
        },
        {
          "en": "182.25",
          "zh": "182.25"
        },
        {
          "en": "364.5",
          "zh": "364.5"
        },
        {
          "en": "303.75",
          "zh": "303.75"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Substitute 9x into the standard series. The coefficient is (−1)^(3+1)×9^3/3=243.",
        "zh": "将 9x 代入标准展开，系数为 (−1)^(3+1)×9^3/3=243。"
      }
    },
    {
      "id": "c21-t04-q05",
      "question": {
        "en": "Find the coefficient of x^6 in the Maclaurin expansion of cos(9x).",
        "zh": "求 cos(9x) 的麦克劳林展开中 x^6 的系数。"
      },
      "options": [
        {
          "en": "-553.5844",
          "zh": "-553.5844"
        },
        {
          "en": "-738.1125",
          "zh": "-738.1125"
        },
        {
          "en": "-369.0562",
          "zh": "-369.0562"
        },
        {
          "en": "-922.6406",
          "zh": "-922.6406"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Substitute 9x into the standard series. The coefficient is (−1)^3×9^6/6!=-738.1125.",
        "zh": "将 9x 代入标准展开，系数为 (−1)^3×9^6/6!=-738.1125。"
      }
    },
    {
      "id": "c21-t04-q06",
      "question": {
        "en": "Find the coefficient of x^2 in the Maclaurin expansion of e^(10x).",
        "zh": "求 e^(10x) 的麦克劳林展开中 x^2 的系数。"
      },
      "options": [
        {
          "en": "37.5",
          "zh": "37.5"
        },
        {
          "en": "75",
          "zh": "75"
        },
        {
          "en": "62.5",
          "zh": "62.5"
        },
        {
          "en": "50",
          "zh": "50"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Substitute 10x into the standard series. The coefficient is 10^2/2!=50.",
        "zh": "将 10x 代入标准展开，系数为 10^2/2!=50。"
      }
    },
    {
      "id": "c21-t04-q07",
      "question": {
        "en": "Find the coefficient of x^3 in the Maclaurin expansion of ln(1+10x). (Choose the closest value.)",
        "zh": "求 ln(1+10x) 的麦克劳林展开中 x^3 的系数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "250",
          "zh": "250"
        },
        {
          "en": "500",
          "zh": "500"
        },
        {
          "en": "416.6667",
          "zh": "416.6667"
        },
        {
          "en": "333.3333",
          "zh": "333.3333"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Substitute 10x into the standard series. The coefficient is (−1)^(3+1)×10^3/3=333.3333.",
        "zh": "将 10x 代入标准展开，系数为 (−1)^(3+1)×10^3/3=333.3333。"
      }
    },
    {
      "id": "c21-t04-q08",
      "question": {
        "en": "Find the coefficient of x^6 in the Maclaurin expansion of cos(10x). (Choose the closest value.)",
        "zh": "求 cos(10x) 的麦克劳林展开中 x^6 的系数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-694.4444",
          "zh": "-694.4444"
        },
        {
          "en": "-1736.1111",
          "zh": "-1736.1111"
        },
        {
          "en": "-1041.6667",
          "zh": "-1041.6667"
        },
        {
          "en": "-1388.8889",
          "zh": "-1388.8889"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Substitute 10x into the standard series. The coefficient is (−1)^3×10^6/6!=-1388.8889.",
        "zh": "将 10x 代入标准展开，系数为 (−1)^3×10^6/6!=-1388.8889。"
      }
    },
    {
      "id": "c21-t04-q09",
      "question": {
        "en": "Find the coefficient of x^2 in the Maclaurin expansion of e^(11x).",
        "zh": "求 e^(11x) 的麦克劳林展开中 x^2 的系数。"
      },
      "options": [
        {
          "en": "60.5",
          "zh": "60.5"
        },
        {
          "en": "45.375",
          "zh": "45.375"
        },
        {
          "en": "90.75",
          "zh": "90.75"
        },
        {
          "en": "75.625",
          "zh": "75.625"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Substitute 11x into the standard series. The coefficient is 11^2/2!=60.5.",
        "zh": "将 11x 代入标准展开，系数为 11^2/2!=60.5。"
      }
    },
    {
      "id": "c21-t04-q10",
      "question": {
        "en": "Find the coefficient of x^3 in the Maclaurin expansion of ln(1+11x). (Choose the closest value.)",
        "zh": "求 ln(1+11x) 的麦克劳林展开中 x^3 的系数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "443.6667",
          "zh": "443.6667"
        },
        {
          "en": "665.5",
          "zh": "665.5"
        },
        {
          "en": "554.5833",
          "zh": "554.5833"
        },
        {
          "en": "332.75",
          "zh": "332.75"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Substitute 11x into the standard series. The coefficient is (−1)^(3+1)×11^3/3=443.6667.",
        "zh": "将 11x 代入标准展开，系数为 (−1)^(3+1)×11^3/3=443.6667。"
      }
    },
    {
      "id": "c21-t04-q11",
      "question": {
        "en": "Find the coefficient of x^6 in the Maclaurin expansion of cos(11x). (Choose the closest value.)",
        "zh": "求 cos(11x) 的麦克劳林展开中 x^6 的系数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-1230.2507",
          "zh": "-1230.2507"
        },
        {
          "en": "-1845.376",
          "zh": "-1845.376"
        },
        {
          "en": "-2460.5014",
          "zh": "-2460.5014"
        },
        {
          "en": "-3075.6267",
          "zh": "-3075.6267"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Substitute 11x into the standard series. The coefficient is (−1)^3×11^6/6!=-2460.5014.",
        "zh": "将 11x 代入标准展开，系数为 (−1)^3×11^6/6!=-2460.5014。"
      }
    },
    {
      "id": "c21-t04-q12",
      "question": {
        "en": "Find the coefficient of x^2 in the Maclaurin expansion of e^(12x).",
        "zh": "求 e^(12x) 的麦克劳林展开中 x^2 的系数。"
      },
      "options": [
        {
          "en": "108",
          "zh": "108"
        },
        {
          "en": "54",
          "zh": "54"
        },
        {
          "en": "90",
          "zh": "90"
        },
        {
          "en": "72",
          "zh": "72"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Substitute 12x into the standard series. The coefficient is 12^2/2!=72.",
        "zh": "将 12x 代入标准展开，系数为 12^2/2!=72。"
      }
    },
    {
      "id": "c21-t04-q13",
      "question": {
        "en": "Find the coefficient of x^3 in the Maclaurin expansion of ln(1+12x).",
        "zh": "求 ln(1+12x) 的麦克劳林展开中 x^3 的系数。"
      },
      "options": [
        {
          "en": "576",
          "zh": "576"
        },
        {
          "en": "432",
          "zh": "432"
        },
        {
          "en": "864",
          "zh": "864"
        },
        {
          "en": "720",
          "zh": "720"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Substitute 12x into the standard series. The coefficient is (−1)^(3+1)×12^3/3=576.",
        "zh": "将 12x 代入标准展开，系数为 (−1)^(3+1)×12^3/3=576。"
      }
    },
    {
      "id": "c21-t04-q14",
      "question": {
        "en": "Find the coefficient of x^6 in the Maclaurin expansion of cos(12x).",
        "zh": "求 cos(12x) 的麦克劳林展开中 x^6 的系数。"
      },
      "options": [
        {
          "en": "-2073.6",
          "zh": "-2073.6"
        },
        {
          "en": "-4147.2",
          "zh": "-4147.2"
        },
        {
          "en": "-5184",
          "zh": "-5184"
        },
        {
          "en": "-3110.4",
          "zh": "-3110.4"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Substitute 12x into the standard series. The coefficient is (−1)^3×12^6/6!=-4147.2.",
        "zh": "将 12x 代入标准展开，系数为 (−1)^3×12^6/6!=-4147.2。"
      }
    },
    {
      "id": "c21-t04-q15",
      "question": {
        "en": "Find the coefficient of x^2 in the Maclaurin expansion of e^(13x).",
        "zh": "求 e^(13x) 的麦克劳林展开中 x^2 的系数。"
      },
      "options": [
        {
          "en": "63.375",
          "zh": "63.375"
        },
        {
          "en": "84.5",
          "zh": "84.5"
        },
        {
          "en": "105.625",
          "zh": "105.625"
        },
        {
          "en": "126.75",
          "zh": "126.75"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Substitute 13x into the standard series. The coefficient is 13^2/2!=84.5.",
        "zh": "将 13x 代入标准展开，系数为 13^2/2!=84.5。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Maclaurin series",
        "zh": "1. 麦克劳林级数"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find the coefficient of x^2 in the Maclaurin expansion of e^(15x).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>求 e^(15x) 的麦克劳林展开中 x^2 的系数。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Substitute 15x into the standard series. The coefficient is 15^2/2!=112.5.</p><p><b>Answer: 112.5</b></p>",
        "zh": "<p>将 15x 代入标准展开，系数为 15^2/2!=112.5。</p><p><b>答案：112.5</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Maclaurin series",
        "zh": "2. 麦克劳林级数"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find the coefficient of x^3 in the Maclaurin expansion of ln(1+15x).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>求 ln(1+15x) 的麦克劳林展开中 x^3 的系数。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Substitute 15x into the standard series. The coefficient is (−1)^(3+1)×15^3/3=1125.</p><p><b>Answer: 1125</b></p>",
        "zh": "<p>将 15x 代入标准展开，系数为 (−1)^(3+1)×15^3/3=1125。</p><p><b>答案：1125</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Maclaurin series",
        "zh": "3. 麦克劳林级数"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find the coefficient of x^6 in the Maclaurin expansion of cos(15x).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>求 cos(15x) 的麦克劳林展开中 x^6 的系数。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Substitute 15x into the standard series. The coefficient is (−1)^3×15^6/6!=-15820.3125.</p><p><b>Answer: -15820.3125</b></p>",
        "zh": "<p>将 15x 代入标准展开，系数为 (−1)^3×15^6/6!=-15820.3125。</p><p><b>答案：-15820.3125</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Maclaurin series",
        "zh": "4. 麦克劳林级数"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find the coefficient of x^2 in the Maclaurin expansion of e^(16x).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>求 e^(16x) 的麦克劳林展开中 x^2 的系数。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Substitute 16x into the standard series. The coefficient is 16^2/2!=128.</p><p><b>Answer: 128</b></p>",
        "zh": "<p>将 16x 代入标准展开，系数为 16^2/2!=128。</p><p><b>答案：128</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Maclaurin series",
        "zh": "5. 麦克劳林级数"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find the coefficient of x^3 in the Maclaurin expansion of ln(1+16x).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>求 ln(1+16x) 的麦克劳林展开中 x^3 的系数。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Substitute 16x into the standard series. The coefficient is (−1)^(3+1)×16^3/3=1365.3333.</p><p><b>Answer: 1365.3333</b></p>",
        "zh": "<p>将 16x 代入标准展开，系数为 (−1)^(3+1)×16^3/3=1365.3333。</p><p><b>答案：1365.3333</b></p>"
      }
    }
  ],
  "references": []
};
