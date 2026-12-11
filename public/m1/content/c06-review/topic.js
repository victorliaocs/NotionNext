window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c06-review"] = {
  "videos": [
    {
      "title": {
        "en": "End-of-chapter review exercise 6 · temporary S1 preview",
        "zh": "第 6 章章末复习 · S1 临时占位视频"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Placeholder from S1 (cumulative frequency graphs). This is not a M1 teaching video; replace with the matching M1 video before public release.",
        "zh": "借用 S1 累积频数图视频占位，并非 M1 本课视频；正式发布前请替换成相应 M1 视频。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "End-of-chapter review exercise 6 · Mixed visual review",
        "zh": "第 6 章章末复习 · 综合可视化复习"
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
    "en": "<h2>End-of-chapter review exercise 6</h2><p>Review the following concepts and methods.</p><h3><a href=\"#c06-t01\">6.1 Velocity as the derivative of displacement with respect to time</a></h3><p>Instantaneous velocity is ds/dt, the tangent gradient of the displacement graph. The sign determines the direction of motion.</p><p>\\(v=\\frac{ds}{dt}\\)</p><p>Use differentiation or definite integration as appropriate; check initial conditions and units.</p><h3><a href=\"#c06-t02\">6.2 Acceleration as the derivative of velocity with respect to time</a></h3><p>Differentiate the velocity function to obtain acceleration; equivalently differentiate displacement twice. Constant-acceleration equations are not valid if this derivative varies.</p><p>\\(a=\\frac{dv}{dt}=\\frac{d^2s}{dt^2}\\)</p><p>Use differentiation or definite integration as appropriate; check initial conditions and units.</p><h3><a href=\"#c06-t03\">6.3 Displacement as the integral of velocity with respect to time</a></h3><p>Integrate velocity over an interval to find signed displacement. For total distance, split the integral at zeros of velocity and take absolute areas.</p><p>\\(s(t_2)-s(t_1)=\\int_{t_1}^{t_2}v(t)\\,dt\\)</p><p>Use differentiation or definite integration as appropriate; check initial conditions and units.</p><h3><a href=\"#c06-t04\">6.4 Velocity as the integral of acceleration with respect to time</a></h3><p>Integrating acceleration gives change in velocity. Add the initial velocity or determine the integration constant from a specified condition.</p><p>\\(v(t)=v(0)+\\int_0^t a(u)\\,du\\)</p><p>Use differentiation or definite integration as appropriate; check initial conditions and units.</p>",
    "zh": "<h2>第 6 章章末复习</h2><p>本页复习覆盖以下知识点。</p><h3><a href=\"#c06-t01\">6.1 速度是位移对时间的导数</a></h3><p>瞬时速度是 ds/dt，即位移图像的切线斜率，其符号决定运动方向。</p><p>\\(v=\\frac{ds}{dt}\\)</p><p>选择求导或定积分，检查初始条件及单位。</p><h3><a href=\"#c06-t02\">6.2 加速度是速度对时间的导数</a></h3><p>对速度函数求导得到加速度，也等于位移的二阶导数。若导数随时间变化，不可直接使用匀加速公式。</p><p>\\(a=\\frac{dv}{dt}=\\frac{d^2s}{dt^2}\\)</p><p>选择求导或定积分，检查初始条件及单位。</p><h3><a href=\"#c06-t03\">6.3 位移是速度对时间的积分</a></h3><p>对速度在时间区间内积分求有向位移。求总路程时在速度零点处分段积分，并将面积取绝对值。</p><p>\\(s(t_2)-s(t_1)=\\int_{t_1}^{t_2}v(t)\\,dt\\)</p><p>选择求导或定积分，检查初始条件及单位。</p><h3><a href=\"#c06-t04\">6.4 速度是加速度对时间的积分</a></h3><p>加速度积分给出速度变化。需加初速度，或用已知条件确定积分常数。</p><p>\\(v(t)=v(0)+\\int_0^t a(u)\\,du\\)</p><p>选择求导或定积分，检查初始条件及单位。</p>"
  },
  "quiz": [
    {
      "id": "c06-review-q01",
      "question": {
        "en": "Displacement s(t)=\\(16 x^{2} + 3 x\\) m, where the variable x denotes time in seconds. Find velocity at x=3 (m/s).",
        "zh": "位移 s=\\(16 x^{2} + 3 x\\) m，其中 x 表示时间（s），求 x=3 时速度（m/s）。"
      },
      "options": [
        {
          "en": "\\(101\\)",
          "zh": "\\(101\\)"
        },
        {
          "en": "\\(99\\)",
          "zh": "\\(99\\)"
        },
        {
          "en": "\\(98\\)",
          "zh": "\\(98\\)"
        },
        {
          "en": "\\(100\\)",
          "zh": "\\(100\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Differentiate: v=\\(32 x + 3\\). Substitute x=3 to get \\(99\\).",
        "zh": "求导 v=\\(32 x + 3\\)，代入 x=3 得 \\(99\\)。"
      }
    },
    {
      "id": "c06-review-q02",
      "question": {
        "en": "Displacement s(t)=\\(8 x^{2} + 5 x\\) m, where the variable x denotes time in seconds. Find velocity at x=3 (m/s).",
        "zh": "位移 s=\\(8 x^{2} + 5 x\\) m，其中 x 表示时间（s），求 x=3 时速度（m/s）。"
      },
      "options": [
        {
          "en": "\\(54\\)",
          "zh": "\\(54\\)"
        },
        {
          "en": "\\(52\\)",
          "zh": "\\(52\\)"
        },
        {
          "en": "\\(55\\)",
          "zh": "\\(55\\)"
        },
        {
          "en": "\\(53\\)",
          "zh": "\\(53\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Differentiate: v=\\(16 x + 5\\). Substitute x=3 to get \\(53\\).",
        "zh": "求导 v=\\(16 x + 5\\)，代入 x=3 得 \\(53\\)。"
      }
    },
    {
      "id": "c06-review-q03",
      "question": {
        "en": "Velocity v=\\(6 x^{2} - 4 x\\) m/s, where x is time (s). Find acceleration at x=2 (m/s²).",
        "zh": "速度 v=\\(6 x^{2} - 4 x\\) m/s，其中 x 表示时间（s），求 x=2 时加速度（m/s²）。"
      },
      "options": [
        {
          "en": "\\(22\\)",
          "zh": "\\(22\\)"
        },
        {
          "en": "\\(20\\)",
          "zh": "\\(20\\)"
        },
        {
          "en": "\\(21\\)",
          "zh": "\\(21\\)"
        },
        {
          "en": "\\(19\\)",
          "zh": "\\(19\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Differentiate: acceleration = \\(12 x - 4\\). At x=2 this is \\(20\\).",
        "zh": "求导得加速度 \\(12 x - 4\\)，代入 x=2 得 \\(20\\)。"
      }
    },
    {
      "id": "c06-review-q04",
      "question": {
        "en": "Velocity v=\\(12 x^{2} - 3 x\\) m/s, where x is time (s). Find acceleration at x=2 (m/s²).",
        "zh": "速度 v=\\(12 x^{2} - 3 x\\) m/s，其中 x 表示时间（s），求 x=2 时加速度（m/s²）。"
      },
      "options": [
        {
          "en": "\\(45\\)",
          "zh": "\\(45\\)"
        },
        {
          "en": "\\(46\\)",
          "zh": "\\(46\\)"
        },
        {
          "en": "\\(47\\)",
          "zh": "\\(47\\)"
        },
        {
          "en": "\\(44\\)",
          "zh": "\\(44\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Differentiate: acceleration = \\(24 x - 3\\). At x=2 this is \\(45\\).",
        "zh": "求导得加速度 \\(24 x - 3\\)，代入 x=2 得 \\(45\\)。"
      }
    },
    {
      "id": "c06-review-q05",
      "question": {
        "en": "Velocity v=\\(9 x + 5\\) m/s, where x is time (s). Find displacement from x=0 to x=4 (m).",
        "zh": "速度 v=\\(9 x + 5\\) m/s，其中 x 表示时间（s），求 x=0 至4的位移（m）。"
      },
      "options": [
        {
          "en": "\\(93\\)",
          "zh": "\\(93\\)"
        },
        {
          "en": "\\(91\\)",
          "zh": "\\(91\\)"
        },
        {
          "en": "\\(92\\)",
          "zh": "\\(92\\)"
        },
        {
          "en": "\\(94\\)",
          "zh": "\\(94\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Integrate v: \\(\\frac{9 x^{2}}{2} + 5 x\\). Evaluate at 4 minus 0 to obtain \\(92\\).",
        "zh": "积分得 \\(\\frac{9 x^{2}}{2} + 5 x\\)，代入上限4减下限0，得 \\(92\\)。"
      }
    },
    {
      "id": "c06-review-q06",
      "question": {
        "en": "Velocity v=\\(7 x + 11\\) m/s, where x is time (s). Find displacement from x=0 to x=4 (m).",
        "zh": "速度 v=\\(7 x + 11\\) m/s，其中 x 表示时间（s），求 x=0 至4的位移（m）。"
      },
      "options": [
        {
          "en": "\\(99\\)",
          "zh": "\\(99\\)"
        },
        {
          "en": "\\(101\\)",
          "zh": "\\(101\\)"
        },
        {
          "en": "\\(102\\)",
          "zh": "\\(102\\)"
        },
        {
          "en": "\\(100\\)",
          "zh": "\\(100\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Integrate v: \\(\\frac{7 x^{2}}{2} + 11 x\\). Evaluate at 4 minus 0 to obtain \\(100\\).",
        "zh": "积分得 \\(\\frac{7 x^{2}}{2} + 11 x\\)，代入上限4减下限0，得 \\(100\\)。"
      }
    },
    {
      "id": "c06-review-q07",
      "question": {
        "en": "Acceleration is \\(9 x\\) m/s² at time x seconds. Initial velocity is \\(2\\) m/s. Find velocity at x=4 (m/s).",
        "zh": "x 秒时加速度为 \\(9 x\\) m/s²，初速度 \\(2\\) m/s，求 x=4 时速度（m/s）。"
      },
      "options": [
        {
          "en": "\\(75\\)",
          "zh": "\\(75\\)"
        },
        {
          "en": "\\(73\\)",
          "zh": "\\(73\\)"
        },
        {
          "en": "\\(76\\)",
          "zh": "\\(76\\)"
        },
        {
          "en": "\\(74\\)",
          "zh": "\\(74\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Integrate acceleration: v=\\(\\frac{9 x^{2}}{2}\\)+C. Initial condition gives C=\\(2\\), so v(4)=\\(74\\).",
        "zh": "积分得 v=\\(\\frac{9 x^{2}}{2}\\)+C，初始条件给出 C=\\(2\\)，故 v(4)=\\(74\\)。"
      }
    },
    {
      "id": "c06-review-q08",
      "question": {
        "en": "Acceleration is \\(9 x\\) m/s² at time x seconds. Initial velocity is \\(5\\) m/s. Find velocity at x=4 (m/s).",
        "zh": "x 秒时加速度为 \\(9 x\\) m/s²，初速度 \\(5\\) m/s，求 x=4 时速度（m/s）。"
      },
      "options": [
        {
          "en": "\\(78\\)",
          "zh": "\\(78\\)"
        },
        {
          "en": "\\(79\\)",
          "zh": "\\(79\\)"
        },
        {
          "en": "\\(77\\)",
          "zh": "\\(77\\)"
        },
        {
          "en": "\\(76\\)",
          "zh": "\\(76\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Integrate acceleration: v=\\(\\frac{9 x^{2}}{2}\\)+C. Initial condition gives C=\\(5\\), so v(4)=\\(77\\).",
        "zh": "积分得 v=\\(\\frac{9 x^{2}}{2}\\)+C，初始条件给出 C=\\(5\\)，故 v(4)=\\(77\\)。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "Velocity as the derivative of displacement with respect to time · 1",
        "zh": "速度是位移对时间的导数 · 1"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c06-review-P01 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c06-review-P01 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Displacement s(t)=\\(4 x^{2} + 10 x\\) m, where the variable x denotes time in seconds. Find velocity at x=3 (m/s).</p><p><small>Show your working.</small></p>",
        "zh": "<p>位移 s=\\(4 x^{2} + 10 x\\) m，其中 x 表示时间（s），求 x=3 时速度（m/s）。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Differentiate: v=\\(8 x + 10\\). Substitute x=3 to get \\(34\\).</p><p><b>Answer: \\(34\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>求导 v=\\(8 x + 10\\)，代入 x=3 得 \\(34\\)。</p><p><b>答案：\\(34\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Acceleration as the derivative of velocity with respect to time · 2",
        "zh": "加速度是速度对时间的导数 · 2"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c06-review-P02 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c06-review-P02 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Velocity v=\\(11 x^{2} - 5 x\\) m/s, where x is time (s). Find acceleration at x=2 (m/s²).</p><p><small>Show your working.</small></p>",
        "zh": "<p>速度 v=\\(11 x^{2} - 5 x\\) m/s，其中 x 表示时间（s），求 x=2 时加速度（m/s²）。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Differentiate: acceleration = \\(22 x - 5\\). At x=2 this is \\(39\\).</p><p><b>Answer: \\(39\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>求导得加速度 \\(22 x - 5\\)，代入 x=2 得 \\(39\\)。</p><p><b>答案：\\(39\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Displacement as the integral of velocity with respect to time · 3",
        "zh": "位移是速度对时间的积分 · 3"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c06-review-P03 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c06-review-P03 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Velocity v=\\(11 x + 7\\) m/s, where x is time (s). Find displacement from x=0 to x=4 (m).</p><p><small>Show your working.</small></p>",
        "zh": "<p>速度 v=\\(11 x + 7\\) m/s，其中 x 表示时间（s），求 x=0 至4的位移（m）。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Integrate v: \\(\\frac{11 x^{2}}{2} + 7 x\\). Evaluate at 4 minus 0 to obtain \\(116\\).</p><p><b>Answer: \\(116\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>积分得 \\(\\frac{11 x^{2}}{2} + 7 x\\)，代入上限4减下限0，得 \\(116\\)。</p><p><b>答案：\\(116\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Velocity as the integral of acceleration with respect to time · 4",
        "zh": "速度是加速度对时间的积分 · 4"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c06-review-P04 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c06-review-P04 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Acceleration is \\(9 x\\) m/s² at time x seconds. Initial velocity is \\(11\\) m/s. Find velocity at x=4 (m/s).</p><p><small>Show your working.</small></p>",
        "zh": "<p>x 秒时加速度为 \\(9 x\\) m/s²，初速度 \\(11\\) m/s，求 x=4 时速度（m/s）。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Integrate acceleration: v=\\(\\frac{9 x^{2}}{2}\\)+C. Initial condition gives C=\\(11\\), so v(4)=\\(83\\).</p><p><b>Answer: \\(83\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>积分得 v=\\(\\frac{9 x^{2}}{2}\\)+C，初始条件给出 C=\\(11\\)，故 v(4)=\\(83\\)。</p><p><b>答案：\\(83\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    }
  ],
  "references": []
};
