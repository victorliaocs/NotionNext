window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c20-review"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c03-t01); NOT this FP2 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c03-t01）视频，并非本节 FP2 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "End-of-chapter review exercise 20 · Explore 1",
        "zh": "第 20 章章末复习 · 探究 1"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Eight scenarios: change parameters, inspect diagrams or graphs, predict and reveal reasoning.",
        "zh": "八组情境：切换参数、观察示意图或图像、预测并揭晓推理。"
      }
    }
  ],
  "notes": {
    "en": "<h2>End-of-chapter review exercise 20</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Eigenvalues and eigenvectors</li><li>Explain, model and solve problems involving Matrix algebra</li><li>Explain, model and solve problems involving Diagonalisation</li><li>Explain, model and solve problems involving Systems of equations</li></ul><h3>02 · Core concepts and derivation</h3><h4>20.1 Eigenvalues and eigenvectors</h4><p>An eigenvector is a nonzero vector whose image under A is a scalar multiple of itself. Nonzero solutions of (A−λI)v=0 require determinant zero. For a 2×2 matrix the characteristic polynomial is λ²−tr(A)λ+det(A).</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(A\\mathbf v=\\lambda\\mathbf v,\\quad\\det(A-\\lambda I)=0\\)</div><h4>20.2 Matrix algebra</h4><p>Matrix addition and multiplication obey distributivity and associativity but multiplication is generally not commutative. The inverse reverses product order. The Cayley–Hamilton identity for 2×2 matrices follows from direct multiplication.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\((AB)^{-1}=B^{-1}A^{-1},\\quad A^2-\\operatorname{tr}(A)A+\\det(A)I=0\\)</div><h4>20.3 Diagonalisation</h4><p>If A has a basis of eigenvectors, put them as columns of P and corresponding eigenvalues in D. Then AP=PD, so A=PDP⁻¹ and powers reduce to powers of diagonal entries. Distinct eigenvalues guarantee independent eigenvectors.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(A=PDP^{-1},\\quad A^n=PD^nP^{-1}\\)</div><h4>20.4 Systems of equations</h4><p>Write simultaneous linear equations as Ax=b. If det A≠0, a unique solution is A⁻¹b. Row reduction of [A|b] identifies contradictions or free variables when A is singular.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(A\\mathbf x=\\mathbf b,\\quad \\mathbf x=A^{-1}\\mathbf b\\ (\\det A\\ne0)\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Find the smaller eigenvalue of A=[[3,1],[0,4]].</p><p>det(A−λI)=(3−λ)(4−λ). For λ=4, first row gives −1+c=0. Answer 3.</p><p><b>Answer: 3</b></p><h4>Example 2</h4><p>For A=[[3,1],[1,2]], B=[[1,0],[4,1]], find entry (1,1) of AB.</p><p>Row 1 of A dot column 1 of B: 3+4=7.</p><p><b>Answer: 7</b></p><h4>Example 3</h4><p>A=[[3,1],[0,4]]. Find entry (1,2) of A^2 using diagonalisation.</p><p>P=[[1,1],[0,1]], D=diag(3,4), P⁻¹=[[1,−1],[0,1]]. PD^2P⁻¹ has upper-right entry 4^2−3^2=7.</p><p><b>Answer: 7</b></p><h4>Example 4</h4><p>For 2x+y=10, x+3y=15, find x.</p><p>det A=6−1=5; elimination gives x=(3×10−15)/5=3, y=(2×15−10)/5=4.</p><p><b>Answer: 3</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>The zero vector cannot be an eigenvector; λ=0 can be an eigenvalue.</li><li>Do not cancel a singular matrix or apply scalar factorisation to noncommuting matrices.</li><li>Repeated eigenvalues do not guarantee diagonalisation; check the dimension of eigenspaces.</li><li>A singular coefficient matrix can give no solution or infinitely many solutions.</li></ul><h3>05 · Independent practice</h3><p>Identify domains and assumptions, choose the appropriate mathematical method, and verify the result by substitution or an independent calculation. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>第 20 章章末复习</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：特征值与特征向量</li><li>理解、建模并解决：矩阵代数</li><li>理解、建模并解决：对角化</li><li>理解、建模并解决：方程组</li></ul><h3>02 · 核心知识与推导思路</h3><h4>20.1 特征值与特征向量</h4><p>特征向量为非零向量，经过 A 变换后与原向量成比例。方程 (A−λI)v=0 有非零解要求行列式为零；二阶矩阵特征多项式为 λ²−tr(A)λ+det(A)。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(A\\mathbf v=\\lambda\\mathbf v,\\quad\\det(A-\\lambda I)=0\\)</div><h4>20.2 矩阵代数</h4><p>矩阵加乘满足分配律与结合律，但乘法一般不可交换。乘积求逆须反序。二阶矩阵可直接乘法验证 Cayley–Hamilton 恒等式。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\((AB)^{-1}=B^{-1}A^{-1},\\quad A^2-\\operatorname{tr}(A)A+\\det(A)I=0\\)</div><h4>20.3 对角化</h4><p>若 A 有一组特征向量基，将其作为 P 的列，对应特征值放在 D 的对角线。由 AP=PD 得 A=PDP⁻¹，幂运算化为对角元素乘方。不同特征值对应的特征向量线性无关。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(A=PDP^{-1},\\quad A^n=PD^nP^{-1}\\)</div><h4>20.4 方程组</h4><p>线性方程组写成 Ax=b。若 det A≠0，则唯一解 A⁻¹b。A 奇异时通过增广矩阵行化简判断矛盾或自由变量。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(A\\mathbf x=\\mathbf b,\\quad \\mathbf x=A^{-1}\\mathbf b\\ (\\det A\\ne0)\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>求 A=[[3,1],[0,4]] 的较小特征值。</p><p>特征方程为 (3−λ)(4−λ)=0；λ=4 时第一行给出 −1+c=0。答案 3。</p><p><b>答案: 3</b></p><h4>例题 2</h4><p>已知 A=[[3,1],[1,2]]，B=[[1,0],[4,1]]，求 AB 的 (1,1) 元。</p><p>按行乘列计算：3+4=7.</p><p><b>答案: 7</b></p><h4>例题 3</h4><p>A=[[3,1],[0,4]]，用对角化求 A^2 的 (1,2) 元。</p><p>P=[[1,1],[0,1]]，D=diag(3,4)，P⁻¹=[[1,−1],[0,1]]。由 PD^2P⁻¹ 得右上元 4^2−3^2=7。</p><p><b>答案: 7</b></p><h4>例题 4</h4><p>方程组 2x+y=10，x+3y=15，求x。</p><p>det A=5，消元得 x=(3×10−15)/5=3，y=(2×15−10)/5=4。</p><p><b>答案: 3</b></p><h3>04 · 易错点与建模假设</h3><ul><li>零向量不是特征向量；零可以是特征值。</li><li>不可约去奇异矩阵；不可将标量因式分解直接用于不可交换的矩阵。</li><li>重特征值不保证可对角化，必须检查特征空间维数。</li><li>系数矩阵奇异时可能无解，也可能有无穷多解。</li></ul><h3>05 · 自主练习</h3><p>明确数学定义域及条件，选择适当方法，通过代入或独立计算检验结果。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c20-review-q01",
      "question": {
        "en": "Find the larger eigenvalue of A=[[8,1],[0,9]].",
        "zh": "求 A=[[8,1],[0,9]] 的较大特征值。"
      },
      "options": [
        {
          "en": "9",
          "zh": "9"
        },
        {
          "en": "13.5",
          "zh": "13.5"
        },
        {
          "en": "6.75",
          "zh": "6.75"
        },
        {
          "en": "11.25",
          "zh": "11.25"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "det(A−λI)=(8−λ)(9−λ). For λ=9, first row gives −1+c=0. Answer 9.",
        "zh": "特征方程为 (8−λ)(9−λ)=0；λ=9 时第一行给出 −1+c=0。答案 9。"
      }
    },
    {
      "id": "c20-review-q02",
      "question": {
        "en": "For A=[[8,1],[1,2]], B=[[1,0],[9,1]], find entry (1,2) of BA.",
        "zh": "已知 A=[[8,1],[1,2]]，B=[[1,0],[9,1]]，求 BA 的 (1,2) 元。"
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
        "en": "Row 1 of B dot column 2 of A: 1×1+0×2=1.",
        "zh": "按行乘列计算：1×1+0×2=1."
      }
    },
    {
      "id": "c20-review-q03",
      "question": {
        "en": "A=[[8,1],[0,9]]. Find entry (1,2) of A^3 using diagonalisation.",
        "zh": "A=[[8,1],[0,9]]，用对角化求 A^3 的 (1,2) 元。"
      },
      "options": [
        {
          "en": "217",
          "zh": "217"
        },
        {
          "en": "325.5",
          "zh": "325.5"
        },
        {
          "en": "271.25",
          "zh": "271.25"
        },
        {
          "en": "162.75",
          "zh": "162.75"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "P=[[1,1],[0,1]], D=diag(8,9), P⁻¹=[[1,−1],[0,1]]. PD^3P⁻¹ has upper-right entry 9^3−8^3=217.",
        "zh": "P=[[1,1],[0,1]]，D=diag(8,9)，P⁻¹=[[1,−1],[0,1]]。由 PD^3P⁻¹ 得右上元 9^3−8^3=217。"
      }
    },
    {
      "id": "c20-review-q04",
      "question": {
        "en": "For 2x+y=26, x+3y=38, find y.",
        "zh": "方程组 2x+y=26，x+3y=38，求y。"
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
        "en": "det A=6−1=5; elimination gives x=(3×26−38)/5=8, y=(2×38−26)/5=10.",
        "zh": "det A=5，消元得 x=(3×26−38)/5=8，y=(2×38−26)/5=10。"
      }
    },
    {
      "id": "c20-review-q05",
      "question": {
        "en": "For A=[[8,1],[0,9]], (1,c) is an eigenvector for λ=9. Find c.",
        "zh": "A=[[8,1],[0,9]] 对应 λ=9 的特征向量为 (1,c)，求 c。"
      },
      "options": [
        {
          "en": "0.75",
          "zh": "0.75"
        },
        {
          "en": "1.25",
          "zh": "1.25"
        },
        {
          "en": "1",
          "zh": "1"
        },
        {
          "en": "1.5",
          "zh": "1.5"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "det(A−λI)=(8−λ)(9−λ). For λ=9, first row gives −1+c=0. Answer 1.",
        "zh": "特征方程为 (8−λ)(9−λ)=0；λ=9 时第一行给出 −1+c=0。答案 1。"
      }
    },
    {
      "id": "c20-review-q06",
      "question": {
        "en": "For A=[[8,1],[1,2]], find entry (1,1) of A².",
        "zh": "已知 A=[[8,1],[1,2]]，求 A² 的 (1,1) 元。"
      },
      "options": [
        {
          "en": "65",
          "zh": "65"
        },
        {
          "en": "81.25",
          "zh": "81.25"
        },
        {
          "en": "48.75",
          "zh": "48.75"
        },
        {
          "en": "97.5",
          "zh": "97.5"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Row 1 dot column 1 of A: 8²+1=65.",
        "zh": "按行乘列计算：8²+1=65."
      }
    },
    {
      "id": "c20-review-q07",
      "question": {
        "en": "A=[[8,1],[0,9]]. Find entry (1,2) of A^4 using diagonalisation.",
        "zh": "A=[[8,1],[0,9]]，用对角化求 A^4 的 (1,2) 元。"
      },
      "options": [
        {
          "en": "3697.5",
          "zh": "3697.5"
        },
        {
          "en": "1848.75",
          "zh": "1848.75"
        },
        {
          "en": "2465",
          "zh": "2465"
        },
        {
          "en": "3081.25",
          "zh": "3081.25"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "P=[[1,1],[0,1]], D=diag(8,9), P⁻¹=[[1,−1],[0,1]]. PD^4P⁻¹ has upper-right entry 9^4−8^4=2465.",
        "zh": "P=[[1,1],[0,1]]，D=diag(8,9)，P⁻¹=[[1,−1],[0,1]]。由 PD^4P⁻¹ 得右上元 9^4−8^4=2465。"
      }
    },
    {
      "id": "c20-review-q08",
      "question": {
        "en": "Find c so the system 8x+y=3, cx+2y=6 has infinitely many solutions.",
        "zh": "求 c，使方程组 8x+y=3，cx+2y=6 有无穷多解。"
      },
      "options": [
        {
          "en": "16",
          "zh": "16"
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
          "en": "24",
          "zh": "24"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "The second row must equal twice the first, including the right-hand side: c=2×8=16.",
        "zh": "第二个方程必须为第一个方程的两倍，故 c=2×8=16。"
      }
    },
    {
      "id": "c20-review-q09",
      "question": {
        "en": "Find the smaller eigenvalue of A=[[9,1],[0,10]].",
        "zh": "求 A=[[9,1],[0,10]] 的较小特征值。"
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
          "en": "9",
          "zh": "9"
        },
        {
          "en": "13.5",
          "zh": "13.5"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "det(A−λI)=(9−λ)(10−λ). For λ=10, first row gives −1+c=0. Answer 9.",
        "zh": "特征方程为 (9−λ)(10−λ)=0；λ=10 时第一行给出 −1+c=0。答案 9。"
      }
    },
    {
      "id": "c20-review-q10",
      "question": {
        "en": "For A=[[9,1],[1,2]], B=[[1,0],[10,1]], find entry (1,1) of AB.",
        "zh": "已知 A=[[9,1],[1,2]]，B=[[1,0],[10,1]]，求 AB 的 (1,1) 元。"
      },
      "options": [
        {
          "en": "28.5",
          "zh": "28.5"
        },
        {
          "en": "23.75",
          "zh": "23.75"
        },
        {
          "en": "19",
          "zh": "19"
        },
        {
          "en": "14.25",
          "zh": "14.25"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Row 1 of A dot column 1 of B: 9+10=19.",
        "zh": "按行乘列计算：9+10=19."
      }
    },
    {
      "id": "c20-review-q11",
      "question": {
        "en": "A=[[9,1],[0,10]]. Find entry (1,2) of A^2 using diagonalisation.",
        "zh": "A=[[9,1],[0,10]]，用对角化求 A^2 的 (1,2) 元。"
      },
      "options": [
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
        },
        {
          "en": "19",
          "zh": "19"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "P=[[1,1],[0,1]], D=diag(9,10), P⁻¹=[[1,−1],[0,1]]. PD^2P⁻¹ has upper-right entry 10^2−9^2=19.",
        "zh": "P=[[1,1],[0,1]]，D=diag(9,10)，P⁻¹=[[1,−1],[0,1]]。由 PD^2P⁻¹ 得右上元 10^2−9^2=19。"
      }
    },
    {
      "id": "c20-review-q12",
      "question": {
        "en": "For 2x+y=28, x+3y=39, find x.",
        "zh": "方程组 2x+y=28，x+3y=39，求x。"
      },
      "options": [
        {
          "en": "13.5",
          "zh": "13.5"
        },
        {
          "en": "6.75",
          "zh": "6.75"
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
        "en": "det A=6−1=5; elimination gives x=(3×28−39)/5=9, y=(2×39−28)/5=10.",
        "zh": "det A=5，消元得 x=(3×28−39)/5=9，y=(2×39−28)/5=10。"
      }
    },
    {
      "id": "c20-review-q13",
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
          "en": "7.5",
          "zh": "7.5"
        },
        {
          "en": "12.5",
          "zh": "12.5"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "det(A−λI)=(9−λ)(10−λ). For λ=10, first row gives −1+c=0. Answer 10.",
        "zh": "特征方程为 (9−λ)(10−λ)=0；λ=10 时第一行给出 −1+c=0。答案 10。"
      }
    },
    {
      "id": "c20-review-q14",
      "question": {
        "en": "For A=[[9,1],[1,2]], B=[[1,0],[10,1]], find entry (1,2) of BA.",
        "zh": "已知 A=[[9,1],[1,2]]，B=[[1,0],[10,1]]，求 BA 的 (1,2) 元。"
      },
      "options": [
        {
          "en": "0.75",
          "zh": "0.75"
        },
        {
          "en": "1.25",
          "zh": "1.25"
        },
        {
          "en": "1.5",
          "zh": "1.5"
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
      "id": "c20-review-q15",
      "question": {
        "en": "A=[[9,1],[0,10]]. Find entry (1,2) of A^3 using diagonalisation.",
        "zh": "A=[[9,1],[0,10]]，用对角化求 A^3 的 (1,2) 元。"
      },
      "options": [
        {
          "en": "338.75",
          "zh": "338.75"
        },
        {
          "en": "271",
          "zh": "271"
        },
        {
          "en": "203.25",
          "zh": "203.25"
        },
        {
          "en": "406.5",
          "zh": "406.5"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "P=[[1,1],[0,1]], D=diag(9,10), P⁻¹=[[1,−1],[0,1]]. PD^3P⁻¹ has upper-right entry 10^3−9^3=271.",
        "zh": "P=[[1,1],[0,1]]，D=diag(9,10)，P⁻¹=[[1,−1],[0,1]]。由 PD^3P⁻¹ 得右上元 10^3−9^3=271。"
      }
    },
    {
      "id": "c20-review-q16",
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
          "en": "13.75",
          "zh": "13.75"
        },
        {
          "en": "8.25",
          "zh": "8.25"
        },
        {
          "en": "16.5",
          "zh": "16.5"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "det A=6−1=5; elimination gives x=(3×29−42)/5=9, y=(2×42−29)/5=11.",
        "zh": "det A=5，消元得 x=(3×29−42)/5=9，y=(2×42−29)/5=11。"
      }
    },
    {
      "id": "c20-review-q17",
      "question": {
        "en": "For A=[[9,1],[0,10]], (1,c) is an eigenvector for λ=10. Find c.",
        "zh": "A=[[9,1],[0,10]] 对应 λ=10 的特征向量为 (1,c)，求 c。"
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
          "en": "0.75",
          "zh": "0.75"
        },
        {
          "en": "1.25",
          "zh": "1.25"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "det(A−λI)=(9−λ)(10−λ). For λ=10, first row gives −1+c=0. Answer 1.",
        "zh": "特征方程为 (9−λ)(10−λ)=0；λ=10 时第一行给出 −1+c=0。答案 1。"
      }
    },
    {
      "id": "c20-review-q18",
      "question": {
        "en": "For A=[[9,1],[1,2]], find entry (1,1) of A².",
        "zh": "已知 A=[[9,1],[1,2]]，求 A² 的 (1,1) 元。"
      },
      "options": [
        {
          "en": "102.5",
          "zh": "102.5"
        },
        {
          "en": "123",
          "zh": "123"
        },
        {
          "en": "61.5",
          "zh": "61.5"
        },
        {
          "en": "82",
          "zh": "82"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Row 1 dot column 1 of A: 9²+1=82.",
        "zh": "按行乘列计算：9²+1=82."
      }
    },
    {
      "id": "c20-review-q19",
      "question": {
        "en": "A=[[9,1],[0,10]]. Find entry (1,2) of A^4 using diagonalisation.",
        "zh": "A=[[9,1],[0,10]]，用对角化求 A^4 的 (1,2) 元。"
      },
      "options": [
        {
          "en": "4298.75",
          "zh": "4298.75"
        },
        {
          "en": "5158.5",
          "zh": "5158.5"
        },
        {
          "en": "2579.25",
          "zh": "2579.25"
        },
        {
          "en": "3439",
          "zh": "3439"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "P=[[1,1],[0,1]], D=diag(9,10), P⁻¹=[[1,−1],[0,1]]. PD^4P⁻¹ has upper-right entry 10^4−9^4=3439.",
        "zh": "P=[[1,1],[0,1]]，D=diag(9,10)，P⁻¹=[[1,−1],[0,1]]。由 PD^4P⁻¹ 得右上元 10^4−9^4=3439。"
      }
    },
    {
      "id": "c20-review-q20",
      "question": {
        "en": "Find c so the system 9x+y=3, cx+2y=6 has infinitely many solutions.",
        "zh": "求 c，使方程组 9x+y=3，cx+2y=6 有无穷多解。"
      },
      "options": [
        {
          "en": "13.5",
          "zh": "13.5"
        },
        {
          "en": "27",
          "zh": "27"
        },
        {
          "en": "18",
          "zh": "18"
        },
        {
          "en": "22.5",
          "zh": "22.5"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The second row must equal twice the first, including the right-hand side: c=2×9=18.",
        "zh": "第二个方程必须为第一个方程的两倍，故 c=2×9=18。"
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
        "en": "2. Matrix algebra",
        "zh": "2. 矩阵代数"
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
        "en": "3. Diagonalisation",
        "zh": "3. 对角化"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A=[[15,1],[0,16]]. Find entry (1,2) of A^2 using diagonalisation.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>A=[[15,1],[0,16]]，用对角化求 A^2 的 (1,2) 元。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>P=[[1,1],[0,1]], D=diag(15,16), P⁻¹=[[1,−1],[0,1]]. PD^2P⁻¹ has upper-right entry 16^2−15^2=31.</p><p><b>Answer: 31</b></p>",
        "zh": "<p>P=[[1,1],[0,1]]，D=diag(15,16)，P⁻¹=[[1,−1],[0,1]]。由 PD^2P⁻¹ 得右上元 16^2−15^2=31。</p><p><b>答案：31</b></p>"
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
        "en": "5. Eigenvalues and eigenvectors",
        "zh": "5. 特征值与特征向量"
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
        "en": "6. Matrix algebra",
        "zh": "6. 矩阵代数"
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
    }
  ],
  "references": []
};
