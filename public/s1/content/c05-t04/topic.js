window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c05-t04"] = {
  "videos": [
    {
      "title": {
        "en": "Problem solving with permutations and combinations",
        "zh": "排列组合问题求解"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Problem solving with permutations and combinations · CIE 9709 S1 · Bilingual mathematics video by Math1234567.",
        "zh": "排列组合问题求解 · CIE 9709 S1 · Math1234567 双语数学教学视频。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Problem solving with permutations and combinations · Explore method 1",
        "zh": "排列组合问题求解 · 方法探究1"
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
        "en": "Problem solving with permutations and combinations · Explore methods 2–3",
        "zh": "排列组合问题求解 · 方法探究2–3"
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
    "en": "<h2>Problem solving with permutations and combinations</h2><h3>01 · Learning objectives</h3><p>Explain the concept, apply the method to data, and interpret the result in context.</p><h3>02 · Core concepts</h3><p>Break a counting problem into disjoint cases or successive choices. Multiply independent stages of a construction; add disjoint cases. Use complements to handle at-least conditions.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\">\\(P(A)=\\frac{\\#\\text{ favourable selections}}{\\#\\text{ equally likely selections}}\\).</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>Choose 2 from 8 boys and 2 from 5 girls. How many committees?</p><p>C(8,2)×C(5,2) = 280.</p><p><strong>Answer: 280</strong></p><h4>Example 2</h4><p>Choose 3 from 9 boys and 5 girls, with at least one boy. How many groups?</p><p>C(14,3)−C(5,3) = 354.</p><p><strong>Answer: 354</strong></p><h4>Example 3</h4><p>A group of 3 is selected uniformly from 10 boys and 5 girls. Find P(exactly 2 boys). Give up to 6 significant figures if needed.</p><p>C(10,2)×C(5,1)/C(15,3) ≈ 0.494505.</p><p><strong>Answer: 0.494505</strong></p><h3>05 · Common errors and exam advice</h3><p>Identify whether each case is ordered or unordered; do not double-count the same selection.</p><h3>06 · Check your understanding</h3><p>Complete both labs and the mastery quiz. Reattempt every incorrect question; then attempt the exam-style practice without opening solutions.</p><h3>07 · Official exam resources</h3><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge official past papers and specimen papers</a></p>",
    "zh": "<h2>排列组合问题求解</h2><h3>01 · 学习目标</h3><p>解释核心概念，应用方法解决数据问题，并结合情境解释结果。</p><h3>02 · 核心知识</h3><p>将计数问题拆为互斥情形或连续选择。构造的各阶段相乘，互斥情形相加；至少条件常用补集。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\">等可能选择下概率=有利选择数/总选择数。</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>从 8 名男生中选2名、5 名女生中选2名，有多少委员会？</p><p>C(8,2)×C(5,2) = 280。</p><p><strong>答案：280</strong></p><h4>例题 2</h4><p>从 9 名男生、5 名女生中选3名，至少一名男生，有多少组？</p><p>C(14,3)−C(5,3) = 354。</p><p><strong>答案：354</strong></p><h4>例题 3</h4><p>从 10 名男生、5 名女生中等可能选3人，求恰有2名男生的概率。 必要时保留6位有效数字。</p><p>C(10,2)×C(5,1)/C(15,3) ≈ 0.494505。</p><p><strong>答案：0.494505</strong></p><h3>05 · 常见错误与考试建议</h3><p>先区分各情形是否有序；避免重复计数。</p><h3>06 · 自我检查</h3><p>完成两个互动实验及错题循环测评；重做每道错题，然后独立完成考试风格练习，最后查看解析。</p><h3>07 · 官方考试资源</h3><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge 官方历年真题及样卷入口</a></p>"
  },
  "quiz": [
    {
      "id": "c05-t04-q01",
      "question": {
        "en": "Choose 2 from 4 boys and 2 from 5 girls. How many committees?",
        "zh": "从 4 名男生中选2名、5 名女生中选2名，有多少委员会？"
      },
      "options": [
        "120",
        "61",
        "60",
        "59"
      ],
      "correct": 2,
      "explanation": {
        "en": "C(4,2)×C(5,2) = 60.",
        "zh": "C(4,2)×C(5,2) = 60。"
      }
    },
    {
      "id": "c05-t04-q02",
      "question": {
        "en": "Choose 3 from 4 boys and 5 girls, with at least one boy. How many groups?",
        "zh": "从 4 名男生、5 名女生中选3名，至少一名男生，有多少组？"
      },
      "options": [
        "73",
        "75",
        "74",
        "148"
      ],
      "correct": 2,
      "explanation": {
        "en": "C(9,3)−C(5,3) = 74.",
        "zh": "C(9,3)−C(5,3) = 74。"
      }
    },
    {
      "id": "c05-t04-q03",
      "question": {
        "en": "A group of 3 is selected uniformly from 4 boys and 5 girls. Find P(exactly 2 boys). Give up to 6 significant figures if needed.",
        "zh": "从 4 名男生、5 名女生中等可能选3人，求恰有2名男生的概率。 必要时保留6位有效数字。"
      },
      "options": [
        "0.178571",
        "0.535714",
        "0.642857",
        "0.357143"
      ],
      "correct": 3,
      "explanation": {
        "en": "C(4,2)×C(5,1)/C(9,3) ≈ 0.357143.",
        "zh": "C(4,2)×C(5,1)/C(9,3) ≈ 0.357143。"
      }
    },
    {
      "id": "c05-t04-q04",
      "question": {
        "en": "Choose 2 from 5 boys and 2 from 5 girls. How many committees?",
        "zh": "从 5 名男生中选2名、5 名女生中选2名，有多少委员会？"
      },
      "options": [
        "101",
        "99",
        "200",
        "100"
      ],
      "correct": 3,
      "explanation": {
        "en": "C(5,2)×C(5,2) = 100.",
        "zh": "C(5,2)×C(5,2) = 100。"
      }
    },
    {
      "id": "c05-t04-q05",
      "question": {
        "en": "Choose 3 from 5 boys and 5 girls, with at least one boy. How many groups?",
        "zh": "从 5 名男生、5 名女生中选3名，至少一名男生，有多少组？"
      },
      "options": [
        "110",
        "111",
        "109",
        "220"
      ],
      "correct": 0,
      "explanation": {
        "en": "C(10,3)−C(5,3) = 110.",
        "zh": "C(10,3)−C(5,3) = 110。"
      }
    },
    {
      "id": "c05-t04-q06",
      "question": {
        "en": "A group of 3 is selected uniformly from 5 boys and 5 girls. Find P(exactly 2 boys). Give up to 6 significant figures if needed.",
        "zh": "从 5 名男生、5 名女生中等可能选3人，求恰有2名男生的概率。 必要时保留6位有效数字。"
      },
      "options": [
        "0.416667",
        "0.583333",
        "0.625001",
        "0.208334"
      ],
      "correct": 0,
      "explanation": {
        "en": "C(5,2)×C(5,1)/C(10,3) ≈ 0.416667.",
        "zh": "C(5,2)×C(5,1)/C(10,3) ≈ 0.416667。"
      }
    },
    {
      "id": "c05-t04-q07",
      "question": {
        "en": "Choose 2 from 6 boys and 2 from 5 girls. How many committees?",
        "zh": "从 6 名男生中选2名、5 名女生中选2名，有多少委员会？"
      },
      "options": [
        "300",
        "149",
        "150",
        "151"
      ],
      "correct": 2,
      "explanation": {
        "en": "C(6,2)×C(5,2) = 150.",
        "zh": "C(6,2)×C(5,2) = 150。"
      }
    },
    {
      "id": "c05-t04-q08",
      "question": {
        "en": "Choose 3 from 6 boys and 5 girls, with at least one boy. How many groups?",
        "zh": "从 6 名男生、5 名女生中选3名，至少一名男生，有多少组？"
      },
      "options": [
        "155",
        "310",
        "156",
        "154"
      ],
      "correct": 0,
      "explanation": {
        "en": "C(11,3)−C(5,3) = 155.",
        "zh": "C(11,3)−C(5,3) = 155。"
      }
    },
    {
      "id": "c05-t04-q09",
      "question": {
        "en": "A group of 3 is selected uniformly from 6 boys and 5 girls. Find P(exactly 2 boys). Give up to 6 significant figures if needed.",
        "zh": "从 6 名男生、5 名女生中等可能选3人，求恰有2名男生的概率。 必要时保留6位有效数字。"
      },
      "options": [
        "0.454545",
        "0.681817",
        "0.545455",
        "0.227272"
      ],
      "correct": 0,
      "explanation": {
        "en": "C(6,2)×C(5,1)/C(11,3) ≈ 0.454545.",
        "zh": "C(6,2)×C(5,1)/C(11,3) ≈ 0.454545。"
      }
    },
    {
      "id": "c05-t04-q10",
      "question": {
        "en": "Choose 2 from 7 boys and 2 from 5 girls. How many committees?",
        "zh": "从 7 名男生中选2名、5 名女生中选2名，有多少委员会？"
      },
      "options": [
        "209",
        "420",
        "210",
        "211"
      ],
      "correct": 2,
      "explanation": {
        "en": "C(7,2)×C(5,2) = 210.",
        "zh": "C(7,2)×C(5,2) = 210。"
      }
    },
    {
      "id": "c05-t04-q11",
      "question": {
        "en": "Choose 3 from 7 boys and 5 girls, with at least one boy. How many groups?",
        "zh": "从 7 名男生、5 名女生中选3名，至少一名男生，有多少组？"
      },
      "options": [
        "420",
        "211",
        "209",
        "210"
      ],
      "correct": 3,
      "explanation": {
        "en": "C(12,3)−C(5,3) = 210.",
        "zh": "C(12,3)−C(5,3) = 210。"
      }
    },
    {
      "id": "c05-t04-q12",
      "question": {
        "en": "A group of 3 is selected uniformly from 7 boys and 5 girls. Find P(exactly 2 boys). Give up to 6 significant figures if needed.",
        "zh": "从 7 名男生、5 名女生中等可能选3人，求恰有2名男生的概率。 必要时保留6位有效数字。"
      },
      "options": [
        "0.238637",
        "0.477273",
        "0.715909",
        "0.522727"
      ],
      "correct": 1,
      "explanation": {
        "en": "C(7,2)×C(5,1)/C(12,3) ≈ 0.477273.",
        "zh": "C(7,2)×C(5,1)/C(12,3) ≈ 0.477273。"
      }
    },
    {
      "id": "c05-t04-concept-1",
      "question": {
        "en": "How do you count disjoint cases?",
        "zh": "如何合并互斥情形的计数？"
      },
      "options": [
        {
          "en": "Add their counts",
          "zh": "计数相加"
        },
        {
          "en": "Use only the largest count",
          "zh": "仅取最大计数"
        },
        {
          "en": "Always divide by 2",
          "zh": "总除以2"
        },
        {
          "en": "Multiply their counts",
          "zh": "计数相乘"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Disjoint cases have no double counting.",
        "zh": "互斥情形没有重复计数。"
      }
    },
    {
      "id": "c05-t04-concept-2",
      "question": {
        "en": "For at least one selected item of type A, which complement is useful?",
        "zh": "至少选到一个A类物品，什么补集有用？"
      },
      "options": [
        {
          "en": "All are A",
          "zh": "全部为A"
        },
        {
          "en": "No item of type A",
          "zh": "未选A类"
        },
        {
          "en": "At least two A",
          "zh": "至少两个A"
        },
        {
          "en": "Exactly one A",
          "zh": "恰选一个A"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "At least one is the complement of none.",
        "zh": "至少一个是零个的对立事件。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Committee with roles",
        "zh": "1. 带职务的委员会"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c05-t04-P1 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c05-t04-P1 · 非 Cambridge 真题"
      },
      "marks": 5,
      "questionHtml": {
        "en": "<p>A club has 7 senior and 5 junior members. A four-person committee has exactly two seniors.</p><div style=\"margin:10px 0\"><b>(a)</b> Find the number of committees. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> A senior chair and a junior secretary must be selected within each committee. Count the possibilities including roles. <small>[3]</small></div>",
        "zh": "<p>俱乐部7名资深成员、5名初级成员，四人委员会恰含2名资深成员。</p><div style=\"margin:10px 0\"><b>(a)</b> 求委员会数量。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 每个委员会内选一名资深主席和一名初级秘书，求含职务的方案数。 <small>[3]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> C(7,2)C(5,2)=210. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 210×2×2=840. <small>[3]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> C(7,2)C(5,2)=210。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 210×2×2=840。 <small>[3]</small></div>"
      }
    },
    {
      "title": {
        "en": "2. Password restrictions",
        "zh": "2. 密码限制"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c05-t04-P2 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c05-t04-P2 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<p>A password has 3 distinct letters chosen from A–F followed by 2 distinct digits from 0–9.</p><div style=\"margin:10px 0\"><b>(a)</b> Find the total number. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> How many contain A among the letters and end in 0? <small>[3]</small></div>",
        "zh": "<p>密码由A–F中3个不重复字母和随后0–9中2个不重复数字组成。</p><div style=\"margin:10px 0\"><b>(a)</b> 求总数。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 多少密码字母中含A且以0结尾？ <small>[3]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> P(6,3)P(10,2)=120×90=10800. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Choose A position (3), order two other letters (5×4), first digit (9): 540. <small>[3]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> P(6,3)P(10,2)=10800。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> A位置3种，其余字母5×4，首数字9种，共540。 <small>[3]</small></div>"
      }
    },
    {
      "title": {
        "en": "3. Selecting coloured balls",
        "zh": "3. 抽取彩球"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c05-t04-P3 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c05-t04-P3 · 非 Cambridge 真题"
      },
      "marks": 5,
      "questionHtml": {
        "en": "<p>A box contains 6 distinct red balls and 4 distinct blue balls. Four are chosen uniformly without replacement, order ignored.</p><div style=\"margin:10px 0\"><b>(a)</b> Find the number of selections containing exactly two of each colour. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Find the probability of at least one blue. <small>[3]</small></div>",
        "zh": "<p>盒中6个不同红球、4个不同蓝球，等概率不放回选4个，不计顺序。</p><div style=\"margin:10px 0\"><b>(a)</b> 求两色各两个的选法数。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 求至少一个蓝球的概率。 <small>[3]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> C(6,2)C(4,2)=90. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 1−C(6,4)/C(10,4)=1−15/210=13/14. <small>[3]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> C(6,2)C(4,2)=90。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 补集：1−15/210=13/14。 <small>[3]</small></div>"
      }
    },
    {
      "title": {
        "en": "4. Seating two groups",
        "zh": "4. 两组座位安排"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c05-t04-P4 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c05-t04-P4 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<p>Four distinct teachers and three distinct students sit in a row.</p><div style=\"margin:10px 0\"><b>(a)</b> How many arrangements have all students together? <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> How many have no two students adjacent? <small>[4]</small></div>",
        "zh": "<p>4名不同教师与3名不同学生坐一排。</p><div style=\"margin:10px 0\"><b>(a)</b> 学生全部相邻的排列有多少？ <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 任意两学生不相邻的排列有多少？ <small>[4]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> Treat students as a block: 5!×3!=720. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Arrange teachers (4!), choose 3 of 5 gaps, arrange students (3!): 1440. <small>[4]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> 学生作一块：5!×3!=720。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 4!×C(5,3)×3!=1440。 <small>[4]</small></div>"
      }
    },
    {
      "title": {
        "en": "5. Selecting and ordering finalists",
        "zh": "5. 选择并排序决赛选手"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c05-t04-P5 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c05-t04-P5 · 非 Cambridge 真题"
      },
      "marks": 7,
      "questionHtml": {
        "en": "<p>There are 5 local and 4 visiting competitors. Three distinct medal positions are awarded.</p><div style=\"margin:10px 0\"><b>(a)</b> Count outcomes with at least one visiting medallist. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Count outcomes with exactly two visitors, one of whom wins gold. <small>[4]</small></div>",
        "zh": "<p>5名本地选手与4名外地选手争夺三个不同奖牌名次。</p><div style=\"margin:10px 0\"><b>(a)</b> 求至少一名外地获奖者的结果数。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 求恰有两名外地获奖者且金牌为外地选手的结果数。 <small>[4]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> P(9,3)−P(5,3)=504−60=444. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Choose gold visitor (4), other visitor (3), local (5), order silver and bronze (2): 120. <small>[4]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> 总数减全本地：504−60=444。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 金牌4种，另一外地3种，本地5种，银铜排序2种，共120。 <small>[4]</small></div>"
      }
    }
  ],
  "references": []
};

// MITS AUTO PLACEHOLDER NOTICE BEGIN
(function () {
  var v = window.MITS_CONTENT["c05-t04"].videos[0];
  if (v && typeof v.src === "string" && v.src.split(/[?#]/)[0].endsWith("/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4")) {
    v.description = {en: "Temporary preview: this video is from Topic 1.4 (cumulative frequency graphs), not the current lesson.", zh: "临时预览：当前视频来自 1.4 累积频数图，并非本课对应视频。"};
  }
})();
// MITS AUTO PLACEHOLDER NOTICE END
