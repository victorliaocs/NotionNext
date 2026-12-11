window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c23-t01"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c06-review); NOT this FP2 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c06-review）视频，并非本节 FP2 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "de Moivre’s theorem · Explore 1",
        "zh": "棣莫弗定理 · 探究 1"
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
        "en": "de Moivre’s theorem · Explore 2",
        "zh": "棣莫弗定理 · 探究 2"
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
    "en": "<h2>de Moivre’s theorem</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving de Moivre’s theorem</li></ul><h3>02 · Core concepts and derivation</h3><h4>23.1 de Moivre’s theorem</h4><p>For integer n, multiplication of complex numbers in polar form adds arguments and multiplies moduli. Repeated multiplication yields de Moivre’s theorem, useful for powers and roots.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\((\\cos\\theta+i\\sin\\theta)^n=\\cos(n\\theta)+i\\sin(n\\theta),\\quad z^n=r^ne^{in\\theta}\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>z=3(cos(π/3)+i sin(π/3)). Find the modulus of z^2.</p><p>De Moivre: z^2=3^2[cos(2π/3)+i sin(2π/3)]. The requested value is 9.</p><p><b>Answer: 9</b></p><h4>Example 2</h4><p>z=3(cos(π/4)+i sin(π/4)). Find the real part of z^3.</p><p>De Moivre: z^3=3^3[cos(3π/4)+i sin(3π/4)]. The requested value is -19.0919.</p><p><b>Answer: -19.0919</b></p><h4>Example 3</h4><p>z=3(cos(π/5)+i sin(π/5)). Find the imaginary part of z^4.</p><p>De Moivre: z^4=3^4[cos(4π/5)+i sin(4π/5)]. The requested value is 47.6106.</p><p><b>Answer: 47.6106</b></p><h4>Example 4</h4><p>z=4(cos(π/3)+i sin(π/3)). Find the modulus of z^2.</p><p>De Moivre: z^2=4^2[cos(2π/3)+i sin(2π/3)]. The requested value is 16.</p><p><b>Answer: 16</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>Arguments are defined modulo 2π; roots require all branches.</li></ul><h3>05 · Independent practice</h3><p>Identify domains and assumptions, choose the appropriate mathematical method, and verify the result by substitution or an independent calculation. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>棣莫弗定理</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：棣莫弗定理</li></ul><h3>02 · 核心知识与推导思路</h3><h4>23.1 棣莫弗定理</h4><p>整数次幂中，复数极形式相乘时模相乘、辐角相加；反复相乘得到棣莫弗定理，可用于乘方与开方。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\((\\cos\\theta+i\\sin\\theta)^n=\\cos(n\\theta)+i\\sin(n\\theta),\\quad z^n=r^ne^{in\\theta}\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>z=3(cos(π/3)+i sin(π/3))，求 z^2 的模。</p><p>由棣莫弗定理，模乘方、辐角乘指数；所求为 9。</p><p><b>答案: 9</b></p><h4>例题 2</h4><p>z=3(cos(π/4)+i sin(π/4))，求 z^3 的实部。</p><p>由棣莫弗定理，模乘方、辐角乘指数；所求为 -19.0919。</p><p><b>答案: -19.0919</b></p><h4>例题 3</h4><p>z=3(cos(π/5)+i sin(π/5))，求 z^4 的虚部。</p><p>由棣莫弗定理，模乘方、辐角乘指数；所求为 47.6106。</p><p><b>答案: 47.6106</b></p><h4>例题 4</h4><p>z=4(cos(π/3)+i sin(π/3))，求 z^2 的模。</p><p>由棣莫弗定理，模乘方、辐角乘指数；所求为 16。</p><p><b>答案: 16</b></p><h3>04 · 易错点与建模假设</h3><ul><li>辐角相差 2π 等价；开方必须考虑所有分支。</li></ul><h3>05 · 自主练习</h3><p>明确数学定义域及条件，选择适当方法，通过代入或独立计算检验结果。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c23-t01-q01",
      "question": {
        "en": "z=8(cos(π/4)+i sin(π/4)). Find the real part of z^3. (Choose the closest value.)",
        "zh": "z=8(cos(π/4)+i sin(π/4))，求 z^3 的实部。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-362.0387",
          "zh": "-362.0387"
        },
        {
          "en": "-181.0193",
          "zh": "-181.0193"
        },
        {
          "en": "-271.529",
          "zh": "-271.529"
        },
        {
          "en": "-452.5483",
          "zh": "-452.5483"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "De Moivre: z^3=8^3[cos(3π/4)+i sin(3π/4)]. The requested value is -362.0387.",
        "zh": "由棣莫弗定理，模乘方、辐角乘指数；所求为 -362.0387。"
      }
    },
    {
      "id": "c23-t01-q02",
      "question": {
        "en": "z=8(cos(π/5)+i sin(π/5)). Find the imaginary part of z^4. (Choose the closest value.)",
        "zh": "z=8(cos(π/5)+i sin(π/5))，求 z^4 的虚部。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "3611.3526",
          "zh": "3611.3526"
        },
        {
          "en": "3009.4605",
          "zh": "3009.4605"
        },
        {
          "en": "1805.6763",
          "zh": "1805.6763"
        },
        {
          "en": "2407.5684",
          "zh": "2407.5684"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "De Moivre: z^4=8^4[cos(4π/5)+i sin(4π/5)]. The requested value is 2407.5684.",
        "zh": "由棣莫弗定理，模乘方、辐角乘指数；所求为 2407.5684。"
      }
    },
    {
      "id": "c23-t01-q03",
      "question": {
        "en": "z=9(cos(π/3)+i sin(π/3)). Find the modulus of z^2.",
        "zh": "z=9(cos(π/3)+i sin(π/3))，求 z^2 的模。"
      },
      "options": [
        {
          "en": "60.75",
          "zh": "60.75"
        },
        {
          "en": "121.5",
          "zh": "121.5"
        },
        {
          "en": "101.25",
          "zh": "101.25"
        },
        {
          "en": "81",
          "zh": "81"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "De Moivre: z^2=9^2[cos(2π/3)+i sin(2π/3)]. The requested value is 81.",
        "zh": "由棣莫弗定理，模乘方、辐角乘指数；所求为 81。"
      }
    },
    {
      "id": "c23-t01-q04",
      "question": {
        "en": "z=9(cos(π/4)+i sin(π/4)). Find the real part of z^3. (Choose the closest value.)",
        "zh": "z=9(cos(π/4)+i sin(π/4))，求 z^3 的实部。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-644.3511",
          "zh": "-644.3511"
        },
        {
          "en": "-386.6106",
          "zh": "-386.6106"
        },
        {
          "en": "-257.7404",
          "zh": "-257.7404"
        },
        {
          "en": "-515.4808",
          "zh": "-515.4808"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "De Moivre: z^3=9^3[cos(3π/4)+i sin(3π/4)]. The requested value is -515.4808.",
        "zh": "由棣莫弗定理，模乘方、辐角乘指数；所求为 -515.4808。"
      }
    },
    {
      "id": "c23-t01-q05",
      "question": {
        "en": "z=9(cos(π/5)+i sin(π/5)). Find the imaginary part of z^4. (Choose the closest value.)",
        "zh": "z=9(cos(π/5)+i sin(π/5))，求 z^4 的虚部。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "2892.3443",
          "zh": "2892.3443"
        },
        {
          "en": "3856.459",
          "zh": "3856.459"
        },
        {
          "en": "5784.6886",
          "zh": "5784.6886"
        },
        {
          "en": "4820.5738",
          "zh": "4820.5738"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "De Moivre: z^4=9^4[cos(4π/5)+i sin(4π/5)]. The requested value is 3856.459.",
        "zh": "由棣莫弗定理，模乘方、辐角乘指数；所求为 3856.459。"
      }
    },
    {
      "id": "c23-t01-q06",
      "question": {
        "en": "z=10(cos(π/3)+i sin(π/3)). Find the modulus of z^2.",
        "zh": "z=10(cos(π/3)+i sin(π/3))，求 z^2 的模。"
      },
      "options": [
        {
          "en": "150",
          "zh": "150"
        },
        {
          "en": "75",
          "zh": "75"
        },
        {
          "en": "125",
          "zh": "125"
        },
        {
          "en": "100",
          "zh": "100"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "De Moivre: z^2=10^2[cos(2π/3)+i sin(2π/3)]. The requested value is 100.",
        "zh": "由棣莫弗定理，模乘方、辐角乘指数；所求为 100。"
      }
    },
    {
      "id": "c23-t01-q07",
      "question": {
        "en": "z=10(cos(π/4)+i sin(π/4)). Find the real part of z^3. (Choose the closest value.)",
        "zh": "z=10(cos(π/4)+i sin(π/4))，求 z^3 的实部。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-530.3301",
          "zh": "-530.3301"
        },
        {
          "en": "-707.1068",
          "zh": "-707.1068"
        },
        {
          "en": "-883.8835",
          "zh": "-883.8835"
        },
        {
          "en": "-353.5534",
          "zh": "-353.5534"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "De Moivre: z^3=10^3[cos(3π/4)+i sin(3π/4)]. The requested value is -707.1068.",
        "zh": "由棣莫弗定理，模乘方、辐角乘指数；所求为 -707.1068。"
      }
    },
    {
      "id": "c23-t01-q08",
      "question": {
        "en": "z=10(cos(π/5)+i sin(π/5)). Find the imaginary part of z^4. (Choose the closest value.)",
        "zh": "z=10(cos(π/5)+i sin(π/5))，求 z^4 的虚部。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "7347.3157",
          "zh": "7347.3157"
        },
        {
          "en": "5877.8525",
          "zh": "5877.8525"
        },
        {
          "en": "4408.3894",
          "zh": "4408.3894"
        },
        {
          "en": "8816.7788",
          "zh": "8816.7788"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "De Moivre: z^4=10^4[cos(4π/5)+i sin(4π/5)]. The requested value is 5877.8525.",
        "zh": "由棣莫弗定理，模乘方、辐角乘指数；所求为 5877.8525。"
      }
    },
    {
      "id": "c23-t01-q09",
      "question": {
        "en": "z=11(cos(π/3)+i sin(π/3)). Find the modulus of z^2.",
        "zh": "z=11(cos(π/3)+i sin(π/3))，求 z^2 的模。"
      },
      "options": [
        {
          "en": "181.5",
          "zh": "181.5"
        },
        {
          "en": "90.75",
          "zh": "90.75"
        },
        {
          "en": "151.25",
          "zh": "151.25"
        },
        {
          "en": "121",
          "zh": "121"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "De Moivre: z^2=11^2[cos(2π/3)+i sin(2π/3)]. The requested value is 121.",
        "zh": "由棣莫弗定理，模乘方、辐角乘指数；所求为 121。"
      }
    },
    {
      "id": "c23-t01-q10",
      "question": {
        "en": "z=11(cos(π/4)+i sin(π/4)). Find the real part of z^3. (Choose the closest value.)",
        "zh": "z=11(cos(π/4)+i sin(π/4))，求 z^3 的实部。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-470.5796",
          "zh": "-470.5796"
        },
        {
          "en": "-705.8693",
          "zh": "-705.8693"
        },
        {
          "en": "-1176.4489",
          "zh": "-1176.4489"
        },
        {
          "en": "-941.1591",
          "zh": "-941.1591"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "De Moivre: z^3=11^3[cos(3π/4)+i sin(3π/4)]. The requested value is -941.1591.",
        "zh": "由棣莫弗定理，模乘方、辐角乘指数；所求为 -941.1591。"
      }
    },
    {
      "id": "c23-t01-q11",
      "question": {
        "en": "z=11(cos(π/5)+i sin(π/5)). Find the imaginary part of z^4. (Choose the closest value.)",
        "zh": "z=11(cos(π/5)+i sin(π/5))，求 z^4 的虚部。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "8605.7639",
          "zh": "8605.7639"
        },
        {
          "en": "12908.6458",
          "zh": "12908.6458"
        },
        {
          "en": "6454.3229",
          "zh": "6454.3229"
        },
        {
          "en": "10757.2048",
          "zh": "10757.2048"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "De Moivre: z^4=11^4[cos(4π/5)+i sin(4π/5)]. The requested value is 8605.7639.",
        "zh": "由棣莫弗定理，模乘方、辐角乘指数；所求为 8605.7639。"
      }
    },
    {
      "id": "c23-t01-q12",
      "question": {
        "en": "z=12(cos(π/3)+i sin(π/3)). Find the modulus of z^2.",
        "zh": "z=12(cos(π/3)+i sin(π/3))，求 z^2 的模。"
      },
      "options": [
        {
          "en": "108",
          "zh": "108"
        },
        {
          "en": "216",
          "zh": "216"
        },
        {
          "en": "180",
          "zh": "180"
        },
        {
          "en": "144",
          "zh": "144"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "De Moivre: z^2=12^2[cos(2π/3)+i sin(2π/3)]. The requested value is 144.",
        "zh": "由棣莫弗定理，模乘方、辐角乘指数；所求为 144。"
      }
    },
    {
      "id": "c23-t01-q13",
      "question": {
        "en": "z=12(cos(π/4)+i sin(π/4)). Find the real part of z^3. (Choose the closest value.)",
        "zh": "z=12(cos(π/4)+i sin(π/4))，求 z^3 的实部。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-1527.3506",
          "zh": "-1527.3506"
        },
        {
          "en": "-1221.8805",
          "zh": "-1221.8805"
        },
        {
          "en": "-916.4104",
          "zh": "-916.4104"
        },
        {
          "en": "-610.9403",
          "zh": "-610.9403"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "De Moivre: z^3=12^3[cos(3π/4)+i sin(3π/4)]. The requested value is -1221.8805.",
        "zh": "由棣莫弗定理，模乘方、辐角乘指数；所求为 -1221.8805。"
      }
    },
    {
      "id": "c23-t01-q14",
      "question": {
        "en": "z=12(cos(π/5)+i sin(π/5)). Find the imaginary part of z^4. (Choose the closest value.)",
        "zh": "z=12(cos(π/5)+i sin(π/5))，求 z^4 的虚部。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "15235.3937",
          "zh": "15235.3937"
        },
        {
          "en": "9141.2362",
          "zh": "9141.2362"
        },
        {
          "en": "12188.315",
          "zh": "12188.315"
        },
        {
          "en": "18282.4725",
          "zh": "18282.4725"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "De Moivre: z^4=12^4[cos(4π/5)+i sin(4π/5)]. The requested value is 12188.315.",
        "zh": "由棣莫弗定理，模乘方、辐角乘指数；所求为 12188.315。"
      }
    },
    {
      "id": "c23-t01-q15",
      "question": {
        "en": "z=13(cos(π/3)+i sin(π/3)). Find the modulus of z^2.",
        "zh": "z=13(cos(π/3)+i sin(π/3))，求 z^2 的模。"
      },
      "options": [
        {
          "en": "126.75",
          "zh": "126.75"
        },
        {
          "en": "211.25",
          "zh": "211.25"
        },
        {
          "en": "253.5",
          "zh": "253.5"
        },
        {
          "en": "169",
          "zh": "169"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "De Moivre: z^2=13^2[cos(2π/3)+i sin(2π/3)]. The requested value is 169.",
        "zh": "由棣莫弗定理，模乘方、辐角乘指数；所求为 169。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. de Moivre’s theorem",
        "zh": "1. 棣莫弗定理"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>z=15(cos(π/3)+i sin(π/3)). Find the modulus of z^2.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>z=15(cos(π/3)+i sin(π/3))，求 z^2 的模。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>De Moivre: z^2=15^2[cos(2π/3)+i sin(2π/3)]. The requested value is 225.</p><p><b>Answer: 225</b></p>",
        "zh": "<p>由棣莫弗定理，模乘方、辐角乘指数；所求为 225。</p><p><b>答案：225</b></p>"
      }
    },
    {
      "title": {
        "en": "2. de Moivre’s theorem",
        "zh": "2. 棣莫弗定理"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>z=15(cos(π/4)+i sin(π/4)). Find the real part of z^3.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>z=15(cos(π/4)+i sin(π/4))，求 z^3 的实部。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>De Moivre: z^3=15^3[cos(3π/4)+i sin(3π/4)]. The requested value is -2386.4854.</p><p><b>Answer: -2386.4854</b></p>",
        "zh": "<p>由棣莫弗定理，模乘方、辐角乘指数；所求为 -2386.4854。</p><p><b>答案：-2386.4854</b></p>"
      }
    },
    {
      "title": {
        "en": "3. de Moivre’s theorem",
        "zh": "3. 棣莫弗定理"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>z=15(cos(π/5)+i sin(π/5)). Find the imaginary part of z^4.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>z=15(cos(π/5)+i sin(π/5))，求 z^4 的虚部。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>De Moivre: z^4=15^4[cos(4π/5)+i sin(4π/5)]. The requested value is 29756.6284.</p><p><b>Answer: 29756.6284</b></p>",
        "zh": "<p>由棣莫弗定理，模乘方、辐角乘指数；所求为 29756.6284。</p><p><b>答案：29756.6284</b></p>"
      }
    },
    {
      "title": {
        "en": "4. de Moivre’s theorem",
        "zh": "4. 棣莫弗定理"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>z=16(cos(π/3)+i sin(π/3)). Find the modulus of z^2.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>z=16(cos(π/3)+i sin(π/3))，求 z^2 的模。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>De Moivre: z^2=16^2[cos(2π/3)+i sin(2π/3)]. The requested value is 256.</p><p><b>Answer: 256</b></p>",
        "zh": "<p>由棣莫弗定理，模乘方、辐角乘指数；所求为 256。</p><p><b>答案：256</b></p>"
      }
    },
    {
      "title": {
        "en": "5. de Moivre’s theorem",
        "zh": "5. 棣莫弗定理"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>z=16(cos(π/4)+i sin(π/4)). Find the real part of z^3.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>z=16(cos(π/4)+i sin(π/4))，求 z^3 的实部。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>De Moivre: z^3=16^3[cos(3π/4)+i sin(3π/4)]. The requested value is -2896.3094.</p><p><b>Answer: -2896.3094</b></p>",
        "zh": "<p>由棣莫弗定理，模乘方、辐角乘指数；所求为 -2896.3094。</p><p><b>答案：-2896.3094</b></p>"
      }
    }
  ],
  "references": []
};
