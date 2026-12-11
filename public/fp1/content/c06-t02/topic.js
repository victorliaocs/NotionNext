window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c06-t02"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c06-t03). It is not this FP1 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c06-t03）视频，并非本节 FP1 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Vector equation of a line · Explore 1",
        "zh": "直线的向量方程 · 探究 1"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Eight adjustable scenarios with mathematical visualisation and worked reasoning.",
        "zh": "八组可切换参数情境，配数学图形及计算推理。"
      }
    },
    {
      "title": {
        "en": "Vector equation of a line · Explore 2",
        "zh": "直线的向量方程 · 探究 2"
      },
      "src": "lab02.html",
      "embed": true,
      "description": {
        "en": "Eight adjustable scenarios with mathematical visualisation and worked reasoning.",
        "zh": "八组可切换参数情境，配数学图形及计算推理。"
      }
    }
  ],
  "notes": {
    "en": "<h2>Vector equation of a line</h2><h3>01 · Learning objectives</h3><ul><li>Explain and apply Vector equation of a line.</li></ul><h3>02 · Core concepts and derivation</h3><h4>6.2 Vector equation of a line</h4><p>A line through position vector a with nonzero direction d has parameter λ. To intersect lines solve coordinate equations simultaneously and verify every coordinate; nonparallel lines in 3D can be skew.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\mathbf r=\\mathbf a+\\lambda\\mathbf d,\\quad \\lambda\\in\\mathbb R\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Line r=(2, 1, 1)+λ(1, 2, 1). Find coordinate 1 at λ=2.</p><p>Substitute λ=2: r=(4, 5, 3), so 4.</p><p><b>Answer: 4</b></p><h4>Example 2</h4><p>Line r=(3, 1, 1)+λ(1, 3, 1). At x=5, find λ.</p><p>x=3+λ=5 implies λ=2.</p><p><b>Answer: 2</b></p><h4>Example 3</h4><p>Find the magnitude of the direction vector of r=(4, 1, 1)+λ(1, 4, 1).</p><p>|d|=√(1+16+1)=3*sqrt(2).</p><p><b>Answer: 3·sqrt(2)</b></p><h4>Example 4</h4><p>Lines r=(6, 1, 0)+λ(1, 2, 3) and r=(-5, 9, -3)+μ(2, -1, 1) intersect. Find λ.</p><p>Equate coordinates and solve the first two equations: λ=1, μ=6. Substitution gives the same point (7, 3, 3) in all three coordinates.</p><p><b>Answer: 1</b></p><h3>04 · Common errors</h3><ul><li>Two matching coordinates alone do not prove intersection in 3D.</li></ul><h3>05 · Independent practice</h3><p>Try the two learning modes: interactive exploration and one-question-at-a-time mastery practice. Then complete the original exam-style questions without looking at the solutions. Source alignment: textbook contents only.</p>",
    "zh": "<h2>直线的向量方程</h2><h3>01 · 学习目标</h3><ul><li>理解并运用直线的向量方程。</li></ul><h3>02 · 核心知识与推导思路</h3><h4>6.2 直线的向量方程</h4><p>过位置向量 a、方向向量 d≠0 的直线以 λ 为参数；联立坐标方程并验证所有坐标。三维不平行直线可能异面。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\mathbf r=\\mathbf a+\\lambda\\mathbf d,\\quad \\lambda\\in\\mathbb R\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>直线 r=(2, 1, 1)+λ(1, 2, 1)，λ=2 时求第 1 个坐标。</p><p>代入 λ=2，得 r=(4, 5, 3)，故为 4。</p><p><b>答案: 4</b></p><h4>例题 2</h4><p>直线 r=(3, 1, 1)+λ(1, 3, 1)，当 x=5 时求 λ。</p><p>x=3+λ=5，故 λ=2。</p><p><b>答案: 2</b></p><h4>例题 3</h4><p>求直线 r=(4, 1, 1)+λ(1, 4, 1) 方向向量的模。</p><p>|d|=√(1+16+1)=3*sqrt(2)。</p><p><b>答案: 3·sqrt(2)</b></p><h4>例题 4</h4><p>直线 r=(6, 1, 0)+λ(1, 2, 3) 与 r=(-5, 9, -3)+μ(2, -1, 1) 相交，求 λ。</p><p>联立前两个坐标方程得 λ=1、μ=6；代入验证三个坐标均为 (7, 3, 3)。</p><p><b>答案: 1</b></p><h3>04 · 常见错误</h3><ul><li>三维中仅两个坐标相同不能证明相交。</li></ul><h3>05 · 自主练习</h3><p>先通过互动实验探究，再逐题完成错题循环测评。独立做完原创考试风格练习后再看解析。教材依据仅为所提供的目录。</p>"
  },
  "quiz": [
    {
      "id": "c06-t02-q01",
      "question": {
        "en": "What must the direction vector of a line satisfy?",
        "zh": "直线方向向量必须满足？"
      },
      "options": [
        {
          "en": "All components positive",
          "zh": "分量全正"
        },
        {
          "en": "d≠0",
          "zh": "d≠0"
        },
        {
          "en": "|d|=1 only",
          "zh": "只能为单位向量"
        },
        {
          "en": "d=0",
          "zh": "d=0"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "A line through position vector a with nonzero direction d has parameter λ. To intersect lines solve coordinate equations simultaneously and verify every coordinate; nonparallel lines in 3D can be skew. Two matching coordinates alone do not prove intersection in 3D.",
        "zh": "过位置向量 a、方向向量 d≠0 的直线以 λ 为参数；联立坐标方程并验证所有坐标。三维不平行直线可能异面。 三维中仅两个坐标相同不能证明相交。"
      }
    },
    {
      "id": "c06-t02-q02",
      "question": {
        "en": "Line r=(8, 1, 1)+λ(1, 8, 1). Find coordinate 1 at λ=2.",
        "zh": "直线 r=(8, 1, 1)+λ(1, 8, 1)，λ=2 时求第 1 个坐标。"
      },
      "options": [
        {
          "en": "-10",
          "zh": "-10"
        },
        {
          "en": "10",
          "zh": "10"
        },
        {
          "en": "11",
          "zh": "11"
        },
        {
          "en": "9",
          "zh": "9"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Substitute λ=2: r=(10, 17, 3), so 10.",
        "zh": "代入 λ=2，得 r=(10, 17, 3)，故为 10。"
      }
    },
    {
      "id": "c06-t02-q03",
      "question": {
        "en": "Line r=(2, 2, 1)+λ(1, 2, 2). At x=5, find λ.",
        "zh": "直线 r=(2, 2, 1)+λ(1, 2, 2)，当 x=5 时求 λ。"
      },
      "options": [
        {
          "en": "-3",
          "zh": "-3"
        },
        {
          "en": "2",
          "zh": "2"
        },
        {
          "en": "4",
          "zh": "4"
        },
        {
          "en": "3",
          "zh": "3"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "x=2+λ=5 implies λ=3.",
        "zh": "x=2+λ=5，故 λ=3。"
      }
    },
    {
      "id": "c06-t02-q04",
      "question": {
        "en": "Find the magnitude of the direction vector of r=(3, 2, 1)+λ(1, 3, 2).",
        "zh": "求直线 r=(3, 2, 1)+λ(1, 3, 2) 方向向量的模。"
      },
      "options": [
        {
          "en": "sqrt(14)",
          "zh": "sqrt(14)"
        },
        {
          "en": "-1 + sqrt(14)",
          "zh": "-1 + sqrt(14)"
        },
        {
          "en": "-sqrt(14)",
          "zh": "-sqrt(14)"
        },
        {
          "en": "1 + sqrt(14)",
          "zh": "1 + sqrt(14)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "|d|=√(1+9+4)=sqrt(14).",
        "zh": "|d|=√(1+9+4)=sqrt(14)。"
      }
    },
    {
      "id": "c06-t02-q05",
      "question": {
        "en": "Lines r=(4, 2, 0)+λ(1, 2, 3) and r=(-2, 10, 2)+μ(2, -1, 1) intersect. Find λ.",
        "zh": "直线 r=(4, 2, 0)+λ(1, 2, 3) 与 r=(-2, 10, 2)+μ(2, -1, 1) 相交，求 λ。"
      },
      "options": [
        {
          "en": "1",
          "zh": "1"
        },
        {
          "en": "3",
          "zh": "3"
        },
        {
          "en": "-2",
          "zh": "-2"
        },
        {
          "en": "2",
          "zh": "2"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Equate coordinates and solve the first two equations: λ=2, μ=4. Substitution gives the same point (6, 6, 6) in all three coordinates.",
        "zh": "联立前两个坐标方程得 λ=2、μ=4；代入验证三个坐标均为 (6, 6, 6)。"
      }
    },
    {
      "id": "c06-t02-q06",
      "question": {
        "en": "Line r=(5, 2, 1)+λ(1, 5, 2). At x=8, find λ.",
        "zh": "直线 r=(5, 2, 1)+λ(1, 5, 2)，当 x=8 时求 λ。"
      },
      "options": [
        {
          "en": "2",
          "zh": "2"
        },
        {
          "en": "-3",
          "zh": "-3"
        },
        {
          "en": "4",
          "zh": "4"
        },
        {
          "en": "3",
          "zh": "3"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "x=5+λ=8 implies λ=3.",
        "zh": "x=5+λ=8，故 λ=3。"
      }
    },
    {
      "id": "c06-t02-q07",
      "question": {
        "en": "Find the magnitude of the direction vector of r=(6, 2, 1)+λ(1, 6, 2).",
        "zh": "求直线 r=(6, 2, 1)+λ(1, 6, 2) 方向向量的模。"
      },
      "options": [
        {
          "en": "-1 + sqrt(41)",
          "zh": "-1 + sqrt(41)"
        },
        {
          "en": "-sqrt(41)",
          "zh": "-sqrt(41)"
        },
        {
          "en": "sqrt(41)",
          "zh": "sqrt(41)"
        },
        {
          "en": "1 + sqrt(41)",
          "zh": "1 + sqrt(41)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "|d|=√(1+36+4)=sqrt(41).",
        "zh": "|d|=√(1+36+4)=sqrt(41)。"
      }
    },
    {
      "id": "c06-t02-q08",
      "question": {
        "en": "Line r=(7, 2, 1)+λ(1, 7, 2). Find coordinate 1 at λ=3.",
        "zh": "直线 r=(7, 2, 1)+λ(1, 7, 2)，λ=3 时求第 1 个坐标。"
      },
      "options": [
        {
          "en": "-10",
          "zh": "-10"
        },
        {
          "en": "9",
          "zh": "9"
        },
        {
          "en": "11",
          "zh": "11"
        },
        {
          "en": "10",
          "zh": "10"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Substitute λ=3: r=(10, 23, 7), so 10.",
        "zh": "代入 λ=3，得 r=(10, 23, 7)，故为 10。"
      }
    },
    {
      "id": "c06-t02-q09",
      "question": {
        "en": "Line r=(8, 2, 1)+λ(1, 8, 2). At x=11, find λ.",
        "zh": "直线 r=(8, 2, 1)+λ(1, 8, 2)，当 x=11 时求 λ。"
      },
      "options": [
        {
          "en": "3",
          "zh": "3"
        },
        {
          "en": "4",
          "zh": "4"
        },
        {
          "en": "-3",
          "zh": "-3"
        },
        {
          "en": "2",
          "zh": "2"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "x=8+λ=11 implies λ=3.",
        "zh": "x=8+λ=11，故 λ=3。"
      }
    },
    {
      "id": "c06-t02-q10",
      "question": {
        "en": "Lines r=(2, 3, 0)+λ(1, 2, 3) and r=(1, 11, 7)+μ(2, -1, 1) intersect. Find λ.",
        "zh": "直线 r=(2, 3, 0)+λ(1, 2, 3) 与 r=(1, 11, 7)+μ(2, -1, 1) 相交，求 λ。"
      },
      "options": [
        {
          "en": "4",
          "zh": "4"
        },
        {
          "en": "3",
          "zh": "3"
        },
        {
          "en": "2",
          "zh": "2"
        },
        {
          "en": "-3",
          "zh": "-3"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Equate coordinates and solve the first two equations: λ=3, μ=2. Substitution gives the same point (5, 9, 9) in all three coordinates.",
        "zh": "联立前两个坐标方程得 λ=3、μ=2；代入验证三个坐标均为 (5, 9, 9)。"
      }
    },
    {
      "id": "c06-t02-q11",
      "question": {
        "en": "Line r=(3, 3, 1)+λ(1, 3, 3). Find coordinate 1 at λ=4.",
        "zh": "直线 r=(3, 3, 1)+λ(1, 3, 3)，λ=4 时求第 1 个坐标。"
      },
      "options": [
        {
          "en": "-7",
          "zh": "-7"
        },
        {
          "en": "8",
          "zh": "8"
        },
        {
          "en": "7",
          "zh": "7"
        },
        {
          "en": "6",
          "zh": "6"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Substitute λ=4: r=(7, 15, 13), so 7.",
        "zh": "代入 λ=4，得 r=(7, 15, 13)，故为 7。"
      }
    },
    {
      "id": "c06-t02-q12",
      "question": {
        "en": "Line r=(4, 3, 1)+λ(1, 4, 3). At x=8, find λ.",
        "zh": "直线 r=(4, 3, 1)+λ(1, 4, 3)，当 x=8 时求 λ。"
      },
      "options": [
        {
          "en": "3",
          "zh": "3"
        },
        {
          "en": "-4",
          "zh": "-4"
        },
        {
          "en": "5",
          "zh": "5"
        },
        {
          "en": "4",
          "zh": "4"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "x=4+λ=8 implies λ=4.",
        "zh": "x=4+λ=8，故 λ=4。"
      }
    },
    {
      "id": "c06-t02-q13",
      "question": {
        "en": "Find the magnitude of the direction vector of r=(5, 3, 1)+λ(1, 5, 3).",
        "zh": "求直线 r=(5, 3, 1)+λ(1, 5, 3) 方向向量的模。"
      },
      "options": [
        {
          "en": "sqrt(35)",
          "zh": "sqrt(35)"
        },
        {
          "en": "-1 + sqrt(35)",
          "zh": "-1 + sqrt(35)"
        },
        {
          "en": "-sqrt(35)",
          "zh": "-sqrt(35)"
        },
        {
          "en": "1 + sqrt(35)",
          "zh": "1 + sqrt(35)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "|d|=√(1+25+9)=sqrt(35).",
        "zh": "|d|=√(1+25+9)=sqrt(35)。"
      }
    },
    {
      "id": "c06-t02-q14",
      "question": {
        "en": "Line r=(6, 3, 1)+λ(1, 6, 3). Find coordinate 1 at λ=4.",
        "zh": "直线 r=(6, 3, 1)+λ(1, 6, 3)，λ=4 时求第 1 个坐标。"
      },
      "options": [
        {
          "en": "11",
          "zh": "11"
        },
        {
          "en": "10",
          "zh": "10"
        },
        {
          "en": "9",
          "zh": "9"
        },
        {
          "en": "-10",
          "zh": "-10"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Substitute λ=4: r=(10, 27, 13), so 10.",
        "zh": "代入 λ=4，得 r=(10, 27, 13)，故为 10。"
      }
    },
    {
      "id": "c06-t02-q15",
      "question": {
        "en": "Lines r=(7, 3, 0)+λ(1, 2, 3) and r=(-4, 16, 2)+μ(2, -1, 1) intersect. Find λ.",
        "zh": "直线 r=(7, 3, 0)+λ(1, 2, 3) 与 r=(-4, 16, 2)+μ(2, -1, 1) 相交，求 λ。"
      },
      "options": [
        {
          "en": "3",
          "zh": "3"
        },
        {
          "en": "-3",
          "zh": "-3"
        },
        {
          "en": "2",
          "zh": "2"
        },
        {
          "en": "4",
          "zh": "4"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Equate coordinates and solve the first two equations: λ=3, μ=7. Substitution gives the same point (10, 9, 9) in all three coordinates.",
        "zh": "联立前两个坐标方程得 λ=3、μ=7；代入验证三个坐标均为 (10, 9, 9)。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Vector equation of a line",
        "zh": "1. 直线的向量方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Line r=(5, 5, 1)+λ(1, 5, 5). At x=11, find λ.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>直线 r=(5, 5, 1)+λ(1, 5, 5)，当 x=11 时求 λ。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\mathbf r=\\mathbf a+\\lambda\\mathbf d,\\quad \\lambda\\in\\mathbb R\\)</p><p>x=5+λ=11 implies λ=6.</p><p><b>Answer: 6</b></p>",
        "zh": "<p><b>方法:</b> \\(\\mathbf r=\\mathbf a+\\lambda\\mathbf d,\\quad \\lambda\\in\\mathbb R\\)</p><p>x=5+λ=11，故 λ=6。</p><p><b>答案: 6</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Vector equation of a line",
        "zh": "2. 直线的向量方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find the magnitude of the direction vector of r=(6, 5, 1)+λ(1, 6, 5).</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求直线 r=(6, 5, 1)+λ(1, 6, 5) 方向向量的模。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\mathbf r=\\mathbf a+\\lambda\\mathbf d,\\quad \\lambda\\in\\mathbb R\\)</p><p>|d|=√(1+36+25)=sqrt(62).</p><p><b>Answer: sqrt(62)</b></p>",
        "zh": "<p><b>方法:</b> \\(\\mathbf r=\\mathbf a+\\lambda\\mathbf d,\\quad \\lambda\\in\\mathbb R\\)</p><p>|d|=√(1+36+25)=sqrt(62)。</p><p><b>答案: sqrt(62)</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Vector equation of a line",
        "zh": "3. 直线的向量方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Line r=(7, 5, 1)+λ(1, 7, 5). Find coordinate 1 at λ=6.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>直线 r=(7, 5, 1)+λ(1, 7, 5)，λ=6 时求第 1 个坐标。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\mathbf r=\\mathbf a+\\lambda\\mathbf d,\\quad \\lambda\\in\\mathbb R\\)</p><p>Substitute λ=6: r=(13, 47, 31), so 13.</p><p><b>Answer: 13</b></p>",
        "zh": "<p><b>方法:</b> \\(\\mathbf r=\\mathbf a+\\lambda\\mathbf d,\\quad \\lambda\\in\\mathbb R\\)</p><p>代入 λ=6，得 r=(13, 47, 31)，故为 13。</p><p><b>答案: 13</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Vector equation of a line",
        "zh": "4. 直线的向量方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Lines r=(8, 5, 0)+λ(1, 2, 3) and r=(-3, 23, 7)+μ(2, -1, 1) intersect. Find λ.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>直线 r=(8, 5, 0)+λ(1, 2, 3) 与 r=(-3, 23, 7)+μ(2, -1, 1) 相交，求 λ。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\mathbf r=\\mathbf a+\\lambda\\mathbf d,\\quad \\lambda\\in\\mathbb R\\)</p><p>Equate coordinates and solve the first two equations: λ=5, μ=8. Substitution gives the same point (13, 15, 15) in all three coordinates.</p><p><b>Answer: 5</b></p>",
        "zh": "<p><b>方法:</b> \\(\\mathbf r=\\mathbf a+\\lambda\\mathbf d,\\quad \\lambda\\in\\mathbb R\\)</p><p>联立前两个坐标方程得 λ=5、μ=8；代入验证三个坐标均为 (13, 15, 15)。</p><p><b>答案: 5</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Vector equation of a line",
        "zh": "5. 直线的向量方程"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find the magnitude of the direction vector of r=(2, 1, 1)+λ(1, 2, 1).</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求直线 r=(2, 1, 1)+λ(1, 2, 1) 方向向量的模。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\mathbf r=\\mathbf a+\\lambda\\mathbf d,\\quad \\lambda\\in\\mathbb R\\)</p><p>|d|=√(1+4+1)=sqrt(6).</p><p><b>Answer: sqrt(6)</b></p>",
        "zh": "<p><b>方法:</b> \\(\\mathbf r=\\mathbf a+\\lambda\\mathbf d,\\quad \\lambda\\in\\mathbb R\\)</p><p>|d|=√(1+4+1)=sqrt(6)。</p><p><b>答案: sqrt(6)</b></p>"
      }
    }
  ],
  "references": []
};
