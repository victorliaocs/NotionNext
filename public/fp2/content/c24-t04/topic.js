window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c24-t04"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/d81af2bc5001834830736690314/5Td5ugmIdw0A.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c08-t02); NOT this FP2 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c08-t02）视频，并非本节 FP2 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Substitution methods for differential equations · Explore 1",
        "zh": "微分方程的代换法 · 探究 1"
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
        "en": "Substitution methods for differential equations · Explore 2",
        "zh": "微分方程的代换法 · 探究 2"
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
    "en": "<h2>Substitution methods for differential equations</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Substitution methods for differential equations</li></ul><h3>02 · Core concepts and derivation</h3><h4>24.4 Substitution methods for differential equations</h4><p>Choose a substitution to simplify the differential equation: Bernoulli y′+Py=Qy^n becomes linear with v=y^(1−n) (where valid); a homogeneous first-order equation y′=F(y/x) uses y=xv. Transform derivatives and initial conditions consistently.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(v=y^{1-n}:\\ v\\prime+(1-n)Pv=(1-n)Q;\\quad y=xv:\\ y\\prime=v+xv\\prime\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Solve y′=y/x+3, y(1)=4 by substitution. Find y(1.2).</p><p>Set y=xv; v+xv′=v+3, so v=3ln x+4; y=x(4+3ln x). Substitute to get 5.4564.</p><p><b>Answer: 5.4564</b></p><h4>Example 2</h4><p>Solve y′=3y², y(0)=1/4 by substitution. Find y(0.125).</p><p>Set v=1/y: v′=−3; v=4−3x; y=1/(4−3x). Substitute to get 0.2759.</p><p><b>Answer: 0.2759</b></p><h4>Example 3</h4><p>Solve y′+3y=3y², y(0)=1/2 by substitution. Find y(0.2).</p><p>Bernoulli v=1/y gives v′−3v=−3. v=1+e^(3x); y=1/(1+e^(3x)). Substitute to get 0.3543.</p><p><b>Answer: 0.3543</b></p><h4>Example 4</h4><p>Solve y′=y/x+4, y(1)=5 by substitution. Find y(1.3).</p><p>Set y=xv; v+xv′=v+4, so v=4ln x+5; y=x(5+4ln x). Substitute to get 7.8643.</p><p><b>Answer: 7.8643</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>Check domain restrictions and recover any solutions excluded by substitution.</li></ul><h3>05 · Independent practice</h3><p>Identify domains and assumptions, choose the appropriate mathematical method, and verify the result by substitution or an independent calculation. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>微分方程的代换法</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：微分方程的代换法</li></ul><h3>02 · 核心知识与推导思路</h3><h4>24.4 微分方程的代换法</h4><p>选择代换简化微分方程：Bernoulli 方程 y′+Py=Qy^n 在适用区间令 v=y^(1−n) 化为线性方程；一阶齐次型 y′=F(y/x) 令 y=xv。同步转换导数和初始条件。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(v=y^{1-n}:\\ v\\prime+(1-n)Pv=(1-n)Q;\\quad y=xv:\\ y\\prime=v+xv\\prime\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>利用代换法解 y′=y/x+3, y(1)=4，求 y(1.2)。</p><p>令 y=xv，得 v+xv′=v+3，由初值求得 v=3ln x+4，还原 y=x(4+3ln x)。代入得 5.4564。</p><p><b>答案: 5.4564</b></p><h4>例题 2</h4><p>利用代换法解 y′=3y², y(0)=1/4，求 y(0.125)。</p><p>令 v=1/y，得 v′=−3，由初值求得 v=4−3x，还原 y=1/(4−3x)。代入得 0.2759。</p><p><b>答案: 0.2759</b></p><h4>例题 3</h4><p>利用代换法解 y′+3y=3y², y(0)=1/2，求 y(0.2)。</p><p>令 v=1/y，得 v′−3v=−3，由初值得 v=1+e^(3x)，还原 y=1/(1+e^(3x))。代入得 0.3543。</p><p><b>答案: 0.3543</b></p><h4>例题 4</h4><p>利用代换法解 y′=y/x+4, y(1)=5，求 y(1.3)。</p><p>令 y=xv，得 v+xv′=v+4，由初值求得 v=4ln x+5，还原 y=x(5+4ln x)。代入得 7.8643。</p><p><b>答案: 7.8643</b></p><h3>04 · 易错点与建模假设</h3><ul><li>检查定义域限制，并恢复代换排除的解。</li></ul><h3>05 · 自主练习</h3><p>明确数学定义域及条件，选择适当方法，通过代入或独立计算检验结果。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c24-t04-q01",
      "question": {
        "en": "Solve y′=8y², y(0)=1/9 by substitution. Find y(0.106060606061). (Choose the closest value.)",
        "zh": "利用代换法解 y′=8y², y(0)=1/9，求 y(0.106060606061)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.6227",
          "zh": "0.6227"
        },
        {
          "en": "0.1227",
          "zh": "0.1227"
        },
        {
          "en": "0.3727",
          "zh": "0.3727"
        },
        {
          "en": "-0.1273",
          "zh": "-0.1273"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Set v=1/y: v′=−8; v=9−8x; y=1/(9−8x). Substitute to get 0.1227.",
        "zh": "令 v=1/y，得 v′=−8，由初值求得 v=9−8x，还原 y=1/(9−8x)。代入得 0.1227。"
      }
    },
    {
      "id": "c24-t04-q02",
      "question": {
        "en": "Solve y′+8y=8y², y(0)=1/2 by substitution. Find y(0.7). (Choose the closest value.)",
        "zh": "利用代换法解 y′+8y=8y², y(0)=1/2，求 y(0.7)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.2537",
          "zh": "0.2537"
        },
        {
          "en": "0.0037",
          "zh": "0.0037"
        },
        {
          "en": "-0.2463",
          "zh": "-0.2463"
        },
        {
          "en": "0.5037",
          "zh": "0.5037"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Bernoulli v=1/y gives v′−8v=−8. v=1+e^(8x); y=1/(1+e^(8x)). Substitute to get 0.0037.",
        "zh": "令 v=1/y，得 v′−8v=−8，由初值得 v=1+e^(8x)，还原 y=1/(1+e^(8x))。代入得 0.0037。"
      }
    },
    {
      "id": "c24-t04-q03",
      "question": {
        "en": "Solve y′=y/x+9, y(1)=10 by substitution. Find y(1.8). (Choose the closest value.)",
        "zh": "利用代换法解 y′=y/x+9, y(1)=10，求 y(1.8)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "41.2832",
          "zh": "41.2832"
        },
        {
          "en": "20.6416",
          "zh": "20.6416"
        },
        {
          "en": "27.5221",
          "zh": "27.5221"
        },
        {
          "en": "34.4027",
          "zh": "34.4027"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Set y=xv; v+xv′=v+9, so v=9ln x+10; y=x(10+9ln x). Substitute to get 27.5221.",
        "zh": "令 y=xv，得 v+xv′=v+9，由初值求得 v=9ln x+10，还原 y=x(10+9ln x)。代入得 27.5221。"
      }
    },
    {
      "id": "c24-t04-q04",
      "question": {
        "en": "Solve y′=9y², y(0)=1/10 by substitution. Find y(0.0975609756098). (Choose the closest value.)",
        "zh": "利用代换法解 y′=9y², y(0)=1/10，求 y(0.0975609756098)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.1096",
          "zh": "0.1096"
        },
        {
          "en": "-0.1404",
          "zh": "-0.1404"
        },
        {
          "en": "0.6096",
          "zh": "0.6096"
        },
        {
          "en": "0.3596",
          "zh": "0.3596"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Set v=1/y: v′=−9; v=10−9x; y=1/(10−9x). Substitute to get 0.1096.",
        "zh": "令 v=1/y，得 v′=−9，由初值求得 v=10−9x，还原 y=1/(10−9x)。代入得 0.1096。"
      }
    },
    {
      "id": "c24-t04-q05",
      "question": {
        "en": "Solve y′+9y=9y², y(0)=1/2 by substitution. Find y(0.8). (Choose the closest value.)",
        "zh": "利用代换法解 y′+9y=9y², y(0)=1/2，求 y(0.8)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-0.2493",
          "zh": "-0.2493"
        },
        {
          "en": "0.5007",
          "zh": "0.5007"
        },
        {
          "en": "0.2507",
          "zh": "0.2507"
        },
        {
          "en": "0.0007",
          "zh": "0.0007"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Bernoulli v=1/y gives v′−9v=−9. v=1+e^(9x); y=1/(1+e^(9x)). Substitute to get 0.0007.",
        "zh": "令 v=1/y，得 v′−9v=−9，由初值得 v=1+e^(9x)，还原 y=1/(1+e^(9x))。代入得 0.0007。"
      }
    },
    {
      "id": "c24-t04-q06",
      "question": {
        "en": "Solve y′=y/x+10, y(1)=11 by substitution. Find y(1.9). (Choose the closest value.)",
        "zh": "利用代换法解 y′=y/x+10, y(1)=11，求 y(1.9)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "24.8214",
          "zh": "24.8214"
        },
        {
          "en": "33.0952",
          "zh": "33.0952"
        },
        {
          "en": "49.6428",
          "zh": "49.6428"
        },
        {
          "en": "41.369",
          "zh": "41.369"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Set y=xv; v+xv′=v+10, so v=10ln x+11; y=x(11+10ln x). Substitute to get 33.0952.",
        "zh": "令 y=xv，得 v+xv′=v+10，由初值求得 v=10ln x+11，还原 y=x(11+10ln x)。代入得 33.0952。"
      }
    },
    {
      "id": "c24-t04-q07",
      "question": {
        "en": "Solve y′=10y², y(0)=1/11 by substitution. Find y(0.09). (Choose the closest value.)",
        "zh": "利用代换法解 y′=10y², y(0)=1/11，求 y(0.09)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.099",
          "zh": "0.099"
        },
        {
          "en": "0.349",
          "zh": "0.349"
        },
        {
          "en": "-0.151",
          "zh": "-0.151"
        },
        {
          "en": "0.599",
          "zh": "0.599"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Set v=1/y: v′=−10; v=11−10x; y=1/(11−10x). Substitute to get 0.099.",
        "zh": "令 v=1/y，得 v′=−10，由初值求得 v=11−10x，还原 y=1/(11−10x)。代入得 0.099。"
      }
    },
    {
      "id": "c24-t04-q08",
      "question": {
        "en": "Solve y′+10y=10y², y(0)=1/2 by substitution. Find y(0.9). (Choose the closest value.)",
        "zh": "利用代换法解 y′+10y=10y², y(0)=1/2，求 y(0.9)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.2501",
          "zh": "0.2501"
        },
        {
          "en": "0.0001",
          "zh": "0.0001"
        },
        {
          "en": "0.5001",
          "zh": "0.5001"
        },
        {
          "en": "-0.2499",
          "zh": "-0.2499"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Bernoulli v=1/y gives v′−10v=−10. v=1+e^(10x); y=1/(1+e^(10x)). Substitute to get 0.0001.",
        "zh": "令 v=1/y，得 v′−10v=−10，由初值得 v=1+e^(10x)，还原 y=1/(1+e^(10x))。代入得 0.0001。"
      }
    },
    {
      "id": "c24-t04-q09",
      "question": {
        "en": "Solve y′=y/x+11, y(1)=12 by substitution. Find y(2). (Choose the closest value.)",
        "zh": "利用代换法解 y′=y/x+11, y(1)=12，求 y(2)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "29.4369",
          "zh": "29.4369"
        },
        {
          "en": "49.0615",
          "zh": "49.0615"
        },
        {
          "en": "58.8739",
          "zh": "58.8739"
        },
        {
          "en": "39.2492",
          "zh": "39.2492"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Set y=xv; v+xv′=v+11, so v=11ln x+12; y=x(12+11ln x). Substitute to get 39.2492.",
        "zh": "令 y=xv，得 v+xv′=v+11，由初值求得 v=11ln x+12，还原 y=x(12+11ln x)。代入得 39.2492。"
      }
    },
    {
      "id": "c24-t04-q10",
      "question": {
        "en": "Solve y′=11y², y(0)=1/12 by substitution. Find y(0.0833333333333). (Choose the closest value.)",
        "zh": "利用代换法解 y′=11y², y(0)=1/12，求 y(0.0833333333333)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.3402",
          "zh": "0.3402"
        },
        {
          "en": "-0.1598",
          "zh": "-0.1598"
        },
        {
          "en": "0.0902",
          "zh": "0.0902"
        },
        {
          "en": "0.5902",
          "zh": "0.5902"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Set v=1/y: v′=−11; v=12−11x; y=1/(12−11x). Substitute to get 0.0902.",
        "zh": "令 v=1/y，得 v′=−11，由初值求得 v=12−11x，还原 y=1/(12−11x)。代入得 0.0902。"
      }
    },
    {
      "id": "c24-t04-q11",
      "question": {
        "en": "Solve y′+11y=11y², y(0)=1/2 by substitution. Find y(1). (Choose the closest value.)",
        "zh": "利用代换法解 y′+11y=11y², y(0)=1/2，求 y(1)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.5",
          "zh": "0.5"
        },
        {
          "en": "0.25",
          "zh": "0.25"
        },
        {
          "en": "-0.25",
          "zh": "-0.25"
        },
        {
          "en": "0",
          "zh": "0"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Bernoulli v=1/y gives v′−11v=−11. v=1+e^(11x); y=1/(1+e^(11x)). Substitute to get 0.",
        "zh": "令 v=1/y，得 v′−11v=−11，由初值得 v=1+e^(11x)，还原 y=1/(1+e^(11x))。代入得 0。"
      }
    },
    {
      "id": "c24-t04-q12",
      "question": {
        "en": "Solve y′=y/x+12, y(1)=13 by substitution. Find y(2.1). (Choose the closest value.)",
        "zh": "利用代换法解 y′=y/x+12, y(1)=13，求 y(2.1)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "68.9952",
          "zh": "68.9952"
        },
        {
          "en": "34.4976",
          "zh": "34.4976"
        },
        {
          "en": "45.9968",
          "zh": "45.9968"
        },
        {
          "en": "57.496",
          "zh": "57.496"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Set y=xv; v+xv′=v+12, so v=12ln x+13; y=x(13+12ln x). Substitute to get 45.9968.",
        "zh": "令 y=xv，得 v+xv′=v+12，由初值求得 v=12ln x+13，还原 y=x(13+12ln x)。代入得 45.9968。"
      }
    },
    {
      "id": "c24-t04-q13",
      "question": {
        "en": "Solve y′=12y², y(0)=1/13 by substitution. Find y(0.0774647887324). (Choose the closest value.)",
        "zh": "利用代换法解 y′=12y², y(0)=1/13，求 y(0.0774647887324)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.0828",
          "zh": "0.0828"
        },
        {
          "en": "0.5828",
          "zh": "0.5828"
        },
        {
          "en": "-0.1672",
          "zh": "-0.1672"
        },
        {
          "en": "0.3328",
          "zh": "0.3328"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Set v=1/y: v′=−12; v=13−12x; y=1/(13−12x). Substitute to get 0.0828.",
        "zh": "令 v=1/y，得 v′=−12，由初值求得 v=13−12x，还原 y=1/(13−12x)。代入得 0.0828。"
      }
    },
    {
      "id": "c24-t04-q14",
      "question": {
        "en": "Solve y′+12y=12y², y(0)=1/2 by substitution. Find y(1.1). (Choose the closest value.)",
        "zh": "利用代换法解 y′+12y=12y², y(0)=1/2，求 y(1.1)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0",
          "zh": "0"
        },
        {
          "en": "-0.25",
          "zh": "-0.25"
        },
        {
          "en": "0.5",
          "zh": "0.5"
        },
        {
          "en": "0.25",
          "zh": "0.25"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Bernoulli v=1/y gives v′−12v=−12. v=1+e^(12x); y=1/(1+e^(12x)). Substitute to get 0.",
        "zh": "令 v=1/y，得 v′−12v=−12，由初值得 v=1+e^(12x)，还原 y=1/(1+e^(12x))。代入得 0。"
      }
    },
    {
      "id": "c24-t04-q15",
      "question": {
        "en": "Solve y′=y/x+13, y(1)=14 by substitution. Find y(2.2). (Choose the closest value.)",
        "zh": "利用代换法解 y′=y/x+13, y(1)=14，求 y(2.2)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "80.0248",
          "zh": "80.0248"
        },
        {
          "en": "66.6874",
          "zh": "66.6874"
        },
        {
          "en": "40.0124",
          "zh": "40.0124"
        },
        {
          "en": "53.3499",
          "zh": "53.3499"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Set y=xv; v+xv′=v+13, so v=13ln x+14; y=x(14+13ln x). Substitute to get 53.3499.",
        "zh": "令 y=xv，得 v+xv′=v+13，由初值求得 v=13ln x+14，还原 y=x(14+13ln x)。代入得 53.3499。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Substitution methods for differential equations",
        "zh": "1. 微分方程的代换法"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Solve y′=y/x+15, y(1)=16 by substitution. Find y(2.4).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>利用代换法解 y′=y/x+15, y(1)=16，求 y(2.4)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Set y=xv; v+xv′=v+15, so v=15ln x+16; y=x(16+15ln x). Substitute to get 69.9169.</p><p><b>Answer: 69.9169</b></p>",
        "zh": "<p>令 y=xv，得 v+xv′=v+15，由初值求得 v=15ln x+16，还原 y=x(16+15ln x)。代入得 69.9169。</p><p><b>答案：69.9169</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Substitution methods for differential equations",
        "zh": "2. 微分方程的代换法"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Solve y′=15y², y(0)=1/16 by substitution. Find y(0.0636363636364).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>利用代换法解 y′=15y², y(0)=1/16，求 y(0.0636363636364)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Set v=1/y: v′=−15; v=16−15x; y=1/(16−15x). Substitute to get 0.0665.</p><p><b>Answer: 0.0665</b></p>",
        "zh": "<p>令 v=1/y，得 v′=−15，由初值求得 v=16−15x，还原 y=1/(16−15x)。代入得 0.0665。</p><p><b>答案：0.0665</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Substitution methods for differential equations",
        "zh": "3. 微分方程的代换法"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Solve y′+15y=15y², y(0)=1/2 by substitution. Find y(1.4).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>利用代换法解 y′+15y=15y², y(0)=1/2，求 y(1.4)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Bernoulli v=1/y gives v′−15v=−15. v=1+e^(15x); y=1/(1+e^(15x)). Substitute to get 0.</p><p><b>Answer: 0</b></p>",
        "zh": "<p>令 v=1/y，得 v′−15v=−15，由初值得 v=1+e^(15x)，还原 y=1/(1+e^(15x))。代入得 0。</p><p><b>答案：0</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Substitution methods for differential equations",
        "zh": "4. 微分方程的代换法"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Solve y′=y/x+16, y(1)=17 by substitution. Find y(2.5).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>利用代换法解 y′=y/x+16, y(1)=17，求 y(2.5)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Set y=xv; v+xv′=v+16, so v=16ln x+17; y=x(17+16ln x). Substitute to get 79.1516.</p><p><b>Answer: 79.1516</b></p>",
        "zh": "<p>令 y=xv，得 v+xv′=v+16，由初值求得 v=16ln x+17，还原 y=x(17+16ln x)。代入得 79.1516。</p><p><b>答案：79.1516</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Substitution methods for differential equations",
        "zh": "5. 微分方程的代换法"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Solve y′=16y², y(0)=1/17 by substitution. Find y(0.06).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>利用代换法解 y′=16y², y(0)=1/17，求 y(0.06)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Set v=1/y: v′=−16; v=17−16x; y=1/(17−16x). Substitute to get 0.0623.</p><p><b>Answer: 0.0623</b></p>",
        "zh": "<p>令 v=1/y，得 v′=−16，由初值求得 v=17−16x，还原 y=1/(17−16x)。代入得 0.0623。</p><p><b>答案：0.0623</b></p>"
      }
    }
  ],
  "references": []
};
