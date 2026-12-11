window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c21-t03"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c04-t01); NOT this FP2 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c04-t01）视频，并非本节 FP2 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Hyperbolic and inverse functions · Explore 1",
        "zh": "双曲函数与反函数的微分 · 探究 1"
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
        "en": "Hyperbolic and inverse functions · Explore 2",
        "zh": "双曲函数与反函数的微分 · 探究 2"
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
    "en": "<h2>Hyperbolic and inverse functions</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Hyperbolic and inverse functions</li></ul><h3>02 · Core concepts and derivation</h3><h4>21.3 Hyperbolic and inverse functions</h4><p>Differentiate exponential definitions to obtain hyperbolic derivatives. Differentiate y=f⁻¹(x) implicitly to obtain the inverse derivatives, choosing the correct branch and domain.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\((\\sinh x)\\prime=\\cosh x,\\quad (\\tanh x)\\prime=\\operatorname{sech}^2x,\\quad(\\operatorname{arsinh}x)\\prime=(1+x^2)^{-1/2},\\quad(\\operatorname{arcosh}x)\\prime=(x^2-1)^{-1/2},\\quad(\\operatorname{artanh}x)\\prime=(1-x^2)^{-1}\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>For y=sinh(3x), evaluate dy/dx at x=0.2.</p><p>Chain rule gives y′=3 cosh(3x). At x=0.2, y′≈3.5564.</p><p><b>Answer: 3.5564</b></p><h4>Example 2</h4><p>For y=arsinh(3x), evaluate dy/dx at x=0.2.</p><p>Chain rule gives y′=3/√(1+(3x)²). At x=0.2, y′≈2.5725.</p><p><b>Answer: 2.5725</b></p><h4>Example 3</h4><p>For y=arctan(3x), evaluate dy/dx at x=0.2.</p><p>Chain rule gives y′=3/(1+(3x)²). At x=0.2, y′≈2.2059.</p><p><b>Answer: 2.2059</b></p><h4>Example 4</h4><p>For y=sinh(4x), evaluate dy/dx at x=0.3.</p><p>Chain rule gives y′=4 cosh(4x). At x=0.3, y′≈7.2426.</p><p><b>Answer: 7.2426</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>For arcosh the derivative formula requires x&gt;1. Apply the chain rule to scaled arguments.</li></ul><h3>05 · Independent practice</h3><p>Identify domains and assumptions, choose the appropriate mathematical method, and verify the result by substitution or an independent calculation. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>双曲函数与反函数的微分</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：双曲函数与反函数的微分</li></ul><h3>02 · 核心知识与推导思路</h3><h4>21.3 双曲函数与反函数的微分</h4><p>通过指数定义求双曲函数导数；对 y=f⁻¹(x) 隐式求导得到反函数导数，注意定义域及分支。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\((\\sinh x)\\prime=\\cosh x,\\quad (\\tanh x)\\prime=\\operatorname{sech}^2x,\\quad(\\operatorname{arsinh}x)\\prime=(1+x^2)^{-1/2},\\quad(\\operatorname{arcosh}x)\\prime=(x^2-1)^{-1/2},\\quad(\\operatorname{artanh}x)\\prime=(1-x^2)^{-1}\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>y=sinh(3x)，求 x=0.2 时的导数。</p><p>链式法则得 y′=3 cosh(3x)，代入得 3.5564。</p><p><b>答案: 3.5564</b></p><h4>例题 2</h4><p>y=arsinh(3x)，求 x=0.2 时的导数。</p><p>链式法则得 y′=3/√(1+(3x)²)，代入得 2.5725。</p><p><b>答案: 2.5725</b></p><h4>例题 3</h4><p>y=arctan(3x)，求 x=0.2 时的导数。</p><p>链式法则得 y′=3/(1+(3x)²)，代入得 2.2059。</p><p><b>答案: 2.2059</b></p><h4>例题 4</h4><p>y=sinh(4x)，求 x=0.3 时的导数。</p><p>链式法则得 y′=4 cosh(4x)，代入得 7.2426。</p><p><b>答案: 7.2426</b></p><h3>04 · 易错点与建模假设</h3><ul><li>arcosh 导数公式要求 x&gt;1；复合函数需链式法则。</li></ul><h3>05 · 自主练习</h3><p>明确数学定义域及条件，选择适当方法，通过代入或独立计算检验结果。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c21-t03-q01",
      "question": {
        "en": "For y=arsinh(8x), evaluate dy/dx at x=0.7. (Choose the closest value.)",
        "zh": "y=arsinh(8x)，求 x=0.7 时的导数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1.4063",
          "zh": "1.4063"
        },
        {
          "en": "2.1095",
          "zh": "2.1095"
        },
        {
          "en": "1.7579",
          "zh": "1.7579"
        },
        {
          "en": "1.0547",
          "zh": "1.0547"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Chain rule gives y′=8/√(1+(8x)²). At x=0.7, y′≈1.4063.",
        "zh": "链式法则得 y′=8/√(1+(8x)²)，代入得 1.4063。"
      }
    },
    {
      "id": "c21-t03-q02",
      "question": {
        "en": "For y=arctan(8x), evaluate dy/dx at x=0.7. (Choose the closest value.)",
        "zh": "y=arctan(8x)，求 x=0.7 时的导数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.4972",
          "zh": "0.4972"
        },
        {
          "en": "-0.0028",
          "zh": "-0.0028"
        },
        {
          "en": "0.7472",
          "zh": "0.7472"
        },
        {
          "en": "0.2472",
          "zh": "0.2472"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Chain rule gives y′=8/(1+(8x)²). At x=0.7, y′≈0.2472.",
        "zh": "链式法则得 y′=8/(1+(8x)²)，代入得 0.2472。"
      }
    },
    {
      "id": "c21-t03-q03",
      "question": {
        "en": "For y=sinh(9x), evaluate dy/dx at x=0.8. (Choose the closest value.)",
        "zh": "y=sinh(9x)，求 x=0.8 时的导数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "4520.5813",
          "zh": "4520.5813"
        },
        {
          "en": "6027.4418",
          "zh": "6027.4418"
        },
        {
          "en": "9041.1627",
          "zh": "9041.1627"
        },
        {
          "en": "7534.3022",
          "zh": "7534.3022"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Chain rule gives y′=9 cosh(9x). At x=0.8, y′≈6027.4418.",
        "zh": "链式法则得 y′=9 cosh(9x)，代入得 6027.4418。"
      }
    },
    {
      "id": "c21-t03-q04",
      "question": {
        "en": "For y=arsinh(9x), evaluate dy/dx at x=0.8. (Choose the closest value.)",
        "zh": "y=arsinh(9x)，求 x=0.8 时的导数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1.5476",
          "zh": "1.5476"
        },
        {
          "en": "0.9286",
          "zh": "0.9286"
        },
        {
          "en": "1.8572",
          "zh": "1.8572"
        },
        {
          "en": "1.2381",
          "zh": "1.2381"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Chain rule gives y′=9/√(1+(9x)²). At x=0.8, y′≈1.2381.",
        "zh": "链式法则得 y′=9/√(1+(9x)²)，代入得 1.2381。"
      }
    },
    {
      "id": "c21-t03-q05",
      "question": {
        "en": "For y=arctan(9x), evaluate dy/dx at x=0.8. (Choose the closest value.)",
        "zh": "y=arctan(9x)，求 x=0.8 时的导数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.1703",
          "zh": "0.1703"
        },
        {
          "en": "0.4203",
          "zh": "0.4203"
        },
        {
          "en": "-0.0797",
          "zh": "-0.0797"
        },
        {
          "en": "0.6703",
          "zh": "0.6703"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Chain rule gives y′=9/(1+(9x)²). At x=0.8, y′≈0.1703.",
        "zh": "链式法则得 y′=9/(1+(9x)²)，代入得 0.1703。"
      }
    },
    {
      "id": "c21-t03-q06",
      "question": {
        "en": "For y=sinh(10x), evaluate dy/dx at x=0.9. (Choose the closest value.)",
        "zh": "y=sinh(10x)，求 x=0.9 时的导数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "40515.4203",
          "zh": "40515.4203"
        },
        {
          "en": "50644.2753",
          "zh": "50644.2753"
        },
        {
          "en": "60773.1304",
          "zh": "60773.1304"
        },
        {
          "en": "30386.5652",
          "zh": "30386.5652"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Chain rule gives y′=10 cosh(10x). At x=0.9, y′≈40515.4203.",
        "zh": "链式法则得 y′=10 cosh(10x)，代入得 40515.4203。"
      }
    },
    {
      "id": "c21-t03-q07",
      "question": {
        "en": "For y=arsinh(10x), evaluate dy/dx at x=0.9. (Choose the closest value.)",
        "zh": "y=arsinh(10x)，求 x=0.9 时的导数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1.1043",
          "zh": "1.1043"
        },
        {
          "en": "1.3804",
          "zh": "1.3804"
        },
        {
          "en": "0.8282",
          "zh": "0.8282"
        },
        {
          "en": "1.6565",
          "zh": "1.6565"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Chain rule gives y′=10/√(1+(10x)²). At x=0.9, y′≈1.1043.",
        "zh": "链式法则得 y′=10/√(1+(10x)²)，代入得 1.1043。"
      }
    },
    {
      "id": "c21-t03-q08",
      "question": {
        "en": "For y=arctan(10x), evaluate dy/dx at x=0.9. (Choose the closest value.)",
        "zh": "y=arctan(10x)，求 x=0.9 时的导数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.622",
          "zh": "0.622"
        },
        {
          "en": "-0.128",
          "zh": "-0.128"
        },
        {
          "en": "0.372",
          "zh": "0.372"
        },
        {
          "en": "0.122",
          "zh": "0.122"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Chain rule gives y′=10/(1+(10x)²). At x=0.9, y′≈0.122.",
        "zh": "链式法则得 y′=10/(1+(10x)²)，代入得 0.122。"
      }
    },
    {
      "id": "c21-t03-q09",
      "question": {
        "en": "For y=sinh(11x), evaluate dy/dx at x=1. (Choose the closest value.)",
        "zh": "y=sinh(11x)，求 x=1 时的导数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "329307.7795",
          "zh": "329307.7795"
        },
        {
          "en": "246980.8346",
          "zh": "246980.8346"
        },
        {
          "en": "493961.6693",
          "zh": "493961.6693"
        },
        {
          "en": "411634.7244",
          "zh": "411634.7244"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Chain rule gives y′=11 cosh(11x). At x=1, y′≈329307.7795.",
        "zh": "链式法则得 y′=11 cosh(11x)，代入得 329307.7795。"
      }
    },
    {
      "id": "c21-t03-q10",
      "question": {
        "en": "For y=arsinh(11x), evaluate dy/dx at x=1. (Choose the closest value.)",
        "zh": "y=arsinh(11x)，求 x=1 时的导数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.7459",
          "zh": "0.7459"
        },
        {
          "en": "0.9959",
          "zh": "0.9959"
        },
        {
          "en": "1.2459",
          "zh": "1.2459"
        },
        {
          "en": "1.4959",
          "zh": "1.4959"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Chain rule gives y′=11/√(1+(11x)²). At x=1, y′≈0.9959.",
        "zh": "链式法则得 y′=11/√(1+(11x)²)，代入得 0.9959。"
      }
    },
    {
      "id": "c21-t03-q11",
      "question": {
        "en": "For y=arctan(11x), evaluate dy/dx at x=1. (Choose the closest value.)",
        "zh": "y=arctan(11x)，求 x=1 时的导数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-0.1598",
          "zh": "-0.1598"
        },
        {
          "en": "0.3402",
          "zh": "0.3402"
        },
        {
          "en": "0.0902",
          "zh": "0.0902"
        },
        {
          "en": "0.5902",
          "zh": "0.5902"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Chain rule gives y′=11/(1+(11x)²). At x=1, y′≈0.0902.",
        "zh": "链式法则得 y′=11/(1+(11x)²)，代入得 0.0902。"
      }
    },
    {
      "id": "c21-t03-q12",
      "question": {
        "en": "For y=sinh(12x), evaluate dy/dx at x=1.1. (Choose the closest value.)",
        "zh": "y=sinh(12x)，求 x=1.1 时的导数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "2431642.2176",
          "zh": "2431642.2176"
        },
        {
          "en": "3242189.6235",
          "zh": "3242189.6235"
        },
        {
          "en": "4052737.0294",
          "zh": "4052737.0294"
        },
        {
          "en": "4863284.4352",
          "zh": "4863284.4352"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Chain rule gives y′=12 cosh(12x). At x=1.1, y′≈3242189.6235.",
        "zh": "链式法则得 y′=12 cosh(12x)，代入得 3242189.6235。"
      }
    },
    {
      "id": "c21-t03-q13",
      "question": {
        "en": "For y=arsinh(12x), evaluate dy/dx at x=1.1. (Choose the closest value.)",
        "zh": "y=arsinh(12x)，求 x=1.1 时的导数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.9065",
          "zh": "0.9065"
        },
        {
          "en": "1.1565",
          "zh": "1.1565"
        },
        {
          "en": "0.6565",
          "zh": "0.6565"
        },
        {
          "en": "1.4065",
          "zh": "1.4065"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Chain rule gives y′=12/√(1+(12x)²). At x=1.1, y′≈0.9065.",
        "zh": "链式法则得 y′=12/√(1+(12x)²)，代入得 0.9065。"
      }
    },
    {
      "id": "c21-t03-q14",
      "question": {
        "en": "For y=arctan(12x), evaluate dy/dx at x=1.1. (Choose the closest value.)",
        "zh": "y=arctan(12x)，求 x=1.1 时的导数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.3185",
          "zh": "0.3185"
        },
        {
          "en": "0.5685",
          "zh": "0.5685"
        },
        {
          "en": "0.0685",
          "zh": "0.0685"
        },
        {
          "en": "-0.1815",
          "zh": "-0.1815"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Chain rule gives y′=12/(1+(12x)²). At x=1.1, y′≈0.0685.",
        "zh": "链式法则得 y′=12/(1+(12x)²)，代入得 0.0685。"
      }
    },
    {
      "id": "c21-t03-q15",
      "question": {
        "en": "For y=sinh(13x), evaluate dy/dx at x=1.2. (Choose the closest value.)",
        "zh": "y=sinh(13x)，求 x=1.2 时的导数。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "38717497.0857",
          "zh": "38717497.0857"
        },
        {
          "en": "29038122.8143",
          "zh": "29038122.8143"
        },
        {
          "en": "58076245.6286",
          "zh": "58076245.6286"
        },
        {
          "en": "48396871.3571",
          "zh": "48396871.3571"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Chain rule gives y′=13 cosh(13x). At x=1.2, y′≈38717497.0857.",
        "zh": "链式法则得 y′=13 cosh(13x)，代入得 38717497.0857。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Hyperbolic and inverse functions",
        "zh": "1. 双曲函数与反函数的微分"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For y=sinh(15x), evaluate dy/dx at x=1.4.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>y=sinh(15x)，求 x=1.4 时的导数。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Chain rule gives y′=15 cosh(15x). At x=1.4, y′≈9891118008.6241.</p><p><b>Answer: 9891118008.6241</b></p>",
        "zh": "<p>链式法则得 y′=15 cosh(15x)，代入得 9891118008.6241。</p><p><b>答案：9891118008.6241</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Hyperbolic and inverse functions",
        "zh": "2. 双曲函数与反函数的微分"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For y=arsinh(15x), evaluate dy/dx at x=1.4.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>y=arsinh(15x)，求 x=1.4 时的导数。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Chain rule gives y′=15/√(1+(15x)²). At x=1.4, y′≈0.7135.</p><p><b>Answer: 0.7135</b></p>",
        "zh": "<p>链式法则得 y′=15/√(1+(15x)²)，代入得 0.7135。</p><p><b>答案：0.7135</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Hyperbolic and inverse functions",
        "zh": "3. 双曲函数与反函数的微分"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For y=arctan(15x), evaluate dy/dx at x=1.4.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>y=arctan(15x)，求 x=1.4 时的导数。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Chain rule gives y′=15/(1+(15x)²). At x=1.4, y′≈0.0339.</p><p><b>Answer: 0.0339</b></p>",
        "zh": "<p>链式法则得 y′=15/(1+(15x)²)，代入得 0.0339。</p><p><b>答案：0.0339</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Hyperbolic and inverse functions",
        "zh": "4. 双曲函数与反函数的微分"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For y=sinh(16x), evaluate dy/dx at x=1.5.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>y=sinh(16x)，求 x=1.5 时的导数。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Chain rule gives y′=16 cosh(16x). At x=1.5, y′≈211912977038.7478.</p><p><b>Answer: 211912977038.7478</b></p>",
        "zh": "<p>链式法则得 y′=16 cosh(16x)，代入得 211912977038.7478。</p><p><b>答案：211912977038.7478</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Hyperbolic and inverse functions",
        "zh": "5. 双曲函数与反函数的微分"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For y=arsinh(16x), evaluate dy/dx at x=1.5.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>y=arsinh(16x)，求 x=1.5 时的导数。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Chain rule gives y′=16/√(1+(16x)²). At x=1.5, y′≈0.6661.</p><p><b>Answer: 0.6661</b></p>",
        "zh": "<p>链式法则得 y′=16/√(1+(16x)²)，代入得 0.6661。</p><p><b>答案：0.6661</b></p>"
      }
    }
  ],
  "references": []
};
