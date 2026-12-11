window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c17-t02"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c05-t02); NOT this FM lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c05-t02）视频，并非本节 FM 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Acceleration with respect to displacement · Explore 1",
        "zh": "加速度与位移的关系 · 探究 1"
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
        "en": "Acceleration with respect to displacement · Explore 2",
        "zh": "加速度与位移的关系 · 探究 2"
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
    "en": "<h2>Acceleration with respect to displacement</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Acceleration with respect to displacement</li></ul><h3>02 · Core concepts and derivation</h3><h4>17.2 Acceleration with respect to displacement</h4><p>When acceleration depends on displacement, use the chain rule a=dv/dt=v dv/dx. Integrate with respect to position, using initial speed to determine the constant. Choose the sign of velocity from the actual direction of motion.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(a=v\\frac{dv}{dx},\\quad v^2=u^2+2\\int_{x_0}^x a(s)\\,ds\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>A particle moves in positive x with a(x)=2x m/s², v(0)=4 m/s. At x=3 m find speed.</p><p>v²=u²+2∫Ax dx=34; speed=5.831.</p><p><b>Answer: 5.831 m/s</b></p><h4>Example 2</h4><p>A particle moves in positive x with a(x)=2x m/s², v(0)=4 m/s. At x=3 m find square of speed.</p><p>v²=4²+2×3²=34.</p><p><b>Answer: 34 m²/s²</b></p><h4>Example 3</h4><p>A particle moves in positive x with a(x)=2x m/s², v(0)=4 m/s. At x=3 m find acceleration.</p><p>a=Ax=6.</p><p><b>Answer: 6 m/s²</b></p><h4>Example 4</h4><p>A particle moves in positive x with a(x)=2x m/s², v(0)=4 m/s. At x=3 m find work per unit mass from 0 to x.</p><p>∫a dx=Ax²/2=9.</p><p><b>Answer: 9 J/kg</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>A negative calculated v² means that position is inaccessible on the assumed motion branch.</li></ul><h3>05 · Independent practice</h3><p>Draw a diagram, state the sign convention and assumptions, use consistent SI units, and check whether your result is physically possible. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>加速度与位移的关系</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：加速度与位移的关系</li></ul><h3>02 · 核心知识与推导思路</h3><h4>17.2 加速度与位移的关系</h4><p>加速度依赖位移时用链式法则 a=dv/dt=v dv/dx。对位置积分，并用初速度确定常数；根据运动实际方向选择速度的符号。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(a=v\\frac{dv}{dx},\\quad v^2=u^2+2\\int_{x_0}^x a(s)\\,ds\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>质点沿 x 正向运动，a(x)=2x m/s²，v(0)=4 m/s。在 x=3 m 求速率。</p><p>v²=u²+2∫Ax dx，速率=5.831。</p><p><b>答案: 5.831 m/s</b></p><h4>例题 2</h4><p>质点沿 x 正向运动，a(x)=2x m/s²，v(0)=4 m/s。在 x=3 m 求速率平方。</p><p>v²=4²+2×3²=34。</p><p><b>答案: 34 m²/s²</b></p><h4>例题 3</h4><p>质点沿 x 正向运动，a(x)=2x m/s²，v(0)=4 m/s。在 x=3 m 求加速度。</p><p>a=Ax=6。</p><p><b>答案: 6 m/s²</b></p><h4>例题 4</h4><p>质点沿 x 正向运动，a(x)=2x m/s²，v(0)=4 m/s。在 x=3 m 求从 0 至 x 单位质量所受合力做功。</p><p>∫a dx=Ax²/2=9。</p><p><b>答案: 9 J/kg</b></p><h3>04 · 易错点与建模假设</h3><ul><li>若算得 v² 为负，说明该运动分支无法到达该位置。</li></ul><h3>05 · 自主练习</h3><p>画示意图、注明正方向与建模假设、统一国际单位，并检查结果是否符合物理约束。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c17-t02-q01",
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
          "en": "18.9209 m/s",
          "zh": "18.9209 m/s"
        },
        {
          "en": "23.6511 m/s",
          "zh": "23.6511 m/s"
        },
        {
          "en": "28.3813 m/s",
          "zh": "28.3813 m/s"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "v²=u²+2∫Ax dx=358; speed=18.9209.",
        "zh": "v²=u²+2∫Ax dx，速率=18.9209。"
      }
    },
    {
      "id": "c17-t02-q02",
      "question": {
        "en": "A particle moves in positive x with a(x)=6x m/s², v(0)=8 m/s. At x=7 m find square of speed.",
        "zh": "质点沿 x 正向运动，a(x)=6x m/s²，v(0)=8 m/s。在 x=7 m 求速率平方。"
      },
      "options": [
        {
          "en": "358 m²/s²",
          "zh": "358 m²/s²"
        },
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
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "v²=8²+6×7²=358.",
        "zh": "v²=8²+6×7²=358。"
      }
    },
    {
      "id": "c17-t02-q03",
      "question": {
        "en": "A particle moves in positive x with a(x)=6x m/s², v(0)=8 m/s. At x=7 m find acceleration.",
        "zh": "质点沿 x 正向运动，a(x)=6x m/s²，v(0)=8 m/s。在 x=7 m 求加速度。"
      },
      "options": [
        {
          "en": "52.5 m/s²",
          "zh": "52.5 m/s²"
        },
        {
          "en": "42 m/s²",
          "zh": "42 m/s²"
        },
        {
          "en": "31.5 m/s²",
          "zh": "31.5 m/s²"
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
      "id": "c17-t02-q04",
      "question": {
        "en": "A particle moves in positive x with a(x)=6x m/s², v(0)=8 m/s. At x=7 m find work per unit mass from 0 to x.",
        "zh": "质点沿 x 正向运动，a(x)=6x m/s²，v(0)=8 m/s。在 x=7 m 求从 0 至 x 单位质量所受合力做功。"
      },
      "options": [
        {
          "en": "147 J/kg",
          "zh": "147 J/kg"
        },
        {
          "en": "110.25 J/kg",
          "zh": "110.25 J/kg"
        },
        {
          "en": "183.75 J/kg",
          "zh": "183.75 J/kg"
        },
        {
          "en": "220.5 J/kg",
          "zh": "220.5 J/kg"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "∫a dx=Ax²/2=147.",
        "zh": "∫a dx=Ax²/2=147。"
      }
    },
    {
      "id": "c17-t02-q05",
      "question": {
        "en": "A particle starts at x=0 with speed 10 m/s and moves positively under a=−2x m/s². Find first stopping displacement. (Choose the closest value.)",
        "zh": "质点从 x=0 以速率 10 m/s 向正方向运动，加速度 a=−2x m/s²，求首次停止时位移。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "8.8388 m",
          "zh": "8.8388 m"
        },
        {
          "en": "7.0711 m",
          "zh": "7.0711 m"
        },
        {
          "en": "10.6066 m",
          "zh": "10.6066 m"
        },
        {
          "en": "5.3033 m",
          "zh": "5.3033 m"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "v²=10²+2∫(−2x)dx=100−2x². Set v=0: x=7.0711.",
        "zh": "v²=u²−2x²，令 v=0 得 x=7.0711。"
      }
    },
    {
      "id": "c17-t02-q06",
      "question": {
        "en": "A particle moves in positive x with a(x)=7x m/s², v(0)=9 m/s. At x=8 m find square of speed.",
        "zh": "质点沿 x 正向运动，a(x)=7x m/s²，v(0)=9 m/s。在 x=8 m 求速率平方。"
      },
      "options": [
        {
          "en": "396.75 m²/s²",
          "zh": "396.75 m²/s²"
        },
        {
          "en": "793.5 m²/s²",
          "zh": "793.5 m²/s²"
        },
        {
          "en": "529 m²/s²",
          "zh": "529 m²/s²"
        },
        {
          "en": "661.25 m²/s²",
          "zh": "661.25 m²/s²"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "v²=9²+7×8²=529.",
        "zh": "v²=9²+7×8²=529。"
      }
    },
    {
      "id": "c17-t02-q07",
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
      "id": "c17-t02-q08",
      "question": {
        "en": "A particle moves in positive x with a(x)=7x m/s², v(0)=9 m/s. At x=8 m find work per unit mass from 0 to x.",
        "zh": "质点沿 x 正向运动，a(x)=7x m/s²，v(0)=9 m/s。在 x=8 m 求从 0 至 x 单位质量所受合力做功。"
      },
      "options": [
        {
          "en": "336 J/kg",
          "zh": "336 J/kg"
        },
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
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "∫a dx=Ax²/2=224.",
        "zh": "∫a dx=Ax²/2=224。"
      }
    },
    {
      "id": "c17-t02-q09",
      "question": {
        "en": "A particle moves in positive x with a(x)=8x m/s², v(0)=10 m/s. At x=9 m find speed. (Choose the closest value.)",
        "zh": "质点沿 x 正向运动，a(x)=8x m/s²，v(0)=10 m/s。在 x=9 m 求速率。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "41.0244 m/s",
          "zh": "41.0244 m/s"
        },
        {
          "en": "20.5122 m/s",
          "zh": "20.5122 m/s"
        },
        {
          "en": "27.3496 m/s",
          "zh": "27.3496 m/s"
        },
        {
          "en": "34.187 m/s",
          "zh": "34.187 m/s"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "v²=u²+2∫Ax dx=748; speed=27.3496.",
        "zh": "v²=u²+2∫Ax dx，速率=27.3496。"
      }
    },
    {
      "id": "c17-t02-q10",
      "question": {
        "en": "A particle moves in positive x with a(x)=8x m/s², v(0)=10 m/s. At x=9 m find square of speed.",
        "zh": "质点沿 x 正向运动，a(x)=8x m/s²，v(0)=10 m/s。在 x=9 m 求速率平方。"
      },
      "options": [
        {
          "en": "748 m²/s²",
          "zh": "748 m²/s²"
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
          "en": "1122 m²/s²",
          "zh": "1122 m²/s²"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "v²=10²+8×9²=748.",
        "zh": "v²=10²+8×9²=748。"
      }
    },
    {
      "id": "c17-t02-q11",
      "question": {
        "en": "A particle moves in positive x with a(x)=8x m/s², v(0)=10 m/s. At x=9 m find acceleration.",
        "zh": "质点沿 x 正向运动，a(x)=8x m/s²，v(0)=10 m/s。在 x=9 m 求加速度。"
      },
      "options": [
        {
          "en": "108 m/s²",
          "zh": "108 m/s²"
        },
        {
          "en": "54 m/s²",
          "zh": "54 m/s²"
        },
        {
          "en": "72 m/s²",
          "zh": "72 m/s²"
        },
        {
          "en": "90 m/s²",
          "zh": "90 m/s²"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "a=Ax=72.",
        "zh": "a=Ax=72。"
      }
    },
    {
      "id": "c17-t02-q12",
      "question": {
        "en": "A particle moves in positive x with a(x)=8x m/s², v(0)=10 m/s. At x=9 m find work per unit mass from 0 to x.",
        "zh": "质点沿 x 正向运动，a(x)=8x m/s²，v(0)=10 m/s。在 x=9 m 求从 0 至 x 单位质量所受合力做功。"
      },
      "options": [
        {
          "en": "243 J/kg",
          "zh": "243 J/kg"
        },
        {
          "en": "324 J/kg",
          "zh": "324 J/kg"
        },
        {
          "en": "405 J/kg",
          "zh": "405 J/kg"
        },
        {
          "en": "486 J/kg",
          "zh": "486 J/kg"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "∫a dx=Ax²/2=324.",
        "zh": "∫a dx=Ax²/2=324。"
      }
    },
    {
      "id": "c17-t02-q13",
      "question": {
        "en": "A particle starts at x=0 with speed 12 m/s and moves positively under a=−2x m/s². Find first stopping displacement. (Choose the closest value.)",
        "zh": "质点从 x=0 以速率 12 m/s 向正方向运动，加速度 a=−2x m/s²，求首次停止时位移。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "8.4853 m",
          "zh": "8.4853 m"
        },
        {
          "en": "12.7279 m",
          "zh": "12.7279 m"
        },
        {
          "en": "6.364 m",
          "zh": "6.364 m"
        },
        {
          "en": "10.6066 m",
          "zh": "10.6066 m"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "v²=12²+2∫(−2x)dx=144−2x². Set v=0: x=8.4853.",
        "zh": "v²=u²−2x²，令 v=0 得 x=8.4853。"
      }
    },
    {
      "id": "c17-t02-q14",
      "question": {
        "en": "A particle moves in positive x with a(x)=9x m/s², v(0)=11 m/s. At x=10 m find square of speed.",
        "zh": "质点沿 x 正向运动，a(x)=9x m/s²，v(0)=11 m/s。在 x=10 m 求速率平方。"
      },
      "options": [
        {
          "en": "765.75 m²/s²",
          "zh": "765.75 m²/s²"
        },
        {
          "en": "1021 m²/s²",
          "zh": "1021 m²/s²"
        },
        {
          "en": "1531.5 m²/s²",
          "zh": "1531.5 m²/s²"
        },
        {
          "en": "1276.25 m²/s²",
          "zh": "1276.25 m²/s²"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "v²=11²+9×10²=1021.",
        "zh": "v²=11²+9×10²=1021。"
      }
    },
    {
      "id": "c17-t02-q15",
      "question": {
        "en": "A particle moves in positive x with a(x)=9x m/s², v(0)=11 m/s. At x=10 m find acceleration.",
        "zh": "质点沿 x 正向运动，a(x)=9x m/s²，v(0)=11 m/s。在 x=10 m 求加速度。"
      },
      "options": [
        {
          "en": "67.5 m/s²",
          "zh": "67.5 m/s²"
        },
        {
          "en": "112.5 m/s²",
          "zh": "112.5 m/s²"
        },
        {
          "en": "135 m/s²",
          "zh": "135 m/s²"
        },
        {
          "en": "90 m/s²",
          "zh": "90 m/s²"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "a=Ax=90.",
        "zh": "a=Ax=90。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Acceleration with respect to displacement",
        "zh": "1. 加速度与位移的关系"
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
        "en": "2. Acceleration with respect to displacement",
        "zh": "2. 加速度与位移的关系"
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
        "en": "3. Acceleration with respect to displacement",
        "zh": "3. 加速度与位移的关系"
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
        "en": "<p>A particle moves in positive x with a(x)=11x m/s², v(0)=13 m/s. At x=12 m find work per unit mass from 0 to x.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>质点沿 x 正向运动，a(x)=11x m/s²，v(0)=13 m/s。在 x=12 m 求从 0 至 x 单位质量所受合力做功。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>∫a dx=Ax²/2=792.</p><p><b>Answer: 792 J/kg</b></p>",
        "zh": "<p>∫a dx=Ax²/2=792。</p><p><b>答案：792 J/kg</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Acceleration with respect to displacement",
        "zh": "5. 加速度与位移的关系"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A particle moves in positive x with a(x)=12x m/s², v(0)=14 m/s. At x=13 m find speed.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>质点沿 x 正向运动，a(x)=12x m/s²，v(0)=14 m/s。在 x=13 m 求速率。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>v²=u²+2∫Ax dx=2224; speed=47.1593.</p><p><b>Answer: 47.1593 m/s</b></p>",
        "zh": "<p>v²=u²+2∫Ax dx，速率=47.1593。</p><p><b>答案：47.1593 m/s</b></p>"
      }
    }
  ],
  "references": []
};
