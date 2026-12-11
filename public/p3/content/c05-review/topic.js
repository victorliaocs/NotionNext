window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c05-review"] = {
  "videos": [
    {
      "title": {
        "en": "End-of-chapter review exercise 5 · temporary S1 preview",
        "zh": "第 5 章章末复习 · S1 临时占位视频"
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
        "en": "End-of-chapter review exercise 5 · Mixed visual review",
        "zh": "第 5 章章末复习 · 综合可视化复习"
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
    "en": "<h2>End-of-chapter review exercise 5</h2><p>Review the following concepts and methods.</p><h3><a href=\"#c05-t01\">5.1 Integration of exponential functions</a></h3><p>Reverse the chain rule for an exponential with linear exponent.</p><p>\\(\\int e^{kx+c}\\,dx=\\frac1k e^{kx+c}+C\\)</p><p>Differentiate your antiderivative; include C for indefinite integrals.</p><h3><a href=\"#c05-t02\">5.2 Integration of 1/(ax+b)</a></h3><p>The logarithm is the antiderivative of a reciprocal linear expression, with an absolute value for the general domain.</p><p>\\(\\int\\frac{dx}{ax+b}=\\frac1a\\ln\\lvert ax+b\\rvert+C\\)</p><p>Differentiate your antiderivative; include C for indefinite integrals.</p><h3><a href=\"#c05-t03\">5.3 Integration of sin(ax+b), cos(ax+b) and sec²(ax+b)</a></h3><p>Reverse the trigonometric derivatives and divide by the linear inner derivative.</p><p>\\(\\int\\sin(kx+c)dx=-\\frac{\\cos(kx+c)}k+C\\)</p><p>Differentiate your antiderivative; include C for indefinite integrals.</p><h3><a href=\"#c05-t04\">5.4 Further integration of trigonometric functions</a></h3><p>Rewrite squared trigonometric functions using double-angle identities before integrating.</p><p>\\(\\sin^2 x=\\frac{1-\\cos 2x}{2}\\)</p><p>Differentiate your antiderivative; include C for indefinite integrals.</p>",
    "zh": "<h2>第 5 章章末复习</h2><p>本页复习覆盖以下知识点。</p><h3><a href=\"#c05-t01\">5.1 指数函数积分</a></h3><p>对线性指数的指数函数逆用链式法则。</p><p>\\(\\int e^{kx+c}\\,dx=\\frac1k e^{kx+c}+C\\)</p><p>对原函数求导检验；不定积分别漏 C。</p><h3><a href=\"#c05-t02\">5.2 线性式倒数积分</a></h3><p>线性式倒数的原函数为对数，一般定义域需使用绝对值。</p><p>\\(\\int\\frac{dx}{ax+b}=\\frac1a\\ln\\lvert ax+b\\rvert+C\\)</p><p>对原函数求导检验；不定积分别漏 C。</p><h3><a href=\"#c05-t03\">5.3 基本三角函数积分</a></h3><p>逆用三角函数导数公式，并除以线性内函数的导数。</p><p>\\(\\int\\sin(kx+c)dx=-\\frac{\\cos(kx+c)}k+C\\)</p><p>对原函数求导检验；不定积分别漏 C。</p><h3><a href=\"#c05-t04\">5.4 三角函数积分进阶</a></h3><p>先用二倍角公式改写三角函数的平方，再积分。</p><p>\\(\\sin^2 x=\\frac{1-\\cos 2x}{2}\\)</p><p>对原函数求导检验；不定积分别漏 C。</p>"
  },
  "quiz": [
    {
      "id": "c05-review-q01",
      "question": {
        "en": "Integrate \\(e^{8 x + 13}\\), omitting C.",
        "zh": "求 \\(e^{8 x + 13}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(x + \\frac{e^{8 x + 13}}{8}\\)",
          "zh": "\\(x + \\frac{e^{8 x + 13}}{8}\\)"
        },
        {
          "en": "\\(\\frac{e^{8 x + 13}}{8}\\)",
          "zh": "\\(\\frac{e^{8 x + 13}}{8}\\)"
        },
        {
          "en": "\\(- \\frac{e^{8 x + 13}}{8}\\)",
          "zh": "\\(- \\frac{e^{8 x + 13}}{8}\\)"
        },
        {
          "en": "\\(\\frac{e^{8 x + 13}}{4}\\)",
          "zh": "\\(\\frac{e^{8 x + 13}}{4}\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Divide the exponential by the inner derivative \\(8\\). Differentiating the result recovers the integrand.",
        "zh": "指数函数除以内函数导数 \\(8\\)，将结果求导即可还原被积函数。"
      }
    },
    {
      "id": "c05-review-q02",
      "question": {
        "en": "Integrate \\(e^{4 x + 16}\\), omitting C.",
        "zh": "求 \\(e^{4 x + 16}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(- \\frac{e^{4 x + 16}}{4}\\)",
          "zh": "\\(- \\frac{e^{4 x + 16}}{4}\\)"
        },
        {
          "en": "\\(\\frac{e^{4 x + 16}}{2}\\)",
          "zh": "\\(\\frac{e^{4 x + 16}}{2}\\)"
        },
        {
          "en": "\\(x + \\frac{e^{4 x + 16}}{4}\\)",
          "zh": "\\(x + \\frac{e^{4 x + 16}}{4}\\)"
        },
        {
          "en": "\\(\\frac{e^{4 x + 16}}{4}\\)",
          "zh": "\\(\\frac{e^{4 x + 16}}{4}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Divide the exponential by the inner derivative \\(4\\). Differentiating the result recovers the integrand.",
        "zh": "指数函数除以内函数导数 \\(4\\)，将结果求导即可还原被积函数。"
      }
    },
    {
      "id": "c05-review-q03",
      "question": {
        "en": "Integrate \\(\\frac{1}{15 x + 7}\\) for x>0, omitting C.",
        "zh": "在 x>0 时求 \\(\\frac{1}{15 x + 7}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(x + \\frac{\\log{\\left(15 x + 7 \\right)}}{15}\\)",
          "zh": "\\(x + \\frac{\\log{\\left(15 x + 7 \\right)}}{15}\\)"
        },
        {
          "en": "\\(- \\frac{\\log{\\left(15 x + 7 \\right)}}{15}\\)",
          "zh": "\\(- \\frac{\\log{\\left(15 x + 7 \\right)}}{15}\\)"
        },
        {
          "en": "\\(\\frac{2 \\log{\\left(15 x + 7 \\right)}}{15}\\)",
          "zh": "\\(\\frac{2 \\log{\\left(15 x + 7 \\right)}}{15}\\)"
        },
        {
          "en": "\\(\\frac{\\log{\\left(15 x + 7 \\right)}}{15}\\)",
          "zh": "\\(\\frac{\\log{\\left(15 x + 7 \\right)}}{15}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The derivative of ln(\\(15 x + 7\\)) is \\(\\frac{15}{15 x + 7}\\). Divide by \\(15\\).",
        "zh": "ln(\\(15 x + 7\\)) 的导数为 \\(\\frac{15}{15 x + 7}\\)，所以除以 \\(15\\)。"
      }
    },
    {
      "id": "c05-review-q04",
      "question": {
        "en": "Integrate \\(\\frac{1}{11 x + 13}\\) for x>0, omitting C.",
        "zh": "在 x>0 时求 \\(\\frac{1}{11 x + 13}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(\\frac{2 \\log{\\left(11 x + 13 \\right)}}{11}\\)",
          "zh": "\\(\\frac{2 \\log{\\left(11 x + 13 \\right)}}{11}\\)"
        },
        {
          "en": "\\(x + \\frac{\\log{\\left(11 x + 13 \\right)}}{11}\\)",
          "zh": "\\(x + \\frac{\\log{\\left(11 x + 13 \\right)}}{11}\\)"
        },
        {
          "en": "\\(- \\frac{\\log{\\left(11 x + 13 \\right)}}{11}\\)",
          "zh": "\\(- \\frac{\\log{\\left(11 x + 13 \\right)}}{11}\\)"
        },
        {
          "en": "\\(\\frac{\\log{\\left(11 x + 13 \\right)}}{11}\\)",
          "zh": "\\(\\frac{\\log{\\left(11 x + 13 \\right)}}{11}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The derivative of ln(\\(11 x + 13\\)) is \\(\\frac{11}{11 x + 13}\\). Divide by \\(11\\).",
        "zh": "ln(\\(11 x + 13\\)) 的导数为 \\(\\frac{11}{11 x + 13}\\)，所以除以 \\(11\\)。"
      }
    },
    {
      "id": "c05-review-q05",
      "question": {
        "en": "Integrate \\(\\sin{\\left(8 x + 7 \\right)}\\), omitting C.",
        "zh": "求 \\(\\sin{\\left(8 x + 7 \\right)}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(x - \\frac{\\cos{\\left(8 x + 7 \\right)}}{8}\\)",
          "zh": "\\(x - \\frac{\\cos{\\left(8 x + 7 \\right)}}{8}\\)"
        },
        {
          "en": "\\(\\frac{\\cos{\\left(8 x + 7 \\right)}}{8}\\)",
          "zh": "\\(\\frac{\\cos{\\left(8 x + 7 \\right)}}{8}\\)"
        },
        {
          "en": "\\(- \\frac{\\cos{\\left(8 x + 7 \\right)}}{4}\\)",
          "zh": "\\(- \\frac{\\cos{\\left(8 x + 7 \\right)}}{4}\\)"
        },
        {
          "en": "\\(- \\frac{\\cos{\\left(8 x + 7 \\right)}}{8}\\)",
          "zh": "\\(- \\frac{\\cos{\\left(8 x + 7 \\right)}}{8}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The derivative of cosine is negative sine. Divide by \\(8\\) and change sign.",
        "zh": "余弦的导数为负正弦；除以 \\(8\\) 并变号。"
      }
    },
    {
      "id": "c05-review-q06",
      "question": {
        "en": "Integrate \\(\\sin{\\left(4 x + 7 \\right)}\\), omitting C.",
        "zh": "求 \\(\\sin{\\left(4 x + 7 \\right)}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(\\frac{\\cos{\\left(4 x + 7 \\right)}}{4}\\)",
          "zh": "\\(\\frac{\\cos{\\left(4 x + 7 \\right)}}{4}\\)"
        },
        {
          "en": "\\(x - \\frac{\\cos{\\left(4 x + 7 \\right)}}{4}\\)",
          "zh": "\\(x - \\frac{\\cos{\\left(4 x + 7 \\right)}}{4}\\)"
        },
        {
          "en": "\\(- \\frac{\\cos{\\left(4 x + 7 \\right)}}{2}\\)",
          "zh": "\\(- \\frac{\\cos{\\left(4 x + 7 \\right)}}{2}\\)"
        },
        {
          "en": "\\(- \\frac{\\cos{\\left(4 x + 7 \\right)}}{4}\\)",
          "zh": "\\(- \\frac{\\cos{\\left(4 x + 7 \\right)}}{4}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The derivative of cosine is negative sine. Divide by \\(4\\) and change sign.",
        "zh": "余弦的导数为负正弦；除以 \\(4\\) 并变号。"
      }
    },
    {
      "id": "c05-review-q07",
      "question": {
        "en": "Integrate \\(12 \\sin^{2}{\\left(8 x \\right)}\\), omitting C.",
        "zh": "求 \\(12 \\sin^{2}{\\left(8 x \\right)}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(7 x - \\frac{3 \\sin{\\left(16 x \\right)}}{8}\\)",
          "zh": "\\(7 x - \\frac{3 \\sin{\\left(16 x \\right)}}{8}\\)"
        },
        {
          "en": "\\(12 x - \\frac{3 \\sin{\\left(16 x \\right)}}{4}\\)",
          "zh": "\\(12 x - \\frac{3 \\sin{\\left(16 x \\right)}}{4}\\)"
        },
        {
          "en": "\\(- 6 x + \\frac{3 \\sin{\\left(16 x \\right)}}{8}\\)",
          "zh": "\\(- 6 x + \\frac{3 \\sin{\\left(16 x \\right)}}{8}\\)"
        },
        {
          "en": "\\(6 x - \\frac{3 \\sin{\\left(16 x \\right)}}{8}\\)",
          "zh": "\\(6 x - \\frac{3 \\sin{\\left(16 x \\right)}}{8}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Rewrite the integrand as \\(6 - 6 \\cos{\\left(16 x \\right)}\\). Integrate the constant and cosine separately.",
        "zh": "改写为 \\(6 - 6 \\cos{\\left(16 x \\right)}\\)，分别积分常数项和余弦项。"
      }
    },
    {
      "id": "c05-review-q08",
      "question": {
        "en": "Integrate \\(5 \\sin^{2}{\\left(15 x \\right)}\\), omitting C.",
        "zh": "求 \\(5 \\sin^{2}{\\left(15 x \\right)}\\) 的不定积分（省略 C）。"
      },
      "options": [
        {
          "en": "\\(\\frac{5 x}{2} - \\frac{\\sin{\\left(30 x \\right)}}{12}\\)",
          "zh": "\\(\\frac{5 x}{2} - \\frac{\\sin{\\left(30 x \\right)}}{12}\\)"
        },
        {
          "en": "\\(\\frac{7 x}{2} - \\frac{\\sin{\\left(30 x \\right)}}{12}\\)",
          "zh": "\\(\\frac{7 x}{2} - \\frac{\\sin{\\left(30 x \\right)}}{12}\\)"
        },
        {
          "en": "\\(5 x - \\frac{\\sin{\\left(30 x \\right)}}{6}\\)",
          "zh": "\\(5 x - \\frac{\\sin{\\left(30 x \\right)}}{6}\\)"
        },
        {
          "en": "\\(- \\frac{5 x}{2} + \\frac{\\sin{\\left(30 x \\right)}}{12}\\)",
          "zh": "\\(- \\frac{5 x}{2} + \\frac{\\sin{\\left(30 x \\right)}}{12}\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Rewrite the integrand as \\(\\frac{5}{2} - \\frac{5 \\cos{\\left(30 x \\right)}}{2}\\). Integrate the constant and cosine separately.",
        "zh": "改写为 \\(\\frac{5}{2} - \\frac{5 \\cos{\\left(30 x \\right)}}{2}\\)，分别积分常数项和余弦项。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "Integration of exponential functions · 1",
        "zh": "指数函数积分 · 1"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c05-review-P01 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c05-review-P01 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Integrate \\(e^{14 x + 8}\\), omitting C.</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 \\(e^{14 x + 8}\\) 的不定积分（省略 C）。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Divide the exponential by the inner derivative \\(14\\). Differentiating the result recovers the integrand.</p><p><b>Answer: \\(\\frac{e^{14 x + 8}}{14}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>指数函数除以内函数导数 \\(14\\)，将结果求导即可还原被积函数。</p><p><b>答案：\\(\\frac{e^{14 x + 8}}{14}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Integration of 1/(ax+b) · 2",
        "zh": "线性式倒数积分 · 2"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c05-review-P02 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c05-review-P02 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Integrate \\(\\frac{1}{9 x + 15}\\) for x&gt;0, omitting C.</p><p><small>Show your working.</small></p>",
        "zh": "<p>在 x&gt;0 时求 \\(\\frac{1}{9 x + 15}\\) 的不定积分（省略 C）。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>The derivative of ln(\\(9 x + 15\\)) is \\(\\frac{9}{9 x + 15}\\). Divide by \\(9\\).</p><p><b>Answer: \\(\\frac{\\log{\\left(9 x + 15 \\right)}}{9}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>ln(\\(9 x + 15\\)) 的导数为 \\(\\frac{9}{9 x + 15}\\)，所以除以 \\(9\\)。</p><p><b>答案：\\(\\frac{\\log{\\left(9 x + 15 \\right)}}{9}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Integration of sin(ax+b), cos(ax+b) and sec²(ax+b) · 3",
        "zh": "基本三角函数积分 · 3"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c05-review-P03 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c05-review-P03 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Integrate \\(\\sin{\\left(6 x + 5 \\right)}\\), omitting C.</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 \\(\\sin{\\left(6 x + 5 \\right)}\\) 的不定积分（省略 C）。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>The derivative of cosine is negative sine. Divide by \\(6\\) and change sign.</p><p><b>Answer: \\(- \\frac{\\cos{\\left(6 x + 5 \\right)}}{6}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>余弦的导数为负正弦；除以 \\(6\\) 并变号。</p><p><b>答案：\\(- \\frac{\\cos{\\left(6 x + 5 \\right)}}{6}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Further integration of trigonometric functions · 4",
        "zh": "三角函数积分进阶 · 4"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c05-review-P04 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c05-review-P04 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Integrate \\(15 \\sin^{2}{\\left(4 x \\right)}\\), omitting C.</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 \\(15 \\sin^{2}{\\left(4 x \\right)}\\) 的不定积分（省略 C）。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Rewrite the integrand as \\(\\frac{15}{2} - \\frac{15 \\cos{\\left(8 x \\right)}}{2}\\). Integrate the constant and cosine separately.</p><p><b>Answer: \\(\\frac{15 x}{2} - \\frac{15 \\sin{\\left(8 x \\right)}}{16}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>改写为 \\(\\frac{15}{2} - \\frac{15 \\cos{\\left(8 x \\right)}}{2}\\)，分别积分常数项和余弦项。</p><p><b>答案：\\(\\frac{15 x}{2} - \\frac{15 \\sin{\\left(8 x \\right)}}{16}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    }
  ],
  "references": []
};
