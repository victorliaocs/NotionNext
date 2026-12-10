window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c03-review"] = {
  "videos": [
    {
      "title": {
        "en": "End-of-chapter review exercise 3",
        "zh": "第 3 章章末复习"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "End-of-chapter review exercise 3 · CIE 9709 S1 · Bilingual mathematics video by Math1234567.",
        "zh": "第 3 章章末复习 · CIE 9709 S1 · Math1234567 双语数学教学视频。"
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
    "en": "<h2>End-of-chapter review exercise 3</h2><p>Review the following methods, then complete the quiz and structured exercises.</p><h3>The range</h3><p>\\(R=x_{\\max}-x_{\\min};\\ R(aX+b)=|a|R(X)\\).</p><p>Range is sensitive to outliers and does not reveal the distribution of middle values. Grouped boundaries only allow approximate range information.</p><a href=\"#c03-t01\">Return to lesson</a><h3>The interquartile range and percentiles</h3><p>\\(IQR=Q_3-Q_1\\); grouped percentile at \\(pN/100\\).</p><p>Quartile conventions for raw data vary; follow the specified convention. An outlier rule sometimes used is outside Q1−1.5 IQR or Q3+1.5 IQR.</p><a href=\"#c03-t02\">Return to lesson</a><h3>Variance and standard deviation</h3><p>\\(s^2=\\frac{\\sum fx^2}{\\sum f}-\\bar x^2,\\ s=\\sqrt{s^2}\\). \\(Var(aX+b)=a^2Var(X)\\).</p><p>Do not round the mean early; variance cannot be negative. A shift changes the mean but not the variance.</p><a href=\"#c03-t03\">Return to lesson</a><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge official past papers and specimen papers</a></p>",
    "zh": "<h2>第 3 章章末复习</h2><p>复习下列方法，再完成错题循环及结构化练习。</p><h3>极差</h3><p>极差=最大值−最小值；乘a后极差乘 |a|，平移不变。</p><p>极差对异常值敏感，不能描述中间数据；分组边界只能提供近似极差信息。</p><a href=\"#c03-t01\">返回课程</a><h3>四分位距与百分位数</h3><p>IQR=Q3−Q1；分组数据第 p 百分位在 pN/100 处。</p><p>原始数据四分位数约定可能不同，按题意；常见异常值判断为低于 Q1−1.5IQR 或高于 Q3+1.5IQR。</p><a href=\"#c03-t02\">返回课程</a><h3>方差与标准差</h3><p>方差=平方的加权平均−均值平方；标准差=方差开方；乘a后方差乘a²。</p><p>中间步骤不要过早舍入；方差不能为负；平移改变均值但不改变方差。</p><a href=\"#c03-t03\">返回课程</a><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge 官方历年真题及样卷入口</a></p>"
  },
  "quiz": [
    {
      "id": "c03-review-q01",
      "question": {
        "en": "Data: 2, 6, 8, 11, 25. Find the range.",
        "zh": "数据 2, 6, 8, 11, 25，求极差。"
      },
      "options": [
        "24",
        "22",
        "46",
        "23"
      ],
      "correct": 3,
      "explanation": {
        "en": "25 − 2 = 23.",
        "zh": "25 − 2 = 23。"
      }
    },
    {
      "id": "c03-review-q02",
      "question": {
        "en": "Data: 2, 6, 8, 11, 25. Add 7 to each value. Find the new range.",
        "zh": "数据 2, 6, 8, 11, 25，每项加7，求新极差。"
      },
      "options": [
        "24",
        "23",
        "46",
        "22"
      ],
      "correct": 1,
      "explanation": {
        "en": "32 − 9 = 23.",
        "zh": "32 − 9 = 23。"
      }
    },
    {
      "id": "c03-review-q03",
      "question": {
        "en": "Data: 2, 6, 8, 11, 25. Double each value. Find the new range.",
        "zh": "数据 2, 6, 8, 11, 25，每项乘2，求新极差。"
      },
      "options": [
        "45",
        "47",
        "92",
        "46"
      ],
      "correct": 3,
      "explanation": {
        "en": "50 − 4 = 46.",
        "zh": "50 − 4 = 46。"
      }
    },
    {
      "id": "c03-review-q04",
      "question": {
        "en": "Ordered data: 13, 15, 17, 19, 21, 36, 40, 44. Using medians of the lower and upper halves, find Q1.",
        "zh": "排序数据：13, 15, 17, 19, 21, 36, 40, 44。采用上下半组中位数法求 Q1。"
      },
      "options": [
        "32",
        "17",
        "15",
        "16"
      ],
      "correct": 3,
      "explanation": {
        "en": "(15+17)/2 = 16.",
        "zh": "(15+17)/2 = 16。"
      }
    },
    {
      "id": "c03-review-q05",
      "question": {
        "en": "Ordered data: 13, 15, 17, 19, 21, 36, 40, 44. Using medians of the lower and upper halves, find Q3.",
        "zh": "排序数据：13, 15, 17, 19, 21, 36, 40, 44。采用上下半组中位数法求 Q3。"
      },
      "options": [
        "37",
        "38",
        "76",
        "39"
      ],
      "correct": 1,
      "explanation": {
        "en": "(36+40)/2 = 38.",
        "zh": "(36+40)/2 = 38。"
      }
    },
    {
      "id": "c03-review-q06",
      "question": {
        "en": "Ordered data: 13, 15, 17, 19, 21, 36, 40, 44. Using medians of the lower and upper halves, find the IQR.",
        "zh": "排序数据：13, 15, 17, 19, 21, 36, 40, 44。采用上下半组中位数法求 四分位距。"
      },
      "options": [
        "21",
        "22",
        "44",
        "23"
      ],
      "correct": 1,
      "explanation": {
        "en": "38 − 16 = 22.",
        "zh": "38 − 16 = 22。"
      }
    },
    {
      "id": "c03-review-q07",
      "question": {
        "en": "Data 7, 9, 11, 18. Using divisor n, find the variance.",
        "zh": "数据 7, 9, 11, 18，使用分母 n，求 方差。"
      },
      "options": [
        "34.375",
        "8.59375",
        "18.1875",
        "17.1875"
      ],
      "correct": 3,
      "explanation": {
        "en": "(49+81+121+324)/4 − 11.25² = 17.1875.",
        "zh": "(49+81+121+324)/4 − 11.25² = 17.1875。"
      }
    },
    {
      "id": "c03-review-q08",
      "question": {
        "en": "Data 7, 9, 11, 18. Using divisor n, find the standard deviation. Give up to 6 significant figures if needed.",
        "zh": "数据 7, 9, 11, 18，使用分母 n，求 标准差。 必要时保留6位有效数字。"
      },
      "options": [
        "4.14578",
        "5.14578",
        "2.07289",
        "8.29156"
      ],
      "correct": 0,
      "explanation": {
        "en": "√17.1875 ≈ 4.14578.",
        "zh": "√17.1875 ≈ 4.14578。"
      }
    },
    {
      "id": "c03-review-q09",
      "question": {
        "en": "Data 7, 9, 11, 18. Using divisor n, find the variance after multiplying every value by 3. Give up to 6 significant figures if needed.",
        "zh": "数据 7, 9, 11, 18，使用分母 n，求 每个值乘3后的方差。 必要时保留6位有效数字。"
      },
      "options": [
        "77.344",
        "154.688",
        "155.688",
        "309.376"
      ],
      "correct": 1,
      "explanation": {
        "en": "3² × 17.1875 ≈ 154.688.",
        "zh": "3² × 17.1875 ≈ 154.688。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "The range",
        "zh": "极差"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · c03-review-P01 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c03-review-P01 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>Data: 2, 6, 8, 11, 23. Find the range.</p></div><div><b>(b)</b> <p>Data: 2, 6, 8, 11, 23. Add 7 to each value. Find the new range.</p></div><div><b>(c)</b> <p>Data: 2, 6, 8, 11, 23. Double each value. Find the new range.</p></div>",
        "zh": "<div><b>(a)</b> <p>数据 2, 6, 8, 11, 23，求极差。</p></div><div><b>(b)</b> <p>数据 2, 6, 8, 11, 23，每项加7，求新极差。</p></div><div><b>(c)</b> <p>数据 2, 6, 8, 11, 23，每项乘2，求新极差。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>23 − 2 = 21.</p><p><strong>Answer: 21</strong></p></div><div><b>(b)</b> <p>30 − 9 = 21.</p><p><strong>Answer: 21</strong></p></div><div><b>(c)</b> <p>46 − 4 = 42.</p><p><strong>Answer: 42</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>23 − 2 = 21。</p><p><strong>答案：21</strong></p></div><div><b>(b)</b> <p>30 − 9 = 21。</p><p><strong>答案：21</strong></p></div><div><b>(c)</b> <p>46 − 4 = 42。</p><p><strong>答案：42</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "The interquartile range and percentiles",
        "zh": "四分位距与百分位数"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · c03-review-P02 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c03-review-P02 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>Ordered data: 11, 13, 15, 17, 19, 32, 36, 40. Using medians of the lower and upper halves, find Q1.</p></div><div><b>(b)</b> <p>Ordered data: 11, 13, 15, 17, 19, 32, 36, 40. Using medians of the lower and upper halves, find Q3.</p></div><div><b>(c)</b> <p>Ordered data: 11, 13, 15, 17, 19, 32, 36, 40. Using medians of the lower and upper halves, find the IQR.</p></div>",
        "zh": "<div><b>(a)</b> <p>排序数据：11, 13, 15, 17, 19, 32, 36, 40。采用上下半组中位数法求 Q1。</p></div><div><b>(b)</b> <p>排序数据：11, 13, 15, 17, 19, 32, 36, 40。采用上下半组中位数法求 Q3。</p></div><div><b>(c)</b> <p>排序数据：11, 13, 15, 17, 19, 32, 36, 40。采用上下半组中位数法求 四分位距。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>(13+15)/2 = 14.</p><p><strong>Answer: 14</strong></p></div><div><b>(b)</b> <p>(32+36)/2 = 34.</p><p><strong>Answer: 34</strong></p></div><div><b>(c)</b> <p>34 − 14 = 20.</p><p><strong>Answer: 20</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>(13+15)/2 = 14。</p><p><strong>答案：14</strong></p></div><div><b>(b)</b> <p>(32+36)/2 = 34。</p><p><strong>答案：34</strong></p></div><div><b>(c)</b> <p>34 − 14 = 20。</p><p><strong>答案：20</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "Variance and standard deviation",
        "zh": "方差与标准差"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · c03-review-P03 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c03-review-P03 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>Data 12, 14, 16, 28. Using divisor n, find the variance.</p></div><div><b>(b)</b> <p>Data 12, 14, 16, 28. Using divisor n, find the standard deviation. Give up to 6 significant figures if needed.</p></div><div><b>(c)</b> <p>Data 12, 14, 16, 28. Using divisor n, find the variance after multiplying every value by 3.</p></div>",
        "zh": "<div><b>(a)</b> <p>数据 12, 14, 16, 28，使用分母 n，求 方差。</p></div><div><b>(b)</b> <p>数据 12, 14, 16, 28，使用分母 n，求 标准差。 必要时保留6位有效数字。</p></div><div><b>(c)</b> <p>数据 12, 14, 16, 28，使用分母 n，求 每个值乘3后的方差。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>(144+196+256+784)/4 − 17.5² = 38.75.</p><p><strong>Answer: 38.75</strong></p></div><div><b>(b)</b> <p>√38.75 ≈ 6.22495.</p><p><strong>Answer: 6.22495</strong></p></div><div><b>(c)</b> <p>3² × 38.75 = 348.75.</p><p><strong>Answer: 348.75</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>(144+196+256+784)/4 − 17.5² = 38.75。</p><p><strong>答案：38.75</strong></p></div><div><b>(b)</b> <p>√38.75 ≈ 6.22495。</p><p><strong>答案：6.22495</strong></p></div><div><b>(c)</b> <p>3² × 38.75 = 348.75。</p><p><strong>答案：348.75</strong></p></div>"
      }
    }
  ],
  "references": []
};

// MITS AUTO PLACEHOLDER NOTICE BEGIN
(function () {
  var v = window.MITS_CONTENT["c03-review"].videos[0];
  if (v && typeof v.src === "string" && v.src.split(/[?#]/)[0].endsWith("/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4")) {
    v.description = {en: "Temporary preview: this video is from Topic 1.4 (cumulative frequency graphs), not the current lesson.", zh: "临时预览：当前视频来自 1.4 累积频数图，并非本课对应视频。"};
  }
})();
// MITS AUTO PLACEHOLDER NOTICE END
