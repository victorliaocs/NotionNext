window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c20-t01"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c02-t01); NOT this FP2 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c02-t01）视频，并非本节 FP2 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Eigenvalues and eigenvectors · Explore 1",
        "zh": "特征值与特征向量 · 探究 1"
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
        "en": "Eigenvalues and eigenvectors · Explore 2",
        "zh": "特征值与特征向量 · 探究 2"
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
    "en": "<h2>Eigenvalues and eigenvectors</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Eigenvalues and eigenvectors</li></ul><h3>02 · Core concepts and derivation</h3><h4>20.1 Eigenvalues and eigenvectors</h4><p>An eigenvector is a nonzero vector whose image under A is a scalar multiple of itself. Nonzero solutions of (A−λI)v=0 require determinant zero. For a 2×2 matrix the characteristic polynomial is λ²−tr(A)λ+det(A).</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(A\\mathbf v=\\lambda\\mathbf v,\\quad\\det(A-\\lambda I)=0\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Find the smaller eigenvalue of A=[[3,1],[0,4]].</p><p>det(A−λI)=(3−λ)(4−λ). For λ=4, first row gives −1+c=0. Answer 3.</p><p><b>Answer: 3</b></p><h4>Example 2</h4><p>Find the larger eigenvalue of A=[[3,1],[0,4]].</p><p>det(A−λI)=(3−λ)(4−λ). For λ=4, first row gives −1+c=0. Answer 4.</p><p><b>Answer: 4</b></p><h4>Example 3</h4><p>For A=[[3,1],[0,4]], (1,c) is an eigenvector for λ=4. Find c.</p><p>det(A−λI)=(3−λ)(4−λ). For λ=4, first row gives −1+c=0. Answer 1.</p><p><b>Answer: 1</b></p><h4>Example 4</h4><p>Find the smaller eigenvalue of A=[[4,1],[0,5]].</p><p>det(A−λI)=(4−λ)(5−λ). For λ=5, first row gives −1+c=0. Answer 4.</p><p><b>Answer: 4</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>The zero vector cannot be an eigenvector; λ=0 can be an eigenvalue.</li></ul><h3>05 · Independent practice</h3><p>Identify domains and assumptions, choose the appropriate mathematical method, and verify the result by substitution or an independent calculation. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>特征值与特征向量</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：特征值与特征向量</li></ul><h3>02 · 核心知识与推导思路</h3><h4>20.1 特征值与特征向量</h4><p>特征向量为非零向量，经过 A 变换后与原向量成比例。方程 (A−λI)v=0 有非零解要求行列式为零；二阶矩阵特征多项式为 λ²−tr(A)λ+det(A)。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(A\\mathbf v=\\lambda\\mathbf v,\\quad\\det(A-\\lambda I)=0\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>求 A=[[3,1],[0,4]] 的较小特征值。</p><p>特征方程为 (3−λ)(4−λ)=0；λ=4 时第一行给出 −1+c=0。答案 3。</p><p><b>答案: 3</b></p><h4>例题 2</h4><p>求 A=[[3,1],[0,4]] 的较大特征值。</p><p>特征方程为 (3−λ)(4−λ)=0；λ=4 时第一行给出 −1+c=0。答案 4。</p><p><b>答案: 4</b></p><h4>例题 3</h4><p>A=[[3,1],[0,4]] 对应 λ=4 的特征向量为 (1,c)，求 c。</p><p>特征方程为 (3−λ)(4−λ)=0；λ=4 时第一行给出 −1+c=0。答案 1。</p><p><b>答案: 1</b></p><h4>例题 4</h4><p>求 A=[[4,1],[0,5]] 的较小特征值。</p><p>特征方程为 (4−λ)(5−λ)=0；λ=5 时第一行给出 −1+c=0。答案 4。</p><p><b>答案: 4</b></p><h3>04 · 易错点与建模假设</h3><ul><li>零向量不是特征向量；零可以是特征值。</li></ul><h3>05 · 自主练习</h3><p>明确数学定义域及条件，选择适当方法，通过代入或独立计算检验结果。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c20-t01-q01",
      "question": {
        "en": "Find the larger eigenvalue of A=[[8,1],[0,9]].",
        "zh": "求 A=[[8,1],[0,9]] 的较大特征值。"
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
          "en": "13.5",
          "zh": "13.5"
        },
        {
          "en": "11.25",
          "zh": "11.25"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "det(A−λI)=(8−λ)(9−λ). For λ=9, first row gives −1+c=0. Answer 9.",
        "zh": "特征方程为 (8−λ)(9−λ)=0；λ=9 时第一行给出 −1+c=0。答案 9。"
      }
    },
    {
      "id": "c20-t01-q02",
      "question": {
        "en": "For A=[[8,1],[0,9]], (1,c) is an eigenvector for λ=9. Find c.",
        "zh": "A=[[8,1],[0,9]] 对应 λ=9 的特征向量为 (1,c)，求 c。"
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
        "en": "det(A−λI)=(8−λ)(9−λ). For λ=9, first row gives −1+c=0. Answer 1.",
        "zh": "特征方程为 (8−λ)(9−λ)=0；λ=9 时第一行给出 −1+c=0。答案 1。"
      }
    },
    {
      "id": "c20-t01-q03",
      "question": {
        "en": "Find the smaller eigenvalue of A=[[9,1],[0,10]].",
        "zh": "求 A=[[9,1],[0,10]] 的较小特征值。"
      },
      "options": [
        {
          "en": "6.75",
          "zh": "6.75"
        },
        {
          "en": "13.5",
          "zh": "13.5"
        },
        {
          "en": "11.25",
          "zh": "11.25"
        },
        {
          "en": "9",
          "zh": "9"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "det(A−λI)=(9−λ)(10−λ). For λ=10, first row gives −1+c=0. Answer 9.",
        "zh": "特征方程为 (9−λ)(10−λ)=0；λ=10 时第一行给出 −1+c=0。答案 9。"
      }
    },
    {
      "id": "c20-t01-q04",
      "question": {
        "en": "Find the larger eigenvalue of A=[[9,1],[0,10]].",
        "zh": "求 A=[[9,1],[0,10]] 的较大特征值。"
      },
      "options": [
        {
          "en": "15",
          "zh": "15"
        },
        {
          "en": "10",
          "zh": "10"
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
      "correct": 1,
      "explanation": {
        "en": "det(A−λI)=(9−λ)(10−λ). For λ=10, first row gives −1+c=0. Answer 10.",
        "zh": "特征方程为 (9−λ)(10−λ)=0；λ=10 时第一行给出 −1+c=0。答案 10。"
      }
    },
    {
      "id": "c20-t01-q05",
      "question": {
        "en": "For A=[[9,1],[0,10]], (1,c) is an eigenvector for λ=10. Find c.",
        "zh": "A=[[9,1],[0,10]] 对应 λ=10 的特征向量为 (1,c)，求 c。"
      },
      "options": [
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
        },
        {
          "en": "1.5",
          "zh": "1.5"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "det(A−λI)=(9−λ)(10−λ). For λ=10, first row gives −1+c=0. Answer 1.",
        "zh": "特征方程为 (9−λ)(10−λ)=0；λ=10 时第一行给出 −1+c=0。答案 1。"
      }
    },
    {
      "id": "c20-t01-q06",
      "question": {
        "en": "Find the smaller eigenvalue of A=[[10,1],[0,11]].",
        "zh": "求 A=[[10,1],[0,11]] 的较小特征值。"
      },
      "options": [
        {
          "en": "15",
          "zh": "15"
        },
        {
          "en": "7.5",
          "zh": "7.5"
        },
        {
          "en": "10",
          "zh": "10"
        },
        {
          "en": "12.5",
          "zh": "12.5"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "det(A−λI)=(10−λ)(11−λ). For λ=11, first row gives −1+c=0. Answer 10.",
        "zh": "特征方程为 (10−λ)(11−λ)=0；λ=11 时第一行给出 −1+c=0。答案 10。"
      }
    },
    {
      "id": "c20-t01-q07",
      "question": {
        "en": "Find the larger eigenvalue of A=[[10,1],[0,11]].",
        "zh": "求 A=[[10,1],[0,11]] 的较大特征值。"
      },
      "options": [
        {
          "en": "13.75",
          "zh": "13.75"
        },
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
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "det(A−λI)=(10−λ)(11−λ). For λ=11, first row gives −1+c=0. Answer 11.",
        "zh": "特征方程为 (10−λ)(11−λ)=0；λ=11 时第一行给出 −1+c=0。答案 11。"
      }
    },
    {
      "id": "c20-t01-q08",
      "question": {
        "en": "For A=[[10,1],[0,11]], (1,c) is an eigenvector for λ=11. Find c.",
        "zh": "A=[[10,1],[0,11]] 对应 λ=11 的特征向量为 (1,c)，求 c。"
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
        "en": "det(A−λI)=(10−λ)(11−λ). For λ=11, first row gives −1+c=0. Answer 1.",
        "zh": "特征方程为 (10−λ)(11−λ)=0；λ=11 时第一行给出 −1+c=0。答案 1。"
      }
    },
    {
      "id": "c20-t01-q09",
      "question": {
        "en": "Find the smaller eigenvalue of A=[[11,1],[0,12]].",
        "zh": "求 A=[[11,1],[0,12]] 的较小特征值。"
      },
      "options": [
        {
          "en": "16.5",
          "zh": "16.5"
        },
        {
          "en": "11",
          "zh": "11"
        },
        {
          "en": "13.75",
          "zh": "13.75"
        },
        {
          "en": "8.25",
          "zh": "8.25"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "det(A−λI)=(11−λ)(12−λ). For λ=12, first row gives −1+c=0. Answer 11.",
        "zh": "特征方程为 (11−λ)(12−λ)=0；λ=12 时第一行给出 −1+c=0。答案 11。"
      }
    },
    {
      "id": "c20-t01-q10",
      "question": {
        "en": "Find the larger eigenvalue of A=[[11,1],[0,12]].",
        "zh": "求 A=[[11,1],[0,12]] 的较大特征值。"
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
        "en": "det(A−λI)=(11−λ)(12−λ). For λ=12, first row gives −1+c=0. Answer 12.",
        "zh": "特征方程为 (11−λ)(12−λ)=0；λ=12 时第一行给出 −1+c=0。答案 12。"
      }
    },
    {
      "id": "c20-t01-q11",
      "question": {
        "en": "For A=[[11,1],[0,12]], (1,c) is an eigenvector for λ=12. Find c.",
        "zh": "A=[[11,1],[0,12]] 对应 λ=12 的特征向量为 (1,c)，求 c。"
      },
      "options": [
        {
          "en": "0.75",
          "zh": "0.75"
        },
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
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "det(A−λI)=(11−λ)(12−λ). For λ=12, first row gives −1+c=0. Answer 1.",
        "zh": "特征方程为 (11−λ)(12−λ)=0；λ=12 时第一行给出 −1+c=0。答案 1。"
      }
    },
    {
      "id": "c20-t01-q12",
      "question": {
        "en": "Find the smaller eigenvalue of A=[[12,1],[0,13]].",
        "zh": "求 A=[[12,1],[0,13]] 的较小特征值。"
      },
      "options": [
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
        },
        {
          "en": "18",
          "zh": "18"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "det(A−λI)=(12−λ)(13−λ). For λ=13, first row gives −1+c=0. Answer 12.",
        "zh": "特征方程为 (12−λ)(13−λ)=0；λ=13 时第一行给出 −1+c=0。答案 12。"
      }
    },
    {
      "id": "c20-t01-q13",
      "question": {
        "en": "Find the larger eigenvalue of A=[[12,1],[0,13]].",
        "zh": "求 A=[[12,1],[0,13]] 的较大特征值。"
      },
      "options": [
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
        },
        {
          "en": "9.75",
          "zh": "9.75"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "det(A−λI)=(12−λ)(13−λ). For λ=13, first row gives −1+c=0. Answer 13.",
        "zh": "特征方程为 (12−λ)(13−λ)=0；λ=13 时第一行给出 −1+c=0。答案 13。"
      }
    },
    {
      "id": "c20-t01-q14",
      "question": {
        "en": "For A=[[12,1],[0,13]], (1,c) is an eigenvector for λ=13. Find c.",
        "zh": "A=[[12,1],[0,13]] 对应 λ=13 的特征向量为 (1,c)，求 c。"
      },
      "options": [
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
        },
        {
          "en": "1.5",
          "zh": "1.5"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "det(A−λI)=(12−λ)(13−λ). For λ=13, first row gives −1+c=0. Answer 1.",
        "zh": "特征方程为 (12−λ)(13−λ)=0；λ=13 时第一行给出 −1+c=0。答案 1。"
      }
    },
    {
      "id": "c20-t01-q15",
      "question": {
        "en": "Find the smaller eigenvalue of A=[[13,1],[0,14]].",
        "zh": "求 A=[[13,1],[0,14]] 的较小特征值。"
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
        "en": "det(A−λI)=(13−λ)(14−λ). For λ=14, first row gives −1+c=0. Answer 13.",
        "zh": "特征方程为 (13−λ)(14−λ)=0；λ=14 时第一行给出 −1+c=0。答案 13。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Eigenvalues and eigenvectors",
        "zh": "1. 特征值与特征向量"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find the smaller eigenvalue of A=[[15,1],[0,16]].</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>求 A=[[15,1],[0,16]] 的较小特征值。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>det(A−λI)=(15−λ)(16−λ). For λ=16, first row gives −1+c=0. Answer 15.</p><p><b>Answer: 15</b></p>",
        "zh": "<p>特征方程为 (15−λ)(16−λ)=0；λ=16 时第一行给出 −1+c=0。答案 15。</p><p><b>答案：15</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Eigenvalues and eigenvectors",
        "zh": "2. 特征值与特征向量"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find the larger eigenvalue of A=[[15,1],[0,16]].</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>求 A=[[15,1],[0,16]] 的较大特征值。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>det(A−λI)=(15−λ)(16−λ). For λ=16, first row gives −1+c=0. Answer 16.</p><p><b>Answer: 16</b></p>",
        "zh": "<p>特征方程为 (15−λ)(16−λ)=0；λ=16 时第一行给出 −1+c=0。答案 16。</p><p><b>答案：16</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Eigenvalues and eigenvectors",
        "zh": "3. 特征值与特征向量"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For A=[[15,1],[0,16]], (1,c) is an eigenvector for λ=16. Find c.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>A=[[15,1],[0,16]] 对应 λ=16 的特征向量为 (1,c)，求 c。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>det(A−λI)=(15−λ)(16−λ). For λ=16, first row gives −1+c=0. Answer 1.</p><p><b>Answer: 1</b></p>",
        "zh": "<p>特征方程为 (15−λ)(16−λ)=0；λ=16 时第一行给出 −1+c=0。答案 1。</p><p><b>答案：1</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Eigenvalues and eigenvectors",
        "zh": "4. 特征值与特征向量"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find the smaller eigenvalue of A=[[16,1],[0,17]].</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>求 A=[[16,1],[0,17]] 的较小特征值。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>det(A−λI)=(16−λ)(17−λ). For λ=17, first row gives −1+c=0. Answer 16.</p><p><b>Answer: 16</b></p>",
        "zh": "<p>特征方程为 (16−λ)(17−λ)=0；λ=17 时第一行给出 −1+c=0。答案 16。</p><p><b>答案：16</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Eigenvalues and eigenvectors",
        "zh": "5. 特征值与特征向量"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find the larger eigenvalue of A=[[16,1],[0,17]].</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>求 A=[[16,1],[0,17]] 的较大特征值。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>det(A−λI)=(16−λ)(17−λ). For λ=17, first row gives −1+c=0. Answer 17.</p><p><b>Answer: 17</b></p>",
        "zh": "<p>特征方程为 (16−λ)(17−λ)=0；λ=17 时第一行给出 −1+c=0。答案 17。</p><p><b>答案：17</b></p>"
      }
    }
  ],
  "references": []
};
