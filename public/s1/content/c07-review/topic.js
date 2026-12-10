window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c07-review"] = {
  "videos": [
    {
      "title": {
        "en": "End-of-chapter review exercise 7",
        "zh": "第 7 章章末复习"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "End-of-chapter review exercise 7 · CIE 9709 S1 · Bilingual mathematics video by Math1234567.",
        "zh": "第 7 章章末复习 · CIE 9709 S1 · Math1234567 双语数学教学视频。"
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
    "en": "<h2>End-of-chapter review exercise 7</h2><p>Review the following methods, then complete the quiz and structured exercises.</p><h3>The binomial distribution</h3><p>\\(P(X=r)={}^nC_r p^r(1-p)^{n-r},\\ E(X)=np,\\ Var(X)=np(1-p)\\).</p><p>For at least r use 1−P(X≤r−1). Check fixed n, independence, two outcomes and constant p.</p><a href=\"#c07-t01\">Return to lesson</a><h3>The geometric distribution</h3><p>\\(P(X=r)=(1-p)^{r-1}p,\\ P(X>r)=(1-p)^r,\\ E(X)=1/p\\).</p><p>A first success on trial r requires r−1 failures followed by success. Do not use a binomial coefficient.</p><a href=\"#c07-t02\">Return to lesson</a><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge official past papers and specimen papers</a></p>",
    "zh": "<h2>第 7 章章末复习</h2><p>复习下列方法，再完成错题循环及结构化练习。</p><h3>二项分布</h3><p>P(X=r)=C(n,r)pʳ(1−p)ⁿ⁻ʳ；期望 np，方差 np(1−p)。</p><p>至少 r 用 1−P(X≤r−1)。检查固定次数、独立、两结果、恒定 p。</p><a href=\"#c07-t01\">返回课程</a><h3>几何分布</h3><p>P(X=r)=(1−p)ʳ⁻¹p；P(X>r)=(1−p)ʳ；期望 1/p。</p><p>第 r 次首次成功需前 r−1 次失败，第 r 次成功；无需二项式系数。</p><a href=\"#c07-t02\">返回课程</a><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge 官方历年真题及样卷入口</a></p>"
  },
  "quiz": [
    {
      "id": "c07-review-q01",
      "question": {
        "en": "X ~ B(16, 0.3). Find P(X=2). Give 3 significant figures.",
        "zh": "X ~ B(16, 0.3)。求 P(X=2)。 保留3位有效数字。"
      },
      "options": [
        "0.9268",
        "0.0366",
        "0.1098",
        "0.0732"
      ],
      "correct": 3,
      "explanation": {
        "en": "C(16,2)×0.3²×0.7^14 ≈ 0.0732.",
        "zh": "C(16,2)×0.3²×0.7^14 ≈ 0.0732。"
      }
    },
    {
      "id": "c07-review-q02",
      "question": {
        "en": "X ~ B(16, 0.3). Find P(X≤2). Give 3 significant figures.",
        "zh": "X ~ B(16, 0.3)。求 P(X≤2)。 保留3位有效数字。"
      },
      "options": [
        "0.9006",
        "0.0994",
        "0.1491",
        "0.0497"
      ],
      "correct": 1,
      "explanation": {
        "en": "Σ(k=0…2) C(16,k)×0.3^k×0.7^(16−k) ≈ 0.0994.",
        "zh": "Σ(k=0…2) C(16,k)×0.3^k×0.7^(16−k) ≈ 0.0994。"
      }
    },
    {
      "id": "c07-review-q03",
      "question": {
        "en": "X ~ B(16, 0.3). Find P(X≥1). Give 3 significant figures.",
        "zh": "X ~ B(16, 0.3)。求 P(X≥1)。 保留3位有效数字。"
      },
      "options": [
        "0.4985",
        "0.003",
        "0.999999",
        "0.997"
      ],
      "correct": 3,
      "explanation": {
        "en": "1−0.7^16 ≈ 0.997.",
        "zh": "1−0.7^16 ≈ 0.997。"
      }
    },
    {
      "id": "c07-review-q04",
      "question": {
        "en": "Independent trials have success probability 0.53. X is the trial number of the first success. Find P(X=14). Give 3 significant figures.",
        "zh": "独立试验每次成功概率 0.53，X 为首次成功的试验序号。求 P(X=14)。 保留3位有效数字。"
      },
      "options": [
        "4.335e-05",
        "0.999971",
        "1.445e-05",
        "2.89e-05"
      ],
      "correct": 3,
      "explanation": {
        "en": "(1−0.53)^13×0.53 ≈ 2.89e-05.",
        "zh": "(1−0.53)^13×0.53 ≈ 2.89e-05。"
      }
    },
    {
      "id": "c07-review-q05",
      "question": {
        "en": "Independent trials have success probability 0.53. X is the trial number of the first success. Find P(X>14). Give 3 significant figures.",
        "zh": "独立试验每次成功概率 0.53，X 为首次成功的试验序号。求 P(X>14)。 保留3位有效数字。"
      },
      "options": [
        "1.285e-05",
        "2.57e-05",
        "3.855e-05",
        "0.999974"
      ],
      "correct": 1,
      "explanation": {
        "en": "(1−0.53)^14 ≈ 2.57e-05.",
        "zh": "(1−0.53)^14 ≈ 2.57e-05。"
      }
    },
    {
      "id": "c07-review-q06",
      "question": {
        "en": "Independent trials have success probability 0.53. X is the trial number of the first success. Find E(X). Give 3 significant figures.",
        "zh": "独立试验每次成功概率 0.53，X 为首次成功的试验序号。求 E(X)。 保留3位有效数字。"
      },
      "options": [
        "0.945",
        "1.89",
        "2.89",
        "3.78"
      ],
      "correct": 1,
      "explanation": {
        "en": "1/0.53 ≈ 1.89.",
        "zh": "1/0.53 ≈ 1.89。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "The binomial distribution",
        "zh": "二项分布"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · c07-review-P01 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c07-review-P01 · 非 Cambridge 真题"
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
        "en": "Original Math1234567 exam-style practice · c07-review-P02 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c07-review-P02 · 非 Cambridge 真题"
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
    }
  ],
  "references": []
};

// MITS AUTO PLACEHOLDER NOTICE BEGIN
(function () {
  var v = window.MITS_CONTENT["c07-review"].videos[0];
  if (v && typeof v.src === "string" && v.src.split(/[?#]/)[0].endsWith("/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4")) {
    v.description = {en: "Temporary preview: this video is from Topic 1.4 (cumulative frequency graphs), not the current lesson.", zh: "临时预览：当前视频来自 1.4 累积频数图，并非本课对应视频。"};
  }
})();
// MITS AUTO PLACEHOLDER NOTICE END
