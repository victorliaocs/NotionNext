window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c22-t03"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c05-t01); NOT this FP2 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c05-t01）视频，并非本节 FP2 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Arc length and surface areas · Explore 1",
        "zh": "弧长与旋转曲面面积 · 探究 1"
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
        "en": "Arc length and surface areas · Explore 2",
        "zh": "弧长与旋转曲面面积 · 探究 2"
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
    "en": "<h2>Arc length and surface areas</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Arc length and surface areas</li></ul><h3>02 · Core concepts and derivation</h3><h4>22.3 Arc length and surface areas</h4><p>Arc length is the integral of the speed of a parametrised curve; for y=f(x), ds=√(1+y′²)dx. Rotating a curve about an axis gives surface element 2πr ds, where r is perpendicular distance to the axis.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(L=\\int_a^b\\sqrt{1+(y\\prime)^2}\\,dx,\\quad S=2\\pi\\int_a^b|y|\\sqrt{1+(y\\prime)^2}\\,dx\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Find arc length of y=2x on 0≤x≤3.</p><p>L=∫₀^3√5 dx=3√5. ≈6.7082.</p><p><b>Answer: 6.7082</b></p><h4>Example 2</h4><p>Find lateral surface area formed by revolving y=2x, 0≤x≤3, about the x-axis.</p><p>S=2π∫₀^32x√5 dx=2π√5×3². ≈126.4467.</p><p><b>Answer: 126.4467</b></p><h4>Example 3</h4><p>Find curved surface area from rotating y=4, 0≤x≤3, about the x-axis.</p><p>S=2π∫₀^34 dx=2π×4×3. ≈75.3982.</p><p><b>Answer: 75.3982</b></p><h4>Example 4</h4><p>Find arc length of y=2x on 0≤x≤4.</p><p>L=∫₀^4√5 dx=4√5. ≈8.9443.</p><p><b>Answer: 8.9443</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>Surface area differs from volume; include end caps only if requested.</li></ul><h3>05 · Independent practice</h3><p>Identify domains and assumptions, choose the appropriate mathematical method, and verify the result by substitution or an independent calculation. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>弧长与旋转曲面面积</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：弧长与旋转曲面面积</li></ul><h3>02 · 核心知识与推导思路</h3><h4>22.3 弧长与旋转曲面面积</h4><p>弧长是参数曲线速率的积分；对 y=f(x)，ds=√(1+y′²)dx。绕轴旋转的侧面积元为 2πr ds，r 为到旋转轴的垂距。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(L=\\int_a^b\\sqrt{1+(y\\prime)^2}\\,dx,\\quad S=2\\pi\\int_a^b|y|\\sqrt{1+(y\\prime)^2}\\,dx\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>求 y=2x 在 0≤x≤3 的弧长。</p><p>使用弧长或曲面积公式：L=∫₀^3√5 dx=3√5.≈6.7082。</p><p><b>答案: 6.7082</b></p><h4>例题 2</h4><p>将 y=2x（0≤x≤3）绕 x 轴旋转，求侧面积。</p><p>使用弧长或曲面积公式：S=2π∫₀^32x√5 dx=2π√5×3².≈126.4467。</p><p><b>答案: 126.4467</b></p><h4>例题 3</h4><p>将 y=4（0≤x≤3）绕 x 轴旋转，求侧面积。</p><p>使用弧长或曲面积公式：S=2π∫₀^34 dx=2π×4×3.≈75.3982。</p><p><b>答案: 75.3982</b></p><h4>例题 4</h4><p>求 y=2x 在 0≤x≤4 的弧长。</p><p>使用弧长或曲面积公式：L=∫₀^4√5 dx=4√5.≈8.9443。</p><p><b>答案: 8.9443</b></p><h3>04 · 易错点与建模假设</h3><ul><li>曲面面积不同于体积；仅在题目要求时计入端面。</li></ul><h3>05 · 自主练习</h3><p>明确数学定义域及条件，选择适当方法，通过代入或独立计算检验结果。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c22-t03-q01",
      "question": {
        "en": "Find lateral surface area formed by revolving y=2x, 0≤x≤8, about the x-axis. (Choose the closest value.)",
        "zh": "将 y=2x（0≤x≤8）绕 x 轴旋转，求侧面积。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "674.3822",
          "zh": "674.3822"
        },
        {
          "en": "1348.7644",
          "zh": "1348.7644"
        },
        {
          "en": "899.1763",
          "zh": "899.1763"
        },
        {
          "en": "1123.9704",
          "zh": "1123.9704"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "S=2π∫₀^82x√5 dx=2π√5×8². ≈899.1763.",
        "zh": "使用弧长或曲面积公式：S=2π∫₀^82x√5 dx=2π√5×8².≈899.1763。"
      }
    },
    {
      "id": "c22-t03-q02",
      "question": {
        "en": "Find curved surface area from rotating y=9, 0≤x≤8, about the x-axis. (Choose the closest value.)",
        "zh": "将 y=9（0≤x≤8）绕 x 轴旋转，求侧面积。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "678.584",
          "zh": "678.584"
        },
        {
          "en": "565.4867",
          "zh": "565.4867"
        },
        {
          "en": "452.3893",
          "zh": "452.3893"
        },
        {
          "en": "339.292",
          "zh": "339.292"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "S=2π∫₀^89 dx=2π×9×8. ≈452.3893.",
        "zh": "使用弧长或曲面积公式：S=2π∫₀^89 dx=2π×9×8.≈452.3893。"
      }
    },
    {
      "id": "c22-t03-q03",
      "question": {
        "en": "Find arc length of y=2x on 0≤x≤9. (Choose the closest value.)",
        "zh": "求 y=2x 在 0≤x≤9 的弧长。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "20.1246",
          "zh": "20.1246"
        },
        {
          "en": "25.1558",
          "zh": "25.1558"
        },
        {
          "en": "15.0935",
          "zh": "15.0935"
        },
        {
          "en": "30.1869",
          "zh": "30.1869"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "L=∫₀^9√5 dx=9√5. ≈20.1246.",
        "zh": "使用弧长或曲面积公式：L=∫₀^9√5 dx=9√5.≈20.1246。"
      }
    },
    {
      "id": "c22-t03-q04",
      "question": {
        "en": "Find lateral surface area formed by revolving y=2x, 0≤x≤9, about the x-axis. (Choose the closest value.)",
        "zh": "将 y=2x（0≤x≤9）绕 x 轴旋转，求侧面积。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "853.515",
          "zh": "853.515"
        },
        {
          "en": "1422.525",
          "zh": "1422.525"
        },
        {
          "en": "1707.03",
          "zh": "1707.03"
        },
        {
          "en": "1138.02",
          "zh": "1138.02"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "S=2π∫₀^92x√5 dx=2π√5×9². ≈1138.02.",
        "zh": "使用弧长或曲面积公式：S=2π∫₀^92x√5 dx=2π√5×9².≈1138.02。"
      }
    },
    {
      "id": "c22-t03-q05",
      "question": {
        "en": "Find curved surface area from rotating y=10, 0≤x≤9, about the x-axis. (Choose the closest value.)",
        "zh": "将 y=10（0≤x≤9）绕 x 轴旋转，求侧面积。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "706.8583",
          "zh": "706.8583"
        },
        {
          "en": "424.115",
          "zh": "424.115"
        },
        {
          "en": "565.4867",
          "zh": "565.4867"
        },
        {
          "en": "848.23",
          "zh": "848.23"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "S=2π∫₀^910 dx=2π×10×9. ≈565.4867.",
        "zh": "使用弧长或曲面积公式：S=2π∫₀^910 dx=2π×10×9.≈565.4867。"
      }
    },
    {
      "id": "c22-t03-q06",
      "question": {
        "en": "Find arc length of y=2x on 0≤x≤10. (Choose the closest value.)",
        "zh": "求 y=2x 在 0≤x≤10 的弧长。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "33.541",
          "zh": "33.541"
        },
        {
          "en": "16.7705",
          "zh": "16.7705"
        },
        {
          "en": "27.9508",
          "zh": "27.9508"
        },
        {
          "en": "22.3607",
          "zh": "22.3607"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "L=∫₀^10√5 dx=10√5. ≈22.3607.",
        "zh": "使用弧长或曲面积公式：L=∫₀^10√5 dx=10√5.≈22.3607。"
      }
    },
    {
      "id": "c22-t03-q07",
      "question": {
        "en": "Find lateral surface area formed by revolving y=2x, 0≤x≤10, about the x-axis. (Choose the closest value.)",
        "zh": "将 y=2x（0≤x≤10）绕 x 轴旋转，求侧面积。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1756.2037",
          "zh": "1756.2037"
        },
        {
          "en": "2107.4444",
          "zh": "2107.4444"
        },
        {
          "en": "1404.9629",
          "zh": "1404.9629"
        },
        {
          "en": "1053.7222",
          "zh": "1053.7222"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "S=2π∫₀^102x√5 dx=2π√5×10². ≈1404.9629.",
        "zh": "使用弧长或曲面积公式：S=2π∫₀^102x√5 dx=2π√5×10².≈1404.9629。"
      }
    },
    {
      "id": "c22-t03-q08",
      "question": {
        "en": "Find curved surface area from rotating y=11, 0≤x≤10, about the x-axis. (Choose the closest value.)",
        "zh": "将 y=11（0≤x≤10）绕 x 轴旋转，求侧面积。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1036.7256",
          "zh": "1036.7256"
        },
        {
          "en": "518.3628",
          "zh": "518.3628"
        },
        {
          "en": "863.938",
          "zh": "863.938"
        },
        {
          "en": "691.1504",
          "zh": "691.1504"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "S=2π∫₀^1011 dx=2π×11×10. ≈691.1504.",
        "zh": "使用弧长或曲面积公式：S=2π∫₀^1011 dx=2π×11×10.≈691.1504。"
      }
    },
    {
      "id": "c22-t03-q09",
      "question": {
        "en": "Find arc length of y=2x on 0≤x≤11. (Choose the closest value.)",
        "zh": "求 y=2x 在 0≤x≤11 的弧长。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "24.5967",
          "zh": "24.5967"
        },
        {
          "en": "18.4476",
          "zh": "18.4476"
        },
        {
          "en": "30.7459",
          "zh": "30.7459"
        },
        {
          "en": "36.8951",
          "zh": "36.8951"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "L=∫₀^11√5 dx=11√5. ≈24.5967.",
        "zh": "使用弧长或曲面积公式：L=∫₀^11√5 dx=11√5.≈24.5967。"
      }
    },
    {
      "id": "c22-t03-q10",
      "question": {
        "en": "Find lateral surface area formed by revolving y=2x, 0≤x≤11, about the x-axis. (Choose the closest value.)",
        "zh": "将 y=2x（0≤x≤11）绕 x 轴旋转，求侧面积。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1275.0039",
          "zh": "1275.0039"
        },
        {
          "en": "1700.0052",
          "zh": "1700.0052"
        },
        {
          "en": "2125.0065",
          "zh": "2125.0065"
        },
        {
          "en": "2550.0077",
          "zh": "2550.0077"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "S=2π∫₀^112x√5 dx=2π√5×11². ≈1700.0052.",
        "zh": "使用弧长或曲面积公式：S=2π∫₀^112x√5 dx=2π√5×11².≈1700.0052。"
      }
    },
    {
      "id": "c22-t03-q11",
      "question": {
        "en": "Find curved surface area from rotating y=12, 0≤x≤11, about the x-axis. (Choose the closest value.)",
        "zh": "将 y=12（0≤x≤11）绕 x 轴旋转，求侧面积。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "622.0353",
          "zh": "622.0353"
        },
        {
          "en": "829.3805",
          "zh": "829.3805"
        },
        {
          "en": "1036.7256",
          "zh": "1036.7256"
        },
        {
          "en": "1244.0707",
          "zh": "1244.0707"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "S=2π∫₀^1112 dx=2π×12×11. ≈829.3805.",
        "zh": "使用弧长或曲面积公式：S=2π∫₀^1112 dx=2π×12×11.≈829.3805。"
      }
    },
    {
      "id": "c22-t03-q12",
      "question": {
        "en": "Find arc length of y=2x on 0≤x≤12. (Choose the closest value.)",
        "zh": "求 y=2x 在 0≤x≤12 的弧长。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "26.8328",
          "zh": "26.8328"
        },
        {
          "en": "33.541",
          "zh": "33.541"
        },
        {
          "en": "20.1246",
          "zh": "20.1246"
        },
        {
          "en": "40.2492",
          "zh": "40.2492"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "L=∫₀^12√5 dx=12√5. ≈26.8328.",
        "zh": "使用弧长或曲面积公式：L=∫₀^12√5 dx=12√5.≈26.8328。"
      }
    },
    {
      "id": "c22-t03-q13",
      "question": {
        "en": "Find lateral surface area formed by revolving y=2x, 0≤x≤12, about the x-axis. (Choose the closest value.)",
        "zh": "将 y=2x（0≤x≤12）绕 x 轴旋转，求侧面积。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "3034.72",
          "zh": "3034.72"
        },
        {
          "en": "2023.1466",
          "zh": "2023.1466"
        },
        {
          "en": "1517.36",
          "zh": "1517.36"
        },
        {
          "en": "2528.9333",
          "zh": "2528.9333"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "S=2π∫₀^122x√5 dx=2π√5×12². ≈2023.1466.",
        "zh": "使用弧长或曲面积公式：S=2π∫₀^122x√5 dx=2π√5×12².≈2023.1466。"
      }
    },
    {
      "id": "c22-t03-q14",
      "question": {
        "en": "Find curved surface area from rotating y=13, 0≤x≤12, about the x-axis. (Choose the closest value.)",
        "zh": "将 y=13（0≤x≤12）绕 x 轴旋转，求侧面积。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "980.1769",
          "zh": "980.1769"
        },
        {
          "en": "735.1327",
          "zh": "735.1327"
        },
        {
          "en": "1470.2654",
          "zh": "1470.2654"
        },
        {
          "en": "1225.2211",
          "zh": "1225.2211"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "S=2π∫₀^1213 dx=2π×13×12. ≈980.1769.",
        "zh": "使用弧长或曲面积公式：S=2π∫₀^1213 dx=2π×13×12.≈980.1769。"
      }
    },
    {
      "id": "c22-t03-q15",
      "question": {
        "en": "Find arc length of y=2x on 0≤x≤13. (Choose the closest value.)",
        "zh": "求 y=2x 在 0≤x≤13 的弧长。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "36.3361",
          "zh": "36.3361"
        },
        {
          "en": "29.0689",
          "zh": "29.0689"
        },
        {
          "en": "43.6033",
          "zh": "43.6033"
        },
        {
          "en": "21.8017",
          "zh": "21.8017"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "L=∫₀^13√5 dx=13√5. ≈29.0689.",
        "zh": "使用弧长或曲面积公式：L=∫₀^13√5 dx=13√5.≈29.0689。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Arc length and surface areas",
        "zh": "1. 弧长与旋转曲面面积"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find arc length of y=2x on 0≤x≤15.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>求 y=2x 在 0≤x≤15 的弧长。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>L=∫₀^15√5 dx=15√5. ≈33.541.</p><p><b>Answer: 33.541</b></p>",
        "zh": "<p>使用弧长或曲面积公式：L=∫₀^15√5 dx=15√5.≈33.541。</p><p><b>答案：33.541</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Arc length and surface areas",
        "zh": "2. 弧长与旋转曲面面积"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find lateral surface area formed by revolving y=2x, 0≤x≤15, about the x-axis.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>将 y=2x（0≤x≤15）绕 x 轴旋转，求侧面积。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>S=2π∫₀^152x√5 dx=2π√5×15². ≈3161.1666.</p><p><b>Answer: 3161.1666</b></p>",
        "zh": "<p>使用弧长或曲面积公式：S=2π∫₀^152x√5 dx=2π√5×15².≈3161.1666。</p><p><b>答案：3161.1666</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Arc length and surface areas",
        "zh": "3. 弧长与旋转曲面面积"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find curved surface area from rotating y=16, 0≤x≤15, about the x-axis.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>将 y=16（0≤x≤15）绕 x 轴旋转，求侧面积。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>S=2π∫₀^1516 dx=2π×16×15. ≈1507.9645.</p><p><b>Answer: 1507.9645</b></p>",
        "zh": "<p>使用弧长或曲面积公式：S=2π∫₀^1516 dx=2π×16×15.≈1507.9645。</p><p><b>答案：1507.9645</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Arc length and surface areas",
        "zh": "4. 弧长与旋转曲面面积"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find arc length of y=2x on 0≤x≤16.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>求 y=2x 在 0≤x≤16 的弧长。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>L=∫₀^16√5 dx=16√5. ≈35.7771.</p><p><b>Answer: 35.7771</b></p>",
        "zh": "<p>使用弧长或曲面积公式：L=∫₀^16√5 dx=16√5.≈35.7771。</p><p><b>答案：35.7771</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Arc length and surface areas",
        "zh": "5. 弧长与旋转曲面面积"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find lateral surface area formed by revolving y=2x, 0≤x≤16, about the x-axis.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>将 y=2x（0≤x≤16）绕 x 轴旋转，求侧面积。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>S=2π∫₀^162x√5 dx=2π√5×16². ≈3596.7051.</p><p><b>Answer: 3596.7051</b></p>",
        "zh": "<p>使用弧长或曲面积公式：S=2π∫₀^162x√5 dx=2π√5×16².≈3596.7051。</p><p><b>答案：3596.7051</b></p>"
      }
    }
  ],
  "references": []
};
