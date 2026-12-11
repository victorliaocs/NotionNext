window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c17-t01"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c05-t01); NOT this FM lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c05-t01）视频，并非本节 FM 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Acceleration with respect to time · Explore 1",
        "zh": "加速度与时间的关系 · 探究 1"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Eight scenarios: change parameters, inspect diagrams or graphs, predict and reveal reasoning.",
        "zh": "八组情境：切换参数、观察示意图或图像、预测并揭晓推理。"
      }
    },
    {
      "title": {
        "en": "Acceleration with respect to time · Explore 2",
        "zh": "加速度与时间的关系 · 探究 2"
      },
      "src": "lab02.html",
      "embed": true,
      "description": {
        "en": "Eight scenarios: change parameters, inspect diagrams or graphs, predict and reveal reasoning.",
        "zh": "八组情境：切换参数、观察示意图或图像、预测并揭晓推理。"
      }
    }
  ],
  "notes": {
    "en": "<h2>Acceleration with respect to time</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Acceleration with respect to time</li></ul><h3>02 · Core concepts and derivation</h3><h4>17.1 Acceleration with respect to time</h4><p>If acceleration is a function of time, integrate it to obtain velocity, then integrate velocity to obtain displacement. Use initial conditions at each integration step. For a constant mass a=F(t)/m.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(v(t)=v_0+\\int_0^t a(s)\\,ds,\\quad x(t)=x_0+\\int_0^t v(s)\\,ds\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>A particle has a(t)=2t m/s² and v(0)=3 m/s. At t=2.5 s find velocity.</p><p>v=u+∫At dt=3+2t²/2=9.25.</p><p><b>Answer: 9.25 m/s</b></p><h4>Example 2</h4><p>A particle has a(t)=2t m/s² and v(0)=3 m/s. At t=2.5 s find displacement.</p><p>s=ut+At³/6=12.7083.</p><p><b>Answer: 12.7083 m</b></p><h4>Example 3</h4><p>A particle has a(t)=2t m/s² and v(0)=3 m/s. At t=2.5 s find acceleration.</p><p>a=At=5.</p><p><b>Answer: 5 m/s²</b></p><h4>Example 4</h4><p>A particle has a(t)=2t m/s² and v(0)=3 m/s. At t=2.5 s find average acceleration from time zero.</p><p>(v−u)/t=2.5.</p><p><b>Answer: 2.5 m/s²</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>Displacement may be negative; total distance is the integral of speed, splitting at velocity zeros if necessary.</li></ul><h3>05 · Independent practice</h3><p>Draw a diagram, state the sign convention and assumptions, use consistent SI units, and check whether your result is physically possible. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>加速度与时间的关系</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：加速度与时间的关系</li></ul><h3>02 · 核心知识与推导思路</h3><h4>17.1 加速度与时间的关系</h4><p>加速度是时间函数时，先积分得到速度，再积分得到位移。每次积分都要使用初始条件。质量恒定时 a=F(t)/m。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(v(t)=v_0+\\int_0^t a(s)\\,ds,\\quad x(t)=x_0+\\int_0^t v(s)\\,ds\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>质点 a(t)=2t m/s²，v(0)=3 m/s，在 t=2.5 s 求速度。</p><p>v=u+∫At dt=9.25。</p><p><b>答案: 9.25 m/s</b></p><h4>例题 2</h4><p>质点 a(t)=2t m/s²，v(0)=3 m/s，在 t=2.5 s 求位移。</p><p>s=ut+At³/6=12.7083。</p><p><b>答案: 12.7083 m</b></p><h4>例题 3</h4><p>质点 a(t)=2t m/s²，v(0)=3 m/s，在 t=2.5 s 求加速度。</p><p>a=At=5。</p><p><b>答案: 5 m/s²</b></p><h4>例题 4</h4><p>质点 a(t)=2t m/s²，v(0)=3 m/s，在 t=2.5 s 求从零时刻起的平均加速度。</p><p>(v−u)/t=2.5。</p><p><b>答案: 2.5 m/s²</b></p><h3>04 · 易错点与建模假设</h3><ul><li>位移可为负；总路程应对速率积分，必要时在速度为零处分段。</li></ul><h3>05 · 自主练习</h3><p>画示意图、注明正方向与建模假设、统一国际单位，并检查结果是否符合物理约束。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c17-t01-q01",
      "question": {
        "en": "A particle has a(t)=6t m/s² and v(0)=7 m/s. At t=4.5 s find velocity.",
        "zh": "质点 a(t)=6t m/s²，v(0)=7 m/s，在 t=4.5 s 求速度。"
      },
      "options": [
        {
          "en": "101.625 m/s",
          "zh": "101.625 m/s"
        },
        {
          "en": "84.6875 m/s",
          "zh": "84.6875 m/s"
        },
        {
          "en": "50.8125 m/s",
          "zh": "50.8125 m/s"
        },
        {
          "en": "67.75 m/s",
          "zh": "67.75 m/s"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "v=u+∫At dt=7+6t²/2=67.75.",
        "zh": "v=u+∫At dt=67.75。"
      }
    },
    {
      "id": "c17-t01-q02",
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
          "en": "91.9688 m",
          "zh": "91.9688 m"
        },
        {
          "en": "183.9375 m",
          "zh": "183.9375 m"
        },
        {
          "en": "122.625 m",
          "zh": "122.625 m"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "s=ut+At³/6=122.625.",
        "zh": "s=ut+At³/6=122.625。"
      }
    },
    {
      "id": "c17-t01-q03",
      "question": {
        "en": "A particle has a(t)=6t m/s² and v(0)=7 m/s. At t=4.5 s find acceleration.",
        "zh": "质点 a(t)=6t m/s²，v(0)=7 m/s，在 t=4.5 s 求加速度。"
      },
      "options": [
        {
          "en": "40.5 m/s²",
          "zh": "40.5 m/s²"
        },
        {
          "en": "27 m/s²",
          "zh": "27 m/s²"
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
      "correct": 1,
      "explanation": {
        "en": "a=At=27.",
        "zh": "a=At=27。"
      }
    },
    {
      "id": "c17-t01-q04",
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
          "en": "16.875 m/s²",
          "zh": "16.875 m/s²"
        },
        {
          "en": "10.125 m/s²",
          "zh": "10.125 m/s²"
        },
        {
          "en": "20.25 m/s²",
          "zh": "20.25 m/s²"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "(v−u)/t=13.5.",
        "zh": "(v−u)/t=13.5。"
      }
    },
    {
      "id": "c17-t01-q05",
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
          "en": "3.1623 s",
          "zh": "3.1623 s"
        },
        {
          "en": "2.3717 s",
          "zh": "2.3717 s"
        },
        {
          "en": "3.9528 s",
          "zh": "3.9528 s"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Integrate: v=10−t². At v=0, t=√10=3.1623.",
        "zh": "积分得 v=10−t²；令 v=0，t=3.1623。"
      }
    },
    {
      "id": "c17-t01-q06",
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
      "id": "c17-t01-q07",
      "question": {
        "en": "A particle has a(t)=7t m/s² and v(0)=8 m/s. At t=5 s find acceleration.",
        "zh": "质点 a(t)=7t m/s²，v(0)=8 m/s，在 t=5 s 求加速度。"
      },
      "options": [
        {
          "en": "52.5 m/s²",
          "zh": "52.5 m/s²"
        },
        {
          "en": "26.25 m/s²",
          "zh": "26.25 m/s²"
        },
        {
          "en": "35 m/s²",
          "zh": "35 m/s²"
        },
        {
          "en": "43.75 m/s²",
          "zh": "43.75 m/s²"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "a=At=35.",
        "zh": "a=At=35。"
      }
    },
    {
      "id": "c17-t01-q08",
      "question": {
        "en": "A particle has a(t)=7t m/s² and v(0)=8 m/s. At t=5 s find average acceleration from time zero.",
        "zh": "质点 a(t)=7t m/s²，v(0)=8 m/s，在 t=5 s 求从零时刻起的平均加速度。"
      },
      "options": [
        {
          "en": "21.875 m/s²",
          "zh": "21.875 m/s²"
        },
        {
          "en": "26.25 m/s²",
          "zh": "26.25 m/s²"
        },
        {
          "en": "13.125 m/s²",
          "zh": "13.125 m/s²"
        },
        {
          "en": "17.5 m/s²",
          "zh": "17.5 m/s²"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "(v−u)/t=17.5.",
        "zh": "(v−u)/t=17.5。"
      }
    },
    {
      "id": "c17-t01-q09",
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
          "en": "195 m/s",
          "zh": "195 m/s"
        },
        {
          "en": "97.5 m/s",
          "zh": "97.5 m/s"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "v=u+∫At dt=9+8t²/2=130.",
        "zh": "v=u+∫At dt=130。"
      }
    },
    {
      "id": "c17-t01-q10",
      "question": {
        "en": "A particle has a(t)=8t m/s² and v(0)=9 m/s. At t=5.5 s find displacement. (Choose the closest value.)",
        "zh": "质点 a(t)=8t m/s²，v(0)=9 m/s，在 t=5.5 s 求位移。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "407 m",
          "zh": "407 m"
        },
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
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "s=ut+At³/6=271.3333.",
        "zh": "s=ut+At³/6=271.3333。"
      }
    },
    {
      "id": "c17-t01-q11",
      "question": {
        "en": "A particle has a(t)=8t m/s² and v(0)=9 m/s. At t=5.5 s find acceleration.",
        "zh": "质点 a(t)=8t m/s²，v(0)=9 m/s，在 t=5.5 s 求加速度。"
      },
      "options": [
        {
          "en": "66 m/s²",
          "zh": "66 m/s²"
        },
        {
          "en": "44 m/s²",
          "zh": "44 m/s²"
        },
        {
          "en": "55 m/s²",
          "zh": "55 m/s²"
        },
        {
          "en": "33 m/s²",
          "zh": "33 m/s²"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "a=At=44.",
        "zh": "a=At=44。"
      }
    },
    {
      "id": "c17-t01-q12",
      "question": {
        "en": "A particle has a(t)=8t m/s² and v(0)=9 m/s. At t=5.5 s find average acceleration from time zero.",
        "zh": "质点 a(t)=8t m/s²，v(0)=9 m/s，在 t=5.5 s 求从零时刻起的平均加速度。"
      },
      "options": [
        {
          "en": "22 m/s²",
          "zh": "22 m/s²"
        },
        {
          "en": "27.5 m/s²",
          "zh": "27.5 m/s²"
        },
        {
          "en": "16.5 m/s²",
          "zh": "16.5 m/s²"
        },
        {
          "en": "33 m/s²",
          "zh": "33 m/s²"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "(v−u)/t=22.",
        "zh": "(v−u)/t=22。"
      }
    },
    {
      "id": "c17-t01-q13",
      "question": {
        "en": "A particle starts with velocity 12 m/s and acceleration a=−2t m/s². Find first time at rest. (Choose the closest value.)",
        "zh": "质点初速度 12 m/s，加速度 a=−2t m/s²，求首次静止时刻。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "4.3301 s",
          "zh": "4.3301 s"
        },
        {
          "en": "3.4641 s",
          "zh": "3.4641 s"
        },
        {
          "en": "5.1962 s",
          "zh": "5.1962 s"
        },
        {
          "en": "2.5981 s",
          "zh": "2.5981 s"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Integrate: v=12−t². At v=0, t=√12=3.4641.",
        "zh": "积分得 v=12−t²；令 v=0，t=3.4641。"
      }
    },
    {
      "id": "c17-t01-q14",
      "question": {
        "en": "A particle has a(t)=9t m/s² and v(0)=10 m/s. At t=6 s find displacement.",
        "zh": "质点 a(t)=9t m/s²，v(0)=10 m/s，在 t=6 s 求位移。"
      },
      "options": [
        {
          "en": "384 m",
          "zh": "384 m"
        },
        {
          "en": "288 m",
          "zh": "288 m"
        },
        {
          "en": "576 m",
          "zh": "576 m"
        },
        {
          "en": "480 m",
          "zh": "480 m"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "s=ut+At³/6=384.",
        "zh": "s=ut+At³/6=384。"
      }
    },
    {
      "id": "c17-t01-q15",
      "question": {
        "en": "A particle has a(t)=9t m/s² and v(0)=10 m/s. At t=6 s find acceleration.",
        "zh": "质点 a(t)=9t m/s²，v(0)=10 m/s，在 t=6 s 求加速度。"
      },
      "options": [
        {
          "en": "81 m/s²",
          "zh": "81 m/s²"
        },
        {
          "en": "67.5 m/s²",
          "zh": "67.5 m/s²"
        },
        {
          "en": "40.5 m/s²",
          "zh": "40.5 m/s²"
        },
        {
          "en": "54 m/s²",
          "zh": "54 m/s²"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "a=At=54.",
        "zh": "a=At=54。"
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
        "en": "2. Acceleration with respect to time",
        "zh": "2. 加速度与时间的关系"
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
        "en": "3. Acceleration with respect to time",
        "zh": "3. 加速度与时间的关系"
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
        "en": "4. Acceleration with respect to time",
        "zh": "4. 加速度与时间的关系"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A particle has a(t)=11t m/s² and v(0)=12 m/s. At t=7 s find average acceleration from time zero.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>质点 a(t)=11t m/s²，v(0)=12 m/s，在 t=7 s 求从零时刻起的平均加速度。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>(v−u)/t=38.5.</p><p><b>Answer: 38.5 m/s²</b></p>",
        "zh": "<p>(v−u)/t=38.5。</p><p><b>答案：38.5 m/s²</b></p>"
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
        "en": "<p>A particle has a(t)=12t m/s² and v(0)=13 m/s. At t=7.5 s find velocity.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>质点 a(t)=12t m/s²，v(0)=13 m/s，在 t=7.5 s 求速度。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>v=u+∫At dt=13+12t²/2=350.5.</p><p><b>Answer: 350.5 m/s</b></p>",
        "zh": "<p>v=u+∫At dt=350.5。</p><p><b>答案：350.5 m/s</b></p>"
      }
    }
  ],
  "references": []
};
