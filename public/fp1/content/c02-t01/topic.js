window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c02-t01"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c02-t01). It is not this FP1 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c02-t01）视频，并非本节 FP1 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Vertical asymptotes · Explore 1",
        "zh": "垂直渐近线 · 探究 1"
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
        "en": "Vertical asymptotes · Explore 2",
        "zh": "垂直渐近线 · 探究 2"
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
    "en": "<h2>Vertical asymptotes</h2><h3>01 · Learning objectives</h3><ul><li>Explain and apply Vertical asymptotes.</li></ul><h3>02 · Core concepts and derivation</h3><h4>2.1 Vertical asymptotes</h4><p>Reduce common factors first, retaining domain exclusions. A real zero of the reduced denominator gives a vertical asymptote. A cancelled factor may create a removable hole instead.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(f(x)=P(x)/Q(x),\\quad Q(a)=0,\\ P(a)\\ne0\\Rightarrow x=a\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Find the vertical asymptote x=a of (x^2 + 4x + 3)/(x^2 - x - 2). Give a.</p><p>Cancel x+1; the remaining denominator x−2 vanishes at 2, with nonzero numerator.</p><p><b>Answer: 2</b></p><h4>Example 2</h4><p>For (x^2 + 5x + 4)/(x^2 - 2x - 3), find the x-coordinate of the removable hole.</p><p>The common factor x+1 vanishes at x=-1. The reduced denominator is nonzero there.</p><p><b>Answer: -1</b></p><h4>Example 3</h4><p>Find the limiting y-value at the removable hole of (x^2 + 6x + 5)/(x^2 - 3x - 4).</p><p>After cancelling, evaluate (x + 5)/(x - 4) at x=-1: -4/5.</p><p><b>Answer: -4/5</b></p><h4>Example 4</h4><p>For (x^2 + 8x + 7)/(x^2 - 5x - 6), find the x-coordinate of the removable hole.</p><p>The common factor x+1 vanishes at x=-1. The reduced denominator is nonzero there.</p><p><b>Answer: -1</b></p><h3>04 · Common errors</h3><ul><li>A cancelled denominator zero is not automatically an asymptote.</li></ul><h3>05 · Independent practice</h3><p>Try the two learning modes: interactive exploration and one-question-at-a-time mastery practice. Then complete the original exam-style questions without looking at the solutions. Source alignment: textbook contents only.</p>",
    "zh": "<h2>垂直渐近线</h2><h3>01 · 学习目标</h3><ul><li>理解并运用垂直渐近线。</li></ul><h3>02 · 核心知识与推导思路</h3><h4>2.1 垂直渐近线</h4><p>先约去公因式并保留定义域限制；约分后的分母实根给出垂直渐近线，被约去的因子可能产生空点。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(f(x)=P(x)/Q(x),\\quad Q(a)=0,\\ P(a)\\ne0\\Rightarrow x=a\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>求 (x^2 + 4x + 3)/(x^2 - x - 2) 的垂直渐近线 x=a，给出 a。</p><p>约去 x+1；剩余分母 x−2 在 2 为零且分子非零。</p><p><b>答案: 2</b></p><h4>例题 2</h4><p>求 (x^2 + 5x + 4)/(x^2 - 2x - 3) 可去空点的横坐标。</p><p>公因子 x+1 在 x=-1 为零，约分后分母在该处非零。</p><p><b>答案: -1</b></p><h4>例题 3</h4><p>求 (x^2 + 6x + 5)/(x^2 - 3x - 4) 可去空点处的极限纵坐标。</p><p>约分后将 x=-1 代入 (x + 5)/(x - 4) 得 -4/5。</p><p><b>答案: -4/5</b></p><h4>例题 4</h4><p>求 (x^2 + 8x + 7)/(x^2 - 5x - 6) 可去空点的横坐标。</p><p>公因子 x+1 在 x=-1 为零，约分后分母在该处非零。</p><p><b>答案: -1</b></p><h3>04 · 常见错误</h3><ul><li>被约去的分母零点不一定是渐近线。</li></ul><h3>05 · 自主练习</h3><p>先通过互动实验探究，再逐题完成错题循环测评。独立做完原创考试风格练习后再看解析。教材依据仅为所提供的目录。</p>"
  },
  "quiz": [
    {
      "id": "c02-t01-q01",
      "question": {
        "en": "What can a cancelled common factor create?",
        "zh": "约去公因式可能产生什么？"
      },
      "options": [
        {
          "en": "Always a root",
          "zh": "必为零点"
        },
        {
          "en": "A removable hole",
          "zh": "可去空点"
        },
        {
          "en": "A horizontal axis",
          "zh": "水平轴"
        },
        {
          "en": "Always a pole",
          "zh": "必为极点"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Reduce common factors first, retaining domain exclusions. A real zero of the reduced denominator gives a vertical asymptote. A cancelled factor may create a removable hole instead. A cancelled denominator zero is not automatically an asymptote.",
        "zh": "先约去公因式并保留定义域限制；约分后的分母实根给出垂直渐近线，被约去的因子可能产生空点。 被约去的分母零点不一定是渐近线。"
      }
    },
    {
      "id": "c02-t01-q02",
      "question": {
        "en": "Find the vertical asymptote x=a of (x^2 + 10x + 9)/(x^2 - 7x - 8). Give a.",
        "zh": "求 (x^2 + 10x + 9)/(x^2 - 7x - 8) 的垂直渐近线 x=a，给出 a。"
      },
      "options": [
        {
          "en": "7",
          "zh": "7"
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
          "en": "8",
          "zh": "8"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Cancel x+1; the remaining denominator x−8 vanishes at 8, with nonzero numerator.",
        "zh": "约去 x+1；剩余分母 x−8 在 8 为零且分子非零。"
      }
    },
    {
      "id": "c02-t01-q03",
      "question": {
        "en": "For (x^2 + 6x + 8)/(x^2 - 4), find the x-coordinate of the removable hole.",
        "zh": "求 (x^2 + 6x + 8)/(x^2 - 4) 可去空点的横坐标。"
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
          "en": "-1",
          "zh": "-1"
        },
        {
          "en": "-2",
          "zh": "-2"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The common factor x+2 vanishes at x=-2. The reduced denominator is nonzero there.",
        "zh": "公因子 x+2 在 x=-2 为零，约分后分母在该处非零。"
      }
    },
    {
      "id": "c02-t01-q04",
      "question": {
        "en": "Find the limiting y-value at the removable hole of (x^2 + 7x + 10)/(x^2 - x - 6).",
        "zh": "求 (x^2 + 7x + 10)/(x^2 - x - 6) 可去空点处的极限纵坐标。"
      },
      "options": [
        {
          "en": "-8/5",
          "zh": "-8/5"
        },
        {
          "en": "-3/5",
          "zh": "-3/5"
        },
        {
          "en": "2/5",
          "zh": "2/5"
        },
        {
          "en": "3/5",
          "zh": "3/5"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "After cancelling, evaluate (x + 5)/(x - 3) at x=-2: -3/5.",
        "zh": "约分后将 x=-2 代入 (x + 5)/(x - 3) 得 -3/5。"
      }
    },
    {
      "id": "c02-t01-q05",
      "question": {
        "en": "Find the vertical asymptote x=a of (x^2 + 8x + 12)/(x^2 - 2x - 8). Give a.",
        "zh": "求 (x^2 + 8x + 12)/(x^2 - 2x - 8) 的垂直渐近线 x=a，给出 a。"
      },
      "options": [
        {
          "en": "4",
          "zh": "4"
        },
        {
          "en": "5",
          "zh": "5"
        },
        {
          "en": "3",
          "zh": "3"
        },
        {
          "en": "-4",
          "zh": "-4"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Cancel x+2; the remaining denominator x−4 vanishes at 4, with nonzero numerator.",
        "zh": "约去 x+2；剩余分母 x−4 在 4 为零且分子非零。"
      }
    },
    {
      "id": "c02-t01-q06",
      "question": {
        "en": "For (x^2 + 9x + 14)/(x^2 - 3x - 10), find the x-coordinate of the removable hole.",
        "zh": "求 (x^2 + 9x + 14)/(x^2 - 3x - 10) 可去空点的横坐标。"
      },
      "options": [
        {
          "en": "-2",
          "zh": "-2"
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
          "en": "-1",
          "zh": "-1"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "The common factor x+2 vanishes at x=-2. The reduced denominator is nonzero there.",
        "zh": "公因子 x+2 在 x=-2 为零，约分后分母在该处非零。"
      }
    },
    {
      "id": "c02-t01-q07",
      "question": {
        "en": "Find the limiting y-value at the removable hole of (x^2 + 10x + 16)/(x^2 - 4x - 12).",
        "zh": "求 (x^2 + 10x + 16)/(x^2 - 4x - 12) 可去空点处的极限纵坐标。"
      },
      "options": [
        {
          "en": "1/4",
          "zh": "1/4"
        },
        {
          "en": "3/4",
          "zh": "3/4"
        },
        {
          "en": "-3/4",
          "zh": "-3/4"
        },
        {
          "en": "-7/4",
          "zh": "-7/4"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "After cancelling, evaluate (x + 8)/(x - 6) at x=-2: -3/4.",
        "zh": "约分后将 x=-2 代入 (x + 8)/(x - 6) 得 -3/4。"
      }
    },
    {
      "id": "c02-t01-q08",
      "question": {
        "en": "Find the vertical asymptote x=a of (x^2 + 11x + 18)/(x^2 - 5x - 14). Give a.",
        "zh": "求 (x^2 + 11x + 18)/(x^2 - 5x - 14) 的垂直渐近线 x=a，给出 a。"
      },
      "options": [
        {
          "en": "7",
          "zh": "7"
        },
        {
          "en": "-7",
          "zh": "-7"
        },
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "8",
          "zh": "8"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Cancel x+2; the remaining denominator x−7 vanishes at 7, with nonzero numerator.",
        "zh": "约去 x+2；剩余分母 x−7 在 7 为零且分子非零。"
      }
    },
    {
      "id": "c02-t01-q09",
      "question": {
        "en": "For (x^2 + 12x + 20)/(x^2 - 6x - 16), find the x-coordinate of the removable hole.",
        "zh": "求 (x^2 + 12x + 20)/(x^2 - 6x - 16) 可去空点的横坐标。"
      },
      "options": [
        {
          "en": "2",
          "zh": "2"
        },
        {
          "en": "-1",
          "zh": "-1"
        },
        {
          "en": "-2",
          "zh": "-2"
        },
        {
          "en": "-3",
          "zh": "-3"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The common factor x+2 vanishes at x=-2. The reduced denominator is nonzero there.",
        "zh": "公因子 x+2 在 x=-2 为零，约分后分母在该处非零。"
      }
    },
    {
      "id": "c02-t01-q10",
      "question": {
        "en": "Find the limiting y-value at the removable hole of (x^2 + 8x + 15)/(x^2 + x - 6).",
        "zh": "求 (x^2 + 8x + 15)/(x^2 + x - 6) 可去空点处的极限纵坐标。"
      },
      "options": [
        {
          "en": "2/5",
          "zh": "2/5"
        },
        {
          "en": "3/5",
          "zh": "3/5"
        },
        {
          "en": "-2/5",
          "zh": "-2/5"
        },
        {
          "en": "-7/5",
          "zh": "-7/5"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "After cancelling, evaluate (x + 5)/(x - 2) at x=-3: -2/5.",
        "zh": "约分后将 x=-3 代入 (x + 5)/(x - 2) 得 -2/5。"
      }
    },
    {
      "id": "c02-t01-q11",
      "question": {
        "en": "Find the vertical asymptote x=a of (x^2 + 9x + 18)/(x^2 - 9). Give a.",
        "zh": "求 (x^2 + 9x + 18)/(x^2 - 9) 的垂直渐近线 x=a，给出 a。"
      },
      "options": [
        {
          "en": "2",
          "zh": "2"
        },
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
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Cancel x+3; the remaining denominator x−3 vanishes at 3, with nonzero numerator.",
        "zh": "约去 x+3；剩余分母 x−3 在 3 为零且分子非零。"
      }
    },
    {
      "id": "c02-t01-q12",
      "question": {
        "en": "For (x^2 + 10x + 21)/(x^2 - x - 12), find the x-coordinate of the removable hole.",
        "zh": "求 (x^2 + 10x + 21)/(x^2 - x - 12) 可去空点的横坐标。"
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
          "en": "-3",
          "zh": "-3"
        },
        {
          "en": "-2",
          "zh": "-2"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The common factor x+3 vanishes at x=-3. The reduced denominator is nonzero there.",
        "zh": "公因子 x+3 在 x=-3 为零，约分后分母在该处非零。"
      }
    },
    {
      "id": "c02-t01-q13",
      "question": {
        "en": "Find the limiting y-value at the removable hole of (x^2 + 11x + 24)/(x^2 - 2x - 15).",
        "zh": "求 (x^2 + 11x + 24)/(x^2 - 2x - 15) 可去空点处的极限纵坐标。"
      },
      "options": [
        {
          "en": "5/8",
          "zh": "5/8"
        },
        {
          "en": "-13/8",
          "zh": "-13/8"
        },
        {
          "en": "-5/8",
          "zh": "-5/8"
        },
        {
          "en": "3/8",
          "zh": "3/8"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "After cancelling, evaluate (x + 8)/(x - 5) at x=-3: -5/8.",
        "zh": "约分后将 x=-3 代入 (x + 8)/(x - 5) 得 -5/8。"
      }
    },
    {
      "id": "c02-t01-q14",
      "question": {
        "en": "Find the vertical asymptote x=a of (x^2 + 12x + 27)/(x^2 - 3x - 18). Give a.",
        "zh": "求 (x^2 + 12x + 27)/(x^2 - 3x - 18) 的垂直渐近线 x=a，给出 a。"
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
        "en": "Cancel x+3; the remaining denominator x−6 vanishes at 6, with nonzero numerator.",
        "zh": "约去 x+3；剩余分母 x−6 在 6 为零且分子非零。"
      }
    },
    {
      "id": "c02-t01-q15",
      "question": {
        "en": "For (x^2 + 13x + 30)/(x^2 - 4x - 21), find the x-coordinate of the removable hole.",
        "zh": "求 (x^2 + 13x + 30)/(x^2 - 4x - 21) 可去空点的横坐标。"
      },
      "options": [
        {
          "en": "3",
          "zh": "3"
        },
        {
          "en": "-2",
          "zh": "-2"
        },
        {
          "en": "-4",
          "zh": "-4"
        },
        {
          "en": "-3",
          "zh": "-3"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The common factor x+3 vanishes at x=-3. The reduced denominator is nonzero there.",
        "zh": "公因子 x+3 在 x=-3 为零，约分后分母在该处非零。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Vertical asymptotes",
        "zh": "1. 垂直渐近线"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For (x^2 + 15x + 50)/(x^2 - 25), find the x-coordinate of the removable hole.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求 (x^2 + 15x + 50)/(x^2 - 25) 可去空点的横坐标。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(f(x)=P(x)/Q(x),\\quad Q(a)=0,\\ P(a)\\ne0\\Rightarrow x=a\\)</p><p>The common factor x+5 vanishes at x=-5. The reduced denominator is nonzero there.</p><p><b>Answer: -5</b></p>",
        "zh": "<p><b>方法:</b> \\(f(x)=P(x)/Q(x),\\quad Q(a)=0,\\ P(a)\\ne0\\Rightarrow x=a\\)</p><p>公因子 x+5 在 x=-5 为零，约分后分母在该处非零。</p><p><b>答案: -5</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Vertical asymptotes",
        "zh": "2. 垂直渐近线"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find the limiting y-value at the removable hole of (x^2 + 16x + 55)/(x^2 - x - 30).</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求 (x^2 + 16x + 55)/(x^2 - x - 30) 可去空点处的极限纵坐标。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(f(x)=P(x)/Q(x),\\quad Q(a)=0,\\ P(a)\\ne0\\Rightarrow x=a\\)</p><p>After cancelling, evaluate (x + 11)/(x - 6) at x=-5: -6/11.</p><p><b>Answer: -6/11</b></p>",
        "zh": "<p><b>方法:</b> \\(f(x)=P(x)/Q(x),\\quad Q(a)=0,\\ P(a)\\ne0\\Rightarrow x=a\\)</p><p>约分后将 x=-5 代入 (x + 11)/(x - 6) 得 -6/11。</p><p><b>答案: -6/11</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Vertical asymptotes",
        "zh": "3. 垂直渐近线"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find the vertical asymptote x=a of (x^2 + 17x + 60)/(x^2 - 2x - 35). Give a.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求 (x^2 + 17x + 60)/(x^2 - 2x - 35) 的垂直渐近线 x=a，给出 a。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(f(x)=P(x)/Q(x),\\quad Q(a)=0,\\ P(a)\\ne0\\Rightarrow x=a\\)</p><p>Cancel x+5; the remaining denominator x−7 vanishes at 7, with nonzero numerator.</p><p><b>Answer: 7</b></p>",
        "zh": "<p><b>方法:</b> \\(f(x)=P(x)/Q(x),\\quad Q(a)=0,\\ P(a)\\ne0\\Rightarrow x=a\\)</p><p>约去 x+5；剩余分母 x−7 在 7 为零且分子非零。</p><p><b>答案: 7</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Vertical asymptotes",
        "zh": "4. 垂直渐近线"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>For (x^2 + 18x + 65)/(x^2 - 3x - 40), find the x-coordinate of the removable hole.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求 (x^2 + 18x + 65)/(x^2 - 3x - 40) 可去空点的横坐标。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(f(x)=P(x)/Q(x),\\quad Q(a)=0,\\ P(a)\\ne0\\Rightarrow x=a\\)</p><p>The common factor x+5 vanishes at x=-5. The reduced denominator is nonzero there.</p><p><b>Answer: -5</b></p>",
        "zh": "<p><b>方法:</b> \\(f(x)=P(x)/Q(x),\\quad Q(a)=0,\\ P(a)\\ne0\\Rightarrow x=a\\)</p><p>公因子 x+5 在 x=-5 为零，约分后分母在该处非零。</p><p><b>答案: -5</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Vertical asymptotes",
        "zh": "5. 垂直渐近线"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find the limiting y-value at the removable hole of (x^2 + 4x + 3)/(x^2 - x - 2).</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求 (x^2 + 4x + 3)/(x^2 - x - 2) 可去空点处的极限纵坐标。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(f(x)=P(x)/Q(x),\\quad Q(a)=0,\\ P(a)\\ne0\\Rightarrow x=a\\)</p><p>After cancelling, evaluate (x + 3)/(x - 2) at x=-1: -2/3.</p><p><b>Answer: -2/3</b></p>",
        "zh": "<p><b>方法:</b> \\(f(x)=P(x)/Q(x),\\quad Q(a)=0,\\ P(a)\\ne0\\Rightarrow x=a\\)</p><p>约分后将 x=-1 代入 (x + 3)/(x - 2) 得 -2/3。</p><p><b>答案: -2/3</b></p>"
      }
    }
  ],
  "references": []
};
