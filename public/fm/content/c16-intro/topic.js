window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c16-intro"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c04-t01); NOT this FM lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c04-t01）视频，并非本节 FM 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "What is Hooke’s law? · Explore 1",
        "zh": "什么是胡克定律？ · 探究 1"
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
    "en": "<h2>What is Hooke’s law?</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Hooke’s law</li><li>Explain, model and solve problems involving Elastic potential energy</li><li>Explain, model and solve problems involving The work–energy principle</li></ul><h3>02 · Core concepts and derivation</h3><h4>16.1 Hooke’s law</h4><p>Within the elastic limit, the tension in a stretched elastic string is proportional to extension x. For modulus of elasticity λ and natural length l, k=λ/l. A light elastic string becomes slack when its length is below l; an ideal spring can also compress.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(T=\\frac{\\lambda x}{l}=kx\\quad(x\\geq0)\\)</div><h4>16.2 Elastic potential energy</h4><p>Work done stretching a Hookean elastic object from its natural length is the area under its force–extension graph. Integrate kx to obtain elastic potential energy. Between two extensions use the difference of their squared terms.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(E_e=\\int_0^x ks\\,ds=\\frac12kx^2=\\frac{\\lambda x^2}{2l}\\)</div><h4>16.3 The work–energy principle</h4><p>The work–energy principle says net work equals change in kinetic energy. If gravity and ideal elastic forces are included in potential energy, only other forces contribute work to the change in total mechanical energy. Turning points have zero speed, not necessarily zero acceleration.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\Delta K=W_{\\rm net},\\quad \\Delta(K+mgh+\\tfrac12kx^2)=W_{\\rm other}\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>An elastic string of natural length 1 m has stiffness 30 N/m and extension 0.2 m. Find tension.</p><p>T=kx=30×0.2=6.</p><p><b>Answer: 6 N</b></p><h4>Example 2</h4><p>A Hookean spring has stiffness 30 N/m; x=0.2 m. Find elastic energy at x.</p><p>E=½kx²=0.6.</p><p><b>Answer: 0.6 J</b></p><h4>Example 3</h4><p>A 2 kg block attached to an ideal spring (k=30 N/m) on a smooth horizontal surface is released from rest at extension 0.2 m. Find speed at natural length.</p><p>½mv²=½kx²; v=0.7746.</p><p><b>Answer: 0.7746 m/s</b></p><h4>Example 4</h4><p>An elastic string of natural length 1 m has stiffness 30 N/m and extension 0.2 m. Find modulus of elasticity.</p><p>λ=kl=30×1=30.</p><p><b>Answer: 30 N</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>Extension is the current length minus natural length. λ is measured in newtons, whereas k is in N/m.</li><li>Do not use final tension times extension: the force increases from zero.</li><li>Avoid counting elastic or gravitational work twice when potential energy is already included.</li></ul><h3>05 · Independent practice</h3><p>Draw a diagram, state the sign convention and assumptions, use consistent SI units, and check whether your result is physically possible. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>什么是胡克定律？</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：胡克定律</li><li>理解、建模并解决：弹性势能</li><li>理解、建模并解决：功—能原理</li></ul><h3>02 · 核心知识与推导思路</h3><h4>16.1 胡克定律</h4><p>在弹性限度内，拉伸的弹性绳张力与伸长量 x 成正比。弹性模量 λ、原长 l 给出 k=λ/l。弹性绳长度小于原长时松弛；理想弹簧还可受压。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(T=\\frac{\\lambda x}{l}=kx\\quad(x\\geq0)\\)</div><h4>16.2 弹性势能</h4><p>将胡克弹性物体从原长拉伸所做的功是力—伸长图下的面积。积分 kx 得弹性势能；两个伸长量之间用平方项的差。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(E_e=\\int_0^x ks\\,ds=\\frac12kx^2=\\frac{\\lambda x^2}{2l}\\)</div><h4>16.3 功—能原理</h4><p>功—能原理：合力做功等于动能变化。将重力与理想弹性力计入势能后，其他力做功等于机械能变化。转折点速度为零，但加速度未必为零。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\Delta K=W_{\\rm net},\\quad \\Delta(K+mgh+\\tfrac12kx^2)=W_{\\rm other}\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>弹性绳原长 1 m，劲度系数 30 N/m，伸长量 0.2 m。求张力。</p><p>T=kx=6。</p><p><b>答案: 6 N</b></p><h4>例题 2</h4><p>胡克弹簧劲度系数 30 N/m，x=0.2 m。求在 x 处的弹性势能。</p><p>E=½kx²=0.6。</p><p><b>答案: 0.6 J</b></p><h4>例题 3</h4><p>2 kg 物块在光滑水平面上与劲度 30 N/m 的理想弹簧相连，从伸长 0.2 m 处静止释放。求到达原长时的速率。</p><p>机械能守恒 ½mv²=½kx²，v=0.7746。</p><p><b>答案: 0.7746 m/s</b></p><h4>例题 4</h4><p>弹性绳原长 1 m，劲度系数 30 N/m，伸长量 0.2 m。求弹性模量。</p><p>λ=kl=30。</p><p><b>答案: 30 N</b></p><h3>04 · 易错点与建模假设</h3><ul><li>伸长量为现长减原长。λ 单位为 N，k 单位为 N/m。</li><li>不能用末张力直接乘伸长量，因为力从零逐渐增大。</li><li>若已计入弹性势能或重力势能，不要再次把相应的力做功计入。</li></ul><h3>05 · 自主练习</h3><p>画示意图、注明正方向与建模假设、统一国际单位，并检查结果是否符合物理约束。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c16-intro-q01",
      "question": {
        "en": "An elastic string of natural length 1 m has stiffness 70 N/m and extension 0.6 m. Find tension.",
        "zh": "弹性绳原长 1 m，劲度系数 70 N/m，伸长量 0.6 m。求张力。"
      },
      "options": [
        {
          "en": "63 N",
          "zh": "63 N"
        },
        {
          "en": "31.5 N",
          "zh": "31.5 N"
        },
        {
          "en": "42 N",
          "zh": "42 N"
        },
        {
          "en": "52.5 N",
          "zh": "52.5 N"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "T=kx=70×0.6=42.",
        "zh": "T=kx=42。"
      }
    },
    {
      "id": "c16-intro-q02",
      "question": {
        "en": "A Hookean spring has stiffness 70 N/m; x=0.6 m. Find elastic energy at x.",
        "zh": "胡克弹簧劲度系数 70 N/m，x=0.6 m。求在 x 处的弹性势能。"
      },
      "options": [
        {
          "en": "12.6 J",
          "zh": "12.6 J"
        },
        {
          "en": "9.45 J",
          "zh": "9.45 J"
        },
        {
          "en": "15.75 J",
          "zh": "15.75 J"
        },
        {
          "en": "18.9 J",
          "zh": "18.9 J"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "E=½kx²=12.6.",
        "zh": "E=½kx²=12.6。"
      }
    },
    {
      "id": "c16-intro-q03",
      "question": {
        "en": "A 2 kg block attached to an ideal spring (k=70 N/m) on a smooth horizontal surface is released from rest at extension 0.6 m. Find speed at natural length. (Choose the closest value.)",
        "zh": "2 kg 物块在光滑水平面上与劲度 70 N/m 的理想弹簧相连，从伸长 0.6 m 处静止释放。求到达原长时的速率。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "4.4371 m/s",
          "zh": "4.4371 m/s"
        },
        {
          "en": "2.6622 m/s",
          "zh": "2.6622 m/s"
        },
        {
          "en": "3.5496 m/s",
          "zh": "3.5496 m/s"
        },
        {
          "en": "5.3245 m/s",
          "zh": "5.3245 m/s"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "½mv²=½kx²; v=3.5496.",
        "zh": "机械能守恒 ½mv²=½kx²，v=3.5496。"
      }
    },
    {
      "id": "c16-intro-q04",
      "question": {
        "en": "An elastic string of natural length 1 m has stiffness 70 N/m and extension 0.6 m. Find modulus of elasticity.",
        "zh": "弹性绳原长 1 m，劲度系数 70 N/m，伸长量 0.6 m。求弹性模量。"
      },
      "options": [
        {
          "en": "52.5 N",
          "zh": "52.5 N"
        },
        {
          "en": "87.5 N",
          "zh": "87.5 N"
        },
        {
          "en": "105 N",
          "zh": "105 N"
        },
        {
          "en": "70 N",
          "zh": "70 N"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "λ=kl=70×1=70.",
        "zh": "λ=kl=70。"
      }
    },
    {
      "id": "c16-intro-q05",
      "question": {
        "en": "A Hookean spring has stiffness 70 N/m; x=0.6 m. Find elastic energy at 2x.",
        "zh": "胡克弹簧劲度系数 70 N/m，x=0.6 m。求在 2x 处的弹性势能。"
      },
      "options": [
        {
          "en": "37.8 J",
          "zh": "37.8 J"
        },
        {
          "en": "75.6 J",
          "zh": "75.6 J"
        },
        {
          "en": "50.4 J",
          "zh": "50.4 J"
        },
        {
          "en": "63 J",
          "zh": "63 J"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "E(2x)=4E(x)=50.4.",
        "zh": "E(2x)=4E(x)=50.4。"
      }
    },
    {
      "id": "c16-intro-q06",
      "question": {
        "en": "A 2 kg block attached to an ideal spring (k=70 N/m) on a smooth horizontal surface is released from rest at extension 0.6 m. Find kinetic energy at half the original extension.",
        "zh": "2 kg 物块在光滑水平面上与劲度 70 N/m 的理想弹簧相连，从伸长 0.6 m 处静止释放。求伸长量减半时的动能。"
      },
      "options": [
        {
          "en": "11.8125 J",
          "zh": "11.8125 J"
        },
        {
          "en": "7.0875 J",
          "zh": "7.0875 J"
        },
        {
          "en": "14.175 J",
          "zh": "14.175 J"
        },
        {
          "en": "9.45 J",
          "zh": "9.45 J"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "K=E−E/4=9.45.",
        "zh": "K=E−E/4=9.45。"
      }
    },
    {
      "id": "c16-intro-q07",
      "question": {
        "en": "An elastic string of natural length 1 m has stiffness 70 N/m and extension 0.6 m. Find current length.",
        "zh": "弹性绳原长 1 m，劲度系数 70 N/m，伸长量 0.6 m。求现长。"
      },
      "options": [
        {
          "en": "2.4 m",
          "zh": "2.4 m"
        },
        {
          "en": "1.6 m",
          "zh": "1.6 m"
        },
        {
          "en": "1.2 m",
          "zh": "1.2 m"
        },
        {
          "en": "2 m",
          "zh": "2 m"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Length=l+x=1.6.",
        "zh": "现长=l+x=1.6。"
      }
    },
    {
      "id": "c16-intro-q08",
      "question": {
        "en": "A Hookean spring has stiffness 70 N/m; x=0.6 m. Find work to stretch from x to 2x.",
        "zh": "胡克弹簧劲度系数 70 N/m，x=0.6 m。求从 x 拉伸到 2x 的功。"
      },
      "options": [
        {
          "en": "56.7 J",
          "zh": "56.7 J"
        },
        {
          "en": "47.25 J",
          "zh": "47.25 J"
        },
        {
          "en": "28.35 J",
          "zh": "28.35 J"
        },
        {
          "en": "37.8 J",
          "zh": "37.8 J"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "ΔE=½k[(2x)²−x²]=37.8.",
        "zh": "ΔE=½k[(2x)²−x²]=37.8。"
      }
    },
    {
      "id": "c16-intro-q09",
      "question": {
        "en": "A 2 kg block attached to an ideal spring (k=70 N/m) on a smooth horizontal surface is released from rest at extension 0.6 m. Find total mechanical energy.",
        "zh": "2 kg 物块在光滑水平面上与劲度 70 N/m 的理想弹簧相连，从伸长 0.6 m 处静止释放。求总机械能。"
      },
      "options": [
        {
          "en": "18.9 J",
          "zh": "18.9 J"
        },
        {
          "en": "12.6 J",
          "zh": "12.6 J"
        },
        {
          "en": "9.45 J",
          "zh": "9.45 J"
        },
        {
          "en": "15.75 J",
          "zh": "15.75 J"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Initially K=0, E=½kx²=12.6.",
        "zh": "初始动能为零，E=½kx²=12.6。"
      }
    },
    {
      "id": "c16-intro-q10",
      "question": {
        "en": "An elastic string of natural length 1 m has stiffness 70 N/m and extension 0.6 m. Find tension at twice the extension.",
        "zh": "弹性绳原长 1 m，劲度系数 70 N/m，伸长量 0.6 m。求伸长量加倍后的张力。"
      },
      "options": [
        {
          "en": "126 N",
          "zh": "126 N"
        },
        {
          "en": "84 N",
          "zh": "84 N"
        },
        {
          "en": "105 N",
          "zh": "105 N"
        },
        {
          "en": "63 N",
          "zh": "63 N"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "T=2kx=84.",
        "zh": "T=2kx=84。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Hooke’s law",
        "zh": "1. 胡克定律"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>An elastic string of natural length 1 m has stiffness 120 N/m and extension 1.1 m. Find tension.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>弹性绳原长 1 m，劲度系数 120 N/m，伸长量 1.1 m。求张力。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>T=kx=120×1.1=132.</p><p><b>Answer: 132 N</b></p>",
        "zh": "<p>T=kx=132。</p><p><b>答案：132 N</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Elastic potential energy",
        "zh": "2. 弹性势能"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A Hookean spring has stiffness 120 N/m; x=1.1 m. Find elastic energy at x.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>胡克弹簧劲度系数 120 N/m，x=1.1 m。求在 x 处的弹性势能。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>E=½kx²=72.6.</p><p><b>Answer: 72.6 J</b></p>",
        "zh": "<p>E=½kx²=72.6。</p><p><b>答案：72.6 J</b></p>"
      }
    },
    {
      "title": {
        "en": "3. The work–energy principle",
        "zh": "3. 功—能原理"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A 2 kg block attached to an ideal spring (k=120 N/m) on a smooth horizontal surface is released from rest at extension 1.1 m. Find speed at natural length.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>2 kg 物块在光滑水平面上与劲度 120 N/m 的理想弹簧相连，从伸长 1.1 m 处静止释放。求到达原长时的速率。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>½mv²=½kx²; v=8.5206.</p><p><b>Answer: 8.5206 m/s</b></p>",
        "zh": "<p>机械能守恒 ½mv²=½kx²，v=8.5206。</p><p><b>答案：8.5206 m/s</b></p>"
      }
    }
  ],
  "references": []
};
