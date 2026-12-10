window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c05-t03"] = {
  "videos": [
    {
      "title": {
        "en": "Combinations",
        "zh": "组合"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Combinations · CIE 9709 S1 · Bilingual mathematics video by Math1234567.",
        "zh": "组合 · CIE 9709 S1 · Math1234567 双语数学教学视频。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Combinations · Explore method 1",
        "zh": "组合 · 方法探究1"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Explore eight input scenarios; predict, visualise and reveal the calculation.",
        "zh": "探索八种输入情境；预测、观察并显示计算过程。"
      }
    },
    {
      "title": {
        "en": "Combinations · Explore methods 2–3",
        "zh": "组合 · 方法探究2–3"
      },
      "src": "lab02.html",
      "embed": true,
      "description": {
        "en": "Explore eight input scenarios; predict, visualise and reveal the calculation.",
        "zh": "探索八种输入情境；预测、观察并显示计算过程。"
      }
    }
  ],
  "notes": {
    "en": "<h2>Combinations</h2><h3>01 · Learning objectives</h3><p>Explain the concept, apply the method to data, and interpret the result in context.</p><h3>02 · Core concepts</h3><p>Combinations count selections in which order does not matter. Divide the number of ordered selections by the r! orders of each group.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\">\\({}^nC_r=\\frac{n!}{r!(n-r)!},\\quad {}^nC_r={}^nC_{n-r}\\).</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>How many unordered groups of 3 can be chosen from 10 people?</p><p>10!/(3!×7!) = 120.</p><p><strong>Answer: 120</strong></p><h4>Example 2</h4><p>How many distinct pairs can be formed from 11 people?</p><p>11×10/2 = 55.</p><p><strong>Answer: 55</strong></p><h4>Example 3</h4><p>Choose a group of 3 from 12 people including one specified person. How many groups?</p><p>C(11,2) = 55.</p><p><strong>Answer: 55</strong></p><h3>05 · Common errors and exam advice</h3><p>Choosing a committee is a combination; choosing a chair and secretary is an ordered selection.</p><h3>06 · Check your understanding</h3><p>Complete both labs and the mastery quiz. Reattempt every incorrect question; then attempt the exam-style practice without opening solutions.</p><h3>07 · Official exam resources</h3><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge official past papers and specimen papers</a></p>",
    "zh": "<h2>组合</h2><h3>01 · 学习目标</h3><p>解释核心概念，应用方法解决数据问题，并结合情境解释结果。</p><h3>02 · 核心知识</h3><p>组合计算不考虑顺序的选择。将有序选择数除以每组的 r! 种内部顺序。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\">组合数 n!/[r!(n−r)!]；选 r 与不选 n−r 对称。</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>从 10 人中选3人组成无序小组，有多少种？</p><p>10!/(3!×7!) = 120。</p><p><strong>答案：120</strong></p><h4>例题 2</h4><p>11 人可组成多少不同的二人组？</p><p>11×10/2 = 55。</p><p><strong>答案：55</strong></p><h4>例题 3</h4><p>从 12 人中选3人，必须包含指定一人，有多少种？</p><p>C(11,2) = 55。</p><p><strong>答案：55</strong></p><h3>05 · 常见错误与考试建议</h3><p>选委员会是组合；选主席和秘书是有序选择。</p><h3>06 · 自我检查</h3><p>完成两个互动实验及错题循环测评；重做每道错题，然后独立完成考试风格练习，最后查看解析。</p><h3>07 · 官方考试资源</h3><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge 官方历年真题及样卷入口</a></p>"
  },
  "quiz": [
    {
      "id": "c05-t03-q01",
      "question": {
        "en": "How many unordered groups of 3 can be chosen from 6 people?",
        "zh": "从 6 人中选3人组成无序小组，有多少种？"
      },
      "options": [
        "19",
        "20",
        "40",
        "21"
      ],
      "correct": 1,
      "explanation": {
        "en": "6!/(3!×3!) = 20.",
        "zh": "6!/(3!×3!) = 20。"
      }
    },
    {
      "id": "c05-t03-q02",
      "question": {
        "en": "How many distinct pairs can be formed from 6 people?",
        "zh": "6 人可组成多少不同的二人组？"
      },
      "options": [
        "14",
        "16",
        "15",
        "30"
      ],
      "correct": 2,
      "explanation": {
        "en": "6×5/2 = 15.",
        "zh": "6×5/2 = 15。"
      }
    },
    {
      "id": "c05-t03-q03",
      "question": {
        "en": "Choose a group of 3 from 6 people including one specified person. How many groups?",
        "zh": "从 6 人中选3人，必须包含指定一人，有多少种？"
      },
      "options": [
        "9",
        "20",
        "10",
        "11"
      ],
      "correct": 2,
      "explanation": {
        "en": "C(5,2) = 10.",
        "zh": "C(5,2) = 10。"
      }
    },
    {
      "id": "c05-t03-q04",
      "question": {
        "en": "How many unordered groups of 3 can be chosen from 7 people?",
        "zh": "从 7 人中选3人组成无序小组，有多少种？"
      },
      "options": [
        "35",
        "36",
        "70",
        "34"
      ],
      "correct": 0,
      "explanation": {
        "en": "7!/(3!×4!) = 35.",
        "zh": "7!/(3!×4!) = 35。"
      }
    },
    {
      "id": "c05-t03-q05",
      "question": {
        "en": "How many distinct pairs can be formed from 7 people?",
        "zh": "7 人可组成多少不同的二人组？"
      },
      "options": [
        "22",
        "21",
        "42",
        "20"
      ],
      "correct": 1,
      "explanation": {
        "en": "7×6/2 = 21.",
        "zh": "7×6/2 = 21。"
      }
    },
    {
      "id": "c05-t03-q06",
      "question": {
        "en": "Choose a group of 3 from 7 people including one specified person. How many groups?",
        "zh": "从 7 人中选3人，必须包含指定一人，有多少种？"
      },
      "options": [
        "30",
        "15",
        "16",
        "14"
      ],
      "correct": 1,
      "explanation": {
        "en": "C(6,2) = 15.",
        "zh": "C(6,2) = 15。"
      }
    },
    {
      "id": "c05-t03-q07",
      "question": {
        "en": "How many unordered groups of 3 can be chosen from 8 people?",
        "zh": "从 8 人中选3人组成无序小组，有多少种？"
      },
      "options": [
        "55",
        "112",
        "56",
        "57"
      ],
      "correct": 2,
      "explanation": {
        "en": "8!/(3!×5!) = 56.",
        "zh": "8!/(3!×5!) = 56。"
      }
    },
    {
      "id": "c05-t03-q08",
      "question": {
        "en": "How many distinct pairs can be formed from 8 people?",
        "zh": "8 人可组成多少不同的二人组？"
      },
      "options": [
        "56",
        "29",
        "27",
        "28"
      ],
      "correct": 3,
      "explanation": {
        "en": "8×7/2 = 28.",
        "zh": "8×7/2 = 28。"
      }
    },
    {
      "id": "c05-t03-q09",
      "question": {
        "en": "Choose a group of 3 from 8 people including one specified person. How many groups?",
        "zh": "从 8 人中选3人，必须包含指定一人，有多少种？"
      },
      "options": [
        "21",
        "20",
        "42",
        "22"
      ],
      "correct": 0,
      "explanation": {
        "en": "C(7,2) = 21.",
        "zh": "C(7,2) = 21。"
      }
    },
    {
      "id": "c05-t03-q10",
      "question": {
        "en": "How many unordered groups of 3 can be chosen from 9 people?",
        "zh": "从 9 人中选3人组成无序小组，有多少种？"
      },
      "options": [
        "85",
        "84",
        "168",
        "83"
      ],
      "correct": 1,
      "explanation": {
        "en": "9!/(3!×6!) = 84.",
        "zh": "9!/(3!×6!) = 84。"
      }
    },
    {
      "id": "c05-t03-q11",
      "question": {
        "en": "How many distinct pairs can be formed from 9 people?",
        "zh": "9 人可组成多少不同的二人组？"
      },
      "options": [
        "37",
        "72",
        "35",
        "36"
      ],
      "correct": 3,
      "explanation": {
        "en": "9×8/2 = 36.",
        "zh": "9×8/2 = 36。"
      }
    },
    {
      "id": "c05-t03-q12",
      "question": {
        "en": "Choose a group of 3 from 9 people including one specified person. How many groups?",
        "zh": "从 9 人中选3人，必须包含指定一人，有多少种？"
      },
      "options": [
        "29",
        "28",
        "56",
        "27"
      ],
      "correct": 1,
      "explanation": {
        "en": "C(8,2) = 28.",
        "zh": "C(8,2) = 28。"
      }
    },
    {
      "id": "c05-t03-concept-1",
      "question": {
        "en": "Which task is an unordered selection?",
        "zh": "哪项任务为无序选择？"
      },
      "options": [
        {
          "en": "Choose a chair and secretary",
          "zh": "选主席和秘书"
        },
        {
          "en": "Arrange a queue",
          "zh": "排队"
        },
        {
          "en": "Choose a committee",
          "zh": "选委员会"
        },
        {
          "en": "Choose first and second places",
          "zh": "选第一、第二名"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Committee members have no distinct roles in this question.",
        "zh": "该问题中委员无不同角色。"
      }
    },
    {
      "id": "c05-t03-concept-2",
      "question": {
        "en": "Why divide nPr by r!?",
        "zh": "为什么nPr除以r!？"
      },
      "options": [
        {
          "en": "To make probabilities sum to 1",
          "zh": "使概率和为1"
        },
        {
          "en": "There are r! objects",
          "zh": "共有r!个物体"
        },
        {
          "en": "Each group has r! internal orders",
          "zh": "每组有r!种内部顺序"
        },
        {
          "en": "Order matters more",
          "zh": "顺序更重要"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Different internal orders represent the same unordered group.",
        "zh": "内部不同顺序属于同一无序组。"
      }
    }
  ],
  "pastpapers": [
    {
      "id": "c05-t03-QB-H164",
      "title": {
        "en": "Combinations",
        "zh": "组合"
      },
      "source": {
        "en": "Giles Hayter · Five Thousand Questions · Q164 · p. 8 · adapted wording",
        "zh": "Giles Hayter · 5000题题库 · 第164题 · PDF第8页 · 题意改写"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the natural number n satisfying \\(\\binom n2=15\\).</p>",
        "zh": "<p>求满足 \\(\\binom n2=15\\) 的自然数 n。</p>"
      },
      "solutionHtml": {
        "en": "<p>n(n−1)/2=15, so n²−n−30=(n−6)(n+5)=0. Only n=6 is admissible.</p>",
        "zh": "<p>n(n−1)/2=15，得 (n−6)(n+5)=0。自然数解 n=6。</p>"
      },
      "bankMeta": {
        "sourceId": 164,
        "origin": "source_adaptation",
        "review": "curated_needs_review",
        "topic": "c05-t03"
      }
    },
    {
      "id": "c05-t03-QB-O1",
      "title": {
        "en": "Combinations",
        "zh": "组合"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Choose a committee of 3 from 6 people. How many possible committees?</p>",
        "zh": "<p>从6人中选3人组成委员会，有多少种？</p>"
      },
      "solutionHtml": {
        "en": "<p>\\(\\binom{6}{3}=\\frac{6!}{3!3!}\\)=20. Order does not matter.</p>",
        "zh": "<p>不考虑顺序，排列数除以3!，组合数=20。</p>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c05-t03"
      }
    },
    {
      "id": "c05-t03-QB-O2",
      "title": {
        "en": "Combinations",
        "zh": "组合"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Choose a committee of 3 from 7 people. How many possible committees?</p>",
        "zh": "<p>从7人中选3人组成委员会，有多少种？</p>"
      },
      "solutionHtml": {
        "en": "<p>\\(\\binom{7}{3}=\\frac{7!}{3!4!}\\)=35. Order does not matter.</p>",
        "zh": "<p>不考虑顺序，排列数除以3!，组合数=35。</p>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c05-t03"
      }
    },
    {
      "id": "c05-t03-QB-O3",
      "title": {
        "en": "Combinations",
        "zh": "组合"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Choose a committee of 3 from 8 people. How many possible committees?</p>",
        "zh": "<p>从8人中选3人组成委员会，有多少种？</p>"
      },
      "solutionHtml": {
        "en": "<p>\\(\\binom{8}{3}=\\frac{8!}{3!5!}\\)=56. Order does not matter.</p>",
        "zh": "<p>不考虑顺序，排列数除以3!，组合数=56。</p>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c05-t03"
      }
    },
    {
      "id": "c05-t03-QB-O4",
      "title": {
        "en": "Combinations",
        "zh": "组合"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Choose a committee of 3 from 9 people. How many possible committees?</p>",
        "zh": "<p>从9人中选3人组成委员会，有多少种？</p>"
      },
      "solutionHtml": {
        "en": "<p>\\(\\binom{9}{3}=\\frac{9!}{3!6!}\\)=84. Order does not matter.</p>",
        "zh": "<p>不考虑顺序，排列数除以3!，组合数=84。</p>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c05-t03"
      }
    }
  ],
  "references": []
};

// MITS AUTO PLACEHOLDER NOTICE BEGIN
(function () {
  var v = window.MITS_CONTENT["c05-t03"].videos[0];
  if (v && typeof v.src === "string" && v.src.split(/[?#]/)[0].endsWith("/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4")) {
    v.description = {en: "Temporary preview: this video is from Topic 1.4 (cumulative frequency graphs), not the current lesson.", zh: "临时预览：当前视频来自 1.4 累积频数图，并非本课对应视频。"};
  }
})();
// MITS AUTO PLACEHOLDER NOTICE END
