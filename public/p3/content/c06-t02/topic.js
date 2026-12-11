window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c06-t02"] = {
  "videos": [
    {
      "title": {
        "en": "Improving your solution · temporary S1 preview",
        "zh": "迭代改进近似解 · S1 临时占位视频"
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
        "en": "Improving your solution · Explore the method",
        "zh": "迭代改进近似解 · 方法探究"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Interactive case slider, mathematical graph, prediction and worked solution.",
        "zh": "情境滑块、数学图像、答案预测与详细推导。"
      }
    },
    {
      "title": {
        "en": "Improving your solution · Compare cases",
        "zh": "迭代改进近似解 · 变式比较"
      },
      "src": "lab02.html",
      "embed": true,
      "description": {
        "en": "Interactive case slider, mathematical graph, prediction and worked solution.",
        "zh": "情境滑块、数学图像、答案预测与详细推导。"
      }
    }
  ],
  "notes": {
    "en": "<h2>Improving your solution</h2><h3>01 · Learning objectives</h3><p>Explain the key concept, select a suitable method, solve a problem and verify the result.</p><h3>02 · Core concepts</h3><p>Rearrange into x=g(x), then repeatedly substitute; convergence is not automatic.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;overflow:auto\">\\[x_{n+1}=g(x_n),\\quad \\lvert g'(r)\\rvert<1\\text{ locally sufficient}\\]</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>For xₙ₊₁=√(\\(10\\)+xₙ) with x₀=\\(7\\), find x₁ exactly.</p><p>Insert the starting value into the iteration formula: √(\\(10\\)+\\(7\\))=\\(\\sqrt{17}\\).</p><p><strong>Answer: \\(\\sqrt{17}\\)</strong></p><h4>Example 2</h4><p>For xₙ₊₁=√(\\(8\\)+xₙ) with x₀=\\(9\\), find x₁ exactly.</p><p>Insert the starting value into the iteration formula: √(\\(8\\)+\\(9\\))=\\(\\sqrt{17}\\).</p><p><strong>Answer: \\(\\sqrt{17}\\)</strong></p><h4>Example 3</h4><p>For xₙ₊₁=√(\\(12\\)+xₙ) with x₀=\\(16\\), find x₁ exactly.</p><p>Insert the starting value into the iteration formula: √(\\(12\\)+\\(16\\))=\\(2 \\sqrt{7}\\).</p><p><strong>Answer: \\(2 \\sqrt{7}\\)</strong></p><h3>05 · Common errors and exam advice</h3><p>Keep sufficient digits and check convergence or endpoint signs.</p><h3>06 · Check your understanding</h3><p>Complete both labs and the mastery quiz. Then attempt the original exam-style practice before revealing the solutions.</p><h3>07 · Official exam resources</h3><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge official past papers and specimen papers</a></p>",
    "zh": "<h2>迭代改进近似解</h2><h3>01 · 学习目标</h3><p>能够解释本节概念，使用核心公式解决问题，并检查答案。</p><h3>02 · 核心知识</h3><p>将方程改写为 x=g(x)，反复代入；迭代不一定收敛。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;overflow:auto\">\\[x_{n+1}=g(x_n),\\quad \\lvert g'(r)\\rvert<1\\text{ locally sufficient}\\]</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>设 xₙ₊₁=√(\\(10\\)+xₙ)，x₀=\\(7\\)，精确求 x₁。</p><p>将初始值代入迭代式：√(\\(10\\)+\\(7\\))=\\(\\sqrt{17}\\)。</p><p><strong>答案: \\(\\sqrt{17}\\)</strong></p><h4>例题 2</h4><p>设 xₙ₊₁=√(\\(8\\)+xₙ)，x₀=\\(9\\)，精确求 x₁。</p><p>将初始值代入迭代式：√(\\(8\\)+\\(9\\))=\\(\\sqrt{17}\\)。</p><p><strong>答案: \\(\\sqrt{17}\\)</strong></p><h4>例题 3</h4><p>设 xₙ₊₁=√(\\(12\\)+xₙ)，x₀=\\(16\\)，精确求 x₁。</p><p>将初始值代入迭代式：√(\\(12\\)+\\(16\\))=\\(2 \\sqrt{7}\\)。</p><p><strong>答案: \\(2 \\sqrt{7}\\)</strong></p><h3>05 · 常见错误与考试建议</h3><p>保留足够有效数字，并检验收敛性或端点符号。</p><h3>06 · 自我检查</h3><p>完成两个互动实验及错题循环测评；再独立完成考试风格练习。</p><h3>07 · 官方考试资源</h3><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge 官方历年真题与样卷入口</a></p>"
  },
  "quiz": [
    {
      "id": "c06-t02-q01",
      "question": {
        "en": "For xₙ₊₁=√(\\(10\\)+xₙ) with x₀=\\(7\\), find x₁ exactly.",
        "zh": "设 xₙ₊₁=√(\\(10\\)+xₙ)，x₀=\\(7\\)，精确求 x₁。"
      },
      "options": [
        {
          "en": "\\(- \\sqrt{17}\\)",
          "zh": "\\(- \\sqrt{17}\\)"
        },
        {
          "en": "\\(1 + \\sqrt{17}\\)",
          "zh": "\\(1 + \\sqrt{17}\\)"
        },
        {
          "en": "\\(\\sqrt{17}\\)",
          "zh": "\\(\\sqrt{17}\\)"
        },
        {
          "en": "\\(-1 + \\sqrt{17}\\)",
          "zh": "\\(-1 + \\sqrt{17}\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Insert the starting value into the iteration formula: √(\\(10\\)+\\(7\\))=\\(\\sqrt{17}\\).",
        "zh": "将初始值代入迭代式：√(\\(10\\)+\\(7\\))=\\(\\sqrt{17}\\)。"
      }
    },
    {
      "id": "c06-t02-q02",
      "question": {
        "en": "For xₙ₊₁=√(\\(8\\)+xₙ) with x₀=\\(9\\), find x₁ exactly.",
        "zh": "设 xₙ₊₁=√(\\(8\\)+xₙ)，x₀=\\(9\\)，精确求 x₁。"
      },
      "options": [
        {
          "en": "\\(1 + \\sqrt{17}\\)",
          "zh": "\\(1 + \\sqrt{17}\\)"
        },
        {
          "en": "\\(- \\sqrt{17}\\)",
          "zh": "\\(- \\sqrt{17}\\)"
        },
        {
          "en": "\\(\\sqrt{17}\\)",
          "zh": "\\(\\sqrt{17}\\)"
        },
        {
          "en": "\\(-1 + \\sqrt{17}\\)",
          "zh": "\\(-1 + \\sqrt{17}\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Insert the starting value into the iteration formula: √(\\(8\\)+\\(9\\))=\\(\\sqrt{17}\\).",
        "zh": "将初始值代入迭代式：√(\\(8\\)+\\(9\\))=\\(\\sqrt{17}\\)。"
      }
    },
    {
      "id": "c06-t02-q03",
      "question": {
        "en": "For xₙ₊₁=√(\\(12\\)+xₙ) with x₀=\\(16\\), find x₁ exactly.",
        "zh": "设 xₙ₊₁=√(\\(12\\)+xₙ)，x₀=\\(16\\)，精确求 x₁。"
      },
      "options": [
        {
          "en": "\\(-1 + 2 \\sqrt{7}\\)",
          "zh": "\\(-1 + 2 \\sqrt{7}\\)"
        },
        {
          "en": "\\(2 \\sqrt{7}\\)",
          "zh": "\\(2 \\sqrt{7}\\)"
        },
        {
          "en": "\\(1 + 2 \\sqrt{7}\\)",
          "zh": "\\(1 + 2 \\sqrt{7}\\)"
        },
        {
          "en": "\\(- 2 \\sqrt{7}\\)",
          "zh": "\\(- 2 \\sqrt{7}\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Insert the starting value into the iteration formula: √(\\(12\\)+\\(16\\))=\\(2 \\sqrt{7}\\).",
        "zh": "将初始值代入迭代式：√(\\(12\\)+\\(16\\))=\\(2 \\sqrt{7}\\)。"
      }
    },
    {
      "id": "c06-t02-q04",
      "question": {
        "en": "For xₙ₊₁=√(\\(15\\)+xₙ) with x₀=\\(14\\), find x₁ exactly.",
        "zh": "设 xₙ₊₁=√(\\(15\\)+xₙ)，x₀=\\(14\\)，精确求 x₁。"
      },
      "options": [
        {
          "en": "\\(-1 + \\sqrt{29}\\)",
          "zh": "\\(-1 + \\sqrt{29}\\)"
        },
        {
          "en": "\\(1 + \\sqrt{29}\\)",
          "zh": "\\(1 + \\sqrt{29}\\)"
        },
        {
          "en": "\\(\\sqrt{29}\\)",
          "zh": "\\(\\sqrt{29}\\)"
        },
        {
          "en": "\\(- \\sqrt{29}\\)",
          "zh": "\\(- \\sqrt{29}\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Insert the starting value into the iteration formula: √(\\(15\\)+\\(14\\))=\\(\\sqrt{29}\\).",
        "zh": "将初始值代入迭代式：√(\\(15\\)+\\(14\\))=\\(\\sqrt{29}\\)。"
      }
    },
    {
      "id": "c06-t02-q05",
      "question": {
        "en": "For xₙ₊₁=√(\\(7\\)+xₙ) with x₀=\\(13\\), find x₁ exactly.",
        "zh": "设 xₙ₊₁=√(\\(7\\)+xₙ)，x₀=\\(13\\)，精确求 x₁。"
      },
      "options": [
        {
          "en": "\\(- 2 \\sqrt{5}\\)",
          "zh": "\\(- 2 \\sqrt{5}\\)"
        },
        {
          "en": "\\(1 + 2 \\sqrt{5}\\)",
          "zh": "\\(1 + 2 \\sqrt{5}\\)"
        },
        {
          "en": "\\(2 \\sqrt{5}\\)",
          "zh": "\\(2 \\sqrt{5}\\)"
        },
        {
          "en": "\\(-1 + 2 \\sqrt{5}\\)",
          "zh": "\\(-1 + 2 \\sqrt{5}\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Insert the starting value into the iteration formula: √(\\(7\\)+\\(13\\))=\\(2 \\sqrt{5}\\).",
        "zh": "将初始值代入迭代式：√(\\(7\\)+\\(13\\))=\\(2 \\sqrt{5}\\)。"
      }
    },
    {
      "id": "c06-t02-q06",
      "question": {
        "en": "For xₙ₊₁=√(\\(14\\)+xₙ) with x₀=\\(7\\), find x₁ exactly.",
        "zh": "设 xₙ₊₁=√(\\(14\\)+xₙ)，x₀=\\(7\\)，精确求 x₁。"
      },
      "options": [
        {
          "en": "\\(- \\sqrt{21}\\)",
          "zh": "\\(- \\sqrt{21}\\)"
        },
        {
          "en": "\\(-1 + \\sqrt{21}\\)",
          "zh": "\\(-1 + \\sqrt{21}\\)"
        },
        {
          "en": "\\(1 + \\sqrt{21}\\)",
          "zh": "\\(1 + \\sqrt{21}\\)"
        },
        {
          "en": "\\(\\sqrt{21}\\)",
          "zh": "\\(\\sqrt{21}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Insert the starting value into the iteration formula: √(\\(14\\)+\\(7\\))=\\(\\sqrt{21}\\).",
        "zh": "将初始值代入迭代式：√(\\(14\\)+\\(7\\))=\\(\\sqrt{21}\\)。"
      }
    },
    {
      "id": "c06-t02-q07",
      "question": {
        "en": "For xₙ₊₁=√(\\(5\\)+xₙ) with x₀=\\(9\\), find x₁ exactly.",
        "zh": "设 xₙ₊₁=√(\\(5\\)+xₙ)，x₀=\\(9\\)，精确求 x₁。"
      },
      "options": [
        {
          "en": "\\(1 + \\sqrt{14}\\)",
          "zh": "\\(1 + \\sqrt{14}\\)"
        },
        {
          "en": "\\(-1 + \\sqrt{14}\\)",
          "zh": "\\(-1 + \\sqrt{14}\\)"
        },
        {
          "en": "\\(\\sqrt{14}\\)",
          "zh": "\\(\\sqrt{14}\\)"
        },
        {
          "en": "\\(- \\sqrt{14}\\)",
          "zh": "\\(- \\sqrt{14}\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Insert the starting value into the iteration formula: √(\\(5\\)+\\(9\\))=\\(\\sqrt{14}\\).",
        "zh": "将初始值代入迭代式：√(\\(5\\)+\\(9\\))=\\(\\sqrt{14}\\)。"
      }
    },
    {
      "id": "c06-t02-q08",
      "question": {
        "en": "For xₙ₊₁=√(\\(2\\)+xₙ) with x₀=\\(5\\), find x₁ exactly.",
        "zh": "设 xₙ₊₁=√(\\(2\\)+xₙ)，x₀=\\(5\\)，精确求 x₁。"
      },
      "options": [
        {
          "en": "\\(\\sqrt{7}\\)",
          "zh": "\\(\\sqrt{7}\\)"
        },
        {
          "en": "\\(-1 + \\sqrt{7}\\)",
          "zh": "\\(-1 + \\sqrt{7}\\)"
        },
        {
          "en": "\\(- \\sqrt{7}\\)",
          "zh": "\\(- \\sqrt{7}\\)"
        },
        {
          "en": "\\(1 + \\sqrt{7}\\)",
          "zh": "\\(1 + \\sqrt{7}\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Insert the starting value into the iteration formula: √(\\(2\\)+\\(5\\))=\\(\\sqrt{7}\\).",
        "zh": "将初始值代入迭代式：√(\\(2\\)+\\(5\\))=\\(\\sqrt{7}\\)。"
      }
    },
    {
      "id": "c06-t02-q09",
      "question": {
        "en": "For xₙ₊₁=√(\\(10\\)+xₙ) with x₀=\\(16\\), find x₁ exactly.",
        "zh": "设 xₙ₊₁=√(\\(10\\)+xₙ)，x₀=\\(16\\)，精确求 x₁。"
      },
      "options": [
        {
          "en": "\\(- \\sqrt{26}\\)",
          "zh": "\\(- \\sqrt{26}\\)"
        },
        {
          "en": "\\(1 + \\sqrt{26}\\)",
          "zh": "\\(1 + \\sqrt{26}\\)"
        },
        {
          "en": "\\(-1 + \\sqrt{26}\\)",
          "zh": "\\(-1 + \\sqrt{26}\\)"
        },
        {
          "en": "\\(\\sqrt{26}\\)",
          "zh": "\\(\\sqrt{26}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Insert the starting value into the iteration formula: √(\\(10\\)+\\(16\\))=\\(\\sqrt{26}\\).",
        "zh": "将初始值代入迭代式：√(\\(10\\)+\\(16\\))=\\(\\sqrt{26}\\)。"
      }
    },
    {
      "id": "c06-t02-q10",
      "question": {
        "en": "For xₙ₊₁=√(\\(12\\)+xₙ) with x₀=\\(2\\), find x₁ exactly.",
        "zh": "设 xₙ₊₁=√(\\(12\\)+xₙ)，x₀=\\(2\\)，精确求 x₁。"
      },
      "options": [
        {
          "en": "\\(- \\sqrt{14}\\)",
          "zh": "\\(- \\sqrt{14}\\)"
        },
        {
          "en": "\\(\\sqrt{14}\\)",
          "zh": "\\(\\sqrt{14}\\)"
        },
        {
          "en": "\\(-1 + \\sqrt{14}\\)",
          "zh": "\\(-1 + \\sqrt{14}\\)"
        },
        {
          "en": "\\(1 + \\sqrt{14}\\)",
          "zh": "\\(1 + \\sqrt{14}\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Insert the starting value into the iteration formula: √(\\(12\\)+\\(2\\))=\\(\\sqrt{14}\\).",
        "zh": "将初始值代入迭代式：√(\\(12\\)+\\(2\\))=\\(\\sqrt{14}\\)。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "Improving your solution · 1",
        "zh": "迭代改进近似解 · 1"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c06-t02-P01 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c06-t02-P01 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>For xₙ₊₁=√(\\(11\\)+xₙ) with x₀=\\(10\\), find x₁ exactly.</p><p><small>Show your working.</small></p>",
        "zh": "<p>设 xₙ₊₁=√(\\(11\\)+xₙ)，x₀=\\(10\\)，精确求 x₁。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Insert the starting value into the iteration formula: √(\\(11\\)+\\(10\\))=\\(\\sqrt{21}\\).</p><p><b>Answer: \\(\\sqrt{21}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>将初始值代入迭代式：√(\\(11\\)+\\(10\\))=\\(\\sqrt{21}\\)。</p><p><b>答案：\\(\\sqrt{21}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Improving your solution · 2",
        "zh": "迭代改进近似解 · 2"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c06-t02-P02 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c06-t02-P02 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>For xₙ₊₁=√(\\(6\\)+xₙ) with x₀=\\(15\\), find x₁ exactly.</p><p><small>Show your working.</small></p>",
        "zh": "<p>设 xₙ₊₁=√(\\(6\\)+xₙ)，x₀=\\(15\\)，精确求 x₁。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Insert the starting value into the iteration formula: √(\\(6\\)+\\(15\\))=\\(\\sqrt{21}\\).</p><p><b>Answer: \\(\\sqrt{21}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>将初始值代入迭代式：√(\\(6\\)+\\(15\\))=\\(\\sqrt{21}\\)。</p><p><b>答案：\\(\\sqrt{21}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Improving your solution · 3",
        "zh": "迭代改进近似解 · 3"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c06-t02-P03 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c06-t02-P03 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>For xₙ₊₁=√(\\(10\\)+xₙ) with x₀=\\(9\\), find x₁ exactly.</p><p><small>Show your working.</small></p>",
        "zh": "<p>设 xₙ₊₁=√(\\(10\\)+xₙ)，x₀=\\(9\\)，精确求 x₁。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Insert the starting value into the iteration formula: √(\\(10\\)+\\(9\\))=\\(\\sqrt{19}\\).</p><p><b>Answer: \\(\\sqrt{19}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>将初始值代入迭代式：√(\\(10\\)+\\(9\\))=\\(\\sqrt{19}\\)。</p><p><b>答案：\\(\\sqrt{19}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    }
  ],
  "references": []
};
