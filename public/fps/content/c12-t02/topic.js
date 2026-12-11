window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c12-t02"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/d81af2bc5001834830736690314/5Td5ugmIdw0A.mp4",
      "description": {
        "en": "Temporary video from S1 (c08-t02), NOT the current Further Statistics lesson. Replace the src in this topic.js.",
        "zh": "临时借用 S1（c08-t02）视频，并非本节 Further Statistics 教学内容。请替换本 topic.js 的 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Mean (E(X)) and variance (Var(X)) using the probability generating function · Explore 1",
        "zh": "利用概率生成函数求期望与方差 · 方法探究 1"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Eight interactive scenarios: change the data, predict and reveal the computation.",
        "zh": "八组互动情境：切换数据、预测结果、揭晓计算。"
      }
    },
    {
      "title": {
        "en": "Mean (E(X)) and variance (Var(X)) using the probability generating function · Explore 2",
        "zh": "利用概率生成函数求期望与方差 · 方法探究 2"
      },
      "src": "lab02.html",
      "embed": true,
      "description": {
        "en": "Eight interactive scenarios: change the data, predict and reveal the computation.",
        "zh": "八组互动情境：切换数据、预测结果、揭晓计算。"
      }
    }
  ],
  "notes": {
    "en": "<h2>Mean (E(X)) and variance (Var(X)) using the probability generating function</h2><h3>01 · Learning objectives</h3><p>Understand the definitions, select a valid method, calculate accurately, and interpret results in context.</p><h3>02 · Core concepts</h3><h4>12.2 Mean (E(X)) and variance (Var(X)) using the probability generating function</h4><p>Differentiate the PGF and evaluate at one. The second derivative gives the second factorial moment, not the ordinary second moment. These formulas require the relevant moments to be finite.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>12.2</b> \\(E(X)=G\\prime(1),\\quad E[X(X-1)]=G\\prime\\prime(1),\\quad \\operatorname{Var}(X)=G\\prime\\prime(1)+G\\prime(1)-[G\\prime(1)]^2\\)</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>G_X(t)=(2+4t+1t²)/7. Find E[X(X−1)].</p><p>G′(1)=(4+2·1)/7=0.85714; G″(1)=2·1/7=0.28571; Var=0.28571+0.85714−(0.85714)²≈0.40816.</p><p><strong>Answer: 0.28571</strong></p><h4>Example 2</h4><p>G_X(t)=(5+7t+1t²)/13. Find Var(X).</p><p>G′(1)=(7+2·1)/13=0.69231; G″(1)=2·1/13=0.15385; Var=0.15385+0.69231−(0.69231)²≈0.36686.</p><p><strong>Answer: 0.36686</strong></p><h4>Example 3</h4><p>G_X(t)=(5+3t+3t²)/11. Find E(X).</p><p>G′(1)=(3+2·3)/11=0.81818; G″(1)=2·3/11=0.54545; Var=0.54545+0.81818−(0.81818)²≈0.69421.</p><p><strong>Answer: 0.81818</strong></p><h3>05 · Common errors and exam advice</h3><ul><li>Remember the +G′(1) term in the variance.</li></ul><h3>06 · Check your understanding</h3><p>Complete the labs, then the mastery quiz; reattempt every wrong answer until mastery. Attempt the original exam-style practice without opening the solutions. Numerical options are rounded to 5 significant figures.</p><h3>07 · Further reading</h3><p>Refer to the textbook section listed at the top of this page. This is original supplementary material, not the textbook or official past papers.</p>",
    "zh": "<h2>利用概率生成函数求期望与方差</h2><h3>01 · 学习目标</h3><p>理解定义、选择适用方法、准确计算并结合情境解释结论。</p><h3>02 · 核心知识</h3><h4>12.2 利用概率生成函数求期望与方差</h4><p>对 PGF 求导并在 1 处取值。二阶导数给出二阶阶乘矩，并非普通二阶矩；相应矩需存在且有限。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>12.2</b> \\(E(X)=G\\prime(1),\\quad E[X(X-1)]=G\\prime\\prime(1),\\quad \\operatorname{Var}(X)=G\\prime\\prime(1)+G\\prime(1)-[G\\prime(1)]^2\\)</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>G_X(t)=(2+4t+1t²)/7。求 E[X(X−1)]。</p><p>G′(1)=0.85714；G″(1)=0.28571；方差=G″(1)+G′(1)−[G′(1)]²=0.40816。</p><p><strong>答案：0.28571</strong></p><h4>例题 2</h4><p>G_X(t)=(5+7t+1t²)/13。求 Var(X)。</p><p>G′(1)=0.69231；G″(1)=0.15385；方差=G″(1)+G′(1)−[G′(1)]²=0.36686。</p><p><strong>答案：0.36686</strong></p><h4>例题 3</h4><p>G_X(t)=(5+3t+3t²)/11。求 E(X)。</p><p>G′(1)=0.81818；G″(1)=0.54545；方差=G″(1)+G′(1)−[G′(1)]²=0.69421。</p><p><strong>答案：0.81818</strong></p><h3>05 · 常见错误与考试建议</h3><ul><li>方差公式不可漏掉 +G′(1) 项。</li></ul><h3>06 · 自我检查</h3><p>完成互动实验和错题循环，直至全部答对。独立完成原创考试风格练习后再看解析。数值选项按 5 位有效数字显示。</p><h3>07 · 延伸阅读</h3><p>参阅本页顶部对应的教材章节。本讲义为原创辅助材料，不是教材原文或官方真题。</p>"
  },
  "quiz": [
    {
      "id": "c12-t02-q01",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "G″(1)=E[X(X−1)] when finite.",
          "zh": "相关矩有限时 G″(1)=E[X(X−1)]。"
        },
        {
          "en": "E(X)=G(1).",
          "zh": "E(X)=G(1)。"
        },
        {
          "en": "G″(1)=Var(X) always.",
          "zh": "G″(1) 总等于方差。"
        },
        {
          "en": "Var(X)=G′(1)².",
          "zh": "Var(X)=G′(1)²。"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "G″(1)=E[X(X−1)] when finite. Differentiate the PGF and evaluate at one. The second derivative gives the second factorial moment, not the ordinary second moment. These formulas require the relevant moments to be finite.",
        "zh": "相关矩有限时 G″(1)=E[X(X−1)]。对 PGF 求导并在 1 处取值。二阶导数给出二阶阶乘矩，并非普通二阶矩；相应矩需存在且有限。"
      }
    },
    {
      "id": "c12-t02-q02",
      "question": {
        "en": "G_X(t)=(4+8t+7t²)/19. Find E[X(X−1)].",
        "zh": "G_X(t)=(4+8t+7t²)/19。求 E[X(X−1)]。"
      },
      "options": [
        {
          "en": "0.82368",
          "zh": "0.82368"
        },
        {
          "en": "0.55263",
          "zh": "0.55263"
        },
        {
          "en": "0.73684",
          "zh": "0.73684"
        },
        {
          "en": "0.36842",
          "zh": "0.36842"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "G′(1)=(8+2·7)/19=1.1579; G″(1)=2·7/19=0.73684; Var=0.73684+1.1579−(1.1579)²≈0.55402.",
        "zh": "G′(1)=1.1579；G″(1)=0.73684；方差=G″(1)+G′(1)−[G′(1)]²=0.55402。"
      }
    },
    {
      "id": "c12-t02-q03",
      "question": {
        "en": "G_X(t)=(4+4t+4t²)/12. Find Var(X).",
        "zh": "G_X(t)=(4+4t+4t²)/12。求 Var(X)。"
      },
      "options": [
        {
          "en": "0.5",
          "zh": "0.5"
        },
        {
          "en": "0.33333",
          "zh": "0.33333"
        },
        {
          "en": "0.66667",
          "zh": "0.66667"
        },
        {
          "en": "0.77667",
          "zh": "0.77667"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "G′(1)=(4+2·4)/12=1; G″(1)=2·4/12=0.66667; Var=0.66667+1−(1)²≈0.66667.",
        "zh": "G′(1)=1；G″(1)=0.66667；方差=G″(1)+G′(1)−[G′(1)]²=0.66667。"
      }
    },
    {
      "id": "c12-t02-q04",
      "question": {
        "en": "G_X(t)=(8+3t+5t²)/16. Find E(X).",
        "zh": "G_X(t)=(8+3t+5t²)/16。求 E(X)。"
      },
      "options": [
        {
          "en": "0.87438",
          "zh": "0.87438"
        },
        {
          "en": "0.60938",
          "zh": "0.60938"
        },
        {
          "en": "0.8125",
          "zh": "0.8125"
        },
        {
          "en": "0.40625",
          "zh": "0.40625"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "G′(1)=(3+2·5)/16=0.8125; G″(1)=2·5/16=0.625; Var=0.625+0.8125−(0.8125)²≈0.77734.",
        "zh": "G′(1)=0.8125；G″(1)=0.625；方差=G″(1)+G′(1)−[G′(1)]²=0.77734。"
      }
    },
    {
      "id": "c12-t02-q05",
      "question": {
        "en": "G_X(t)=(8+5t+6t²)/19. Find E[X(X−1)].",
        "zh": "G_X(t)=(8+5t+6t²)/19。求 E[X(X−1)]。"
      },
      "options": [
        {
          "en": "0.47369",
          "zh": "0.47369"
        },
        {
          "en": "0.31579",
          "zh": "0.31579"
        },
        {
          "en": "0.75316",
          "zh": "0.75316"
        },
        {
          "en": "0.63158",
          "zh": "0.63158"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "G′(1)=(5+2·6)/19=0.89474; G″(1)=2·6/19=0.63158; Var=0.63158+0.89474−(0.89474)²≈0.72576.",
        "zh": "G′(1)=0.89474；G″(1)=0.63158；方差=G″(1)+G′(1)−[G′(1)]²=0.72576。"
      }
    },
    {
      "id": "c12-t02-q06",
      "question": {
        "en": "G_X(t)=(1+8t+2t²)/11. Find Var(X).",
        "zh": "G_X(t)=(1+8t+2t²)/11。求 Var(X)。"
      },
      "options": [
        {
          "en": "0.19834",
          "zh": "0.19834"
        },
        {
          "en": "0.50719",
          "zh": "0.50719"
        },
        {
          "en": "0.13223",
          "zh": "0.13223"
        },
        {
          "en": "0.26446",
          "zh": "0.26446"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "G′(1)=(8+2·2)/11=1.0909; G″(1)=2·2/11=0.36364; Var=0.36364+1.0909−(1.0909)²≈0.26446.",
        "zh": "G′(1)=1.0909；G″(1)=0.36364；方差=G″(1)+G′(1)−[G′(1)]²=0.26446。"
      }
    },
    {
      "id": "c12-t02-q07",
      "question": {
        "en": "G_X(t)=(3+3t+7t²)/13. Find E(X).",
        "zh": "G_X(t)=(3+3t+7t²)/13。求 E(X)。"
      },
      "options": [
        {
          "en": "1.9616",
          "zh": "1.9616"
        },
        {
          "en": "0.98078",
          "zh": "0.98078"
        },
        {
          "en": "1.6346",
          "zh": "1.6346"
        },
        {
          "en": "1.3077",
          "zh": "1.3077"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "G′(1)=(3+2·7)/13=1.3077; G″(1)=2·7/13=1.0769; Var=1.0769+1.3077−(1.3077)²≈0.67456.",
        "zh": "G′(1)=1.3077；G″(1)=1.0769；方差=G″(1)+G′(1)−[G′(1)]²=0.67456。"
      }
    },
    {
      "id": "c12-t02-q08",
      "question": {
        "en": "G_X(t)=(5+8t+8t²)/21. Find E[X(X−1)].",
        "zh": "G_X(t)=(5+8t+8t²)/21。求 E[X(X−1)]。"
      },
      "options": [
        {
          "en": "0.7619",
          "zh": "0.7619"
        },
        {
          "en": "0.38095",
          "zh": "0.38095"
        },
        {
          "en": "0.84047",
          "zh": "0.84047"
        },
        {
          "en": "0.57143",
          "zh": "0.57143"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "G′(1)=(8+2·8)/21=1.1429; G″(1)=2·8/21=0.7619; Var=0.7619+1.1429−(1.1429)²≈0.59864.",
        "zh": "G′(1)=1.1429；G″(1)=0.7619；方差=G″(1)+G′(1)−[G′(1)]²=0.59864。"
      }
    },
    {
      "id": "c12-t02-q09",
      "question": {
        "en": "G_X(t)=(1+7t+5t²)/13. Find Var(X).",
        "zh": "G_X(t)=(1+7t+5t²)/13。求 Var(X)。"
      },
      "options": [
        {
          "en": "0.36686",
          "zh": "0.36686"
        },
        {
          "en": "0.27515",
          "zh": "0.27515"
        },
        {
          "en": "0.5758",
          "zh": "0.5758"
        },
        {
          "en": "0.18343",
          "zh": "0.18343"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "G′(1)=(7+2·5)/13=1.3077; G″(1)=2·5/13=0.76923; Var=0.76923+1.3077−(1.3077)²≈0.36686.",
        "zh": "G′(1)=1.3077；G″(1)=0.76923；方差=G″(1)+G′(1)−[G′(1)]²=0.36686。"
      }
    },
    {
      "id": "c12-t02-q10",
      "question": {
        "en": "G_X(t)=(5+6t+4t²)/15. Find E(X).",
        "zh": "G_X(t)=(5+6t+4t²)/15。求 E(X)。"
      },
      "options": [
        {
          "en": "0.93333",
          "zh": "0.93333"
        },
        {
          "en": "0.46666",
          "zh": "0.46666"
        },
        {
          "en": "0.7",
          "zh": "0.7"
        },
        {
          "en": "0.95533",
          "zh": "0.95533"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "G′(1)=(6+2·4)/15=0.93333; G″(1)=2·4/15=0.53333; Var=0.53333+0.93333−(0.93333)²≈0.59556.",
        "zh": "G′(1)=0.93333；G″(1)=0.53333；方差=G″(1)+G′(1)−[G′(1)]²=0.59556。"
      }
    },
    {
      "id": "c12-t02-q11",
      "question": {
        "en": "G_X(t)=(4+3t+3t²)/10. Find E[X(X−1)].",
        "zh": "G_X(t)=(4+3t+3t²)/10。求 E[X(X−1)]。"
      },
      "options": [
        {
          "en": "0.3",
          "zh": "0.3"
        },
        {
          "en": "0.6",
          "zh": "0.6"
        },
        {
          "en": "0.732",
          "zh": "0.732"
        },
        {
          "en": "0.45",
          "zh": "0.45"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "G′(1)=(3+2·3)/10=0.9; G″(1)=2·3/10=0.6; Var=0.6+0.9−(0.9)²≈0.69.",
        "zh": "G′(1)=0.9；G″(1)=0.6；方差=G″(1)+G′(1)−[G′(1)]²=0.69。"
      }
    },
    {
      "id": "c12-t02-q12",
      "question": {
        "en": "G_X(t)=(1+3t+3t²)/7. Find Var(X).",
        "zh": "G_X(t)=(1+3t+3t²)/7。求 Var(X)。"
      },
      "options": [
        {
          "en": "0.2449",
          "zh": "0.2449"
        },
        {
          "en": "0.4898",
          "zh": "0.4898"
        },
        {
          "en": "0.65817",
          "zh": "0.65817"
        },
        {
          "en": "0.36735",
          "zh": "0.36735"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "G′(1)=(3+2·3)/7=1.2857; G″(1)=2·3/7=0.85714; Var=0.85714+1.2857−(1.2857)²≈0.4898.",
        "zh": "G′(1)=1.2857；G″(1)=0.85714；方差=G″(1)+G′(1)−[G′(1)]²=0.4898。"
      }
    },
    {
      "id": "c12-t02-q13",
      "question": {
        "en": "G_X(t)=(6+6t+5t²)/17. Find E(X).",
        "zh": "G_X(t)=(6+6t+5t²)/17。求 E(X)。"
      },
      "options": [
        {
          "en": "0.94118",
          "zh": "0.94118"
        },
        {
          "en": "0.96059",
          "zh": "0.96059"
        },
        {
          "en": "0.70588",
          "zh": "0.70588"
        },
        {
          "en": "0.47059",
          "zh": "0.47059"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "G′(1)=(6+2·5)/17=0.94118; G″(1)=2·5/17=0.58824; Var=0.58824+0.94118−(0.94118)²≈0.6436.",
        "zh": "G′(1)=0.94118；G″(1)=0.58824；方差=G″(1)+G′(1)−[G′(1)]²=0.6436。"
      }
    },
    {
      "id": "c12-t02-q14",
      "question": {
        "en": "G_X(t)=(1+1t+7t²)/9. Find E[X(X−1)].",
        "zh": "G_X(t)=(1+1t+7t²)/9。求 E[X(X−1)]。"
      },
      "options": [
        {
          "en": "1.5556",
          "zh": "1.5556"
        },
        {
          "en": "1.9445",
          "zh": "1.9445"
        },
        {
          "en": "2.3334",
          "zh": "2.3334"
        },
        {
          "en": "1.1667",
          "zh": "1.1667"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "G′(1)=(1+2·7)/9=1.6667; G″(1)=2·7/9=1.5556; Var=1.5556+1.6667−(1.6667)²≈0.44444.",
        "zh": "G′(1)=1.6667；G″(1)=1.5556；方差=G″(1)+G′(1)−[G′(1)]²=0.44444。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Mean (E(X)) and variance (Var(X)) using the probability generating function",
        "zh": "1. 利用概率生成函数求期望与方差"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c12-t02-P1 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c12-t02-P1 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>G_X(t)=(5+7t+8t²)/20. Find E[X(X−1)].</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>G_X(t)=(5+7t+8t²)/20。求 E[X(X−1)]。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(E(X)=G\\prime(1),\\quad E[X(X-1)]=G\\prime\\prime(1),\\quad \\operatorname{Var}(X)=G\\prime\\prime(1)+G\\prime(1)-[G\\prime(1)]^2\\) [1]</p><p><b>(b)</b> G′(1)=(7+2·8)/20=1.15; G″(1)=2·8/20=0.8; Var=0.8+1.15−(1.15)²≈0.6275. <strong>0.8</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(E(X)=G\\prime(1),\\quad E[X(X-1)]=G\\prime\\prime(1),\\quad \\operatorname{Var}(X)=G\\prime\\prime(1)+G\\prime(1)-[G\\prime(1)]^2\\) [1]</p><p><b>(b)</b> G′(1)=1.15；G″(1)=0.8；方差=G″(1)+G′(1)−[G′(1)]²=0.6275。 <strong>0.8</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "2. Mean (E(X)) and variance (Var(X)) using the probability generating function",
        "zh": "2. 利用概率生成函数求期望与方差"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c12-t02-P2 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c12-t02-P2 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>G_X(t)=(3+3t+3t²)/9. Find Var(X).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>G_X(t)=(3+3t+3t²)/9。求 Var(X)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(E(X)=G\\prime(1),\\quad E[X(X-1)]=G\\prime\\prime(1),\\quad \\operatorname{Var}(X)=G\\prime\\prime(1)+G\\prime(1)-[G\\prime(1)]^2\\) [1]</p><p><b>(b)</b> G′(1)=(3+2·3)/9=1; G″(1)=2·3/9=0.66667; Var=0.66667+1−(1)²≈0.66667. <strong>0.66667</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(E(X)=G\\prime(1),\\quad E[X(X-1)]=G\\prime\\prime(1),\\quad \\operatorname{Var}(X)=G\\prime\\prime(1)+G\\prime(1)-[G\\prime(1)]^2\\) [1]</p><p><b>(b)</b> G′(1)=1；G″(1)=0.66667；方差=G″(1)+G′(1)−[G′(1)]²=0.66667。 <strong>0.66667</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "3. Mean (E(X)) and variance (Var(X)) using the probability generating function",
        "zh": "3. 利用概率生成函数求期望与方差"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c12-t02-P3 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c12-t02-P3 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>G_X(t)=(4+1t+4t²)/9. Find E(X).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>G_X(t)=(4+1t+4t²)/9。求 E(X)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(E(X)=G\\prime(1),\\quad E[X(X-1)]=G\\prime\\prime(1),\\quad \\operatorname{Var}(X)=G\\prime\\prime(1)+G\\prime(1)-[G\\prime(1)]^2\\) [1]</p><p><b>(b)</b> G′(1)=(1+2·4)/9=1; G″(1)=2·4/9=0.88889; Var=0.88889+1−(1)²≈0.88889. <strong>1</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(E(X)=G\\prime(1),\\quad E[X(X-1)]=G\\prime\\prime(1),\\quad \\operatorname{Var}(X)=G\\prime\\prime(1)+G\\prime(1)-[G\\prime(1)]^2\\) [1]</p><p><b>(b)</b> G′(1)=1；G″(1)=0.88889；方差=G″(1)+G′(1)−[G′(1)]²=0.88889。 <strong>1</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "4. Mean (E(X)) and variance (Var(X)) using the probability generating function",
        "zh": "4. 利用概率生成函数求期望与方差"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c12-t02-P4 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c12-t02-P4 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>G_X(t)=(1+7t+4t²)/12. Find E[X(X−1)].</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>G_X(t)=(1+7t+4t²)/12。求 E[X(X−1)]。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(E(X)=G\\prime(1),\\quad E[X(X-1)]=G\\prime\\prime(1),\\quad \\operatorname{Var}(X)=G\\prime\\prime(1)+G\\prime(1)-[G\\prime(1)]^2\\) [1]</p><p><b>(b)</b> G′(1)=(7+2·4)/12=1.25; G″(1)=2·4/12=0.66667; Var=0.66667+1.25−(1.25)²≈0.35417. <strong>0.66667</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(E(X)=G\\prime(1),\\quad E[X(X-1)]=G\\prime\\prime(1),\\quad \\operatorname{Var}(X)=G\\prime\\prime(1)+G\\prime(1)-[G\\prime(1)]^2\\) [1]</p><p><b>(b)</b> G′(1)=1.25；G″(1)=0.66667；方差=G″(1)+G′(1)−[G′(1)]²=0.35417。 <strong>0.66667</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "5. Mean (E(X)) and variance (Var(X)) using the probability generating function",
        "zh": "5. 利用概率生成函数求期望与方差"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c12-t02-P5 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c12-t02-P5 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>G_X(t)=(3+8t+1t²)/12. Find Var(X).</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>G_X(t)=(3+8t+1t²)/12。求 Var(X)。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(E(X)=G\\prime(1),\\quad E[X(X-1)]=G\\prime\\prime(1),\\quad \\operatorname{Var}(X)=G\\prime\\prime(1)+G\\prime(1)-[G\\prime(1)]^2\\) [1]</p><p><b>(b)</b> G′(1)=(8+2·1)/12=0.83333; G″(1)=2·1/12=0.16667; Var=0.16667+0.83333−(0.83333)²≈0.30556. <strong>0.30556</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(E(X)=G\\prime(1),\\quad E[X(X-1)]=G\\prime\\prime(1),\\quad \\operatorname{Var}(X)=G\\prime\\prime(1)+G\\prime(1)-[G\\prime(1)]^2\\) [1]</p><p><b>(b)</b> G′(1)=0.83333；G″(1)=0.16667；方差=G″(1)+G′(1)−[G′(1)]²=0.30556。 <strong>0.30556</strong> [3]</p>"
      }
    }
  ],
  "references": []
};
