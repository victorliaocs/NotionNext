window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c11-t01"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video from S1 (c01-review), NOT the current Further Statistics lesson. Replace the src in this topic.js.",
        "zh": "临时借用 S1（c01-review）视频，并非本节 Further Statistics 教学内容。请替换本 topic.js 的 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Non-parametric tests · Explore 1",
        "zh": "非参数检验 · 方法探究 1"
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
        "en": "Non-parametric tests · Explore 2",
        "zh": "非参数检验 · 方法探究 2"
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
    "en": "<h2>Non-parametric tests</h2><h3>01 · Learning objectives</h3><p>Understand the definitions, select a valid method, calculate accurately, and interpret results in context.</p><h3>02 · Core concepts</h3><h4>11.1 Non-parametric tests</h4><p>Non-parametric tests reduce reliance on a specified population distribution. Sign tests use directions; signed-rank tests additionally use magnitudes through ranks; rank-sum tests compare independent groups. These tests still require sampling assumptions.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.1</b> \\(S=\\#\\{d_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,1/2)\\) (sign test / 符号检验)</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>A single sample compared with a hypothesised median; only signs are used. Which test? (Study 41)</p><p>The sampling structure and information used identify the Single-sample sign test.</p><p><strong>Answer: Single-sample sign test</strong></p><h4>Example 2</h4><p>Paired observations, symmetric differences; use ranks of absolute differences. Which test? (Study 42)</p><p>The sampling structure and information used identify the Matched-pairs signed-rank test.</p><p><strong>Answer: Matched-pairs signed-rank test</strong></p><h4>Example 3</h4><p>Two independent samples; compare ranks in pooled data. Which test? (Study 43)</p><p>The sampling structure and information used identify the Rank-sum test.</p><p><strong>Answer: Rank-sum test</strong></p><h3>05 · Common errors and exam advice</h3><ul><li>Non-parametric does not mean assumption-free.</li></ul><h3>06 · Check your understanding</h3><p>Complete the labs, then the mastery quiz; reattempt every wrong answer until mastery. Attempt the original exam-style practice without opening the solutions. Numerical options are rounded to 5 significant figures.</p><h3>07 · Further reading</h3><p>Refer to the textbook section listed at the top of this page. This is original supplementary material, not the textbook or official past papers.</p>",
    "zh": "<h2>非参数检验</h2><h3>01 · 学习目标</h3><p>理解定义、选择适用方法、准确计算并结合情境解释结论。</p><h3>02 · 核心知识</h3><h4>11.1 非参数检验</h4><p>非参数检验减少对特定总体分布的依赖。符号检验使用方向，符号秩检验还利用大小的秩，秩和检验比较独立样本。仍需满足相应抽样假设。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>11.1</b> \\(S=\\#\\{d_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,1/2)\\) (sign test / 符号检验)</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>单样本与假设中位数比较，仅使用符号。 应使用哪种检验？（情境 41）</p><p>根据抽样结构及使用的信息，选择单样本符号检验。</p><p><strong>答案：单样本符号检验</strong></p><h4>例题 2</h4><p>配对观测，差值对称；使用绝对差的秩。 应使用哪种检验？（情境 42）</p><p>根据抽样结构及使用的信息，选择配对符号秩检验。</p><p><strong>答案：配对符号秩检验</strong></p><h4>例题 3</h4><p>两个独立样本，比较合并数据中的秩。 应使用哪种检验？（情境 43）</p><p>根据抽样结构及使用的信息，选择秩和检验。</p><p><strong>答案：秩和检验</strong></p><h3>05 · 常见错误与考试建议</h3><ul><li>非参数并不意味着没有任何假设。</li></ul><h3>06 · 自我检查</h3><p>完成互动实验和错题循环，直至全部答对。独立完成原创考试风格练习后再看解析。数值选项按 5 位有效数字显示。</p><h3>07 · 延伸阅读</h3><p>参阅本页顶部对应的教材章节。本讲义为原创辅助材料，不是教材原文或官方真题。</p>"
  },
  "quiz": [
    {
      "id": "c11-t01-q01",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "They never use ranks.",
          "zh": "从不使用秩。"
        },
        {
          "en": "Non-parametric tests still require sampling assumptions.",
          "zh": "非参数检验仍需抽样假设。"
        },
        {
          "en": "They require normality in every case.",
          "zh": "任何情形都要求正态性。"
        },
        {
          "en": "All non-parametric tests compare means.",
          "zh": "所有非参数检验都比较均值。"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Non-parametric tests still require sampling assumptions. Non-parametric tests reduce reliance on a specified population distribution. Sign tests use directions; signed-rank tests additionally use magnitudes through ranks; rank-sum tests compare independent groups. These tests still require sampling assumptions.",
        "zh": "非参数检验仍需抽样假设。非参数检验减少对特定总体分布的依赖。符号检验使用方向，符号秩检验还利用大小的秩，秩和检验比较独立样本。仍需满足相应抽样假设。"
      }
    },
    {
      "id": "c11-t01-q02",
      "question": {
        "en": "Paired observations, symmetric differences; use ranks of absolute differences. Which test? (Study 2)",
        "zh": "配对观测，差值对称；使用绝对差的秩。 应使用哪种检验？（情境 2）"
      },
      "options": [
        {
          "en": "Single-sample signed-rank test",
          "zh": "单样本符号秩检验"
        },
        {
          "en": "Matched-pairs signed-rank test",
          "zh": "配对符号秩检验"
        },
        {
          "en": "Rank-sum test",
          "zh": "秩和检验"
        },
        {
          "en": "Single-sample sign test",
          "zh": "单样本符号检验"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The sampling structure and information used identify the Matched-pairs signed-rank test.",
        "zh": "根据抽样结构及使用的信息，选择配对符号秩检验。"
      }
    },
    {
      "id": "c11-t01-q03",
      "question": {
        "en": "Two independent samples; compare ranks in pooled data. Which test? (Study 3)",
        "zh": "两个独立样本，比较合并数据中的秩。 应使用哪种检验？（情境 3）"
      },
      "options": [
        {
          "en": "Single-sample signed-rank test",
          "zh": "单样本符号秩检验"
        },
        {
          "en": "Single-sample sign test",
          "zh": "单样本符号检验"
        },
        {
          "en": "Matched-pairs signed-rank test",
          "zh": "配对符号秩检验"
        },
        {
          "en": "Rank-sum test",
          "zh": "秩和检验"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The sampling structure and information used identify the Rank-sum test.",
        "zh": "根据抽样结构及使用的信息，选择秩和检验。"
      }
    },
    {
      "id": "c11-t01-q04",
      "question": {
        "en": "One sample, symmetric distribution; rank distances from a fixed centre. Which test? (Study 4)",
        "zh": "单样本，对称分布；对与固定中心的距离排序。 应使用哪种检验？（情境 4）"
      },
      "options": [
        {
          "en": "Matched-pairs signed-rank test",
          "zh": "配对符号秩检验"
        },
        {
          "en": "Single-sample signed-rank test",
          "zh": "单样本符号秩检验"
        },
        {
          "en": "Rank-sum test",
          "zh": "秩和检验"
        },
        {
          "en": "Single-sample sign test",
          "zh": "单样本符号检验"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The sampling structure and information used identify the Single-sample signed-rank test.",
        "zh": "根据抽样结构及使用的信息，选择单样本符号秩检验。"
      }
    },
    {
      "id": "c11-t01-q05",
      "question": {
        "en": "A single sample compared with a hypothesised median; only signs are used. Which test? (Study 5)",
        "zh": "单样本与假设中位数比较，仅使用符号。 应使用哪种检验？（情境 5）"
      },
      "options": [
        {
          "en": "Rank-sum test",
          "zh": "秩和检验"
        },
        {
          "en": "Matched-pairs signed-rank test",
          "zh": "配对符号秩检验"
        },
        {
          "en": "Single-sample signed-rank test",
          "zh": "单样本符号秩检验"
        },
        {
          "en": "Single-sample sign test",
          "zh": "单样本符号检验"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The sampling structure and information used identify the Single-sample sign test.",
        "zh": "根据抽样结构及使用的信息，选择单样本符号检验。"
      }
    },
    {
      "id": "c11-t01-q06",
      "question": {
        "en": "Paired observations, symmetric differences; use ranks of absolute differences. Which test? (Study 6)",
        "zh": "配对观测，差值对称；使用绝对差的秩。 应使用哪种检验？（情境 6）"
      },
      "options": [
        {
          "en": "Rank-sum test",
          "zh": "秩和检验"
        },
        {
          "en": "Matched-pairs signed-rank test",
          "zh": "配对符号秩检验"
        },
        {
          "en": "Single-sample signed-rank test",
          "zh": "单样本符号秩检验"
        },
        {
          "en": "Single-sample sign test",
          "zh": "单样本符号检验"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The sampling structure and information used identify the Matched-pairs signed-rank test.",
        "zh": "根据抽样结构及使用的信息，选择配对符号秩检验。"
      }
    },
    {
      "id": "c11-t01-q07",
      "question": {
        "en": "Two independent samples; compare ranks in pooled data. Which test? (Study 7)",
        "zh": "两个独立样本，比较合并数据中的秩。 应使用哪种检验？（情境 7）"
      },
      "options": [
        {
          "en": "Single-sample signed-rank test",
          "zh": "单样本符号秩检验"
        },
        {
          "en": "Single-sample sign test",
          "zh": "单样本符号检验"
        },
        {
          "en": "Rank-sum test",
          "zh": "秩和检验"
        },
        {
          "en": "Matched-pairs signed-rank test",
          "zh": "配对符号秩检验"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The sampling structure and information used identify the Rank-sum test.",
        "zh": "根据抽样结构及使用的信息，选择秩和检验。"
      }
    },
    {
      "id": "c11-t01-q08",
      "question": {
        "en": "One sample, symmetric distribution; rank distances from a fixed centre. Which test? (Study 8)",
        "zh": "单样本，对称分布；对与固定中心的距离排序。 应使用哪种检验？（情境 8）"
      },
      "options": [
        {
          "en": "Single-sample sign test",
          "zh": "单样本符号检验"
        },
        {
          "en": "Single-sample signed-rank test",
          "zh": "单样本符号秩检验"
        },
        {
          "en": "Matched-pairs signed-rank test",
          "zh": "配对符号秩检验"
        },
        {
          "en": "Rank-sum test",
          "zh": "秩和检验"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The sampling structure and information used identify the Single-sample signed-rank test.",
        "zh": "根据抽样结构及使用的信息，选择单样本符号秩检验。"
      }
    },
    {
      "id": "c11-t01-q09",
      "question": {
        "en": "A single sample compared with a hypothesised median; only signs are used. Which test? (Study 9)",
        "zh": "单样本与假设中位数比较，仅使用符号。 应使用哪种检验？（情境 9）"
      },
      "options": [
        {
          "en": "Single-sample signed-rank test",
          "zh": "单样本符号秩检验"
        },
        {
          "en": "Rank-sum test",
          "zh": "秩和检验"
        },
        {
          "en": "Matched-pairs signed-rank test",
          "zh": "配对符号秩检验"
        },
        {
          "en": "Single-sample sign test",
          "zh": "单样本符号检验"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The sampling structure and information used identify the Single-sample sign test.",
        "zh": "根据抽样结构及使用的信息，选择单样本符号检验。"
      }
    },
    {
      "id": "c11-t01-q10",
      "question": {
        "en": "Paired observations, symmetric differences; use ranks of absolute differences. Which test? (Study 10)",
        "zh": "配对观测，差值对称；使用绝对差的秩。 应使用哪种检验？（情境 10）"
      },
      "options": [
        {
          "en": "Matched-pairs signed-rank test",
          "zh": "配对符号秩检验"
        },
        {
          "en": "Rank-sum test",
          "zh": "秩和检验"
        },
        {
          "en": "Single-sample sign test",
          "zh": "单样本符号检验"
        },
        {
          "en": "Single-sample signed-rank test",
          "zh": "单样本符号秩检验"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "The sampling structure and information used identify the Matched-pairs signed-rank test.",
        "zh": "根据抽样结构及使用的信息，选择配对符号秩检验。"
      }
    },
    {
      "id": "c11-t01-q11",
      "question": {
        "en": "Two independent samples; compare ranks in pooled data. Which test? (Study 11)",
        "zh": "两个独立样本，比较合并数据中的秩。 应使用哪种检验？（情境 11）"
      },
      "options": [
        {
          "en": "Single-sample signed-rank test",
          "zh": "单样本符号秩检验"
        },
        {
          "en": "Matched-pairs signed-rank test",
          "zh": "配对符号秩检验"
        },
        {
          "en": "Single-sample sign test",
          "zh": "单样本符号检验"
        },
        {
          "en": "Rank-sum test",
          "zh": "秩和检验"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The sampling structure and information used identify the Rank-sum test.",
        "zh": "根据抽样结构及使用的信息，选择秩和检验。"
      }
    },
    {
      "id": "c11-t01-q12",
      "question": {
        "en": "One sample, symmetric distribution; rank distances from a fixed centre. Which test? (Study 12)",
        "zh": "单样本，对称分布；对与固定中心的距离排序。 应使用哪种检验？（情境 12）"
      },
      "options": [
        {
          "en": "Matched-pairs signed-rank test",
          "zh": "配对符号秩检验"
        },
        {
          "en": "Rank-sum test",
          "zh": "秩和检验"
        },
        {
          "en": "Single-sample signed-rank test",
          "zh": "单样本符号秩检验"
        },
        {
          "en": "Single-sample sign test",
          "zh": "单样本符号检验"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The sampling structure and information used identify the Single-sample signed-rank test.",
        "zh": "根据抽样结构及使用的信息，选择单样本符号秩检验。"
      }
    },
    {
      "id": "c11-t01-q13",
      "question": {
        "en": "A single sample compared with a hypothesised median; only signs are used. Which test? (Study 13)",
        "zh": "单样本与假设中位数比较，仅使用符号。 应使用哪种检验？（情境 13）"
      },
      "options": [
        {
          "en": "Rank-sum test",
          "zh": "秩和检验"
        },
        {
          "en": "Single-sample sign test",
          "zh": "单样本符号检验"
        },
        {
          "en": "Matched-pairs signed-rank test",
          "zh": "配对符号秩检验"
        },
        {
          "en": "Single-sample signed-rank test",
          "zh": "单样本符号秩检验"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The sampling structure and information used identify the Single-sample sign test.",
        "zh": "根据抽样结构及使用的信息，选择单样本符号检验。"
      }
    },
    {
      "id": "c11-t01-q14",
      "question": {
        "en": "Paired observations, symmetric differences; use ranks of absolute differences. Which test? (Study 14)",
        "zh": "配对观测，差值对称；使用绝对差的秩。 应使用哪种检验？（情境 14）"
      },
      "options": [
        {
          "en": "Single-sample signed-rank test",
          "zh": "单样本符号秩检验"
        },
        {
          "en": "Rank-sum test",
          "zh": "秩和检验"
        },
        {
          "en": "Single-sample sign test",
          "zh": "单样本符号检验"
        },
        {
          "en": "Matched-pairs signed-rank test",
          "zh": "配对符号秩检验"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The sampling structure and information used identify the Matched-pairs signed-rank test.",
        "zh": "根据抽样结构及使用的信息，选择配对符号秩检验。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Non-parametric tests",
        "zh": "1. 非参数检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-t01-P1 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-t01-P1 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Two independent samples; compare ranks in pooled data. Which test? (Study 71)</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>两个独立样本，比较合并数据中的秩。 应使用哪种检验？（情境 71）</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(S=\\#\\{d_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,1/2)\\) (sign test / 符号检验) [1]</p><p><b>(b)</b> The sampling structure and information used identify the Rank-sum test. <strong>Rank-sum test</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(S=\\#\\{d_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,1/2)\\) (sign test / 符号检验) [1]</p><p><b>(b)</b> 根据抽样结构及使用的信息，选择秩和检验。 <strong>秩和检验</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "2. Non-parametric tests",
        "zh": "2. 非参数检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-t01-P2 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-t01-P2 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>One sample, symmetric distribution; rank distances from a fixed centre. Which test? (Study 72)</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>单样本，对称分布；对与固定中心的距离排序。 应使用哪种检验？（情境 72）</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(S=\\#\\{d_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,1/2)\\) (sign test / 符号检验) [1]</p><p><b>(b)</b> The sampling structure and information used identify the Single-sample signed-rank test. <strong>Single-sample signed-rank test</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(S=\\#\\{d_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,1/2)\\) (sign test / 符号检验) [1]</p><p><b>(b)</b> 根据抽样结构及使用的信息，选择单样本符号秩检验。 <strong>单样本符号秩检验</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "3. Non-parametric tests",
        "zh": "3. 非参数检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-t01-P3 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-t01-P3 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>A single sample compared with a hypothesised median; only signs are used. Which test? (Study 73)</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>单样本与假设中位数比较，仅使用符号。 应使用哪种检验？（情境 73）</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(S=\\#\\{d_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,1/2)\\) (sign test / 符号检验) [1]</p><p><b>(b)</b> The sampling structure and information used identify the Single-sample sign test. <strong>Single-sample sign test</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(S=\\#\\{d_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,1/2)\\) (sign test / 符号检验) [1]</p><p><b>(b)</b> 根据抽样结构及使用的信息，选择单样本符号检验。 <strong>单样本符号检验</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "4. Non-parametric tests",
        "zh": "4. 非参数检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-t01-P4 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-t01-P4 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Paired observations, symmetric differences; use ranks of absolute differences. Which test? (Study 74)</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>配对观测，差值对称；使用绝对差的秩。 应使用哪种检验？（情境 74）</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(S=\\#\\{d_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,1/2)\\) (sign test / 符号检验) [1]</p><p><b>(b)</b> The sampling structure and information used identify the Matched-pairs signed-rank test. <strong>Matched-pairs signed-rank test</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(S=\\#\\{d_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,1/2)\\) (sign test / 符号检验) [1]</p><p><b>(b)</b> 根据抽样结构及使用的信息，选择配对符号秩检验。 <strong>配对符号秩检验</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "5. Non-parametric tests",
        "zh": "5. 非参数检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c11-t01-P5 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c11-t01-P5 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Two independent samples; compare ranks in pooled data. Which test? (Study 75)</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>两个独立样本，比较合并数据中的秩。 应使用哪种检验？（情境 75）</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(S=\\#\\{d_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,1/2)\\) (sign test / 符号检验) [1]</p><p><b>(b)</b> The sampling structure and information used identify the Rank-sum test. <strong>Rank-sum test</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(S=\\#\\{d_i>0\\},\\quad S\\sim\\operatorname{Bin}(n,1/2)\\) (sign test / 符号检验) [1]</p><p><b>(b)</b> 根据抽样结构及使用的信息，选择秩和检验。 <strong>秩和检验</strong> [3]</p>"
      }
    }
  ],
  "references": []
};
