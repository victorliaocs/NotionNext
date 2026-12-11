window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c20-t04"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c03-review); NOT this FP2 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c03-review）视频，并非本节 FP2 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Systems of equations · Explore 1",
        "zh": "方程组 · 探究 1"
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
        "en": "Systems of equations · Explore 2",
        "zh": "方程组 · 探究 2"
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
    "en": "<h2>Systems of equations</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Systems of equations</li></ul><h3>02 · Core concepts and derivation</h3><h4>20.4 Systems of equations</h4><p>Write simultaneous linear equations as Ax=b. If det A≠0, a unique solution is A⁻¹b. Row reduction of [A|b] identifies contradictions or free variables when A is singular.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(A\\mathbf x=\\mathbf b,\\quad \\mathbf x=A^{-1}\\mathbf b\\ (\\det A\\ne0)\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>For 2x+y=10, x+3y=15, find x.</p><p>det A=6−1=5; elimination gives x=(3×10−15)/5=3, y=(2×15−10)/5=4.</p><p><b>Answer: 3</b></p><h4>Example 2</h4><p>For 2x+y=11, x+3y=18, find y.</p><p>det A=6−1=5; elimination gives x=(3×11−18)/5=3, y=(2×18−11)/5=5.</p><p><b>Answer: 5</b></p><h4>Example 3</h4><p>Find c so the system 3x+y=3, cx+2y=6 has infinitely many solutions.</p><p>The second row must equal twice the first, including the right-hand side: c=2×3=6.</p><p><b>Answer: 6</b></p><h4>Example 4</h4><p>For 2x+y=13, x+3y=19, find x.</p><p>det A=6−1=5; elimination gives x=(3×13−19)/5=4, y=(2×19−13)/5=5.</p><p><b>Answer: 4</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>A singular coefficient matrix can give no solution or infinitely many solutions.</li></ul><h3>05 · Independent practice</h3><p>Identify domains and assumptions, choose the appropriate mathematical method, and verify the result by substitution or an independent calculation. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>方程组</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：方程组</li></ul><h3>02 · 核心知识与推导思路</h3><h4>20.4 方程组</h4><p>线性方程组写成 Ax=b。若 det A≠0，则唯一解 A⁻¹b。A 奇异时通过增广矩阵行化简判断矛盾或自由变量。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(A\\mathbf x=\\mathbf b,\\quad \\mathbf x=A^{-1}\\mathbf b\\ (\\det A\\ne0)\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>方程组 2x+y=10，x+3y=15，求x。</p><p>det A=5，消元得 x=(3×10−15)/5=3，y=(2×15−10)/5=4。</p><p><b>答案: 3</b></p><h4>例题 2</h4><p>方程组 2x+y=11，x+3y=18，求y。</p><p>det A=5，消元得 x=(3×11−18)/5=3，y=(2×18−11)/5=5。</p><p><b>答案: 5</b></p><h4>例题 3</h4><p>求 c，使方程组 3x+y=3，cx+2y=6 有无穷多解。</p><p>第二个方程必须为第一个方程的两倍，故 c=2×3=6。</p><p><b>答案: 6</b></p><h4>例题 4</h4><p>方程组 2x+y=13，x+3y=19，求x。</p><p>det A=5，消元得 x=(3×13−19)/5=4，y=(2×19−13)/5=5。</p><p><b>答案: 4</b></p><h3>04 · 易错点与建模假设</h3><ul><li>系数矩阵奇异时可能无解，也可能有无穷多解。</li></ul><h3>05 · 自主练习</h3><p>明确数学定义域及条件，选择适当方法，通过代入或独立计算检验结果。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c20-t04-q01",
      "question": {
        "en": "For 2x+y=26, x+3y=38, find y.",
        "zh": "方程组 2x+y=26，x+3y=38，求y。"
      },
      "options": [
        {
          "en": "12.5",
          "zh": "12.5"
        },
        {
          "en": "15",
          "zh": "15"
        },
        {
          "en": "10",
          "zh": "10"
        },
        {
          "en": "7.5",
          "zh": "7.5"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "det A=6−1=5; elimination gives x=(3×26−38)/5=8, y=(2×38−26)/5=10.",
        "zh": "det A=5，消元得 x=(3×26−38)/5=8，y=(2×38−26)/5=10。"
      }
    },
    {
      "id": "c20-t04-q02",
      "question": {
        "en": "Find c so the system 8x+y=3, cx+2y=6 has infinitely many solutions.",
        "zh": "求 c，使方程组 8x+y=3，cx+2y=6 有无穷多解。"
      },
      "options": [
        {
          "en": "24",
          "zh": "24"
        },
        {
          "en": "20",
          "zh": "20"
        },
        {
          "en": "12",
          "zh": "12"
        },
        {
          "en": "16",
          "zh": "16"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The second row must equal twice the first, including the right-hand side: c=2×8=16.",
        "zh": "第二个方程必须为第一个方程的两倍，故 c=2×8=16。"
      }
    },
    {
      "id": "c20-t04-q03",
      "question": {
        "en": "For 2x+y=28, x+3y=39, find x.",
        "zh": "方程组 2x+y=28，x+3y=39，求x。"
      },
      "options": [
        {
          "en": "6.75",
          "zh": "6.75"
        },
        {
          "en": "11.25",
          "zh": "11.25"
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
        "en": "det A=6−1=5; elimination gives x=(3×28−39)/5=9, y=(2×39−28)/5=10.",
        "zh": "det A=5，消元得 x=(3×28−39)/5=9，y=(2×39−28)/5=10。"
      }
    },
    {
      "id": "c20-t04-q04",
      "question": {
        "en": "For 2x+y=29, x+3y=42, find y.",
        "zh": "方程组 2x+y=29，x+3y=42，求y。"
      },
      "options": [
        {
          "en": "11",
          "zh": "11"
        },
        {
          "en": "8.25",
          "zh": "8.25"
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
      "correct": 0,
      "explanation": {
        "en": "det A=6−1=5; elimination gives x=(3×29−42)/5=9, y=(2×42−29)/5=11.",
        "zh": "det A=5，消元得 x=(3×29−42)/5=9，y=(2×42−29)/5=11。"
      }
    },
    {
      "id": "c20-t04-q05",
      "question": {
        "en": "Find c so the system 9x+y=3, cx+2y=6 has infinitely many solutions.",
        "zh": "求 c，使方程组 9x+y=3，cx+2y=6 有无穷多解。"
      },
      "options": [
        {
          "en": "18",
          "zh": "18"
        },
        {
          "en": "27",
          "zh": "27"
        },
        {
          "en": "22.5",
          "zh": "22.5"
        },
        {
          "en": "13.5",
          "zh": "13.5"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "The second row must equal twice the first, including the right-hand side: c=2×9=18.",
        "zh": "第二个方程必须为第一个方程的两倍，故 c=2×9=18。"
      }
    },
    {
      "id": "c20-t04-q06",
      "question": {
        "en": "For 2x+y=31, x+3y=43, find x.",
        "zh": "方程组 2x+y=31，x+3y=43，求x。"
      },
      "options": [
        {
          "en": "10",
          "zh": "10"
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
          "en": "7.5",
          "zh": "7.5"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "det A=6−1=5; elimination gives x=(3×31−43)/5=10, y=(2×43−31)/5=11.",
        "zh": "det A=5，消元得 x=(3×31−43)/5=10，y=(2×43−31)/5=11。"
      }
    },
    {
      "id": "c20-t04-q07",
      "question": {
        "en": "For 2x+y=32, x+3y=46, find y.",
        "zh": "方程组 2x+y=32，x+3y=46，求y。"
      },
      "options": [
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
        },
        {
          "en": "12",
          "zh": "12"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "det A=6−1=5; elimination gives x=(3×32−46)/5=10, y=(2×46−32)/5=12.",
        "zh": "det A=5，消元得 x=(3×32−46)/5=10，y=(2×46−32)/5=12。"
      }
    },
    {
      "id": "c20-t04-q08",
      "question": {
        "en": "Find c so the system 10x+y=3, cx+2y=6 has infinitely many solutions.",
        "zh": "求 c，使方程组 10x+y=3，cx+2y=6 有无穷多解。"
      },
      "options": [
        {
          "en": "30",
          "zh": "30"
        },
        {
          "en": "20",
          "zh": "20"
        },
        {
          "en": "15",
          "zh": "15"
        },
        {
          "en": "25",
          "zh": "25"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The second row must equal twice the first, including the right-hand side: c=2×10=20.",
        "zh": "第二个方程必须为第一个方程的两倍，故 c=2×10=20。"
      }
    },
    {
      "id": "c20-t04-q09",
      "question": {
        "en": "For 2x+y=34, x+3y=47, find x.",
        "zh": "方程组 2x+y=34，x+3y=47，求x。"
      },
      "options": [
        {
          "en": "13.75",
          "zh": "13.75"
        },
        {
          "en": "16.5",
          "zh": "16.5"
        },
        {
          "en": "8.25",
          "zh": "8.25"
        },
        {
          "en": "11",
          "zh": "11"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "det A=6−1=5; elimination gives x=(3×34−47)/5=11, y=(2×47−34)/5=12.",
        "zh": "det A=5，消元得 x=(3×34−47)/5=11，y=(2×47−34)/5=12。"
      }
    },
    {
      "id": "c20-t04-q10",
      "question": {
        "en": "For 2x+y=35, x+3y=50, find y.",
        "zh": "方程组 2x+y=35，x+3y=50，求y。"
      },
      "options": [
        {
          "en": "9.75",
          "zh": "9.75"
        },
        {
          "en": "16.25",
          "zh": "16.25"
        },
        {
          "en": "19.5",
          "zh": "19.5"
        },
        {
          "en": "13",
          "zh": "13"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "det A=6−1=5; elimination gives x=(3×35−50)/5=11, y=(2×50−35)/5=13.",
        "zh": "det A=5，消元得 x=(3×35−50)/5=11，y=(2×50−35)/5=13。"
      }
    },
    {
      "id": "c20-t04-q11",
      "question": {
        "en": "Find c so the system 11x+y=3, cx+2y=6 has infinitely many solutions.",
        "zh": "求 c，使方程组 11x+y=3，cx+2y=6 有无穷多解。"
      },
      "options": [
        {
          "en": "27.5",
          "zh": "27.5"
        },
        {
          "en": "33",
          "zh": "33"
        },
        {
          "en": "16.5",
          "zh": "16.5"
        },
        {
          "en": "22",
          "zh": "22"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The second row must equal twice the first, including the right-hand side: c=2×11=22.",
        "zh": "第二个方程必须为第一个方程的两倍，故 c=2×11=22。"
      }
    },
    {
      "id": "c20-t04-q12",
      "question": {
        "en": "For 2x+y=37, x+3y=51, find x.",
        "zh": "方程组 2x+y=37，x+3y=51，求x。"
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
        "en": "det A=6−1=5; elimination gives x=(3×37−51)/5=12, y=(2×51−37)/5=13.",
        "zh": "det A=5，消元得 x=(3×37−51)/5=12，y=(2×51−37)/5=13。"
      }
    },
    {
      "id": "c20-t04-q13",
      "question": {
        "en": "For 2x+y=38, x+3y=54, find y.",
        "zh": "方程组 2x+y=38，x+3y=54，求y。"
      },
      "options": [
        {
          "en": "10.5",
          "zh": "10.5"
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
          "en": "17.5",
          "zh": "17.5"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "det A=6−1=5; elimination gives x=(3×38−54)/5=12, y=(2×54−38)/5=14.",
        "zh": "det A=5，消元得 x=(3×38−54)/5=12，y=(2×54−38)/5=14。"
      }
    },
    {
      "id": "c20-t04-q14",
      "question": {
        "en": "Find c so the system 12x+y=3, cx+2y=6 has infinitely many solutions.",
        "zh": "求 c，使方程组 12x+y=3，cx+2y=6 有无穷多解。"
      },
      "options": [
        {
          "en": "30",
          "zh": "30"
        },
        {
          "en": "24",
          "zh": "24"
        },
        {
          "en": "36",
          "zh": "36"
        },
        {
          "en": "18",
          "zh": "18"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The second row must equal twice the first, including the right-hand side: c=2×12=24.",
        "zh": "第二个方程必须为第一个方程的两倍，故 c=2×12=24。"
      }
    },
    {
      "id": "c20-t04-q15",
      "question": {
        "en": "For 2x+y=40, x+3y=55, find x.",
        "zh": "方程组 2x+y=40，x+3y=55，求x。"
      },
      "options": [
        {
          "en": "9.75",
          "zh": "9.75"
        },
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
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "det A=6−1=5; elimination gives x=(3×40−55)/5=13, y=(2×55−40)/5=14.",
        "zh": "det A=5，消元得 x=(3×40−55)/5=13，y=(2×55−40)/5=14。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Systems of equations",
        "zh": "1. 方程组"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For 2x+y=46, x+3y=63, find x.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>方程组 2x+y=46，x+3y=63，求x。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>det A=6−1=5; elimination gives x=(3×46−63)/5=15, y=(2×63−46)/5=16.</p><p><b>Answer: 15</b></p>",
        "zh": "<p>det A=5，消元得 x=(3×46−63)/5=15，y=(2×63−46)/5=16。</p><p><b>答案：15</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Systems of equations",
        "zh": "2. 方程组"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For 2x+y=47, x+3y=66, find y.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>方程组 2x+y=47，x+3y=66，求y。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>det A=6−1=5; elimination gives x=(3×47−66)/5=15, y=(2×66−47)/5=17.</p><p><b>Answer: 17</b></p>",
        "zh": "<p>det A=5，消元得 x=(3×47−66)/5=15，y=(2×66−47)/5=17。</p><p><b>答案：17</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Systems of equations",
        "zh": "3. 方程组"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find c so the system 15x+y=3, cx+2y=6 has infinitely many solutions.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>求 c，使方程组 15x+y=3，cx+2y=6 有无穷多解。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>The second row must equal twice the first, including the right-hand side: c=2×15=30.</p><p><b>Answer: 30</b></p>",
        "zh": "<p>第二个方程必须为第一个方程的两倍，故 c=2×15=30。</p><p><b>答案：30</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Systems of equations",
        "zh": "4. 方程组"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For 2x+y=49, x+3y=67, find x.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>方程组 2x+y=49，x+3y=67，求x。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>det A=6−1=5; elimination gives x=(3×49−67)/5=16, y=(2×67−49)/5=17.</p><p><b>Answer: 16</b></p>",
        "zh": "<p>det A=5，消元得 x=(3×49−67)/5=16，y=(2×67−49)/5=17。</p><p><b>答案：16</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Systems of equations",
        "zh": "5. 方程组"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For 2x+y=50, x+3y=70, find y.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>方程组 2x+y=50，x+3y=70，求y。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>det A=6−1=5; elimination gives x=(3×50−70)/5=16, y=(2×70−50)/5=18.</p><p><b>Answer: 18</b></p>",
        "zh": "<p>det A=5，消元得 x=(3×50−70)/5=16，y=(2×70−50)/5=18。</p><p><b>答案：18</b></p>"
      }
    }
  ],
  "references": []
};
