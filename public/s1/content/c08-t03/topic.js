window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c08-t03"] = {
  "videos": [
    {
      "title": {
        "en": "Modelling with the normal distribution",
        "zh": "正态分布建模"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Modelling with the normal distribution · CIE 9709 S1 · Bilingual mathematics video by Math1234567.",
        "zh": "正态分布建模 · CIE 9709 S1 · Math1234567 双语数学教学视频。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Modelling with the normal distribution · Explore method 1",
        "zh": "正态分布建模 · 方法探究1"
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
        "en": "Modelling with the normal distribution · Explore methods 2–3",
        "zh": "正态分布建模 · 方法探究2–3"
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
    "en": "<h2>Modelling with the normal distribution</h2><h3>01 · Learning objectives</h3><p>Explain the concept, apply the method to data, and interpret the result in context.</p><h3>02 · Core concepts</h3><p>Normal modelling requires choosing parameters and translating contextual statements into probability equations. Inverse normal calculations recover a boundary from a specified probability; two independent percentile equations can determine unknown μ and σ.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\">\\(x=\\mu+\\sigma\\Phi^{-1}(p)\\); for two known percentiles, \\(x_i=\\mu+\\sigma z_i\\).</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>X ~ N(68, 81). Find the 90th percentile (3 s.f.).</p><p>68+9×Φ⁻¹(0.9) ≈ 79.5.</p><p><strong>Answer: 79.5</strong></p><h4>Example 2</h4><p>X is normal with mean 70. P(X&lt;80)≈0.8413. Estimate σ.</p><p>(80−70)/1 = 10.</p><p><strong>Answer: 10</strong></p><h4>Example 3</h4><p>X is normal with σ=8. P(X&lt;64)≈0.1587. Estimate μ.</p><p>64−(−1)×8 = 72.</p><p><strong>Answer: 72</strong></p><h3>05 · Common errors and exam advice</h3><p>Convert upper-tail probabilities to left-tail probabilities before inversion. Check σ>0 and interpret units.</p><h3>06 · Check your understanding</h3><p>Complete both labs and the mastery quiz. Reattempt every incorrect question; then attempt the exam-style practice without opening solutions.</p><h3>07 · Official exam resources</h3><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge official past papers and specimen papers</a></p>",
    "zh": "<h2>正态分布建模</h2><h3>01 · 学习目标</h3><p>解释核心概念，应用方法解决数据问题，并结合情境解释结果。</p><h3>02 · 核心知识</h3><p>正态建模需选择参数并将情境转换为概率方程。逆正态计算由概率求边界；两个独立的分位数方程可以求未知 μ 和 σ。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\">x=μ+σΦ⁻¹(p)；两个已知分位数满足 xᵢ=μ+σzᵢ。</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>X ~ N(68, 81)。求第90百分位数（3位有效数字）。</p><p>68+9×Φ⁻¹(0.9) ≈ 79.5。</p><p><strong>答案：79.5</strong></p><h4>例题 2</h4><p>X 正态分布，均值 70，P(X&lt;80)≈0.8413。估计 σ。</p><p>(80−70)/1 = 10。</p><p><strong>答案：10</strong></p><h4>例题 3</h4><p>X 正态分布，σ=8，P(X&lt;64)≈0.1587。估计 μ。</p><p>64−(−1)×8 = 72。</p><p><strong>答案：72</strong></p><h3>05 · 常见错误与考试建议</h3><p>逆运算前将右尾概率转为左尾概率；检查 σ>0 并解释单位。</p><h3>06 · 自我检查</h3><p>完成两个互动实验及错题循环测评；重做每道错题，然后独立完成考试风格练习，最后查看解析。</p><h3>07 · 官方考试资源</h3><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge 官方历年真题及样卷入口</a></p>"
  },
  "quiz": [
    {
      "id": "c08-t03-q01",
      "question": {
        "en": "X ~ N(60, 64). Find the 90th percentile (3 s.f.).",
        "zh": "X ~ N(60, 64)。求第90百分位数（3位有效数字）。"
      },
      "options": [
        "70.3",
        "71.3",
        "140.6",
        "35.15"
      ],
      "correct": 0,
      "explanation": {
        "en": "60+8×Φ⁻¹(0.9) ≈ 70.3.",
        "zh": "60+8×Φ⁻¹(0.9) ≈ 70.3。"
      }
    },
    {
      "id": "c08-t03-q02",
      "question": {
        "en": "X is normal with mean 60. P(X<68)≈0.8413. Estimate σ.",
        "zh": "X 正态分布，均值 60，P(X<68)≈0.8413。估计 σ。"
      },
      "options": [
        "16",
        "9",
        "7",
        "8"
      ],
      "correct": 3,
      "explanation": {
        "en": "(68−60)/1 = 8.",
        "zh": "(68−60)/1 = 8。"
      }
    },
    {
      "id": "c08-t03-q03",
      "question": {
        "en": "X is normal with σ=8. P(X<52)≈0.1587. Estimate μ.",
        "zh": "X 正态分布，σ=8，P(X<52)≈0.1587。估计 μ。"
      },
      "options": [
        "120",
        "59",
        "60",
        "61"
      ],
      "correct": 2,
      "explanation": {
        "en": "52−(−1)×8 = 60.",
        "zh": "52−(−1)×8 = 60。"
      }
    },
    {
      "id": "c08-t03-q04",
      "question": {
        "en": "X ~ N(62, 81). Find the 90th percentile (3 s.f.).",
        "zh": "X ~ N(62, 81)。求第90百分位数（3位有效数字）。"
      },
      "options": [
        "36.75",
        "74.5",
        "147",
        "73.5"
      ],
      "correct": 3,
      "explanation": {
        "en": "62+9×Φ⁻¹(0.9) ≈ 73.5.",
        "zh": "62+9×Φ⁻¹(0.9) ≈ 73.5。"
      }
    },
    {
      "id": "c08-t03-q05",
      "question": {
        "en": "X is normal with mean 62. P(X<71)≈0.8413. Estimate σ.",
        "zh": "X 正态分布，均值 62，P(X<71)≈0.8413。估计 σ。"
      },
      "options": [
        "18",
        "10",
        "8",
        "9"
      ],
      "correct": 3,
      "explanation": {
        "en": "(71−62)/1 = 9.",
        "zh": "(71−62)/1 = 9。"
      }
    },
    {
      "id": "c08-t03-q06",
      "question": {
        "en": "X is normal with σ=9. P(X<53)≈0.1587. Estimate μ.",
        "zh": "X 正态分布，σ=9，P(X<53)≈0.1587。估计 μ。"
      },
      "options": [
        "124",
        "63",
        "62",
        "61"
      ],
      "correct": 2,
      "explanation": {
        "en": "53−(−1)×9 = 62.",
        "zh": "53−(−1)×9 = 62。"
      }
    },
    {
      "id": "c08-t03-q07",
      "question": {
        "en": "X ~ N(64, 100). Find the 90th percentile (3 s.f.).",
        "zh": "X ~ N(64, 100)。求第90百分位数（3位有效数字）。"
      },
      "options": [
        "38.4",
        "77.8",
        "153.6",
        "76.8"
      ],
      "correct": 3,
      "explanation": {
        "en": "64+10×Φ⁻¹(0.9) ≈ 76.8.",
        "zh": "64+10×Φ⁻¹(0.9) ≈ 76.8。"
      }
    },
    {
      "id": "c08-t03-q08",
      "question": {
        "en": "X is normal with mean 64. P(X<74)≈0.8413. Estimate σ.",
        "zh": "X 正态分布，均值 64，P(X<74)≈0.8413。估计 σ。"
      },
      "options": [
        "9",
        "11",
        "20",
        "10"
      ],
      "correct": 3,
      "explanation": {
        "en": "(74−64)/1 = 10.",
        "zh": "(74−64)/1 = 10。"
      }
    },
    {
      "id": "c08-t03-q09",
      "question": {
        "en": "X is normal with σ=10. P(X<54)≈0.1587. Estimate μ.",
        "zh": "X 正态分布，σ=10，P(X<54)≈0.1587。估计 μ。"
      },
      "options": [
        "65",
        "128",
        "64",
        "63"
      ],
      "correct": 2,
      "explanation": {
        "en": "54−(−1)×10 = 64.",
        "zh": "54−(−1)×10 = 64。"
      }
    },
    {
      "id": "c08-t03-q10",
      "question": {
        "en": "X ~ N(66, 64). Find the 90th percentile (3 s.f.).",
        "zh": "X ~ N(66, 64)。求第90百分位数（3位有效数字）。"
      },
      "options": [
        "77.3",
        "38.15",
        "152.6",
        "76.3"
      ],
      "correct": 3,
      "explanation": {
        "en": "66+8×Φ⁻¹(0.9) ≈ 76.3.",
        "zh": "66+8×Φ⁻¹(0.9) ≈ 76.3。"
      }
    },
    {
      "id": "c08-t03-q11",
      "question": {
        "en": "X is normal with mean 66. P(X<74)≈0.8413. Estimate σ.",
        "zh": "X 正态分布，均值 66，P(X<74)≈0.8413。估计 σ。"
      },
      "options": [
        "9",
        "8",
        "16",
        "7"
      ],
      "correct": 1,
      "explanation": {
        "en": "(74−66)/1 = 8.",
        "zh": "(74−66)/1 = 8。"
      }
    },
    {
      "id": "c08-t03-q12",
      "question": {
        "en": "X is normal with σ=8. P(X<58)≈0.1587. Estimate μ.",
        "zh": "X 正态分布，σ=8，P(X<58)≈0.1587。估计 μ。"
      },
      "options": [
        "66",
        "65",
        "67",
        "132"
      ],
      "correct": 0,
      "explanation": {
        "en": "58−(−1)×8 = 66.",
        "zh": "58−(−1)×8 = 66。"
      }
    },
    {
      "id": "c08-t03-concept-1",
      "question": {
        "en": "A value has 10% probability above it. Which left-tail probability is used for inverse normal?",
        "zh": "某值以上概率10%，逆正态使用哪个左尾概率？"
      },
      "options": [
        {
          "en": "0.10",
          "zh": "0.10"
        },
        {
          "en": "0.50",
          "zh": "0.50"
        },
        {
          "en": "1.10",
          "zh": "1.10"
        },
        {
          "en": "0.90",
          "zh": "0.90"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Left and right tail probabilities sum to one.",
        "zh": "左右尾概率和为1。"
      }
    },
    {
      "id": "c08-t03-concept-2",
      "question": {
        "en": "Which restriction must an estimated normal standard deviation satisfy?",
        "zh": "估计的正态标准差必须满足什么？"
      },
      "options": [
        {
          "en": "σ=0",
          "zh": "σ=0"
        },
        {
          "en": "σ<0",
          "zh": "σ<0"
        },
        {
          "en": "σ>0",
          "zh": "σ>0"
        },
        {
          "en": "σ=μ",
          "zh": "σ=μ"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "A nondegenerate normal distribution has positive standard deviation.",
        "zh": "非退化正态分布标准差为正。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "Exam-style practice 1",
        "zh": "考试风格练习 1"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · c08-t03-P1 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c08-t03-P1 · 非 Cambridge 真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>X ~ N(74, 81). Find the 90th percentile (3 s.f.).</p></div><div><b>(b)</b> <p>X is normal with mean 80. P(X&lt;89)≈0.8413. Estimate σ.</p></div>",
        "zh": "<div><b>(a)</b> <p>X ~ N(74, 81)。求第90百分位数（3位有效数字）。</p></div><div><b>(b)</b> <p>X 正态分布，均值 80，P(X&lt;89)≈0.8413。估计 σ。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>74+9×Φ⁻¹(0.9) ≈ 85.5.</p><p><strong>Answer: 85.5</strong></p></div><div><b>(b)</b> <p>(89−80)/1 = 9.</p><p><strong>Answer: 9</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>74+9×Φ⁻¹(0.9) ≈ 85.5。</p><p><strong>答案：85.5</strong></p></div><div><b>(b)</b> <p>(89−80)/1 = 9。</p><p><strong>答案：9</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "Exam-style practice 2",
        "zh": "考试风格练习 2"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · c08-t03-P2 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c08-t03-P2 · 非 Cambridge 真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>X is normal with mean 76. P(X&lt;86)≈0.8413. Estimate σ.</p></div><div><b>(b)</b> <p>X is normal with σ=10. P(X&lt;72)≈0.1587. Estimate μ.</p></div>",
        "zh": "<div><b>(a)</b> <p>X 正态分布，均值 76，P(X&lt;86)≈0.8413。估计 σ。</p></div><div><b>(b)</b> <p>X 正态分布，σ=10，P(X&lt;72)≈0.1587。估计 μ。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>(86−76)/1 = 10.</p><p><strong>Answer: 10</strong></p></div><div><b>(b)</b> <p>72−(−1)×10 = 82.</p><p><strong>Answer: 82</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>(86−76)/1 = 10。</p><p><strong>答案：10</strong></p></div><div><b>(b)</b> <p>72−(−1)×10 = 82。</p><p><strong>答案：82</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "Exam-style practice 3",
        "zh": "考试风格练习 3"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · c08-t03-P3 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c08-t03-P3 · 非 Cambridge 真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>X is normal with σ=8. P(X&lt;70)≈0.1587. Estimate μ.</p></div><div><b>(b)</b> <p>X ~ N(84, 64). Find the 90th percentile (3 s.f.).</p></div>",
        "zh": "<div><b>(a)</b> <p>X 正态分布，σ=8，P(X&lt;70)≈0.1587。估计 μ。</p></div><div><b>(b)</b> <p>X ~ N(84, 64)。求第90百分位数（3位有效数字）。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>70−(−1)×8 = 78.</p><p><strong>Answer: 78</strong></p></div><div><b>(b)</b> <p>84+8×Φ⁻¹(0.9) ≈ 94.3.</p><p><strong>Answer: 94.3</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>70−(−1)×8 = 78。</p><p><strong>答案：78</strong></p></div><div><b>(b)</b> <p>84+8×Φ⁻¹(0.9) ≈ 94.3。</p><p><strong>答案：94.3</strong></p></div>"
      }
    }
  ],
  "references": []
};

// MITS AUTO PLACEHOLDER NOTICE BEGIN
(function () {
  var v = window.MITS_CONTENT["c08-t03"].videos[0];
  if (v && typeof v.src === "string" && v.src.split(/[?#]/)[0].endsWith("/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4")) {
    v.description = {en: "Temporary preview: this video is from Topic 1.4 (cumulative frequency graphs), not the current lesson.", zh: "临时预览：当前视频来自 1.4 累积频数图，并非本课对应视频。"};
  }
})();
// MITS AUTO PLACEHOLDER NOTICE END
