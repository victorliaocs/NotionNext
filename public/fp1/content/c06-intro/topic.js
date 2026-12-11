window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c06-intro"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c06-t01). It is not this FP1 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c06-t01）视频，并非本节 FP1 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Why do we need vectors? · Explore 1",
        "zh": "为什么需要向量？ · 探究 1"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Eight adjustable scenarios with mathematical visualisation and worked reasoning.",
        "zh": "八组可切换参数情境，配数学图形及计算推理。"
      }
    }
  ],
  "notes": {
    "en": "<h2>Why do we need vectors?</h2><h3>01 · Learning objectives</h3><ul><li>Explain and apply The vector product rule.</li><li>Explain and apply Vector equation of a line.</li><li>Explain and apply Planes.</li></ul><h3>02 · Core concepts and derivation</h3><h4>6.1 The vector product rule</h4><p>The cross product of two three-dimensional vectors is perpendicular to both. Its magnitude gives the parallelogram area, with direction given by the right-hand rule.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\mathbf a\\times\\mathbf b=(a_2b_3-a_3b_2,a_3b_1-a_1b_3,a_1b_2-a_2b_1),\\quad |\\mathbf a\\times\\mathbf b|=|a||b|\\sin\\theta\\)</div><h4>6.2 Vector equation of a line</h4><p>A line through position vector a with nonzero direction d has parameter λ. To intersect lines solve coordinate equations simultaneously and verify every coordinate; nonparallel lines in 3D can be skew.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\mathbf r=\\mathbf a+\\lambda\\mathbf d,\\quad \\lambda\\in\\mathbb R\\)</div><h4>6.3 Planes</h4><p>A plane is determined by a point and a nonzero normal vector, or by a point and two nonparallel in-plane directions. Substitute a line into the plane equation to find the intersection.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\mathbf n\\cdot(\\mathbf r-\\mathbf a)=0,\\quad ax+by+cz=d;\\quad D=\\frac{|ax_0+by_0+cz_0-d|}{\\sqrt{a^2+b^2+c^2}}\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>For a=(2, 1, 1), b=(1, 2, 1), find component 1 of a×b.</p><p>Expand the determinant: a×b=(-1, -1, 3). Hence -1.</p><p><b>Answer: -1</b></p><h4>Example 2</h4><p>Line r=(2, 1, 1)+λ(1, 2, 1). Find coordinate 1 at λ=2.</p><p>Substitute λ=2: r=(4, 5, 3), so 4.</p><p><b>Answer: 4</b></p><h4>Example 3</h4><p>Plane with normal (2, 1, 1) passes through (1, 2, 1). Find d in 2x+1y+z=d.</p><p>d=n·p=2·1+1·2+1=5.</p><p><b>Answer: 5</b></p><h3>04 · Common errors</h3><ul><li>The order matters: b×a=−a×b.</li><li>Two matching coordinates alone do not prove intersection in 3D.</li><li>The normal vector is perpendicular to the plane, not parallel to it.</li></ul><h3>05 · Independent practice</h3><p>Try the two learning modes: interactive exploration and one-question-at-a-time mastery practice. Then complete the original exam-style questions without looking at the solutions. Source alignment: textbook contents only.</p>",
    "zh": "<h2>为什么需要向量？</h2><h3>01 · 学习目标</h3><ul><li>理解并运用向量积（叉积）。</li><li>理解并运用直线的向量方程。</li><li>理解并运用平面。</li></ul><h3>02 · 核心知识与推导思路</h3><h4>6.1 向量积（叉积）</h4><p>三维向量叉积垂直于两个向量，模长为平行四边形面积，方向遵循右手定则。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\mathbf a\\times\\mathbf b=(a_2b_3-a_3b_2,a_3b_1-a_1b_3,a_1b_2-a_2b_1),\\quad |\\mathbf a\\times\\mathbf b|=|a||b|\\sin\\theta\\)</div><h4>6.2 直线的向量方程</h4><p>过位置向量 a、方向向量 d≠0 的直线以 λ 为参数；联立坐标方程并验证所有坐标。三维不平行直线可能异面。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\mathbf r=\\mathbf a+\\lambda\\mathbf d,\\quad \\lambda\\in\\mathbb R\\)</div><h4>6.3 平面</h4><p>一个点与非零法向量，或一个点与两个不平行的面内方向确定平面。将直线代入平面方程求交点。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\mathbf n\\cdot(\\mathbf r-\\mathbf a)=0,\\quad ax+by+cz=d;\\quad D=\\frac{|ax_0+by_0+cz_0-d|}{\\sqrt{a^2+b^2+c^2}}\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>a=(2, 1, 1)，b=(1, 2, 1)，求 a×b 的第 1 个分量。</p><p>按行列式展开得 a×b=(-1, -1, 3)，故为 -1。</p><p><b>答案: -1</b></p><h4>例题 2</h4><p>直线 r=(2, 1, 1)+λ(1, 2, 1)，λ=2 时求第 1 个坐标。</p><p>代入 λ=2，得 r=(4, 5, 3)，故为 4。</p><p><b>答案: 4</b></p><h4>例题 3</h4><p>法向量为 (2, 1, 1) 的平面过 (1, 2, 1)，求 2x+1y+z=d 中的 d。</p><p>d=n·p=2·1+1·2+1=5。</p><p><b>答案: 5</b></p><h3>04 · 常见错误</h3><ul><li>叉积顺序重要：b×a=−a×b。</li><li>三维中仅两个坐标相同不能证明相交。</li><li>法向量垂直于平面，而非平行于平面。</li></ul><h3>05 · 自主练习</h3><p>先通过互动实验探究，再逐题完成错题循环测评。独立做完原创考试风格练习后再看解析。教材依据仅为所提供的目录。</p>"
  },
  "quiz": [
    {
      "id": "c06-intro-q01",
      "question": {
        "en": "What is a×a?",
        "zh": "a×a 等于？"
      },
      "options": [
        {
          "en": "Zero vector",
          "zh": "零向量"
        },
        {
          "en": "−a",
          "zh": "−a"
        },
        {
          "en": "a",
          "zh": "a"
        },
        {
          "en": "|a|²",
          "zh": "|a|²"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "The cross product of two three-dimensional vectors is perpendicular to both. Its magnitude gives the parallelogram area, with direction given by the right-hand rule. The order matters: b×a=−a×b.",
        "zh": "三维向量叉积垂直于两个向量，模长为平行四边形面积，方向遵循右手定则。 叉积顺序重要：b×a=−a×b。"
      }
    },
    {
      "id": "c06-intro-q02",
      "question": {
        "en": "What must the direction vector of a line satisfy?",
        "zh": "直线方向向量必须满足？"
      },
      "options": [
        {
          "en": "|d|=1 only",
          "zh": "只能为单位向量"
        },
        {
          "en": "d≠0",
          "zh": "d≠0"
        },
        {
          "en": "d=0",
          "zh": "d=0"
        },
        {
          "en": "All components positive",
          "zh": "分量全正"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "A line through position vector a with nonzero direction d has parameter λ. To intersect lines solve coordinate equations simultaneously and verify every coordinate; nonparallel lines in 3D can be skew. Two matching coordinates alone do not prove intersection in 3D.",
        "zh": "过位置向量 a、方向向量 d≠0 的直线以 λ 为参数；联立坐标方程并验证所有坐标。三维不平行直线可能异面。 三维中仅两个坐标相同不能证明相交。"
      }
    },
    {
      "id": "c06-intro-q03",
      "question": {
        "en": "What vector is normal to ax+by+cz=d?",
        "zh": "平面 ax+by+cz=d 的法向量？"
      },
      "options": [
        {
          "en": "(a,b,d)",
          "zh": "(a,b,d)"
        },
        {
          "en": "(a,b,c)",
          "zh": "(a,b,c)"
        },
        {
          "en": "(b,c,d)",
          "zh": "(b,c,d)"
        },
        {
          "en": "(x,y,z)",
          "zh": "(x,y,z)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "A plane is determined by a point and a nonzero normal vector, or by a point and two nonparallel in-plane directions. Substitute a line into the plane equation to find the intersection. The normal vector is perpendicular to the plane, not parallel to it.",
        "zh": "一个点与非零法向量，或一个点与两个不平行的面内方向确定平面。将直线代入平面方程求交点。 法向量垂直于平面，而非平行于平面。"
      }
    },
    {
      "id": "c06-intro-q04",
      "question": {
        "en": "For a=(4, 3, 1), b=(1, 4, 3), find component 2 of a×b.",
        "zh": "a=(4, 3, 1)，b=(1, 4, 3)，求 a×b 的第 2 个分量。"
      },
      "options": [
        {
          "en": "11",
          "zh": "11"
        },
        {
          "en": "-10",
          "zh": "-10"
        },
        {
          "en": "-11",
          "zh": "-11"
        },
        {
          "en": "-12",
          "zh": "-12"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Expand the determinant: a×b=(5, -11, 13). Hence -11.",
        "zh": "按行列式展开得 a×b=(5, -11, 13)，故为 -11。"
      }
    },
    {
      "id": "c06-intro-q05",
      "question": {
        "en": "Line r=(4, 3, 1)+λ(1, 4, 3). At x=8, find λ.",
        "zh": "直线 r=(4, 3, 1)+λ(1, 4, 3)，当 x=8 时求 λ。"
      },
      "options": [
        {
          "en": "5",
          "zh": "5"
        },
        {
          "en": "-4",
          "zh": "-4"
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
      "correct": 2,
      "explanation": {
        "en": "x=4+λ=8 implies λ=4.",
        "zh": "x=4+λ=8，故 λ=4。"
      }
    },
    {
      "id": "c06-intro-q06",
      "question": {
        "en": "Find z at x=4, y=3 on plane 4x+3y+z=19.",
        "zh": "求平面 4x+3y+z=19 上 x=4、y=3 时的 z。"
      },
      "options": [
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "-7",
          "zh": "-7"
        },
        {
          "en": "-6",
          "zh": "-6"
        },
        {
          "en": "-5",
          "zh": "-5"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "z=19−16−9=-6.",
        "zh": "z=19−16−9=-6。"
      }
    },
    {
      "id": "c06-intro-q07",
      "question": {
        "en": "For a=(5, 3, 1), b=(1, 5, 3), find component 3 of a×b.",
        "zh": "a=(5, 3, 1)，b=(1, 5, 3)，求 a×b 的第 3 个分量。"
      },
      "options": [
        {
          "en": "22",
          "zh": "22"
        },
        {
          "en": "-22",
          "zh": "-22"
        },
        {
          "en": "21",
          "zh": "21"
        },
        {
          "en": "23",
          "zh": "23"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Expand the determinant: a×b=(4, -14, 22). Hence 22.",
        "zh": "按行列式展开得 a×b=(4, -14, 22)，故为 22。"
      }
    },
    {
      "id": "c06-intro-q08",
      "question": {
        "en": "Find the magnitude of the direction vector of r=(5, 3, 1)+λ(1, 5, 3).",
        "zh": "求直线 r=(5, 3, 1)+λ(1, 5, 3) 方向向量的模。"
      },
      "options": [
        {
          "en": "1 + sqrt(35)",
          "zh": "1 + sqrt(35)"
        },
        {
          "en": "sqrt(35)",
          "zh": "sqrt(35)"
        },
        {
          "en": "-sqrt(35)",
          "zh": "-sqrt(35)"
        },
        {
          "en": "-1 + sqrt(35)",
          "zh": "-1 + sqrt(35)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "|d|=√(1+25+9)=sqrt(35).",
        "zh": "|d|=√(1+25+9)=sqrt(35)。"
      }
    },
    {
      "id": "c06-intro-q09",
      "question": {
        "en": "Find the perpendicular distance from the origin to plane 5x+3y+z=23.",
        "zh": "求原点到平面 5x+3y+z=23 的垂直距离。"
      },
      "options": [
        {
          "en": "23·sqrt(35)/35",
          "zh": "23·sqrt(35)/35"
        },
        {
          "en": "-23·sqrt(35)/35",
          "zh": "-23·sqrt(35)/35"
        },
        {
          "en": "-1 + 23·sqrt(35)/35",
          "zh": "-1 + 23·sqrt(35)/35"
        },
        {
          "en": "1 + 23·sqrt(35)/35",
          "zh": "1 + 23·sqrt(35)/35"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "D=|23|/√(25+9+1)=23*sqrt(35)/35.",
        "zh": "D=|23|/√(25+9+1)=23*sqrt(35)/35。"
      }
    },
    {
      "id": "c06-intro-q10",
      "question": {
        "en": "For a=(6, 3, 1), b=(1, 6, 3), find component 1 of a×b.",
        "zh": "a=(6, 3, 1)，b=(1, 6, 3)，求 a×b 的第 1 个分量。"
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
        "en": "Expand the determinant: a×b=(3, -17, 33). Hence 3.",
        "zh": "按行列式展开得 a×b=(3, -17, 33)，故为 3。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. The vector product rule",
        "zh": "1. 向量积（叉积）"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For a=(8, 1, 1), b=(1, 8, 1), find component 3 of a×b.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>a=(8, 1, 1)，b=(1, 8, 1)，求 a×b 的第 3 个分量。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\mathbf a\\times\\mathbf b=(a_2b_3-a_3b_2,a_3b_1-a_1b_3,a_1b_2-a_2b_1),\\quad |\\mathbf a\\times\\mathbf b|=|a||b|\\sin\\theta\\)</p><p>Expand the determinant: a×b=(-7, -7, 63). Hence 63.</p><p><b>Answer: 63</b></p>",
        "zh": "<p><b>方法:</b> \\(\\mathbf a\\times\\mathbf b=(a_2b_3-a_3b_2,a_3b_1-a_1b_3,a_1b_2-a_2b_1),\\quad |\\mathbf a\\times\\mathbf b|=|a||b|\\sin\\theta\\)</p><p>按行列式展开得 a×b=(-7, -7, 63)，故为 63。</p><p><b>答案: 63</b></p>"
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
        "en": "<p>Line r=(2, 2, 1)+λ(1, 2, 2). Find coordinate 1 at λ=3.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>直线 r=(2, 2, 1)+λ(1, 2, 2)，λ=3 时求第 1 个坐标。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\mathbf r=\\mathbf a+\\lambda\\mathbf d,\\quad \\lambda\\in\\mathbb R\\)</p><p>Substitute λ=3: r=(5, 8, 7), so 5.</p><p><b>Answer: 5</b></p>",
        "zh": "<p><b>方法:</b> \\(\\mathbf r=\\mathbf a+\\lambda\\mathbf d,\\quad \\lambda\\in\\mathbb R\\)</p><p>代入 λ=3，得 r=(5, 8, 7)，故为 5。</p><p><b>答案: 5</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Planes",
        "zh": "3. 平面"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find z at x=3, y=2 on plane 3x+2y+z=11.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求平面 3x+2y+z=11 上 x=3、y=2 时的 z。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\mathbf n\\cdot(\\mathbf r-\\mathbf a)=0,\\quad ax+by+cz=d;\\quad D=\\frac{|ax_0+by_0+cz_0-d|}{\\sqrt{a^2+b^2+c^2}}\\)</p><p>z=11−9−4=-2.</p><p><b>Answer: -2</b></p>",
        "zh": "<p><b>方法:</b> \\(\\mathbf n\\cdot(\\mathbf r-\\mathbf a)=0,\\quad ax+by+cz=d;\\quad D=\\frac{|ax_0+by_0+cz_0-d|}{\\sqrt{a^2+b^2+c^2}}\\)</p><p>z=11−9−4=-2。</p><p><b>答案: -2</b></p>"
      }
    }
  ],
  "references": []
};
