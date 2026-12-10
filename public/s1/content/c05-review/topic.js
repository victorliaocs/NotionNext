window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c05-review"] = {
  "videos": [
    {
      "title": {
        "en": "End-of-chapter review exercise 5",
        "zh": "第 5 章章末复习"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "End-of-chapter review exercise 5 · CIE 9709 S1 · Bilingual mathematics video by Math1234567.",
        "zh": "第 5 章章末复习 · CIE 9709 S1 · Math1234567 双语数学教学视频。"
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
    "en": "<h2>End-of-chapter review exercise 5</h2><p>Review the following methods, then complete the quiz and structured exercises.</p><h3>The factorial function</h3><p>\\(n!=n(n-1)!,\\quad 0!=1\\).</p><p>Cancel factorials before evaluating large numbers. Factorial is not a power.</p><a href=\"#c05-t01\">Return to lesson</a><h3>Permutations</h3><p>\\({}^nP_r=n!/(n-r)!\\); repeated objects: \\(n!/(a!b!\\cdots)\\).</p><p>Check whether objects are distinct and whether order matters; subtract forbidden arrangements for a not-together condition.</p><a href=\"#c05-t02\">Return to lesson</a><h3>Combinations</h3><p>\\({}^nC_r=\\frac{n!}{r!(n-r)!},\\quad {}^nC_r={}^nC_{n-r}\\).</p><p>Choosing a committee is a combination; choosing a chair and secretary is an ordered selection.</p><a href=\"#c05-t03\">Return to lesson</a><h3>Problem solving with permutations and combinations</h3><p>\\(P(A)=\\frac{\\#\\text{ favourable selections}}{\\#\\text{ equally likely selections}}\\).</p><p>Identify whether each case is ordered or unordered; do not double-count the same selection.</p><a href=\"#c05-t04\">Return to lesson</a><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge official past papers and specimen papers</a></p>",
    "zh": "<h2>第 5 章章末复习</h2><p>复习下列方法，再完成错题循环及结构化练习。</p><h3>阶乘函数</h3><p>n!=n(n−1)!；0!=1。</p><p>大阶乘相除先约分；阶乘不是乘方。</p><a href=\"#c05-t01\">返回课程</a><h3>排列</h3><p>排列数 n!/(n−r)!；重复物体排列 n!/(a!b!…)。</p><p>检查物体是否互异、顺序是否重要；不相邻可用总数减相邻数。</p><a href=\"#c05-t02\">返回课程</a><h3>组合</h3><p>组合数 n!/[r!(n−r)!]；选 r 与不选 n−r 对称。</p><p>选委员会是组合；选主席和秘书是有序选择。</p><a href=\"#c05-t03\">返回课程</a><h3>排列组合问题求解</h3><p>等可能选择下概率=有利选择数/总选择数。</p><p>先区分各情形是否有序；避免重复计数。</p><a href=\"#c05-t04\">返回课程</a><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge 官方历年真题及样卷入口</a></p>"
  },
  "quiz": [
    {
      "id": "c05-review-q01",
      "question": {
        "en": "Evaluate 14!.",
        "zh": "计算 14!。"
      },
      "options": [
        "87178291201",
        "87178291199",
        "174356582400",
        "87178291200"
      ],
      "correct": 3,
      "explanation": {
        "en": "14×13×…×1 = 87178291200.",
        "zh": "14×13×…×1 = 87178291200。"
      }
    },
    {
      "id": "c05-review-q02",
      "question": {
        "en": "Simplify 14!/(12)!.",
        "zh": "化简 14!/(12)!。"
      },
      "options": [
        "183",
        "182",
        "364",
        "181"
      ],
      "correct": 1,
      "explanation": {
        "en": "14×13 = 182.",
        "zh": "14×13 = 182。"
      }
    },
    {
      "id": "c05-review-q03",
      "question": {
        "en": "How many arrangements are there of 13 distinct objects in a row?",
        "zh": "13 个互异物体排成一行有多少种排列？"
      },
      "options": [
        "6227020799",
        "6227020801",
        "12454041600",
        "6227020800"
      ],
      "correct": 3,
      "explanation": {
        "en": "13! = 6227020800.",
        "zh": "13! = 6227020800。"
      }
    },
    {
      "id": "c05-review-q04",
      "question": {
        "en": "Choose and arrange 3 of 16 distinct objects. How many ordered selections?",
        "zh": "从 16 个互异物体中选3个并排列，有多少种？"
      },
      "options": [
        "6720",
        "3361",
        "3359",
        "3360"
      ],
      "correct": 3,
      "explanation": {
        "en": "16×15×14 = 3360.",
        "zh": "16×15×14 = 3360。"
      }
    },
    {
      "id": "c05-review-q05",
      "question": {
        "en": "How many distinct arrangements of 16 letters if exactly two are identical and all others distinct?",
        "zh": "16 个字母中恰有两个相同，其余互异，有多少不同排列？"
      },
      "options": [
        "10461394943999",
        "10461394944000",
        "20922789888000",
        "10461394944001"
      ],
      "correct": 1,
      "explanation": {
        "en": "16!/2! = 10461394944000.",
        "zh": "16!/2! = 10461394944000。"
      }
    },
    {
      "id": "c05-review-q06",
      "question": {
        "en": "16 distinct people sit in a row. Two specified people must sit together. How many arrangements?",
        "zh": "16 个互异人排成一行，指定两人必须相邻，有多少种？"
      },
      "options": [
        "2615348735999",
        "2615348736000",
        "5230697472000",
        "2615348736001"
      ],
      "correct": 1,
      "explanation": {
        "en": "2!×15! = 2615348736000.",
        "zh": "2!×15! = 2615348736000。"
      }
    },
    {
      "id": "c05-review-q07",
      "question": {
        "en": "How many unordered groups of 3 can be chosen from 11 people?",
        "zh": "从 11 人中选3人组成无序小组，有多少种？"
      },
      "options": [
        "166",
        "164",
        "330",
        "165"
      ],
      "correct": 3,
      "explanation": {
        "en": "11!/(3!×8!) = 165.",
        "zh": "11!/(3!×8!) = 165。"
      }
    },
    {
      "id": "c05-review-q08",
      "question": {
        "en": "How many distinct pairs can be formed from 11 people?",
        "zh": "11 人可组成多少不同的二人组？"
      },
      "options": [
        "55",
        "110",
        "54",
        "56"
      ],
      "correct": 0,
      "explanation": {
        "en": "11×10/2 = 55.",
        "zh": "11×10/2 = 55。"
      }
    },
    {
      "id": "c05-review-q09",
      "question": {
        "en": "Choose a group of 3 from 11 people including one specified person. How many groups?",
        "zh": "从 11 人中选3人，必须包含指定一人，有多少种？"
      },
      "options": [
        "44",
        "45",
        "90",
        "46"
      ],
      "correct": 1,
      "explanation": {
        "en": "C(10,2) = 45.",
        "zh": "C(10,2) = 45。"
      }
    },
    {
      "id": "c05-review-q10",
      "question": {
        "en": "Choose 2 from 10 boys and 2 from 5 girls. How many committees?",
        "zh": "从 10 名男生中选2名、5 名女生中选2名，有多少委员会？"
      },
      "options": [
        "449",
        "450",
        "451",
        "900"
      ],
      "correct": 1,
      "explanation": {
        "en": "C(10,2)×C(5,2) = 450.",
        "zh": "C(10,2)×C(5,2) = 450。"
      }
    },
    {
      "id": "c05-review-q11",
      "question": {
        "en": "Choose 3 from 10 boys and 5 girls, with at least one boy. How many groups?",
        "zh": "从 10 名男生、5 名女生中选3名，至少一名男生，有多少组？"
      },
      "options": [
        "445",
        "444",
        "446",
        "890"
      ],
      "correct": 0,
      "explanation": {
        "en": "C(15,3)−C(5,3) = 445.",
        "zh": "C(15,3)−C(5,3) = 445。"
      }
    },
    {
      "id": "c05-review-q12",
      "question": {
        "en": "A group of 3 is selected uniformly from 10 boys and 5 girls. Find P(exactly 2 boys). Give up to 6 significant figures if needed.",
        "zh": "从 10 名男生、5 名女生中等可能选3人，求恰有2名男生的概率。 必要时保留6位有效数字。"
      },
      "options": [
        "0.494505",
        "0.247252",
        "0.741757",
        "0.505495"
      ],
      "correct": 0,
      "explanation": {
        "en": "C(10,2)×C(5,1)/C(15,3) ≈ 0.494505.",
        "zh": "C(10,2)×C(5,1)/C(15,3) ≈ 0.494505。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "The factorial function",
        "zh": "阶乘函数"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · c05-review-P01 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c05-review-P01 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>Evaluate 12!.</p></div><div><b>(b)</b> <p>Simplify 12!/(10)!.</p></div><div><b>(c)</b> <p>How many arrangements are there of 11 distinct objects in a row?</p></div>",
        "zh": "<div><b>(a)</b> <p>计算 12!。</p></div><div><b>(b)</b> <p>化简 12!/(10)!。</p></div><div><b>(c)</b> <p>11 个互异物体排成一行有多少种排列？</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>12×11×…×1 = 479001600.</p><p><strong>Answer: 479001600</strong></p></div><div><b>(b)</b> <p>12×11 = 132.</p><p><strong>Answer: 132</strong></p></div><div><b>(c)</b> <p>11! = 39916800.</p><p><strong>Answer: 39916800</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>12×11×…×1 = 479001600。</p><p><strong>答案：479001600</strong></p></div><div><b>(b)</b> <p>12×11 = 132。</p><p><strong>答案：132</strong></p></div><div><b>(c)</b> <p>11! = 39916800。</p><p><strong>答案：39916800</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "Permutations",
        "zh": "排列"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · c05-review-P02 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c05-review-P02 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>Choose and arrange 3 of 14 distinct objects. How many ordered selections?</p></div><div><b>(b)</b> <p>How many distinct arrangements of 14 letters if exactly two are identical and all others distinct?</p></div><div><b>(c)</b> <p>14 distinct people sit in a row. Two specified people must sit together. How many arrangements?</p></div>",
        "zh": "<div><b>(a)</b> <p>从 14 个互异物体中选3个并排列，有多少种？</p></div><div><b>(b)</b> <p>14 个字母中恰有两个相同，其余互异，有多少不同排列？</p></div><div><b>(c)</b> <p>14 个互异人排成一行，指定两人必须相邻，有多少种？</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>14×13×12 = 2184.</p><p><strong>Answer: 2184</strong></p></div><div><b>(b)</b> <p>14!/2! = 43589145600.</p><p><strong>Answer: 43589145600</strong></p></div><div><b>(c)</b> <p>2!×13! = 12454041600.</p><p><strong>Answer: 12454041600</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>14×13×12 = 2184。</p><p><strong>答案：2184</strong></p></div><div><b>(b)</b> <p>14!/2! = 43589145600。</p><p><strong>答案：43589145600</strong></p></div><div><b>(c)</b> <p>2!×13! = 12454041600。</p><p><strong>答案：12454041600</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "Combinations",
        "zh": "组合"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · c05-review-P03 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c05-review-P03 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>How many unordered groups of 3 can be chosen from 16 people?</p></div><div><b>(b)</b> <p>How many distinct pairs can be formed from 16 people?</p></div><div><b>(c)</b> <p>Choose a group of 3 from 16 people including one specified person. How many groups?</p></div>",
        "zh": "<div><b>(a)</b> <p>从 16 人中选3人组成无序小组，有多少种？</p></div><div><b>(b)</b> <p>16 人可组成多少不同的二人组？</p></div><div><b>(c)</b> <p>从 16 人中选3人，必须包含指定一人，有多少种？</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>16!/(3!×13!) = 560.</p><p><strong>Answer: 560</strong></p></div><div><b>(b)</b> <p>16×15/2 = 120.</p><p><strong>Answer: 120</strong></p></div><div><b>(c)</b> <p>C(15,2) = 105.</p><p><strong>Answer: 105</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>16!/(3!×13!) = 560。</p><p><strong>答案：560</strong></p></div><div><b>(b)</b> <p>16×15/2 = 120。</p><p><strong>答案：120</strong></p></div><div><b>(c)</b> <p>C(15,2) = 105。</p><p><strong>答案：105</strong></p></div>"
      }
    },
    {
      "title": {
        "en": "Problem solving with permutations and combinations",
        "zh": "排列组合问题求解"
      },
      "source": {
        "en": "Original Math1234567 exam-style practice · c05-review-P04 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c05-review-P04 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<div><b>(a)</b> <p>Choose 2 from 12 boys and 2 from 5 girls. How many committees?</p></div><div><b>(b)</b> <p>Choose 3 from 12 boys and 5 girls, with at least one boy. How many groups?</p></div><div><b>(c)</b> <p>A group of 3 is selected uniformly from 12 boys and 5 girls. Find P(exactly 2 boys). Give up to 6 significant figures if needed.</p></div>",
        "zh": "<div><b>(a)</b> <p>从 12 名男生中选2名、5 名女生中选2名，有多少委员会？</p></div><div><b>(b)</b> <p>从 12 名男生、5 名女生中选3名，至少一名男生，有多少组？</p></div><div><b>(c)</b> <p>从 12 名男生、5 名女生中等可能选3人，求恰有2名男生的概率。 必要时保留6位有效数字。</p></div>"
      },
      "solutionHtml": {
        "en": "<div><b>(a)</b> <p>C(12,2)×C(5,2) = 660.</p><p><strong>Answer: 660</strong></p></div><div><b>(b)</b> <p>C(17,3)−C(5,3) = 670.</p><p><strong>Answer: 670</strong></p></div><div><b>(c)</b> <p>C(12,2)×C(5,1)/C(17,3) ≈ 0.485294.</p><p><strong>Answer: 0.485294</strong></p></div>",
        "zh": "<div><b>(a)</b> <p>C(12,2)×C(5,2) = 660。</p><p><strong>答案：660</strong></p></div><div><b>(b)</b> <p>C(17,3)−C(5,3) = 670。</p><p><strong>答案：670</strong></p></div><div><b>(c)</b> <p>C(12,2)×C(5,1)/C(17,3) ≈ 0.485294。</p><p><strong>答案：0.485294</strong></p></div>"
      }
    }
  ],
  "references": []
};

// MITS AUTO PLACEHOLDER NOTICE BEGIN
(function () {
  var v = window.MITS_CONTENT["c05-review"].videos[0];
  if (v && typeof v.src === "string" && v.src.split(/[?#]/)[0].endsWith("/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4")) {
    v.description = {en: "Temporary preview: this video is from Topic 1.4 (cumulative frequency graphs), not the current lesson.", zh: "临时预览：当前视频来自 1.4 累积频数图，并非本课对应视频。"};
  }
})();
// MITS AUTO PLACEHOLDER NOTICE END
