window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c11-t02"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/301150ca5001834830673799930/B0Xj12SmstcA.mp4",
      "description": {
        "en": "Temporary video from S1 (c01-t01), NOT the current Further Statistics lesson. Replace the src in this topic.js.",
        "zh": "临时借用 S1（c01-t01）视频，并非本节 Further Statistics 教学内容。请替换本 topic.js 的 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Single-sample sign test · Explore 1",
        "zh": "单样本符号检验 · 方法探究 1"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Eight interactive scenarios: change the data, predict and reveal the computation.",
        "zh": "八组互动情境：切换数据、预测结果、揭晓计算。"
      }
    },
    {
      "title": {
        "en": "Single-sample sign test · Explore 2",
        "zh": "单样本符号检验 · 方法探究 2"
      },
      "src": "lab02.html",
      "embed": true,
      "description": {
        "en": "Eight interactive scenarios: change the data, predict and reveal the computation.",
        "zh": "八组互动情境：切换数据、预测结果、揭晓计算。"
      }
    }
  ],
  "notes": {
    "en": "<h2>Single-sample sign test</h2><h3>01 · Learning objectives</h3><p>Understand the definitions, select a valid method, calculate accurately, and interpret results in context.</p><h3>02 · Core concepts</h3><h4>11.2 Single-sample sign test</h4><p>To test a specified median for a continuous population, compare every observation to the hypothesised median. Drop equal observations; under equal sign probabilities the positive count has an exact binomial distribution.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.2</b> \\(S\\sim\\operatorname{Bin}(n,0.5),\\quad p_{2}=\\min(1,2P(S\\le\\min(s,n-s)))\\)</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>Observations: 28, 15, 21, 29, 18, 9, 27, 20, 23, 26, 16, 30. Test median 20. Find the positive sign count.</p><p>Discard zero differences: n=11; positive signs=7; negative signs=4. Under equal sign probabilities S~Bin(11,0.5).</p><p><strong>Answer: 7</strong></p><h4>Example 2</h4><p>Observations: 14, 25, 13, 29, 20, 24, 23, 19, 18, 10, 28. Test median 20. Find the exact two-sided sign-test p-value.</p><p>Discard zero differences: n=10; positive signs=5; negative signs=5. Under equal sign probabilities S~Bin(10,0.5). p=min(1,2P(S≤5))=1.</p><p><strong>Answer: 1</strong></p><h4>Example 3</h4><p>Observations: 16, 29, 17, 26, 27, 15, 18, 20, 19, 28. Test median 20. Find the effective sample size.</p><p>Discard zero differences: n=9; positive signs=4; negative signs=5. Under equal sign probabilities S~Bin(9,0.5).</p><p><strong>Answer: 9</strong></p><h3>05 · Common errors and exam advice</h3><ul><li>Use the number of nonzero signs, not the original sample size.</li></ul><h3>06 · Check your understanding</h3><p>Complete the labs, then the mastery quiz; reattempt every wrong answer until mastery. Attempt the original exam-style practice without opening the solutions. Numerical options are rounded to 5 significant figures.</p><h3>07 · Further reading</h3><p>Refer to the textbook section listed at the top of this page. This is original supplementary material, not the textbook or official past papers.</p>",
    "zh": "<h2>单样本符号检验</h2><h3>01 · 学习目标</h3><p>理解定义、选择适用方法、准确计算并结合情境解释结论。</p><h3>02 · 核心知识</h3><h4>11.2 单样本符号检验</h4><p>检验连续总体的指定中位数时，将每个观测值与假设中位数比较，剔除相等项；在正负符号等概率的原假设下，正号数服从精确二项分布。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.2</b> \\(S\\sim\\operatorname{Bin}(n,0.5),\\quad p_{2}=\\min(1,2P(S\\le\\min(s,n-s)))\\)</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>观测值：28, 15, 21, 29, 18, 9, 27, 20, 23, 26, 16, 30。检验中位数为 20。 求正号个数。</p><p>剔除零差：n=11；正号=7，负号=4。原假设下 S~Bin(11,0.5)。</p><p><strong>答案：7</strong></p><h4>例题 2</h4><p>观测值：14, 25, 13, 29, 20, 24, 23, 19, 18, 10, 28。检验中位数为 20。 求精确双侧符号检验 p 值。</p><p>剔除零差：n=10；正号=5，负号=5。原假设下 S~Bin(10,0.5)。 p=min(1,2P(S≤5))=1。</p><p><strong>答案：1</strong></p><h4>例题 3</h4><p>观测值：16, 29, 17, 26, 27, 15, 18, 20, 19, 28。检验中位数为 20。 求有效样本容量。</p><p>剔除零差：n=9；正号=4，负号=5。原假设下 S~Bin(9,0.5)。</p><p><strong>答案：9</strong></p><h3>05 · 常见错误与考试建议</h3><ul><li>使用非零符号数，而非原始样本容量。</li></ul><h3>06 · 自我检查</h3><p>完成互动实验和错题循环，直至全部答对。独立完成原创考试风格练习后再看解析。数值选项按 5 位有效数字显示。</p><h3>07 · 延伸阅读</h3><p>参阅本页顶部对应的教材章节。本讲义为原创辅助材料，不是教材原文或官方真题。</p>"
  },
  "quiz": [
    {
      "id": "c11-t02-q01",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "Discard observations equal to the hypothesised median.",
          "zh": "剔除等于假设中位数的观测。"
        },
        {
          "en": "The null binomial probability is always 0.25.",
          "zh": "原假设二项概率总为 0.25。"
        },
        {
          "en": "Rank all differences before counting signs.",
          "zh": "统计符号前需对全部差值排序。"
        },
        {
          "en": "Treat every zero as positive.",
          "zh": "将所有零差记为正号。"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Discard observations equal to the hypothesised median. To test a specified median for a continuous population, compare every observation to the hypothesised median. Drop equal observations; under equal sign probabilities the positive count has an exact binomial distribution.",
        "zh": "剔除等于假设中位数的观测。检验连续总体的指定中位数时，将每个观测值与假设中位数比较，剔除相等项；在正负符号等概率的原假设下，正号数服从精确二项分布。"
      }
    },
    {
      "id": "c11-t02-q02",
      "question": {
        "en": "Observations: 18, 26, 28, 10, 27, 29, 23, 21, 25, 16, 20. Test median 20. Find the positive sign count.",
        "zh": "观测值：18, 26, 28, 10, 27, 29, 23, 21, 25, 16, 20。检验中位数为 20。 求正号个数。"
      },
      "options": [
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "9",
          "zh": "9"
        },
        {
          "en": "7",
          "zh": "7"
        },
        {
          "en": "8",
          "zh": "8"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Discard zero differences: n=10; positive signs=7; negative signs=3. Under equal sign probabilities S~Bin(10,0.5).",
        "zh": "剔除零差：n=10；正号=7，负号=3。原假设下 S~Bin(10,0.5)。"
      }
    },
    {
      "id": "c11-t02-q03",
      "question": {
        "en": "Observations: 18, 12, 20, 10, 16, 27, 29, 23, 14, 31, 15, 19. Test median 20. Find the exact two-sided sign-test p-value.",
        "zh": "观测值：18, 12, 20, 10, 16, 27, 29, 23, 14, 31, 15, 19。检验中位数为 20。 求精确双侧符号检验 p 值。"
      },
      "options": [
        {
          "en": "0.69772",
          "zh": "0.69772"
        },
        {
          "en": "0.27442",
          "zh": "0.27442"
        },
        {
          "en": "0.54883",
          "zh": "0.54883"
        },
        {
          "en": "0.41162",
          "zh": "0.41162"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Discard zero differences: n=11; positive signs=4; negative signs=7. Under equal sign probabilities S~Bin(11,0.5). p=min(1,2P(S≤4))=0.54883.",
        "zh": "剔除零差：n=11；正号=4，负号=7。原假设下 S~Bin(11,0.5)。 p=min(1,2P(S≤4))=0.54883。"
      }
    },
    {
      "id": "c11-t02-q04",
      "question": {
        "en": "Observations: 12, 21, 13, 24, 14, 15, 30, 11, 18, 20, 17. Test median 20. Find the effective sample size.",
        "zh": "观测值：12, 21, 13, 24, 14, 15, 30, 11, 18, 20, 17。检验中位数为 20。 求有效样本容量。"
      },
      "options": [
        {
          "en": "12",
          "zh": "12"
        },
        {
          "en": "10",
          "zh": "10"
        },
        {
          "en": "8",
          "zh": "8"
        },
        {
          "en": "14",
          "zh": "14"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Discard zero differences: n=10; positive signs=3; negative signs=7. Under equal sign probabilities S~Bin(10,0.5).",
        "zh": "剔除零差：n=10；正号=3，负号=7。原假设下 S~Bin(10,0.5)。"
      }
    },
    {
      "id": "c11-t02-q05",
      "question": {
        "en": "Observations: 29, 12, 18, 23, 26, 20, 15, 19, 13, 24. Test median 20. Find the positive sign count.",
        "zh": "观测值：29, 12, 18, 23, 26, 20, 15, 19, 13, 24。检验中位数为 20。 求正号个数。"
      },
      "options": [
        {
          "en": "5",
          "zh": "5"
        },
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "3",
          "zh": "3"
        },
        {
          "en": "4",
          "zh": "4"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Discard zero differences: n=9; positive signs=4; negative signs=5. Under equal sign probabilities S~Bin(9,0.5).",
        "zh": "剔除零差：n=9；正号=4，负号=5。原假设下 S~Bin(9,0.5)。"
      }
    },
    {
      "id": "c11-t02-q06",
      "question": {
        "en": "Observations: 18, 14, 13, 15, 16, 28, 20, 23, 21. Test median 20. Find the exact two-sided sign-test p-value.",
        "zh": "观测值：18, 14, 13, 15, 16, 28, 20, 23, 21。检验中位数为 20。 求精确双侧符号检验 p 值。"
      },
      "options": [
        {
          "en": "0.36328",
          "zh": "0.36328"
        },
        {
          "en": "0.54492",
          "zh": "0.54492"
        },
        {
          "en": "0.72656",
          "zh": "0.72656"
        },
        {
          "en": "0.8168",
          "zh": "0.8168"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Discard zero differences: n=8; positive signs=3; negative signs=5. Under equal sign probabilities S~Bin(8,0.5). p=min(1,2P(S≤3))=0.72656.",
        "zh": "剔除零差：n=8；正号=3，负号=5。原假设下 S~Bin(8,0.5)。 p=min(1,2P(S≤3))=0.72656。"
      }
    },
    {
      "id": "c11-t02-q07",
      "question": {
        "en": "Observations: 18, 15, 20, 24, 21, 27, 17, 26. Test median 20. Find the effective sample size.",
        "zh": "观测值：18, 15, 20, 24, 21, 27, 17, 26。检验中位数为 20。 求有效样本容量。"
      },
      "options": [
        {
          "en": "8",
          "zh": "8"
        },
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "7",
          "zh": "7"
        },
        {
          "en": "9",
          "zh": "9"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Discard zero differences: n=7; positive signs=4; negative signs=3. Under equal sign probabilities S~Bin(7,0.5).",
        "zh": "剔除零差：n=7；正号=4，负号=3。原假设下 S~Bin(7,0.5)。"
      }
    },
    {
      "id": "c11-t02-q08",
      "question": {
        "en": "Observations: 24, 20, 14, 17, 13, 18, 19, 15. Test median 20. Find the positive sign count.",
        "zh": "观测值：24, 20, 14, 17, 13, 18, 19, 15。检验中位数为 20。 求正号个数。"
      },
      "options": [
        {
          "en": "1",
          "zh": "1"
        },
        {
          "en": "2",
          "zh": "2"
        },
        {
          "en": "0",
          "zh": "0"
        },
        {
          "en": "3",
          "zh": "3"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Discard zero differences: n=7; positive signs=1; negative signs=6. Under equal sign probabilities S~Bin(7,0.5).",
        "zh": "剔除零差：n=7；正号=1，负号=6。原假设下 S~Bin(7,0.5)。"
      }
    },
    {
      "id": "c11-t02-q09",
      "question": {
        "en": "Observations: 20, 11, 12, 15, 17, 16, 10, 26, 21, 8, 9, 22, 27. Test median 20. Find the exact two-sided sign-test p-value.",
        "zh": "观测值：20, 11, 12, 15, 17, 16, 10, 26, 21, 8, 9, 22, 27。检验中位数为 20。 求精确双侧符号检验 p 值。"
      },
      "options": [
        {
          "en": "0.58976",
          "zh": "0.58976"
        },
        {
          "en": "0.3877",
          "zh": "0.3877"
        },
        {
          "en": "0.19385",
          "zh": "0.19385"
        },
        {
          "en": "0.29078",
          "zh": "0.29078"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Discard zero differences: n=12; positive signs=4; negative signs=8. Under equal sign probabilities S~Bin(12,0.5). p=min(1,2P(S≤4))=0.3877.",
        "zh": "剔除零差：n=12；正号=4，负号=8。原假设下 S~Bin(12,0.5)。 p=min(1,2P(S≤4))=0.3877。"
      }
    },
    {
      "id": "c11-t02-q10",
      "question": {
        "en": "Observations: 11, 15, 18, 24, 28, 17, 26, 13, 21, 20. Test median 20. Find the effective sample size.",
        "zh": "观测值：11, 15, 18, 24, 28, 17, 26, 13, 21, 20。检验中位数为 20。 求有效样本容量。"
      },
      "options": [
        {
          "en": "9",
          "zh": "9"
        },
        {
          "en": "11",
          "zh": "11"
        },
        {
          "en": "10",
          "zh": "10"
        },
        {
          "en": "8",
          "zh": "8"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Discard zero differences: n=9; positive signs=4; negative signs=5. Under equal sign probabilities S~Bin(9,0.5).",
        "zh": "剔除零差：n=9；正号=4，负号=5。原假设下 S~Bin(9,0.5)。"
      }
    },
    {
      "id": "c11-t02-q11",
      "question": {
        "en": "Observations: 29, 27, 32, 30, 23, 20, 15, 21, 18, 24, 26, 31, 12. Test median 20. Find the positive sign count.",
        "zh": "观测值：29, 27, 32, 30, 23, 20, 15, 21, 18, 24, 26, 31, 12。检验中位数为 20。 求正号个数。"
      },
      "options": [
        {
          "en": "9",
          "zh": "9"
        },
        {
          "en": "8",
          "zh": "8"
        },
        {
          "en": "10",
          "zh": "10"
        },
        {
          "en": "11",
          "zh": "11"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Discard zero differences: n=12; positive signs=9; negative signs=3. Under equal sign probabilities S~Bin(12,0.5).",
        "zh": "剔除零差：n=12；正号=9，负号=3。原假设下 S~Bin(12,0.5)。"
      }
    },
    {
      "id": "c11-t02-q12",
      "question": {
        "en": "Observations: 24, 22, 25, 20, 17, 27, 28, 19, 14. Test median 20. Find the exact two-sided sign-test p-value.",
        "zh": "观测值：24, 22, 25, 20, 17, 27, 28, 19, 14。检验中位数为 20。 求精确双侧符号检验 p 值。"
      },
      "options": [
        {
          "en": "0.54492",
          "zh": "0.54492"
        },
        {
          "en": "0.36328",
          "zh": "0.36328"
        },
        {
          "en": "0.72656",
          "zh": "0.72656"
        },
        {
          "en": "0.8168",
          "zh": "0.8168"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Discard zero differences: n=8; positive signs=5; negative signs=3. Under equal sign probabilities S~Bin(8,0.5). p=min(1,2P(S≤3))=0.72656.",
        "zh": "剔除零差：n=8；正号=5，负号=3。原假设下 S~Bin(8,0.5)。 p=min(1,2P(S≤3))=0.72656。"
      }
    },
    {
      "id": "c11-t02-q13",
      "question": {
        "en": "Observations: 30, 27, 7, 6, 25, 32, 9, 20, 17, 16, 29, 21, 28, 14, 18. Test median 20. Find the effective sample size.",
        "zh": "观测值：30, 27, 7, 6, 25, 32, 9, 20, 17, 16, 29, 21, 28, 14, 18。检验中位数为 20。 求有效样本容量。"
      },
      "options": [
        {
          "en": "12",
          "zh": "12"
        },
        {
          "en": "16",
          "zh": "16"
        },
        {
          "en": "18",
          "zh": "18"
        },
        {
          "en": "14",
          "zh": "14"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Discard zero differences: n=14; positive signs=7; negative signs=7. Under equal sign probabilities S~Bin(14,0.5).",
        "zh": "剔除零差：n=14；正号=7，负号=7。原假设下 S~Bin(14,0.5)。"
      }
    },
    {
      "id": "c11-t02-q14",
      "question": {
        "en": "Observations: 31, 11, 27, 28, 26, 32, 16, 20, 18, 15, 10, 17, 19. Test median 20. Find the positive sign count.",
        "zh": "观测值：31, 11, 27, 28, 26, 32, 16, 20, 18, 15, 10, 17, 19。检验中位数为 20。 求正号个数。"
      },
      "options": [
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "5",
          "zh": "5"
        },
        {
          "en": "4",
          "zh": "4"
        },
        {
          "en": "7",
          "zh": "7"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Discard zero differences: n=12; positive signs=5; negative signs=7. Under equal sign probabilities S~Bin(12,0.5).",
        "zh": "剔除零差：n=12；正号=5，负号=7。原假设下 S~Bin(12,0.5)。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Single-sample sign test",
        "zh": "1. 单样本符号检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-t02-P1 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-t02-P1 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Observations: 13, 26, 16, 31, 32, 29, 21, 18, 12, 15, 23, 30, 20. Test median 20. Find the positive sign count.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>观测值：13, 26, 16, 31, 32, 29, 21, 18, 12, 15, 23, 30, 20。检验中位数为 20。 求正号个数。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(S\\sim\\operatorname{Bin}(n,0.5),\\quad p_{2}=\\min(1,2P(S\\le\\min(s,n-s)))\\) [1]</p><p><b>(b)</b> Discard zero differences: n=12; positive signs=7; negative signs=5. Under equal sign probabilities S~Bin(12,0.5). <strong>7</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(S\\sim\\operatorname{Bin}(n,0.5),\\quad p_{2}=\\min(1,2P(S\\le\\min(s,n-s)))\\) [1]</p><p><b>(b)</b> 剔除零差：n=12；正号=7，负号=5。原假设下 S~Bin(12,0.5)。 <strong>7</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "2. Single-sample sign test",
        "zh": "2. 单样本符号检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-t02-P2 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-t02-P2 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Observations: 20, 15, 26, 29, 7, 17, 9, 19, 27, 18, 32, 30, 28, 24. Test median 20. Find the exact two-sided sign-test p-value.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>观测值：20, 15, 26, 29, 7, 17, 9, 19, 27, 18, 32, 30, 28, 24。检验中位数为 20。 求精确双侧符号检验 p 值。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(S\\sim\\operatorname{Bin}(n,0.5),\\quad p_{2}=\\min(1,2P(S\\le\\min(s,n-s)))\\) [1]</p><p><b>(b)</b> Discard zero differences: n=13; positive signs=7; negative signs=6. Under equal sign probabilities S~Bin(13,0.5). p=min(1,2P(S≤6))=1. <strong>1</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(S\\sim\\operatorname{Bin}(n,0.5),\\quad p_{2}=\\min(1,2P(S\\le\\min(s,n-s)))\\) [1]</p><p><b>(b)</b> 剔除零差：n=13；正号=7，负号=6。原假设下 S~Bin(13,0.5)。 p=min(1,2P(S≤6))=1。 <strong>1</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "3. Single-sample sign test",
        "zh": "3. 单样本符号检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-t02-P3 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-t02-P3 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Observations: 21, 16, 29, 14, 13, 20, 28, 25, 22, 23. Test median 20. Find the effective sample size.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>观测值：21, 16, 29, 14, 13, 20, 28, 25, 22, 23。检验中位数为 20。 求有效样本容量。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(S\\sim\\operatorname{Bin}(n,0.5),\\quad p_{2}=\\min(1,2P(S\\le\\min(s,n-s)))\\) [1]</p><p><b>(b)</b> Discard zero differences: n=9; positive signs=6; negative signs=3. Under equal sign probabilities S~Bin(9,0.5). <strong>9</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(S\\sim\\operatorname{Bin}(n,0.5),\\quad p_{2}=\\min(1,2P(S\\le\\min(s,n-s)))\\) [1]</p><p><b>(b)</b> 剔除零差：n=9；正号=6，负号=3。原假设下 S~Bin(9,0.5)。 <strong>9</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "4. Single-sample sign test",
        "zh": "4. 单样本符号检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-t02-P4 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-t02-P4 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Observations: 17, 16, 20, 25, 22, 27, 12, 14, 21. Test median 20. Find the positive sign count.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>观测值：17, 16, 20, 25, 22, 27, 12, 14, 21。检验中位数为 20。 求正号个数。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(S\\sim\\operatorname{Bin}(n,0.5),\\quad p_{2}=\\min(1,2P(S\\le\\min(s,n-s)))\\) [1]</p><p><b>(b)</b> Discard zero differences: n=8; positive signs=4; negative signs=4. Under equal sign probabilities S~Bin(8,0.5). <strong>4</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(S\\sim\\operatorname{Bin}(n,0.5),\\quad p_{2}=\\min(1,2P(S\\le\\min(s,n-s)))\\) [1]</p><p><b>(b)</b> 剔除零差：n=8；正号=4，负号=4。原假设下 S~Bin(8,0.5)。 <strong>4</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "5. Single-sample sign test",
        "zh": "5. 单样本符号检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-t02-P5 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-t02-P5 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Observations: 20, 28, 29, 18, 32, 24, 31, 33, 21, 27, 14, 23, 25, 10. Test median 20. Find the exact two-sided sign-test p-value.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>观测值：20, 28, 29, 18, 32, 24, 31, 33, 21, 27, 14, 23, 25, 10。检验中位数为 20。 求精确双侧符号检验 p 值。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(S\\sim\\operatorname{Bin}(n,0.5),\\quad p_{2}=\\min(1,2P(S\\le\\min(s,n-s)))\\) [1]</p><p><b>(b)</b> Discard zero differences: n=13; positive signs=10; negative signs=3. Under equal sign probabilities S~Bin(13,0.5). p=min(1,2P(S≤3))=0.092285. <strong>0.092285</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(S\\sim\\operatorname{Bin}(n,0.5),\\quad p_{2}=\\min(1,2P(S\\le\\min(s,n-s)))\\) [1]</p><p><b>(b)</b> 剔除零差：n=13；正号=10，负号=3。原假设下 S~Bin(13,0.5)。 p=min(1,2P(S≤3))=0.092285。 <strong>0.092285</strong> [3]</p>"
      }
    }
  ],
  "references": []
};
