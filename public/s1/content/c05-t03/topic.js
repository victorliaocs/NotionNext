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
      "title": {
        "en": "1. Committee selection",
        "zh": "1. 委员会选择"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c05-t03-P1 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c05-t03-P1 · 非 Cambridge 真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>A committee of four is selected from nine students.</p><div style=\"margin:10px 0\"><b>(a)</b> How many committees are possible? <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> How many include a particular student? <small>[2]</small></div>",
        "zh": "<p>从9名学生中选4人组成委员会。</p><div style=\"margin:10px 0\"><b>(a)</b> 共有多少种委员会？ <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 多少种包含指定学生？ <small>[2]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> C(9,4)=9!/(4!5!)=126. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Fix that student, choose 3 from remaining 8: C(8,3)=56. <small>[2]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> C(9,4)=9!/(4!5!)=126。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 固定该学生，其余8人选3人：C(8,3)=56。 <small>[2]</small></div>"
      }
    },
    {
      "title": {
        "en": "2. Choosing subjects",
        "zh": "2. 选科"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c05-t03-P2 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c05-t03-P2 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<p>A student chooses two sciences from five and three humanities from six.</p><div style=\"margin:10px 0\"><b>(a)</b> Find the number of choices. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> How many choices include one specified science and exclude one specified humanity? <small>[3]</small></div>",
        "zh": "<p>学生从5门科学选2门、6门人文选3门。</p><div style=\"margin:10px 0\"><b>(a)</b> 求选课方案数。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 多少方案包含指定科学课且不含指定人文课？ <small>[3]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> C(5,2)×C(6,3)=10×20=200. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> C(4,1)×C(5,3)=4×10=40. <small>[3]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> C(5,2)×C(6,3)=200。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> C(4,1)×C(5,3)=40。 <small>[3]</small></div>"
      }
    },
    {
      "title": {
        "en": "3. At least one specialist",
        "zh": "3. 至少一名专家"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c05-t03-P3 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c05-t03-P3 · 非 Cambridge 真题"
      },
      "marks": 5,
      "questionHtml": {
        "en": "<p>A team of five is chosen from six specialists and four trainees.</p><div style=\"margin:10px 0\"><b>(a)</b> How many teams have exactly two specialists? <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> How many have at least four specialists? <small>[3]</small></div>",
        "zh": "<p>从6名专家和4名实习生中选5人。</p><div style=\"margin:10px 0\"><b>(a)</b> 恰有两名专家的队伍有多少？ <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 至少四名专家的队伍有多少？ <small>[3]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> C(6,2)C(4,3)=15×4=60. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> C(6,4)C(4,1)+C(6,5)=60+6=66. <small>[3]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> C(6,2)C(4,3)=60。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> C(6,4)C(4,1)+C(6,5)=66。 <small>[3]</small></div>"
      }
    },
    {
      "title": {
        "en": "4. Unordered pairs",
        "zh": "4. 无序配对"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c05-t03-P4 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c05-t03-P4 · 非 Cambridge 真题"
      },
      "marks": 5,
      "questionHtml": {
        "en": "<p>Every pair of players in a league plays exactly one match. There are 45 matches.</p><div style=\"margin:10px 0\"><b>(a)</b> Find the number of players n. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Three new players join. How many additional matches are required? <small>[2]</small></div>",
        "zh": "<p>联赛任意两名选手恰比赛一次，共45场。</p><div style=\"margin:10px 0\"><b>(a)</b> 求选手人数n。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 加入三名新选手，需要增加多少比赛？ <small>[2]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> C(n,2)=45 ⇒ n(n−1)=90 ⇒ (n−10)(n+9)=0; n=10. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> C(13,2)−45=78−45=33 (or 3×10+C(3,2)). <small>[2]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> C(n,2)=45，解(n−10)(n+9)=0，得n=10。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> C(13,2)−45=33（或3×10+C(3,2)）。 <small>[2]</small></div>"
      }
    },
    {
      "title": {
        "en": "5. Symmetry of combinations",
        "zh": "5. 组合数对称性"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c05-t03-P5 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c05-t03-P5 · 非 Cambridge 真题"
      },
      "marks": 5,
      "questionHtml": {
        "en": "<p>A set contains 12 distinct objects.</p><div style=\"margin:10px 0\"><b>(a)</b> Explain why C(12,5)=C(12,7). <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Find C(12,5) and the number of 5-object selections avoiding two specified objects. <small>[3]</small></div>",
        "zh": "<p>集合有12个不同物品。</p><div style=\"margin:10px 0\"><b>(a)</b> 解释为何C(12,5)=C(12,7)。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 求C(12,5)及不含两个指定物品的5物品选法数。 <small>[3]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> Each choice of 5 uniquely determines its 7-object complement. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> C(12,5)=792; avoiding both leaves 10, C(10,5)=252. <small>[3]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> 每个5物品选择唯一确定由其余7个物品组成的补集。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> C(12,5)=792；排除两物品后从10选5，得252。 <small>[3]</small></div>"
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
