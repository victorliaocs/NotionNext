window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c04-intro"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c04-t02). It is not this FP1 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c04-t02）视频，并非本节 FP1 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "What are matrices? · Explore 1",
        "zh": "什么是矩阵？ · 探究 1"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Eight adjustable scenarios with mathematical visualisation and worked reasoning.",
        "zh": "八组可切换参数情境，配数学图形及计算推理。"
      }
    }
  ],
  "notes": {
    "en": "<h2>What are matrices?</h2><h3>01 · Learning objectives</h3><ul><li>Explain and apply Matrix operations.</li><li>Explain and apply The inverse matrix.</li><li>Explain and apply Determinants.</li><li>Explain and apply Matrix transformations.</li></ul><h3>02 · Core concepts and derivation</h3><h4>4.1 Matrix operations</h4><p>Addition is entrywise for equal shapes; matrix multiplication uses row-by-column dot products, and the inner dimensions must match. Multiplication is generally not commutative.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\((AB)_{ij}=\\sum_k A_{ik}B_{kj},\\quad (m\\times n)(n\\times p)\\to m\\times p\\)</div><h4>4.2 The inverse matrix</h4><p>A square matrix is invertible precisely when its determinant is nonzero. For a 2×2 matrix swap diagonal entries and negate off-diagonal entries, then divide by the determinant. Use inverse matrices to solve linear systems.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(A^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix},\\quad X=A^{-1}B\\)</div><h4>4.3 Determinants</h4><p>For 2×2 matrices the determinant is ad−bc. For 3×3 matrices use cofactor expansion, with alternating signs. Determinants multiply and measure signed area or volume scaling.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\det A=\\sum_j(-1)^{i+j}a_{ij}M_{ij},\\quad\\det(AB)=\\det A\\det B\\)</div><h4>4.4 Matrix transformations</h4><p>The columns of a 2×2 transformation matrix are the images of the basis vectors. Composition applies the rightmost matrix first. The magnitude of the determinant is the area scale factor.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\mathbf v\\mapsto A\\mathbf v,\\quad R_\\theta=\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix},\\quad k_{area}=|\\det A|\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>A=[2, 1; 1, 3], B=[1, 2; 2, 1]. Find entry (1,1) of AB.</p><p>Compute AB=[4, 5; 7, 5] using row-by-column multiplication or entrywise addition, as appropriate. Entry=4.</p><p><b>Answer: 4</b></p><h4>Example 2</h4><p>A=[2, 1; 1, 3]. Find entry (1,1) of A⁻¹.</p><p>det A=5. Swap the diagonal and negate off-diagonal entries; divide by 5: A⁻¹=[3/5, -1/5; -1/5, 2/5].</p><p><b>Answer: 3/5</b></p><h4>Example 3</h4><p>Find det A for A=[2, 1; 1, 3].</p><p>ad−bc=2·3−1·1=5.</p><p><b>Answer: 5</b></p><h4>Example 4</h4><p>A linear map has matrix A=[2, 1; 1, 3]. Find the area scale factor.</p><p>Area factor=|det A|=|5|=5.</p><p><b>Answer: 5</b></p><h3>04 · Common errors</h3><ul><li>Do not multiply corresponding entries to calculate AB.</li><li>A singular matrix has no inverse. (AB)⁻¹=B⁻¹A⁻¹.</li><li>Swapping two rows changes the sign of the determinant.</li><li>AB applies B first, then A, for column vectors.</li></ul><h3>05 · Independent practice</h3><p>Try the two learning modes: interactive exploration and one-question-at-a-time mastery practice. Then complete the original exam-style questions without looking at the solutions. Source alignment: textbook contents only.</p>",
    "zh": "<h2>什么是矩阵？</h2><h3>01 · 学习目标</h3><ul><li>理解并运用矩阵运算。</li><li>理解并运用逆矩阵。</li><li>理解并运用行列式。</li><li>理解并运用矩阵变换。</li></ul><h3>02 · 核心知识与推导思路</h3><h4>4.1 矩阵运算</h4><p>同型矩阵逐元素相加；矩阵乘法为行乘列，内维数须相等。矩阵乘法通常不可交换。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\((AB)_{ij}=\\sum_k A_{ik}B_{kj},\\quad (m\\times n)(n\\times p)\\to m\\times p\\)</div><h4>4.2 逆矩阵</h4><p>方阵可逆当且仅当行列式非零；二阶逆矩阵交换主对角元素、非对角元素变号，再除以行列式。可用逆矩阵解线性方程组。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(A^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix},\\quad X=A^{-1}B\\)</div><h4>4.3 行列式</h4><p>二阶行列式为 ad−bc；三阶行列式可按余子式展开，符号交替。行列式满足乘法性质，表示有向面积或体积缩放。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\det A=\\sum_j(-1)^{i+j}a_{ij}M_{ij},\\quad\\det(AB)=\\det A\\det B\\)</div><h4>4.4 矩阵变换</h4><p>二阶变换矩阵的列是基向量的像。复合变换先执行最右边的矩阵。行列式绝对值为面积缩放因子。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\mathbf v\\mapsto A\\mathbf v,\\quad R_\\theta=\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix},\\quad k_{area}=|\\det A|\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>A=[2, 1; 1, 3], B=[1, 2; 2, 1]。求 AB 的第 1 行第 1 列元素。</p><p>按行乘列或逐元素加法计算 AB=[4, 5; 7, 5]，所求元素为 4。</p><p><b>答案: 4</b></p><h4>例题 2</h4><p>A=[2, 1; 1, 3]，求 A⁻¹ 的第 1 行第 1 列元素。</p><p>det A=5；交换对角元素、非对角元素变号，再除以 5，得 A⁻¹=[3/5, -1/5; -1/5, 2/5]。</p><p><b>答案: 3/5</b></p><h4>例题 3</h4><p>求 A=[2, 1; 1, 3] 的行列式。</p><p>ad−bc=2·3−1·1=5。</p><p><b>答案: 5</b></p><h4>例题 4</h4><p>线性变换矩阵 A=[2, 1; 1, 3]，求面积缩放倍数。</p><p>面积倍数=|det A|=|5|=5。</p><p><b>答案: 5</b></p><h3>04 · 常见错误</h3><ul><li>计算 AB 不可逐元素相乘。</li><li>奇异矩阵无逆；乘积求逆需要反转顺序。</li><li>交换两行使行列式变号。</li><li>使用列向量时 AB 先执行 B 再执行 A。</li></ul><h3>05 · 自主练习</h3><p>先通过互动实验探究，再逐题完成错题循环测评。独立做完原创考试风格练习后再看解析。教材依据仅为所提供的目录。</p>"
  },
  "quiz": [
    {
      "id": "c04-intro-q01",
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
          "en": "2×4",
          "zh": "2×4"
        },
        {
          "en": "4×2",
          "zh": "4×2"
        },
        {
          "en": "Not defined",
          "zh": "无定义"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Addition is entrywise for equal shapes; matrix multiplication uses row-by-column dot products, and the inner dimensions must match. Multiplication is generally not commutative. Do not multiply corresponding entries to calculate AB.",
        "zh": "同型矩阵逐元素相加；矩阵乘法为行乘列，内维数须相等。矩阵乘法通常不可交换。 计算 AB 不可逐元素相乘。"
      }
    },
    {
      "id": "c04-intro-q02",
      "question": {
        "en": "When is a square matrix invertible?",
        "zh": "方阵何时可逆？"
      },
      "options": [
        {
          "en": "All entries nonzero",
          "zh": "全非零"
        },
        {
          "en": "All entries positive",
          "zh": "全为正"
        },
        {
          "en": "det A=0",
          "zh": "det A=0"
        },
        {
          "en": "det A≠0",
          "zh": "det A≠0"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "A square matrix is invertible precisely when its determinant is nonzero. For a 2×2 matrix swap diagonal entries and negate off-diagonal entries, then divide by the determinant. Use inverse matrices to solve linear systems. A singular matrix has no inverse. (AB)⁻¹=B⁻¹A⁻¹.",
        "zh": "方阵可逆当且仅当行列式非零；二阶逆矩阵交换主对角元素、非对角元素变号，再除以行列式。可用逆矩阵解线性方程组。 奇异矩阵无逆；乘积求逆需要反转顺序。"
      }
    },
    {
      "id": "c04-intro-q03",
      "question": {
        "en": "What happens to det A when two rows are swapped?",
        "zh": "交换两行，行列式如何变化？"
      },
      "options": [
        {
          "en": "Becomes zero",
          "zh": "变零"
        },
        {
          "en": "Doubles",
          "zh": "加倍"
        },
        {
          "en": "Changes sign",
          "zh": "变号"
        },
        {
          "en": "Unchanged",
          "zh": "不变"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "For 2×2 matrices the determinant is ad−bc. For 3×3 matrices use cofactor expansion, with alternating signs. Determinants multiply and measure signed area or volume scaling. Swapping two rows changes the sign of the determinant.",
        "zh": "二阶行列式为 ad−bc；三阶行列式可按余子式展开，符号交替。行列式满足乘法性质，表示有向面积或体积缩放。 交换两行使行列式变号。"
      }
    },
    {
      "id": "c04-intro-q04",
      "question": {
        "en": "What is the area scale factor of A?",
        "zh": "矩阵 A 的面积缩放因子？"
      },
      "options": [
        {
          "en": "trace A",
          "zh": "trace A"
        },
        {
          "en": "|det A|",
          "zh": "|det A|"
        },
        {
          "en": "det A² (in general)",
          "zh": "一般为平方"
        },
        {
          "en": "1/det A",
          "zh": "1/det A"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The columns of a 2×2 transformation matrix are the images of the basis vectors. Composition applies the rightmost matrix first. The magnitude of the determinant is the area scale factor. AB applies B first, then A, for column vectors.",
        "zh": "二阶变换矩阵的列是基向量的像。复合变换先执行最右边的矩阵。行列式绝对值为面积缩放因子。 使用列向量时 AB 先执行 B 再执行 A。"
      }
    },
    {
      "id": "c04-intro-q05",
      "question": {
        "en": "A=[4, 3; 1, 5], B=[3, 2; 4, 1]. Find entry (1,1) of BA.",
        "zh": "A=[4, 3; 1, 5], B=[3, 2; 4, 1]。求 BA 的第 1 行第 1 列元素。"
      },
      "options": [
        {
          "en": "-14",
          "zh": "-14"
        },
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
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Compute BA=[14, 19; 17, 17] using row-by-column multiplication or entrywise addition, as appropriate. Entry=14.",
        "zh": "按行乘列或逐元素加法计算 BA=[14, 19; 17, 17]，所求元素为 14。"
      }
    },
    {
      "id": "c04-intro-q06",
      "question": {
        "en": "A=[4, 3; 1, 5]. Find entry (1,1) of A⁻¹.",
        "zh": "A=[4, 3; 1, 5]，求 A⁻¹ 的第 1 行第 1 列元素。"
      },
      "options": [
        {
          "en": "22/17",
          "zh": "22/17"
        },
        {
          "en": "-12/17",
          "zh": "-12/17"
        },
        {
          "en": "5/17",
          "zh": "5/17"
        },
        {
          "en": "-5/17",
          "zh": "-5/17"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "det A=17. Swap the diagonal and negate off-diagonal entries; divide by 17: A⁻¹=[5/17, -3/17; -1/17, 4/17].",
        "zh": "det A=17；交换对角元素、非对角元素变号，再除以 17，得 A⁻¹=[5/17, -3/17; -1/17, 4/17]。"
      }
    },
    {
      "id": "c04-intro-q07",
      "question": {
        "en": "Find det M for M=[4, 3, 1; 1, 4, 0; 3, 1, 2].",
        "zh": "求 M=[4, 3, 1; 1, 4, 0; 3, 1, 2] 的行列式。"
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
          "en": "16",
          "zh": "16"
        },
        {
          "en": "14",
          "zh": "14"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Expand along row 1: 4·8−3·2+1·(-11)=15.",
        "zh": "按第一行展开：4·8−3·2+1·(-11)=15。"
      }
    },
    {
      "id": "c04-intro-q08",
      "question": {
        "en": "A=[4, 3; 1, 5] maps point (3,1) to (u,v). Find u.",
        "zh": "A=[4, 3; 1, 5] 将点 (3,1) 变换为 (u,v)，求 u。"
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
          "en": "16",
          "zh": "16"
        },
        {
          "en": "14",
          "zh": "14"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Multiply A by the column vector: image=[15; 8].",
        "zh": "矩阵乘列向量，像为 [15; 8]。"
      }
    },
    {
      "id": "c04-intro-q09",
      "question": {
        "en": "A=[5, 3; 1, 6], B=[3, 2; 5, 1]. Find entry (2,1) of 2A+B.",
        "zh": "A=[5, 3; 1, 6], B=[3, 2; 5, 1]。求 2A+B 的第 2 行第 1 列元素。"
      },
      "options": [
        {
          "en": "7",
          "zh": "7"
        },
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
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Compute 2A+B=[13, 8; 7, 13] using row-by-column multiplication or entrywise addition, as appropriate. Entry=7.",
        "zh": "按行乘列或逐元素加法计算 2A+B=[13, 8; 7, 13]，所求元素为 7。"
      }
    },
    {
      "id": "c04-intro-q10",
      "question": {
        "en": "A=[5, 3; 1, 6], AX=[30; 33]. Find component 2 of X.",
        "zh": "A=[5, 3; 1, 6]，AX=[30; 33]，求 X 的第 2 个分量。"
      },
      "options": [
        {
          "en": "-5",
          "zh": "-5"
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
          "en": "6",
          "zh": "6"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "det A=27, A⁻¹=[2/9, -1/9; -1/27, 5/27]; X=A⁻¹·[30; 33]=[3; 5].",
        "zh": "det A=27，A⁻¹=[2/9, -1/9; -1/27, 5/27]；X=A⁻¹·[30; 33]=[3; 5]。"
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
        "en": "<p>A=[8, 1; 1, 9], B=[1, 2; 8, 1]. Find entry (2,1) of 2A+B.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>A=[8, 1; 1, 9], B=[1, 2; 8, 1]。求 2A+B 的第 2 行第 1 列元素。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\((AB)_{ij}=\\sum_k A_{ik}B_{kj},\\quad (m\\times n)(n\\times p)\\to m\\times p\\)</p><p>Compute 2A+B=[17, 4; 10, 19] using row-by-column multiplication or entrywise addition, as appropriate. Entry=10.</p><p><b>Answer: 10</b></p>",
        "zh": "<p><b>方法:</b> \\((AB)_{ij}=\\sum_k A_{ik}B_{kj},\\quad (m\\times n)(n\\times p)\\to m\\times p\\)</p><p>按行乘列或逐元素加法计算 2A+B=[17, 4; 10, 19]，所求元素为 10。</p><p><b>答案: 10</b></p>"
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
        "en": "<p>A=[2, 2; 1, 3]. Find entry (1,2) of A⁻¹.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>A=[2, 2; 1, 3]，求 A⁻¹ 的第 1 行第 2 列元素。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(A^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix},\\quad X=A^{-1}B\\)</p><p>det A=4. Swap the diagonal and negate off-diagonal entries; divide by 4: A⁻¹=[3/4, -1/2; -1/4, 1/2].</p><p><b>Answer: -1/2</b></p>",
        "zh": "<p><b>方法:</b> \\(A^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix},\\quad X=A^{-1}B\\)</p><p>det A=4；交换对角元素、非对角元素变号，再除以 4，得 A⁻¹=[3/4, -1/2; -1/4, 1/2]。</p><p><b>答案: -1/2</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Determinants",
        "zh": "3. 行列式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find det M for M=[3, 2, 1; 1, 3, 0; 2, 1, 2].</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求 M=[3, 2, 1; 1, 3, 0; 2, 1, 2] 的行列式。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\det A=\\sum_j(-1)^{i+j}a_{ij}M_{ij},\\quad\\det(AB)=\\det A\\det B\\)</p><p>Expand along row 1: 3·6−2·2+1·(-5)=9.</p><p><b>Answer: 9</b></p>",
        "zh": "<p><b>方法:</b> \\(\\det A=\\sum_j(-1)^{i+j}a_{ij}M_{ij},\\quad\\det(AB)=\\det A\\det B\\)</p><p>按第一行展开：3·6−2·2+1·(-5)=9。</p><p><b>答案: 9</b></p>"
      }
    }
  ],
  "references": []
};
