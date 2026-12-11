window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c08-review"] = {
  "videos": [
    {
      "title": {
        "en": "End-of-chapter review exercise 8 · temporary S1 preview",
        "zh": "第 8 章章末复习 · S1 临时占位视频"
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
        "en": "End-of-chapter review exercise 8 · Mixed visual review",
        "zh": "第 8 章章末复习 · 综合可视化复习"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Interactive case slider, mathematical graph, prediction and worked solution.",
        "zh": "情境滑块、数学图像、答案预测与详细推导。"
      }
    }
  ],
  "notes": {
    "en": "<h2>End-of-chapter review exercise 8</h2><p>Review the following concepts and methods.</p><h3><a href=\"#c08-t01\">8.1 Derivative of tan⁻¹ x</a></h3><p>Implicitly differentiate tan y=x and use sec² y=1+tan² y.</p><p>\\(\\frac d{dx}\\tan^{-1}u=\\frac{u'}{1+u^2}\\)</p><p>Differentiate your antiderivative; include C for indefinite integrals.</p><h3><a href=\"#c08-t02\">8.2 Integration of 1/(x²+a²)</a></h3><p>Scale the variable to match the derivative of inverse tangent.</p><p>\\(\\int\\frac{dx}{x^2+a^2}=\\frac1a\\tan^{-1}(x/a)+C\\quad(a>0)\\)</p><p>Differentiate your antiderivative; include C for indefinite integrals.</p><h3><a href=\"#c08-t03\">8.3 Integration of k f′(x)/f(x)</a></h3><p>When a numerator is a constant multiple of the denominator derivative, use a logarithm.</p><p>\\(\\int k\\frac{f'(x)}{f(x)}dx=k\\ln\\lvert f(x)\\rvert+C\\)</p><p>Differentiate your antiderivative; include C for indefinite integrals.</p><h3><a href=\"#c08-t04\">8.4 Integration by substitution</a></h3><p>Choose an inner expression as the new variable and transform the differential as well.</p><p>\\(u=g(x),\\quad du=g'(x)dx\\)</p><p>Differentiate your antiderivative; include C for indefinite integrals.</p><h3><a href=\"#c08-t05\">8.5 The use of partial fractions in integration</a></h3><p>Decompose a rational function before integrating the simpler fractions.</p><p>\\(\\int\\frac A{x+p}dx=A\\ln\\lvert x+p\\rvert+C\\)</p><p>Differentiate your antiderivative; include C for indefinite integrals.</p><h3><a href=\"#c08-t06\">8.6 Integration by parts</a></h3><p>Choose u to simplify on differentiation and integrate dv to obtain v.</p><p>\\(\\int u\\,dv=uv-\\int v\\,du\\)</p><p>Differentiate your antiderivative; include C for indefinite integrals.</p><h3><a href=\"#c08-t07\">8.7 Further integration</a></h3><p>Choose a method by inspecting the integrand: simplify, substitute, decompose, or integrate by parts.</p><p>\\(\\int\\frac{u'}u dx=\\ln\\lvert u\\rvert+C\\)</p><p>Differentiate your antiderivative; include C for indefinite integrals.</p>",
    "zh": "<h2>第 8 章章末复习</h2><p>本页复习覆盖以下知识点。</p><h3><a href=\"#c08-t01\">8.1 反正切函数求导</a></h3><p>对 tan y=x 隐式求导，再用 sec² y=1+tan² y。</p><p>\\(\\frac d{dx}\\tan^{-1}u=\\frac{u'}{1+u^2}\\)</p><p>对原函数求导检验；不定积分别漏 C。</p><h3><a href=\"#c08-t02\">8.2 反正切型积分</a></h3><p>缩放变量，使被积函数匹配反正切的导数。</p><p>\\(\\int\\frac{dx}{x^2+a^2}=\\frac1a\\tan^{-1}(x/a)+C\\quad(a>0)\\)</p><p>对原函数求导检验；不定积分别漏 C。</p><h3><a href=\"#c08-t03\">8.3 对数型积分</a></h3><p>分子为分母导数的常数倍时，采用对数型积分。</p><p>\\(\\int k\\frac{f'(x)}{f(x)}dx=k\\ln\\lvert f(x)\\rvert+C\\)</p><p>对原函数求导检验；不定积分别漏 C。</p><h3><a href=\"#c08-t04\">8.4 换元积分</a></h3><p>选取内层表达式作为新变量，同时转换微分。</p><p>\\(u=g(x),\\quad du=g'(x)dx\\)</p><p>对原函数求导检验；不定积分别漏 C。</p><h3><a href=\"#c08-t05\">8.5 部分分式积分</a></h3><p>先分解有理式，再逐项积分简单分式。</p><p>\\(\\int\\frac A{x+p}dx=A\\ln\\lvert x+p\\rvert+C\\)</p><p>对原函数求导检验；不定积分别漏 C。</p><h3><a href=\"#c08-t06\">8.6 分部积分</a></h3><p>选择求导后更简单的 u，积分 dv 得到 v。</p><p>\\(\\int u\\,dv=uv-\\int v\\,du\\)</p><p>对原函数求导检验；不定积分别漏 C。</p><h3><a href=\"#c08-t07\">8.7 综合积分</a></h3><p>观察被积函数特点，选择化简、换元、部分分式或分部积分。</p><p>\\(\\int\\frac{u'}u dx=\\ln\\lvert u\\rvert+C\\)</p><p>对原函数求导检验；不定积分别漏 C。</p>"
  },
  "quiz": [
    {
      "id": "c08-review-q01",
      "question": {
        "en": "Differentiate \\(\\operatorname{atan}{\\left(15 x + 9 \\right)}\\).",
        "zh": "对 \\(\\operatorname{atan}{\\left(15 x + 9 \\right)}\\) 求导。"
      },
      "options": [
        {
          "en": "\\(- \\frac{15}{\\left(15 x + 9\\right)^{2} + 1}\\)",
          "zh": "\\(- \\frac{15}{\\left(15 x + 9\\right)^{2} + 1}\\)"
        },
        {
          "en": "\\(\\frac{30}{\\left(15 x + 9\\right)^{2} + 1}\\)",
          "zh": "\\(\\frac{30}{\\left(15 x + 9\\right)^{2} + 1}\\)"
        },
        {
          "en": "\\(x + \\frac{15}{\\left(15 x + 9\\right)^{2} + 1}\\)",
          "zh": "\\(x + \\frac{15}{\\left(15 x + 9\\right)^{2} + 1}\\)"
        },
        {
          "en": "\\(\\frac{15}{\\left(15 x + 9\\right)^{2} + 1}\\)",
          "zh": "\\(\\frac{15}{\\left(15 x + 9\\right)^{2} + 1}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The inner derivative is \\(15\\); divide it by one plus the square of the inner expression.",
        "zh": "内函数导数为 \\(15\\)，除以内函数平方加1。"
      }
    },
    {
      "id": "c08-review-q02",
      "question": {
        "en": "Differentiate \\(\\operatorname{atan}{\\left(4 x + 2 \\right)}\\).",
        "zh": "对 \\(\\operatorname{atan}{\\left(4 x + 2 \\right)}\\) 求导。"
      },
      "options": [
        {
          "en": "\\(\\frac{8}{\\left(4 x + 2\\right)^{2} + 1}\\)",
          "zh": "\\(\\frac{8}{\\left(4 x + 2\\right)^{2} + 1}\\)"
        },
        {
          "en": "\\(x + \\frac{4}{\\left(4 x + 2\\right)^{2} + 1}\\)",
          "zh": "\\(x + \\frac{4}{\\left(4 x + 2\\right)^{2} + 1}\\)"
        },
        {
          "en": "\\(- \\frac{4}{\\left(4 x + 2\\right)^{2} + 1}\\)",
          "zh": "\\(- \\frac{4}{\\left(4 x + 2\\right)^{2} + 1}\\)"
        },
        {
          "en": "\\(\\frac{4}{\\left(4 x + 2\\right)^{2} + 1}\\)",
          "zh": "\\(\\frac{4}{\\left(4 x + 2\\right)^{2} + 1}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The inner derivative is \\(4\\); divide it by one plus the square of the inner expression.",
        "zh": "内函数导数为 \\(4\\)，除以内函数平方加1。"
      }
    },
    {
      "id": "c08-review-q03",
      "question": {
        "en": "Integrate \\(\\frac{8}{x^{2} + 144}\\), omitting C.",
        "zh": "求 \\(\\frac{8}{x^{2} + 144}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(x + \\frac{2 \\operatorname{atan}{\\left(\\frac{x}{12} \\right)}}{3}\\)",
          "zh": "\\(x + \\frac{2 \\operatorname{atan}{\\left(\\frac{x}{12} \\right)}}{3}\\)"
        },
        {
          "en": "\\(\\frac{2 \\operatorname{atan}{\\left(\\frac{x}{12} \\right)}}{3}\\)",
          "zh": "\\(\\frac{2 \\operatorname{atan}{\\left(\\frac{x}{12} \\right)}}{3}\\)"
        },
        {
          "en": "\\(- \\frac{2 \\operatorname{atan}{\\left(\\frac{x}{12} \\right)}}{3}\\)",
          "zh": "\\(- \\frac{2 \\operatorname{atan}{\\left(\\frac{x}{12} \\right)}}{3}\\)"
        },
        {
          "en": "\\(\\frac{4 \\operatorname{atan}{\\left(\\frac{x}{12} \\right)}}{3}\\)",
          "zh": "\\(\\frac{4 \\operatorname{atan}{\\left(\\frac{x}{12} \\right)}}{3}\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Factor \\(144\\) from the denominator, then substitute u=x/\\(12\\). The scale factor is \\(\\frac{2}{3}\\).",
        "zh": "分母提出 \\(144\\)，令 u=x/\\(12\\)，最终系数为 \\(\\frac{2}{3}\\)。"
      }
    },
    {
      "id": "c08-review-q04",
      "question": {
        "en": "Integrate \\(\\frac{15}{x^{2} + 121}\\), omitting C.",
        "zh": "求 \\(\\frac{15}{x^{2} + 121}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(- \\frac{15 \\operatorname{atan}{\\left(\\frac{x}{11} \\right)}}{11}\\)",
          "zh": "\\(- \\frac{15 \\operatorname{atan}{\\left(\\frac{x}{11} \\right)}}{11}\\)"
        },
        {
          "en": "\\(x + \\frac{15 \\operatorname{atan}{\\left(\\frac{x}{11} \\right)}}{11}\\)",
          "zh": "\\(x + \\frac{15 \\operatorname{atan}{\\left(\\frac{x}{11} \\right)}}{11}\\)"
        },
        {
          "en": "\\(\\frac{15 \\operatorname{atan}{\\left(\\frac{x}{11} \\right)}}{11}\\)",
          "zh": "\\(\\frac{15 \\operatorname{atan}{\\left(\\frac{x}{11} \\right)}}{11}\\)"
        },
        {
          "en": "\\(\\frac{30 \\operatorname{atan}{\\left(\\frac{x}{11} \\right)}}{11}\\)",
          "zh": "\\(\\frac{30 \\operatorname{atan}{\\left(\\frac{x}{11} \\right)}}{11}\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Factor \\(121\\) from the denominator, then substitute u=x/\\(11\\). The scale factor is \\(\\frac{15}{11}\\).",
        "zh": "分母提出 \\(121\\)，令 u=x/\\(11\\)，最终系数为 \\(\\frac{15}{11}\\)。"
      }
    },
    {
      "id": "c08-review-q05",
      "question": {
        "en": "Integrate \\(\\frac{8 x}{x^{2} + 3}\\), omitting C.",
        "zh": "求 \\(\\frac{8 x}{x^{2} + 3}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(x + 4 \\log{\\left(x^{2} + 3 \\right)}\\)",
          "zh": "\\(x + 4 \\log{\\left(x^{2} + 3 \\right)}\\)"
        },
        {
          "en": "\\(- 4 \\log{\\left(x^{2} + 3 \\right)}\\)",
          "zh": "\\(- 4 \\log{\\left(x^{2} + 3 \\right)}\\)"
        },
        {
          "en": "\\(8 \\log{\\left(x^{2} + 3 \\right)}\\)",
          "zh": "\\(8 \\log{\\left(x^{2} + 3 \\right)}\\)"
        },
        {
          "en": "\\(4 \\log{\\left(x^{2} + 3 \\right)}\\)",
          "zh": "\\(4 \\log{\\left(x^{2} + 3 \\right)}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The denominator derivative is 2x. The numerator is \\(4\\) times that derivative, so the integral is \\(4 \\log{\\left(x^{2} + 3 \\right)}\\).",
        "zh": "分母导数为 2x，分子是它的 \\(4\\) 倍，因此积分为 \\(4 \\log{\\left(x^{2} + 3 \\right)}\\)。"
      }
    },
    {
      "id": "c08-review-q06",
      "question": {
        "en": "Integrate \\(\\frac{12 x}{x^{2} + 5}\\), omitting C.",
        "zh": "求 \\(\\frac{12 x}{x^{2} + 5}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(- 6 \\log{\\left(x^{2} + 5 \\right)}\\)",
          "zh": "\\(- 6 \\log{\\left(x^{2} + 5 \\right)}\\)"
        },
        {
          "en": "\\(12 \\log{\\left(x^{2} + 5 \\right)}\\)",
          "zh": "\\(12 \\log{\\left(x^{2} + 5 \\right)}\\)"
        },
        {
          "en": "\\(x + 6 \\log{\\left(x^{2} + 5 \\right)}\\)",
          "zh": "\\(x + 6 \\log{\\left(x^{2} + 5 \\right)}\\)"
        },
        {
          "en": "\\(6 \\log{\\left(x^{2} + 5 \\right)}\\)",
          "zh": "\\(6 \\log{\\left(x^{2} + 5 \\right)}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The denominator derivative is 2x. The numerator is \\(6\\) times that derivative, so the integral is \\(6 \\log{\\left(x^{2} + 5 \\right)}\\).",
        "zh": "分母导数为 2x，分子是它的 \\(6\\) 倍，因此积分为 \\(6 \\log{\\left(x^{2} + 5 \\right)}\\)。"
      }
    },
    {
      "id": "c08-review-q07",
      "question": {
        "en": "Integrate \\(2 x \\left(x^{2} + 13\\right)^{15}\\), omitting C.",
        "zh": "求 \\(2 x \\left(x^{2} + 13\\right)^{15}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(- \\frac{\\left(x^{2} + 13\\right)^{16}}{16}\\)",
          "zh": "\\(- \\frac{\\left(x^{2} + 13\\right)^{16}}{16}\\)"
        },
        {
          "en": "\\(\\frac{\\left(x^{2} + 13\\right)^{16}}{8}\\)",
          "zh": "\\(\\frac{\\left(x^{2} + 13\\right)^{16}}{8}\\)"
        },
        {
          "en": "\\(\\frac{\\left(x^{2} + 13\\right)^{16}}{16}\\)",
          "zh": "\\(\\frac{\\left(x^{2} + 13\\right)^{16}}{16}\\)"
        },
        {
          "en": "\\(x + \\frac{\\left(x^{2} + 13\\right)^{16}}{16}\\)",
          "zh": "\\(x + \\frac{\\left(x^{2} + 13\\right)^{16}}{16}\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Set u=x²+\\(13\\), du=2x dx. Integrate u^\\(15\\) to u^\\(16\\)/\\(16\\), then substitute back.",
        "zh": "令 u=x²+\\(13\\)，du=2x dx，积分 u^\\(15\\) 得 u^\\(16\\)/\\(16\\)，再代回。"
      }
    },
    {
      "id": "c08-review-q08",
      "question": {
        "en": "Integrate \\(2 x \\left(x^{2} + 3\\right)^{9}\\), omitting C.",
        "zh": "求 \\(2 x \\left(x^{2} + 3\\right)^{9}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(- \\frac{\\left(x^{2} + 3\\right)^{10}}{10}\\)",
          "zh": "\\(- \\frac{\\left(x^{2} + 3\\right)^{10}}{10}\\)"
        },
        {
          "en": "\\(\\frac{\\left(x^{2} + 3\\right)^{10}}{5}\\)",
          "zh": "\\(\\frac{\\left(x^{2} + 3\\right)^{10}}{5}\\)"
        },
        {
          "en": "\\(\\frac{\\left(x^{2} + 3\\right)^{10}}{10}\\)",
          "zh": "\\(\\frac{\\left(x^{2} + 3\\right)^{10}}{10}\\)"
        },
        {
          "en": "\\(x + \\frac{\\left(x^{2} + 3\\right)^{10}}{10}\\)",
          "zh": "\\(x + \\frac{\\left(x^{2} + 3\\right)^{10}}{10}\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Set u=x²+\\(3\\), du=2x dx. Integrate u^\\(9\\) to u^\\(10\\)/\\(10\\), then substitute back.",
        "zh": "令 u=x²+\\(3\\)，du=2x dx，积分 u^\\(9\\) 得 u^\\(10\\)/\\(10\\)，再代回。"
      }
    },
    {
      "id": "c08-review-q09",
      "question": {
        "en": "Integrate \\(\\frac{18 x + 26}{\\left(x + 1\\right) \\left(x + 2\\right)}\\) for x>0, omitting C.",
        "zh": "在 x>0 时求 \\(\\frac{18 x + 26}{\\left(x + 1\\right) \\left(x + 2\\right)}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(16 \\log{\\left(x + 1 \\right)} + 20 \\log{\\left(x + 2 \\right)}\\)",
          "zh": "\\(16 \\log{\\left(x + 1 \\right)} + 20 \\log{\\left(x + 2 \\right)}\\)"
        },
        {
          "en": "\\(- 8 \\log{\\left(x + 1 \\right)} - 10 \\log{\\left(x + 2 \\right)}\\)",
          "zh": "\\(- 8 \\log{\\left(x + 1 \\right)} - 10 \\log{\\left(x + 2 \\right)}\\)"
        },
        {
          "en": "\\(8 \\log{\\left(x + 1 \\right)} + 10 \\log{\\left(x + 2 \\right)}\\)",
          "zh": "\\(8 \\log{\\left(x + 1 \\right)} + 10 \\log{\\left(x + 2 \\right)}\\)"
        },
        {
          "en": "\\(x + 8 \\log{\\left(x + 1 \\right)} + 10 \\log{\\left(x + 2 \\right)}\\)",
          "zh": "\\(x + 8 \\log{\\left(x + 1 \\right)} + 10 \\log{\\left(x + 2 \\right)}\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Decompose as \\(\\frac{10}{x + 2} + \\frac{8}{x + 1}\\). Integrate each term as a natural logarithm.",
        "zh": "分解为 \\(\\frac{10}{x + 2} + \\frac{8}{x + 1}\\)，分别积分为自然对数。"
      }
    },
    {
      "id": "c08-review-q10",
      "question": {
        "en": "Integrate \\(\\frac{7 x + 9}{\\left(x + 1\\right) \\left(x + 2\\right)}\\) for x>0, omitting C.",
        "zh": "在 x>0 时求 \\(\\frac{7 x + 9}{\\left(x + 1\\right) \\left(x + 2\\right)}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(2 \\log{\\left(x + 1 \\right)} + 5 \\log{\\left(x + 2 \\right)}\\)",
          "zh": "\\(2 \\log{\\left(x + 1 \\right)} + 5 \\log{\\left(x + 2 \\right)}\\)"
        },
        {
          "en": "\\(x + 2 \\log{\\left(x + 1 \\right)} + 5 \\log{\\left(x + 2 \\right)}\\)",
          "zh": "\\(x + 2 \\log{\\left(x + 1 \\right)} + 5 \\log{\\left(x + 2 \\right)}\\)"
        },
        {
          "en": "\\(- 2 \\log{\\left(x + 1 \\right)} - 5 \\log{\\left(x + 2 \\right)}\\)",
          "zh": "\\(- 2 \\log{\\left(x + 1 \\right)} - 5 \\log{\\left(x + 2 \\right)}\\)"
        },
        {
          "en": "\\(4 \\log{\\left(x + 1 \\right)} + 10 \\log{\\left(x + 2 \\right)}\\)",
          "zh": "\\(4 \\log{\\left(x + 1 \\right)} + 10 \\log{\\left(x + 2 \\right)}\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Decompose as \\(\\frac{5}{x + 2} + \\frac{2}{x + 1}\\). Integrate each term as a natural logarithm.",
        "zh": "分解为 \\(\\frac{5}{x + 2} + \\frac{2}{x + 1}\\)，分别积分为自然对数。"
      }
    },
    {
      "id": "c08-review-q11",
      "question": {
        "en": "Integrate \\(3 x e^{8 x}\\), omitting C.",
        "zh": "求 \\(3 x e^{8 x}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(\\frac{3 x e^{8 x}}{4} - \\frac{3 e^{8 x}}{32}\\)",
          "zh": "\\(\\frac{3 x e^{8 x}}{4} - \\frac{3 e^{8 x}}{32}\\)"
        },
        {
          "en": "\\(\\frac{3 x e^{8 x}}{8} + x - \\frac{3 e^{8 x}}{64}\\)",
          "zh": "\\(\\frac{3 x e^{8 x}}{8} + x - \\frac{3 e^{8 x}}{64}\\)"
        },
        {
          "en": "\\(- \\frac{3 x e^{8 x}}{8} + \\frac{3 e^{8 x}}{64}\\)",
          "zh": "\\(- \\frac{3 x e^{8 x}}{8} + \\frac{3 e^{8 x}}{64}\\)"
        },
        {
          "en": "\\(\\frac{3 x e^{8 x}}{8} - \\frac{3 e^{8 x}}{64}\\)",
          "zh": "\\(\\frac{3 x e^{8 x}}{8} - \\frac{3 e^{8 x}}{64}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Take u=\\(3 x\\), dv=e^(\\(8\\)x)dx. Then du=\\(3\\)dx, v=e^(\\(8\\)x)/\\(8\\). Apply uv−∫v du.",
        "zh": "取 u=\\(3 x\\)，dv=e^(\\(8\\)x)dx，则 du=\\(3\\)dx，v=e^(\\(8\\)x)/\\(8\\)，代入 uv−∫v du。"
      }
    },
    {
      "id": "c08-review-q12",
      "question": {
        "en": "Integrate \\(13 x e^{3 x}\\), omitting C.",
        "zh": "求 \\(13 x e^{3 x}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(- \\frac{13 x e^{3 x}}{3} + \\frac{13 e^{3 x}}{9}\\)",
          "zh": "\\(- \\frac{13 x e^{3 x}}{3} + \\frac{13 e^{3 x}}{9}\\)"
        },
        {
          "en": "\\(\\frac{13 x e^{3 x}}{3} - \\frac{13 e^{3 x}}{9}\\)",
          "zh": "\\(\\frac{13 x e^{3 x}}{3} - \\frac{13 e^{3 x}}{9}\\)"
        },
        {
          "en": "\\(\\frac{26 x e^{3 x}}{3} - \\frac{26 e^{3 x}}{9}\\)",
          "zh": "\\(\\frac{26 x e^{3 x}}{3} - \\frac{26 e^{3 x}}{9}\\)"
        },
        {
          "en": "\\(\\frac{13 x e^{3 x}}{3} + x - \\frac{13 e^{3 x}}{9}\\)",
          "zh": "\\(\\frac{13 x e^{3 x}}{3} + x - \\frac{13 e^{3 x}}{9}\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Take u=\\(13 x\\), dv=e^(\\(3\\)x)dx. Then du=\\(13\\)dx, v=e^(\\(3\\)x)/\\(3\\). Apply uv−∫v du.",
        "zh": "取 u=\\(13 x\\)，dv=e^(\\(3\\)x)dx，则 du=\\(13\\)dx，v=e^(\\(3\\)x)/\\(3\\)，代入 uv−∫v du。"
      }
    },
    {
      "id": "c08-review-q13",
      "question": {
        "en": "Evaluate \\(\\int\\limits_{0}^{14} \\frac{5}{x + 14}\\, dx\\).",
        "zh": "计算 \\(\\int\\limits_{0}^{14} \\frac{5}{x + 14}\\, dx\\)。"
      },
      "options": [
        {
          "en": "\\(- 5 \\log{\\left(2 \\right)}\\)",
          "zh": "\\(- 5 \\log{\\left(2 \\right)}\\)"
        },
        {
          "en": "\\(5 \\log{\\left(2 \\right)}\\)",
          "zh": "\\(5 \\log{\\left(2 \\right)}\\)"
        },
        {
          "en": "\\(-1 + 5 \\log{\\left(2 \\right)}\\)",
          "zh": "\\(-1 + 5 \\log{\\left(2 \\right)}\\)"
        },
        {
          "en": "\\(1 + 5 \\log{\\left(2 \\right)}\\)",
          "zh": "\\(1 + 5 \\log{\\left(2 \\right)}\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "An antiderivative is \\(5 \\log{\\left(x + 14 \\right)}\\). The endpoint difference is \\(5\\)(ln(\\(28\\))−ln(\\(14\\)))=\\(5 \\log{\\left(2 \\right)}\\).",
        "zh": "原函数为 \\(5 \\log{\\left(x + 14 \\right)}\\)，上下限相减得 \\(5\\)(ln(\\(28\\))−ln(\\(14\\)))=\\(5 \\log{\\left(2 \\right)}\\)。"
      }
    },
    {
      "id": "c08-review-q14",
      "question": {
        "en": "Evaluate \\(\\int\\limits_{0}^{14} \\frac{2}{x + 14}\\, dx\\).",
        "zh": "计算 \\(\\int\\limits_{0}^{14} \\frac{2}{x + 14}\\, dx\\)。"
      },
      "options": [
        {
          "en": "\\(1 + 2 \\log{\\left(2 \\right)}\\)",
          "zh": "\\(1 + 2 \\log{\\left(2 \\right)}\\)"
        },
        {
          "en": "\\(-1 + 2 \\log{\\left(2 \\right)}\\)",
          "zh": "\\(-1 + 2 \\log{\\left(2 \\right)}\\)"
        },
        {
          "en": "\\(2 \\log{\\left(2 \\right)}\\)",
          "zh": "\\(2 \\log{\\left(2 \\right)}\\)"
        },
        {
          "en": "\\(- 2 \\log{\\left(2 \\right)}\\)",
          "zh": "\\(- 2 \\log{\\left(2 \\right)}\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "An antiderivative is \\(2 \\log{\\left(x + 14 \\right)}\\). The endpoint difference is \\(2\\)(ln(\\(28\\))−ln(\\(14\\)))=\\(2 \\log{\\left(2 \\right)}\\).",
        "zh": "原函数为 \\(2 \\log{\\left(x + 14 \\right)}\\)，上下限相减得 \\(2\\)(ln(\\(28\\))−ln(\\(14\\)))=\\(2 \\log{\\left(2 \\right)}\\)。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "Derivative of tan⁻¹ x · 1",
        "zh": "反正切函数求导 · 1"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c08-review-P01 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c08-review-P01 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Differentiate \\(\\operatorname{atan}{\\left(16 x + 5 \\right)}\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>对 \\(\\operatorname{atan}{\\left(16 x + 5 \\right)}\\) 求导。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>The inner derivative is \\(16\\); divide it by one plus the square of the inner expression.</p><p><b>Answer: \\(\\frac{16}{\\left(16 x + 5\\right)^{2} + 1}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>内函数导数为 \\(16\\)，除以内函数平方加1。</p><p><b>答案：\\(\\frac{16}{\\left(16 x + 5\\right)^{2} + 1}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Integration of 1/(x²+a²) · 2",
        "zh": "反正切型积分 · 2"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c08-review-P02 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c08-review-P02 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Integrate \\(\\frac{7}{x^{2} + 25}\\), omitting C.</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 \\(\\frac{7}{x^{2} + 25}\\) 的不定积分（省略 C）。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Factor \\(25\\) from the denominator, then substitute u=x/\\(5\\). The scale factor is \\(\\frac{7}{5}\\).</p><p><b>Answer: \\(\\frac{7 \\operatorname{atan}{\\left(\\frac{x}{5} \\right)}}{5}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>分母提出 \\(25\\)，令 u=x/\\(5\\)，最终系数为 \\(\\frac{7}{5}\\)。</p><p><b>答案：\\(\\frac{7 \\operatorname{atan}{\\left(\\frac{x}{5} \\right)}}{5}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Integration of k f′(x)/f(x) · 3",
        "zh": "对数型积分 · 3"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c08-review-P03 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c08-review-P03 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Integrate \\(\\frac{24 x}{x^{2} + 11}\\), omitting C.</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 \\(\\frac{24 x}{x^{2} + 11}\\) 的不定积分（省略 C）。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>The denominator derivative is 2x. The numerator is \\(12\\) times that derivative, so the integral is \\(12 \\log{\\left(x^{2} + 11 \\right)}\\).</p><p><b>Answer: \\(12 \\log{\\left(x^{2} + 11 \\right)}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>分母导数为 2x，分子是它的 \\(12\\) 倍，因此积分为 \\(12 \\log{\\left(x^{2} + 11 \\right)}\\)。</p><p><b>答案：\\(12 \\log{\\left(x^{2} + 11 \\right)}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Integration by substitution · 4",
        "zh": "换元积分 · 4"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c08-review-P04 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c08-review-P04 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Integrate \\(2 x \\left(x^{2} + 14\\right)^{8}\\), omitting C.</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 \\(2 x \\left(x^{2} + 14\\right)^{8}\\) 的不定积分（省略 C）。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Set u=x²+\\(14\\), du=2x dx. Integrate u^\\(8\\) to u^\\(9\\)/\\(9\\), then substitute back.</p><p><b>Answer: \\(\\frac{\\left(x^{2} + 14\\right)^{9}}{9}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>令 u=x²+\\(14\\)，du=2x dx，积分 u^\\(8\\) 得 u^\\(9\\)/\\(9\\)，再代回。</p><p><b>答案：\\(\\frac{\\left(x^{2} + 14\\right)^{9}}{9}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "The use of partial fractions in integration · 5",
        "zh": "部分分式积分 · 5"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c08-review-P05 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c08-review-P05 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Integrate \\(\\frac{9 x + 16}{\\left(x + 1\\right) \\left(x + 2\\right)}\\) for x&gt;0, omitting C.</p><p><small>Show your working.</small></p>",
        "zh": "<p>在 x&gt;0 时求 \\(\\frac{9 x + 16}{\\left(x + 1\\right) \\left(x + 2\\right)}\\) 的不定积分（省略 C）。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Decompose as \\(\\frac{2}{x + 2} + \\frac{7}{x + 1}\\). Integrate each term as a natural logarithm.</p><p><b>Answer: \\(7 \\log{\\left(x + 1 \\right)} + 2 \\log{\\left(x + 2 \\right)}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>分解为 \\(\\frac{2}{x + 2} + \\frac{7}{x + 1}\\)，分别积分为自然对数。</p><p><b>答案：\\(7 \\log{\\left(x + 1 \\right)} + 2 \\log{\\left(x + 2 \\right)}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Integration by parts · 6",
        "zh": "分部积分 · 6"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c08-review-P06 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c08-review-P06 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Integrate \\(3 x e^{15 x}\\), omitting C.</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 \\(3 x e^{15 x}\\) 的不定积分（省略 C）。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Take u=\\(3 x\\), dv=e^(\\(15\\)x)dx. Then du=\\(3\\)dx, v=e^(\\(15\\)x)/\\(15\\). Apply uv−∫v du.</p><p><b>Answer: \\(\\frac{x e^{15 x}}{5} - \\frac{e^{15 x}}{75}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>取 u=\\(3 x\\)，dv=e^(\\(15\\)x)dx，则 du=\\(3\\)dx，v=e^(\\(15\\)x)/\\(15\\)，代入 uv−∫v du。</p><p><b>答案：\\(\\frac{x e^{15 x}}{5} - \\frac{e^{15 x}}{75}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Further integration · 7",
        "zh": "综合积分 · 7"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c08-review-P07 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c08-review-P07 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Evaluate \\(\\int\\limits_{0}^{4} \\frac{5}{x + 4}\\, dx\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>计算 \\(\\int\\limits_{0}^{4} \\frac{5}{x + 4}\\, dx\\)。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>An antiderivative is \\(5 \\log{\\left(x + 4 \\right)}\\). The endpoint difference is \\(5\\)(ln(\\(8\\))−ln(\\(4\\)))=\\(5 \\log{\\left(2 \\right)}\\).</p><p><b>Answer: \\(5 \\log{\\left(2 \\right)}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>原函数为 \\(5 \\log{\\left(x + 4 \\right)}\\)，上下限相减得 \\(5\\)(ln(\\(8\\))−ln(\\(4\\)))=\\(5 \\log{\\left(2 \\right)}\\)。</p><p><b>答案：\\(5 \\log{\\left(2 \\right)}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    }
  ],
  "references": []
};
