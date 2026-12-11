window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c20-t02"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c02-t02); NOT this FP2 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c02-t02）视频，并非本节 FP2 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Matrix algebra · Explore 1",
        "zh": "矩阵代数 · 探究 1"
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
        "en": "Matrix algebra · Explore 2",
        "zh": "矩阵代数 · 探究 2"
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
    "en": "<h2>Matrix algebra</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Matrix algebra</li></ul><h3>02 · Core concepts and derivation</h3><h4>20.2 Matrix algebra</h4><p>Matrix addition and multiplication obey distributivity and associativity but multiplication is generally not commutative. The inverse reverses product order. The Cayley–Hamilton identity for 2×2 matrices follows from direct multiplication.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\((AB)^{-1}=B^{-1}A^{-1},\\quad A^2-\\operatorname{tr}(A)A+\\det(A)I=0\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>For A=[[3,1],[1,2]], B=[[1,0],[4,1]], find entry (1,1) of AB.</p><p>Row 1 of A dot column 1 of B: 3+4=7.</p><p><b>Answer: 7</b></p><h4>Example 2</h4><p>For A=[[3,1],[1,2]], B=[[1,0],[4,1]], find entry (1,2) of BA.</p><p>Row 1 of B dot column 2 of A: 1×1+0×2=1.</p><p><b>Answer: 1</b></p><h4>Example 3</h4><p>For A=[[3,1],[1,2]], find entry (1,1) of A².</p><p>Row 1 dot column 1 of A: 3²+1=10.</p><p><b>Answer: 10</b></p><h4>Example 4</h4><p>For A=[[4,1],[1,2]], B=[[1,0],[5,1]], find entry (1,1) of AB.</p><p>Row 1 of A dot column 1 of B: 4+5=9.</p><p><b>Answer: 9</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>Do not cancel a singular matrix or apply scalar factorisation to noncommuting matrices.</li></ul><h3>05 · Independent practice</h3><p>Identify domains and assumptions, choose the appropriate mathematical method, and verify the result by substitution or an independent calculation. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>矩阵代数</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：矩阵代数</li></ul><h3>02 · 核心知识与推导思路</h3><h4>20.2 矩阵代数</h4><p>矩阵加乘满足分配律与结合律，但乘法一般不可交换。乘积求逆须反序。二阶矩阵可直接乘法验证 Cayley–Hamilton 恒等式。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\((AB)^{-1}=B^{-1}A^{-1},\\quad A^2-\\operatorname{tr}(A)A+\\det(A)I=0\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>已知 A=[[3,1],[1,2]]，B=[[1,0],[4,1]]，求 AB 的 (1,1) 元。</p><p>按行乘列计算：3+4=7.</p><p><b>答案: 7</b></p><h4>例题 2</h4><p>已知 A=[[3,1],[1,2]]，B=[[1,0],[4,1]]，求 BA 的 (1,2) 元。</p><p>按行乘列计算：1×1+0×2=1.</p><p><b>答案: 1</b></p><h4>例题 3</h4><p>已知 A=[[3,1],[1,2]]，求 A² 的 (1,1) 元。</p><p>按行乘列计算：3²+1=10.</p><p><b>答案: 10</b></p><h4>例题 4</h4><p>已知 A=[[4,1],[1,2]]，B=[[1,0],[5,1]]，求 AB 的 (1,1) 元。</p><p>按行乘列计算：4+5=9.</p><p><b>答案: 9</b></p><h3>04 · 易错点与建模假设</h3><ul><li>不可约去奇异矩阵；不可将标量因式分解直接用于不可交换的矩阵。</li></ul><h3>05 · 自主练习</h3><p>明确数学定义域及条件，选择适当方法，通过代入或独立计算检验结果。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c20-t02-q01",
      "question": {
        "en": "For A=[[8,1],[1,2]], B=[[1,0],[9,1]], find entry (1,2) of BA.",
        "zh": "已知 A=[[8,1],[1,2]]，B=[[1,0],[9,1]]，求 BA 的 (1,2) 元。"
      },
      "options": [
        {
          "en": "1.5",
          "zh": "1.5"
        },
        {
          "en": "1",
          "zh": "1"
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
      "correct": 1,
      "explanation": {
        "en": "Row 1 of B dot column 2 of A: 1×1+0×2=1.",
        "zh": "按行乘列计算：1×1+0×2=1."
      }
    },
    {
      "id": "c20-t02-q02",
      "question": {
        "en": "For A=[[8,1],[1,2]], find entry (1,1) of A².",
        "zh": "已知 A=[[8,1],[1,2]]，求 A² 的 (1,1) 元。"
      },
      "options": [
        {
          "en": "48.75",
          "zh": "48.75"
        },
        {
          "en": "65",
          "zh": "65"
        },
        {
          "en": "81.25",
          "zh": "81.25"
        },
        {
          "en": "97.5",
          "zh": "97.5"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Row 1 dot column 1 of A: 8²+1=65.",
        "zh": "按行乘列计算：8²+1=65."
      }
    },
    {
      "id": "c20-t02-q03",
      "question": {
        "en": "For A=[[9,1],[1,2]], B=[[1,0],[10,1]], find entry (1,1) of AB.",
        "zh": "已知 A=[[9,1],[1,2]]，B=[[1,0],[10,1]]，求 AB 的 (1,1) 元。"
      },
      "options": [
        {
          "en": "19",
          "zh": "19"
        },
        {
          "en": "14.25",
          "zh": "14.25"
        },
        {
          "en": "28.5",
          "zh": "28.5"
        },
        {
          "en": "23.75",
          "zh": "23.75"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Row 1 of A dot column 1 of B: 9+10=19.",
        "zh": "按行乘列计算：9+10=19."
      }
    },
    {
      "id": "c20-t02-q04",
      "question": {
        "en": "For A=[[9,1],[1,2]], B=[[1,0],[10,1]], find entry (1,2) of BA.",
        "zh": "已知 A=[[9,1],[1,2]]，B=[[1,0],[10,1]]，求 BA 的 (1,2) 元。"
      },
      "options": [
        {
          "en": "1.25",
          "zh": "1.25"
        },
        {
          "en": "1.5",
          "zh": "1.5"
        },
        {
          "en": "0.75",
          "zh": "0.75"
        },
        {
          "en": "1",
          "zh": "1"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Row 1 of B dot column 2 of A: 1×1+0×2=1.",
        "zh": "按行乘列计算：1×1+0×2=1."
      }
    },
    {
      "id": "c20-t02-q05",
      "question": {
        "en": "For A=[[9,1],[1,2]], find entry (1,1) of A².",
        "zh": "已知 A=[[9,1],[1,2]]，求 A² 的 (1,1) 元。"
      },
      "options": [
        {
          "en": "82",
          "zh": "82"
        },
        {
          "en": "61.5",
          "zh": "61.5"
        },
        {
          "en": "102.5",
          "zh": "102.5"
        },
        {
          "en": "123",
          "zh": "123"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Row 1 dot column 1 of A: 9²+1=82.",
        "zh": "按行乘列计算：9²+1=82."
      }
    },
    {
      "id": "c20-t02-q06",
      "question": {
        "en": "For A=[[10,1],[1,2]], B=[[1,0],[11,1]], find entry (1,1) of AB.",
        "zh": "已知 A=[[10,1],[1,2]]，B=[[1,0],[11,1]]，求 AB 的 (1,1) 元。"
      },
      "options": [
        {
          "en": "21",
          "zh": "21"
        },
        {
          "en": "15.75",
          "zh": "15.75"
        },
        {
          "en": "26.25",
          "zh": "26.25"
        },
        {
          "en": "31.5",
          "zh": "31.5"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Row 1 of A dot column 1 of B: 10+11=21.",
        "zh": "按行乘列计算：10+11=21."
      }
    },
    {
      "id": "c20-t02-q07",
      "question": {
        "en": "For A=[[10,1],[1,2]], B=[[1,0],[11,1]], find entry (1,2) of BA.",
        "zh": "已知 A=[[10,1],[1,2]]，B=[[1,0],[11,1]]，求 BA 的 (1,2) 元。"
      },
      "options": [
        {
          "en": "1.5",
          "zh": "1.5"
        },
        {
          "en": "0.75",
          "zh": "0.75"
        },
        {
          "en": "1",
          "zh": "1"
        },
        {
          "en": "1.25",
          "zh": "1.25"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Row 1 of B dot column 2 of A: 1×1+0×2=1.",
        "zh": "按行乘列计算：1×1+0×2=1."
      }
    },
    {
      "id": "c20-t02-q08",
      "question": {
        "en": "For A=[[10,1],[1,2]], find entry (1,1) of A².",
        "zh": "已知 A=[[10,1],[1,2]]，求 A² 的 (1,1) 元。"
      },
      "options": [
        {
          "en": "101",
          "zh": "101"
        },
        {
          "en": "75.75",
          "zh": "75.75"
        },
        {
          "en": "151.5",
          "zh": "151.5"
        },
        {
          "en": "126.25",
          "zh": "126.25"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Row 1 dot column 1 of A: 10²+1=101.",
        "zh": "按行乘列计算：10²+1=101."
      }
    },
    {
      "id": "c20-t02-q09",
      "question": {
        "en": "For A=[[11,1],[1,2]], B=[[1,0],[12,1]], find entry (1,1) of AB.",
        "zh": "已知 A=[[11,1],[1,2]]，B=[[1,0],[12,1]]，求 AB 的 (1,1) 元。"
      },
      "options": [
        {
          "en": "34.5",
          "zh": "34.5"
        },
        {
          "en": "23",
          "zh": "23"
        },
        {
          "en": "17.25",
          "zh": "17.25"
        },
        {
          "en": "28.75",
          "zh": "28.75"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Row 1 of A dot column 1 of B: 11+12=23.",
        "zh": "按行乘列计算：11+12=23."
      }
    },
    {
      "id": "c20-t02-q10",
      "question": {
        "en": "For A=[[11,1],[1,2]], B=[[1,0],[12,1]], find entry (1,2) of BA.",
        "zh": "已知 A=[[11,1],[1,2]]，B=[[1,0],[12,1]]，求 BA 的 (1,2) 元。"
      },
      "options": [
        {
          "en": "0.75",
          "zh": "0.75"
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
          "en": "1",
          "zh": "1"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Row 1 of B dot column 2 of A: 1×1+0×2=1.",
        "zh": "按行乘列计算：1×1+0×2=1."
      }
    },
    {
      "id": "c20-t02-q11",
      "question": {
        "en": "For A=[[11,1],[1,2]], find entry (1,1) of A².",
        "zh": "已知 A=[[11,1],[1,2]]，求 A² 的 (1,1) 元。"
      },
      "options": [
        {
          "en": "91.5",
          "zh": "91.5"
        },
        {
          "en": "152.5",
          "zh": "152.5"
        },
        {
          "en": "122",
          "zh": "122"
        },
        {
          "en": "183",
          "zh": "183"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Row 1 dot column 1 of A: 11²+1=122.",
        "zh": "按行乘列计算：11²+1=122."
      }
    },
    {
      "id": "c20-t02-q12",
      "question": {
        "en": "For A=[[12,1],[1,2]], B=[[1,0],[13,1]], find entry (1,1) of AB.",
        "zh": "已知 A=[[12,1],[1,2]]，B=[[1,0],[13,1]]，求 AB 的 (1,1) 元。"
      },
      "options": [
        {
          "en": "37.5",
          "zh": "37.5"
        },
        {
          "en": "25",
          "zh": "25"
        },
        {
          "en": "18.75",
          "zh": "18.75"
        },
        {
          "en": "31.25",
          "zh": "31.25"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Row 1 of A dot column 1 of B: 12+13=25.",
        "zh": "按行乘列计算：12+13=25."
      }
    },
    {
      "id": "c20-t02-q13",
      "question": {
        "en": "For A=[[12,1],[1,2]], B=[[1,0],[13,1]], find entry (1,2) of BA.",
        "zh": "已知 A=[[12,1],[1,2]]，B=[[1,0],[13,1]]，求 BA 的 (1,2) 元。"
      },
      "options": [
        {
          "en": "1",
          "zh": "1"
        },
        {
          "en": "0.75",
          "zh": "0.75"
        },
        {
          "en": "1.5",
          "zh": "1.5"
        },
        {
          "en": "1.25",
          "zh": "1.25"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Row 1 of B dot column 2 of A: 1×1+0×2=1.",
        "zh": "按行乘列计算：1×1+0×2=1."
      }
    },
    {
      "id": "c20-t02-q14",
      "question": {
        "en": "For A=[[12,1],[1,2]], find entry (1,1) of A².",
        "zh": "已知 A=[[12,1],[1,2]]，求 A² 的 (1,1) 元。"
      },
      "options": [
        {
          "en": "217.5",
          "zh": "217.5"
        },
        {
          "en": "181.25",
          "zh": "181.25"
        },
        {
          "en": "108.75",
          "zh": "108.75"
        },
        {
          "en": "145",
          "zh": "145"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Row 1 dot column 1 of A: 12²+1=145.",
        "zh": "按行乘列计算：12²+1=145."
      }
    },
    {
      "id": "c20-t02-q15",
      "question": {
        "en": "For A=[[13,1],[1,2]], B=[[1,0],[14,1]], find entry (1,1) of AB.",
        "zh": "已知 A=[[13,1],[1,2]]，B=[[1,0],[14,1]]，求 AB 的 (1,1) 元。"
      },
      "options": [
        {
          "en": "27",
          "zh": "27"
        },
        {
          "en": "20.25",
          "zh": "20.25"
        },
        {
          "en": "33.75",
          "zh": "33.75"
        },
        {
          "en": "40.5",
          "zh": "40.5"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Row 1 of A dot column 1 of B: 13+14=27.",
        "zh": "按行乘列计算：13+14=27."
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Matrix algebra",
        "zh": "1. 矩阵代数"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For A=[[15,1],[1,2]], B=[[1,0],[16,1]], find entry (1,1) of AB.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>已知 A=[[15,1],[1,2]]，B=[[1,0],[16,1]]，求 AB 的 (1,1) 元。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Row 1 of A dot column 1 of B: 15+16=31.</p><p><b>Answer: 31</b></p>",
        "zh": "<p>按行乘列计算：15+16=31.</p><p><b>答案：31</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Matrix algebra",
        "zh": "2. 矩阵代数"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For A=[[15,1],[1,2]], B=[[1,0],[16,1]], find entry (1,2) of BA.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>已知 A=[[15,1],[1,2]]，B=[[1,0],[16,1]]，求 BA 的 (1,2) 元。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Row 1 of B dot column 2 of A: 1×1+0×2=1.</p><p><b>Answer: 1</b></p>",
        "zh": "<p>按行乘列计算：1×1+0×2=1.</p><p><b>答案：1</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Matrix algebra",
        "zh": "3. 矩阵代数"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For A=[[15,1],[1,2]], find entry (1,1) of A².</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>已知 A=[[15,1],[1,2]]，求 A² 的 (1,1) 元。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Row 1 dot column 1 of A: 15²+1=226.</p><p><b>Answer: 226</b></p>",
        "zh": "<p>按行乘列计算：15²+1=226.</p><p><b>答案：226</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Matrix algebra",
        "zh": "4. 矩阵代数"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For A=[[16,1],[1,2]], B=[[1,0],[17,1]], find entry (1,1) of AB.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>已知 A=[[16,1],[1,2]]，B=[[1,0],[17,1]]，求 AB 的 (1,1) 元。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Row 1 of A dot column 1 of B: 16+17=33.</p><p><b>Answer: 33</b></p>",
        "zh": "<p>按行乘列计算：16+17=33.</p><p><b>答案：33</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Matrix algebra",
        "zh": "5. 矩阵代数"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For A=[[16,1],[1,2]], B=[[1,0],[17,1]], find entry (1,2) of BA.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>已知 A=[[16,1],[1,2]]，B=[[1,0],[17,1]]，求 BA 的 (1,2) 元。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Row 1 of B dot column 2 of A: 1×1+0×2=1.</p><p><b>Answer: 1</b></p>",
        "zh": "<p>按行乘列计算：1×1+0×2=1.</p><p><b>答案：1</b></p>"
      }
    }
  ],
  "references": []
};
