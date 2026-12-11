window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c04-t01"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c04-t03). It is not this FP1 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c04-t03）视频，并非本节 FP1 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Matrix operations · Explore 1",
        "zh": "矩阵运算 · 探究 1"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Eight adjustable scenarios with mathematical visualisation and worked reasoning.",
        "zh": "八组可切换参数情境，配数学图形及计算推理。"
      }
    },
    {
      "title": {
        "en": "Matrix operations · Explore 2",
        "zh": "矩阵运算 · 探究 2"
      },
      "src": "lab02.html",
      "embed": true,
      "description": {
        "en": "Eight adjustable scenarios with mathematical visualisation and worked reasoning.",
        "zh": "八组可切换参数情境，配数学图形及计算推理。"
      }
    }
  ],
  "notes": {
    "en": "<h2>Matrix operations</h2><h3>01 · Learning objectives</h3><ul><li>Explain and apply Matrix operations.</li></ul><h3>02 · Core concepts and derivation</h3><h4>4.1 Matrix operations</h4><p>Addition is entrywise for equal shapes; matrix multiplication uses row-by-column dot products, and the inner dimensions must match. Multiplication is generally not commutative.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\((AB)_{ij}=\\sum_k A_{ik}B_{kj},\\quad (m\\times n)(n\\times p)\\to m\\times p\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>A=[2, 1; 1, 3], B=[1, 2; 2, 1]. Find entry (1,1) of AB.</p><p>Compute AB=[4, 5; 7, 5] using row-by-column multiplication or entrywise addition, as appropriate. Entry=4.</p><p><b>Answer: 4</b></p><h4>Example 2</h4><p>A=[3, 1; 1, 4], B=[1, 2; 3, 1]. Find entry (2,1) of BA.</p><p>Compute BA=[5, 9; 10, 7] using row-by-column multiplication or entrywise addition, as appropriate. Entry=10.</p><p><b>Answer: 10</b></p><h4>Example 3</h4><p>A=[4, 1; 1, 5], B=[1, 2; 4, 1]. Find entry (1,2) of 2A+B.</p><p>Compute 2A+B=[9, 4; 6, 11] using row-by-column multiplication or entrywise addition, as appropriate. Entry=4.</p><p><b>Answer: 4</b></p><h4>Example 4</h4><p>A=[6, 1; 1, 7], B=[1, 2; 6, 1]. Find entry (1,1) of BA.</p><p>Compute BA=[8, 15; 37, 13] using row-by-column multiplication or entrywise addition, as appropriate. Entry=8.</p><p><b>Answer: 8</b></p><h3>04 · Common errors</h3><ul><li>Do not multiply corresponding entries to calculate AB.</li></ul><h3>05 · Independent practice</h3><p>Try the two learning modes: interactive exploration and one-question-at-a-time mastery practice. Then complete the original exam-style questions without looking at the solutions. Source alignment: textbook contents only.</p>",
    "zh": "<h2>矩阵运算</h2><h3>01 · 学习目标</h3><ul><li>理解并运用矩阵运算。</li></ul><h3>02 · 核心知识与推导思路</h3><h4>4.1 矩阵运算</h4><p>同型矩阵逐元素相加；矩阵乘法为行乘列，内维数须相等。矩阵乘法通常不可交换。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\((AB)_{ij}=\\sum_k A_{ik}B_{kj},\\quad (m\\times n)(n\\times p)\\to m\\times p\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>A=[2, 1; 1, 3], B=[1, 2; 2, 1]。求 AB 的第 1 行第 1 列元素。</p><p>按行乘列或逐元素加法计算 AB=[4, 5; 7, 5]，所求元素为 4。</p><p><b>答案: 4</b></p><h4>例题 2</h4><p>A=[3, 1; 1, 4], B=[1, 2; 3, 1]。求 BA 的第 2 行第 1 列元素。</p><p>按行乘列或逐元素加法计算 BA=[5, 9; 10, 7]，所求元素为 10。</p><p><b>答案: 10</b></p><h4>例题 3</h4><p>A=[4, 1; 1, 5], B=[1, 2; 4, 1]。求 2A+B 的第 1 行第 2 列元素。</p><p>按行乘列或逐元素加法计算 2A+B=[9, 4; 6, 11]，所求元素为 4。</p><p><b>答案: 4</b></p><h4>例题 4</h4><p>A=[6, 1; 1, 7], B=[1, 2; 6, 1]。求 BA 的第 1 行第 1 列元素。</p><p>按行乘列或逐元素加法计算 BA=[8, 15; 37, 13]，所求元素为 8。</p><p><b>答案: 8</b></p><h3>04 · 常见错误</h3><ul><li>计算 AB 不可逐元素相乘。</li></ul><h3>05 · 自主练习</h3><p>先通过互动实验探究，再逐题完成错题循环测评。独立做完原创考试风格练习后再看解析。教材依据仅为所提供的目录。</p>"
  },
  "quiz": [
    {
      "id": "c04-t01-q01",
      "question": {
        "en": "If A is 2×3 and B is 3×4, what is the shape of AB?",
        "zh": "A 为 2×3、B 为 3×4，AB 的维数？"
      },
      "options": [
        {
          "en": "3×3",
          "zh": "3×3"
        },
        {
          "en": "4×2",
          "zh": "4×2"
        },
        {
          "en": "Not defined",
          "zh": "无定义"
        },
        {
          "en": "2×4",
          "zh": "2×4"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Addition is entrywise for equal shapes; matrix multiplication uses row-by-column dot products, and the inner dimensions must match. Multiplication is generally not commutative. Do not multiply corresponding entries to calculate AB.",
        "zh": "同型矩阵逐元素相加；矩阵乘法为行乘列，内维数须相等。矩阵乘法通常不可交换。 计算 AB 不可逐元素相乘。"
      }
    },
    {
      "id": "c04-t01-q02",
      "question": {
        "en": "A=[8, 1; 1, 9], B=[1, 2; 8, 1]. Find entry (1,2) of AB.",
        "zh": "A=[8, 1; 1, 9], B=[1, 2; 8, 1]。求 AB 的第 1 行第 2 列元素。"
      },
      "options": [
        {
          "en": "-17",
          "zh": "-17"
        },
        {
          "en": "16",
          "zh": "16"
        },
        {
          "en": "18",
          "zh": "18"
        },
        {
          "en": "17",
          "zh": "17"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Compute AB=[16, 17; 73, 11] using row-by-column multiplication or entrywise addition, as appropriate. Entry=17.",
        "zh": "按行乘列或逐元素加法计算 AB=[16, 17; 73, 11]，所求元素为 17。"
      }
    },
    {
      "id": "c04-t01-q03",
      "question": {
        "en": "A=[2, 2; 1, 3], B=[2, 2; 2, 1]. Find entry (2,2) of BA.",
        "zh": "A=[2, 2; 1, 3], B=[2, 2; 2, 1]。求 BA 的第 2 行第 2 列元素。"
      },
      "options": [
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "7",
          "zh": "7"
        },
        {
          "en": "-7",
          "zh": "-7"
        },
        {
          "en": "8",
          "zh": "8"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Compute BA=[6, 10; 5, 7] using row-by-column multiplication or entrywise addition, as appropriate. Entry=7.",
        "zh": "按行乘列或逐元素加法计算 BA=[6, 10; 5, 7]，所求元素为 7。"
      }
    },
    {
      "id": "c04-t01-q04",
      "question": {
        "en": "A=[3, 2; 1, 4], B=[2, 2; 3, 1]. Find entry (1,1) of 2A+B.",
        "zh": "A=[3, 2; 1, 4], B=[2, 2; 3, 1]。求 2A+B 的第 1 行第 1 列元素。"
      },
      "options": [
        {
          "en": "8",
          "zh": "8"
        },
        {
          "en": "7",
          "zh": "7"
        },
        {
          "en": "9",
          "zh": "9"
        },
        {
          "en": "-8",
          "zh": "-8"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Compute 2A+B=[8, 6; 5, 9] using row-by-column multiplication or entrywise addition, as appropriate. Entry=8.",
        "zh": "按行乘列或逐元素加法计算 2A+B=[8, 6; 5, 9]，所求元素为 8。"
      }
    },
    {
      "id": "c04-t01-q05",
      "question": {
        "en": "A=[4, 2; 1, 5], B=[2, 2; 4, 1]. Find entry (2,1) of AB.",
        "zh": "A=[4, 2; 1, 5], B=[2, 2; 4, 1]。求 AB 的第 2 行第 1 列元素。"
      },
      "options": [
        {
          "en": "21",
          "zh": "21"
        },
        {
          "en": "23",
          "zh": "23"
        },
        {
          "en": "-22",
          "zh": "-22"
        },
        {
          "en": "22",
          "zh": "22"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Compute AB=[16, 10; 22, 7] using row-by-column multiplication or entrywise addition, as appropriate. Entry=22.",
        "zh": "按行乘列或逐元素加法计算 AB=[16, 10; 22, 7]，所求元素为 22。"
      }
    },
    {
      "id": "c04-t01-q06",
      "question": {
        "en": "A=[5, 2; 1, 6], B=[2, 2; 5, 1]. Find entry (1,2) of BA.",
        "zh": "A=[5, 2; 1, 6], B=[2, 2; 5, 1]。求 BA 的第 1 行第 2 列元素。"
      },
      "options": [
        {
          "en": "17",
          "zh": "17"
        },
        {
          "en": "15",
          "zh": "15"
        },
        {
          "en": "16",
          "zh": "16"
        },
        {
          "en": "-16",
          "zh": "-16"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Compute BA=[12, 16; 26, 16] using row-by-column multiplication or entrywise addition, as appropriate. Entry=16.",
        "zh": "按行乘列或逐元素加法计算 BA=[12, 16; 26, 16]，所求元素为 16。"
      }
    },
    {
      "id": "c04-t01-q07",
      "question": {
        "en": "A=[6, 2; 1, 7], B=[2, 2; 6, 1]. Find entry (2,2) of 2A+B.",
        "zh": "A=[6, 2; 1, 7], B=[2, 2; 6, 1]。求 2A+B 的第 2 行第 2 列元素。"
      },
      "options": [
        {
          "en": "15",
          "zh": "15"
        },
        {
          "en": "-15",
          "zh": "-15"
        },
        {
          "en": "14",
          "zh": "14"
        },
        {
          "en": "16",
          "zh": "16"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Compute 2A+B=[14, 6; 8, 15] using row-by-column multiplication or entrywise addition, as appropriate. Entry=15.",
        "zh": "按行乘列或逐元素加法计算 2A+B=[14, 6; 8, 15]，所求元素为 15。"
      }
    },
    {
      "id": "c04-t01-q08",
      "question": {
        "en": "A=[7, 2; 1, 8], B=[2, 2; 7, 1]. Find entry (1,1) of AB.",
        "zh": "A=[7, 2; 1, 8], B=[2, 2; 7, 1]。求 AB 的第 1 行第 1 列元素。"
      },
      "options": [
        {
          "en": "-28",
          "zh": "-28"
        },
        {
          "en": "29",
          "zh": "29"
        },
        {
          "en": "28",
          "zh": "28"
        },
        {
          "en": "27",
          "zh": "27"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Compute AB=[28, 16; 58, 10] using row-by-column multiplication or entrywise addition, as appropriate. Entry=28.",
        "zh": "按行乘列或逐元素加法计算 AB=[28, 16; 58, 10]，所求元素为 28。"
      }
    },
    {
      "id": "c04-t01-q09",
      "question": {
        "en": "A=[8, 2; 1, 9], B=[2, 2; 8, 1]. Find entry (2,1) of BA.",
        "zh": "A=[8, 2; 1, 9], B=[2, 2; 8, 1]。求 BA 的第 2 行第 1 列元素。"
      },
      "options": [
        {
          "en": "65",
          "zh": "65"
        },
        {
          "en": "66",
          "zh": "66"
        },
        {
          "en": "64",
          "zh": "64"
        },
        {
          "en": "-65",
          "zh": "-65"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Compute BA=[18, 22; 65, 25] using row-by-column multiplication or entrywise addition, as appropriate. Entry=65.",
        "zh": "按行乘列或逐元素加法计算 BA=[18, 22; 65, 25]，所求元素为 65。"
      }
    },
    {
      "id": "c04-t01-q10",
      "question": {
        "en": "A=[2, 3; 1, 3], B=[3, 2; 2, 1]. Find entry (1,2) of 2A+B.",
        "zh": "A=[2, 3; 1, 3], B=[3, 2; 2, 1]。求 2A+B 的第 1 行第 2 列元素。"
      },
      "options": [
        {
          "en": "8",
          "zh": "8"
        },
        {
          "en": "9",
          "zh": "9"
        },
        {
          "en": "7",
          "zh": "7"
        },
        {
          "en": "-8",
          "zh": "-8"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Compute 2A+B=[7, 8; 4, 7] using row-by-column multiplication or entrywise addition, as appropriate. Entry=8.",
        "zh": "按行乘列或逐元素加法计算 2A+B=[7, 8; 4, 7]，所求元素为 8。"
      }
    },
    {
      "id": "c04-t01-q11",
      "question": {
        "en": "A=[3, 3; 1, 4], B=[3, 2; 3, 1]. Find entry (2,2) of AB.",
        "zh": "A=[3, 3; 1, 4], B=[3, 2; 3, 1]。求 AB 的第 2 行第 2 列元素。"
      },
      "options": [
        {
          "en": "7",
          "zh": "7"
        },
        {
          "en": "5",
          "zh": "5"
        },
        {
          "en": "-6",
          "zh": "-6"
        },
        {
          "en": "6",
          "zh": "6"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Compute AB=[18, 9; 15, 6] using row-by-column multiplication or entrywise addition, as appropriate. Entry=6.",
        "zh": "按行乘列或逐元素加法计算 AB=[18, 9; 15, 6]，所求元素为 6。"
      }
    },
    {
      "id": "c04-t01-q12",
      "question": {
        "en": "A=[4, 3; 1, 5], B=[3, 2; 4, 1]. Find entry (1,1) of BA.",
        "zh": "A=[4, 3; 1, 5], B=[3, 2; 4, 1]。求 BA 的第 1 行第 1 列元素。"
      },
      "options": [
        {
          "en": "15",
          "zh": "15"
        },
        {
          "en": "13",
          "zh": "13"
        },
        {
          "en": "14",
          "zh": "14"
        },
        {
          "en": "-14",
          "zh": "-14"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Compute BA=[14, 19; 17, 17] using row-by-column multiplication or entrywise addition, as appropriate. Entry=14.",
        "zh": "按行乘列或逐元素加法计算 BA=[14, 19; 17, 17]，所求元素为 14。"
      }
    },
    {
      "id": "c04-t01-q13",
      "question": {
        "en": "A=[5, 3; 1, 6], B=[3, 2; 5, 1]. Find entry (2,1) of 2A+B.",
        "zh": "A=[5, 3; 1, 6], B=[3, 2; 5, 1]。求 2A+B 的第 2 行第 1 列元素。"
      },
      "options": [
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "8",
          "zh": "8"
        },
        {
          "en": "-7",
          "zh": "-7"
        },
        {
          "en": "7",
          "zh": "7"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Compute 2A+B=[13, 8; 7, 13] using row-by-column multiplication or entrywise addition, as appropriate. Entry=7.",
        "zh": "按行乘列或逐元素加法计算 2A+B=[13, 8; 7, 13]，所求元素为 7。"
      }
    },
    {
      "id": "c04-t01-q14",
      "question": {
        "en": "A=[6, 3; 1, 7], B=[3, 2; 6, 1]. Find entry (1,2) of AB.",
        "zh": "A=[6, 3; 1, 7], B=[3, 2; 6, 1]。求 AB 的第 1 行第 2 列元素。"
      },
      "options": [
        {
          "en": "16",
          "zh": "16"
        },
        {
          "en": "14",
          "zh": "14"
        },
        {
          "en": "15",
          "zh": "15"
        },
        {
          "en": "-15",
          "zh": "-15"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Compute AB=[36, 15; 45, 9] using row-by-column multiplication or entrywise addition, as appropriate. Entry=15.",
        "zh": "按行乘列或逐元素加法计算 AB=[36, 15; 45, 9]，所求元素为 15。"
      }
    },
    {
      "id": "c04-t01-q15",
      "question": {
        "en": "A=[7, 3; 1, 8], B=[3, 2; 7, 1]. Find entry (2,2) of BA.",
        "zh": "A=[7, 3; 1, 8], B=[3, 2; 7, 1]。求 BA 的第 2 行第 2 列元素。"
      },
      "options": [
        {
          "en": "28",
          "zh": "28"
        },
        {
          "en": "-29",
          "zh": "-29"
        },
        {
          "en": "30",
          "zh": "30"
        },
        {
          "en": "29",
          "zh": "29"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Compute BA=[23, 25; 50, 29] using row-by-column multiplication or entrywise addition, as appropriate. Entry=29.",
        "zh": "按行乘列或逐元素加法计算 BA=[23, 25; 50, 29]，所求元素为 29。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Matrix operations",
        "zh": "1. 矩阵运算"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A=[5, 5; 1, 6], B=[5, 2; 5, 1]. Find entry (2,2) of BA.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>A=[5, 5; 1, 6], B=[5, 2; 5, 1]。求 BA 的第 2 行第 2 列元素。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\((AB)_{ij}=\\sum_k A_{ik}B_{kj},\\quad (m\\times n)(n\\times p)\\to m\\times p\\)</p><p>Compute BA=[27, 37; 26, 31] using row-by-column multiplication or entrywise addition, as appropriate. Entry=31.</p><p><b>Answer: 31</b></p>",
        "zh": "<p><b>方法:</b> \\((AB)_{ij}=\\sum_k A_{ik}B_{kj},\\quad (m\\times n)(n\\times p)\\to m\\times p\\)</p><p>按行乘列或逐元素加法计算 BA=[27, 37; 26, 31]，所求元素为 31。</p><p><b>答案: 31</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Matrix operations",
        "zh": "2. 矩阵运算"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A=[6, 5; 1, 7], B=[5, 2; 6, 1]. Find entry (1,1) of 2A+B.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>A=[6, 5; 1, 7], B=[5, 2; 6, 1]。求 2A+B 的第 1 行第 1 列元素。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\((AB)_{ij}=\\sum_k A_{ik}B_{kj},\\quad (m\\times n)(n\\times p)\\to m\\times p\\)</p><p>Compute 2A+B=[17, 12; 8, 15] using row-by-column multiplication or entrywise addition, as appropriate. Entry=17.</p><p><b>Answer: 17</b></p>",
        "zh": "<p><b>方法:</b> \\((AB)_{ij}=\\sum_k A_{ik}B_{kj},\\quad (m\\times n)(n\\times p)\\to m\\times p\\)</p><p>按行乘列或逐元素加法计算 2A+B=[17, 12; 8, 15]，所求元素为 17。</p><p><b>答案: 17</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Matrix operations",
        "zh": "3. 矩阵运算"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A=[7, 5; 1, 8], B=[5, 2; 7, 1]. Find entry (2,1) of AB.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>A=[7, 5; 1, 8], B=[5, 2; 7, 1]。求 AB 的第 2 行第 1 列元素。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\((AB)_{ij}=\\sum_k A_{ik}B_{kj},\\quad (m\\times n)(n\\times p)\\to m\\times p\\)</p><p>Compute AB=[70, 19; 61, 10] using row-by-column multiplication or entrywise addition, as appropriate. Entry=61.</p><p><b>Answer: 61</b></p>",
        "zh": "<p><b>方法:</b> \\((AB)_{ij}=\\sum_k A_{ik}B_{kj},\\quad (m\\times n)(n\\times p)\\to m\\times p\\)</p><p>按行乘列或逐元素加法计算 AB=[70, 19; 61, 10]，所求元素为 61。</p><p><b>答案: 61</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Matrix operations",
        "zh": "4. 矩阵运算"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A=[8, 5; 1, 9], B=[5, 2; 8, 1]. Find entry (1,2) of BA.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>A=[8, 5; 1, 9], B=[5, 2; 8, 1]。求 BA 的第 1 行第 2 列元素。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\((AB)_{ij}=\\sum_k A_{ik}B_{kj},\\quad (m\\times n)(n\\times p)\\to m\\times p\\)</p><p>Compute BA=[42, 43; 65, 49] using row-by-column multiplication or entrywise addition, as appropriate. Entry=43.</p><p><b>Answer: 43</b></p>",
        "zh": "<p><b>方法:</b> \\((AB)_{ij}=\\sum_k A_{ik}B_{kj},\\quad (m\\times n)(n\\times p)\\to m\\times p\\)</p><p>按行乘列或逐元素加法计算 BA=[42, 43; 65, 49]，所求元素为 43。</p><p><b>答案: 43</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Matrix operations",
        "zh": "5. 矩阵运算"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A=[2, 1; 1, 3], B=[1, 2; 2, 1]. Find entry (2,2) of 2A+B.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>A=[2, 1; 1, 3], B=[1, 2; 2, 1]。求 2A+B 的第 2 行第 2 列元素。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\((AB)_{ij}=\\sum_k A_{ik}B_{kj},\\quad (m\\times n)(n\\times p)\\to m\\times p\\)</p><p>Compute 2A+B=[5, 4; 4, 7] using row-by-column multiplication or entrywise addition, as appropriate. Entry=7.</p><p><b>Answer: 7</b></p>",
        "zh": "<p><b>方法:</b> \\((AB)_{ij}=\\sum_k A_{ik}B_{kj},\\quad (m\\times n)(n\\times p)\\to m\\times p\\)</p><p>按行乘列或逐元素加法计算 2A+B=[5, 4; 4, 7]，所求元素为 7。</p><p><b>答案: 7</b></p>"
      }
    }
  ],
  "references": []
};
