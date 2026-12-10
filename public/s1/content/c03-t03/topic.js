window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c03-t03"] = {
  "videos": [
    {
      "title": {
        "en": "Variance and standard deviation",
        "zh": "方差与标准差"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Variance and standard deviation · CIE 9709 S1 · Bilingual mathematics video by Math1234567.",
        "zh": "方差与标准差 · CIE 9709 S1 · Math1234567 双语数学教学视频。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Variance and standard deviation · Explore method 1",
        "zh": "方差与标准差 · 方法探究1"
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
        "en": "Variance and standard deviation · Explore methods 2–3",
        "zh": "方差与标准差 · 方法探究2–3"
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
    "en": "<h2>Variance and standard deviation</h2><h3>01 · Learning objectives</h3><p>Explain the concept, apply the method to data, and interpret the result in context.</p><h3>02 · Core concepts</h3><p>Variance is the mean squared deviation from the mean (S1 descriptive convention, divisor n). Standard deviation is its nonnegative square root and has the same units as the data. For grouped data use midpoints.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\">\\(s^2=\\frac{\\sum fx^2}{\\sum f}-\\bar x^2,\\ s=\\sqrt{s^2}\\). \\(Var(aX+b)=a^2Var(X)\\).</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>Data 6, 8, 10, 16. Using divisor n, find the variance.</p><p>(36+64+100+256)/4 − 10² = 14.</p><p><strong>Answer: 14</strong></p><h4>Example 2</h4><p>Data 7, 9, 11, 18. Using divisor n, find the standard deviation. Give up to 6 significant figures if needed.</p><p>√17.1875 ≈ 4.14578.</p><p><strong>Answer: 4.14578</strong></p><h4>Example 3</h4><p>Data 8, 10, 12, 20. Using divisor n, find the variance after multiplying every value by 3.</p><p>3² × 20.75 = 186.75.</p><p><strong>Answer: 186.75</strong></p><h3>05 · Common errors and exam advice</h3><p>Do not round the mean early; variance cannot be negative. A shift changes the mean but not the variance.</p><h3>06 · Check your understanding</h3><p>Complete both labs and the mastery quiz. Reattempt every incorrect question; then attempt the exam-style practice without opening solutions.</p><h3>07 · Official exam resources</h3><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge official past papers and specimen papers</a></p>",
    "zh": "<h2>方差与标准差</h2><h3>01 · 学习目标</h3><p>解释核心概念，应用方法解决数据问题，并结合情境解释结果。</p><h3>02 · 核心知识</h3><p>方差是离均差平方的平均值（S1描述性统计使用分母 n）；标准差是其非负平方根，单位与原始数据一致。分组数据使用组中值。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\">方差=平方的加权平均−均值平方；标准差=方差开方；乘a后方差乘a²。</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>数据 6, 8, 10, 16，使用分母 n，求 方差。</p><p>(36+64+100+256)/4 − 10² = 14。</p><p><strong>答案：14</strong></p><h4>例题 2</h4><p>数据 7, 9, 11, 18，使用分母 n，求 标准差。 必要时保留6位有效数字。</p><p>√17.1875 ≈ 4.14578。</p><p><strong>答案：4.14578</strong></p><h4>例题 3</h4><p>数据 8, 10, 12, 20，使用分母 n，求 每个值乘3后的方差。</p><p>3² × 20.75 = 186.75。</p><p><strong>答案：186.75</strong></p><h3>05 · 常见错误与考试建议</h3><p>中间步骤不要过早舍入；方差不能为负；平移改变均值但不改变方差。</p><h3>06 · 自我检查</h3><p>完成两个互动实验及错题循环测评；重做每道错题，然后独立完成考试风格练习，最后查看解析。</p><h3>07 · 官方考试资源</h3><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge 官方历年真题及样卷入口</a></p>"
  },
  "quiz": [
    {
      "id": "c03-t03-q01",
      "question": {
        "en": "Data 2, 4, 6, 8. Using divisor n, find the variance.",
        "zh": "数据 2, 4, 6, 8，使用分母 n，求 方差。"
      },
      "options": [
        "10",
        "5",
        "4",
        "6"
      ],
      "correct": 1,
      "explanation": {
        "en": "(4+16+36+64)/4 − 5² = 5.",
        "zh": "(4+16+36+64)/4 − 5² = 5。"
      }
    },
    {
      "id": "c03-t03-q02",
      "question": {
        "en": "Data 2, 4, 6, 8. Using divisor n, find the standard deviation. Give up to 6 significant figures if needed.",
        "zh": "数据 2, 4, 6, 8，使用分母 n，求 标准差。 必要时保留6位有效数字。"
      },
      "options": [
        "3.23607",
        "2.23607",
        "4.47214",
        "1.11803"
      ],
      "correct": 1,
      "explanation": {
        "en": "√5 ≈ 2.23607.",
        "zh": "√5 ≈ 2.23607。"
      }
    },
    {
      "id": "c03-t03-q03",
      "question": {
        "en": "Data 2, 4, 6, 8. Using divisor n, find the variance after multiplying every value by 3.",
        "zh": "数据 2, 4, 6, 8，使用分母 n，求 每个值乘3后的方差。"
      },
      "options": [
        "46",
        "90",
        "45",
        "44"
      ],
      "correct": 2,
      "explanation": {
        "en": "3² × 5 = 45.",
        "zh": "3² × 5 = 45。"
      }
    },
    {
      "id": "c03-t03-q04",
      "question": {
        "en": "Data 3, 5, 7, 10. Using divisor n, find the variance.",
        "zh": "数据 3, 5, 7, 10，使用分母 n，求 方差。"
      },
      "options": [
        "3.34375",
        "6.6875",
        "13.375",
        "7.6875"
      ],
      "correct": 1,
      "explanation": {
        "en": "(9+25+49+100)/4 − 6.25² = 6.6875.",
        "zh": "(9+25+49+100)/4 − 6.25² = 6.6875。"
      }
    },
    {
      "id": "c03-t03-q05",
      "question": {
        "en": "Data 3, 5, 7, 10. Using divisor n, find the standard deviation. Give up to 6 significant figures if needed.",
        "zh": "数据 3, 5, 7, 10，使用分母 n，求 标准差。 必要时保留6位有效数字。"
      },
      "options": [
        "1.29301",
        "5.17204",
        "3.58602",
        "2.58602"
      ],
      "correct": 3,
      "explanation": {
        "en": "√6.6875 ≈ 2.58602.",
        "zh": "√6.6875 ≈ 2.58602。"
      }
    },
    {
      "id": "c03-t03-q06",
      "question": {
        "en": "Data 3, 5, 7, 10. Using divisor n, find the variance after multiplying every value by 3.",
        "zh": "数据 3, 5, 7, 10，使用分母 n，求 每个值乘3后的方差。"
      },
      "options": [
        "61.1875",
        "30.0938",
        "120.375",
        "60.1875"
      ],
      "correct": 3,
      "explanation": {
        "en": "3² × 6.6875 = 60.1875.",
        "zh": "3² × 6.6875 = 60.1875。"
      }
    },
    {
      "id": "c03-t03-q07",
      "question": {
        "en": "Data 4, 6, 8, 12. Using divisor n, find the variance.",
        "zh": "数据 4, 6, 8, 12，使用分母 n，求 方差。"
      },
      "options": [
        "8.75",
        "17.5",
        "9.75",
        "4.375"
      ],
      "correct": 0,
      "explanation": {
        "en": "(16+36+64+144)/4 − 7.5² = 8.75.",
        "zh": "(16+36+64+144)/4 − 7.5² = 8.75。"
      }
    },
    {
      "id": "c03-t03-q08",
      "question": {
        "en": "Data 4, 6, 8, 12. Using divisor n, find the standard deviation. Give up to 6 significant figures if needed.",
        "zh": "数据 4, 6, 8, 12，使用分母 n，求 标准差。 必要时保留6位有效数字。"
      },
      "options": [
        "2.95804",
        "5.91608",
        "1.47902",
        "3.95804"
      ],
      "correct": 0,
      "explanation": {
        "en": "√8.75 ≈ 2.95804.",
        "zh": "√8.75 ≈ 2.95804。"
      }
    },
    {
      "id": "c03-t03-q09",
      "question": {
        "en": "Data 4, 6, 8, 12. Using divisor n, find the variance after multiplying every value by 3.",
        "zh": "数据 4, 6, 8, 12，使用分母 n，求 每个值乘3后的方差。"
      },
      "options": [
        "78.75",
        "157.5",
        "39.375",
        "79.75"
      ],
      "correct": 0,
      "explanation": {
        "en": "3² × 8.75 = 78.75.",
        "zh": "3² × 8.75 = 78.75。"
      }
    },
    {
      "id": "c03-t03-q10",
      "question": {
        "en": "Data 5, 7, 9, 14. Using divisor n, find the variance.",
        "zh": "数据 5, 7, 9, 14，使用分母 n，求 方差。"
      },
      "options": [
        "5.59375",
        "12.1875",
        "22.375",
        "11.1875"
      ],
      "correct": 3,
      "explanation": {
        "en": "(25+49+81+196)/4 − 8.75² = 11.1875.",
        "zh": "(25+49+81+196)/4 − 8.75² = 11.1875。"
      }
    },
    {
      "id": "c03-t03-q11",
      "question": {
        "en": "Data 5, 7, 9, 14. Using divisor n, find the standard deviation. Give up to 6 significant figures if needed.",
        "zh": "数据 5, 7, 9, 14，使用分母 n，求 标准差。 必要时保留6位有效数字。"
      },
      "options": [
        "1.67239",
        "6.68954",
        "4.34477",
        "3.34477"
      ],
      "correct": 3,
      "explanation": {
        "en": "√11.1875 ≈ 3.34477.",
        "zh": "√11.1875 ≈ 3.34477。"
      }
    },
    {
      "id": "c03-t03-q12",
      "question": {
        "en": "Data 5, 7, 9, 14. Using divisor n, find the variance after multiplying every value by 3. Give up to 6 significant figures if needed.",
        "zh": "数据 5, 7, 9, 14，使用分母 n，求 每个值乘3后的方差。 必要时保留6位有效数字。"
      },
      "options": [
        "101.688",
        "100.688",
        "50.344",
        "201.376"
      ],
      "correct": 1,
      "explanation": {
        "en": "3² × 11.1875 ≈ 100.688.",
        "zh": "3² × 11.1875 ≈ 100.688。"
      }
    },
    {
      "id": "c03-t03-concept-1",
      "question": {
        "en": "What is the unit of standard deviation?",
        "zh": "标准差的单位是什么？"
      },
      "options": [
        {
          "en": "Reciprocal data unit",
          "zh": "数据单位的倒数"
        },
        {
          "en": "Always dimensionless",
          "zh": "总是无量纲"
        },
        {
          "en": "Squared data unit",
          "zh": "数据单位的平方"
        },
        {
          "en": "Same as the data",
          "zh": "与原始数据相同"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Taking the square root restores the original units.",
        "zh": "开平方恢复原始单位。"
      }
    },
    {
      "id": "c03-t03-concept-2",
      "question": {
        "en": "If every value is multiplied by −2, what happens to standard deviation?",
        "zh": "各数值乘−2后标准差如何变化？"
      },
      "options": [
        {
          "en": "Becomes negative",
          "zh": "变为负数"
        },
        {
          "en": "Doubles",
          "zh": "加倍"
        },
        {
          "en": "Unchanged",
          "zh": "不变"
        },
        {
          "en": "Quadruples",
          "zh": "变为四倍"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "SD scales by the absolute value of the multiplier.",
        "zh": "标准差乘以倍数的绝对值。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Raw measurements",
        "zh": "1. 原始测量值"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c03-t03-P1 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c03-t03-P1 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<p>Use divisor n for variance. </p><p>2, 4, 6, 8, 10</p><div style=\"margin:10px 0\"><b>(a)</b> Calculate the mean. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Find the variance and standard deviation. <small>[4]</small></div>",
        "zh": "<p>计算方差时使用分母n。</p><p>2, 4, 6, 8, 10</p><div style=\"margin:10px 0\"><b>(a)</b> 求平均数。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 求方差及标准差。 <small>[4]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> Σfx=30, n=5; mean=6. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Σfx²=220. Variance=220/5−(6)²=8; SD=√(8)≈2.83. <small>[4]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> Σfx=30，n=5；平均数=6。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Σfx²=220。方差=220/5−(6)²=8；标准差=√(8)≈2.83。 <small>[4]</small></div>"
      }
    },
    {
      "title": {
        "en": "2. Frequency-weighted variation",
        "zh": "2. 频数加权的离散程度"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c03-t03-P2 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c03-t03-P2 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<p>Use divisor n for variance. </p><div style=\"overflow-x:auto\"><table style=\"border-collapse:collapse;margin:10px 0;text-align:center\"><tr><th style=\"border:1px solid #cbd5e1;padding:6px 10px;background:#eaf3ff;color:#17375c\">Value / 数值</th><th style=\"border:1px solid #cbd5e1;padding:6px 10px;background:#eaf3ff;color:#17375c\">0</th><th style=\"border:1px solid #cbd5e1;padding:6px 10px;background:#eaf3ff;color:#17375c\">1</th><th style=\"border:1px solid #cbd5e1;padding:6px 10px;background:#eaf3ff;color:#17375c\">2</th><th style=\"border:1px solid #cbd5e1;padding:6px 10px;background:#eaf3ff;color:#17375c\">3</th></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;\">Frequency / 频数</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;\">2</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;\">5</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;\">6</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;\">3</td></tr></table></div><div style=\"margin:10px 0\"><b>(a)</b> Calculate the mean. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Find the variance and standard deviation. <small>[4]</small></div>",
        "zh": "<p>计算方差时使用分母n。</p><div style=\"overflow-x:auto\"><table style=\"border-collapse:collapse;margin:10px 0;text-align:center\"><tr><th style=\"border:1px solid #cbd5e1;padding:6px 10px;background:#eaf3ff;color:#17375c\">Value / 数值</th><th style=\"border:1px solid #cbd5e1;padding:6px 10px;background:#eaf3ff;color:#17375c\">0</th><th style=\"border:1px solid #cbd5e1;padding:6px 10px;background:#eaf3ff;color:#17375c\">1</th><th style=\"border:1px solid #cbd5e1;padding:6px 10px;background:#eaf3ff;color:#17375c\">2</th><th style=\"border:1px solid #cbd5e1;padding:6px 10px;background:#eaf3ff;color:#17375c\">3</th></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;\">Frequency / 频数</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;\">2</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;\">5</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;\">6</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;\">3</td></tr></table></div><div style=\"margin:10px 0\"><b>(a)</b> 求平均数。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 求方差及标准差。 <small>[4]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> Σfx=26, n=16; mean=13/8. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Σfx²=56. Variance=56/16−(13/8)²=55/64; SD=√(55/64)≈0.927. <small>[4]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> Σfx=26，n=16；平均数=13/8。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Σfx²=56。方差=56/16−(13/8)²=55/64；标准差=√(55/64)≈0.927。 <small>[4]</small></div>"
      }
    },
    {
      "title": {
        "en": "3. Grouped standard deviation",
        "zh": "3. 分组标准差"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c03-t03-P3 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c03-t03-P3 · 非 Cambridge 真题"
      },
      "marks": 7,
      "questionHtml": {
        "en": "<p>Use class midpoints to estimate statistics for the table.</p><div style=\"overflow-x:auto\"><table style=\"border-collapse:collapse;margin:10px 0;text-align:center\"><tr><th style=\"border:1px solid #cbd5e1;padding:6px 10px;background:#eaf3ff;color:#17375c\">Class / 组</th><th style=\"border:1px solid #cbd5e1;padding:6px 10px;background:#eaf3ff;color:#17375c\">Frequency / 频数</th></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;\">0 ≤ x &lt; 10</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;\">4</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;\">10 ≤ x &lt; 20</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;\">12</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;\">20 ≤ x &lt; 30</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;\">18</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;\">30 ≤ x &lt; 40</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;\">6</td></tr></table></div><div style=\"margin:10px 0\"><b>(a)</b> Find the estimated mean. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Estimate the standard deviation. <small>[4]</small></div>",
        "zh": "<p>用组中值估计下表的统计量。</p><div style=\"overflow-x:auto\"><table style=\"border-collapse:collapse;margin:10px 0;text-align:center\"><tr><th style=\"border:1px solid #cbd5e1;padding:6px 10px;background:#eaf3ff;color:#17375c\">Class / 组</th><th style=\"border:1px solid #cbd5e1;padding:6px 10px;background:#eaf3ff;color:#17375c\">Frequency / 频数</th></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;\">0 ≤ x &lt; 10</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;\">4</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;\">10 ≤ x &lt; 20</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;\">12</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;\">20 ≤ x &lt; 30</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;\">18</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;\">30 ≤ x &lt; 40</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;\">6</td></tr></table></div><div style=\"margin:10px 0\"><b>(a)</b> 估计平均数。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 估计标准差。 <small>[4]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> Using midpoints 5,15,25,35, Σfm=860, N=40; mean=43/2. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Σfm²=21400; variance=21400/40−(43/2)²=291/4; SD≈8.53. <small>[4]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> 组中值5、15、25、35，Σfm=860，N=40；平均数=43/2。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Σfm²=21400；方差=21400/40−(43/2)²=291/4；标准差≈8.53。 <small>[4]</small></div>"
      }
    },
    {
      "title": {
        "en": "4. Coding observations",
        "zh": "4. 数据编码"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c03-t03-P4 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c03-t03-P4 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<p>For a set of observations x, the mean is 18 and SD is 4. Define y=3x−7.</p><div style=\"margin:10px 0\"><b>(a)</b> Find the mean and variance of y. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Find its SD and explain why subtracting 7 does not affect spread. <small>[3]</small></div>",
        "zh": "<p>数据x的平均数18，标准差4。定义y=3x−7。</p><div style=\"margin:10px 0\"><b>(a)</b> 求y的平均数及方差。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 求其标准差并解释减7为何不影响离散程度。 <small>[3]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> Mean=3×18−7=47. Var(y)=3²×4²=144. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> SD=12. Subtracting a constant translates every value and its mean equally; deviations are unchanged. <small>[3]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> 平均数=47；方差=3²×4²=144。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 标准差12；减常数使每个值与平均数等量平移，离差不变。 <small>[3]</small></div>"
      }
    },
    {
      "title": {
        "en": "5. Combining summary statistics",
        "zh": "5. 合并统计量"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c03-t03-P5 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c03-t03-P5 · 非 Cambridge 真题"
      },
      "marks": 8,
      "questionHtml": {
        "en": "<p>Group A: n=10, Σx=60, Σx²=400. Group B: n=15, Σx=120, Σx²=1020. Use divisor n.</p><div style=\"margin:10px 0\"><b>(a)</b> Find the combined mean. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Find the combined variance and SD. <small>[4]</small></div><div style=\"margin:10px 0\"><b>(c)</b> Why is simply averaging the two SDs inappropriate? <small>[2]</small></div>",
        "zh": "<p>A组：n=10，Σx=60，Σx²=400；B组：n=15，Σx=120，Σx²=1020。采用分母n。</p><div style=\"margin:10px 0\"><b>(a)</b> 求合并平均数。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 求合并方差和标准差。 <small>[4]</small></div><div style=\"margin:10px 0\"><b>(c)</b> 为何不能直接平均两个标准差？ <small>[2]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> (60+120)/25=7.2. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Σx²=1420; variance=1420/25−7.2²=4.96; SD≈2.23. <small>[4]</small></div><div style=\"margin:10px 0\"><b>(c)</b> The sizes differ and combined variance also reflects differences between group means. <small>[2]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> (60+120)/25=7.2。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Σx²=1420；方差=1420/25−7.2²=4.96；标准差≈2.23。 <small>[4]</small></div><div style=\"margin:10px 0\"><b>(c)</b> 样本量不同，合并方差还包含组间平均数差异。 <small>[2]</small></div>"
      }
    }
  ],
  "references": []
};

// MITS AUTO PLACEHOLDER NOTICE BEGIN
(function () {
  var v = window.MITS_CONTENT["c03-t03"].videos[0];
  if (v && typeof v.src === "string" && v.src.split(/[?#]/)[0].endsWith("/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4")) {
    v.description = {en: "Temporary preview: this video is from Topic 1.4 (cumulative frequency graphs), not the current lesson.", zh: "临时预览：当前视频来自 1.4 累积频数图，并非本课对应视频。"};
  }
})();
// MITS AUTO PLACEHOLDER NOTICE END
