window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c07-t02"] = {
  "videos": [
    {
      "title": {
        "en": "The geometric distribution",
        "zh": "几何分布"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "The geometric distribution · CIE 9709 S1 · Bilingual mathematics video by Math1234567.",
        "zh": "几何分布 · CIE 9709 S1 · Math1234567 双语数学教学视频。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "The geometric distribution · Explore method 1",
        "zh": "几何分布 · 方法探究1"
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
        "en": "The geometric distribution · Explore methods 2–3",
        "zh": "几何分布 · 方法探究2–3"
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
    "en": "<h2>The geometric distribution</h2><h3>01 · Learning objectives</h3><p>Explain the concept, apply the method to data, and interpret the result in context.</p><h3>02 · Core concepts</h3><p>A geometric variable counts the trial number of the first success in independent trials with constant success probability p. Its support begins at 1; no fixed final trial is imposed.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\">\\(P(X=r)=(1-p)^{r-1}p,\\ P(X>r)=(1-p)^r,\\ E(X)=1/p\\).</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>Independent trials have success probability 0.32. X is the trial number of the first success. Find P(X=7). Give 3 significant figures.</p><p>(1−0.32)^6×0.32 ≈ 0.0316.</p><p><strong>Answer: 0.0316</strong></p><h4>Example 2</h4><p>Independent trials have success probability 0.35. X is the trial number of the first success. Find P(X&gt;8). Give 3 significant figures.</p><p>(1−0.35)^8 ≈ 0.0319.</p><p><strong>Answer: 0.0319</strong></p><h4>Example 3</h4><p>Independent trials have success probability 0.38. X is the trial number of the first success. Find E(X). Give 3 significant figures.</p><p>1/0.38 ≈ 2.63.</p><p><strong>Answer: 2.63</strong></p><h3>05 · Common errors and exam advice</h3><p>A first success on trial r requires r−1 failures followed by success. Do not use a binomial coefficient.</p><h3>06 · Check your understanding</h3><p>Complete both labs and the mastery quiz. Reattempt every incorrect question; then attempt the exam-style practice without opening solutions.</p><h3>07 · Official exam resources</h3><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge official past papers and specimen papers</a></p>",
    "zh": "<h2>几何分布</h2><h3>01 · 学习目标</h3><p>解释核心概念，应用方法解决数据问题，并结合情境解释结果。</p><h3>02 · 核心知识</h3><p>几何随机变量记录独立且成功概率恒定的试验中首次成功的序号。取值从1开始，不固定总试验次数。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\">P(X=r)=(1−p)ʳ⁻¹p；P(X>r)=(1−p)ʳ；期望 1/p。</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>独立试验每次成功概率 0.32，X 为首次成功的试验序号。求 P(X=7)。 保留3位有效数字。</p><p>(1−0.32)^6×0.32 ≈ 0.0316。</p><p><strong>答案：0.0316</strong></p><h4>例题 2</h4><p>独立试验每次成功概率 0.35，X 为首次成功的试验序号。求 P(X&gt;8)。 保留3位有效数字。</p><p>(1−0.35)^8 ≈ 0.0319。</p><p><strong>答案：0.0319</strong></p><h4>例题 3</h4><p>独立试验每次成功概率 0.38，X 为首次成功的试验序号。求 E(X)。 保留3位有效数字。</p><p>1/0.38 ≈ 2.63。</p><p><strong>答案：2.63</strong></p><h3>05 · 常见错误与考试建议</h3><p>第 r 次首次成功需前 r−1 次失败，第 r 次成功；无需二项式系数。</p><h3>06 · 自我检查</h3><p>完成两个互动实验及错题循环测评；重做每道错题，然后独立完成考试风格练习，最后查看解析。</p><h3>07 · 官方考试资源</h3><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge 官方历年真题及样卷入口</a></p>"
  },
  "quiz": [
    {
      "id": "c07-t02-q01",
      "question": {
        "en": "Independent trials have success probability 0.2. X is the trial number of the first success. Find P(X=3). Give 3 significant figures.",
        "zh": "独立试验每次成功概率 0.2，X 为首次成功的试验序号。求 P(X=3)。 保留3位有效数字。"
      },
      "options": [
        "0.872",
        "0.128",
        "0.192",
        "0.064"
      ],
      "correct": 1,
      "explanation": {
        "en": "(1−0.2)^2×0.2 ≈ 0.128.",
        "zh": "(1−0.2)^2×0.2 ≈ 0.128。"
      }
    },
    {
      "id": "c07-t02-q02",
      "question": {
        "en": "Independent trials have success probability 0.2. X is the trial number of the first success. Find P(X>3). Give 3 significant figures.",
        "zh": "独立试验每次成功概率 0.2，X 为首次成功的试验序号。求 P(X>3)。 保留3位有效数字。"
      },
      "options": [
        "0.768",
        "0.512",
        "0.488",
        "0.256"
      ],
      "correct": 1,
      "explanation": {
        "en": "(1−0.2)^3 ≈ 0.512.",
        "zh": "(1−0.2)^3 ≈ 0.512。"
      }
    },
    {
      "id": "c07-t02-q03",
      "question": {
        "en": "Independent trials have success probability 0.2. X is the trial number of the first success. Find E(X). Give 3 significant figures.",
        "zh": "独立试验每次成功概率 0.2，X 为首次成功的试验序号。求 E(X)。 保留3位有效数字。"
      },
      "options": [
        "6",
        "4",
        "5",
        "10"
      ],
      "correct": 2,
      "explanation": {
        "en": "1/0.2 ≈ 5.",
        "zh": "1/0.2 ≈ 5。"
      }
    },
    {
      "id": "c07-t02-q04",
      "question": {
        "en": "Independent trials have success probability 0.23. X is the trial number of the first success. Find P(X=4). Give 3 significant figures.",
        "zh": "独立试验每次成功概率 0.23，X 为首次成功的试验序号。求 P(X=4)。 保留3位有效数字。"
      },
      "options": [
        "0.895",
        "0.0525",
        "0.105",
        "0.1575"
      ],
      "correct": 2,
      "explanation": {
        "en": "(1−0.23)^3×0.23 ≈ 0.105.",
        "zh": "(1−0.23)^3×0.23 ≈ 0.105。"
      }
    },
    {
      "id": "c07-t02-q05",
      "question": {
        "en": "Independent trials have success probability 0.23. X is the trial number of the first success. Find P(X>4). Give 3 significant figures.",
        "zh": "独立试验每次成功概率 0.23，X 为首次成功的试验序号。求 P(X>4)。 保留3位有效数字。"
      },
      "options": [
        "0.648",
        "0.352",
        "0.528",
        "0.176"
      ],
      "correct": 1,
      "explanation": {
        "en": "(1−0.23)^4 ≈ 0.352.",
        "zh": "(1−0.23)^4 ≈ 0.352。"
      }
    },
    {
      "id": "c07-t02-q06",
      "question": {
        "en": "Independent trials have success probability 0.23. X is the trial number of the first success. Find E(X). Give 3 significant figures.",
        "zh": "独立试验每次成功概率 0.23，X 为首次成功的试验序号。求 E(X)。 保留3位有效数字。"
      },
      "options": [
        "5.35",
        "8.7",
        "4.35",
        "2.175"
      ],
      "correct": 2,
      "explanation": {
        "en": "1/0.23 ≈ 4.35.",
        "zh": "1/0.23 ≈ 4.35。"
      }
    },
    {
      "id": "c07-t02-q07",
      "question": {
        "en": "Independent trials have success probability 0.26. X is the trial number of the first success. Find P(X=5). Give 3 significant figures.",
        "zh": "独立试验每次成功概率 0.26，X 为首次成功的试验序号。求 P(X=5)。 保留3位有效数字。"
      },
      "options": [
        "0.922",
        "0.117",
        "0.039",
        "0.078"
      ],
      "correct": 3,
      "explanation": {
        "en": "(1−0.26)^4×0.26 ≈ 0.078.",
        "zh": "(1−0.26)^4×0.26 ≈ 0.078。"
      }
    },
    {
      "id": "c07-t02-q08",
      "question": {
        "en": "Independent trials have success probability 0.26. X is the trial number of the first success. Find P(X>5). Give 3 significant figures.",
        "zh": "独立试验每次成功概率 0.26，X 为首次成功的试验序号。求 P(X>5)。 保留3位有效数字。"
      },
      "options": [
        "0.222",
        "0.111",
        "0.778",
        "0.333"
      ],
      "correct": 0,
      "explanation": {
        "en": "(1−0.26)^5 ≈ 0.222.",
        "zh": "(1−0.26)^5 ≈ 0.222。"
      }
    },
    {
      "id": "c07-t02-q09",
      "question": {
        "en": "Independent trials have success probability 0.26. X is the trial number of the first success. Find E(X). Give 3 significant figures.",
        "zh": "独立试验每次成功概率 0.26，X 为首次成功的试验序号。求 E(X)。 保留3位有效数字。"
      },
      "options": [
        "3.85",
        "7.7",
        "4.85",
        "1.925"
      ],
      "correct": 0,
      "explanation": {
        "en": "1/0.26 ≈ 3.85.",
        "zh": "1/0.26 ≈ 3.85。"
      }
    },
    {
      "id": "c07-t02-q10",
      "question": {
        "en": "Independent trials have success probability 0.29. X is the trial number of the first success. Find P(X=6). Give 3 significant figures.",
        "zh": "独立试验每次成功概率 0.29，X 为首次成功的试验序号。求 P(X=6)。 保留3位有效数字。"
      },
      "options": [
        "0.07845",
        "0.0523",
        "0.9477",
        "0.02615"
      ],
      "correct": 1,
      "explanation": {
        "en": "(1−0.29)^5×0.29 ≈ 0.0523.",
        "zh": "(1−0.29)^5×0.29 ≈ 0.0523。"
      }
    },
    {
      "id": "c07-t02-q11",
      "question": {
        "en": "Independent trials have success probability 0.29. X is the trial number of the first success. Find P(X>6). Give 3 significant figures.",
        "zh": "独立试验每次成功概率 0.29，X 为首次成功的试验序号。求 P(X>6)。 保留3位有效数字。"
      },
      "options": [
        "0.128",
        "0.064",
        "0.872",
        "0.192"
      ],
      "correct": 0,
      "explanation": {
        "en": "(1−0.29)^6 ≈ 0.128.",
        "zh": "(1−0.29)^6 ≈ 0.128。"
      }
    },
    {
      "id": "c07-t02-q12",
      "question": {
        "en": "Independent trials have success probability 0.29. X is the trial number of the first success. Find E(X). Give 3 significant figures.",
        "zh": "独立试验每次成功概率 0.29，X 为首次成功的试验序号。求 E(X)。 保留3位有效数字。"
      },
      "options": [
        "3.45",
        "4.45",
        "1.725",
        "6.9"
      ],
      "correct": 0,
      "explanation": {
        "en": "1/0.29 ≈ 3.45.",
        "zh": "1/0.29 ≈ 3.45。"
      }
    },
    {
      "id": "c07-t02-concept-1",
      "question": {
        "en": "What is the smallest possible trial number for first success?",
        "zh": "首次成功序号最小是多少？"
      },
      "options": [
        {
          "en": "0",
          "zh": "0"
        },
        {
          "en": "1",
          "zh": "1"
        },
        {
          "en": "2",
          "zh": "2"
        },
        {
          "en": "−1",
          "zh": "−1"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Success may occur on the first trial.",
        "zh": "首次试验即可成功。"
      }
    },
    {
      "id": "c07-t02-concept-2",
      "question": {
        "en": "What must happen before success on trial r?",
        "zh": "第r次首次成功前必须发生什么？"
      },
      "options": [
        {
          "en": "r failures",
          "zh": "r次失败"
        },
        {
          "en": "r successes",
          "zh": "r次成功"
        },
        {
          "en": "r−1 failures",
          "zh": "r−1次失败"
        },
        {
          "en": "Exactly one earlier success",
          "zh": "此前恰一次成功"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Every earlier trial must fail.",
        "zh": "此前每次试验都必须失败。"
      }
    }
  ],
  "pastpapers": [
    {
      "id": "c07-t02-QB-O1",
      "title": {
        "en": "The geometric distribution",
        "zh": "几何分布"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Independent trials have success probability 1/4. X is the trial number of the first success. Find P(X=3) and P(X>3).</p>",
        "zh": "<p>独立重复试验成功概率1/4，X表示首次成功的试验次数。求P(X=3)与P(X>3)。</p>"
      },
      "solutionHtml": {
        "en": "<p>First two fail, third succeeds: (1−p)²p=9/64. First three fail: (1−p)³=27/64.</p>",
        "zh": "<p>前两次失败第三次成功：9/64；前三次均失败：27/64。</p>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c07-t02"
      }
    },
    {
      "id": "c07-t02-QB-O2",
      "title": {
        "en": "The geometric distribution",
        "zh": "几何分布"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Independent trials have success probability 1/5. X is the trial number of the first success. Find P(X=3) and P(X>3).</p>",
        "zh": "<p>独立重复试验成功概率1/5，X表示首次成功的试验次数。求P(X=3)与P(X>3)。</p>"
      },
      "solutionHtml": {
        "en": "<p>First two fail, third succeeds: (1−p)²p=16/125. First three fail: (1−p)³=64/125.</p>",
        "zh": "<p>前两次失败第三次成功：16/125；前三次均失败：64/125。</p>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c07-t02"
      }
    },
    {
      "id": "c07-t02-QB-O3",
      "title": {
        "en": "The geometric distribution",
        "zh": "几何分布"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Independent trials have success probability 1/6. X is the trial number of the first success. Find P(X=3) and P(X>3).</p>",
        "zh": "<p>独立重复试验成功概率1/6，X表示首次成功的试验次数。求P(X=3)与P(X>3)。</p>"
      },
      "solutionHtml": {
        "en": "<p>First two fail, third succeeds: (1−p)²p=25/216. First three fail: (1−p)³=125/216.</p>",
        "zh": "<p>前两次失败第三次成功：25/216；前三次均失败：125/216。</p>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c07-t02"
      }
    },
    {
      "id": "c07-t02-QB-O4",
      "title": {
        "en": "The geometric distribution",
        "zh": "几何分布"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Independent trials have success probability 1/7. X is the trial number of the first success. Find P(X=3) and P(X>3).</p>",
        "zh": "<p>独立重复试验成功概率1/7，X表示首次成功的试验次数。求P(X=3)与P(X>3)。</p>"
      },
      "solutionHtml": {
        "en": "<p>First two fail, third succeeds: (1−p)²p=36/343. First three fail: (1−p)³=216/343.</p>",
        "zh": "<p>前两次失败第三次成功：36/343；前三次均失败：216/343。</p>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c07-t02"
      }
    },
    {
      "id": "c07-t02-QB-O5",
      "title": {
        "en": "The geometric distribution",
        "zh": "几何分布"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Independent trials have success probability 1/8. X is the trial number of the first success. Find P(X=3) and P(X>3).</p>",
        "zh": "<p>独立重复试验成功概率1/8，X表示首次成功的试验次数。求P(X=3)与P(X>3)。</p>"
      },
      "solutionHtml": {
        "en": "<p>First two fail, third succeeds: (1−p)²p=49/512. First three fail: (1−p)³=343/512.</p>",
        "zh": "<p>前两次失败第三次成功：49/512；前三次均失败：343/512。</p>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c07-t02"
      }
    }
  ],
  "references": []
};

// MITS AUTO PLACEHOLDER NOTICE BEGIN
(function () {
  var v = window.MITS_CONTENT["c07-t02"].videos[0];
  if (v && typeof v.src === "string" && v.src.split(/[?#]/)[0].endsWith("/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4")) {
    v.description = {en: "Temporary preview: this video is from Topic 1.4 (cumulative frequency graphs), not the current lesson.", zh: "临时预览：当前视频来自 1.4 累积频数图，并非本课对应视频。"};
  }
})();
// MITS AUTO PLACEHOLDER NOTICE END
