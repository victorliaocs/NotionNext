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
      "id": "c05-t04-QB-H138",
      "title": {
        "en": "Problem solving with permutations and combinations",
        "zh": "排列组合问题求解"
      },
      "source": {
        "en": "Giles Hayter · Five Thousand Questions · Q138 · p. 7 · adapted wording",
        "zh": "Giles Hayter · 5000题题库 · 第138题 · PDF第7页 · 题意改写"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Ten distinct books are arranged on a shelf. The two heaviest must occupy opposite ends. Show that the number of arrangements is 80640.</p>",
        "zh": "<p>10本不同的书排成一行，两本最重的书必须位于两端。证明共有80640种排列。</p>"
      },
      "solutionHtml": {
        "en": "<p>Choose the order of the end books in 2 ways and arrange the remaining 8 in 8! ways: 2×8!=80640.</p>",
        "zh": "<p>两端书有2种排列，其余8本有8!种，共 2×8!=80640。</p>"
      },
      "bankMeta": {
        "sourceId": 138,
        "origin": "source_adaptation",
        "review": "curated_needs_review",
        "topic": "c05-t04"
      }
    },
    {
      "id": "c05-t04-QB-O1",
      "title": {
        "en": "Problem solving with permutations and combinations",
        "zh": "排列组合问题求解"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>6 distinct students stand in a line. Two specified students must stand together. Count the arrangements.</p>",
        "zh": "<p>6名不同学生排成一行，指定两人必须相邻，求排列数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Treat the pair as one block: 5! arrangements. Internal order has 2 choices, giving 240.</p>",
        "zh": "<p>将两人捆绑为一个整体，5!种；内部2种，总计240。</p>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c05-t04"
      }
    },
    {
      "id": "c05-t04-QB-O2",
      "title": {
        "en": "Problem solving with permutations and combinations",
        "zh": "排列组合问题求解"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>7 distinct students stand in a line. Two specified students must stand together. Count the arrangements.</p>",
        "zh": "<p>7名不同学生排成一行，指定两人必须相邻，求排列数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Treat the pair as one block: 6! arrangements. Internal order has 2 choices, giving 1440.</p>",
        "zh": "<p>将两人捆绑为一个整体，6!种；内部2种，总计1440。</p>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c05-t04"
      }
    },
    {
      "id": "c05-t04-QB-O3",
      "title": {
        "en": "Problem solving with permutations and combinations",
        "zh": "排列组合问题求解"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>8 distinct students stand in a line. Two specified students must stand together. Count the arrangements.</p>",
        "zh": "<p>8名不同学生排成一行，指定两人必须相邻，求排列数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Treat the pair as one block: 7! arrangements. Internal order has 2 choices, giving 10080.</p>",
        "zh": "<p>将两人捆绑为一个整体，7!种；内部2种，总计10080。</p>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c05-t04"
      }
    },
    {
      "id": "c05-t04-QB-O4",
      "title": {
        "en": "Problem solving with permutations and combinations",
        "zh": "排列组合问题求解"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>9 distinct students stand in a line. Two specified students must stand together. Count the arrangements.</p>",
        "zh": "<p>9名不同学生排成一行，指定两人必须相邻，求排列数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Treat the pair as one block: 8! arrangements. Internal order has 2 choices, giving 80640.</p>",
        "zh": "<p>将两人捆绑为一个整体，8!种；内部2种，总计80640。</p>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c05-t04"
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
