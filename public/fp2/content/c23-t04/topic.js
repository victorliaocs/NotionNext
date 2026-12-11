window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c23-t04"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c06-t03); NOT this FP2 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c06-t03）视频，并非本节 FP2 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Complex summations · Explore 1",
        "zh": "复数求和 · 探究 1"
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
        "en": "Complex summations · Explore 2",
        "zh": "复数求和 · 探究 2"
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
    "en": "<h2>Complex summations</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Complex summations</li></ul><h3>02 · Core concepts and derivation</h3><h4>23.4 Complex summations</h4><p>Replace trigonometric sums by the real or imaginary part of a complex geometric series. For ratio q≠1, sum from k=0 to N−1 is (1−q^N)/(1−q). The exceptional ratio q=1 gives N.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\sum_{k=0}^{N-1}e^{ik\\theta}=\\frac{1-e^{iN\\theta}}{1-e^{i\\theta}},\\quad\\sum\\cos(k\\theta)=\\Re S,\\quad\\sum\\sin(k\\theta)=\\Im S\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>For k=0,…,2, evaluate Σ cos(kπ/4).</p><p>Let q=e^(iπ/4). S=(1−q^3)/(1−q)≈1.7071+(1.7071)i. Take the requested component: 1.7071.</p><p><b>Answer: 1.7071</b></p><h4>Example 2</h4><p>For k=0,…,2, evaluate Σ sin(kπ/5).</p><p>Let q=e^(iπ/5). S=(1−q^3)/(1−q)≈2.118+(1.5388)i. Take the requested component: 1.5388.</p><p><b>Answer: 1.5388</b></p><h4>Example 3</h4><p>For k=0,…,2, evaluate |Σ exp(ikπ/6)|.</p><p>Let q=e^(iπ/6). S=(1−q^3)/(1−q)≈2.366+(1.366)i. Take the requested component: 2.7321.</p><p><b>Answer: 2.7321</b></p><h4>Example 4</h4><p>For k=0,…,3, evaluate Σ cos(kπ/5).</p><p>Let q=e^(iπ/5). S=(1−q^4)/(1−q)≈1.809+(2.4899)i. Take the requested component: 1.809.</p><p><b>Answer: 1.809</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>Check the starting index and the q=1 case before dividing.</li></ul><h3>05 · Independent practice</h3><p>Identify domains and assumptions, choose the appropriate mathematical method, and verify the result by substitution or an independent calculation. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>复数求和</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：复数求和</li></ul><h3>02 · 核心知识与推导思路</h3><h4>23.4 复数求和</h4><p>把三角求和转化为复数等比级数的实部或虚部。公比 q≠1 时，从 k=0 到 N−1 的和为 (1−q^N)/(1−q)，q=1 时和为 N。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\sum_{k=0}^{N-1}e^{ik\\theta}=\\frac{1-e^{iN\\theta}}{1-e^{i\\theta}},\\quad\\sum\\cos(k\\theta)=\\Re S,\\quad\\sum\\sin(k\\theta)=\\Im S\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>k=0,…,2，计算 Σ cos(kπ/4)。</p><p>将和写成复数等比级数 S=(1−qᴺ)/(1−q)，取相应实部、虚部或模，得 1.7071。</p><p><b>答案: 1.7071</b></p><h4>例题 2</h4><p>k=0,…,2，计算 Σ sin(kπ/5)。</p><p>将和写成复数等比级数 S=(1−qᴺ)/(1−q)，取相应实部、虚部或模，得 1.5388。</p><p><b>答案: 1.5388</b></p><h4>例题 3</h4><p>k=0,…,2，计算 |Σ exp(ikπ/6)|。</p><p>将和写成复数等比级数 S=(1−qᴺ)/(1−q)，取相应实部、虚部或模，得 2.7321。</p><p><b>答案: 2.7321</b></p><h4>例题 4</h4><p>k=0,…,3，计算 Σ cos(kπ/5)。</p><p>将和写成复数等比级数 S=(1−qᴺ)/(1−q)，取相应实部、虚部或模，得 1.809。</p><p><b>答案: 1.809</b></p><h3>04 · 易错点与建模假设</h3><ul><li>除法前检查起始下标和 q=1 的特殊情况。</li></ul><h3>05 · 自主练习</h3><p>明确数学定义域及条件，选择适当方法，通过代入或独立计算检验结果。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c23-t04-q01",
      "question": {
        "en": "For k=0,…,7, evaluate Σ sin(kπ/10). (Choose the closest value.)",
        "zh": "k=0,…,7，计算 Σ sin(kπ/10)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "4.0627",
          "zh": "4.0627"
        },
        {
          "en": "6.7712",
          "zh": "6.7712"
        },
        {
          "en": "5.4169",
          "zh": "5.4169"
        },
        {
          "en": "8.1254",
          "zh": "8.1254"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Let q=e^(iπ/10). S=(1−q^8)/(1−q)≈2.7601+(5.4169)i. Take the requested component: 5.4169.",
        "zh": "将和写成复数等比级数 S=(1−qᴺ)/(1−q)，取相应实部、虚部或模，得 5.4169。"
      }
    },
    {
      "id": "c23-t04-q02",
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
          "en": "7.9896",
          "zh": "7.9896"
        },
        {
          "en": "4.7938",
          "zh": "4.7938"
        },
        {
          "en": "6.3917",
          "zh": "6.3917"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Let q=e^(iπ/11). S=(1−q^8)/(1−q)≈3.4556+(5.377)i. Take the requested component: 6.3917.",
        "zh": "将和写成复数等比级数 S=(1−qᴺ)/(1−q)，取相应实部、虚部或模，得 6.3917。"
      }
    },
    {
      "id": "c23-t04-q03",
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
      "id": "c23-t04-q04",
      "question": {
        "en": "For k=0,…,8, evaluate Σ sin(kπ/11). (Choose the closest value.)",
        "zh": "k=0,…,8，计算 Σ sin(kπ/11)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "7.666",
          "zh": "7.666"
        },
        {
          "en": "6.1328",
          "zh": "6.1328"
        },
        {
          "en": "4.5996",
          "zh": "4.5996"
        },
        {
          "en": "9.1992",
          "zh": "9.1992"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Let q=e^(iπ/11). S=(1−q^9)/(1−q)≈2.8007+(6.1328)i. Take the requested component: 6.1328.",
        "zh": "将和写成复数等比级数 S=(1−qᴺ)/(1−q)，取相应实部、虚部或模，得 6.1328。"
      }
    },
    {
      "id": "c23-t04-q05",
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
          "en": "7.0781",
          "zh": "7.0781"
        },
        {
          "en": "10.6172",
          "zh": "10.6172"
        },
        {
          "en": "5.3086",
          "zh": "5.3086"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Let q=e^(iπ/12). S=(1−q^9)/(1−q)≈3.5391+(6.1298)i. Take the requested component: 7.0781.",
        "zh": "将和写成复数等比级数 S=(1−qᴺ)/(1−q)，取相应实部、虚部或模，得 7.0781。"
      }
    },
    {
      "id": "c23-t04-q06",
      "question": {
        "en": "For k=0,…,9, evaluate Σ cos(kπ/11). (Choose the closest value.)",
        "zh": "k=0,…,9，计算 Σ cos(kπ/11)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "2.9392",
          "zh": "2.9392"
        },
        {
          "en": "1.9595",
          "zh": "1.9595"
        },
        {
          "en": "1.4696",
          "zh": "1.4696"
        },
        {
          "en": "2.4494",
          "zh": "2.4494"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Let q=e^(iπ/11). S=(1−q^10)/(1−q)≈1.9595+(6.6734)i. Take the requested component: 1.9595.",
        "zh": "将和写成复数等比级数 S=(1−qᴺ)/(1−q)，取相应实部、虚部或模，得 1.9595。"
      }
    },
    {
      "id": "c23-t04-q07",
      "question": {
        "en": "For k=0,…,9, evaluate Σ sin(kπ/12). (Choose the closest value.)",
        "zh": "k=0,…,9，计算 Σ sin(kπ/12)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "10.2554",
          "zh": "10.2554"
        },
        {
          "en": "8.5462",
          "zh": "8.5462"
        },
        {
          "en": "5.1277",
          "zh": "5.1277"
        },
        {
          "en": "6.8369",
          "zh": "6.8369"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Let q=e^(iπ/12). S=(1−q^10)/(1−q)≈2.832+(6.8369)i. Take the requested component: 6.8369.",
        "zh": "将和写成复数等比级数 S=(1−qᴺ)/(1−q)，取相应实部、虚部或模，得 6.8369。"
      }
    },
    {
      "id": "c23-t04-q08",
      "question": {
        "en": "For k=0,…,9, evaluate |Σ exp(ikπ/13)|. (Choose the closest value.)",
        "zh": "k=0,…,9，计算 |Σ exp(ikπ/13)|。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "7.7571",
          "zh": "7.7571"
        },
        {
          "en": "9.6964",
          "zh": "9.6964"
        },
        {
          "en": "5.8178",
          "zh": "5.8178"
        },
        {
          "en": "11.6357",
          "zh": "11.6357"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Let q=e^(iπ/13). S=(1−q^10)/(1−q)≈3.6049+(6.8686)i. Take the requested component: 7.7571.",
        "zh": "将和写成复数等比级数 S=(1−qᴺ)/(1−q)，取相应实部、虚部或模，得 7.7571。"
      }
    },
    {
      "id": "c23-t04-q09",
      "question": {
        "en": "For k=0,…,10, evaluate Σ cos(kπ/12). (Choose the closest value.)",
        "zh": "k=0,…,10，计算 Σ cos(kπ/12)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1.9659",
          "zh": "1.9659"
        },
        {
          "en": "2.9489",
          "zh": "2.9489"
        },
        {
          "en": "1.4744",
          "zh": "1.4744"
        },
        {
          "en": "2.4574",
          "zh": "2.4574"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Let q=e^(iπ/12). S=(1−q^11)/(1−q)≈1.9659+(7.3369)i. Take the requested component: 1.9659.",
        "zh": "将和写成复数等比级数 S=(1−qᴺ)/(1−q)，取相应实部、虚部或模，得 1.9659。"
      }
    },
    {
      "id": "c23-t04-q10",
      "question": {
        "en": "For k=0,…,10, evaluate Σ sin(kπ/13). (Choose the closest value.)",
        "zh": "k=0,…,10，计算 Σ sin(kπ/13)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "5.6488",
          "zh": "5.6488"
        },
        {
          "en": "9.4146",
          "zh": "9.4146"
        },
        {
          "en": "11.2976",
          "zh": "11.2976"
        },
        {
          "en": "7.5317",
          "zh": "7.5317"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Let q=e^(iπ/13). S=(1−q^11)/(1−q)≈2.8564+(7.5317)i. Take the requested component: 7.5317.",
        "zh": "将和写成复数等比级数 S=(1−qᴺ)/(1−q)，取相应实部、虚部或模，得 7.5317。"
      }
    },
    {
      "id": "c23-t04-q11",
      "question": {
        "en": "For k=0,…,10, evaluate |Σ exp(ikπ/14)|. (Choose the closest value.)",
        "zh": "k=0,…,10，计算 |Σ exp(ikπ/14)|。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "6.3227",
          "zh": "6.3227"
        },
        {
          "en": "8.4302",
          "zh": "8.4302"
        },
        {
          "en": "10.5378",
          "zh": "10.5378"
        },
        {
          "en": "12.6453",
          "zh": "12.6453"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Let q=e^(iπ/14). S=(1−q^11)/(1−q)≈3.6577+(7.5954)i. Take the requested component: 8.4302.",
        "zh": "将和写成复数等比级数 S=(1−qᴺ)/(1−q)，取相应实部、虚部或模，得 8.4302。"
      }
    },
    {
      "id": "c23-t04-q12",
      "question": {
        "en": "For k=0,…,11, evaluate Σ cos(kπ/13). (Choose the closest value.)",
        "zh": "k=0,…,11，计算 Σ cos(kπ/13)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1.4782",
          "zh": "1.4782"
        },
        {
          "en": "2.9564",
          "zh": "2.9564"
        },
        {
          "en": "1.9709",
          "zh": "1.9709"
        },
        {
          "en": "2.4637",
          "zh": "2.4637"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Let q=e^(iπ/13). S=(1−q^12)/(1−q)≈1.9709+(7.9964)i. Take the requested component: 1.9709.",
        "zh": "将和写成复数等比级数 S=(1−qᴺ)/(1−q)，取相应实部、虚部或模，得 1.9709。"
      }
    },
    {
      "id": "c23-t04-q13",
      "question": {
        "en": "For k=0,…,11, evaluate Σ sin(kπ/14). (Choose the closest value.)",
        "zh": "k=0,…,11，计算 Σ sin(kπ/14)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "6.1641",
          "zh": "6.1641"
        },
        {
          "en": "8.2188",
          "zh": "8.2188"
        },
        {
          "en": "10.2736",
          "zh": "10.2736"
        },
        {
          "en": "12.3283",
          "zh": "12.3283"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Let q=e^(iπ/14). S=(1−q^12)/(1−q)≈2.8759+(8.2188)i. Take the requested component: 8.2188.",
        "zh": "将和写成复数等比级数 S=(1−qᴺ)/(1−q)，取相应实部、虚部或模，得 8.2188。"
      }
    },
    {
      "id": "c23-t04-q14",
      "question": {
        "en": "For k=0,…,11, evaluate |Σ exp(ikπ/15)|. (Choose the closest value.)",
        "zh": "k=0,…,11，计算 |Σ exp(ikπ/15)|。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "9.0985",
          "zh": "9.0985"
        },
        {
          "en": "6.8239",
          "zh": "6.8239"
        },
        {
          "en": "11.3732",
          "zh": "11.3732"
        },
        {
          "en": "13.6478",
          "zh": "13.6478"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Let q=e^(iπ/15). S=(1−q^12)/(1−q)≈3.7007+(8.3119)i. Take the requested component: 9.0985.",
        "zh": "将和写成复数等比级数 S=(1−qᴺ)/(1−q)，取相应实部、虚部或模，得 9.0985。"
      }
    },
    {
      "id": "c23-t04-q15",
      "question": {
        "en": "For k=0,…,12, evaluate Σ cos(kπ/14). (Choose the closest value.)",
        "zh": "k=0,…,12，计算 Σ cos(kπ/14)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1.4812",
          "zh": "1.4812"
        },
        {
          "en": "2.9624",
          "zh": "2.9624"
        },
        {
          "en": "1.9749",
          "zh": "1.9749"
        },
        {
          "en": "2.4687",
          "zh": "2.4687"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Let q=e^(iπ/14). S=(1−q^13)/(1−q)≈1.9749+(8.6527)i. Take the requested component: 1.9749.",
        "zh": "将和写成复数等比级数 S=(1−qᴺ)/(1−q)，取相应实部、虚部或模，得 1.9749。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Complex summations",
        "zh": "1. 复数求和"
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
        "en": "2. Complex summations",
        "zh": "2. 复数求和"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For k=0,…,14, evaluate Σ sin(kπ/17).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>k=0,…,14，计算 Σ sin(kπ/17)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Let q=e^(iπ/17). S=(1−q^15)/(1−q)≈2.9154+(10.2467)i. Take the requested component: 10.2467.</p><p><b>Answer: 10.2467</b></p>",
        "zh": "<p>将和写成复数等比级数 S=(1−qᴺ)/(1−q)，取相应实部、虚部或模，得 10.2467。</p><p><b>答案：10.2467</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Complex summations",
        "zh": "3. 复数求和"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For k=0,…,14, evaluate |Σ exp(ikπ/18)|.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>k=0,…,14，计算 |Σ exp(ikπ/18)|。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Let q=e^(iπ/18). S=(1−q^15)/(1−q)≈3.7905+(10.4144)i. Take the requested component: 11.0828.</p><p><b>Answer: 11.0828</b></p>",
        "zh": "<p>将和写成复数等比级数 S=(1−qᴺ)/(1−q)，取相应实部、虚部或模，得 11.0828。</p><p><b>答案：11.0828</b></p>"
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
        "en": "<p>For k=0,…,15, evaluate Σ cos(kπ/17).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>k=0,…,15，计算 Σ cos(kπ/17)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Let q=e^(iπ/17). S=(1−q^16)/(1−q)≈1.983+(10.608)i. Take the requested component: 1.983.</p><p><b>Answer: 1.983</b></p>",
        "zh": "<p>将和写成复数等比级数 S=(1−qᴺ)/(1−q)，取相应实部、虚部或模，得 1.983。</p><p><b>答案：1.983</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Complex summations",
        "zh": "5. 复数求和"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For k=0,…,15, evaluate Σ sin(kπ/18).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>k=0,…,15，计算 Σ sin(kπ/18)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Let q=e^(iπ/18). S=(1−q^16)/(1−q)≈2.9245+(10.9144)i. Take the requested component: 10.9144.</p><p><b>Answer: 10.9144</b></p>",
        "zh": "<p>将和写成复数等比级数 S=(1−qᴺ)/(1−q)，取相应实部、虚部或模，得 10.9144。</p><p><b>答案：10.9144</b></p>"
      }
    }
  ],
  "references": []
};
