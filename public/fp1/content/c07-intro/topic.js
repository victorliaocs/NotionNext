window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c07-intro"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c07-t02). It is not this FP1 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c07-t02）视频，并非本节 FP1 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "What is proof? · Explore 1",
        "zh": "什么是证明？ · 探究 1"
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
    "en": "<h2>What is proof?</h2><h3>01 · Learning objectives</h3><ul><li>Explain and apply The inductive process.</li><li>Explain and apply Proof by Induction for Divisibility.</li></ul><h3>02 · Core concepts and derivation</h3><h4>7.1 The inductive process</h4><p>Prove the base case, assume the statement for an arbitrary integer k in the domain, then deduce the statement for k+1. The implication and base case establish the claim for all subsequent integers.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(P(n_0),\\quad P(k)\\Rightarrow P(k+1)\\quad\\Longrightarrow\\quad P(n)\\ \\forall n\\ge n_0\\)</div><h4>7.2 Proof by Induction for Divisibility</h4><p>Write the inductive hypothesis as an integer multiple of the divisor. Express the next term as a multiple of the previous term plus another multiple of the divisor. Prove the base case separately.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(d\\mid F(k),\\quad F(k+1)=aF(k)+db\\quad\\Rightarrow\\quad d\\mid F(k+1)\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>To prove Σ(ar+b)=n(2(n+1)+2)/2 with a=2, b=1, what term is added at k=3 to reach k+1?</p><p>Add a(k+1)+b=2·4+1=9. In general k(a(k+1)+2b)/2+a(k+1)+b=(k+1)(a(k+2)+2b)/2.</p><p><b>Answer: 9</b></p><h4>Example 2</h4><p>For F(n)=2^n−1, complete F(k+1)=2F(k)+c. Find c.</p><p>2(2^k−1)+(2−1)=2^(k+1)−1. Thus c=1; if d divides F(k), it divides F(k+1).</p><p><b>Answer: 1</b></p><h3>04 · Common errors</h3><ul><li>Checking several examples is not a proof; do not assume P(k+1).</li><li>A few divisible values do not establish the induction step.</li></ul><h3>05 · Independent practice</h3><p>Try the two learning modes: interactive exploration and one-question-at-a-time mastery practice. Then complete the original exam-style questions without looking at the solutions. Source alignment: textbook contents only.</p>",
    "zh": "<h2>什么是证明？</h2><h3>01 · 学习目标</h3><ul><li>理解并运用归纳证明过程。</li><li>理解并运用整除性的归纳证明。</li></ul><h3>02 · 核心知识与推导思路</h3><h4>7.1 归纳证明过程</h4><p>证明初始情形；假设定义域中任意整数 k 成立，再推出 k+1 成立。初始情形与递推蕴含共同建立所有后续整数的命题。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(P(n_0),\\quad P(k)\\Rightarrow P(k+1)\\quad\\Longrightarrow\\quad P(n)\\ \\forall n\\ge n_0\\)</div><h4>7.2 整除性的归纳证明</h4><p>将归纳假设写成除数的整数倍；将下一项表示为前项的倍数加上除数的另一整数倍；单独证明初始情形。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(d\\mid F(k),\\quad F(k+1)=aF(k)+db\\quad\\Rightarrow\\quad d\\mid F(k+1)\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>归纳证明 Σ(2r+1)=n(2(n+1)+2)/2，当 k=3 时，从 k 到 k+1 应加哪一项？</p><p>加 a(k+1)+b=2·4+1=9。一般地，整理即得 (k+1)(a(k+2)+2b)/2。</p><p><b>答案: 9</b></p><h4>例题 2</h4><p>设 F(n)=2^n−1，补全 F(k+1)=2F(k)+c，求 c。</p><p>2(2^k−1)+(2−1)=2^(k+1)−1，故 c=1；若 d 整除 F(k)，也整除 F(k+1)。</p><p><b>答案: 1</b></p><h3>04 · 常见错误</h3><ul><li>检验若干例子不构成证明；不能直接假设 P(k+1)。</li><li>若干可整除的数值不能建立归纳步骤。</li></ul><h3>05 · 自主练习</h3><p>先通过互动实验探究，再逐题完成错题循环测评。独立做完原创考试风格练习后再看解析。教材依据仅为所提供的目录。</p>"
  },
  "quiz": [
    {
      "id": "c07-intro-q01",
      "question": {
        "en": "What must be established after the base case?",
        "zh": "初始情形之后必须证明什么？"
      },
      "options": [
        {
          "en": "P(100) only",
          "zh": "P(100) only"
        },
        {
          "en": "P(k+1) alone by assumption",
          "zh": "直接假设"
        },
        {
          "en": "P(k+1) ⇒ P(k) only",
          "zh": "P(k+1) ⇒ P(k) only"
        },
        {
          "en": "P(k) ⇒ P(k+1)",
          "zh": "P(k) ⇒ P(k+1)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Prove the base case, assume the statement for an arbitrary integer k in the domain, then deduce the statement for k+1. The implication and base case establish the claim for all subsequent integers. Checking several examples is not a proof; do not assume P(k+1).",
        "zh": "证明初始情形；假设定义域中任意整数 k 成立，再推出 k+1 成立。初始情形与递推蕴含共同建立所有后续整数的命题。 检验若干例子不构成证明；不能直接假设 P(k+1)。"
      }
    },
    {
      "id": "c07-intro-q02",
      "question": {
        "en": "If d divides F(k) and F(k+1)=3F(k)+2d, what follows?",
        "zh": "若 d 整除 F(k)，且 F(k+1)=3F(k)+2d，可推出？"
      },
      "options": [
        {
          "en": "F(k+1)=0",
          "zh": "F(k+1)=0"
        },
        {
          "en": "d does not divide F(k+1)",
          "zh": "不整除"
        },
        {
          "en": "d divides F(k+1)",
          "zh": "d 整除下一项"
        },
        {
          "en": "d=3",
          "zh": "d=3"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Write the inductive hypothesis as an integer multiple of the divisor. Express the next term as a multiple of the previous term plus another multiple of the divisor. Prove the base case separately. A few divisible values do not establish the induction step.",
        "zh": "将归纳假设写成除数的整数倍；将下一项表示为前项的倍数加上除数的另一整数倍；单独证明初始情形。 若干可整除的数值不能建立归纳步骤。"
      }
    },
    {
      "id": "c07-intro-q03",
      "question": {
        "en": "For Σ(4r+3)=n(4(n+1)+6)/2, what common value is verified at n=1?",
        "zh": "归纳证明 Σ(4r+3)=n(4(n+1)+6)/2 时，n=1 两边的共同值为？"
      },
      "options": [
        {
          "en": "7",
          "zh": "7"
        },
        {
          "en": "8",
          "zh": "8"
        },
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "-7",
          "zh": "-7"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "LHS=4+3=7; RHS=(8+6)/2=7. This establishes the base case.",
        "zh": "左边=4+3=7，右边=(8+6)/2=7，初始情形成立。"
      }
    },
    {
      "id": "c07-intro-q04",
      "question": {
        "en": "Base case of (4−1) | (4^n−1), n≥1: what is (4^1−1)/(4−1)?",
        "zh": "证明 (4−1) 整除 (4^n−1)，n≥1：初始情形中 (4^1−1)/(4−1) 等于？"
      },
      "options": [
        {
          "en": "2",
          "zh": "2"
        },
        {
          "en": "0",
          "zh": "0"
        },
        {
          "en": "-1",
          "zh": "-1"
        },
        {
          "en": "1",
          "zh": "1"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Numerator equals the nonzero divisor 3; quotient 1 is an integer.",
        "zh": "分子等于非零除数 3，商为整数 1。"
      }
    },
    {
      "id": "c07-intro-q05",
      "question": {
        "en": "Assuming Σ(5r+3) up to k equals k(5(k+1)+6)/2, find the next partial sum for k=8.",
        "zh": "假设前 k 项 Σ(5r+3)=k(5(k+1)+6)/2，当 k=8 时求下一部分和。"
      },
      "options": [
        {
          "en": "251",
          "zh": "251"
        },
        {
          "en": "-252",
          "zh": "-252"
        },
        {
          "en": "253",
          "zh": "253"
        },
        {
          "en": "252",
          "zh": "252"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Use the hypothesis: Sₖ=204; add 48; Sₖ₊₁=252. The symbolic identity gives the formula for arbitrary k+1.",
        "zh": "用归纳假设得 Sₖ=204，加 48，得 Sₖ₊₁=252。符号恒等式对任意 k+1 成立。"
      }
    },
    {
      "id": "c07-intro-q06",
      "question": {
        "en": "If 5^k−1=(5−1)m and m=781, the induction identity gives 5^(k+1)−1=(5−1)M. Find M.",
        "zh": "若归纳假设 5^k−1=(5−1)m，已知 m=781，由递推恒等式得 5^(k+1)−1=(5−1)M，求 M。"
      },
      "options": [
        {
          "en": "-3906",
          "zh": "-3906"
        },
        {
          "en": "3906",
          "zh": "3906"
        },
        {
          "en": "3905",
          "zh": "3905"
        },
        {
          "en": "3907",
          "zh": "3907"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "M=5m+1=5·781+1=3906; the expression is integral whenever m is integral.",
        "zh": "M=5m+1=5·781+1=3906；任意整数 m 均使其为整数。"
      }
    },
    {
      "id": "c07-intro-q07",
      "question": {
        "en": "To prove Σ(ar+b)=n(6(n+1)+6)/2 with a=6, b=3, what term is added at k=9 to reach k+1?",
        "zh": "归纳证明 Σ(6r+3)=n(6(n+1)+6)/2，当 k=9 时，从 k 到 k+1 应加哪一项？"
      },
      "options": [
        {
          "en": "-63",
          "zh": "-63"
        },
        {
          "en": "64",
          "zh": "64"
        },
        {
          "en": "62",
          "zh": "62"
        },
        {
          "en": "63",
          "zh": "63"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Add a(k+1)+b=6·10+3=63. In general k(a(k+1)+2b)/2+a(k+1)+b=(k+1)(a(k+2)+2b)/2.",
        "zh": "加 a(k+1)+b=6·10+3=63。一般地，整理即得 (k+1)(a(k+2)+2b)/2。"
      }
    },
    {
      "id": "c07-intro-q08",
      "question": {
        "en": "For F(n)=6^n−1, complete F(k+1)=6F(k)+c. Find c.",
        "zh": "设 F(n)=6^n−1，补全 F(k+1)=6F(k)+c，求 c。"
      },
      "options": [
        {
          "en": "5",
          "zh": "5"
        },
        {
          "en": "4",
          "zh": "4"
        },
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "-5",
          "zh": "-5"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "6(6^k−1)+(6−1)=6^(k+1)−1. Thus c=5; if d divides F(k), it divides F(k+1).",
        "zh": "6(6^k−1)+(6−1)=6^(k+1)−1，故 c=5；若 d 整除 F(k)，也整除 F(k+1)。"
      }
    },
    {
      "id": "c07-intro-q09",
      "question": {
        "en": "To prove 1+3+⋯+(2n−1)=n² by induction, what is the term added from n=7 to n=8?",
        "zh": "归纳证明 1+3+⋯+(2n−1)=n²，从 n=7 到 n=8 时加上哪一项？"
      },
      "options": [
        {
          "en": "16",
          "zh": "16"
        },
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
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Base: 1=1². If Sₖ=k² then Sₖ₊₁=k²+2k+1=(k+1)². The term at k=7 is 15.",
        "zh": "初始：1=1²。假设 Sₖ=k²，则 Sₖ₊₁=k²+2k+1=(k+1)²。k=7 时新项为 15。"
      }
    },
    {
      "id": "c07-intro-q10",
      "question": {
        "en": "Base case of (7−1) | (7^n−1), n≥1: what is (7^1−1)/(7−1)?",
        "zh": "证明 (7−1) 整除 (7^n−1)，n≥1：初始情形中 (7^1−1)/(7−1) 等于？"
      },
      "options": [
        {
          "en": "0",
          "zh": "0"
        },
        {
          "en": "-1",
          "zh": "-1"
        },
        {
          "en": "2",
          "zh": "2"
        },
        {
          "en": "1",
          "zh": "1"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Numerator equals the nonzero divisor 6; quotient 1 is an integer.",
        "zh": "分子等于非零除数 6，商为整数 1。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. The inductive process",
        "zh": "1. 归纳证明过程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Assuming Σ(8r+1) up to k equals k(8(k+1)+2)/2, find the next partial sum for k=9.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>假设前 k 项 Σ(8r+1)=k(8(k+1)+2)/2，当 k=9 时求下一部分和。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(P(n_0),\\quad P(k)\\Rightarrow P(k+1)\\quad\\Longrightarrow\\quad P(n)\\ \\forall n\\ge n_0\\)</p><p>Use the hypothesis: Sₖ=369; add 81; Sₖ₊₁=450. The symbolic identity gives the formula for arbitrary k+1.</p><p><b>Answer: 450</b></p>",
        "zh": "<p><b>方法:</b> \\(P(n_0),\\quad P(k)\\Rightarrow P(k+1)\\quad\\Longrightarrow\\quad P(n)\\ \\forall n\\ge n_0\\)</p><p>用归纳假设得 Sₖ=369，加 81，得 Sₖ₊₁=450。符号恒等式对任意 k+1 成立。</p><p><b>答案: 450</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Proof by Induction for Divisibility",
        "zh": "2. 整除性的归纳证明"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For F(n)=2^n−1, complete F(k+1)=2F(k)+c. Find c.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>设 F(n)=2^n−1，补全 F(k+1)=2F(k)+c，求 c。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(d\\mid F(k),\\quad F(k+1)=aF(k)+db\\quad\\Rightarrow\\quad d\\mid F(k+1)\\)</p><p>2(2^k−1)+(2−1)=2^(k+1)−1. Thus c=1; if d divides F(k), it divides F(k+1).</p><p><b>Answer: 1</b></p>",
        "zh": "<p><b>方法:</b> \\(d\\mid F(k),\\quad F(k+1)=aF(k)+db\\quad\\Rightarrow\\quad d\\mid F(k+1)\\)</p><p>2(2^k−1)+(2−1)=2^(k+1)−1，故 c=1；若 d 整除 F(k)，也整除 F(k+1)。</p><p><b>答案: 1</b></p>"
      }
    },
    {
      "title": {
        "en": "3. The inductive process",
        "zh": "3. 归纳证明过程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For Σ(3r+2)=n(3(n+1)+4)/2, what common value is verified at n=1?</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>归纳证明 Σ(3r+2)=n(3(n+1)+4)/2 时，n=1 两边的共同值为？</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(P(n_0),\\quad P(k)\\Rightarrow P(k+1)\\quad\\Longrightarrow\\quad P(n)\\ \\forall n\\ge n_0\\)</p><p>LHS=3+2=5; RHS=(6+4)/2=5. This establishes the base case.</p><p><b>Answer: 5</b></p>",
        "zh": "<p><b>方法:</b> \\(P(n_0),\\quad P(k)\\Rightarrow P(k+1)\\quad\\Longrightarrow\\quad P(n)\\ \\forall n\\ge n_0\\)</p><p>左边=3+2=5，右边=(6+4)/2=5，初始情形成立。</p><p><b>答案: 5</b></p>"
      }
    }
  ],
  "references": []
};
