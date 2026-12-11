window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c19-review"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c01-t05); NOT this FP2 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c01-t05）视频，并非本节 FP2 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "End-of-chapter review exercise 19 · Explore 1",
        "zh": "第 19 章章末复习 · 探究 1"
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
    "en": "<h2>End-of-chapter review exercise 19</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Exponential forms of hyperbolic functions</li><li>Explain, model and solve problems involving Hyperbolic identities</li><li>Explain, model and solve problems involving Inverse hyperbolic functions</li><li>Explain, model and solve problems involving Logarithmic form for inverse hyperbolic functions</li></ul><h3>02 · Core concepts and derivation</h3><h4>19.1 Exponential forms of hyperbolic functions</h4><p>Define sinh and cosh by combining e^x and e^(−x). Adding gives e^x and subtracting gives e^(−x). Sinh is odd, cosh even; tanh is their ratio with range (−1,1).</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\sinh x=\\frac{e^x-e^{-x}}2,\\quad\\cosh x=\\frac{e^x+e^{-x}}2,\\quad\\tanh x=\\frac{\\sinh x}{\\cosh x}\\)</div><h4>19.2 Hyperbolic identities</h4><p>Subtract the squares of the exponential definitions to obtain cosh²x−sinh²x=1. Multiply the exponential expressions at two arguments to derive addition formulae. Set both arguments equal for double-angle identities.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\cosh^2x-\\sinh^2x=1,\\quad\\sinh(2x)=2\\sinh x\\cosh x,\\quad\\cosh(2x)=2\\cosh^2x-1\\)</div><h4>19.3 Inverse hyperbolic functions</h4><p>Sinh is strictly increasing on R. Cosh is one-to-one only after restricting x≥0 for its principal inverse. Tanh is strictly increasing from −1 to 1. Inverse graphs are reflections across y=x.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\operatorname{arsinh}:\\mathbb R\\to\\mathbb R,\\quad\\operatorname{arcosh}:[1,\\infty)\\to[0,\\infty),\\quad\\operatorname{artanh}:(-1,1)\\to\\mathbb R\\)</div><h4>19.4 Logarithmic form for inverse hyperbolic functions</h4><p>Set t=e^y&gt;0 in x=sinh y or x=cosh y, solve the quadratic in t, then take logarithms. For tanh, solve for e^(2y). Select the positive t and principal branch.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\operatorname{arsinh}x=\\ln(x+\\sqrt{x^2+1}),\\quad\\operatorname{arcosh}x=\\ln(x+\\sqrt{x^2-1}),\\quad\\operatorname{artanh}x=\\tfrac12\\ln\\frac{1+x}{1-x}\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Given x=ln 3, find sinh x.</p><p>eˣ=3, e⁻ˣ=1/3. Thus sinh x=(3−1/3)/2=1.3333.</p><p><b>Answer: 1.3333</b></p><h4>Example 2</h4><p>Given sinh x=3, find cosh x.</p><p>cosh²x−sinh²x=1; cosh x&gt;0. Use double-angle identities: cosh x=√(1+3²)=3.1623.</p><p><b>Answer: 3.1623</b></p><h4>Example 3</h4><p>Find arsinh(sinh(0.25)).</p><p>The forward function is one-to-one. The inverse returns 0.25.</p><p><b>Answer: 0.25</b></p><h4>Example 4</h4><p>Evaluate arsinh(3) using logarithms.</p><p>Use the principal logarithmic form: ln(3+√(3²+1))≈1.8184.</p><p><b>Answer: 1.8184</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>Cosh is never below 1; tanh never equals ±1 at finite x.</li><li>The hyperbolic subtraction identity has a minus sign, unlike circular trig.</li><li>An inverse function is not a reciprocal; arcosh uses the nonnegative branch.</li><li>Respect x≥1 for arcosh and |x|&lt;1 for artanh.</li></ul><h3>05 · Independent practice</h3><p>Identify domains and assumptions, choose the appropriate mathematical method, and verify the result by substitution or an independent calculation. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>第 19 章章末复习</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：双曲函数的指数形式</li><li>理解、建模并解决：双曲恒等式</li><li>理解、建模并解决：反双曲函数</li><li>理解、建模并解决：反双曲函数的对数形式</li></ul><h3>02 · 核心知识与推导思路</h3><h4>19.1 双曲函数的指数形式</h4><p>由指数函数的和与差定义 sinh、cosh；相加得 e^x，相减得 e^(−x)。sinh 为奇函数，cosh 为偶函数；tanh 为二者之比，值域 (−1,1)。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\sinh x=\\frac{e^x-e^{-x}}2,\\quad\\cosh x=\\frac{e^x+e^{-x}}2,\\quad\\tanh x=\\frac{\\sinh x}{\\cosh x}\\)</div><h4>19.2 双曲恒等式</h4><p>指数定义平方相减得到 cosh²x−sinh²x=1。将两个自变量的指数表达式相乘可推导和角公式；令两角相等得倍角公式。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\cosh^2x-\\sinh^2x=1,\\quad\\sinh(2x)=2\\sinh x\\cosh x,\\quad\\cosh(2x)=2\\cosh^2x-1\\)</div><h4>19.3 反双曲函数</h4><p>sinh 在实数上严格递增；cosh 取主反函数时限制 x≥0；tanh 严格递增，值域 (−1,1)。反函数图像关于 y=x 对称。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\operatorname{arsinh}:\\mathbb R\\to\\mathbb R,\\quad\\operatorname{arcosh}:[1,\\infty)\\to[0,\\infty),\\quad\\operatorname{artanh}:(-1,1)\\to\\mathbb R\\)</div><h4>19.4 反双曲函数的对数形式</h4><p>设 t=e^y&gt;0，将 x=sinh y 或 x=cosh y 化为 t 的二次方程，再取对数；tanh 则解出 e^(2y)。注意正根与主支。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\operatorname{arsinh}x=\\ln(x+\\sqrt{x^2+1}),\\quad\\operatorname{arcosh}x=\\ln(x+\\sqrt{x^2-1}),\\quad\\operatorname{artanh}x=\\tfrac12\\ln\\frac{1+x}{1-x}\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>已知 x=ln 3，求 sinh x。</p><p>由指数定义，sinh x=(3−1/3)/2=1.3333。</p><p><b>答案: 1.3333</b></p><h4>例题 2</h4><p>已知 sinh x=3，求 cosh x。</p><p>由平方恒等式取 cosh 的正根，再用倍角公式，cosh x=√(1+3²)=3.1623。</p><p><b>答案: 3.1623</b></p><h4>例题 3</h4><p>求 arsinh(sinh(0.25))。</p><p>原函数为一一对应，反函数还原为 0.25。</p><p><b>答案: 0.25</b></p><h4>例题 4</h4><p>利用对数形式计算 arsinh(3)。</p><p>使用主支对数公式：ln(3+√(3²+1))≈1.8184。</p><p><b>答案: 1.8184</b></p><h3>04 · 易错点与建模假设</h3><ul><li>cosh 不小于 1，有限 x 时 tanh 不等于 ±1。</li><li>双曲平方恒等式为差，不同于三角函数平方和。</li><li>反函数不是倒数；arcosh 采用非负主支。</li><li>arcosh 要求 x≥1，artanh 要求 |x|&lt;1。</li></ul><h3>05 · 自主练习</h3><p>明确数学定义域及条件，选择适当方法，通过代入或独立计算检验结果。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c19-review-q01",
      "question": {
        "en": "Given x=ln 8, find cosh x.",
        "zh": "已知 x=ln 8，求 cosh x。"
      },
      "options": [
        {
          "en": "3.0469",
          "zh": "3.0469"
        },
        {
          "en": "4.0625",
          "zh": "4.0625"
        },
        {
          "en": "6.0938",
          "zh": "6.0938"
        },
        {
          "en": "5.0781",
          "zh": "5.0781"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "eˣ=8, e⁻ˣ=1/8. Thus cosh x=(8+1/8)/2=4.0625.",
        "zh": "由指数定义，cosh x=(8+1/8)/2=4.0625。"
      }
    },
    {
      "id": "c19-review-q02",
      "question": {
        "en": "Given sinh x=8, find sinh(2x). (Choose the closest value.)",
        "zh": "已知 sinh x=8，求 sinh(2x)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "96.7471",
          "zh": "96.7471"
        },
        {
          "en": "193.4942",
          "zh": "193.4942"
        },
        {
          "en": "161.2452",
          "zh": "161.2452"
        },
        {
          "en": "128.9961",
          "zh": "128.9961"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "cosh²x−sinh²x=1; cosh x>0. Use double-angle identities: sinh(2x)=2×8×√(1+8²)=128.9961.",
        "zh": "由平方恒等式取 cosh 的正根，再用倍角公式，sinh(2x)=2×8×√(1+8²)=128.9961。"
      }
    },
    {
      "id": "c19-review-q03",
      "question": {
        "en": "Find arcosh(cosh(-1.5)).",
        "zh": "求 arcosh(cosh(-1.5))。"
      },
      "options": [
        {
          "en": "1.125",
          "zh": "1.125"
        },
        {
          "en": "2.25",
          "zh": "2.25"
        },
        {
          "en": "1.5",
          "zh": "1.5"
        },
        {
          "en": "1.875",
          "zh": "1.875"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Cosh is even and arcosh returns the nonnegative principal value 1.5.",
        "zh": "cosh 为偶函数，arcosh 返回非负主值 1.5。"
      }
    },
    {
      "id": "c19-review-q04",
      "question": {
        "en": "Evaluate arcosh(8) using logarithms. (Choose the closest value.)",
        "zh": "利用对数形式计算 arcosh(8)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "2.0765",
          "zh": "2.0765"
        },
        {
          "en": "3.4608",
          "zh": "3.4608"
        },
        {
          "en": "4.153",
          "zh": "4.153"
        },
        {
          "en": "2.7687",
          "zh": "2.7687"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Use the principal logarithmic form: ln(8+√(8²−1))≈2.7687.",
        "zh": "使用主支对数公式：ln(8+√(8²−1))≈2.7687。"
      }
    },
    {
      "id": "c19-review-q05",
      "question": {
        "en": "Given x=ln 8, find tanh x. (Choose the closest value.)",
        "zh": "已知 x=ln 8，求 tanh x。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1.4692",
          "zh": "1.4692"
        },
        {
          "en": "0.9692",
          "zh": "0.9692"
        },
        {
          "en": "0.7192",
          "zh": "0.7192"
        },
        {
          "en": "1.2192",
          "zh": "1.2192"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "eˣ=8, e⁻ˣ=1/8. Thus tanh x=(8²−1)/(8²+1)=0.9692.",
        "zh": "由指数定义，tanh x=(8²−1)/(8²+1)=0.9692。"
      }
    },
    {
      "id": "c19-review-q06",
      "question": {
        "en": "Given sinh x=8, find cosh(2x).",
        "zh": "已知 sinh x=8，求 cosh(2x)。"
      },
      "options": [
        {
          "en": "96.75",
          "zh": "96.75"
        },
        {
          "en": "161.25",
          "zh": "161.25"
        },
        {
          "en": "193.5",
          "zh": "193.5"
        },
        {
          "en": "129",
          "zh": "129"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "cosh²x−sinh²x=1; cosh x>0. Use double-angle identities: cosh(2x)=1+2×8²=129.",
        "zh": "由平方恒等式取 cosh 的正根，再用倍角公式，cosh(2x)=1+2×8²=129。"
      }
    },
    {
      "id": "c19-review-q07",
      "question": {
        "en": "Find artanh(tanh(1.5)).",
        "zh": "求 artanh(tanh(1.5))。"
      },
      "options": [
        {
          "en": "2.25",
          "zh": "2.25"
        },
        {
          "en": "1.875",
          "zh": "1.875"
        },
        {
          "en": "1.5",
          "zh": "1.5"
        },
        {
          "en": "1.125",
          "zh": "1.125"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The forward function is one-to-one. The inverse returns 1.5.",
        "zh": "原函数为一一对应，反函数还原为 1.5。"
      }
    },
    {
      "id": "c19-review-q08",
      "question": {
        "en": "Evaluate artanh(0.411764705882) using logarithms. (Choose the closest value.)",
        "zh": "利用对数形式计算 artanh(0.411764705882)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.6877",
          "zh": "0.6877"
        },
        {
          "en": "0.1877",
          "zh": "0.1877"
        },
        {
          "en": "0.9377",
          "zh": "0.9377"
        },
        {
          "en": "0.4377",
          "zh": "0.4377"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Use the principal logarithmic form: ½ ln((1+0.411764705882)/(1−0.411764705882))≈0.4377.",
        "zh": "使用主支对数公式：½ ln((1+0.411764705882)/(1−0.411764705882))≈0.4377。"
      }
    },
    {
      "id": "c19-review-q09",
      "question": {
        "en": "Given x=ln 9, find sinh x. (Choose the closest value.)",
        "zh": "已知 x=ln 9，求 sinh x。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "4.4444",
          "zh": "4.4444"
        },
        {
          "en": "6.6667",
          "zh": "6.6667"
        },
        {
          "en": "3.3333",
          "zh": "3.3333"
        },
        {
          "en": "5.5556",
          "zh": "5.5556"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "eˣ=9, e⁻ˣ=1/9. Thus sinh x=(9−1/9)/2=4.4444.",
        "zh": "由指数定义，sinh x=(9−1/9)/2=4.4444。"
      }
    },
    {
      "id": "c19-review-q10",
      "question": {
        "en": "Given sinh x=9, find cosh x. (Choose the closest value.)",
        "zh": "已知 sinh x=9，求 cosh x。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "6.7915",
          "zh": "6.7915"
        },
        {
          "en": "11.3192",
          "zh": "11.3192"
        },
        {
          "en": "9.0554",
          "zh": "9.0554"
        },
        {
          "en": "13.5831",
          "zh": "13.5831"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "cosh²x−sinh²x=1; cosh x>0. Use double-angle identities: cosh x=√(1+9²)=9.0554.",
        "zh": "由平方恒等式取 cosh 的正根，再用倍角公式，cosh x=√(1+9²)=9.0554。"
      }
    },
    {
      "id": "c19-review-q11",
      "question": {
        "en": "Find arsinh(sinh(1.75)).",
        "zh": "求 arsinh(sinh(1.75))。"
      },
      "options": [
        {
          "en": "1.3125",
          "zh": "1.3125"
        },
        {
          "en": "2.1875",
          "zh": "2.1875"
        },
        {
          "en": "1.75",
          "zh": "1.75"
        },
        {
          "en": "2.625",
          "zh": "2.625"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The forward function is one-to-one. The inverse returns 1.75.",
        "zh": "原函数为一一对应，反函数还原为 1.75。"
      }
    },
    {
      "id": "c19-review-q12",
      "question": {
        "en": "Evaluate arsinh(9) using logarithms. (Choose the closest value.)",
        "zh": "利用对数形式计算 arsinh(9)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "2.1701",
          "zh": "2.1701"
        },
        {
          "en": "4.3402",
          "zh": "4.3402"
        },
        {
          "en": "3.6168",
          "zh": "3.6168"
        },
        {
          "en": "2.8934",
          "zh": "2.8934"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Use the principal logarithmic form: ln(9+√(9²+1))≈2.8934.",
        "zh": "使用主支对数公式：ln(9+√(9²+1))≈2.8934。"
      }
    },
    {
      "id": "c19-review-q13",
      "question": {
        "en": "Given x=ln 9, find cosh x. (Choose the closest value.)",
        "zh": "已知 x=ln 9，求 cosh x。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "6.8333",
          "zh": "6.8333"
        },
        {
          "en": "5.6944",
          "zh": "5.6944"
        },
        {
          "en": "4.5556",
          "zh": "4.5556"
        },
        {
          "en": "3.4167",
          "zh": "3.4167"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "eˣ=9, e⁻ˣ=1/9. Thus cosh x=(9+1/9)/2=4.5556.",
        "zh": "由指数定义，cosh x=(9+1/9)/2=4.5556。"
      }
    },
    {
      "id": "c19-review-q14",
      "question": {
        "en": "Given sinh x=9, find sinh(2x). (Choose the closest value.)",
        "zh": "已知 sinh x=9，求 sinh(2x)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "203.7462",
          "zh": "203.7462"
        },
        {
          "en": "162.9969",
          "zh": "162.9969"
        },
        {
          "en": "122.2477",
          "zh": "122.2477"
        },
        {
          "en": "244.4954",
          "zh": "244.4954"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "cosh²x−sinh²x=1; cosh x>0. Use double-angle identities: sinh(2x)=2×9×√(1+9²)=162.9969.",
        "zh": "由平方恒等式取 cosh 的正根，再用倍角公式，sinh(2x)=2×9×√(1+9²)=162.9969。"
      }
    },
    {
      "id": "c19-review-q15",
      "question": {
        "en": "Find arcosh(cosh(-1.75)).",
        "zh": "求 arcosh(cosh(-1.75))。"
      },
      "options": [
        {
          "en": "2.625",
          "zh": "2.625"
        },
        {
          "en": "1.3125",
          "zh": "1.3125"
        },
        {
          "en": "1.75",
          "zh": "1.75"
        },
        {
          "en": "2.1875",
          "zh": "2.1875"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Cosh is even and arcosh returns the nonnegative principal value 1.75.",
        "zh": "cosh 为偶函数，arcosh 返回非负主值 1.75。"
      }
    },
    {
      "id": "c19-review-q16",
      "question": {
        "en": "Evaluate arcosh(9) using logarithms. (Choose the closest value.)",
        "zh": "利用对数形式计算 arcosh(9)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "4.3309",
          "zh": "4.3309"
        },
        {
          "en": "2.1655",
          "zh": "2.1655"
        },
        {
          "en": "2.8873",
          "zh": "2.8873"
        },
        {
          "en": "3.6091",
          "zh": "3.6091"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Use the principal logarithmic form: ln(9+√(9²−1))≈2.8873.",
        "zh": "使用主支对数公式：ln(9+√(9²−1))≈2.8873。"
      }
    },
    {
      "id": "c19-review-q17",
      "question": {
        "en": "Given x=ln 9, find tanh x. (Choose the closest value.)",
        "zh": "已知 x=ln 9，求 tanh x。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.9756",
          "zh": "0.9756"
        },
        {
          "en": "1.4756",
          "zh": "1.4756"
        },
        {
          "en": "1.2256",
          "zh": "1.2256"
        },
        {
          "en": "0.7256",
          "zh": "0.7256"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "eˣ=9, e⁻ˣ=1/9. Thus tanh x=(9²−1)/(9²+1)=0.9756.",
        "zh": "由指数定义，tanh x=(9²−1)/(9²+1)=0.9756。"
      }
    },
    {
      "id": "c19-review-q18",
      "question": {
        "en": "Given sinh x=9, find cosh(2x).",
        "zh": "已知 sinh x=9，求 cosh(2x)。"
      },
      "options": [
        {
          "en": "244.5",
          "zh": "244.5"
        },
        {
          "en": "122.25",
          "zh": "122.25"
        },
        {
          "en": "163",
          "zh": "163"
        },
        {
          "en": "203.75",
          "zh": "203.75"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "cosh²x−sinh²x=1; cosh x>0. Use double-angle identities: cosh(2x)=1+2×9²=163.",
        "zh": "由平方恒等式取 cosh 的正根，再用倍角公式，cosh(2x)=1+2×9²=163。"
      }
    },
    {
      "id": "c19-review-q19",
      "question": {
        "en": "Find artanh(tanh(1.75)).",
        "zh": "求 artanh(tanh(1.75))。"
      },
      "options": [
        {
          "en": "1.75",
          "zh": "1.75"
        },
        {
          "en": "2.1875",
          "zh": "2.1875"
        },
        {
          "en": "2.625",
          "zh": "2.625"
        },
        {
          "en": "1.3125",
          "zh": "1.3125"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "The forward function is one-to-one. The inverse returns 1.75.",
        "zh": "原函数为一一对应，反函数还原为 1.75。"
      }
    },
    {
      "id": "c19-review-q20",
      "question": {
        "en": "Evaluate artanh(0.444444444444) using logarithms. (Choose the closest value.)",
        "zh": "利用对数形式计算 artanh(0.444444444444)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.4778",
          "zh": "0.4778"
        },
        {
          "en": "0.2278",
          "zh": "0.2278"
        },
        {
          "en": "0.7278",
          "zh": "0.7278"
        },
        {
          "en": "0.9778",
          "zh": "0.9778"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Use the principal logarithmic form: ½ ln((1+0.444444444444)/(1−0.444444444444))≈0.4778.",
        "zh": "使用主支对数公式：½ ln((1+0.444444444444)/(1−0.444444444444))≈0.4778。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Exponential forms of hyperbolic functions",
        "zh": "1. 双曲函数的指数形式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Given x=ln 15, find sinh x.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>已知 x=ln 15，求 sinh x。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>eˣ=15, e⁻ˣ=1/15. Thus sinh x=(15−1/15)/2=7.4667.</p><p><b>Answer: 7.4667</b></p>",
        "zh": "<p>由指数定义，sinh x=(15−1/15)/2=7.4667。</p><p><b>答案：7.4667</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Hyperbolic identities",
        "zh": "2. 双曲恒等式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Given sinh x=15, find cosh x.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>已知 sinh x=15，求 cosh x。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>cosh²x−sinh²x=1; cosh x&gt;0. Use double-angle identities: cosh x=√(1+15²)=15.0333.</p><p><b>Answer: 15.0333</b></p>",
        "zh": "<p>由平方恒等式取 cosh 的正根，再用倍角公式，cosh x=√(1+15²)=15.0333。</p><p><b>答案：15.0333</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Inverse hyperbolic functions",
        "zh": "3. 反双曲函数"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find arsinh(sinh(3.25)).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>求 arsinh(sinh(3.25))。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>The forward function is one-to-one. The inverse returns 3.25.</p><p><b>Answer: 3.25</b></p>",
        "zh": "<p>原函数为一一对应，反函数还原为 3.25。</p><p><b>答案：3.25</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Logarithmic form for inverse hyperbolic functions",
        "zh": "4. 反双曲函数的对数形式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Evaluate arsinh(15) using logarithms.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>利用对数形式计算 arsinh(15)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Use the principal logarithmic form: ln(15+√(15²+1))≈3.4023.</p><p><b>Answer: 3.4023</b></p>",
        "zh": "<p>使用主支对数公式：ln(15+√(15²+1))≈3.4023。</p><p><b>答案：3.4023</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Exponential forms of hyperbolic functions",
        "zh": "5. 双曲函数的指数形式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Given x=ln 15, find cosh x.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>已知 x=ln 15，求 cosh x。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>eˣ=15, e⁻ˣ=1/15. Thus cosh x=(15+1/15)/2=7.5333.</p><p><b>Answer: 7.5333</b></p>",
        "zh": "<p>由指数定义，cosh x=(15+1/15)/2=7.5333。</p><p><b>答案：7.5333</b></p>"
      }
    },
    {
      "title": {
        "en": "6. Hyperbolic identities",
        "zh": "6. 双曲恒等式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Given sinh x=15, find sinh(2x).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>已知 sinh x=15，求 sinh(2x)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>cosh²x−sinh²x=1; cosh x&gt;0. Use double-angle identities: sinh(2x)=2×15×√(1+15²)=450.9989.</p><p><b>Answer: 450.9989</b></p>",
        "zh": "<p>由平方恒等式取 cosh 的正根，再用倍角公式，sinh(2x)=2×15×√(1+15²)=450.9989。</p><p><b>答案：450.9989</b></p>"
      }
    }
  ],
  "references": []
};
