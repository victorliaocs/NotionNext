window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["cross-03"] = {
  "videos": [
    {
      "title": {
        "en": "Cross-topic review exercise 3",
        "zh": "跨章节复习 3"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Cross-topic review exercise 3 · CIE 9709 S1 · Bilingual mathematics video by Math1234567.",
        "zh": "跨章节复习 3 · CIE 9709 S1 · Math1234567 双语数学教学视频。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Mixed revision explorer",
        "zh": "综合复习探究"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Explore eight input scenarios; predict, visualise and reveal the calculation.",
        "zh": "探索八种输入情境；预测、观察并显示计算过程。"
      }
    }
  ],
  "notes": {
    "en": "<h2>Cross-topic review exercise 3</h2><p>Review the following methods, then complete the quiz and structured exercises.</p><h3>Discrete random variables</h3><p>List possible values x and associated P(X=x). Distinguish outcomes from values of X.</p><p>Do not assume values of a random variable are equally likely just because individual outcomes are.</p><a href=\"#c06-t01\">Return to lesson</a><h3>Probability distributions</h3><p>\\(\\sum_x P(X=x)=1,\\ P(X\\in A)=\\sum_{x\\in A}P(X=x)\\).</p><p>Distinguish strict and non-strict inequalities; include only values satisfying the condition.</p><a href=\"#c06-t02\">Return to lesson</a><h3>Expectation and variance of a discrete random variable</h3><p>\\(E(X)=\\sum xp,\\ E(X^2)=\\sum x^2p,\\ Var(X)=E(X^2)-[E(X)]^2\\).</p><p>For aX+b, expectation becomes aE(X)+b and variance becomes a²Var(X). Never square probabilities in E(X²).</p><a href=\"#c06-t03\">Return to lesson</a><h3>The binomial distribution</h3><p>\\(P(X=r)={}^nC_r p^r(1-p)^{n-r},\\ E(X)=np,\\ Var(X)=np(1-p)\\).</p><p>For at least r use 1−P(X≤r−1). Check fixed n, independence, two outcomes and constant p.</p><a href=\"#c07-t01\">Return to lesson</a><h3>The geometric distribution</h3><p>\\(P(X=r)=(1-p)^{r-1}p,\\ P(X>r)=(1-p)^r,\\ E(X)=1/p\\).</p><p>A first success on trial r requires r−1 failures followed by success. Do not use a binomial coefficient.</p><a href=\"#c07-t02\">Return to lesson</a><h3>Continuous random variables</h3><p>P(a<X<b) = area under the density between a and b; endpoints do not change the probability.</p><p>A density height is not a probability. The uniform example is an illustration of area, not an additional required distribution formula.</p><a href=\"#c08-t01\">Return to lesson</a><h3>The normal distribution</h3><p>\\(X\\sim N(\\mu,\\sigma^2),\\quad Z=(X-\\mu)/\\sigma,\\quad \\Phi(z)=P(Z\\le z)\\).</p><p>The second parameter is variance, not standard deviation. Sketch the desired region and subtract CDFs for an interval.</p><a href=\"#c08-t02\">Return to lesson</a><h3>Modelling with the normal distribution</h3><p>\\(x=\\mu+\\sigma\\Phi^{-1}(p)\\); for two known percentiles, \\(x_i=\\mu+\\sigma z_i\\).</p><p>Convert upper-tail probabilities to left-tail probabilities before inversion. Check σ>0 and interpret units.</p><a href=\"#c08-t03\">Return to lesson</a><h3>The normal approximation to the binomial distribution</h3><p>\\(B(n,p)\\approx N(np,np(1-p))\\). \\(P(X\\le k)\\approx P(Y<k+0.5)\\), \\(P(X\\ge k)\\approx P(Y>k-0.5)\\).</p><p>A common adequacy check is np and n(1−p) both greater than 5; follow exam guidance. Apply continuity correction before standardising.</p><a href=\"#c08-t04\">Return to lesson</a><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge official past papers and specimen papers</a></p>",
    "zh": "<h2>跨章节复习 3</h2><p>复习下列方法，再完成错题循环及结构化练习。</p><h3>离散随机变量</h3><p>列出 x 及 P(X=x)；区分基本结果与随机变量取值。</p><p>即使基本结果等可能，随机变量的各取值也未必等可能。</p><a href=\"#c06-t01\">返回课程</a><h3>概率分布</h3><p>概率和为1；属于某集合的概率为对应概率之和。</p><p>区分严格和非严格不等号，只累加满足条件的取值。</p><a href=\"#c06-t02\">返回课程</a><h3>离散随机变量的期望与方差</h3><p>E(X)=Σxp；E(X²)=Σx²p；Var(X)=E(X²)−[E(X)]²。</p><p>aX+b的期望为aE(X)+b，方差为a²Var(X)；计算 E(X²) 时不要平方概率。</p><a href=\"#c06-t03\">返回课程</a><h3>二项分布</h3><p>P(X=r)=C(n,r)pʳ(1−p)ⁿ⁻ʳ；期望 np，方差 np(1−p)。</p><p>至少 r 用 1−P(X≤r−1)。检查固定次数、独立、两结果、恒定 p。</p><a href=\"#c07-t01\">返回课程</a><h3>几何分布</h3><p>P(X=r)=(1−p)ʳ⁻¹p；P(X>r)=(1−p)ʳ；期望 1/p。</p><p>第 r 次首次成功需前 r−1 次失败，第 r 次成功；无需二项式系数。</p><a href=\"#c07-t02\">返回课程</a><h3>连续随机变量</h3><p>P(a<X<b) 等于 a 到 b 间密度曲线下的面积；端点不改变概率。</p><p>密度高度不是概率；均匀模型仅用于理解面积，不额外要求掌握该分布公式。</p><a href=\"#c08-t01\">返回课程</a><h3>正态分布</h3><p>X~N(μ,σ²)，Z=(X−μ)/σ；Φ(z)=P(Z≤z)。</p><p>第二参数为方差而非标准差；先画阴影区域，区间概率用两个累积概率相减。</p><a href=\"#c08-t02\">返回课程</a><h3>正态分布建模</h3><p>x=μ+σΦ⁻¹(p)；两个已知分位数满足 xᵢ=μ+σzᵢ。</p><p>逆运算前将右尾概率转为左尾概率；检查 σ>0 并解释单位。</p><a href=\"#c08-t03\">返回课程</a><h3>二项分布的正态近似</h3><p>B(n,p)≈N(np,np(1−p))；≤k 用 k+0.5，≥k 用 k−0.5。</p><p>常见适用性判断为 np 与 n(1−p) 均大于5，按考试要求；先连续性修正再标准化。</p><a href=\"#c08-t04\">返回课程</a><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge 官方历年真题及样卷入口</a></p>"
  },
  "quiz": [
    {
      "id": "cross-03-q01",
      "question": {
        "en": "A fair coin is tossed 12 times. X counts heads. How many possible values can X take?",
        "zh": "公平硬币抛 12 次，X 为正面次数。X有多少种可能取值？"
      },
      "options": [
        "14",
        "12",
        "26",
        "13"
      ],
      "correct": 3,
      "explanation": {
        "en": "12+1 = 13.",
        "zh": "12+1 = 13。"
      }
    },
    {
      "id": "cross-03-q02",
      "question": {
        "en": "A fair coin is tossed 12 times. X counts heads. Find P(X=0). Give up to 6 significant figures if needed.",
        "zh": "公平硬币抛 12 次，X 为正面次数。求 P(X=0)。 必要时保留6位有效数字。"
      },
      "options": [
        "0.999756",
        "0.000244141",
        "0.000366212",
        "0.000122071"
      ],
      "correct": 1,
      "explanation": {
        "en": "(1/2)^12 ≈ 0.000244141.",
        "zh": "(1/2)^12 ≈ 0.000244141。"
      }
    },
    {
      "id": "cross-03-q03",
      "question": {
        "en": "A fair coin is tossed 12 times. X counts heads. Find P(X≥1). Give up to 6 significant figures if needed.",
        "zh": "公平硬币抛 12 次，X 为正面次数。求 P(X≥1)。 必要时保留6位有效数字。"
      },
      "options": [
        "0.499878",
        "0.000244",
        "0.999999",
        "0.999756"
      ],
      "correct": 3,
      "explanation": {
        "en": "1−(1/2)^12 ≈ 0.999756.",
        "zh": "1−(1/2)^12 ≈ 0.999756。"
      }
    },
    {
      "id": "cross-03-q04",
      "question": {
        "en": "X takes values 0, 1, 2 with probabilities 0.43, 0.3, k. Find k.",
        "zh": "X取0、1、2，概率依次为 0.43、0.3、k。求 k。"
      },
      "options": [
        "0.405",
        "0.73",
        "0.135",
        "0.27"
      ],
      "correct": 3,
      "explanation": {
        "en": "1−0.43−0.3 = 0.27.",
        "zh": "1−0.43−0.3 = 0.27。"
      }
    },
    {
      "id": "cross-03-q05",
      "question": {
        "en": "X takes values 0, 1, 2 with probabilities 0.43, 0.3, k. Find P(X≥1).",
        "zh": "X取0、1、2，概率依次为 0.43、0.3、k。求 P(X≥1)。"
      },
      "options": [
        "0.285",
        "0.57",
        "0.855",
        "0.43"
      ],
      "correct": 1,
      "explanation": {
        "en": "1−0.43 = 0.57.",
        "zh": "1−0.43 = 0.57。"
      }
    },
    {
      "id": "cross-03-q06",
      "question": {
        "en": "X takes values 0, 1, 2 with probabilities 0.43, 0.3, k. Find P(X≤1).",
        "zh": "X取0、1、2，概率依次为 0.43、0.3、k。求 P(X≤1)。"
      },
      "options": [
        "0.365",
        "0.73",
        "0.999999",
        "0.27"
      ],
      "correct": 1,
      "explanation": {
        "en": "0.43+0.3 = 0.73.",
        "zh": "0.43+0.3 = 0.73。"
      }
    },
    {
      "id": "cross-03-q07",
      "question": {
        "en": "X takes 0, 1, 3 with probabilities 0.2, 0.4, 0.4. Find E(X).",
        "zh": "X取0、1、3，概率依次为 0.2, 0.4, 0.4。求 E(X)。"
      },
      "options": [
        "3.2",
        "0.8",
        "2.6",
        "1.6"
      ],
      "correct": 3,
      "explanation": {
        "en": "0×0.2+1×0.4+3×0.4 = 1.6.",
        "zh": "0×0.2+1×0.4+3×0.4 = 1.6。"
      }
    },
    {
      "id": "cross-03-q08",
      "question": {
        "en": "X takes 0, 1, 3 with probabilities 0.2, 0.4, 0.4. Find E(X²).",
        "zh": "X取0、1、3，概率依次为 0.2, 0.4, 0.4。求 E(X²)。"
      },
      "options": [
        "4",
        "8",
        "3",
        "5"
      ],
      "correct": 0,
      "explanation": {
        "en": "0²×0.2+1²×0.4+3²×0.4 = 4.",
        "zh": "0²×0.2+1²×0.4+3²×0.4 = 4。"
      }
    },
    {
      "id": "cross-03-q09",
      "question": {
        "en": "X takes 0, 1, 3 with probabilities 0.2, 0.4, 0.4. Find Var(X).",
        "zh": "X取0、1、3，概率依次为 0.2, 0.4, 0.4。求 Var(X)。"
      },
      "options": [
        "0.72",
        "1.44",
        "2.44",
        "2.88"
      ],
      "correct": 1,
      "explanation": {
        "en": "4−1.6² = 1.44.",
        "zh": "4−1.6² = 1.44。"
      }
    },
    {
      "id": "cross-03-q10",
      "question": {
        "en": "X ~ B(12, 0.3). Find P(X=2). Give 3 significant figures.",
        "zh": "X ~ B(12, 0.3)。求 P(X=2)。 保留3位有效数字。"
      },
      "options": [
        "0.084",
        "0.168",
        "0.832",
        "0.252"
      ],
      "correct": 1,
      "explanation": {
        "en": "C(12,2)×0.3²×0.7^10 ≈ 0.168.",
        "zh": "C(12,2)×0.3²×0.7^10 ≈ 0.168。"
      }
    },
    {
      "id": "cross-03-q11",
      "question": {
        "en": "X ~ B(12, 0.3). Find P(X≤2). Give 3 significant figures.",
        "zh": "X ~ B(12, 0.3)。求 P(X≤2)。 保留3位有效数字。"
      },
      "options": [
        "0.253",
        "0.1265",
        "0.747",
        "0.3795"
      ],
      "correct": 0,
      "explanation": {
        "en": "Σ(k=0…2) C(12,k)×0.3^k×0.7^(12−k) ≈ 0.253.",
        "zh": "Σ(k=0…2) C(12,k)×0.3^k×0.7^(12−k) ≈ 0.253。"
      }
    },
    {
      "id": "cross-03-q12",
      "question": {
        "en": "X ~ B(12, 0.3). Find P(X≥1). Give 3 significant figures.",
        "zh": "X ~ B(12, 0.3)。求 P(X≥1)。 保留3位有效数字。"
      },
      "options": [
        "0.986",
        "0.493",
        "0.999999",
        "0.014"
      ],
      "correct": 0,
      "explanation": {
        "en": "1−0.7^12 ≈ 0.986.",
        "zh": "1−0.7^12 ≈ 0.986。"
      }
    },
    {
      "id": "cross-03-q13",
      "question": {
        "en": "Independent trials have success probability 0.41. X is the trial number of the first success. Find P(X=10). Give 3 significant figures.",
        "zh": "独立试验每次成功概率 0.41，X 为首次成功的试验序号。求 P(X=10)。 保留3位有效数字。"
      },
      "options": [
        "0.005325",
        "0.99645",
        "0.001775",
        "0.00355"
      ],
      "correct": 3,
      "explanation": {
        "en": "(1−0.41)^9×0.41 ≈ 0.00355.",
        "zh": "(1−0.41)^9×0.41 ≈ 0.00355。"
      }
    },
    {
      "id": "cross-03-q14",
      "question": {
        "en": "Independent trials have success probability 0.41. X is the trial number of the first success. Find P(X>10). Give 3 significant figures.",
        "zh": "独立试验每次成功概率 0.41，X 为首次成功的试验序号。求 P(X>10)。 保留3位有效数字。"
      },
      "options": [
        "0.99489",
        "0.00511",
        "0.002555",
        "0.007665"
      ],
      "correct": 1,
      "explanation": {
        "en": "(1−0.41)^10 ≈ 0.00511.",
        "zh": "(1−0.41)^10 ≈ 0.00511。"
      }
    },
    {
      "id": "cross-03-q15",
      "question": {
        "en": "Independent trials have success probability 0.41. X is the trial number of the first success. Find E(X). Give 3 significant figures.",
        "zh": "独立试验每次成功概率 0.41，X 为首次成功的试验序号。求 E(X)。 保留3位有效数字。"
      },
      "options": [
        "4.88",
        "1.22",
        "3.44",
        "2.44"
      ],
      "correct": 3,
      "explanation": {
        "en": "1/0.41 ≈ 2.44.",
        "zh": "1/0.41 ≈ 2.44。"
      }
    },
    {
      "id": "cross-03-q16",
      "question": {
        "en": "X is uniformly distributed on [10, 20] (a simple continuous model). Find P(X=12).",
        "zh": "X 在 [10, 20] 上均匀分布（简单连续模型）。求 P(X=12)。"
      },
      "options": [
        "0.1",
        "0.2",
        "0",
        "0.5"
      ],
      "correct": 2,
      "explanation": {
        "en": "A point has zero area / 单点面积为0 = 0.",
        "zh": "A point has zero area / 单点面积为0 = 0。"
      }
    },
    {
      "id": "cross-03-q17",
      "question": {
        "en": "X is uniformly distributed on [10, 20] (a simple continuous model). Find P(12<X<18).",
        "zh": "X 在 [10, 20] 上均匀分布（简单连续模型）。求 P(12<X<18)。"
      },
      "options": [
        "0.6",
        "0.4",
        "0.3",
        "0.9"
      ],
      "correct": 0,
      "explanation": {
        "en": "(18−12)/10 = 0.6.",
        "zh": "(18−12)/10 = 0.6。"
      }
    },
    {
      "id": "cross-03-q18",
      "question": {
        "en": "X is uniformly distributed on [10, 20] (a simple continuous model). Find P(X>18).",
        "zh": "X 在 [10, 20] 上均匀分布（简单连续模型）。求 P(X>18)。"
      },
      "options": [
        "0.8",
        "0.1",
        "0.2",
        "0.3"
      ],
      "correct": 2,
      "explanation": {
        "en": "(20−18)/10 = 0.2.",
        "zh": "(20−18)/10 = 0.2。"
      }
    },
    {
      "id": "cross-03-q19",
      "question": {
        "en": "X ~ N(59, 25). Find P(X<52). Give 3 significant figures.",
        "zh": "X ~ N(59, 25)。求 P(X<52)。 保留3位有效数字。"
      },
      "options": [
        "0.0808",
        "0.0404",
        "0.9192",
        "0.1212"
      ],
      "correct": 0,
      "explanation": {
        "en": "Φ(-1.4) ≈ 0.0808.",
        "zh": "Φ(-1.4) ≈ 0.0808。"
      }
    },
    {
      "id": "cross-03-q20",
      "question": {
        "en": "X ~ N(59, 25). Find P(52<X<68.5). Give 3 significant figures.",
        "zh": "X ~ N(59, 25)。求 P(52<X<68.5)。 保留3位有效数字。"
      },
      "options": [
        "0.109",
        "0.999999",
        "0.891",
        "0.4455"
      ],
      "correct": 2,
      "explanation": {
        "en": "Φ(1.9)−Φ(-1.4) ≈ 0.891.",
        "zh": "Φ(1.9)−Φ(-1.4) ≈ 0.891。"
      }
    },
    {
      "id": "cross-03-q21",
      "question": {
        "en": "X ~ N(59, 25). Find P(X>68.5). Give 3 significant figures.",
        "zh": "X ~ N(59, 25)。求 P(X>68.5)。 保留3位有效数字。"
      },
      "options": [
        "0.9713",
        "0.04305",
        "0.01435",
        "0.0287"
      ],
      "correct": 3,
      "explanation": {
        "en": "1−Φ(1.9) ≈ 0.0287.",
        "zh": "1−Φ(1.9) ≈ 0.0287。"
      }
    },
    {
      "id": "cross-03-q22",
      "question": {
        "en": "X ~ N(80, 81). Find the 90th percentile (3 s.f.).",
        "zh": "X ~ N(80, 81)。求第90百分位数（3位有效数字）。"
      },
      "options": [
        "45.75",
        "91.5",
        "183",
        "92.5"
      ],
      "correct": 1,
      "explanation": {
        "en": "80+9×Φ⁻¹(0.9) ≈ 91.5.",
        "zh": "80+9×Φ⁻¹(0.9) ≈ 91.5。"
      }
    },
    {
      "id": "cross-03-q23",
      "question": {
        "en": "X is normal with mean 80. P(X<89)≈0.8413. Estimate σ.",
        "zh": "X 正态分布，均值 80，P(X<89)≈0.8413。估计 σ。"
      },
      "options": [
        "8",
        "18",
        "9",
        "10"
      ],
      "correct": 2,
      "explanation": {
        "en": "(89−80)/1 = 9.",
        "zh": "(89−80)/1 = 9。"
      }
    },
    {
      "id": "cross-03-q24",
      "question": {
        "en": "X is normal with σ=9. P(X<71)≈0.1587. Estimate μ.",
        "zh": "X 正态分布，σ=9，P(X<71)≈0.1587。估计 μ。"
      },
      "options": [
        "160",
        "80",
        "79",
        "81"
      ],
      "correct": 1,
      "explanation": {
        "en": "71−(−1)×9 = 80.",
        "zh": "71−(−1)×9 = 80。"
      }
    },
    {
      "id": "cross-03-q25",
      "question": {
        "en": "X ~ B(190, 0.4). Use a normal approximation with continuity correction to estimate P(X≤78). (3 s.f.).",
        "zh": "X ~ B(190, 0.4)。用带连续性修正的正态近似估计 P(X≤78)。（3位有效数字）。"
      },
      "options": [
        "0.966",
        "0.644",
        "0.356",
        "0.322"
      ],
      "correct": 1,
      "explanation": {
        "en": "Φ((78.5−76)/√45.6) ≈ 0.644. Exact binomial probability for comparison: 0.645925.",
        "zh": "Φ((78.5−76)/√45.6) ≈ 0.644。 精确二项概率（对照）：0.645925。"
      }
    },
    {
      "id": "cross-03-q26",
      "question": {
        "en": "X ~ B(190, 0.4). Use a normal approximation with continuity correction to estimate P(X≥78). (3 s.f.).",
        "zh": "X ~ B(190, 0.4)。用带连续性修正的正态近似估计 P(X≥78)。（3位有效数字）。"
      },
      "options": [
        "0.588",
        "0.618",
        "0.412",
        "0.206"
      ],
      "correct": 2,
      "explanation": {
        "en": "1−Φ((77.5−76)/√45.6) ≈ 0.412. Exact binomial probability for comparison: 0.410314.",
        "zh": "1−Φ((77.5−76)/√45.6) ≈ 0.412。 精确二项概率（对照）：0.410314。"
      }
    },
    {
      "id": "cross-03-q27",
      "question": {
        "en": "X ~ B(190, 0.4). Use a normal approximation with continuity correction to estimate P(73≤X≤78). (3 s.f.).",
        "zh": "X ~ B(190, 0.4)。用带连续性修正的正态近似估计 P(73≤X≤78)。（3位有效数字）。"
      },
      "options": [
        "0.171",
        "0.342",
        "0.658",
        "0.513"
      ],
      "correct": 1,
      "explanation": {
        "en": "Φ((78.5−76)/√45.6)−Φ((72.5−76)/√45.6) ≈ 0.342. Exact binomial probability for comparison: 0.342478.",
        "zh": "Φ((78.5−76)/√45.6)−Φ((72.5−76)/√45.6) ≈ 0.342。 精确二项概率（对照）：0.342478。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "Discrete random variables",
        "zh": "离散随机变量"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · cross-03-P01 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · cross-03-P01 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>A fair coin is tossed 10 times. X counts heads. How many possible values can X take?</p></div><div><b>(b)</b> <p>A fair coin is tossed 10 times. X counts heads. Find P(X=0). Give up to 6 significant figures if needed.</p></div><div><b>(c)</b> <p>A fair coin is tossed 10 times. X counts heads. Find P(X≥1). Give up to 6 significant figures if needed.</p></div>",
        "zh": "<div><b>(a)</b> <p>公平硬币抛 10 次，X 为正面次数。X有多少种可能取值？</p></div><div><b>(b)</b> <p>公平硬币抛 10 次，X 为正面次数。求 P(X=0)。 必要时保留6位有效数字。</p></div><div><b>(c)</b> <p>公平硬币抛 10 次，X 为正面次数。求 P(X≥1)。 必要时保留6位有效数字。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>10+1 = 11.</p><p><strong>Answer: 11</strong></p></div><div><b>(b)</b> <p>(1/2)^10 ≈ 0.000976562.</p><p><strong>Answer: 0.000976562</strong></p></div><div><b>(c)</b> <p>1−(1/2)^10 ≈ 0.999023.</p><p><strong>Answer: 0.999023</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>10+1 = 11。</p><p><strong>答案：11</strong></p></div><div><b>(b)</b> <p>(1/2)^10 ≈ 0.000976562。</p><p><strong>答案：0.000976562</strong></p></div><div><b>(c)</b> <p>1−(1/2)^10 ≈ 0.999023。</p><p><strong>答案：0.999023</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "Probability distributions",
        "zh": "概率分布"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · cross-03-P02 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · cross-03-P02 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>X takes values 0, 1, 2 with probabilities 0.37, 0.3, k. Find k.</p></div><div><b>(b)</b> <p>X takes values 0, 1, 2 with probabilities 0.37, 0.3, k. Find P(X≥1).</p></div><div><b>(c)</b> <p>X takes values 0, 1, 2 with probabilities 0.37, 0.3, k. Find P(X≤1).</p></div>",
        "zh": "<div><b>(a)</b> <p>X取0、1、2，概率依次为 0.37、0.3、k。求 k。</p></div><div><b>(b)</b> <p>X取0、1、2，概率依次为 0.37、0.3、k。求 P(X≥1)。</p></div><div><b>(c)</b> <p>X取0、1、2，概率依次为 0.37、0.3、k。求 P(X≤1)。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>1−0.37−0.3 = 0.33.</p><p><strong>Answer: 0.33</strong></p></div><div><b>(b)</b> <p>1−0.37 = 0.63.</p><p><strong>Answer: 0.63</strong></p></div><div><b>(c)</b> <p>0.37+0.3 = 0.67.</p><p><strong>Answer: 0.67</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>1−0.37−0.3 = 0.33。</p><p><strong>答案：0.33</strong></p></div><div><b>(b)</b> <p>1−0.37 = 0.63。</p><p><strong>答案：0.63</strong></p></div><div><b>(c)</b> <p>0.37+0.3 = 0.67。</p><p><strong>答案：0.67</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "Expectation and variance of a discrete random variable",
        "zh": "离散随机变量的期望与方差"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · cross-03-P03 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · cross-03-P03 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>X takes 0, 1, 3 with probabilities 0.3, 0.4, 0.3. Find E(X).</p></div><div><b>(b)</b> <p>X takes 0, 1, 3 with probabilities 0.3, 0.4, 0.3. Find E(X²).</p></div><div><b>(c)</b> <p>X takes 0, 1, 3 with probabilities 0.3, 0.4, 0.3. Find Var(X).</p></div>",
        "zh": "<div><b>(a)</b> <p>X取0、1、3，概率依次为 0.3, 0.4, 0.3。求 E(X)。</p></div><div><b>(b)</b> <p>X取0、1、3，概率依次为 0.3, 0.4, 0.3。求 E(X²)。</p></div><div><b>(c)</b> <p>X取0、1、3，概率依次为 0.3, 0.4, 0.3。求 Var(X)。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>0×0.3+1×0.4+3×0.3 = 1.3.</p><p><strong>Answer: 1.3</strong></p></div><div><b>(b)</b> <p>0²×0.3+1²×0.4+3²×0.3 = 3.1.</p><p><strong>Answer: 3.1</strong></p></div><div><b>(c)</b> <p>3.1−1.3² = 1.41.</p><p><strong>Answer: 1.41</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>0×0.3+1×0.4+3×0.3 = 1.3。</p><p><strong>答案：1.3</strong></p></div><div><b>(b)</b> <p>0²×0.3+1²×0.4+3²×0.3 = 3.1。</p><p><strong>答案：3.1</strong></p></div><div><b>(c)</b> <p>3.1−1.3² = 1.41。</p><p><strong>答案：1.41</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "The binomial distribution",
        "zh": "二项分布"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · cross-03-P04 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · cross-03-P04 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>X ~ B(14, 0.3). Find P(X=2). Give 3 significant figures.</p></div><div><b>(b)</b> <p>X ~ B(14, 0.3). Find P(X≤2). Give 3 significant figures.</p></div><div><b>(c)</b> <p>X ~ B(14, 0.3). Find P(X≥1). Give 3 significant figures.</p></div>",
        "zh": "<div><b>(a)</b> <p>X ~ B(14, 0.3)。求 P(X=2)。 保留3位有效数字。</p></div><div><b>(b)</b> <p>X ~ B(14, 0.3)。求 P(X≤2)。 保留3位有效数字。</p></div><div><b>(c)</b> <p>X ~ B(14, 0.3)。求 P(X≥1)。 保留3位有效数字。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>C(14,2)×0.3²×0.7^12 ≈ 0.113.</p><p><strong>Answer: 0.113</strong></p></div><div><b>(b)</b> <p>Σ(k=0…2) C(14,k)×0.3^k×0.7^(14−k) ≈ 0.161.</p><p><strong>Answer: 0.161</strong></p></div><div><b>(c)</b> <p>1−0.7^14 ≈ 0.993.</p><p><strong>Answer: 0.993</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>C(14,2)×0.3²×0.7^12 ≈ 0.113。</p><p><strong>答案：0.113</strong></p></div><div><b>(b)</b> <p>Σ(k=0…2) C(14,k)×0.3^k×0.7^(14−k) ≈ 0.161。</p><p><strong>答案：0.161</strong></p></div><div><b>(c)</b> <p>1−0.7^14 ≈ 0.993。</p><p><strong>答案：0.993</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "The geometric distribution",
        "zh": "几何分布"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · cross-03-P05 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · cross-03-P05 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>Independent trials have success probability 0.47. X is the trial number of the first success. Find P(X=12). Give 3 significant figures.</p></div><div><b>(b)</b> <p>Independent trials have success probability 0.47. X is the trial number of the first success. Find P(X&gt;12). Give 3 significant figures.</p></div><div><b>(c)</b> <p>Independent trials have success probability 0.47. X is the trial number of the first success. Find E(X). Give 3 significant figures.</p></div>",
        "zh": "<div><b>(a)</b> <p>独立试验每次成功概率 0.47，X 为首次成功的试验序号。求 P(X=12)。 保留3位有效数字。</p></div><div><b>(b)</b> <p>独立试验每次成功概率 0.47，X 为首次成功的试验序号。求 P(X&gt;12)。 保留3位有效数字。</p></div><div><b>(c)</b> <p>独立试验每次成功概率 0.47，X 为首次成功的试验序号。求 E(X)。 保留3位有效数字。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>(1−0.47)^11×0.47 ≈ 0.000436.</p><p><strong>Answer: 0.000436</strong></p></div><div><b>(b)</b> <p>(1−0.47)^12 ≈ 0.000491.</p><p><strong>Answer: 0.000491</strong></p></div><div><b>(c)</b> <p>1/0.47 ≈ 2.13.</p><p><strong>Answer: 2.13</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>(1−0.47)^11×0.47 ≈ 0.000436。</p><p><strong>答案：0.000436</strong></p></div><div><b>(b)</b> <p>(1−0.47)^12 ≈ 0.000491。</p><p><strong>答案：0.000491</strong></p></div><div><b>(c)</b> <p>1/0.47 ≈ 2.13。</p><p><strong>答案：2.13</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "Continuous random variables",
        "zh": "连续随机变量"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · cross-03-P06 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · cross-03-P06 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>X is uniformly distributed on [12, 22] (a simple continuous model). Find P(X=14).</p></div><div><b>(b)</b> <p>X is uniformly distributed on [12, 22] (a simple continuous model). Find P(14&lt;X&lt;19).</p></div><div><b>(c)</b> <p>X is uniformly distributed on [12, 22] (a simple continuous model). Find P(X&gt;19).</p></div>",
        "zh": "<div><b>(a)</b> <p>X 在 [12, 22] 上均匀分布（简单连续模型）。求 P(X=14)。</p></div><div><b>(b)</b> <p>X 在 [12, 22] 上均匀分布（简单连续模型）。求 P(14&lt;X&lt;19)。</p></div><div><b>(c)</b> <p>X 在 [12, 22] 上均匀分布（简单连续模型）。求 P(X&gt;19)。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>A point has zero area / 单点面积为0 = 0.</p><p><strong>Answer: 0</strong></p></div><div><b>(b)</b> <p>(19−14)/10 = 0.5.</p><p><strong>Answer: 0.5</strong></p></div><div><b>(c)</b> <p>(22−19)/10 = 0.3.</p><p><strong>Answer: 0.3</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>A point has zero area / 单点面积为0 = 0。</p><p><strong>答案：0</strong></p></div><div><b>(b)</b> <p>(19−14)/10 = 0.5。</p><p><strong>答案：0.5</strong></p></div><div><b>(c)</b> <p>(22−19)/10 = 0.3。</p><p><strong>答案：0.3</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "The normal distribution",
        "zh": "正态分布"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · cross-03-P07 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · cross-03-P07 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>X ~ N(58, 49). Find P(X&lt;48.9). Give 3 significant figures.</p></div><div><b>(b)</b> <p>X ~ N(58, 49). Find P(48.9&lt;X&lt;70.6). Give 3 significant figures.</p></div><div><b>(c)</b> <p>X ~ N(58, 49). Find P(X&gt;70.6). Give 3 significant figures.</p></div>",
        "zh": "<div><b>(a)</b> <p>X ~ N(58, 49)。求 P(X&lt;48.9)。 保留3位有效数字。</p></div><div><b>(b)</b> <p>X ~ N(58, 49)。求 P(48.9&lt;X&lt;70.6)。 保留3位有效数字。</p></div><div><b>(c)</b> <p>X ~ N(58, 49)。求 P(X&gt;70.6)。 保留3位有效数字。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>Φ(-1.3) ≈ 0.0968.</p><p><strong>Answer: 0.0968</strong></p></div><div><b>(b)</b> <p>Φ(1.8)−Φ(-1.3) ≈ 0.867.</p><p><strong>Answer: 0.867</strong></p></div><div><b>(c)</b> <p>1−Φ(1.8) ≈ 0.0359.</p><p><strong>Answer: 0.0359</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>Φ(-1.3) ≈ 0.0968。</p><p><strong>答案：0.0968</strong></p></div><div><b>(b)</b> <p>Φ(1.8)−Φ(-1.3) ≈ 0.867。</p><p><strong>答案：0.867</strong></p></div><div><b>(c)</b> <p>1−Φ(1.8) ≈ 0.0359。</p><p><strong>答案：0.0359</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "Modelling with the normal distribution",
        "zh": "正态分布建模"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · cross-03-P08 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · cross-03-P08 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>X ~ N(78, 64). Find the 90th percentile (3 s.f.).</p></div><div><b>(b)</b> <p>X is normal with mean 78. P(X&lt;86)≈0.8413. Estimate σ.</p></div><div><b>(c)</b> <p>X is normal with σ=8. P(X&lt;70)≈0.1587. Estimate μ.</p></div>",
        "zh": "<div><b>(a)</b> <p>X ~ N(78, 64)。求第90百分位数（3位有效数字）。</p></div><div><b>(b)</b> <p>X 正态分布，均值 78，P(X&lt;86)≈0.8413。估计 σ。</p></div><div><b>(c)</b> <p>X 正态分布，σ=8，P(X&lt;70)≈0.1587。估计 μ。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>78+8×Φ⁻¹(0.9) ≈ 88.3.</p><p><strong>Answer: 88.3</strong></p></div><div><b>(b)</b> <p>(86−78)/1 = 8.</p><p><strong>Answer: 8</strong></p></div><div><b>(c)</b> <p>70−(−1)×8 = 78.</p><p><strong>Answer: 78</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>78+8×Φ⁻¹(0.9) ≈ 88.3。</p><p><strong>答案：88.3</strong></p></div><div><b>(b)</b> <p>(86−78)/1 = 8。</p><p><strong>答案：8</strong></p></div><div><b>(c)</b> <p>70−(−1)×8 = 78。</p><p><strong>答案：78</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "The normal approximation to the binomial distribution",
        "zh": "二项分布的正态近似"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · cross-03-P09 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · cross-03-P09 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>X ~ B(180, 0.4). Use a normal approximation with continuity correction to estimate P(X≤74). (3 s.f.).</p></div><div><b>(b)</b> <p>X ~ B(180, 0.4). Use a normal approximation with continuity correction to estimate P(X≥74). (3 s.f.).</p></div><div><b>(c)</b> <p>X ~ B(180, 0.4). Use a normal approximation with continuity correction to estimate P(69≤X≤74). (3 s.f.).</p></div>",
        "zh": "<div><b>(a)</b> <p>X ~ B(180, 0.4)。用带连续性修正的正态近似估计 P(X≤74)。（3位有效数字）。</p></div><div><b>(b)</b> <p>X ~ B(180, 0.4)。用带连续性修正的正态近似估计 P(X≥74)。（3位有效数字）。</p></div><div><b>(c)</b> <p>X ~ B(180, 0.4)。用带连续性修正的正态近似估计 P(69≤X≤74)。（3位有效数字）。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>Φ((74.5−72)/√43.2) ≈ 0.648. Exact binomial probability for comparison: 0.649717.</p><p><strong>Answer: 0.648</strong></p></div><div><b>(b)</b> <p>1−Φ((73.5−72)/√43.2) ≈ 0.41. Exact binomial probability for comparison: 0.407907.</p><p><strong>Answer: 0.41</strong></p></div><div><b>(c)</b> <p>Φ((74.5−72)/√43.2)−Φ((68.5−72)/√43.2) ≈ 0.351. Exact binomial probability for comparison: 0.351202.</p><p><strong>Answer: 0.351</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>Φ((74.5−72)/√43.2) ≈ 0.648。 精确二项概率（对照）：0.649717。</p><p><strong>答案：0.648</strong></p></div><div><b>(b)</b> <p>1−Φ((73.5−72)/√43.2) ≈ 0.41。 精确二项概率（对照）：0.407907。</p><p><strong>答案：0.41</strong></p></div><div><b>(c)</b> <p>Φ((74.5−72)/√43.2)−Φ((68.5−72)/√43.2) ≈ 0.351。 精确二项概率（对照）：0.351202。</p><p><strong>答案：0.351</strong></p></div>"
      }
    }
  ],
  "references": []
};

// MITS AUTO PLACEHOLDER NOTICE BEGIN
(function () {
  var v = window.MITS_CONTENT["cross-03"].videos[0];
  if (v && typeof v.src === "string" && v.src.split(/[?#]/)[0].endsWith("/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4")) {
    v.description = {en: "Temporary preview: this video is from Topic 1.4 (cumulative frequency graphs), not the current lesson.", zh: "临时预览：当前视频来自 1.4 累积频数图，并非本课对应视频。"};
  }
})();
// MITS AUTO PLACEHOLDER NOTICE END
