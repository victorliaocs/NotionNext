window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c06-review"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c07-t01). It is not this FP1 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c07-t01）视频，并非本节 FP1 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "End-of-chapter review exercise 6 · Explore 1",
        "zh": "第 6 章章末复习 · 探究 1"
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
    "en": "<h2>End-of-chapter review exercise 6</h2><h3>01 · Learning objectives</h3><ul><li>Explain and apply The vector product rule.</li><li>Explain and apply Vector equation of a line.</li><li>Explain and apply Planes.</li></ul><h3>02 · Core concepts and derivation</h3><h4>6.1 The vector product rule</h4><p>The cross product of two three-dimensional vectors is perpendicular to both. Its magnitude gives the parallelogram area, with direction given by the right-hand rule.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\mathbf a\\times\\mathbf b=(a_2b_3-a_3b_2,a_3b_1-a_1b_3,a_1b_2-a_2b_1),\\quad |\\mathbf a\\times\\mathbf b|=|a||b|\\sin\\theta\\)</div><h4>6.2 Vector equation of a line</h4><p>A line through position vector a with nonzero direction d has parameter λ. To intersect lines solve coordinate equations simultaneously and verify every coordinate; nonparallel lines in 3D can be skew.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\mathbf r=\\mathbf a+\\lambda\\mathbf d,\\quad \\lambda\\in\\mathbb R\\)</div><h4>6.3 Planes</h4><p>A plane is determined by a point and a nonzero normal vector, or by a point and two nonparallel in-plane directions. Substitute a line into the plane equation to find the intersection.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\mathbf n\\cdot(\\mathbf r-\\mathbf a)=0,\\quad ax+by+cz=d;\\quad D=\\frac{|ax_0+by_0+cz_0-d|}{\\sqrt{a^2+b^2+c^2}}\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>For a=(6, 1, 1), b=(1, 6, 1), find component 2 of a×b.</p><p>Expand the determinant: a×b=(-5, -5, 35). Hence -5.</p><p><b>Answer: -5</b></p><h4>Example 2</h4><p>Lines r=(6, 1, 0)+λ(1, 2, 3) and r=(-5, 9, -3)+μ(2, -1, 1) intersect. Find λ.</p><p>Equate coordinates and solve the first two equations: λ=1, μ=6. Substitution gives the same point (7, 3, 3) in all three coordinates.</p><p><b>Answer: 1</b></p><h4>Example 3</h4><p>Find λ at the intersection of r=(6, 1, 1)+λ(1, 1, 1) with x+2y+3z=53.</p><p>Substitute: 11+6λ=53. Hence λ=7, intersection=(13, 8, 8).</p><p><b>Answer: 7</b></p><h3>04 · Common errors</h3><ul><li>The order matters: b×a=−a×b.</li><li>Two matching coordinates alone do not prove intersection in 3D.</li><li>The normal vector is perpendicular to the plane, not parallel to it.</li></ul><h3>05 · Independent practice</h3><p>Try the two learning modes: interactive exploration and one-question-at-a-time mastery practice. Then complete the original exam-style questions without looking at the solutions. Source alignment: textbook contents only.</p>",
    "zh": "<h2>第 6 章章末复习</h2><h3>01 · 学习目标</h3><ul><li>理解并运用向量积（叉积）。</li><li>理解并运用直线的向量方程。</li><li>理解并运用平面。</li></ul><h3>02 · 核心知识与推导思路</h3><h4>6.1 向量积（叉积）</h4><p>三维向量叉积垂直于两个向量，模长为平行四边形面积，方向遵循右手定则。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\mathbf a\\times\\mathbf b=(a_2b_3-a_3b_2,a_3b_1-a_1b_3,a_1b_2-a_2b_1),\\quad |\\mathbf a\\times\\mathbf b|=|a||b|\\sin\\theta\\)</div><h4>6.2 直线的向量方程</h4><p>过位置向量 a、方向向量 d≠0 的直线以 λ 为参数；联立坐标方程并验证所有坐标。三维不平行直线可能异面。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\mathbf r=\\mathbf a+\\lambda\\mathbf d,\\quad \\lambda\\in\\mathbb R\\)</div><h4>6.3 平面</h4><p>一个点与非零法向量，或一个点与两个不平行的面内方向确定平面。将直线代入平面方程求交点。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\mathbf n\\cdot(\\mathbf r-\\mathbf a)=0,\\quad ax+by+cz=d;\\quad D=\\frac{|ax_0+by_0+cz_0-d|}{\\sqrt{a^2+b^2+c^2}}\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>a=(6, 1, 1)，b=(1, 6, 1)，求 a×b 的第 2 个分量。</p><p>按行列式展开得 a×b=(-5, -5, 35)，故为 -5。</p><p><b>答案: -5</b></p><h4>例题 2</h4><p>直线 r=(6, 1, 0)+λ(1, 2, 3) 与 r=(-5, 9, -3)+μ(2, -1, 1) 相交，求 λ。</p><p>联立前两个坐标方程得 λ=1、μ=6；代入验证三个坐标均为 (7, 3, 3)。</p><p><b>答案: 1</b></p><h4>例题 3</h4><p>求直线 r=(6, 1, 1)+λ(1, 1, 1) 与平面 x+2y+3z=53 交点的 λ。</p><p>代入得 11+6λ=53，故 λ=7，交点=(13, 8, 8)。</p><p><b>答案: 7</b></p><h3>04 · 常见错误</h3><ul><li>叉积顺序重要：b×a=−a×b。</li><li>三维中仅两个坐标相同不能证明相交。</li><li>法向量垂直于平面，而非平行于平面。</li></ul><h3>05 · 自主练习</h3><p>先通过互动实验探究，再逐题完成错题循环测评。独立做完原创考试风格练习后再看解析。教材依据仅为所提供的目录。</p>"
  },
  "quiz": [
    {
      "id": "c06-review-q01",
      "question": {
        "en": "What is a×a?",
        "zh": "a×a 等于？"
      },
      "options": [
        {
          "en": "−a",
          "zh": "−a"
        },
        {
          "en": "Zero vector",
          "zh": "零向量"
        },
        {
          "en": "|a|²",
          "zh": "|a|²"
        },
        {
          "en": "a",
          "zh": "a"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The cross product of two three-dimensional vectors is perpendicular to both. Its magnitude gives the parallelogram area, with direction given by the right-hand rule. The order matters: b×a=−a×b.",
        "zh": "三维向量叉积垂直于两个向量，模长为平行四边形面积，方向遵循右手定则。 叉积顺序重要：b×a=−a×b。"
      }
    },
    {
      "id": "c06-review-q02",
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
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "A line through position vector a with nonzero direction d has parameter λ. To intersect lines solve coordinate equations simultaneously and verify every coordinate; nonparallel lines in 3D can be skew. Two matching coordinates alone do not prove intersection in 3D.",
        "zh": "过位置向量 a、方向向量 d≠0 的直线以 λ 为参数；联立坐标方程并验证所有坐标。三维不平行直线可能异面。 三维中仅两个坐标相同不能证明相交。"
      }
    },
    {
      "id": "c06-review-q03",
      "question": {
        "en": "What vector is normal to ax+by+cz=d?",
        "zh": "平面 ax+by+cz=d 的法向量？"
      },
      "options": [
        {
          "en": "(x,y,z)",
          "zh": "(x,y,z)"
        },
        {
          "en": "(a,b,d)",
          "zh": "(a,b,d)"
        },
        {
          "en": "(b,c,d)",
          "zh": "(b,c,d)"
        },
        {
          "en": "(a,b,c)",
          "zh": "(a,b,c)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "A plane is determined by a point and a nonzero normal vector, or by a point and two nonparallel in-plane directions. Substitute a line into the plane equation to find the intersection. The normal vector is perpendicular to the plane, not parallel to it.",
        "zh": "一个点与非零法向量，或一个点与两个不平行的面内方向确定平面。将直线代入平面方程求交点。 法向量垂直于平面，而非平行于平面。"
      }
    },
    {
      "id": "c06-review-q04",
      "question": {
        "en": "For a=(7, 4, 1), b=(1, 7, 4), find component 3 of a×b.",
        "zh": "a=(7, 4, 1)，b=(1, 7, 4)，求 a×b 的第 3 个分量。"
      },
      "options": [
        {
          "en": "-45",
          "zh": "-45"
        },
        {
          "en": "44",
          "zh": "44"
        },
        {
          "en": "45",
          "zh": "45"
        },
        {
          "en": "46",
          "zh": "46"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Expand the determinant: a×b=(9, -27, 45). Hence 45.",
        "zh": "按行列式展开得 a×b=(9, -27, 45)，故为 45。"
      }
    },
    {
      "id": "c06-review-q05",
      "question": {
        "en": "Find the magnitude of the direction vector of r=(7, 4, 1)+λ(1, 7, 4).",
        "zh": "求直线 r=(7, 4, 1)+λ(1, 7, 4) 方向向量的模。"
      },
      "options": [
        {
          "en": "sqrt(66)",
          "zh": "sqrt(66)"
        },
        {
          "en": "-sqrt(66)",
          "zh": "-sqrt(66)"
        },
        {
          "en": "1 + sqrt(66)",
          "zh": "1 + sqrt(66)"
        },
        {
          "en": "-1 + sqrt(66)",
          "zh": "-1 + sqrt(66)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "|d|=√(1+49+16)=sqrt(66).",
        "zh": "|d|=√(1+49+16)=sqrt(66)。"
      }
    },
    {
      "id": "c06-review-q06",
      "question": {
        "en": "Find the perpendicular distance from the origin to plane 7x+4y+z=39.",
        "zh": "求原点到平面 7x+4y+z=39 的垂直距离。"
      },
      "options": [
        {
          "en": "-13·sqrt(66)/22",
          "zh": "-13·sqrt(66)/22"
        },
        {
          "en": "-1 + 13·sqrt(66)/22",
          "zh": "-1 + 13·sqrt(66)/22"
        },
        {
          "en": "13·sqrt(66)/22",
          "zh": "13·sqrt(66)/22"
        },
        {
          "en": "1 + 13·sqrt(66)/22",
          "zh": "1 + 13·sqrt(66)/22"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "D=|39|/√(49+16+1)=13*sqrt(66)/22.",
        "zh": "D=|39|/√(49+16+1)=13*sqrt(66)/22。"
      }
    },
    {
      "id": "c06-review-q07",
      "question": {
        "en": "For a=(8, 4, 1), b=(1, 8, 4), find component 1 of a×b.",
        "zh": "a=(8, 4, 1)，b=(1, 8, 4)，求 a×b 的第 1 个分量。"
      },
      "options": [
        {
          "en": "9",
          "zh": "9"
        },
        {
          "en": "8",
          "zh": "8"
        },
        {
          "en": "-8",
          "zh": "-8"
        },
        {
          "en": "7",
          "zh": "7"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Expand the determinant: a×b=(8, -31, 60). Hence 8.",
        "zh": "按行列式展开得 a×b=(8, -31, 60)，故为 8。"
      }
    },
    {
      "id": "c06-review-q08",
      "question": {
        "en": "Line r=(8, 4, 1)+λ(1, 8, 4). Find coordinate 1 at λ=5.",
        "zh": "直线 r=(8, 4, 1)+λ(1, 8, 4)，λ=5 时求第 1 个坐标。"
      },
      "options": [
        {
          "en": "12",
          "zh": "12"
        },
        {
          "en": "-13",
          "zh": "-13"
        },
        {
          "en": "14",
          "zh": "14"
        },
        {
          "en": "13",
          "zh": "13"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Substitute λ=5: r=(13, 44, 21), so 13.",
        "zh": "代入 λ=5，得 r=(13, 44, 21)，故为 13。"
      }
    },
    {
      "id": "c06-review-q09",
      "question": {
        "en": "Plane with normal (8, 4, 1) passes through (1, 8, 4). Find d in 8x+4y+z=d.",
        "zh": "法向量为 (8, 4, 1) 的平面过 (1, 8, 4)，求 8x+4y+z=d 中的 d。"
      },
      "options": [
        {
          "en": "45",
          "zh": "45"
        },
        {
          "en": "44",
          "zh": "44"
        },
        {
          "en": "43",
          "zh": "43"
        },
        {
          "en": "-44",
          "zh": "-44"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "d=n·p=8·1+4·8+4=44.",
        "zh": "d=n·p=8·1+4·8+4=44。"
      }
    },
    {
      "id": "c06-review-q10",
      "question": {
        "en": "For a=(2, 5, 1), b=(1, 2, 5), find component 2 of a×b.",
        "zh": "a=(2, 5, 1)，b=(1, 2, 5)，求 a×b 的第 2 个分量。"
      },
      "options": [
        {
          "en": "9",
          "zh": "9"
        },
        {
          "en": "-9",
          "zh": "-9"
        },
        {
          "en": "-8",
          "zh": "-8"
        },
        {
          "en": "-10",
          "zh": "-10"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Expand the determinant: a×b=(23, -9, -1). Hence -9.",
        "zh": "按行列式展开得 a×b=(23, -9, -1)，故为 -9。"
      }
    },
    {
      "id": "c06-review-q11",
      "question": {
        "en": "Line r=(2, 5, 1)+λ(1, 2, 5). At x=8, find λ.",
        "zh": "直线 r=(2, 5, 1)+λ(1, 2, 5)，当 x=8 时求 λ。"
      },
      "options": [
        {
          "en": "7",
          "zh": "7"
        },
        {
          "en": "-6",
          "zh": "-6"
        },
        {
          "en": "5",
          "zh": "5"
        },
        {
          "en": "6",
          "zh": "6"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "x=2+λ=8 implies λ=6.",
        "zh": "x=2+λ=8，故 λ=6。"
      }
    },
    {
      "id": "c06-review-q12",
      "question": {
        "en": "Find z at x=2, y=5 on plane 2x+5y+z=17.",
        "zh": "求平面 2x+5y+z=17 上 x=2、y=5 时的 z。"
      },
      "options": [
        {
          "en": "-13",
          "zh": "-13"
        },
        {
          "en": "-12",
          "zh": "-12"
        },
        {
          "en": "12",
          "zh": "12"
        },
        {
          "en": "-11",
          "zh": "-11"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "z=17−4−25=-12.",
        "zh": "z=17−4−25=-12。"
      }
    },
    {
      "id": "c06-review-q13",
      "question": {
        "en": "For a=(3, 5, 1), b=(1, 3, 5), find component 3 of a×b.",
        "zh": "a=(3, 5, 1)，b=(1, 3, 5)，求 a×b 的第 3 个分量。"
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
        "en": "Expand the determinant: a×b=(22, -14, 4). Hence 4.",
        "zh": "按行列式展开得 a×b=(22, -14, 4)，故为 4。"
      }
    },
    {
      "id": "c06-review-q14",
      "question": {
        "en": "Lines r=(3, 5, 0)+λ(1, 2, 3) and r=(2, 18, 12)+μ(2, -1, 1) intersect. Find λ.",
        "zh": "直线 r=(3, 5, 0)+λ(1, 2, 3) 与 r=(2, 18, 12)+μ(2, -1, 1) 相交，求 λ。"
      },
      "options": [
        {
          "en": "-5",
          "zh": "-5"
        },
        {
          "en": "4",
          "zh": "4"
        },
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "5",
          "zh": "5"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Equate coordinates and solve the first two equations: λ=5, μ=3. Substitution gives the same point (8, 15, 15) in all three coordinates.",
        "zh": "联立前两个坐标方程得 λ=5、μ=3；代入验证三个坐标均为 (8, 15, 15)。"
      }
    },
    {
      "id": "c06-review-q15",
      "question": {
        "en": "Find λ at the intersection of r=(3, 5, 1)+λ(1, 1, 1) with x+2y+3z=64.",
        "zh": "求直线 r=(3, 5, 1)+λ(1, 1, 1) 与平面 x+2y+3z=64 交点的 λ。"
      },
      "options": [
        {
          "en": "8",
          "zh": "8"
        },
        {
          "en": "9",
          "zh": "9"
        },
        {
          "en": "-8",
          "zh": "-8"
        },
        {
          "en": "7",
          "zh": "7"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Substitute: 16+6λ=64. Hence λ=8, intersection=(11, 13, 9).",
        "zh": "代入得 16+6λ=64，故 λ=8，交点=(11, 13, 9)。"
      }
    },
    {
      "id": "c06-review-q16",
      "question": {
        "en": "For a=(4, 5, 1), b=(1, 4, 5), find component 1 of a×b.",
        "zh": "a=(4, 5, 1)，b=(1, 4, 5)，求 a×b 的第 1 个分量。"
      },
      "options": [
        {
          "en": "21",
          "zh": "21"
        },
        {
          "en": "22",
          "zh": "22"
        },
        {
          "en": "-21",
          "zh": "-21"
        },
        {
          "en": "20",
          "zh": "20"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Expand the determinant: a×b=(21, -19, 11). Hence 21.",
        "zh": "按行列式展开得 a×b=(21, -19, 11)，故为 21。"
      }
    },
    {
      "id": "c06-review-q17",
      "question": {
        "en": "Line r=(4, 5, 1)+λ(1, 4, 5). Find coordinate 1 at λ=6.",
        "zh": "直线 r=(4, 5, 1)+λ(1, 4, 5)，λ=6 时求第 1 个坐标。"
      },
      "options": [
        {
          "en": "11",
          "zh": "11"
        },
        {
          "en": "9",
          "zh": "9"
        },
        {
          "en": "10",
          "zh": "10"
        },
        {
          "en": "-10",
          "zh": "-10"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Substitute λ=6: r=(10, 29, 31), so 10.",
        "zh": "代入 λ=6，得 r=(10, 29, 31)，故为 10。"
      }
    },
    {
      "id": "c06-review-q18",
      "question": {
        "en": "Plane with normal (4, 5, 1) passes through (1, 4, 5). Find d in 4x+5y+z=d.",
        "zh": "法向量为 (4, 5, 1) 的平面过 (1, 4, 5)，求 4x+5y+z=d 中的 d。"
      },
      "options": [
        {
          "en": "-29",
          "zh": "-29"
        },
        {
          "en": "30",
          "zh": "30"
        },
        {
          "en": "28",
          "zh": "28"
        },
        {
          "en": "29",
          "zh": "29"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "d=n·p=4·1+5·4+5=29.",
        "zh": "d=n·p=4·1+5·4+5=29。"
      }
    },
    {
      "id": "c06-review-q19",
      "question": {
        "en": "For a=(5, 5, 1), b=(1, 5, 5), find component 2 of a×b.",
        "zh": "a=(5, 5, 1)，b=(1, 5, 5)，求 a×b 的第 2 个分量。"
      },
      "options": [
        {
          "en": "-24",
          "zh": "-24"
        },
        {
          "en": "24",
          "zh": "24"
        },
        {
          "en": "-23",
          "zh": "-23"
        },
        {
          "en": "-25",
          "zh": "-25"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Expand the determinant: a×b=(20, -24, 20). Hence -24.",
        "zh": "按行列式展开得 a×b=(20, -24, 20)，故为 -24。"
      }
    },
    {
      "id": "c06-review-q20",
      "question": {
        "en": "Line r=(5, 5, 1)+λ(1, 5, 5). At x=11, find λ.",
        "zh": "直线 r=(5, 5, 1)+λ(1, 5, 5)，当 x=11 时求 λ。"
      },
      "options": [
        {
          "en": "-6",
          "zh": "-6"
        },
        {
          "en": "7",
          "zh": "7"
        },
        {
          "en": "5",
          "zh": "5"
        },
        {
          "en": "6",
          "zh": "6"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "x=5+λ=11 implies λ=6.",
        "zh": "x=5+λ=11，故 λ=6。"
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
        "en": "<p>For a=(4, 3, 1), b=(1, 4, 3), find component 1 of a×b.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>a=(4, 3, 1)，b=(1, 4, 3)，求 a×b 的第 1 个分量。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\mathbf a\\times\\mathbf b=(a_2b_3-a_3b_2,a_3b_1-a_1b_3,a_1b_2-a_2b_1),\\quad |\\mathbf a\\times\\mathbf b|=|a||b|\\sin\\theta\\)</p><p>Expand the determinant: a×b=(5, -11, 13). Hence 5.</p><p><b>Answer: 5</b></p>",
        "zh": "<p><b>方法:</b> \\(\\mathbf a\\times\\mathbf b=(a_2b_3-a_3b_2,a_3b_1-a_1b_3,a_1b_2-a_2b_1),\\quad |\\mathbf a\\times\\mathbf b|=|a||b|\\sin\\theta\\)</p><p>按行列式展开得 a×b=(5, -11, 13)，故为 5。</p><p><b>答案: 5</b></p>"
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
        "en": "<p>Line r=(5, 3, 1)+λ(1, 5, 3). At x=9, find λ.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>直线 r=(5, 3, 1)+λ(1, 5, 3)，当 x=9 时求 λ。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\mathbf r=\\mathbf a+\\lambda\\mathbf d,\\quad \\lambda\\in\\mathbb R\\)</p><p>x=5+λ=9 implies λ=4.</p><p><b>Answer: 4</b></p>",
        "zh": "<p><b>方法:</b> \\(\\mathbf r=\\mathbf a+\\lambda\\mathbf d,\\quad \\lambda\\in\\mathbb R\\)</p><p>x=5+λ=9，故 λ=4。</p><p><b>答案: 4</b></p>"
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
        "en": "<p>Find the perpendicular distance from the origin to plane 6x+3y+z=27.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求原点到平面 6x+3y+z=27 的垂直距离。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\mathbf n\\cdot(\\mathbf r-\\mathbf a)=0,\\quad ax+by+cz=d;\\quad D=\\frac{|ax_0+by_0+cz_0-d|}{\\sqrt{a^2+b^2+c^2}}\\)</p><p>D=|27|/√(36+9+1)=27*sqrt(46)/46.</p><p><b>Answer: 27·sqrt(46)/46</b></p>",
        "zh": "<p><b>方法:</b> \\(\\mathbf n\\cdot(\\mathbf r-\\mathbf a)=0,\\quad ax+by+cz=d;\\quad D=\\frac{|ax_0+by_0+cz_0-d|}{\\sqrt{a^2+b^2+c^2}}\\)</p><p>D=|27|/√(36+9+1)=27*sqrt(46)/46。</p><p><b>答案: 27·sqrt(46)/46</b></p>"
      }
    },
    {
      "title": {
        "en": "4. The vector product rule",
        "zh": "4. 向量积（叉积）"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For a=(7, 3, 1), b=(1, 7, 3), find component 1 of a×b.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>a=(7, 3, 1)，b=(1, 7, 3)，求 a×b 的第 1 个分量。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\mathbf a\\times\\mathbf b=(a_2b_3-a_3b_2,a_3b_1-a_1b_3,a_1b_2-a_2b_1),\\quad |\\mathbf a\\times\\mathbf b|=|a||b|\\sin\\theta\\)</p><p>Expand the determinant: a×b=(2, -20, 46). Hence 2.</p><p><b>Answer: 2</b></p>",
        "zh": "<p><b>方法:</b> \\(\\mathbf a\\times\\mathbf b=(a_2b_3-a_3b_2,a_3b_1-a_1b_3,a_1b_2-a_2b_1),\\quad |\\mathbf a\\times\\mathbf b|=|a||b|\\sin\\theta\\)</p><p>按行列式展开得 a×b=(2, -20, 46)，故为 2。</p><p><b>答案: 2</b></p>"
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
        "en": "<p>Line r=(8, 3, 1)+λ(1, 8, 3). At x=12, find λ.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>直线 r=(8, 3, 1)+λ(1, 8, 3)，当 x=12 时求 λ。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\mathbf r=\\mathbf a+\\lambda\\mathbf d,\\quad \\lambda\\in\\mathbb R\\)</p><p>x=8+λ=12 implies λ=4.</p><p><b>Answer: 4</b></p>",
        "zh": "<p><b>方法:</b> \\(\\mathbf r=\\mathbf a+\\lambda\\mathbf d,\\quad \\lambda\\in\\mathbb R\\)</p><p>x=8+λ=12，故 λ=4。</p><p><b>答案: 4</b></p>"
      }
    },
    {
      "title": {
        "en": "6. Planes",
        "zh": "6. 平面"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find the perpendicular distance from the origin to plane 2x+4y+z=14.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求原点到平面 2x+4y+z=14 的垂直距离。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\mathbf n\\cdot(\\mathbf r-\\mathbf a)=0,\\quad ax+by+cz=d;\\quad D=\\frac{|ax_0+by_0+cz_0-d|}{\\sqrt{a^2+b^2+c^2}}\\)</p><p>D=|14|/√(4+16+1)=2*sqrt(21)/3.</p><p><b>Answer: 2·sqrt(21)/3</b></p>",
        "zh": "<p><b>方法:</b> \\(\\mathbf n\\cdot(\\mathbf r-\\mathbf a)=0,\\quad ax+by+cz=d;\\quad D=\\frac{|ax_0+by_0+cz_0-d|}{\\sqrt{a^2+b^2+c^2}}\\)</p><p>D=|14|/√(4+16+1)=2*sqrt(21)/3。</p><p><b>答案: 2·sqrt(21)/3</b></p>"
      }
    }
  ],
  "references": []
};
