window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c24-review"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c08-t03); NOT this FP2 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c08-t03）视频，并非本节 FP2 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "End-of-chapter review exercise 24 · Explore 1",
        "zh": "第 24 章章末复习 · 探究 1"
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
    "en": "<h2>End-of-chapter review exercise 24</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving First order differential equations</li><li>Explain, model and solve problems involving Second order differential equations: The homogeneous case</li><li>Explain, model and solve problems involving Second order differential equations: The inhomogeneous case</li><li>Explain, model and solve problems involving Substitution methods for differential equations</li></ul><h3>02 · Core concepts and derivation</h3><h4>24.1 First order differential equations</h4><p>Separate variables if y′=g(x)h(y), retaining constant solutions lost by division. For linear y′+P(x)y=Q(x), multiply by integrating factor μ=e^(∫P dx) so the left side becomes (μy)′. Apply initial conditions after integration.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\mu=e^{\\int P(x)\\,dx},\\quad y=\\mu^{-1}\\left(\\int\\mu Q\\,dx+C\\right)\\)</div><h4>24.2 Second order differential equations: The homogeneous case</h4><p>For ay″+by′+cy=0 with constant coefficients, solve ar²+br+c=0. Distinct real roots give exponentials; a repeated root gives (C+Dx)e^(rx); complex roots α±iβ give e^(αx)(C cosβx+D sinβx).</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(ar^2+br+c=0,\\quad y_h=C_1e^{r_1x}+C_2e^{r_2x}\\ (r_1\\ne r_2\\in\\mathbb R)\\)</div><h4>24.3 Second order differential equations: The inhomogeneous case</h4><p>Solve the complementary homogeneous equation, then find one particular solution by matching coefficients or another suitable method. Add them. If the trial term duplicates a complementary term, multiply by x enough times to remove overlap.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(ay\\prime\\prime+by\\prime+cy=f(x),\\quad y=y_h+y_p\\)</div><h4>24.4 Substitution methods for differential equations</h4><p>Choose a substitution to simplify the differential equation: Bernoulli y′+Py=Qy^n becomes linear with v=y^(1−n) (where valid); a homogeneous first-order equation y′=F(y/x) uses y=xv. Transform derivatives and initial conditions consistently.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(v=y^{1-n}:\\ v\\prime+(1-n)Pv=(1-n)Q;\\quad y=xv:\\ y\\prime=v+xv\\prime\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Solve y′=−3y, y(0)=4; find y(0.2).</p><p>Separate: ln|y|=−3x+C. y=4e^(−3x). Substitute x: 2.1952.</p><p><b>Answer: 2.1952</b></p><h4>Example 2</h4><p>Solve y″+(7)y′+12y=0, y(0)=2, y′(0)=−7. Find y(0.2).</p><p>Roots −3,−4; initial conditions give y=e^(−3x)+e^(−4x). Substitute: 0.9981.</p><p><b>Answer: 0.9981</b></p><h4>Example 3</h4><p>For y″+9y=36, use yₚ=C. Find C.</p><p>Substitute yₚ=C: 9C=36, so C=4.</p><p><b>Answer: 4</b></p><h4>Example 4</h4><p>Solve y′=y/x+3, y(1)=4 by substitution. Find y(1.2).</p><p>Set y=xv; v+xv′=v+3, so v=3ln x+4; y=x(4+3ln x). Substitute to get 5.4564.</p><p><b>Answer: 5.4564</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>Do not lose equilibrium solutions by dividing by a factor that may vanish.</li><li>Two independent constants are needed; repeated roots require an extra x factor.</li><li>A particular solution alone does not satisfy arbitrary initial conditions.</li><li>Check domain restrictions and recover any solutions excluded by substitution.</li></ul><h3>05 · Independent practice</h3><p>Identify domains and assumptions, choose the appropriate mathematical method, and verify the result by substitution or an independent calculation. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>第 24 章章末复习</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：一阶微分方程</li><li>理解、建模并解决：二阶齐次微分方程</li><li>理解、建模并解决：二阶非齐次微分方程</li><li>理解、建模并解决：微分方程的代换法</li></ul><h3>02 · 核心知识与推导思路</h3><h4>24.1 一阶微分方程</h4><p>若 y′=g(x)h(y)，可分离变量，并保留因除法丢失的常值解。线性方程 y′+P(x)y=Q(x) 乘积分因子 μ=e^(∫P dx)，左侧成为 (μy)′；积分后使用初始条件。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\mu=e^{\\int P(x)\\,dx},\\quad y=\\mu^{-1}\\left(\\int\\mu Q\\,dx+C\\right)\\)</div><h4>24.2 二阶齐次微分方程</h4><p>常系数二阶齐次方程 ay″+by′+cy=0 对应特征方程 ar²+br+c=0。不同实根给指数解；重根给 (C+Dx)e^(rx)；共轭复根给 e^(αx)(C cosβx+D sinβx)。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(ar^2+br+c=0,\\quad y_h=C_1e^{r_1x}+C_2e^{r_2x}\\ (r_1\\ne r_2\\in\\mathbb R)\\)</div><h4>24.3 二阶非齐次微分方程</h4><p>先求对应齐次方程的互补解，再通过待定系数等方法求一个特解，两者相加。试探项与互补解重叠时，乘足够次 x 消除重复。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(ay\\prime\\prime+by\\prime+cy=f(x),\\quad y=y_h+y_p\\)</div><h4>24.4 微分方程的代换法</h4><p>选择代换简化微分方程：Bernoulli 方程 y′+Py=Qy^n 在适用区间令 v=y^(1−n) 化为线性方程；一阶齐次型 y′=F(y/x) 令 y=xv。同步转换导数和初始条件。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(v=y^{1-n}:\\ v\\prime+(1-n)Pv=(1-n)Q;\\quad y=xv:\\ y\\prime=v+xv\\prime\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>解 y′=−3y, y(0)=4，求 y(0.2)。</p><p>分离变量得 ln|y|=−3x+C，代入初值后 y=4e^(−3x)。代入得 2.1952。</p><p><b>答案: 2.1952</b></p><h4>例题 2</h4><p>解 y″+(7)y′+12y=0, y(0)=2, y′(0)=−7，求 y(0.2)。</p><p>特征根 −3、−4，由初值解得 y=e^(−3x)+e^(−4x)。代入得 0.9981。</p><p><b>答案: 0.9981</b></p><h4>例题 3</h4><p>对 y″+9y=36，取特解形式 yₚ=C，求 C。</p><p>将试探特解代入方程，比较系数得 C=4。</p><p><b>答案: 4</b></p><h4>例题 4</h4><p>利用代换法解 y′=y/x+3, y(1)=4，求 y(1.2)。</p><p>令 y=xv，得 v+xv′=v+3，由初值求得 v=3ln x+4，还原 y=x(4+3ln x)。代入得 5.4564。</p><p><b>答案: 5.4564</b></p><h3>04 · 易错点与建模假设</h3><ul><li>除以可能为零的因子时勿遗漏平衡解。</li><li>通解需两个独立常数；重根必须额外乘 x。</li><li>仅特解通常不能满足任意初始条件。</li><li>检查定义域限制，并恢复代换排除的解。</li></ul><h3>05 · 自主练习</h3><p>明确数学定义域及条件，选择适当方法，通过代入或独立计算检验结果。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c24-review-q01",
      "question": {
        "en": "Solve y′=8x, y(0)=9; find y(0.7).",
        "zh": "解 y′=8x, y(0)=9，求 y(0.7)。"
      },
      "options": [
        {
          "en": "13.7",
          "zh": "13.7"
        },
        {
          "en": "8.22",
          "zh": "8.22"
        },
        {
          "en": "10.96",
          "zh": "10.96"
        },
        {
          "en": "16.44",
          "zh": "16.44"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Integrate: y=8x²/2+9. Substitute x: 10.96.",
        "zh": "直接积分得 y=8x²/2+9。代入得 10.96。"
      }
    },
    {
      "id": "c24-review-q02",
      "question": {
        "en": "Solve y″+16y′+64y=0, y(0)=1, y′(0)=-7. Find y(0.7). (Choose the closest value.)",
        "zh": "解 y″+16y′+64y=0, y(0)=1, y′(0)=-7，求 y(0.7)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-0.2437",
          "zh": "-0.2437"
        },
        {
          "en": "0.0063",
          "zh": "0.0063"
        },
        {
          "en": "0.2563",
          "zh": "0.2563"
        },
        {
          "en": "0.5063",
          "zh": "0.5063"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Double root −8. y=(C+Dx)e^(−8x), C=D=1. Substitute: 0.0063.",
        "zh": "二重根 −8，由初值确定 y=(1+x)e^(−8x)。代入得 0.0063。"
      }
    },
    {
      "id": "c24-review-q03",
      "question": {
        "en": "For y″+64y=576x, use yₚ=Cx. Find C.",
        "zh": "对 y″+64y=576x，取特解形式 yₚ=Cx，求 C。"
      },
      "options": [
        {
          "en": "9",
          "zh": "9"
        },
        {
          "en": "13.5",
          "zh": "13.5"
        },
        {
          "en": "11.25",
          "zh": "11.25"
        },
        {
          "en": "6.75",
          "zh": "6.75"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Substitute yₚ=Cx: 64Cx=576x, so C=9.",
        "zh": "将试探特解代入方程，比较系数得 C=9。"
      }
    },
    {
      "id": "c24-review-q04",
      "question": {
        "en": "Solve y′=8y², y(0)=1/9 by substitution. Find y(0.106060606061). (Choose the closest value.)",
        "zh": "利用代换法解 y′=8y², y(0)=1/9，求 y(0.106060606061)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-0.1273",
          "zh": "-0.1273"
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
          "en": "0.6227",
          "zh": "0.6227"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Set v=1/y: v′=−8; v=9−8x; y=1/(9−8x). Substitute to get 0.1227.",
        "zh": "令 v=1/y，得 v′=−8，由初值求得 v=9−8x，还原 y=1/(9−8x)。代入得 0.1227。"
      }
    },
    {
      "id": "c24-review-q05",
      "question": {
        "en": "Solve y′+8y=8, y(0)=9; find y(0.7). (Choose the closest value.)",
        "zh": "解 y′+8y=8, y(0)=9，求 y(0.7)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1.287",
          "zh": "1.287"
        },
        {
          "en": "1.5444",
          "zh": "1.5444"
        },
        {
          "en": "0.7722",
          "zh": "0.7722"
        },
        {
          "en": "1.0296",
          "zh": "1.0296"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Integrating factor e^(8x): y=1+(9−1)e^(−8x). Substitute x: 1.0296.",
        "zh": "积分因子 e^(8x)，得 y=1+(9−1)e^(−8x)。代入得 1.0296。"
      }
    },
    {
      "id": "c24-review-q06",
      "question": {
        "en": "Solve y″+64y=0, y(0)=1, y′(0)=0. Find y(0.7). (Choose the closest value.)",
        "zh": "解 y″+64y=0, y(0)=1, y′(0)=0，求 y(0.7)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.5256",
          "zh": "0.5256"
        },
        {
          "en": "1.0256",
          "zh": "1.0256"
        },
        {
          "en": "1.2756",
          "zh": "1.2756"
        },
        {
          "en": "0.7756",
          "zh": "0.7756"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Roots ±8i; y=cos(8x) by the initial conditions. Substitute: 0.7756.",
        "zh": "特征根 ±8i，由初值确定 y=cos(8x)。代入得 0.7756。"
      }
    },
    {
      "id": "c24-review-q07",
      "question": {
        "en": "For y″−64y=144e^(8x), use yₚ=Cxe^(8x). Find C.",
        "zh": "对 y″−64y=144e^(8x)，取特解形式 yₚ=Cxe^(8x)，求 C。"
      },
      "options": [
        {
          "en": "6.75",
          "zh": "6.75"
        },
        {
          "en": "13.5",
          "zh": "13.5"
        },
        {
          "en": "11.25",
          "zh": "11.25"
        },
        {
          "en": "9",
          "zh": "9"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Resonant trial: yₚ″−64yₚ=2×8Ce^(8x), so C=9.",
        "zh": "将试探特解代入方程，比较系数得 C=9。"
      }
    },
    {
      "id": "c24-review-q08",
      "question": {
        "en": "Solve y′+8y=8y², y(0)=1/2 by substitution. Find y(0.7). (Choose the closest value.)",
        "zh": "利用代换法解 y′+8y=8y², y(0)=1/2，求 y(0.7)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.5037",
          "zh": "0.5037"
        },
        {
          "en": "0.0037",
          "zh": "0.0037"
        },
        {
          "en": "0.2537",
          "zh": "0.2537"
        },
        {
          "en": "-0.2463",
          "zh": "-0.2463"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Bernoulli v=1/y gives v′−8v=−8. v=1+e^(8x); y=1/(1+e^(8x)). Substitute to get 0.0037.",
        "zh": "令 v=1/y，得 v′−8v=−8，由初值得 v=1+e^(8x)，还原 y=1/(1+e^(8x))。代入得 0.0037。"
      }
    },
    {
      "id": "c24-review-q09",
      "question": {
        "en": "Solve y′=−9y, y(0)=10; find y(0.8). (Choose the closest value.)",
        "zh": "解 y′=−9y, y(0)=10，求 y(0.8)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.5075",
          "zh": "0.5075"
        },
        {
          "en": "0.2575",
          "zh": "0.2575"
        },
        {
          "en": "0.0075",
          "zh": "0.0075"
        },
        {
          "en": "-0.2425",
          "zh": "-0.2425"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Separate: ln|y|=−9x+C. y=10e^(−9x). Substitute x: 0.0075.",
        "zh": "分离变量得 ln|y|=−9x+C，代入初值后 y=10e^(−9x)。代入得 0.0075。"
      }
    },
    {
      "id": "c24-review-q10",
      "question": {
        "en": "Solve y″+(19)y′+90y=0, y(0)=2, y′(0)=−19. Find y(0.8). (Choose the closest value.)",
        "zh": "解 y″+(19)y′+90y=0, y(0)=2, y′(0)=−19，求 y(0.8)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "-0.2489",
          "zh": "-0.2489"
        },
        {
          "en": "0.0011",
          "zh": "0.0011"
        },
        {
          "en": "0.2511",
          "zh": "0.2511"
        },
        {
          "en": "0.5011",
          "zh": "0.5011"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Roots −9,−10; initial conditions give y=e^(−9x)+e^(−10x). Substitute: 0.0011.",
        "zh": "特征根 −9、−10，由初值解得 y=e^(−9x)+e^(−10x)。代入得 0.0011。"
      }
    },
    {
      "id": "c24-review-q11",
      "question": {
        "en": "For y″+81y=810, use yₚ=C. Find C.",
        "zh": "对 y″+81y=810，取特解形式 yₚ=C，求 C。"
      },
      "options": [
        {
          "en": "10",
          "zh": "10"
        },
        {
          "en": "7.5",
          "zh": "7.5"
        },
        {
          "en": "12.5",
          "zh": "12.5"
        },
        {
          "en": "15",
          "zh": "15"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Substitute yₚ=C: 81C=810, so C=10.",
        "zh": "将试探特解代入方程，比较系数得 C=10。"
      }
    },
    {
      "id": "c24-review-q12",
      "question": {
        "en": "Solve y′=y/x+9, y(1)=10 by substitution. Find y(1.8). (Choose the closest value.)",
        "zh": "利用代换法解 y′=y/x+9, y(1)=10，求 y(1.8)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "20.6416",
          "zh": "20.6416"
        },
        {
          "en": "41.2832",
          "zh": "41.2832"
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
      "id": "c24-review-q13",
      "question": {
        "en": "Solve y′=9x, y(0)=10; find y(0.8).",
        "zh": "解 y′=9x, y(0)=10，求 y(0.8)。"
      },
      "options": [
        {
          "en": "16.1",
          "zh": "16.1"
        },
        {
          "en": "12.88",
          "zh": "12.88"
        },
        {
          "en": "9.66",
          "zh": "9.66"
        },
        {
          "en": "19.32",
          "zh": "19.32"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Integrate: y=9x²/2+10. Substitute x: 12.88.",
        "zh": "直接积分得 y=9x²/2+10。代入得 12.88。"
      }
    },
    {
      "id": "c24-review-q14",
      "question": {
        "en": "Solve y″+18y′+81y=0, y(0)=1, y′(0)=-8. Find y(0.8). (Choose the closest value.)",
        "zh": "解 y″+18y′+81y=0, y(0)=1, y′(0)=-8，求 y(0.8)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.5013",
          "zh": "0.5013"
        },
        {
          "en": "0.0013",
          "zh": "0.0013"
        },
        {
          "en": "0.2513",
          "zh": "0.2513"
        },
        {
          "en": "-0.2487",
          "zh": "-0.2487"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Double root −9. y=(C+Dx)e^(−9x), C=D=1. Substitute: 0.0013.",
        "zh": "二重根 −9，由初值确定 y=(1+x)e^(−9x)。代入得 0.0013。"
      }
    },
    {
      "id": "c24-review-q15",
      "question": {
        "en": "For y″+81y=810x, use yₚ=Cx. Find C.",
        "zh": "对 y″+81y=810x，取特解形式 yₚ=Cx，求 C。"
      },
      "options": [
        {
          "en": "10",
          "zh": "10"
        },
        {
          "en": "7.5",
          "zh": "7.5"
        },
        {
          "en": "12.5",
          "zh": "12.5"
        },
        {
          "en": "15",
          "zh": "15"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Substitute yₚ=Cx: 81Cx=810x, so C=10.",
        "zh": "将试探特解代入方程，比较系数得 C=10。"
      }
    },
    {
      "id": "c24-review-q16",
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
          "en": "0.6096",
          "zh": "0.6096"
        },
        {
          "en": "-0.1404",
          "zh": "-0.1404"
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
      "id": "c24-review-q17",
      "question": {
        "en": "Solve y′+9y=9, y(0)=10; find y(0.8). (Choose the closest value.)",
        "zh": "解 y′+9y=9, y(0)=10，求 y(0.8)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1.2584",
          "zh": "1.2584"
        },
        {
          "en": "1.0067",
          "zh": "1.0067"
        },
        {
          "en": "0.755",
          "zh": "0.755"
        },
        {
          "en": "1.5101",
          "zh": "1.5101"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Integrating factor e^(9x): y=1+(10−1)e^(−9x). Substitute x: 1.0067.",
        "zh": "积分因子 e^(9x)，得 y=1+(10−1)e^(−9x)。代入得 1.0067。"
      }
    },
    {
      "id": "c24-review-q18",
      "question": {
        "en": "Solve y″+81y=0, y(0)=1, y′(0)=0. Find y(0.8). (Choose the closest value.)",
        "zh": "解 y″+81y=0, y(0)=1, y′(0)=0，求 y(0.8)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.6084",
          "zh": "0.6084"
        },
        {
          "en": "0.8584",
          "zh": "0.8584"
        },
        {
          "en": "1.1084",
          "zh": "1.1084"
        },
        {
          "en": "0.3584",
          "zh": "0.3584"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Roots ±9i; y=cos(9x) by the initial conditions. Substitute: 0.6084.",
        "zh": "特征根 ±9i，由初值确定 y=cos(9x)。代入得 0.6084。"
      }
    },
    {
      "id": "c24-review-q19",
      "question": {
        "en": "For y″−81y=180e^(9x), use yₚ=Cxe^(9x). Find C.",
        "zh": "对 y″−81y=180e^(9x)，取特解形式 yₚ=Cxe^(9x)，求 C。"
      },
      "options": [
        {
          "en": "10",
          "zh": "10"
        },
        {
          "en": "7.5",
          "zh": "7.5"
        },
        {
          "en": "15",
          "zh": "15"
        },
        {
          "en": "12.5",
          "zh": "12.5"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Resonant trial: yₚ″−81yₚ=2×9Ce^(9x), so C=10.",
        "zh": "将试探特解代入方程，比较系数得 C=10。"
      }
    },
    {
      "id": "c24-review-q20",
      "question": {
        "en": "Solve y′+9y=9y², y(0)=1/2 by substitution. Find y(0.8). (Choose the closest value.)",
        "zh": "利用代换法解 y′+9y=9y², y(0)=1/2，求 y(0.8)。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.0007",
          "zh": "0.0007"
        },
        {
          "en": "0.2507",
          "zh": "0.2507"
        },
        {
          "en": "-0.2493",
          "zh": "-0.2493"
        },
        {
          "en": "0.5007",
          "zh": "0.5007"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Bernoulli v=1/y gives v′−9v=−9. v=1+e^(9x); y=1/(1+e^(9x)). Substitute to get 0.0007.",
        "zh": "令 v=1/y，得 v′−9v=−9，由初值得 v=1+e^(9x)，还原 y=1/(1+e^(9x))。代入得 0.0007。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. First order differential equations",
        "zh": "1. 一阶微分方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Solve y′=−15y, y(0)=16; find y(1.4).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>解 y′=−15y, y(0)=16，求 y(1.4)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Separate: ln|y|=−15x+C. y=16e^(−15x). Substitute x: 0.</p><p><b>Answer: 0</b></p>",
        "zh": "<p>分离变量得 ln|y|=−15x+C，代入初值后 y=16e^(−15x)。代入得 0。</p><p><b>答案：0</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Second order differential equations: The homogeneous case",
        "zh": "2. 二阶齐次微分方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Solve y″+(31)y′+240y=0, y(0)=2, y′(0)=−31. Find y(1.4).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>解 y″+(31)y′+240y=0, y(0)=2, y′(0)=−31，求 y(1.4)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Roots −15,−16; initial conditions give y=e^(−15x)+e^(−16x). Substitute: 0.</p><p><b>Answer: 0</b></p>",
        "zh": "<p>特征根 −15、−16，由初值解得 y=e^(−15x)+e^(−16x)。代入得 0。</p><p><b>答案：0</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Second order differential equations: The inhomogeneous case",
        "zh": "3. 二阶非齐次微分方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For y″+225y=3600, use yₚ=C. Find C.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>对 y″+225y=3600，取特解形式 yₚ=C，求 C。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Substitute yₚ=C: 225C=3600, so C=16.</p><p><b>Answer: 16</b></p>",
        "zh": "<p>将试探特解代入方程，比较系数得 C=16。</p><p><b>答案：16</b></p>"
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
        "en": "5. First order differential equations",
        "zh": "5. 一阶微分方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Solve y′=15x, y(0)=16; find y(1.4).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>解 y′=15x, y(0)=16，求 y(1.4)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Integrate: y=15x²/2+16. Substitute x: 30.7.</p><p><b>Answer: 30.7</b></p>",
        "zh": "<p>直接积分得 y=15x²/2+16。代入得 30.7。</p><p><b>答案：30.7</b></p>"
      }
    },
    {
      "title": {
        "en": "6. Second order differential equations: The homogeneous case",
        "zh": "6. 二阶齐次微分方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Solve y″+30y′+225y=0, y(0)=1, y′(0)=-14. Find y(1.4).</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>解 y″+30y′+225y=0, y(0)=1, y′(0)=-14，求 y(1.4)。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Double root −15. y=(C+Dx)e^(−15x), C=D=1. Substitute: 0.</p><p><b>Answer: 0</b></p>",
        "zh": "<p>二重根 −15，由初值确定 y=(1+x)e^(−15x)。代入得 0。</p><p><b>答案：0</b></p>"
      }
    }
  ],
  "references": []
};
