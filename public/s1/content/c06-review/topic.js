window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c06-review"] = {
  "videos": [
    {
      "title": {
        "en": "End-of-chapter review exercise 6",
        "zh": "第 6 章章末复习"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "End-of-chapter review exercise 6 · CIE 9709 S1 · Bilingual mathematics video by Math1234567.",
        "zh": "第 6 章章末复习 · CIE 9709 S1 · Math1234567 双语数学教学视频。"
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
    "en": "<h2>End-of-chapter review exercise 6</h2><p>Review the following methods, then complete the quiz and structured exercises.</p><h3>Discrete random variables</h3><p>List possible values x and associated P(X=x). Distinguish outcomes from values of X.</p><p>Do not assume values of a random variable are equally likely just because individual outcomes are.</p><a href=\"#c06-t01\">Return to lesson</a><h3>Probability distributions</h3><p>\\(\\sum_x P(X=x)=1,\\ P(X\\in A)=\\sum_{x\\in A}P(X=x)\\).</p><p>Distinguish strict and non-strict inequalities; include only values satisfying the condition.</p><a href=\"#c06-t02\">Return to lesson</a><h3>Expectation and variance of a discrete random variable</h3><p>\\(E(X)=\\sum xp,\\ E(X^2)=\\sum x^2p,\\ Var(X)=E(X^2)-[E(X)]^2\\).</p><p>For aX+b, expectation becomes aE(X)+b and variance becomes a²Var(X). Never square probabilities in E(X²).</p><a href=\"#c06-t03\">Return to lesson</a><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge official past papers and specimen papers</a></p>",
    "zh": "<h2>第 6 章章末复习</h2><p>复习下列方法，再完成错题循环及结构化练习。</p><h3>离散随机变量</h3><p>列出 x 及 P(X=x)；区分基本结果与随机变量取值。</p><p>即使基本结果等可能，随机变量的各取值也未必等可能。</p><a href=\"#c06-t01\">返回课程</a><h3>概率分布</h3><p>概率和为1；属于某集合的概率为对应概率之和。</p><p>区分严格和非严格不等号，只累加满足条件的取值。</p><a href=\"#c06-t02\">返回课程</a><h3>离散随机变量的期望与方差</h3><p>E(X)=Σxp；E(X²)=Σx²p；Var(X)=E(X²)−[E(X)]²。</p><p>aX+b的期望为aE(X)+b，方差为a²Var(X)；计算 E(X²) 时不要平方概率。</p><a href=\"#c06-t03\">返回课程</a><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge 官方历年真题及样卷入口</a></p>"
  },
  "quiz": [
    {
      "id": "c06-review-q01",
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
      "id": "c06-review-q02",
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
      "id": "c06-review-q03",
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
      "id": "c06-review-q04",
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
      "id": "c06-review-q05",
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
      "id": "c06-review-q06",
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
      "id": "c06-review-q07",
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
      "id": "c06-review-q08",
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
      "id": "c06-review-q09",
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
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "Discrete random variables",
        "zh": "离散随机变量"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · c06-review-P01 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c06-review-P01 · 非 Cambridge 真题"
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
        "en": "Original Math1234567 exam-style practice · c06-review-P02 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c06-review-P02 · 非 Cambridge 真题"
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
        "en": "Original Math1234567 exam-style practice · c06-review-P03 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c06-review-P03 · 非 Cambridge 真题"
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
    }
  ],
  "references": []
};

// MITS AUTO PLACEHOLDER NOTICE BEGIN
(function () {
  var v = window.MITS_CONTENT["c06-review"].videos[0];
  if (v && typeof v.src === "string" && v.src.split(/[?#]/)[0].endsWith("/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4")) {
    v.description = {en: "Temporary preview: this video is from Topic 1.4 (cumulative frequency graphs), not the current lesson.", zh: "临时预览：当前视频来自 1.4 累积频数图，并非本课对应视频。"};
  }
})();
// MITS AUTO PLACEHOLDER NOTICE END
