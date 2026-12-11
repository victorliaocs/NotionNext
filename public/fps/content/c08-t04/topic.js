window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c08-t04"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/d81af2bc5001834830736690314/5Td5ugmIdw0A.mp4",
      "description": {
        "en": "Temporary video from S1 (c08-t02), NOT the current Further Statistics lesson. Replace the src in this topic.js.",
        "zh": "临时借用 S1（c08-t02）视频，并非本节 Further Statistics 教学内容。请替换本 topic.js 的 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Finding the probability density function and cumulative distribution function of Y = g(X) · Explore 1",
        "zh": "求 Y = g(X) 的概率密度与累积分布函数 · 方法探究 1"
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
        "en": "Finding the probability density function and cumulative distribution function of Y = g(X) · Explore 2",
        "zh": "求 Y = g(X) 的概率密度与累积分布函数 · 方法探究 2"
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
    "en": "<h2>Finding the probability density function and cumulative distribution function of Y = g(X)</h2><h3>01 · Learning objectives</h3><p>Understand the definitions, select a valid method, calculate accurately, and interpret results in context.</p><h3>02 · Core concepts</h3><h4>8.4 Finding the probability density function and cumulative distribution function of Y = g(X)</h4><p>For a monotone transformation first find the support of Y, express F_Y(y) as an event involving X, and differentiate. For a decreasing transformation reverse the inequality; for a non-monotone map combine all inverse branches.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>8.4</b> \\(F_Y(y)=P(g(X)\\le y),\\quad f_Y(y)=f_X(g^{-1}(y))\\left|\\frac{d}{dy}g^{-1}(y)\\right|\\) (monotone / 单调)</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>X is uniform on [0,7], Y=X^3. Find F_Y(64).</p><p>P(Y≤64)=P(X≤4)=4/7=0.57143.</p><p><strong>Answer: 0.57143</strong></p><h4>Example 2</h4><p>X is uniform on [0,4], Y=X^3. Find f_Y(27).</p><p>F_Y(y)=y^(1/3)/4. Differentiate and evaluate: 1/(4·3·3^2)=0.0092593.</p><p><strong>Answer: 0.0092593</strong></p><h4>Example 3</h4><p>X is uniform on [0,7], Y=X^2. Find the upper endpoint of Y.</p><p>The transformation is increasing: max Y=7^2=49.</p><p><strong>Answer: 49</strong></p><h3>05 · Common errors and exam advice</h3><ul><li>The Jacobian uses the derivative of the inverse, with absolute value.</li></ul><h3>06 · Check your understanding</h3><p>Complete the labs, then the mastery quiz; reattempt every wrong answer until mastery. Attempt the original exam-style practice without opening the solutions. Numerical options are rounded to 5 significant figures.</p><h3>07 · Further reading</h3><p>Refer to the textbook section listed at the top of this page. This is original supplementary material, not the textbook or official past papers.</p>",
    "zh": "<h2>求 Y = g(X) 的概率密度与累积分布函数</h2><h3>01 · 学习目标</h3><p>理解定义、选择适用方法、准确计算并结合情境解释结论。</p><h3>02 · 核心知识</h3><h4>8.4 求 Y = g(X) 的概率密度与累积分布函数</h4><p>单调变换先确定 Y 的支撑集，再把 F_Y(y) 转化成关于 X 的事件，最后求导。递减变换需反转不等号；非单调变换需合并各逆分支。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>8.4</b> \\(F_Y(y)=P(g(X)\\le y),\\quad f_Y(y)=f_X(g^{-1}(y))\\left|\\frac{d}{dy}g^{-1}(y)\\right|\\) (monotone / 单调)</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>X 在 [0,7] 上均匀分布，Y=X^3。 求 F_Y(64)。</p><p>P(Y≤64)=P(X≤4)=4/7=0.57143。</p><p><strong>答案：0.57143</strong></p><h4>例题 2</h4><p>X 在 [0,4] 上均匀分布，Y=X^3。 求 f_Y(27)。</p><p>F_Y(y)=y^(1/3)/4，求导后代入得 1/(4·3·3^2)=0.0092593。</p><p><strong>答案：0.0092593</strong></p><h4>例题 3</h4><p>X 在 [0,7] 上均匀分布，Y=X^2。 求 Y 的上端点。</p><p>变换单调递增，最大值为 7^2=49。</p><p><strong>答案：49</strong></p><h3>05 · 常见错误与考试建议</h3><ul><li>雅可比因子是逆函数导数的绝对值。</li></ul><h3>06 · 自我检查</h3><p>完成互动实验和错题循环，直至全部答对。独立完成原创考试风格练习后再看解析。数值选项按 5 位有效数字显示。</p><h3>07 · 延伸阅读</h3><p>参阅本页顶部对应的教材章节。本讲义为原创辅助材料，不是教材原文或官方真题。</p>"
  },
  "quiz": [
    {
      "id": "c08-t04-q01",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "For a decreasing transformation, the inequality reverses.",
          "zh": "递减变换会反转不等号。"
        },
        {
          "en": "Y always has the same support as X.",
          "zh": "Y 与 X 总有相同支撑集。"
        },
        {
          "en": "The Jacobian can be negative.",
          "zh": "雅可比因子可以为负。"
        },
        {
          "en": "F_Y(y)=f_X(y) always.",
          "zh": "总有 F_Y(y)=f_X(y)。"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "For a decreasing transformation, the inequality reverses. For a monotone transformation first find the support of Y, express F_Y(y) as an event involving X, and differentiate. For a decreasing transformation reverse the inequality; for a non-monotone map combine all inverse branches.",
        "zh": "递减变换会反转不等号。单调变换先确定 Y 的支撑集，再把 F_Y(y) 转化成关于 X 的事件，最后求导。递减变换需反转不等号；非单调变换需合并各逆分支。"
      }
    },
    {
      "id": "c08-t04-q02",
      "question": {
        "en": "X is uniform on [0,3], Y=X^3. Find F_Y(1).",
        "zh": "X 在 [0,3] 上均匀分布，Y=X^3。 求 F_Y(1)。"
      },
      "options": [
        {
          "en": "0.25",
          "zh": "0.25"
        },
        {
          "en": "0.16667",
          "zh": "0.16667"
        },
        {
          "en": "0.55333",
          "zh": "0.55333"
        },
        {
          "en": "0.33333",
          "zh": "0.33333"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "P(Y≤1)=P(X≤1)=1/3=0.33333.",
        "zh": "P(Y≤1)=P(X≤1)=1/3=0.33333。"
      }
    },
    {
      "id": "c08-t04-q03",
      "question": {
        "en": "X is uniform on [0,7], Y=X^2. Find f_Y(1).",
        "zh": "X 在 [0,7] 上均匀分布，Y=X^2。 求 f_Y(1)。"
      },
      "options": [
        {
          "en": "0.37786",
          "zh": "0.37786"
        },
        {
          "en": "0.035715",
          "zh": "0.035715"
        },
        {
          "en": "0.053572",
          "zh": "0.053572"
        },
        {
          "en": "0.071429",
          "zh": "0.071429"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "F_Y(y)=y^(1/2)/7. Differentiate and evaluate: 1/(7·2·1^1)=0.071429.",
        "zh": "F_Y(y)=y^(1/2)/7，求导后代入得 1/(7·2·1^1)=0.071429。"
      }
    },
    {
      "id": "c08-t04-q04",
      "question": {
        "en": "X is uniform on [0,2], Y=X^4. Find the upper endpoint of Y.",
        "zh": "X 在 [0,2] 上均匀分布，Y=X^4。 求 Y 的上端点。"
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
          "en": "20",
          "zh": "20"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The transformation is increasing: max Y=2^4=16.",
        "zh": "变换单调递增，最大值为 2^4=16。"
      }
    },
    {
      "id": "c08-t04-q05",
      "question": {
        "en": "X is uniform on [0,9], Y=X^2. Find F_Y(4).",
        "zh": "X 在 [0,9] 上均匀分布，Y=X^2。 求 F_Y(4)。"
      },
      "options": [
        {
          "en": "0.47889",
          "zh": "0.47889"
        },
        {
          "en": "0.22222",
          "zh": "0.22222"
        },
        {
          "en": "0.11111",
          "zh": "0.11111"
        },
        {
          "en": "0.16667",
          "zh": "0.16667"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "P(Y≤4)=P(X≤2)=2/9=0.22222.",
        "zh": "P(Y≤4)=P(X≤2)=2/9=0.22222。"
      }
    },
    {
      "id": "c08-t04-q06",
      "question": {
        "en": "X is uniform on [0,7], Y=X^3. Find f_Y(1).",
        "zh": "X 在 [0,7] 上均匀分布，Y=X^3。 求 f_Y(1)。"
      },
      "options": [
        {
          "en": "0.02381",
          "zh": "0.02381"
        },
        {
          "en": "0.3619",
          "zh": "0.3619"
        },
        {
          "en": "0.035714",
          "zh": "0.035714"
        },
        {
          "en": "0.047619",
          "zh": "0.047619"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "F_Y(y)=y^(1/3)/7. Differentiate and evaluate: 1/(7·3·1^2)=0.047619.",
        "zh": "F_Y(y)=y^(1/3)/7，求导后代入得 1/(7·3·1^2)=0.047619。"
      }
    },
    {
      "id": "c08-t04-q07",
      "question": {
        "en": "X is uniform on [0,2], Y=X^3. Find the upper endpoint of Y.",
        "zh": "X 在 [0,2] 上均匀分布，Y=X^3。 求 Y 的上端点。"
      },
      "options": [
        {
          "en": "9",
          "zh": "9"
        },
        {
          "en": "10",
          "zh": "10"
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
      "correct": 3,
      "explanation": {
        "en": "The transformation is increasing: max Y=2^3=8.",
        "zh": "变换单调递增，最大值为 2^3=8。"
      }
    },
    {
      "id": "c08-t04-q08",
      "question": {
        "en": "X is uniform on [0,6], Y=X^4. Find F_Y(16).",
        "zh": "X 在 [0,6] 上均匀分布，Y=X^4。 求 F_Y(16)。"
      },
      "options": [
        {
          "en": "0.55333",
          "zh": "0.55333"
        },
        {
          "en": "0.33333",
          "zh": "0.33333"
        },
        {
          "en": "0.25",
          "zh": "0.25"
        },
        {
          "en": "0.16667",
          "zh": "0.16667"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "P(Y≤16)=P(X≤2)=2/6=0.33333.",
        "zh": "P(Y≤16)=P(X≤2)=2/6=0.33333。"
      }
    },
    {
      "id": "c08-t04-q09",
      "question": {
        "en": "X is uniform on [0,4], Y=X^4. Find f_Y(1).",
        "zh": "X 在 [0,4] 上均匀分布，Y=X^4。 求 f_Y(1)。"
      },
      "options": [
        {
          "en": "0.046875",
          "zh": "0.046875"
        },
        {
          "en": "0.37188",
          "zh": "0.37188"
        },
        {
          "en": "0.0625",
          "zh": "0.0625"
        },
        {
          "en": "0.03125",
          "zh": "0.03125"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "F_Y(y)=y^(1/4)/4. Differentiate and evaluate: 1/(4·4·1^3)=0.0625.",
        "zh": "F_Y(y)=y^(1/4)/4，求导后代入得 1/(4·4·1^3)=0.0625。"
      }
    },
    {
      "id": "c08-t04-q10",
      "question": {
        "en": "X is uniform on [0,6], Y=X^4. Find the upper endpoint of Y.",
        "zh": "X 在 [0,6] 上均匀分布，Y=X^4。 求 Y 的上端点。"
      },
      "options": [
        {
          "en": "1296",
          "zh": "1296"
        },
        {
          "en": "1490",
          "zh": "1490"
        },
        {
          "en": "1684",
          "zh": "1684"
        },
        {
          "en": "1102",
          "zh": "1102"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "The transformation is increasing: max Y=6^4=1296.",
        "zh": "变换单调递增，最大值为 6^4=1296。"
      }
    },
    {
      "id": "c08-t04-q11",
      "question": {
        "en": "X is uniform on [0,5], Y=X^4. Find F_Y(1).",
        "zh": "X 在 [0,5] 上均匀分布，Y=X^4。 求 F_Y(1)。"
      },
      "options": [
        {
          "en": "0.2",
          "zh": "0.2"
        },
        {
          "en": "0.1",
          "zh": "0.1"
        },
        {
          "en": "0.464",
          "zh": "0.464"
        },
        {
          "en": "0.15",
          "zh": "0.15"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "P(Y≤1)=P(X≤1)=1/5=0.2.",
        "zh": "P(Y≤1)=P(X≤1)=1/5=0.2。"
      }
    },
    {
      "id": "c08-t04-q12",
      "question": {
        "en": "X is uniform on [0,3], Y=X^4. Find f_Y(16).",
        "zh": "X 在 [0,3] 上均匀分布，Y=X^4。 求 f_Y(16)。"
      },
      "options": [
        {
          "en": "0.0078128",
          "zh": "0.0078128"
        },
        {
          "en": "0.0052085",
          "zh": "0.0052085"
        },
        {
          "en": "0.010417",
          "zh": "0.010417"
        },
        {
          "en": "0.33698",
          "zh": "0.33698"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "F_Y(y)=y^(1/4)/3. Differentiate and evaluate: 1/(3·4·2^3)=0.010417.",
        "zh": "F_Y(y)=y^(1/4)/3，求导后代入得 1/(3·4·2^3)=0.010417。"
      }
    },
    {
      "id": "c08-t04-q13",
      "question": {
        "en": "X is uniform on [0,2], Y=X^2. Find the upper endpoint of Y.",
        "zh": "X 在 [0,2] 上均匀分布，Y=X^2。 求 Y 的上端点。"
      },
      "options": [
        {
          "en": "5",
          "zh": "5"
        },
        {
          "en": "3",
          "zh": "3"
        },
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "4",
          "zh": "4"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The transformation is increasing: max Y=2^2=4.",
        "zh": "变换单调递增，最大值为 2^2=4。"
      }
    },
    {
      "id": "c08-t04-q14",
      "question": {
        "en": "X is uniform on [0,9], Y=X^3. Find F_Y(1).",
        "zh": "X 在 [0,9] 上均匀分布，Y=X^3。 求 F_Y(1)。"
      },
      "options": [
        {
          "en": "0.055555",
          "zh": "0.055555"
        },
        {
          "en": "0.40444",
          "zh": "0.40444"
        },
        {
          "en": "0.11111",
          "zh": "0.11111"
        },
        {
          "en": "0.083333",
          "zh": "0.083333"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "P(Y≤1)=P(X≤1)=1/9=0.11111.",
        "zh": "P(Y≤1)=P(X≤1)=1/9=0.11111。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Finding the probability density function and cumulative distribution function of Y = g(X)",
        "zh": "1. 求 Y = g(X) 的概率密度与累积分布函数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-t04-P1 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c08-t04-P1 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>X is uniform on [0,6], Y=X^3. Find F_Y(27).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>X 在 [0,6] 上均匀分布，Y=X^3。 求 F_Y(27)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(F_Y(y)=P(g(X)\\le y),\\quad f_Y(y)=f_X(g^{-1}(y))\\left|\\frac{d}{dy}g^{-1}(y)\\right|\\) (monotone / 单调) [1]</p><p><b>(b)</b> P(Y≤27)=P(X≤3)=3/6=0.5. <strong>0.5</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(F_Y(y)=P(g(X)\\le y),\\quad f_Y(y)=f_X(g^{-1}(y))\\left|\\frac{d}{dy}g^{-1}(y)\\right|\\) (monotone / 单调) [1]</p><p><b>(b)</b> P(Y≤27)=P(X≤3)=3/6=0.5。 <strong>0.5</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "2. Finding the probability density function and cumulative distribution function of Y = g(X)",
        "zh": "2. 求 Y = g(X) 的概率密度与累积分布函数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-t04-P2 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c08-t04-P2 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>X is uniform on [0,6], Y=X^4. Find f_Y(16).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>X 在 [0,6] 上均匀分布，Y=X^4。 求 f_Y(16)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(F_Y(y)=P(g(X)\\le y),\\quad f_Y(y)=f_X(g^{-1}(y))\\left|\\frac{d}{dy}g^{-1}(y)\\right|\\) (monotone / 单调) [1]</p><p><b>(b)</b> F_Y(y)=y^(1/4)/6. Differentiate and evaluate: 1/(6·4·2^3)=0.0052083. <strong>0.0052083</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(F_Y(y)=P(g(X)\\le y),\\quad f_Y(y)=f_X(g^{-1}(y))\\left|\\frac{d}{dy}g^{-1}(y)\\right|\\) (monotone / 单调) [1]</p><p><b>(b)</b> F_Y(y)=y^(1/4)/6，求导后代入得 1/(6·4·2^3)=0.0052083。 <strong>0.0052083</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "3. Finding the probability density function and cumulative distribution function of Y = g(X)",
        "zh": "3. 求 Y = g(X) 的概率密度与累积分布函数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-t04-P3 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c08-t04-P3 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>X is uniform on [0,4], Y=X^3. Find the upper endpoint of Y.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>X 在 [0,4] 上均匀分布，Y=X^3。 求 Y 的上端点。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(F_Y(y)=P(g(X)\\le y),\\quad f_Y(y)=f_X(g^{-1}(y))\\left|\\frac{d}{dy}g^{-1}(y)\\right|\\) (monotone / 单调) [1]</p><p><b>(b)</b> The transformation is increasing: max Y=4^3=64. <strong>64</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(F_Y(y)=P(g(X)\\le y),\\quad f_Y(y)=f_X(g^{-1}(y))\\left|\\frac{d}{dy}g^{-1}(y)\\right|\\) (monotone / 单调) [1]</p><p><b>(b)</b> 变换单调递增，最大值为 4^3=64。 <strong>64</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "4. Finding the probability density function and cumulative distribution function of Y = g(X)",
        "zh": "4. 求 Y = g(X) 的概率密度与累积分布函数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-t04-P4 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c08-t04-P4 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>X is uniform on [0,8], Y=X^2. Find F_Y(4).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>X 在 [0,8] 上均匀分布，Y=X^2。 求 F_Y(4)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(F_Y(y)=P(g(X)\\le y),\\quad f_Y(y)=f_X(g^{-1}(y))\\left|\\frac{d}{dy}g^{-1}(y)\\right|\\) (monotone / 单调) [1]</p><p><b>(b)</b> P(Y≤4)=P(X≤2)=2/8=0.25. <strong>0.25</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(F_Y(y)=P(g(X)\\le y),\\quad f_Y(y)=f_X(g^{-1}(y))\\left|\\frac{d}{dy}g^{-1}(y)\\right|\\) (monotone / 单调) [1]</p><p><b>(b)</b> P(Y≤4)=P(X≤2)=2/8=0.25。 <strong>0.25</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "5. Finding the probability density function and cumulative distribution function of Y = g(X)",
        "zh": "5. 求 Y = g(X) 的概率密度与累积分布函数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-t04-P5 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c08-t04-P5 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>X is uniform on [0,5], Y=X^2. Find f_Y(1).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>X 在 [0,5] 上均匀分布，Y=X^2。 求 f_Y(1)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(F_Y(y)=P(g(X)\\le y),\\quad f_Y(y)=f_X(g^{-1}(y))\\left|\\frac{d}{dy}g^{-1}(y)\\right|\\) (monotone / 单调) [1]</p><p><b>(b)</b> F_Y(y)=y^(1/2)/5. Differentiate and evaluate: 1/(5·2·1^1)=0.1. <strong>0.1</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(F_Y(y)=P(g(X)\\le y),\\quad f_Y(y)=f_X(g^{-1}(y))\\left|\\frac{d}{dy}g^{-1}(y)\\right|\\) (monotone / 单调) [1]</p><p><b>(b)</b> F_Y(y)=y^(1/2)/5，求导后代入得 1/(5·2·1^1)=0.1。 <strong>0.1</strong> [3]</p>"
      }
    }
  ],
  "references": []
};
