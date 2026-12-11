window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c12-review"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/bb32e4375001834830753021709/Gk3SAi3l3kkA.mp4",
      "description": {
        "en": "Temporary video from S1 (c01-t02), NOT the current Further Statistics lesson. Replace the src in this topic.js.",
        "zh": "临时借用 S1（c01-t02）视频，并非本节 Further Statistics 教学内容。请替换本 topic.js 的 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "End-of-chapter review exercise 12 · Explore 1",
        "zh": "第 12 章章末复习 · 方法探究 1"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Eight interactive scenarios: change the data, predict and reveal the computation.",
        "zh": "八组互动情境：切换数据、预测结果、揭晓计算。"
      }
    }
  ],
  "notes": {
    "en": "<h2>End-of-chapter review exercise 12</h2><h3>01 · Learning objectives</h3><p>Understand the definitions, select a valid method, calculate accurately, and interpret results in context.</p><h3>02 · Core concepts</h3><h4>12.1 The probability generating function</h4><p>For a nonnegative integer-valued random variable the PGF encodes probabilities as coefficients of powers of t. Its value at t=1 is one. For a finite distribution the PGF is a polynomial.</p><h4>12.2 Mean (E(X)) and variance (Var(X)) using the probability generating function</h4><p>Differentiate the PGF and evaluate at one. The second derivative gives the second factorial moment, not the ordinary second moment. These formulas require the relevant moments to be finite.</p><h4>12.3 The sum of independent random variables</h4><p>For independent nonnegative integer-valued X and Y, the PGF of their sum is the product of the PGFs. Coefficients of the product give the convolution probabilities.</p><h4>12.4 Three or more random variables</h4><p>For mutually independent variables, multiply all PGFs. For n iid Bernoulli trials this gives (1−p+pt)^n, the binomial PGF; independent Poisson variables have additive rates.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>12.1</b> \\(G_X(t)=E(t^X)=\\sum_{k\\ge0}P(X=k)t^k,\\quad G_X(1)=1\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>12.2</b> \\(E(X)=G\\prime(1),\\quad E[X(X-1)]=G\\prime\\prime(1),\\quad \\operatorname{Var}(X)=G\\prime\\prime(1)+G\\prime(1)-[G\\prime(1)]^2\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>12.3</b> \\(G_{X+Y}(t)=G_X(t)G_Y(t),\\quad P(X+Y=k)=\\sum_j P(X=j)P(Y=k-j)\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>12.4</b> \\(G_{\\sum X_i}(t)=\\prod_i G_{X_i}(t),\\quad G_{\\operatorname{Bin}(n,p)}(t)=(1-p+pt)^n,\\quad G_{\\operatorname{Pois}(\\lambda)}(t)=e^{\\lambda(t-1)}\\)</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>G_X(t)=(5+3t+1t²)/9. Find G_X(0.5).</p><p>Substitute t=0.5: (5+3·0.5+1·0.25)/9.</p><p><strong>Answer: 0.75</strong></p><h4>Example 2</h4><p>G_X(t)=(5+7t+1t²)/13. Find Var(X).</p><p>G′(1)=(7+2·1)/13=0.69231; G″(1)=2·1/13=0.15385; Var=0.15385+0.69231−(0.69231)²≈0.36686.</p><p><strong>Answer: 0.36686</strong></p><h4>Example 3</h4><p>Independent X,Y with G_X(t)=(3+5t+8t²)/16, G_Y(t)=0.6+0.4t. Find P(X+Y=2).</p><p>Multiply the two PGFs; coefficients in ascending order: 0.1125, 0.2625, 0.425, 0.2. Coefficient of t^2=0.425.</p><p><strong>Answer: 0.425</strong></p><h4>Example 4</h4><p>3 independent Bernoulli(0.3) variables are added. Find Var(S).</p><p>The product PGF gives Bin(3,0.3); variance=np(1−p)=0.63.</p><p><strong>Answer: 0.63</strong></p><h3>05 · Common errors and exam advice</h3><ul><li>The coefficient of t^k is P(X=k), not G(k).</li><li>Remember the +G′(1) term in the variance.</li><li>Multiply generating functions, not add them; independence matters.</li><li>Pairwise independence alone does not justify the general product formula.</li></ul><h3>06 · Check your understanding</h3><p>Complete the labs, then the mastery quiz; reattempt every wrong answer until mastery. Attempt the original exam-style practice without opening the solutions. Numerical options are rounded to 5 significant figures.</p><h3>07 · Further reading</h3><p>Refer to the textbook section listed at the top of this page. This is original supplementary material, not the textbook or official past papers.</p>",
    "zh": "<h2>第 12 章章末复习</h2><h3>01 · 学习目标</h3><p>理解定义、选择适用方法、准确计算并结合情境解释结论。</p><h3>02 · 核心知识</h3><h4>12.1 概率生成函数</h4><p>对于非负整数值随机变量，PGF 将各概率编码为 t 的幂的系数，且 t=1 时函数值为 1。有限分布的 PGF 是多项式。</p><h4>12.2 利用概率生成函数求期望与方差</h4><p>对 PGF 求导并在 1 处取值。二阶导数给出二阶阶乘矩，并非普通二阶矩；相应矩需存在且有限。</p><h4>12.3 独立随机变量之和</h4><p>对于独立的非负整数值随机变量 X 和 Y，和的 PGF 为各自 PGF 的乘积，乘积系数即卷积概率。</p><h4>12.4 三个或更多随机变量</h4><p>多个相互独立变量的 PGF 相乘。n 次独立同分布 Bernoulli 试验给出 (1−p+pt)^n，即二项分布 PGF；独立 Poisson 变量的参数可相加。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>12.1</b> \\(G_X(t)=E(t^X)=\\sum_{k\\ge0}P(X=k)t^k,\\quad G_X(1)=1\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>12.2</b> \\(E(X)=G\\prime(1),\\quad E[X(X-1)]=G\\prime\\prime(1),\\quad \\operatorname{Var}(X)=G\\prime\\prime(1)+G\\prime(1)-[G\\prime(1)]^2\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>12.3</b> \\(G_{X+Y}(t)=G_X(t)G_Y(t),\\quad P(X+Y=k)=\\sum_j P(X=j)P(Y=k-j)\\)</div><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>12.4</b> \\(G_{\\sum X_i}(t)=\\prod_i G_{X_i}(t),\\quad G_{\\operatorname{Bin}(n,p)}(t)=(1-p+pt)^n,\\quad G_{\\operatorname{Pois}(\\lambda)}(t)=e^{\\lambda(t-1)}\\)</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>G_X(t)=(5+3t+1t²)/9. 求 G_X(0.5)。</p><p>代入 t=0.5：(5+3·0.5+1·0.25)/9。</p><p><strong>答案：0.75</strong></p><h4>例题 2</h4><p>G_X(t)=(5+7t+1t²)/13。求 Var(X)。</p><p>G′(1)=0.69231；G″(1)=0.15385；方差=G″(1)+G′(1)−[G′(1)]²=0.36686。</p><p><strong>答案：0.36686</strong></p><h4>例题 3</h4><p>X、Y 独立，G_X(t)=(3+5t+8t²)/16，G_Y(t)=0.6+0.4t。 求 P(X+Y=2)。</p><p>将两个 PGF 相乘；按幂次升序的系数为 0.1125, 0.2625, 0.425, 0.2。t^2 的系数为 0.425。</p><p><strong>答案：0.425</strong></p><h4>例题 4</h4><p>3 个相互独立的 Bernoulli(0.3) 变量相加。求 Var(S)。</p><p>乘积 PGF 给出 Bin(3,0.3)；方差=np(1−p)=0.63。</p><p><strong>答案：0.63</strong></p><h3>05 · 常见错误与考试建议</h3><ul><li>t^k 的系数是 P(X=k)，而非 G(k)。</li><li>方差公式不可漏掉 +G′(1) 项。</li><li>生成函数应相乘而非相加；独立性至关重要。</li><li>仅两两独立不足以保证一般乘积公式成立。</li></ul><h3>06 · 自我检查</h3><p>完成互动实验和错题循环，直至全部答对。独立完成原创考试风格练习后再看解析。数值选项按 5 位有效数字显示。</p><h3>07 · 延伸阅读</h3><p>参阅本页顶部对应的教材章节。本讲义为原创辅助材料，不是教材原文或官方真题。</p>"
  },
  "quiz": [
    {
      "id": "c12-review-q01",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "G(0) is always zero.",
          "zh": "G(0) 总为零。"
        },
        {
          "en": "Coefficients may be negative probabilities.",
          "zh": "系数可以是负概率。"
        },
        {
          "en": "G(1)=1 for a PGF.",
          "zh": "PGF 满足 G(1)=1。"
        },
        {
          "en": "G(2) must equal P(X=2).",
          "zh": "G(2) 必须等于 P(X=2)。"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "G(1)=1 for a PGF. For a nonnegative integer-valued random variable the PGF encodes probabilities as coefficients of powers of t. Its value at t=1 is one. For a finite distribution the PGF is a polynomial.",
        "zh": "PGF 满足 G(1)=1。对于非负整数值随机变量，PGF 将各概率编码为 t 的幂的系数，且 t=1 时函数值为 1。有限分布的 PGF 是多项式。"
      }
    },
    {
      "id": "c12-review-q02",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "G″(1)=E[X(X−1)] when finite.",
          "zh": "相关矩有限时 G″(1)=E[X(X−1)]。"
        },
        {
          "en": "E(X)=G(1).",
          "zh": "E(X)=G(1)。"
        },
        {
          "en": "G″(1)=Var(X) always.",
          "zh": "G″(1) 总等于方差。"
        },
        {
          "en": "Var(X)=G′(1)².",
          "zh": "Var(X)=G′(1)²。"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "G″(1)=E[X(X−1)] when finite. Differentiate the PGF and evaluate at one. The second derivative gives the second factorial moment, not the ordinary second moment. These formulas require the relevant moments to be finite.",
        "zh": "相关矩有限时 G″(1)=E[X(X−1)]。对 PGF 求导并在 1 处取值。二阶导数给出二阶阶乘矩，并非普通二阶矩；相应矩需存在且有限。"
      }
    },
    {
      "id": "c12-review-q03",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "Add the PGFs of independent sums.",
          "zh": "独立变量之和的 PGF 为各 PGF 相加。"
        },
        {
          "en": "Independent sums have a product PGF.",
          "zh": "独立变量之和具有乘积 PGF。"
        },
        {
          "en": "Independence is never relevant.",
          "zh": "独立性永远无关。"
        },
        {
          "en": "Multiply the means to find the mean of a sum.",
          "zh": "求和的均值应将均值相乘。"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Independent sums have a product PGF. For independent nonnegative integer-valued X and Y, the PGF of their sum is the product of the PGFs. Coefficients of the product give the convolution probabilities.",
        "zh": "独立变量之和具有乘积 PGF。对于独立的非负整数值随机变量 X 和 Y，和的 PGF 为各自 PGF 的乘积，乘积系数即卷积概率。"
      }
    },
    {
      "id": "c12-review-q04",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "The sum of independent Poisson variables has rate equal to the product of rates.",
          "zh": "独立 Poisson 变量之和的参数为各参数之积。"
        },
        {
          "en": "The PGF of n Bernoulli trials is n(1−p+pt).",
          "zh": "n 次 Bernoulli 试验的 PGF 为 n(1−p+pt)。"
        },
        {
          "en": "The sum of independent Poisson variables has rate equal to the sum of rates.",
          "zh": "独立 Poisson 变量之和的参数为各参数之和。"
        },
        {
          "en": "Pairwise independence always implies mutual independence.",
          "zh": "两两独立总能推出相互独立。"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The sum of independent Poisson variables has rate equal to the sum of rates. For mutually independent variables, multiply all PGFs. For n iid Bernoulli trials this gives (1−p+pt)^n, the binomial PGF; independent Poisson variables have additive rates.",
        "zh": "独立 Poisson 变量之和的参数为各参数之和。多个相互独立变量的 PGF 相乘。n 次独立同分布 Bernoulli 试验给出 (1−p+pt)^n，即二项分布 PGF；独立 Poisson 变量的参数可相加。"
      }
    },
    {
      "id": "c12-review-q05",
      "question": {
        "en": "G_X(t)=(2+1t+6t²)/9. Find G_X(0.5).",
        "zh": "G_X(t)=(2+1t+6t²)/9. 求 G_X(0.5)。"
      },
      "options": [
        {
          "en": "0.44444",
          "zh": "0.44444"
        },
        {
          "en": "0.22222",
          "zh": "0.22222"
        },
        {
          "en": "0.62777",
          "zh": "0.62777"
        },
        {
          "en": "0.33333",
          "zh": "0.33333"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Substitute t=0.5: (2+1·0.5+6·0.25)/9.",
        "zh": "代入 t=0.5：(2+1·0.5+6·0.25)/9。"
      }
    },
    {
      "id": "c12-review-q06",
      "question": {
        "en": "G_X(t)=(1+8t+2t²)/11. Find Var(X).",
        "zh": "G_X(t)=(1+8t+2t²)/11。求 Var(X)。"
      },
      "options": [
        {
          "en": "0.13223",
          "zh": "0.13223"
        },
        {
          "en": "0.26446",
          "zh": "0.26446"
        },
        {
          "en": "0.50719",
          "zh": "0.50719"
        },
        {
          "en": "0.19834",
          "zh": "0.19834"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "G′(1)=(8+2·2)/11=1.0909; G″(1)=2·2/11=0.36364; Var=0.36364+1.0909−(1.0909)²≈0.26446.",
        "zh": "G′(1)=1.0909；G″(1)=0.36364；方差=G″(1)+G′(1)−[G′(1)]²=0.26446。"
      }
    },
    {
      "id": "c12-review-q07",
      "question": {
        "en": "Independent X,Y with G_X(t)=(4+6t+8t²)/18, G_Y(t)=0.6+0.4t. Find P(X+Y=2).",
        "zh": "X、Y 独立，G_X(t)=(4+6t+8t²)/18，G_Y(t)=0.6+0.4t。 求 P(X+Y=2)。"
      },
      "options": [
        {
          "en": "0.4",
          "zh": "0.4"
        },
        {
          "en": "0.3",
          "zh": "0.3"
        },
        {
          "en": "0.2",
          "zh": "0.2"
        },
        {
          "en": "0.598",
          "zh": "0.598"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Multiply the two PGFs; coefficients in ascending order: 0.13333, 0.28889, 0.4, 0.17778. Coefficient of t^2=0.4.",
        "zh": "将两个 PGF 相乘；按幂次升序的系数为 0.13333, 0.28889, 0.4, 0.17778。t^2 的系数为 0.4。"
      }
    },
    {
      "id": "c12-review-q08",
      "question": {
        "en": "5 independent Bernoulli(0.5) variables are added. Find Var(S).",
        "zh": "5 个相互独立的 Bernoulli(0.5) 变量相加。求 Var(S)。"
      },
      "options": [
        {
          "en": "0.9375",
          "zh": "0.9375"
        },
        {
          "en": "1.5625",
          "zh": "1.5625"
        },
        {
          "en": "1.25",
          "zh": "1.25"
        },
        {
          "en": "1.875",
          "zh": "1.875"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The product PGF gives Bin(5,0.5); variance=np(1−p)=1.25.",
        "zh": "乘积 PGF 给出 Bin(5,0.5)；方差=np(1−p)=1.25。"
      }
    },
    {
      "id": "c12-review-q09",
      "question": {
        "en": "G_X(t)=c(1+8t+1t²). Find c.",
        "zh": "G_X(t)=c(1+8t+1t²)。求 c。"
      },
      "options": [
        {
          "en": "0.1",
          "zh": "0.1"
        },
        {
          "en": "0.397",
          "zh": "0.397"
        },
        {
          "en": "0.075",
          "zh": "0.075"
        },
        {
          "en": "0.05",
          "zh": "0.05"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "G_X(1)=c·10=1; c=1/10=0.1.",
        "zh": "G_X(1)=c·10=1，c=1/10=0.1。"
      }
    },
    {
      "id": "c12-review-q10",
      "question": {
        "en": "G_X(t)=(5+6t+4t²)/15. Find E(X).",
        "zh": "G_X(t)=(5+6t+4t²)/15。求 E(X)。"
      },
      "options": [
        {
          "en": "0.46666",
          "zh": "0.46666"
        },
        {
          "en": "0.93333",
          "zh": "0.93333"
        },
        {
          "en": "0.7",
          "zh": "0.7"
        },
        {
          "en": "0.95533",
          "zh": "0.95533"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "G′(1)=(6+2·4)/15=0.93333; G″(1)=2·4/15=0.53333; Var=0.53333+0.93333−(0.93333)²≈0.59556.",
        "zh": "G′(1)=0.93333；G″(1)=0.53333；方差=G″(1)+G′(1)−[G′(1)]²=0.59556。"
      }
    },
    {
      "id": "c12-review-q11",
      "question": {
        "en": "Independent X,Y with G_X(t)=(8+8t+4t²)/20, G_Y(t)=0.4+0.6t. Find P(X+Y=2).",
        "zh": "X、Y 独立，G_X(t)=(8+8t+4t²)/20，G_Y(t)=0.4+0.6t。 求 P(X+Y=2)。"
      },
      "options": [
        {
          "en": "0.32",
          "zh": "0.32"
        },
        {
          "en": "0.5444",
          "zh": "0.5444"
        },
        {
          "en": "0.24",
          "zh": "0.24"
        },
        {
          "en": "0.16",
          "zh": "0.16"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Multiply the two PGFs; coefficients in ascending order: 0.16, 0.4, 0.32, 0.12. Coefficient of t^2=0.32.",
        "zh": "将两个 PGF 相乘；按幂次升序的系数为 0.16, 0.4, 0.32, 0.12。t^2 的系数为 0.32。"
      }
    },
    {
      "id": "c12-review-q12",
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
          "en": "0.33152",
          "zh": "0.33152"
        },
        {
          "en": "0.0017025",
          "zh": "0.0017025"
        },
        {
          "en": "0.00227",
          "zh": "0.00227"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Product PGF is exp(10(t−1)); sum~Poisson(10); e^(−10)·10^2/2!=0.00227.",
        "zh": "乘积 PGF 为 exp(10(t−1))；和服从 Poisson(10)；概率=0.00227。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. The probability generating function",
        "zh": "1. 概率生成函数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c12-review-P1 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c12-review-P1 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>G_X(t)=(4+3t+4t²)/11. Find G_X(0.5).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>G_X(t)=(4+3t+4t²)/11. 求 G_X(0.5)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(G_X(t)=E(t^X)=\\sum_{k\\ge0}P(X=k)t^k,\\quad G_X(1)=1\\) [1]</p><p><b>(b)</b> Substitute t=0.5: (4+3·0.5+4·0.25)/11. <strong>0.59091</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(G_X(t)=E(t^X)=\\sum_{k\\ge0}P(X=k)t^k,\\quad G_X(1)=1\\) [1]</p><p><b>(b)</b> 代入 t=0.5：(4+3·0.5+4·0.25)/11。 <strong>0.59091</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "2. Mean (E(X)) and variance (Var(X)) using the probability generating function",
        "zh": "2. 利用概率生成函数求期望与方差"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c12-review-P2 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c12-review-P2 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>G_X(t)=(3+3t+3t²)/9. Find Var(X).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>G_X(t)=(3+3t+3t²)/9。求 Var(X)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(E(X)=G\\prime(1),\\quad E[X(X-1)]=G\\prime\\prime(1),\\quad \\operatorname{Var}(X)=G\\prime\\prime(1)+G\\prime(1)-[G\\prime(1)]^2\\) [1]</p><p><b>(b)</b> G′(1)=(3+2·3)/9=1; G″(1)=2·3/9=0.66667; Var=0.66667+1−(1)²≈0.66667. <strong>0.66667</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(E(X)=G\\prime(1),\\quad E[X(X-1)]=G\\prime\\prime(1),\\quad \\operatorname{Var}(X)=G\\prime\\prime(1)+G\\prime(1)-[G\\prime(1)]^2\\) [1]</p><p><b>(b)</b> G′(1)=1；G″(1)=0.66667；方差=G″(1)+G′(1)−[G′(1)]²=0.66667。 <strong>0.66667</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "3. The sum of independent random variables",
        "zh": "3. 独立随机变量之和"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c12-review-P3 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c12-review-P3 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent X,Y with G_X(t)=(3+7t+3t²)/13, G_Y(t)=0.7+0.3t. Find P(X+Y=0).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>X、Y 独立，G_X(t)=(3+7t+3t²)/13，G_Y(t)=0.7+0.3t。 求 P(X+Y=0)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(G_{X+Y}(t)=G_X(t)G_Y(t),\\quad P(X+Y=k)=\\sum_j P(X=j)P(Y=k-j)\\) [1]</p><p><b>(b)</b> Multiply the two PGFs; coefficients in ascending order: 0.16154, 0.44615, 0.32308, 0.069231. Coefficient of t^0=0.16154. <strong>0.16154</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(G_{X+Y}(t)=G_X(t)G_Y(t),\\quad P(X+Y=k)=\\sum_j P(X=j)P(Y=k-j)\\) [1]</p><p><b>(b)</b> 将两个 PGF 相乘；按幂次升序的系数为 0.16154, 0.44615, 0.32308, 0.069231。t^0 的系数为 0.16154。 <strong>0.16154</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "4. Three or more random variables",
        "zh": "4. 三个或更多随机变量"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c12-review-P4 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c12-review-P4 · 非官方真题"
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
        "en": "5. The probability generating function",
        "zh": "5. 概率生成函数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c12-review-P5 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c12-review-P5 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>G_X(t)=c(5+1t+5t²). Find c.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>G_X(t)=c(5+1t+5t²)。求 c。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(G_X(t)=E(t^X)=\\sum_{k\\ge0}P(X=k)t^k,\\quad G_X(1)=1\\) [1]</p><p><b>(b)</b> G_X(1)=c·11=1; c=1/11=0.090909. <strong>0.090909</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(G_X(t)=E(t^X)=\\sum_{k\\ge0}P(X=k)t^k,\\quad G_X(1)=1\\) [1]</p><p><b>(b)</b> G_X(1)=c·11=1，c=1/11=0.090909。 <strong>0.090909</strong> [3]</p>"
      }
    }
  ],
  "references": []
};
