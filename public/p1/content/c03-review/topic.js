window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c03-review"] = {
  "videos": [
    {
      "title": {
        "en": "End-of-chapter review exercise 3 · temporary S1 preview",
        "zh": "第 3 章章末复习 · S1 临时占位视频"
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
        "en": "End-of-chapter review exercise 3 · Mixed visual review",
        "zh": "第 3 章章末复习 · 综合可视化复习"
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
    "en": "<h2>End-of-chapter review exercise 3</h2><p>Review the following concepts and methods.</p><h3><a href=\"#c03-t01\">3.1 Length of a line segment and midpoint</a></h3><p>Use Pythagoras for distance and average each coordinate for the midpoint.</p><p>\\(d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2},\\quad M=\\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2}\\right)\\)</p><p>Distance is non-negative; average x and y separately.</p><h3><a href=\"#c03-t02\">3.2 Parallel and perpendicular lines</a></h3><p>Nonvertical parallel lines have equal gradients; perpendicular nonvertical lines have gradients whose product is −1.</p><p>\\(m_1=m_2\\text{ (parallel)},\\quad m_1m_2=-1\\text{ (perpendicular)}\\)</p><p>A horizontal line is perpendicular to a vertical line.</p><h3><a href=\"#c03-t03\">3.3 Equations of straight lines</a></h3><p>Use a known point and gradient in point-slope form, then rearrange if required.</p><p>\\(y-y_1=m(x-x_1)\\)</p><p>A vertical line has equation x=constant.</p><h3><a href=\"#c03-t04\">3.4 The equation of a circle</a></h3><p>A circle consists of points at fixed distance r from centre (h,k). Complete squares to recover centre and radius.</p><p>\\((x-h)^2+(y-k)^2=r^2\\)</p><p>The right-hand side is the square of the radius.</p><h3><a href=\"#c03-t05\">3.5 Problems involving intersections of lines and circles</a></h3><p>Substitute the line equation into the circle and solve; a tangent gives a repeated solution.</p><p>\\(x^2+y^2=r^2,\\ y=k\\Rightarrow x^2=r^2-k^2\\)</p><p>Check whether the resulting squared quantity is non-negative.</p>",
    "zh": "<h2>第 3 章章末复习</h2><p>本页复习覆盖以下知识点。</p><h3><a href=\"#c03-t01\">3.1 线段长度与中点</a></h3><p>用勾股定理求距离，对横纵坐标分别取平均求中点。</p><p>\\(d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2},\\quad M=\\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2}\\right)\\)</p><p>距离非负；横纵坐标分别平均。</p><h3><a href=\"#c03-t02\">3.2 平行线与垂直线</a></h3><p>非竖直平行线斜率相等；非竖直垂直线的斜率乘积为 −1。</p><p>\\(m_1=m_2\\text{ (parallel)},\\quad m_1m_2=-1\\text{ (perpendicular)}\\)</p><p>水平线与竖直线垂直。</p><h3><a href=\"#c03-t03\">3.3 直线方程</a></h3><p>利用已知点与斜率写点斜式，按需整理。</p><p>\\(y-y_1=m(x-x_1)\\)</p><p>竖直线的方程为 x=常数。</p><h3><a href=\"#c03-t04\">3.4 圆的方程</a></h3><p>圆上各点到圆心 (h,k) 距离固定为 r。配方可求圆心及半径。</p><p>\\((x-h)^2+(y-k)^2=r^2\\)</p><p>等式右端是半径的平方。</p><h3><a href=\"#c03-t05\">3.5 直线与圆的交点问题</a></h3><p>将直线方程代入圆方程，求解；相切时得到重根。</p><p>\\(x^2+y^2=r^2,\\ y=k\\Rightarrow x^2=r^2-k^2\\)</p><p>检查所得平方量是否非负。</p>"
  },
  "quiz": [
    {
      "id": "c03-review-q01",
      "question": {
        "en": "Find the distance from (1,2) to \\(\\left( 5, \\  8\\right)\\).",
        "zh": "求 (1,2) 到 \\(\\left( 5, \\  8\\right)\\) 的距离。"
      },
      "options": [
        {
          "en": "\\(2 \\sqrt{13}\\)",
          "zh": "\\(2 \\sqrt{13}\\)"
        },
        {
          "en": "\\(52\\)",
          "zh": "\\(52\\)"
        },
        {
          "en": "\\(10\\)",
          "zh": "\\(10\\)"
        },
        {
          "en": "\\(2 \\sqrt{6}\\)",
          "zh": "\\(2 \\sqrt{6}\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "The horizontal and vertical differences are \\(4\\) and \\(6\\). Pythagoras gives \\(2 \\sqrt{13}\\).",
        "zh": "横纵坐标差分别是 \\(4\\) 与 \\(6\\)，由勾股定理得 \\(2 \\sqrt{13}\\)。"
      }
    },
    {
      "id": "c03-review-q02",
      "question": {
        "en": "Find the distance from (1,2) to \\(\\left( 16, \\  15\\right)\\).",
        "zh": "求 (1,2) 到 \\(\\left( 16, \\  15\\right)\\) 的距离。"
      },
      "options": [
        {
          "en": "\\(394\\)",
          "zh": "\\(394\\)"
        },
        {
          "en": "\\(28\\)",
          "zh": "\\(28\\)"
        },
        {
          "en": "\\(\\sqrt{394}\\)",
          "zh": "\\(\\sqrt{394}\\)"
        },
        {
          "en": "\\(\\sqrt{195}\\)",
          "zh": "\\(\\sqrt{195}\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The horizontal and vertical differences are \\(15\\) and \\(13\\). Pythagoras gives \\(\\sqrt{394}\\).",
        "zh": "横纵坐标差分别是 \\(15\\) 与 \\(13\\)，由勾股定理得 \\(\\sqrt{394}\\)。"
      }
    },
    {
      "id": "c03-review-q03",
      "question": {
        "en": "Find the gradient of a line perpendicular to y=\\(16 x + 10\\).",
        "zh": "求垂直于 y=\\(16 x + 10\\) 的直线斜率。"
      },
      "options": [
        {
          "en": "\\(\\frac{1}{16}\\)",
          "zh": "\\(\\frac{1}{16}\\)"
        },
        {
          "en": "\\(-16\\)",
          "zh": "\\(-16\\)"
        },
        {
          "en": "\\(16\\)",
          "zh": "\\(16\\)"
        },
        {
          "en": "\\(- \\frac{1}{16}\\)",
          "zh": "\\(- \\frac{1}{16}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The given gradient is \\(16\\). Its negative reciprocal is \\(- \\frac{1}{16}\\).",
        "zh": "原斜率为 \\(16\\)，取负倒数得 \\(- \\frac{1}{16}\\)。"
      }
    },
    {
      "id": "c03-review-q04",
      "question": {
        "en": "Find the gradient of a line perpendicular to y=\\(12 x + 2\\).",
        "zh": "求垂直于 y=\\(12 x + 2\\) 的直线斜率。"
      },
      "options": [
        {
          "en": "\\(-12\\)",
          "zh": "\\(-12\\)"
        },
        {
          "en": "\\(\\frac{1}{12}\\)",
          "zh": "\\(\\frac{1}{12}\\)"
        },
        {
          "en": "\\(- \\frac{1}{12}\\)",
          "zh": "\\(- \\frac{1}{12}\\)"
        },
        {
          "en": "\\(12\\)",
          "zh": "\\(12\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The given gradient is \\(12\\). Its negative reciprocal is \\(- \\frac{1}{12}\\).",
        "zh": "原斜率为 \\(12\\)，取负倒数得 \\(- \\frac{1}{12}\\)。"
      }
    },
    {
      "id": "c03-review-q05",
      "question": {
        "en": "A line has gradient \\(3\\) and passes through \\(\\left( 7, \\  1\\right)\\). Find its y-intercept.",
        "zh": "直线斜率为 \\(3\\)，经过 \\(\\left( 7, \\  1\\right)\\)，求纵截距。"
      },
      "options": [
        {
          "en": "\\(22\\)",
          "zh": "\\(22\\)"
        },
        {
          "en": "\\(4\\)",
          "zh": "\\(4\\)"
        },
        {
          "en": "\\(21\\)",
          "zh": "\\(21\\)"
        },
        {
          "en": "\\(-20\\)",
          "zh": "\\(-20\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Use y−1=\\(3\\)(x−\\(7\\)); expand and set x=0 to get \\(-20\\).",
        "zh": "点斜式 y−1=\\(3\\)(x−\\(7\\))，展开并令 x=0 得 \\(-20\\)。"
      }
    },
    {
      "id": "c03-review-q06",
      "question": {
        "en": "A line has gradient \\(12\\) and passes through \\(\\left( 15, \\  1\\right)\\). Find its y-intercept.",
        "zh": "直线斜率为 \\(12\\)，经过 \\(\\left( 15, \\  1\\right)\\)，求纵截距。"
      },
      "options": [
        {
          "en": "\\(3\\)",
          "zh": "\\(3\\)"
        },
        {
          "en": "\\(181\\)",
          "zh": "\\(181\\)"
        },
        {
          "en": "\\(-179\\)",
          "zh": "\\(-179\\)"
        },
        {
          "en": "\\(180\\)",
          "zh": "\\(180\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Use y−1=\\(12\\)(x−\\(15\\)); expand and set x=0 to get \\(-179\\).",
        "zh": "点斜式 y−1=\\(12\\)(x−\\(15\\))，展开并令 x=0 得 \\(-179\\)。"
      }
    },
    {
      "id": "c03-review-q07",
      "question": {
        "en": "Find the centre of the circle (x−\\(13\\))²+(y+\\(5\\))²=9.",
        "zh": "求圆 (x−\\(13\\))²+(y+\\(5\\))²=9 的圆心。"
      },
      "options": [
        {
          "en": "\\(\\left( 13, \\  -5\\right)\\)",
          "zh": "\\(\\left( 13, \\  -5\\right)\\)"
        },
        {
          "en": "\\(\\left( 13, \\  5\\right)\\)",
          "zh": "\\(\\left( 13, \\  5\\right)\\)"
        },
        {
          "en": "\\(\\left( -13, \\  -5\\right)\\)",
          "zh": "\\(\\left( -13, \\  -5\\right)\\)"
        },
        {
          "en": "\\(\\left( -13, \\  5\\right)\\)",
          "zh": "\\(\\left( -13, \\  5\\right)\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Compare with (x−h)²+(y−k)²=r²: h=\\(13\\), k=\\(-5\\), r=3.",
        "zh": "对照标准式得 h=\\(13\\)，k=\\(-5\\)，r=3。"
      }
    },
    {
      "id": "c03-review-q08",
      "question": {
        "en": "Find the centre of the circle (x−\\(15\\))²+(y+\\(3\\))²=9.",
        "zh": "求圆 (x−\\(15\\))²+(y+\\(3\\))²=9 的圆心。"
      },
      "options": [
        {
          "en": "\\(\\left( -15, \\  -3\\right)\\)",
          "zh": "\\(\\left( -15, \\  -3\\right)\\)"
        },
        {
          "en": "\\(\\left( 15, \\  -3\\right)\\)",
          "zh": "\\(\\left( 15, \\  -3\\right)\\)"
        },
        {
          "en": "\\(\\left( -15, \\  3\\right)\\)",
          "zh": "\\(\\left( -15, \\  3\\right)\\)"
        },
        {
          "en": "\\(\\left( 15, \\  3\\right)\\)",
          "zh": "\\(\\left( 15, \\  3\\right)\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Compare with (x−h)²+(y−k)²=r²: h=\\(15\\), k=\\(-3\\), r=3.",
        "zh": "对照标准式得 h=\\(15\\)，k=\\(-3\\)，r=3。"
      }
    },
    {
      "id": "c03-review-q09",
      "question": {
        "en": "Find the x-coordinates where y=\\(10\\) intersects x²+y²=\\(256\\).",
        "zh": "求 y=\\(10\\) 与 x²+y²=\\(256\\) 交点的横坐标。"
      },
      "options": [
        {
          "en": "\\(\\left( -6, \\  6\\right)\\)",
          "zh": "\\(\\left( -6, \\  6\\right)\\)"
        },
        {
          "en": "\\(\\left( -16, \\  16\\right)\\)",
          "zh": "\\(\\left( -16, \\  16\\right)\\)"
        },
        {
          "en": "\\(\\left( - 2 \\sqrt{39}, \\  2 \\sqrt{39}\\right)\\)",
          "zh": "\\(\\left( - 2 \\sqrt{39}, \\  2 \\sqrt{39}\\right)\\)"
        },
        {
          "en": "\\(\\left( - 2 \\sqrt{89}, \\  2 \\sqrt{89}\\right)\\)",
          "zh": "\\(\\left( - 2 \\sqrt{89}, \\  2 \\sqrt{89}\\right)\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Substitute y=\\(10\\) to get x²=\\(156\\), then take both square roots.",
        "zh": "代入 y=\\(10\\)，得到 x²=\\(156\\)，取正负两个平方根。"
      }
    },
    {
      "id": "c03-review-q10",
      "question": {
        "en": "Find the x-coordinates where y=\\(2\\) intersects x²+y²=\\(25\\).",
        "zh": "求 y=\\(2\\) 与 x²+y²=\\(25\\) 交点的横坐标。"
      },
      "options": [
        {
          "en": "\\(\\left( -3, \\  3\\right)\\)",
          "zh": "\\(\\left( -3, \\  3\\right)\\)"
        },
        {
          "en": "\\(\\left( - \\sqrt{21}, \\  \\sqrt{21}\\right)\\)",
          "zh": "\\(\\left( - \\sqrt{21}, \\  \\sqrt{21}\\right)\\)"
        },
        {
          "en": "\\(\\left( -5, \\  5\\right)\\)",
          "zh": "\\(\\left( -5, \\  5\\right)\\)"
        },
        {
          "en": "\\(\\left( - \\sqrt{29}, \\  \\sqrt{29}\\right)\\)",
          "zh": "\\(\\left( - \\sqrt{29}, \\  \\sqrt{29}\\right)\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Substitute y=\\(2\\) to get x²=\\(21\\), then take both square roots.",
        "zh": "代入 y=\\(2\\)，得到 x²=\\(21\\)，取正负两个平方根。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "Length of a line segment and midpoint · 1",
        "zh": "线段长度与中点 · 1"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c03-review-P01 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c03-review-P01 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the distance from (1,2) to \\(\\left( 15, \\  18\\right)\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 (1,2) 到 \\(\\left( 15, \\  18\\right)\\) 的距离。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>The horizontal and vertical differences are \\(14\\) and \\(16\\). Pythagoras gives \\(2 \\sqrt{113}\\).</p><p><b>Answer: \\(2 \\sqrt{113}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>横纵坐标差分别是 \\(14\\) 与 \\(16\\)，由勾股定理得 \\(2 \\sqrt{113}\\)。</p><p><b>答案：\\(2 \\sqrt{113}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Parallel and perpendicular lines · 2",
        "zh": "平行线与垂直线 · 2"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c03-review-P02 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c03-review-P02 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the gradient of a line perpendicular to y=\\(4 x + 14\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>求垂直于 y=\\(4 x + 14\\) 的直线斜率。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>The given gradient is \\(4\\). Its negative reciprocal is \\(- \\frac{1}{4}\\).</p><p><b>Answer: \\(- \\frac{1}{4}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>原斜率为 \\(4\\)，取负倒数得 \\(- \\frac{1}{4}\\)。</p><p><b>答案：\\(- \\frac{1}{4}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Equations of straight lines · 3",
        "zh": "直线方程 · 3"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c03-review-P03 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c03-review-P03 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>A line has gradient \\(11\\) and passes through \\(\\left( 2, \\  1\\right)\\). Find its y-intercept.</p><p><small>Show your working.</small></p>",
        "zh": "<p>直线斜率为 \\(11\\)，经过 \\(\\left( 2, \\  1\\right)\\)，求纵截距。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Use y−1=\\(11\\)(x−\\(2\\)); expand and set x=0 to get \\(-21\\).</p><p><b>Answer: \\(-21\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>点斜式 y−1=\\(11\\)(x−\\(2\\))，展开并令 x=0 得 \\(-21\\)。</p><p><b>答案：\\(-21\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "The equation of a circle · 4",
        "zh": "圆的方程 · 4"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c03-review-P04 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c03-review-P04 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the centre of the circle (x−\\(15\\))²+(y+\\(11\\))²=9.</p><p><small>Show your working.</small></p>",
        "zh": "<p>求圆 (x−\\(15\\))²+(y+\\(11\\))²=9 的圆心。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Compare with (x−h)²+(y−k)²=r²: h=\\(15\\), k=\\(-11\\), r=3.</p><p><b>Answer: \\(\\left( 15, \\  -11\\right)\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>对照标准式得 h=\\(15\\)，k=\\(-11\\)，r=3。</p><p><b>答案：\\(\\left( 15, \\  -11\\right)\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Problems involving intersections of lines and circles · 5",
        "zh": "直线与圆的交点问题 · 5"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c03-review-P05 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c03-review-P05 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the x-coordinates where y=\\(15\\) intersects x²+y²=\\(784\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 y=\\(15\\) 与 x²+y²=\\(784\\) 交点的横坐标。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Substitute y=\\(15\\) to get x²=\\(559\\), then take both square roots.</p><p><b>Answer: \\(\\left( - \\sqrt{559}, \\  \\sqrt{559}\\right)\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>代入 y=\\(15\\)，得到 x²=\\(559\\)，取正负两个平方根。</p><p><b>答案：\\(\\left( - \\sqrt{559}, \\  \\sqrt{559}\\right)\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    }
  ],
  "references": []
};
