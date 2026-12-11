window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c11-t04"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/7fc528a45001834831704798731/XvEu4KWtuDwA.mp4",
      "description": {
        "en": "Temporary video from S1 (c01-t03), NOT the current Further Statistics lesson. Replace the src in this topic.js.",
        "zh": "临时借用 S1（c01-t03）视频，并非本节 Further Statistics 教学内容。请替换本 topic.js 的 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Paired-sample sign test · Explore 1",
        "zh": "配对样本符号检验 · 方法探究 1"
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
        "en": "Paired-sample sign test · Explore 2",
        "zh": "配对样本符号检验 · 方法探究 2"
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
    "en": "<h2>Paired-sample sign test</h2><h3>01 · Learning objectives</h3><p>Understand the definitions, select a valid method, calculate accurately, and interpret results in context.</p><h3>02 · Core concepts</h3><h4>11.4 Paired-sample sign test</h4><p>For paired observations, calculate a difference for each pair. Drop zero differences, count positive differences and use the binomial model under equal sign probabilities.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.4</b> \\(D_i=X_i-Y_i,\\quad S=\\#\\{D_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,0.5)\\)</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>Paired differences (after−before): 6, -7, -1, 3, 0, 8, -5, 4, -2. Test zero median difference. Find the positive sign count.</p><p>Discard zero differences: n=8; positive signs=4; negative signs=4. Under equal sign probabilities S~Bin(8,0.5).</p><p><strong>Answer: 4</strong></p><h4>Example 2</h4><p>Paired differences (after−before): 12, -4, 10, 8, -5, -3, -2, -6, -13, 11, -9, 7, -14, 1, 0. Test zero median difference. Find the exact two-sided sign-test p-value.</p><p>Discard zero differences: n=14; positive signs=6; negative signs=8. Under equal sign probabilities S~Bin(14,0.5). p=min(1,2P(S≤6))=0.79053.</p><p><strong>Answer: 0.79053</strong></p><h4>Example 3</h4><p>Paired differences (after−before): 2, -9, -13, -1, -12, 6, -11, -4, 5, -3, -10, -8, 0, 7. Test zero median difference. Find the effective sample size.</p><p>Discard zero differences: n=13; positive signs=4; negative signs=9. Under equal sign probabilities S~Bin(13,0.5).</p><p><strong>Answer: 13</strong></p><h3>05 · Common errors and exam advice</h3><ul><li>A paired sign test uses pairs, not the total number of measurements.</li></ul><h3>06 · Check your understanding</h3><p>Complete the labs, then the mastery quiz; reattempt every wrong answer until mastery. Attempt the original exam-style practice without opening the solutions. Numerical options are rounded to 5 significant figures.</p><h3>07 · Further reading</h3><p>Refer to the textbook section listed at the top of this page. This is original supplementary material, not the textbook or official past papers.</p>",
    "zh": "<h2>配对样本符号检验</h2><h3>01 · 学习目标</h3><p>理解定义、选择适用方法、准确计算并结合情境解释结论。</p><h3>02 · 核心知识</h3><h4>11.4 配对样本符号检验</h4><p>配对观测先计算每一对差值，剔除零差，统计正差个数；在正负等概率的原假设下使用二项模型。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.4</b> \\(D_i=X_i-Y_i,\\quad S=\\#\\{D_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,0.5)\\)</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>配对差值（后−前）：6, -7, -1, 3, 0, 8, -5, 4, -2。检验差值中位数为 0。 求正号个数。</p><p>剔除零差：n=8；正号=4，负号=4。原假设下 S~Bin(8,0.5)。</p><p><strong>答案：4</strong></p><h4>例题 2</h4><p>配对差值（后−前）：12, -4, 10, 8, -5, -3, -2, -6, -13, 11, -9, 7, -14, 1, 0。检验差值中位数为 0。 求精确双侧符号检验 p 值。</p><p>剔除零差：n=14；正号=6，负号=8。原假设下 S~Bin(14,0.5)。 p=min(1,2P(S≤6))=0.79053。</p><p><strong>答案：0.79053</strong></p><h4>例题 3</h4><p>配对差值（后−前）：2, -9, -13, -1, -12, 6, -11, -4, 5, -3, -10, -8, 0, 7。检验差值中位数为 0。 求有效样本容量。</p><p>剔除零差：n=13；正号=4，负号=9。原假设下 S~Bin(13,0.5)。</p><p><strong>答案：13</strong></p><h3>05 · 常见错误与考试建议</h3><ul><li>配对符号检验的样本单位是配对，而不是测量总次数。</li></ul><h3>06 · 自我检查</h3><p>完成互动实验和错题循环，直至全部答对。独立完成原创考试风格练习后再看解析。数值选项按 5 位有效数字显示。</p><h3>07 · 延伸阅读</h3><p>参阅本页顶部对应的教材章节。本讲义为原创辅助材料，不是教材原文或官方真题。</p>"
  },
  "quiz": [
    {
      "id": "c11-t04-q01",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "Zero differences count as negative.",
          "zh": "零差计为负号。"
        },
        {
          "en": "The unit of analysis is a matched pair.",
          "zh": "分析单位为一对配对观测。"
        },
        {
          "en": "The sign test uses squared differences.",
          "zh": "符号检验使用差值平方。"
        },
        {
          "en": "The sample size is twice the number of pairs.",
          "zh": "样本量为配对数的两倍。"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The unit of analysis is a matched pair. For paired observations, calculate a difference for each pair. Drop zero differences, count positive differences and use the binomial model under equal sign probabilities.",
        "zh": "分析单位为一对配对观测。配对观测先计算每一对差值，剔除零差，统计正差个数；在正负等概率的原假设下使用二项模型。"
      }
    },
    {
      "id": "c11-t04-q02",
      "question": {
        "en": "Paired differences (after−before): -13, 3, 10, 7, -1, -2, -5, 14, -12, -9, 6, -11, -8, 0, 4. Test zero median difference. Find the positive sign count.",
        "zh": "配对差值（后−前）：-13, 3, 10, 7, -1, -2, -5, 14, -12, -9, 6, -11, -8, 0, 4。检验差值中位数为 0。 求正号个数。"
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
          "en": "8",
          "zh": "8"
        },
        {
          "en": "7",
          "zh": "7"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Discard zero differences: n=14; positive signs=6; negative signs=8. Under equal sign probabilities S~Bin(14,0.5).",
        "zh": "剔除零差：n=14；正号=6，负号=8。原假设下 S~Bin(14,0.5)。"
      }
    },
    {
      "id": "c11-t04-q03",
      "question": {
        "en": "Paired differences (after−before): -7, 2, 3, 0, -4, 9, -1, -11, 6, 10, 8, 5. Test zero median difference. Find the exact two-sided sign-test p-value.",
        "zh": "配对差值（后−前）：-7, 2, 3, 0, -4, 9, -1, -11, 6, 10, 8, 5。检验差值中位数为 0。 求精确双侧符号检验 p 值。"
      },
      "options": [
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
        },
        {
          "en": "0.69772",
          "zh": "0.69772"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Discard zero differences: n=11; positive signs=7; negative signs=4. Under equal sign probabilities S~Bin(11,0.5). p=min(1,2P(S≤4))=0.54883.",
        "zh": "剔除零差：n=11；正号=7，负号=4。原假设下 S~Bin(11,0.5)。 p=min(1,2P(S≤4))=0.54883。"
      }
    },
    {
      "id": "c11-t04-q04",
      "question": {
        "en": "Paired differences (after−before): -13, -5, 14, -1, -7, 8, -2, -6, 9, -11, -12, 3, 10, -4, 0. Test zero median difference. Find the effective sample size.",
        "zh": "配对差值（后−前）：-13, -5, 14, -1, -7, 8, -2, -6, 9, -11, -12, 3, 10, -4, 0。检验差值中位数为 0。 求有效样本容量。"
      },
      "options": [
        {
          "en": "16",
          "zh": "16"
        },
        {
          "en": "18",
          "zh": "18"
        },
        {
          "en": "12",
          "zh": "12"
        },
        {
          "en": "14",
          "zh": "14"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Discard zero differences: n=14; positive signs=5; negative signs=9. Under equal sign probabilities S~Bin(14,0.5).",
        "zh": "剔除零差：n=14；正号=5，负号=9。原假设下 S~Bin(14,0.5)。"
      }
    },
    {
      "id": "c11-t04-q05",
      "question": {
        "en": "Paired differences (after−before): -3, 2, 8, 0, -7, 4, 6, -5, 1. Test zero median difference. Find the positive sign count.",
        "zh": "配对差值（后−前）：-3, 2, 8, 0, -7, 4, 6, -5, 1。检验差值中位数为 0。 求正号个数。"
      },
      "options": [
        {
          "en": "5",
          "zh": "5"
        },
        {
          "en": "7",
          "zh": "7"
        },
        {
          "en": "4",
          "zh": "4"
        },
        {
          "en": "6",
          "zh": "6"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Discard zero differences: n=8; positive signs=5; negative signs=3. Under equal sign probabilities S~Bin(8,0.5).",
        "zh": "剔除零差：n=8；正号=5，负号=3。原假设下 S~Bin(8,0.5)。"
      }
    },
    {
      "id": "c11-t04-q06",
      "question": {
        "en": "Paired differences (after−before): -5, 4, -7, -6, -2, -3, 0, 1. Test zero median difference. Find the exact two-sided sign-test p-value.",
        "zh": "配对差值（后−前）：-5, 4, -7, -6, -2, -3, 0, 1。检验差值中位数为 0。 求精确双侧符号检验 p 值。"
      },
      "options": [
        {
          "en": "0.33984",
          "zh": "0.33984"
        },
        {
          "en": "0.45312",
          "zh": "0.45312"
        },
        {
          "en": "0.22656",
          "zh": "0.22656"
        },
        {
          "en": "0.63359",
          "zh": "0.63359"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Discard zero differences: n=7; positive signs=2; negative signs=5. Under equal sign probabilities S~Bin(7,0.5). p=min(1,2P(S≤2))=0.45312.",
        "zh": "剔除零差：n=7；正号=2，负号=5。原假设下 S~Bin(7,0.5)。 p=min(1,2P(S≤2))=0.45312。"
      }
    },
    {
      "id": "c11-t04-q07",
      "question": {
        "en": "Paired differences (after−before): -11, 7, -3, -12, 6, -8, 0, -2, 5, -4, -9, 1, 14, -13, 10. Test zero median difference. Find the effective sample size.",
        "zh": "配对差值（后−前）：-11, 7, -3, -12, 6, -8, 0, -2, 5, -4, -9, 1, 14, -13, 10。检验差值中位数为 0。 求有效样本容量。"
      },
      "options": [
        {
          "en": "14",
          "zh": "14"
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
          "en": "12",
          "zh": "12"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Discard zero differences: n=14; positive signs=6; negative signs=8. Under equal sign probabilities S~Bin(14,0.5).",
        "zh": "剔除零差：n=14；正号=6，负号=8。原假设下 S~Bin(14,0.5)。"
      }
    },
    {
      "id": "c11-t04-q08",
      "question": {
        "en": "Paired differences (after−before): 13, 1, -10, -12, 5, 2, 0, 7, 11, -9, -4, -8, 3, 6. Test zero median difference. Find the positive sign count.",
        "zh": "配对差值（后−前）：13, 1, -10, -12, 5, 2, 0, 7, 11, -9, -4, -8, 3, 6。检验差值中位数为 0。 求正号个数。"
      },
      "options": [
        {
          "en": "8",
          "zh": "8"
        },
        {
          "en": "10",
          "zh": "10"
        },
        {
          "en": "9",
          "zh": "9"
        },
        {
          "en": "7",
          "zh": "7"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Discard zero differences: n=13; positive signs=8; negative signs=5. Under equal sign probabilities S~Bin(13,0.5).",
        "zh": "剔除零差：n=13；正号=8，负号=5。原假设下 S~Bin(13,0.5)。"
      }
    },
    {
      "id": "c11-t04-q09",
      "question": {
        "en": "Paired differences (after−before): 4, -3, 5, -6, 2, 7, 0, -1. Test zero median difference. Find the exact two-sided sign-test p-value.",
        "zh": "配对差值（后−前）：4, -3, 5, -6, 2, 7, 0, -1。检验差值中位数为 0。 求精确双侧符号检验 p 值。"
      },
      "options": [
        {
          "en": "3",
          "zh": "3"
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
          "en": "1",
          "zh": "1"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Discard zero differences: n=7; positive signs=4; negative signs=3. Under equal sign probabilities S~Bin(7,0.5). p=min(1,2P(S≤3))=1.",
        "zh": "剔除零差：n=7；正号=4，负号=3。原假设下 S~Bin(7,0.5)。 p=min(1,2P(S≤3))=1。"
      }
    },
    {
      "id": "c11-t04-q10",
      "question": {
        "en": "Paired differences (after−before): 11, 2, 8, 3, -6, 5, -4, -9, -10, 0, 12, -1, -7. Test zero median difference. Find the effective sample size.",
        "zh": "配对差值（后−前）：11, 2, 8, 3, -6, 5, -4, -9, -10, 0, 12, -1, -7。检验差值中位数为 0。 求有效样本容量。"
      },
      "options": [
        {
          "en": "16",
          "zh": "16"
        },
        {
          "en": "12",
          "zh": "12"
        },
        {
          "en": "14",
          "zh": "14"
        },
        {
          "en": "10",
          "zh": "10"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Discard zero differences: n=12; positive signs=6; negative signs=6. Under equal sign probabilities S~Bin(12,0.5).",
        "zh": "剔除零差：n=12；正号=6，负号=6。原假设下 S~Bin(12,0.5)。"
      }
    },
    {
      "id": "c11-t04-q11",
      "question": {
        "en": "Paired differences (after−before): -1, -4, 2, 5, -3, 9, -7, 0, -8, -6. Test zero median difference. Find the positive sign count.",
        "zh": "配对差值（后−前）：-1, -4, 2, 5, -3, 9, -7, 0, -8, -6。检验差值中位数为 0。 求正号个数。"
      },
      "options": [
        {
          "en": "3",
          "zh": "3"
        },
        {
          "en": "4",
          "zh": "4"
        },
        {
          "en": "2",
          "zh": "2"
        },
        {
          "en": "5",
          "zh": "5"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Discard zero differences: n=9; positive signs=3; negative signs=6. Under equal sign probabilities S~Bin(9,0.5).",
        "zh": "剔除零差：n=9；正号=3，负号=6。原假设下 S~Bin(9,0.5)。"
      }
    },
    {
      "id": "c11-t04-q12",
      "question": {
        "en": "Paired differences (after−before): -9, 1, 5, 6, 2, -4, 3, 8, 0, 7. Test zero median difference. Find the exact two-sided sign-test p-value.",
        "zh": "配对差值（后−前）：-9, 1, 5, 6, 2, -4, 3, 8, 0, 7。检验差值中位数为 0。 求精确双侧符号检验 p 值。"
      },
      "options": [
        {
          "en": "0.13477",
          "zh": "0.13477"
        },
        {
          "en": "0.089845",
          "zh": "0.089845"
        },
        {
          "en": "0.45039",
          "zh": "0.45039"
        },
        {
          "en": "0.17969",
          "zh": "0.17969"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Discard zero differences: n=9; positive signs=7; negative signs=2. Under equal sign probabilities S~Bin(9,0.5). p=min(1,2P(S≤2))=0.17969.",
        "zh": "剔除零差：n=9；正号=7，负号=2。原假设下 S~Bin(9,0.5)。 p=min(1,2P(S≤2))=0.17969。"
      }
    },
    {
      "id": "c11-t04-q13",
      "question": {
        "en": "Paired differences (after−before): -6, -1, 5, -2, -3, -4, 0, -10, -9, -7, 8. Test zero median difference. Find the effective sample size.",
        "zh": "配对差值（后−前）：-6, -1, 5, -2, -3, -4, 0, -10, -9, -7, 8。检验差值中位数为 0。 求有效样本容量。"
      },
      "options": [
        {
          "en": "12",
          "zh": "12"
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
          "en": "14",
          "zh": "14"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Discard zero differences: n=10; positive signs=2; negative signs=8. Under equal sign probabilities S~Bin(10,0.5).",
        "zh": "剔除零差：n=10；正号=2，负号=8。原假设下 S~Bin(10,0.5)。"
      }
    },
    {
      "id": "c11-t04-q14",
      "question": {
        "en": "Paired differences (after−before): 2, -6, -4, 0, -7, 3, -9, 5, -8, -1. Test zero median difference. Find the positive sign count.",
        "zh": "配对差值（后−前）：2, -6, -4, 0, -7, 3, -9, 5, -8, -1。检验差值中位数为 0。 求正号个数。"
      },
      "options": [
        {
          "en": "5",
          "zh": "5"
        },
        {
          "en": "2",
          "zh": "2"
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
      "correct": 2,
      "explanation": {
        "en": "Discard zero differences: n=9; positive signs=3; negative signs=6. Under equal sign probabilities S~Bin(9,0.5).",
        "zh": "剔除零差：n=9；正号=3，负号=6。原假设下 S~Bin(9,0.5)。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Paired-sample sign test",
        "zh": "1. 配对样本符号检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-t04-P1 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-t04-P1 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Paired differences (after−before): -7, -6, 4, 0, 9, -5, 3, -8, 1, 2. Test zero median difference. Find the positive sign count.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>配对差值（后−前）：-7, -6, 4, 0, 9, -5, 3, -8, 1, 2。检验差值中位数为 0。 求正号个数。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(D_i=X_i-Y_i,\\quad S=\\#\\{D_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,0.5)\\) [1]</p><p><b>(b)</b> Discard zero differences: n=9; positive signs=5; negative signs=4. Under equal sign probabilities S~Bin(9,0.5). <strong>5</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(D_i=X_i-Y_i,\\quad S=\\#\\{D_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,0.5)\\) [1]</p><p><b>(b)</b> 剔除零差：n=9；正号=5，负号=4。原假设下 S~Bin(9,0.5)。 <strong>5</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "2. Paired-sample sign test",
        "zh": "2. 配对样本符号检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-t04-P2 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-t04-P2 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Paired differences (after−before): 1, -12, 3, 8, 2, 0, -6, -10, -5, 11, -7, -9, -4. Test zero median difference. Find the exact two-sided sign-test p-value.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>配对差值（后−前）：1, -12, 3, 8, 2, 0, -6, -10, -5, 11, -7, -9, -4。检验差值中位数为 0。 求精确双侧符号检验 p 值。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(D_i=X_i-Y_i,\\quad S=\\#\\{D_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,0.5)\\) [1]</p><p><b>(b)</b> Discard zero differences: n=12; positive signs=5; negative signs=7. Under equal sign probabilities S~Bin(12,0.5). p=min(1,2P(S≤5))=0.77441. <strong>0.77441</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(D_i=X_i-Y_i,\\quad S=\\#\\{D_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,0.5)\\) [1]</p><p><b>(b)</b> 剔除零差：n=12；正号=5，负号=7。原假设下 S~Bin(12,0.5)。 p=min(1,2P(S≤5))=0.77441。 <strong>0.77441</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "3. Paired-sample sign test",
        "zh": "3. 配对样本符号检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-t04-P3 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-t04-P3 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Paired differences (after−before): -4, 2, -13, 11, -12, 10, 0, 9, -6, -3, -5, 8, 1, -7. Test zero median difference. Find the effective sample size.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>配对差值（后−前）：-4, 2, -13, 11, -12, 10, 0, 9, -6, -3, -5, 8, 1, -7。检验差值中位数为 0。 求有效样本容量。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(D_i=X_i-Y_i,\\quad S=\\#\\{D_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,0.5)\\) [1]</p><p><b>(b)</b> Discard zero differences: n=13; positive signs=6; negative signs=7. Under equal sign probabilities S~Bin(13,0.5). <strong>13</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(D_i=X_i-Y_i,\\quad S=\\#\\{D_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,0.5)\\) [1]</p><p><b>(b)</b> 剔除零差：n=13；正号=6，负号=7。原假设下 S~Bin(13,0.5)。 <strong>13</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "4. Paired-sample sign test",
        "zh": "4. 配对样本符号检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-t04-P4 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-t04-P4 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Paired differences (after−before): 0, 4, -3, -6, 5, -2, 1, 7. Test zero median difference. Find the positive sign count.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>配对差值（后−前）：0, 4, -3, -6, 5, -2, 1, 7。检验差值中位数为 0。 求正号个数。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(D_i=X_i-Y_i,\\quad S=\\#\\{D_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,0.5)\\) [1]</p><p><b>(b)</b> Discard zero differences: n=7; positive signs=4; negative signs=3. Under equal sign probabilities S~Bin(7,0.5). <strong>4</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(D_i=X_i-Y_i,\\quad S=\\#\\{D_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,0.5)\\) [1]</p><p><b>(b)</b> 剔除零差：n=7；正号=4，负号=3。原假设下 S~Bin(7,0.5)。 <strong>4</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "5. Paired-sample sign test",
        "zh": "5. 配对样本符号检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-t04-P5 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-t04-P5 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Paired differences (after−before): 6, 0, 7, -8, 4, -5, -1, 9, -3, -2. Test zero median difference. Find the exact two-sided sign-test p-value.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>配对差值（后−前）：6, 0, 7, -8, 4, -5, -1, 9, -3, -2。检验差值中位数为 0。 求精确双侧符号检验 p 值。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(D_i=X_i-Y_i,\\quad S=\\#\\{D_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,0.5)\\) [1]</p><p><b>(b)</b> Discard zero differences: n=9; positive signs=4; negative signs=5. Under equal sign probabilities S~Bin(9,0.5). p=min(1,2P(S≤4))=1. <strong>1</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(D_i=X_i-Y_i,\\quad S=\\#\\{D_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,0.5)\\) [1]</p><p><b>(b)</b> 剔除零差：n=9；正号=4，负号=5。原假设下 S~Bin(9,0.5)。 p=min(1,2P(S≤4))=1。 <strong>1</strong> [3]</p>"
      }
    }
  ],
  "references": []
};
