window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c24-t03"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c08-t01); NOT this FP2 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c08-t01）视频，并非本节 FP2 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Second order differential equations: The inhomogeneous case · Explore 1",
        "zh": "二阶非齐次微分方程 · 探究 1"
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
        "en": "Second order differential equations: The inhomogeneous case · Explore 2",
        "zh": "二阶非齐次微分方程 · 探究 2"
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
    "en": "<h2>Second order differential equations: The inhomogeneous case</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Second order differential equations: The inhomogeneous case</li></ul><h3>02 · Core concepts and derivation</h3><h4>24.3 Second order differential equations: The inhomogeneous case</h4><p>Solve the complementary homogeneous equation, then find one particular solution by matching coefficients or another suitable method. Add them. If the trial term duplicates a complementary term, multiply by x enough times to remove overlap.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(ay\\prime\\prime+by\\prime+cy=f(x),\\quad y=y_h+y_p\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>For y″+9y=36, use yₚ=C. Find C.</p><p>Substitute yₚ=C: 9C=36, so C=4.</p><p><b>Answer: 4</b></p><h4>Example 2</h4><p>For y″+9y=36x, use yₚ=Cx. Find C.</p><p>Substitute yₚ=Cx: 9Cx=36x, so C=4.</p><p><b>Answer: 4</b></p><h4>Example 3</h4><p>For y″−9y=24e^(3x), use yₚ=Cxe^(3x). Find C.</p><p>Resonant trial: yₚ″−9yₚ=2×3Ce^(3x), so C=4.</p><p><b>Answer: 4</b></p><h4>Example 4</h4><p>For y″+16y=80, use yₚ=C. Find C.</p><p>Substitute yₚ=C: 16C=80, so C=5.</p><p><b>Answer: 5</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>A particular solution alone does not satisfy arbitrary initial conditions.</li></ul><h3>05 · Independent practice</h3><p>Identify domains and assumptions, choose the appropriate mathematical method, and verify the result by substitution or an independent calculation. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>二阶非齐次微分方程</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：二阶非齐次微分方程</li></ul><h3>02 · 核心知识与推导思路</h3><h4>24.3 二阶非齐次微分方程</h4><p>先求对应齐次方程的互补解，再通过待定系数等方法求一个特解，两者相加。试探项与互补解重叠时，乘足够次 x 消除重复。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(ay\\prime\\prime+by\\prime+cy=f(x),\\quad y=y_h+y_p\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>对 y″+9y=36，取特解形式 yₚ=C，求 C。</p><p>将试探特解代入方程，比较系数得 C=4。</p><p><b>答案: 4</b></p><h4>例题 2</h4><p>对 y″+9y=36x，取特解形式 yₚ=Cx，求 C。</p><p>将试探特解代入方程，比较系数得 C=4。</p><p><b>答案: 4</b></p><h4>例题 3</h4><p>对 y″−9y=24e^(3x)，取特解形式 yₚ=Cxe^(3x)，求 C。</p><p>将试探特解代入方程，比较系数得 C=4。</p><p><b>答案: 4</b></p><h4>例题 4</h4><p>对 y″+16y=80，取特解形式 yₚ=C，求 C。</p><p>将试探特解代入方程，比较系数得 C=5。</p><p><b>答案: 5</b></p><h3>04 · 易错点与建模假设</h3><ul><li>仅特解通常不能满足任意初始条件。</li></ul><h3>05 · 自主练习</h3><p>明确数学定义域及条件，选择适当方法，通过代入或独立计算检验结果。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c24-t03-q01",
      "question": {
        "en": "For y″+64y=576x, use yₚ=Cx. Find C.",
        "zh": "对 y″+64y=576x，取特解形式 yₚ=Cx，求 C。"
      },
      "options": [
        {
          "en": "11.25",
          "zh": "11.25"
        },
        {
          "en": "6.75",
          "zh": "6.75"
        },
        {
          "en": "13.5",
          "zh": "13.5"
        },
        {
          "en": "9",
          "zh": "9"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Substitute yₚ=Cx: 64Cx=576x, so C=9.",
        "zh": "将试探特解代入方程，比较系数得 C=9。"
      }
    },
    {
      "id": "c24-t03-q02",
      "question": {
        "en": "For y″−64y=144e^(8x), use yₚ=Cxe^(8x). Find C.",
        "zh": "对 y″−64y=144e^(8x)，取特解形式 yₚ=Cxe^(8x)，求 C。"
      },
      "options": [
        {
          "en": "6.75",
          "zh": "6.75"
        },
        {
          "en": "9",
          "zh": "9"
        },
        {
          "en": "11.25",
          "zh": "11.25"
        },
        {
          "en": "13.5",
          "zh": "13.5"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Resonant trial: yₚ″−64yₚ=2×8Ce^(8x), so C=9.",
        "zh": "将试探特解代入方程，比较系数得 C=9。"
      }
    },
    {
      "id": "c24-t03-q03",
      "question": {
        "en": "For y″+81y=810, use yₚ=C. Find C.",
        "zh": "对 y″+81y=810，取特解形式 yₚ=C，求 C。"
      },
      "options": [
        {
          "en": "10",
          "zh": "10"
        },
        {
          "en": "12.5",
          "zh": "12.5"
        },
        {
          "en": "15",
          "zh": "15"
        },
        {
          "en": "7.5",
          "zh": "7.5"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Substitute yₚ=C: 81C=810, so C=10.",
        "zh": "将试探特解代入方程，比较系数得 C=10。"
      }
    },
    {
      "id": "c24-t03-q04",
      "question": {
        "en": "For y″+81y=810x, use yₚ=Cx. Find C.",
        "zh": "对 y″+81y=810x，取特解形式 yₚ=Cx，求 C。"
      },
      "options": [
        {
          "en": "12.5",
          "zh": "12.5"
        },
        {
          "en": "10",
          "zh": "10"
        },
        {
          "en": "15",
          "zh": "15"
        },
        {
          "en": "7.5",
          "zh": "7.5"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Substitute yₚ=Cx: 81Cx=810x, so C=10.",
        "zh": "将试探特解代入方程，比较系数得 C=10。"
      }
    },
    {
      "id": "c24-t03-q05",
      "question": {
        "en": "For y″−81y=180e^(9x), use yₚ=Cxe^(9x). Find C.",
        "zh": "对 y″−81y=180e^(9x)，取特解形式 yₚ=Cxe^(9x)，求 C。"
      },
      "options": [
        {
          "en": "7.5",
          "zh": "7.5"
        },
        {
          "en": "15",
          "zh": "15"
        },
        {
          "en": "12.5",
          "zh": "12.5"
        },
        {
          "en": "10",
          "zh": "10"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Resonant trial: yₚ″−81yₚ=2×9Ce^(9x), so C=10.",
        "zh": "将试探特解代入方程，比较系数得 C=10。"
      }
    },
    {
      "id": "c24-t03-q06",
      "question": {
        "en": "For y″+100y=1100, use yₚ=C. Find C.",
        "zh": "对 y″+100y=1100，取特解形式 yₚ=C，求 C。"
      },
      "options": [
        {
          "en": "16.5",
          "zh": "16.5"
        },
        {
          "en": "8.25",
          "zh": "8.25"
        },
        {
          "en": "13.75",
          "zh": "13.75"
        },
        {
          "en": "11",
          "zh": "11"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Substitute yₚ=C: 100C=1100, so C=11.",
        "zh": "将试探特解代入方程，比较系数得 C=11。"
      }
    },
    {
      "id": "c24-t03-q07",
      "question": {
        "en": "For y″+100y=1100x, use yₚ=Cx. Find C.",
        "zh": "对 y″+100y=1100x，取特解形式 yₚ=Cx，求 C。"
      },
      "options": [
        {
          "en": "13.75",
          "zh": "13.75"
        },
        {
          "en": "11",
          "zh": "11"
        },
        {
          "en": "16.5",
          "zh": "16.5"
        },
        {
          "en": "8.25",
          "zh": "8.25"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Substitute yₚ=Cx: 100Cx=1100x, so C=11.",
        "zh": "将试探特解代入方程，比较系数得 C=11。"
      }
    },
    {
      "id": "c24-t03-q08",
      "question": {
        "en": "For y″−100y=220e^(10x), use yₚ=Cxe^(10x). Find C.",
        "zh": "对 y″−100y=220e^(10x)，取特解形式 yₚ=Cxe^(10x)，求 C。"
      },
      "options": [
        {
          "en": "8.25",
          "zh": "8.25"
        },
        {
          "en": "11",
          "zh": "11"
        },
        {
          "en": "16.5",
          "zh": "16.5"
        },
        {
          "en": "13.75",
          "zh": "13.75"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Resonant trial: yₚ″−100yₚ=2×10Ce^(10x), so C=11.",
        "zh": "将试探特解代入方程，比较系数得 C=11。"
      }
    },
    {
      "id": "c24-t03-q09",
      "question": {
        "en": "For y″+121y=1452, use yₚ=C. Find C.",
        "zh": "对 y″+121y=1452，取特解形式 yₚ=C，求 C。"
      },
      "options": [
        {
          "en": "18",
          "zh": "18"
        },
        {
          "en": "12",
          "zh": "12"
        },
        {
          "en": "9",
          "zh": "9"
        },
        {
          "en": "15",
          "zh": "15"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Substitute yₚ=C: 121C=1452, so C=12.",
        "zh": "将试探特解代入方程，比较系数得 C=12。"
      }
    },
    {
      "id": "c24-t03-q10",
      "question": {
        "en": "For y″+121y=1452x, use yₚ=Cx. Find C.",
        "zh": "对 y″+121y=1452x，取特解形式 yₚ=Cx，求 C。"
      },
      "options": [
        {
          "en": "18",
          "zh": "18"
        },
        {
          "en": "15",
          "zh": "15"
        },
        {
          "en": "9",
          "zh": "9"
        },
        {
          "en": "12",
          "zh": "12"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Substitute yₚ=Cx: 121Cx=1452x, so C=12.",
        "zh": "将试探特解代入方程，比较系数得 C=12。"
      }
    },
    {
      "id": "c24-t03-q11",
      "question": {
        "en": "For y″−121y=264e^(11x), use yₚ=Cxe^(11x). Find C.",
        "zh": "对 y″−121y=264e^(11x)，取特解形式 yₚ=Cxe^(11x)，求 C。"
      },
      "options": [
        {
          "en": "12",
          "zh": "12"
        },
        {
          "en": "15",
          "zh": "15"
        },
        {
          "en": "18",
          "zh": "18"
        },
        {
          "en": "9",
          "zh": "9"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Resonant trial: yₚ″−121yₚ=2×11Ce^(11x), so C=12.",
        "zh": "将试探特解代入方程，比较系数得 C=12。"
      }
    },
    {
      "id": "c24-t03-q12",
      "question": {
        "en": "For y″+144y=1872, use yₚ=C. Find C.",
        "zh": "对 y″+144y=1872，取特解形式 yₚ=C，求 C。"
      },
      "options": [
        {
          "en": "9.75",
          "zh": "9.75"
        },
        {
          "en": "13",
          "zh": "13"
        },
        {
          "en": "19.5",
          "zh": "19.5"
        },
        {
          "en": "16.25",
          "zh": "16.25"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Substitute yₚ=C: 144C=1872, so C=13.",
        "zh": "将试探特解代入方程，比较系数得 C=13。"
      }
    },
    {
      "id": "c24-t03-q13",
      "question": {
        "en": "For y″+144y=1872x, use yₚ=Cx. Find C.",
        "zh": "对 y″+144y=1872x，取特解形式 yₚ=Cx，求 C。"
      },
      "options": [
        {
          "en": "16.25",
          "zh": "16.25"
        },
        {
          "en": "13",
          "zh": "13"
        },
        {
          "en": "19.5",
          "zh": "19.5"
        },
        {
          "en": "9.75",
          "zh": "9.75"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Substitute yₚ=Cx: 144Cx=1872x, so C=13.",
        "zh": "将试探特解代入方程，比较系数得 C=13。"
      }
    },
    {
      "id": "c24-t03-q14",
      "question": {
        "en": "For y″−144y=312e^(12x), use yₚ=Cxe^(12x). Find C.",
        "zh": "对 y″−144y=312e^(12x)，取特解形式 yₚ=Cxe^(12x)，求 C。"
      },
      "options": [
        {
          "en": "19.5",
          "zh": "19.5"
        },
        {
          "en": "13",
          "zh": "13"
        },
        {
          "en": "16.25",
          "zh": "16.25"
        },
        {
          "en": "9.75",
          "zh": "9.75"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Resonant trial: yₚ″−144yₚ=2×12Ce^(12x), so C=13.",
        "zh": "将试探特解代入方程，比较系数得 C=13。"
      }
    },
    {
      "id": "c24-t03-q15",
      "question": {
        "en": "For y″+169y=2366, use yₚ=C. Find C.",
        "zh": "对 y″+169y=2366，取特解形式 yₚ=C，求 C。"
      },
      "options": [
        {
          "en": "17.5",
          "zh": "17.5"
        },
        {
          "en": "21",
          "zh": "21"
        },
        {
          "en": "14",
          "zh": "14"
        },
        {
          "en": "10.5",
          "zh": "10.5"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Substitute yₚ=C: 169C=2366, so C=14.",
        "zh": "将试探特解代入方程，比较系数得 C=14。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Second order differential equations: The inhomogeneous case",
        "zh": "1. 二阶非齐次微分方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For y″+225y=3600, use yₚ=C. Find C.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>对 y″+225y=3600，取特解形式 yₚ=C，求 C。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Substitute yₚ=C: 225C=3600, so C=16.</p><p><b>Answer: 16</b></p>",
        "zh": "<p>将试探特解代入方程，比较系数得 C=16。</p><p><b>答案：16</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Second order differential equations: The inhomogeneous case",
        "zh": "2. 二阶非齐次微分方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For y″+225y=3600x, use yₚ=Cx. Find C.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>对 y″+225y=3600x，取特解形式 yₚ=Cx，求 C。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Substitute yₚ=Cx: 225Cx=3600x, so C=16.</p><p><b>Answer: 16</b></p>",
        "zh": "<p>将试探特解代入方程，比较系数得 C=16。</p><p><b>答案：16</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Second order differential equations: The inhomogeneous case",
        "zh": "3. 二阶非齐次微分方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For y″−225y=480e^(15x), use yₚ=Cxe^(15x). Find C.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>对 y″−225y=480e^(15x)，取特解形式 yₚ=Cxe^(15x)，求 C。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Resonant trial: yₚ″−225yₚ=2×15Ce^(15x), so C=16.</p><p><b>Answer: 16</b></p>",
        "zh": "<p>将试探特解代入方程，比较系数得 C=16。</p><p><b>答案：16</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Second order differential equations: The inhomogeneous case",
        "zh": "4. 二阶非齐次微分方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For y″+256y=4352, use yₚ=C. Find C.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>对 y″+256y=4352，取特解形式 yₚ=C，求 C。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Substitute yₚ=C: 256C=4352, so C=17.</p><p><b>Answer: 17</b></p>",
        "zh": "<p>将试探特解代入方程，比较系数得 C=17。</p><p><b>答案：17</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Second order differential equations: The inhomogeneous case",
        "zh": "5. 二阶非齐次微分方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For y″+256y=4352x, use yₚ=Cx. Find C.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>对 y″+256y=4352x，取特解形式 yₚ=Cx，求 C。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Substitute yₚ=Cx: 256Cx=4352x, so C=17.</p><p><b>Answer: 17</b></p>",
        "zh": "<p>将试探特解代入方程，比较系数得 C=17。</p><p><b>答案：17</b></p>"
      }
    }
  ],
  "references": []
};
