window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c08-t02"] = {
  "videos": [
    {
      "title": {
        "en": "Integration of 1/(x²+a²) · temporary S1 preview",
        "zh": "反正切型积分 · S1 临时占位视频"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Placeholder from S1 (cumulative frequency graphs). This is not a P3 teaching video; replace with the matching P3 video before public release.",
        "zh": "借用 S1 累积频数图视频占位，并非 P3 本课视频；正式发布前请替换成相应 P3 视频。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Integration of 1/(x²+a²) · Explore the method",
        "zh": "反正切型积分 · 方法探究"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Interactive case slider, mathematical graph, prediction and worked solution.",
        "zh": "情境滑块、数学图像、答案预测与详细推导。"
      }
    },
    {
      "title": {
        "en": "Integration of 1/(x²+a²) · Compare cases",
        "zh": "反正切型积分 · 变式比较"
      },
      "src": "lab02.html",
      "embed": true,
      "description": {
        "en": "Interactive case slider, mathematical graph, prediction and worked solution.",
        "zh": "情境滑块、数学图像、答案预测与详细推导。"
      }
    }
  ],
  "notes": {
    "en": "<h2>Integration of 1/(x²+a²)</h2><h3>01 · Learning objectives</h3><p>Explain the key concept, select a suitable method, solve a problem and verify the result.</p><h3>02 · Core concepts</h3><p>Scale the variable to match the derivative of inverse tangent.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;overflow:auto\">\\[\\int\\frac{dx}{x^2+a^2}=\\frac1a\\tan^{-1}(x/a)+C\\quad(a>0)\\]</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>Integrate \\(\\frac{4}{x^{2} + 256}\\), omitting C.</p><p>Factor \\(256\\) from the denominator, then substitute u=x/\\(16\\). The scale factor is \\(\\frac{1}{4}\\).</p><p><strong>Answer: \\(\\frac{\\operatorname{atan}{\\left(\\frac{x}{16} \\right)}}{4}\\)</strong></p><h4>Example 2</h4><p>Integrate \\(\\frac{3}{x^{2} + 64}\\), omitting C.</p><p>Factor \\(64\\) from the denominator, then substitute u=x/\\(8\\). The scale factor is \\(\\frac{3}{8}\\).</p><p><strong>Answer: \\(\\frac{3 \\operatorname{atan}{\\left(\\frac{x}{8} \\right)}}{8}\\)</strong></p><h4>Example 3</h4><p>Integrate \\(\\frac{13}{x^{2} + 225}\\), omitting C.</p><p>Factor \\(225\\) from the denominator, then substitute u=x/\\(15\\). The scale factor is \\(\\frac{13}{15}\\).</p><p><strong>Answer: \\(\\frac{13 \\operatorname{atan}{\\left(\\frac{x}{15} \\right)}}{15}\\)</strong></p><h3>05 · Common errors and exam advice</h3><p>Differentiate your antiderivative; include C for indefinite integrals.</p><h3>06 · Check your understanding</h3><p>Complete both labs and the mastery quiz. Then attempt the original exam-style practice before revealing the solutions.</p><h3>07 · Official exam resources</h3><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge official past papers and specimen papers</a></p>",
    "zh": "<h2>反正切型积分</h2><h3>01 · 学习目标</h3><p>能够解释本节概念，使用核心公式解决问题，并检查答案。</p><h3>02 · 核心知识</h3><p>缩放变量，使被积函数匹配反正切的导数。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;overflow:auto\">\\[\\int\\frac{dx}{x^2+a^2}=\\frac1a\\tan^{-1}(x/a)+C\\quad(a>0)\\]</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>求 \\(\\frac{4}{x^{2} + 256}\\) 的不定积分（省略 C）。</p><p>分母提出 \\(256\\)，令 u=x/\\(16\\)，最终系数为 \\(\\frac{1}{4}\\)。</p><p><strong>答案: \\(\\frac{\\operatorname{atan}{\\left(\\frac{x}{16} \\right)}}{4}\\)</strong></p><h4>例题 2</h4><p>求 \\(\\frac{3}{x^{2} + 64}\\) 的不定积分（省略 C）。</p><p>分母提出 \\(64\\)，令 u=x/\\(8\\)，最终系数为 \\(\\frac{3}{8}\\)。</p><p><strong>答案: \\(\\frac{3 \\operatorname{atan}{\\left(\\frac{x}{8} \\right)}}{8}\\)</strong></p><h4>例题 3</h4><p>求 \\(\\frac{13}{x^{2} + 225}\\) 的不定积分（省略 C）。</p><p>分母提出 \\(225\\)，令 u=x/\\(15\\)，最终系数为 \\(\\frac{13}{15}\\)。</p><p><strong>答案: \\(\\frac{13 \\operatorname{atan}{\\left(\\frac{x}{15} \\right)}}{15}\\)</strong></p><h3>05 · 常见错误与考试建议</h3><p>对原函数求导检验；不定积分别漏 C。</p><h3>06 · 自我检查</h3><p>完成两个互动实验及错题循环测评；再独立完成考试风格练习。</p><h3>07 · 官方考试资源</h3><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge 官方历年真题与样卷入口</a></p>"
  },
  "quiz": [
    {
      "id": "c08-t02-q01",
      "question": {
        "en": "Integrate \\(\\frac{4}{x^{2} + 256}\\), omitting C.",
        "zh": "求 \\(\\frac{4}{x^{2} + 256}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(- \\frac{\\operatorname{atan}{\\left(\\frac{x}{16} \\right)}}{4}\\)",
          "zh": "\\(- \\frac{\\operatorname{atan}{\\left(\\frac{x}{16} \\right)}}{4}\\)"
        },
        {
          "en": "\\(\\frac{\\operatorname{atan}{\\left(\\frac{x}{16} \\right)}}{4}\\)",
          "zh": "\\(\\frac{\\operatorname{atan}{\\left(\\frac{x}{16} \\right)}}{4}\\)"
        },
        {
          "en": "\\(\\frac{\\operatorname{atan}{\\left(\\frac{x}{16} \\right)}}{2}\\)",
          "zh": "\\(\\frac{\\operatorname{atan}{\\left(\\frac{x}{16} \\right)}}{2}\\)"
        },
        {
          "en": "\\(x + \\frac{\\operatorname{atan}{\\left(\\frac{x}{16} \\right)}}{4}\\)",
          "zh": "\\(x + \\frac{\\operatorname{atan}{\\left(\\frac{x}{16} \\right)}}{4}\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Factor \\(256\\) from the denominator, then substitute u=x/\\(16\\). The scale factor is \\(\\frac{1}{4}\\).",
        "zh": "分母提出 \\(256\\)，令 u=x/\\(16\\)，最终系数为 \\(\\frac{1}{4}\\)。"
      }
    },
    {
      "id": "c08-t02-q02",
      "question": {
        "en": "Integrate \\(\\frac{3}{x^{2} + 64}\\), omitting C.",
        "zh": "求 \\(\\frac{3}{x^{2} + 64}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(\\frac{3 \\operatorname{atan}{\\left(\\frac{x}{8} \\right)}}{4}\\)",
          "zh": "\\(\\frac{3 \\operatorname{atan}{\\left(\\frac{x}{8} \\right)}}{4}\\)"
        },
        {
          "en": "\\(- \\frac{3 \\operatorname{atan}{\\left(\\frac{x}{8} \\right)}}{8}\\)",
          "zh": "\\(- \\frac{3 \\operatorname{atan}{\\left(\\frac{x}{8} \\right)}}{8}\\)"
        },
        {
          "en": "\\(\\frac{3 \\operatorname{atan}{\\left(\\frac{x}{8} \\right)}}{8}\\)",
          "zh": "\\(\\frac{3 \\operatorname{atan}{\\left(\\frac{x}{8} \\right)}}{8}\\)"
        },
        {
          "en": "\\(x + \\frac{3 \\operatorname{atan}{\\left(\\frac{x}{8} \\right)}}{8}\\)",
          "zh": "\\(x + \\frac{3 \\operatorname{atan}{\\left(\\frac{x}{8} \\right)}}{8}\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Factor \\(64\\) from the denominator, then substitute u=x/\\(8\\). The scale factor is \\(\\frac{3}{8}\\).",
        "zh": "分母提出 \\(64\\)，令 u=x/\\(8\\)，最终系数为 \\(\\frac{3}{8}\\)。"
      }
    },
    {
      "id": "c08-t02-q03",
      "question": {
        "en": "Integrate \\(\\frac{13}{x^{2} + 225}\\), omitting C.",
        "zh": "求 \\(\\frac{13}{x^{2} + 225}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(\\frac{13 \\operatorname{atan}{\\left(\\frac{x}{15} \\right)}}{15}\\)",
          "zh": "\\(\\frac{13 \\operatorname{atan}{\\left(\\frac{x}{15} \\right)}}{15}\\)"
        },
        {
          "en": "\\(x + \\frac{13 \\operatorname{atan}{\\left(\\frac{x}{15} \\right)}}{15}\\)",
          "zh": "\\(x + \\frac{13 \\operatorname{atan}{\\left(\\frac{x}{15} \\right)}}{15}\\)"
        },
        {
          "en": "\\(\\frac{26 \\operatorname{atan}{\\left(\\frac{x}{15} \\right)}}{15}\\)",
          "zh": "\\(\\frac{26 \\operatorname{atan}{\\left(\\frac{x}{15} \\right)}}{15}\\)"
        },
        {
          "en": "\\(- \\frac{13 \\operatorname{atan}{\\left(\\frac{x}{15} \\right)}}{15}\\)",
          "zh": "\\(- \\frac{13 \\operatorname{atan}{\\left(\\frac{x}{15} \\right)}}{15}\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Factor \\(225\\) from the denominator, then substitute u=x/\\(15\\). The scale factor is \\(\\frac{13}{15}\\).",
        "zh": "分母提出 \\(225\\)，令 u=x/\\(15\\)，最终系数为 \\(\\frac{13}{15}\\)。"
      }
    },
    {
      "id": "c08-t02-q04",
      "question": {
        "en": "Integrate \\(\\frac{10}{x^{2} + 169}\\), omitting C.",
        "zh": "求 \\(\\frac{10}{x^{2} + 169}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(\\frac{20 \\operatorname{atan}{\\left(\\frac{x}{13} \\right)}}{13}\\)",
          "zh": "\\(\\frac{20 \\operatorname{atan}{\\left(\\frac{x}{13} \\right)}}{13}\\)"
        },
        {
          "en": "\\(\\frac{10 \\operatorname{atan}{\\left(\\frac{x}{13} \\right)}}{13}\\)",
          "zh": "\\(\\frac{10 \\operatorname{atan}{\\left(\\frac{x}{13} \\right)}}{13}\\)"
        },
        {
          "en": "\\(x + \\frac{10 \\operatorname{atan}{\\left(\\frac{x}{13} \\right)}}{13}\\)",
          "zh": "\\(x + \\frac{10 \\operatorname{atan}{\\left(\\frac{x}{13} \\right)}}{13}\\)"
        },
        {
          "en": "\\(- \\frac{10 \\operatorname{atan}{\\left(\\frac{x}{13} \\right)}}{13}\\)",
          "zh": "\\(- \\frac{10 \\operatorname{atan}{\\left(\\frac{x}{13} \\right)}}{13}\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Factor \\(169\\) from the denominator, then substitute u=x/\\(13\\). The scale factor is \\(\\frac{10}{13}\\).",
        "zh": "分母提出 \\(169\\)，令 u=x/\\(13\\)，最终系数为 \\(\\frac{10}{13}\\)。"
      }
    },
    {
      "id": "c08-t02-q05",
      "question": {
        "en": "Integrate \\(\\frac{4}{x^{2} + 169}\\), omitting C.",
        "zh": "求 \\(\\frac{4}{x^{2} + 169}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(- \\frac{4 \\operatorname{atan}{\\left(\\frac{x}{13} \\right)}}{13}\\)",
          "zh": "\\(- \\frac{4 \\operatorname{atan}{\\left(\\frac{x}{13} \\right)}}{13}\\)"
        },
        {
          "en": "\\(x + \\frac{4 \\operatorname{atan}{\\left(\\frac{x}{13} \\right)}}{13}\\)",
          "zh": "\\(x + \\frac{4 \\operatorname{atan}{\\left(\\frac{x}{13} \\right)}}{13}\\)"
        },
        {
          "en": "\\(\\frac{4 \\operatorname{atan}{\\left(\\frac{x}{13} \\right)}}{13}\\)",
          "zh": "\\(\\frac{4 \\operatorname{atan}{\\left(\\frac{x}{13} \\right)}}{13}\\)"
        },
        {
          "en": "\\(\\frac{8 \\operatorname{atan}{\\left(\\frac{x}{13} \\right)}}{13}\\)",
          "zh": "\\(\\frac{8 \\operatorname{atan}{\\left(\\frac{x}{13} \\right)}}{13}\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Factor \\(169\\) from the denominator, then substitute u=x/\\(13\\). The scale factor is \\(\\frac{4}{13}\\).",
        "zh": "分母提出 \\(169\\)，令 u=x/\\(13\\)，最终系数为 \\(\\frac{4}{13}\\)。"
      }
    },
    {
      "id": "c08-t02-q06",
      "question": {
        "en": "Integrate \\(\\frac{6}{x^{2} + 9}\\), omitting C.",
        "zh": "求 \\(\\frac{6}{x^{2} + 9}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(2 \\operatorname{atan}{\\left(\\frac{x}{3} \\right)}\\)",
          "zh": "\\(2 \\operatorname{atan}{\\left(\\frac{x}{3} \\right)}\\)"
        },
        {
          "en": "\\(4 \\operatorname{atan}{\\left(\\frac{x}{3} \\right)}\\)",
          "zh": "\\(4 \\operatorname{atan}{\\left(\\frac{x}{3} \\right)}\\)"
        },
        {
          "en": "\\(- 2 \\operatorname{atan}{\\left(\\frac{x}{3} \\right)}\\)",
          "zh": "\\(- 2 \\operatorname{atan}{\\left(\\frac{x}{3} \\right)}\\)"
        },
        {
          "en": "\\(x + 2 \\operatorname{atan}{\\left(\\frac{x}{3} \\right)}\\)",
          "zh": "\\(x + 2 \\operatorname{atan}{\\left(\\frac{x}{3} \\right)}\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Factor \\(9\\) from the denominator, then substitute u=x/\\(3\\). The scale factor is \\(2\\).",
        "zh": "分母提出 \\(9\\)，令 u=x/\\(3\\)，最终系数为 \\(2\\)。"
      }
    },
    {
      "id": "c08-t02-q07",
      "question": {
        "en": "Integrate \\(\\frac{9}{x^{2} + 144}\\), omitting C.",
        "zh": "求 \\(\\frac{9}{x^{2} + 144}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(- \\frac{3 \\operatorname{atan}{\\left(\\frac{x}{12} \\right)}}{4}\\)",
          "zh": "\\(- \\frac{3 \\operatorname{atan}{\\left(\\frac{x}{12} \\right)}}{4}\\)"
        },
        {
          "en": "\\(\\frac{3 \\operatorname{atan}{\\left(\\frac{x}{12} \\right)}}{4}\\)",
          "zh": "\\(\\frac{3 \\operatorname{atan}{\\left(\\frac{x}{12} \\right)}}{4}\\)"
        },
        {
          "en": "\\(\\frac{3 \\operatorname{atan}{\\left(\\frac{x}{12} \\right)}}{2}\\)",
          "zh": "\\(\\frac{3 \\operatorname{atan}{\\left(\\frac{x}{12} \\right)}}{2}\\)"
        },
        {
          "en": "\\(x + \\frac{3 \\operatorname{atan}{\\left(\\frac{x}{12} \\right)}}{4}\\)",
          "zh": "\\(x + \\frac{3 \\operatorname{atan}{\\left(\\frac{x}{12} \\right)}}{4}\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Factor \\(144\\) from the denominator, then substitute u=x/\\(12\\). The scale factor is \\(\\frac{3}{4}\\).",
        "zh": "分母提出 \\(144\\)，令 u=x/\\(12\\)，最终系数为 \\(\\frac{3}{4}\\)。"
      }
    },
    {
      "id": "c08-t02-q08",
      "question": {
        "en": "Integrate \\(\\frac{5}{x^{2} + 144}\\), omitting C.",
        "zh": "求 \\(\\frac{5}{x^{2} + 144}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(x + \\frac{5 \\operatorname{atan}{\\left(\\frac{x}{12} \\right)}}{12}\\)",
          "zh": "\\(x + \\frac{5 \\operatorname{atan}{\\left(\\frac{x}{12} \\right)}}{12}\\)"
        },
        {
          "en": "\\(\\frac{5 \\operatorname{atan}{\\left(\\frac{x}{12} \\right)}}{12}\\)",
          "zh": "\\(\\frac{5 \\operatorname{atan}{\\left(\\frac{x}{12} \\right)}}{12}\\)"
        },
        {
          "en": "\\(- \\frac{5 \\operatorname{atan}{\\left(\\frac{x}{12} \\right)}}{12}\\)",
          "zh": "\\(- \\frac{5 \\operatorname{atan}{\\left(\\frac{x}{12} \\right)}}{12}\\)"
        },
        {
          "en": "\\(\\frac{5 \\operatorname{atan}{\\left(\\frac{x}{12} \\right)}}{6}\\)",
          "zh": "\\(\\frac{5 \\operatorname{atan}{\\left(\\frac{x}{12} \\right)}}{6}\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Factor \\(144\\) from the denominator, then substitute u=x/\\(12\\). The scale factor is \\(\\frac{5}{12}\\).",
        "zh": "分母提出 \\(144\\)，令 u=x/\\(12\\)，最终系数为 \\(\\frac{5}{12}\\)。"
      }
    },
    {
      "id": "c08-t02-q09",
      "question": {
        "en": "Integrate \\(\\frac{15}{x^{2} + 4}\\), omitting C.",
        "zh": "求 \\(\\frac{15}{x^{2} + 4}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(\\frac{15 \\operatorname{atan}{\\left(\\frac{x}{2} \\right)}}{2}\\)",
          "zh": "\\(\\frac{15 \\operatorname{atan}{\\left(\\frac{x}{2} \\right)}}{2}\\)"
        },
        {
          "en": "\\(15 \\operatorname{atan}{\\left(\\frac{x}{2} \\right)}\\)",
          "zh": "\\(15 \\operatorname{atan}{\\left(\\frac{x}{2} \\right)}\\)"
        },
        {
          "en": "\\(x + \\frac{15 \\operatorname{atan}{\\left(\\frac{x}{2} \\right)}}{2}\\)",
          "zh": "\\(x + \\frac{15 \\operatorname{atan}{\\left(\\frac{x}{2} \\right)}}{2}\\)"
        },
        {
          "en": "\\(- \\frac{15 \\operatorname{atan}{\\left(\\frac{x}{2} \\right)}}{2}\\)",
          "zh": "\\(- \\frac{15 \\operatorname{atan}{\\left(\\frac{x}{2} \\right)}}{2}\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Factor \\(4\\) from the denominator, then substitute u=x/\\(2\\). The scale factor is \\(\\frac{15}{2}\\).",
        "zh": "分母提出 \\(4\\)，令 u=x/\\(2\\)，最终系数为 \\(\\frac{15}{2}\\)。"
      }
    },
    {
      "id": "c08-t02-q10",
      "question": {
        "en": "Integrate \\(\\frac{3}{x^{2} + 81}\\), omitting C.",
        "zh": "求 \\(\\frac{3}{x^{2} + 81}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(x + \\frac{\\operatorname{atan}{\\left(\\frac{x}{9} \\right)}}{3}\\)",
          "zh": "\\(x + \\frac{\\operatorname{atan}{\\left(\\frac{x}{9} \\right)}}{3}\\)"
        },
        {
          "en": "\\(\\frac{\\operatorname{atan}{\\left(\\frac{x}{9} \\right)}}{3}\\)",
          "zh": "\\(\\frac{\\operatorname{atan}{\\left(\\frac{x}{9} \\right)}}{3}\\)"
        },
        {
          "en": "\\(\\frac{2 \\operatorname{atan}{\\left(\\frac{x}{9} \\right)}}{3}\\)",
          "zh": "\\(\\frac{2 \\operatorname{atan}{\\left(\\frac{x}{9} \\right)}}{3}\\)"
        },
        {
          "en": "\\(- \\frac{\\operatorname{atan}{\\left(\\frac{x}{9} \\right)}}{3}\\)",
          "zh": "\\(- \\frac{\\operatorname{atan}{\\left(\\frac{x}{9} \\right)}}{3}\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Factor \\(81\\) from the denominator, then substitute u=x/\\(9\\). The scale factor is \\(\\frac{1}{3}\\).",
        "zh": "分母提出 \\(81\\)，令 u=x/\\(9\\)，最终系数为 \\(\\frac{1}{3}\\)。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "Integration of 1/(x²+a²) · 1",
        "zh": "反正切型积分 · 1"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c08-t02-P01 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c08-t02-P01 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Integrate \\(\\frac{5}{x^{2} + 100}\\), omitting C.</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 \\(\\frac{5}{x^{2} + 100}\\) 的不定积分（省略 C）。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Factor \\(100\\) from the denominator, then substitute u=x/\\(10\\). The scale factor is \\(\\frac{1}{2}\\).</p><p><b>Answer: \\(\\frac{\\operatorname{atan}{\\left(\\frac{x}{10} \\right)}}{2}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>分母提出 \\(100\\)，令 u=x/\\(10\\)，最终系数为 \\(\\frac{1}{2}\\)。</p><p><b>答案：\\(\\frac{\\operatorname{atan}{\\left(\\frac{x}{10} \\right)}}{2}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Integration of 1/(x²+a²) · 2",
        "zh": "反正切型积分 · 2"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c08-t02-P02 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c08-t02-P02 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Integrate \\(\\frac{2}{x^{2} + 25}\\), omitting C.</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 \\(\\frac{2}{x^{2} + 25}\\) 的不定积分（省略 C）。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Factor \\(25\\) from the denominator, then substitute u=x/\\(5\\). The scale factor is \\(\\frac{2}{5}\\).</p><p><b>Answer: \\(\\frac{2 \\operatorname{atan}{\\left(\\frac{x}{5} \\right)}}{5}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>分母提出 \\(25\\)，令 u=x/\\(5\\)，最终系数为 \\(\\frac{2}{5}\\)。</p><p><b>答案：\\(\\frac{2 \\operatorname{atan}{\\left(\\frac{x}{5} \\right)}}{5}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Integration of 1/(x²+a²) · 3",
        "zh": "反正切型积分 · 3"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c08-t02-P03 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c08-t02-P03 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Integrate \\(\\frac{14}{x^{2} + 36}\\), omitting C.</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 \\(\\frac{14}{x^{2} + 36}\\) 的不定积分（省略 C）。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Factor \\(36\\) from the denominator, then substitute u=x/\\(6\\). The scale factor is \\(\\frac{7}{3}\\).</p><p><b>Answer: \\(\\frac{7 \\operatorname{atan}{\\left(\\frac{x}{6} \\right)}}{3}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>分母提出 \\(36\\)，令 u=x/\\(6\\)，最终系数为 \\(\\frac{7}{3}\\)。</p><p><b>答案：\\(\\frac{7 \\operatorname{atan}{\\left(\\frac{x}{6} \\right)}}{3}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    }
  ],
  "references": []
};
