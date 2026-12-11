window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c08-t01"] = {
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
        "en": "The probability density function · Explore 1",
        "zh": "概率密度函数 · 方法探究 1"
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
        "en": "The probability density function · Explore 2",
        "zh": "概率密度函数 · 方法探究 2"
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
    "en": "<h2>The probability density function</h2><h3>01 · Learning objectives</h3><p>Understand the definitions, select a valid method, calculate accurately, and interpret results in context.</p><h3>02 · Core concepts</h3><h4>8.1 The probability density function</h4><p>A density is non-negative and integrates to one over its support. Probability is area, not the height of the curve. A continuous variable has zero probability at any individual point.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>8.1</b> \\(f(x)\\ge0,\\quad \\int_{-\\infty}^{\\infty} f(x)\\,dx=1,\\quad P(a<X<b)=\\int_a^b f(x)\\,dx\\)</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>f(x)=kx^1 on 0≤x≤4, zero elsewhere. Find P(1&lt;X&lt;2).</p><p>k=0.125. Integrate: (2^2−1^2)/4^2=0.1875.</p><p><strong>Answer: 0.1875</strong></p><h4>Example 2</h4><p>f(x)=kx^1 on 0≤x≤2, zero elsewhere. Find P(X&gt;1).</p><p>Normalise, then subtract the left area: 1−(1/2)^2=0.75.</p><p><strong>Answer: 0.75</strong></p><h4>Example 3</h4><p>f(x)=kx^2 on 0≤x≤5, zero elsewhere. Find k.</p><p>Integral = k·5^3/3=1, so k=0.024.</p><p><strong>Answer: 0.024</strong></p><h3>05 · Common errors and exam advice</h3><ul><li>A density can exceed 1; an interval probability cannot. Set the density to zero outside the support.</li></ul><h3>06 · Check your understanding</h3><p>Complete the labs, then the mastery quiz; reattempt every wrong answer until mastery. Attempt the original exam-style practice without opening the solutions. Numerical options are rounded to 5 significant figures.</p><h3>07 · Further reading</h3><p>Refer to the textbook section listed at the top of this page. This is original supplementary material, not the textbook or official past papers.</p>",
    "zh": "<h2>概率密度函数</h2><h3>01 · 学习目标</h3><p>理解定义、选择适用方法、准确计算并结合情境解释结论。</p><h3>02 · 核心知识</h3><h4>8.1 概率密度函数</h4><p>概率密度非负，且在支撑集上的积分为 1。概率是曲线下的面积，而非曲线高度；连续变量在单点的概率为零。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>8.1</b> \\(f(x)\\ge0,\\quad \\int_{-\\infty}^{\\infty} f(x)\\,dx=1,\\quad P(a<X<b)=\\int_a^b f(x)\\,dx\\)</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>在 0≤x≤4 上 f(x)=kx^1，其他位置为 0。 求 P(1&lt;X&lt;2)。</p><p>k=0.125。积分得 (2^2−1^2)/4^2=0.1875。</p><p><strong>答案：0.1875</strong></p><h4>例题 2</h4><p>在 0≤x≤2 上 f(x)=kx^1，其他位置为 0。 求 P(X&gt;1)。</p><p>归一化后用 1 减左侧面积：1−(1/2)^2=0.75。</p><p><strong>答案：0.75</strong></p><h4>例题 3</h4><p>在 0≤x≤5 上 f(x)=kx^2，其他位置为 0。 求 k。</p><p>积分为 k·5^3/3=1，故 k=0.024。</p><p><strong>答案：0.024</strong></p><h3>05 · 常见错误与考试建议</h3><ul><li>密度可以大于 1，但区间概率不能；支撑集外密度为零。</li></ul><h3>06 · 自我检查</h3><p>完成互动实验和错题循环，直至全部答对。独立完成原创考试风格练习后再看解析。数值选项按 5 位有效数字显示。</p><h3>07 · 延伸阅读</h3><p>参阅本页顶部对应的教材章节。本讲义为原创辅助材料，不是教材原文或官方真题。</p>"
  },
  "quiz": [
    {
      "id": "c08-t01-q01",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "A valid PDF may exceed 1.",
          "zh": "合法 PDF 的高度可以超过 1。"
        },
        {
          "en": "Its height is always a probability.",
          "zh": "密度高度总是概率。"
        },
        {
          "en": "It can be negative on an interval.",
          "zh": "密度可在区间内为负。"
        },
        {
          "en": "Its integral over all real numbers is 0.",
          "zh": "在实数域的积分为 0。"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "A valid PDF may exceed 1. A density is non-negative and integrates to one over its support. Probability is area, not the height of the curve. A continuous variable has zero probability at any individual point.",
        "zh": "合法 PDF 的高度可以超过 1。概率密度非负，且在支撑集上的积分为 1。概率是曲线下的面积，而非曲线高度；连续变量在单点的概率为零。"
      }
    },
    {
      "id": "c08-t01-q02",
      "question": {
        "en": "f(x)=kx^2 on 0≤x≤2, zero elsewhere. Find P(1<X<2).",
        "zh": "在 0≤x≤2 上 f(x)=kx^2，其他位置为 0。 求 P(1<X<2)。"
      },
      "options": [
        {
          "en": "0.4375",
          "zh": "0.4375"
        },
        {
          "en": "0.91625",
          "zh": "0.91625"
        },
        {
          "en": "0.65625",
          "zh": "0.65625"
        },
        {
          "en": "0.875",
          "zh": "0.875"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "k=0.375. Integrate: (2^3−1^3)/2^3=0.875.",
        "zh": "k=0.375。积分得 (2^3−1^3)/2^3=0.875。"
      }
    },
    {
      "id": "c08-t01-q03",
      "question": {
        "en": "f(x)=kx^2 on 0≤x≤6, zero elsewhere. Find P(X>4).",
        "zh": "在 0≤x≤6 上 f(x)=kx^2，其他位置为 0。 求 P(X>4)。"
      },
      "options": [
        {
          "en": "0.7037",
          "zh": "0.7037"
        },
        {
          "en": "0.80148",
          "zh": "0.80148"
        },
        {
          "en": "0.35185",
          "zh": "0.35185"
        },
        {
          "en": "0.52777",
          "zh": "0.52777"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Normalise, then subtract the left area: 1−(4/6)^3=0.7037.",
        "zh": "归一化后用 1 减左侧面积：1−(4/6)^3=0.7037。"
      }
    },
    {
      "id": "c08-t01-q04",
      "question": {
        "en": "f(x)=kx^3 on 0≤x≤9, zero elsewhere. Find k.",
        "zh": "在 0≤x≤9 上 f(x)=kx^3，其他位置为 0。 求 k。"
      },
      "options": [
        {
          "en": "0.00030483",
          "zh": "0.00030483"
        },
        {
          "en": "0.00045725",
          "zh": "0.00045725"
        },
        {
          "en": "0.00060966",
          "zh": "0.00060966"
        },
        {
          "en": "0.33041",
          "zh": "0.33041"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Integral = k·9^4/4=1, so k=0.00060966.",
        "zh": "积分为 k·9^4/4=1，故 k=0.00060966。"
      }
    },
    {
      "id": "c08-t01-q05",
      "question": {
        "en": "f(x)=kx^2 on 0≤x≤9, zero elsewhere. Find P(7<X<9).",
        "zh": "在 0≤x≤9 上 f(x)=kx^2，其他位置为 0。 求 P(7<X<9)。"
      },
      "options": [
        {
          "en": "0.26475",
          "zh": "0.26475"
        },
        {
          "en": "0.52949",
          "zh": "0.52949"
        },
        {
          "en": "0.39712",
          "zh": "0.39712"
        },
        {
          "en": "0.68476",
          "zh": "0.68476"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "k=0.0041152. Integrate: (9^3−7^3)/9^3=0.52949.",
        "zh": "k=0.0041152。积分得 (9^3−7^3)/9^3=0.52949。"
      }
    },
    {
      "id": "c08-t01-q06",
      "question": {
        "en": "f(x)=kx^1 on 0≤x≤2, zero elsewhere. Find P(X>1).",
        "zh": "在 0≤x≤2 上 f(x)=kx^1，其他位置为 0。 求 P(X>1)。"
      },
      "options": [
        {
          "en": "0.5625",
          "zh": "0.5625"
        },
        {
          "en": "0.8325",
          "zh": "0.8325"
        },
        {
          "en": "0.375",
          "zh": "0.375"
        },
        {
          "en": "0.75",
          "zh": "0.75"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Normalise, then subtract the left area: 1−(1/2)^2=0.75.",
        "zh": "归一化后用 1 减左侧面积：1−(1/2)^2=0.75。"
      }
    },
    {
      "id": "c08-t01-q07",
      "question": {
        "en": "f(x)=kx^3 on 0≤x≤8, zero elsewhere. Find k.",
        "zh": "在 0≤x≤8 上 f(x)=kx^3，其他位置为 0。 求 k。"
      },
      "options": [
        {
          "en": "0.00073242",
          "zh": "0.00073242"
        },
        {
          "en": "0.00097656",
          "zh": "0.00097656"
        },
        {
          "en": "0.00048828",
          "zh": "0.00048828"
        },
        {
          "en": "0.33065",
          "zh": "0.33065"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Integral = k·8^4/4=1, so k=0.00097656.",
        "zh": "积分为 k·8^4/4=1，故 k=0.00097656。"
      }
    },
    {
      "id": "c08-t01-q08",
      "question": {
        "en": "f(x)=kx^3 on 0≤x≤3, zero elsewhere. Find P(2<X<3).",
        "zh": "在 0≤x≤3 上 f(x)=kx^3，其他位置为 0。 求 P(2<X<3)。"
      },
      "options": [
        {
          "en": "0.80247",
          "zh": "0.80247"
        },
        {
          "en": "0.40124",
          "zh": "0.40124"
        },
        {
          "en": "0.60185",
          "zh": "0.60185"
        },
        {
          "en": "0.86765",
          "zh": "0.86765"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "k=0.049383. Integrate: (3^4−2^4)/3^4=0.80247.",
        "zh": "k=0.049383。积分得 (3^4−2^4)/3^4=0.80247。"
      }
    },
    {
      "id": "c08-t01-q09",
      "question": {
        "en": "f(x)=kx^1 on 0≤x≤8, zero elsewhere. Find P(X>1).",
        "zh": "在 0≤x≤8 上 f(x)=kx^1，其他位置为 0。 求 P(X>1)。"
      },
      "options": [
        {
          "en": "0.98953",
          "zh": "0.98953"
        },
        {
          "en": "0.98438",
          "zh": "0.98438"
        },
        {
          "en": "0.73829",
          "zh": "0.73829"
        },
        {
          "en": "0.49219",
          "zh": "0.49219"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Normalise, then subtract the left area: 1−(1/8)^2=0.98438.",
        "zh": "归一化后用 1 减左侧面积：1−(1/8)^2=0.98438。"
      }
    },
    {
      "id": "c08-t01-q10",
      "question": {
        "en": "f(x)=kx^2 on 0≤x≤2, zero elsewhere. Find k.",
        "zh": "在 0≤x≤2 上 f(x)=kx^2，其他位置为 0。 求 k。"
      },
      "options": [
        {
          "en": "0.1875",
          "zh": "0.1875"
        },
        {
          "en": "0.28125",
          "zh": "0.28125"
        },
        {
          "en": "0.375",
          "zh": "0.375"
        },
        {
          "en": "0.58125",
          "zh": "0.58125"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Integral = k·2^3/3=1, so k=0.375.",
        "zh": "积分为 k·2^3/3=1，故 k=0.375。"
      }
    },
    {
      "id": "c08-t01-q11",
      "question": {
        "en": "f(x)=kx^3 on 0≤x≤7, zero elsewhere. Find P(6<X<7).",
        "zh": "在 0≤x≤7 上 f(x)=kx^3，其他位置为 0。 求 P(6<X<7)。"
      },
      "options": [
        {
          "en": "0.23011",
          "zh": "0.23011"
        },
        {
          "en": "0.46022",
          "zh": "0.46022"
        },
        {
          "en": "0.34516",
          "zh": "0.34516"
        },
        {
          "en": "0.63835",
          "zh": "0.63835"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "k=0.001666. Integrate: (7^4−6^4)/7^4=0.46022.",
        "zh": "k=0.001666。积分得 (7^4−6^4)/7^4=0.46022。"
      }
    },
    {
      "id": "c08-t01-q12",
      "question": {
        "en": "f(x)=kx^3 on 0≤x≤3, zero elsewhere. Find P(X>1).",
        "zh": "在 0≤x≤3 上 f(x)=kx^3，其他位置为 0。 求 P(X>1)。"
      },
      "options": [
        {
          "en": "0.49383",
          "zh": "0.49383"
        },
        {
          "en": "0.99173",
          "zh": "0.99173"
        },
        {
          "en": "0.74074",
          "zh": "0.74074"
        },
        {
          "en": "0.98765",
          "zh": "0.98765"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Normalise, then subtract the left area: 1−(1/3)^4=0.98765.",
        "zh": "归一化后用 1 减左侧面积：1−(1/3)^4=0.98765。"
      }
    },
    {
      "id": "c08-t01-q13",
      "question": {
        "en": "f(x)=kx^1 on 0≤x≤3, zero elsewhere. Find k.",
        "zh": "在 0≤x≤3 上 f(x)=kx^1，其他位置为 0。 求 k。"
      },
      "options": [
        {
          "en": "0.47889",
          "zh": "0.47889"
        },
        {
          "en": "0.16667",
          "zh": "0.16667"
        },
        {
          "en": "0.22222",
          "zh": "0.22222"
        },
        {
          "en": "0.11111",
          "zh": "0.11111"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Integral = k·3^2/2=1, so k=0.22222.",
        "zh": "积分为 k·3^2/2=1，故 k=0.22222。"
      }
    },
    {
      "id": "c08-t01-q14",
      "question": {
        "en": "f(x)=kx^3 on 0≤x≤9, zero elsewhere. Find P(5<X<9).",
        "zh": "在 0≤x≤9 上 f(x)=kx^3，其他位置为 0。 求 P(5<X<9)。"
      },
      "options": [
        {
          "en": "0.93618",
          "zh": "0.93618"
        },
        {
          "en": "0.45237",
          "zh": "0.45237"
        },
        {
          "en": "0.90474",
          "zh": "0.90474"
        },
        {
          "en": "0.67856",
          "zh": "0.67856"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "k=0.00060966. Integrate: (9^4−5^4)/9^4=0.90474.",
        "zh": "k=0.00060966。积分得 (9^4−5^4)/9^4=0.90474。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. The probability density function",
        "zh": "1. 概率密度函数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-t01-P1 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c08-t01-P1 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>f(x)=kx^3 on 0≤x≤7, zero elsewhere. Find P(1&lt;X&lt;6).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>在 0≤x≤7 上 f(x)=kx^3，其他位置为 0。 求 P(1&lt;X&lt;6)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(f(x)\\ge0,\\quad \\int_{-\\infty}^{\\infty} f(x)\\,dx=1,\\quad P(a<X<b)=\\int_a^b f(x)\\,dx\\) [1]</p><p><b>(b)</b> k=0.001666. Integrate: (6^4−1^4)/7^4=0.53936. <strong>0.53936</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(f(x)\\ge0,\\quad \\int_{-\\infty}^{\\infty} f(x)\\,dx=1,\\quad P(a<X<b)=\\int_a^b f(x)\\,dx\\) [1]</p><p><b>(b)</b> k=0.001666。积分得 (6^4−1^4)/7^4=0.53936。 <strong>0.53936</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "2. The probability density function",
        "zh": "2. 概率密度函数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-t01-P2 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c08-t01-P2 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>f(x)=kx^2 on 0≤x≤8, zero elsewhere. Find P(X&gt;2).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>在 0≤x≤8 上 f(x)=kx^2，其他位置为 0。 求 P(X&gt;2)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(f(x)\\ge0,\\quad \\int_{-\\infty}^{\\infty} f(x)\\,dx=1,\\quad P(a<X<b)=\\int_a^b f(x)\\,dx\\) [1]</p><p><b>(b)</b> Normalise, then subtract the left area: 1−(2/8)^3=0.98438. <strong>0.98438</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(f(x)\\ge0,\\quad \\int_{-\\infty}^{\\infty} f(x)\\,dx=1,\\quad P(a<X<b)=\\int_a^b f(x)\\,dx\\) [1]</p><p><b>(b)</b> 归一化后用 1 减左侧面积：1−(2/8)^3=0.98438。 <strong>0.98438</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "3. The probability density function",
        "zh": "3. 概率密度函数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-t01-P3 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c08-t01-P3 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>f(x)=kx^1 on 0≤x≤3, zero elsewhere. Find k.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>在 0≤x≤3 上 f(x)=kx^1，其他位置为 0。 求 k。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(f(x)\\ge0,\\quad \\int_{-\\infty}^{\\infty} f(x)\\,dx=1,\\quad P(a<X<b)=\\int_a^b f(x)\\,dx\\) [1]</p><p><b>(b)</b> Integral = k·3^2/2=1, so k=0.22222. <strong>0.22222</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(f(x)\\ge0,\\quad \\int_{-\\infty}^{\\infty} f(x)\\,dx=1,\\quad P(a<X<b)=\\int_a^b f(x)\\,dx\\) [1]</p><p><b>(b)</b> 积分为 k·3^2/2=1，故 k=0.22222。 <strong>0.22222</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "4. The probability density function",
        "zh": "4. 概率密度函数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-t01-P4 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c08-t01-P4 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>f(x)=kx^2 on 0≤x≤4, zero elsewhere. Find P(2&lt;X&lt;4).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>在 0≤x≤4 上 f(x)=kx^2，其他位置为 0。 求 P(2&lt;X&lt;4)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(f(x)\\ge0,\\quad \\int_{-\\infty}^{\\infty} f(x)\\,dx=1,\\quad P(a<X<b)=\\int_a^b f(x)\\,dx\\) [1]</p><p><b>(b)</b> k=0.046875. Integrate: (4^3−2^3)/4^3=0.875. <strong>0.875</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(f(x)\\ge0,\\quad \\int_{-\\infty}^{\\infty} f(x)\\,dx=1,\\quad P(a<X<b)=\\int_a^b f(x)\\,dx\\) [1]</p><p><b>(b)</b> k=0.046875。积分得 (4^3−2^3)/4^3=0.875。 <strong>0.875</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "5. The probability density function",
        "zh": "5. 概率密度函数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c08-t01-P5 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c08-t01-P5 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>f(x)=kx^2 on 0≤x≤6, zero elsewhere. Find P(X&gt;2).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>在 0≤x≤6 上 f(x)=kx^2，其他位置为 0。 求 P(X&gt;2)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(f(x)\\ge0,\\quad \\int_{-\\infty}^{\\infty} f(x)\\,dx=1,\\quad P(a<X<b)=\\int_a^b f(x)\\,dx\\) [1]</p><p><b>(b)</b> Normalise, then subtract the left area: 1−(2/6)^3=0.96296. <strong>0.96296</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(f(x)\\ge0,\\quad \\int_{-\\infty}^{\\infty} f(x)\\,dx=1,\\quad P(a<X<b)=\\int_a^b f(x)\\,dx\\) [1]</p><p><b>(b)</b> 归一化后用 1 减左侧面积：1−(2/6)^3=0.96296。 <strong>0.96296</strong> [3]</p>"
      }
    }
  ],
  "references": []
};
