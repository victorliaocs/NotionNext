window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c07-review"] = {
  "videos": [
    {
      "title": {
        "en": "End-of-chapter review exercise 7 · temporary S1 preview",
        "zh": "第 7 章章末复习 · S1 临时占位视频"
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
        "en": "End-of-chapter review exercise 7 · Mixed visual review",
        "zh": "第 7 章章末复习 · 综合可视化复习"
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
    "en": "<h2>End-of-chapter review exercise 7</h2><p>Review the following concepts and methods.</p><h3><a href=\"#c07-t01\">7.1 Improper algebraic fractions</a></h3><p>Divide before decomposing when the numerator degree is at least the denominator degree.</p><p>\\(\\frac{P}{Q}=S+\\frac RQ,\\quad\\deg R<\\deg Q\\)</p><p>Check denominator restrictions and the interval of convergence.</p><h3><a href=\"#c07-t02\">7.2 Partial fractions</a></h3><p>Clear denominators and compare coefficients or substitute roots of the denominator.</p><p>\\(\\frac{P(x)}{(x+p)(x+q)}=\\frac A{x+p}+\\frac B{x+q}\\)</p><p>Check denominator restrictions and the interval of convergence.</p><h3><a href=\"#c07-t03\">7.3 Binomial expansion of (1+x)^n for non-positive-integer exponents</a></h3><p>Use generalized binomial coefficients; the infinite series converges for modulus of x less than 1.</p><p>\\((1+x)^n=1+nx+\\frac{n(n-1)}2x^2+\\cdots\\)</p><p>Check denominator restrictions and the interval of convergence.</p><h3><a href=\"#c07-t04\">7.4 Binomial expansion of (a+x)^n</a></h3><p>Factor out the constant before applying the generalized expansion.</p><p>\\((c+x)^n=c^n(1+x/c)^n\\)</p><p>Check denominator restrictions and the interval of convergence.</p><h3><a href=\"#c07-t05\">7.5 Partial fractions and binomial expansions</a></h3><p>Decompose rational functions, expand each part about zero, then add matching powers.</p><p>\\(\\frac1{1-kx}=1+kx+k^2x^2+\\cdots\\)</p><p>Check denominator restrictions and the interval of convergence.</p>",
    "zh": "<h2>第 7 章章末复习</h2><p>本页复习覆盖以下知识点。</p><h3><a href=\"#c07-t01\">7.1 假分式</a></h3><p>分子次数不小于分母次数时，先做多项式除法，再分解。</p><p>\\(\\frac{P}{Q}=S+\\frac RQ,\\quad\\deg R<\\deg Q\\)</p><p>检查分母限制条件及展开的收敛区间。</p><h3><a href=\"#c07-t02\">7.2 部分分式</a></h3><p>通分消去分母，再比较系数或代入分母的根。</p><p>\\(\\frac{P(x)}{(x+p)(x+q)}=\\frac A{x+p}+\\frac B{x+q}\\)</p><p>检查分母限制条件及展开的收敛区间。</p><h3><a href=\"#c07-t03\">7.3 广义二项式展开</a></h3><p>使用广义二项式系数；无穷展开在绝对值小于1 内收敛。</p><p>\\((1+x)^n=1+nx+\\frac{n(n-1)}2x^2+\\cdots\\)</p><p>检查分母限制条件及展开的收敛区间。</p><h3><a href=\"#c07-t04\">7.4 一般形式的广义二项式展开</a></h3><p>先提出常数，再使用广义二项式展开。</p><p>\\((c+x)^n=c^n(1+x/c)^n\\)</p><p>检查分母限制条件及展开的收敛区间。</p><h3><a href=\"#c07-t05\">7.5 部分分式与二项式展开</a></h3><p>分解有理式，对每部分在零点附近展开，再合并同次幂。</p><p>\\(\\frac1{1-kx}=1+kx+k^2x^2+\\cdots\\)</p><p>检查分母限制条件及展开的收敛区间。</p>"
  },
  "quiz": [
    {
      "id": "c07-review-q01",
      "question": {
        "en": "Find the polynomial part of \\(\\frac{x^{2} + 14 x + 46}{x + 5}\\).",
        "zh": "求 \\(\\frac{x^{2} + 14 x + 46}{x + 5}\\) 的多项式部分。"
      },
      "options": [
        {
          "en": "\\(2 x + 18\\)",
          "zh": "\\(2 x + 18\\)"
        },
        {
          "en": "\\(2 x + 9\\)",
          "zh": "\\(2 x + 9\\)"
        },
        {
          "en": "\\(- x - 9\\)",
          "zh": "\\(- x - 9\\)"
        },
        {
          "en": "\\(x + 9\\)",
          "zh": "\\(x + 9\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The numerator equals \\(\\left(x + 5\\right) \\left(x + 9\\right)\\)+1. Divide to obtain \\(x + 9\\) plus 1/(x+\\(5\\)).",
        "zh": "分子等于 \\(\\left(x + 5\\right) \\left(x + 9\\right)\\)+1，除法得 \\(x + 9\\) 加 1/(x+\\(5\\))。"
      }
    },
    {
      "id": "c07-review-q02",
      "question": {
        "en": "Find the polynomial part of \\(\\frac{x^{2} + 23 x + 121}{x + 8}\\).",
        "zh": "求 \\(\\frac{x^{2} + 23 x + 121}{x + 8}\\) 的多项式部分。"
      },
      "options": [
        {
          "en": "\\(2 x + 15\\)",
          "zh": "\\(2 x + 15\\)"
        },
        {
          "en": "\\(2 x + 30\\)",
          "zh": "\\(2 x + 30\\)"
        },
        {
          "en": "\\(x + 15\\)",
          "zh": "\\(x + 15\\)"
        },
        {
          "en": "\\(- x - 15\\)",
          "zh": "\\(- x - 15\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The numerator equals \\(\\left(x + 8\\right) \\left(x + 15\\right)\\)+1. Divide to obtain \\(x + 15\\) plus 1/(x+\\(8\\)).",
        "zh": "分子等于 \\(\\left(x + 8\\right) \\left(x + 15\\right)\\)+1，除法得 \\(x + 15\\) 加 1/(x+\\(8\\))。"
      }
    },
    {
      "id": "c07-review-q03",
      "question": {
        "en": "Find A if \\(\\frac{25 x + 34}{\\left(x + 1\\right) \\left(x + 2\\right)}\\)=A/(x+1)+B/(x+2).",
        "zh": "若 \\(\\frac{25 x + 34}{\\left(x + 1\\right) \\left(x + 2\\right)}\\)=A/(x+1)+B/(x+2)，求 A。"
      },
      "options": [
        {
          "en": "\\(-9\\)",
          "zh": "\\(-9\\)"
        },
        {
          "en": "\\(8\\)",
          "zh": "\\(8\\)"
        },
        {
          "en": "\\(9\\)",
          "zh": "\\(9\\)"
        },
        {
          "en": "\\(10\\)",
          "zh": "\\(10\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Multiply by (x+1)(x+2) and set x=−1; the term containing B vanishes, giving A=\\(9\\).",
        "zh": "两边乘 (x+1)(x+2)，令 x=−1，含 B 的项消失，得 A=\\(9\\)。"
      }
    },
    {
      "id": "c07-review-q04",
      "question": {
        "en": "Find A if \\(\\frac{23 x + 38}{\\left(x + 1\\right) \\left(x + 2\\right)}\\)=A/(x+1)+B/(x+2).",
        "zh": "若 \\(\\frac{23 x + 38}{\\left(x + 1\\right) \\left(x + 2\\right)}\\)=A/(x+1)+B/(x+2)，求 A。"
      },
      "options": [
        {
          "en": "\\(15\\)",
          "zh": "\\(15\\)"
        },
        {
          "en": "\\(14\\)",
          "zh": "\\(14\\)"
        },
        {
          "en": "\\(16\\)",
          "zh": "\\(16\\)"
        },
        {
          "en": "\\(-15\\)",
          "zh": "\\(-15\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Multiply by (x+1)(x+2) and set x=−1; the term containing B vanishes, giving A=\\(15\\).",
        "zh": "两边乘 (x+1)(x+2)，令 x=−1，含 B 的项消失，得 A=\\(15\\)。"
      }
    },
    {
      "id": "c07-review-q05",
      "question": {
        "en": "Find the coefficient of x² in \\(\\frac{1}{\\left(x + 1\\right)^{5}}\\).",
        "zh": "求 \\(\\frac{1}{\\left(x + 1\\right)^{5}}\\) 展开式中 x² 的系数。"
      },
      "options": [
        {
          "en": "\\(-15\\)",
          "zh": "\\(-15\\)"
        },
        {
          "en": "\\(15\\)",
          "zh": "\\(15\\)"
        },
        {
          "en": "\\(16\\)",
          "zh": "\\(16\\)"
        },
        {
          "en": "\\(14\\)",
          "zh": "\\(14\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Use n(n−1)/2 with n=\\(-5\\), giving \\(15\\).",
        "zh": "令 n=\\(-5\\)，使用 n(n−1)/2，得 \\(15\\)."
      }
    },
    {
      "id": "c07-review-q06",
      "question": {
        "en": "Find the coefficient of x² in \\(\\frac{1}{\\left(x + 1\\right)^{3}}\\).",
        "zh": "求 \\(\\frac{1}{\\left(x + 1\\right)^{3}}\\) 展开式中 x² 的系数。"
      },
      "options": [
        {
          "en": "\\(6\\)",
          "zh": "\\(6\\)"
        },
        {
          "en": "\\(-6\\)",
          "zh": "\\(-6\\)"
        },
        {
          "en": "\\(7\\)",
          "zh": "\\(7\\)"
        },
        {
          "en": "\\(5\\)",
          "zh": "\\(5\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Use n(n−1)/2 with n=\\(-3\\), giving \\(6\\).",
        "zh": "令 n=\\(-3\\)，使用 n(n−1)/2，得 \\(6\\)."
      }
    },
    {
      "id": "c07-review-q07",
      "question": {
        "en": "Find the coefficient of x in \\(\\frac{1}{\\left(x + 14\\right)^{13}}\\).",
        "zh": "求 \\(\\frac{1}{\\left(x + 14\\right)^{13}}\\) 展开式中 x 的系数。"
      },
      "options": [
        {
          "en": "\\(\\frac{13}{11112006825558016}\\)",
          "zh": "\\(\\frac{13}{11112006825558016}\\)"
        },
        {
          "en": "\\(\\frac{11112006825558003}{11112006825558016}\\)",
          "zh": "\\(\\frac{11112006825558003}{11112006825558016}\\)"
        },
        {
          "en": "\\(- \\frac{11112006825558029}{11112006825558016}\\)",
          "zh": "\\(- \\frac{11112006825558029}{11112006825558016}\\)"
        },
        {
          "en": "\\(- \\frac{13}{11112006825558016}\\)",
          "zh": "\\(- \\frac{13}{11112006825558016}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Factor out \\(\\frac{1}{793714773254144}\\) and use the linear coefficient −\\(13\\)/\\(14\\). Their product is \\(- \\frac{13}{11112006825558016}\\).",
        "zh": "提出 \\(\\frac{1}{793714773254144}\\)，一次项系数为 −\\(13\\)/\\(14\\)，相乘得 \\(- \\frac{13}{11112006825558016}\\)。"
      }
    },
    {
      "id": "c07-review-q08",
      "question": {
        "en": "Find the coefficient of x in \\(\\frac{1}{\\left(x + 4\\right)^{13}}\\).",
        "zh": "求 \\(\\frac{1}{\\left(x + 4\\right)^{13}}\\) 展开式中 x 的系数。"
      },
      "options": [
        {
          "en": "\\(\\frac{13}{268435456}\\)",
          "zh": "\\(\\frac{13}{268435456}\\)"
        },
        {
          "en": "\\(- \\frac{13}{268435456}\\)",
          "zh": "\\(- \\frac{13}{268435456}\\)"
        },
        {
          "en": "\\(- \\frac{268435469}{268435456}\\)",
          "zh": "\\(- \\frac{268435469}{268435456}\\)"
        },
        {
          "en": "\\(\\frac{268435443}{268435456}\\)",
          "zh": "\\(\\frac{268435443}{268435456}\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Factor out \\(\\frac{1}{67108864}\\) and use the linear coefficient −\\(13\\)/\\(4\\). Their product is \\(- \\frac{13}{268435456}\\).",
        "zh": "提出 \\(\\frac{1}{67108864}\\)，一次项系数为 −\\(13\\)/\\(4\\)，相乘得 \\(- \\frac{13}{268435456}\\)。"
      }
    },
    {
      "id": "c07-review-q09",
      "question": {
        "en": "Find the coefficient of x in \\(\\frac{16}{x + 1} + \\frac{3}{1 - x}\\).",
        "zh": "求 \\(\\frac{16}{x + 1} + \\frac{3}{1 - x}\\) 展开式中 x 的系数。"
      },
      "options": [
        {
          "en": "\\(-14\\)",
          "zh": "\\(-14\\)"
        },
        {
          "en": "\\(-13\\)",
          "zh": "\\(-13\\)"
        },
        {
          "en": "\\(-12\\)",
          "zh": "\\(-12\\)"
        },
        {
          "en": "\\(13\\)",
          "zh": "\\(13\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The first fraction contributes \\(3\\) and the second contributes \\(-16\\), so add to obtain \\(-13\\).",
        "zh": "第一项贡献 \\(3\\)，第二项贡献 \\(-16\\)，相加得 \\(-13\\)。"
      }
    },
    {
      "id": "c07-review-q10",
      "question": {
        "en": "Find the coefficient of x in \\(\\frac{9}{x + 1} + \\frac{15}{1 - x}\\).",
        "zh": "求 \\(\\frac{9}{x + 1} + \\frac{15}{1 - x}\\) 展开式中 x 的系数。"
      },
      "options": [
        {
          "en": "\\(5\\)",
          "zh": "\\(5\\)"
        },
        {
          "en": "\\(6\\)",
          "zh": "\\(6\\)"
        },
        {
          "en": "\\(-6\\)",
          "zh": "\\(-6\\)"
        },
        {
          "en": "\\(7\\)",
          "zh": "\\(7\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The first fraction contributes \\(15\\) and the second contributes \\(-9\\), so add to obtain \\(6\\).",
        "zh": "第一项贡献 \\(15\\)，第二项贡献 \\(-9\\)，相加得 \\(6\\)。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "Improper algebraic fractions · 1",
        "zh": "假分式 · 1"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c07-review-P01 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c07-review-P01 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the polynomial part of \\(\\frac{x^{2} + 27 x + 177}{x + 16}\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 \\(\\frac{x^{2} + 27 x + 177}{x + 16}\\) 的多项式部分。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>The numerator equals \\(\\left(x + 11\\right) \\left(x + 16\\right)\\)+1. Divide to obtain \\(x + 11\\) plus 1/(x+\\(16\\)).</p><p><b>Answer: \\(x + 11\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>分子等于 \\(\\left(x + 11\\right) \\left(x + 16\\right)\\)+1，除法得 \\(x + 11\\) 加 1/(x+\\(16\\))。</p><p><b>答案：\\(x + 11\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Partial fractions · 2",
        "zh": "部分分式 · 2"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c07-review-P02 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c07-review-P02 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find A if \\(\\frac{20 x + 33}{\\left(x + 1\\right) \\left(x + 2\\right)}\\)=A/(x+1)+B/(x+2).</p><p><small>Show your working.</small></p>",
        "zh": "<p>若 \\(\\frac{20 x + 33}{\\left(x + 1\\right) \\left(x + 2\\right)}\\)=A/(x+1)+B/(x+2)，求 A。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Multiply by (x+1)(x+2) and set x=−1; the term containing B vanishes, giving A=\\(13\\).</p><p><b>Answer: \\(13\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>两边乘 (x+1)(x+2)，令 x=−1，含 B 的项消失，得 A=\\(13\\)。</p><p><b>答案：\\(13\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Binomial expansion of (1+x)^n for non-positive-integer exponents · 3",
        "zh": "广义二项式展开 · 3"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c07-review-P03 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c07-review-P03 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the coefficient of x² in \\(\\frac{1}{\\left(x + 1\\right)^{4}}\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 \\(\\frac{1}{\\left(x + 1\\right)^{4}}\\) 展开式中 x² 的系数。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Use n(n−1)/2 with n=\\(-4\\), giving \\(10\\).</p><p><b>Answer: \\(10\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>令 n=\\(-4\\)，使用 n(n−1)/2，得 \\(10\\).</p><p><b>答案：\\(10\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Binomial expansion of (a+x)^n · 4",
        "zh": "一般形式的广义二项式展开 · 4"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c07-review-P04 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c07-review-P04 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the coefficient of x in \\(\\frac{1}{\\left(x + 12\\right)^{6}}\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 \\(\\frac{1}{\\left(x + 12\\right)^{6}}\\) 展开式中 x 的系数。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Factor out \\(\\frac{1}{2985984}\\) and use the linear coefficient −\\(6\\)/\\(12\\). Their product is \\(- \\frac{1}{5971968}\\).</p><p><b>Answer: \\(- \\frac{1}{5971968}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>提出 \\(\\frac{1}{2985984}\\)，一次项系数为 −\\(6\\)/\\(12\\)，相乘得 \\(- \\frac{1}{5971968}\\)。</p><p><b>答案：\\(- \\frac{1}{5971968}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Partial fractions and binomial expansions · 5",
        "zh": "部分分式与二项式展开 · 5"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c07-review-P05 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c07-review-P05 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the coefficient of x in \\(\\frac{9}{x + 1} + \\frac{6}{1 - x}\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 \\(\\frac{9}{x + 1} + \\frac{6}{1 - x}\\) 展开式中 x 的系数。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>The first fraction contributes \\(6\\) and the second contributes \\(-9\\), so add to obtain \\(-3\\).</p><p><b>Answer: \\(-3\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>第一项贡献 \\(6\\)，第二项贡献 \\(-9\\)，相加得 \\(-3\\)。</p><p><b>答案：\\(-3\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    }
  ],
  "references": []
};
