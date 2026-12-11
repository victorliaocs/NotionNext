window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c19-t03"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/7fc528a45001834831704798731/XvEu4KWtuDwA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c01-t03); NOT this FP2 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c01-t03）视频，并非本节 FP2 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Inverse hyperbolic functions · Explore 1",
        "zh": "反双曲函数 · 探究 1"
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
        "en": "Inverse hyperbolic functions · Explore 2",
        "zh": "反双曲函数 · 探究 2"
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
    "en": "<h2>Inverse hyperbolic functions</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Inverse hyperbolic functions</li></ul><h3>02 · Core concepts and derivation</h3><h4>19.3 Inverse hyperbolic functions</h4><p>Sinh is strictly increasing on R. Cosh is one-to-one only after restricting x≥0 for its principal inverse. Tanh is strictly increasing from −1 to 1. Inverse graphs are reflections across y=x.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\operatorname{arsinh}:\\mathbb R\\to\\mathbb R,\\quad\\operatorname{arcosh}:[1,\\infty)\\to[0,\\infty),\\quad\\operatorname{artanh}:(-1,1)\\to\\mathbb R\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Find arsinh(sinh(0.25)).</p><p>The forward function is one-to-one. The inverse returns 0.25.</p><p><b>Answer: 0.25</b></p><h4>Example 2</h4><p>Find arcosh(cosh(-0.25)).</p><p>Cosh is even and arcosh returns the nonnegative principal value 0.25.</p><p><b>Answer: 0.25</b></p><h4>Example 3</h4><p>Find artanh(tanh(0.25)).</p><p>The forward function is one-to-one. The inverse returns 0.25.</p><p><b>Answer: 0.25</b></p><h4>Example 4</h4><p>Find arsinh(sinh(0.5)).</p><p>The forward function is one-to-one. The inverse returns 0.5.</p><p><b>Answer: 0.5</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>An inverse function is not a reciprocal; arcosh uses the nonnegative branch.</li></ul><h3>05 · Independent practice</h3><p>Identify domains and assumptions, choose the appropriate mathematical method, and verify the result by substitution or an independent calculation. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>反双曲函数</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：反双曲函数</li></ul><h3>02 · 核心知识与推导思路</h3><h4>19.3 反双曲函数</h4><p>sinh 在实数上严格递增；cosh 取主反函数时限制 x≥0；tanh 严格递增，值域 (−1,1)。反函数图像关于 y=x 对称。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\operatorname{arsinh}:\\mathbb R\\to\\mathbb R,\\quad\\operatorname{arcosh}:[1,\\infty)\\to[0,\\infty),\\quad\\operatorname{artanh}:(-1,1)\\to\\mathbb R\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>求 arsinh(sinh(0.25))。</p><p>原函数为一一对应，反函数还原为 0.25。</p><p><b>答案: 0.25</b></p><h4>例题 2</h4><p>求 arcosh(cosh(-0.25))。</p><p>cosh 为偶函数，arcosh 返回非负主值 0.25。</p><p><b>答案: 0.25</b></p><h4>例题 3</h4><p>求 artanh(tanh(0.25))。</p><p>原函数为一一对应，反函数还原为 0.25。</p><p><b>答案: 0.25</b></p><h4>例题 4</h4><p>求 arsinh(sinh(0.5))。</p><p>原函数为一一对应，反函数还原为 0.5。</p><p><b>答案: 0.5</b></p><h3>04 · 易错点与建模假设</h3><ul><li>反函数不是倒数；arcosh 采用非负主支。</li></ul><h3>05 · 自主练习</h3><p>明确数学定义域及条件，选择适当方法，通过代入或独立计算检验结果。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c19-t03-q01",
      "question": {
        "en": "Find arcosh(cosh(-1.5)).",
        "zh": "求 arcosh(cosh(-1.5))。"
      },
      "options": [
        {
          "en": "1.875",
          "zh": "1.875"
        },
        {
          "en": "1.125",
          "zh": "1.125"
        },
        {
          "en": "2.25",
          "zh": "2.25"
        },
        {
          "en": "1.5",
          "zh": "1.5"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Cosh is even and arcosh returns the nonnegative principal value 1.5.",
        "zh": "cosh 为偶函数，arcosh 返回非负主值 1.5。"
      }
    },
    {
      "id": "c19-t03-q02",
      "question": {
        "en": "Find artanh(tanh(1.5)).",
        "zh": "求 artanh(tanh(1.5))。"
      },
      "options": [
        {
          "en": "1.125",
          "zh": "1.125"
        },
        {
          "en": "1.875",
          "zh": "1.875"
        },
        {
          "en": "1.5",
          "zh": "1.5"
        },
        {
          "en": "2.25",
          "zh": "2.25"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The forward function is one-to-one. The inverse returns 1.5.",
        "zh": "原函数为一一对应，反函数还原为 1.5。"
      }
    },
    {
      "id": "c19-t03-q03",
      "question": {
        "en": "Find arsinh(sinh(1.75)).",
        "zh": "求 arsinh(sinh(1.75))。"
      },
      "options": [
        {
          "en": "2.1875",
          "zh": "2.1875"
        },
        {
          "en": "1.75",
          "zh": "1.75"
        },
        {
          "en": "2.625",
          "zh": "2.625"
        },
        {
          "en": "1.3125",
          "zh": "1.3125"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The forward function is one-to-one. The inverse returns 1.75.",
        "zh": "原函数为一一对应，反函数还原为 1.75。"
      }
    },
    {
      "id": "c19-t03-q04",
      "question": {
        "en": "Find arcosh(cosh(-1.75)).",
        "zh": "求 arcosh(cosh(-1.75))。"
      },
      "options": [
        {
          "en": "1.75",
          "zh": "1.75"
        },
        {
          "en": "2.1875",
          "zh": "2.1875"
        },
        {
          "en": "2.625",
          "zh": "2.625"
        },
        {
          "en": "1.3125",
          "zh": "1.3125"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Cosh is even and arcosh returns the nonnegative principal value 1.75.",
        "zh": "cosh 为偶函数，arcosh 返回非负主值 1.75。"
      }
    },
    {
      "id": "c19-t03-q05",
      "question": {
        "en": "Find artanh(tanh(1.75)).",
        "zh": "求 artanh(tanh(1.75))。"
      },
      "options": [
        {
          "en": "1.3125",
          "zh": "1.3125"
        },
        {
          "en": "2.1875",
          "zh": "2.1875"
        },
        {
          "en": "2.625",
          "zh": "2.625"
        },
        {
          "en": "1.75",
          "zh": "1.75"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The forward function is one-to-one. The inverse returns 1.75.",
        "zh": "原函数为一一对应，反函数还原为 1.75。"
      }
    },
    {
      "id": "c19-t03-q06",
      "question": {
        "en": "Find arsinh(sinh(2)).",
        "zh": "求 arsinh(sinh(2))。"
      },
      "options": [
        {
          "en": "2.5",
          "zh": "2.5"
        },
        {
          "en": "2",
          "zh": "2"
        },
        {
          "en": "3",
          "zh": "3"
        },
        {
          "en": "1.5",
          "zh": "1.5"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The forward function is one-to-one. The inverse returns 2.",
        "zh": "原函数为一一对应，反函数还原为 2。"
      }
    },
    {
      "id": "c19-t03-q07",
      "question": {
        "en": "Find arcosh(cosh(-2)).",
        "zh": "求 arcosh(cosh(-2))。"
      },
      "options": [
        {
          "en": "2.5",
          "zh": "2.5"
        },
        {
          "en": "2",
          "zh": "2"
        },
        {
          "en": "3",
          "zh": "3"
        },
        {
          "en": "1.5",
          "zh": "1.5"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Cosh is even and arcosh returns the nonnegative principal value 2.",
        "zh": "cosh 为偶函数，arcosh 返回非负主值 2。"
      }
    },
    {
      "id": "c19-t03-q08",
      "question": {
        "en": "Find artanh(tanh(2)).",
        "zh": "求 artanh(tanh(2))。"
      },
      "options": [
        {
          "en": "1.5",
          "zh": "1.5"
        },
        {
          "en": "3",
          "zh": "3"
        },
        {
          "en": "2.5",
          "zh": "2.5"
        },
        {
          "en": "2",
          "zh": "2"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The forward function is one-to-one. The inverse returns 2.",
        "zh": "原函数为一一对应，反函数还原为 2。"
      }
    },
    {
      "id": "c19-t03-q09",
      "question": {
        "en": "Find arsinh(sinh(2.25)).",
        "zh": "求 arsinh(sinh(2.25))。"
      },
      "options": [
        {
          "en": "2.8125",
          "zh": "2.8125"
        },
        {
          "en": "2.25",
          "zh": "2.25"
        },
        {
          "en": "3.375",
          "zh": "3.375"
        },
        {
          "en": "1.6875",
          "zh": "1.6875"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The forward function is one-to-one. The inverse returns 2.25.",
        "zh": "原函数为一一对应，反函数还原为 2.25。"
      }
    },
    {
      "id": "c19-t03-q10",
      "question": {
        "en": "Find arcosh(cosh(-2.25)).",
        "zh": "求 arcosh(cosh(-2.25))。"
      },
      "options": [
        {
          "en": "2.8125",
          "zh": "2.8125"
        },
        {
          "en": "2.25",
          "zh": "2.25"
        },
        {
          "en": "1.6875",
          "zh": "1.6875"
        },
        {
          "en": "3.375",
          "zh": "3.375"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Cosh is even and arcosh returns the nonnegative principal value 2.25.",
        "zh": "cosh 为偶函数，arcosh 返回非负主值 2.25。"
      }
    },
    {
      "id": "c19-t03-q11",
      "question": {
        "en": "Find artanh(tanh(2.25)).",
        "zh": "求 artanh(tanh(2.25))。"
      },
      "options": [
        {
          "en": "3.375",
          "zh": "3.375"
        },
        {
          "en": "2.25",
          "zh": "2.25"
        },
        {
          "en": "1.6875",
          "zh": "1.6875"
        },
        {
          "en": "2.8125",
          "zh": "2.8125"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The forward function is one-to-one. The inverse returns 2.25.",
        "zh": "原函数为一一对应，反函数还原为 2.25。"
      }
    },
    {
      "id": "c19-t03-q12",
      "question": {
        "en": "Find arsinh(sinh(2.5)).",
        "zh": "求 arsinh(sinh(2.5))。"
      },
      "options": [
        {
          "en": "1.875",
          "zh": "1.875"
        },
        {
          "en": "3.75",
          "zh": "3.75"
        },
        {
          "en": "3.125",
          "zh": "3.125"
        },
        {
          "en": "2.5",
          "zh": "2.5"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The forward function is one-to-one. The inverse returns 2.5.",
        "zh": "原函数为一一对应，反函数还原为 2.5。"
      }
    },
    {
      "id": "c19-t03-q13",
      "question": {
        "en": "Find arcosh(cosh(-2.5)).",
        "zh": "求 arcosh(cosh(-2.5))。"
      },
      "options": [
        {
          "en": "2.5",
          "zh": "2.5"
        },
        {
          "en": "3.75",
          "zh": "3.75"
        },
        {
          "en": "3.125",
          "zh": "3.125"
        },
        {
          "en": "1.875",
          "zh": "1.875"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Cosh is even and arcosh returns the nonnegative principal value 2.5.",
        "zh": "cosh 为偶函数，arcosh 返回非负主值 2.5。"
      }
    },
    {
      "id": "c19-t03-q14",
      "question": {
        "en": "Find artanh(tanh(2.5)).",
        "zh": "求 artanh(tanh(2.5))。"
      },
      "options": [
        {
          "en": "3.125",
          "zh": "3.125"
        },
        {
          "en": "2.5",
          "zh": "2.5"
        },
        {
          "en": "1.875",
          "zh": "1.875"
        },
        {
          "en": "3.75",
          "zh": "3.75"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The forward function is one-to-one. The inverse returns 2.5.",
        "zh": "原函数为一一对应，反函数还原为 2.5。"
      }
    },
    {
      "id": "c19-t03-q15",
      "question": {
        "en": "Find arsinh(sinh(2.75)).",
        "zh": "求 arsinh(sinh(2.75))。"
      },
      "options": [
        {
          "en": "2.75",
          "zh": "2.75"
        },
        {
          "en": "3.4375",
          "zh": "3.4375"
        },
        {
          "en": "2.0625",
          "zh": "2.0625"
        },
        {
          "en": "4.125",
          "zh": "4.125"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "The forward function is one-to-one. The inverse returns 2.75.",
        "zh": "原函数为一一对应，反函数还原为 2.75。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Inverse hyperbolic functions",
        "zh": "1. 反双曲函数"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find arsinh(sinh(3.25)).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>求 arsinh(sinh(3.25))。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>The forward function is one-to-one. The inverse returns 3.25.</p><p><b>Answer: 3.25</b></p>",
        "zh": "<p>原函数为一一对应，反函数还原为 3.25。</p><p><b>答案：3.25</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Inverse hyperbolic functions",
        "zh": "2. 反双曲函数"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find arcosh(cosh(-3.25)).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>求 arcosh(cosh(-3.25))。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Cosh is even and arcosh returns the nonnegative principal value 3.25.</p><p><b>Answer: 3.25</b></p>",
        "zh": "<p>cosh 为偶函数，arcosh 返回非负主值 3.25。</p><p><b>答案：3.25</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Inverse hyperbolic functions",
        "zh": "3. 反双曲函数"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find artanh(tanh(3.25)).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>求 artanh(tanh(3.25))。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>The forward function is one-to-one. The inverse returns 3.25.</p><p><b>Answer: 3.25</b></p>",
        "zh": "<p>原函数为一一对应，反函数还原为 3.25。</p><p><b>答案：3.25</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Inverse hyperbolic functions",
        "zh": "4. 反双曲函数"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find arsinh(sinh(3.5)).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>求 arsinh(sinh(3.5))。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>The forward function is one-to-one. The inverse returns 3.5.</p><p><b>Answer: 3.5</b></p>",
        "zh": "<p>原函数为一一对应，反函数还原为 3.5。</p><p><b>答案：3.5</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Inverse hyperbolic functions",
        "zh": "5. 反双曲函数"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find arcosh(cosh(-3.5)).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>求 arcosh(cosh(-3.5))。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Cosh is even and arcosh returns the nonnegative principal value 3.5.</p><p><b>Answer: 3.5</b></p>",
        "zh": "<p>cosh 为偶函数，arcosh 返回非负主值 3.5。</p><p><b>答案：3.5</b></p>"
      }
    }
  ],
  "references": []
};
