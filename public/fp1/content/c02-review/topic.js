window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c02-review"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c03-t01). It is not this FP1 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c03-t01）视频，并非本节 FP1 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "End-of-chapter review exercise 2 · Explore 1",
        "zh": "第 2 章章末复习 · 探究 1"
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
    "en": "<h2>End-of-chapter review exercise 2</h2><h3>01 · Learning objectives</h3><ul><li>Explain and apply Vertical asymptotes.</li><li>Explain and apply Oblique asymptotes.</li><li>Explain and apply Inequalities.</li><li>Explain and apply Relationships between curves.</li></ul><h3>02 · Core concepts and derivation</h3><h4>2.1 Vertical asymptotes</h4><p>Reduce common factors first, retaining domain exclusions. A real zero of the reduced denominator gives a vertical asymptote. A cancelled factor may create a removable hole instead.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(f(x)=P(x)/Q(x),\\quad Q(a)=0,\\ P(a)\\ne0\\Rightarrow x=a\\)</div><h4>2.2 Oblique asymptotes</h4><p>Polynomial division separates the quotient from a proper rational remainder. When the degree of the numerator exceeds that of the denominator by one, the linear quotient is the oblique asymptote.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\frac{P(x)}{Q(x)}=mx+c+\\frac{R(x)}{Q(x)},\\quad y=mx+c\\)</div><h4>2.3 Inequalities</h4><p>Move all terms to one side, factor, mark numerator zeros and excluded denominator zeros, then test signs in each interval. Include zeros only for non-strict inequalities.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\frac{P(x)}{Q(x)}>0\\iff P(x),Q(x)\\text{ have the same sign},\\quad Q(x)\\ne0\\)</div><h4>2.4 Relationships between curves</h4><p>Use algebra to relate graphs, find intersections and decide which curve lies above the other. Intersections of y=f(x) and y=g(x) satisfy f(x)=g(x); domain restrictions remain.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(g(x)=f(x-h)+k;\\quad f(x)=g(x);\\quad f(x)-g(x)>0\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>For (x^2 + 8x + 7)/(x^2 - 5x - 6), find the x-coordinate of the removable hole.</p><p>The common factor x+1 vanishes at x=-1. The reduced denominator is nonzero there.</p><p><b>Answer: -1</b></p><h4>Example 2</h4><p>Find the y-intercept of the oblique asymptote of (2x^2 + 5x - 1)/(x−1).</p><p>Division gives 2x+7+6/(x−1). The asymptote is y=2x+7; hence 7.</p><p><b>Answer: 7</b></p><h4>Example 3</h4><p>Solve (x+1)/(x−6) &lt; 0.</p><p>Critical values are -1 (zero) and 6 (excluded). Signs from left to right are +, −, +. Thus -1&lt;x&lt;6.</p><p><b>Answer: -1&lt;x&lt;6</b></p><h4>Example 4</h4><p>For f(x)=7/(x−1), g(x)=f(x−6)+1, find the vertical asymptote of g (give x).</p><p>The graph translates right by 6, moving x=1 to x=7.</p><p><b>Answer: 7</b></p><h3>04 · Common errors</h3><ul><li>A cancelled denominator zero is not automatically an asymptote.</li><li>The remainder is not part of the asymptote.</li><li>Do not multiply by an expression of unknown sign without splitting cases.</li><li>A translation to the right by h replaces x by x−h.</li></ul><h3>05 · Independent practice</h3><p>Try the two learning modes: interactive exploration and one-question-at-a-time mastery practice. Then complete the original exam-style questions without looking at the solutions. Source alignment: textbook contents only.</p>",
    "zh": "<h2>第 2 章章末复习</h2><h3>01 · 学习目标</h3><ul><li>理解并运用垂直渐近线。</li><li>理解并运用斜渐近线。</li><li>理解并运用有理不等式。</li><li>理解并运用曲线之间的关系。</li></ul><h3>02 · 核心知识与推导思路</h3><h4>2.1 垂直渐近线</h4><p>先约去公因式并保留定义域限制；约分后的分母实根给出垂直渐近线，被约去的因子可能产生空点。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(f(x)=P(x)/Q(x),\\quad Q(a)=0,\\ P(a)\\ne0\\Rightarrow x=a\\)</div><h4>2.2 斜渐近线</h4><p>多项式除法将商与真分式余项分离；若分子次数比分母高一，线性商即斜渐近线。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\frac{P(x)}{Q(x)}=mx+c+\\frac{R(x)}{Q(x)},\\quad y=mx+c\\)</div><h4>2.3 有理不等式</h4><p>移项、因式分解，标出分子零点和分母排除点，然后逐区间判断符号；仅非严格不等式允许分子零点。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\frac{P(x)}{Q(x)}>0\\iff P(x),Q(x)\\text{ have the same sign},\\quad Q(x)\\ne0\\)</div><h4>2.4 曲线之间的关系</h4><p>用代数联系图像、求交点并判断上下关系；交点满足 f(x)=g(x)，仍需检查定义域。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(g(x)=f(x-h)+k;\\quad f(x)=g(x);\\quad f(x)-g(x)>0\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>求 (x^2 + 8x + 7)/(x^2 - 5x - 6) 可去空点的横坐标。</p><p>公因子 x+1 在 x=-1 为零，约分后分母在该处非零。</p><p><b>答案: -1</b></p><h4>例题 2</h4><p>求 (2x^2 + 5x - 1)/(x−1) 的斜渐近线的纵截距。</p><p>除法得到 2x+7+6/(x−1)；渐近线为 y=2x+7，故为 7。</p><p><b>答案: 7</b></p><h4>例题 3</h4><p>解不等式 (x+1)/(x−6) &lt; 0。</p><p>临界值为 -1（零点）和 6（排除点）；从左至右符号为正、负、正。因此 -1&lt;x&lt;6。</p><p><b>答案: -1&lt;x&lt;6</b></p><h4>例题 4</h4><p>f(x)=7/(x−1)，g(x)=f(x−6)+1，求 g 的垂直渐近线横坐标。</p><p>图像向右平移 6，将 x=1 移至 x=7。</p><p><b>答案: 7</b></p><h3>04 · 常见错误</h3><ul><li>被约去的分母零点不一定是渐近线。</li><li>余项不是渐近线的一部分。</li><li>不要直接乘以符号未知的表达式。</li><li>向右平移 h 应将 x 替换为 x−h。</li></ul><h3>05 · 自主练习</h3><p>先通过互动实验探究，再逐题完成错题循环测评。独立做完原创考试风格练习后再看解析。教材依据仅为所提供的目录。</p>"
  },
  "quiz": [
    {
      "id": "c02-review-q01",
      "question": {
        "en": "What can a cancelled common factor create?",
        "zh": "约去公因式可能产生什么？"
      },
      "options": [
        {
          "en": "A horizontal axis",
          "zh": "水平轴"
        },
        {
          "en": "Always a pole",
          "zh": "必为极点"
        },
        {
          "en": "A removable hole",
          "zh": "可去空点"
        },
        {
          "en": "Always a root",
          "zh": "必为零点"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Reduce common factors first, retaining domain exclusions. A real zero of the reduced denominator gives a vertical asymptote. A cancelled factor may create a removable hole instead. A cancelled denominator zero is not automatically an asymptote.",
        "zh": "先约去公因式并保留定义域限制；约分后的分母实根给出垂直渐近线，被约去的因子可能产生空点。 被约去的分母零点不一定是渐近线。"
      }
    },
    {
      "id": "c02-review-q02",
      "question": {
        "en": "Which part of polynomial division gives the oblique asymptote?",
        "zh": "多项式除法哪部分给出斜渐近线？"
      },
      "options": [
        {
          "en": "Remainder",
          "zh": "余项"
        },
        {
          "en": "Denominator",
          "zh": "分母"
        },
        {
          "en": "Linear quotient",
          "zh": "线性商"
        },
        {
          "en": "Numerator",
          "zh": "分子"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Polynomial division separates the quotient from a proper rational remainder. When the degree of the numerator exceeds that of the denominator by one, the linear quotient is the oblique asymptote. The remainder is not part of the asymptote.",
        "zh": "多项式除法将商与真分式余项分离；若分子次数比分母高一，线性商即斜渐近线。 余项不是渐近线的一部分。"
      }
    },
    {
      "id": "c02-review-q03",
      "question": {
        "en": "Can a denominator zero belong to the solution?",
        "zh": "分母零点能属于解集吗？"
      },
      "options": [
        {
          "en": "Only for ≤",
          "zh": "仅≤时"
        },
        {
          "en": "Never",
          "zh": "不能"
        },
        {
          "en": "Only for ≥",
          "zh": "仅≥时"
        },
        {
          "en": "Always",
          "zh": "总能"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Move all terms to one side, factor, mark numerator zeros and excluded denominator zeros, then test signs in each interval. Include zeros only for non-strict inequalities. Do not multiply by an expression of unknown sign without splitting cases.",
        "zh": "移项、因式分解，标出分子零点和分母排除点，然后逐区间判断符号；仅非严格不等式允许分子零点。 不要直接乘以符号未知的表达式。"
      }
    },
    {
      "id": "c02-review-q04",
      "question": {
        "en": "What equation finds intersections of y=f(x) and y=g(x)?",
        "zh": "两曲线交点满足什么方程？"
      },
      "options": [
        {
          "en": "f′(x)=g′(x)",
          "zh": "f′(x)=g′(x)"
        },
        {
          "en": "f(x)=g(x)",
          "zh": "f(x)=g(x)"
        },
        {
          "en": "f(x)g(x)=0",
          "zh": "f(x)g(x)=0"
        },
        {
          "en": "f(x)+g(x)=0",
          "zh": "f(x)+g(x)=0"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Use algebra to relate graphs, find intersections and decide which curve lies above the other. Intersections of y=f(x) and y=g(x) satisfy f(x)=g(x); domain restrictions remain. A translation to the right by h replaces x by x−h.",
        "zh": "用代数联系图像、求交点并判断上下关系；交点满足 f(x)=g(x)，仍需检查定义域。 向右平移 h 应将 x 替换为 x−h。"
      }
    },
    {
      "id": "c02-review-q05",
      "question": {
        "en": "Find the limiting y-value at the removable hole of (x^2 + 15x + 44)/(x^2 - 3x - 28).",
        "zh": "求 (x^2 + 15x + 44)/(x^2 - 3x - 28) 可去空点处的极限纵坐标。"
      },
      "options": [
        {
          "en": "-18/11",
          "zh": "-18/11"
        },
        {
          "en": "7/11",
          "zh": "7/11"
        },
        {
          "en": "4/11",
          "zh": "4/11"
        },
        {
          "en": "-7/11",
          "zh": "-7/11"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "After cancelling, evaluate (x + 11)/(x - 7) at x=-4: -7/11.",
        "zh": "约分后将 x=-4 代入 (x + 11)/(x - 7) 得 -7/11。"
      }
    },
    {
      "id": "c02-review-q06",
      "question": {
        "en": "Find the height at x=7 of the oblique asymptote of (5x^2 - 9x - 37)/(x−4).",
        "zh": "求 (5x^2 - 9x - 37)/(x−4) 的斜渐近线的在 x=7 的纵坐标。"
      },
      "options": [
        {
          "en": "45",
          "zh": "45"
        },
        {
          "en": "-46",
          "zh": "-46"
        },
        {
          "en": "46",
          "zh": "46"
        },
        {
          "en": "47",
          "zh": "47"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Division gives 5x+11+7/(x−4). The asymptote is y=5x+11; hence 46.",
        "zh": "除法得到 5x+11+7/(x−4)；渐近线为 y=5x+11，故为 46。"
      }
    },
    {
      "id": "c02-review-q07",
      "question": {
        "en": "Solve (x+4)/(x−7) ≥ 0.",
        "zh": "解不等式 (x+4)/(x−7) ≥ 0。"
      },
      "options": [
        {
          "en": "x<-4 or x>7",
          "zh": "x<-4 or x>7"
        },
        {
          "en": "x≤-4 or x>7",
          "zh": "x≤-4 or x>7"
        },
        {
          "en": "-4<x<7",
          "zh": "-4<x<7"
        },
        {
          "en": "-4≤x<7",
          "zh": "-4≤x<7"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Critical values are -4 (zero) and 7 (excluded). Signs from left to right are +, −, +. Thus x≤-4 or x>7.",
        "zh": "临界值为 -4（零点）和 7（排除点）；从左至右符号为正、负、正。因此 x≤-4 or x>7。"
      }
    },
    {
      "id": "c02-review-q08",
      "question": {
        "en": "Curves y=11/(x−4) and y=x−4+1 meet at x₁ and x₂. Find x₁+x₂.",
        "zh": "曲线 y=11/(x−4) 与 y=x−4+1 相交，求两交点横坐标之和。"
      },
      "options": [
        {
          "en": "-7",
          "zh": "-7"
        },
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "7",
          "zh": "7"
        },
        {
          "en": "8",
          "zh": "8"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Let u=x−4. Then u²+u−11=0, so u₁+u₂=−1 and x₁+x₂=7.",
        "zh": "令 u=x−4，得 u²+u−11=0，故 u₁+u₂=−1，x₁+x₂=7。"
      }
    },
    {
      "id": "c02-review-q09",
      "question": {
        "en": "Find the vertical asymptote x=a of (x^2 + 16x + 48)/(x^2 - 4x - 32). Give a.",
        "zh": "求 (x^2 + 16x + 48)/(x^2 - 4x - 32) 的垂直渐近线 x=a，给出 a。"
      },
      "options": [
        {
          "en": "8",
          "zh": "8"
        },
        {
          "en": "7",
          "zh": "7"
        },
        {
          "en": "-8",
          "zh": "-8"
        },
        {
          "en": "9",
          "zh": "9"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Cancel x+4; the remaining denominator x−8 vanishes at 8, with nonzero numerator.",
        "zh": "约去 x+4；剩余分母 x−8 在 8 为零且分子非零。"
      }
    },
    {
      "id": "c02-review-q10",
      "question": {
        "en": "Find the gradient of the oblique asymptote of (5x^2 - 8x - 40)/(x−4).",
        "zh": "求 (5x^2 - 8x - 40)/(x−4) 的斜渐近线的斜率。"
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
          "en": "4",
          "zh": "4"
        },
        {
          "en": "5",
          "zh": "5"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Division gives 5x+12+8/(x−4). The asymptote is y=5x+12; hence 5.",
        "zh": "除法得到 5x+12+8/(x−4)；渐近线为 y=5x+12，故为 5。"
      }
    },
    {
      "id": "c02-review-q11",
      "question": {
        "en": "Solve (x+4)/(x−8) > 0.",
        "zh": "解不等式 (x+4)/(x−8) > 0。"
      },
      "options": [
        {
          "en": "x≤-4 or x>8",
          "zh": "x≤-4 or x>8"
        },
        {
          "en": "x<-4 or x>8",
          "zh": "x<-4 or x>8"
        },
        {
          "en": "-4≤x<8",
          "zh": "-4≤x<8"
        },
        {
          "en": "-4<x<8",
          "zh": "-4<x<8"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Critical values are -4 (zero) and 8 (excluded). Signs from left to right are +, −, +. Thus x<-4 or x>8.",
        "zh": "临界值为 -4（零点）和 8（排除点）；从左至右符号为正、负、正。因此 x<-4 or x>8。"
      }
    },
    {
      "id": "c02-review-q12",
      "question": {
        "en": "Curves y=12/(x−4) and y=x−4 meet at x₁ and x₂. Find x₁+x₂.",
        "zh": "曲线 y=12/(x−4) 与 y=x−4 相交于横坐标 x₁、x₂，求 x₁+x₂。"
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
        "en": "Equate: (x−4)²=12, so the two x-values sum to 8.",
        "zh": "联立得 (x−4)²=12，两横坐标之和为 8。"
      }
    },
    {
      "id": "c02-review-q13",
      "question": {
        "en": "For (x^2 + 12x + 35)/(x^2 + 3x - 10), find the x-coordinate of the removable hole.",
        "zh": "求 (x^2 + 12x + 35)/(x^2 + 3x - 10) 可去空点的横坐标。"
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
          "en": "-5",
          "zh": "-5"
        },
        {
          "en": "-6",
          "zh": "-6"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The common factor x+5 vanishes at x=-5. The reduced denominator is nonzero there.",
        "zh": "公因子 x+5 在 x=-5 为零，约分后分母在该处非零。"
      }
    },
    {
      "id": "c02-review-q14",
      "question": {
        "en": "Find the y-intercept of the oblique asymptote of (6x^2 - 23x - 33)/(x−5).",
        "zh": "求 (6x^2 - 23x - 33)/(x−5) 的斜渐近线的纵截距。"
      },
      "options": [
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
        },
        {
          "en": "-7",
          "zh": "-7"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Division gives 6x+7+2/(x−5). The asymptote is y=6x+7; hence 7.",
        "zh": "除法得到 6x+7+2/(x−5)；渐近线为 y=6x+7，故为 7。"
      }
    },
    {
      "id": "c02-review-q15",
      "question": {
        "en": "Solve (x+5)/(x−2) < 0.",
        "zh": "解不等式 (x+5)/(x−2) < 0。"
      },
      "options": [
        {
          "en": "x<-5 or x>2",
          "zh": "x<-5 or x>2"
        },
        {
          "en": "x≤-5 or x>2",
          "zh": "x≤-5 or x>2"
        },
        {
          "en": "-5<x<2",
          "zh": "-5<x<2"
        },
        {
          "en": "-5≤x<2",
          "zh": "-5≤x<2"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Critical values are -5 (zero) and 2 (excluded). Signs from left to right are +, −, +. Thus -5<x<2.",
        "zh": "临界值为 -5（零点）和 2（排除点）；从左至右符号为正、负、正。因此 -5<x<2。"
      }
    },
    {
      "id": "c02-review-q16",
      "question": {
        "en": "For f(x)=7/(x−5), g(x)=f(x−2)+5, find the vertical asymptote of g (give x).",
        "zh": "f(x)=7/(x−5)，g(x)=f(x−2)+5，求 g 的垂直渐近线横坐标。"
      },
      "options": [
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "8",
          "zh": "8"
        },
        {
          "en": "-7",
          "zh": "-7"
        },
        {
          "en": "7",
          "zh": "7"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The graph translates right by 2, moving x=5 to x=7.",
        "zh": "图像向右平移 2，将 x=5 移至 x=7。"
      }
    },
    {
      "id": "c02-review-q17",
      "question": {
        "en": "Find the limiting y-value at the removable hole of (x^2 + 13x + 40)/(x^2 + 2x - 15).",
        "zh": "求 (x^2 + 13x + 40)/(x^2 + 2x - 15) 可去空点处的极限纵坐标。"
      },
      "options": [
        {
          "en": "-11/8",
          "zh": "-11/8"
        },
        {
          "en": "-3/8",
          "zh": "-3/8"
        },
        {
          "en": "5/8",
          "zh": "5/8"
        },
        {
          "en": "3/8",
          "zh": "3/8"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "After cancelling, evaluate (x + 8)/(x - 3) at x=-5: -3/8.",
        "zh": "约分后将 x=-5 代入 (x + 8)/(x - 3) 得 -3/8。"
      }
    },
    {
      "id": "c02-review-q18",
      "question": {
        "en": "Find the height at x=3 of the oblique asymptote of (6x^2 - 22x - 37)/(x−5).",
        "zh": "求 (6x^2 - 22x - 37)/(x−5) 的斜渐近线的在 x=3 的纵坐标。"
      },
      "options": [
        {
          "en": "25",
          "zh": "25"
        },
        {
          "en": "27",
          "zh": "27"
        },
        {
          "en": "26",
          "zh": "26"
        },
        {
          "en": "-26",
          "zh": "-26"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Division gives 6x+8+3/(x−5). The asymptote is y=6x+8; hence 26.",
        "zh": "除法得到 6x+8+3/(x−5)；渐近线为 y=6x+8，故为 26。"
      }
    },
    {
      "id": "c02-review-q19",
      "question": {
        "en": "Solve (x+5)/(x−3) ≥ 0.",
        "zh": "解不等式 (x+5)/(x−3) ≥ 0。"
      },
      "options": [
        {
          "en": "x≤-5 or x>3",
          "zh": "x≤-5 or x>3"
        },
        {
          "en": "-5<x<3",
          "zh": "-5<x<3"
        },
        {
          "en": "x<-5 or x>3",
          "zh": "x<-5 or x>3"
        },
        {
          "en": "-5≤x<3",
          "zh": "-5≤x<3"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Critical values are -5 (zero) and 3 (excluded). Signs from left to right are +, −, +. Thus x≤-5 or x>3.",
        "zh": "临界值为 -5（零点）和 3（排除点）；从左至右符号为正、负、正。因此 x≤-5 or x>3。"
      }
    },
    {
      "id": "c02-review-q20",
      "question": {
        "en": "Curves y=8/(x−5) and y=x−5+1 meet at x₁ and x₂. Find x₁+x₂.",
        "zh": "曲线 y=8/(x−5) 与 y=x−5+1 相交，求两交点横坐标之和。"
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
          "en": "-9",
          "zh": "-9"
        },
        {
          "en": "10",
          "zh": "10"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Let u=x−5. Then u²+u−8=0, so u₁+u₂=−1 and x₁+x₂=9.",
        "zh": "令 u=x−5，得 u²+u−8=0，故 u₁+u₂=−1，x₁+x₂=9。"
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
        "en": "<p>Find the vertical asymptote x=a of (x^2 + 10x + 21)/(x^2 - x - 12). Give a.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求 (x^2 + 10x + 21)/(x^2 - x - 12) 的垂直渐近线 x=a，给出 a。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(f(x)=P(x)/Q(x),\\quad Q(a)=0,\\ P(a)\\ne0\\Rightarrow x=a\\)</p><p>Cancel x+3; the remaining denominator x−4 vanishes at 4, with nonzero numerator.</p><p><b>Answer: 4</b></p>",
        "zh": "<p><b>方法:</b> \\(f(x)=P(x)/Q(x),\\quad Q(a)=0,\\ P(a)\\ne0\\Rightarrow x=a\\)</p><p>约去 x+3；剩余分母 x−4 在 4 为零且分子非零。</p><p><b>答案: 4</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Oblique asymptotes",
        "zh": "2. 斜渐近线"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find the y-intercept of the oblique asymptote of (4x^2 - 4x - 19)/(x−3).</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求 (4x^2 - 4x - 19)/(x−3) 的斜渐近线的纵截距。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\frac{P(x)}{Q(x)}=mx+c+\\frac{R(x)}{Q(x)},\\quad y=mx+c\\)</p><p>Division gives 4x+8+5/(x−3). The asymptote is y=4x+8; hence 8.</p><p><b>Answer: 8</b></p>",
        "zh": "<p><b>方法:</b> \\(\\frac{P(x)}{Q(x)}=mx+c+\\frac{R(x)}{Q(x)},\\quad y=mx+c\\)</p><p>除法得到 4x+8+5/(x−3)；渐近线为 y=4x+8，故为 8。</p><p><b>答案: 8</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Inequalities",
        "zh": "3. 有理不等式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Solve (x+3)/(x−6) ≥ 0.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>解不等式 (x+3)/(x−6) ≥ 0。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\frac{P(x)}{Q(x)}>0\\iff P(x),Q(x)\\text{ have the same sign},\\quad Q(x)\\ne0\\)</p><p>Critical values are -3 (zero) and 6 (excluded). Signs from left to right are +, −, +. Thus x≤-3 or x&gt;6.</p><p><b>Answer: x≤-3 or x&gt;6</b></p>",
        "zh": "<p><b>方法:</b> \\(\\frac{P(x)}{Q(x)}>0\\iff P(x),Q(x)\\text{ have the same sign},\\quad Q(x)\\ne0\\)</p><p>临界值为 -3（零点）和 6（排除点）；从左至右符号为正、负、正。因此 x≤-3 or x&gt;6。</p><p><b>答案: x≤-3 or x&gt;6</b></p>"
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
        "en": "<p>Curves y=10/(x−3) and y=x−3 meet at x₁ and x₂. Find x₁+x₂.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>曲线 y=10/(x−3) 与 y=x−3 相交于横坐标 x₁、x₂，求 x₁+x₂。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(g(x)=f(x-h)+k;\\quad f(x)=g(x);\\quad f(x)-g(x)>0\\)</p><p>Equate: (x−3)²=10, so the two x-values sum to 6.</p><p><b>Answer: 6</b></p>",
        "zh": "<p><b>方法:</b> \\(g(x)=f(x-h)+k;\\quad f(x)=g(x);\\quad f(x)-g(x)>0\\)</p><p>联立得 (x−3)²=10，两横坐标之和为 6。</p><p><b>答案: 6</b></p>"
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
        "en": "<p>For (x^2 + 14x + 33)/(x^2 - 5x - 24), find the x-coordinate of the removable hole.</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求 (x^2 + 14x + 33)/(x^2 - 5x - 24) 可去空点的横坐标。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(f(x)=P(x)/Q(x),\\quad Q(a)=0,\\ P(a)\\ne0\\Rightarrow x=a\\)</p><p>The common factor x+3 vanishes at x=-3. The reduced denominator is nonzero there.</p><p><b>Answer: -3</b></p>",
        "zh": "<p><b>方法:</b> \\(f(x)=P(x)/Q(x),\\quad Q(a)=0,\\ P(a)\\ne0\\Rightarrow x=a\\)</p><p>公因子 x+3 在 x=-3 为零，约分后分母在该处非零。</p><p><b>答案: -3</b></p>"
      }
    },
    {
      "title": {
        "en": "6. Oblique asymptotes",
        "zh": "6. 斜渐近线"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find the height at x=2 of the oblique asymptote of (5x^2 - 14x - 22)/(x−4).</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求 (5x^2 - 14x - 22)/(x−4) 的斜渐近线的在 x=2 的纵坐标。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\frac{P(x)}{Q(x)}=mx+c+\\frac{R(x)}{Q(x)},\\quad y=mx+c\\)</p><p>Division gives 5x+6+2/(x−4). The asymptote is y=5x+6; hence 16.</p><p><b>Answer: 16</b></p>",
        "zh": "<p><b>方法:</b> \\(\\frac{P(x)}{Q(x)}=mx+c+\\frac{R(x)}{Q(x)},\\quad y=mx+c\\)</p><p>除法得到 5x+6+2/(x−4)；渐近线为 y=5x+6，故为 16。</p><p><b>答案: 16</b></p>"
      }
    }
  ],
  "references": []
};
