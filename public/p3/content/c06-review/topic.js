window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c06-review"] = {
  "videos": [
    {
      "title": {
        "en": "End-of-chapter review exercise 6 · temporary S1 preview",
        "zh": "第 6 章章末复习 · S1 临时占位视频"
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
        "en": "End-of-chapter review exercise 6 · Mixed visual review",
        "zh": "第 6 章章末复习 · 综合可视化复习"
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
    "en": "<h2>End-of-chapter review exercise 6</h2><p>Review the following concepts and methods.</p><h3><a href=\"#c06-t01\">6.1 Finding a starting point</a></h3><p>For a continuous function, opposite signs at endpoints guarantee at least one root between them.</p><p>\\(f(l)f(r)<0\\Rightarrow\\exists c\\in(l,r):f(c)=0\\)</p><p>Keep sufficient digits and check convergence or endpoint signs.</p><h3><a href=\"#c06-t02\">6.2 Improving your solution</a></h3><p>Rearrange into x=g(x), then repeatedly substitute; convergence is not automatic.</p><p>\\(x_{n+1}=g(x_n),\\quad \\lvert g'(r)\\rvert<1\\text{ locally sufficient}\\)</p><p>Keep sufficient digits and check convergence or endpoint signs.</p><h3><a href=\"#c06-t03\">6.3 Iterative processes in other areas of mathematics</a></h3><p>Model the target equation first, then apply a suitable iteration and check the residual.</p><p>\\(x_{n+1}=\\tfrac12(x_n+N/x_n)\\)</p><p>Keep sufficient digits and check convergence or endpoint signs.</p>",
    "zh": "<h2>第 6 章章末复习</h2><p>本页复习覆盖以下知识点。</p><h3><a href=\"#c06-t01\">6.1 数值解的初始区间</a></h3><p>连续函数在区间端点异号，保证区间内至少有一个零点。</p><p>\\(f(l)f(r)<0\\Rightarrow\\exists c\\in(l,r):f(c)=0\\)</p><p>保留足够有效数字，并检验收敛性或端点符号。</p><h3><a href=\"#c06-t02\">6.2 迭代改进近似解</a></h3><p>将方程改写为 x=g(x)，反复代入；迭代不一定收敛。</p><p>\\(x_{n+1}=g(x_n),\\quad \\lvert g'(r)\\rvert<1\\text{ locally sufficient}\\)</p><p>保留足够有效数字，并检验收敛性或端点符号。</p><h3><a href=\"#c06-t03\">6.3 迭代法的综合应用</a></h3><p>先建立目标方程，再选择迭代式，并检验残差。</p><p>\\(x_{n+1}=\\tfrac12(x_n+N/x_n)\\)</p><p>保留足够有效数字，并检验收敛性或端点符号。</p>"
  },
  "quiz": [
    {
      "id": "c06-review-q01",
      "question": {
        "en": "For f(x)=\\(x^{2} - 259\\), find f(\\(16\\)).",
        "zh": "设 f(x)=\\(x^{2} - 259\\)，求 f(\\(16\\))。"
      },
      "options": [
        {
          "en": "\\(-4\\)",
          "zh": "\\(-4\\)"
        },
        {
          "en": "\\(-3\\)",
          "zh": "\\(-3\\)"
        },
        {
          "en": "\\(-2\\)",
          "zh": "\\(-2\\)"
        },
        {
          "en": "\\(3\\)",
          "zh": "\\(3\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Substitute x=\\(16\\): \\(256\\)−\\(259\\)=\\(-3\\). Compare the sign with a second endpoint to bracket a root.",
        "zh": "代入 x=\\(16\\)：\\(256\\)−\\(259\\)=\\(-3\\)，可与另一个端点的符号比较以确定零点区间。"
      }
    },
    {
      "id": "c06-review-q02",
      "question": {
        "en": "For f(x)=\\(x^{2} - 69\\), find f(\\(8\\)).",
        "zh": "设 f(x)=\\(x^{2} - 69\\)，求 f(\\(8\\))。"
      },
      "options": [
        {
          "en": "\\(5\\)",
          "zh": "\\(5\\)"
        },
        {
          "en": "\\(-4\\)",
          "zh": "\\(-4\\)"
        },
        {
          "en": "\\(-6\\)",
          "zh": "\\(-6\\)"
        },
        {
          "en": "\\(-5\\)",
          "zh": "\\(-5\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Substitute x=\\(8\\): \\(64\\)−\\(69\\)=\\(-5\\). Compare the sign with a second endpoint to bracket a root.",
        "zh": "代入 x=\\(8\\)：\\(64\\)−\\(69\\)=\\(-5\\)，可与另一个端点的符号比较以确定零点区间。"
      }
    },
    {
      "id": "c06-review-q03",
      "question": {
        "en": "For xₙ₊₁=√(\\(6\\)+xₙ) with x₀=\\(4\\), find x₁ exactly.",
        "zh": "设 xₙ₊₁=√(\\(6\\)+xₙ)，x₀=\\(4\\)，精确求 x₁。"
      },
      "options": [
        {
          "en": "\\(-1 + \\sqrt{10}\\)",
          "zh": "\\(-1 + \\sqrt{10}\\)"
        },
        {
          "en": "\\(\\sqrt{10}\\)",
          "zh": "\\(\\sqrt{10}\\)"
        },
        {
          "en": "\\(- \\sqrt{10}\\)",
          "zh": "\\(- \\sqrt{10}\\)"
        },
        {
          "en": "\\(1 + \\sqrt{10}\\)",
          "zh": "\\(1 + \\sqrt{10}\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Insert the starting value into the iteration formula: √(\\(6\\)+\\(4\\))=\\(\\sqrt{10}\\).",
        "zh": "将初始值代入迭代式：√(\\(6\\)+\\(4\\))=\\(\\sqrt{10}\\)。"
      }
    },
    {
      "id": "c06-review-q04",
      "question": {
        "en": "For xₙ₊₁=√(\\(12\\)+xₙ) with x₀=\\(3\\), find x₁ exactly.",
        "zh": "设 xₙ₊₁=√(\\(12\\)+xₙ)，x₀=\\(3\\)，精确求 x₁。"
      },
      "options": [
        {
          "en": "\\(\\sqrt{15}\\)",
          "zh": "\\(\\sqrt{15}\\)"
        },
        {
          "en": "\\(- \\sqrt{15}\\)",
          "zh": "\\(- \\sqrt{15}\\)"
        },
        {
          "en": "\\(-1 + \\sqrt{15}\\)",
          "zh": "\\(-1 + \\sqrt{15}\\)"
        },
        {
          "en": "\\(1 + \\sqrt{15}\\)",
          "zh": "\\(1 + \\sqrt{15}\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Insert the starting value into the iteration formula: √(\\(12\\)+\\(3\\))=\\(\\sqrt{15}\\).",
        "zh": "将初始值代入迭代式：√(\\(12\\)+\\(3\\))=\\(\\sqrt{15}\\)。"
      }
    },
    {
      "id": "c06-review-q05",
      "question": {
        "en": "To approximate √\\(86\\), use xₙ₊₁=(xₙ+\\(86\\)/xₙ)/2. Find x₁ for x₀=\\(9\\).",
        "zh": "为近似 √\\(86\\)，使用 xₙ₊₁=(xₙ+\\(86\\)/xₙ)/2。若 x₀=\\(9\\)，求 x₁。"
      },
      "options": [
        {
          "en": "\\(- \\frac{167}{18}\\)",
          "zh": "\\(- \\frac{167}{18}\\)"
        },
        {
          "en": "\\(\\frac{185}{18}\\)",
          "zh": "\\(\\frac{185}{18}\\)"
        },
        {
          "en": "\\(\\frac{167}{18}\\)",
          "zh": "\\(\\frac{167}{18}\\)"
        },
        {
          "en": "\\(\\frac{149}{18}\\)",
          "zh": "\\(\\frac{149}{18}\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Substitution gives half of \\(9\\)+\\(\\frac{86}{9}\\), which is \\(\\frac{167}{18}\\).",
        "zh": "代入得 \\(9\\) 与 \\(\\frac{86}{9}\\) 的平均值，即 \\(\\frac{167}{18}\\)。"
      }
    },
    {
      "id": "c06-review-q06",
      "question": {
        "en": "To approximate √\\(60\\), use xₙ₊₁=(xₙ+\\(60\\)/xₙ)/2. Find x₁ for x₀=\\(7\\).",
        "zh": "为近似 √\\(60\\)，使用 xₙ₊₁=(xₙ+\\(60\\)/xₙ)/2。若 x₀=\\(7\\)，求 x₁。"
      },
      "options": [
        {
          "en": "\\(\\frac{123}{14}\\)",
          "zh": "\\(\\frac{123}{14}\\)"
        },
        {
          "en": "\\(- \\frac{109}{14}\\)",
          "zh": "\\(- \\frac{109}{14}\\)"
        },
        {
          "en": "\\(\\frac{95}{14}\\)",
          "zh": "\\(\\frac{95}{14}\\)"
        },
        {
          "en": "\\(\\frac{109}{14}\\)",
          "zh": "\\(\\frac{109}{14}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Substitution gives half of \\(7\\)+\\(\\frac{60}{7}\\), which is \\(\\frac{109}{14}\\).",
        "zh": "代入得 \\(7\\) 与 \\(\\frac{60}{7}\\) 的平均值，即 \\(\\frac{109}{14}\\)。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "Finding a starting point · 1",
        "zh": "数值解的初始区间 · 1"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c06-review-P01 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c06-review-P01 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>For f(x)=\\(x^{2} - 26\\), find f(\\(4\\)).</p><p><small>Show your working.</small></p>",
        "zh": "<p>设 f(x)=\\(x^{2} - 26\\)，求 f(\\(4\\))。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Substitute x=\\(4\\): \\(16\\)−\\(26\\)=\\(-10\\). Compare the sign with a second endpoint to bracket a root.</p><p><b>Answer: \\(-10\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>代入 x=\\(4\\)：\\(16\\)−\\(26\\)=\\(-10\\)，可与另一个端点的符号比较以确定零点区间。</p><p><b>答案：\\(-10\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Improving your solution · 2",
        "zh": "迭代改进近似解 · 2"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c06-review-P02 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c06-review-P02 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>For xₙ₊₁=√(\\(11\\)+xₙ) with x₀=\\(5\\), find x₁ exactly.</p><p><small>Show your working.</small></p>",
        "zh": "<p>设 xₙ₊₁=√(\\(11\\)+xₙ)，x₀=\\(5\\)，精确求 x₁。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Insert the starting value into the iteration formula: √(\\(11\\)+\\(5\\))=\\(4\\).</p><p><b>Answer: \\(4\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>将初始值代入迭代式：√(\\(11\\)+\\(5\\))=\\(4\\)。</p><p><b>答案：\\(4\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Iterative processes in other areas of mathematics · 3",
        "zh": "迭代法的综合应用 · 3"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c06-review-P03 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c06-review-P03 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>To approximate √\\(128\\), use xₙ₊₁=(xₙ+\\(128\\)/xₙ)/2. Find x₁ for x₀=\\(11\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>为近似 √\\(128\\)，使用 xₙ₊₁=(xₙ+\\(128\\)/xₙ)/2。若 x₀=\\(11\\)，求 x₁。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Substitution gives half of \\(11\\)+\\(\\frac{128}{11}\\), which is \\(\\frac{249}{22}\\).</p><p><b>Answer: \\(\\frac{249}{22}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>代入得 \\(11\\) 与 \\(\\frac{128}{11}\\) 的平均值，即 \\(\\frac{249}{22}\\)。</p><p><b>答案：\\(\\frac{249}{22}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    }
  ],
  "references": []
};
