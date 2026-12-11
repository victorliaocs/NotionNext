window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c24-t01"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c07-t02); NOT this FP2 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c07-t02）视频，并非本节 FP2 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "First order differential equations · Explore 1",
        "zh": "一阶微分方程 · 探究 1"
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
        "en": "First order differential equations · Explore 2",
        "zh": "一阶微分方程 · 探究 2"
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
    "en": "<h2>First order differential equations</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving First order differential equations</li></ul><h3>02 · Core concepts and derivation</h3><h4>24.1 First order differential equations</h4><p>Separate variables if y′=g(x)h(y), retaining constant solutions lost by division. For linear y′+P(x)y=Q(x), multiply by integrating factor μ=e^(∫P dx) so the left side becomes (μy)′. Apply initial conditions after integration.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\mu=e^{\\int P(x)\\,dx},\\quad y=\\mu^{-1}\\left(\\int\\mu Q\\,dx+C\\right)\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Solve y′=−3y, y(0)=4; find y(0.2).</p><p>Separate: ln|y|=−3x+C. y=4e^(−3x). Substitute x: 2.1952.</p><p><b>Answer: 2.1952</b></p><h4>Example 2</h4><p>Solve y′=3x, y(0)=4; find y(0.2).</p><p>Integrate: y=3x²/2+4. Substitute x: 4.06.</p><p><b>Answer: 4.06</b></p><h4>Example 3</h4><p>Solve y′+3y=3, y(0)=4; find y(0.2).</p><p>Integrating factor e^(3x): y=1+(4−1)e^(−3x). Substitute x: 2.6464.</p><p><b>Answer: 2.6464</b></p><h4>Example 4</h4><p>Solve y′=−4y, y(0)=5; find y(0.3).</p><p>Separate: ln|y|=−4x+C. y=5e^(−4x). Substitute x: 1.506.</p><p><b>Answer: 1.506</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>Do not lose equilibrium solutions by dividing by a factor that may vanish.</li></ul><h3>05 · Independent practice</h3><p>Identify domains and assumptions, choose the appropriate mathematical method, and verify the result by substitution or an independent calculation. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>一阶微分方程</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：一阶微分方程</li></ul><h3>02 · 核心知识与推导思路</h3><h4>24.1 一阶微分方程</h4><p>若 y′=g(x)h(y)，可分离变量，并保留因除法丢失的常值解。线性方程 y′+P(x)y=Q(x) 乘积分因子 μ=e^(∫P dx)，左侧成为 (μy)′；积分后使用初始条件。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\mu=e^{\\int P(x)\\,dx},\\quad y=\\mu^{-1}\\left(\\int\\mu Q\\,dx+C\\right)\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>解 y′=−3y, y(0)=4，求 y(0.2)。</p><p>分离变量得 ln|y|=−3x+C，代入初值后 y=4e^(−3x)。代入得 2.1952。</p><p><b>答案: 2.1952</b></p><h4>例题 2</h4><p>解 y′=3x, y(0)=4，求 y(0.2)。</p><p>直接积分得 y=3x²/2+4。代入得 4.06。</p><p><b>答案: 4.06</b></p><h4>例题 3</h4><p>解 y′+3y=3, y(0)=4，求 y(0.2)。</p><p>积分因子 e^(3x)，得 y=1+(4−1)e^(−3x)。代入得 2.6464。</p><p><b>答案: 2.6464</b></p><h4>例题 4</h4><p>解 y′=−4y, y(0)=5，求 y(0.3)。</p><p>分离变量得 ln|y|=−4x+C，代入初值后 y=5e^(−4x)。代入得 1.506。</p><p><b>答案: 1.506</b></p><h3>04 · 易错点与建模假设</h3><ul><li>除以可能为零的因子时勿遗漏平衡解。</li></ul><h3>05 · 自主练习</h3><p>明确数学定义域及条件，选择适当方法，通过代入或独立计算检验结果。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c24-t01-q01",
      "question": {
        "en": "Solve y′=8x, y(0)=9; find y(0.7).",
        "zh": "解 y′=8x, y(0)=9，求 y(0.7)。"
      },
      "options": [
        {
          "en": "16.44",
          "zh": "16.44"
        },
        {
          "en": "8.22",
          "zh": "8.22"
        },
        {
          "en": "10.96",
          "zh": "10.96"
        },
        {
          "en": "13.7",
          "zh": "13.7"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Integrate: y=8x²/2+9. Substitute x: 10.96.",
        "zh": "直接积分得 y=8x²/2+9。代入得 10.96。"
      }
    },
    {
      "id": "c24-t01-q02",
      "question": {
        "en": "Solve y′+8y=8, y(0)=9; find y(0.7). (Choose the closest value.)",
        "zh": "解 y′+8y=8, y(0)=9，求 y(0.7)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.7722",
          "zh": "0.7722"
        },
        {
          "en": "1.5444",
          "zh": "1.5444"
        },
        {
          "en": "1.0296",
          "zh": "1.0296"
        },
        {
          "en": "1.287",
          "zh": "1.287"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Integrating factor e^(8x): y=1+(9−1)e^(−8x). Substitute x: 1.0296.",
        "zh": "积分因子 e^(8x)，得 y=1+(9−1)e^(−8x)。代入得 1.0296。"
      }
    },
    {
      "id": "c24-t01-q03",
      "question": {
        "en": "Solve y′=−9y, y(0)=10; find y(0.8). (Choose the closest value.)",
        "zh": "解 y′=−9y, y(0)=10，求 y(0.8)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.2575",
          "zh": "0.2575"
        },
        {
          "en": "0.5075",
          "zh": "0.5075"
        },
        {
          "en": "0.0075",
          "zh": "0.0075"
        },
        {
          "en": "-0.2425",
          "zh": "-0.2425"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Separate: ln|y|=−9x+C. y=10e^(−9x). Substitute x: 0.0075.",
        "zh": "分离变量得 ln|y|=−9x+C，代入初值后 y=10e^(−9x)。代入得 0.0075。"
      }
    },
    {
      "id": "c24-t01-q04",
      "question": {
        "en": "Solve y′=9x, y(0)=10; find y(0.8).",
        "zh": "解 y′=9x, y(0)=10，求 y(0.8)。"
      },
      "options": [
        {
          "en": "9.66",
          "zh": "9.66"
        },
        {
          "en": "16.1",
          "zh": "16.1"
        },
        {
          "en": "19.32",
          "zh": "19.32"
        },
        {
          "en": "12.88",
          "zh": "12.88"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Integrate: y=9x²/2+10. Substitute x: 12.88.",
        "zh": "直接积分得 y=9x²/2+10。代入得 12.88。"
      }
    },
    {
      "id": "c24-t01-q05",
      "question": {
        "en": "Solve y′+9y=9, y(0)=10; find y(0.8). (Choose the closest value.)",
        "zh": "解 y′+9y=9, y(0)=10，求 y(0.8)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1.0067",
          "zh": "1.0067"
        },
        {
          "en": "1.2584",
          "zh": "1.2584"
        },
        {
          "en": "0.755",
          "zh": "0.755"
        },
        {
          "en": "1.5101",
          "zh": "1.5101"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Integrating factor e^(9x): y=1+(10−1)e^(−9x). Substitute x: 1.0067.",
        "zh": "积分因子 e^(9x)，得 y=1+(10−1)e^(−9x)。代入得 1.0067。"
      }
    },
    {
      "id": "c24-t01-q06",
      "question": {
        "en": "Solve y′=−10y, y(0)=11; find y(0.9). (Choose the closest value.)",
        "zh": "解 y′=−10y, y(0)=11，求 y(0.9)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.5014",
          "zh": "0.5014"
        },
        {
          "en": "-0.2486",
          "zh": "-0.2486"
        },
        {
          "en": "0.2514",
          "zh": "0.2514"
        },
        {
          "en": "0.0014",
          "zh": "0.0014"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Separate: ln|y|=−10x+C. y=11e^(−10x). Substitute x: 0.0014.",
        "zh": "分离变量得 ln|y|=−10x+C，代入初值后 y=11e^(−10x)。代入得 0.0014。"
      }
    },
    {
      "id": "c24-t01-q07",
      "question": {
        "en": "Solve y′=10x, y(0)=11; find y(0.9).",
        "zh": "解 y′=10x, y(0)=11，求 y(0.9)。"
      },
      "options": [
        {
          "en": "18.8125",
          "zh": "18.8125"
        },
        {
          "en": "22.575",
          "zh": "22.575"
        },
        {
          "en": "15.05",
          "zh": "15.05"
        },
        {
          "en": "11.2875",
          "zh": "11.2875"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Integrate: y=10x²/2+11. Substitute x: 15.05.",
        "zh": "直接积分得 y=10x²/2+11。代入得 15.05。"
      }
    },
    {
      "id": "c24-t01-q08",
      "question": {
        "en": "Solve y′+10y=10, y(0)=11; find y(0.9). (Choose the closest value.)",
        "zh": "解 y′+10y=10, y(0)=11，求 y(0.9)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1.2515",
          "zh": "1.2515"
        },
        {
          "en": "1.5019",
          "zh": "1.5019"
        },
        {
          "en": "1.0012",
          "zh": "1.0012"
        },
        {
          "en": "0.7509",
          "zh": "0.7509"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Integrating factor e^(10x): y=1+(11−1)e^(−10x). Substitute x: 1.0012.",
        "zh": "积分因子 e^(10x)，得 y=1+(11−1)e^(−10x)。代入得 1.0012。"
      }
    },
    {
      "id": "c24-t01-q09",
      "question": {
        "en": "Solve y′=−11y, y(0)=12; find y(1). (Choose the closest value.)",
        "zh": "解 y′=−11y, y(0)=12，求 y(1)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-0.2498",
          "zh": "-0.2498"
        },
        {
          "en": "0.0002",
          "zh": "0.0002"
        },
        {
          "en": "0.2502",
          "zh": "0.2502"
        },
        {
          "en": "0.5002",
          "zh": "0.5002"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Separate: ln|y|=−11x+C. y=12e^(−11x). Substitute x: 0.0002.",
        "zh": "分离变量得 ln|y|=−11x+C，代入初值后 y=12e^(−11x)。代入得 0.0002。"
      }
    },
    {
      "id": "c24-t01-q10",
      "question": {
        "en": "Solve y′=11x, y(0)=12; find y(1).",
        "zh": "解 y′=11x, y(0)=12，求 y(1)。"
      },
      "options": [
        {
          "en": "21.875",
          "zh": "21.875"
        },
        {
          "en": "17.5",
          "zh": "17.5"
        },
        {
          "en": "26.25",
          "zh": "26.25"
        },
        {
          "en": "13.125",
          "zh": "13.125"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Integrate: y=11x²/2+12. Substitute x: 17.5.",
        "zh": "直接积分得 y=11x²/2+12。代入得 17.5。"
      }
    },
    {
      "id": "c24-t01-q11",
      "question": {
        "en": "Solve y′+11y=11, y(0)=12; find y(1). (Choose the closest value.)",
        "zh": "解 y′+11y=11, y(0)=12，求 y(1)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1.0002",
          "zh": "1.0002"
        },
        {
          "en": "1.5003",
          "zh": "1.5003"
        },
        {
          "en": "0.7501",
          "zh": "0.7501"
        },
        {
          "en": "1.2502",
          "zh": "1.2502"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Integrating factor e^(11x): y=1+(12−1)e^(−11x). Substitute x: 1.0002.",
        "zh": "积分因子 e^(11x)，得 y=1+(12−1)e^(−11x)。代入得 1.0002。"
      }
    },
    {
      "id": "c24-t01-q12",
      "question": {
        "en": "Solve y′=−12y, y(0)=13; find y(1.1). (Choose the closest value.)",
        "zh": "解 y′=−12y, y(0)=13，求 y(1.1)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-0.25",
          "zh": "-0.25"
        },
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
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Separate: ln|y|=−12x+C. y=13e^(−12x). Substitute x: 0.",
        "zh": "分离变量得 ln|y|=−12x+C，代入初值后 y=13e^(−12x)。代入得 0。"
      }
    },
    {
      "id": "c24-t01-q13",
      "question": {
        "en": "Solve y′=12x, y(0)=13; find y(1.1).",
        "zh": "解 y′=12x, y(0)=13，求 y(1.1)。"
      },
      "options": [
        {
          "en": "15.195",
          "zh": "15.195"
        },
        {
          "en": "25.325",
          "zh": "25.325"
        },
        {
          "en": "30.39",
          "zh": "30.39"
        },
        {
          "en": "20.26",
          "zh": "20.26"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Integrate: y=12x²/2+13. Substitute x: 20.26.",
        "zh": "直接积分得 y=12x²/2+13。代入得 20.26。"
      }
    },
    {
      "id": "c24-t01-q14",
      "question": {
        "en": "Solve y′+12y=12, y(0)=13; find y(1.1). (Choose the closest value.)",
        "zh": "解 y′+12y=12, y(0)=13，求 y(1.1)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1",
          "zh": "1"
        },
        {
          "en": "1.5",
          "zh": "1.5"
        },
        {
          "en": "1.25",
          "zh": "1.25"
        },
        {
          "en": "0.75",
          "zh": "0.75"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Integrating factor e^(12x): y=1+(13−1)e^(−12x). Substitute x: 1.",
        "zh": "积分因子 e^(12x)，得 y=1+(13−1)e^(−12x)。代入得 1。"
      }
    },
    {
      "id": "c24-t01-q15",
      "question": {
        "en": "Solve y′=−13y, y(0)=14; find y(1.2). (Choose the closest value.)",
        "zh": "解 y′=−13y, y(0)=14，求 y(1.2)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0",
          "zh": "0"
        },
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
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Separate: ln|y|=−13x+C. y=14e^(−13x). Substitute x: 0.",
        "zh": "分离变量得 ln|y|=−13x+C，代入初值后 y=14e^(−13x)。代入得 0。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. First order differential equations",
        "zh": "1. 一阶微分方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Solve y′=−15y, y(0)=16; find y(1.4).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>解 y′=−15y, y(0)=16，求 y(1.4)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Separate: ln|y|=−15x+C. y=16e^(−15x). Substitute x: 0.</p><p><b>Answer: 0</b></p>",
        "zh": "<p>分离变量得 ln|y|=−15x+C，代入初值后 y=16e^(−15x)。代入得 0。</p><p><b>答案：0</b></p>"
      }
    },
    {
      "title": {
        "en": "2. First order differential equations",
        "zh": "2. 一阶微分方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Solve y′=15x, y(0)=16; find y(1.4).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>解 y′=15x, y(0)=16，求 y(1.4)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Integrate: y=15x²/2+16. Substitute x: 30.7.</p><p><b>Answer: 30.7</b></p>",
        "zh": "<p>直接积分得 y=15x²/2+16。代入得 30.7。</p><p><b>答案：30.7</b></p>"
      }
    },
    {
      "title": {
        "en": "3. First order differential equations",
        "zh": "3. 一阶微分方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Solve y′+15y=15, y(0)=16; find y(1.4).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>解 y′+15y=15, y(0)=16，求 y(1.4)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Integrating factor e^(15x): y=1+(16−1)e^(−15x). Substitute x: 1.</p><p><b>Answer: 1</b></p>",
        "zh": "<p>积分因子 e^(15x)，得 y=1+(16−1)e^(−15x)。代入得 1。</p><p><b>答案：1</b></p>"
      }
    },
    {
      "title": {
        "en": "4. First order differential equations",
        "zh": "4. 一阶微分方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Solve y′=−16y, y(0)=17; find y(1.5).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>解 y′=−16y, y(0)=17，求 y(1.5)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Separate: ln|y|=−16x+C. y=17e^(−16x). Substitute x: 0.</p><p><b>Answer: 0</b></p>",
        "zh": "<p>分离变量得 ln|y|=−16x+C，代入初值后 y=17e^(−16x)。代入得 0。</p><p><b>答案：0</b></p>"
      }
    },
    {
      "title": {
        "en": "5. First order differential equations",
        "zh": "5. 一阶微分方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Solve y′=16x, y(0)=17; find y(1.5).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>解 y′=16x, y(0)=17，求 y(1.5)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Integrate: y=16x²/2+17. Substitute x: 35.</p><p><b>Answer: 35</b></p>",
        "zh": "<p>直接积分得 y=16x²/2+17。代入得 35。</p><p><b>答案：35</b></p>"
      }
    }
  ],
  "references": []
};
