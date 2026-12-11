window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c09-t02"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/7fc528a45001834831704798731/XvEu4KWtuDwA.mp4",
      "description": {
        "en": "Temporary video from S1 (c01-t03), NOT the current Further Statistics lesson. Replace the src in this topic.js.",
        "zh": "临时借用 S1（c01-t03）视频，并非本节 Further Statistics 教学内容。请替换本 topic.js 的 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Hypothesis tests concerning the difference in means · Explore 1",
        "zh": "关于均值差的假设检验 · 方法探究 1"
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
        "en": "Hypothesis tests concerning the difference in means · Explore 2",
        "zh": "关于均值差的假设检验 · 方法探究 2"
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
    "en": "<h2>Hypothesis tests concerning the difference in means</h2><h3>01 · Learning objectives</h3><p>Understand the definitions, select a valid method, calculate accurately, and interpret results in context.</p><h3>02 · Core concepts</h3><h4>9.2 Hypothesis tests concerning the difference in means</h4><p>For two independent normal populations with unknown but equal variances, pool the two sample variances. Under equal means the standardised difference follows a t distribution. If equal variances are not justified, the pooled method is not appropriate.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>9.2</b> \\(s_p^2=\\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2},\\quad t=\\frac{\\bar x_1-\\bar x_2}{s_p\\sqrt{1/n_1+1/n_2}},\\quad \\nu=n_1+n_2-2\\)</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(12,24,3), (n₂,x̄₂,s₂)=(10,20,5). For H₀: μ₁=μ₂, find t.</p><p>ν=20; sₚ²=[11·3²+9·5²]/20=16.2; SE=1.7234. t=4/1.7234≈2.321.</p><p><strong>Answer: 2.321</strong></p><h4>Example 2</h4><p>Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(10,18,3), (n₂,x̄₂,s₂)=(11,20,7). Find the two-sided p-value for equal means.</p><p>ν=19; sₚ²=[9·3²+10·7²]/19=30.053; SE=2.3953. t=-0.83498; p=0.41411.</p><p><strong>Answer: 0.41411</strong></p><h4>Example 3</h4><p>Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(7,17,4), (n₂,x̄₂,s₂)=(8,20,8). Find the pooled variance.</p><p>ν=13; sₚ²=[6·4²+7·8²]/13=41.846; SE=3.348.</p><p><strong>Answer: 41.846</strong></p><h3>05 · Common errors and exam advice</h3><ul><li>Do not pool standard deviations directly; pool variances.</li></ul><h3>06 · Check your understanding</h3><p>Complete the labs, then the mastery quiz; reattempt every wrong answer until mastery. Attempt the original exam-style practice without opening the solutions. Numerical options are rounded to 5 significant figures.</p><h3>07 · Further reading</h3><p>Refer to the textbook section listed at the top of this page. This is original supplementary material, not the textbook or official past papers.</p>",
    "zh": "<h2>关于均值差的假设检验</h2><h3>01 · 学习目标</h3><p>理解定义、选择适用方法、准确计算并结合情境解释结论。</p><h3>02 · 核心知识</h3><h4>9.2 关于均值差的假设检验</h4><p>两个独立正态总体的方差未知但相等时，合并样本方差；原假设均值相等时，标准化均值差服从 t 分布。若等方差假设不合理，不宜使用合并方差法。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>9.2</b> \\(s_p^2=\\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2},\\quad t=\\frac{\\bar x_1-\\bar x_2}{s_p\\sqrt{1/n_1+1/n_2}},\\quad \\nu=n_1+n_2-2\\)</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(12,24,3)，(n₂,x̄₂,s₂)=(10,20,5)。 H₀: μ₁=μ₂，求 t。</p><p>ν=20；sₚ²=[11·3²+9·5²]/20=16.2；标准误=1.7234。 t≈2.321。</p><p><strong>答案：2.321</strong></p><h4>例题 2</h4><p>独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(10,18,3)，(n₂,x̄₂,s₂)=(11,20,7)。 检验均值相等，求双侧 p 值。</p><p>ν=19；sₚ²=[9·3²+10·7²]/19=30.053；标准误=2.3953。 t=-0.83498；p=0.41411。</p><p><strong>答案：0.41411</strong></p><h4>例题 3</h4><p>独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(7,17,4)，(n₂,x̄₂,s₂)=(8,20,8)。 求合并方差。</p><p>ν=13；sₚ²=[6·4²+7·8²]/13=41.846；标准误=3.348。</p><p><strong>答案：41.846</strong></p><h3>05 · 常见错误与考试建议</h3><ul><li>不要直接合并标准差，应合并方差。</li></ul><h3>06 · 自我检查</h3><p>完成互动实验和错题循环，直至全部答对。独立完成原创考试风格练习后再看解析。数值选项按 5 位有效数字显示。</p><h3>07 · 延伸阅读</h3><p>参阅本页顶部对应的教材章节。本讲义为原创辅助材料，不是教材原文或官方真题。</p>"
  },
  "quiz": [
    {
      "id": "c09-t02-q01",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "The degrees of freedom are n₁+n₂.",
          "zh": "自由度为 n₁+n₂。"
        },
        {
          "en": "Pooled t requires equal sample sizes.",
          "zh": "合并 t 检验要求样本量相等。"
        },
        {
          "en": "Pool the two sample means to compute t.",
          "zh": "求 t 应合并两个样本均值。"
        },
        {
          "en": "Pooled t requires equal population variances.",
          "zh": "合并 t 检验要求总体方差相等。"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Pooled t requires equal population variances. For two independent normal populations with unknown but equal variances, pool the two sample variances. Under equal means the standardised difference follows a t distribution. If equal variances are not justified, the pooled method is not appropriate.",
        "zh": "合并 t 检验要求总体方差相等。两个独立正态总体的方差未知但相等时，合并样本方差；原假设均值相等时，标准化均值差服从 t 分布。若等方差假设不合理，不宜使用合并方差法。"
      }
    },
    {
      "id": "c09-t02-q02",
      "question": {
        "en": "Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(10,17,2), (n₂,x̄₂,s₂)=(17,20,7). For H₀: μ₁=μ₂, find t.",
        "zh": "独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(10,17,2)，(n₂,x̄₂,s₂)=(17,20,7)。 H₀: μ₁=μ₂，求 t。"
      },
      "options": [
        {
          "en": "-0.6572",
          "zh": "-0.6572"
        },
        {
          "en": "-0.9858",
          "zh": "-0.9858"
        },
        {
          "en": "-1.643",
          "zh": "-1.643"
        },
        {
          "en": "-1.3144",
          "zh": "-1.3144"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "ν=25; sₚ²=[9·2²+16·7²]/25=32.8; SE=2.2824. t=-3/2.2824≈-1.3144.",
        "zh": "ν=25；sₚ²=[9·2²+16·7²]/25=32.8；标准误=2.2824。 t≈-1.3144。"
      }
    },
    {
      "id": "c09-t02-q03",
      "question": {
        "en": "Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(18,24,6), (n₂,x̄₂,s₂)=(15,20,4). Find the two-sided p-value for equal means.",
        "zh": "独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(18,24,6)，(n₂,x̄₂,s₂)=(15,20,4)。 检验均值相等，求双侧 p 值。"
      },
      "options": [
        {
          "en": "0.017569",
          "zh": "0.017569"
        },
        {
          "en": "0.026353",
          "zh": "0.026353"
        },
        {
          "en": "0.35354",
          "zh": "0.35354"
        },
        {
          "en": "0.035137",
          "zh": "0.035137"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "ν=31; sₚ²=[17·6²+14·4²]/31=26.968; SE=1.8155. t=2.2032; p=0.035137.",
        "zh": "ν=31；sₚ²=[17·6²+14·4²]/31=26.968；标准误=1.8155。 t=2.2032；p=0.035137。"
      }
    },
    {
      "id": "c09-t02-q04",
      "question": {
        "en": "Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(20,18,7), (n₂,x̄₂,s₂)=(8,20,3). Find the pooled variance.",
        "zh": "独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(20,18,7)，(n₂,x̄₂,s₂)=(8,20,3)。 求合并方差。"
      },
      "options": [
        {
          "en": "57.347",
          "zh": "57.347"
        },
        {
          "en": "28.673",
          "zh": "28.673"
        },
        {
          "en": "47.789",
          "zh": "47.789"
        },
        {
          "en": "38.231",
          "zh": "38.231"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "ν=26; sₚ²=[19·7²+7·3²]/26=38.231; SE=2.5866.",
        "zh": "ν=26；sₚ²=[19·7²+7·3²]/26=38.231；标准误=2.5866。"
      }
    },
    {
      "id": "c09-t02-q05",
      "question": {
        "en": "Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(10,24,6), (n₂,x̄₂,s₂)=(14,20,5). For H₀: μ₁=μ₂, find t.",
        "zh": "独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(10,24,6)，(n₂,x̄₂,s₂)=(14,20,5)。 H₀: μ₁=μ₂，求 t。"
      },
      "options": [
        {
          "en": "2.6681",
          "zh": "2.6681"
        },
        {
          "en": "2.2234",
          "zh": "2.2234"
        },
        {
          "en": "1.7787",
          "zh": "1.7787"
        },
        {
          "en": "1.334",
          "zh": "1.334"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "ν=22; sₚ²=[9·6²+13·5²]/22=29.5; SE=2.2488. t=4/2.2488≈1.7787.",
        "zh": "ν=22；sₚ²=[9·6²+13·5²]/22=29.5；标准误=2.2488。 t≈1.7787。"
      }
    },
    {
      "id": "c09-t02-q06",
      "question": {
        "en": "Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(9,17,6), (n₂,x̄₂,s₂)=(12,20,2). Find the two-sided p-value for equal means.",
        "zh": "独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(9,17,6)，(n₂,x̄₂,s₂)=(12,20,2)。 检验均值相等，求双侧 p 值。"
      },
      "options": [
        {
          "en": "0.090067",
          "zh": "0.090067"
        },
        {
          "en": "0.060045",
          "zh": "0.060045"
        },
        {
          "en": "0.12009",
          "zh": "0.12009"
        },
        {
          "en": "0.41046",
          "zh": "0.41046"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "ν=19; sₚ²=[8·6²+11·2²]/19=17.474; SE=1.8433. t=-1.6275; p=0.12009.",
        "zh": "ν=19；sₚ²=[8·6²+11·2²]/19=17.474；标准误=1.8433。 t=-1.6275；p=0.12009。"
      }
    },
    {
      "id": "c09-t02-q07",
      "question": {
        "en": "Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(14,16,7), (n₂,x̄₂,s₂)=(14,20,6). Find the pooled variance.",
        "zh": "独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(14,16,7)，(n₂,x̄₂,s₂)=(14,20,6)。 求合并方差。"
      },
      "options": [
        {
          "en": "53.125",
          "zh": "53.125"
        },
        {
          "en": "42.5",
          "zh": "42.5"
        },
        {
          "en": "31.875",
          "zh": "31.875"
        },
        {
          "en": "63.75",
          "zh": "63.75"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "ν=26; sₚ²=[13·7²+13·6²]/26=42.5; SE=2.464.",
        "zh": "ν=26；sₚ²=[13·7²+13·6²]/26=42.5；标准误=2.464。"
      }
    },
    {
      "id": "c09-t02-q08",
      "question": {
        "en": "Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(16,24,7), (n₂,x̄₂,s₂)=(12,20,8). For H₀: μ₁=μ₂, find t.",
        "zh": "独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(16,24,7)，(n₂,x̄₂,s₂)=(12,20,8)。 H₀: μ₁=μ₂，求 t。"
      },
      "options": [
        {
          "en": "1.408",
          "zh": "1.408"
        },
        {
          "en": "1.056",
          "zh": "1.056"
        },
        {
          "en": "1.76",
          "zh": "1.76"
        },
        {
          "en": "2.112",
          "zh": "2.112"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "ν=26; sₚ²=[15·7²+11·8²]/26=55.346; SE=2.841. t=4/2.841≈1.408.",
        "zh": "ν=26；sₚ²=[15·7²+11·8²]/26=55.346；标准误=2.841。 t≈1.408。"
      }
    },
    {
      "id": "c09-t02-q09",
      "question": {
        "en": "Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(14,21,6), (n₂,x̄₂,s₂)=(13,20,6). Find the two-sided p-value for equal means.",
        "zh": "独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(14,21,6)，(n₂,x̄₂,s₂)=(13,20,6)。 检验均值相等，求双侧 p 值。"
      },
      "options": [
        {
          "en": "0.5017",
          "zh": "0.5017"
        },
        {
          "en": "0.77818",
          "zh": "0.77818"
        },
        {
          "en": "0.66893",
          "zh": "0.66893"
        },
        {
          "en": "0.33447",
          "zh": "0.33447"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "ν=25; sₚ²=[13·6²+12·6²]/25=36; SE=2.311. t=0.43272; p=0.66893.",
        "zh": "ν=25；sₚ²=[13·6²+12·6²]/25=36；标准误=2.311。 t=0.43272；p=0.66893。"
      }
    },
    {
      "id": "c09-t02-q10",
      "question": {
        "en": "Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(19,16,6), (n₂,x̄₂,s₂)=(14,20,4). Find the pooled variance.",
        "zh": "独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(19,16,6)，(n₂,x̄₂,s₂)=(14,20,4)。 求合并方差。"
      },
      "options": [
        {
          "en": "34.516",
          "zh": "34.516"
        },
        {
          "en": "41.419",
          "zh": "41.419"
        },
        {
          "en": "20.71",
          "zh": "20.71"
        },
        {
          "en": "27.613",
          "zh": "27.613"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "ν=31; sₚ²=[18·6²+13·4²]/31=27.613; SE=1.8509.",
        "zh": "ν=31；sₚ²=[18·6²+13·4²]/31=27.613；标准误=1.8509。"
      }
    },
    {
      "id": "c09-t02-q11",
      "question": {
        "en": "Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(7,22,5), (n₂,x̄₂,s₂)=(8,20,2). For H₀: μ₁=μ₂, find t.",
        "zh": "独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(7,22,5)，(n₂,x̄₂,s₂)=(8,20,2)。 H₀: μ₁=μ₂，求 t。"
      },
      "options": [
        {
          "en": "0.78323",
          "zh": "0.78323"
        },
        {
          "en": "1.5665",
          "zh": "1.5665"
        },
        {
          "en": "1.0443",
          "zh": "1.0443"
        },
        {
          "en": "1.3054",
          "zh": "1.3054"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "ν=13; sₚ²=[6·5²+7·2²]/13=13.692; SE=1.9151. t=2/1.9151≈1.0443.",
        "zh": "ν=13；sₚ²=[6·5²+7·2²]/13=13.692；标准误=1.9151。 t≈1.0443。"
      }
    },
    {
      "id": "c09-t02-q12",
      "question": {
        "en": "Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(8,24,3), (n₂,x̄₂,s₂)=(18,20,2). Find the two-sided p-value for equal means.",
        "zh": "独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(8,24,3)，(n₂,x̄₂,s₂)=(18,20,2)。 检验均值相等，求双侧 p 值。"
      },
      "options": [
        {
          "en": "0.00036701",
          "zh": "0.00036701"
        },
        {
          "en": "0.33033",
          "zh": "0.33033"
        },
        {
          "en": "0.00024468",
          "zh": "0.00024468"
        },
        {
          "en": "0.00048935",
          "zh": "0.00048935"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "ν=24; sₚ²=[7·3²+17·2²]/24=5.4583; SE=0.99274. t=4.0293; p=0.00048935.",
        "zh": "ν=24；sₚ²=[7·3²+17·2²]/24=5.4583；标准误=0.99274。 t=4.0293；p=0.00048935。"
      }
    },
    {
      "id": "c09-t02-q13",
      "question": {
        "en": "Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(15,16,2), (n₂,x̄₂,s₂)=(9,20,2). Find the pooled variance.",
        "zh": "独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(15,16,2)，(n₂,x̄₂,s₂)=(9,20,2)。 求合并方差。"
      },
      "options": [
        {
          "en": "4",
          "zh": "4"
        },
        {
          "en": "6",
          "zh": "6"
        },
        {
          "en": "3",
          "zh": "3"
        },
        {
          "en": "5",
          "zh": "5"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "ν=22; sₚ²=[14·2²+8·2²]/22=4; SE=0.84327.",
        "zh": "ν=22；sₚ²=[14·2²+8·2²]/22=4；标准误=0.84327。"
      }
    },
    {
      "id": "c09-t02-q14",
      "question": {
        "en": "Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(9,22,2), (n₂,x̄₂,s₂)=(11,20,8). For H₀: μ₁=μ₂, find t.",
        "zh": "独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(9,22,2)，(n₂,x̄₂,s₂)=(11,20,8)。 H₀: μ₁=μ₂，求 t。"
      },
      "options": [
        {
          "en": "0.36413",
          "zh": "0.36413"
        },
        {
          "en": "0.81793",
          "zh": "0.81793"
        },
        {
          "en": "0.54619",
          "zh": "0.54619"
        },
        {
          "en": "0.72826",
          "zh": "0.72826"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "ν=18; sₚ²=[8·2²+10·8²]/18=37.333; SE=2.7463. t=2/2.7463≈0.72826.",
        "zh": "ν=18；sₚ²=[8·2²+10·8²]/18=37.333；标准误=2.7463。 t≈0.72826。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Hypothesis tests concerning the difference in means",
        "zh": "1. 关于均值差的假设检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c09-t02-P1 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c09-t02-P1 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(18,25,6), (n₂,x̄₂,s₂)=(15,20,4). For H₀: μ₁=μ₂, find t.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(18,25,6)，(n₂,x̄₂,s₂)=(15,20,4)。 H₀: μ₁=μ₂，求 t。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(s_p^2=\\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2},\\quad t=\\frac{\\bar x_1-\\bar x_2}{s_p\\sqrt{1/n_1+1/n_2}},\\quad \\nu=n_1+n_2-2\\) [1]</p><p><b>(b)</b> ν=31; sₚ²=[17·6²+14·4²]/31=26.968; SE=1.8155. t=5/1.8155≈2.7541. <strong>2.7541</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(s_p^2=\\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2},\\quad t=\\frac{\\bar x_1-\\bar x_2}{s_p\\sqrt{1/n_1+1/n_2}},\\quad \\nu=n_1+n_2-2\\) [1]</p><p><b>(b)</b> ν=31；sₚ²=[17·6²+14·4²]/31=26.968；标准误=1.8155。 t≈2.7541。 <strong>2.7541</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "2. Hypothesis tests concerning the difference in means",
        "zh": "2. 关于均值差的假设检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c09-t02-P2 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c09-t02-P2 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(13,18,7), (n₂,x̄₂,s₂)=(9,20,4). Find the two-sided p-value for equal means.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(13,18,7)，(n₂,x̄₂,s₂)=(9,20,4)。 检验均值相等，求双侧 p 值。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(s_p^2=\\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2},\\quad t=\\frac{\\bar x_1-\\bar x_2}{s_p\\sqrt{1/n_1+1/n_2}},\\quad \\nu=n_1+n_2-2\\) [1]</p><p><b>(b)</b> ν=20; sₚ²=[12·7²+8·4²]/20=35.8; SE=2.5945. t=-0.77085; p=0.44981. <strong>0.44981</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(s_p^2=\\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2},\\quad t=\\frac{\\bar x_1-\\bar x_2}{s_p\\sqrt{1/n_1+1/n_2}},\\quad \\nu=n_1+n_2-2\\) [1]</p><p><b>(b)</b> ν=20；sₚ²=[12·7²+8·4²]/20=35.8；标准误=2.5945。 t=-0.77085；p=0.44981。 <strong>0.44981</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "3. Hypothesis tests concerning the difference in means",
        "zh": "3. 关于均值差的假设检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c09-t02-P3 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c09-t02-P3 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(15,18,5), (n₂,x̄₂,s₂)=(15,20,5). Find the pooled variance.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(15,18,5)，(n₂,x̄₂,s₂)=(15,20,5)。 求合并方差。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(s_p^2=\\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2},\\quad t=\\frac{\\bar x_1-\\bar x_2}{s_p\\sqrt{1/n_1+1/n_2}},\\quad \\nu=n_1+n_2-2\\) [1]</p><p><b>(b)</b> ν=28; sₚ²=[14·5²+14·5²]/28=25; SE=1.8257. <strong>25</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(s_p^2=\\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2},\\quad t=\\frac{\\bar x_1-\\bar x_2}{s_p\\sqrt{1/n_1+1/n_2}},\\quad \\nu=n_1+n_2-2\\) [1]</p><p><b>(b)</b> ν=28；sₚ²=[14·5²+14·5²]/28=25；标准误=1.8257。 <strong>25</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "4. Hypothesis tests concerning the difference in means",
        "zh": "4. 关于均值差的假设检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c09-t02-P4 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c09-t02-P4 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(18,23,7), (n₂,x̄₂,s₂)=(16,20,2). For H₀: μ₁=μ₂, find t.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(18,23,7)，(n₂,x̄₂,s₂)=(16,20,2)。 H₀: μ₁=μ₂，求 t。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(s_p^2=\\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2},\\quad t=\\frac{\\bar x_1-\\bar x_2}{s_p\\sqrt{1/n_1+1/n_2}},\\quad \\nu=n_1+n_2-2\\) [1]</p><p><b>(b)</b> ν=32; sₚ²=[17·7²+15·2²]/32=27.906; SE=1.8151. t=3/1.8151≈1.6528. <strong>1.6528</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(s_p^2=\\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2},\\quad t=\\frac{\\bar x_1-\\bar x_2}{s_p\\sqrt{1/n_1+1/n_2}},\\quad \\nu=n_1+n_2-2\\) [1]</p><p><b>(b)</b> ν=32；sₚ²=[17·7²+15·2²]/32=27.906；标准误=1.8151。 t≈1.6528。 <strong>1.6528</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "5. Hypothesis tests concerning the difference in means",
        "zh": "5. 关于均值差的假设检验"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c09-t02-P5 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c09-t02-P5 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(16,25,6), (n₂,x̄₂,s₂)=(13,20,8). Find the two-sided p-value for equal means.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(16,25,6)，(n₂,x̄₂,s₂)=(13,20,8)。 检验均值相等，求双侧 p 值。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\(s_p^2=\\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2},\\quad t=\\frac{\\bar x_1-\\bar x_2}{s_p\\sqrt{1/n_1+1/n_2}},\\quad \\nu=n_1+n_2-2\\) [1]</p><p><b>(b)</b> ν=27; sₚ²=[15·6²+12·8²]/27=48.444; SE=2.5989. t=1.9239; p=0.06497. <strong>0.06497</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\(s_p^2=\\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2},\\quad t=\\frac{\\bar x_1-\\bar x_2}{s_p\\sqrt{1/n_1+1/n_2}},\\quad \\nu=n_1+n_2-2\\) [1]</p><p><b>(b)</b> ν=27；sₚ²=[15·6²+12·8²]/27=48.444；标准误=2.5989。 t=1.9239；p=0.06497。 <strong>0.06497</strong> [3]</p>"
      }
    }
  ],
  "references": []
};
