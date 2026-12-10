window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c07-t01"] = {
  "videos": [
    {
      "title": {
        "en": "The binomial distribution",
        "zh": "二项分布"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "The binomial distribution · CIE 9709 S1 · Bilingual mathematics video by Math1234567.",
        "zh": "二项分布 · CIE 9709 S1 · Math1234567 双语数学教学视频。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "The binomial distribution · Explore method 1",
        "zh": "二项分布 · 方法探究1"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Explore eight input scenarios; predict, visualise and reveal the calculation.",
        "zh": "探索八种输入情境；预测、观察并显示计算过程。"
      }
    },
    {
      "title": {
        "en": "The binomial distribution · Explore methods 2–3",
        "zh": "二项分布 · 方法探究2–3"
      },
      "src": "lab02.html",
      "embed": true,
      "description": {
        "en": "Explore eight input scenarios; predict, visualise and reveal the calculation.",
        "zh": "探索八种输入情境；预测、观察并显示计算过程。"
      }
    }
  ],
  "notes": {
    "en": "<h2>The binomial distribution</h2><h3>01 · Learning objectives</h3><p>Explain the concept, apply the method to data, and interpret the result in context.</p><h3>02 · Core concepts</h3><p>A binomial variable counts successes in a fixed number n of independent Bernoulli trials, each with constant success probability p. The support is 0,1,…,n.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\">\\(P(X=r)={}^nC_r p^r(1-p)^{n-r},\\ E(X)=np,\\ Var(X)=np(1-p)\\).</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>X ~ B(10, 0.3). Find P(X=2). Give 3 significant figures.</p><p>C(10,2)×0.3²×0.7^8 ≈ 0.233.</p><p><strong>Answer: 0.233</strong></p><h4>Example 2</h4><p>X ~ B(11, 0.3). Find P(X≤2). Give 3 significant figures.</p><p>Σ(k=0…2) C(11,k)×0.3^k×0.7^(11−k) ≈ 0.313.</p><p><strong>Answer: 0.313</strong></p><h4>Example 3</h4><p>X ~ B(12, 0.3). Find P(X≥1). Give 3 significant figures.</p><p>1−0.7^12 ≈ 0.986.</p><p><strong>Answer: 0.986</strong></p><h3>05 · Common errors and exam advice</h3><p>For at least r use 1−P(X≤r−1). Check fixed n, independence, two outcomes and constant p.</p><h3>06 · Check your understanding</h3><p>Complete both labs and the mastery quiz. Reattempt every incorrect question; then attempt the exam-style practice without opening solutions.</p><h3>07 · Official exam resources</h3><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge official past papers and specimen papers</a></p>",
    "zh": "<h2>二项分布</h2><h3>01 · 学习目标</h3><p>解释核心概念，应用方法解决数据问题，并结合情境解释结果。</p><h3>02 · 核心知识</h3><p>二项随机变量计数固定 n 次独立伯努利试验中的成功次数，每次成功概率恒为 p。取值为0到n。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\">P(X=r)=C(n,r)pʳ(1−p)ⁿ⁻ʳ；期望 np，方差 np(1−p)。</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>X ~ B(10, 0.3)。求 P(X=2)。 保留3位有效数字。</p><p>C(10,2)×0.3²×0.7^8 ≈ 0.233。</p><p><strong>答案：0.233</strong></p><h4>例题 2</h4><p>X ~ B(11, 0.3)。求 P(X≤2)。 保留3位有效数字。</p><p>Σ(k=0…2) C(11,k)×0.3^k×0.7^(11−k) ≈ 0.313。</p><p><strong>答案：0.313</strong></p><h4>例题 3</h4><p>X ~ B(12, 0.3)。求 P(X≥1)。 保留3位有效数字。</p><p>1−0.7^12 ≈ 0.986。</p><p><strong>答案：0.986</strong></p><h3>05 · 常见错误与考试建议</h3><p>至少 r 用 1−P(X≤r−1)。检查固定次数、独立、两结果、恒定 p。</p><h3>06 · 自我检查</h3><p>完成两个互动实验及错题循环测评；重做每道错题，然后独立完成考试风格练习，最后查看解析。</p><h3>07 · 官方考试资源</h3><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge 官方历年真题及样卷入口</a></p>"
  },
  "quiz": [
    {
      "id": "c07-t01-q01",
      "question": {
        "en": "X ~ B(6, 0.3). Find P(X=2). Give 3 significant figures.",
        "zh": "X ~ B(6, 0.3)。求 P(X=2)。 保留3位有效数字。"
      },
      "options": [
        "0.676",
        "0.162",
        "0.324",
        "0.486"
      ],
      "correct": 2,
      "explanation": {
        "en": "C(6,2)×0.3²×0.7^4 ≈ 0.324.",
        "zh": "C(6,2)×0.3²×0.7^4 ≈ 0.324。"
      }
    },
    {
      "id": "c07-t01-q02",
      "question": {
        "en": "X ~ B(6, 0.3). Find P(X≤2). Give 3 significant figures.",
        "zh": "X ~ B(6, 0.3)。求 P(X≤2)。 保留3位有效数字。"
      },
      "options": [
        "0.372",
        "0.744",
        "0.256",
        "0.999999"
      ],
      "correct": 1,
      "explanation": {
        "en": "Σ(k=0…2) C(6,k)×0.3^k×0.7^(6−k) ≈ 0.744.",
        "zh": "Σ(k=0…2) C(6,k)×0.3^k×0.7^(6−k) ≈ 0.744。"
      }
    },
    {
      "id": "c07-t01-q03",
      "question": {
        "en": "X ~ B(6, 0.3). Find P(X≥1). Give 3 significant figures.",
        "zh": "X ~ B(6, 0.3)。求 P(X≥1)。 保留3位有效数字。"
      },
      "options": [
        "0.441",
        "0.882",
        "0.118",
        "0.999999"
      ],
      "correct": 1,
      "explanation": {
        "en": "1−0.7^6 ≈ 0.882.",
        "zh": "1−0.7^6 ≈ 0.882。"
      }
    },
    {
      "id": "c07-t01-q04",
      "question": {
        "en": "X ~ B(7, 0.3). Find P(X=2). Give 3 significant figures.",
        "zh": "X ~ B(7, 0.3)。求 P(X=2)。 保留3位有效数字。"
      },
      "options": [
        "0.318",
        "0.682",
        "0.159",
        "0.477"
      ],
      "correct": 0,
      "explanation": {
        "en": "C(7,2)×0.3²×0.7^5 ≈ 0.318.",
        "zh": "C(7,2)×0.3²×0.7^5 ≈ 0.318。"
      }
    },
    {
      "id": "c07-t01-q05",
      "question": {
        "en": "X ~ B(7, 0.3). Find P(X≤2). Give 3 significant figures.",
        "zh": "X ~ B(7, 0.3)。求 P(X≤2)。 保留3位有效数字。"
      },
      "options": [
        "0.3235",
        "0.9705",
        "0.647",
        "0.353"
      ],
      "correct": 2,
      "explanation": {
        "en": "Σ(k=0…2) C(7,k)×0.3^k×0.7^(7−k) ≈ 0.647.",
        "zh": "Σ(k=0…2) C(7,k)×0.3^k×0.7^(7−k) ≈ 0.647。"
      }
    },
    {
      "id": "c07-t01-q06",
      "question": {
        "en": "X ~ B(7, 0.3). Find P(X≥1). Give 3 significant figures.",
        "zh": "X ~ B(7, 0.3)。求 P(X≥1)。 保留3位有效数字。"
      },
      "options": [
        "0.918",
        "0.999999",
        "0.459",
        "0.082"
      ],
      "correct": 0,
      "explanation": {
        "en": "1−0.7^7 ≈ 0.918.",
        "zh": "1−0.7^7 ≈ 0.918。"
      }
    },
    {
      "id": "c07-t01-q07",
      "question": {
        "en": "X ~ B(8, 0.3). Find P(X=2). Give 3 significant figures.",
        "zh": "X ~ B(8, 0.3)。求 P(X=2)。 保留3位有效数字。"
      },
      "options": [
        "0.148",
        "0.296",
        "0.444",
        "0.704"
      ],
      "correct": 1,
      "explanation": {
        "en": "C(8,2)×0.3²×0.7^6 ≈ 0.296.",
        "zh": "C(8,2)×0.3²×0.7^6 ≈ 0.296。"
      }
    },
    {
      "id": "c07-t01-q08",
      "question": {
        "en": "X ~ B(8, 0.3). Find P(X≤2). Give 3 significant figures.",
        "zh": "X ~ B(8, 0.3)。求 P(X≤2)。 保留3位有效数字。"
      },
      "options": [
        "0.448",
        "0.828",
        "0.552",
        "0.276"
      ],
      "correct": 2,
      "explanation": {
        "en": "Σ(k=0…2) C(8,k)×0.3^k×0.7^(8−k) ≈ 0.552.",
        "zh": "Σ(k=0…2) C(8,k)×0.3^k×0.7^(8−k) ≈ 0.552。"
      }
    },
    {
      "id": "c07-t01-q09",
      "question": {
        "en": "X ~ B(8, 0.3). Find P(X≥1). Give 3 significant figures.",
        "zh": "X ~ B(8, 0.3)。求 P(X≥1)。 保留3位有效数字。"
      },
      "options": [
        "0.999999",
        "0.942",
        "0.058",
        "0.471"
      ],
      "correct": 1,
      "explanation": {
        "en": "1−0.7^8 ≈ 0.942.",
        "zh": "1−0.7^8 ≈ 0.942。"
      }
    },
    {
      "id": "c07-t01-q10",
      "question": {
        "en": "X ~ B(9, 0.3). Find P(X=2). Give 3 significant figures.",
        "zh": "X ~ B(9, 0.3)。求 P(X=2)。 保留3位有效数字。"
      },
      "options": [
        "0.267",
        "0.1335",
        "0.4005",
        "0.733"
      ],
      "correct": 0,
      "explanation": {
        "en": "C(9,2)×0.3²×0.7^7 ≈ 0.267.",
        "zh": "C(9,2)×0.3²×0.7^7 ≈ 0.267。"
      }
    },
    {
      "id": "c07-t01-q11",
      "question": {
        "en": "X ~ B(9, 0.3). Find P(X≤2). Give 3 significant figures.",
        "zh": "X ~ B(9, 0.3)。求 P(X≤2)。 保留3位有效数字。"
      },
      "options": [
        "0.2315",
        "0.6945",
        "0.537",
        "0.463"
      ],
      "correct": 3,
      "explanation": {
        "en": "Σ(k=0…2) C(9,k)×0.3^k×0.7^(9−k) ≈ 0.463.",
        "zh": "Σ(k=0…2) C(9,k)×0.3^k×0.7^(9−k) ≈ 0.463。"
      }
    },
    {
      "id": "c07-t01-q12",
      "question": {
        "en": "X ~ B(9, 0.3). Find P(X≥1). Give 3 significant figures.",
        "zh": "X ~ B(9, 0.3)。求 P(X≥1)。 保留3位有效数字。"
      },
      "options": [
        "0.96",
        "0.999999",
        "0.04",
        "0.48"
      ],
      "correct": 0,
      "explanation": {
        "en": "1−0.7^9 ≈ 0.96.",
        "zh": "1−0.7^9 ≈ 0.96。"
      }
    },
    {
      "id": "c07-t01-concept-1",
      "question": {
        "en": "Which condition is required for a binomial model?",
        "zh": "二项模型要求哪个条件？"
      },
      "options": [
        {
          "en": "Fixed trial count and constant success probability",
          "zh": "固定试验数和恒定成功概率"
        },
        {
          "en": "Different probabilities every trial",
          "zh": "每次概率不同"
        },
        {
          "en": "Only one outcome",
          "zh": "只有一种结果"
        },
        {
          "en": "Stop at first success",
          "zh": "首次成功即停止"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Binomial counts successes in a fixed number of independent Bernoulli trials.",
        "zh": "二项变量计数固定次数独立伯努利试验的成功次数。"
      }
    },
    {
      "id": "c07-t01-concept-2",
      "question": {
        "en": "Which expression is P(X≥r)?",
        "zh": "P(X≥r)的正确表达式是哪项？"
      },
      "options": [
        {
          "en": "1−P(X≤r)",
          "zh": "1−P(X≤r)"
        },
        {
          "en": "1−P(X≤r−1)",
          "zh": "1−P(X≤r−1)"
        },
        {
          "en": "P(X=r)",
          "zh": "P(X=r)"
        },
        {
          "en": "P(X≤r−1)",
          "zh": "P(X≤r−1)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The complement of at least r is at most r−1.",
        "zh": "至少r的补集是至多r−1。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Quality inspection",
        "zh": "1. 质量抽检"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c07-t01-P1 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c07-t01-P1 · 非 Cambridge 真题"
      },
      "marks": 8,
      "questionHtml": {
        "en": "<p>Each of 12 independently produced items is defective with probability 0.08. X counts defects. Give probabilities to 3 s.f.</p><div style=\"margin:10px 0\"><b>(a)</b> State the distribution and justify it. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Find P(X=2). <small>[3]</small></div><div style=\"margin:10px 0\"><b>(c)</b> Find P(X≥1). <small>[2]</small></div>",
        "zh": "<p>12件独立生产的产品各有0.08概率为次品，X为次品数。概率保留3位有效数字。</p><div style=\"margin:10px 0\"><b>(a)</b> 写出分布并解释。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 求P(X=2)。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(c)</b> 求P(X≥1)。 <small>[2]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> X~B(12,0.08): fixed trials, independence, two outcomes and constant probability. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> C(12,2)×0.08²×0.92¹⁰≈0.183. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(c)</b> 1−0.92¹²≈0.632. <small>[2]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> X~B(12,0.08)：固定次数、独立、两种结果及恒定概率。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> C(12,2)×0.08²×0.92¹⁰≈0.183。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(c)</b> 1−0.92¹²≈0.632。 <small>[2]</small></div>"
      }
    },
    {
      "title": {
        "en": "2. Cumulative binomial probability",
        "zh": "2. 二项累积概率"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c07-t01-P2 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c07-t01-P2 · 非 Cambridge 真题"
      },
      "marks": 8,
      "questionHtml": {
        "en": "<p>X~B(10,0.3). Give probabilities to 3 s.f.</p><div style=\"margin:10px 0\"><b>(a)</b> Find P(X≤2). <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Find P(3≤X≤6). <small>[3]</small></div><div style=\"margin:10px 0\"><b>(c)</b> Find E(X) and Var(X). <small>[2]</small></div>",
        "zh": "<p>X~B(10,0.3)，概率保留3位有效数字。</p><div style=\"margin:10px 0\"><b>(a)</b> 求P(X≤2)。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 求P(3≤X≤6)。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(c)</b> 求E(X)及Var(X)。 <small>[2]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> Add terms for x=0,1,2: \\(\\sum_{x=0}^2 {10\\choose x}0.3^x0.7^{10-x}\\)≈0.383. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> P(X≤6)−P(X≤2)≈0.607. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(c)</b> np=3; np(1−p)=2.1. <small>[2]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> 相加x=0、1、2的二项概率：\\(\\sum_{x=0}^2 {10\\choose x}0.3^x0.7^{10-x}\\)≈0.383。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> P(X≤6)−P(X≤2)≈0.607。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(c)</b> np=3；np(1−p)=2.1。 <small>[2]</small></div>"
      }
    },
    {
      "title": {
        "en": "3. Recovering the probability",
        "zh": "3. 反求成功概率"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c07-t01-P3 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c07-t01-P3 · 非 Cambridge 真题"
      },
      "marks": 5,
      "questionHtml": {
        "en": "<p>X~B(20,p) and E(X)=5.</p><div style=\"margin:10px 0\"><b>(a)</b> Find p and Var(X). <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Find P(X=0) to 3 s.f. <small>[2]</small></div>",
        "zh": "<p>X~B(20,p)且E(X)=5。</p><div style=\"margin:10px 0\"><b>(a)</b> 求p及Var(X)。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 求P(X=0)，保留3位有效数字。 <small>[2]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> 20p=5 ⇒ p=0.25; variance=20×0.25×0.75=3.75. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 0.75²⁰≈0.00317. <small>[2]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> p=0.25；方差=3.75。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 0.75²⁰≈0.00317。 <small>[2]</small></div>"
      }
    },
    {
      "title": {
        "en": "4. Minimum sample size",
        "zh": "4. 最小样本量"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c07-t01-P4 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c07-t01-P4 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<p>Independent trials succeed with probability 0.2.</p><div style=\"margin:10px 0\"><b>(a)</b> Find an expression for P(at least one success in n trials). <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Find the least n for which the probability is at least 0.95. <small>[4]</small></div>",
        "zh": "<p>独立试验的成功概率为0.2。</p><div style=\"margin:10px 0\"><b>(a)</b> 写出n次中至少一次成功的概率。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 求该概率至少0.95时的最小n。 <small>[4]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> 1−0.8ⁿ. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 0.8ⁿ≤0.05 ⇒ n≥ln(0.05)/ln(0.8)≈13.4251; n=14. At n=13 the probability is 0.945, at 14 it is 0.956. <small>[4]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> 1−0.8ⁿ。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 0.8ⁿ≤0.05，取对数并注意负数除法，n≥13.4251，最小n=14；13次概率0.945，14次0.956。 <small>[4]</small></div>"
      }
    },
    {
      "title": {
        "en": "5. Conditional binomial model",
        "zh": "5. 二项条件概率"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c07-t01-P5 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c07-t01-P5 · 非 Cambridge 真题"
      },
      "marks": 7,
      "questionHtml": {
        "en": "<p>A fair coin is tossed independently 8 times. X counts heads.</p><div style=\"margin:10px 0\"><b>(a)</b> Find P(X=4). <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Find P(X=4 | X≥4). <small>[4]</small></div>",
        "zh": "<p>独立掷公平硬币8次，X为正面次数。</p><div style=\"margin:10px 0\"><b>(a)</b> 求P(X=4)。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 求P(X=4 | X≥4)。 <small>[4]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> C(8,4)/2⁸=70/256=35/128. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> P(X≥4)=(70+56+28+8+1)/256=163/256. Ratio=70/163≈0.429. <small>[4]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> C(8,4)/2⁸=35/128。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> P(X≥4)=163/256；条件概率70/163≈0.429。 <small>[4]</small></div>"
      }
    }
  ],
  "references": []
};

// MITS AUTO PLACEHOLDER NOTICE BEGIN
(function () {
  var v = window.MITS_CONTENT["c07-t01"].videos[0];
  if (v && typeof v.src === "string" && v.src.split(/[?#]/)[0].endsWith("/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4")) {
    v.description = {en: "Temporary preview: this video is from Topic 1.4 (cumulative frequency graphs), not the current lesson.", zh: "临时预览：当前视频来自 1.4 累积频数图，并非本课对应视频。"};
  }
})();
// MITS AUTO PLACEHOLDER NOTICE END
