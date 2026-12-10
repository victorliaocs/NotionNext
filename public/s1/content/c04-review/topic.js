window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c04-review"] = {
  "videos": [
    {
      "title": {
        "en": "End-of-chapter review exercise 4",
        "zh": "第 4 章章末复习"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "End-of-chapter review exercise 4 · CIE 9709 S1 · Bilingual mathematics video by Math1234567.",
        "zh": "第 4 章章末复习 · CIE 9709 S1 · Math1234567 双语数学教学视频。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Mixed revision explorer",
        "zh": "综合复习探究"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Explore eight input scenarios; predict, visualise and reveal the calculation.",
        "zh": "探索八种输入情境；预测、观察并显示计算过程。"
      }
    }
  ],
  "notes": {
    "en": "<h2>End-of-chapter review exercise 4</h2><p>Review the following methods, then complete the quiz and structured exercises.</p><h3>Experiments, events and outcomes</h3><p>\\(0\\le P(A)\\le1,\\ P(A^c)=1-P(A)\\).</p><p>List outcomes systematically, and only use counting ratios when outcomes are equally likely.</p><a href=\"#c04-t01\">Return to lesson</a><h3>Mutually exclusive events and the addition law</h3><p>\\(P(A\\cup B)=P(A)+P(B)-P(A\\cap B)\\). If disjoint, intersection is zero.</p><p>Mutually exclusive is not the same as independent. Nonzero disjoint events are dependent.</p><a href=\"#c04-t02\">Return to lesson</a><h3>Independent events and the multiplication law</h3><p>\\(P(A\\cap B)=P(A)P(B)\\); for independent A,B, \\(P(A|B)=P(A)\\) when P(B)>0.</p><p>Check independence before multiplying marginal probabilities. Use the complement for at least one.</p><a href=\"#c04-t03\">Return to lesson</a><h3>Conditional probability</h3><p>\\(P(A|B)=P(A\\cap B)/P(B)\\), provided P(B)>0.</p><p>P(A|B) and P(B|A) generally differ. In a two-way table, find the correct row or column total.</p><a href=\"#c04-t04\">Return to lesson</a><h3>Dependent events and conditional probability</h3><p>\\(P(A\\cap B)=P(A)P(B|A)\\). Total probability is the sum of disjoint path probabilities.</p><p>Update the denominator after each draw. For one of each colour, include both orders.</p><a href=\"#c04-t05\">Return to lesson</a><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge official past papers and specimen papers</a></p>",
    "zh": "<h2>第 4 章章末复习</h2><p>复习下列方法，再完成错题循环及结构化练习。</p><h3>试验、事件与结果</h3><p>概率在0与1之间；对立事件概率为1−P(A)。</p><p>系统地列举结果；仅当结果等可能时才能使用计数比例。</p><a href=\"#c04-t01\">返回课程</a><h3>互斥事件与加法法则</h3><p>并集概率=P(A)+P(B)−P(A∩B)；互斥时交集为0。</p><p>互斥不等于独立；概率均非零的互斥事件不独立。</p><a href=\"#c04-t02\">返回课程</a><h3>独立事件与乘法法则</h3><p>独立时 P(A∩B)=P(A)P(B)，若 P(B)>0，则 P(A|B)=P(A)。</p><p>先判断独立再乘边缘概率；至少一个事件可用对立事件求解。</p><a href=\"#c04-t03\">返回课程</a><h3>条件概率</h3><p>P(A|B)=P(A∩B)/P(B)，要求 P(B)>0。</p><p>P(A|B) 与 P(B|A) 一般不同；双向表中选择正确行或列的总数。</p><a href=\"#c04-t04\">返回课程</a><h3>相依事件与条件概率</h3><p>P(A∩B)=P(A)P(B|A)；总概率为互斥路径概率之和。</p><p>每抽一次更新分母；恰好一红一蓝要考虑两种顺序。</p><a href=\"#c04-t05\">返回课程</a><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge 官方历年真题及样卷入口</a></p>"
  },
  "quiz": [
    {
      "id": "c04-review-q01",
      "question": {
        "en": "A bag has 13 red, 5 blue and 2 green balls. One is selected at random. Find P(red).",
        "zh": "袋中红球 13 个、蓝球 5 个、绿球 2 个，随机取一球。求 P(红)。"
      },
      "options": [
        "0.35",
        "0.325",
        "0.975",
        "0.65"
      ],
      "correct": 3,
      "explanation": {
        "en": "13/20 = 0.65.",
        "zh": "13/20 = 0.65。"
      }
    },
    {
      "id": "c04-review-q02",
      "question": {
        "en": "A bag has 13 red, 5 blue and 2 green balls. Find P(red or blue).",
        "zh": "袋中红球 13 个、蓝球 5 个、绿球 2 个，求 P(红或蓝)。"
      },
      "options": [
        "0.1",
        "0.9",
        "0.999999",
        "0.45"
      ],
      "correct": 1,
      "explanation": {
        "en": "(13+5)/20 = 0.9.",
        "zh": "(13+5)/20 = 0.9。"
      }
    },
    {
      "id": "c04-review-q03",
      "question": {
        "en": "A bag has 13 red, 5 blue and 2 green balls. Find P(not green).",
        "zh": "袋中红球 13 个、蓝球 5 个、绿球 2 个，求 P(非绿)。"
      },
      "options": [
        "0.45",
        "0.1",
        "0.999999",
        "0.9"
      ],
      "correct": 3,
      "explanation": {
        "en": "1−2/20 = 0.9.",
        "zh": "1−2/20 = 0.9。"
      }
    },
    {
      "id": "c04-review-q04",
      "question": {
        "en": "A and B are mutually exclusive, P(A)=0.42, P(B)=0.35. Find P(A∪B).",
        "zh": "A与B互斥，P(A)=0.42，P(B)=0.35。求 P(A∪B)。"
      },
      "options": [
        "0.999999",
        "0.23",
        "0.385",
        "0.77"
      ],
      "correct": 3,
      "explanation": {
        "en": "0.42+0.35 = 0.77.",
        "zh": "0.42+0.35 = 0.77。"
      }
    },
    {
      "id": "c04-review-q05",
      "question": {
        "en": "P(A)=0.42, P(B)=0.35, P(A∩B)=0.1. Find P(A∪B).",
        "zh": "P(A)=0.42，P(B)=0.35，P(A∩B)=0.1。求 P(A∪B)。"
      },
      "options": [
        "0.335",
        "0.67",
        "0.999999",
        "0.33"
      ],
      "correct": 1,
      "explanation": {
        "en": "0.42+0.35−0.1 = 0.67.",
        "zh": "0.42+0.35−0.1 = 0.67。"
      }
    },
    {
      "id": "c04-review-q06",
      "question": {
        "en": "P(A)=0.42, P(B)=0.35, P(A∪B)=0.67. Find P(A∩B).",
        "zh": "P(A)=0.42，P(B)=0.35，P(A∪B)=0.67。求 P(A∩B)。"
      },
      "options": [
        "0.05",
        "0.1",
        "0.15",
        "0.9"
      ],
      "correct": 1,
      "explanation": {
        "en": "0.42+0.35−0.67 = 0.1.",
        "zh": "0.42+0.35−0.67 = 0.1。"
      }
    },
    {
      "id": "c04-review-q07",
      "question": {
        "en": "Independent events A and B have P(A)=0.45 and P(B)=0.4. Find P(A∩B).",
        "zh": "独立事件 A、B 的 P(A)=0.45、P(B)=0.4。求 P(A∩B)。"
      },
      "options": [
        "0.82",
        "0.09",
        "0.27",
        "0.18"
      ],
      "correct": 3,
      "explanation": {
        "en": "0.45×0.4 = 0.18.",
        "zh": "0.45×0.4 = 0.18。"
      }
    },
    {
      "id": "c04-review-q08",
      "question": {
        "en": "Independent events A and B have P(A)=0.45 and P(B)=0.4. Find P(Aᶜ∩B).",
        "zh": "独立事件 A、B 的 P(A)=0.45、P(B)=0.4。求 P(Aᶜ∩B)。"
      },
      "options": [
        "0.22",
        "0.33",
        "0.11",
        "0.78"
      ],
      "correct": 0,
      "explanation": {
        "en": "(1−0.45)×0.4 = 0.22.",
        "zh": "(1−0.45)×0.4 = 0.22。"
      }
    },
    {
      "id": "c04-review-q09",
      "question": {
        "en": "Independent events A and B have P(A)=0.45 and P(B)=0.4. Find P(A∪B).",
        "zh": "独立事件 A、B 的 P(A)=0.45、P(B)=0.4。求 P(A∪B)。"
      },
      "options": [
        "0.335",
        "0.67",
        "0.999999",
        "0.33"
      ],
      "correct": 1,
      "explanation": {
        "en": "1−(1−0.45)×0.6 = 0.67.",
        "zh": "1−(1−0.45)×0.6 = 0.67。"
      }
    },
    {
      "id": "c04-review-q10",
      "question": {
        "en": "In a survey of 42 people, 20 like A, 24 like B and 12 like both. Find P(A|B).",
        "zh": "调查 42 人，喜欢A的 20 人、喜欢B的 24 人、两者都喜欢的 12 人。求 P(A|B)。"
      },
      "options": [
        "0.75",
        "0.5",
        "0.25",
        "0.53"
      ],
      "correct": 1,
      "explanation": {
        "en": "12/24 = 0.5.",
        "zh": "12/24 = 0.5。"
      }
    },
    {
      "id": "c04-review-q11",
      "question": {
        "en": "In a survey of 42 people, 20 like A, 24 like B and 12 like both. Find P(B|A).",
        "zh": "调查 42 人，喜欢A的 20 人、喜欢B的 24 人、两者都喜欢的 12 人。求 P(B|A)。"
      },
      "options": [
        "0.6",
        "0.3",
        "0.4",
        "0.9"
      ],
      "correct": 0,
      "explanation": {
        "en": "12/20 = 0.6.",
        "zh": "12/20 = 0.6。"
      }
    },
    {
      "id": "c04-review-q12",
      "question": {
        "en": "In a survey of 42 people, 20 like A, 24 like B and 12 like both. Find P(B|not A). Give up to 6 significant figures if needed.",
        "zh": "调查 42 人，喜欢A的 20 人、喜欢B的 24 人、两者都喜欢的 12 人。求 P(B|非A)。 必要时保留6位有效数字。"
      },
      "options": [
        "0.545455",
        "0.272728",
        "0.818183",
        "0.454545"
      ],
      "correct": 0,
      "explanation": {
        "en": "12/22 ≈ 0.545455.",
        "zh": "12/22 ≈ 0.545455。"
      }
    },
    {
      "id": "c04-review-q13",
      "question": {
        "en": "A bag contains 11 red and 5 blue balls. Two are drawn without replacement. Find P(both red). Give up to 6 significant figures if needed.",
        "zh": "袋中红球 11 个、蓝球 5 个，不放回抽两次。求 P(均红)。 必要时保留6位有效数字。"
      },
      "options": [
        "0.687499",
        "0.541667",
        "0.229166",
        "0.458333"
      ],
      "correct": 3,
      "explanation": {
        "en": "11/16×10/15 ≈ 0.458333.",
        "zh": "11/16×10/15 ≈ 0.458333。"
      }
    },
    {
      "id": "c04-review-q14",
      "question": {
        "en": "A bag contains 11 red and 5 blue balls. Two are drawn without replacement. Find P(exactly one red). Give up to 6 significant figures if needed.",
        "zh": "袋中红球 11 个、蓝球 5 个，不放回抽两次。求 P(恰一红)。 必要时保留6位有效数字。"
      },
      "options": [
        "0.541667",
        "0.458333",
        "0.229166",
        "0.687499"
      ],
      "correct": 1,
      "explanation": {
        "en": "2×11/16×5/15 ≈ 0.458333.",
        "zh": "2×11/16×5/15 ≈ 0.458333。"
      }
    },
    {
      "id": "c04-review-q15",
      "question": {
        "en": "A bag contains 11 red and 5 blue balls. Two are drawn without replacement. Find P(at least one red). Give up to 6 significant figures if needed.",
        "zh": "袋中红球 11 个、蓝球 5 个，不放回抽两次。求 P(至少一红)。 必要时保留6位有效数字。"
      },
      "options": [
        "0.083333",
        "0.458334",
        "0.999999",
        "0.916667"
      ],
      "correct": 3,
      "explanation": {
        "en": "1−5/16×4/15 ≈ 0.916667.",
        "zh": "1−5/16×4/15 ≈ 0.916667。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "Experiments, events and outcomes",
        "zh": "试验、事件与结果"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · c04-review-P01 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c04-review-P01 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>A bag has 11 red, 5 blue and 2 green balls. One is selected at random. Find P(red). Give up to 6 significant figures if needed.</p></div><div><b>(b)</b> <p>A bag has 11 red, 5 blue and 2 green balls. Find P(red or blue). Give up to 6 significant figures if needed.</p></div><div><b>(c)</b> <p>A bag has 11 red, 5 blue and 2 green balls. Find P(not green). Give up to 6 significant figures if needed.</p></div>",
        "zh": "<div><b>(a)</b> <p>袋中红球 11 个、蓝球 5 个、绿球 2 个，随机取一球。求 P(红)。 必要时保留6位有效数字。</p></div><div><b>(b)</b> <p>袋中红球 11 个、蓝球 5 个、绿球 2 个，求 P(红或蓝)。 必要时保留6位有效数字。</p></div><div><b>(c)</b> <p>袋中红球 11 个、蓝球 5 个、绿球 2 个，求 P(非绿)。 必要时保留6位有效数字。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>11/18 ≈ 0.611111.</p><p><strong>Answer: 0.611111</strong></p></div><div><b>(b)</b> <p>(11+5)/18 ≈ 0.888889.</p><p><strong>Answer: 0.888889</strong></p></div><div><b>(c)</b> <p>1−2/18 ≈ 0.888889.</p><p><strong>Answer: 0.888889</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>11/18 ≈ 0.611111。</p><p><strong>答案：0.611111</strong></p></div><div><b>(b)</b> <p>(11+5)/18 ≈ 0.888889。</p><p><strong>答案：0.888889</strong></p></div><div><b>(c)</b> <p>1−2/18 ≈ 0.888889。</p><p><strong>答案：0.888889</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "Mutually exclusive events and the addition law",
        "zh": "互斥事件与加法法则"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · c04-review-P02 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c04-review-P02 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>A and B are mutually exclusive, P(A)=0.38, P(B)=0.35. Find P(A∪B).</p></div><div><b>(b)</b> <p>P(A)=0.38, P(B)=0.35, P(A∩B)=0.1. Find P(A∪B).</p></div><div><b>(c)</b> <p>P(A)=0.38, P(B)=0.35, P(A∪B)=0.63. Find P(A∩B).</p></div>",
        "zh": "<div><b>(a)</b> <p>A与B互斥，P(A)=0.38，P(B)=0.35。求 P(A∪B)。</p></div><div><b>(b)</b> <p>P(A)=0.38，P(B)=0.35，P(A∩B)=0.1。求 P(A∪B)。</p></div><div><b>(c)</b> <p>P(A)=0.38，P(B)=0.35，P(A∪B)=0.63。求 P(A∩B)。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>0.38+0.35 = 0.73.</p><p><strong>Answer: 0.73</strong></p></div><div><b>(b)</b> <p>0.38+0.35−0.1 = 0.63.</p><p><strong>Answer: 0.63</strong></p></div><div><b>(c)</b> <p>0.38+0.35−0.63 = 0.1.</p><p><strong>Answer: 0.1</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>0.38+0.35 = 0.73。</p><p><strong>答案：0.73</strong></p></div><div><b>(b)</b> <p>0.38+0.35−0.1 = 0.63。</p><p><strong>答案：0.63</strong></p></div><div><b>(c)</b> <p>0.38+0.35−0.63 = 0.1。</p><p><strong>答案：0.1</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "Independent events and the multiplication law",
        "zh": "独立事件与乘法法则"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · c04-review-P03 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c04-review-P03 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>Independent events A and B have P(A)=0.7 and P(B)=0.4. Find P(A∩B).</p></div><div><b>(b)</b> <p>Independent events A and B have P(A)=0.7 and P(B)=0.4. Find P(Aᶜ∩B).</p></div><div><b>(c)</b> <p>Independent events A and B have P(A)=0.7 and P(B)=0.4. Find P(A∪B).</p></div>",
        "zh": "<div><b>(a)</b> <p>独立事件 A、B 的 P(A)=0.7、P(B)=0.4。求 P(A∩B)。</p></div><div><b>(b)</b> <p>独立事件 A、B 的 P(A)=0.7、P(B)=0.4。求 P(Aᶜ∩B)。</p></div><div><b>(c)</b> <p>独立事件 A、B 的 P(A)=0.7、P(B)=0.4。求 P(A∪B)。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>0.7×0.4 = 0.28.</p><p><strong>Answer: 0.28</strong></p></div><div><b>(b)</b> <p>(1−0.7)×0.4 = 0.12.</p><p><strong>Answer: 0.12</strong></p></div><div><b>(c)</b> <p>1−(1−0.7)×0.6 = 0.82.</p><p><strong>Answer: 0.82</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>0.7×0.4 = 0.28。</p><p><strong>答案：0.28</strong></p></div><div><b>(b)</b> <p>(1−0.7)×0.4 = 0.12。</p><p><strong>答案：0.12</strong></p></div><div><b>(c)</b> <p>1−(1−0.7)×0.6 = 0.82。</p><p><strong>答案：0.82</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "Conditional probability",
        "zh": "条件概率"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · c04-review-P04 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c04-review-P04 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>In a survey of 44 people, 22 like A, 26 like B and 14 like both. Find P(A|B). Give up to 6 significant figures if needed.</p></div><div><b>(b)</b> <p>In a survey of 44 people, 22 like A, 26 like B and 14 like both. Find P(B|A). Give up to 6 significant figures if needed.</p></div><div><b>(c)</b> <p>In a survey of 44 people, 22 like A, 26 like B and 14 like both. Find P(B|not A). Give up to 6 significant figures if needed.</p></div>",
        "zh": "<div><b>(a)</b> <p>调查 44 人，喜欢A的 22 人、喜欢B的 26 人、两者都喜欢的 14 人。求 P(A|B)。 必要时保留6位有效数字。</p></div><div><b>(b)</b> <p>调查 44 人，喜欢A的 22 人、喜欢B的 26 人、两者都喜欢的 14 人。求 P(B|A)。 必要时保留6位有效数字。</p></div><div><b>(c)</b> <p>调查 44 人，喜欢A的 22 人、喜欢B的 26 人、两者都喜欢的 14 人。求 P(B|非A)。 必要时保留6位有效数字。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>14/26 ≈ 0.538462.</p><p><strong>Answer: 0.538462</strong></p></div><div><b>(b)</b> <p>14/22 ≈ 0.636364.</p><p><strong>Answer: 0.636364</strong></p></div><div><b>(c)</b> <p>12/22 ≈ 0.545455.</p><p><strong>Answer: 0.545455</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>14/26 ≈ 0.538462。</p><p><strong>答案：0.538462</strong></p></div><div><b>(b)</b> <p>14/22 ≈ 0.636364。</p><p><strong>答案：0.636364</strong></p></div><div><b>(c)</b> <p>12/22 ≈ 0.545455。</p><p><strong>答案：0.545455</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "Dependent events and conditional probability",
        "zh": "相依事件与条件概率"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · c04-review-P05 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c04-review-P05 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>A bag contains 13 red and 5 blue balls. Two are drawn without replacement. Find P(both red). Give up to 6 significant figures if needed.</p></div><div><b>(b)</b> <p>A bag contains 13 red and 5 blue balls. Two are drawn without replacement. Find P(exactly one red). Give up to 6 significant figures if needed.</p></div><div><b>(c)</b> <p>A bag contains 13 red and 5 blue balls. Two are drawn without replacement. Find P(at least one red). Give up to 6 significant figures if needed.</p></div>",
        "zh": "<div><b>(a)</b> <p>袋中红球 13 个、蓝球 5 个，不放回抽两次。求 P(均红)。 必要时保留6位有效数字。</p></div><div><b>(b)</b> <p>袋中红球 13 个、蓝球 5 个，不放回抽两次。求 P(恰一红)。 必要时保留6位有效数字。</p></div><div><b>(c)</b> <p>袋中红球 13 个、蓝球 5 个，不放回抽两次。求 P(至少一红)。 必要时保留6位有效数字。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>13/18×12/17 ≈ 0.509804.</p><p><strong>Answer: 0.509804</strong></p></div><div><b>(b)</b> <p>2×13/18×5/17 ≈ 0.424837.</p><p><strong>Answer: 0.424837</strong></p></div><div><b>(c)</b> <p>1−5/18×4/17 ≈ 0.934641.</p><p><strong>Answer: 0.934641</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>13/18×12/17 ≈ 0.509804。</p><p><strong>答案：0.509804</strong></p></div><div><b>(b)</b> <p>2×13/18×5/17 ≈ 0.424837。</p><p><strong>答案：0.424837</strong></p></div><div><b>(c)</b> <p>1−5/18×4/17 ≈ 0.934641。</p><p><strong>答案：0.934641</strong></p></div>"
      }
    }
  ],
  "references": []
};

// MITS AUTO PLACEHOLDER NOTICE BEGIN
(function () {
  var v = window.MITS_CONTENT["c04-review"].videos[0];
  if (v && typeof v.src === "string" && v.src.split(/[?#]/)[0].endsWith("/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4")) {
    v.description = {en: "Temporary preview: this video is from Topic 1.4 (cumulative frequency graphs), not the current lesson.", zh: "临时预览：当前视频来自 1.4 累积频数图，并非本课对应视频。"};
  }
})();
// MITS AUTO PLACEHOLDER NOTICE END
