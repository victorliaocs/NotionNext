window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c12-t04"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/301150ca5001834830673799930/B0Xj12SmstcA.mp4",
      "description": {
        "en": "Temporary video from S1 (c01-t01), NOT the current Further Statistics lesson. Replace the src in this topic.js.",
        "zh": "临时借用 S1（c01-t01）视频，并非本节 Further Statistics 教学内容。请替换本 topic.js 的 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Three or more random variables · Explore 1",
        "zh": "三个或更多随机变量 · 方法探究 1"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Eight interactive scenarios: change the data, predict and reveal the computation.",
        "zh": "八组互动情境：切换数据、预测结果、揭晓计算。"
      }
    },
    {
      "title": {
        "en": "Three or more random variables · Explore 2",
        "zh": "三个或更多随机变量 · 方法探究 2"
      },
      "src": "lab02.html",
      "embed": true,
      "description": {
        "en": "Eight interactive scenarios: change the data, predict and reveal the computation.",
        "zh": "八组互动情境：切换数据、预测结果、揭晓计算。"
      }
    }
  ],
  "notes": {
    "en": "<h2>Three or more random variables</h2><h3>01 · Learning objectives</h3><p>Understand the definitions, select a valid method, calculate accurately, and interpret results in context.</p><h3>02 · Core concepts</h3><h4>12.4 Three or more random variables</h4><p>For mutually independent variables, multiply all PGFs. For n iid Bernoulli trials this gives (1−p+pt)^n, the binomial PGF; independent Poisson variables have additive rates.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>12.4</b> \\(G_{\\sum X_i}(t)=\\prod_i G_{X_i}(t),\\quad G_{\\operatorname{Bin}(n,p)}(t)=(1-p+pt)^n,\\quad G_{\\operatorname{Pois}(\\lambda)}(t)=e^{\\lambda(t-1)}\\)</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>9 independent Bernoulli(0.5) variables are added. Find Var(S).</p><p>The product PGF gives Bin(9,0.5); variance=np(1−p)=2.25.</p><p><strong>Answer: 2.25</strong></p><h4>Example 2</h4><p>Three independent Poisson variables have rates 8, 3, 4. Find P(S=7).</p><p>Product PGF is exp(15(t−1)); sum~Poisson(15); e^(−15)·15^7/7!=0.01037.</p><p><strong>Answer: 0.01037</strong></p><h4>Example 3</h4><p>8 independent Bernoulli(0.6) variables are added. Find P(S=7).</p><p>G_S(t)=(0.4+0.6t)^8; coefficient C(8,7)·0.6^7·0.4^1=0.08958.</p><p><strong>Answer: 0.08958</strong></p><h3>05 · Common errors and exam advice</h3><ul><li>Pairwise independence alone does not justify the general product formula.</li></ul><h3>06 · Check your understanding</h3><p>Complete the labs, then the mastery quiz; reattempt every wrong answer until mastery. Attempt the original exam-style practice without opening the solutions. Numerical options are rounded to 5 significant figures.</p><h3>07 · Further reading</h3><p>Refer to the textbook section listed at the top of this page. This is original supplementary material, not the textbook or official past papers.</p>",
    "zh": "<h2>三个或更多随机变量</h2><h3>01 · 学习目标</h3><p>理解定义、选择适用方法、准确计算并结合情境解释结论。</p><h3>02 · 核心知识</h3><h4>12.4 三个或更多随机变量</h4><p>多个相互独立变量的 PGF 相乘。n 次独立同分布 Bernoulli 试验给出 (1−p+pt)^n，即二项分布 PGF；独立 Poisson 变量的参数可相加。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>12.4</b> \\(G_{\\sum X_i}(t)=\\prod_i G_{X_i}(t),\\quad G_{\\operatorname{Bin}(n,p)}(t)=(1-p+pt)^n,\\quad G_{\\operatorname{Pois}(\\lambda)}(t)=e^{\\lambda(t-1)}\\)</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>9 个相互独立的 Bernoulli(0.5) 变量相加。求 Var(S)。</p><p>乘积 PGF 给出 Bin(9,0.5)；方差=np(1−p)=2.25。</p><p><strong>答案：2.25</strong></p><h4>例题 2</h4><p>三个独立 Poisson 变量的参数为 8, 3, 4。求 P(S=7)。</p><p>乘积 PGF 为 exp(15(t−1))；和服从 Poisson(15)；概率=0.01037。</p><p><strong>答案：0.01037</strong></p><h4>例题 3</h4><p>8 个相互独立的 Bernoulli(0.6) 变量相加。求 P(S=7)。</p><p>G_S(t)=(0.4+0.6t)^8；系数 C(8,7)·0.6^7·0.4^1=0.08958。</p><p><strong>答案：0.08958</strong></p><h3>05 · 常见错误与考试建议</h3><ul><li>仅两两独立不足以保证一般乘积公式成立。</li></ul><h3>06 · 自我检查</h3><p>完成互动实验和错题循环，直至全部答对。独立完成原创考试风格练习后再看解析。数值选项按 5 位有效数字显示。</p><h3>07 · 延伸阅读</h3><p>参阅本页顶部对应的教材章节。本讲义为原创辅助材料，不是教材原文或官方真题。</p>"
  },
  "quiz": [
    {
      "id": "c12-t04-q01",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "The PGF of n Bernoulli trials is n(1−p+pt).",
          "zh": "n 次 Bernoulli 试验的 PGF 为 n(1−p+pt)。"
        },
        {
          "en": "Pairwise independence always implies mutual independence.",
          "zh": "两两独立总能推出相互独立。"
        },
        {
          "en": "The sum of independent Poisson variables has rate equal to the sum of rates.",
          "zh": "独立 Poisson 变量之和的参数为各参数之和。"
        },
        {
          "en": "The sum of independent Poisson variables has rate equal to the product of rates.",
          "zh": "独立 Poisson 变量之和的参数为各参数之积。"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The sum of independent Poisson variables has rate equal to the sum of rates. For mutually independent variables, multiply all PGFs. For n iid Bernoulli trials this gives (1−p+pt)^n, the binomial PGF; independent Poisson variables have additive rates.",
        "zh": "独立 Poisson 变量之和的参数为各参数之和。多个相互独立变量的 PGF 相乘。n 次独立同分布 Bernoulli 试验给出 (1−p+pt)^n，即二项分布 PGF；独立 Poisson 变量的参数可相加。"
      }
    },
    {
      "id": "c12-t04-q02",
      "question": {
        "en": "10 independent Bernoulli(0.75) variables are added. Find Var(S).",
        "zh": "10 个相互独立的 Bernoulli(0.75) 变量相加。求 Var(S)。"
      },
      "options": [
        {
          "en": "1.875",
          "zh": "1.875"
        },
        {
          "en": "2.3438",
          "zh": "2.3438"
        },
        {
          "en": "1.4062",
          "zh": "1.4062"
        },
        {
          "en": "2.8125",
          "zh": "2.8125"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "The product PGF gives Bin(10,0.75); variance=np(1−p)=1.875.",
        "zh": "乘积 PGF 给出 Bin(10,0.75)；方差=np(1−p)=1.875。"
      }
    },
    {
      "id": "c12-t04-q03",
      "question": {
        "en": "Three independent Poisson variables have rates 3, 2, 5. Find P(S=4).",
        "zh": "三个独立 Poisson 变量的参数为 3, 2, 5。求 P(S=4)。"
      },
      "options": [
        {
          "en": "0.014188",
          "zh": "0.014188"
        },
        {
          "en": "0.0094585",
          "zh": "0.0094585"
        },
        {
          "en": "0.018917",
          "zh": "0.018917"
        },
        {
          "en": "0.34267",
          "zh": "0.34267"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Product PGF is exp(10(t−1)); sum~Poisson(10); e^(−10)·10^4/4!=0.018917.",
        "zh": "乘积 PGF 为 exp(10(t−1))；和服从 Poisson(10)；概率=0.018917。"
      }
    },
    {
      "id": "c12-t04-q04",
      "question": {
        "en": "6 independent Bernoulli(0.6) variables are added. Find P(S=6).",
        "zh": "6 个相互独立的 Bernoulli(0.6) 变量相加。求 P(S=6)。"
      },
      "options": [
        {
          "en": "0.36126",
          "zh": "0.36126"
        },
        {
          "en": "0.023328",
          "zh": "0.023328"
        },
        {
          "en": "0.034992",
          "zh": "0.034992"
        },
        {
          "en": "0.046656",
          "zh": "0.046656"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "G_S(t)=(0.4+0.6t)^6; coefficient C(6,6)·0.6^6·0.4^0=0.046656.",
        "zh": "G_S(t)=(0.4+0.6t)^6；系数 C(6,6)·0.6^6·0.4^0=0.046656。"
      }
    },
    {
      "id": "c12-t04-q05",
      "question": {
        "en": "7 independent Bernoulli(0.75) variables are added. Find Var(S).",
        "zh": "7 个相互独立的 Bernoulli(0.75) 变量相加。求 Var(S)。"
      },
      "options": [
        {
          "en": "1.6406",
          "zh": "1.6406"
        },
        {
          "en": "0.98438",
          "zh": "0.98438"
        },
        {
          "en": "1.3125",
          "zh": "1.3125"
        },
        {
          "en": "1.9688",
          "zh": "1.9688"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The product PGF gives Bin(7,0.75); variance=np(1−p)=1.3125.",
        "zh": "乘积 PGF 给出 Bin(7,0.75)；方差=np(1−p)=1.3125。"
      }
    },
    {
      "id": "c12-t04-q06",
      "question": {
        "en": "Three independent Poisson variables have rates 9, 8, 1. Find P(S=2).",
        "zh": "三个独立 Poisson 变量的参数为 9, 8, 1。求 P(S=2)。"
      },
      "options": [
        {
          "en": "2.4673e-06",
          "zh": "2.4673e-06"
        },
        {
          "en": "1.8505e-06",
          "zh": "1.8505e-06"
        },
        {
          "en": "0.33",
          "zh": "0.33"
        },
        {
          "en": "1.2337e-06",
          "zh": "1.2337e-06"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Product PGF is exp(18(t−1)); sum~Poisson(18); e^(−18)·18^2/2!=2.4673e-06.",
        "zh": "乘积 PGF 为 exp(18(t−1))；和服从 Poisson(18)；概率=2.4673e-06。"
      }
    },
    {
      "id": "c12-t04-q07",
      "question": {
        "en": "4 independent Bernoulli(0.75) variables are added. Find P(S=0).",
        "zh": "4 个相互独立的 Bernoulli(0.75) 变量相加。求 P(S=0)。"
      },
      "options": [
        {
          "en": "0.0039063",
          "zh": "0.0039063"
        },
        {
          "en": "0.33262",
          "zh": "0.33262"
        },
        {
          "en": "0.0019531",
          "zh": "0.0019531"
        },
        {
          "en": "0.0029297",
          "zh": "0.0029297"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "G_S(t)=(0.25+0.75t)^4; coefficient C(4,0)·0.75^0·0.25^4=0.0039063.",
        "zh": "G_S(t)=(0.25+0.75t)^4；系数 C(4,0)·0.75^0·0.25^4=0.0039063。"
      }
    },
    {
      "id": "c12-t04-q08",
      "question": {
        "en": "5 independent Bernoulli(0.5) variables are added. Find Var(S).",
        "zh": "5 个相互独立的 Bernoulli(0.5) 变量相加。求 Var(S)。"
      },
      "options": [
        {
          "en": "1.875",
          "zh": "1.875"
        },
        {
          "en": "1.25",
          "zh": "1.25"
        },
        {
          "en": "1.5625",
          "zh": "1.5625"
        },
        {
          "en": "0.9375",
          "zh": "0.9375"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The product PGF gives Bin(5,0.5); variance=np(1−p)=1.25.",
        "zh": "乘积 PGF 给出 Bin(5,0.5)；方差=np(1−p)=1.25。"
      }
    },
    {
      "id": "c12-t04-q09",
      "question": {
        "en": "Three independent Poisson variables have rates 8, 2, 4. Find P(S=0).",
        "zh": "三个独立 Poisson 变量的参数为 8, 2, 4。求 P(S=0)。"
      },
      "options": [
        {
          "en": "4.1576e-07",
          "zh": "4.1576e-07"
        },
        {
          "en": "6.2365e-07",
          "zh": "6.2365e-07"
        },
        {
          "en": "8.3153e-07",
          "zh": "8.3153e-07"
        },
        {
          "en": "0.33",
          "zh": "0.33"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Product PGF is exp(14(t−1)); sum~Poisson(14); e^(−14)·14^0/0!=8.3153e-07.",
        "zh": "乘积 PGF 为 exp(14(t−1))；和服从 Poisson(14)；概率=8.3153e-07。"
      }
    },
    {
      "id": "c12-t04-q10",
      "question": {
        "en": "4 independent Bernoulli(0.4) variables are added. Find P(S=1).",
        "zh": "4 个相互独立的 Bernoulli(0.4) 变量相加。求 P(S=1)。"
      },
      "options": [
        {
          "en": "0.1728",
          "zh": "0.1728"
        },
        {
          "en": "0.2592",
          "zh": "0.2592"
        },
        {
          "en": "0.56155",
          "zh": "0.56155"
        },
        {
          "en": "0.3456",
          "zh": "0.3456"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "G_S(t)=(0.6+0.4t)^4; coefficient C(4,1)·0.4^1·0.6^3=0.3456.",
        "zh": "G_S(t)=(0.6+0.4t)^4；系数 C(4,1)·0.4^1·0.6^3=0.3456。"
      }
    },
    {
      "id": "c12-t04-q11",
      "question": {
        "en": "6 independent Bernoulli(0.75) variables are added. Find Var(S).",
        "zh": "6 个相互独立的 Bernoulli(0.75) 变量相加。求 Var(S)。"
      },
      "options": [
        {
          "en": "1.125",
          "zh": "1.125"
        },
        {
          "en": "0.84375",
          "zh": "0.84375"
        },
        {
          "en": "1.4062",
          "zh": "1.4062"
        },
        {
          "en": "1.6875",
          "zh": "1.6875"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "The product PGF gives Bin(6,0.75); variance=np(1−p)=1.125.",
        "zh": "乘积 PGF 给出 Bin(6,0.75)；方差=np(1−p)=1.125。"
      }
    },
    {
      "id": "c12-t04-q12",
      "question": {
        "en": "Three independent Poisson variables have rates 3, 4, 3. Find P(S=2).",
        "zh": "三个独立 Poisson 变量的参数为 3, 4, 3。求 P(S=2)。"
      },
      "options": [
        {
          "en": "0.001135",
          "zh": "0.001135"
        },
        {
          "en": "0.00227",
          "zh": "0.00227"
        },
        {
          "en": "0.33152",
          "zh": "0.33152"
        },
        {
          "en": "0.0017025",
          "zh": "0.0017025"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Product PGF is exp(10(t−1)); sum~Poisson(10); e^(−10)·10^2/2!=0.00227.",
        "zh": "乘积 PGF 为 exp(10(t−1))；和服从 Poisson(10)；概率=0.00227。"
      }
    },
    {
      "id": "c12-t04-q13",
      "question": {
        "en": "7 independent Bernoulli(0.6) variables are added. Find P(S=6).",
        "zh": "7 个相互独立的 Bernoulli(0.6) 变量相加。求 P(S=6)。"
      },
      "options": [
        {
          "en": "0.09798",
          "zh": "0.09798"
        },
        {
          "en": "0.41753",
          "zh": "0.41753"
        },
        {
          "en": "0.06532",
          "zh": "0.06532"
        },
        {
          "en": "0.13064",
          "zh": "0.13064"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "G_S(t)=(0.4+0.6t)^7; coefficient C(7,6)·0.6^6·0.4^1=0.13064.",
        "zh": "G_S(t)=(0.4+0.6t)^7；系数 C(7,6)·0.6^6·0.4^1=0.13064。"
      }
    },
    {
      "id": "c12-t04-q14",
      "question": {
        "en": "9 independent Bernoulli(0.25) variables are added. Find Var(S).",
        "zh": "9 个相互独立的 Bernoulli(0.25) 变量相加。求 Var(S)。"
      },
      "options": [
        {
          "en": "1.6875",
          "zh": "1.6875"
        },
        {
          "en": "2.5312",
          "zh": "2.5312"
        },
        {
          "en": "2.1094",
          "zh": "2.1094"
        },
        {
          "en": "1.2656",
          "zh": "1.2656"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "The product PGF gives Bin(9,0.25); variance=np(1−p)=1.6875.",
        "zh": "乘积 PGF 给出 Bin(9,0.25)；方差=np(1−p)=1.6875。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Three or more random variables",
        "zh": "1. 三个或更多随机变量"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c12-t04-P1 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c12-t04-P1 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>8 independent Bernoulli(0.75) variables are added. Find Var(S).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>8 个相互独立的 Bernoulli(0.75) 变量相加。求 Var(S)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(G_{\\sum X_i}(t)=\\prod_i G_{X_i}(t),\\quad G_{\\operatorname{Bin}(n,p)}(t)=(1-p+pt)^n,\\quad G_{\\operatorname{Pois}(\\lambda)}(t)=e^{\\lambda(t-1)}\\) [1]</p><p><b>(b)</b> The product PGF gives Bin(8,0.75); variance=np(1−p)=1.5. <strong>1.5</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(G_{\\sum X_i}(t)=\\prod_i G_{X_i}(t),\\quad G_{\\operatorname{Bin}(n,p)}(t)=(1-p+pt)^n,\\quad G_{\\operatorname{Pois}(\\lambda)}(t)=e^{\\lambda(t-1)}\\) [1]</p><p><b>(b)</b> 乘积 PGF 给出 Bin(8,0.75)；方差=np(1−p)=1.5。 <strong>1.5</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "2. Three or more random variables",
        "zh": "2. 三个或更多随机变量"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c12-t04-P2 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c12-t04-P2 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Three independent Poisson variables have rates 3, 8, 1. Find P(S=4).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>三个独立 Poisson 变量的参数为 3, 8, 1。求 P(S=4)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(G_{\\sum X_i}(t)=\\prod_i G_{X_i}(t),\\quad G_{\\operatorname{Bin}(n,p)}(t)=(1-p+pt)^n,\\quad G_{\\operatorname{Pois}(\\lambda)}(t)=e^{\\lambda(t-1)}\\) [1]</p><p><b>(b)</b> Product PGF is exp(12(t−1)); sum~Poisson(12); e^(−12)·12^4/4!=0.0053086. <strong>0.0053086</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(G_{\\sum X_i}(t)=\\prod_i G_{X_i}(t),\\quad G_{\\operatorname{Bin}(n,p)}(t)=(1-p+pt)^n,\\quad G_{\\operatorname{Pois}(\\lambda)}(t)=e^{\\lambda(t-1)}\\) [1]</p><p><b>(b)</b> 乘积 PGF 为 exp(12(t−1))；和服从 Poisson(12)；概率=0.0053086。 <strong>0.0053086</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "3. Three or more random variables",
        "zh": "3. 三个或更多随机变量"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c12-t04-P3 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c12-t04-P3 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>9 independent Bernoulli(0.25) variables are added. Find P(S=3).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>9 个相互独立的 Bernoulli(0.25) 变量相加。求 P(S=3)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(G_{\\sum X_i}(t)=\\prod_i G_{X_i}(t),\\quad G_{\\operatorname{Bin}(n,p)}(t)=(1-p+pt)^n,\\quad G_{\\operatorname{Pois}(\\lambda)}(t)=e^{\\lambda(t-1)}\\) [1]</p><p><b>(b)</b> G_S(t)=(0.75+0.25t)^9; coefficient C(9,3)·0.25^3·0.75^6=0.2336. <strong>0.2336</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(G_{\\sum X_i}(t)=\\prod_i G_{X_i}(t),\\quad G_{\\operatorname{Bin}(n,p)}(t)=(1-p+pt)^n,\\quad G_{\\operatorname{Pois}(\\lambda)}(t)=e^{\\lambda(t-1)}\\) [1]</p><p><b>(b)</b> G_S(t)=(0.75+0.25t)^9；系数 C(9,3)·0.25^3·0.75^6=0.2336。 <strong>0.2336</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "4. Three or more random variables",
        "zh": "4. 三个或更多随机变量"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c12-t04-P4 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c12-t04-P4 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>7 independent Bernoulli(0.6) variables are added. Find Var(S).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>7 个相互独立的 Bernoulli(0.6) 变量相加。求 Var(S)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(G_{\\sum X_i}(t)=\\prod_i G_{X_i}(t),\\quad G_{\\operatorname{Bin}(n,p)}(t)=(1-p+pt)^n,\\quad G_{\\operatorname{Pois}(\\lambda)}(t)=e^{\\lambda(t-1)}\\) [1]</p><p><b>(b)</b> The product PGF gives Bin(7,0.6); variance=np(1−p)=1.68. <strong>1.68</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(G_{\\sum X_i}(t)=\\prod_i G_{X_i}(t),\\quad G_{\\operatorname{Bin}(n,p)}(t)=(1-p+pt)^n,\\quad G_{\\operatorname{Pois}(\\lambda)}(t)=e^{\\lambda(t-1)}\\) [1]</p><p><b>(b)</b> 乘积 PGF 给出 Bin(7,0.6)；方差=np(1−p)=1.68。 <strong>1.68</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "5. Three or more random variables",
        "zh": "5. 三个或更多随机变量"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c12-t04-P5 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c12-t04-P5 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Three independent Poisson variables have rates 6, 6, 3. Find P(S=3).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>三个独立 Poisson 变量的参数为 6, 6, 3。求 P(S=3)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(G_{\\sum X_i}(t)=\\prod_i G_{X_i}(t),\\quad G_{\\operatorname{Bin}(n,p)}(t)=(1-p+pt)^n,\\quad G_{\\operatorname{Pois}(\\lambda)}(t)=e^{\\lambda(t-1)}\\) [1]</p><p><b>(b)</b> Product PGF is exp(15(t−1)); sum~Poisson(15); e^(−15)·15^3/3!=0.00017207. <strong>0.00017207</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(G_{\\sum X_i}(t)=\\prod_i G_{X_i}(t),\\quad G_{\\operatorname{Bin}(n,p)}(t)=(1-p+pt)^n,\\quad G_{\\operatorname{Pois}(\\lambda)}(t)=e^{\\lambda(t-1)}\\) [1]</p><p><b>(b)</b> 乘积 PGF 为 exp(15(t−1))；和服从 Poisson(15)；概率=0.00017207。 <strong>0.00017207</strong> [3]</p>"
      }
    }
  ],
  "references": []
};
