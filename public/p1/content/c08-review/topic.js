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
        "en": "Placeholder from S1 (cumulative frequency graphs). This is not a P1 teaching video; replace with the matching P1 video before public release.",
        "zh": "借用 S1 累积频数图视频占位，并非 P1 本课视频；正式发布前请替换成相应 P1 视频。"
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
    "en": "<h2>End-of-chapter review exercise 8</h2><p>Review the following concepts and methods.</p><h3><a href=\"#c08-t01\">8.1 Increasing and decreasing functions</a></h3><p>A positive derivative on an interval implies increasing behaviour; a negative derivative implies decreasing behaviour.</p><p>\\(f\\prime(x)>0\\Rightarrow f\\text{ increasing}\\)</p><p>A negative function value does not imply a negative gradient.</p><h3><a href=\"#c08-t02\">8.2 Stationary points</a></h3><p>A stationary point has derivative zero. A positive second derivative gives a local minimum; a negative one gives a local maximum.</p><p>\\(f\\prime(p)=0,\\quad f\\prime\\prime(p)>0\\Rightarrow\\text{local minimum}\\)</p><p>If the second derivative is zero, investigate the gradient sign on both sides.</p><h3><a href=\"#c08-t03\">8.3 Practical maximum and minimum problems</a></h3><p>Express the objective in one variable using constraints, find critical points and compare with feasible endpoints.</p><p>\\(A=x(L-x),\\quad A\\prime=L-2x\\)</p><p>Check the feasible domain and the requested units.</p><h3><a href=\"#c08-t04\">8.4 Rates of change</a></h3><p>A derivative with respect to time gives an instantaneous rate of change.</p><p>\\(v=\\frac{ds}{dt},\\quad a=\\frac{dv}{dt}\\)</p><p>Keep the units of the derivative consistent with the variables.</p><h3><a href=\"#c08-t05\">8.5 Practical applications of connected rates of change</a></h3><p>Differentiate a relationship between variables with respect to time, applying the chain rule.</p><p>\\(\\frac{dA}{dt}=\\frac{dA}{dr}\\frac{dr}{dt}\\)</p><p>Substitute instantaneous values after differentiating.</p>",
    "zh": "<h2>第 8 章章末复习</h2><p>本页复习覆盖以下知识点。</p><h3><a href=\"#c08-t01\">8.1 函数的增减性</a></h3><p>区间内导数为正则函数递增，为负则递减。</p><p>\\(f\\prime(x)>0\\Rightarrow f\\text{ increasing}\\)</p><p>函数值为负不表示斜率为负。</p><h3><a href=\"#c08-t02\">8.2 驻点</a></h3><p>驻点的一阶导数为零；二阶导数正则局部极小，负则局部极大。</p><p>\\(f\\prime(p)=0,\\quad f\\prime\\prime(p)>0\\Rightarrow\\text{local minimum}\\)</p><p>二阶导数为零时需检查两侧导数符号。</p><h3><a href=\"#c08-t03\">8.3 实际最优化问题</a></h3><p>利用约束将目标写成单变量函数，求临界点并与可行端点比较。</p><p>\\(A=x(L-x),\\quad A\\prime=L-2x\\)</p><p>检查可行域及题目要求的单位。</p><h3><a href=\"#c08-t04\">8.4 变化率</a></h3><p>对时间求导得到瞬时变化率。</p><p>\\(v=\\frac{ds}{dt},\\quad a=\\frac{dv}{dt}\\)</p><p>导数单位需与变量单位一致。</p><h3><a href=\"#c08-t05\">8.5 相关变化率的实际应用</a></h3><p>对变量之间的关系关于时间求导，应用链式法则。</p><p>\\(\\frac{dA}{dt}=\\frac{dA}{dr}\\frac{dr}{dt}\\)</p><p>先求导，再代入瞬时数值。</p>"
  },
  "quiz": [
    {
      "id": "c08-review-q01",
      "question": {
        "en": "For which x is f(x)=\\(x^{2} - 30 x + 9\\) strictly decreasing with f′(x)<0?",
        "zh": "f(x)=\\(x^{2} - 30 x + 9\\) 在何范围满足 f′(x)<0？"
      },
      "options": [
        {
          "en": "\\(\\left(15, \\infty\\right)\\)",
          "zh": "\\(\\left(15, \\infty\\right)\\)"
        },
        {
          "en": "\\(\\left(-\\infty, -15\\right)\\)",
          "zh": "\\(\\left(-\\infty, -15\\right)\\)"
        },
        {
          "en": "\\(\\left(-15, 15\\right)\\)",
          "zh": "\\(\\left(-15, 15\\right)\\)"
        },
        {
          "en": "\\(\\left(-\\infty, 15\\right)\\)",
          "zh": "\\(\\left(-\\infty, 15\\right)\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Differentiate: f′(x)=\\(2 x - 30\\). Solve f′(x)<0 to obtain x<\\(15\\).",
        "zh": "求导 f′(x)=\\(2 x - 30\\)，解 f′(x)<0 得 x<\\(15\\)。"
      }
    },
    {
      "id": "c08-review-q02",
      "question": {
        "en": "For which x is f(x)=\\(x^{2} - 8 x + 2\\) strictly decreasing with f′(x)<0?",
        "zh": "f(x)=\\(x^{2} - 8 x + 2\\) 在何范围满足 f′(x)<0？"
      },
      "options": [
        {
          "en": "\\(\\left(-\\infty, -4\\right)\\)",
          "zh": "\\(\\left(-\\infty, -4\\right)\\)"
        },
        {
          "en": "\\(\\left(-4, 4\\right)\\)",
          "zh": "\\(\\left(-4, 4\\right)\\)"
        },
        {
          "en": "\\(\\left(4, \\infty\\right)\\)",
          "zh": "\\(\\left(4, \\infty\\right)\\)"
        },
        {
          "en": "\\(\\left(-\\infty, 4\\right)\\)",
          "zh": "\\(\\left(-\\infty, 4\\right)\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Differentiate: f′(x)=\\(2 x - 8\\). Solve f′(x)<0 to obtain x<\\(4\\).",
        "zh": "求导 f′(x)=\\(2 x - 8\\)，解 f′(x)<0 得 x<\\(4\\)。"
      }
    },
    {
      "id": "c08-review-q03",
      "question": {
        "en": "Find the stationary point of y=\\(x^{2} - 24 x + 152\\).",
        "zh": "求 y=\\(x^{2} - 24 x + 152\\) 的驻点坐标。"
      },
      "options": [
        {
          "en": "\\(\\left( 8, \\  12\\right)\\)",
          "zh": "\\(\\left( 8, \\  12\\right)\\)"
        },
        {
          "en": "\\(\\left( 12, \\  8\\right)\\)",
          "zh": "\\(\\left( 12, \\  8\\right)\\)"
        },
        {
          "en": "\\(\\left( -12, \\  8\\right)\\)",
          "zh": "\\(\\left( -12, \\  8\\right)\\)"
        },
        {
          "en": "\\(\\left( 12, \\  -8\\right)\\)",
          "zh": "\\(\\left( 12, \\  -8\\right)\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Set y′=\\(2 x - 24\\)=0, so x=\\(12\\). Substitution gives y=\\(8\\); y″=2>0, a minimum.",
        "zh": "令 y′=\\(2 x - 24\\)=0，得 x=\\(12\\)，代入得 y=\\(8\\)；y″=2>0，为极小点。"
      }
    },
    {
      "id": "c08-review-q04",
      "question": {
        "en": "Find the stationary point of y=\\(x^{2} - 22 x + 136\\).",
        "zh": "求 y=\\(x^{2} - 22 x + 136\\) 的驻点坐标。"
      },
      "options": [
        {
          "en": "\\(\\left( -11, \\  15\\right)\\)",
          "zh": "\\(\\left( -11, \\  15\\right)\\)"
        },
        {
          "en": "\\(\\left( 15, \\  11\\right)\\)",
          "zh": "\\(\\left( 15, \\  11\\right)\\)"
        },
        {
          "en": "\\(\\left( 11, \\  15\\right)\\)",
          "zh": "\\(\\left( 11, \\  15\\right)\\)"
        },
        {
          "en": "\\(\\left( 11, \\  -15\\right)\\)",
          "zh": "\\(\\left( 11, \\  -15\\right)\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Set y′=\\(2 x - 22\\)=0, so x=\\(11\\). Substitution gives y=\\(15\\); y″=2>0, a minimum.",
        "zh": "令 y′=\\(2 x - 22\\)=0，得 x=\\(11\\)，代入得 y=\\(15\\)；y″=2>0，为极小点。"
      }
    },
    {
      "id": "c08-review-q05",
      "question": {
        "en": "A rectangle has perimeter \\(12\\) cm. What is its maximum area in cm²?",
        "zh": "矩形周长 \\(12\\) cm，求最大面积（cm²）。"
      },
      "options": [
        {
          "en": "\\(18\\)",
          "zh": "\\(18\\)"
        },
        {
          "en": "\\(36\\)",
          "zh": "\\(36\\)"
        },
        {
          "en": "\\(6\\)",
          "zh": "\\(6\\)"
        },
        {
          "en": "\\(9\\)",
          "zh": "\\(9\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Let sides be x and \\(6\\)−x. Area is \\(x \\left(6 - x\\right)\\). A′=0 at x=\\(3\\), and the endpoints give zero area, so maximum is \\(9\\).",
        "zh": "设两边为 x 与 \\(6\\)−x，面积 \\(x \\left(6 - x\\right)\\)。A′=0 得 x=\\(3\\)，端点面积为零，故最大面积 \\(9\\)。"
      }
    },
    {
      "id": "c08-review-q06",
      "question": {
        "en": "A rectangle has perimeter \\(56\\) cm. What is its maximum area in cm²?",
        "zh": "矩形周长 \\(56\\) cm，求最大面积（cm²）。"
      },
      "options": [
        {
          "en": "\\(784\\)",
          "zh": "\\(784\\)"
        },
        {
          "en": "\\(28\\)",
          "zh": "\\(28\\)"
        },
        {
          "en": "\\(392\\)",
          "zh": "\\(392\\)"
        },
        {
          "en": "\\(196\\)",
          "zh": "\\(196\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Let sides be x and \\(28\\)−x. Area is \\(x \\left(28 - x\\right)\\). A′=0 at x=\\(14\\), and the endpoints give zero area, so maximum is \\(196\\).",
        "zh": "设两边为 x 与 \\(28\\)−x，面积 \\(x \\left(28 - x\\right)\\)。A′=0 得 x=\\(14\\)，端点面积为零，故最大面积 \\(196\\)。"
      }
    },
    {
      "id": "c08-review-q07",
      "question": {
        "en": "A particle has displacement s=\\(3 t^{2} + 9 t\\) metres. Find its velocity at t=2 seconds.",
        "zh": "质点位移 s=\\(3 t^{2} + 9 t\\) 米，求 t=2 秒时的速度（m/s）。"
      },
      "options": [
        {
          "en": "\\(15\\)",
          "zh": "\\(15\\)"
        },
        {
          "en": "\\(30\\)",
          "zh": "\\(30\\)"
        },
        {
          "en": "\\(21\\)",
          "zh": "\\(21\\)"
        },
        {
          "en": "\\(24\\)",
          "zh": "\\(24\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "v=ds/dt=\\(6 t + 9\\). At t=2, v=\\(21\\) m/s.",
        "zh": "v=ds/dt=\\(6 t + 9\\)，代 t=2 得 \\(21\\) m/s。"
      }
    },
    {
      "id": "c08-review-q08",
      "question": {
        "en": "A particle has displacement s=\\(8 t^{2} + 3 t\\) metres. Find its velocity at t=2 seconds.",
        "zh": "质点位移 s=\\(8 t^{2} + 3 t\\) 米，求 t=2 秒时的速度（m/s）。"
      },
      "options": [
        {
          "en": "\\(19\\)",
          "zh": "\\(19\\)"
        },
        {
          "en": "\\(38\\)",
          "zh": "\\(38\\)"
        },
        {
          "en": "\\(35\\)",
          "zh": "\\(35\\)"
        },
        {
          "en": "\\(22\\)",
          "zh": "\\(22\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "v=ds/dt=\\(16 t + 3\\). At t=2, v=\\(35\\) m/s.",
        "zh": "v=ds/dt=\\(16 t + 3\\)，代 t=2 得 \\(35\\) m/s。"
      }
    },
    {
      "id": "c08-review-q09",
      "question": {
        "en": "A circular disc has radius \\(6\\) cm and radius increasing at \\(15\\) cm/s. Find its instantaneous area growth rate.",
        "zh": "圆盘半径为 \\(6\\) cm，半径增长速率为 \\(15\\) cm/s，求瞬时面积增长率（cm²/s）。"
      },
      "options": [
        {
          "en": "\\(12 \\pi\\)",
          "zh": "\\(12 \\pi\\)"
        },
        {
          "en": "\\(90 \\pi\\)",
          "zh": "\\(90 \\pi\\)"
        },
        {
          "en": "\\(180 \\pi\\)",
          "zh": "\\(180 \\pi\\)"
        },
        {
          "en": "\\(540 \\pi\\)",
          "zh": "\\(540 \\pi\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "A=πr², so dA/dt=2πr dr/dt. Substitute r=\\(6\\), dr/dt=\\(15\\) to get \\(180 \\pi\\).",
        "zh": "A=πr²，故 dA/dt=2πr dr/dt。代入 r=\\(6\\)、dr/dt=\\(15\\) 得 \\(180 \\pi\\)。"
      }
    },
    {
      "id": "c08-review-q10",
      "question": {
        "en": "A circular disc has radius \\(11\\) cm and radius increasing at \\(6\\) cm/s. Find its instantaneous area growth rate.",
        "zh": "圆盘半径为 \\(11\\) cm，半径增长速率为 \\(6\\) cm/s，求瞬时面积增长率（cm²/s）。"
      },
      "options": [
        {
          "en": "\\(132 \\pi\\)",
          "zh": "\\(132 \\pi\\)"
        },
        {
          "en": "\\(726 \\pi\\)",
          "zh": "\\(726 \\pi\\)"
        },
        {
          "en": "\\(66 \\pi\\)",
          "zh": "\\(66 \\pi\\)"
        },
        {
          "en": "\\(22 \\pi\\)",
          "zh": "\\(22 \\pi\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "A=πr², so dA/dt=2πr dr/dt. Substitute r=\\(11\\), dr/dt=\\(6\\) to get \\(132 \\pi\\).",
        "zh": "A=πr²，故 dA/dt=2πr dr/dt。代入 r=\\(11\\)、dr/dt=\\(6\\) 得 \\(132 \\pi\\)。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "Increasing and decreasing functions · 1",
        "zh": "函数的增减性 · 1"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c08-review-P01 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c08-review-P01 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>For which x is f(x)=\\(x^{2} - 32 x + 5\\) strictly decreasing with f′(x)&lt;0?</p><p><small>Show your working.</small></p>",
        "zh": "<p>f(x)=\\(x^{2} - 32 x + 5\\) 在何范围满足 f′(x)&lt;0？</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Differentiate: f′(x)=\\(2 x - 32\\). Solve f′(x)&lt;0 to obtain x&lt;\\(16\\).</p><p><b>Answer: \\(\\left(-\\infty, 16\\right)\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>求导 f′(x)=\\(2 x - 32\\)，解 f′(x)&lt;0 得 x&lt;\\(16\\)。</p><p><b>答案：\\(\\left(-\\infty, 16\\right)\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Stationary points · 2",
        "zh": "驻点 · 2"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c08-review-P02 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c08-review-P02 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the stationary point of y=\\(x^{2} - 10 x + 32\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 y=\\(x^{2} - 10 x + 32\\) 的驻点坐标。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Set y′=\\(2 x - 10\\)=0, so x=\\(5\\). Substitution gives y=\\(7\\); y″=2&gt;0, a minimum.</p><p><b>Answer: \\(\\left( 5, \\  7\\right)\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>令 y′=\\(2 x - 10\\)=0，得 x=\\(5\\)，代入得 y=\\(7\\)；y″=2&gt;0，为极小点。</p><p><b>答案：\\(\\left( 5, \\  7\\right)\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Practical maximum and minimum problems · 3",
        "zh": "实际最优化问题 · 3"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c08-review-P03 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c08-review-P03 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>A rectangle has perimeter \\(32\\) cm. What is its maximum area in cm²?</p><p><small>Show your working.</small></p>",
        "zh": "<p>矩形周长 \\(32\\) cm，求最大面积（cm²）。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Let sides be x and \\(16\\)−x. Area is \\(x \\left(16 - x\\right)\\). A′=0 at x=\\(8\\), and the endpoints give zero area, so maximum is \\(64\\).</p><p><b>Answer: \\(64\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>设两边为 x 与 \\(16\\)−x，面积 \\(x \\left(16 - x\\right)\\)。A′=0 得 x=\\(8\\)，端点面积为零，故最大面积 \\(64\\)。</p><p><b>答案：\\(64\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Rates of change · 4",
        "zh": "变化率 · 4"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c08-review-P04 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c08-review-P04 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>A particle has displacement s=\\(13 t^{2} + 15 t\\) metres. Find its velocity at t=2 seconds.</p><p><small>Show your working.</small></p>",
        "zh": "<p>质点位移 s=\\(13 t^{2} + 15 t\\) 米，求 t=2 秒时的速度（m/s）。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>v=ds/dt=\\(26 t + 15\\). At t=2, v=\\(67\\) m/s.</p><p><b>Answer: \\(67\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>v=ds/dt=\\(26 t + 15\\)，代 t=2 得 \\(67\\) m/s。</p><p><b>答案：\\(67\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Practical applications of connected rates of change · 5",
        "zh": "相关变化率的实际应用 · 5"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c08-review-P05 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c08-review-P05 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>A circular disc has radius \\(3\\) cm and radius increasing at \\(15\\) cm/s. Find its instantaneous area growth rate.</p><p><small>Show your working.</small></p>",
        "zh": "<p>圆盘半径为 \\(3\\) cm，半径增长速率为 \\(15\\) cm/s，求瞬时面积增长率（cm²/s）。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>A=πr², so dA/dt=2πr dr/dt. Substitute r=\\(3\\), dr/dt=\\(15\\) to get \\(90 \\pi\\).</p><p><b>Answer: \\(90 \\pi\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>A=πr²，故 dA/dt=2πr dr/dt。代入 r=\\(3\\)、dr/dt=\\(15\\) 得 \\(90 \\pi\\)。</p><p><b>答案：\\(90 \\pi\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    }
  ],
  "references": []
};
