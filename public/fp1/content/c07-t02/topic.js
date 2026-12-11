window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c07-t02"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c08-t01). It is not this FP1 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c08-t01）视频，并非本节 FP1 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Proof by Induction for Divisibility · Explore 1",
        "zh": "整除性的归纳证明 · 探究 1"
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
        "en": "Proof by Induction for Divisibility · Explore 2",
        "zh": "整除性的归纳证明 · 探究 2"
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
    "en": "<h2>Proof by Induction for Divisibility</h2><h3>01 · Learning objectives</h3><ul><li>Explain and apply Proof by Induction for Divisibility.</li></ul><h3>02 · Core concepts and derivation</h3><h4>7.2 Proof by Induction for Divisibility</h4><p>Write the inductive hypothesis as an integer multiple of the divisor. Express the next term as a multiple of the previous term plus another multiple of the divisor. Prove the base case separately.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(d\\mid F(k),\\quad F(k+1)=aF(k)+db\\quad\\Rightarrow\\quad d\\mid F(k+1)\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>For F(n)=2^n−1, complete F(k+1)=2F(k)+c. Find c.</p><p>2(2^k−1)+(2−1)=2^(k+1)−1. Thus c=1; if d divides F(k), it divides F(k+1).</p><p><b>Answer: 1</b></p><h4>Example 2</h4><p>Base case of (3−1) | (3^n−1), n≥1: what is (3^1−1)/(3−1)?</p><p>Numerator equals the nonzero divisor 2; quotient 1 is an integer.</p><p><b>Answer: 1</b></p><h4>Example 3</h4><p>If 4^k−1=(4−1)m and m=21, the induction identity gives 4^(k+1)−1=(4−1)M. Find M.</p><p>M=4m+1=4·21+1=85; the expression is integral whenever m is integral.</p><p><b>Answer: 85</b></p><h4>Example 4</h4><p>Base case of (6−1) | (6^n−1), n≥1: what is (6^1−1)/(6−1)?</p><p>Numerator equals the nonzero divisor 5; quotient 1 is an integer.</p><p><b>Answer: 1</b></p><h4>Complete induction proof</h4><p>Prove by induction that 7 divides \\(8^n-1\\) for every positive integer n.</p><p>Base case: n=1 gives 7. Assume \\(8^k-1=7m\\) for an integer m and arbitrary k≥1. Then \\(8^{k+1}-1=8(8^k-1)+7=7(8m+1)\\). Since 8m+1 is an integer, the next case holds. By induction the statement holds for all positive integers.</p><h3>04 · Common errors</h3><ul><li>A few divisible values do not establish the induction step.</li></ul><h3>05 · Independent practice</h3><p>Try the two learning modes: interactive exploration and one-question-at-a-time mastery practice. Then complete the original exam-style questions without looking at the solutions. Source alignment: textbook contents only.</p>",
    "zh": "<h2>整除性的归纳证明</h2><h3>01 · 学习目标</h3><ul><li>理解并运用整除性的归纳证明。</li></ul><h3>02 · 核心知识与推导思路</h3><h4>7.2 整除性的归纳证明</h4><p>将归纳假设写成除数的整数倍；将下一项表示为前项的倍数加上除数的另一整数倍；单独证明初始情形。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(d\\mid F(k),\\quad F(k+1)=aF(k)+db\\quad\\Rightarrow\\quad d\\mid F(k+1)\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>设 F(n)=2^n−1，补全 F(k+1)=2F(k)+c，求 c。</p><p>2(2^k−1)+(2−1)=2^(k+1)−1，故 c=1；若 d 整除 F(k)，也整除 F(k+1)。</p><p><b>答案: 1</b></p><h4>例题 2</h4><p>证明 (3−1) 整除 (3^n−1)，n≥1：初始情形中 (3^1−1)/(3−1) 等于？</p><p>分子等于非零除数 2，商为整数 1。</p><p><b>答案: 1</b></p><h4>例题 3</h4><p>若归纳假设 4^k−1=(4−1)m，已知 m=21，由递推恒等式得 4^(k+1)−1=(4−1)M，求 M。</p><p>M=4m+1=4·21+1=85；任意整数 m 均使其为整数。</p><p><b>答案: 85</b></p><h4>例题 4</h4><p>证明 (6−1) 整除 (6^n−1)，n≥1：初始情形中 (6^1−1)/(6−1) 等于？</p><p>分子等于非零除数 5，商为整数 1。</p><p><b>答案: 1</b></p><h4>完整归纳证明</h4><p>用归纳法证明：对任意正整数 n，7 整除 \\(8^n-1\\)。</p><p>初始：n=1 时结果为 7。假设任意整数 k≥1 时，\\(8^k-1=7m\\)，其中 m 为整数。则 \\(8^{k+1}-1=8(8^k-1)+7=7(8m+1)\\)。因 8m+1 为整数，k+1 时也成立。故由归纳法得证。</p><h3>04 · 常见错误</h3><ul><li>若干可整除的数值不能建立归纳步骤。</li></ul><h3>05 · 自主练习</h3><p>先通过互动实验探究，再逐题完成错题循环测评。独立做完原创考试风格练习后再看解析。教材依据仅为所提供的目录。</p>"
  },
  "quiz": [
    {
      "id": "c07-t02-q01",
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
      "id": "c07-t02-q02",
      "question": {
        "en": "For F(n)=8^n−1, complete F(k+1)=8F(k)+c. Find c.",
        "zh": "设 F(n)=8^n−1，补全 F(k+1)=8F(k)+c，求 c。"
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
        "en": "8(8^k−1)+(8−1)=8^(k+1)−1. Thus c=7; if d divides F(k), it divides F(k+1).",
        "zh": "8(8^k−1)+(8−1)=8^(k+1)−1，故 c=7；若 d 整除 F(k)，也整除 F(k+1)。"
      }
    },
    {
      "id": "c07-t02-q03",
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
          "en": "2",
          "zh": "2"
        },
        {
          "en": "1",
          "zh": "1"
        },
        {
          "en": "0",
          "zh": "0"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Numerator equals the nonzero divisor 1; quotient 1 is an integer.",
        "zh": "分子等于非零除数 1，商为整数 1。"
      }
    },
    {
      "id": "c07-t02-q04",
      "question": {
        "en": "If 3^k−1=(3−1)m and m=40, the induction identity gives 3^(k+1)−1=(3−1)M. Find M.",
        "zh": "若归纳假设 3^k−1=(3−1)m，已知 m=40，由递推恒等式得 3^(k+1)−1=(3−1)M，求 M。"
      },
      "options": [
        {
          "en": "121",
          "zh": "121"
        },
        {
          "en": "122",
          "zh": "122"
        },
        {
          "en": "120",
          "zh": "120"
        },
        {
          "en": "-121",
          "zh": "-121"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "M=3m+1=3·40+1=121; the expression is integral whenever m is integral.",
        "zh": "M=3m+1=3·40+1=121；任意整数 m 均使其为整数。"
      }
    },
    {
      "id": "c07-t02-q05",
      "question": {
        "en": "For F(n)=4^n−1, complete F(k+1)=4F(k)+c. Find c.",
        "zh": "设 F(n)=4^n−1，补全 F(k+1)=4F(k)+c，求 c。"
      },
      "options": [
        {
          "en": "2",
          "zh": "2"
        },
        {
          "en": "-3",
          "zh": "-3"
        },
        {
          "en": "4",
          "zh": "4"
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
      "id": "c07-t02-q06",
      "question": {
        "en": "Base case of (5−1) | (5^n−1), n≥1: what is (5^1−1)/(5−1)?",
        "zh": "证明 (5−1) 整除 (5^n−1)，n≥1：初始情形中 (5^1−1)/(5−1) 等于？"
      },
      "options": [
        {
          "en": "0",
          "zh": "0"
        },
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
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Numerator equals the nonzero divisor 4; quotient 1 is an integer.",
        "zh": "分子等于非零除数 4，商为整数 1。"
      }
    },
    {
      "id": "c07-t02-q07",
      "question": {
        "en": "If 6^k−1=(6−1)m and m=259, the induction identity gives 6^(k+1)−1=(6−1)M. Find M.",
        "zh": "若归纳假设 6^k−1=(6−1)m，已知 m=259，由递推恒等式得 6^(k+1)−1=(6−1)M，求 M。"
      },
      "options": [
        {
          "en": "1555",
          "zh": "1555"
        },
        {
          "en": "1554",
          "zh": "1554"
        },
        {
          "en": "1556",
          "zh": "1556"
        },
        {
          "en": "-1555",
          "zh": "-1555"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "M=6m+1=6·259+1=1555; the expression is integral whenever m is integral.",
        "zh": "M=6m+1=6·259+1=1555；任意整数 m 均使其为整数。"
      }
    },
    {
      "id": "c07-t02-q08",
      "question": {
        "en": "For F(n)=7^n−1, complete F(k+1)=7F(k)+c. Find c.",
        "zh": "设 F(n)=7^n−1，补全 F(k+1)=7F(k)+c，求 c。"
      },
      "options": [
        {
          "en": "-6",
          "zh": "-6"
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
          "en": "5",
          "zh": "5"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "7(7^k−1)+(7−1)=7^(k+1)−1. Thus c=6; if d divides F(k), it divides F(k+1).",
        "zh": "7(7^k−1)+(7−1)=7^(k+1)−1，故 c=6；若 d 整除 F(k)，也整除 F(k+1)。"
      }
    },
    {
      "id": "c07-t02-q09",
      "question": {
        "en": "Base case of (8−1) | (8^n−1), n≥1: what is (8^1−1)/(8−1)?",
        "zh": "证明 (8−1) 整除 (8^n−1)，n≥1：初始情形中 (8^1−1)/(8−1) 等于？"
      },
      "options": [
        {
          "en": "1",
          "zh": "1"
        },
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
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Numerator equals the nonzero divisor 7; quotient 1 is an integer.",
        "zh": "分子等于非零除数 7，商为整数 1。"
      }
    },
    {
      "id": "c07-t02-q10",
      "question": {
        "en": "If 2^k−1=(2−1)m and m=31, the induction identity gives 2^(k+1)−1=(2−1)M. Find M.",
        "zh": "若归纳假设 2^k−1=(2−1)m，已知 m=31，由递推恒等式得 2^(k+1)−1=(2−1)M，求 M。"
      },
      "options": [
        {
          "en": "63",
          "zh": "63"
        },
        {
          "en": "62",
          "zh": "62"
        },
        {
          "en": "64",
          "zh": "64"
        },
        {
          "en": "-63",
          "zh": "-63"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "M=2m+1=2·31+1=63; the expression is integral whenever m is integral.",
        "zh": "M=2m+1=2·31+1=63；任意整数 m 均使其为整数。"
      }
    },
    {
      "id": "c07-t02-q11",
      "question": {
        "en": "For F(n)=3^n−1, complete F(k+1)=3F(k)+c. Find c.",
        "zh": "设 F(n)=3^n−1，补全 F(k+1)=3F(k)+c，求 c。"
      },
      "options": [
        {
          "en": "-2",
          "zh": "-2"
        },
        {
          "en": "3",
          "zh": "3"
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
        "en": "3(3^k−1)+(3−1)=3^(k+1)−1. Thus c=2; if d divides F(k), it divides F(k+1).",
        "zh": "3(3^k−1)+(3−1)=3^(k+1)−1，故 c=2；若 d 整除 F(k)，也整除 F(k+1)。"
      }
    },
    {
      "id": "c07-t02-q12",
      "question": {
        "en": "Base case of (4−1) | (4^n−1), n≥1: what is (4^1−1)/(4−1)?",
        "zh": "证明 (4−1) 整除 (4^n−1)，n≥1：初始情形中 (4^1−1)/(4−1) 等于？"
      },
      "options": [
        {
          "en": "0",
          "zh": "0"
        },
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
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Numerator equals the nonzero divisor 3; quotient 1 is an integer.",
        "zh": "分子等于非零除数 3，商为整数 1。"
      }
    },
    {
      "id": "c07-t02-q13",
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
          "en": "3905",
          "zh": "3905"
        },
        {
          "en": "3907",
          "zh": "3907"
        },
        {
          "en": "3906",
          "zh": "3906"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "M=5m+1=5·781+1=3906; the expression is integral whenever m is integral.",
        "zh": "M=5m+1=5·781+1=3906；任意整数 m 均使其为整数。"
      }
    },
    {
      "id": "c07-t02-q14",
      "question": {
        "en": "For F(n)=6^n−1, complete F(k+1)=6F(k)+c. Find c.",
        "zh": "设 F(n)=6^n−1，补全 F(k+1)=6F(k)+c，求 c。"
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
          "en": "-5",
          "zh": "-5"
        },
        {
          "en": "6",
          "zh": "6"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "6(6^k−1)+(6−1)=6^(k+1)−1. Thus c=5; if d divides F(k), it divides F(k+1).",
        "zh": "6(6^k−1)+(6−1)=6^(k+1)−1，故 c=5；若 d 整除 F(k)，也整除 F(k+1)。"
      }
    },
    {
      "id": "c07-t02-q15",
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
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Numerator equals the nonzero divisor 6; quotient 1 is an integer.",
        "zh": "分子等于非零除数 6，商为整数 1。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Proof by Induction for Divisibility",
        "zh": "1. 整除性的归纳证明"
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
        "en": "2. Proof by Induction for Divisibility",
        "zh": "2. 整除性的归纳证明"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>If 6^k−1=(6−1)m and m=55987, the induction identity gives 6^(k+1)−1=(6−1)M. Find M.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>若归纳假设 6^k−1=(6−1)m，已知 m=55987，由递推恒等式得 6^(k+1)−1=(6−1)M，求 M。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(d\\mid F(k),\\quad F(k+1)=aF(k)+db\\quad\\Rightarrow\\quad d\\mid F(k+1)\\)</p><p>M=6m+1=6·55987+1=335923; the expression is integral whenever m is integral.</p><p><b>Answer: 335923</b></p>",
        "zh": "<p><b>方法:</b> \\(d\\mid F(k),\\quad F(k+1)=aF(k)+db\\quad\\Rightarrow\\quad d\\mid F(k+1)\\)</p><p>M=6m+1=6·55987+1=335923；任意整数 m 均使其为整数。</p><p><b>答案: 335923</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Proof by Induction for Divisibility",
        "zh": "3. 整除性的归纳证明"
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
        "en": "4. Proof by Induction for Divisibility",
        "zh": "4. 整除性的归纳证明"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Base case of (8−1) | (8^n−1), n≥1: what is (8^1−1)/(8−1)?</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>证明 (8−1) 整除 (8^n−1)，n≥1：初始情形中 (8^1−1)/(8−1) 等于？</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(d\\mid F(k),\\quad F(k+1)=aF(k)+db\\quad\\Rightarrow\\quad d\\mid F(k+1)\\)</p><p>Numerator equals the nonzero divisor 7; quotient 1 is an integer.</p><p><b>Answer: 1</b></p>",
        "zh": "<p><b>方法:</b> \\(d\\mid F(k),\\quad F(k+1)=aF(k)+db\\quad\\Rightarrow\\quad d\\mid F(k+1)\\)</p><p>分子等于非零除数 7，商为整数 1。</p><p><b>答案: 1</b></p>"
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
        "en": "<p>Prove by induction that 7 divides \\(8^n-1\\) for every positive integer n.</p>",
        "zh": "<p>用归纳法证明：对任意正整数 n，7 整除 \\(8^n-1\\)。</p>"
      },
      "solutionHtml": {
        "en": "<p>Base case: n=1 gives 7. Assume \\(8^k-1=7m\\) for an integer m and arbitrary k≥1. Then \\(8^{k+1}-1=8(8^k-1)+7=7(8m+1)\\). Since 8m+1 is an integer, the next case holds. By induction the statement holds for all positive integers.</p>",
        "zh": "<p>初始：n=1 时结果为 7。假设任意整数 k≥1 时，\\(8^k-1=7m\\)，其中 m 为整数。则 \\(8^{k+1}-1=8(8^k-1)+7=7(8m+1)\\)。因 8m+1 为整数，k+1 时也成立。故由归纳法得证。</p>"
      }
    }
  ],
  "references": []
};
