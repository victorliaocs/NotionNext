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
        "en": "Placeholder from S1 (cumulative frequency graphs). This is not a P1 teaching video; replace with the matching P1 video before public release.",
        "zh": "借用 S1 累积频数图视频占位，并非 P1 本课视频；正式发布前请替换成相应 P1 视频。"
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
    "en": "<h2>End-of-chapter review exercise 7</h2><p>Review the following concepts and methods.</p><h3><a href=\"#c07-t01\">7.1 Derivatives and gradient functions</a></h3><p>The derivative is the limiting gradient of a secant; for powers multiply by the exponent and reduce it by one.</p><p>\\(f\\prime(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}h,\\quad (x^n)\\prime=nx^{n-1}\\)</p><p>The derivative of a constant is zero.</p><h3><a href=\"#c07-t02\">7.2 The chain rule</a></h3><p>For a composite function differentiate the outside with the inside unchanged, then multiply by the derivative of the inside.</p><p>\\(\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\)</p><p>Remember the derivative of the inner expression.</p><h3><a href=\"#c07-t03\">7.3 Tangents and normals</a></h3><p>The tangent gradient at x=p is f′(p); the normal gradient is its negative reciprocal when nonzero.</p><p>\\(y-f(p)=f\\prime(p)(x-p),\\quad m_N=-1/f\\prime(p)\\)</p><p>Use the original function to obtain the point, not its derivative.</p><h3><a href=\"#c07-t04\">7.4 Second derivatives</a></h3><p>The second derivative is the derivative of the first derivative; it describes the rate of change of gradient.</p><p>\\(f\\prime\\prime(x)=\\frac{d^2y}{dx^2}\\)</p><p>Do not square the first derivative.</p>",
    "zh": "<h2>第 7 章章末复习</h2><p>本页复习覆盖以下知识点。</p><h3><a href=\"#c07-t01\">7.1 导数与斜率函数</a></h3><p>导数是割线斜率的极限；幂函数求导时指数作为系数，指数减一。</p><p>\\(f\\prime(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}h,\\quad (x^n)\\prime=nx^{n-1}\\)</p><p>常数的导数为零。</p><h3><a href=\"#c07-t02\">7.2 链式法则</a></h3><p>复合函数求导先求外函数导数并保留内函数，再乘内函数导数。</p><p>\\(\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}\\)</p><p>不要漏乘内函数导数。</p><h3><a href=\"#c07-t03\">7.3 切线与法线</a></h3><p>x=p 处切线斜率为 f′(p)；不为零时法线斜率为其负倒数。</p><p>\\(y-f(p)=f\\prime(p)(x-p),\\quad m_N=-1/f\\prime(p)\\)</p><p>用原函数求切点坐标，不是导数。</p><h3><a href=\"#c07-t04\">7.4 二阶导数</a></h3><p>二阶导数是一阶导数的导数，刻画斜率的变化率。</p><p>\\(f\\prime\\prime(x)=\\frac{d^2y}{dx^2}\\)</p><p>二阶导数不是一阶导数的平方。</p>"
  },
  "quiz": [
    {
      "id": "c07-review-q01",
      "question": {
        "en": "Differentiate \\(5 x^{3} + 9 x + 2\\) with respect to x.",
        "zh": "求 \\(5 x^{3} + 9 x + 2\\) 关于 x 的导数。"
      },
      "options": [
        {
          "en": "\\(15 x^{2} + 11\\)",
          "zh": "\\(15 x^{2} + 11\\)"
        },
        {
          "en": "\\(15 x^{3} + 9\\)",
          "zh": "\\(15 x^{3} + 9\\)"
        },
        {
          "en": "\\(5 x^{2} + 9\\)",
          "zh": "\\(5 x^{2} + 9\\)"
        },
        {
          "en": "\\(15 x^{2} + 9\\)",
          "zh": "\\(15 x^{2} + 9\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Differentiate term by term: ax³ gives 3ax², bx gives b, and 2 gives zero. Result: \\(15 x^{2} + 9\\).",
        "zh": "逐项求导：ax³ 得 3ax²，bx 得 b，常数 2 得零，故为 \\(15 x^{2} + 9\\)。"
      }
    },
    {
      "id": "c07-review-q02",
      "question": {
        "en": "Differentiate \\(8 x^{3} + 15 x + 2\\) with respect to x.",
        "zh": "求 \\(8 x^{3} + 15 x + 2\\) 关于 x 的导数。"
      },
      "options": [
        {
          "en": "\\(24 x^{3} + 15\\)",
          "zh": "\\(24 x^{3} + 15\\)"
        },
        {
          "en": "\\(24 x^{2} + 17\\)",
          "zh": "\\(24 x^{2} + 17\\)"
        },
        {
          "en": "\\(24 x^{2} + 15\\)",
          "zh": "\\(24 x^{2} + 15\\)"
        },
        {
          "en": "\\(8 x^{2} + 15\\)",
          "zh": "\\(8 x^{2} + 15\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Differentiate term by term: ax³ gives 3ax², bx gives b, and 2 gives zero. Result: \\(24 x^{2} + 15\\).",
        "zh": "逐项求导：ax³ 得 3ax²，bx 得 b，常数 2 得零，故为 \\(24 x^{2} + 15\\)。"
      }
    },
    {
      "id": "c07-review-q03",
      "question": {
        "en": "Differentiate \\(\\left(10 x + 6\\right)^{3}\\).",
        "zh": "求 \\(\\left(10 x + 6\\right)^{3}\\) 的导数。"
      },
      "options": [
        {
          "en": "\\(3 \\left(10 x + 6\\right)^{2}\\)",
          "zh": "\\(3 \\left(10 x + 6\\right)^{2}\\)"
        },
        {
          "en": "\\(30 \\left(10 x + 6\\right)^{3}\\)",
          "zh": "\\(30 \\left(10 x + 6\\right)^{3}\\)"
        },
        {
          "en": "\\(30 \\left(10 x + 6\\right)^{2}\\)",
          "zh": "\\(30 \\left(10 x + 6\\right)^{2}\\)"
        },
        {
          "en": "\\(10 \\left(10 x + 6\\right)^{2}\\)",
          "zh": "\\(10 \\left(10 x + 6\\right)^{2}\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Let u=\\(10 x + 6\\), so du/dx=\\(10\\). Multiply 3u² by \\(10\\) to obtain \\(30 \\left(10 x + 6\\right)^{2}\\).",
        "zh": "令 u=\\(10 x + 6\\)，du/dx=\\(10\\)，将 3u² 乘 \\(10\\) 得 \\(30 \\left(10 x + 6\\right)^{2}\\)。"
      }
    },
    {
      "id": "c07-review-q04",
      "question": {
        "en": "Differentiate \\(\\left(2 x + 16\\right)^{3}\\).",
        "zh": "求 \\(\\left(2 x + 16\\right)^{3}\\) 的导数。"
      },
      "options": [
        {
          "en": "\\(6 \\left(2 x + 16\\right)^{2}\\)",
          "zh": "\\(6 \\left(2 x + 16\\right)^{2}\\)"
        },
        {
          "en": "\\(6 \\left(2 x + 16\\right)^{3}\\)",
          "zh": "\\(6 \\left(2 x + 16\\right)^{3}\\)"
        },
        {
          "en": "\\(2 \\left(2 x + 16\\right)^{2}\\)",
          "zh": "\\(2 \\left(2 x + 16\\right)^{2}\\)"
        },
        {
          "en": "\\(3 \\left(2 x + 16\\right)^{2}\\)",
          "zh": "\\(3 \\left(2 x + 16\\right)^{2}\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Let u=\\(2 x + 16\\), so du/dx=\\(2\\). Multiply 3u² by \\(2\\) to obtain \\(6 \\left(2 x + 16\\right)^{2}\\).",
        "zh": "令 u=\\(2 x + 16\\)，du/dx=\\(2\\)，将 3u² 乘 \\(2\\) 得 \\(6 \\left(2 x + 16\\right)^{2}\\)。"
      }
    },
    {
      "id": "c07-review-q05",
      "question": {
        "en": "Find the normal gradient to y=\\(x^{2} + 16\\) at x=\\(7\\).",
        "zh": "求 y=\\(x^{2} + 16\\) 在 x=\\(7\\) 处的法线斜率。"
      },
      "options": [
        {
          "en": "\\(\\frac{1}{14}\\)",
          "zh": "\\(\\frac{1}{14}\\)"
        },
        {
          "en": "\\(- \\frac{1}{14}\\)",
          "zh": "\\(- \\frac{1}{14}\\)"
        },
        {
          "en": "\\(14\\)",
          "zh": "\\(14\\)"
        },
        {
          "en": "\\(-14\\)",
          "zh": "\\(-14\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The tangent gradient is 2x=\\(14\\). Take its negative reciprocal: \\(- \\frac{1}{14}\\).",
        "zh": "切线斜率为 2x=\\(14\\)，取负倒数得 \\(- \\frac{1}{14}\\)。"
      }
    },
    {
      "id": "c07-review-q06",
      "question": {
        "en": "Find the normal gradient to y=\\(x^{2} + 4\\) at x=\\(14\\).",
        "zh": "求 y=\\(x^{2} + 4\\) 在 x=\\(14\\) 处的法线斜率。"
      },
      "options": [
        {
          "en": "\\(- \\frac{1}{28}\\)",
          "zh": "\\(- \\frac{1}{28}\\)"
        },
        {
          "en": "\\(\\frac{1}{28}\\)",
          "zh": "\\(\\frac{1}{28}\\)"
        },
        {
          "en": "\\(28\\)",
          "zh": "\\(28\\)"
        },
        {
          "en": "\\(-28\\)",
          "zh": "\\(-28\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "The tangent gradient is 2x=\\(28\\). Take its negative reciprocal: \\(- \\frac{1}{28}\\).",
        "zh": "切线斜率为 2x=\\(28\\)，取负倒数得 \\(- \\frac{1}{28}\\)。"
      }
    },
    {
      "id": "c07-review-q07",
      "question": {
        "en": "Find the second derivative of \\(14 x^{4} + 13 x^{2}\\).",
        "zh": "求 \\(14 x^{4} + 13 x^{2}\\) 的二阶导数。"
      },
      "options": [
        {
          "en": "\\(56 x^{3} + 26 x\\)",
          "zh": "\\(56 x^{3} + 26 x\\)"
        },
        {
          "en": "\\(168 x^{2} + 13\\)",
          "zh": "\\(168 x^{2} + 13\\)"
        },
        {
          "en": "\\(168 x^{2}\\)",
          "zh": "\\(168 x^{2}\\)"
        },
        {
          "en": "\\(168 x^{2} + 26\\)",
          "zh": "\\(168 x^{2} + 26\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "First derivative: \\(56 x^{3} + 26 x\\). Differentiate again: \\(168 x^{2} + 26\\).",
        "zh": "一阶导数 \\(56 x^{3} + 26 x\\)，再次求导得 \\(168 x^{2} + 26\\)。"
      }
    },
    {
      "id": "c07-review-q08",
      "question": {
        "en": "Find the second derivative of \\(4 x^{4} + 13 x^{2}\\).",
        "zh": "求 \\(4 x^{4} + 13 x^{2}\\) 的二阶导数。"
      },
      "options": [
        {
          "en": "\\(16 x^{3} + 26 x\\)",
          "zh": "\\(16 x^{3} + 26 x\\)"
        },
        {
          "en": "\\(48 x^{2} + 26\\)",
          "zh": "\\(48 x^{2} + 26\\)"
        },
        {
          "en": "\\(48 x^{2}\\)",
          "zh": "\\(48 x^{2}\\)"
        },
        {
          "en": "\\(48 x^{2} + 13\\)",
          "zh": "\\(48 x^{2} + 13\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "First derivative: \\(16 x^{3} + 26 x\\). Differentiate again: \\(48 x^{2} + 26\\).",
        "zh": "一阶导数 \\(16 x^{3} + 26 x\\)，再次求导得 \\(48 x^{2} + 26\\)。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "Derivatives and gradient functions · 1",
        "zh": "导数与斜率函数 · 1"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c07-review-P01 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c07-review-P01 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Differentiate \\(16 x^{3} + 11 x + 2\\) with respect to x.</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 \\(16 x^{3} + 11 x + 2\\) 关于 x 的导数。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Differentiate term by term: ax³ gives 3ax², bx gives b, and 2 gives zero. Result: \\(48 x^{2} + 11\\).</p><p><b>Answer: \\(48 x^{2} + 11\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>逐项求导：ax³ 得 3ax²，bx 得 b，常数 2 得零，故为 \\(48 x^{2} + 11\\)。</p><p><b>答案：\\(48 x^{2} + 11\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "The chain rule · 2",
        "zh": "链式法则 · 2"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c07-review-P02 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c07-review-P02 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Differentiate \\(\\left(11 x + 16\\right)^{3}\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 \\(\\left(11 x + 16\\right)^{3}\\) 的导数。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Let u=\\(11 x + 16\\), so du/dx=\\(11\\). Multiply 3u² by \\(11\\) to obtain \\(33 \\left(11 x + 16\\right)^{2}\\).</p><p><b>Answer: \\(33 \\left(11 x + 16\\right)^{2}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>令 u=\\(11 x + 16\\)，du/dx=\\(11\\)，将 3u² 乘 \\(11\\) 得 \\(33 \\left(11 x + 16\\right)^{2}\\)。</p><p><b>答案：\\(33 \\left(11 x + 16\\right)^{2}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Tangents and normals · 3",
        "zh": "切线与法线 · 3"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c07-review-P03 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c07-review-P03 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the normal gradient to y=\\(x^{2} + 15\\) at x=\\(13\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 y=\\(x^{2} + 15\\) 在 x=\\(13\\) 处的法线斜率。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>The tangent gradient is 2x=\\(26\\). Take its negative reciprocal: \\(- \\frac{1}{26}\\).</p><p><b>Answer: \\(- \\frac{1}{26}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>切线斜率为 2x=\\(26\\)，取负倒数得 \\(- \\frac{1}{26}\\)。</p><p><b>答案：\\(- \\frac{1}{26}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Second derivatives · 4",
        "zh": "二阶导数 · 4"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c07-review-P04 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c07-review-P04 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the second derivative of \\(12 x^{4} + 6 x^{2}\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 \\(12 x^{4} + 6 x^{2}\\) 的二阶导数。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>First derivative: \\(48 x^{3} + 12 x\\). Differentiate again: \\(144 x^{2} + 12\\).</p><p><b>Answer: \\(144 x^{2} + 12\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>一阶导数 \\(48 x^{3} + 12 x\\)，再次求导得 \\(144 x^{2} + 12\\)。</p><p><b>答案：\\(144 x^{2} + 12\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    }
  ],
  "references": []
};
