window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c02-review"] = {
  "videos": [
    {
      "title": {
        "en": "End-of-chapter review exercise 2",
        "zh": "第 2 章章末复习"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "End-of-chapter review exercise 2 · CIE 9709 S1 · Bilingual mathematics video by Math1234567.",
        "zh": "第 2 章章末复习 · CIE 9709 S1 · Math1234567 双语数学教学视频。"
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
    "en": "<h2>End-of-chapter review exercise 2</h2><p>Review the following methods, then complete the quiz and structured exercises.</p><h3>The mode and the modal class</h3><p>Mode ≠ mean; modal class is an interval, not its midpoint.</p><p>State an interval when asked for a class. Avoid treating the tallest unequal-width histogram bar as necessarily having the greatest frequency.</p><a href=\"#c02-t01\">Return to lesson</a><h3>The mean</h3><p>\\(\\bar x=\\frac{\\sum x}{n}=\\frac{\\sum fx}{\\sum f}\\). For combined data use total sums.</p><p>Adding c to all observations adds c to the mean; scaling by a multiplies it by a. Extreme observations can strongly affect the mean.</p><a href=\"#c02-t02\">Return to lesson</a><h3>The median</h3><p>\\(\\text{median position}=(n+1)/2\\) for ordered individual data; grouped estimate at \\(N/2\\).</p><p>Median is resistant to extreme observations; do not take the mean of the smallest and largest values.</p><a href=\"#c02-t03\">Return to lesson</a><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge official past papers and specimen papers</a></p>",
    "zh": "<h2>第 2 章章末复习</h2><p>复习下列方法，再完成错题循环及结构化练习。</p><h3>众数与众数组</h3><p>众数不等于平均数；众数组是区间，不是组中值。</p><p>题目要求组时写区间；不等宽柱最高并不必然频数最大。</p><a href=\"#c02-t01\">返回课程</a><h3>平均数</h3><p>平均数=总和÷个数；频数表使用 Σfx/Σf；合并数据先加总和。</p><p>每个值加c，均值加c；乘a，均值乘a。极端值会明显影响均值。</p><a href=\"#c02-t02\">返回课程</a><h3>中位数</h3><p>原始排序数据中位位置 (n+1)/2；分组估计在 N/2。</p><p>中位数不易受极端值影响；不要把最小与最大值的平均数当中位数。</p><a href=\"#c02-t03\">返回课程</a><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge 官方历年真题及样卷入口</a></p>"
  },
  "quiz": [
    {
      "id": "c02-review-q01",
      "question": {
        "en": "Find the mode of 12, 13, 13, 13, 15, 17.",
        "zh": "求 12, 13, 13, 13, 15, 17 的众数。"
      },
      "options": [
        "14",
        "12",
        "26",
        "13"
      ],
      "correct": 3,
      "explanation": {
        "en": "The most frequent value is 13 / 出现次数最多的值 = 13.",
        "zh": "The most frequent value is 13 / 出现次数最多的值 = 13。"
      }
    },
    {
      "id": "c02-review-q02",
      "question": {
        "en": "Classes 0–5, 5–10, 10–15 have frequencies 5, 22, 8. Identify the modal class (equal widths).",
        "zh": "各组 0–5, 5–10, 10–15 的频数为 5, 22, 8。找出众数组（等组距）。"
      },
      "options": [
        "0–5",
        "5–10",
        {
          "en": "No such class",
          "zh": "无此组"
        },
        "10–15"
      ],
      "correct": 1,
      "explanation": {
        "en": "Frequencies: 5, 22, 8; choose 5–10.",
        "zh": "频数：5, 22, 8，选择 5–10。"
      }
    },
    {
      "id": "c02-review-q03",
      "question": {
        "en": "Classes 0–5, 5–25, 25–30 have frequencies 5, 22, 8. Identify the class with greatest frequency density.",
        "zh": "各组 0–5, 5–25, 25–30 的频数为 5, 22, 8。找出频数密度最大的组。"
      },
      "options": [
        "5–25",
        "0–5",
        {
          "en": "No such class",
          "zh": "无此组"
        },
        "25–30"
      ],
      "correct": 3,
      "explanation": {
        "en": "Densities: 1, 1.1, 1.6; choose 25–30.",
        "zh": "频数密度：1, 1.1, 1.6，选择 25–30。"
      }
    },
    {
      "id": "c02-review-q04",
      "question": {
        "en": "Find the mean of 13, 15, 16, 20, 21.",
        "zh": "求 13, 15, 16, 20, 21 的平均数。"
      },
      "options": [
        "34",
        "18",
        "16",
        "17"
      ],
      "correct": 3,
      "explanation": {
        "en": "(13 + 15 + 16 + 20 + 21)/5 = 17.",
        "zh": "(13 + 15 + 16 + 20 + 21)/5 = 17。"
      }
    },
    {
      "id": "c02-review-q05",
      "question": {
        "en": "Grouped classes 0–10, 10–20, 20–30 have frequencies 13, 4, 6. Estimate the mean.",
        "zh": "三组 0–10、10–20、20–30 的频数为 13, 4, 6，估计平均数。"
      },
      "options": [
        "5.97825",
        "11.9565",
        "12.9565",
        "23.913"
      ],
      "correct": 1,
      "explanation": {
        "en": "(5×13 + 15×4 + 25×6)/23 ≈ 11.9565.",
        "zh": "(5×13 + 15×4 + 25×6)/23 ≈ 11.9565。"
      }
    },
    {
      "id": "c02-review-q06",
      "question": {
        "en": "Group A: 21 values, mean 12; group B: 5 values, mean 18. Find the combined mean. Give up to 6 significant figures if needed.",
        "zh": "A组 21 个数，均值 12；B组 5 个数，均值 18。求合并均值。 必要时保留6位有效数字。"
      },
      "options": [
        "6.5769",
        "13.1538",
        "14.1538",
        "26.3076"
      ],
      "correct": 1,
      "explanation": {
        "en": "(21×12+5×18)/26 ≈ 13.1538.",
        "zh": "(21×12+5×18)/26 ≈ 13.1538。"
      }
    },
    {
      "id": "c02-review-q07",
      "question": {
        "en": "Find the median of 25, 17, 13, 10, 8.",
        "zh": "求 25, 17, 13, 10, 8 的中位数。"
      },
      "options": [
        "14",
        "12",
        "26",
        "13"
      ],
      "correct": 3,
      "explanation": {
        "en": "13 = 13.",
        "zh": "13 = 13。"
      }
    },
    {
      "id": "c02-review-q08",
      "question": {
        "en": "Find the median of 29, 25, 17, 13, 10, 8.",
        "zh": "求 29, 25, 17, 13, 10, 8 的中位数。"
      },
      "options": [
        "15",
        "30",
        "14",
        "16"
      ],
      "correct": 0,
      "explanation": {
        "en": "(13+17)/2 = 15.",
        "zh": "(13+17)/2 = 15。"
      }
    },
    {
      "id": "c02-review-q09",
      "question": {
        "en": "Values 10, 20, 30, 40 have frequencies 8, 7, 12, 2. Find the median.",
        "zh": "数值 10, 20, 30, 40 对应频数 8, 7, 12, 2，求中位数。"
      },
      "options": [
        "19",
        "20",
        "40",
        "21"
      ],
      "correct": 1,
      "explanation": {
        "en": "Ordered middle position(s) of N=29 / 排序后中间位置 = 20.",
        "zh": "Ordered middle position(s) of N=29 / 排序后中间位置 = 20。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "The mode and the modal class",
        "zh": "众数与众数组"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · c02-review-P01 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c02-review-P01 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>Find the mode of 10, 11, 11, 11, 13, 15.</p></div><div><b>(b)</b> <p>Classes 0–5, 5–10, 10–15 have frequencies 3, 20, 8. Identify the modal class (equal widths).</p></div><div><b>(c)</b> <p>Classes 0–5, 5–25, 25–30 have frequencies 3, 20, 8. Identify the class with greatest frequency density.</p></div>",
        "zh": "<div><b>(a)</b> <p>求 10, 11, 11, 11, 13, 15 的众数。</p></div><div><b>(b)</b> <p>各组 0–5, 5–10, 10–15 的频数为 3, 20, 8。找出众数组（等组距）。</p></div><div><b>(c)</b> <p>各组 0–5, 5–25, 25–30 的频数为 3, 20, 8。找出频数密度最大的组。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>The most frequent value is 11 / 出现次数最多的值 = 11.</p><p><strong>Answer: 11</strong></p></div><div><b>(b)</b> <p>Frequencies: 3, 20, 8; choose 5–10.</p><p><strong>Answer: 5–10</strong></p></div><div><b>(c)</b> <p>Densities: 0.6, 1, 1.6; choose 25–30.</p><p><strong>Answer: 25–30</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>The most frequent value is 11 / 出现次数最多的值 = 11。</p><p><strong>答案：11</strong></p></div><div><b>(b)</b> <p>频数：3, 20, 8，选择 5–10。</p><p><strong>答案：5–10</strong></p></div><div><b>(c)</b> <p>频数密度：0.6, 1, 1.6，选择 25–30。</p><p><strong>答案：25–30</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "The mean",
        "zh": "平均数"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · c02-review-P02 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c02-review-P02 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>Find the mean of 11, 13, 14, 18, 19.</p></div><div><b>(b)</b> <p>Grouped classes 0–10, 10–20, 20–30 have frequencies 11, 4, 6. Estimate the mean.</p></div><div><b>(c)</b> <p>Group A: 19 values, mean 12; group B: 5 values, mean 18. Find the combined mean.</p></div>",
        "zh": "<div><b>(a)</b> <p>求 11, 13, 14, 18, 19 的平均数。</p></div><div><b>(b)</b> <p>三组 0–10、10–20、20–30 的频数为 11, 4, 6，估计平均数。</p></div><div><b>(c)</b> <p>A组 19 个数，均值 12；B组 5 个数，均值 18。求合并均值。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>(11 + 13 + 14 + 18 + 19)/5 = 15.</p><p><strong>Answer: 15</strong></p></div><div><b>(b)</b> <p>(5×11 + 15×4 + 25×6)/21 ≈ 12.619.</p><p><strong>Answer: 12.619</strong></p></div><div><b>(c)</b> <p>(19×12+5×18)/24 = 13.25.</p><p><strong>Answer: 13.25</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>(11 + 13 + 14 + 18 + 19)/5 = 15。</p><p><strong>答案：15</strong></p></div><div><b>(b)</b> <p>(5×11 + 15×4 + 25×6)/21 ≈ 12.619。</p><p><strong>答案：12.619</strong></p></div><div><b>(c)</b> <p>(19×12+5×18)/24 = 13.25。</p><p><strong>答案：13.25</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "The median",
        "zh": "中位数"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · c02-review-P03 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c02-review-P03 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>Find the median of 30, 22, 18, 15, 13.</p></div><div><b>(b)</b> <p>Find the median of 34, 30, 22, 18, 15, 13.</p></div><div><b>(c)</b> <p>Values 10, 20, 30, 40 have frequencies 13, 7, 12, 2. Find the median.</p></div>",
        "zh": "<div><b>(a)</b> <p>求 30, 22, 18, 15, 13 的中位数。</p></div><div><b>(b)</b> <p>求 34, 30, 22, 18, 15, 13 的中位数。</p></div><div><b>(c)</b> <p>数值 10, 20, 30, 40 对应频数 13, 7, 12, 2，求中位数。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>18 = 18.</p><p><strong>Answer: 18</strong></p></div><div><b>(b)</b> <p>(18+22)/2 = 20.</p><p><strong>Answer: 20</strong></p></div><div><b>(c)</b> <p>Ordered middle position(s) of N=34 / 排序后中间位置 = 20.</p><p><strong>Answer: 20</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>18 = 18。</p><p><strong>答案：18</strong></p></div><div><b>(b)</b> <p>(18+22)/2 = 20。</p><p><strong>答案：20</strong></p></div><div><b>(c)</b> <p>Ordered middle position(s) of N=34 / 排序后中间位置 = 20。</p><p><strong>答案：20</strong></p></div>"
      }
    }
  ],
  "references": []
};

// MITS AUTO PLACEHOLDER NOTICE BEGIN
(function () {
  var v = window.MITS_CONTENT["c02-review"].videos[0];
  if (v && typeof v.src === "string" && v.src.split(/[?#]/)[0].endsWith("/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4")) {
    v.description = {en: "Temporary preview: this video is from Topic 1.4 (cumulative frequency graphs), not the current lesson.", zh: "临时预览：当前视频来自 1.4 累积频数图，并非本课对应视频。"};
  }
})();
// MITS AUTO PLACEHOLDER NOTICE END
