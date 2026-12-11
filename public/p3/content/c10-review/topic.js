window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c10-review"] = {
  "videos": [
    {
      "title": {
        "en": "End-of-chapter review exercise 10 · temporary S1 preview",
        "zh": "第 10 章章末复习 · S1 临时占位视频"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Placeholder from S1 (cumulative frequency graphs). This is not a P3 teaching video; replace with the matching P3 video before public release.",
        "zh": "借用 S1 累积频数图视频占位，并非 P3 本课视频；正式发布前请替换成相应 P3 视频。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "End-of-chapter review exercise 10 · Mixed visual review",
        "zh": "第 10 章章末复习 · 综合可视化复习"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Interactive case slider, mathematical graph, prediction and worked solution.",
        "zh": "情境滑块、数学图像、答案预测与详细推导。"
      }
    }
  ],
  "notes": {
    "en": "<h2>End-of-chapter review exercise 10</h2><p>Review the following concepts and methods.</p><h3><a href=\"#c10-t01\">10.1 The technique of separating the variables</a></h3><p>Move all dependent-variable factors to one side and independent-variable factors to the other, then integrate.</p><p>\\(\\frac{dy}{dx}=g(x)h(y)\\Rightarrow\\int\\frac{dy}{h(y)}=\\int g(x)dx\\)</p><p>Apply initial conditions and check possible equilibrium solutions.</p><h3><a href=\"#c10-t02\">10.2 Forming a differential equation from a problem</a></h3><p>Translate a rate proportional to the current amount into a differential equation, then apply initial conditions.</p><p>\\(\\frac{dN}{dt}=-kN\\Rightarrow N=N_0e^{-kt}\\)</p><p>Apply initial conditions and check possible equilibrium solutions.</p>",
    "zh": "<h2>第 10 章章末复习</h2><p>本页复习覆盖以下知识点。</p><h3><a href=\"#c10-t01\">10.1 分离变量法</a></h3><p>将因变量相关因子移至一边，自变量相关因子移至另一边，再积分。</p><p>\\(\\frac{dy}{dx}=g(x)h(y)\\Rightarrow\\int\\frac{dy}{h(y)}=\\int g(x)dx\\)</p><p>应用初始条件并注意可能的平衡解。</p><h3><a href=\"#c10-t02\">10.2 实际问题建立微分方程</a></h3><p>将变化率与当前量成正比的条件翻译为微分方程，再应用初始条件。</p><p>\\(\\frac{dN}{dt}=-kN\\Rightarrow N=N_0e^{-kt}\\)</p><p>应用初始条件并注意可能的平衡解。</p>"
  },
  "quiz": [
    {
      "id": "c10-review-q01",
      "question": {
        "en": "Solve dy/dx=\\(13\\)y with y(0)=\\(8\\).",
        "zh": "解 dy/dx=\\(13\\)y，初始条件 y(0)=\\(8\\)。"
      },
      "options": [
        {
          "en": "\\(- 8 e^{13 x}\\)",
          "zh": "\\(- 8 e^{13 x}\\)"
        },
        {
          "en": "\\(x + 8 e^{13 x}\\)",
          "zh": "\\(x + 8 e^{13 x}\\)"
        },
        {
          "en": "\\(16 e^{13 x}\\)",
          "zh": "\\(16 e^{13 x}\\)"
        },
        {
          "en": "\\(8 e^{13 x}\\)",
          "zh": "\\(8 e^{13 x}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Separate to dy/y=\\(13\\)dx. Integrate ln(abs(y))=\\(13\\)x+C. Exponentiate and use y(0)=\\(8\\).",
        "zh": "分离变量得 dy/y=\\(13\\)dx，积分得 ln(abs(y))=\\(13\\)x+C，指数化并代入 y(0)=\\(8\\)。"
      }
    },
    {
      "id": "c10-review-q02",
      "question": {
        "en": "Solve dy/dx=\\(16\\)y with y(0)=\\(8\\).",
        "zh": "解 dy/dx=\\(16\\)y，初始条件 y(0)=\\(8\\)。"
      },
      "options": [
        {
          "en": "\\(8 e^{16 x}\\)",
          "zh": "\\(8 e^{16 x}\\)"
        },
        {
          "en": "\\(16 e^{16 x}\\)",
          "zh": "\\(16 e^{16 x}\\)"
        },
        {
          "en": "\\(- 8 e^{16 x}\\)",
          "zh": "\\(- 8 e^{16 x}\\)"
        },
        {
          "en": "\\(x + 8 e^{16 x}\\)",
          "zh": "\\(x + 8 e^{16 x}\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Separate to dy/y=\\(16\\)dx. Integrate ln(abs(y))=\\(16\\)x+C. Exponentiate and use y(0)=\\(8\\).",
        "zh": "分离变量得 dy/y=\\(16\\)dx，积分得 ln(abs(y))=\\(16\\)x+C，指数化并代入 y(0)=\\(8\\)。"
      }
    },
    {
      "id": "c10-review-q03",
      "question": {
        "en": "A quantity starts at \\(4\\) and decays at rate \\(2\\) times its current value per unit time. Find N(t).",
        "zh": "某量初值为 \\(4\\)，每单位时间的衰减速率为当前量的 \\(2\\) 倍，求 N(t)。"
      },
      "options": [
        {
          "en": "\\(- 4 e^{- 2 t}\\)",
          "zh": "\\(- 4 e^{- 2 t}\\)"
        },
        {
          "en": "\\(t + 4 e^{- 2 t}\\)",
          "zh": "\\(t + 4 e^{- 2 t}\\)"
        },
        {
          "en": "\\(8 e^{- 2 t}\\)",
          "zh": "\\(8 e^{- 2 t}\\)"
        },
        {
          "en": "\\(4 e^{- 2 t}\\)",
          "zh": "\\(4 e^{- 2 t}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The model is dN/dt=−\\(2\\)N. Separate and integrate; N(0)=\\(4\\) fixes the multiplier.",
        "zh": "模型为 dN/dt=−\\(2\\)N，分离变量后积分，由 N(0)=\\(4\\) 确定系数。"
      }
    },
    {
      "id": "c10-review-q04",
      "question": {
        "en": "A quantity starts at \\(11\\) and decays at rate \\(13\\) times its current value per unit time. Find N(t).",
        "zh": "某量初值为 \\(11\\)，每单位时间的衰减速率为当前量的 \\(13\\) 倍，求 N(t)。"
      },
      "options": [
        {
          "en": "\\(t + 11 e^{- 13 t}\\)",
          "zh": "\\(t + 11 e^{- 13 t}\\)"
        },
        {
          "en": "\\(11 e^{- 13 t}\\)",
          "zh": "\\(11 e^{- 13 t}\\)"
        },
        {
          "en": "\\(22 e^{- 13 t}\\)",
          "zh": "\\(22 e^{- 13 t}\\)"
        },
        {
          "en": "\\(- 11 e^{- 13 t}\\)",
          "zh": "\\(- 11 e^{- 13 t}\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The model is dN/dt=−\\(13\\)N. Separate and integrate; N(0)=\\(11\\) fixes the multiplier.",
        "zh": "模型为 dN/dt=−\\(13\\)N，分离变量后积分，由 N(0)=\\(11\\) 确定系数。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "The technique of separating the variables · 1",
        "zh": "分离变量法 · 1"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c10-review-P01 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c10-review-P01 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Solve dy/dx=\\(15\\)y with y(0)=\\(5\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>解 dy/dx=\\(15\\)y，初始条件 y(0)=\\(5\\)。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Separate to dy/y=\\(15\\)dx. Integrate ln(abs(y))=\\(15\\)x+C. Exponentiate and use y(0)=\\(5\\).</p><p><b>Answer: \\(5 e^{15 x}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>分离变量得 dy/y=\\(15\\)dx，积分得 ln(abs(y))=\\(15\\)x+C，指数化并代入 y(0)=\\(5\\)。</p><p><b>答案：\\(5 e^{15 x}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Forming a differential equation from a problem · 2",
        "zh": "实际问题建立微分方程 · 2"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c10-review-P02 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c10-review-P02 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>A quantity starts at \\(11\\) and decays at rate \\(15\\) times its current value per unit time. Find N(t).</p><p><small>Show your working.</small></p>",
        "zh": "<p>某量初值为 \\(11\\)，每单位时间的衰减速率为当前量的 \\(15\\) 倍，求 N(t)。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>The model is dN/dt=−\\(15\\)N. Separate and integrate; N(0)=\\(11\\) fixes the multiplier.</p><p><b>Answer: \\(11 e^{- 15 t}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>模型为 dN/dt=−\\(15\\)N，分离变量后积分，由 N(0)=\\(11\\) 确定系数。</p><p><b>答案：\\(11 e^{- 15 t}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    }
  ],
  "references": []
};
