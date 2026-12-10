window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c08-review"] = {
  "videos": [
    {
      "title": {
        "en": "End-of-chapter review exercise 8",
        "zh": "第 8 章章末复习"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "End-of-chapter review exercise 8 · CIE 9709 S1 · Bilingual mathematics video by Math1234567.",
        "zh": "第 8 章章末复习 · CIE 9709 S1 · Math1234567 双语数学教学视频。"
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
    "en": "<h2>End-of-chapter review exercise 8</h2><p>Review the following methods, then complete the quiz and structured exercises.</p><h3>Continuous random variables</h3><p>P(a<X<b) = area under the density between a and b; endpoints do not change the probability.</p><p>A density height is not a probability. The uniform example is an illustration of area, not an additional required distribution formula.</p><a href=\"#c08-t01\">Return to lesson</a><h3>The normal distribution</h3><p>\\(X\\sim N(\\mu,\\sigma^2),\\quad Z=(X-\\mu)/\\sigma,\\quad \\Phi(z)=P(Z\\le z)\\).</p><p>The second parameter is variance, not standard deviation. Sketch the desired region and subtract CDFs for an interval.</p><a href=\"#c08-t02\">Return to lesson</a><h3>Modelling with the normal distribution</h3><p>\\(x=\\mu+\\sigma\\Phi^{-1}(p)\\); for two known percentiles, \\(x_i=\\mu+\\sigma z_i\\).</p><p>Convert upper-tail probabilities to left-tail probabilities before inversion. Check σ>0 and interpret units.</p><a href=\"#c08-t03\">Return to lesson</a><h3>The normal approximation to the binomial distribution</h3><p>\\(B(n,p)\\approx N(np,np(1-p))\\). \\(P(X\\le k)\\approx P(Y<k+0.5)\\), \\(P(X\\ge k)\\approx P(Y>k-0.5)\\).</p><p>A common adequacy check is np and n(1−p) both greater than 5; follow exam guidance. Apply continuity correction before standardising.</p><a href=\"#c08-t04\">Return to lesson</a><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge official past papers and specimen papers</a></p>",
    "zh": "<h2>第 8 章章末复习</h2><p>复习下列方法，再完成错题循环及结构化练习。</p><h3>连续随机变量</h3><p>P(a<X<b) 等于 a 到 b 间密度曲线下的面积；端点不改变概率。</p><p>密度高度不是概率；均匀模型仅用于理解面积，不额外要求掌握该分布公式。</p><a href=\"#c08-t01\">返回课程</a><h3>正态分布</h3><p>X~N(μ,σ²)，Z=(X−μ)/σ；Φ(z)=P(Z≤z)。</p><p>第二参数为方差而非标准差；先画阴影区域，区间概率用两个累积概率相减。</p><a href=\"#c08-t02\">返回课程</a><h3>正态分布建模</h3><p>x=μ+σΦ⁻¹(p)；两个已知分位数满足 xᵢ=μ+σzᵢ。</p><p>逆运算前将右尾概率转为左尾概率；检查 σ>0 并解释单位。</p><a href=\"#c08-t03\">返回课程</a><h3>二项分布的正态近似</h3><p>B(n,p)≈N(np,np(1−p))；≤k 用 k+0.5，≥k 用 k−0.5。</p><p>常见适用性判断为 np 与 n(1−p) 均大于5，按考试要求；先连续性修正再标准化。</p><a href=\"#c08-t04\">返回课程</a><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge 官方历年真题及样卷入口</a></p>"
  },
  "quiz": [
    {
      "id": "c08-review-q01",
      "question": {
        "en": "X is uniformly distributed on [12, 22] (a simple continuous model). Find P(X=14).",
        "zh": "X 在 [12, 22] 上均匀分布（简单连续模型）。求 P(X=14)。"
      },
      "options": [
        "0.1",
        "0.2",
        "0.5",
        "0"
      ],
      "correct": 3,
      "explanation": {
        "en": "A point has zero area / 单点面积为0 = 0.",
        "zh": "A point has zero area / 单点面积为0 = 0。"
      }
    },
    {
      "id": "c08-review-q02",
      "question": {
        "en": "X is uniformly distributed on [12, 22] (a simple continuous model). Find P(14<X<19).",
        "zh": "X 在 [12, 22] 上均匀分布（简单连续模型）。求 P(14<X<19)。"
      },
      "options": [
        "0.25",
        "0.5",
        "0.53",
        "0.75"
      ],
      "correct": 1,
      "explanation": {
        "en": "(19−14)/10 = 0.5.",
        "zh": "(19−14)/10 = 0.5。"
      }
    },
    {
      "id": "c08-review-q03",
      "question": {
        "en": "X is uniformly distributed on [12, 22] (a simple continuous model). Find P(X>19).",
        "zh": "X 在 [12, 22] 上均匀分布（简单连续模型）。求 P(X>19)。"
      },
      "options": [
        "0.15",
        "0.7",
        "0.45",
        "0.3"
      ],
      "correct": 3,
      "explanation": {
        "en": "(22−19)/10 = 0.3.",
        "zh": "(22−19)/10 = 0.3。"
      }
    },
    {
      "id": "c08-review-q04",
      "question": {
        "en": "X ~ N(61, 49). Find P(X<49.8). Give 3 significant figures.",
        "zh": "X ~ N(61, 49)。求 P(X<49.8)。 保留3位有效数字。"
      },
      "options": [
        "0.0822",
        "0.9452",
        "0.0274",
        "0.0548"
      ],
      "correct": 3,
      "explanation": {
        "en": "Φ(-1.6) ≈ 0.0548.",
        "zh": "Φ(-1.6) ≈ 0.0548。"
      }
    },
    {
      "id": "c08-review-q05",
      "question": {
        "en": "X ~ N(61, 49). Find P(49.8<X<75.7). Give 3 significant figures.",
        "zh": "X ~ N(61, 49)。求 P(49.8<X<75.7)。 保留3位有效数字。"
      },
      "options": [
        "0.4635",
        "0.927",
        "0.999999",
        "0.073"
      ],
      "correct": 1,
      "explanation": {
        "en": "Φ(2.1)−Φ(-1.6) ≈ 0.927.",
        "zh": "Φ(2.1)−Φ(-1.6) ≈ 0.927。"
      }
    },
    {
      "id": "c08-review-q06",
      "question": {
        "en": "X ~ N(61, 49). Find P(X>75.7). Give 3 significant figures.",
        "zh": "X ~ N(61, 49)。求 P(X>75.7)。 保留3位有效数字。"
      },
      "options": [
        "0.00895",
        "0.0179",
        "0.02685",
        "0.9821"
      ],
      "correct": 1,
      "explanation": {
        "en": "1−Φ(2.1) ≈ 0.0179.",
        "zh": "1−Φ(2.1) ≈ 0.0179。"
      }
    },
    {
      "id": "c08-review-q07",
      "question": {
        "en": "X ~ N(70, 100). Find the 90th percentile (3 s.f.).",
        "zh": "X ~ N(70, 100)。求第90百分位数（3位有效数字）。"
      },
      "options": [
        "165.6",
        "41.4",
        "83.8",
        "82.8"
      ],
      "correct": 3,
      "explanation": {
        "en": "70+10×Φ⁻¹(0.9) ≈ 82.8.",
        "zh": "70+10×Φ⁻¹(0.9) ≈ 82.8。"
      }
    },
    {
      "id": "c08-review-q08",
      "question": {
        "en": "X is normal with mean 70. P(X<80)≈0.8413. Estimate σ.",
        "zh": "X 正态分布，均值 70，P(X<80)≈0.8413。估计 σ。"
      },
      "options": [
        "10",
        "20",
        "9",
        "11"
      ],
      "correct": 0,
      "explanation": {
        "en": "(80−70)/1 = 10.",
        "zh": "(80−70)/1 = 10。"
      }
    },
    {
      "id": "c08-review-q09",
      "question": {
        "en": "X is normal with σ=10. P(X<60)≈0.1587. Estimate μ.",
        "zh": "X 正态分布，σ=10，P(X<60)≈0.1587。估计 μ。"
      },
      "options": [
        "69",
        "70",
        "140",
        "71"
      ],
      "correct": 1,
      "explanation": {
        "en": "60−(−1)×10 = 70.",
        "zh": "60−(−1)×10 = 70。"
      }
    },
    {
      "id": "c08-review-q10",
      "question": {
        "en": "X ~ B(140, 0.4). Use a normal approximation with continuity correction to estimate P(X≤58). (3 s.f.).",
        "zh": "X ~ B(140, 0.4)。用带连续性修正的正态近似估计 P(X≤58)。（3位有效数字）。"
      },
      "options": [
        "0.3335",
        "0.667",
        "0.333",
        "0.999999"
      ],
      "correct": 1,
      "explanation": {
        "en": "Φ((58.5−56)/√33.6) ≈ 0.667. Exact binomial probability for comparison: 0.668499.",
        "zh": "Φ((58.5−56)/√33.6) ≈ 0.667。 精确二项概率（对照）：0.668499。"
      }
    },
    {
      "id": "c08-review-q11",
      "question": {
        "en": "X ~ B(140, 0.4). Use a normal approximation with continuity correction to estimate P(X≥58). (3 s.f.).",
        "zh": "X ~ B(140, 0.4)。用带连续性修正的正态近似估计 P(X≥58)。（3位有效数字）。"
      },
      "options": [
        "0.398",
        "0.199",
        "0.602",
        "0.597"
      ],
      "correct": 0,
      "explanation": {
        "en": "1−Φ((57.5−56)/√33.6) ≈ 0.398. Exact binomial probability for comparison: 0.395887.",
        "zh": "1−Φ((57.5−56)/√33.6) ≈ 0.398。 精确二项概率（对照）：0.395887。"
      }
    },
    {
      "id": "c08-review-q12",
      "question": {
        "en": "X ~ B(140, 0.4). Use a normal approximation with continuity correction to estimate P(53≤X≤58). (3 s.f.).",
        "zh": "X ~ B(140, 0.4)。用带连续性修正的正态近似估计 P(53≤X≤58)。（3位有效数字）。"
      },
      "options": [
        "0.394",
        "0.197",
        "0.591",
        "0.606"
      ],
      "correct": 0,
      "explanation": {
        "en": "Φ((58.5−56)/√33.6)−Φ((52.5−56)/√33.6) ≈ 0.394. Exact binomial probability for comparison: 0.394212.",
        "zh": "Φ((58.5−56)/√33.6)−Φ((52.5−56)/√33.6) ≈ 0.394。 精确二项概率（对照）：0.394212。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "Continuous random variables",
        "zh": "连续随机变量"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · c08-review-P01 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c08-review-P01 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>X is uniformly distributed on [10, 20] (a simple continuous model). Find P(X=12).</p></div><div><b>(b)</b> <p>X is uniformly distributed on [10, 20] (a simple continuous model). Find P(12&lt;X&lt;18).</p></div><div><b>(c)</b> <p>X is uniformly distributed on [10, 20] (a simple continuous model). Find P(X&gt;18).</p></div>",
        "zh": "<div><b>(a)</b> <p>X 在 [10, 20] 上均匀分布（简单连续模型）。求 P(X=12)。</p></div><div><b>(b)</b> <p>X 在 [10, 20] 上均匀分布（简单连续模型）。求 P(12&lt;X&lt;18)。</p></div><div><b>(c)</b> <p>X 在 [10, 20] 上均匀分布（简单连续模型）。求 P(X&gt;18)。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>A point has zero area / 单点面积为0 = 0.</p><p><strong>Answer: 0</strong></p></div><div><b>(b)</b> <p>(18−12)/10 = 0.6.</p><p><strong>Answer: 0.6</strong></p></div><div><b>(c)</b> <p>(20−18)/10 = 0.2.</p><p><strong>Answer: 0.2</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>A point has zero area / 单点面积为0 = 0。</p><p><strong>答案：0</strong></p></div><div><b>(b)</b> <p>(18−12)/10 = 0.6。</p><p><strong>答案：0.6</strong></p></div><div><b>(c)</b> <p>(20−18)/10 = 0.2。</p><p><strong>答案：0.2</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "The normal distribution",
        "zh": "正态分布"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · c08-review-P02 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c08-review-P02 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>X ~ N(59, 25). Find P(X&lt;52). Give 3 significant figures.</p></div><div><b>(b)</b> <p>X ~ N(59, 25). Find P(52&lt;X&lt;68.5). Give 3 significant figures.</p></div><div><b>(c)</b> <p>X ~ N(59, 25). Find P(X&gt;68.5). Give 3 significant figures.</p></div>",
        "zh": "<div><b>(a)</b> <p>X ~ N(59, 25)。求 P(X&lt;52)。 保留3位有效数字。</p></div><div><b>(b)</b> <p>X ~ N(59, 25)。求 P(52&lt;X&lt;68.5)。 保留3位有效数字。</p></div><div><b>(c)</b> <p>X ~ N(59, 25)。求 P(X&gt;68.5)。 保留3位有效数字。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>Φ(-1.4) ≈ 0.0808.</p><p><strong>Answer: 0.0808</strong></p></div><div><b>(b)</b> <p>Φ(1.9)−Φ(-1.4) ≈ 0.891.</p><p><strong>Answer: 0.891</strong></p></div><div><b>(c)</b> <p>1−Φ(1.9) ≈ 0.0287.</p><p><strong>Answer: 0.0287</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>Φ(-1.4) ≈ 0.0808。</p><p><strong>答案：0.0808</strong></p></div><div><b>(b)</b> <p>Φ(1.9)−Φ(-1.4) ≈ 0.891。</p><p><strong>答案：0.891</strong></p></div><div><b>(c)</b> <p>1−Φ(1.9) ≈ 0.0287。</p><p><strong>答案：0.0287</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "Modelling with the normal distribution",
        "zh": "正态分布建模"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · c08-review-P03 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c08-review-P03 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>X ~ N(80, 81). Find the 90th percentile (3 s.f.).</p></div><div><b>(b)</b> <p>X is normal with mean 80. P(X&lt;89)≈0.8413. Estimate σ.</p></div><div><b>(c)</b> <p>X is normal with σ=9. P(X&lt;71)≈0.1587. Estimate μ.</p></div>",
        "zh": "<div><b>(a)</b> <p>X ~ N(80, 81)。求第90百分位数（3位有效数字）。</p></div><div><b>(b)</b> <p>X 正态分布，均值 80，P(X&lt;89)≈0.8413。估计 σ。</p></div><div><b>(c)</b> <p>X 正态分布，σ=9，P(X&lt;71)≈0.1587。估计 μ。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>80+9×Φ⁻¹(0.9) ≈ 91.5.</p><p><strong>Answer: 91.5</strong></p></div><div><b>(b)</b> <p>(89−80)/1 = 9.</p><p><strong>Answer: 9</strong></p></div><div><b>(c)</b> <p>71−(−1)×9 = 80.</p><p><strong>Answer: 80</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>80+9×Φ⁻¹(0.9) ≈ 91.5。</p><p><strong>答案：91.5</strong></p></div><div><b>(b)</b> <p>(89−80)/1 = 9。</p><p><strong>答案：9</strong></p></div><div><b>(c)</b> <p>71−(−1)×9 = 80。</p><p><strong>答案：80</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "The normal approximation to the binomial distribution",
        "zh": "二项分布的正态近似"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · c08-review-P04 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c08-review-P04 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>X ~ B(160, 0.4). Use a normal approximation with continuity correction to estimate P(X≤66). (3 s.f.).</p></div><div><b>(b)</b> <p>X ~ B(160, 0.4). Use a normal approximation with continuity correction to estimate P(X≥66). (3 s.f.).</p></div><div><b>(c)</b> <p>X ~ B(160, 0.4). Use a normal approximation with continuity correction to estimate P(61≤X≤66). (3 s.f.).</p></div>",
        "zh": "<div><b>(a)</b> <p>X ~ B(160, 0.4)。用带连续性修正的正态近似估计 P(X≤66)。（3位有效数字）。</p></div><div><b>(b)</b> <p>X ~ B(160, 0.4)。用带连续性修正的正态近似估计 P(X≥66)。（3位有效数字）。</p></div><div><b>(c)</b> <p>X ~ B(160, 0.4)。用带连续性修正的正态近似估计 P(61≤X≤66)。（3位有效数字）。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>Φ((66.5−64)/√38.4) ≈ 0.657. Exact binomial probability for comparison: 0.658279.</p><p><strong>Answer: 0.657</strong></p></div><div><b>(b)</b> <p>1−Φ((65.5−64)/√38.4) ≈ 0.404. Exact binomial probability for comparison: 0.402448.</p><p><strong>Answer: 0.404</strong></p></div><div><b>(c)</b> <p>Φ((66.5−64)/√38.4)−Φ((60.5−64)/√38.4) ≈ 0.371. Exact binomial probability for comparison: 0.370854.</p><p><strong>Answer: 0.371</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>Φ((66.5−64)/√38.4) ≈ 0.657。 精确二项概率（对照）：0.658279。</p><p><strong>答案：0.657</strong></p></div><div><b>(b)</b> <p>1−Φ((65.5−64)/√38.4) ≈ 0.404。 精确二项概率（对照）：0.402448。</p><p><strong>答案：0.404</strong></p></div><div><b>(c)</b> <p>Φ((66.5−64)/√38.4)−Φ((60.5−64)/√38.4) ≈ 0.371。 精确二项概率（对照）：0.370854。</p><p><strong>答案：0.371</strong></p></div>"
      }
    }
  ],
  "references": []
};

// MITS AUTO PLACEHOLDER NOTICE BEGIN
(function () {
  var v = window.MITS_CONTENT["c08-review"].videos[0];
  if (v && typeof v.src === "string" && v.src.split(/[?#]/)[0].endsWith("/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4")) {
    v.description = {en: "Temporary preview: this video is from Topic 1.4 (cumulative frequency graphs), not the current lesson.", zh: "临时预览：当前视频来自 1.4 累积频数图，并非本课对应视频。"};
  }
})();
// MITS AUTO PLACEHOLDER NOTICE END
