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
      "title": {
        "en": "1. Constructing a cumulative frequency graph",
        "zh": "1. 构造累积频数图"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c01-t04-P1 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c01-t04-P1 · 非 Cambridge 真题"
      },
      "marks": 10,
      "questionHtml": {
        "en": "<p>The table shows the journey times of 60 students. Use straight-line interpolation between plotted points.</p><div style=\"overflow-x:auto\"><table style=\"border-collapse:collapse;width:auto;margin:10px 0\"><thead><tr><th style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;background:#eaf3ff;color:#17375c\">Time / 时间 (min)</th><th style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;background:#eaf3ff;color:#17375c\">Frequency / 频数</th></tr></thead><tbody><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">0 ≤ x &lt; 10</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">8</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">10 ≤ x &lt; 20</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">12</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">20 ≤ x &lt; 30</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">24</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">30 ≤ x &lt; 40</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">12</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">40 ≤ x &lt; 50</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">4</td></tr></tbody></table></div><div style=\"margin:10px 0\"><b>(a)</b> Complete a cumulative frequency table and draw the graph. <small>[4]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Estimate the median. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(c)</b> Estimate both quartiles and the interquartile range. <small>[4]</small></div>",
        "zh": "<p>表中给出60名学生的通勤时间。各描点之间采用线性插值。</p><div style=\"overflow-x:auto\"><table style=\"border-collapse:collapse;width:auto;margin:10px 0\"><thead><tr><th style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;background:#eaf3ff;color:#17375c\">Time / 时间 (min)</th><th style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;background:#eaf3ff;color:#17375c\">Frequency / 频数</th></tr></thead><tbody><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">0 ≤ x &lt; 10</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">8</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">10 ≤ x &lt; 20</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">12</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">20 ≤ x &lt; 30</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">24</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">30 ≤ x &lt; 40</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">12</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">40 ≤ x &lt; 50</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">4</td></tr></tbody></table></div><div style=\"margin:10px 0\"><b>(a)</b> 完成累积频数表并绘图。 <small>[4]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 估计中位数。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(c)</b> 估计上下四分位数及四分位距。 <small>[4]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> Running totals: 0,8,20,44,56,60.<div style=\"overflow-x:auto\"><table style=\"border-collapse:collapse;width:auto;margin:10px 0\"><thead><tr><th style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;background:#eaf3ff;color:#17375c\">Upper boundary / 上组界</th><th style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;background:#eaf3ff;color:#17375c\">Cumulative frequency / 累积频数</th></tr></thead><tbody><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">0</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">0</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">10</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">8</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">20</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">20</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">30</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">44</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">40</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">56</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">50</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">60</td></tr></tbody></table></div><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 580 310\" width=\"100%\" style=\"max-width:580px;background:white\" role=\"img\" aria-label=\"cf graph\"><line x1=\"65\" y1=\"240.0\" x2=\"555\" y2=\"240.0\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"244.0\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">0</text><line x1=\"65\" y1=\"195.6\" x2=\"555\" y2=\"195.6\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"199.6\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">12</text><line x1=\"65\" y1=\"151.2\" x2=\"555\" y2=\"151.2\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"155.2\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">24</text><line x1=\"65\" y1=\"106.8\" x2=\"555\" y2=\"106.8\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"110.8\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">36</text><line x1=\"65\" y1=\"62.4\" x2=\"555\" y2=\"62.4\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"66.4\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">48</text><line x1=\"65\" y1=\"18.0\" x2=\"555\" y2=\"18.0\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"22.0\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">60</text><line x1=\"65.0\" y1=\"18\" x2=\"65.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"65.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">0</text><line x1=\"163.0\" y1=\"18\" x2=\"163.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"163.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">10</text><line x1=\"261.0\" y1=\"18\" x2=\"261.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"261.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">20</text><line x1=\"359.0\" y1=\"18\" x2=\"359.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"359.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">30</text><line x1=\"457.0\" y1=\"18\" x2=\"457.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"457.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">40</text><line x1=\"555.0\" y1=\"18\" x2=\"555.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"555.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">50</text><polyline points=\"65.0,240.0 163.0,210.4 261.0,166.0 359.0,77.2 457.0,32.8 555.0,18.0\" stroke=\"#2563eb\" stroke-width=\"2.5\" fill=\"none\"/><circle cx=\"65.0\" cy=\"240.0\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"163.0\" cy=\"210.4\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"261.0\" cy=\"166.0\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"359.0\" cy=\"77.2\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"457.0\" cy=\"32.8\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"555.0\" cy=\"18.0\" r=\"3.3\" fill=\"#2563eb\"/><path d=\"M65 18 V240 H555\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.6\"/><text x=\"310\" y=\"284\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">Time / 时间 (min)</text><text x=\"15\" y=\"130\" transform=\"rotate(-90 15 130)\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">Cumulative frequency / 累积频数</text></svg> <small>[4]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Use cumulative frequency 30, inside 20–30: \\(20+10(30-20)/24\\approx24.17\\) min. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(c)</b> Use levels 15 and 45: \\(Q_1=10+10(15-8)/12\\approx15.83\\), \\(Q_3=30+10(45-44)/12\\approx30.83\\). IQR = 15 min. <small>[4]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> 依次累加得到0、8、20、44、56、60。<div style=\"overflow-x:auto\"><table style=\"border-collapse:collapse;width:auto;margin:10px 0\"><thead><tr><th style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;background:#eaf3ff;color:#17375c\">Upper boundary / 上组界</th><th style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;background:#eaf3ff;color:#17375c\">Cumulative frequency / 累积频数</th></tr></thead><tbody><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">0</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">0</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">10</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">8</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">20</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">20</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">30</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">44</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">40</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">56</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">50</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">60</td></tr></tbody></table></div><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 580 310\" width=\"100%\" style=\"max-width:580px;background:white\" role=\"img\" aria-label=\"cf graph\"><line x1=\"65\" y1=\"240.0\" x2=\"555\" y2=\"240.0\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"244.0\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">0</text><line x1=\"65\" y1=\"195.6\" x2=\"555\" y2=\"195.6\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"199.6\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">12</text><line x1=\"65\" y1=\"151.2\" x2=\"555\" y2=\"151.2\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"155.2\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">24</text><line x1=\"65\" y1=\"106.8\" x2=\"555\" y2=\"106.8\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"110.8\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">36</text><line x1=\"65\" y1=\"62.4\" x2=\"555\" y2=\"62.4\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"66.4\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">48</text><line x1=\"65\" y1=\"18.0\" x2=\"555\" y2=\"18.0\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"22.0\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">60</text><line x1=\"65.0\" y1=\"18\" x2=\"65.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"65.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">0</text><line x1=\"163.0\" y1=\"18\" x2=\"163.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"163.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">10</text><line x1=\"261.0\" y1=\"18\" x2=\"261.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"261.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">20</text><line x1=\"359.0\" y1=\"18\" x2=\"359.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"359.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">30</text><line x1=\"457.0\" y1=\"18\" x2=\"457.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"457.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">40</text><line x1=\"555.0\" y1=\"18\" x2=\"555.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"555.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">50</text><polyline points=\"65.0,240.0 163.0,210.4 261.0,166.0 359.0,77.2 457.0,32.8 555.0,18.0\" stroke=\"#2563eb\" stroke-width=\"2.5\" fill=\"none\"/><circle cx=\"65.0\" cy=\"240.0\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"163.0\" cy=\"210.4\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"261.0\" cy=\"166.0\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"359.0\" cy=\"77.2\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"457.0\" cy=\"32.8\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"555.0\" cy=\"18.0\" r=\"3.3\" fill=\"#2563eb\"/><path d=\"M65 18 V240 H555\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.6\"/><text x=\"310\" y=\"284\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">Time / 时间 (min)</text><text x=\"15\" y=\"130\" transform=\"rotate(-90 15 130)\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">Cumulative frequency / 累积频数</text></svg> <small>[4]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 累积频数30位于20–30组：\\(20+10(30-20)/24\\approx24.17\\) 分钟。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(c)</b> 在累积频数15和45处插值：\\(Q_1=10+10(15-8)/12\\approx15.83\\)，\\(Q_3=30+10(45-44)/12\\approx30.83\\)。四分位距为15分钟。 <small>[4]</small></div>"
      }
    },
    {
      "title": {
        "en": "2. Reading counts from an ogive",
        "zh": "2. 从累积频数图读取人数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c01-t04-P2 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c01-t04-P2 · 非 Cambridge 真题"
      },
      "marks": 6,
      "questionHtml": {
        "en": "<p>The following cumulative frequency graph represents 100 waiting times. Read the polygon using linear interpolation.</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 580 310\" width=\"100%\" style=\"max-width:580px;background:white\" role=\"img\" aria-label=\"cf graph\"><line x1=\"65\" y1=\"240.0\" x2=\"555\" y2=\"240.0\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"244.0\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">0</text><line x1=\"65\" y1=\"195.6\" x2=\"555\" y2=\"195.6\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"199.6\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">20</text><line x1=\"65\" y1=\"151.2\" x2=\"555\" y2=\"151.2\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"155.2\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">40</text><line x1=\"65\" y1=\"106.8\" x2=\"555\" y2=\"106.8\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"110.8\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">60</text><line x1=\"65\" y1=\"62.4\" x2=\"555\" y2=\"62.4\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"66.4\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">80</text><line x1=\"65\" y1=\"18.0\" x2=\"555\" y2=\"18.0\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"22.0\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">100</text><line x1=\"65.0\" y1=\"18\" x2=\"65.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"65.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">0</text><line x1=\"163.0\" y1=\"18\" x2=\"163.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"163.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">10</text><line x1=\"261.0\" y1=\"18\" x2=\"261.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"261.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">20</text><line x1=\"359.0\" y1=\"18\" x2=\"359.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"359.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">30</text><line x1=\"457.0\" y1=\"18\" x2=\"457.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"457.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">40</text><line x1=\"555.0\" y1=\"18\" x2=\"555.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"555.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">50</text><polyline points=\"65.0,240.0 163.0,217.8 261.0,173.4 359.0,106.8 457.0,51.3 555.0,18.0\" stroke=\"#2563eb\" stroke-width=\"2.5\" fill=\"none\"/><circle cx=\"65.0\" cy=\"240.0\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"163.0\" cy=\"217.8\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"261.0\" cy=\"173.4\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"359.0\" cy=\"106.8\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"457.0\" cy=\"51.3\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"555.0\" cy=\"18.0\" r=\"3.3\" fill=\"#2563eb\"/><path d=\"M65 18 V240 H555\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.6\"/><text x=\"310\" y=\"284\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">Time / 时间 (min)</text><text x=\"15\" y=\"130\" transform=\"rotate(-90 15 130)\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">Cumulative frequency / 累积频数</text></svg><div style=\"margin:10px 0\"><b>(a)</b> Estimate the number of waits less than 20 minutes. <small>[1]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Estimate the number of waits from 20 to 40 minutes. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(c)</b> Estimate the percentage of waits exceeding 35 minutes. <small>[3]</small></div>",
        "zh": "<p>下图表示100次等待用时的累积频数。使用折线作线性插值。</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 580 310\" width=\"100%\" style=\"max-width:580px;background:white\" role=\"img\" aria-label=\"cf graph\"><line x1=\"65\" y1=\"240.0\" x2=\"555\" y2=\"240.0\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"244.0\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">0</text><line x1=\"65\" y1=\"195.6\" x2=\"555\" y2=\"195.6\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"199.6\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">20</text><line x1=\"65\" y1=\"151.2\" x2=\"555\" y2=\"151.2\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"155.2\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">40</text><line x1=\"65\" y1=\"106.8\" x2=\"555\" y2=\"106.8\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"110.8\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">60</text><line x1=\"65\" y1=\"62.4\" x2=\"555\" y2=\"62.4\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"66.4\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">80</text><line x1=\"65\" y1=\"18.0\" x2=\"555\" y2=\"18.0\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"22.0\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">100</text><line x1=\"65.0\" y1=\"18\" x2=\"65.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"65.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">0</text><line x1=\"163.0\" y1=\"18\" x2=\"163.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"163.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">10</text><line x1=\"261.0\" y1=\"18\" x2=\"261.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"261.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">20</text><line x1=\"359.0\" y1=\"18\" x2=\"359.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"359.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">30</text><line x1=\"457.0\" y1=\"18\" x2=\"457.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"457.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">40</text><line x1=\"555.0\" y1=\"18\" x2=\"555.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"555.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">50</text><polyline points=\"65.0,240.0 163.0,217.8 261.0,173.4 359.0,106.8 457.0,51.3 555.0,18.0\" stroke=\"#2563eb\" stroke-width=\"2.5\" fill=\"none\"/><circle cx=\"65.0\" cy=\"240.0\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"163.0\" cy=\"217.8\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"261.0\" cy=\"173.4\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"359.0\" cy=\"106.8\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"457.0\" cy=\"51.3\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"555.0\" cy=\"18.0\" r=\"3.3\" fill=\"#2563eb\"/><path d=\"M65 18 V240 H555\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.6\"/><text x=\"310\" y=\"284\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">Time / 时间 (min)</text><text x=\"15\" y=\"130\" transform=\"rotate(-90 15 130)\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">Cumulative frequency / 累积频数</text></svg><div style=\"margin:10px 0\"><b>(a)</b> 估计小于20分钟的等待次数。 <small>[1]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 估计20至40分钟的等待次数。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(c)</b> 估计超过35分钟的等待次数的百分比。 <small>[3]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> At x=20 the cumulative frequency is 30. <small>[1]</small></div><div style=\"margin:10px 0\"><b>(b)</b> At 40 it is 85; subtract the count below 20: 85−30=55. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(c)</b> At 35, interpolate halfway between 60 and 85: 72.5. Above 35: 100−72.5=27.5, or about 28%. <small>[3]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> x=20处累积频数为30。 <small>[1]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 40处累积频数为85，减去20处的30，得到55。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(c)</b> 35处为60与85的中点72.5，超过35的估计比例为(100−72.5)/100=27.5%，约28%。 <small>[3]</small></div>"
      }
    },
    {
      "title": {
        "en": "3. Percentiles with unequal intervals",
        "zh": "3. 不等组距的百分位数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c01-t04-P3 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c01-t04-P3 · 非 Cambridge 真题"
      },
      "marks": 8,
      "questionHtml": {
        "en": "<p>The table shows the cumulative frequency of 80 observations. Assume a uniform distribution within each class.</p><div style=\"overflow-x:auto\"><table style=\"border-collapse:collapse;width:auto;margin:10px 0\"><thead><tr><th style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;background:#eaf3ff;color:#17375c\">Upper boundary / 上组界</th><th style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;background:#eaf3ff;color:#17375c\">Cumulative frequency / 累积频数</th></tr></thead><tbody><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">0</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">0</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">5</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">8</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">15</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">30</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">25</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">60</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">40</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">80</td></tr></tbody></table></div><div style=\"margin:10px 0\"><b>(a)</b> Find the frequencies in the four classes. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Estimate the median. <small>[2]</small></div><div style=\"margin:10px 0\"><b>(c)</b> Estimate the 90th percentile and interpret it. <small>[3]</small></div>",
        "zh": "<p>表中给出80个观测值的累积频数。假设每组内均匀分布。</p><div style=\"overflow-x:auto\"><table style=\"border-collapse:collapse;width:auto;margin:10px 0\"><thead><tr><th style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;background:#eaf3ff;color:#17375c\">Upper boundary / 上组界</th><th style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;background:#eaf3ff;color:#17375c\">Cumulative frequency / 累积频数</th></tr></thead><tbody><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">0</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">0</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">5</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">8</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">15</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">30</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">25</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">60</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">40</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">80</td></tr></tbody></table></div><div style=\"margin:10px 0\"><b>(a)</b> 求四组频数。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 估计中位数。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(c)</b> 估计第90百分位数，并解释其意义。 <small>[3]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> Take successive differences: 8, 30−8=22, 60−30=30, 80−60=20. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Level 40 lies in 15–25: \\(15+10(40-30)/30\\approx18.33\\). <small>[2]</small></div><div style=\"margin:10px 0\"><b>(c)</b> Level 72 lies in 25–40: \\(25+15(72-60)/20=34\\). Approximately 90% of observations are below 34. <small>[3]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> 相邻累积频数作差：8、30−8=22、60−30=30、80−60=20。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 第40个数据在15–25组：\\(15+10(40-30)/30\\approx18.33\\)。 <small>[2]</small></div><div style=\"margin:10px 0\"><b>(c)</b> 第72个数据在25–40组：\\(25+15(72-60)/20=34\\)。约90%的观测值小于34。 <small>[3]</small></div>"
      }
    },
    {
      "title": {
        "en": "4. Missing cumulative frequencies",
        "zh": "4. 缺失的累积频数"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c01-t04-P4 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c01-t04-P4 · 非 Cambridge 真题"
      },
      "marks": 9,
      "questionHtml": {
        "en": "<p>A grouped frequency table for 60 observations is shown below.</p><div style=\"overflow-x:auto\"><table style=\"border-collapse:collapse;width:auto;margin:10px 0\"><thead><tr><th style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;background:#eaf3ff;color:#17375c\">Class / 组</th><th style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;background:#eaf3ff;color:#17375c\">Frequency / 频数</th><th style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;background:#eaf3ff;color:#17375c\">Cumulative / 累积频数</th></tr></thead><tbody><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">0–10</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">12</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">12</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">10–20</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">a</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">30</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">20–30</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">24</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">b</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">30–40</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">c</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">60</td></tr></tbody></table></div><div style=\"margin:10px 0\"><b>(a)</b> Find a, b and c. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Draw a cumulative frequency polygon. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(c)</b> Estimate the median and the number of observations below 25, using linear interpolation. <small>[3]</small></div>",
        "zh": "<p>下表给出60个数据的分组频数。</p><div style=\"overflow-x:auto\"><table style=\"border-collapse:collapse;width:auto;margin:10px 0\"><thead><tr><th style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;background:#eaf3ff;color:#17375c\">Class / 组</th><th style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;background:#eaf3ff;color:#17375c\">Frequency / 频数</th><th style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;background:#eaf3ff;color:#17375c\">Cumulative / 累积频数</th></tr></thead><tbody><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">0–10</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">12</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">12</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">10–20</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">a</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">30</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">20–30</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">24</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">b</td></tr><tr><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">30–40</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">c</td><td style=\"border:1px solid #cbd5e1;padding:6px 10px;text-align:center;\">60</td></tr></tbody></table></div><div style=\"margin:10px 0\"><b>(a)</b> 求a、b、c。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 绘制累积频数折线图。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(c)</b> 使用线性插值估计中位数以及小于25的数据数量。 <small>[3]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> a=30−12=18; b=30+24=54; c=60−54=6. <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Use points (0,0), (10,12), (20,30), (30,54), (40,60).<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 580 310\" width=\"100%\" style=\"max-width:580px;background:white\" role=\"img\" aria-label=\"cf graph\"><line x1=\"65\" y1=\"240.0\" x2=\"555\" y2=\"240.0\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"244.0\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">0</text><line x1=\"65\" y1=\"195.6\" x2=\"555\" y2=\"195.6\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"199.6\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">12</text><line x1=\"65\" y1=\"151.2\" x2=\"555\" y2=\"151.2\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"155.2\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">24</text><line x1=\"65\" y1=\"106.8\" x2=\"555\" y2=\"106.8\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"110.8\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">36</text><line x1=\"65\" y1=\"62.4\" x2=\"555\" y2=\"62.4\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"66.4\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">48</text><line x1=\"65\" y1=\"18.0\" x2=\"555\" y2=\"18.0\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"22.0\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">60</text><line x1=\"65.0\" y1=\"18\" x2=\"65.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"65.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">0</text><line x1=\"187.5\" y1=\"18\" x2=\"187.5\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"187.5\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">10</text><line x1=\"310.0\" y1=\"18\" x2=\"310.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"310.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">20</text><line x1=\"432.5\" y1=\"18\" x2=\"432.5\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"432.5\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">30</text><line x1=\"555.0\" y1=\"18\" x2=\"555.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"555.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">40</text><polyline points=\"65.0,240.0 187.5,195.6 310.0,129.0 432.5,40.2 555.0,18.0\" stroke=\"#2563eb\" stroke-width=\"2.5\" fill=\"none\"/><circle cx=\"65.0\" cy=\"240.0\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"187.5\" cy=\"195.6\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"310.0\" cy=\"129.0\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"432.5\" cy=\"40.2\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"555.0\" cy=\"18.0\" r=\"3.3\" fill=\"#2563eb\"/><path d=\"M65 18 V240 H555\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.6\"/><text x=\"310\" y=\"284\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">Time / 时间 (min)</text><text x=\"15\" y=\"130\" transform=\"rotate(-90 15 130)\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">Cumulative frequency / 累积频数</text></svg> <small>[3]</small></div><div style=\"margin:10px 0\"><b>(c)</b> Median is at level 30, exactly x=20. At x=25: \\(30+\\frac{5}{10}(24)=42\\) observations. <small>[3]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> a=30−12=18；b=30+24=54；c=60−54=6。 <small>[3]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 描点(0,0)、(10,12)、(20,30)、(30,54)、(40,60)。<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 580 310\" width=\"100%\" style=\"max-width:580px;background:white\" role=\"img\" aria-label=\"cf graph\"><line x1=\"65\" y1=\"240.0\" x2=\"555\" y2=\"240.0\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"244.0\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">0</text><line x1=\"65\" y1=\"195.6\" x2=\"555\" y2=\"195.6\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"199.6\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">12</text><line x1=\"65\" y1=\"151.2\" x2=\"555\" y2=\"151.2\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"155.2\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">24</text><line x1=\"65\" y1=\"106.8\" x2=\"555\" y2=\"106.8\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"110.8\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">36</text><line x1=\"65\" y1=\"62.4\" x2=\"555\" y2=\"62.4\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"66.4\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">48</text><line x1=\"65\" y1=\"18.0\" x2=\"555\" y2=\"18.0\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"22.0\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">60</text><line x1=\"65.0\" y1=\"18\" x2=\"65.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"65.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">0</text><line x1=\"187.5\" y1=\"18\" x2=\"187.5\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"187.5\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">10</text><line x1=\"310.0\" y1=\"18\" x2=\"310.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"310.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">20</text><line x1=\"432.5\" y1=\"18\" x2=\"432.5\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"432.5\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">30</text><line x1=\"555.0\" y1=\"18\" x2=\"555.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"555.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">40</text><polyline points=\"65.0,240.0 187.5,195.6 310.0,129.0 432.5,40.2 555.0,18.0\" stroke=\"#2563eb\" stroke-width=\"2.5\" fill=\"none\"/><circle cx=\"65.0\" cy=\"240.0\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"187.5\" cy=\"195.6\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"310.0\" cy=\"129.0\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"432.5\" cy=\"40.2\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"555.0\" cy=\"18.0\" r=\"3.3\" fill=\"#2563eb\"/><path d=\"M65 18 V240 H555\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.6\"/><text x=\"310\" y=\"284\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">Time / 时间 (min)</text><text x=\"15\" y=\"130\" transform=\"rotate(-90 15 130)\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">Cumulative frequency / 累积频数</text></svg> <small>[3]</small></div><div style=\"margin:10px 0\"><b>(c)</b> 累积频数30处恰为x=20。x=25处：\\(30+\\frac{5}{10}(24)=42\\) 个。 <small>[3]</small></div>"
      }
    },
    {
      "title": {
        "en": "5. Quartiles and estimated counts",
        "zh": "5. 四分位数与估计数量"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c01-t04-P5 · not an official Cambridge question",
        "zh": "Math1234567 原创考试风格练习 · c01-t04-P5 · 非 Cambridge 真题"
      },
      "marks": 8,
      "questionHtml": {
        "en": "<p>The graph represents 100 measurements. Use linear interpolation.</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 580 310\" width=\"100%\" style=\"max-width:580px;background:white\" role=\"img\" aria-label=\"cf graph\"><line x1=\"65\" y1=\"240.0\" x2=\"555\" y2=\"240.0\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"244.0\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">0</text><line x1=\"65\" y1=\"195.6\" x2=\"555\" y2=\"195.6\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"199.6\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">20</text><line x1=\"65\" y1=\"151.2\" x2=\"555\" y2=\"151.2\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"155.2\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">40</text><line x1=\"65\" y1=\"106.8\" x2=\"555\" y2=\"106.8\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"110.8\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">60</text><line x1=\"65\" y1=\"62.4\" x2=\"555\" y2=\"62.4\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"66.4\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">80</text><line x1=\"65\" y1=\"18.0\" x2=\"555\" y2=\"18.0\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"22.0\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">100</text><line x1=\"65.0\" y1=\"18\" x2=\"65.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"65.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">0</text><line x1=\"163.0\" y1=\"18\" x2=\"163.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"163.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">10</text><line x1=\"261.0\" y1=\"18\" x2=\"261.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"261.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">20</text><line x1=\"359.0\" y1=\"18\" x2=\"359.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"359.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">30</text><line x1=\"457.0\" y1=\"18\" x2=\"457.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"457.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">40</text><line x1=\"555.0\" y1=\"18\" x2=\"555.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"555.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">50</text><polyline points=\"65.0,240.0 163.0,228.9 261.0,195.6 359.0,106.8 457.0,51.3 555.0,18.0\" stroke=\"#2563eb\" stroke-width=\"2.5\" fill=\"none\"/><circle cx=\"65.0\" cy=\"240.0\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"163.0\" cy=\"228.9\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"261.0\" cy=\"195.6\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"359.0\" cy=\"106.8\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"457.0\" cy=\"51.3\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"555.0\" cy=\"18.0\" r=\"3.3\" fill=\"#2563eb\"/><path d=\"M65 18 V240 H555\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.6\"/><text x=\"310\" y=\"284\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">Measurement / 测量值</text><text x=\"15\" y=\"130\" transform=\"rotate(-90 15 130)\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">Cumulative frequency / 累积频数</text></svg><div style=\"margin:10px 0\"><b>(a)</b> Estimate Q1 and Q3. <small>[4]</small></div><div style=\"margin:10px 0\"><b>(b)</b> Calculate the interquartile range. <small>[1]</small></div><div style=\"margin:10px 0\"><b>(c)</b> Estimate how many observations are between 25 and 35. State why this is only an estimate. <small>[3]</small></div>",
        "zh": "<p>下图表示100个测量值。采用线性插值。</p><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 580 310\" width=\"100%\" style=\"max-width:580px;background:white\" role=\"img\" aria-label=\"cf graph\"><line x1=\"65\" y1=\"240.0\" x2=\"555\" y2=\"240.0\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"244.0\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">0</text><line x1=\"65\" y1=\"195.6\" x2=\"555\" y2=\"195.6\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"199.6\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">20</text><line x1=\"65\" y1=\"151.2\" x2=\"555\" y2=\"151.2\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"155.2\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">40</text><line x1=\"65\" y1=\"106.8\" x2=\"555\" y2=\"106.8\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"110.8\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">60</text><line x1=\"65\" y1=\"62.4\" x2=\"555\" y2=\"62.4\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"66.4\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">80</text><line x1=\"65\" y1=\"18.0\" x2=\"555\" y2=\"18.0\" stroke=\"#e2e8f0\"/><text x=\"57\" y=\"22.0\" text-anchor=\"end\" font-size=\"12\" fill=\"#334155\">100</text><line x1=\"65.0\" y1=\"18\" x2=\"65.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"65.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">0</text><line x1=\"163.0\" y1=\"18\" x2=\"163.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"163.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">10</text><line x1=\"261.0\" y1=\"18\" x2=\"261.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"261.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">20</text><line x1=\"359.0\" y1=\"18\" x2=\"359.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"359.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">30</text><line x1=\"457.0\" y1=\"18\" x2=\"457.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"457.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">40</text><line x1=\"555.0\" y1=\"18\" x2=\"555.0\" y2=\"240\" stroke=\"#edf2f7\"/><text x=\"555.0\" y=\"257\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">50</text><polyline points=\"65.0,240.0 163.0,228.9 261.0,195.6 359.0,106.8 457.0,51.3 555.0,18.0\" stroke=\"#2563eb\" stroke-width=\"2.5\" fill=\"none\"/><circle cx=\"65.0\" cy=\"240.0\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"163.0\" cy=\"228.9\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"261.0\" cy=\"195.6\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"359.0\" cy=\"106.8\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"457.0\" cy=\"51.3\" r=\"3.3\" fill=\"#2563eb\"/><circle cx=\"555.0\" cy=\"18.0\" r=\"3.3\" fill=\"#2563eb\"/><path d=\"M65 18 V240 H555\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.6\"/><text x=\"310\" y=\"284\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">Measurement / 测量值</text><text x=\"15\" y=\"130\" transform=\"rotate(-90 15 130)\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">Cumulative frequency / 累积频数</text></svg><div style=\"margin:10px 0\"><b>(a)</b> 估计Q1和Q3。 <small>[4]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 计算四分位距。 <small>[1]</small></div><div style=\"margin:10px 0\"><b>(c)</b> 估计25至35之间的观测数，并说明为何只是估计。 <small>[3]</small></div>"
      },
      "solutionHtml": {
        "en": "<div style=\"margin:10px 0\"><b>(a)</b> At level 25: \\(Q_1=20+10(25-20)/40=21.25\\). At level 75: \\(Q_3=30+10(75-60)/25=36\\). <small>[4]</small></div><div style=\"margin:10px 0\"><b>(b)</b> IQR = 36−21.25=14.75. <small>[1]</small></div><div style=\"margin:10px 0\"><b>(c)</b> At 25 the cumulative frequency is 40; at 35 it is 72.5. Difference = 32.5, about 33 observations. Grouped data do not reveal exact positions within a class. <small>[3]</small></div>",
        "zh": "<div style=\"margin:10px 0\"><b>(a)</b> 累积频数25处：\\(Q_1=20+10(25-20)/40=21.25\\)。累积频数75处：\\(Q_3=30+10(75-60)/25=36\\)。 <small>[4]</small></div><div style=\"margin:10px 0\"><b>(b)</b> 四分位距 = 36−21.25=14.75。 <small>[1]</small></div><div style=\"margin:10px 0\"><b>(c)</b> 25处累积频数40，35处72.5，相差32.5，约33个。分组数据并未给出组内每个数据的确切位置。 <small>[3]</small></div>"
      }
    }
  ],
  "references": []
};
