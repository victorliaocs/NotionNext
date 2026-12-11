window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c06-t03"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c07-review). It is not this FP1 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c07-review）视频，并非本节 FP1 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Planes · Explore 1",
        "zh": "平面 · 探究 1"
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
        "en": "Planes · Explore 2",
        "zh": "平面 · 探究 2"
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
    "en": "<h2>Planes</h2><h3>01 · Learning objectives</h3><ul><li>Explain and apply Planes.</li></ul><h3>02 · Core concepts and derivation</h3><h4>6.3 Planes</h4><p>A plane is determined by a point and a nonzero normal vector, or by a point and two nonparallel in-plane directions. Substitute a line into the plane equation to find the intersection.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\mathbf n\\cdot(\\mathbf r-\\mathbf a)=0,\\quad ax+by+cz=d;\\quad D=\\frac{|ax_0+by_0+cz_0-d|}{\\sqrt{a^2+b^2+c^2}}\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Plane with normal (2, 1, 1) passes through (1, 2, 1). Find d in 2x+1y+z=d.</p><p>d=n·p=2·1+1·2+1=5.</p><p><b>Answer: 5</b></p><h4>Example 2</h4><p>Find z at x=3, y=1 on plane 3x+1y+z=7.</p><p>z=7−9−1=-3.</p><p><b>Answer: -3</b></p><h4>Example 3</h4><p>Find the perpendicular distance from the origin to plane 4x+1y+z=9.</p><p>D=|9|/√(16+1+1)=3*sqrt(2)/2.</p><p><b>Answer: 3·sqrt(2)/2</b></p><h4>Example 4</h4><p>Find λ at the intersection of r=(6, 1, 1)+λ(1, 1, 1) with x+2y+3z=53.</p><p>Substitute: 11+6λ=53. Hence λ=7, intersection=(13, 8, 8).</p><p><b>Answer: 7</b></p><h3>04 · Common errors</h3><ul><li>The normal vector is perpendicular to the plane, not parallel to it.</li></ul><h3>05 · Independent practice</h3><p>Try the two learning modes: interactive exploration and one-question-at-a-time mastery practice. Then complete the original exam-style questions without looking at the solutions. Source alignment: textbook contents only.</p>",
    "zh": "<h2>平面</h2><h3>01 · 学习目标</h3><ul><li>理解并运用平面。</li></ul><h3>02 · 核心知识与推导思路</h3><h4>6.3 平面</h4><p>一个点与非零法向量，或一个点与两个不平行的面内方向确定平面。将直线代入平面方程求交点。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\mathbf n\\cdot(\\mathbf r-\\mathbf a)=0,\\quad ax+by+cz=d;\\quad D=\\frac{|ax_0+by_0+cz_0-d|}{\\sqrt{a^2+b^2+c^2}}\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>法向量为 (2, 1, 1) 的平面过 (1, 2, 1)，求 2x+1y+z=d 中的 d。</p><p>d=n·p=2·1+1·2+1=5。</p><p><b>答案: 5</b></p><h4>例题 2</h4><p>求平面 3x+1y+z=7 上 x=3、y=1 时的 z。</p><p>z=7−9−1=-3。</p><p><b>答案: -3</b></p><h4>例题 3</h4><p>求原点到平面 4x+1y+z=9 的垂直距离。</p><p>D=|9|/√(16+1+1)=3*sqrt(2)/2。</p><p><b>答案: 3·sqrt(2)/2</b></p><h4>例题 4</h4><p>求直线 r=(6, 1, 1)+λ(1, 1, 1) 与平面 x+2y+3z=53 交点的 λ。</p><p>代入得 11+6λ=53，故 λ=7，交点=(13, 8, 8)。</p><p><b>答案: 7</b></p><h3>04 · 常见错误</h3><ul><li>法向量垂直于平面，而非平行于平面。</li></ul><h3>05 · 自主练习</h3><p>先通过互动实验探究，再逐题完成错题循环测评。独立做完原创考试风格练习后再看解析。教材依据仅为所提供的目录。</p>"
  },
  "quiz": [
    {
      "id": "c06-t03-q01",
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
      "id": "c06-t03-q02",
      "question": {
        "en": "Plane with normal (8, 1, 1) passes through (1, 8, 1). Find d in 8x+1y+z=d.",
        "zh": "法向量为 (8, 1, 1) 的平面过 (1, 8, 1)，求 8x+1y+z=d 中的 d。"
      },
      "options": [
        {
          "en": "17",
          "zh": "17"
        },
        {
          "en": "16",
          "zh": "16"
        },
        {
          "en": "18",
          "zh": "18"
        },
        {
          "en": "-17",
          "zh": "-17"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "d=n·p=8·1+1·8+1=17.",
        "zh": "d=n·p=8·1+1·8+1=17。"
      }
    },
    {
      "id": "c06-t03-q03",
      "question": {
        "en": "Find z at x=2, y=2 on plane 2x+2y+z=8.",
        "zh": "求平面 2x+2y+z=8 上 x=2、y=2 时的 z。"
      },
      "options": [
        {
          "en": "-1",
          "zh": "-1"
        },
        {
          "en": "1",
          "zh": "1"
        },
        {
          "en": "0",
          "zh": "0"
        },
        {
          "en": "2",
          "zh": "2"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "z=8−4−4=0.",
        "zh": "z=8−4−4=0。"
      }
    },
    {
      "id": "c06-t03-q04",
      "question": {
        "en": "Find the perpendicular distance from the origin to plane 3x+2y+z=11.",
        "zh": "求原点到平面 3x+2y+z=11 的垂直距离。"
      },
      "options": [
        {
          "en": "-1 + 11·sqrt(14)/14",
          "zh": "-1 + 11·sqrt(14)/14"
        },
        {
          "en": "11·sqrt(14)/14",
          "zh": "11·sqrt(14)/14"
        },
        {
          "en": "-11·sqrt(14)/14",
          "zh": "-11·sqrt(14)/14"
        },
        {
          "en": "1 + 11·sqrt(14)/14",
          "zh": "1 + 11·sqrt(14)/14"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "D=|11|/√(9+4+1)=11*sqrt(14)/14.",
        "zh": "D=|11|/√(9+4+1)=11*sqrt(14)/14。"
      }
    },
    {
      "id": "c06-t03-q05",
      "question": {
        "en": "Find λ at the intersection of r=(4, 2, 1)+λ(1, 1, 1) with x+2y+3z=47.",
        "zh": "求直线 r=(4, 2, 1)+λ(1, 1, 1) 与平面 x+2y+3z=47 交点的 λ。"
      },
      "options": [
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "5",
          "zh": "5"
        },
        {
          "en": "7",
          "zh": "7"
        },
        {
          "en": "-6",
          "zh": "-6"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Substitute: 11+6λ=47. Hence λ=6, intersection=(10, 8, 7).",
        "zh": "代入得 11+6λ=47，故 λ=6，交点=(10, 8, 7)。"
      }
    },
    {
      "id": "c06-t03-q06",
      "question": {
        "en": "Find z at x=5, y=2 on plane 5x+2y+z=17.",
        "zh": "求平面 5x+2y+z=17 上 x=5、y=2 时的 z。"
      },
      "options": [
        {
          "en": "12",
          "zh": "12"
        },
        {
          "en": "-11",
          "zh": "-11"
        },
        {
          "en": "-12",
          "zh": "-12"
        },
        {
          "en": "-13",
          "zh": "-13"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "z=17−25−4=-12.",
        "zh": "z=17−25−4=-12。"
      }
    },
    {
      "id": "c06-t03-q07",
      "question": {
        "en": "Find the perpendicular distance from the origin to plane 6x+2y+z=20.",
        "zh": "求原点到平面 6x+2y+z=20 的垂直距离。"
      },
      "options": [
        {
          "en": "20·sqrt(41)/41",
          "zh": "20·sqrt(41)/41"
        },
        {
          "en": "-1 + 20·sqrt(41)/41",
          "zh": "-1 + 20·sqrt(41)/41"
        },
        {
          "en": "-20·sqrt(41)/41",
          "zh": "-20·sqrt(41)/41"
        },
        {
          "en": "1 + 20·sqrt(41)/41",
          "zh": "1 + 20·sqrt(41)/41"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "D=|20|/√(36+4+1)=20*sqrt(41)/41.",
        "zh": "D=|20|/√(36+4+1)=20*sqrt(41)/41。"
      }
    },
    {
      "id": "c06-t03-q08",
      "question": {
        "en": "Plane with normal (7, 2, 1) passes through (1, 7, 2). Find d in 7x+2y+z=d.",
        "zh": "法向量为 (7, 2, 1) 的平面过 (1, 7, 2)，求 7x+2y+z=d 中的 d。"
      },
      "options": [
        {
          "en": "23",
          "zh": "23"
        },
        {
          "en": "-23",
          "zh": "-23"
        },
        {
          "en": "24",
          "zh": "24"
        },
        {
          "en": "22",
          "zh": "22"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "d=n·p=7·1+2·7+2=23.",
        "zh": "d=n·p=7·1+2·7+2=23。"
      }
    },
    {
      "id": "c06-t03-q09",
      "question": {
        "en": "Find z at x=8, y=2 on plane 8x+2y+z=26.",
        "zh": "求平面 8x+2y+z=26 上 x=8、y=2 时的 z。"
      },
      "options": [
        {
          "en": "-43",
          "zh": "-43"
        },
        {
          "en": "-42",
          "zh": "-42"
        },
        {
          "en": "42",
          "zh": "42"
        },
        {
          "en": "-41",
          "zh": "-41"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "z=26−64−4=-42.",
        "zh": "z=26−64−4=-42。"
      }
    },
    {
      "id": "c06-t03-q10",
      "question": {
        "en": "Find λ at the intersection of r=(2, 3, 1)+λ(1, 1, 1) with x+2y+3z=41.",
        "zh": "求直线 r=(2, 3, 1)+λ(1, 1, 1) 与平面 x+2y+3z=41 交点的 λ。"
      },
      "options": [
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "5",
          "zh": "5"
        },
        {
          "en": "-5",
          "zh": "-5"
        },
        {
          "en": "4",
          "zh": "4"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Substitute: 11+6λ=41. Hence λ=5, intersection=(7, 8, 6).",
        "zh": "代入得 11+6λ=41，故 λ=5，交点=(7, 8, 6)。"
      }
    },
    {
      "id": "c06-t03-q11",
      "question": {
        "en": "Plane with normal (3, 3, 1) passes through (1, 3, 3). Find d in 3x+3y+z=d.",
        "zh": "法向量为 (3, 3, 1) 的平面过 (1, 3, 3)，求 3x+3y+z=d 中的 d。"
      },
      "options": [
        {
          "en": "-15",
          "zh": "-15"
        },
        {
          "en": "16",
          "zh": "16"
        },
        {
          "en": "15",
          "zh": "15"
        },
        {
          "en": "14",
          "zh": "14"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "d=n·p=3·1+3·3+3=15.",
        "zh": "d=n·p=3·1+3·3+3=15。"
      }
    },
    {
      "id": "c06-t03-q12",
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
          "en": "-5",
          "zh": "-5"
        },
        {
          "en": "-7",
          "zh": "-7"
        },
        {
          "en": "-6",
          "zh": "-6"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "z=19−16−9=-6.",
        "zh": "z=19−16−9=-6。"
      }
    },
    {
      "id": "c06-t03-q13",
      "question": {
        "en": "Find the perpendicular distance from the origin to plane 5x+3y+z=23.",
        "zh": "求原点到平面 5x+3y+z=23 的垂直距离。"
      },
      "options": [
        {
          "en": "-1 + 23·sqrt(35)/35",
          "zh": "-1 + 23·sqrt(35)/35"
        },
        {
          "en": "-23·sqrt(35)/35",
          "zh": "-23·sqrt(35)/35"
        },
        {
          "en": "23·sqrt(35)/35",
          "zh": "23·sqrt(35)/35"
        },
        {
          "en": "1 + 23·sqrt(35)/35",
          "zh": "1 + 23·sqrt(35)/35"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "D=|23|/√(25+9+1)=23*sqrt(35)/35.",
        "zh": "D=|23|/√(25+9+1)=23*sqrt(35)/35。"
      }
    },
    {
      "id": "c06-t03-q14",
      "question": {
        "en": "Plane with normal (6, 3, 1) passes through (1, 6, 3). Find d in 6x+3y+z=d.",
        "zh": "法向量为 (6, 3, 1) 的平面过 (1, 6, 3)，求 6x+3y+z=d 中的 d。"
      },
      "options": [
        {
          "en": "26",
          "zh": "26"
        },
        {
          "en": "28",
          "zh": "28"
        },
        {
          "en": "27",
          "zh": "27"
        },
        {
          "en": "-27",
          "zh": "-27"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "d=n·p=6·1+3·6+3=27.",
        "zh": "d=n·p=6·1+3·6+3=27。"
      }
    },
    {
      "id": "c06-t03-q15",
      "question": {
        "en": "Find λ at the intersection of r=(7, 3, 1)+λ(1, 1, 1) with x+2y+3z=76.",
        "zh": "求直线 r=(7, 3, 1)+λ(1, 1, 1) 与平面 x+2y+3z=76 交点的 λ。"
      },
      "options": [
        {
          "en": "10",
          "zh": "10"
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
          "en": "-10",
          "zh": "-10"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Substitute: 16+6λ=76. Hence λ=10, intersection=(17, 13, 11).",
        "zh": "代入得 16+6λ=76，故 λ=10，交点=(17, 13, 11)。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Planes",
        "zh": "1. 平面"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find z at x=5, y=5 on plane 5x+5y+z=35.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求平面 5x+5y+z=35 上 x=5、y=5 时的 z。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\mathbf n\\cdot(\\mathbf r-\\mathbf a)=0,\\quad ax+by+cz=d;\\quad D=\\frac{|ax_0+by_0+cz_0-d|}{\\sqrt{a^2+b^2+c^2}}\\)</p><p>z=35−25−25=-15.</p><p><b>Answer: -15</b></p>",
        "zh": "<p><b>方法:</b> \\(\\mathbf n\\cdot(\\mathbf r-\\mathbf a)=0,\\quad ax+by+cz=d;\\quad D=\\frac{|ax_0+by_0+cz_0-d|}{\\sqrt{a^2+b^2+c^2}}\\)</p><p>z=35−25−25=-15。</p><p><b>答案: -15</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Planes",
        "zh": "2. 平面"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find the perpendicular distance from the origin to plane 6x+5y+z=41.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求原点到平面 6x+5y+z=41 的垂直距离。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\mathbf n\\cdot(\\mathbf r-\\mathbf a)=0,\\quad ax+by+cz=d;\\quad D=\\frac{|ax_0+by_0+cz_0-d|}{\\sqrt{a^2+b^2+c^2}}\\)</p><p>D=|41|/√(36+25+1)=41*sqrt(62)/62.</p><p><b>Answer: 41·sqrt(62)/62</b></p>",
        "zh": "<p><b>方法:</b> \\(\\mathbf n\\cdot(\\mathbf r-\\mathbf a)=0,\\quad ax+by+cz=d;\\quad D=\\frac{|ax_0+by_0+cz_0-d|}{\\sqrt{a^2+b^2+c^2}}\\)</p><p>D=|41|/√(36+25+1)=41*sqrt(62)/62。</p><p><b>答案: 41·sqrt(62)/62</b></p>"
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
        "en": "<p>Plane with normal (7, 5, 1) passes through (1, 7, 5). Find d in 7x+5y+z=d.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>法向量为 (7, 5, 1) 的平面过 (1, 7, 5)，求 7x+5y+z=d 中的 d。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\mathbf n\\cdot(\\mathbf r-\\mathbf a)=0,\\quad ax+by+cz=d;\\quad D=\\frac{|ax_0+by_0+cz_0-d|}{\\sqrt{a^2+b^2+c^2}}\\)</p><p>d=n·p=7·1+5·7+5=47.</p><p><b>Answer: 47</b></p>",
        "zh": "<p><b>方法:</b> \\(\\mathbf n\\cdot(\\mathbf r-\\mathbf a)=0,\\quad ax+by+cz=d;\\quad D=\\frac{|ax_0+by_0+cz_0-d|}{\\sqrt{a^2+b^2+c^2}}\\)</p><p>d=n·p=7·1+5·7+5=47。</p><p><b>答案: 47</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Planes",
        "zh": "4. 平面"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find λ at the intersection of r=(8, 5, 1)+λ(1, 1, 1) with x+2y+3z=99.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求直线 r=(8, 5, 1)+λ(1, 1, 1) 与平面 x+2y+3z=99 交点的 λ。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\mathbf n\\cdot(\\mathbf r-\\mathbf a)=0,\\quad ax+by+cz=d;\\quad D=\\frac{|ax_0+by_0+cz_0-d|}{\\sqrt{a^2+b^2+c^2}}\\)</p><p>Substitute: 21+6λ=99. Hence λ=13, intersection=(21, 18, 14).</p><p><b>Answer: 13</b></p>",
        "zh": "<p><b>方法:</b> \\(\\mathbf n\\cdot(\\mathbf r-\\mathbf a)=0,\\quad ax+by+cz=d;\\quad D=\\frac{|ax_0+by_0+cz_0-d|}{\\sqrt{a^2+b^2+c^2}}\\)</p><p>代入得 21+6λ=99，故 λ=13，交点=(21, 18, 14)。</p><p><b>答案: 13</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Planes",
        "zh": "5. 平面"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find the perpendicular distance from the origin to plane 2x+1y+z=5.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求原点到平面 2x+1y+z=5 的垂直距离。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\mathbf n\\cdot(\\mathbf r-\\mathbf a)=0,\\quad ax+by+cz=d;\\quad D=\\frac{|ax_0+by_0+cz_0-d|}{\\sqrt{a^2+b^2+c^2}}\\)</p><p>D=|5|/√(4+1+1)=5*sqrt(6)/6.</p><p><b>Answer: 5·sqrt(6)/6</b></p>",
        "zh": "<p><b>方法:</b> \\(\\mathbf n\\cdot(\\mathbf r-\\mathbf a)=0,\\quad ax+by+cz=d;\\quad D=\\frac{|ax_0+by_0+cz_0-d|}{\\sqrt{a^2+b^2+c^2}}\\)</p><p>D=|5|/√(4+1+1)=5*sqrt(6)/6。</p><p><b>答案: 5·sqrt(6)/6</b></p>"
      }
    }
  ],
  "references": []
};
