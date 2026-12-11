window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c17-review"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c05-t03); NOT this FM lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c05-t03）视频，并非本节 FM 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "End-of-chapter review exercise 17 · Explore 1",
        "zh": "第 17 章章末复习 · 探究 1"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Eight scenarios: change parameters, inspect diagrams or graphs, predict and reveal reasoning.",
        "zh": "八组情境：切换参数、观察示意图或图像、预测并揭晓推理。"
      }
    }
  ],
  "notes": {
    "en": "<h2>End-of-chapter review exercise 17</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Acceleration with respect to time</li><li>Explain, model and solve problems involving Acceleration with respect to displacement</li></ul><h3>02 · Core concepts and derivation</h3><h4>17.1 Acceleration with respect to time</h4><p>If acceleration is a function of time, integrate it to obtain velocity, then integrate velocity to obtain displacement. Use initial conditions at each integration step. For a constant mass a=F(t)/m.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(v(t)=v_0+\\int_0^t a(s)\\,ds,\\quad x(t)=x_0+\\int_0^t v(s)\\,ds\\)</div><h4>17.2 Acceleration with respect to displacement</h4><p>When acceleration depends on displacement, use the chain rule a=dv/dt=v dv/dx. Integrate with respect to position, using initial speed to determine the constant. Choose the sign of velocity from the actual direction of motion.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(a=v\\frac{dv}{dx},\\quad v^2=u^2+2\\int_{x_0}^x a(s)\\,ds\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>A particle has a(t)=2t m/s² and v(0)=3 m/s. At t=2.5 s find velocity.</p><p>v=u+∫At dt=3+2t²/2=9.25.</p><p><b>Answer: 9.25 m/s</b></p><h4>Example 2</h4><p>A particle moves in positive x with a(x)=2x m/s², v(0)=4 m/s. At x=3 m find speed.</p><p>v²=u²+2∫Ax dx=34; speed=5.831.</p><p><b>Answer: 5.831 m/s</b></p><h4>Example 3</h4><p>A particle has a(t)=2t m/s² and v(0)=3 m/s. At t=2.5 s find displacement.</p><p>s=ut+At³/6=12.7083.</p><p><b>Answer: 12.7083 m</b></p><h4>Example 4</h4><p>A particle moves in positive x with a(x)=2x m/s², v(0)=4 m/s. At x=3 m find square of speed.</p><p>v²=4²+2×3²=34.</p><p><b>Answer: 34 m²/s²</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>Displacement may be negative; total distance is the integral of speed, splitting at velocity zeros if necessary.</li><li>A negative calculated v² means that position is inaccessible on the assumed motion branch.</li></ul><h3>05 · Independent practice</h3><p>Draw a diagram, state the sign convention and assumptions, use consistent SI units, and check whether your result is physically possible. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>第 17 章章末复习</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：加速度与时间的关系</li><li>理解、建模并解决：加速度与位移的关系</li></ul><h3>02 · 核心知识与推导思路</h3><h4>17.1 加速度与时间的关系</h4><p>加速度是时间函数时，先积分得到速度，再积分得到位移。每次积分都要使用初始条件。质量恒定时 a=F(t)/m。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(v(t)=v_0+\\int_0^t a(s)\\,ds,\\quad x(t)=x_0+\\int_0^t v(s)\\,ds\\)</div><h4>17.2 加速度与位移的关系</h4><p>加速度依赖位移时用链式法则 a=dv/dt=v dv/dx。对位置积分，并用初速度确定常数；根据运动实际方向选择速度的符号。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(a=v\\frac{dv}{dx},\\quad v^2=u^2+2\\int_{x_0}^x a(s)\\,ds\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>质点 a(t)=2t m/s²，v(0)=3 m/s，在 t=2.5 s 求速度。</p><p>v=u+∫At dt=9.25。</p><p><b>答案: 9.25 m/s</b></p><h4>例题 2</h4><p>质点沿 x 正向运动，a(x)=2x m/s²，v(0)=4 m/s。在 x=3 m 求速率。</p><p>v²=u²+2∫Ax dx，速率=5.831。</p><p><b>答案: 5.831 m/s</b></p><h4>例题 3</h4><p>质点 a(t)=2t m/s²，v(0)=3 m/s，在 t=2.5 s 求位移。</p><p>s=ut+At³/6=12.7083。</p><p><b>答案: 12.7083 m</b></p><h4>例题 4</h4><p>质点沿 x 正向运动，a(x)=2x m/s²，v(0)=4 m/s。在 x=3 m 求速率平方。</p><p>v²=4²+2×3²=34。</p><p><b>答案: 34 m²/s²</b></p><h3>04 · 易错点与建模假设</h3><ul><li>位移可为负；总路程应对速率积分，必要时在速度为零处分段。</li><li>若算得 v² 为负，说明该运动分支无法到达该位置。</li></ul><h3>05 · 自主练习</h3><p>画示意图、注明正方向与建模假设、统一国际单位，并检查结果是否符合物理约束。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c17-review-q01",
      "question": {
        "en": "A particle has a(t)=6t m/s² and v(0)=7 m/s. At t=4.5 s find velocity.",
        "zh": "质点 a(t)=6t m/s²，v(0)=7 m/s，在 t=4.5 s 求速度。"
      },
      "options": [
        {
          "en": "84.6875 m/s",
          "zh": "84.6875 m/s"
        },
        {
          "en": "67.75 m/s",
          "zh": "67.75 m/s"
        },
        {
          "en": "101.625 m/s",
          "zh": "101.625 m/s"
        },
        {
          "en": "50.8125 m/s",
          "zh": "50.8125 m/s"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "v=u+∫At dt=7+6t²/2=67.75.",
        "zh": "v=u+∫At dt=67.75。"
      }
    },
    {
      "id": "c17-review-q02",
      "question": {
        "en": "A particle moves in positive x with a(x)=6x m/s², v(0)=8 m/s. At x=7 m find speed. (Choose the closest value.)",
        "zh": "质点沿 x 正向运动，a(x)=6x m/s²，v(0)=8 m/s。在 x=7 m 求速率。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "14.1907 m/s",
          "zh": "14.1907 m/s"
        },
        {
          "en": "28.3813 m/s",
          "zh": "28.3813 m/s"
        },
        {
          "en": "23.6511 m/s",
          "zh": "23.6511 m/s"
        },
        {
          "en": "18.9209 m/s",
          "zh": "18.9209 m/s"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "v²=u²+2∫Ax dx=358; speed=18.9209.",
        "zh": "v²=u²+2∫Ax dx，速率=18.9209。"
      }
    },
    {
      "id": "c17-review-q03",
      "question": {
        "en": "A particle has a(t)=6t m/s² and v(0)=7 m/s. At t=4.5 s find displacement.",
        "zh": "质点 a(t)=6t m/s²，v(0)=7 m/s，在 t=4.5 s 求位移。"
      },
      "options": [
        {
          "en": "153.2812 m",
          "zh": "153.2812 m"
        },
        {
          "en": "122.625 m",
          "zh": "122.625 m"
        },
        {
          "en": "91.9688 m",
          "zh": "91.9688 m"
        },
        {
          "en": "183.9375 m",
          "zh": "183.9375 m"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "s=ut+At³/6=122.625.",
        "zh": "s=ut+At³/6=122.625。"
      }
    },
    {
      "id": "c17-review-q04",
      "question": {
        "en": "A particle moves in positive x with a(x)=6x m/s², v(0)=8 m/s. At x=7 m find square of speed.",
        "zh": "质点沿 x 正向运动，a(x)=6x m/s²，v(0)=8 m/s。在 x=7 m 求速率平方。"
      },
      "options": [
        {
          "en": "268.5 m²/s²",
          "zh": "268.5 m²/s²"
        },
        {
          "en": "537 m²/s²",
          "zh": "537 m²/s²"
        },
        {
          "en": "447.5 m²/s²",
          "zh": "447.5 m²/s²"
        },
        {
          "en": "358 m²/s²",
          "zh": "358 m²/s²"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "v²=8²+6×7²=358.",
        "zh": "v²=8²+6×7²=358。"
      }
    },
    {
      "id": "c17-review-q05",
      "question": {
        "en": "A particle has a(t)=6t m/s² and v(0)=7 m/s. At t=4.5 s find acceleration.",
        "zh": "质点 a(t)=6t m/s²，v(0)=7 m/s，在 t=4.5 s 求加速度。"
      },
      "options": [
        {
          "en": "27 m/s²",
          "zh": "27 m/s²"
        },
        {
          "en": "40.5 m/s²",
          "zh": "40.5 m/s²"
        },
        {
          "en": "20.25 m/s²",
          "zh": "20.25 m/s²"
        },
        {
          "en": "33.75 m/s²",
          "zh": "33.75 m/s²"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "a=At=27.",
        "zh": "a=At=27。"
      }
    },
    {
      "id": "c17-review-q06",
      "question": {
        "en": "A particle moves in positive x with a(x)=6x m/s², v(0)=8 m/s. At x=7 m find acceleration.",
        "zh": "质点沿 x 正向运动，a(x)=6x m/s²，v(0)=8 m/s。在 x=7 m 求加速度。"
      },
      "options": [
        {
          "en": "31.5 m/s²",
          "zh": "31.5 m/s²"
        },
        {
          "en": "42 m/s²",
          "zh": "42 m/s²"
        },
        {
          "en": "52.5 m/s²",
          "zh": "52.5 m/s²"
        },
        {
          "en": "63 m/s²",
          "zh": "63 m/s²"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "a=Ax=42.",
        "zh": "a=Ax=42。"
      }
    },
    {
      "id": "c17-review-q07",
      "question": {
        "en": "A particle has a(t)=6t m/s² and v(0)=7 m/s. At t=4.5 s find average acceleration from time zero.",
        "zh": "质点 a(t)=6t m/s²，v(0)=7 m/s，在 t=4.5 s 求从零时刻起的平均加速度。"
      },
      "options": [
        {
          "en": "13.5 m/s²",
          "zh": "13.5 m/s²"
        },
        {
          "en": "10.125 m/s²",
          "zh": "10.125 m/s²"
        },
        {
          "en": "20.25 m/s²",
          "zh": "20.25 m/s²"
        },
        {
          "en": "16.875 m/s²",
          "zh": "16.875 m/s²"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "(v−u)/t=13.5.",
        "zh": "(v−u)/t=13.5。"
      }
    },
    {
      "id": "c17-review-q08",
      "question": {
        "en": "A particle moves in positive x with a(x)=6x m/s², v(0)=8 m/s. At x=7 m find work per unit mass from 0 to x.",
        "zh": "质点沿 x 正向运动，a(x)=6x m/s²，v(0)=8 m/s。在 x=7 m 求从 0 至 x 单位质量所受合力做功。"
      },
      "options": [
        {
          "en": "110.25 J/kg",
          "zh": "110.25 J/kg"
        },
        {
          "en": "220.5 J/kg",
          "zh": "220.5 J/kg"
        },
        {
          "en": "183.75 J/kg",
          "zh": "183.75 J/kg"
        },
        {
          "en": "147 J/kg",
          "zh": "147 J/kg"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "∫a dx=Ax²/2=147.",
        "zh": "∫a dx=Ax²/2=147。"
      }
    },
    {
      "id": "c17-review-q09",
      "question": {
        "en": "A particle starts with velocity 10 m/s and acceleration a=−2t m/s². Find first time at rest. (Choose the closest value.)",
        "zh": "质点初速度 10 m/s，加速度 a=−2t m/s²，求首次静止时刻。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "4.7434 s",
          "zh": "4.7434 s"
        },
        {
          "en": "2.3717 s",
          "zh": "2.3717 s"
        },
        {
          "en": "3.1623 s",
          "zh": "3.1623 s"
        },
        {
          "en": "3.9528 s",
          "zh": "3.9528 s"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Integrate: v=10−t². At v=0, t=√10=3.1623.",
        "zh": "积分得 v=10−t²；令 v=0，t=3.1623。"
      }
    },
    {
      "id": "c17-review-q10",
      "question": {
        "en": "A particle starts at x=0 with speed 10 m/s and moves positively under a=−2x m/s². Find first stopping displacement. (Choose the closest value.)",
        "zh": "质点从 x=0 以速率 10 m/s 向正方向运动，加速度 a=−2x m/s²，求首次停止时位移。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "10.6066 m",
          "zh": "10.6066 m"
        },
        {
          "en": "5.3033 m",
          "zh": "5.3033 m"
        },
        {
          "en": "8.8388 m",
          "zh": "8.8388 m"
        },
        {
          "en": "7.0711 m",
          "zh": "7.0711 m"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "v²=10²+2∫(−2x)dx=100−2x². Set v=0: x=7.0711.",
        "zh": "v²=u²−2x²，令 v=0 得 x=7.0711。"
      }
    },
    {
      "id": "c17-review-q11",
      "question": {
        "en": "A particle has a(t)=7t m/s² and v(0)=8 m/s. At t=5 s find displacement. (Choose the closest value.)",
        "zh": "质点 a(t)=7t m/s²，v(0)=8 m/s，在 t=5 s 求位移。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "278.75 m",
          "zh": "278.75 m"
        },
        {
          "en": "139.375 m",
          "zh": "139.375 m"
        },
        {
          "en": "185.8333 m",
          "zh": "185.8333 m"
        },
        {
          "en": "232.2917 m",
          "zh": "232.2917 m"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "s=ut+At³/6=185.8333.",
        "zh": "s=ut+At³/6=185.8333。"
      }
    },
    {
      "id": "c17-review-q12",
      "question": {
        "en": "A particle moves in positive x with a(x)=7x m/s², v(0)=9 m/s. At x=8 m find square of speed.",
        "zh": "质点沿 x 正向运动，a(x)=7x m/s²，v(0)=9 m/s。在 x=8 m 求速率平方。"
      },
      "options": [
        {
          "en": "661.25 m²/s²",
          "zh": "661.25 m²/s²"
        },
        {
          "en": "529 m²/s²",
          "zh": "529 m²/s²"
        },
        {
          "en": "396.75 m²/s²",
          "zh": "396.75 m²/s²"
        },
        {
          "en": "793.5 m²/s²",
          "zh": "793.5 m²/s²"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "v²=9²+7×8²=529.",
        "zh": "v²=9²+7×8²=529。"
      }
    },
    {
      "id": "c17-review-q13",
      "question": {
        "en": "A particle has a(t)=7t m/s² and v(0)=8 m/s. At t=5 s find acceleration.",
        "zh": "质点 a(t)=7t m/s²，v(0)=8 m/s，在 t=5 s 求加速度。"
      },
      "options": [
        {
          "en": "43.75 m/s²",
          "zh": "43.75 m/s²"
        },
        {
          "en": "26.25 m/s²",
          "zh": "26.25 m/s²"
        },
        {
          "en": "52.5 m/s²",
          "zh": "52.5 m/s²"
        },
        {
          "en": "35 m/s²",
          "zh": "35 m/s²"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "a=At=35.",
        "zh": "a=At=35。"
      }
    },
    {
      "id": "c17-review-q14",
      "question": {
        "en": "A particle moves in positive x with a(x)=7x m/s², v(0)=9 m/s. At x=8 m find acceleration.",
        "zh": "质点沿 x 正向运动，a(x)=7x m/s²，v(0)=9 m/s。在 x=8 m 求加速度。"
      },
      "options": [
        {
          "en": "56 m/s²",
          "zh": "56 m/s²"
        },
        {
          "en": "84 m/s²",
          "zh": "84 m/s²"
        },
        {
          "en": "42 m/s²",
          "zh": "42 m/s²"
        },
        {
          "en": "70 m/s²",
          "zh": "70 m/s²"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "a=Ax=56.",
        "zh": "a=Ax=56。"
      }
    },
    {
      "id": "c17-review-q15",
      "question": {
        "en": "A particle has a(t)=7t m/s² and v(0)=8 m/s. At t=5 s find average acceleration from time zero.",
        "zh": "质点 a(t)=7t m/s²，v(0)=8 m/s，在 t=5 s 求从零时刻起的平均加速度。"
      },
      "options": [
        {
          "en": "17.5 m/s²",
          "zh": "17.5 m/s²"
        },
        {
          "en": "21.875 m/s²",
          "zh": "21.875 m/s²"
        },
        {
          "en": "13.125 m/s²",
          "zh": "13.125 m/s²"
        },
        {
          "en": "26.25 m/s²",
          "zh": "26.25 m/s²"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "(v−u)/t=17.5.",
        "zh": "(v−u)/t=17.5。"
      }
    },
    {
      "id": "c17-review-q16",
      "question": {
        "en": "A particle moves in positive x with a(x)=7x m/s², v(0)=9 m/s. At x=8 m find work per unit mass from 0 to x.",
        "zh": "质点沿 x 正向运动，a(x)=7x m/s²，v(0)=9 m/s。在 x=8 m 求从 0 至 x 单位质量所受合力做功。"
      },
      "options": [
        {
          "en": "280 J/kg",
          "zh": "280 J/kg"
        },
        {
          "en": "168 J/kg",
          "zh": "168 J/kg"
        },
        {
          "en": "224 J/kg",
          "zh": "224 J/kg"
        },
        {
          "en": "336 J/kg",
          "zh": "336 J/kg"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "∫a dx=Ax²/2=224.",
        "zh": "∫a dx=Ax²/2=224。"
      }
    },
    {
      "id": "c17-review-q17",
      "question": {
        "en": "A particle has a(t)=8t m/s² and v(0)=9 m/s. At t=5.5 s find velocity.",
        "zh": "质点 a(t)=8t m/s²，v(0)=9 m/s，在 t=5.5 s 求速度。"
      },
      "options": [
        {
          "en": "162.5 m/s",
          "zh": "162.5 m/s"
        },
        {
          "en": "130 m/s",
          "zh": "130 m/s"
        },
        {
          "en": "97.5 m/s",
          "zh": "97.5 m/s"
        },
        {
          "en": "195 m/s",
          "zh": "195 m/s"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "v=u+∫At dt=9+8t²/2=130.",
        "zh": "v=u+∫At dt=130。"
      }
    },
    {
      "id": "c17-review-q18",
      "question": {
        "en": "A particle moves in positive x with a(x)=8x m/s², v(0)=10 m/s. At x=9 m find speed. (Choose the closest value.)",
        "zh": "质点沿 x 正向运动，a(x)=8x m/s²，v(0)=10 m/s。在 x=9 m 求速率。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "34.187 m/s",
          "zh": "34.187 m/s"
        },
        {
          "en": "41.0244 m/s",
          "zh": "41.0244 m/s"
        },
        {
          "en": "27.3496 m/s",
          "zh": "27.3496 m/s"
        },
        {
          "en": "20.5122 m/s",
          "zh": "20.5122 m/s"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "v²=u²+2∫Ax dx=748; speed=27.3496.",
        "zh": "v²=u²+2∫Ax dx，速率=27.3496。"
      }
    },
    {
      "id": "c17-review-q19",
      "question": {
        "en": "A particle has a(t)=8t m/s² and v(0)=9 m/s. At t=5.5 s find displacement. (Choose the closest value.)",
        "zh": "质点 a(t)=8t m/s²，v(0)=9 m/s，在 t=5.5 s 求位移。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "203.5 m",
          "zh": "203.5 m"
        },
        {
          "en": "271.3333 m",
          "zh": "271.3333 m"
        },
        {
          "en": "339.1667 m",
          "zh": "339.1667 m"
        },
        {
          "en": "407 m",
          "zh": "407 m"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "s=ut+At³/6=271.3333.",
        "zh": "s=ut+At³/6=271.3333。"
      }
    },
    {
      "id": "c17-review-q20",
      "question": {
        "en": "A particle moves in positive x with a(x)=8x m/s², v(0)=10 m/s. At x=9 m find square of speed.",
        "zh": "质点沿 x 正向运动，a(x)=8x m/s²，v(0)=10 m/s。在 x=9 m 求速率平方。"
      },
      "options": [
        {
          "en": "1122 m²/s²",
          "zh": "1122 m²/s²"
        },
        {
          "en": "935 m²/s²",
          "zh": "935 m²/s²"
        },
        {
          "en": "561 m²/s²",
          "zh": "561 m²/s²"
        },
        {
          "en": "748 m²/s²",
          "zh": "748 m²/s²"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "v²=10²+8×9²=748.",
        "zh": "v²=10²+8×9²=748。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Acceleration with respect to time",
        "zh": "1. 加速度与时间的关系"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A particle starts with velocity 14 m/s and acceleration a=−2t m/s². Find first time at rest.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>质点初速度 14 m/s，加速度 a=−2t m/s²，求首次静止时刻。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Integrate: v=14−t². At v=0, t=√14=3.7417.</p><p><b>Answer: 3.7417 s</b></p>",
        "zh": "<p>积分得 v=14−t²；令 v=0，t=3.7417。</p><p><b>答案：3.7417 s</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Acceleration with respect to displacement",
        "zh": "2. 加速度与位移的关系"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A particle starts at x=0 with speed 14 m/s and moves positively under a=−2x m/s². Find first stopping displacement.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>质点从 x=0 以速率 14 m/s 向正方向运动，加速度 a=−2x m/s²，求首次停止时位移。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>v²=14²+2∫(−2x)dx=196−2x². Set v=0: x=9.8995.</p><p><b>Answer: 9.8995 m</b></p>",
        "zh": "<p>v²=u²−2x²，令 v=0 得 x=9.8995。</p><p><b>答案：9.8995 m</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Acceleration with respect to time",
        "zh": "3. 加速度与时间的关系"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A particle has a(t)=11t m/s² and v(0)=12 m/s. At t=7 s find displacement.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>质点 a(t)=11t m/s²，v(0)=12 m/s，在 t=7 s 求位移。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>s=ut+At³/6=712.8333.</p><p><b>Answer: 712.8333 m</b></p>",
        "zh": "<p>s=ut+At³/6=712.8333。</p><p><b>答案：712.8333 m</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Acceleration with respect to displacement",
        "zh": "4. 加速度与位移的关系"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A particle moves in positive x with a(x)=11x m/s², v(0)=13 m/s. At x=12 m find square of speed.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>质点沿 x 正向运动，a(x)=11x m/s²，v(0)=13 m/s。在 x=12 m 求速率平方。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>v²=13²+11×12²=1753.</p><p><b>Answer: 1753 m²/s²</b></p>",
        "zh": "<p>v²=13²+11×12²=1753。</p><p><b>答案：1753 m²/s²</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Acceleration with respect to time",
        "zh": "5. 加速度与时间的关系"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A particle has a(t)=11t m/s² and v(0)=12 m/s. At t=7 s find acceleration.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>质点 a(t)=11t m/s²，v(0)=12 m/s，在 t=7 s 求加速度。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>a=At=77.</p><p><b>Answer: 77 m/s²</b></p>",
        "zh": "<p>a=At=77。</p><p><b>答案：77 m/s²</b></p>"
      }
    },
    {
      "title": {
        "en": "6. Acceleration with respect to displacement",
        "zh": "6. 加速度与位移的关系"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A particle moves in positive x with a(x)=11x m/s², v(0)=13 m/s. At x=12 m find acceleration.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>质点沿 x 正向运动，a(x)=11x m/s²，v(0)=13 m/s。在 x=12 m 求加速度。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>a=Ax=132.</p><p><b>Answer: 132 m/s²</b></p>",
        "zh": "<p>a=Ax=132。</p><p><b>答案：132 m/s²</b></p>"
      }
    }
  ],
  "references": []
};
