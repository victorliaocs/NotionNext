window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c04-t04"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c05-review). It is not this FP1 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c05-review）视频，并非本节 FP1 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Matrix transformations · Explore 1",
        "zh": "矩阵变换 · 探究 1"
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
        "en": "Matrix transformations · Explore 2",
        "zh": "矩阵变换 · 探究 2"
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
    "en": "<h2>Matrix transformations</h2><h3>01 · Learning objectives</h3><ul><li>Explain and apply Matrix transformations.</li></ul><h3>02 · Core concepts and derivation</h3><h4>4.4 Matrix transformations</h4><p>The columns of a 2×2 transformation matrix are the images of the basis vectors. Composition applies the rightmost matrix first. The magnitude of the determinant is the area scale factor.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\mathbf v\\mapsto A\\mathbf v,\\quad R_\\theta=\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix},\\quad k_{area}=|\\det A|\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>A linear map has matrix A=[2, 1; 1, 3]. Find the area scale factor.</p><p>Area factor=|det A|=|5|=5.</p><p><b>Answer: 5</b></p><h4>Example 2</h4><p>A=[3, 1; 1, 4] maps point (1,1) to (u,v). Find u.</p><p>Multiply A by the column vector: image=[4; 5].</p><p><b>Answer: 4</b></p><h4>Example 3</h4><p>A=[4, 1; 1, 5], B=[1, 2; 4, 1]. Apply A then B to (1,1). Find the final y-coordinate.</p><p>Use BA, not AB. BA·[1; 1]=[17; 26].</p><p><b>Answer: 26</b></p><h4>Example 4</h4><p>Rotate (6,1) anticlockwise by 90° about the origin. Find the new x-coordinate.</p><p>Use R=[0,−1; 1,0]; R·(6,1)ᵀ=(-1,6)ᵀ.</p><p><b>Answer: -1</b></p><h3>04 · Common errors</h3><ul><li>AB applies B first, then A, for column vectors.</li></ul><h3>05 · Independent practice</h3><p>Try the two learning modes: interactive exploration and one-question-at-a-time mastery practice. Then complete the original exam-style questions without looking at the solutions. Source alignment: textbook contents only.</p>",
    "zh": "<h2>矩阵变换</h2><h3>01 · 学习目标</h3><ul><li>理解并运用矩阵变换。</li></ul><h3>02 · 核心知识与推导思路</h3><h4>4.4 矩阵变换</h4><p>二阶变换矩阵的列是基向量的像。复合变换先执行最右边的矩阵。行列式绝对值为面积缩放因子。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\mathbf v\\mapsto A\\mathbf v,\\quad R_\\theta=\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix},\\quad k_{area}=|\\det A|\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>线性变换矩阵 A=[2, 1; 1, 3]，求面积缩放倍数。</p><p>面积倍数=|det A|=|5|=5。</p><p><b>答案: 5</b></p><h4>例题 2</h4><p>A=[3, 1; 1, 4] 将点 (1,1) 变换为 (u,v)，求 u。</p><p>矩阵乘列向量，像为 [4; 5]。</p><p><b>答案: 4</b></p><h4>例题 3</h4><p>A=[4, 1; 1, 5], B=[1, 2; 4, 1]。对 (1,1) 先做 A 再做 B，求最终纵坐标。</p><p>使用 BA 而非 AB，BA·[1; 1]=[17; 26]。</p><p><b>答案: 26</b></p><h4>例题 4</h4><p>点 (6,1) 绕原点逆时针旋转 90°，求新横坐标。</p><p>使用 R=[0,−1; 1,0]，矩阵乘列向量得 (-1,6)ᵀ。</p><p><b>答案: -1</b></p><h3>04 · 常见错误</h3><ul><li>使用列向量时 AB 先执行 B 再执行 A。</li></ul><h3>05 · 自主练习</h3><p>先通过互动实验探究，再逐题完成错题循环测评。独立做完原创考试风格练习后再看解析。教材依据仅为所提供的目录。</p>"
  },
  "quiz": [
    {
      "id": "c04-t04-q01",
      "question": {
        "en": "What is the area scale factor of A?",
        "zh": "矩阵 A 的面积缩放因子？"
      },
      "options": [
        {
          "en": "det A² (in general)",
          "zh": "一般为平方"
        },
        {
          "en": "|det A|",
          "zh": "|det A|"
        },
        {
          "en": "1/det A",
          "zh": "1/det A"
        },
        {
          "en": "trace A",
          "zh": "trace A"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The columns of a 2×2 transformation matrix are the images of the basis vectors. Composition applies the rightmost matrix first. The magnitude of the determinant is the area scale factor. AB applies B first, then A, for column vectors.",
        "zh": "二阶变换矩阵的列是基向量的像。复合变换先执行最右边的矩阵。行列式绝对值为面积缩放因子。 使用列向量时 AB 先执行 B 再执行 A。"
      }
    },
    {
      "id": "c04-t04-q02",
      "question": {
        "en": "A linear map has matrix A=[8, 1; 1, 9]. Find the area scale factor.",
        "zh": "线性变换矩阵 A=[8, 1; 1, 9]，求面积缩放倍数。"
      },
      "options": [
        {
          "en": "-71",
          "zh": "-71"
        },
        {
          "en": "72",
          "zh": "72"
        },
        {
          "en": "71",
          "zh": "71"
        },
        {
          "en": "70",
          "zh": "70"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Area factor=|det A|=|71|=71.",
        "zh": "面积倍数=|det A|=|71|=71。"
      }
    },
    {
      "id": "c04-t04-q03",
      "question": {
        "en": "A=[2, 2; 1, 3] maps point (2,1) to (u,v). Find u.",
        "zh": "A=[2, 2; 1, 3] 将点 (2,1) 变换为 (u,v)，求 u。"
      },
      "options": [
        {
          "en": "5",
          "zh": "5"
        },
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "7",
          "zh": "7"
        },
        {
          "en": "-6",
          "zh": "-6"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Multiply A by the column vector: image=[6; 5].",
        "zh": "矩阵乘列向量，像为 [6; 5]。"
      }
    },
    {
      "id": "c04-t04-q04",
      "question": {
        "en": "A=[3, 2; 1, 4], B=[2, 2; 3, 1]. Apply A then B to (2,1). Find the final y-coordinate.",
        "zh": "A=[3, 2; 1, 4], B=[2, 2; 3, 1]。对 (2,1) 先做 A 再做 B，求最终纵坐标。"
      },
      "options": [
        {
          "en": "31",
          "zh": "31"
        },
        {
          "en": "-30",
          "zh": "-30"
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
      "correct": 2,
      "explanation": {
        "en": "Use BA, not AB. BA·[2; 1]=[28; 30].",
        "zh": "使用 BA 而非 AB，BA·[2; 1]=[28; 30]。"
      }
    },
    {
      "id": "c04-t04-q05",
      "question": {
        "en": "Rotate (4,2) anticlockwise by 90° about the origin. Find the new x-coordinate.",
        "zh": "点 (4,2) 绕原点逆时针旋转 90°，求新横坐标。"
      },
      "options": [
        {
          "en": "-3",
          "zh": "-3"
        },
        {
          "en": "2",
          "zh": "2"
        },
        {
          "en": "-2",
          "zh": "-2"
        },
        {
          "en": "-1",
          "zh": "-1"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Use R=[0,−1; 1,0]; R·(4,2)ᵀ=(-2,4)ᵀ.",
        "zh": "使用 R=[0,−1; 1,0]，矩阵乘列向量得 (-2,4)ᵀ。"
      }
    },
    {
      "id": "c04-t04-q06",
      "question": {
        "en": "A=[5, 2; 1, 6] maps point (2,1) to (u,v). Find u.",
        "zh": "A=[5, 2; 1, 6] 将点 (2,1) 变换为 (u,v)，求 u。"
      },
      "options": [
        {
          "en": "-12",
          "zh": "-12"
        },
        {
          "en": "13",
          "zh": "13"
        },
        {
          "en": "11",
          "zh": "11"
        },
        {
          "en": "12",
          "zh": "12"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Multiply A by the column vector: image=[12; 8].",
        "zh": "矩阵乘列向量，像为 [12; 8]。"
      }
    },
    {
      "id": "c04-t04-q07",
      "question": {
        "en": "A=[6, 2; 1, 7], B=[2, 2; 6, 1]. Apply A then B to (2,1). Find the final y-coordinate.",
        "zh": "A=[6, 2; 1, 7], B=[2, 2; 6, 1]。对 (2,1) 先做 A 再做 B，求最终纵坐标。"
      },
      "options": [
        {
          "en": "93",
          "zh": "93"
        },
        {
          "en": "94",
          "zh": "94"
        },
        {
          "en": "92",
          "zh": "92"
        },
        {
          "en": "-93",
          "zh": "-93"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Use BA, not AB. BA·[2; 1]=[46; 93].",
        "zh": "使用 BA 而非 AB，BA·[2; 1]=[46; 93]。"
      }
    },
    {
      "id": "c04-t04-q08",
      "question": {
        "en": "A linear map has matrix A=[7, 2; 1, 8]. Find the area scale factor.",
        "zh": "线性变换矩阵 A=[7, 2; 1, 8]，求面积缩放倍数。"
      },
      "options": [
        {
          "en": "54",
          "zh": "54"
        },
        {
          "en": "-54",
          "zh": "-54"
        },
        {
          "en": "55",
          "zh": "55"
        },
        {
          "en": "53",
          "zh": "53"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Area factor=|det A|=|54|=54.",
        "zh": "面积倍数=|det A|=|54|=54。"
      }
    },
    {
      "id": "c04-t04-q09",
      "question": {
        "en": "A=[8, 2; 1, 9] maps point (2,1) to (u,v). Find u.",
        "zh": "A=[8, 2; 1, 9] 将点 (2,1) 变换为 (u,v)，求 u。"
      },
      "options": [
        {
          "en": "18",
          "zh": "18"
        },
        {
          "en": "19",
          "zh": "19"
        },
        {
          "en": "17",
          "zh": "17"
        },
        {
          "en": "-18",
          "zh": "-18"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Multiply A by the column vector: image=[18; 11].",
        "zh": "矩阵乘列向量，像为 [18; 11]。"
      }
    },
    {
      "id": "c04-t04-q10",
      "question": {
        "en": "Rotate (2,3) anticlockwise by 90° about the origin. Find the new x-coordinate.",
        "zh": "点 (2,3) 绕原点逆时针旋转 90°，求新横坐标。"
      },
      "options": [
        {
          "en": "-3",
          "zh": "-3"
        },
        {
          "en": "-2",
          "zh": "-2"
        },
        {
          "en": "-4",
          "zh": "-4"
        },
        {
          "en": "3",
          "zh": "3"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Use R=[0,−1; 1,0]; R·(2,3)ᵀ=(-3,2)ᵀ.",
        "zh": "使用 R=[0,−1; 1,0]，矩阵乘列向量得 (-3,2)ᵀ。"
      }
    },
    {
      "id": "c04-t04-q11",
      "question": {
        "en": "A linear map has matrix A=[3, 3; 1, 4]. Find the area scale factor.",
        "zh": "线性变换矩阵 A=[3, 3; 1, 4]，求面积缩放倍数。"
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
          "en": "10",
          "zh": "10"
        },
        {
          "en": "-9",
          "zh": "-9"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Area factor=|det A|=|9|=9.",
        "zh": "面积倍数=|det A|=|9|=9。"
      }
    },
    {
      "id": "c04-t04-q12",
      "question": {
        "en": "A=[4, 3; 1, 5] maps point (3,1) to (u,v). Find u.",
        "zh": "A=[4, 3; 1, 5] 将点 (3,1) 变换为 (u,v)，求 u。"
      },
      "options": [
        {
          "en": "-15",
          "zh": "-15"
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
          "en": "16",
          "zh": "16"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Multiply A by the column vector: image=[15; 8].",
        "zh": "矩阵乘列向量，像为 [15; 8]。"
      }
    },
    {
      "id": "c04-t04-q13",
      "question": {
        "en": "A=[5, 3; 1, 6], B=[3, 2; 5, 1]. Apply A then B to (3,1). Find the final y-coordinate.",
        "zh": "A=[5, 3; 1, 6], B=[3, 2; 5, 1]。对 (3,1) 先做 A 再做 B，求最终纵坐标。"
      },
      "options": [
        {
          "en": "99",
          "zh": "99"
        },
        {
          "en": "100",
          "zh": "100"
        },
        {
          "en": "98",
          "zh": "98"
        },
        {
          "en": "-99",
          "zh": "-99"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Use BA, not AB. BA·[3; 1]=[72; 99].",
        "zh": "使用 BA 而非 AB，BA·[3; 1]=[72; 99]。"
      }
    },
    {
      "id": "c04-t04-q14",
      "question": {
        "en": "A linear map has matrix A=[6, 3; 1, 7]. Find the area scale factor.",
        "zh": "线性变换矩阵 A=[6, 3; 1, 7]，求面积缩放倍数。"
      },
      "options": [
        {
          "en": "40",
          "zh": "40"
        },
        {
          "en": "38",
          "zh": "38"
        },
        {
          "en": "-39",
          "zh": "-39"
        },
        {
          "en": "39",
          "zh": "39"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Area factor=|det A|=|39|=39.",
        "zh": "面积倍数=|det A|=|39|=39。"
      }
    },
    {
      "id": "c04-t04-q15",
      "question": {
        "en": "Rotate (7,3) anticlockwise by 90° about the origin. Find the new x-coordinate.",
        "zh": "点 (7,3) 绕原点逆时针旋转 90°，求新横坐标。"
      },
      "options": [
        {
          "en": "-4",
          "zh": "-4"
        },
        {
          "en": "-2",
          "zh": "-2"
        },
        {
          "en": "-3",
          "zh": "-3"
        },
        {
          "en": "3",
          "zh": "3"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Use R=[0,−1; 1,0]; R·(7,3)ᵀ=(-3,7)ᵀ.",
        "zh": "使用 R=[0,−1; 1,0]，矩阵乘列向量得 (-3,7)ᵀ。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Matrix transformations",
        "zh": "1. 矩阵变换"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A=[5, 5; 1, 6] maps point (5,1) to (u,v). Find u.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>A=[5, 5; 1, 6] 将点 (5,1) 变换为 (u,v)，求 u。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\mathbf v\\mapsto A\\mathbf v,\\quad R_\\theta=\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix},\\quad k_{area}=|\\det A|\\)</p><p>Multiply A by the column vector: image=[30; 11].</p><p><b>Answer: 30</b></p>",
        "zh": "<p><b>方法:</b> \\(\\mathbf v\\mapsto A\\mathbf v,\\quad R_\\theta=\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix},\\quad k_{area}=|\\det A|\\)</p><p>矩阵乘列向量，像为 [30; 11]。</p><p><b>答案: 30</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Matrix transformations",
        "zh": "2. 矩阵变换"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A=[6, 5; 1, 7], B=[5, 2; 6, 1]. Apply A then B to (5,1). Find the final y-coordinate.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>A=[6, 5; 1, 7], B=[5, 2; 6, 1]。对 (5,1) 先做 A 再做 B，求最终纵坐标。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\mathbf v\\mapsto A\\mathbf v,\\quad R_\\theta=\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix},\\quad k_{area}=|\\det A|\\)</p><p>Use BA, not AB. BA·[5; 1]=[199; 222].</p><p><b>Answer: 222</b></p>",
        "zh": "<p><b>方法:</b> \\(\\mathbf v\\mapsto A\\mathbf v,\\quad R_\\theta=\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix},\\quad k_{area}=|\\det A|\\)</p><p>使用 BA 而非 AB，BA·[5; 1]=[199; 222]。</p><p><b>答案: 222</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Matrix transformations",
        "zh": "3. 矩阵变换"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A linear map has matrix A=[7, 5; 1, 8]. Find the area scale factor.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>线性变换矩阵 A=[7, 5; 1, 8]，求面积缩放倍数。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\mathbf v\\mapsto A\\mathbf v,\\quad R_\\theta=\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix},\\quad k_{area}=|\\det A|\\)</p><p>Area factor=|det A|=|51|=51.</p><p><b>Answer: 51</b></p>",
        "zh": "<p><b>方法:</b> \\(\\mathbf v\\mapsto A\\mathbf v,\\quad R_\\theta=\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix},\\quad k_{area}=|\\det A|\\)</p><p>面积倍数=|det A|=|51|=51。</p><p><b>答案: 51</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Matrix transformations",
        "zh": "4. 矩阵变换"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Rotate (8,5) anticlockwise by 90° about the origin. Find the new x-coordinate.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>点 (8,5) 绕原点逆时针旋转 90°，求新横坐标。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\mathbf v\\mapsto A\\mathbf v,\\quad R_\\theta=\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix},\\quad k_{area}=|\\det A|\\)</p><p>Use R=[0,−1; 1,0]; R·(8,5)ᵀ=(-5,8)ᵀ.</p><p><b>Answer: -5</b></p>",
        "zh": "<p><b>方法:</b> \\(\\mathbf v\\mapsto A\\mathbf v,\\quad R_\\theta=\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix},\\quad k_{area}=|\\det A|\\)</p><p>使用 R=[0,−1; 1,0]，矩阵乘列向量得 (-5,8)ᵀ。</p><p><b>答案: -5</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Matrix transformations",
        "zh": "5. 矩阵变换"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A=[2, 1; 1, 3], B=[1, 2; 2, 1]. Apply A then B to (1,1). Find the final y-coordinate.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>A=[2, 1; 1, 3], B=[1, 2; 2, 1]。对 (1,1) 先做 A 再做 B，求最终纵坐标。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\mathbf v\\mapsto A\\mathbf v,\\quad R_\\theta=\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix},\\quad k_{area}=|\\det A|\\)</p><p>Use BA, not AB. BA·[1; 1]=[11; 10].</p><p><b>Answer: 10</b></p>",
        "zh": "<p><b>方法:</b> \\(\\mathbf v\\mapsto A\\mathbf v,\\quad R_\\theta=\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix},\\quad k_{area}=|\\det A|\\)</p><p>使用 BA 而非 AB，BA·[1; 1]=[11; 10]。</p><p><b>答案: 10</b></p>"
      }
    }
  ],
  "references": []
};
