window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c05-t02"] = {
  "videos": [
    {
      "title": {
        "en": "Permutations",
        "zh": "排列"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Permutations · CIE 9709 S1 · Bilingual mathematics video by Math1234567.",
        "zh": "排列 · CIE 9709 S1 · Math1234567 双语数学教学视频。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Permutations · Explore method 1",
        "zh": "排列 · 方法探究1"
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
        "en": "Permutations · Explore methods 2–3",
        "zh": "排列 · 方法探究2–3"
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
    "en": "<h2>Permutations</h2><h3>01 · Learning objectives</h3><p>Explain the concept, apply the method to data, and interpret the result in context.</p><h3>02 · Core concepts</h3><p>Permutations count ordered selections. Repeated indistinguishable objects require division by their multiplicity factorials. Treat objects required to be adjacent as a single block, then arrange within it.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\">\\({}^nP_r=n!/(n-r)!\\); repeated objects: \\(n!/(a!b!\\cdots)\\).</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>Choose and arrange 3 of 9 distinct objects. How many ordered selections?</p><p>9×8×7 = 504.</p><p><strong>Answer: 504</strong></p><h4>Example 2</h4><p>How many distinct arrangements of 10 letters if exactly two are identical and all others distinct?</p><p>10!/2! = 1814400.</p><p><strong>Answer: 1814400</strong></p><h4>Example 3</h4><p>11 distinct people sit in a row. Two specified people must sit together. How many arrangements?</p><p>2!×10! = 7257600.</p><p><strong>Answer: 7257600</strong></p><h3>05 · Common errors and exam advice</h3><p>Check whether objects are distinct and whether order matters; subtract forbidden arrangements for a not-together condition.</p><h3>06 · Check your understanding</h3><p>Complete both labs and the mastery quiz. Reattempt every incorrect question; then attempt the exam-style practice without opening solutions.</p><h3>07 · Official exam resources</h3><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge official past papers and specimen papers</a></p>",
    "zh": "<h2>排列</h2><h3>01 · 学习目标</h3><p>解释核心概念，应用方法解决数据问题，并结合情境解释结果。</p><h3>02 · 核心知识</h3><p>排列计算有序选择。重复且不可区分的物体需除以各重复次数的阶乘；相邻限制用捆绑法，再安排块内部。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\">排列数 n!/(n−r)!；重复物体排列 n!/(a!b!…)。</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>从 9 个互异物体中选3个并排列，有多少种？</p><p>9×8×7 = 504。</p><p><strong>答案：504</strong></p><h4>例题 2</h4><p>10 个字母中恰有两个相同，其余互异，有多少不同排列？</p><p>10!/2! = 1814400。</p><p><strong>答案：1814400</strong></p><h4>例题 3</h4><p>11 个互异人排成一行，指定两人必须相邻，有多少种？</p><p>2!×10! = 7257600。</p><p><strong>答案：7257600</strong></p><h3>05 · 常见错误与考试建议</h3><p>检查物体是否互异、顺序是否重要；不相邻可用总数减相邻数。</p><h3>06 · 自我检查</h3><p>完成两个互动实验及错题循环测评；重做每道错题，然后独立完成考试风格练习，最后查看解析。</p><h3>07 · 官方考试资源</h3><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge 官方历年真题及样卷入口</a></p>"
  },
  "quiz": [
    {
      "id": "c05-t02-q01",
      "question": {
        "en": "Choose and arrange 3 of 5 distinct objects. How many ordered selections?",
        "zh": "从 5 个互异物体中选3个并排列，有多少种？"
      },
      "options": [
        "120",
        "59",
        "60",
        "61"
      ],
      "correct": 2,
      "explanation": {
        "en": "5×4×3 = 60.",
        "zh": "5×4×3 = 60。"
      }
    },
    {
      "id": "c05-t02-q02",
      "question": {
        "en": "How many distinct arrangements of 5 letters if exactly two are identical and all others distinct?",
        "zh": "5 个字母中恰有两个相同，其余互异，有多少不同排列？"
      },
      "options": [
        "61",
        "60",
        "59",
        "120"
      ],
      "correct": 1,
      "explanation": {
        "en": "5!/2! = 60.",
        "zh": "5!/2! = 60。"
      }
    },
    {
      "id": "c05-t02-q03",
      "question": {
        "en": "5 distinct people sit in a row. Two specified people must sit together. How many arrangements?",
        "zh": "5 个互异人排成一行，指定两人必须相邻，有多少种？"
      },
      "options": [
        "47",
        "49",
        "48",
        "96"
      ],
      "correct": 2,
      "explanation": {
        "en": "2!×4! = 48.",
        "zh": "2!×4! = 48。"
      }
    },
    {
      "id": "c05-t02-q04",
      "question": {
        "en": "Choose and arrange 3 of 6 distinct objects. How many ordered selections?",
        "zh": "从 6 个互异物体中选3个并排列，有多少种？"
      },
      "options": [
        "120",
        "240",
        "121",
        "119"
      ],
      "correct": 0,
      "explanation": {
        "en": "6×5×4 = 120.",
        "zh": "6×5×4 = 120。"
      }
    },
    {
      "id": "c05-t02-q05",
      "question": {
        "en": "How many distinct arrangements of 6 letters if exactly two are identical and all others distinct?",
        "zh": "6 个字母中恰有两个相同，其余互异，有多少不同排列？"
      },
      "options": [
        "360",
        "359",
        "720",
        "361"
      ],
      "correct": 0,
      "explanation": {
        "en": "6!/2! = 360.",
        "zh": "6!/2! = 360。"
      }
    },
    {
      "id": "c05-t02-q06",
      "question": {
        "en": "6 distinct people sit in a row. Two specified people must sit together. How many arrangements?",
        "zh": "6 个互异人排成一行，指定两人必须相邻，有多少种？"
      },
      "options": [
        "240",
        "239",
        "241",
        "480"
      ],
      "correct": 0,
      "explanation": {
        "en": "2!×5! = 240.",
        "zh": "2!×5! = 240。"
      }
    },
    {
      "id": "c05-t02-q07",
      "question": {
        "en": "Choose and arrange 3 of 7 distinct objects. How many ordered selections?",
        "zh": "从 7 个互异物体中选3个并排列，有多少种？"
      },
      "options": [
        "211",
        "210",
        "420",
        "209"
      ],
      "correct": 1,
      "explanation": {
        "en": "7×6×5 = 210.",
        "zh": "7×6×5 = 210。"
      }
    },
    {
      "id": "c05-t02-q08",
      "question": {
        "en": "How many distinct arrangements of 7 letters if exactly two are identical and all others distinct?",
        "zh": "7 个字母中恰有两个相同，其余互异，有多少不同排列？"
      },
      "options": [
        "5040",
        "2519",
        "2521",
        "2520"
      ],
      "correct": 3,
      "explanation": {
        "en": "7!/2! = 2520.",
        "zh": "7!/2! = 2520。"
      }
    },
    {
      "id": "c05-t02-q09",
      "question": {
        "en": "7 distinct people sit in a row. Two specified people must sit together. How many arrangements?",
        "zh": "7 个互异人排成一行，指定两人必须相邻，有多少种？"
      },
      "options": [
        "1441",
        "1440",
        "2880",
        "1439"
      ],
      "correct": 1,
      "explanation": {
        "en": "2!×6! = 1440.",
        "zh": "2!×6! = 1440。"
      }
    },
    {
      "id": "c05-t02-q10",
      "question": {
        "en": "Choose and arrange 3 of 8 distinct objects. How many ordered selections?",
        "zh": "从 8 个互异物体中选3个并排列，有多少种？"
      },
      "options": [
        "336",
        "335",
        "672",
        "337"
      ],
      "correct": 0,
      "explanation": {
        "en": "8×7×6 = 336.",
        "zh": "8×7×6 = 336。"
      }
    },
    {
      "id": "c05-t02-q11",
      "question": {
        "en": "How many distinct arrangements of 8 letters if exactly two are identical and all others distinct?",
        "zh": "8 个字母中恰有两个相同，其余互异，有多少不同排列？"
      },
      "options": [
        "20161",
        "40320",
        "20159",
        "20160"
      ],
      "correct": 3,
      "explanation": {
        "en": "8!/2! = 20160.",
        "zh": "8!/2! = 20160。"
      }
    },
    {
      "id": "c05-t02-q12",
      "question": {
        "en": "8 distinct people sit in a row. Two specified people must sit together. How many arrangements?",
        "zh": "8 个互异人排成一行，指定两人必须相邻，有多少种？"
      },
      "options": [
        "10079",
        "10081",
        "10080",
        "20160"
      ],
      "correct": 2,
      "explanation": {
        "en": "2!×7! = 10080.",
        "zh": "2!×7! = 10080。"
      }
    },
    {
      "id": "c05-t02-concept-1",
      "question": {
        "en": "When must repeated letters be accounted for?",
        "zh": "何时必须考虑重复字母？"
      },
      "options": [
        {
          "en": "Only with different letters",
          "zh": "仅互异字母时"
        },
        {
          "en": "Only in probability questions",
          "zh": "仅概率题"
        },
        {
          "en": "Never",
          "zh": "永远不用"
        },
        {
          "en": "When identical arrangements would be counted repeatedly",
          "zh": "相同排列会被重复计数时"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Divide by factorials of indistinguishable multiplicities.",
        "zh": "除以各不可区分重复次数的阶乘。"
      }
    },
    {
      "id": "c05-t02-concept-2",
      "question": {
        "en": "Two people must be adjacent. What is a useful approach?",
        "zh": "两人必须相邻，什么方法有用？"
      },
      "options": [
        {
          "en": "Ignore one person",
          "zh": "忽略一人"
        },
        {
          "en": "Always use nC2",
          "zh": "总用nC2"
        },
        {
          "en": "Subtract all arrangements",
          "zh": "减去全部排列"
        },
        {
          "en": "Treat them as a block and arrange inside",
          "zh": "捆绑成块并排列内部"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The block has its own internal arrangements.",
        "zh": "块内部也有排列。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Podium positions",
        "zh": "1. 领奖台名次"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c05-t02-P1 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c05-t02-P1 · 非 Cambridge 真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Eight runners compete; no ties are possible.</p><div style=\"margin:10px 0\"><b>(a)</b> How many ordered top-three finishes are possible? <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> If one specified runner must win, how many? <small>[2]</small></div>",
        "zh": "<p>八名跑者比赛，无并列。</p><div style=\"margin:10px 0\"><b>(a)</b> 前三名有多少有序结果？ <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 若指定跑者必须夺冠，有多少结果？ <small>[2]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> 8×7×6=336. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 7×6=42. <small>[2]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> 8×7×6=336。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 剩两席为7×6=42。 <small>[2]</small></div>"
      }
    },
    {
      "title": {
        "en": "2. Repeated letters",
        "zh": "2. 重复字母"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c05-t02-P2 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c05-t02-P2 · 非 Cambridge 真题"
      },
      "marks": 5,
      "questionHtml": {
        "en": "<p>Consider arrangements of the six letters in BANANA.</p><div style=\"margin:10px 0\"><b>(a)</b> Find the number of distinct arrangements. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Find the number beginning with B. <small>[2]</small></div>",
        "zh": "<p>考虑BANANA六个字母的排列。</p><div style=\"margin:10px 0\"><b>(a)</b> 求不同排列数。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 求以B开头的排列数。 <small>[2]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> There are 3 A and 2 N: 6!/(3!2!)=60. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Remaining ANANA: 5!/(3!2!)=10. <small>[2]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> A有3个，N有2个：6!/(3!2!)=60。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 剩余ANANA：5!/(3!2!)=10。 <small>[2]</small></div>"
      }
    },
    {
      "title": {
        "en": "3. Adjacent people",
        "zh": "3. 相邻站位"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c05-t02-P3 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c05-t02-P3 · 非 Cambridge 真题"
      },
      "marks": 5,
      "questionHtml": {
        "en": "<p>Six distinct people stand in a row, including A and B.</p><div style=\"margin:10px 0\"><b>(a)</b> Find the number with A and B adjacent. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Find the number with A and B not adjacent. <small>[2]</small></div>",
        "zh": "<p>六个不同的人站一排，包括A和B。</p><div style=\"margin:10px 0\"><b>(a)</b> 求A、B相邻的排列数。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 求A、B不相邻的排列数。 <small>[2]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> Treat AB as one block: 5!×2!=240. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 6!−240=480. <small>[2]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> 把AB作一块：5!×2!=240。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 6!−240=480。 <small>[2]</small></div>"
      }
    },
    {
      "title": {
        "en": "4. Four-digit codes",
        "zh": "4. 四位数字码"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c05-t02-P4 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c05-t02-P4 · 非 Cambridge 真题"
      },
      "marks": 7,
      "questionHtml": {
        "en": "<p>Four-digit integers are formed from digits 0,1,2,3,4,5 without repetition.</p><div style=\"margin:10px 0\"><b>(a)</b> How many are possible? <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> How many are even? <small>[4]</small></div>",
        "zh": "<p>用0、1、2、3、4、5组成不重复的四位整数。</p><div style=\"margin:10px 0\"><b>(a)</b> 共有多少？ <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 其中多少为偶数？ <small>[4]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> First digit 5 choices; remaining 5×4×3; total 300. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Last 0: 5×4×3=60. Last 2 or 4: 2×4×4×3=96. Total 156. <small>[4]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> 首位5种，后三位5×4×3种，共300。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 尾位0：60；尾位2或4：96；共156。 <small>[4]</small></div>"
      }
    },
    {
      "title": {
        "en": "5. Separated letters",
        "zh": "5. 分隔字母"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c05-t02-P5 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c05-t02-P5 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<p>Arrange the seven distinct letters A,B,C,D,E,F,G.</p><div style=\"margin:10px 0\"><b>(a)</b> How many arrangements have A before B? <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> How many have no two of A,B,C adjacent? <small>[4]</small></div>",
        "zh": "<p>排列A、B、C、D、E、F、G七个不同字母。</p><div style=\"margin:10px 0\"><b>(a)</b> A在B之前的排列有多少？ <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> A、B、C两两不相邻的排列有多少？ <small>[4]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> Swap A and B to pair arrangements, so 7!/2=2520. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Arrange D,E,F,G in 4! ways. Choose 3 of 5 gaps and order A,B,C: 4!×C(5,3)×3!=1440. <small>[4]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> 交换A、B形成一一配对，故7!/2=2520。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 先排其余四字母4!种；从5个空隙选3个并排列ABC：4!×C(5,3)×3!=1440。 <small>[4]</small></div>"
      }
    }
  ],
  "references": []
};

// MITS AUTO PLACEHOLDER NOTICE BEGIN
(function () {
  var v = window.MITS_CONTENT["c05-t02"].videos[0];
  if (v && typeof v.src === "string" && v.src.split(/[?#]/)[0].endsWith("/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4")) {
    v.description = {en: "Temporary preview: this video is from Topic 1.4 (cumulative frequency graphs), not the current lesson.", zh: "临时预览：当前视频来自 1.4 累积频数图，并非本课对应视频。"};
  }
})();
// MITS AUTO PLACEHOLDER NOTICE END
