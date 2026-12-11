window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c23-review"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c07-review); NOT this FP2 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c07-review）视频，并非本节 FP2 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "End-of-chapter review exercise 23 · Explore 1",
        "zh": "第 23 章章末复习 · 探究 1"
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
    "en": "<h2>End-of-chapter review exercise 23</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving de Moivre’s theorem</li><li>Explain, model and solve problems involving Powers of sine and cosine</li><li>Explain, model and solve problems involving The roots of unity</li><li>Explain, model and solve problems involving Complex summations</li></ul><h3>02 · Core concepts and derivation</h3><h4>23.1 de Moivre’s theorem</h4><p>For integer n, multiplication of complex numbers in polar form adds arguments and multiplies moduli. Repeated multiplication yields de Moivre’s theorem, useful for powers and roots.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\((\\cos\\theta+i\\sin\\theta)^n=\\cos(n\\theta)+i\\sin(n\\theta),\\quad z^n=r^ne^{in\\theta}\\)</div><h4>23.2 Powers of sine and cosine</h4><p>Use z=e^(iθ), so cosθ=(z+z⁻¹)/2 and sinθ=(z−z⁻¹)/(2i). Expand powers by the binomial theorem and pair conjugate terms to obtain multiple-angle expressions.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\cos^3\\theta=\\frac{3\\cos\\theta+\\cos3\\theta}{4},\\quad\\sin^3\\theta=\\frac{3\\sin\\theta-\\sin3\\theta}{4},\\quad\\cos^2\\theta=\\frac{1+\\cos2\\theta}{2}\\)</div><h4>23.3 The roots of unity</h4><p>The n roots of z^n=1 lie at equal angular intervals on the unit circle. For n&gt;1 their sum is zero by the geometric series formula. More generally the roots of z^n=w have modulus |w|^(1/n) and arguments (arg w+2πk)/n.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(z_k=e^{2\\pi ik/n},\\quad k=0,1,\\ldots,n-1,\\quad\\sum_{k=0}^{n-1}z_k=0\\ (n&gt;1)\\)</div><h4>23.4 Complex summations</h4><p>Replace trigonometric sums by the real or imaginary part of a complex geometric series. For ratio q≠1, sum from k=0 to N−1 is (1−q^N)/(1−q). The exceptional ratio q=1 gives N.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\sum_{k=0}^{N-1}e^{ik\\theta}=\\frac{1-e^{iN\\theta}}{1-e^{i\\theta}},\\quad\\sum\\cos(k\\theta)=\\Re S,\\quad\\sum\\sin(k\\theta)=\\Im S\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>z=3(cos(π/3)+i sin(π/3)). Find the modulus of z^2.</p><p>De Moivre: z^2=3^2[cos(2π/3)+i sin(2π/3)]. The requested value is 9.</p><p><b>Answer: 9</b></p><h4>Example 2</h4><p>Express 3 cos^2 θ as a cosine sum. Find the coefficient of cos(2θ).</p><p>Expand 3(e^(iθ)+e^(−iθ))^2/2^2. The two extreme terms combine into 3×2/2^2 cos(2θ). Coefficient 1.5.</p><p><b>Answer: 1.5</b></p><h4>Example 3</h4><p>The 5th roots of unity are indexed by k=0,…,4 counterclockwise from 1. Find the argument in radians (in [0,2π)) of z_1.</p><p>z_k=cos(2πk/5)+i sin(2πk/5). At k=1, the requested value is 1.2566.</p><p><b>Answer: 1.2566</b></p><h4>Example 4</h4><p>For k=0,…,2, evaluate Σ cos(kπ/4).</p><p>Let q=e^(iπ/4). S=(1−q^3)/(1−q)≈1.7071+(1.7071)i. Take the requested component: 1.7071.</p><p><b>Answer: 1.7071</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>Arguments are defined modulo 2π; roots require all branches.</li><li>Pair conjugates carefully; the signs of sine terms differ from cosine terms.</li><li>List exactly n distinct roots for nonzero w, not just the principal root.</li><li>Check the starting index and the q=1 case before dividing.</li></ul><h3>05 · Independent practice</h3><p>Identify domains and assumptions, choose the appropriate mathematical method, and verify the result by substitution or an independent calculation. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>第 23 章章末复习</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：棣莫弗定理</li><li>理解、建模并解决：正弦与余弦的幂</li><li>理解、建模并解决：单位根</li><li>理解、建模并解决：复数求和</li></ul><h3>02 · 核心知识与推导思路</h3><h4>23.1 棣莫弗定理</h4><p>整数次幂中，复数极形式相乘时模相乘、辐角相加；反复相乘得到棣莫弗定理，可用于乘方与开方。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\((\\cos\\theta+i\\sin\\theta)^n=\\cos(n\\theta)+i\\sin(n\\theta),\\quad z^n=r^ne^{in\\theta}\\)</div><h4>23.2 正弦与余弦的幂</h4><p>令 z=e^(iθ)，则 cosθ=(z+z⁻¹)/2，sinθ=(z−z⁻¹)/(2i)。二项展开后合并共轭项，得到多倍角表达式。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\cos^3\\theta=\\frac{3\\cos\\theta+\\cos3\\theta}{4},\\quad\\sin^3\\theta=\\frac{3\\sin\\theta-\\sin3\\theta}{4},\\quad\\cos^2\\theta=\\frac{1+\\cos2\\theta}{2}\\)</div><h4>23.3 单位根</h4><p>z^n=1 的 n 个根均匀分布在单位圆上；n&gt;1 时由等比求和知其和为零。一般 z^n=w 的根模长为 |w|^(1/n)，辐角为 (arg w+2πk)/n。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(z_k=e^{2\\pi ik/n},\\quad k=0,1,\\ldots,n-1,\\quad\\sum_{k=0}^{n-1}z_k=0\\ (n&gt;1)\\)</div><h4>23.4 复数求和</h4><p>把三角求和转化为复数等比级数的实部或虚部。公比 q≠1 时，从 k=0 到 N−1 的和为 (1−q^N)/(1−q)，q=1 时和为 N。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\sum_{k=0}^{N-1}e^{ik\\theta}=\\frac{1-e^{iN\\theta}}{1-e^{i\\theta}},\\quad\\sum\\cos(k\\theta)=\\Re S,\\quad\\sum\\sin(k\\theta)=\\Im S\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>z=3(cos(π/3)+i sin(π/3))，求 z^2 的模。</p><p>由棣莫弗定理，模乘方、辐角乘指数；所求为 9。</p><p><b>答案: 9</b></p><h4>例题 2</h4><p>将 3 cos^2 θ 表示为余弦和，求 cos(2θ) 的系数。</p><p>展开指数形式，首尾项配对得 3×2/2^2 cos(2θ)，系数为 1.5。</p><p><b>答案: 1.5</b></p><h4>例题 3</h4><p>将 5 次单位根从 1 开始逆时针编号 k=0,…,4，求 z_1 的辐角（弧度，[0,2π)）。</p><p>单位根辐角为 2πk/n，代入 k=1 得 1.2566。</p><p><b>答案: 1.2566</b></p><h4>例题 4</h4><p>k=0,…,2，计算 Σ cos(kπ/4)。</p><p>将和写成复数等比级数 S=(1−qᴺ)/(1−q)，取相应实部、虚部或模，得 1.7071。</p><p><b>答案: 1.7071</b></p><h3>04 · 易错点与建模假设</h3><ul><li>辐角相差 2π 等价；开方必须考虑所有分支。</li><li>合并共轭项时注意正弦项和余弦项的符号区别。</li><li>非零 w 的 n 次方根恰有 n 个不同根，不能只给主根。</li><li>除法前检查起始下标和 q=1 的特殊情况。</li></ul><h3>05 · 自主练习</h3><p>明确数学定义域及条件，选择适当方法，通过代入或独立计算检验结果。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c23-review-q01",
      "question": {
        "en": "z=8(cos(π/4)+i sin(π/4)). Find the real part of z^3. (Choose the closest value.)",
        "zh": "z=8(cos(π/4)+i sin(π/4))，求 z^3 的实部。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-362.0387",
          "zh": "-362.0387"
        },
        {
          "en": "-452.5483",
          "zh": "-452.5483"
        },
        {
          "en": "-271.529",
          "zh": "-271.529"
        },
        {
          "en": "-181.0193",
          "zh": "-181.0193"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "De Moivre: z^3=8^3[cos(3π/4)+i sin(3π/4)]. The requested value is -362.0387.",
        "zh": "由棣莫弗定理，模乘方、辐角乘指数；所求为 -362.0387。"
      }
    },
    {
      "id": "c23-review-q02",
      "question": {
        "en": "Express 8 sin³ θ as a sine sum. Find the coefficient of sin(3θ).",
        "zh": "将 8 sin³ θ 表示为正弦和，求 sin(3θ) 的系数。"
      },
      "options": [
        {
          "en": "-2",
          "zh": "-2"
        },
        {
          "en": "-1.5",
          "zh": "-1.5"
        },
        {
          "en": "-2.5",
          "zh": "-2.5"
        },
        {
          "en": "-1",
          "zh": "-1"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "From de Moivre, sin(3θ)=3sinθ−4sin³θ; rearrange to 8sin³θ=(3×8sinθ−8sin3θ)/4. Coefficient -2.",
        "zh": "由棣莫弗定理 sin(3θ)=3sinθ−4sin³θ，移项得系数 −8/4=-2。"
      }
    },
    {
      "id": "c23-review-q03",
      "question": {
        "en": "The 10th roots of unity are indexed by k=0,…,9 counterclockwise from 1. Find the real part of z_2. (Choose the closest value.)",
        "zh": "将 10 次单位根从 1 开始逆时针编号 k=0,…,9，求 z_2 的实部。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.809",
          "zh": "0.809"
        },
        {
          "en": "0.059",
          "zh": "0.059"
        },
        {
          "en": "0.559",
          "zh": "0.559"
        },
        {
          "en": "0.309",
          "zh": "0.309"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "z_k=cos(2πk/10)+i sin(2πk/10). At k=2, the requested value is 0.309.",
        "zh": "单位根辐角为 2πk/n，代入 k=2 得 0.309。"
      }
    },
    {
      "id": "c23-review-q04",
      "question": {
        "en": "For k=0,…,7, evaluate Σ sin(kπ/10). (Choose the closest value.)",
        "zh": "k=0,…,7，计算 Σ sin(kπ/10)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "5.4169",
          "zh": "5.4169"
        },
        {
          "en": "8.1254",
          "zh": "8.1254"
        },
        {
          "en": "6.7712",
          "zh": "6.7712"
        },
        {
          "en": "4.0627",
          "zh": "4.0627"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Let q=e^(iπ/10). S=(1−q^8)/(1−q)≈2.7601+(5.4169)i. Take the requested component: 5.4169.",
        "zh": "将和写成复数等比级数 S=(1−qᴺ)/(1−q)，取相应实部、虚部或模，得 5.4169。"
      }
    },
    {
      "id": "c23-review-q05",
      "question": {
        "en": "z=8(cos(π/5)+i sin(π/5)). Find the imaginary part of z^4. (Choose the closest value.)",
        "zh": "z=8(cos(π/5)+i sin(π/5))，求 z^4 的虚部。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "3009.4605",
          "zh": "3009.4605"
        },
        {
          "en": "1805.6763",
          "zh": "1805.6763"
        },
        {
          "en": "2407.5684",
          "zh": "2407.5684"
        },
        {
          "en": "3611.3526",
          "zh": "3611.3526"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "De Moivre: z^4=8^4[cos(4π/5)+i sin(4π/5)]. The requested value is 2407.5684.",
        "zh": "由棣莫弗定理，模乘方、辐角乘指数；所求为 2407.5684。"
      }
    },
    {
      "id": "c23-review-q06",
      "question": {
        "en": "Express 8 cos^4 θ as a cosine sum. Find the coefficient of cos(4θ).",
        "zh": "将 8 cos^4 θ 表示为余弦和，求 cos(4θ) 的系数。"
      },
      "options": [
        {
          "en": "1.5",
          "zh": "1.5"
        },
        {
          "en": "1",
          "zh": "1"
        },
        {
          "en": "1.25",
          "zh": "1.25"
        },
        {
          "en": "0.75",
          "zh": "0.75"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Expand 8(e^(iθ)+e^(−iθ))^4/2^4. The two extreme terms combine into 8×2/2^4 cos(4θ). Coefficient 1.",
        "zh": "展开指数形式，首尾项配对得 8×2/2^4 cos(4θ)，系数为 1。"
      }
    },
    {
      "id": "c23-review-q07",
      "question": {
        "en": "The 10th roots of unity are indexed by k=0,…,9 counterclockwise from 1. Find the imaginary part of z_3. (Choose the closest value.)",
        "zh": "将 10 次单位根从 1 开始逆时针编号 k=0,…,9，求 z_3 的虚部。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1.4511",
          "zh": "1.4511"
        },
        {
          "en": "0.7011",
          "zh": "0.7011"
        },
        {
          "en": "0.9511",
          "zh": "0.9511"
        },
        {
          "en": "1.2011",
          "zh": "1.2011"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "z_k=cos(2πk/10)+i sin(2πk/10). At k=3, the requested value is 0.9511.",
        "zh": "单位根辐角为 2πk/n，代入 k=3 得 0.9511。"
      }
    },
    {
      "id": "c23-review-q08",
      "question": {
        "en": "For k=0,…,7, evaluate |Σ exp(ikπ/11)|. (Choose the closest value.)",
        "zh": "k=0,…,7，计算 |Σ exp(ikπ/11)|。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "9.5875",
          "zh": "9.5875"
        },
        {
          "en": "4.7938",
          "zh": "4.7938"
        },
        {
          "en": "6.3917",
          "zh": "6.3917"
        },
        {
          "en": "7.9896",
          "zh": "7.9896"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Let q=e^(iπ/11). S=(1−q^8)/(1−q)≈3.4556+(5.377)i. Take the requested component: 6.3917.",
        "zh": "将和写成复数等比级数 S=(1−qᴺ)/(1−q)，取相应实部、虚部或模，得 6.3917。"
      }
    },
    {
      "id": "c23-review-q09",
      "question": {
        "en": "z=9(cos(π/3)+i sin(π/3)). Find the modulus of z^2.",
        "zh": "z=9(cos(π/3)+i sin(π/3))，求 z^2 的模。"
      },
      "options": [
        {
          "en": "81",
          "zh": "81"
        },
        {
          "en": "121.5",
          "zh": "121.5"
        },
        {
          "en": "60.75",
          "zh": "60.75"
        },
        {
          "en": "101.25",
          "zh": "101.25"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "De Moivre: z^2=9^2[cos(2π/3)+i sin(2π/3)]. The requested value is 81.",
        "zh": "由棣莫弗定理，模乘方、辐角乘指数；所求为 81。"
      }
    },
    {
      "id": "c23-review-q10",
      "question": {
        "en": "Express 9 cos^2 θ as a cosine sum. Find the coefficient of cos(2θ).",
        "zh": "将 9 cos^2 θ 表示为余弦和，求 cos(2θ) 的系数。"
      },
      "options": [
        {
          "en": "3.375",
          "zh": "3.375"
        },
        {
          "en": "5.625",
          "zh": "5.625"
        },
        {
          "en": "4.5",
          "zh": "4.5"
        },
        {
          "en": "6.75",
          "zh": "6.75"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Expand 9(e^(iθ)+e^(−iθ))^2/2^2. The two extreme terms combine into 9×2/2^2 cos(2θ). Coefficient 4.5.",
        "zh": "展开指数形式，首尾项配对得 9×2/2^2 cos(2θ)，系数为 4.5。"
      }
    },
    {
      "id": "c23-review-q11",
      "question": {
        "en": "The 11th roots of unity are indexed by k=0,…,10 counterclockwise from 1. Find the argument in radians (in [0,2π)) of z_1. (Choose the closest value.)",
        "zh": "将 11 次单位根从 1 开始逆时针编号 k=0,…,10，求 z_1 的辐角（弧度，[0,2π)）。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1.0712",
          "zh": "1.0712"
        },
        {
          "en": "0.8212",
          "zh": "0.8212"
        },
        {
          "en": "0.5712",
          "zh": "0.5712"
        },
        {
          "en": "0.3212",
          "zh": "0.3212"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "z_k=cos(2πk/11)+i sin(2πk/11). At k=1, the requested value is 0.5712.",
        "zh": "单位根辐角为 2πk/n，代入 k=1 得 0.5712。"
      }
    },
    {
      "id": "c23-review-q12",
      "question": {
        "en": "For k=0,…,8, evaluate Σ cos(kπ/10). (Choose the closest value.)",
        "zh": "k=0,…,8，计算 Σ cos(kπ/10)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "2.4388",
          "zh": "2.4388"
        },
        {
          "en": "1.9511",
          "zh": "1.9511"
        },
        {
          "en": "2.9266",
          "zh": "2.9266"
        },
        {
          "en": "1.4633",
          "zh": "1.4633"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Let q=e^(iπ/10). S=(1−q^9)/(1−q)≈1.9511+(6.0047)i. Take the requested component: 1.9511.",
        "zh": "将和写成复数等比级数 S=(1−qᴺ)/(1−q)，取相应实部、虚部或模，得 1.9511。"
      }
    },
    {
      "id": "c23-review-q13",
      "question": {
        "en": "z=9(cos(π/4)+i sin(π/4)). Find the real part of z^3. (Choose the closest value.)",
        "zh": "z=9(cos(π/4)+i sin(π/4))，求 z^3 的实部。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-386.6106",
          "zh": "-386.6106"
        },
        {
          "en": "-515.4808",
          "zh": "-515.4808"
        },
        {
          "en": "-644.3511",
          "zh": "-644.3511"
        },
        {
          "en": "-257.7404",
          "zh": "-257.7404"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "De Moivre: z^3=9^3[cos(3π/4)+i sin(3π/4)]. The requested value is -515.4808.",
        "zh": "由棣莫弗定理，模乘方、辐角乘指数；所求为 -515.4808。"
      }
    },
    {
      "id": "c23-review-q14",
      "question": {
        "en": "Express 9 sin³ θ as a sine sum. Find the coefficient of sin(3θ).",
        "zh": "将 9 sin³ θ 表示为正弦和，求 sin(3θ) 的系数。"
      },
      "options": [
        {
          "en": "-2.25",
          "zh": "-2.25"
        },
        {
          "en": "-2.8125",
          "zh": "-2.8125"
        },
        {
          "en": "-1.125",
          "zh": "-1.125"
        },
        {
          "en": "-1.6875",
          "zh": "-1.6875"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "From de Moivre, sin(3θ)=3sinθ−4sin³θ; rearrange to 9sin³θ=(3×9sinθ−9sin3θ)/4. Coefficient -2.25.",
        "zh": "由棣莫弗定理 sin(3θ)=3sinθ−4sin³θ，移项得系数 −9/4=-2.25。"
      }
    },
    {
      "id": "c23-review-q15",
      "question": {
        "en": "The 11th roots of unity are indexed by k=0,…,10 counterclockwise from 1. Find the real part of z_2. (Choose the closest value.)",
        "zh": "将 11 次单位根从 1 开始逆时针编号 k=0,…,10，求 z_2 的实部。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.9154",
          "zh": "0.9154"
        },
        {
          "en": "0.1654",
          "zh": "0.1654"
        },
        {
          "en": "0.4154",
          "zh": "0.4154"
        },
        {
          "en": "0.6654",
          "zh": "0.6654"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "z_k=cos(2πk/11)+i sin(2πk/11). At k=2, the requested value is 0.4154.",
        "zh": "单位根辐角为 2πk/n，代入 k=2 得 0.4154。"
      }
    },
    {
      "id": "c23-review-q16",
      "question": {
        "en": "For k=0,…,8, evaluate Σ sin(kπ/11). (Choose the closest value.)",
        "zh": "k=0,…,8，计算 Σ sin(kπ/11)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "6.1328",
          "zh": "6.1328"
        },
        {
          "en": "9.1992",
          "zh": "9.1992"
        },
        {
          "en": "4.5996",
          "zh": "4.5996"
        },
        {
          "en": "7.666",
          "zh": "7.666"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Let q=e^(iπ/11). S=(1−q^9)/(1−q)≈2.8007+(6.1328)i. Take the requested component: 6.1328.",
        "zh": "将和写成复数等比级数 S=(1−qᴺ)/(1−q)，取相应实部、虚部或模，得 6.1328。"
      }
    },
    {
      "id": "c23-review-q17",
      "question": {
        "en": "z=9(cos(π/5)+i sin(π/5)). Find the imaginary part of z^4. (Choose the closest value.)",
        "zh": "z=9(cos(π/5)+i sin(π/5))，求 z^4 的虚部。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "2892.3443",
          "zh": "2892.3443"
        },
        {
          "en": "5784.6886",
          "zh": "5784.6886"
        },
        {
          "en": "3856.459",
          "zh": "3856.459"
        },
        {
          "en": "4820.5738",
          "zh": "4820.5738"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "De Moivre: z^4=9^4[cos(4π/5)+i sin(4π/5)]. The requested value is 3856.459.",
        "zh": "由棣莫弗定理，模乘方、辐角乘指数；所求为 3856.459。"
      }
    },
    {
      "id": "c23-review-q18",
      "question": {
        "en": "Express 9 cos^4 θ as a cosine sum. Find the coefficient of cos(4θ).",
        "zh": "将 9 cos^4 θ 表示为余弦和，求 cos(4θ) 的系数。"
      },
      "options": [
        {
          "en": "1.4062",
          "zh": "1.4062"
        },
        {
          "en": "1.125",
          "zh": "1.125"
        },
        {
          "en": "0.8438",
          "zh": "0.8438"
        },
        {
          "en": "1.6875",
          "zh": "1.6875"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Expand 9(e^(iθ)+e^(−iθ))^4/2^4. The two extreme terms combine into 9×2/2^4 cos(4θ). Coefficient 1.125.",
        "zh": "展开指数形式，首尾项配对得 9×2/2^4 cos(4θ)，系数为 1.125。"
      }
    },
    {
      "id": "c23-review-q19",
      "question": {
        "en": "The 11th roots of unity are indexed by k=0,…,10 counterclockwise from 1. Find the imaginary part of z_3. (Choose the closest value.)",
        "zh": "将 11 次单位根从 1 开始逆时针编号 k=0,…,10，求 z_3 的虚部。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1.4898",
          "zh": "1.4898"
        },
        {
          "en": "0.7398",
          "zh": "0.7398"
        },
        {
          "en": "1.2398",
          "zh": "1.2398"
        },
        {
          "en": "0.9898",
          "zh": "0.9898"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "z_k=cos(2πk/11)+i sin(2πk/11). At k=3, the requested value is 0.9898.",
        "zh": "单位根辐角为 2πk/n，代入 k=3 得 0.9898。"
      }
    },
    {
      "id": "c23-review-q20",
      "question": {
        "en": "For k=0,…,8, evaluate |Σ exp(ikπ/12)|. (Choose the closest value.)",
        "zh": "k=0,…,8，计算 |Σ exp(ikπ/12)|。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "8.8476",
          "zh": "8.8476"
        },
        {
          "en": "10.6172",
          "zh": "10.6172"
        },
        {
          "en": "7.0781",
          "zh": "7.0781"
        },
        {
          "en": "5.3086",
          "zh": "5.3086"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Let q=e^(iπ/12). S=(1−q^9)/(1−q)≈3.5391+(6.1298)i. Take the requested component: 7.0781.",
        "zh": "将和写成复数等比级数 S=(1−qᴺ)/(1−q)，取相应实部、虚部或模，得 7.0781。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. de Moivre’s theorem",
        "zh": "1. 棣莫弗定理"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>z=15(cos(π/3)+i sin(π/3)). Find the modulus of z^2.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>z=15(cos(π/3)+i sin(π/3))，求 z^2 的模。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>De Moivre: z^2=15^2[cos(2π/3)+i sin(2π/3)]. The requested value is 225.</p><p><b>Answer: 225</b></p>",
        "zh": "<p>由棣莫弗定理，模乘方、辐角乘指数；所求为 225。</p><p><b>答案：225</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Powers of sine and cosine",
        "zh": "2. 正弦与余弦的幂"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Express 15 cos^2 θ as a cosine sum. Find the coefficient of cos(2θ).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>将 15 cos^2 θ 表示为余弦和，求 cos(2θ) 的系数。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Expand 15(e^(iθ)+e^(−iθ))^2/2^2. The two extreme terms combine into 15×2/2^2 cos(2θ). Coefficient 7.5.</p><p><b>Answer: 7.5</b></p>",
        "zh": "<p>展开指数形式，首尾项配对得 15×2/2^2 cos(2θ)，系数为 7.5。</p><p><b>答案：7.5</b></p>"
      }
    },
    {
      "title": {
        "en": "3. The roots of unity",
        "zh": "3. 单位根"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>The 17th roots of unity are indexed by k=0,…,16 counterclockwise from 1. Find the argument in radians (in [0,2π)) of z_1.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>将 17 次单位根从 1 开始逆时针编号 k=0,…,16，求 z_1 的辐角（弧度，[0,2π)）。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>z_k=cos(2πk/17)+i sin(2πk/17). At k=1, the requested value is 0.3696.</p><p><b>Answer: 0.3696</b></p>",
        "zh": "<p>单位根辐角为 2πk/n，代入 k=1 得 0.3696。</p><p><b>答案：0.3696</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Complex summations",
        "zh": "4. 复数求和"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For k=0,…,14, evaluate Σ cos(kπ/16).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>k=0,…,14，计算 Σ cos(kπ/16)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Let q=e^(iπ/16). S=(1−q^15)/(1−q)≈1.9808+(9.9581)i. Take the requested component: 1.9808.</p><p><b>Answer: 1.9808</b></p>",
        "zh": "<p>将和写成复数等比级数 S=(1−qᴺ)/(1−q)，取相应实部、虚部或模，得 1.9808。</p><p><b>答案：1.9808</b></p>"
      }
    },
    {
      "title": {
        "en": "5. de Moivre’s theorem",
        "zh": "5. 棣莫弗定理"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>z=15(cos(π/4)+i sin(π/4)). Find the real part of z^3.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>z=15(cos(π/4)+i sin(π/4))，求 z^3 的实部。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>De Moivre: z^3=15^3[cos(3π/4)+i sin(3π/4)]. The requested value is -2386.4854.</p><p><b>Answer: -2386.4854</b></p>",
        "zh": "<p>由棣莫弗定理，模乘方、辐角乘指数；所求为 -2386.4854。</p><p><b>答案：-2386.4854</b></p>"
      }
    },
    {
      "title": {
        "en": "6. Powers of sine and cosine",
        "zh": "6. 正弦与余弦的幂"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Express 15 sin³ θ as a sine sum. Find the coefficient of sin(3θ).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>将 15 sin³ θ 表示为正弦和，求 sin(3θ) 的系数。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>From de Moivre, sin(3θ)=3sinθ−4sin³θ; rearrange to 15sin³θ=(3×15sinθ−15sin3θ)/4. Coefficient -3.75.</p><p><b>Answer: -3.75</b></p>",
        "zh": "<p>由棣莫弗定理 sin(3θ)=3sinθ−4sin³θ，移项得系数 −15/4=-3.75。</p><p><b>答案：-3.75</b></p>"
      }
    }
  ],
  "references": []
};
