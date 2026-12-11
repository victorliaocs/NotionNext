window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c07-review"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/d81af2bc5001834830736690314/5Td5ugmIdw0A.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c08-t02). It is not this FP1 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c08-t02）视频，并非本节 FP1 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "End-of-chapter review exercise 7 · Explore 1",
        "zh": "第 7 章章末复习 · 探究 1"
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
    "en": "<h2>End-of-chapter review exercise 7</h2><h3>01 · Learning objectives</h3><ul><li>Explain and apply The inductive process.</li><li>Explain and apply Proof by Induction for Divisibility.</li></ul><h3>02 · Core concepts and derivation</h3><h4>7.1 The inductive process</h4><p>Prove the base case, assume the statement for an arbitrary integer k in the domain, then deduce the statement for k+1. The implication and base case establish the claim for all subsequent integers.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(P(n_0),\\quad P(k)\\Rightarrow P(k+1)\\quad\\Longrightarrow\\quad P(n)\\ \\forall n\\ge n_0\\)</div><h4>7.2 Proof by Induction for Divisibility</h4><p>Write the inductive hypothesis as an integer multiple of the divisor. Express the next term as a multiple of the previous term plus another multiple of the divisor. Prove the base case separately.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(d\\mid F(k),\\quad F(k+1)=aF(k)+db\\quad\\Rightarrow\\quad d\\mid F(k+1)\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>To prove 1+3+⋯+(2n−1)=n² by induction, what is the term added from n=6 to n=7?</p><p>Base: 1=1². If Sₖ=k² then Sₖ₊₁=k²+2k+1=(k+1)². The term at k=6 is 13.</p><p><b>Answer: 13</b></p><h4>Example 2</h4><p>Base case of (6−1) | (6^n−1), n≥1: what is (6^1−1)/(6−1)?</p><p>Numerator equals the nonzero divisor 5; quotient 1 is an integer.</p><p><b>Answer: 1</b></p><h3>04 · Common errors</h3><ul><li>Checking several examples is not a proof; do not assume P(k+1).</li><li>A few divisible values do not establish the induction step.</li></ul><h3>05 · Independent practice</h3><p>Try the two learning modes: interactive exploration and one-question-at-a-time mastery practice. Then complete the original exam-style questions without looking at the solutions. Source alignment: textbook contents only.</p>",
    "zh": "<h2>第 7 章章末复习</h2><h3>01 · 学习目标</h3><ul><li>理解并运用归纳证明过程。</li><li>理解并运用整除性的归纳证明。</li></ul><h3>02 · 核心知识与推导思路</h3><h4>7.1 归纳证明过程</h4><p>证明初始情形；假设定义域中任意整数 k 成立，再推出 k+1 成立。初始情形与递推蕴含共同建立所有后续整数的命题。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(P(n_0),\\quad P(k)\\Rightarrow P(k+1)\\quad\\Longrightarrow\\quad P(n)\\ \\forall n\\ge n_0\\)</div><h4>7.2 整除性的归纳证明</h4><p>将归纳假设写成除数的整数倍；将下一项表示为前项的倍数加上除数的另一整数倍；单独证明初始情形。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(d\\mid F(k),\\quad F(k+1)=aF(k)+db\\quad\\Rightarrow\\quad d\\mid F(k+1)\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>归纳证明 1+3+⋯+(2n−1)=n²，从 n=6 到 n=7 时加上哪一项？</p><p>初始：1=1²。假设 Sₖ=k²，则 Sₖ₊₁=k²+2k+1=(k+1)²。k=6 时新项为 13。</p><p><b>答案: 13</b></p><h4>例题 2</h4><p>证明 (6−1) 整除 (6^n−1)，n≥1：初始情形中 (6^1−1)/(6−1) 等于？</p><p>分子等于非零除数 5，商为整数 1。</p><p><b>答案: 1</b></p><h3>04 · 常见错误</h3><ul><li>检验若干例子不构成证明；不能直接假设 P(k+1)。</li><li>若干可整除的数值不能建立归纳步骤。</li></ul><h3>05 · 自主练习</h3><p>先通过互动实验探究，再逐题完成错题循环测评。独立做完原创考试风格练习后再看解析。教材依据仅为所提供的目录。</p>"
  },
  "quiz": [
    {
      "id": "c07-review-q01",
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
          "en": "P(k) ⇒ P(k+1)",
          "zh": "P(k) ⇒ P(k+1)"
        },
        {
          "en": "P(k+1) ⇒ P(k) only",
          "zh": "P(k+1) ⇒ P(k) only"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Prove the base case, assume the statement for an arbitrary integer k in the domain, then deduce the statement for k+1. The implication and base case establish the claim for all subsequent integers. Checking several examples is not a proof; do not assume P(k+1).",
        "zh": "证明初始情形；假设定义域中任意整数 k 成立，再推出 k+1 成立。初始情形与递推蕴含共同建立所有后续整数的命题。 检验若干例子不构成证明；不能直接假设 P(k+1)。"
      }
    },
    {
      "id": "c07-review-q02",
      "question": {
        "en": "If d divides F(k) and F(k+1)=3F(k)+2d, what follows?",
        "zh": "若 d 整除 F(k)，且 F(k+1)=3F(k)+2d，可推出？"
      },
      "options": [
        {
          "en": "d=3",
          "zh": "d=3"
        },
        {
          "en": "d divides F(k+1)",
          "zh": "d 整除下一项"
        },
        {
          "en": "d does not divide F(k+1)",
          "zh": "不整除"
        },
        {
          "en": "F(k+1)=0",
          "zh": "F(k+1)=0"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Write the inductive hypothesis as an integer multiple of the divisor. Express the next term as a multiple of the previous term plus another multiple of the divisor. Prove the base case separately. A few divisible values do not establish the induction step.",
        "zh": "将归纳假设写成除数的整数倍；将下一项表示为前项的倍数加上除数的另一整数倍；单独证明初始情形。 若干可整除的数值不能建立归纳步骤。"
      }
    },
    {
      "id": "c07-review-q03",
      "question": {
        "en": "Assuming Σ(7r+4) up to k equals k(7(k+1)+8)/2, find the next partial sum for k=11.",
        "zh": "假设前 k 项 Σ(7r+4)=k(7(k+1)+8)/2，当 k=11 时求下一部分和。"
      },
      "options": [
        {
          "en": "594",
          "zh": "594"
        },
        {
          "en": "595",
          "zh": "595"
        },
        {
          "en": "-594",
          "zh": "-594"
        },
        {
          "en": "593",
          "zh": "593"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Use the hypothesis: Sₖ=506; add 88; Sₖ₊₁=594. The symbolic identity gives the formula for arbitrary k+1.",
        "zh": "用归纳假设得 Sₖ=506，加 88，得 Sₖ₊₁=594。符号恒等式对任意 k+1 成立。"
      }
    },
    {
      "id": "c07-review-q04",
      "question": {
        "en": "If 7^k−1=(7−1)m and m=19608, the induction identity gives 7^(k+1)−1=(7−1)M. Find M.",
        "zh": "若归纳假设 7^k−1=(7−1)m，已知 m=19608，由递推恒等式得 7^(k+1)−1=(7−1)M，求 M。"
      },
      "options": [
        {
          "en": "137257",
          "zh": "137257"
        },
        {
          "en": "-137257",
          "zh": "-137257"
        },
        {
          "en": "137258",
          "zh": "137258"
        },
        {
          "en": "137256",
          "zh": "137256"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "M=7m+1=7·19608+1=137257; the expression is integral whenever m is integral.",
        "zh": "M=7m+1=7·19608+1=137257；任意整数 m 均使其为整数。"
      }
    },
    {
      "id": "c07-review-q05",
      "question": {
        "en": "To prove Σ(ar+b)=n(8(n+1)+8)/2 with a=8, b=4, what term is added at k=12 to reach k+1?",
        "zh": "归纳证明 Σ(8r+4)=n(8(n+1)+8)/2，当 k=12 时，从 k 到 k+1 应加哪一项？"
      },
      "options": [
        {
          "en": "-108",
          "zh": "-108"
        },
        {
          "en": "107",
          "zh": "107"
        },
        {
          "en": "108",
          "zh": "108"
        },
        {
          "en": "109",
          "zh": "109"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Add a(k+1)+b=8·13+4=108. In general k(a(k+1)+2b)/2+a(k+1)+b=(k+1)(a(k+2)+2b)/2.",
        "zh": "加 a(k+1)+b=8·13+4=108。一般地，整理即得 (k+1)(a(k+2)+2b)/2。"
      }
    },
    {
      "id": "c07-review-q06",
      "question": {
        "en": "For F(n)=8^n−1, complete F(k+1)=8F(k)+c. Find c.",
        "zh": "设 F(n)=8^n−1，补全 F(k+1)=8F(k)+c，求 c。"
      },
      "options": [
        {
          "en": "-7",
          "zh": "-7"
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
          "en": "8",
          "zh": "8"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "8(8^k−1)+(8−1)=8^(k+1)−1. Thus c=7; if d divides F(k), it divides F(k+1).",
        "zh": "8(8^k−1)+(8−1)=8^(k+1)−1，故 c=7；若 d 整除 F(k)，也整除 F(k+1)。"
      }
    },
    {
      "id": "c07-review-q07",
      "question": {
        "en": "For Σ(2r+5)=n(2(n+1)+10)/2, what common value is verified at n=1?",
        "zh": "归纳证明 Σ(2r+5)=n(2(n+1)+10)/2 时，n=1 两边的共同值为？"
      },
      "options": [
        {
          "en": "8",
          "zh": "8"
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
          "en": "-7",
          "zh": "-7"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "LHS=2+5=7; RHS=(4+10)/2=7. This establishes the base case.",
        "zh": "左边=2+5=7，右边=(4+10)/2=7，初始情形成立。"
      }
    },
    {
      "id": "c07-review-q08",
      "question": {
        "en": "Base case of (2−1) | (2^n−1), n≥1: what is (2^1−1)/(2−1)?",
        "zh": "证明 (2−1) 整除 (2^n−1)，n≥1：初始情形中 (2^1−1)/(2−1) 等于？"
      },
      "options": [
        {
          "en": "-1",
          "zh": "-1"
        },
        {
          "en": "1",
          "zh": "1"
        },
        {
          "en": "2",
          "zh": "2"
        },
        {
          "en": "0",
          "zh": "0"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Numerator equals the nonzero divisor 1; quotient 1 is an integer.",
        "zh": "分子等于非零除数 1，商为整数 1。"
      }
    },
    {
      "id": "c07-review-q09",
      "question": {
        "en": "To prove 1+3+⋯+(2n−1)=n² by induction, what is the term added from n=3 to n=4?",
        "zh": "归纳证明 1+3+⋯+(2n−1)=n²，从 n=3 到 n=4 时加上哪一项？"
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
        "en": "Base: 1=1². If Sₖ=k² then Sₖ₊₁=k²+2k+1=(k+1)². The term at k=3 is 7.",
        "zh": "初始：1=1²。假设 Sₖ=k²，则 Sₖ₊₁=k²+2k+1=(k+1)²。k=3 时新项为 7。"
      }
    },
    {
      "id": "c07-review-q10",
      "question": {
        "en": "If 3^k−1=(3−1)m and m=1093, the induction identity gives 3^(k+1)−1=(3−1)M. Find M.",
        "zh": "若归纳假设 3^k−1=(3−1)m，已知 m=1093，由递推恒等式得 3^(k+1)−1=(3−1)M，求 M。"
      },
      "options": [
        {
          "en": "3279",
          "zh": "3279"
        },
        {
          "en": "-3280",
          "zh": "-3280"
        },
        {
          "en": "3280",
          "zh": "3280"
        },
        {
          "en": "3281",
          "zh": "3281"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "M=3m+1=3·1093+1=3280; the expression is integral whenever m is integral.",
        "zh": "M=3m+1=3·1093+1=3280；任意整数 m 均使其为整数。"
      }
    },
    {
      "id": "c07-review-q11",
      "question": {
        "en": "To prove Σ(ar+b)=n(4(n+1)+10)/2 with a=4, b=5, what term is added at k=9 to reach k+1?",
        "zh": "归纳证明 Σ(4r+5)=n(4(n+1)+10)/2，当 k=9 时，从 k 到 k+1 应加哪一项？"
      },
      "options": [
        {
          "en": "-45",
          "zh": "-45"
        },
        {
          "en": "44",
          "zh": "44"
        },
        {
          "en": "45",
          "zh": "45"
        },
        {
          "en": "46",
          "zh": "46"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Add a(k+1)+b=4·10+5=45. In general k(a(k+1)+2b)/2+a(k+1)+b=(k+1)(a(k+2)+2b)/2.",
        "zh": "加 a(k+1)+b=4·10+5=45。一般地，整理即得 (k+1)(a(k+2)+2b)/2。"
      }
    },
    {
      "id": "c07-review-q12",
      "question": {
        "en": "For F(n)=4^n−1, complete F(k+1)=4F(k)+c. Find c.",
        "zh": "设 F(n)=4^n−1，补全 F(k+1)=4F(k)+c，求 c。"
      },
      "options": [
        {
          "en": "4",
          "zh": "4"
        },
        {
          "en": "2",
          "zh": "2"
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
      "correct": 3,
      "explanation": {
        "en": "4(4^k−1)+(4−1)=4^(k+1)−1. Thus c=3; if d divides F(k), it divides F(k+1).",
        "zh": "4(4^k−1)+(4−1)=4^(k+1)−1，故 c=3；若 d 整除 F(k)，也整除 F(k+1)。"
      }
    },
    {
      "id": "c07-review-q13",
      "question": {
        "en": "For Σ(5r+5)=n(5(n+1)+10)/2, what common value is verified at n=1?",
        "zh": "归纳证明 Σ(5r+5)=n(5(n+1)+10)/2 时，n=1 两边的共同值为？"
      },
      "options": [
        {
          "en": "-10",
          "zh": "-10"
        },
        {
          "en": "10",
          "zh": "10"
        },
        {
          "en": "11",
          "zh": "11"
        },
        {
          "en": "9",
          "zh": "9"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "LHS=5+5=10; RHS=(10+10)/2=10. This establishes the base case.",
        "zh": "左边=5+5=10，右边=(10+10)/2=10，初始情形成立。"
      }
    },
    {
      "id": "c07-review-q14",
      "question": {
        "en": "Base case of (5−1) | (5^n−1), n≥1: what is (5^1−1)/(5−1)?",
        "zh": "证明 (5−1) 整除 (5^n−1)，n≥1：初始情形中 (5^1−1)/(5−1) 等于？"
      },
      "options": [
        {
          "en": "2",
          "zh": "2"
        },
        {
          "en": "1",
          "zh": "1"
        },
        {
          "en": "-1",
          "zh": "-1"
        },
        {
          "en": "0",
          "zh": "0"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Numerator equals the nonzero divisor 4; quotient 1 is an integer.",
        "zh": "分子等于非零除数 4，商为整数 1。"
      }
    },
    {
      "id": "c07-review-q15",
      "question": {
        "en": "Assuming Σ(6r+5) up to k equals k(6(k+1)+10)/2, find the next partial sum for k=11.",
        "zh": "假设前 k 项 Σ(6r+5)=k(6(k+1)+10)/2，当 k=11 时求下一部分和。"
      },
      "options": [
        {
          "en": "-528",
          "zh": "-528"
        },
        {
          "en": "529",
          "zh": "529"
        },
        {
          "en": "528",
          "zh": "528"
        },
        {
          "en": "527",
          "zh": "527"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Use the hypothesis: Sₖ=451; add 77; Sₖ₊₁=528. The symbolic identity gives the formula for arbitrary k+1.",
        "zh": "用归纳假设得 Sₖ=451，加 77，得 Sₖ₊₁=528。符号恒等式对任意 k+1 成立。"
      }
    },
    {
      "id": "c07-review-q16",
      "question": {
        "en": "If 6^k−1=(6−1)m and m=55987, the induction identity gives 6^(k+1)−1=(6−1)M. Find M.",
        "zh": "若归纳假设 6^k−1=(6−1)m，已知 m=55987，由递推恒等式得 6^(k+1)−1=(6−1)M，求 M。"
      },
      "options": [
        {
          "en": "335923",
          "zh": "335923"
        },
        {
          "en": "-335923",
          "zh": "-335923"
        },
        {
          "en": "335924",
          "zh": "335924"
        },
        {
          "en": "335922",
          "zh": "335922"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "M=6m+1=6·55987+1=335923; the expression is integral whenever m is integral.",
        "zh": "M=6m+1=6·55987+1=335923；任意整数 m 均使其为整数。"
      }
    },
    {
      "id": "c07-review-q17",
      "question": {
        "en": "To prove Σ(ar+b)=n(7(n+1)+10)/2 with a=7, b=5, what term is added at k=12 to reach k+1?",
        "zh": "归纳证明 Σ(7r+5)=n(7(n+1)+10)/2，当 k=12 时，从 k 到 k+1 应加哪一项？"
      },
      "options": [
        {
          "en": "97",
          "zh": "97"
        },
        {
          "en": "-96",
          "zh": "-96"
        },
        {
          "en": "96",
          "zh": "96"
        },
        {
          "en": "95",
          "zh": "95"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Add a(k+1)+b=7·13+5=96. In general k(a(k+1)+2b)/2+a(k+1)+b=(k+1)(a(k+2)+2b)/2.",
        "zh": "加 a(k+1)+b=7·13+5=96。一般地，整理即得 (k+1)(a(k+2)+2b)/2。"
      }
    },
    {
      "id": "c07-review-q18",
      "question": {
        "en": "For F(n)=7^n−1, complete F(k+1)=7F(k)+c. Find c.",
        "zh": "设 F(n)=7^n−1，补全 F(k+1)=7F(k)+c，求 c。"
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
          "en": "5",
          "zh": "5"
        },
        {
          "en": "-6",
          "zh": "-6"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "7(7^k−1)+(7−1)=7^(k+1)−1. Thus c=6; if d divides F(k), it divides F(k+1).",
        "zh": "7(7^k−1)+(7−1)=7^(k+1)−1，故 c=6；若 d 整除 F(k)，也整除 F(k+1)。"
      }
    },
    {
      "id": "c07-review-q19",
      "question": {
        "en": "To prove 1+3+⋯+(2n−1)=n² by induction, what is the term added from n=8 to n=9?",
        "zh": "归纳证明 1+3+⋯+(2n−1)=n²，从 n=8 到 n=9 时加上哪一项？"
      },
      "options": [
        {
          "en": "18",
          "zh": "18"
        },
        {
          "en": "-17",
          "zh": "-17"
        },
        {
          "en": "16",
          "zh": "16"
        },
        {
          "en": "17",
          "zh": "17"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Base: 1=1². If Sₖ=k² then Sₖ₊₁=k²+2k+1=(k+1)². The term at k=8 is 17.",
        "zh": "初始：1=1²。假设 Sₖ=k²，则 Sₖ₊₁=k²+2k+1=(k+1)²。k=8 时新项为 17。"
      }
    },
    {
      "id": "c07-review-q20",
      "question": {
        "en": "Base case of (8−1) | (8^n−1), n≥1: what is (8^1−1)/(8−1)?",
        "zh": "证明 (8−1) 整除 (8^n−1)，n≥1：初始情形中 (8^1−1)/(8−1) 等于？"
      },
      "options": [
        {
          "en": "2",
          "zh": "2"
        },
        {
          "en": "-1",
          "zh": "-1"
        },
        {
          "en": "0",
          "zh": "0"
        },
        {
          "en": "1",
          "zh": "1"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Numerator equals the nonzero divisor 7; quotient 1 is an integer.",
        "zh": "分子等于非零除数 7，商为整数 1。"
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
        "en": "<p>To prove Σ(ar+b)=n(4(n+1)+6)/2 with a=4, b=3, what term is added at k=7 to reach k+1?</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>归纳证明 Σ(4r+3)=n(4(n+1)+6)/2，当 k=7 时，从 k 到 k+1 应加哪一项？</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(P(n_0),\\quad P(k)\\Rightarrow P(k+1)\\quad\\Longrightarrow\\quad P(n)\\ \\forall n\\ge n_0\\)</p><p>Add a(k+1)+b=4·8+3=35. In general k(a(k+1)+2b)/2+a(k+1)+b=(k+1)(a(k+2)+2b)/2.</p><p><b>Answer: 35</b></p>",
        "zh": "<p><b>方法:</b> \\(P(n_0),\\quad P(k)\\Rightarrow P(k+1)\\quad\\Longrightarrow\\quad P(n)\\ \\forall n\\ge n_0\\)</p><p>加 a(k+1)+b=4·8+3=35。一般地，整理即得 (k+1)(a(k+2)+2b)/2。</p><p><b>答案: 35</b></p>"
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
        "en": "<p>Base case of (5−1) | (5^n−1), n≥1: what is (5^1−1)/(5−1)?</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>证明 (5−1) 整除 (5^n−1)，n≥1：初始情形中 (5^1−1)/(5−1) 等于？</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(d\\mid F(k),\\quad F(k+1)=aF(k)+db\\quad\\Rightarrow\\quad d\\mid F(k+1)\\)</p><p>Numerator equals the nonzero divisor 4; quotient 1 is an integer.</p><p><b>Answer: 1</b></p>",
        "zh": "<p><b>方法:</b> \\(d\\mid F(k),\\quad F(k+1)=aF(k)+db\\quad\\Rightarrow\\quad d\\mid F(k+1)\\)</p><p>分子等于非零除数 4，商为整数 1。</p><p><b>答案: 1</b></p>"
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
        "en": "<p>Assuming Σ(6r+3) up to k equals k(6(k+1)+6)/2, find the next partial sum for k=9.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>假设前 k 项 Σ(6r+3)=k(6(k+1)+6)/2，当 k=9 时求下一部分和。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(P(n_0),\\quad P(k)\\Rightarrow P(k+1)\\quad\\Longrightarrow\\quad P(n)\\ \\forall n\\ge n_0\\)</p><p>Use the hypothesis: Sₖ=297; add 63; Sₖ₊₁=360. The symbolic identity gives the formula for arbitrary k+1.</p><p><b>Answer: 360</b></p>",
        "zh": "<p><b>方法:</b> \\(P(n_0),\\quad P(k)\\Rightarrow P(k+1)\\quad\\Longrightarrow\\quad P(n)\\ \\forall n\\ge n_0\\)</p><p>用归纳假设得 Sₖ=297，加 63，得 Sₖ₊₁=360。符号恒等式对任意 k+1 成立。</p><p><b>答案: 360</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Proof by Induction for Divisibility",
        "zh": "4. 整除性的归纳证明"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For F(n)=7^n−1, complete F(k+1)=7F(k)+c. Find c.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>设 F(n)=7^n−1，补全 F(k+1)=7F(k)+c，求 c。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(d\\mid F(k),\\quad F(k+1)=aF(k)+db\\quad\\Rightarrow\\quad d\\mid F(k+1)\\)</p><p>7(7^k−1)+(7−1)=7^(k+1)−1. Thus c=6; if d divides F(k), it divides F(k+1).</p><p><b>Answer: 6</b></p>",
        "zh": "<p><b>方法:</b> \\(d\\mid F(k),\\quad F(k+1)=aF(k)+db\\quad\\Rightarrow\\quad d\\mid F(k+1)\\)</p><p>7(7^k−1)+(7−1)=7^(k+1)−1，故 c=6；若 d 整除 F(k)，也整除 F(k+1)。</p><p><b>答案: 6</b></p>"
      }
    },
    {
      "title": {
        "en": "5. The inductive process",
        "zh": "5. 归纳证明过程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For Σ(8r+3)=n(8(n+1)+6)/2, what common value is verified at n=1?</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>归纳证明 Σ(8r+3)=n(8(n+1)+6)/2 时，n=1 两边的共同值为？</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(P(n_0),\\quad P(k)\\Rightarrow P(k+1)\\quad\\Longrightarrow\\quad P(n)\\ \\forall n\\ge n_0\\)</p><p>LHS=8+3=11; RHS=(16+6)/2=11. This establishes the base case.</p><p><b>Answer: 11</b></p>",
        "zh": "<p><b>方法:</b> \\(P(n_0),\\quad P(k)\\Rightarrow P(k+1)\\quad\\Longrightarrow\\quad P(n)\\ \\forall n\\ge n_0\\)</p><p>左边=8+3=11，右边=(16+6)/2=11，初始情形成立。</p><p><b>答案: 11</b></p>"
      }
    },
    {
      "title": {
        "en": "6. Proof by Induction for Divisibility",
        "zh": "6. 整除性的归纳证明"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>If 2^k−1=(2−1)m and m=63, the induction identity gives 2^(k+1)−1=(2−1)M. Find M.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>若归纳假设 2^k−1=(2−1)m，已知 m=63，由递推恒等式得 2^(k+1)−1=(2−1)M，求 M。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(d\\mid F(k),\\quad F(k+1)=aF(k)+db\\quad\\Rightarrow\\quad d\\mid F(k+1)\\)</p><p>M=2m+1=2·63+1=127; the expression is integral whenever m is integral.</p><p><b>Answer: 127</b></p>",
        "zh": "<p><b>方法:</b> \\(d\\mid F(k),\\quad F(k+1)=aF(k)+db\\quad\\Rightarrow\\quad d\\mid F(k+1)\\)</p><p>M=2m+1=2·63+1=127；任意整数 m 均使其为整数。</p><p><b>答案: 127</b></p>"
      }
    }
  ],
  "references": []
};
