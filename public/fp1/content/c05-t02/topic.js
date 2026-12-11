window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c05-t02"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c05-t04). It is not this FP1 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c05-t04）视频，并非本节 FP1 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Applications of polar coordinates · Explore 1",
        "zh": "极坐标的应用 · 探究 1"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Eight adjustable scenarios with mathematical visualisation and worked reasoning.",
        "zh": "八组可切换参数情境，配数学图形及计算推理。"
      }
    },
    {
      "title": {
        "en": "Applications of polar coordinates · Explore 2",
        "zh": "极坐标的应用 · 探究 2"
      },
      "src": "lab02.html",
      "embed": true,
      "description": {
        "en": "Eight adjustable scenarios with mathematical visualisation and worked reasoning.",
        "zh": "八组可切换参数情境，配数学图形及计算推理。"
      }
    }
  ],
  "notes": {
    "en": "<h2>Applications of polar coordinates</h2><h3>01 · Learning objectives</h3><ul><li>Explain and apply Applications of polar coordinates.</li></ul><h3>02 · Core concepts and derivation</h3><h4>5.2 Applications of polar coordinates</h4><p>Sketch curves by sampling θ and using symmetry. The area swept by a polar curve over an interval is one half the integral of r squared. For tangents differentiate the Cartesian parametrisation.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(A=\\tfrac12\\int_a^b r^2\\,d\\theta,\\quad\\frac{dy}{dx}=\\frac{r\\prime\\sin\\theta+r\\cos\\theta}{r\\prime\\cos\\theta-r\\sin\\theta}\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Find the polar area swept by r=2 for 0≤θ≤π/2.</p><p>A=½∫₀^(π/2) 4 dθ=pi.</p><p><b>Answer: pi</b></p><h4>Example 2</h4><p>Find the enclosed area of the cardioid r=3(1+cos θ), 0≤θ≤2π.</p><p>Expand r²=9(1+2cos θ+cos²θ). Integrals over 0 to 2π are 2π, 0, π. Multiply by ½: 27*pi/2.</p><p><b>Answer: 27·pi/2</b></p><h4>Example 3</h4><p>Find the full circle area for r=4cos θ (−π/2≤θ≤π/2).</p><p>½·16∫cos²θ dθ=½·16·π/2=4*pi.</p><p><b>Answer: 4·pi</b></p><h4>Example 4</h4><p>Find the enclosed area of the cardioid r=6(1+cos θ), 0≤θ≤2π.</p><p>Expand r²=36(1+2cos θ+cos²θ). Integrals over 0 to 2π are 2π, 0, π. Multiply by ½: 54*pi.</p><p><b>Answer: 54·pi</b></p><h3>04 · Common errors</h3><ul><li>Use correct bounds and avoid counting overlapping swept regions twice.</li></ul><h3>05 · Independent practice</h3><p>Try the two learning modes: interactive exploration and one-question-at-a-time mastery practice. Then complete the original exam-style questions without looking at the solutions. Source alignment: textbook contents only.</p>",
    "zh": "<h2>极坐标的应用</h2><h3>01 · 学习目标</h3><ul><li>理解并运用极坐标的应用。</li></ul><h3>02 · 核心知识与推导思路</h3><h4>5.2 极坐标的应用</h4><p>通过取样 θ 和对称性描绘曲线；极曲线扫过的面积为 r 平方积分的一半；切线可通过直角参数式求导。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(A=\\tfrac12\\int_a^b r^2\\,d\\theta,\\quad\\frac{dy}{dx}=\\frac{r\\prime\\sin\\theta+r\\cos\\theta}{r\\prime\\cos\\theta-r\\sin\\theta}\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>求 r=2 在 0≤θ≤π/2 扫过的极坐标面积。</p><p>A=½∫₀^(π/2) 4 dθ=pi。</p><p><b>答案: pi</b></p><h4>例题 2</h4><p>求心形线 r=3(1+cos θ)，0≤θ≤2π 的围成面积。</p><p>展开 r²=9(1+2cos θ+cos²θ)，在 0 到 2π 上积分分别为 2π、0、π，再乘 ½ 得 27*pi/2。</p><p><b>答案: 27·pi/2</b></p><h4>例题 3</h4><p>求 r=4cos θ（−π/2≤θ≤π/2）所围圆的面积。</p><p>½·16∫cos²θ dθ=½·16·π/2=4*pi。</p><p><b>答案: 4·pi</b></p><h4>例题 4</h4><p>求心形线 r=6(1+cos θ)，0≤θ≤2π 的围成面积。</p><p>展开 r²=36(1+2cos θ+cos²θ)，在 0 到 2π 上积分分别为 2π、0、π，再乘 ½ 得 54*pi。</p><p><b>答案: 54·pi</b></p><h3>04 · 常见错误</h3><ul><li>选择正确积分界限，避免重复计算重叠区域。</li></ul><h3>05 · 自主练习</h3><p>先通过互动实验探究，再逐题完成错题循环测评。独立做完原创考试风格练习后再看解析。教材依据仅为所提供的目录。</p>"
  },
  "quiz": [
    {
      "id": "c05-t02-q01",
      "question": {
        "en": "Which formula gives polar area?",
        "zh": "极坐标面积公式？"
      },
      "options": [
        {
          "en": "½∫r² dθ",
          "zh": "½∫r² dθ"
        },
        {
          "en": "∫r dθ",
          "zh": "∫r dθ"
        },
        {
          "en": "½∫r dθ",
          "zh": "½∫r dθ"
        },
        {
          "en": "∫r² dθ",
          "zh": "∫r² dθ"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Sketch curves by sampling θ and using symmetry. The area swept by a polar curve over an interval is one half the integral of r squared. For tangents differentiate the Cartesian parametrisation. Use correct bounds and avoid counting overlapping swept regions twice.",
        "zh": "通过取样 θ 和对称性描绘曲线；极曲线扫过的面积为 r 平方积分的一半；切线可通过直角参数式求导。 选择正确积分界限，避免重复计算重叠区域。"
      }
    },
    {
      "id": "c05-t02-q02",
      "question": {
        "en": "Find the polar area swept by r=8 for 0≤θ≤π/2.",
        "zh": "求 r=8 在 0≤θ≤π/2 扫过的极坐标面积。"
      },
      "options": [
        {
          "en": "-16·pi",
          "zh": "-16·pi"
        },
        {
          "en": "16·pi",
          "zh": "16·pi"
        },
        {
          "en": "-1 + 16·pi",
          "zh": "-1 + 16·pi"
        },
        {
          "en": "1 + 16·pi",
          "zh": "1 + 16·pi"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "A=½∫₀^(π/2) 64 dθ=16*pi.",
        "zh": "A=½∫₀^(π/2) 64 dθ=16*pi。"
      }
    },
    {
      "id": "c05-t02-q03",
      "question": {
        "en": "Find the enclosed area of the cardioid r=2(1+cos θ), 0≤θ≤2π.",
        "zh": "求心形线 r=2(1+cos θ)，0≤θ≤2π 的围成面积。"
      },
      "options": [
        {
          "en": "-1 + 6·pi",
          "zh": "-1 + 6·pi"
        },
        {
          "en": "-6·pi",
          "zh": "-6·pi"
        },
        {
          "en": "1 + 6·pi",
          "zh": "1 + 6·pi"
        },
        {
          "en": "6·pi",
          "zh": "6·pi"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Expand r²=4(1+2cos θ+cos²θ). Integrals over 0 to 2π are 2π, 0, π. Multiply by ½: 6*pi.",
        "zh": "展开 r²=4(1+2cos θ+cos²θ)，在 0 到 2π 上积分分别为 2π、0、π，再乘 ½ 得 6*pi。"
      }
    },
    {
      "id": "c05-t02-q04",
      "question": {
        "en": "Find the full circle area for r=3cos θ (−π/2≤θ≤π/2).",
        "zh": "求 r=3cos θ（−π/2≤θ≤π/2）所围圆的面积。"
      },
      "options": [
        {
          "en": "-9·pi/4",
          "zh": "-9·pi/4"
        },
        {
          "en": "-1 + 9·pi/4",
          "zh": "-1 + 9·pi/4"
        },
        {
          "en": "1 + 9·pi/4",
          "zh": "1 + 9·pi/4"
        },
        {
          "en": "9·pi/4",
          "zh": "9·pi/4"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "½·9∫cos²θ dθ=½·9·π/2=9*pi/4.",
        "zh": "½·9∫cos²θ dθ=½·9·π/2=9*pi/4。"
      }
    },
    {
      "id": "c05-t02-q05",
      "question": {
        "en": "Find the polar area swept by r=4 for 0≤θ≤π/2.",
        "zh": "求 r=4 在 0≤θ≤π/2 扫过的极坐标面积。"
      },
      "options": [
        {
          "en": "4·pi",
          "zh": "4·pi"
        },
        {
          "en": "1 + 4·pi",
          "zh": "1 + 4·pi"
        },
        {
          "en": "-4·pi",
          "zh": "-4·pi"
        },
        {
          "en": "-1 + 4·pi",
          "zh": "-1 + 4·pi"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "A=½∫₀^(π/2) 16 dθ=4*pi.",
        "zh": "A=½∫₀^(π/2) 16 dθ=4*pi。"
      }
    },
    {
      "id": "c05-t02-q06",
      "question": {
        "en": "Find the enclosed area of the cardioid r=5(1+cos θ), 0≤θ≤2π.",
        "zh": "求心形线 r=5(1+cos θ)，0≤θ≤2π 的围成面积。"
      },
      "options": [
        {
          "en": "-75·pi/2",
          "zh": "-75·pi/2"
        },
        {
          "en": "75·pi/2",
          "zh": "75·pi/2"
        },
        {
          "en": "1 + 75·pi/2",
          "zh": "1 + 75·pi/2"
        },
        {
          "en": "-1 + 75·pi/2",
          "zh": "-1 + 75·pi/2"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Expand r²=25(1+2cos θ+cos²θ). Integrals over 0 to 2π are 2π, 0, π. Multiply by ½: 75*pi/2.",
        "zh": "展开 r²=25(1+2cos θ+cos²θ)，在 0 到 2π 上积分分别为 2π、0、π，再乘 ½ 得 75*pi/2。"
      }
    },
    {
      "id": "c05-t02-q07",
      "question": {
        "en": "Find the full circle area for r=6cos θ (−π/2≤θ≤π/2).",
        "zh": "求 r=6cos θ（−π/2≤θ≤π/2）所围圆的面积。"
      },
      "options": [
        {
          "en": "1 + 9·pi",
          "zh": "1 + 9·pi"
        },
        {
          "en": "9·pi",
          "zh": "9·pi"
        },
        {
          "en": "-9·pi",
          "zh": "-9·pi"
        },
        {
          "en": "-1 + 9·pi",
          "zh": "-1 + 9·pi"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "½·36∫cos²θ dθ=½·36·π/2=9*pi.",
        "zh": "½·36∫cos²θ dθ=½·36·π/2=9*pi。"
      }
    },
    {
      "id": "c05-t02-q08",
      "question": {
        "en": "Find the polar area swept by r=7 for 0≤θ≤π/2.",
        "zh": "求 r=7 在 0≤θ≤π/2 扫过的极坐标面积。"
      },
      "options": [
        {
          "en": "-49·pi/4",
          "zh": "-49·pi/4"
        },
        {
          "en": "1 + 49·pi/4",
          "zh": "1 + 49·pi/4"
        },
        {
          "en": "-1 + 49·pi/4",
          "zh": "-1 + 49·pi/4"
        },
        {
          "en": "49·pi/4",
          "zh": "49·pi/4"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "A=½∫₀^(π/2) 49 dθ=49*pi/4.",
        "zh": "A=½∫₀^(π/2) 49 dθ=49*pi/4。"
      }
    },
    {
      "id": "c05-t02-q09",
      "question": {
        "en": "Find the enclosed area of the cardioid r=8(1+cos θ), 0≤θ≤2π.",
        "zh": "求心形线 r=8(1+cos θ)，0≤θ≤2π 的围成面积。"
      },
      "options": [
        {
          "en": "1 + 96·pi",
          "zh": "1 + 96·pi"
        },
        {
          "en": "96·pi",
          "zh": "96·pi"
        },
        {
          "en": "-96·pi",
          "zh": "-96·pi"
        },
        {
          "en": "-1 + 96·pi",
          "zh": "-1 + 96·pi"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Expand r²=64(1+2cos θ+cos²θ). Integrals over 0 to 2π are 2π, 0, π. Multiply by ½: 96*pi.",
        "zh": "展开 r²=64(1+2cos θ+cos²θ)，在 0 到 2π 上积分分别为 2π、0、π，再乘 ½ 得 96*pi。"
      }
    },
    {
      "id": "c05-t02-q10",
      "question": {
        "en": "Find the full circle area for r=2cos θ (−π/2≤θ≤π/2).",
        "zh": "求 r=2cos θ（−π/2≤θ≤π/2）所围圆的面积。"
      },
      "options": [
        {
          "en": "-1 + pi",
          "zh": "-1 + pi"
        },
        {
          "en": "1 + pi",
          "zh": "1 + pi"
        },
        {
          "en": "pi",
          "zh": "pi"
        },
        {
          "en": "-pi",
          "zh": "-pi"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "½·4∫cos²θ dθ=½·4·π/2=pi.",
        "zh": "½·4∫cos²θ dθ=½·4·π/2=pi。"
      }
    },
    {
      "id": "c05-t02-q11",
      "question": {
        "en": "Find the polar area swept by r=3 for 0≤θ≤π/2.",
        "zh": "求 r=3 在 0≤θ≤π/2 扫过的极坐标面积。"
      },
      "options": [
        {
          "en": "1 + 9·pi/4",
          "zh": "1 + 9·pi/4"
        },
        {
          "en": "-9·pi/4",
          "zh": "-9·pi/4"
        },
        {
          "en": "9·pi/4",
          "zh": "9·pi/4"
        },
        {
          "en": "-1 + 9·pi/4",
          "zh": "-1 + 9·pi/4"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "A=½∫₀^(π/2) 9 dθ=9*pi/4.",
        "zh": "A=½∫₀^(π/2) 9 dθ=9*pi/4。"
      }
    },
    {
      "id": "c05-t02-q12",
      "question": {
        "en": "Find the enclosed area of the cardioid r=4(1+cos θ), 0≤θ≤2π.",
        "zh": "求心形线 r=4(1+cos θ)，0≤θ≤2π 的围成面积。"
      },
      "options": [
        {
          "en": "-1 + 24·pi",
          "zh": "-1 + 24·pi"
        },
        {
          "en": "-24·pi",
          "zh": "-24·pi"
        },
        {
          "en": "1 + 24·pi",
          "zh": "1 + 24·pi"
        },
        {
          "en": "24·pi",
          "zh": "24·pi"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Expand r²=16(1+2cos θ+cos²θ). Integrals over 0 to 2π are 2π, 0, π. Multiply by ½: 24*pi.",
        "zh": "展开 r²=16(1+2cos θ+cos²θ)，在 0 到 2π 上积分分别为 2π、0、π，再乘 ½ 得 24*pi。"
      }
    },
    {
      "id": "c05-t02-q13",
      "question": {
        "en": "Find the full circle area for r=5cos θ (−π/2≤θ≤π/2).",
        "zh": "求 r=5cos θ（−π/2≤θ≤π/2）所围圆的面积。"
      },
      "options": [
        {
          "en": "1 + 25·pi/4",
          "zh": "1 + 25·pi/4"
        },
        {
          "en": "25·pi/4",
          "zh": "25·pi/4"
        },
        {
          "en": "-25·pi/4",
          "zh": "-25·pi/4"
        },
        {
          "en": "-1 + 25·pi/4",
          "zh": "-1 + 25·pi/4"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "½·25∫cos²θ dθ=½·25·π/2=25*pi/4.",
        "zh": "½·25∫cos²θ dθ=½·25·π/2=25*pi/4。"
      }
    },
    {
      "id": "c05-t02-q14",
      "question": {
        "en": "Find the polar area swept by r=6 for 0≤θ≤π/2.",
        "zh": "求 r=6 在 0≤θ≤π/2 扫过的极坐标面积。"
      },
      "options": [
        {
          "en": "1 + 9·pi",
          "zh": "1 + 9·pi"
        },
        {
          "en": "-1 + 9·pi",
          "zh": "-1 + 9·pi"
        },
        {
          "en": "-9·pi",
          "zh": "-9·pi"
        },
        {
          "en": "9·pi",
          "zh": "9·pi"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "A=½∫₀^(π/2) 36 dθ=9*pi.",
        "zh": "A=½∫₀^(π/2) 36 dθ=9*pi。"
      }
    },
    {
      "id": "c05-t02-q15",
      "question": {
        "en": "Find the enclosed area of the cardioid r=7(1+cos θ), 0≤θ≤2π.",
        "zh": "求心形线 r=7(1+cos θ)，0≤θ≤2π 的围成面积。"
      },
      "options": [
        {
          "en": "-1 + 147·pi/2",
          "zh": "-1 + 147·pi/2"
        },
        {
          "en": "1 + 147·pi/2",
          "zh": "1 + 147·pi/2"
        },
        {
          "en": "-147·pi/2",
          "zh": "-147·pi/2"
        },
        {
          "en": "147·pi/2",
          "zh": "147·pi/2"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Expand r²=49(1+2cos θ+cos²θ). Integrals over 0 to 2π are 2π, 0, π. Multiply by ½: 147*pi/2.",
        "zh": "展开 r²=49(1+2cos θ+cos²θ)，在 0 到 2π 上积分分别为 2π、0、π，再乘 ½ 得 147*pi/2。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Applications of polar coordinates",
        "zh": "1. 极坐标的应用"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find the enclosed area of the cardioid r=5(1+cos θ), 0≤θ≤2π.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求心形线 r=5(1+cos θ)，0≤θ≤2π 的围成面积。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(A=\\tfrac12\\int_a^b r^2\\,d\\theta,\\quad\\frac{dy}{dx}=\\frac{r\\prime\\sin\\theta+r\\cos\\theta}{r\\prime\\cos\\theta-r\\sin\\theta}\\)</p><p>Expand r²=25(1+2cos θ+cos²θ). Integrals over 0 to 2π are 2π, 0, π. Multiply by ½: 75*pi/2.</p><p><b>Answer: 75·pi/2</b></p>",
        "zh": "<p><b>方法:</b> \\(A=\\tfrac12\\int_a^b r^2\\,d\\theta,\\quad\\frac{dy}{dx}=\\frac{r\\prime\\sin\\theta+r\\cos\\theta}{r\\prime\\cos\\theta-r\\sin\\theta}\\)</p><p>展开 r²=25(1+2cos θ+cos²θ)，在 0 到 2π 上积分分别为 2π、0、π，再乘 ½ 得 75*pi/2。</p><p><b>答案: 75·pi/2</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Applications of polar coordinates",
        "zh": "2. 极坐标的应用"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find the full circle area for r=6cos θ (−π/2≤θ≤π/2).</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求 r=6cos θ（−π/2≤θ≤π/2）所围圆的面积。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(A=\\tfrac12\\int_a^b r^2\\,d\\theta,\\quad\\frac{dy}{dx}=\\frac{r\\prime\\sin\\theta+r\\cos\\theta}{r\\prime\\cos\\theta-r\\sin\\theta}\\)</p><p>½·36∫cos²θ dθ=½·36·π/2=9*pi.</p><p><b>Answer: 9·pi</b></p>",
        "zh": "<p><b>方法:</b> \\(A=\\tfrac12\\int_a^b r^2\\,d\\theta,\\quad\\frac{dy}{dx}=\\frac{r\\prime\\sin\\theta+r\\cos\\theta}{r\\prime\\cos\\theta-r\\sin\\theta}\\)</p><p>½·36∫cos²θ dθ=½·36·π/2=9*pi。</p><p><b>答案: 9·pi</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Applications of polar coordinates",
        "zh": "3. 极坐标的应用"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find the polar area swept by r=7 for 0≤θ≤π/2.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求 r=7 在 0≤θ≤π/2 扫过的极坐标面积。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(A=\\tfrac12\\int_a^b r^2\\,d\\theta,\\quad\\frac{dy}{dx}=\\frac{r\\prime\\sin\\theta+r\\cos\\theta}{r\\prime\\cos\\theta-r\\sin\\theta}\\)</p><p>A=½∫₀^(π/2) 49 dθ=49*pi/4.</p><p><b>Answer: 49·pi/4</b></p>",
        "zh": "<p><b>方法:</b> \\(A=\\tfrac12\\int_a^b r^2\\,d\\theta,\\quad\\frac{dy}{dx}=\\frac{r\\prime\\sin\\theta+r\\cos\\theta}{r\\prime\\cos\\theta-r\\sin\\theta}\\)</p><p>A=½∫₀^(π/2) 49 dθ=49*pi/4。</p><p><b>答案: 49·pi/4</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Applications of polar coordinates",
        "zh": "4. 极坐标的应用"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find the enclosed area of the cardioid r=8(1+cos θ), 0≤θ≤2π.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求心形线 r=8(1+cos θ)，0≤θ≤2π 的围成面积。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(A=\\tfrac12\\int_a^b r^2\\,d\\theta,\\quad\\frac{dy}{dx}=\\frac{r\\prime\\sin\\theta+r\\cos\\theta}{r\\prime\\cos\\theta-r\\sin\\theta}\\)</p><p>Expand r²=64(1+2cos θ+cos²θ). Integrals over 0 to 2π are 2π, 0, π. Multiply by ½: 96*pi.</p><p><b>Answer: 96·pi</b></p>",
        "zh": "<p><b>方法:</b> \\(A=\\tfrac12\\int_a^b r^2\\,d\\theta,\\quad\\frac{dy}{dx}=\\frac{r\\prime\\sin\\theta+r\\cos\\theta}{r\\prime\\cos\\theta-r\\sin\\theta}\\)</p><p>展开 r²=64(1+2cos θ+cos²θ)，在 0 到 2π 上积分分别为 2π、0、π，再乘 ½ 得 96*pi。</p><p><b>答案: 96·pi</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Applications of polar coordinates",
        "zh": "5. 极坐标的应用"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find the full circle area for r=2cos θ (−π/2≤θ≤π/2).</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求 r=2cos θ（−π/2≤θ≤π/2）所围圆的面积。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(A=\\tfrac12\\int_a^b r^2\\,d\\theta,\\quad\\frac{dy}{dx}=\\frac{r\\prime\\sin\\theta+r\\cos\\theta}{r\\prime\\cos\\theta-r\\sin\\theta}\\)</p><p>½·4∫cos²θ dθ=½·4·π/2=pi.</p><p><b>Answer: pi</b></p>",
        "zh": "<p><b>方法:</b> \\(A=\\tfrac12\\int_a^b r^2\\,d\\theta,\\quad\\frac{dy}{dx}=\\frac{r\\prime\\sin\\theta+r\\cos\\theta}{r\\prime\\cos\\theta-r\\sin\\theta}\\)</p><p>½·4∫cos²θ dθ=½·4·π/2=pi。</p><p><b>答案: pi</b></p>"
      }
    }
  ],
  "references": []
};
