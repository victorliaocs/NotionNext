window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c07-t01"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c08-review). It is not this FP1 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c08-review）视频，并非本节 FP1 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "The inductive process · Explore 1",
        "zh": "归纳证明过程 · 探究 1"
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
        "en": "The inductive process · Explore 2",
        "zh": "归纳证明过程 · 探究 2"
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
    "en": "<h2>The inductive process</h2><h3>01 · Learning objectives</h3><ul><li>Explain and apply The inductive process.</li></ul><h3>02 · Core concepts and derivation</h3><h4>7.1 The inductive process</h4><p>Prove the base case, assume the statement for an arbitrary integer k in the domain, then deduce the statement for k+1. The implication and base case establish the claim for all subsequent integers.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(P(n_0),\\quad P(k)\\Rightarrow P(k+1)\\quad\\Longrightarrow\\quad P(n)\\ \\forall n\\ge n_0\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>To prove Σ(ar+b)=n(2(n+1)+2)/2 with a=2, b=1, what term is added at k=3 to reach k+1?</p><p>Add a(k+1)+b=2·4+1=9. In general k(a(k+1)+2b)/2+a(k+1)+b=(k+1)(a(k+2)+2b)/2.</p><p><b>Answer: 9</b></p><h4>Example 2</h4><p>For Σ(3r+1)=n(3(n+1)+2)/2, what common value is verified at n=1?</p><p>LHS=3+1=4; RHS=(6+2)/2=4. This establishes the base case.</p><p><b>Answer: 4</b></p><h4>Example 3</h4><p>Assuming Σ(4r+1) up to k equals k(4(k+1)+2)/2, find the next partial sum for k=5.</p><p>Use the hypothesis: Sₖ=65; add 25; Sₖ₊₁=90. The symbolic identity gives the formula for arbitrary k+1.</p><p><b>Answer: 90</b></p><h4>Example 4</h4><p>To prove 1+3+⋯+(2n−1)=n² by induction, what is the term added from n=6 to n=7?</p><p>Base: 1=1². If Sₖ=k² then Sₖ₊₁=k²+2k+1=(k+1)². The term at k=6 is 13.</p><p><b>Answer: 13</b></p><h4>Complete induction proof</h4><p>Prove by induction that \\(\\sum_{r=1}^n r^2=n(n+1)(2n+1)/6\\) for all positive integers n.</p><p>Base case: for n=1 both sides equal 1. Assume the formula holds for an arbitrary integer k≥1. Then \\(S_{k+1}=k(k+1)(2k+1)/6+(k+1)^2=(k+1)(k+2)(2k+3)/6\\). This is the required formula for k+1. The claim follows by induction.</p><h3>04 · Common errors</h3><ul><li>Checking several examples is not a proof; do not assume P(k+1).</li></ul><h3>05 · Independent practice</h3><p>Try the two learning modes: interactive exploration and one-question-at-a-time mastery practice. Then complete the original exam-style questions without looking at the solutions. Source alignment: textbook contents only.</p>",
    "zh": "<h2>归纳证明过程</h2><h3>01 · 学习目标</h3><ul><li>理解并运用归纳证明过程。</li></ul><h3>02 · 核心知识与推导思路</h3><h4>7.1 归纳证明过程</h4><p>证明初始情形；假设定义域中任意整数 k 成立，再推出 k+1 成立。初始情形与递推蕴含共同建立所有后续整数的命题。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(P(n_0),\\quad P(k)\\Rightarrow P(k+1)\\quad\\Longrightarrow\\quad P(n)\\ \\forall n\\ge n_0\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>归纳证明 Σ(2r+1)=n(2(n+1)+2)/2，当 k=3 时，从 k 到 k+1 应加哪一项？</p><p>加 a(k+1)+b=2·4+1=9。一般地，整理即得 (k+1)(a(k+2)+2b)/2。</p><p><b>答案: 9</b></p><h4>例题 2</h4><p>归纳证明 Σ(3r+1)=n(3(n+1)+2)/2 时，n=1 两边的共同值为？</p><p>左边=3+1=4，右边=(6+2)/2=4，初始情形成立。</p><p><b>答案: 4</b></p><h4>例题 3</h4><p>假设前 k 项 Σ(4r+1)=k(4(k+1)+2)/2，当 k=5 时求下一部分和。</p><p>用归纳假设得 Sₖ=65，加 25，得 Sₖ₊₁=90。符号恒等式对任意 k+1 成立。</p><p><b>答案: 90</b></p><h4>例题 4</h4><p>归纳证明 1+3+⋯+(2n−1)=n²，从 n=6 到 n=7 时加上哪一项？</p><p>初始：1=1²。假设 Sₖ=k²，则 Sₖ₊₁=k²+2k+1=(k+1)²。k=6 时新项为 13。</p><p><b>答案: 13</b></p><h4>完整归纳证明</h4><p>用归纳法证明：对任意正整数 n，\\(\\sum_{r=1}^n r^2=n(n+1)(2n+1)/6\\)。</p><p>初始：n=1 两边均为 1。假设任意整数 k≥1 时成立，则 \\(S_{k+1}=k(k+1)(2k+1)/6+(k+1)^2=(k+1)(k+2)(2k+3)/6\\)。正是 k+1 时的目标公式。故由数学归纳法得证。</p><h3>04 · 常见错误</h3><ul><li>检验若干例子不构成证明；不能直接假设 P(k+1)。</li></ul><h3>05 · 自主练习</h3><p>先通过互动实验探究，再逐题完成错题循环测评。独立做完原创考试风格练习后再看解析。教材依据仅为所提供的目录。</p>"
  },
  "quiz": [
    {
      "id": "c07-t01-q01",
      "question": {
        "en": "What must be established after the base case?",
        "zh": "初始情形之后必须证明什么？"
      },
      "options": [
        {
          "en": "P(k+1) ⇒ P(k) only",
          "zh": "P(k+1) ⇒ P(k) only"
        },
        {
          "en": "P(k) ⇒ P(k+1)",
          "zh": "P(k) ⇒ P(k+1)"
        },
        {
          "en": "P(k+1) alone by assumption",
          "zh": "直接假设"
        },
        {
          "en": "P(100) only",
          "zh": "P(100) only"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Prove the base case, assume the statement for an arbitrary integer k in the domain, then deduce the statement for k+1. The implication and base case establish the claim for all subsequent integers. Checking several examples is not a proof; do not assume P(k+1).",
        "zh": "证明初始情形；假设定义域中任意整数 k 成立，再推出 k+1 成立。初始情形与递推蕴含共同建立所有后续整数的命题。 检验若干例子不构成证明；不能直接假设 P(k+1)。"
      }
    },
    {
      "id": "c07-t01-q02",
      "question": {
        "en": "To prove Σ(ar+b)=n(8(n+1)+2)/2 with a=8, b=1, what term is added at k=9 to reach k+1?",
        "zh": "归纳证明 Σ(8r+1)=n(8(n+1)+2)/2，当 k=9 时，从 k 到 k+1 应加哪一项？"
      },
      "options": [
        {
          "en": "81",
          "zh": "81"
        },
        {
          "en": "80",
          "zh": "80"
        },
        {
          "en": "-81",
          "zh": "-81"
        },
        {
          "en": "82",
          "zh": "82"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Add a(k+1)+b=8·10+1=81. In general k(a(k+1)+2b)/2+a(k+1)+b=(k+1)(a(k+2)+2b)/2.",
        "zh": "加 a(k+1)+b=8·10+1=81。一般地，整理即得 (k+1)(a(k+2)+2b)/2。"
      }
    },
    {
      "id": "c07-t01-q03",
      "question": {
        "en": "For Σ(2r+2)=n(2(n+1)+4)/2, what common value is verified at n=1?",
        "zh": "归纳证明 Σ(2r+2)=n(2(n+1)+4)/2 时，n=1 两边的共同值为？"
      },
      "options": [
        {
          "en": "4",
          "zh": "4"
        },
        {
          "en": "5",
          "zh": "5"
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
        "en": "LHS=2+2=4; RHS=(4+4)/2=4. This establishes the base case.",
        "zh": "左边=2+2=4，右边=(4+4)/2=4，初始情形成立。"
      }
    },
    {
      "id": "c07-t01-q04",
      "question": {
        "en": "Assuming Σ(3r+2) up to k equals k(3(k+1)+4)/2, find the next partial sum for k=5.",
        "zh": "假设前 k 项 Σ(3r+2)=k(3(k+1)+4)/2，当 k=5 时求下一部分和。"
      },
      "options": [
        {
          "en": "75",
          "zh": "75"
        },
        {
          "en": "76",
          "zh": "76"
        },
        {
          "en": "74",
          "zh": "74"
        },
        {
          "en": "-75",
          "zh": "-75"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Use the hypothesis: Sₖ=55; add 20; Sₖ₊₁=75. The symbolic identity gives the formula for arbitrary k+1.",
        "zh": "用归纳假设得 Sₖ=55，加 20，得 Sₖ₊₁=75。符号恒等式对任意 k+1 成立。"
      }
    },
    {
      "id": "c07-t01-q05",
      "question": {
        "en": "To prove 1+3+⋯+(2n−1)=n² by induction, what is the term added from n=4 to n=5?",
        "zh": "归纳证明 1+3+⋯+(2n−1)=n²，从 n=4 到 n=5 时加上哪一项？"
      },
      "options": [
        {
          "en": "8",
          "zh": "8"
        },
        {
          "en": "-9",
          "zh": "-9"
        },
        {
          "en": "9",
          "zh": "9"
        },
        {
          "en": "10",
          "zh": "10"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Base: 1=1². If Sₖ=k² then Sₖ₊₁=k²+2k+1=(k+1)². The term at k=4 is 9.",
        "zh": "初始：1=1²。假设 Sₖ=k²，则 Sₖ₊₁=k²+2k+1=(k+1)²。k=4 时新项为 9。"
      }
    },
    {
      "id": "c07-t01-q06",
      "question": {
        "en": "For Σ(5r+2)=n(5(n+1)+4)/2, what common value is verified at n=1?",
        "zh": "归纳证明 Σ(5r+2)=n(5(n+1)+4)/2 时，n=1 两边的共同值为？"
      },
      "options": [
        {
          "en": "-7",
          "zh": "-7"
        },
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
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "LHS=5+2=7; RHS=(10+4)/2=7. This establishes the base case.",
        "zh": "左边=5+2=7，右边=(10+4)/2=7，初始情形成立。"
      }
    },
    {
      "id": "c07-t01-q07",
      "question": {
        "en": "Assuming Σ(6r+2) up to k equals k(6(k+1)+4)/2, find the next partial sum for k=8.",
        "zh": "假设前 k 项 Σ(6r+2)=k(6(k+1)+4)/2，当 k=8 时求下一部分和。"
      },
      "options": [
        {
          "en": "-288",
          "zh": "-288"
        },
        {
          "en": "288",
          "zh": "288"
        },
        {
          "en": "289",
          "zh": "289"
        },
        {
          "en": "287",
          "zh": "287"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Use the hypothesis: Sₖ=232; add 56; Sₖ₊₁=288. The symbolic identity gives the formula for arbitrary k+1.",
        "zh": "用归纳假设得 Sₖ=232，加 56，得 Sₖ₊₁=288。符号恒等式对任意 k+1 成立。"
      }
    },
    {
      "id": "c07-t01-q08",
      "question": {
        "en": "To prove Σ(ar+b)=n(7(n+1)+4)/2 with a=7, b=2, what term is added at k=9 to reach k+1?",
        "zh": "归纳证明 Σ(7r+2)=n(7(n+1)+4)/2，当 k=9 时，从 k 到 k+1 应加哪一项？"
      },
      "options": [
        {
          "en": "72",
          "zh": "72"
        },
        {
          "en": "-72",
          "zh": "-72"
        },
        {
          "en": "71",
          "zh": "71"
        },
        {
          "en": "73",
          "zh": "73"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Add a(k+1)+b=7·10+2=72. In general k(a(k+1)+2b)/2+a(k+1)+b=(k+1)(a(k+2)+2b)/2.",
        "zh": "加 a(k+1)+b=7·10+2=72。一般地，整理即得 (k+1)(a(k+2)+2b)/2。"
      }
    },
    {
      "id": "c07-t01-q09",
      "question": {
        "en": "For Σ(8r+2)=n(8(n+1)+4)/2, what common value is verified at n=1?",
        "zh": "归纳证明 Σ(8r+2)=n(8(n+1)+4)/2 时，n=1 两边的共同值为？"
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
        "en": "LHS=8+2=10; RHS=(16+4)/2=10. This establishes the base case.",
        "zh": "左边=8+2=10，右边=(16+4)/2=10，初始情形成立。"
      }
    },
    {
      "id": "c07-t01-q10",
      "question": {
        "en": "To prove 1+3+⋯+(2n−1)=n² by induction, what is the term added from n=2 to n=3?",
        "zh": "归纳证明 1+3+⋯+(2n−1)=n²，从 n=2 到 n=3 时加上哪一项？"
      },
      "options": [
        {
          "en": "-5",
          "zh": "-5"
        },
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
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Base: 1=1². If Sₖ=k² then Sₖ₊₁=k²+2k+1=(k+1)². The term at k=2 is 5.",
        "zh": "初始：1=1²。假设 Sₖ=k²，则 Sₖ₊₁=k²+2k+1=(k+1)²。k=2 时新项为 5。"
      }
    },
    {
      "id": "c07-t01-q11",
      "question": {
        "en": "To prove Σ(ar+b)=n(3(n+1)+6)/2 with a=3, b=3, what term is added at k=6 to reach k+1?",
        "zh": "归纳证明 Σ(3r+3)=n(3(n+1)+6)/2，当 k=6 时，从 k 到 k+1 应加哪一项？"
      },
      "options": [
        {
          "en": "24",
          "zh": "24"
        },
        {
          "en": "25",
          "zh": "25"
        },
        {
          "en": "-24",
          "zh": "-24"
        },
        {
          "en": "23",
          "zh": "23"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Add a(k+1)+b=3·7+3=24. In general k(a(k+1)+2b)/2+a(k+1)+b=(k+1)(a(k+2)+2b)/2.",
        "zh": "加 a(k+1)+b=3·7+3=24。一般地，整理即得 (k+1)(a(k+2)+2b)/2。"
      }
    },
    {
      "id": "c07-t01-q12",
      "question": {
        "en": "For Σ(4r+3)=n(4(n+1)+6)/2, what common value is verified at n=1?",
        "zh": "归纳证明 Σ(4r+3)=n(4(n+1)+6)/2 时，n=1 两边的共同值为？"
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
        "en": "LHS=4+3=7; RHS=(8+6)/2=7. This establishes the base case.",
        "zh": "左边=4+3=7，右边=(8+6)/2=7，初始情形成立。"
      }
    },
    {
      "id": "c07-t01-q13",
      "question": {
        "en": "Assuming Σ(5r+3) up to k equals k(5(k+1)+6)/2, find the next partial sum for k=8.",
        "zh": "假设前 k 项 Σ(5r+3)=k(5(k+1)+6)/2，当 k=8 时求下一部分和。"
      },
      "options": [
        {
          "en": "253",
          "zh": "253"
        },
        {
          "en": "-252",
          "zh": "-252"
        },
        {
          "en": "252",
          "zh": "252"
        },
        {
          "en": "251",
          "zh": "251"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Use the hypothesis: Sₖ=204; add 48; Sₖ₊₁=252. The symbolic identity gives the formula for arbitrary k+1.",
        "zh": "用归纳假设得 Sₖ=204，加 48，得 Sₖ₊₁=252。符号恒等式对任意 k+1 成立。"
      }
    },
    {
      "id": "c07-t01-q14",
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
      "id": "c07-t01-q15",
      "question": {
        "en": "To prove 1+3+⋯+(2n−1)=n² by induction, what is the term added from n=7 to n=8?",
        "zh": "归纳证明 1+3+⋯+(2n−1)=n²，从 n=7 到 n=8 时加上哪一项？"
      },
      "options": [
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
        },
        {
          "en": "15",
          "zh": "15"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Base: 1=1². If Sₖ=k² then Sₖ₊₁=k²+2k+1=(k+1)². The term at k=7 is 15.",
        "zh": "初始：1=1²。假设 Sₖ=k²，则 Sₖ₊₁=k²+2k+1=(k+1)²。k=7 时新项为 15。"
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
        "en": "<p>For Σ(5r+5)=n(5(n+1)+10)/2, what common value is verified at n=1?</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>归纳证明 Σ(5r+5)=n(5(n+1)+10)/2 时，n=1 两边的共同值为？</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(P(n_0),\\quad P(k)\\Rightarrow P(k+1)\\quad\\Longrightarrow\\quad P(n)\\ \\forall n\\ge n_0\\)</p><p>LHS=5+5=10; RHS=(10+10)/2=10. This establishes the base case.</p><p><b>Answer: 10</b></p>",
        "zh": "<p><b>方法:</b> \\(P(n_0),\\quad P(k)\\Rightarrow P(k+1)\\quad\\Longrightarrow\\quad P(n)\\ \\forall n\\ge n_0\\)</p><p>左边=5+5=10，右边=(10+10)/2=10，初始情形成立。</p><p><b>答案: 10</b></p>"
      }
    },
    {
      "title": {
        "en": "2. The inductive process",
        "zh": "2. 归纳证明过程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Assuming Σ(6r+5) up to k equals k(6(k+1)+10)/2, find the next partial sum for k=11.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>假设前 k 项 Σ(6r+5)=k(6(k+1)+10)/2，当 k=11 时求下一部分和。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(P(n_0),\\quad P(k)\\Rightarrow P(k+1)\\quad\\Longrightarrow\\quad P(n)\\ \\forall n\\ge n_0\\)</p><p>Use the hypothesis: Sₖ=451; add 77; Sₖ₊₁=528. The symbolic identity gives the formula for arbitrary k+1.</p><p><b>Answer: 528</b></p>",
        "zh": "<p><b>方法:</b> \\(P(n_0),\\quad P(k)\\Rightarrow P(k+1)\\quad\\Longrightarrow\\quad P(n)\\ \\forall n\\ge n_0\\)</p><p>用归纳假设得 Sₖ=451，加 77，得 Sₖ₊₁=528。符号恒等式对任意 k+1 成立。</p><p><b>答案: 528</b></p>"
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
        "en": "<p>To prove Σ(ar+b)=n(7(n+1)+10)/2 with a=7, b=5, what term is added at k=12 to reach k+1?</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>归纳证明 Σ(7r+5)=n(7(n+1)+10)/2，当 k=12 时，从 k 到 k+1 应加哪一项？</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(P(n_0),\\quad P(k)\\Rightarrow P(k+1)\\quad\\Longrightarrow\\quad P(n)\\ \\forall n\\ge n_0\\)</p><p>Add a(k+1)+b=7·13+5=96. In general k(a(k+1)+2b)/2+a(k+1)+b=(k+1)(a(k+2)+2b)/2.</p><p><b>Answer: 96</b></p>",
        "zh": "<p><b>方法:</b> \\(P(n_0),\\quad P(k)\\Rightarrow P(k+1)\\quad\\Longrightarrow\\quad P(n)\\ \\forall n\\ge n_0\\)</p><p>加 a(k+1)+b=7·13+5=96。一般地，整理即得 (k+1)(a(k+2)+2b)/2。</p><p><b>答案: 96</b></p>"
      }
    },
    {
      "title": {
        "en": "4. The inductive process",
        "zh": "4. 归纳证明过程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>To prove 1+3+⋯+(2n−1)=n² by induction, what is the term added from n=8 to n=9?</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>归纳证明 1+3+⋯+(2n−1)=n²，从 n=8 到 n=9 时加上哪一项？</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(P(n_0),\\quad P(k)\\Rightarrow P(k+1)\\quad\\Longrightarrow\\quad P(n)\\ \\forall n\\ge n_0\\)</p><p>Base: 1=1². If Sₖ=k² then Sₖ₊₁=k²+2k+1=(k+1)². The term at k=8 is 17.</p><p><b>Answer: 17</b></p>",
        "zh": "<p><b>方法:</b> \\(P(n_0),\\quad P(k)\\Rightarrow P(k+1)\\quad\\Longrightarrow\\quad P(n)\\ \\forall n\\ge n_0\\)</p><p>初始：1=1²。假设 Sₖ=k²，则 Sₖ₊₁=k²+2k+1=(k+1)²。k=8 时新项为 17。</p><p><b>答案: 17</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Full induction proof",
        "zh": "5. 完整归纳证明"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Prove by induction that \\(\\sum_{r=1}^n r^2=n(n+1)(2n+1)/6\\) for all positive integers n.</p>",
        "zh": "<p>用归纳法证明：对任意正整数 n，\\(\\sum_{r=1}^n r^2=n(n+1)(2n+1)/6\\)。</p>"
      },
      "solutionHtml": {
        "en": "<p>Base case: for n=1 both sides equal 1. Assume the formula holds for an arbitrary integer k≥1. Then \\(S_{k+1}=k(k+1)(2k+1)/6+(k+1)^2=(k+1)(k+2)(2k+3)/6\\). This is the required formula for k+1. The claim follows by induction.</p>",
        "zh": "<p>初始：n=1 两边均为 1。假设任意整数 k≥1 时成立，则 \\(S_{k+1}=k(k+1)(2k+1)/6+(k+1)^2=(k+1)(k+2)(2k+3)/6\\)。正是 k+1 时的目标公式。故由数学归纳法得证。</p>"
      }
    }
  ],
  "references": []
};
