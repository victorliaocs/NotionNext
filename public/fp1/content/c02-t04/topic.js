window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c02-t04"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c03-review). It is not this FP1 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c03-review）视频，并非本节 FP1 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Relationships between curves · Explore 1",
        "zh": "曲线之间的关系 · 探究 1"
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
        "en": "Relationships between curves · Explore 2",
        "zh": "曲线之间的关系 · 探究 2"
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
    "en": "<h2>Relationships between curves</h2><h3>01 · Learning objectives</h3><ul><li>Explain and apply Relationships between curves.</li></ul><h3>02 · Core concepts and derivation</h3><h4>2.4 Relationships between curves</h4><p>Use algebra to relate graphs, find intersections and decide which curve lies above the other. Intersections of y=f(x) and y=g(x) satisfy f(x)=g(x); domain restrictions remain.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(g(x)=f(x-h)+k;\\quad f(x)=g(x);\\quad f(x)-g(x)>0\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Curves y=3/(x−1) and y=x−1 meet at x₁ and x₂. Find x₁+x₂.</p><p>Equate: (x−1)²=3, so the two x-values sum to 2.</p><p><b>Answer: 2</b></p><h4>Example 2</h4><p>For f(x)=4/(x−1), g(x)=f(x−3)+1, find the vertical asymptote of g (give x).</p><p>The graph translates right by 3, moving x=1 to x=4.</p><p><b>Answer: 4</b></p><h4>Example 3</h4><p>Curves y=5/(x−1) and y=x−1+1 meet at x₁ and x₂. Find x₁+x₂.</p><p>Let u=x−1. Then u²+u−5=0, so u₁+u₂=−1 and x₁+x₂=1.</p><p><b>Answer: 1</b></p><h4>Example 4</h4><p>For f(x)=7/(x−1), g(x)=f(x−6)+1, find the vertical asymptote of g (give x).</p><p>The graph translates right by 6, moving x=1 to x=7.</p><p><b>Answer: 7</b></p><h3>04 · Common errors</h3><ul><li>A translation to the right by h replaces x by x−h.</li></ul><h3>05 · Independent practice</h3><p>Try the two learning modes: interactive exploration and one-question-at-a-time mastery practice. Then complete the original exam-style questions without looking at the solutions. Source alignment: textbook contents only.</p>",
    "zh": "<h2>曲线之间的关系</h2><h3>01 · 学习目标</h3><ul><li>理解并运用曲线之间的关系。</li></ul><h3>02 · 核心知识与推导思路</h3><h4>2.4 曲线之间的关系</h4><p>用代数联系图像、求交点并判断上下关系；交点满足 f(x)=g(x)，仍需检查定义域。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(g(x)=f(x-h)+k;\\quad f(x)=g(x);\\quad f(x)-g(x)>0\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>曲线 y=3/(x−1) 与 y=x−1 相交于横坐标 x₁、x₂，求 x₁+x₂。</p><p>联立得 (x−1)²=3，两横坐标之和为 2。</p><p><b>答案: 2</b></p><h4>例题 2</h4><p>f(x)=4/(x−1)，g(x)=f(x−3)+1，求 g 的垂直渐近线横坐标。</p><p>图像向右平移 3，将 x=1 移至 x=4。</p><p><b>答案: 4</b></p><h4>例题 3</h4><p>曲线 y=5/(x−1) 与 y=x−1+1 相交，求两交点横坐标之和。</p><p>令 u=x−1，得 u²+u−5=0，故 u₁+u₂=−1，x₁+x₂=1。</p><p><b>答案: 1</b></p><h4>例题 4</h4><p>f(x)=7/(x−1)，g(x)=f(x−6)+1，求 g 的垂直渐近线横坐标。</p><p>图像向右平移 6，将 x=1 移至 x=7。</p><p><b>答案: 7</b></p><h3>04 · 常见错误</h3><ul><li>向右平移 h 应将 x 替换为 x−h。</li></ul><h3>05 · 自主练习</h3><p>先通过互动实验探究，再逐题完成错题循环测评。独立做完原创考试风格练习后再看解析。教材依据仅为所提供的目录。</p>"
  },
  "quiz": [
    {
      "id": "c02-t04-q01",
      "question": {
        "en": "What equation finds intersections of y=f(x) and y=g(x)?",
        "zh": "两曲线交点满足什么方程？"
      },
      "options": [
        {
          "en": "f(x)+g(x)=0",
          "zh": "f(x)+g(x)=0"
        },
        {
          "en": "f(x)g(x)=0",
          "zh": "f(x)g(x)=0"
        },
        {
          "en": "f′(x)=g′(x)",
          "zh": "f′(x)=g′(x)"
        },
        {
          "en": "f(x)=g(x)",
          "zh": "f(x)=g(x)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Use algebra to relate graphs, find intersections and decide which curve lies above the other. Intersections of y=f(x) and y=g(x) satisfy f(x)=g(x); domain restrictions remain. A translation to the right by h replaces x by x−h.",
        "zh": "用代数联系图像、求交点并判断上下关系；交点满足 f(x)=g(x)，仍需检查定义域。 向右平移 h 应将 x 替换为 x−h。"
      }
    },
    {
      "id": "c02-t04-q02",
      "question": {
        "en": "Curves y=9/(x−1) and y=x−1 meet at x₁ and x₂. Find x₁+x₂.",
        "zh": "曲线 y=9/(x−1) 与 y=x−1 相交于横坐标 x₁、x₂，求 x₁+x₂。"
      },
      "options": [
        {
          "en": "-2",
          "zh": "-2"
        },
        {
          "en": "2",
          "zh": "2"
        },
        {
          "en": "1",
          "zh": "1"
        },
        {
          "en": "3",
          "zh": "3"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Equate: (x−1)²=9, so the two x-values sum to 2.",
        "zh": "联立得 (x−1)²=9，两横坐标之和为 2。"
      }
    },
    {
      "id": "c02-t04-q03",
      "question": {
        "en": "For f(x)=4/(x−2), g(x)=f(x−2)+2, find the vertical asymptote of g (give x).",
        "zh": "f(x)=4/(x−2)，g(x)=f(x−2)+2，求 g 的垂直渐近线横坐标。"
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
          "en": "3",
          "zh": "3"
        },
        {
          "en": "4",
          "zh": "4"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The graph translates right by 2, moving x=2 to x=4.",
        "zh": "图像向右平移 2，将 x=2 移至 x=4。"
      }
    },
    {
      "id": "c02-t04-q04",
      "question": {
        "en": "Curves y=5/(x−2) and y=x−2+1 meet at x₁ and x₂. Find x₁+x₂.",
        "zh": "曲线 y=5/(x−2) 与 y=x−2+1 相交，求两交点横坐标之和。"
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
          "en": "-3",
          "zh": "-3"
        },
        {
          "en": "2",
          "zh": "2"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Let u=x−2. Then u²+u−5=0, so u₁+u₂=−1 and x₁+x₂=3.",
        "zh": "令 u=x−2，得 u²+u−5=0，故 u₁+u₂=−1，x₁+x₂=3。"
      }
    },
    {
      "id": "c02-t04-q05",
      "question": {
        "en": "Curves y=6/(x−2) and y=x−2 meet at x₁ and x₂. Find x₁+x₂.",
        "zh": "曲线 y=6/(x−2) 与 y=x−2 相交于横坐标 x₁、x₂，求 x₁+x₂。"
      },
      "options": [
        {
          "en": "-4",
          "zh": "-4"
        },
        {
          "en": "3",
          "zh": "3"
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
        "en": "Equate: (x−2)²=6, so the two x-values sum to 4.",
        "zh": "联立得 (x−2)²=6，两横坐标之和为 4。"
      }
    },
    {
      "id": "c02-t04-q06",
      "question": {
        "en": "For f(x)=7/(x−2), g(x)=f(x−5)+2, find the vertical asymptote of g (give x).",
        "zh": "f(x)=7/(x−2)，g(x)=f(x−5)+2，求 g 的垂直渐近线横坐标。"
      },
      "options": [
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "7",
          "zh": "7"
        },
        {
          "en": "-7",
          "zh": "-7"
        },
        {
          "en": "8",
          "zh": "8"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The graph translates right by 5, moving x=2 to x=7.",
        "zh": "图像向右平移 5，将 x=2 移至 x=7。"
      }
    },
    {
      "id": "c02-t04-q07",
      "question": {
        "en": "Curves y=8/(x−2) and y=x−2+1 meet at x₁ and x₂. Find x₁+x₂.",
        "zh": "曲线 y=8/(x−2) 与 y=x−2+1 相交，求两交点横坐标之和。"
      },
      "options": [
        {
          "en": "4",
          "zh": "4"
        },
        {
          "en": "2",
          "zh": "2"
        },
        {
          "en": "3",
          "zh": "3"
        },
        {
          "en": "-3",
          "zh": "-3"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Let u=x−2. Then u²+u−8=0, so u₁+u₂=−1 and x₁+x₂=3.",
        "zh": "令 u=x−2，得 u²+u−8=0，故 u₁+u₂=−1，x₁+x₂=3。"
      }
    },
    {
      "id": "c02-t04-q08",
      "question": {
        "en": "Curves y=9/(x−2) and y=x−2 meet at x₁ and x₂. Find x₁+x₂.",
        "zh": "曲线 y=9/(x−2) 与 y=x−2 相交于横坐标 x₁、x₂，求 x₁+x₂。"
      },
      "options": [
        {
          "en": "4",
          "zh": "4"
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
          "en": "3",
          "zh": "3"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Equate: (x−2)²=9, so the two x-values sum to 4.",
        "zh": "联立得 (x−2)²=9，两横坐标之和为 4。"
      }
    },
    {
      "id": "c02-t04-q09",
      "question": {
        "en": "For f(x)=10/(x−2), g(x)=f(x−8)+2, find the vertical asymptote of g (give x).",
        "zh": "f(x)=10/(x−2)，g(x)=f(x−8)+2，求 g 的垂直渐近线横坐标。"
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
          "en": "-10",
          "zh": "-10"
        },
        {
          "en": "11",
          "zh": "11"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "The graph translates right by 8, moving x=2 to x=10.",
        "zh": "图像向右平移 8，将 x=2 移至 x=10。"
      }
    },
    {
      "id": "c02-t04-q10",
      "question": {
        "en": "Curves y=5/(x−3) and y=x−3+1 meet at x₁ and x₂. Find x₁+x₂.",
        "zh": "曲线 y=5/(x−3) 与 y=x−3+1 相交，求两交点横坐标之和。"
      },
      "options": [
        {
          "en": "-5",
          "zh": "-5"
        },
        {
          "en": "5",
          "zh": "5"
        },
        {
          "en": "4",
          "zh": "4"
        },
        {
          "en": "6",
          "zh": "6"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Let u=x−3. Then u²+u−5=0, so u₁+u₂=−1 and x₁+x₂=5.",
        "zh": "令 u=x−3，得 u²+u−5=0，故 u₁+u₂=−1，x₁+x₂=5。"
      }
    },
    {
      "id": "c02-t04-q11",
      "question": {
        "en": "Curves y=6/(x−3) and y=x−3 meet at x₁ and x₂. Find x₁+x₂.",
        "zh": "曲线 y=6/(x−3) 与 y=x−3 相交于横坐标 x₁、x₂，求 x₁+x₂。"
      },
      "options": [
        {
          "en": "5",
          "zh": "5"
        },
        {
          "en": "7",
          "zh": "7"
        },
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "-6",
          "zh": "-6"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Equate: (x−3)²=6, so the two x-values sum to 6.",
        "zh": "联立得 (x−3)²=6，两横坐标之和为 6。"
      }
    },
    {
      "id": "c02-t04-q12",
      "question": {
        "en": "For f(x)=7/(x−3), g(x)=f(x−4)+3, find the vertical asymptote of g (give x).",
        "zh": "f(x)=7/(x−3)，g(x)=f(x−4)+3，求 g 的垂直渐近线横坐标。"
      },
      "options": [
        {
          "en": "7",
          "zh": "7"
        },
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "-7",
          "zh": "-7"
        },
        {
          "en": "8",
          "zh": "8"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "The graph translates right by 4, moving x=3 to x=7.",
        "zh": "图像向右平移 4，将 x=3 移至 x=7。"
      }
    },
    {
      "id": "c02-t04-q13",
      "question": {
        "en": "Curves y=8/(x−3) and y=x−3+1 meet at x₁ and x₂. Find x₁+x₂.",
        "zh": "曲线 y=8/(x−3) 与 y=x−3+1 相交，求两交点横坐标之和。"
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
          "en": "4",
          "zh": "4"
        },
        {
          "en": "-5",
          "zh": "-5"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Let u=x−3. Then u²+u−8=0, so u₁+u₂=−1 and x₁+x₂=5.",
        "zh": "令 u=x−3，得 u²+u−8=0，故 u₁+u₂=−1，x₁+x₂=5。"
      }
    },
    {
      "id": "c02-t04-q14",
      "question": {
        "en": "Curves y=9/(x−3) and y=x−3 meet at x₁ and x₂. Find x₁+x₂.",
        "zh": "曲线 y=9/(x−3) 与 y=x−3 相交于横坐标 x₁、x₂，求 x₁+x₂。"
      },
      "options": [
        {
          "en": "5",
          "zh": "5"
        },
        {
          "en": "-6",
          "zh": "-6"
        },
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "7",
          "zh": "7"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Equate: (x−3)²=9, so the two x-values sum to 6.",
        "zh": "联立得 (x−3)²=9，两横坐标之和为 6。"
      }
    },
    {
      "id": "c02-t04-q15",
      "question": {
        "en": "For f(x)=10/(x−3), g(x)=f(x−7)+3, find the vertical asymptote of g (give x).",
        "zh": "f(x)=10/(x−3)，g(x)=f(x−7)+3，求 g 的垂直渐近线横坐标。"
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
          "en": "-10",
          "zh": "-10"
        },
        {
          "en": "9",
          "zh": "9"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The graph translates right by 7, moving x=3 to x=10.",
        "zh": "图像向右平移 7，将 x=3 移至 x=10。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Relationships between curves",
        "zh": "1. 曲线之间的关系"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For f(x)=10/(x−5), g(x)=f(x−5)+5, find the vertical asymptote of g (give x).</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>f(x)=10/(x−5)，g(x)=f(x−5)+5，求 g 的垂直渐近线横坐标。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(g(x)=f(x-h)+k;\\quad f(x)=g(x);\\quad f(x)-g(x)>0\\)</p><p>The graph translates right by 5, moving x=5 to x=10.</p><p><b>Answer: 10</b></p>",
        "zh": "<p><b>方法:</b> \\(g(x)=f(x-h)+k;\\quad f(x)=g(x);\\quad f(x)-g(x)>0\\)</p><p>图像向右平移 5，将 x=5 移至 x=10。</p><p><b>答案: 10</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Relationships between curves",
        "zh": "2. 曲线之间的关系"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Curves y=11/(x−5) and y=x−5+1 meet at x₁ and x₂. Find x₁+x₂.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>曲线 y=11/(x−5) 与 y=x−5+1 相交，求两交点横坐标之和。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(g(x)=f(x-h)+k;\\quad f(x)=g(x);\\quad f(x)-g(x)>0\\)</p><p>Let u=x−5. Then u²+u−11=0, so u₁+u₂=−1 and x₁+x₂=9.</p><p><b>Answer: 9</b></p>",
        "zh": "<p><b>方法:</b> \\(g(x)=f(x-h)+k;\\quad f(x)=g(x);\\quad f(x)-g(x)>0\\)</p><p>令 u=x−5，得 u²+u−11=0，故 u₁+u₂=−1，x₁+x₂=9。</p><p><b>答案: 9</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Relationships between curves",
        "zh": "3. 曲线之间的关系"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Curves y=12/(x−5) and y=x−5 meet at x₁ and x₂. Find x₁+x₂.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>曲线 y=12/(x−5) 与 y=x−5 相交于横坐标 x₁、x₂，求 x₁+x₂。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(g(x)=f(x-h)+k;\\quad f(x)=g(x);\\quad f(x)-g(x)>0\\)</p><p>Equate: (x−5)²=12, so the two x-values sum to 10.</p><p><b>Answer: 10</b></p>",
        "zh": "<p><b>方法:</b> \\(g(x)=f(x-h)+k;\\quad f(x)=g(x);\\quad f(x)-g(x)>0\\)</p><p>联立得 (x−5)²=12，两横坐标之和为 10。</p><p><b>答案: 10</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Relationships between curves",
        "zh": "4. 曲线之间的关系"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For f(x)=13/(x−5), g(x)=f(x−8)+5, find the vertical asymptote of g (give x).</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>f(x)=13/(x−5)，g(x)=f(x−8)+5，求 g 的垂直渐近线横坐标。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(g(x)=f(x-h)+k;\\quad f(x)=g(x);\\quad f(x)-g(x)>0\\)</p><p>The graph translates right by 8, moving x=5 to x=13.</p><p><b>Answer: 13</b></p>",
        "zh": "<p><b>方法:</b> \\(g(x)=f(x-h)+k;\\quad f(x)=g(x);\\quad f(x)-g(x)>0\\)</p><p>图像向右平移 8，将 x=5 移至 x=13。</p><p><b>答案: 13</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Relationships between curves",
        "zh": "5. 曲线之间的关系"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Curves y=3/(x−1) and y=x−1+1 meet at x₁ and x₂. Find x₁+x₂.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>曲线 y=3/(x−1) 与 y=x−1+1 相交，求两交点横坐标之和。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(g(x)=f(x-h)+k;\\quad f(x)=g(x);\\quad f(x)-g(x)>0\\)</p><p>Let u=x−1. Then u²+u−3=0, so u₁+u₂=−1 and x₁+x₂=1.</p><p><b>Answer: 1</b></p>",
        "zh": "<p><b>方法:</b> \\(g(x)=f(x-h)+k;\\quad f(x)=g(x);\\quad f(x)-g(x)>0\\)</p><p>令 u=x−1，得 u²+u−3=0，故 u₁+u₂=−1，x₁+x₂=1。</p><p><b>答案: 1</b></p>"
      }
    }
  ],
  "references": []
};
