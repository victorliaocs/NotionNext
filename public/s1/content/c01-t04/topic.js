window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c01-t04"] = {
  "videos": [
    {
      "title": {
        "en": "Cumulative frequency graphs",
        "zh": "累积频数图"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Cumulative frequency graphs · CIE 9709 S1 · Bilingual mathematics video by Math1234567.",
        "zh": "累积频数图 · CIE 9709 S1 · Math1234567 双语数学教学视频。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Build and read a cumulative frequency graph",
        "zh": "构建和读取累积频数图"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Change the frequencies and explore percentiles.",
        "zh": "改变频数并探究百分位数。"
      }
    },
    {
      "title": {
        "en": "Representation of continuous data: cumulative frequency graphs · Explore method 1",
        "zh": "连续数据的表示：累积频数图 · 方法探究1"
      },
      "src": "lab02-extra.html",
      "embed": true,
      "description": {
        "en": "Explore eight input scenarios; predict, visualise and reveal the calculation.",
        "zh": "探索八种输入情境；预测、观察并显示计算过程。"
      }
    },
    {
      "title": {
        "en": "Representation of continuous data: cumulative frequency graphs · Explore methods 2–3",
        "zh": "连续数据的表示：累积频数图 · 方法探究2–3"
      },
      "src": "lab03-extra.html",
      "embed": true,
      "description": {
        "en": "Explore eight input scenarios; predict, visualise and reveal the calculation.",
        "zh": "探索八种输入情境；预测、观察并显示计算过程。"
      }
    }
  ],
  "notes": {
    "en": "<h2>Cumulative frequency graphs</h2><h3>1. Definition</h3><p>Cumulative frequency is the running total of frequencies. For grouped continuous data, plot the cumulative frequency at each upper class boundary, starting at the lowest boundary with cumulative frequency 0.</p><h3>2. Worked example</h3><table><thead><tr><th>Time t (min)</th><th>Frequency</th><th>Cumulative frequency</th></tr></thead><tbody><tr><td>0 ≤ t &lt; 10</td><td>4</td><td>4</td></tr><tr><td>10 ≤ t &lt; 20</td><td>8</td><td>12</td></tr><tr><td>20 ≤ t &lt; 30</td><td>16</td><td>28</td></tr><tr><td>30 ≤ t &lt; 40</td><td>8</td><td>36</td></tr><tr><td>40 ≤ t &lt; 50</td><td>4</td><td>40</td></tr></tbody></table><p>Plot (0,0), (10,4), (20,12), (30,28), (40,36), (50,40). Use the graph to estimate quartiles at cumulative frequencies 10, 20 and 30 respectively. With straight-line interpolation, Q1 = 17.5, median = 25, Q3 = 32.5, IQR = 15 minutes.</p><h3>3. Reading a graph</h3><p>For a percentile, locate its cumulative frequency on the vertical axis, move horizontally to the curve, then vertically down to the horizontal axis. For the number below a given value, reverse the process.</p><h3>4. Exam tips</h3><ul><li>Plot upper class boundaries, not midpoints.</li><li>Check that cumulative frequencies never decrease and the final value is the total frequency.</li><li>Quartiles read from grouped data are estimates. Follow the question's instructions for drawing the graph.</li></ul><hr><h2>Additional lesson material</h2><h2>Representation of continuous data: cumulative frequency graphs</h2><h3>01 · Learning objectives</h3><p>Explain the concept, apply the method to data, and interpret the result in context.</p><h3>02 · Core concepts</h3><p>Cumulative frequency is the running total. Plot (lowest boundary, 0), then each upper class boundary against its cumulative total. The graph must be non-decreasing.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\">\\(Q_1: N/4,\\ Q_2:N/2,\\ Q_3:3N/4\\); \\(x=L+w(t-C)/f\\).</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>Classes 0–10, 10–20, 20–30, 30–40, 40–50 have frequencies 8, 8, 14, 8, 6. Estimate Q1 by linear interpolation.</p><p>10 + 10 × (11 − 8)/8 = 13.75.</p><p><strong>Answer: 13.75</strong></p><h4>Example 2</h4><p>Classes 0–10, 10–20, 20–30, 30–40, 40–50 have frequencies 9, 8, 15, 8, 6. Estimate the median by linear interpolation.</p><p>20 + 10 × (23 − 17)/15 = 24.</p><p><strong>Answer: 24</strong></p><h4>Example 3</h4><p>Classes 0–10, 10–20, 20–30, 30–40, 40–50 have frequencies 10, 8, 16, 8, 7. Estimate Q3 by linear interpolation.</p><p>30 + 10 × (36.75 − 34)/8 = 33.4375.</p><p><strong>Answer: 33.4375</strong></p><h3>05 · Common errors and exam advice</h3><p>Read percentiles horizontally to the graph then vertically down. The grouped-data result is an estimate; follow the required plotting convention.</p><h3>06 · Check your understanding</h3><p>Complete both labs and the mastery quiz. Reattempt every incorrect question; then attempt the exam-style practice without opening solutions.</p><h3>07 · Official exam resources</h3><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge official past papers and specimen papers</a></p>",
    "zh": "<h2>累积频数图</h2><h3>1. 定义</h3><p>累积频数是频数的逐步累计值。对于分组连续型数据，在各组的上边界处绘制相应累积频数，并从最低组界、累积频数为 0 的点开始。</p><h3>2. 例题</h3><table><thead><tr><th>时间 t（分钟）</th><th>频数</th><th>累积频数</th></tr></thead><tbody><tr><td>0 ≤ t &lt; 10</td><td>4</td><td>4</td></tr><tr><td>10 ≤ t &lt; 20</td><td>8</td><td>12</td></tr><tr><td>20 ≤ t &lt; 30</td><td>16</td><td>28</td></tr><tr><td>30 ≤ t &lt; 40</td><td>8</td><td>36</td></tr><tr><td>40 ≤ t &lt; 50</td><td>4</td><td>40</td></tr></tbody></table><p>描点 (0,0)、(10,4)、(20,12)、(30,28)、(40,36)、(50,40)。在累积频数 10、20、30 处估计四分位数。采用线性插值时，下四分位数为 17.5，中位数为 25，上四分位数为 32.5，四分位距为 15 分钟。</p><h3>3. 读图</h3><p>求百分位数时，先在纵轴确定累积频数，再水平移动到曲线，最后竖直向下读横坐标。求小于某个数值的频数时反向操作。</p><h3>4. 易错点</h3><ul><li>使用组的上边界而非组中值描点。</li><li>累积频数不得下降，末项等于总频数。</li><li>分组数据的四分位数是估计值，作图方式遵循题目要求。</li></ul><hr><h2>补充教学讲义</h2><h2>连续数据的表示：累积频数图</h2><h3>01 · 学习目标</h3><p>解释核心概念，应用方法解决数据问题，并结合情境解释结果。</p><h3>02 · 核心知识</h3><p>累积频数是频数逐步累加。从最低组界与0开始，在各组上边界绘制累积频数，图像不能下降。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\">在 N/4、N/2、3N/4 处读四分位数；组内线性插值 x=L+w(t−C)/f。</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>组距为10，从0到50的五组频数为 8, 8, 14, 8, 6。线性插值估计 下四分位数。</p><p>10 + 10 × (11 − 8)/8 = 13.75。</p><p><strong>答案：13.75</strong></p><h4>例题 2</h4><p>组距为10，从0到50的五组频数为 9, 8, 15, 8, 6。线性插值估计 中位数。</p><p>20 + 10 × (23 − 17)/15 = 24。</p><p><strong>答案：24</strong></p><h4>例题 3</h4><p>组距为10，从0到50的五组频数为 10, 8, 16, 8, 7。线性插值估计 上四分位数。</p><p>30 + 10 × (36.75 − 34)/8 = 33.4375。</p><p><strong>答案：33.4375</strong></p><h3>05 · 常见错误与考试建议</h3><p>求百分位数先横向到图，再向下读数；分组结果为估计值，按题目要求作图。</p><h3>06 · 自我检查</h3><p>完成两个互动实验及错题循环测评；重做每道错题，然后独立完成考试风格练习，最后查看解析。</p><h3>07 · 官方考试资源</h3><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge 官方历年真题及样卷入口</a></p>"
  },
  "quiz": [
    {
      "id": "q01",
      "question": {
        "en": "Frequencies are 4, 8, 16. What is the third cumulative frequency?",
        "zh": "频数依次为 4、8、16，第三个累积频数是多少？"
      },
      "options": [
        "16",
        "20",
        "28",
        "32"
      ],
      "correct": 2,
      "explanation": {
        "en": "4 + 8 + 16 = 28.",
        "zh": "4 + 8 + 16 = 28。"
      }
    },
    {
      "id": "q02",
      "question": {
        "en": "For 80 observations, which cumulative frequency corresponds to the median?",
        "zh": "80 个观测值的中位数对应哪个累积频数？"
      },
      "options": [
        "20",
        "40",
        "60",
        "80"
      ],
      "correct": 1,
      "explanation": {
        "en": "N/2 = 40.",
        "zh": "N/2 = 40。"
      }
    },
    {
      "id": "q03",
      "question": {
        "en": "For a class 10 ≤ x < 20, where is its cumulative frequency plotted?",
        "zh": "组 10 ≤ x < 20 的累积频数应在何处描点？"
      },
      "options": [
        "10",
        "15",
        "20",
        "30"
      ],
      "correct": 2,
      "explanation": {
        "en": "Use the upper class boundary.",
        "zh": "使用组的上边界。"
      }
    },
    {
      "id": "q04",
      "question": {
        "en": "What is the cumulative frequency at the lowest class boundary?",
        "zh": "最低组界对应的累积频数是多少？"
      },
      "options": [
        "0",
        "1",
        "N/4",
        "N"
      ],
      "correct": 0,
      "explanation": {
        "en": "No observations lie below the lowest boundary.",
        "zh": "最低组界之前没有观测值。"
      }
    },
    {
      "id": "q05",
      "question": {
        "en": "A cumulative frequency rises from 12 to 28 over a class. What is its frequency?",
        "zh": "某组的累积频数从 12 增至 28，其频数是多少？"
      },
      "options": [
        "12",
        "16",
        "28",
        "40"
      ],
      "correct": 1,
      "explanation": {
        "en": "28 − 12 = 16.",
        "zh": "28 − 12 = 16。"
      }
    },
    {
      "id": "q06",
      "question": {
        "en": "For 40 observations, which cumulative frequency corresponds to Q3?",
        "zh": "40 个观测值的上四分位数对应哪个累积频数？"
      },
      "options": [
        "10",
        "20",
        "30",
        "40"
      ],
      "correct": 2,
      "explanation": {
        "en": "3N/4 = 30.",
        "zh": "3N/4 = 30。"
      }
    },
    {
      "id": "q07",
      "question": {
        "en": "If Q1 = 17.5 and Q3 = 32.5, what is the interquartile range?",
        "zh": "若下四分位数为 17.5，上四分位数为 32.5，四分位距是多少？"
      },
      "options": [
        "15",
        "25",
        "32.5",
        "50"
      ],
      "correct": 0,
      "explanation": {
        "en": "32.5 − 17.5 = 15.",
        "zh": "32.5 − 17.5 = 15。"
      }
    },
    {
      "id": "q08",
      "question": {
        "en": "Which feature must a cumulative frequency graph have?",
        "zh": "累积频数图必须满足哪个特征？"
      },
      "options": [
        {
          "en": "Always decreasing",
          "zh": "始终递减"
        },
        {
          "en": "Always symmetric",
          "zh": "始终对称"
        },
        {
          "en": "Never decreasing",
          "zh": "不递减"
        },
        {
          "en": "Always a straight line",
          "zh": "始终为直线"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Running totals cannot decrease.",
        "zh": "累计频数不能下降。"
      }
    },
    {
      "id": "c01-t04-q01",
      "question": {
        "en": "Classes 0–10, 10–20, 20–30, 30–40, 40–50 have frequencies 4, 8, 14, 8, 4. Estimate Q1 by linear interpolation.",
        "zh": "组距为10，从0到50的五组频数为 4, 8, 14, 8, 4。线性插值估计 下四分位数。"
      },
      "options": [
        "33.75",
        "8.4375",
        "17.875",
        "16.875"
      ],
      "correct": 3,
      "explanation": {
        "en": "10 + 10 × (9.5 − 4)/8 = 16.875.",
        "zh": "10 + 10 × (9.5 − 4)/8 = 16.875。"
      }
    },
    {
      "id": "c01-t04-q02",
      "question": {
        "en": "Classes 0–10, 10–20, 20–30, 30–40, 40–50 have frequencies 4, 8, 14, 8, 4. Estimate the median by linear interpolation.",
        "zh": "组距为10，从0到50的五组频数为 4, 8, 14, 8, 4。线性插值估计 中位数。"
      },
      "options": [
        "24",
        "50",
        "25",
        "26"
      ],
      "correct": 2,
      "explanation": {
        "en": "20 + 10 × (19 − 12)/14 = 25.",
        "zh": "20 + 10 × (19 − 12)/14 = 25。"
      }
    },
    {
      "id": "c01-t04-q03",
      "question": {
        "en": "Classes 0–10, 10–20, 20–30, 30–40, 40–50 have frequencies 4, 8, 14, 8, 4. Estimate Q3 by linear interpolation.",
        "zh": "组距为10，从0到50的五组频数为 4, 8, 14, 8, 4。线性插值估计 上四分位数。"
      },
      "options": [
        "33.125",
        "34.125",
        "16.5625",
        "66.25"
      ],
      "correct": 0,
      "explanation": {
        "en": "30 + 10 × (28.5 − 26)/8 = 33.125.",
        "zh": "30 + 10 × (28.5 − 26)/8 = 33.125。"
      }
    },
    {
      "id": "c01-t04-q04",
      "question": {
        "en": "Classes 0–10, 10–20, 20–30, 30–40, 40–50 have frequencies 5, 8, 15, 8, 4. Estimate Q1 by linear interpolation.",
        "zh": "组距为10，从0到50的五组频数为 5, 8, 15, 8, 4。线性插值估计 下四分位数。"
      },
      "options": [
        "32.5",
        "16.25",
        "8.125",
        "17.25"
      ],
      "correct": 1,
      "explanation": {
        "en": "10 + 10 × (10 − 5)/8 = 16.25.",
        "zh": "10 + 10 × (10 − 5)/8 = 16.25。"
      }
    },
    {
      "id": "c01-t04-q05",
      "question": {
        "en": "Classes 0–10, 10–20, 20–30, 30–40, 40–50 have frequencies 5, 8, 15, 8, 4. Estimate the median by linear interpolation.",
        "zh": "组距为10，从0到50的五组频数为 5, 8, 15, 8, 4。线性插值估计 中位数。"
      },
      "options": [
        "24.6667",
        "49.3334",
        "25.6667",
        "12.3333"
      ],
      "correct": 0,
      "explanation": {
        "en": "20 + 10 × (20 − 13)/15 ≈ 24.6667.",
        "zh": "20 + 10 × (20 − 13)/15 ≈ 24.6667。"
      }
    },
    {
      "id": "c01-t04-q06",
      "question": {
        "en": "Classes 0–10, 10–20, 20–30, 30–40, 40–50 have frequencies 5, 8, 15, 8, 4. Estimate Q3 by linear interpolation.",
        "zh": "组距为10，从0到50的五组频数为 5, 8, 15, 8, 4。线性插值估计 上四分位数。"
      },
      "options": [
        "16.25",
        "33.5",
        "32.5",
        "65"
      ],
      "correct": 2,
      "explanation": {
        "en": "30 + 10 × (30 − 28)/8 = 32.5.",
        "zh": "30 + 10 × (30 − 28)/8 = 32.5。"
      }
    },
    {
      "id": "c01-t04-q07",
      "question": {
        "en": "Classes 0–10, 10–20, 20–30, 30–40, 40–50 have frequencies 6, 8, 16, 8, 5. Estimate Q1 by linear interpolation.",
        "zh": "组距为10，从0到50的五组频数为 6, 8, 16, 8, 5。线性插值估计 下四分位数。"
      },
      "options": [
        "7.96875",
        "16.9375",
        "31.875",
        "15.9375"
      ],
      "correct": 3,
      "explanation": {
        "en": "10 + 10 × (10.75 − 6)/8 = 15.9375.",
        "zh": "10 + 10 × (10.75 − 6)/8 = 15.9375。"
      }
    },
    {
      "id": "c01-t04-q08",
      "question": {
        "en": "Classes 0–10, 10–20, 20–30, 30–40, 40–50 have frequencies 6, 8, 16, 8, 5. Estimate the median by linear interpolation.",
        "zh": "组距为10，从0到50的五组频数为 6, 8, 16, 8, 5。线性插值估计 中位数。"
      },
      "options": [
        "12.3438",
        "49.375",
        "25.6875",
        "24.6875"
      ],
      "correct": 3,
      "explanation": {
        "en": "20 + 10 × (21.5 − 14)/16 = 24.6875.",
        "zh": "20 + 10 × (21.5 − 14)/16 = 24.6875。"
      }
    },
    {
      "id": "c01-t04-q09",
      "question": {
        "en": "Classes 0–10, 10–20, 20–30, 30–40, 40–50 have frequencies 6, 8, 16, 8, 5. Estimate Q3 by linear interpolation.",
        "zh": "组距为10，从0到50的五组频数为 6, 8, 16, 8, 5。线性插值估计 上四分位数。"
      },
      "options": [
        "33.8125",
        "32.8125",
        "65.625",
        "16.4062"
      ],
      "correct": 1,
      "explanation": {
        "en": "30 + 10 × (32.25 − 30)/8 = 32.8125.",
        "zh": "30 + 10 × (32.25 − 30)/8 = 32.8125。"
      }
    },
    {
      "id": "c01-t04-q10",
      "question": {
        "en": "Classes 0–10, 10–20, 20–30, 30–40, 40–50 have frequencies 7, 8, 17, 8, 5. Estimate Q1 by linear interpolation.",
        "zh": "组距为10，从0到50的五组频数为 7, 8, 17, 8, 5。线性插值估计 下四分位数。"
      },
      "options": [
        "15.3125",
        "16.3125",
        "7.65625",
        "30.625"
      ],
      "correct": 0,
      "explanation": {
        "en": "10 + 10 × (11.25 − 7)/8 = 15.3125.",
        "zh": "10 + 10 × (11.25 − 7)/8 = 15.3125。"
      }
    },
    {
      "id": "c01-t04-q11",
      "question": {
        "en": "Classes 0–10, 10–20, 20–30, 30–40, 40–50 have frequencies 7, 8, 17, 8, 5. Estimate the median by linear interpolation.",
        "zh": "组距为10，从0到50的五组频数为 7, 8, 17, 8, 5。线性插值估计 中位数。"
      },
      "options": [
        "24.4118",
        "25.4118",
        "12.2059",
        "48.8236"
      ],
      "correct": 0,
      "explanation": {
        "en": "20 + 10 × (22.5 − 15)/17 ≈ 24.4118.",
        "zh": "20 + 10 × (22.5 − 15)/17 ≈ 24.4118。"
      }
    },
    {
      "id": "c01-t04-q12",
      "question": {
        "en": "Classes 0–10, 10–20, 20–30, 30–40, 40–50 have frequencies 7, 8, 17, 8, 5. Estimate Q3 by linear interpolation.",
        "zh": "组距为10，从0到50的五组频数为 7, 8, 17, 8, 5。线性插值估计 上四分位数。"
      },
      "options": [
        "16.0938",
        "32.1875",
        "33.1875",
        "64.375"
      ],
      "correct": 1,
      "explanation": {
        "en": "30 + 10 × (33.75 − 32)/8 = 32.1875.",
        "zh": "30 + 10 × (33.75 − 32)/8 = 32.1875。"
      }
    },
    {
      "id": "c01-t04-concept-1",
      "question": {
        "en": "Where is the cumulative total for a class plotted?",
        "zh": "一组的累计频数在何处描点？"
      },
      "options": [
        {
          "en": "Lower boundary only",
          "zh": "仅下组界"
        },
        {
          "en": "Mean of all data",
          "zh": "所有数据均值"
        },
        {
          "en": "Class midpoint",
          "zh": "组中值"
        },
        {
          "en": "Upper class boundary",
          "zh": "上组界"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The class total includes observations up to its upper boundary.",
        "zh": "该组累计频数包含至上组界的观测。"
      }
    },
    {
      "id": "c01-t04-concept-2",
      "question": {
        "en": "What must equal the total sample size?",
        "zh": "什么必须等于样本总量？"
      },
      "options": [
        {
          "en": "Final cumulative frequency",
          "zh": "末项累积频数"
        },
        {
          "en": "Median value",
          "zh": "中位数"
        },
        {
          "en": "First class width",
          "zh": "第一组组距"
        },
        {
          "en": "Largest class density",
          "zh": "最大组密度"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "The final cumulative total includes every observation.",
        "zh": "最终累计总数包括所有观测。"
      }
    }
  ],
  "pastpapers": [
    {
      "id": "c01-t04-QB-O1",
      "title": {
        "en": "Representation of continuous data: cumulative frequency graphs",
        "zh": "连续数据的表示：累积频数图"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Construct a cumulative frequency table and graph. Estimate the median by linear interpolation.</p><table style=\"border-collapse:collapse;max-width:100%;text-align:center\"><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">Class / 组距</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">f</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">0 ≤ x &lt; 10</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">2</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">10 ≤ x &lt; 20</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">4</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">20 ≤ x &lt; 30</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">6</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">30 ≤ x &lt; 40</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">4</td></tr></table>",
        "zh": "<p>制作累积频数表及图，并用线性插值估计中位数。</p><table style=\"border-collapse:collapse;max-width:100%;text-align:center\"><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">Class / 组距</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">f</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">0 ≤ x &lt; 10</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">2</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">10 ≤ x &lt; 20</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">4</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">20 ≤ x &lt; 30</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">6</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">30 ≤ x &lt; 40</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">4</td></tr></table>"
      },
      "solutionHtml": {
        "en": "<p>Cumulative totals: 0, 2, 6, 12, 16. N=16, half=8. Median=20+10×(8−6)/6≈23.3.</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 224\" style=\"width:100%;max-width:500px;background:white;color:#17283b\" role=\"img\" aria-label=\"Cumulative frequency / 累积频数\"><path d=\"M50 20V176H340\" fill=\"none\" stroke=\"#26374b\"/><path d=\"M50 176.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"180.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0</text><path d=\"M50 147.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"151.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">3.6</text><path d=\"M50 118.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"122.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">7.2</text><path d=\"M50 89.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"93.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">11</text><path d=\"M50 60.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"64.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">14</text><path d=\"M50 31.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"35.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">18</text><polyline points=\"50.00,176.00 122.50,159.82 195.00,127.45 267.50,78.90 340.00,46.54\" fill=\"none\" stroke=\"#266da5\" stroke-width=\"2.5\"/><text x=\"50.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">0</text><text x=\"122.50\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">10</text><text x=\"195.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">20</text><text x=\"267.50\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">30</text><text x=\"340.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">40</text><text x=\"195\" y=\"214\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">x</text><text x=\"10\" y=\"104\" transform=\"rotate(-90 10 104)\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">Cumulative frequency / 累积频数</text></svg>",
        "zh": "<p>累积频数为0, 2, 6, 12, 16，总数16，一半为8。中位数=20+10×(8−6)/6≈23.3。</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 224\" style=\"width:100%;max-width:500px;background:white;color:#17283b\" role=\"img\" aria-label=\"Cumulative frequency / 累积频数\"><path d=\"M50 20V176H340\" fill=\"none\" stroke=\"#26374b\"/><path d=\"M50 176.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"180.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0</text><path d=\"M50 147.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"151.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">3.6</text><path d=\"M50 118.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"122.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">7.2</text><path d=\"M50 89.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"93.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">11</text><path d=\"M50 60.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"64.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">14</text><path d=\"M50 31.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"35.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">18</text><polyline points=\"50.00,176.00 122.50,159.82 195.00,127.45 267.50,78.90 340.00,46.54\" fill=\"none\" stroke=\"#266da5\" stroke-width=\"2.5\"/><text x=\"50.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">0</text><text x=\"122.50\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">10</text><text x=\"195.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">20</text><text x=\"267.50\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">30</text><text x=\"340.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">40</text><text x=\"195\" y=\"214\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">x</text><text x=\"10\" y=\"104\" transform=\"rotate(-90 10 104)\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">Cumulative frequency / 累积频数</text></svg>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c01-t04"
      }
    },
    {
      "id": "c01-t04-QB-O2",
      "title": {
        "en": "Representation of continuous data: cumulative frequency graphs",
        "zh": "连续数据的表示：累积频数图"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Construct a cumulative frequency table and graph. Estimate the median by linear interpolation.</p><table style=\"border-collapse:collapse;max-width:100%;text-align:center\"><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">Class / 组距</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">f</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">0 ≤ x &lt; 10</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">3</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">10 ≤ x &lt; 20</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">6</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">20 ≤ x &lt; 30</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">9</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">30 ≤ x &lt; 40</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">6</td></tr></table>",
        "zh": "<p>制作累积频数表及图，并用线性插值估计中位数。</p><table style=\"border-collapse:collapse;max-width:100%;text-align:center\"><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">Class / 组距</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">f</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">0 ≤ x &lt; 10</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">3</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">10 ≤ x &lt; 20</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">6</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">20 ≤ x &lt; 30</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">9</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">30 ≤ x &lt; 40</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">6</td></tr></table>"
      },
      "solutionHtml": {
        "en": "<p>Cumulative totals: 0, 3, 9, 18, 24. N=24, half=12. Median=20+10×(12−9)/9≈23.3.</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 224\" style=\"width:100%;max-width:500px;background:white;color:#17283b\" role=\"img\" aria-label=\"Cumulative frequency / 累积频数\"><path d=\"M50 20V176H340\" fill=\"none\" stroke=\"#26374b\"/><path d=\"M50 176.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"180.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0</text><path d=\"M50 147.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"151.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">5.4</text><path d=\"M50 118.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"122.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">11</text><path d=\"M50 89.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"93.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">16</text><path d=\"M50 60.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"64.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">22</text><path d=\"M50 31.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"35.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">27</text><polyline points=\"50.00,176.00 122.50,159.82 195.00,127.45 267.50,78.90 340.00,46.54\" fill=\"none\" stroke=\"#266da5\" stroke-width=\"2.5\"/><text x=\"50.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">0</text><text x=\"122.50\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">10</text><text x=\"195.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">20</text><text x=\"267.50\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">30</text><text x=\"340.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">40</text><text x=\"195\" y=\"214\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">x</text><text x=\"10\" y=\"104\" transform=\"rotate(-90 10 104)\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">Cumulative frequency / 累积频数</text></svg>",
        "zh": "<p>累积频数为0, 3, 9, 18, 24，总数24，一半为12。中位数=20+10×(12−9)/9≈23.3。</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 224\" style=\"width:100%;max-width:500px;background:white;color:#17283b\" role=\"img\" aria-label=\"Cumulative frequency / 累积频数\"><path d=\"M50 20V176H340\" fill=\"none\" stroke=\"#26374b\"/><path d=\"M50 176.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"180.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0</text><path d=\"M50 147.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"151.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">5.4</text><path d=\"M50 118.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"122.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">11</text><path d=\"M50 89.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"93.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">16</text><path d=\"M50 60.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"64.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">22</text><path d=\"M50 31.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"35.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">27</text><polyline points=\"50.00,176.00 122.50,159.82 195.00,127.45 267.50,78.90 340.00,46.54\" fill=\"none\" stroke=\"#266da5\" stroke-width=\"2.5\"/><text x=\"50.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">0</text><text x=\"122.50\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">10</text><text x=\"195.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">20</text><text x=\"267.50\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">30</text><text x=\"340.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">40</text><text x=\"195\" y=\"214\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">x</text><text x=\"10\" y=\"104\" transform=\"rotate(-90 10 104)\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">Cumulative frequency / 累积频数</text></svg>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c01-t04"
      }
    },
    {
      "id": "c01-t04-QB-O3",
      "title": {
        "en": "Representation of continuous data: cumulative frequency graphs",
        "zh": "连续数据的表示：累积频数图"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Construct a cumulative frequency table and graph. Estimate the median by linear interpolation.</p><table style=\"border-collapse:collapse;max-width:100%;text-align:center\"><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">Class / 组距</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">f</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">0 ≤ x &lt; 10</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">4</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">10 ≤ x &lt; 20</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">8</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">20 ≤ x &lt; 30</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">12</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">30 ≤ x &lt; 40</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">8</td></tr></table>",
        "zh": "<p>制作累积频数表及图，并用线性插值估计中位数。</p><table style=\"border-collapse:collapse;max-width:100%;text-align:center\"><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">Class / 组距</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">f</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">0 ≤ x &lt; 10</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">4</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">10 ≤ x &lt; 20</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">8</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">20 ≤ x &lt; 30</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">12</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">30 ≤ x &lt; 40</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">8</td></tr></table>"
      },
      "solutionHtml": {
        "en": "<p>Cumulative totals: 0, 4, 12, 24, 32. N=32, half=16. Median=20+10×(16−12)/12≈23.3.</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 224\" style=\"width:100%;max-width:500px;background:white;color:#17283b\" role=\"img\" aria-label=\"Cumulative frequency / 累积频数\"><path d=\"M50 20V176H340\" fill=\"none\" stroke=\"#26374b\"/><path d=\"M50 176.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"180.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0</text><path d=\"M50 147.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"151.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">7.2</text><path d=\"M50 118.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"122.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">14</text><path d=\"M50 89.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"93.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">22</text><path d=\"M50 60.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"64.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">29</text><path d=\"M50 31.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"35.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">36</text><polyline points=\"50.00,176.00 122.50,159.82 195.00,127.45 267.50,78.90 340.00,46.54\" fill=\"none\" stroke=\"#266da5\" stroke-width=\"2.5\"/><text x=\"50.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">0</text><text x=\"122.50\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">10</text><text x=\"195.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">20</text><text x=\"267.50\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">30</text><text x=\"340.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">40</text><text x=\"195\" y=\"214\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">x</text><text x=\"10\" y=\"104\" transform=\"rotate(-90 10 104)\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">Cumulative frequency / 累积频数</text></svg>",
        "zh": "<p>累积频数为0, 4, 12, 24, 32，总数32，一半为16。中位数=20+10×(16−12)/12≈23.3。</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 224\" style=\"width:100%;max-width:500px;background:white;color:#17283b\" role=\"img\" aria-label=\"Cumulative frequency / 累积频数\"><path d=\"M50 20V176H340\" fill=\"none\" stroke=\"#26374b\"/><path d=\"M50 176.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"180.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0</text><path d=\"M50 147.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"151.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">7.2</text><path d=\"M50 118.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"122.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">14</text><path d=\"M50 89.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"93.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">22</text><path d=\"M50 60.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"64.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">29</text><path d=\"M50 31.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"35.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">36</text><polyline points=\"50.00,176.00 122.50,159.82 195.00,127.45 267.50,78.90 340.00,46.54\" fill=\"none\" stroke=\"#266da5\" stroke-width=\"2.5\"/><text x=\"50.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">0</text><text x=\"122.50\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">10</text><text x=\"195.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">20</text><text x=\"267.50\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">30</text><text x=\"340.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">40</text><text x=\"195\" y=\"214\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">x</text><text x=\"10\" y=\"104\" transform=\"rotate(-90 10 104)\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">Cumulative frequency / 累积频数</text></svg>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c01-t04"
      }
    },
    {
      "id": "c01-t04-QB-O4",
      "title": {
        "en": "Representation of continuous data: cumulative frequency graphs",
        "zh": "连续数据的表示：累积频数图"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Construct a cumulative frequency table and graph. Estimate the median by linear interpolation.</p><table style=\"border-collapse:collapse;max-width:100%;text-align:center\"><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">Class / 组距</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">f</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">0 ≤ x &lt; 10</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">5</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">10 ≤ x &lt; 20</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">10</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">20 ≤ x &lt; 30</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">15</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">30 ≤ x &lt; 40</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">10</td></tr></table>",
        "zh": "<p>制作累积频数表及图，并用线性插值估计中位数。</p><table style=\"border-collapse:collapse;max-width:100%;text-align:center\"><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">Class / 组距</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">f</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">0 ≤ x &lt; 10</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">5</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">10 ≤ x &lt; 20</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">10</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">20 ≤ x &lt; 30</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">15</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">30 ≤ x &lt; 40</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">10</td></tr></table>"
      },
      "solutionHtml": {
        "en": "<p>Cumulative totals: 0, 5, 15, 30, 40. N=40, half=20. Median=20+10×(20−15)/15≈23.3.</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 224\" style=\"width:100%;max-width:500px;background:white;color:#17283b\" role=\"img\" aria-label=\"Cumulative frequency / 累积频数\"><path d=\"M50 20V176H340\" fill=\"none\" stroke=\"#26374b\"/><path d=\"M50 176.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"180.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0</text><path d=\"M50 147.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"151.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">9</text><path d=\"M50 118.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"122.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">18</text><path d=\"M50 89.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"93.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">27</text><path d=\"M50 60.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"64.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">36</text><path d=\"M50 31.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"35.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">45</text><polyline points=\"50.00,176.00 122.50,159.82 195.00,127.45 267.50,78.90 340.00,46.54\" fill=\"none\" stroke=\"#266da5\" stroke-width=\"2.5\"/><text x=\"50.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">0</text><text x=\"122.50\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">10</text><text x=\"195.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">20</text><text x=\"267.50\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">30</text><text x=\"340.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">40</text><text x=\"195\" y=\"214\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">x</text><text x=\"10\" y=\"104\" transform=\"rotate(-90 10 104)\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">Cumulative frequency / 累积频数</text></svg>",
        "zh": "<p>累积频数为0, 5, 15, 30, 40，总数40，一半为20。中位数=20+10×(20−15)/15≈23.3。</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 224\" style=\"width:100%;max-width:500px;background:white;color:#17283b\" role=\"img\" aria-label=\"Cumulative frequency / 累积频数\"><path d=\"M50 20V176H340\" fill=\"none\" stroke=\"#26374b\"/><path d=\"M50 176.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"180.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0</text><path d=\"M50 147.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"151.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">9</text><path d=\"M50 118.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"122.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">18</text><path d=\"M50 89.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"93.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">27</text><path d=\"M50 60.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"64.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">36</text><path d=\"M50 31.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"35.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">45</text><polyline points=\"50.00,176.00 122.50,159.82 195.00,127.45 267.50,78.90 340.00,46.54\" fill=\"none\" stroke=\"#266da5\" stroke-width=\"2.5\"/><text x=\"50.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">0</text><text x=\"122.50\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">10</text><text x=\"195.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">20</text><text x=\"267.50\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">30</text><text x=\"340.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">40</text><text x=\"195\" y=\"214\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">x</text><text x=\"10\" y=\"104\" transform=\"rotate(-90 10 104)\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">Cumulative frequency / 累积频数</text></svg>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c01-t04"
      }
    },
    {
      "id": "c01-t04-QB-O5",
      "title": {
        "en": "Representation of continuous data: cumulative frequency graphs",
        "zh": "连续数据的表示：累积频数图"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Construct a cumulative frequency table and graph. Estimate the median by linear interpolation.</p><table style=\"border-collapse:collapse;max-width:100%;text-align:center\"><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">Class / 组距</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">f</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">0 ≤ x &lt; 10</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">6</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">10 ≤ x &lt; 20</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">12</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">20 ≤ x &lt; 30</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">18</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">30 ≤ x &lt; 40</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">12</td></tr></table>",
        "zh": "<p>制作累积频数表及图，并用线性插值估计中位数。</p><table style=\"border-collapse:collapse;max-width:100%;text-align:center\"><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">Class / 组距</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">f</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">0 ≤ x &lt; 10</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">6</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">10 ≤ x &lt; 20</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">12</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">20 ≤ x &lt; 30</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">18</td></tr><tr><td style=\"border:1px solid #aab8ca;padding:6px 10px\">30 ≤ x &lt; 40</td><td style=\"border:1px solid #aab8ca;padding:6px 10px\">12</td></tr></table>"
      },
      "solutionHtml": {
        "en": "<p>Cumulative totals: 0, 6, 18, 36, 48. N=48, half=24. Median=20+10×(24−18)/18≈23.3.</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 224\" style=\"width:100%;max-width:500px;background:white;color:#17283b\" role=\"img\" aria-label=\"Cumulative frequency / 累积频数\"><path d=\"M50 20V176H340\" fill=\"none\" stroke=\"#26374b\"/><path d=\"M50 176.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"180.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0</text><path d=\"M50 147.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"151.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">11</text><path d=\"M50 118.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"122.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">22</text><path d=\"M50 89.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"93.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">32</text><path d=\"M50 60.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"64.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">43</text><path d=\"M50 31.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"35.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">54</text><polyline points=\"50.00,176.00 122.50,159.82 195.00,127.45 267.50,78.90 340.00,46.54\" fill=\"none\" stroke=\"#266da5\" stroke-width=\"2.5\"/><text x=\"50.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">0</text><text x=\"122.50\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">10</text><text x=\"195.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">20</text><text x=\"267.50\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">30</text><text x=\"340.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">40</text><text x=\"195\" y=\"214\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">x</text><text x=\"10\" y=\"104\" transform=\"rotate(-90 10 104)\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">Cumulative frequency / 累积频数</text></svg>",
        "zh": "<p>累积频数为0, 6, 18, 36, 48，总数48，一半为24。中位数=20+10×(24−18)/18≈23.3。</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 224\" style=\"width:100%;max-width:500px;background:white;color:#17283b\" role=\"img\" aria-label=\"Cumulative frequency / 累积频数\"><path d=\"M50 20V176H340\" fill=\"none\" stroke=\"#26374b\"/><path d=\"M50 176.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"180.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">0</text><path d=\"M50 147.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"151.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">11</text><path d=\"M50 118.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"122.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">22</text><path d=\"M50 89.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"93.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">32</text><path d=\"M50 60.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"64.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">43</text><path d=\"M50 31.00H340\" stroke=\"#d9e1ea\"/><text x=\"45\" y=\"35.00\" text-anchor=\"end\" font-size=\"10\" fill=\"#24374d\">54</text><polyline points=\"50.00,176.00 122.50,159.82 195.00,127.45 267.50,78.90 340.00,46.54\" fill=\"none\" stroke=\"#266da5\" stroke-width=\"2.5\"/><text x=\"50.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">0</text><text x=\"122.50\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">10</text><text x=\"195.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">20</text><text x=\"267.50\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">30</text><text x=\"340.00\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#24374d\">40</text><text x=\"195\" y=\"214\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">x</text><text x=\"10\" y=\"104\" transform=\"rotate(-90 10 104)\" text-anchor=\"middle\" font-size=\"12\" fill=\"#24374d\">Cumulative frequency / 累积频数</text></svg>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c01-t04"
      }
    }
  ],
  "references": []
};
