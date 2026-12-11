window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c22-review"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c05-t03); NOT this FP2 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c05-t03）视频，并非本节 FP2 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "End-of-chapter review exercise 22 · Explore 1",
        "zh": "第 22 章章末复习 · 探究 1"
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
    "en": "<h2>End-of-chapter review exercise 22</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Integration techniques</li><li>Explain, model and solve problems involving Reduction formulae</li><li>Explain, model and solve problems involving Arc length and surface areas</li><li>Explain, model and solve problems involving Limits of areas</li></ul><h3>02 · Core concepts and derivation</h3><h4>22.1 Integration techniques</h4><p>Choose substitution when an integrand contains an inner function and its derivative; use integration by parts for suitable products. Recognise inverse hyperbolic forms and complete the square before choosing substitutions.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\int u\\,dv=uv-\\int v\\,du,\\quad\\int\\frac{dx}{\\sqrt{x^2+a^2}}=\\operatorname{arsinh}(x/a)+C\\ (a&gt;0)\\)</div><h4>22.2 Reduction formulae</h4><p>A reduction formula expresses an integral with index n in terms of a smaller index, often obtained by integration by parts. Base cases and boundary terms complete the recurrence. For I_n=∫₀^(π/2)sinⁿx dx, integration by parts gives I_n=(n−1)I_(n−2)/n.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(I_n=\\frac{n-1}{n}I_{n-2},\\quad I_0=\\frac\\pi2,\\ I_1=1\\quad(n\\ge2)\\)</div><h4>22.3 Arc length and surface areas</h4><p>Arc length is the integral of the speed of a parametrised curve; for y=f(x), ds=√(1+y′²)dx. Rotating a curve about an axis gives surface element 2πr ds, where r is perpendicular distance to the axis.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(L=\\int_a^b\\sqrt{1+(y\\prime)^2}\\,dx,\\quad S=2\\pi\\int_a^b|y|\\sqrt{1+(y\\prime)^2}\\,dx\\)</div><h4>22.4 Limits of areas</h4><p>Approximate the area under a continuous curve by rectangles. For uniform partitions, the limit of the Riemann sum is the definite integral; standard sums evaluate polynomial examples. For an infinite interval use an improper integral limit.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\lim_{n\\to\\infty}\\frac{b-a}{n}\\sum_{r=1}^{n}f\\left(a+\\frac{r(b-a)}n\\right)=\\int_a^b f(x)\\,dx\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Evaluate ∫₀^3 x/(1+x²) dx.</p><p>Substitute u=1+x²: antiderivative ½ ln(1+x²). Evaluate at both limits: 1.1513.</p><p><b>Answer: 1.1513</b></p><h4>Example 2</h4><p>Let Iₙ=∫₀^(π/2) sinⁿx dx. Find 3 I_4.</p><p>I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=4 gives I_4≈0.589; multiply by 3 to get 1.7671.</p><p><b>Answer: 1.7671</b></p><h4>Example 3</h4><p>Find arc length of y=2x on 0≤x≤3.</p><p>L=∫₀^3√5 dx=3√5. ≈6.7082.</p><p><b>Answer: 6.7082</b></p><h4>Example 4</h4><p>Find lim n→∞ Σ(k=1 to n) (3/n)·(3k/n).</p><p>Riemann sum for ∫₀^3 x dx=3²/2. Result 4.5.</p><p><b>Answer: 4.5</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>For definite integrals change both limits when substituting; do not add C to a definite integral.</li><li>Do not omit boundary terms when deriving a new recurrence on different limits.</li><li>Surface area differs from volume; include end caps only if requested.</li><li>Signed integral is not always geometric area. An improper integral needs a finite limit to converge.</li></ul><h3>05 · Independent practice</h3><p>Identify domains and assumptions, choose the appropriate mathematical method, and verify the result by substitution or an independent calculation. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>第 22 章章末复习</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：积分技巧</li><li>理解、建模并解决：递推积分公式</li><li>理解、建模并解决：弧长与旋转曲面面积</li><li>理解、建模并解决：面积的极限</li></ul><h3>02 · 核心知识与推导思路</h3><h4>22.1 积分技巧</h4><p>被积函数含内函数及其导数时选换元法；适合的乘积选分部积分。识别反双曲形式，必要时先配方。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\int u\\,dv=uv-\\int v\\,du,\\quad\\int\\frac{dx}{\\sqrt{x^2+a^2}}=\\operatorname{arsinh}(x/a)+C\\ (a&gt;0)\\)</div><h4>22.2 递推积分公式</h4><p>递推积分公式用低阶积分表示高阶积分，常由分部积分得到。必须保留边界项并计算初始积分。对 I_n=∫₀^(π/2)sinⁿx dx，分部积分可得递推式。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(I_n=\\frac{n-1}{n}I_{n-2},\\quad I_0=\\frac\\pi2,\\ I_1=1\\quad(n\\ge2)\\)</div><h4>22.3 弧长与旋转曲面面积</h4><p>弧长是参数曲线速率的积分；对 y=f(x)，ds=√(1+y′²)dx。绕轴旋转的侧面积元为 2πr ds，r 为到旋转轴的垂距。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(L=\\int_a^b\\sqrt{1+(y\\prime)^2}\\,dx,\\quad S=2\\pi\\int_a^b|y|\\sqrt{1+(y\\prime)^2}\\,dx\\)</div><h4>22.4 面积的极限</h4><p>用矩形逼近连续曲线下的面积。均匀分割的黎曼和极限等于定积分；多项式可用标准求和公式。无穷区间则用反常积分极限。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\lim_{n\\to\\infty}\\frac{b-a}{n}\\sum_{r=1}^{n}f\\left(a+\\frac{r(b-a)}n\\right)=\\int_a^b f(x)\\,dx\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>计算 ∫₀^3 x/(1+x²) dx。</p><p>令 u=1+x²，原函数为 ½ ln(1+x²)。代入上下限得 1.1513。</p><p><b>答案: 1.1513</b></p><h4>例题 2</h4><p>设 Iₙ=∫₀^(π/2) sinⁿx dx，求 3 I_4。</p><p>利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_4，再乘 3 得 1.7671。</p><p><b>答案: 1.7671</b></p><h4>例题 3</h4><p>求 y=2x 在 0≤x≤3 的弧长。</p><p>使用弧长或曲面积公式：L=∫₀^3√5 dx=3√5.≈6.7082。</p><p><b>答案: 6.7082</b></p><h4>例题 4</h4><p>求极限 lim n→∞ Σ(k=1 到 n) (3/n)·(3k/n)。</p><p>将和式化为定积分或取反常积分上限：Riemann sum for ∫₀^3 x dx=3²/2. 结果 4.5。</p><p><b>答案: 4.5</b></p><h3>04 · 易错点与建模假设</h3><ul><li>定积分换元时同时更换上下限；定积分不加 C。</li><li>更换积分区间时不能忽略边界项。</li><li>曲面面积不同于体积；仅在题目要求时计入端面。</li><li>有向积分不总是几何面积；反常积分必须有有限极限才收敛。</li></ul><h3>05 · 自主练习</h3><p>明确数学定义域及条件，选择适当方法，通过代入或独立计算检验结果。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c22-review-q01",
      "question": {
        "en": "Evaluate ∫₀^8 xeˣ dx. (Choose the closest value.)",
        "zh": "计算 ∫₀^8 xeˣ dx。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "31301.5589",
          "zh": "31301.5589"
        },
        {
          "en": "15650.7794",
          "zh": "15650.7794"
        },
        {
          "en": "26084.6324",
          "zh": "26084.6324"
        },
        {
          "en": "20867.7059",
          "zh": "20867.7059"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "By parts, ∫xeˣdx=(x−1)eˣ+C. Evaluate at both limits: 20867.7059.",
        "zh": "分部积分得 (x−1)eˣ+C。代入上下限得 20867.7059。"
      }
    },
    {
      "id": "c22-review-q02",
      "question": {
        "en": "Let Iₙ=∫₀^(π/2) sinⁿx dx. Find 8 I_5. (Choose the closest value.)",
        "zh": "设 Iₙ=∫₀^(π/2) sinⁿx dx，求 8 I_5。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "6.4",
          "zh": "6.4"
        },
        {
          "en": "5.3333",
          "zh": "5.3333"
        },
        {
          "en": "4.2667",
          "zh": "4.2667"
        },
        {
          "en": "3.2",
          "zh": "3.2"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=5 gives I_5≈0.5333; multiply by 8 to get 4.2667.",
        "zh": "利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_5，再乘 8 得 4.2667。"
      }
    },
    {
      "id": "c22-review-q03",
      "question": {
        "en": "Find lateral surface area formed by revolving y=2x, 0≤x≤8, about the x-axis. (Choose the closest value.)",
        "zh": "将 y=2x（0≤x≤8）绕 x 轴旋转，求侧面积。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1123.9704",
          "zh": "1123.9704"
        },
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
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "S=2π∫₀^82x√5 dx=2π√5×8². ≈899.1763.",
        "zh": "使用弧长或曲面积公式：S=2π∫₀^82x√5 dx=2π√5×8².≈899.1763。"
      }
    },
    {
      "id": "c22-review-q04",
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
          "en": "213.3333",
          "zh": "213.3333"
        },
        {
          "en": "256",
          "zh": "256"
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
      "id": "c22-review-q05",
      "question": {
        "en": "Evaluate ∫₀^8 dx/√(1+x²). (Choose the closest value.)",
        "zh": "计算 ∫₀^8 dx/√(1+x²)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "2.7765",
          "zh": "2.7765"
        },
        {
          "en": "4.1647",
          "zh": "4.1647"
        },
        {
          "en": "2.0824",
          "zh": "2.0824"
        },
        {
          "en": "3.4706",
          "zh": "3.4706"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Use arsinh x=ln(x+√(1+x²)). Evaluate at both limits: 2.7765.",
        "zh": "使用 arsinh x=ln(x+√(1+x²))。代入上下限得 2.7765。"
      }
    },
    {
      "id": "c22-review-q06",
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
          "en": "4.9087",
          "zh": "4.9087"
        },
        {
          "en": "5.8905",
          "zh": "5.8905"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=6 gives I_6≈0.4909; multiply by 8 to get 3.927.",
        "zh": "利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_6，再乘 8 得 3.927。"
      }
    },
    {
      "id": "c22-review-q07",
      "question": {
        "en": "Find curved surface area from rotating y=9, 0≤x≤8, about the x-axis. (Choose the closest value.)",
        "zh": "将 y=9（0≤x≤8）绕 x 轴旋转，求侧面积。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "452.3893",
          "zh": "452.3893"
        },
        {
          "en": "678.584",
          "zh": "678.584"
        },
        {
          "en": "565.4867",
          "zh": "565.4867"
        },
        {
          "en": "339.292",
          "zh": "339.292"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "S=2π∫₀^89 dx=2π×9×8. ≈452.3893.",
        "zh": "使用弧长或曲面积公式：S=2π∫₀^89 dx=2π×9×8.≈452.3893。"
      }
    },
    {
      "id": "c22-review-q08",
      "question": {
        "en": "Evaluate the improper integral ∫_8^∞ x⁻² dx.",
        "zh": "计算反常积分 ∫_8^∞ x⁻² dx。"
      },
      "options": [
        {
          "en": "0.625",
          "zh": "0.625"
        },
        {
          "en": "0.375",
          "zh": "0.375"
        },
        {
          "en": "-0.125",
          "zh": "-0.125"
        },
        {
          "en": "0.125",
          "zh": "0.125"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "lim R→∞ [−1/x]_8^R=1/8. Result 0.125.",
        "zh": "将和式化为定积分或取反常积分上限：lim R→∞ [−1/x]_8^R=1/8. 结果 0.125。"
      }
    },
    {
      "id": "c22-review-q09",
      "question": {
        "en": "Evaluate ∫₀^9 x/(1+x²) dx. (Choose the closest value.)",
        "zh": "计算 ∫₀^9 x/(1+x²) dx。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "3.305",
          "zh": "3.305"
        },
        {
          "en": "1.6525",
          "zh": "1.6525"
        },
        {
          "en": "2.7542",
          "zh": "2.7542"
        },
        {
          "en": "2.2034",
          "zh": "2.2034"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Substitute u=1+x²: antiderivative ½ ln(1+x²). Evaluate at both limits: 2.2034.",
        "zh": "令 u=1+x²，原函数为 ½ ln(1+x²)。代入上下限得 2.2034。"
      }
    },
    {
      "id": "c22-review-q10",
      "question": {
        "en": "Let Iₙ=∫₀^(π/2) sinⁿx dx. Find 9 I_6. (Choose the closest value.)",
        "zh": "设 Iₙ=∫₀^(π/2) sinⁿx dx，求 9 I_6。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "3.3134",
          "zh": "3.3134"
        },
        {
          "en": "6.6268",
          "zh": "6.6268"
        },
        {
          "en": "4.4179",
          "zh": "4.4179"
        },
        {
          "en": "5.5223",
          "zh": "5.5223"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=6 gives I_6≈0.4909; multiply by 9 to get 4.4179.",
        "zh": "利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_6，再乘 9 得 4.4179。"
      }
    },
    {
      "id": "c22-review-q11",
      "question": {
        "en": "Find arc length of y=2x on 0≤x≤9. (Choose the closest value.)",
        "zh": "求 y=2x 在 0≤x≤9 的弧长。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "15.0935",
          "zh": "15.0935"
        },
        {
          "en": "20.1246",
          "zh": "20.1246"
        },
        {
          "en": "25.1558",
          "zh": "25.1558"
        },
        {
          "en": "30.1869",
          "zh": "30.1869"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "L=∫₀^9√5 dx=9√5. ≈20.1246.",
        "zh": "使用弧长或曲面积公式：L=∫₀^9√5 dx=9√5.≈20.1246。"
      }
    },
    {
      "id": "c22-review-q12",
      "question": {
        "en": "Find lim n→∞ Σ(k=1 to n) (9/n)·(9k/n).",
        "zh": "求极限 lim n→∞ Σ(k=1 到 n) (9/n)·(9k/n)。"
      },
      "options": [
        {
          "en": "40.5",
          "zh": "40.5"
        },
        {
          "en": "60.75",
          "zh": "60.75"
        },
        {
          "en": "50.625",
          "zh": "50.625"
        },
        {
          "en": "30.375",
          "zh": "30.375"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Riemann sum for ∫₀^9 x dx=9²/2. Result 40.5.",
        "zh": "将和式化为定积分或取反常积分上限：Riemann sum for ∫₀^9 x dx=9²/2. 结果 40.5。"
      }
    },
    {
      "id": "c22-review-q13",
      "question": {
        "en": "Evaluate ∫₀^9 xeˣ dx. (Choose the closest value.)",
        "zh": "计算 ∫₀^9 xeˣ dx。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "48619.2536",
          "zh": "48619.2536"
        },
        {
          "en": "97238.5071",
          "zh": "97238.5071"
        },
        {
          "en": "64825.6714",
          "zh": "64825.6714"
        },
        {
          "en": "81032.0893",
          "zh": "81032.0893"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "By parts, ∫xeˣdx=(x−1)eˣ+C. Evaluate at both limits: 64825.6714.",
        "zh": "分部积分得 (x−1)eˣ+C。代入上下限得 64825.6714。"
      }
    },
    {
      "id": "c22-review-q14",
      "question": {
        "en": "Let Iₙ=∫₀^(π/2) sinⁿx dx. Find 9 I_7. (Choose the closest value.)",
        "zh": "设 Iₙ=∫₀^(π/2) sinⁿx dx，求 9 I_7。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "5.1429",
          "zh": "5.1429"
        },
        {
          "en": "6.1714",
          "zh": "6.1714"
        },
        {
          "en": "3.0857",
          "zh": "3.0857"
        },
        {
          "en": "4.1143",
          "zh": "4.1143"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=7 gives I_7≈0.4571; multiply by 9 to get 4.1143.",
        "zh": "利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_7，再乘 9 得 4.1143。"
      }
    },
    {
      "id": "c22-review-q15",
      "question": {
        "en": "Find lateral surface area formed by revolving y=2x, 0≤x≤9, about the x-axis. (Choose the closest value.)",
        "zh": "将 y=2x（0≤x≤9）绕 x 轴旋转，求侧面积。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1707.03",
          "zh": "1707.03"
        },
        {
          "en": "1422.525",
          "zh": "1422.525"
        },
        {
          "en": "1138.02",
          "zh": "1138.02"
        },
        {
          "en": "853.515",
          "zh": "853.515"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "S=2π∫₀^92x√5 dx=2π√5×9². ≈1138.02.",
        "zh": "使用弧长或曲面积公式：S=2π∫₀^92x√5 dx=2π√5×9².≈1138.02。"
      }
    },
    {
      "id": "c22-review-q16",
      "question": {
        "en": "Find lim n→∞ Σ(k=1 to n) (9/n)·(9k/n)².",
        "zh": "求极限 lim n→∞ Σ(k=1 到 n) (9/n)·(9k/n)²。"
      },
      "options": [
        {
          "en": "243",
          "zh": "243"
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
          "en": "182.25",
          "zh": "182.25"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Riemann sum for ∫₀^9 x² dx=9³/3. Result 243.",
        "zh": "将和式化为定积分或取反常积分上限：Riemann sum for ∫₀^9 x² dx=9³/3. 结果 243。"
      }
    },
    {
      "id": "c22-review-q17",
      "question": {
        "en": "Evaluate ∫₀^9 dx/√(1+x²). (Choose the closest value.)",
        "zh": "计算 ∫₀^9 dx/√(1+x²)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "4.3402",
          "zh": "4.3402"
        },
        {
          "en": "2.1701",
          "zh": "2.1701"
        },
        {
          "en": "2.8934",
          "zh": "2.8934"
        },
        {
          "en": "3.6168",
          "zh": "3.6168"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Use arsinh x=ln(x+√(1+x²)). Evaluate at both limits: 2.8934.",
        "zh": "使用 arsinh x=ln(x+√(1+x²))。代入上下限得 2.8934。"
      }
    },
    {
      "id": "c22-review-q18",
      "question": {
        "en": "Let Iₙ=∫₀^(π/2) sinⁿx dx. Find 9 I_8. (Choose the closest value.)",
        "zh": "设 Iₙ=∫₀^(π/2) sinⁿx dx，求 9 I_8。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "4.832",
          "zh": "4.832"
        },
        {
          "en": "3.8656",
          "zh": "3.8656"
        },
        {
          "en": "2.8992",
          "zh": "2.8992"
        },
        {
          "en": "5.7984",
          "zh": "5.7984"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "I₀=π/2, I₁=1; I_m=(m−1)I_(m−2)/m. Iterating to m=8 gives I_8≈0.4295; multiply by 9 to get 3.8656.",
        "zh": "利用 I₀=π/2，I₁=1 及递推式 I_m=(m−1)I_(m−2)/m，计算 I_8，再乘 9 得 3.8656。"
      }
    },
    {
      "id": "c22-review-q19",
      "question": {
        "en": "Find curved surface area from rotating y=10, 0≤x≤9, about the x-axis. (Choose the closest value.)",
        "zh": "将 y=10（0≤x≤9）绕 x 轴旋转，求侧面积。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "848.23",
          "zh": "848.23"
        },
        {
          "en": "565.4867",
          "zh": "565.4867"
        },
        {
          "en": "424.115",
          "zh": "424.115"
        },
        {
          "en": "706.8583",
          "zh": "706.8583"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "S=2π∫₀^910 dx=2π×10×9. ≈565.4867.",
        "zh": "使用弧长或曲面积公式：S=2π∫₀^910 dx=2π×10×9.≈565.4867。"
      }
    },
    {
      "id": "c22-review-q20",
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
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Integration techniques",
        "zh": "1. 积分技巧"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Evaluate ∫₀^15 x/(1+x²) dx.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>计算 ∫₀^15 x/(1+x²) dx。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Substitute u=1+x²: antiderivative ½ ln(1+x²). Evaluate at both limits: 2.7103.</p><p><b>Answer: 2.7103</b></p>",
        "zh": "<p>令 u=1+x²，原函数为 ½ ln(1+x²)。代入上下限得 2.7103。</p><p><b>答案：2.7103</b></p>"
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
        "en": "3. Arc length and surface areas",
        "zh": "3. 弧长与旋转曲面面积"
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
        "en": "4. Limits of areas",
        "zh": "4. 面积的极限"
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
        "en": "5. Integration techniques",
        "zh": "5. 积分技巧"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Evaluate ∫₀^15 xeˣ dx.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>计算 ∫₀^15 xeˣ dx。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>By parts, ∫xeˣdx=(x−1)eˣ+C. Evaluate at both limits: 45766244.2146.</p><p><b>Answer: 45766244.2146</b></p>",
        "zh": "<p>分部积分得 (x−1)eˣ+C。代入上下限得 45766244.2146。</p><p><b>答案：45766244.2146</b></p>"
      }
    },
    {
      "title": {
        "en": "6. Reduction formulae",
        "zh": "6. 递推积分公式"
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
    }
  ],
  "references": []
};
