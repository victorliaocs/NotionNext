window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c22-t02"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c05-review); NOT this FP2 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c05-review）视频，并非本节 FP2 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Reduction formulae · Explore 1",
        "zh": "递推积分公式 · 探究 1"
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
        "en": "Reduction formulae · Explore 2",
        "zh": "递推积分公式 · 探究 2"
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
    "en": "<h2>Reduction formulae</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Reduction formulae</li></ul><h3>02 · Core concepts and derivation</h3><h4>22.2 Reduction formulae</h4><p>A reduction formula expresses an integral with index n in terms of a smaller index, often obtained by integration by parts. Base cases and boundary terms complete the recurrence. For I_n=∫₀^(π/2)sinⁿx dx, integration by parts gives I_n=(n−1)I_(n−2)/n.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(I_n=\\frac{n-1}{n}I_{n-2},\\quad I_0=\\frac\\pi2,\\ I_1=1\\quad(n\\ge2)\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Let Iₙ=∫₀^(π/2) sinⁿx dx. Find 3 I_4.</p><p>I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=4 gives I_4≈0.589; multiply by 3 to get 1.7671.</p><p><b>Answer: 1.7671</b></p><h4>Example 2</h4><p>Let Iₙ=∫₀^(π/2) sinⁿx dx. Find 3 I_5.</p><p>I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=5 gives I_5≈0.5333; multiply by 3 to get 1.6.</p><p><b>Answer: 1.6</b></p><h4>Example 3</h4><p>Let Iₙ=∫₀^(π/2) sinⁿx dx. Find 3 I_6.</p><p>I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=6 gives I_6≈0.4909; multiply by 3 to get 1.4726.</p><p><b>Answer: 1.4726</b></p><h4>Example 4</h4><p>Let Iₙ=∫₀^(π/2) sinⁿx dx. Find 4 I_6.</p><p>I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=6 gives I_6≈0.4909; multiply by 4 to get 1.9635.</p><p><b>Answer: 1.9635</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>Do not omit boundary terms when deriving a new recurrence on different limits.</li></ul><h3>05 · Independent practice</h3><p>Identify domains and assumptions, choose the appropriate mathematical method, and verify the result by substitution or an independent calculation. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>递推积分公式</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：递推积分公式</li></ul><h3>02 · 核心知识与推导思路</h3><h4>22.2 递推积分公式</h4><p>递推积分公式用低阶积分表示高阶积分，常由分部积分得到。必须保留边界项并计算初始积分。对 I_n=∫₀^(π/2)sinⁿx dx，分部积分可得递推式。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(I_n=\\frac{n-1}{n}I_{n-2},\\quad I_0=\\frac\\pi2,\\ I_1=1\\quad(n\\ge2)\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>设 Iₙ=∫₀^(π/2) sinⁿx dx，求 3 I_4。</p><p>利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_4，再乘 3 得 1.7671。</p><p><b>答案: 1.7671</b></p><h4>例题 2</h4><p>设 Iₙ=∫₀^(π/2) sinⁿx dx，求 3 I_5。</p><p>利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_5，再乘 3 得 1.6。</p><p><b>答案: 1.6</b></p><h4>例题 3</h4><p>设 Iₙ=∫₀^(π/2) sinⁿx dx，求 3 I_6。</p><p>利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_6，再乘 3 得 1.4726。</p><p><b>答案: 1.4726</b></p><h4>例题 4</h4><p>设 Iₙ=∫₀^(π/2) sinⁿx dx，求 4 I_6。</p><p>利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_6，再乘 4 得 1.9635。</p><p><b>答案: 1.9635</b></p><h3>04 · 易错点与建模假设</h3><ul><li>更换积分区间时不能忽略边界项。</li></ul><h3>05 · 自主练习</h3><p>明确数学定义域及条件，选择适当方法，通过代入或独立计算检验结果。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c22-t02-q01",
      "question": {
        "en": "Let Iₙ=∫₀^(π/2) sinⁿx dx. Find 8 I_5. (Choose the closest value.)",
        "zh": "设 Iₙ=∫₀^(π/2) sinⁿx dx，求 8 I_5。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "5.3333",
          "zh": "5.3333"
        },
        {
          "en": "4.2667",
          "zh": "4.2667"
        },
        {
          "en": "6.4",
          "zh": "6.4"
        },
        {
          "en": "3.2",
          "zh": "3.2"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=5 gives I_5≈0.5333; multiply by 8 to get 4.2667.",
        "zh": "利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_5，再乘 8 得 4.2667。"
      }
    },
    {
      "id": "c22-t02-q02",
      "question": {
        "en": "Let Iₙ=∫₀^(π/2) sinⁿx dx. Find 8 I_6. (Choose the closest value.)",
        "zh": "设 Iₙ=∫₀^(π/2) sinⁿx dx，求 8 I_6。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "2.9452",
          "zh": "2.9452"
        },
        {
          "en": "3.927",
          "zh": "3.927"
        },
        {
          "en": "5.8905",
          "zh": "5.8905"
        },
        {
          "en": "4.9087",
          "zh": "4.9087"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=6 gives I_6≈0.4909; multiply by 8 to get 3.927.",
        "zh": "利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_6，再乘 8 得 3.927。"
      }
    },
    {
      "id": "c22-t02-q03",
      "question": {
        "en": "Let Iₙ=∫₀^(π/2) sinⁿx dx. Find 9 I_6. (Choose the closest value.)",
        "zh": "设 Iₙ=∫₀^(π/2) sinⁿx dx，求 9 I_6。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "4.4179",
          "zh": "4.4179"
        },
        {
          "en": "6.6268",
          "zh": "6.6268"
        },
        {
          "en": "5.5223",
          "zh": "5.5223"
        },
        {
          "en": "3.3134",
          "zh": "3.3134"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=6 gives I_6≈0.4909; multiply by 9 to get 4.4179.",
        "zh": "利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_6，再乘 9 得 4.4179。"
      }
    },
    {
      "id": "c22-t02-q04",
      "question": {
        "en": "Let Iₙ=∫₀^(π/2) sinⁿx dx. Find 9 I_7. (Choose the closest value.)",
        "zh": "设 Iₙ=∫₀^(π/2) sinⁿx dx，求 9 I_7。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "4.1143",
          "zh": "4.1143"
        },
        {
          "en": "6.1714",
          "zh": "6.1714"
        },
        {
          "en": "5.1429",
          "zh": "5.1429"
        },
        {
          "en": "3.0857",
          "zh": "3.0857"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=7 gives I_7≈0.4571; multiply by 9 to get 4.1143.",
        "zh": "利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_7，再乘 9 得 4.1143。"
      }
    },
    {
      "id": "c22-t02-q05",
      "question": {
        "en": "Let Iₙ=∫₀^(π/2) sinⁿx dx. Find 9 I_8. (Choose the closest value.)",
        "zh": "设 Iₙ=∫₀^(π/2) sinⁿx dx，求 9 I_8。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "3.8656",
          "zh": "3.8656"
        },
        {
          "en": "4.832",
          "zh": "4.832"
        },
        {
          "en": "5.7984",
          "zh": "5.7984"
        },
        {
          "en": "2.8992",
          "zh": "2.8992"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=8 gives I_8≈0.4295; multiply by 9 to get 3.8656.",
        "zh": "利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_8，再乘 9 得 3.8656。"
      }
    },
    {
      "id": "c22-t02-q06",
      "question": {
        "en": "Let Iₙ=∫₀^(π/2) sinⁿx dx. Find 10 I_8. (Choose the closest value.)",
        "zh": "设 Iₙ=∫₀^(π/2) sinⁿx dx，求 10 I_8。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "4.2951",
          "zh": "4.2951"
        },
        {
          "en": "3.2214",
          "zh": "3.2214"
        },
        {
          "en": "6.4427",
          "zh": "6.4427"
        },
        {
          "en": "5.3689",
          "zh": "5.3689"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=8 gives I_8≈0.4295; multiply by 10 to get 4.2951.",
        "zh": "利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_8，再乘 10 得 4.2951。"
      }
    },
    {
      "id": "c22-t02-q07",
      "question": {
        "en": "Let Iₙ=∫₀^(π/2) sinⁿx dx. Find 10 I_9. (Choose the closest value.)",
        "zh": "设 Iₙ=∫₀^(π/2) sinⁿx dx，求 10 I_9。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "3.0476",
          "zh": "3.0476"
        },
        {
          "en": "5.0794",
          "zh": "5.0794"
        },
        {
          "en": "6.0952",
          "zh": "6.0952"
        },
        {
          "en": "4.0635",
          "zh": "4.0635"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=9 gives I_9≈0.4063; multiply by 10 to get 4.0635.",
        "zh": "利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_9，再乘 10 得 4.0635。"
      }
    },
    {
      "id": "c22-t02-q08",
      "question": {
        "en": "Let Iₙ=∫₀^(π/2) sinⁿx dx. Find 10 I_10. (Choose the closest value.)",
        "zh": "设 Iₙ=∫₀^(π/2) sinⁿx dx，求 10 I_10。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "2.8992",
          "zh": "2.8992"
        },
        {
          "en": "4.832",
          "zh": "4.832"
        },
        {
          "en": "5.7984",
          "zh": "5.7984"
        },
        {
          "en": "3.8656",
          "zh": "3.8656"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=10 gives I_10≈0.3866; multiply by 10 to get 3.8656.",
        "zh": "利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_10，再乘 10 得 3.8656。"
      }
    },
    {
      "id": "c22-t02-q09",
      "question": {
        "en": "Let Iₙ=∫₀^(π/2) sinⁿx dx. Find 11 I_10. (Choose the closest value.)",
        "zh": "设 Iₙ=∫₀^(π/2) sinⁿx dx，求 11 I_10。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "4.2522",
          "zh": "4.2522"
        },
        {
          "en": "5.3152",
          "zh": "5.3152"
        },
        {
          "en": "6.3783",
          "zh": "6.3783"
        },
        {
          "en": "3.1891",
          "zh": "3.1891"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=10 gives I_10≈0.3866; multiply by 11 to get 4.2522.",
        "zh": "利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_10，再乘 11 得 4.2522。"
      }
    },
    {
      "id": "c22-t02-q10",
      "question": {
        "en": "Let Iₙ=∫₀^(π/2) sinⁿx dx. Find 11 I_11. (Choose the closest value.)",
        "zh": "设 Iₙ=∫₀^(π/2) sinⁿx dx，求 11 I_11。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "5.0794",
          "zh": "5.0794"
        },
        {
          "en": "6.0952",
          "zh": "6.0952"
        },
        {
          "en": "4.0635",
          "zh": "4.0635"
        },
        {
          "en": "3.0476",
          "zh": "3.0476"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=11 gives I_11≈0.3694; multiply by 11 to get 4.0635.",
        "zh": "利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_11，再乘 11 得 4.0635。"
      }
    },
    {
      "id": "c22-t02-q11",
      "question": {
        "en": "Let Iₙ=∫₀^(π/2) sinⁿx dx. Find 11 I_12. (Choose the closest value.)",
        "zh": "设 Iₙ=∫₀^(π/2) sinⁿx dx，求 11 I_12。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "2.9234",
          "zh": "2.9234"
        },
        {
          "en": "5.8468",
          "zh": "5.8468"
        },
        {
          "en": "3.8978",
          "zh": "3.8978"
        },
        {
          "en": "4.8723",
          "zh": "4.8723"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=12 gives I_12≈0.3543; multiply by 11 to get 3.8978.",
        "zh": "利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_12，再乘 11 得 3.8978。"
      }
    },
    {
      "id": "c22-t02-q12",
      "question": {
        "en": "Let Iₙ=∫₀^(π/2) sinⁿx dx. Find 12 I_2. (Choose the closest value.)",
        "zh": "设 Iₙ=∫₀^(π/2) sinⁿx dx，求 12 I_2。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "14.1372",
          "zh": "14.1372"
        },
        {
          "en": "11.781",
          "zh": "11.781"
        },
        {
          "en": "7.0686",
          "zh": "7.0686"
        },
        {
          "en": "9.4248",
          "zh": "9.4248"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=2 gives I_2≈0.7854; multiply by 12 to get 9.4248.",
        "zh": "利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_2，再乘 12 得 9.4248。"
      }
    },
    {
      "id": "c22-t02-q13",
      "question": {
        "en": "Let Iₙ=∫₀^(π/2) sinⁿx dx. Find 12 I_3.",
        "zh": "设 Iₙ=∫₀^(π/2) sinⁿx dx，求 12 I_3。"
      },
      "options": [
        {
          "en": "10",
          "zh": "10"
        },
        {
          "en": "12",
          "zh": "12"
        },
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "8",
          "zh": "8"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=3 gives I_3≈0.6667; multiply by 12 to get 8.",
        "zh": "利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_3，再乘 12 得 8。"
      }
    },
    {
      "id": "c22-t02-q14",
      "question": {
        "en": "Let Iₙ=∫₀^(π/2) sinⁿx dx. Find 12 I_4. (Choose the closest value.)",
        "zh": "设 Iₙ=∫₀^(π/2) sinⁿx dx，求 12 I_4。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "7.0686",
          "zh": "7.0686"
        },
        {
          "en": "8.8357",
          "zh": "8.8357"
        },
        {
          "en": "10.6029",
          "zh": "10.6029"
        },
        {
          "en": "5.3014",
          "zh": "5.3014"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=4 gives I_4≈0.589; multiply by 12 to get 7.0686.",
        "zh": "利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_4，再乘 12 得 7.0686。"
      }
    },
    {
      "id": "c22-t02-q15",
      "question": {
        "en": "Let Iₙ=∫₀^(π/2) sinⁿx dx. Find 13 I_4. (Choose the closest value.)",
        "zh": "设 Iₙ=∫₀^(π/2) sinⁿx dx，求 13 I_4。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "11.4864",
          "zh": "11.4864"
        },
        {
          "en": "5.7432",
          "zh": "5.7432"
        },
        {
          "en": "7.6576",
          "zh": "7.6576"
        },
        {
          "en": "9.572",
          "zh": "9.572"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=4 gives I_4≈0.589; multiply by 13 to get 7.6576.",
        "zh": "利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_4，再乘 13 得 7.6576。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Reduction formulae",
        "zh": "1. 递推积分公式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Let Iₙ=∫₀^(π/2) sinⁿx dx. Find 15 I_8.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>设 Iₙ=∫₀^(π/2) sinⁿx dx，求 15 I_8。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=8 gives I_8≈0.4295; multiply by 15 to get 6.4427.</p><p><b>Answer: 6.4427</b></p>",
        "zh": "<p>利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_8，再乘 15 得 6.4427。</p><p><b>答案：6.4427</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Reduction formulae",
        "zh": "2. 递推积分公式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Let Iₙ=∫₀^(π/2) sinⁿx dx. Find 15 I_9.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>设 Iₙ=∫₀^(π/2) sinⁿx dx，求 15 I_9。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=9 gives I_9≈0.4063; multiply by 15 to get 6.0952.</p><p><b>Answer: 6.0952</b></p>",
        "zh": "<p>利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_9，再乘 15 得 6.0952。</p><p><b>答案：6.0952</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Reduction formulae",
        "zh": "3. 递推积分公式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Let Iₙ=∫₀^(π/2) sinⁿx dx. Find 15 I_10.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>设 Iₙ=∫₀^(π/2) sinⁿx dx，求 15 I_10。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=10 gives I_10≈0.3866; multiply by 15 to get 5.7984.</p><p><b>Answer: 5.7984</b></p>",
        "zh": "<p>利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_10，再乘 15 得 5.7984。</p><p><b>答案：5.7984</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Reduction formulae",
        "zh": "4. 递推积分公式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Let Iₙ=∫₀^(π/2) sinⁿx dx. Find 16 I_10.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>设 Iₙ=∫₀^(π/2) sinⁿx dx，求 16 I_10。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=10 gives I_10≈0.3866; multiply by 16 to get 6.185.</p><p><b>Answer: 6.185</b></p>",
        "zh": "<p>利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_10，再乘 16 得 6.185。</p><p><b>答案：6.185</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Reduction formulae",
        "zh": "5. 递推积分公式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Let Iₙ=∫₀^(π/2) sinⁿx dx. Find 16 I_11.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>设 Iₙ=∫₀^(π/2) sinⁿx dx，求 16 I_11。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=11 gives I_11≈0.3694; multiply by 16 to get 5.9105.</p><p><b>Answer: 5.9105</b></p>",
        "zh": "<p>利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_11，再乘 16 得 5.9105。</p><p><b>答案：5.9105</b></p>"
      }
    }
  ],
  "references": []
};
