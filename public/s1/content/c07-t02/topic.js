window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c07-t02"] = {
  "videos": [
    {
      "title": {
        "en": "The geometric distribution",
        "zh": "几何分布"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "The geometric distribution · CIE 9709 S1 · Bilingual mathematics video by Math1234567.",
        "zh": "几何分布 · CIE 9709 S1 · Math1234567 双语数学教学视频。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "The geometric distribution · Explore method 1",
        "zh": "几何分布 · 方法探究1"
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
        "en": "The geometric distribution · Explore methods 2–3",
        "zh": "几何分布 · 方法探究2–3"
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
    "en": "<h2>The geometric distribution</h2><h3>01 · Learning objectives</h3><p>Explain the concept, apply the method to data, and interpret the result in context.</p><h3>02 · Core concepts</h3><p>A geometric variable counts the trial number of the first success in independent trials with constant success probability p. Its support begins at 1; no fixed final trial is imposed.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\">\\(P(X=r)=(1-p)^{r-1}p,\\ P(X>r)=(1-p)^r,\\ E(X)=1/p\\).</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>Independent trials have success probability 0.32. X is the trial number of the first success. Find P(X=7). Give 3 significant figures.</p><p>(1−0.32)^6×0.32 ≈ 0.0316.</p><p><strong>Answer: 0.0316</strong></p><h4>Example 2</h4><p>Independent trials have success probability 0.35. X is the trial number of the first success. Find P(X&gt;8). Give 3 significant figures.</p><p>(1−0.35)^8 ≈ 0.0319.</p><p><strong>Answer: 0.0319</strong></p><h4>Example 3</h4><p>Independent trials have success probability 0.38. X is the trial number of the first success. Find E(X). Give 3 significant figures.</p><p>1/0.38 ≈ 2.63.</p><p><strong>Answer: 2.63</strong></p><h3>05 · Common errors and exam advice</h3><p>A first success on trial r requires r−1 failures followed by success. Do not use a binomial coefficient.</p><h3>06 · Check your understanding</h3><p>Complete both labs and the mastery quiz. Reattempt every incorrect question; then attempt the exam-style practice without opening solutions.</p><h3>07 · Official exam resources</h3><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge official past papers and specimen papers</a></p>",
    "zh": "<h2>几何分布</h2><h3>01 · 学习目标</h3><p>解释核心概念，应用方法解决数据问题，并结合情境解释结果。</p><h3>02 · 核心知识</h3><p>几何随机变量记录独立且成功概率恒定的试验中首次成功的序号。取值从1开始，不固定总试验次数。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\">P(X=r)=(1−p)ʳ⁻¹p；P(X>r)=(1−p)ʳ；期望 1/p。</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>独立试验每次成功概率 0.32，X 为首次成功的试验序号。求 P(X=7)。 保留3位有效数字。</p><p>(1−0.32)^6×0.32 ≈ 0.0316。</p><p><strong>答案：0.0316</strong></p><h4>例题 2</h4><p>独立试验每次成功概率 0.35，X 为首次成功的试验序号。求 P(X&gt;8)。 保留3位有效数字。</p><p>(1−0.35)^8 ≈ 0.0319。</p><p><strong>答案：0.0319</strong></p><h4>例题 3</h4><p>独立试验每次成功概率 0.38，X 为首次成功的试验序号。求 E(X)。 保留3位有效数字。</p><p>1/0.38 ≈ 2.63。</p><p><strong>答案：2.63</strong></p><h3>05 · 常见错误与考试建议</h3><p>第 r 次首次成功需前 r−1 次失败，第 r 次成功；无需二项式系数。</p><h3>06 · 自我检查</h3><p>完成两个互动实验及错题循环测评；重做每道错题，然后独立完成考试风格练习，最后查看解析。</p><h3>07 · 官方考试资源</h3><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge 官方历年真题及样卷入口</a></p>"
  },
  "quiz": [
    {
      "id": "c07-t02-q01",
      "question": {
        "en": "Independent trials have success probability 0.2. X is the trial number of the first success. Find P(X=3). Give 3 significant figures.",
        "zh": "独立试验每次成功概率 0.2，X 为首次成功的试验序号。求 P(X=3)。 保留3位有效数字。"
      },
      "options": [
        "0.872",
        "0.128",
        "0.192",
        "0.064"
      ],
      "correct": 1,
      "explanation": {
        "en": "(1−0.2)^2×0.2 ≈ 0.128.",
        "zh": "(1−0.2)^2×0.2 ≈ 0.128。"
      }
    },
    {
      "id": "c07-t02-q02",
      "question": {
        "en": "Independent trials have success probability 0.2. X is the trial number of the first success. Find P(X>3). Give 3 significant figures.",
        "zh": "独立试验每次成功概率 0.2，X 为首次成功的试验序号。求 P(X>3)。 保留3位有效数字。"
      },
      "options": [
        "0.768",
        "0.512",
        "0.488",
        "0.256"
      ],
      "correct": 1,
      "explanation": {
        "en": "(1−0.2)^3 ≈ 0.512.",
        "zh": "(1−0.2)^3 ≈ 0.512。"
      }
    },
    {
      "id": "c07-t02-q03",
      "question": {
        "en": "Independent trials have success probability 0.2. X is the trial number of the first success. Find E(X). Give 3 significant figures.",
        "zh": "独立试验每次成功概率 0.2，X 为首次成功的试验序号。求 E(X)。 保留3位有效数字。"
      },
      "options": [
        "6",
        "4",
        "5",
        "10"
      ],
      "correct": 2,
      "explanation": {
        "en": "1/0.2 ≈ 5.",
        "zh": "1/0.2 ≈ 5。"
      }
    },
    {
      "id": "c07-t02-q04",
      "question": {
        "en": "Independent trials have success probability 0.23. X is the trial number of the first success. Find P(X=4). Give 3 significant figures.",
        "zh": "独立试验每次成功概率 0.23，X 为首次成功的试验序号。求 P(X=4)。 保留3位有效数字。"
      },
      "options": [
        "0.895",
        "0.0525",
        "0.105",
        "0.1575"
      ],
      "correct": 2,
      "explanation": {
        "en": "(1−0.23)^3×0.23 ≈ 0.105.",
        "zh": "(1−0.23)^3×0.23 ≈ 0.105。"
      }
    },
    {
      "id": "c07-t02-q05",
      "question": {
        "en": "Independent trials have success probability 0.23. X is the trial number of the first success. Find P(X>4). Give 3 significant figures.",
        "zh": "独立试验每次成功概率 0.23，X 为首次成功的试验序号。求 P(X>4)。 保留3位有效数字。"
      },
      "options": [
        "0.648",
        "0.352",
        "0.528",
        "0.176"
      ],
      "correct": 1,
      "explanation": {
        "en": "(1−0.23)^4 ≈ 0.352.",
        "zh": "(1−0.23)^4 ≈ 0.352。"
      }
    },
    {
      "id": "c07-t02-q06",
      "question": {
        "en": "Independent trials have success probability 0.23. X is the trial number of the first success. Find E(X). Give 3 significant figures.",
        "zh": "独立试验每次成功概率 0.23，X 为首次成功的试验序号。求 E(X)。 保留3位有效数字。"
      },
      "options": [
        "5.35",
        "8.7",
        "4.35",
        "2.175"
      ],
      "correct": 2,
      "explanation": {
        "en": "1/0.23 ≈ 4.35.",
        "zh": "1/0.23 ≈ 4.35。"
      }
    },
    {
      "id": "c07-t02-q07",
      "question": {
        "en": "Independent trials have success probability 0.26. X is the trial number of the first success. Find P(X=5). Give 3 significant figures.",
        "zh": "独立试验每次成功概率 0.26，X 为首次成功的试验序号。求 P(X=5)。 保留3位有效数字。"
      },
      "options": [
        "0.922",
        "0.117",
        "0.039",
        "0.078"
      ],
      "correct": 3,
      "explanation": {
        "en": "(1−0.26)^4×0.26 ≈ 0.078.",
        "zh": "(1−0.26)^4×0.26 ≈ 0.078。"
      }
    },
    {
      "id": "c07-t02-q08",
      "question": {
        "en": "Independent trials have success probability 0.26. X is the trial number of the first success. Find P(X>5). Give 3 significant figures.",
        "zh": "独立试验每次成功概率 0.26，X 为首次成功的试验序号。求 P(X>5)。 保留3位有效数字。"
      },
      "options": [
        "0.222",
        "0.111",
        "0.778",
        "0.333"
      ],
      "correct": 0,
      "explanation": {
        "en": "(1−0.26)^5 ≈ 0.222.",
        "zh": "(1−0.26)^5 ≈ 0.222。"
      }
    },
    {
      "id": "c07-t02-q09",
      "question": {
        "en": "Independent trials have success probability 0.26. X is the trial number of the first success. Find E(X). Give 3 significant figures.",
        "zh": "独立试验每次成功概率 0.26，X 为首次成功的试验序号。求 E(X)。 保留3位有效数字。"
      },
      "options": [
        "3.85",
        "7.7",
        "4.85",
        "1.925"
      ],
      "correct": 0,
      "explanation": {
        "en": "1/0.26 ≈ 3.85.",
        "zh": "1/0.26 ≈ 3.85。"
      }
    },
    {
      "id": "c07-t02-q10",
      "question": {
        "en": "Independent trials have success probability 0.29. X is the trial number of the first success. Find P(X=6). Give 3 significant figures.",
        "zh": "独立试验每次成功概率 0.29，X 为首次成功的试验序号。求 P(X=6)。 保留3位有效数字。"
      },
      "options": [
        "0.07845",
        "0.0523",
        "0.9477",
        "0.02615"
      ],
      "correct": 1,
      "explanation": {
        "en": "(1−0.29)^5×0.29 ≈ 0.0523.",
        "zh": "(1−0.29)^5×0.29 ≈ 0.0523。"
      }
    },
    {
      "id": "c07-t02-q11",
      "question": {
        "en": "Independent trials have success probability 0.29. X is the trial number of the first success. Find P(X>6). Give 3 significant figures.",
        "zh": "独立试验每次成功概率 0.29，X 为首次成功的试验序号。求 P(X>6)。 保留3位有效数字。"
      },
      "options": [
        "0.128",
        "0.064",
        "0.872",
        "0.192"
      ],
      "correct": 0,
      "explanation": {
        "en": "(1−0.29)^6 ≈ 0.128.",
        "zh": "(1−0.29)^6 ≈ 0.128。"
      }
    },
    {
      "id": "c07-t02-q12",
      "question": {
        "en": "Independent trials have success probability 0.29. X is the trial number of the first success. Find E(X). Give 3 significant figures.",
        "zh": "独立试验每次成功概率 0.29，X 为首次成功的试验序号。求 E(X)。 保留3位有效数字。"
      },
      "options": [
        "3.45",
        "4.45",
        "1.725",
        "6.9"
      ],
      "correct": 0,
      "explanation": {
        "en": "1/0.29 ≈ 3.45.",
        "zh": "1/0.29 ≈ 3.45。"
      }
    },
    {
      "id": "c07-t02-concept-1",
      "question": {
        "en": "What is the smallest possible trial number for first success?",
        "zh": "首次成功序号最小是多少？"
      },
      "options": [
        {
          "en": "0",
          "zh": "0"
        },
        {
          "en": "1",
          "zh": "1"
        },
        {
          "en": "2",
          "zh": "2"
        },
        {
          "en": "−1",
          "zh": "−1"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Success may occur on the first trial.",
        "zh": "首次试验即可成功。"
      }
    },
    {
      "id": "c07-t02-concept-2",
      "question": {
        "en": "What must happen before success on trial r?",
        "zh": "第r次首次成功前必须发生什么？"
      },
      "options": [
        {
          "en": "r failures",
          "zh": "r次失败"
        },
        {
          "en": "r successes",
          "zh": "r次成功"
        },
        {
          "en": "r−1 failures",
          "zh": "r−1次失败"
        },
        {
          "en": "Exactly one earlier success",
          "zh": "此前恰一次成功"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Every earlier trial must fail.",
        "zh": "此前每次试验都必须失败。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. First successful attempt",
        "zh": "1. 首次成功"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c07-t02-P1 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c07-t02-P1 · 非 Cambridge 真题"
      },
      "marks": 5,
      "questionHtml": {
        "en": "<p>Independent attempts succeed with probability 0.35. X is the attempt number of the first success.</p><div style=\"margin:10px 0\"><b>(a)</b> Find P(X=4) to 3 s.f. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Find P(X&gt;4) to 3 s.f. <small>[2]</small></div>",
        "zh": "<p>独立尝试成功概率0.35，X为首次成功的尝试序号。</p><div style=\"margin:10px 0\"><b>(a)</b> 求P(X=4)，保留3位有效数字。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 求P(X&gt;4)，保留3位有效数字。 <small>[2]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> Fail three times then succeed: 0.65³×0.35≈0.0961. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> First four fail: 0.65⁴≈0.179. <small>[2]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> 前三次失败、第四次成功：0.65³×0.35≈0.0961。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 前四次失败：0.65⁴≈0.179。 <small>[2]</small></div>"
      }
    },
    {
      "title": {
        "en": "2. Range of first success",
        "zh": "2. 首次成功的区间"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c07-t02-P2 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c07-t02-P2 · 非 Cambridge 真题"
      },
      "marks": 5,
      "questionHtml": {
        "en": "<p>Independent trials have success probability 0.25. X denotes the first successful trial.</p><div style=\"margin:10px 0\"><b>(a)</b> Find P(X≤3). <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Find P(3≤X≤6). <small>[3]</small></div>",
        "zh": "<p>独立试验成功概率0.25，X为首次成功的试验序号。</p><div style=\"margin:10px 0\"><b>(a)</b> 求P(X≤3)。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 求P(3≤X≤6)。 <small>[3]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> 1−0.75³=0.578125. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> P(X&gt;2)−P(X&gt;6)=0.75²−0.75⁶≈0.385. <small>[3]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> 1−0.75³=0.578125。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> P(X&gt;2)−P(X&gt;6)=0.75²−0.75⁶≈0.385。 <small>[3]</small></div>"
      }
    },
    {
      "title": {
        "en": "3. Waiting time expectation",
        "zh": "3. 等待次数的期望"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c07-t02-P3 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c07-t02-P3 · 非 Cambridge 真题"
      },
      "marks": 7,
      "questionHtml": {
        "en": "<p>A machine independently completes a task with probability 0.2 on each attempt. X is the number of attempts up to and including the first completion.</p><div style=\"margin:10px 0\"><b>(a)</b> Find E(X). <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Find Var(X) and SD. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(c)</b> Explain why 5 attempts is not a guarantee. <small>[2]</small></div>",
        "zh": "<p>机器每次独立尝试完成任务的概率0.2，X为首次完成时累计尝试次数。</p><div style=\"margin:10px 0\"><b>(a)</b> 求E(X)。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 求方差及标准差。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(c)</b> 解释为何5次并非保证成功。 <small>[2]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> For a geometric variable on 1,2,…, E(X)=1/p=5. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Var=(1−p)/p²=0.8/0.04=20; SD≈4.47. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(c)</b> It is the expected waiting time, not a maximum. P(X&gt;5)=0.8⁵&gt;0. <small>[2]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> 取值从1开始的几何分布，E(X)=1/p=5。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Var=(1−p)/p²=20；标准差≈4.47。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(c)</b> 5是期望而非上限；P(X&gt;5)=0.8⁵&gt;0。 <small>[2]</small></div>"
      }
    },
    {
      "title": {
        "en": "4. Finding p",
        "zh": "4. 反求p"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c07-t02-P4 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c07-t02-P4 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<p>X is geometric with constant success probability p. P(X&gt;2)=0.36.</p><div style=\"margin:10px 0\"><b>(a)</b> Find p. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Find P(X=3) and E(X). <small>[3]</small></div>",
        "zh": "<p>X服从成功概率p恒定的几何分布，P(X&gt;2)=0.36。</p><div style=\"margin:10px 0\"><b>(a)</b> 求p。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 求P(X=3)及E(X)。 <small>[3]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> (1−p)²=0.36; 1−p=0.6 since nonnegative, so p=0.4. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 0.6²×0.4=0.144; E(X)=1/0.4=2.5. <small>[3]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> (1−p)²=0.36，取非负根得p=0.4。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 0.144；E(X)=2.5。 <small>[3]</small></div>"
      }
    },
    {
      "title": {
        "en": "5. Memoryless waiting",
        "zh": "5. 无记忆等待"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c07-t02-P5 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c07-t02-P5 · 非 Cambridge 真题"
      },
      "marks": 8,
      "questionHtml": {
        "en": "<p>Each independent trial succeeds with probability 0.3. X is the first success trial number.</p><div style=\"margin:10px 0\"><b>(a)</b> Given that the first four trials fail, find the probability that trial 5 succeeds. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Find P(X&gt;7 | X&gt;4). <small>[3]</small></div><div style=\"margin:10px 0\"><b>(c)</b> Find the least number n of trials for P(X≤n)≥0.99. <small>[3]</small></div>",
        "zh": "<p>每次独立试验的成功概率为0.3，X为首次成功的试验序号。</p><div style=\"margin:10px 0\"><b>(a)</b> 已知前四次失败，求第5次成功的概率。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 求P(X&gt;7 | X&gt;4)。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(c)</b> 求使P(X≤n)≥0.99的最小试验次数n。 <small>[3]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> Independence gives 0.3. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 0.7⁷/0.7⁴=0.7³=0.343. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(c)</b> 0.7ⁿ≤0.01 ⇒ n≥ln(0.01)/ln(0.7)≈12.911; n=13. <small>[3]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> 由独立性得0.3。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 0.7⁷/0.7⁴=0.343。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(c)</b> 0.7ⁿ≤0.01，取对数得n≥12.911，故n=13。 <small>[3]</small></div>"
      }
    }
  ],
  "references": []
};

// MITS AUTO PLACEHOLDER NOTICE BEGIN
(function () {
  var v = window.MITS_CONTENT["c07-t02"].videos[0];
  if (v && typeof v.src === "string" && v.src.split(/[?#]/)[0].endsWith("/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4")) {
    v.description = {en: "Temporary preview: this video is from Topic 1.4 (cumulative frequency graphs), not the current lesson.", zh: "临时预览：当前视频来自 1.4 累积频数图，并非本课对应视频。"};
  }
})();
// MITS AUTO PLACEHOLDER NOTICE END
