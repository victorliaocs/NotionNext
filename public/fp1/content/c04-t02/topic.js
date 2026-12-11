window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c04-t02"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c04-t04). It is not this FP1 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c04-t04）视频，并非本节 FP1 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "The inverse matrix · Explore 1",
        "zh": "逆矩阵 · 探究 1"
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
        "en": "The inverse matrix · Explore 2",
        "zh": "逆矩阵 · 探究 2"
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
    "en": "<h2>The inverse matrix</h2><h3>01 · Learning objectives</h3><ul><li>Explain and apply The inverse matrix.</li></ul><h3>02 · Core concepts and derivation</h3><h4>4.2 The inverse matrix</h4><p>A square matrix is invertible precisely when its determinant is nonzero. For a 2×2 matrix swap diagonal entries and negate off-diagonal entries, then divide by the determinant. Use inverse matrices to solve linear systems.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(A^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix},\\quad X=A^{-1}B\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>A=[2, 1; 1, 3]. Find entry (1,1) of A⁻¹.</p><p>det A=5. Swap the diagonal and negate off-diagonal entries; divide by 5: A⁻¹=[3/5, -1/5; -1/5, 2/5].</p><p><b>Answer: 3/5</b></p><h4>Example 2</h4><p>A=[3, 1; 1, 4]. Find entry (2,1) of A⁻¹.</p><p>det A=11. Swap the diagonal and negate off-diagonal entries; divide by 11: A⁻¹=[4/11, -1/11; -1/11, 3/11].</p><p><b>Answer: -1/11</b></p><h4>Example 3</h4><p>A=[4, 1; 1, 5], AX=[8; 21]. Find component 1 of X.</p><p>det A=19, A⁻¹=[5/19, -1/19; -1/19, 4/19]; X=A⁻¹·[8; 21]=[1; 4].</p><p><b>Answer: 1</b></p><h4>Example 4</h4><p>A=[6, 1; 1, 7]. Find entry (1,1) of A⁻¹.</p><p>det A=41. Swap the diagonal and negate off-diagonal entries; divide by 41: A⁻¹=[7/41, -1/41; -1/41, 6/41].</p><p><b>Answer: 7/41</b></p><h3>04 · Common errors</h3><ul><li>A singular matrix has no inverse. (AB)⁻¹=B⁻¹A⁻¹.</li></ul><h3>05 · Independent practice</h3><p>Try the two learning modes: interactive exploration and one-question-at-a-time mastery practice. Then complete the original exam-style questions without looking at the solutions. Source alignment: textbook contents only.</p>",
    "zh": "<h2>逆矩阵</h2><h3>01 · 学习目标</h3><ul><li>理解并运用逆矩阵。</li></ul><h3>02 · 核心知识与推导思路</h3><h4>4.2 逆矩阵</h4><p>方阵可逆当且仅当行列式非零；二阶逆矩阵交换主对角元素、非对角元素变号，再除以行列式。可用逆矩阵解线性方程组。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(A^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix},\\quad X=A^{-1}B\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>A=[2, 1; 1, 3]，求 A⁻¹ 的第 1 行第 1 列元素。</p><p>det A=5；交换对角元素、非对角元素变号，再除以 5，得 A⁻¹=[3/5, -1/5; -1/5, 2/5]。</p><p><b>答案: 3/5</b></p><h4>例题 2</h4><p>A=[3, 1; 1, 4]，求 A⁻¹ 的第 2 行第 1 列元素。</p><p>det A=11；交换对角元素、非对角元素变号，再除以 11，得 A⁻¹=[4/11, -1/11; -1/11, 3/11]。</p><p><b>答案: -1/11</b></p><h4>例题 3</h4><p>A=[4, 1; 1, 5]，AX=[8; 21]，求 X 的第 1 个分量。</p><p>det A=19，A⁻¹=[5/19, -1/19; -1/19, 4/19]；X=A⁻¹·[8; 21]=[1; 4]。</p><p><b>答案: 1</b></p><h4>例题 4</h4><p>A=[6, 1; 1, 7]，求 A⁻¹ 的第 1 行第 1 列元素。</p><p>det A=41；交换对角元素、非对角元素变号，再除以 41，得 A⁻¹=[7/41, -1/41; -1/41, 6/41]。</p><p><b>答案: 7/41</b></p><h3>04 · 常见错误</h3><ul><li>奇异矩阵无逆；乘积求逆需要反转顺序。</li></ul><h3>05 · 自主练习</h3><p>先通过互动实验探究，再逐题完成错题循环测评。独立做完原创考试风格练习后再看解析。教材依据仅为所提供的目录。</p>"
  },
  "quiz": [
    {
      "id": "c04-t02-q01",
      "question": {
        "en": "When is a square matrix invertible?",
        "zh": "方阵何时可逆？"
      },
      "options": [
        {
          "en": "det A≠0",
          "zh": "det A≠0"
        },
        {
          "en": "det A=0",
          "zh": "det A=0"
        },
        {
          "en": "All entries nonzero",
          "zh": "全非零"
        },
        {
          "en": "All entries positive",
          "zh": "全为正"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "A square matrix is invertible precisely when its determinant is nonzero. For a 2×2 matrix swap diagonal entries and negate off-diagonal entries, then divide by the determinant. Use inverse matrices to solve linear systems. A singular matrix has no inverse. (AB)⁻¹=B⁻¹A⁻¹.",
        "zh": "方阵可逆当且仅当行列式非零；二阶逆矩阵交换主对角元素、非对角元素变号，再除以行列式。可用逆矩阵解线性方程组。 奇异矩阵无逆；乘积求逆需要反转顺序。"
      }
    },
    {
      "id": "c04-t02-q02",
      "question": {
        "en": "A=[8, 1; 1, 9]. Find entry (1,2) of A⁻¹.",
        "zh": "A=[8, 1; 1, 9]，求 A⁻¹ 的第 1 行第 2 列元素。"
      },
      "options": [
        {
          "en": "-72/71",
          "zh": "-72/71"
        },
        {
          "en": "1/71",
          "zh": "1/71"
        },
        {
          "en": "70/71",
          "zh": "70/71"
        },
        {
          "en": "-1/71",
          "zh": "-1/71"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "det A=71. Swap the diagonal and negate off-diagonal entries; divide by 71: A⁻¹=[9/71, -1/71; -1/71, 8/71].",
        "zh": "det A=71；交换对角元素、非对角元素变号，再除以 71，得 A⁻¹=[9/71, -1/71; -1/71, 8/71]。"
      }
    },
    {
      "id": "c04-t02-q03",
      "question": {
        "en": "A=[2, 2; 1, 3]. Find entry (2,2) of A⁻¹.",
        "zh": "A=[2, 2; 1, 3]，求 A⁻¹ 的第 2 行第 2 列元素。"
      },
      "options": [
        {
          "en": "-1/2",
          "zh": "-1/2"
        },
        {
          "en": "1/2",
          "zh": "1/2"
        },
        {
          "en": "3/2",
          "zh": "3/2"
        },
        {
          "en": "1",
          "zh": "1"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "det A=4. Swap the diagonal and negate off-diagonal entries; divide by 4: A⁻¹=[3/4, -1/2; -1/4, 1/2].",
        "zh": "det A=4；交换对角元素、非对角元素变号，再除以 4，得 A⁻¹=[3/4, -1/2; -1/4, 1/2]。"
      }
    },
    {
      "id": "c04-t02-q04",
      "question": {
        "en": "A=[3, 2; 1, 4], AX=[12; 14]. Find component 1 of X.",
        "zh": "A=[3, 2; 1, 4]，AX=[12; 14]，求 X 的第 1 个分量。"
      },
      "options": [
        {
          "en": "3",
          "zh": "3"
        },
        {
          "en": "-2",
          "zh": "-2"
        },
        {
          "en": "1",
          "zh": "1"
        },
        {
          "en": "2",
          "zh": "2"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "det A=10, A⁻¹=[2/5, -1/5; -1/10, 3/10]; X=A⁻¹·[12; 14]=[2; 3].",
        "zh": "det A=10，A⁻¹=[2/5, -1/5; -1/10, 3/10]；X=A⁻¹·[12; 14]=[2; 3]。"
      }
    },
    {
      "id": "c04-t02-q05",
      "question": {
        "en": "A=[4, 2; 1, 5]. Find entry (2,1) of A⁻¹.",
        "zh": "A=[4, 2; 1, 5]，求 A⁻¹ 的第 2 行第 1 列元素。"
      },
      "options": [
        {
          "en": "1/18",
          "zh": "1/18"
        },
        {
          "en": "-1/18",
          "zh": "-1/18"
        },
        {
          "en": "-19/18",
          "zh": "-19/18"
        },
        {
          "en": "17/18",
          "zh": "17/18"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "det A=18. Swap the diagonal and negate off-diagonal entries; divide by 18: A⁻¹=[5/18, -1/9; -1/18, 2/9].",
        "zh": "det A=18；交换对角元素、非对角元素变号，再除以 18，得 A⁻¹=[5/18, -1/9; -1/18, 2/9]。"
      }
    },
    {
      "id": "c04-t02-q06",
      "question": {
        "en": "A=[5, 2; 1, 6]. Find entry (1,2) of A⁻¹.",
        "zh": "A=[5, 2; 1, 6]，求 A⁻¹ 的第 1 行第 2 列元素。"
      },
      "options": [
        {
          "en": "-15/14",
          "zh": "-15/14"
        },
        {
          "en": "-1/14",
          "zh": "-1/14"
        },
        {
          "en": "13/14",
          "zh": "13/14"
        },
        {
          "en": "1/14",
          "zh": "1/14"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "det A=28. Swap the diagonal and negate off-diagonal entries; divide by 28: A⁻¹=[3/14, -1/14; -1/28, 5/28].",
        "zh": "det A=28；交换对角元素、非对角元素变号，再除以 28，得 A⁻¹=[3/14, -1/14; -1/28, 5/28]。"
      }
    },
    {
      "id": "c04-t02-q07",
      "question": {
        "en": "A=[6, 2; 1, 7], AX=[24; 44]. Find component 2 of X.",
        "zh": "A=[6, 2; 1, 7]，AX=[24; 44]，求 X 的第 2 个分量。"
      },
      "options": [
        {
          "en": "-6",
          "zh": "-6"
        },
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
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "det A=40, A⁻¹=[7/40, -1/20; -1/40, 3/20]; X=A⁻¹·[24; 44]=[2; 6].",
        "zh": "det A=40，A⁻¹=[7/40, -1/20; -1/40, 3/20]；X=A⁻¹·[24; 44]=[2; 6]。"
      }
    },
    {
      "id": "c04-t02-q08",
      "question": {
        "en": "A=[7, 2; 1, 8]. Find entry (1,1) of A⁻¹.",
        "zh": "A=[7, 2; 1, 8]，求 A⁻¹ 的第 1 行第 1 列元素。"
      },
      "options": [
        {
          "en": "31/27",
          "zh": "31/27"
        },
        {
          "en": "4/27",
          "zh": "4/27"
        },
        {
          "en": "-23/27",
          "zh": "-23/27"
        },
        {
          "en": "-4/27",
          "zh": "-4/27"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "det A=54. Swap the diagonal and negate off-diagonal entries; divide by 54: A⁻¹=[4/27, -1/27; -1/54, 7/54].",
        "zh": "det A=54；交换对角元素、非对角元素变号，再除以 54，得 A⁻¹=[4/27, -1/27; -1/54, 7/54]。"
      }
    },
    {
      "id": "c04-t02-q09",
      "question": {
        "en": "A=[8, 2; 1, 9]. Find entry (2,1) of A⁻¹.",
        "zh": "A=[8, 2; 1, 9]，求 A⁻¹ 的第 2 行第 1 列元素。"
      },
      "options": [
        {
          "en": "1/70",
          "zh": "1/70"
        },
        {
          "en": "69/70",
          "zh": "69/70"
        },
        {
          "en": "-1/70",
          "zh": "-1/70"
        },
        {
          "en": "-71/70",
          "zh": "-71/70"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "det A=70. Swap the diagonal and negate off-diagonal entries; divide by 70: A⁻¹=[9/70, -1/35; -1/70, 4/35].",
        "zh": "det A=70；交换对角元素、非对角元素变号，再除以 70，得 A⁻¹=[9/70, -1/35; -1/70, 4/35]。"
      }
    },
    {
      "id": "c04-t02-q10",
      "question": {
        "en": "A=[2, 3; 1, 3], AX=[12; 9]. Find component 1 of X.",
        "zh": "A=[2, 3; 1, 3]，AX=[12; 9]，求 X 的第 1 个分量。"
      },
      "options": [
        {
          "en": "4",
          "zh": "4"
        },
        {
          "en": "-3",
          "zh": "-3"
        },
        {
          "en": "3",
          "zh": "3"
        },
        {
          "en": "2",
          "zh": "2"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "det A=3, A⁻¹=[1, -1; -1/3, 2/3]; X=A⁻¹·[12; 9]=[3; 2].",
        "zh": "det A=3，A⁻¹=[1, -1; -1/3, 2/3]；X=A⁻¹·[12; 9]=[3; 2]。"
      }
    },
    {
      "id": "c04-t02-q11",
      "question": {
        "en": "A=[3, 3; 1, 4]. Find entry (2,2) of A⁻¹.",
        "zh": "A=[3, 3; 1, 4]，求 A⁻¹ 的第 2 行第 2 列元素。"
      },
      "options": [
        {
          "en": "4/3",
          "zh": "4/3"
        },
        {
          "en": "1/3",
          "zh": "1/3"
        },
        {
          "en": "-2/3",
          "zh": "-2/3"
        },
        {
          "en": "-1/3",
          "zh": "-1/3"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "det A=9. Swap the diagonal and negate off-diagonal entries; divide by 9: A⁻¹=[4/9, -1/3; -1/9, 1/3].",
        "zh": "det A=9；交换对角元素、非对角元素变号，再除以 9，得 A⁻¹=[4/9, -1/3; -1/9, 1/3]。"
      }
    },
    {
      "id": "c04-t02-q12",
      "question": {
        "en": "A=[4, 3; 1, 5]. Find entry (1,1) of A⁻¹.",
        "zh": "A=[4, 3; 1, 5]，求 A⁻¹ 的第 1 行第 1 列元素。"
      },
      "options": [
        {
          "en": "-12/17",
          "zh": "-12/17"
        },
        {
          "en": "5/17",
          "zh": "5/17"
        },
        {
          "en": "22/17",
          "zh": "22/17"
        },
        {
          "en": "-5/17",
          "zh": "-5/17"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "det A=17. Swap the diagonal and negate off-diagonal entries; divide by 17: A⁻¹=[5/17, -3/17; -1/17, 4/17].",
        "zh": "det A=17；交换对角元素、非对角元素变号，再除以 17，得 A⁻¹=[5/17, -3/17; -1/17, 4/17]。"
      }
    },
    {
      "id": "c04-t02-q13",
      "question": {
        "en": "A=[5, 3; 1, 6], AX=[30; 33]. Find component 2 of X.",
        "zh": "A=[5, 3; 1, 6]，AX=[30; 33]，求 X 的第 2 个分量。"
      },
      "options": [
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "4",
          "zh": "4"
        },
        {
          "en": "5",
          "zh": "5"
        },
        {
          "en": "-5",
          "zh": "-5"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "det A=27, A⁻¹=[2/9, -1/9; -1/27, 5/27]; X=A⁻¹·[30; 33]=[3; 5].",
        "zh": "det A=27，A⁻¹=[2/9, -1/9; -1/27, 5/27]；X=A⁻¹·[30; 33]=[3; 5]。"
      }
    },
    {
      "id": "c04-t02-q14",
      "question": {
        "en": "A=[6, 3; 1, 7]. Find entry (1,2) of A⁻¹.",
        "zh": "A=[6, 3; 1, 7]，求 A⁻¹ 的第 1 行第 2 列元素。"
      },
      "options": [
        {
          "en": "12/13",
          "zh": "12/13"
        },
        {
          "en": "-1/13",
          "zh": "-1/13"
        },
        {
          "en": "1/13",
          "zh": "1/13"
        },
        {
          "en": "-14/13",
          "zh": "-14/13"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "det A=39. Swap the diagonal and negate off-diagonal entries; divide by 39: A⁻¹=[7/39, -1/13; -1/39, 2/13].",
        "zh": "det A=39；交换对角元素、非对角元素变号，再除以 39，得 A⁻¹=[7/39, -1/13; -1/39, 2/13]。"
      }
    },
    {
      "id": "c04-t02-q15",
      "question": {
        "en": "A=[7, 3; 1, 8]. Find entry (2,2) of A⁻¹.",
        "zh": "A=[7, 3; 1, 8]，求 A⁻¹ 的第 2 行第 2 列元素。"
      },
      "options": [
        {
          "en": "-46/53",
          "zh": "-46/53"
        },
        {
          "en": "-7/53",
          "zh": "-7/53"
        },
        {
          "en": "7/53",
          "zh": "7/53"
        },
        {
          "en": "60/53",
          "zh": "60/53"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "det A=53. Swap the diagonal and negate off-diagonal entries; divide by 53: A⁻¹=[8/53, -3/53; -1/53, 7/53].",
        "zh": "det A=53；交换对角元素、非对角元素变号，再除以 53，得 A⁻¹=[8/53, -3/53; -1/53, 7/53]。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. The inverse matrix",
        "zh": "1. 逆矩阵"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A=[5, 5; 1, 6]. Find entry (2,2) of A⁻¹.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>A=[5, 5; 1, 6]，求 A⁻¹ 的第 2 行第 2 列元素。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(A^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix},\\quad X=A^{-1}B\\)</p><p>det A=25. Swap the diagonal and negate off-diagonal entries; divide by 25: A⁻¹=[6/25, -1/5; -1/25, 1/5].</p><p><b>Answer: 1/5</b></p>",
        "zh": "<p><b>方法:</b> \\(A^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix},\\quad X=A^{-1}B\\)</p><p>det A=25；交换对角元素、非对角元素变号，再除以 25，得 A⁻¹=[6/25, -1/5; -1/25, 1/5]。</p><p><b>答案: 1/5</b></p>"
      }
    },
    {
      "title": {
        "en": "2. The inverse matrix",
        "zh": "2. 逆矩阵"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A=[6, 5; 1, 7], AX=[60; 47]. Find component 1 of X.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>A=[6, 5; 1, 7]，AX=[60; 47]，求 X 的第 1 个分量。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(A^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix},\\quad X=A^{-1}B\\)</p><p>det A=37, A⁻¹=[7/37, -5/37; -1/37, 6/37]; X=A⁻¹·[60; 47]=[5; 6].</p><p><b>Answer: 5</b></p>",
        "zh": "<p><b>方法:</b> \\(A^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix},\\quad X=A^{-1}B\\)</p><p>det A=37，A⁻¹=[7/37, -5/37; -1/37, 6/37]；X=A⁻¹·[60; 47]=[5; 6]。</p><p><b>答案: 5</b></p>"
      }
    },
    {
      "title": {
        "en": "3. The inverse matrix",
        "zh": "3. 逆矩阵"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A=[7, 5; 1, 8]. Find entry (2,1) of A⁻¹.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>A=[7, 5; 1, 8]，求 A⁻¹ 的第 2 行第 1 列元素。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(A^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix},\\quad X=A^{-1}B\\)</p><p>det A=51. Swap the diagonal and negate off-diagonal entries; divide by 51: A⁻¹=[8/51, -5/51; -1/51, 7/51].</p><p><b>Answer: -1/51</b></p>",
        "zh": "<p><b>方法:</b> \\(A^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix},\\quad X=A^{-1}B\\)</p><p>det A=51；交换对角元素、非对角元素变号，再除以 51，得 A⁻¹=[8/51, -5/51; -1/51, 7/51]。</p><p><b>答案: -1/51</b></p>"
      }
    },
    {
      "title": {
        "en": "4. The inverse matrix",
        "zh": "4. 逆矩阵"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A=[8, 5; 1, 9]. Find entry (1,2) of A⁻¹.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>A=[8, 5; 1, 9]，求 A⁻¹ 的第 1 行第 2 列元素。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(A^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix},\\quad X=A^{-1}B\\)</p><p>det A=67. Swap the diagonal and negate off-diagonal entries; divide by 67: A⁻¹=[9/67, -5/67; -1/67, 8/67].</p><p><b>Answer: -5/67</b></p>",
        "zh": "<p><b>方法:</b> \\(A^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix},\\quad X=A^{-1}B\\)</p><p>det A=67；交换对角元素、非对角元素变号，再除以 67，得 A⁻¹=[9/67, -5/67; -1/67, 8/67]。</p><p><b>答案: -5/67</b></p>"
      }
    },
    {
      "title": {
        "en": "5. The inverse matrix",
        "zh": "5. 逆矩阵"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A=[2, 1; 1, 3], AX=[4; 7]. Find component 2 of X.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>A=[2, 1; 1, 3]，AX=[4; 7]，求 X 的第 2 个分量。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(A^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix},\\quad X=A^{-1}B\\)</p><p>det A=5, A⁻¹=[3/5, -1/5; -1/5, 2/5]; X=A⁻¹·[4; 7]=[1; 2].</p><p><b>Answer: 2</b></p>",
        "zh": "<p><b>方法:</b> \\(A^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix},\\quad X=A^{-1}B\\)</p><p>det A=5，A⁻¹=[3/5, -1/5; -1/5, 2/5]；X=A⁻¹·[4; 7]=[1; 2]。</p><p><b>答案: 2</b></p>"
      }
    }
  ],
  "references": []
};
