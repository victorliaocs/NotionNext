window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c05-review"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c06-review). It is not this FP1 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c06-review）视频，并非本节 FP1 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "End-of-chapter review exercise 5 · Explore 1",
        "zh": "第 5 章章末复习 · 探究 1"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Eight adjustable scenarios with mathematical visualisation and worked reasoning.",
        "zh": "八组可切换参数情境，配数学图形及计算推理。"
      }
    }
  ],
  "notes": {
    "en": "<h2>End-of-chapter review exercise 5</h2><h3>01 · Learning objectives</h3><ul><li>Explain and apply The polar system.</li><li>Explain and apply Applications of polar coordinates.</li></ul><h3>02 · Core concepts and derivation</h3><h4>5.1 The polar system</h4><p>A point is described by radial distance r and angle θ from the positive x-axis. Convert using sine and cosine. The same point may have multiple polar representations.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(x=r\\cos\\theta,\\ y=r\\sin\\theta,\\ r^2=x^2+y^2\\)</div><h4>5.2 Applications of polar coordinates</h4><p>Sketch curves by sampling θ and using symmetry. The area swept by a polar curve over an interval is one half the integral of r squared. For tangents differentiate the Cartesian parametrisation.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(A=\\tfrac12\\int_a^b r^2\\,d\\theta,\\quad\\frac{dy}{dx}=\\frac{r\\prime\\sin\\theta+r\\cos\\theta}{r\\prime\\cos\\theta-r\\sin\\theta}\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Point (r,θ)=(12,pi/4) in polar coordinates. Find the y-coordinate.</p><p>x=r cos θ=6*sqrt(2), y=r sin θ=6*sqrt(2), x²+y²=144; hence 6*sqrt(2).</p><p><b>Answer: 6·sqrt(2)</b></p><h4>Example 2</h4><p>Find the enclosed area of the cardioid r=6(1+cos θ), 0≤θ≤2π.</p><p>Expand r²=36(1+2cos θ+cos²θ). Integrals over 0 to 2π are 2π, 0, π. Multiply by ½: 54*pi.</p><p><b>Answer: 54·pi</b></p><h3>04 · Common errors</h3><ul><li>Check the quadrant when recovering θ; radians are used in calculus.</li><li>Use correct bounds and avoid counting overlapping swept regions twice.</li></ul><h3>05 · Independent practice</h3><p>Try the two learning modes: interactive exploration and one-question-at-a-time mastery practice. Then complete the original exam-style questions without looking at the solutions. Source alignment: textbook contents only.</p>",
    "zh": "<h2>第 5 章章末复习</h2><h3>01 · 学习目标</h3><ul><li>理解并运用极坐标系统。</li><li>理解并运用极坐标的应用。</li></ul><h3>02 · 核心知识与推导思路</h3><h4>5.1 极坐标系统</h4><p>用到原点的径向距离 r 与正 x 轴的夹角 θ 描述点；利用正弦余弦转换，同一点可有多种极坐标表示。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(x=r\\cos\\theta,\\ y=r\\sin\\theta,\\ r^2=x^2+y^2\\)</div><h4>5.2 极坐标的应用</h4><p>通过取样 θ 和对称性描绘曲线；极曲线扫过的面积为 r 平方积分的一半；切线可通过直角参数式求导。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(A=\\tfrac12\\int_a^b r^2\\,d\\theta,\\quad\\frac{dy}{dx}=\\frac{r\\prime\\sin\\theta+r\\cos\\theta}{r\\prime\\cos\\theta-r\\sin\\theta}\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>点的极坐标 (r,θ)=(12,pi/4)，求纵坐标。</p><p>x=r cos θ=6*sqrt(2)，y=r sin θ=6*sqrt(2)，x²+y²=144；故为 6*sqrt(2)。</p><p><b>答案: 6·sqrt(2)</b></p><h4>例题 2</h4><p>求心形线 r=6(1+cos θ)，0≤θ≤2π 的围成面积。</p><p>展开 r²=36(1+2cos θ+cos²θ)，在 0 到 2π 上积分分别为 2π、0、π，再乘 ½ 得 54*pi。</p><p><b>答案: 54·pi</b></p><h3>04 · 常见错误</h3><ul><li>反求 θ 时检查象限；微积分使用弧度。</li><li>选择正确积分界限，避免重复计算重叠区域。</li></ul><h3>05 · 自主练习</h3><p>先通过互动实验探究，再逐题完成错题循环测评。独立做完原创考试风格练习后再看解析。教材依据仅为所提供的目录。</p>"
  },
  "quiz": [
    {
      "id": "c05-review-q01",
      "question": {
        "en": "What is the Cartesian x-coordinate?",
        "zh": "直角坐标 x 等于？"
      },
      "options": [
        {
          "en": "r cos θ",
          "zh": "r cos θ"
        },
        {
          "en": "r tan θ",
          "zh": "r tan θ"
        },
        {
          "en": "θ cos r",
          "zh": "θ cos r"
        },
        {
          "en": "r sin θ",
          "zh": "r sin θ"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "A point is described by radial distance r and angle θ from the positive x-axis. Convert using sine and cosine. The same point may have multiple polar representations. Check the quadrant when recovering θ; radians are used in calculus.",
        "zh": "用到原点的径向距离 r 与正 x 轴的夹角 θ 描述点；利用正弦余弦转换，同一点可有多种极坐标表示。 反求 θ 时检查象限；微积分使用弧度。"
      }
    },
    {
      "id": "c05-review-q02",
      "question": {
        "en": "Which formula gives polar area?",
        "zh": "极坐标面积公式？"
      },
      "options": [
        {
          "en": "½∫r dθ",
          "zh": "½∫r dθ"
        },
        {
          "en": "½∫r² dθ",
          "zh": "½∫r² dθ"
        },
        {
          "en": "∫r² dθ",
          "zh": "∫r² dθ"
        },
        {
          "en": "∫r dθ",
          "zh": "∫r dθ"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Sketch curves by sampling θ and using symmetry. The area swept by a polar curve over an interval is one half the integral of r squared. For tangents differentiate the Cartesian parametrisation. Use correct bounds and avoid counting overlapping swept regions twice.",
        "zh": "通过取样 θ 和对称性描绘曲线；极曲线扫过的面积为 r 平方积分的一半；切线可通过直角参数式求导。 选择正确积分界限，避免重复计算重叠区域。"
      }
    },
    {
      "id": "c05-review-q03",
      "question": {
        "en": "Point (r,θ)=(14,pi/3) in polar coordinates. Find the squared distance from origin.",
        "zh": "点的极坐标 (r,θ)=(14,pi/3)，求到原点距离的平方。"
      },
      "options": [
        {
          "en": "195",
          "zh": "195"
        },
        {
          "en": "197",
          "zh": "197"
        },
        {
          "en": "-196",
          "zh": "-196"
        },
        {
          "en": "196",
          "zh": "196"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "x=r cos θ=7, y=r sin θ=7*sqrt(3), x²+y²=196; hence 196.",
        "zh": "x=r cos θ=7，y=r sin θ=7*sqrt(3)，x²+y²=196；故为 196。"
      }
    },
    {
      "id": "c05-review-q04",
      "question": {
        "en": "Find the full circle area for r=7cos θ (−π/2≤θ≤π/2).",
        "zh": "求 r=7cos θ（−π/2≤θ≤π/2）所围圆的面积。"
      },
      "options": [
        {
          "en": "1 + 49·pi/4",
          "zh": "1 + 49·pi/4"
        },
        {
          "en": "-1 + 49·pi/4",
          "zh": "-1 + 49·pi/4"
        },
        {
          "en": "-49·pi/4",
          "zh": "-49·pi/4"
        },
        {
          "en": "49·pi/4",
          "zh": "49·pi/4"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "½·49∫cos²θ dθ=½·49·π/2=49*pi/4.",
        "zh": "½·49∫cos²θ dθ=½·49·π/2=49*pi/4。"
      }
    },
    {
      "id": "c05-review-q05",
      "question": {
        "en": "Point (r,θ)=(16,2*pi/3) in polar coordinates. Find the x-coordinate.",
        "zh": "点的极坐标 (r,θ)=(16,2*pi/3)，求横坐标。"
      },
      "options": [
        {
          "en": "-8",
          "zh": "-8"
        },
        {
          "en": "-9",
          "zh": "-9"
        },
        {
          "en": "8",
          "zh": "8"
        },
        {
          "en": "-7",
          "zh": "-7"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "x=r cos θ=-8, y=r sin θ=8*sqrt(3), x²+y²=256; hence -8.",
        "zh": "x=r cos θ=-8，y=r sin θ=8*sqrt(3)，x²+y²=256；故为 -8。"
      }
    },
    {
      "id": "c05-review-q06",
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
          "en": "1 + 16·pi",
          "zh": "1 + 16·pi"
        },
        {
          "en": "-1 + 16·pi",
          "zh": "-1 + 16·pi"
        },
        {
          "en": "16·pi",
          "zh": "16·pi"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "A=½∫₀^(π/2) 64 dθ=16*pi.",
        "zh": "A=½∫₀^(π/2) 64 dθ=16*pi。"
      }
    },
    {
      "id": "c05-review-q07",
      "question": {
        "en": "Point (r,θ)=(4,5*pi/6) in polar coordinates. Find the y-coordinate.",
        "zh": "点的极坐标 (r,θ)=(4,5*pi/6)，求纵坐标。"
      },
      "options": [
        {
          "en": "1",
          "zh": "1"
        },
        {
          "en": "-2",
          "zh": "-2"
        },
        {
          "en": "2",
          "zh": "2"
        },
        {
          "en": "3",
          "zh": "3"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "x=r cos θ=-2*sqrt(3), y=r sin θ=2, x²+y²=16; hence 2.",
        "zh": "x=r cos θ=-2*sqrt(3)，y=r sin θ=2，x²+y²=16；故为 2。"
      }
    },
    {
      "id": "c05-review-q08",
      "question": {
        "en": "Find the enclosed area of the cardioid r=2(1+cos θ), 0≤θ≤2π.",
        "zh": "求心形线 r=2(1+cos θ)，0≤θ≤2π 的围成面积。"
      },
      "options": [
        {
          "en": "-6·pi",
          "zh": "-6·pi"
        },
        {
          "en": "-1 + 6·pi",
          "zh": "-1 + 6·pi"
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
      "id": "c05-review-q09",
      "question": {
        "en": "Point (r,θ)=(6,pi/4) in polar coordinates. Find the squared distance from origin.",
        "zh": "点的极坐标 (r,θ)=(6,pi/4)，求到原点距离的平方。"
      },
      "options": [
        {
          "en": "35",
          "zh": "35"
        },
        {
          "en": "36",
          "zh": "36"
        },
        {
          "en": "37",
          "zh": "37"
        },
        {
          "en": "-36",
          "zh": "-36"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "x=r cos θ=3*sqrt(2), y=r sin θ=3*sqrt(2), x²+y²=36; hence 36.",
        "zh": "x=r cos θ=3*sqrt(2)，y=r sin θ=3*sqrt(2)，x²+y²=36；故为 36。"
      }
    },
    {
      "id": "c05-review-q10",
      "question": {
        "en": "Find the full circle area for r=3cos θ (−π/2≤θ≤π/2).",
        "zh": "求 r=3cos θ（−π/2≤θ≤π/2）所围圆的面积。"
      },
      "options": [
        {
          "en": "-1 + 9·pi/4",
          "zh": "-1 + 9·pi/4"
        },
        {
          "en": "9·pi/4",
          "zh": "9·pi/4"
        },
        {
          "en": "1 + 9·pi/4",
          "zh": "1 + 9·pi/4"
        },
        {
          "en": "-9·pi/4",
          "zh": "-9·pi/4"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "½·9∫cos²θ dθ=½·9·π/2=9*pi/4.",
        "zh": "½·9∫cos²θ dθ=½·9·π/2=9*pi/4。"
      }
    },
    {
      "id": "c05-review-q11",
      "question": {
        "en": "Point (r,θ)=(8,pi/6) in polar coordinates. Find the x-coordinate.",
        "zh": "点的极坐标 (r,θ)=(8,pi/6)，求横坐标。"
      },
      "options": [
        {
          "en": "1 + 4·sqrt(3)",
          "zh": "1 + 4·sqrt(3)"
        },
        {
          "en": "-1 + 4·sqrt(3)",
          "zh": "-1 + 4·sqrt(3)"
        },
        {
          "en": "4·sqrt(3)",
          "zh": "4·sqrt(3)"
        },
        {
          "en": "-4·sqrt(3)",
          "zh": "-4·sqrt(3)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "x=r cos θ=4*sqrt(3), y=r sin θ=4, x²+y²=64; hence 4*sqrt(3).",
        "zh": "x=r cos θ=4*sqrt(3)，y=r sin θ=4，x²+y²=64；故为 4*sqrt(3)。"
      }
    },
    {
      "id": "c05-review-q12",
      "question": {
        "en": "Find the polar area swept by r=4 for 0≤θ≤π/2.",
        "zh": "求 r=4 在 0≤θ≤π/2 扫过的极坐标面积。"
      },
      "options": [
        {
          "en": "1 + 4·pi",
          "zh": "1 + 4·pi"
        },
        {
          "en": "4·pi",
          "zh": "4·pi"
        },
        {
          "en": "-1 + 4·pi",
          "zh": "-1 + 4·pi"
        },
        {
          "en": "-4·pi",
          "zh": "-4·pi"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "A=½∫₀^(π/2) 16 dθ=4*pi.",
        "zh": "A=½∫₀^(π/2) 16 dθ=4*pi。"
      }
    },
    {
      "id": "c05-review-q13",
      "question": {
        "en": "Point (r,θ)=(10,pi/3) in polar coordinates. Find the y-coordinate.",
        "zh": "点的极坐标 (r,θ)=(10,pi/3)，求纵坐标。"
      },
      "options": [
        {
          "en": "-1 + 5·sqrt(3)",
          "zh": "-1 + 5·sqrt(3)"
        },
        {
          "en": "5·sqrt(3)",
          "zh": "5·sqrt(3)"
        },
        {
          "en": "1 + 5·sqrt(3)",
          "zh": "1 + 5·sqrt(3)"
        },
        {
          "en": "-5·sqrt(3)",
          "zh": "-5·sqrt(3)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "x=r cos θ=5, y=r sin θ=5*sqrt(3), x²+y²=100; hence 5*sqrt(3).",
        "zh": "x=r cos θ=5，y=r sin θ=5*sqrt(3)，x²+y²=100；故为 5*sqrt(3)。"
      }
    },
    {
      "id": "c05-review-q14",
      "question": {
        "en": "Find the enclosed area of the cardioid r=5(1+cos θ), 0≤θ≤2π.",
        "zh": "求心形线 r=5(1+cos θ)，0≤θ≤2π 的围成面积。"
      },
      "options": [
        {
          "en": "1 + 75·pi/2",
          "zh": "1 + 75·pi/2"
        },
        {
          "en": "-1 + 75·pi/2",
          "zh": "-1 + 75·pi/2"
        },
        {
          "en": "75·pi/2",
          "zh": "75·pi/2"
        },
        {
          "en": "-75·pi/2",
          "zh": "-75·pi/2"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Expand r²=25(1+2cos θ+cos²θ). Integrals over 0 to 2π are 2π, 0, π. Multiply by ½: 75*pi/2.",
        "zh": "展开 r²=25(1+2cos θ+cos²θ)，在 0 到 2π 上积分分别为 2π、0、π，再乘 ½ 得 75*pi/2。"
      }
    },
    {
      "id": "c05-review-q15",
      "question": {
        "en": "Point (r,θ)=(12,2*pi/3) in polar coordinates. Find the squared distance from origin.",
        "zh": "点的极坐标 (r,θ)=(12,2*pi/3)，求到原点距离的平方。"
      },
      "options": [
        {
          "en": "145",
          "zh": "145"
        },
        {
          "en": "144",
          "zh": "144"
        },
        {
          "en": "-144",
          "zh": "-144"
        },
        {
          "en": "143",
          "zh": "143"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "x=r cos θ=-6, y=r sin θ=6*sqrt(3), x²+y²=144; hence 144.",
        "zh": "x=r cos θ=-6，y=r sin θ=6*sqrt(3)，x²+y²=144；故为 144。"
      }
    },
    {
      "id": "c05-review-q16",
      "question": {
        "en": "Find the full circle area for r=6cos θ (−π/2≤θ≤π/2).",
        "zh": "求 r=6cos θ（−π/2≤θ≤π/2）所围圆的面积。"
      },
      "options": [
        {
          "en": "-9·pi",
          "zh": "-9·pi"
        },
        {
          "en": "1 + 9·pi",
          "zh": "1 + 9·pi"
        },
        {
          "en": "9·pi",
          "zh": "9·pi"
        },
        {
          "en": "-1 + 9·pi",
          "zh": "-1 + 9·pi"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "½·36∫cos²θ dθ=½·36·π/2=9*pi.",
        "zh": "½·36∫cos²θ dθ=½·36·π/2=9*pi。"
      }
    },
    {
      "id": "c05-review-q17",
      "question": {
        "en": "Point (r,θ)=(14,5*pi/6) in polar coordinates. Find the x-coordinate.",
        "zh": "点的极坐标 (r,θ)=(14,5*pi/6)，求横坐标。"
      },
      "options": [
        {
          "en": "-7·sqrt(3)",
          "zh": "-7·sqrt(3)"
        },
        {
          "en": "1 - 7·sqrt(3)",
          "zh": "1 - 7·sqrt(3)"
        },
        {
          "en": "-7·sqrt(3) - 1",
          "zh": "-7·sqrt(3) - 1"
        },
        {
          "en": "7·sqrt(3)",
          "zh": "7·sqrt(3)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "x=r cos θ=-7*sqrt(3), y=r sin θ=7, x²+y²=196; hence -7*sqrt(3).",
        "zh": "x=r cos θ=-7*sqrt(3)，y=r sin θ=7，x²+y²=196；故为 -7*sqrt(3)。"
      }
    },
    {
      "id": "c05-review-q18",
      "question": {
        "en": "Find the polar area swept by r=7 for 0≤θ≤π/2.",
        "zh": "求 r=7 在 0≤θ≤π/2 扫过的极坐标面积。"
      },
      "options": [
        {
          "en": "-1 + 49·pi/4",
          "zh": "-1 + 49·pi/4"
        },
        {
          "en": "-49·pi/4",
          "zh": "-49·pi/4"
        },
        {
          "en": "1 + 49·pi/4",
          "zh": "1 + 49·pi/4"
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
      "id": "c05-review-q19",
      "question": {
        "en": "Point (r,θ)=(16,pi/4) in polar coordinates. Find the y-coordinate.",
        "zh": "点的极坐标 (r,θ)=(16,pi/4)，求纵坐标。"
      },
      "options": [
        {
          "en": "-1 + 8·sqrt(2)",
          "zh": "-1 + 8·sqrt(2)"
        },
        {
          "en": "8·sqrt(2)",
          "zh": "8·sqrt(2)"
        },
        {
          "en": "-8·sqrt(2)",
          "zh": "-8·sqrt(2)"
        },
        {
          "en": "1 + 8·sqrt(2)",
          "zh": "1 + 8·sqrt(2)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "x=r cos θ=8*sqrt(2), y=r sin θ=8*sqrt(2), x²+y²=256; hence 8*sqrt(2).",
        "zh": "x=r cos θ=8*sqrt(2)，y=r sin θ=8*sqrt(2)，x²+y²=256；故为 8*sqrt(2)。"
      }
    },
    {
      "id": "c05-review-q20",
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
          "en": "-1 + 96·pi",
          "zh": "-1 + 96·pi"
        },
        {
          "en": "-96·pi",
          "zh": "-96·pi"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Expand r²=64(1+2cos θ+cos²θ). Integrals over 0 to 2π are 2π, 0, π. Multiply by ½: 96*pi.",
        "zh": "展开 r²=64(1+2cos θ+cos²θ)，在 0 到 2π 上积分分别为 2π、0、π，再乘 ½ 得 96*pi。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. The polar system",
        "zh": "1. 极坐标系统"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Point (r,θ)=(8,pi/3) in polar coordinates. Find the x-coordinate.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>点的极坐标 (r,θ)=(8,pi/3)，求横坐标。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(x=r\\cos\\theta,\\ y=r\\sin\\theta,\\ r^2=x^2+y^2\\)</p><p>x=r cos θ=4, y=r sin θ=4*sqrt(3), x²+y²=64; hence 4.</p><p><b>Answer: 4</b></p>",
        "zh": "<p><b>方法:</b> \\(x=r\\cos\\theta,\\ y=r\\sin\\theta,\\ r^2=x^2+y^2\\)</p><p>x=r cos θ=4，y=r sin θ=4*sqrt(3)，x²+y²=64；故为 4。</p><p><b>答案: 4</b></p>"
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
        "en": "3. The polar system",
        "zh": "3. 极坐标系统"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Point (r,θ)=(12,5*pi/6) in polar coordinates. Find the squared distance from origin.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>点的极坐标 (r,θ)=(12,5*pi/6)，求到原点距离的平方。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(x=r\\cos\\theta,\\ y=r\\sin\\theta,\\ r^2=x^2+y^2\\)</p><p>x=r cos θ=-6*sqrt(3), y=r sin θ=6, x²+y²=144; hence 144.</p><p><b>Answer: 144</b></p>",
        "zh": "<p><b>方法:</b> \\(x=r\\cos\\theta,\\ y=r\\sin\\theta,\\ r^2=x^2+y^2\\)</p><p>x=r cos θ=-6*sqrt(3)，y=r sin θ=6，x²+y²=144；故为 144。</p><p><b>答案: 144</b></p>"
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
        "en": "5. The polar system",
        "zh": "5. 极坐标系统"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Point (r,θ)=(16,pi/6) in polar coordinates. Find the y-coordinate.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>点的极坐标 (r,θ)=(16,pi/6)，求纵坐标。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(x=r\\cos\\theta,\\ y=r\\sin\\theta,\\ r^2=x^2+y^2\\)</p><p>x=r cos θ=8*sqrt(3), y=r sin θ=8, x²+y²=256; hence 8.</p><p><b>Answer: 8</b></p>",
        "zh": "<p><b>方法:</b> \\(x=r\\cos\\theta,\\ y=r\\sin\\theta,\\ r^2=x^2+y^2\\)</p><p>x=r cos θ=8*sqrt(3)，y=r sin θ=8，x²+y²=256；故为 8。</p><p><b>答案: 8</b></p>"
      }
    },
    {
      "title": {
        "en": "6. Applications of polar coordinates",
        "zh": "6. 极坐标的应用"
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
