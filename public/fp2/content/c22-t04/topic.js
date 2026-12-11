window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c22-t04"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c05-t02); NOT this FP2 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c05-t02）视频，并非本节 FP2 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Limits of areas · Explore 1",
        "zh": "面积的极限 · 探究 1"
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
        "en": "Limits of areas · Explore 2",
        "zh": "面积的极限 · 探究 2"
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
    "en": "<h2>Limits of areas</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Limits of areas</li></ul><h3>02 · Core concepts and derivation</h3><h4>22.4 Limits of areas</h4><p>Approximate the area under a continuous curve by rectangles. For uniform partitions, the limit of the Riemann sum is the definite integral; standard sums evaluate polynomial examples. For an infinite interval use an improper integral limit.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\lim_{n\\to\\infty}\\frac{b-a}{n}\\sum_{r=1}^{n}f\\left(a+\\frac{r(b-a)}n\\right)=\\int_a^b f(x)\\,dx\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Find lim n→∞ Σ(k=1 to n) (3/n)·(3k/n).</p><p>Riemann sum for ∫₀^3 x dx=3²/2. Result 4.5.</p><p><b>Answer: 4.5</b></p><h4>Example 2</h4><p>Find lim n→∞ Σ(k=1 to n) (3/n)·(3k/n)².</p><p>Riemann sum for ∫₀^3 x² dx=3³/3. Result 9.</p><p><b>Answer: 9</b></p><h4>Example 3</h4><p>Evaluate the improper integral ∫_3^∞ x⁻² dx.</p><p>lim R→∞ [−1/x]_3^R=1/3. Result 0.3333.</p><p><b>Answer: 0.3333</b></p><h4>Example 4</h4><p>Find lim n→∞ Σ(k=1 to n) (4/n)·(4k/n).</p><p>Riemann sum for ∫₀^4 x dx=4²/2. Result 8.</p><p><b>Answer: 8</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>Signed integral is not always geometric area. An improper integral needs a finite limit to converge.</li></ul><h3>05 · Independent practice</h3><p>Identify domains and assumptions, choose the appropriate mathematical method, and verify the result by substitution or an independent calculation. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>面积的极限</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：面积的极限</li></ul><h3>02 · 核心知识与推导思路</h3><h4>22.4 面积的极限</h4><p>用矩形逼近连续曲线下的面积。均匀分割的黎曼和极限等于定积分；多项式可用标准求和公式。无穷区间则用反常积分极限。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\lim_{n\\to\\infty}\\frac{b-a}{n}\\sum_{r=1}^{n}f\\left(a+\\frac{r(b-a)}n\\right)=\\int_a^b f(x)\\,dx\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>求极限 lim n→∞ Σ(k=1 到 n) (3/n)·(3k/n)。</p><p>将和式化为定积分或取反常积分上限：Riemann sum for ∫₀^3 x dx=3²/2. 结果 4.5。</p><p><b>答案: 4.5</b></p><h4>例题 2</h4><p>求极限 lim n→∞ Σ(k=1 到 n) (3/n)·(3k/n)²。</p><p>将和式化为定积分或取反常积分上限：Riemann sum for ∫₀^3 x² dx=3³/3. 结果 9。</p><p><b>答案: 9</b></p><h4>例题 3</h4><p>计算反常积分 ∫_3^∞ x⁻² dx。</p><p>将和式化为定积分或取反常积分上限：lim R→∞ [−1/x]_3^R=1/3. 结果 0.3333。</p><p><b>答案: 0.3333</b></p><h4>例题 4</h4><p>求极限 lim n→∞ Σ(k=1 到 n) (4/n)·(4k/n)。</p><p>将和式化为定积分或取反常积分上限：Riemann sum for ∫₀^4 x dx=4²/2. 结果 8。</p><p><b>答案: 8</b></p><h3>04 · 易错点与建模假设</h3><ul><li>有向积分不总是几何面积；反常积分必须有有限极限才收敛。</li></ul><h3>05 · 自主练习</h3><p>明确数学定义域及条件，选择适当方法，通过代入或独立计算检验结果。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c22-t04-q01",
      "question": {
        "en": "Find lim n→∞ Σ(k=1 to n) (8/n)·(8k/n)². (Choose the closest value.)",
        "zh": "求极限 lim n→∞ Σ(k=1 到 n) (8/n)·(8k/n)²。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "170.6667",
          "zh": "170.6667"
        },
        {
          "en": "256",
          "zh": "256"
        },
        {
          "en": "213.3333",
          "zh": "213.3333"
        },
        {
          "en": "128",
          "zh": "128"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Riemann sum for ∫₀^8 x² dx=8³/3. Result 170.6667.",
        "zh": "将和式化为定积分或取反常积分上限：Riemann sum for ∫₀^8 x² dx=8³/3. 结果 170.6667。"
      }
    },
    {
      "id": "c22-t04-q02",
      "question": {
        "en": "Evaluate the improper integral ∫_8^∞ x⁻² dx.",
        "zh": "计算反常积分 ∫_8^∞ x⁻² dx。"
      },
      "options": [
        {
          "en": "0.125",
          "zh": "0.125"
        },
        {
          "en": "0.375",
          "zh": "0.375"
        },
        {
          "en": "0.625",
          "zh": "0.625"
        },
        {
          "en": "-0.125",
          "zh": "-0.125"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "lim R→∞ [−1/x]_8^R=1/8. Result 0.125.",
        "zh": "将和式化为定积分或取反常积分上限：lim R→∞ [−1/x]_8^R=1/8. 结果 0.125。"
      }
    },
    {
      "id": "c22-t04-q03",
      "question": {
        "en": "Find lim n→∞ Σ(k=1 to n) (9/n)·(9k/n).",
        "zh": "求极限 lim n→∞ Σ(k=1 到 n) (9/n)·(9k/n)。"
      },
      "options": [
        {
          "en": "30.375",
          "zh": "30.375"
        },
        {
          "en": "50.625",
          "zh": "50.625"
        },
        {
          "en": "60.75",
          "zh": "60.75"
        },
        {
          "en": "40.5",
          "zh": "40.5"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Riemann sum for ∫₀^9 x dx=9²/2. Result 40.5.",
        "zh": "将和式化为定积分或取反常积分上限：Riemann sum for ∫₀^9 x dx=9²/2. 结果 40.5。"
      }
    },
    {
      "id": "c22-t04-q04",
      "question": {
        "en": "Find lim n→∞ Σ(k=1 to n) (9/n)·(9k/n)².",
        "zh": "求极限 lim n→∞ Σ(k=1 到 n) (9/n)·(9k/n)²。"
      },
      "options": [
        {
          "en": "182.25",
          "zh": "182.25"
        },
        {
          "en": "364.5",
          "zh": "364.5"
        },
        {
          "en": "303.75",
          "zh": "303.75"
        },
        {
          "en": "243",
          "zh": "243"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Riemann sum for ∫₀^9 x² dx=9³/3. Result 243.",
        "zh": "将和式化为定积分或取反常积分上限：Riemann sum for ∫₀^9 x² dx=9³/3. 结果 243。"
      }
    },
    {
      "id": "c22-t04-q05",
      "question": {
        "en": "Evaluate the improper integral ∫_9^∞ x⁻² dx. (Choose the closest value.)",
        "zh": "计算反常积分 ∫_9^∞ x⁻² dx。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.1111",
          "zh": "0.1111"
        },
        {
          "en": "-0.1389",
          "zh": "-0.1389"
        },
        {
          "en": "0.3611",
          "zh": "0.3611"
        },
        {
          "en": "0.6111",
          "zh": "0.6111"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "lim R→∞ [−1/x]_9^R=1/9. Result 0.1111.",
        "zh": "将和式化为定积分或取反常积分上限：lim R→∞ [−1/x]_9^R=1/9. 结果 0.1111。"
      }
    },
    {
      "id": "c22-t04-q06",
      "question": {
        "en": "Find lim n→∞ Σ(k=1 to n) (10/n)·(10k/n).",
        "zh": "求极限 lim n→∞ Σ(k=1 到 n) (10/n)·(10k/n)。"
      },
      "options": [
        {
          "en": "37.5",
          "zh": "37.5"
        },
        {
          "en": "50",
          "zh": "50"
        },
        {
          "en": "75",
          "zh": "75"
        },
        {
          "en": "62.5",
          "zh": "62.5"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Riemann sum for ∫₀^10 x dx=10²/2. Result 50.",
        "zh": "将和式化为定积分或取反常积分上限：Riemann sum for ∫₀^10 x dx=10²/2. 结果 50。"
      }
    },
    {
      "id": "c22-t04-q07",
      "question": {
        "en": "Find lim n→∞ Σ(k=1 to n) (10/n)·(10k/n)². (Choose the closest value.)",
        "zh": "求极限 lim n→∞ Σ(k=1 到 n) (10/n)·(10k/n)²。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "416.6667",
          "zh": "416.6667"
        },
        {
          "en": "333.3333",
          "zh": "333.3333"
        },
        {
          "en": "500",
          "zh": "500"
        },
        {
          "en": "250",
          "zh": "250"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Riemann sum for ∫₀^10 x² dx=10³/3. Result 333.3333.",
        "zh": "将和式化为定积分或取反常积分上限：Riemann sum for ∫₀^10 x² dx=10³/3. 结果 333.3333。"
      }
    },
    {
      "id": "c22-t04-q08",
      "question": {
        "en": "Evaluate the improper integral ∫_10^∞ x⁻² dx.",
        "zh": "计算反常积分 ∫_10^∞ x⁻² dx。"
      },
      "options": [
        {
          "en": "0.1",
          "zh": "0.1"
        },
        {
          "en": "0.35",
          "zh": "0.35"
        },
        {
          "en": "0.6",
          "zh": "0.6"
        },
        {
          "en": "-0.15",
          "zh": "-0.15"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "lim R→∞ [−1/x]_10^R=1/10. Result 0.1.",
        "zh": "将和式化为定积分或取反常积分上限：lim R→∞ [−1/x]_10^R=1/10. 结果 0.1。"
      }
    },
    {
      "id": "c22-t04-q09",
      "question": {
        "en": "Find lim n→∞ Σ(k=1 to n) (11/n)·(11k/n).",
        "zh": "求极限 lim n→∞ Σ(k=1 到 n) (11/n)·(11k/n)。"
      },
      "options": [
        {
          "en": "45.375",
          "zh": "45.375"
        },
        {
          "en": "75.625",
          "zh": "75.625"
        },
        {
          "en": "60.5",
          "zh": "60.5"
        },
        {
          "en": "90.75",
          "zh": "90.75"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Riemann sum for ∫₀^11 x dx=11²/2. Result 60.5.",
        "zh": "将和式化为定积分或取反常积分上限：Riemann sum for ∫₀^11 x dx=11²/2. 结果 60.5。"
      }
    },
    {
      "id": "c22-t04-q10",
      "question": {
        "en": "Find lim n→∞ Σ(k=1 to n) (11/n)·(11k/n)². (Choose the closest value.)",
        "zh": "求极限 lim n→∞ Σ(k=1 到 n) (11/n)·(11k/n)²。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "443.6667",
          "zh": "443.6667"
        },
        {
          "en": "665.5",
          "zh": "665.5"
        },
        {
          "en": "554.5833",
          "zh": "554.5833"
        },
        {
          "en": "332.75",
          "zh": "332.75"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Riemann sum for ∫₀^11 x² dx=11³/3. Result 443.6667.",
        "zh": "将和式化为定积分或取反常积分上限：Riemann sum for ∫₀^11 x² dx=11³/3. 结果 443.6667。"
      }
    },
    {
      "id": "c22-t04-q11",
      "question": {
        "en": "Evaluate the improper integral ∫_11^∞ x⁻² dx. (Choose the closest value.)",
        "zh": "计算反常积分 ∫_11^∞ x⁻² dx。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-0.1591",
          "zh": "-0.1591"
        },
        {
          "en": "0.0909",
          "zh": "0.0909"
        },
        {
          "en": "0.5909",
          "zh": "0.5909"
        },
        {
          "en": "0.3409",
          "zh": "0.3409"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "lim R→∞ [−1/x]_11^R=1/11. Result 0.0909.",
        "zh": "将和式化为定积分或取反常积分上限：lim R→∞ [−1/x]_11^R=1/11. 结果 0.0909。"
      }
    },
    {
      "id": "c22-t04-q12",
      "question": {
        "en": "Find lim n→∞ Σ(k=1 to n) (12/n)·(12k/n).",
        "zh": "求极限 lim n→∞ Σ(k=1 到 n) (12/n)·(12k/n)。"
      },
      "options": [
        {
          "en": "54",
          "zh": "54"
        },
        {
          "en": "72",
          "zh": "72"
        },
        {
          "en": "90",
          "zh": "90"
        },
        {
          "en": "108",
          "zh": "108"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Riemann sum for ∫₀^12 x dx=12²/2. Result 72.",
        "zh": "将和式化为定积分或取反常积分上限：Riemann sum for ∫₀^12 x dx=12²/2. 结果 72。"
      }
    },
    {
      "id": "c22-t04-q13",
      "question": {
        "en": "Find lim n→∞ Σ(k=1 to n) (12/n)·(12k/n)².",
        "zh": "求极限 lim n→∞ Σ(k=1 到 n) (12/n)·(12k/n)²。"
      },
      "options": [
        {
          "en": "720",
          "zh": "720"
        },
        {
          "en": "432",
          "zh": "432"
        },
        {
          "en": "576",
          "zh": "576"
        },
        {
          "en": "864",
          "zh": "864"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Riemann sum for ∫₀^12 x² dx=12³/3. Result 576.",
        "zh": "将和式化为定积分或取反常积分上限：Riemann sum for ∫₀^12 x² dx=12³/3. 结果 576。"
      }
    },
    {
      "id": "c22-t04-q14",
      "question": {
        "en": "Evaluate the improper integral ∫_12^∞ x⁻² dx. (Choose the closest value.)",
        "zh": "计算反常积分 ∫_12^∞ x⁻² dx。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-0.1667",
          "zh": "-0.1667"
        },
        {
          "en": "0.0833",
          "zh": "0.0833"
        },
        {
          "en": "0.3333",
          "zh": "0.3333"
        },
        {
          "en": "0.5833",
          "zh": "0.5833"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "lim R→∞ [−1/x]_12^R=1/12. Result 0.0833.",
        "zh": "将和式化为定积分或取反常积分上限：lim R→∞ [−1/x]_12^R=1/12. 结果 0.0833。"
      }
    },
    {
      "id": "c22-t04-q15",
      "question": {
        "en": "Find lim n→∞ Σ(k=1 to n) (13/n)·(13k/n).",
        "zh": "求极限 lim n→∞ Σ(k=1 到 n) (13/n)·(13k/n)。"
      },
      "options": [
        {
          "en": "105.625",
          "zh": "105.625"
        },
        {
          "en": "63.375",
          "zh": "63.375"
        },
        {
          "en": "126.75",
          "zh": "126.75"
        },
        {
          "en": "84.5",
          "zh": "84.5"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Riemann sum for ∫₀^13 x dx=13²/2. Result 84.5.",
        "zh": "将和式化为定积分或取反常积分上限：Riemann sum for ∫₀^13 x dx=13²/2. 结果 84.5。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Limits of areas",
        "zh": "1. 面积的极限"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find lim n→∞ Σ(k=1 to n) (15/n)·(15k/n).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>求极限 lim n→∞ Σ(k=1 到 n) (15/n)·(15k/n)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Riemann sum for ∫₀^15 x dx=15²/2. Result 112.5.</p><p><b>Answer: 112.5</b></p>",
        "zh": "<p>将和式化为定积分或取反常积分上限：Riemann sum for ∫₀^15 x dx=15²/2. 结果 112.5。</p><p><b>答案：112.5</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Limits of areas",
        "zh": "2. 面积的极限"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find lim n→∞ Σ(k=1 to n) (15/n)·(15k/n)².</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>求极限 lim n→∞ Σ(k=1 到 n) (15/n)·(15k/n)²。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Riemann sum for ∫₀^15 x² dx=15³/3. Result 1125.</p><p><b>Answer: 1125</b></p>",
        "zh": "<p>将和式化为定积分或取反常积分上限：Riemann sum for ∫₀^15 x² dx=15³/3. 结果 1125。</p><p><b>答案：1125</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Limits of areas",
        "zh": "3. 面积的极限"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Evaluate the improper integral ∫_15^∞ x⁻² dx.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>计算反常积分 ∫_15^∞ x⁻² dx。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>lim R→∞ [−1/x]_15^R=1/15. Result 0.0667.</p><p><b>Answer: 0.0667</b></p>",
        "zh": "<p>将和式化为定积分或取反常积分上限：lim R→∞ [−1/x]_15^R=1/15. 结果 0.0667。</p><p><b>答案：0.0667</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Limits of areas",
        "zh": "4. 面积的极限"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find lim n→∞ Σ(k=1 to n) (16/n)·(16k/n).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>求极限 lim n→∞ Σ(k=1 到 n) (16/n)·(16k/n)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Riemann sum for ∫₀^16 x dx=16²/2. Result 128.</p><p><b>Answer: 128</b></p>",
        "zh": "<p>将和式化为定积分或取反常积分上限：Riemann sum for ∫₀^16 x dx=16²/2. 结果 128。</p><p><b>答案：128</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Limits of areas",
        "zh": "5. 面积的极限"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find lim n→∞ Σ(k=1 to n) (16/n)·(16k/n)².</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>求极限 lim n→∞ Σ(k=1 到 n) (16/n)·(16k/n)²。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Riemann sum for ∫₀^16 x² dx=16³/3. Result 1365.3333.</p><p><b>Answer: 1365.3333</b></p>",
        "zh": "<p>将和式化为定积分或取反常积分上限：Riemann sum for ∫₀^16 x² dx=16³/3. 结果 1365.3333。</p><p><b>答案：1365.3333</b></p>"
      }
    }
  ],
  "references": []
};
