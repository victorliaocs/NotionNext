window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c09-t05"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/301150ca5001834830673799930/B0Xj12SmstcA.mp4",
      "description": {
        "en": "Temporary video from S1 (c01-t01), NOT the current Further Statistics lesson. Replace the src in this topic.js.",
        "zh": "临时借用 S1（c01-t01）视频，并非本节 Further Statistics 教学内容。请替换本 topic.js 的 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Confidence intervals for the difference in means · Explore 1",
        "zh": "均值差的置信区间 · 方法探究 1"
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
        "en": "Confidence intervals for the difference in means · Explore 2",
        "zh": "均值差的置信区间 · 方法探究 2"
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
    "en": "<h2>Confidence intervals for the difference in means</h2><h3>01 · Learning objectives</h3><p>Understand the definitions, select a valid method, calculate accurately, and interpret results in context.</p><h3>02 · Core concepts</h3><h4>9.5 Confidence intervals for the difference in means</h4><p>For independent normal samples with equal unknown variances, construct the pooled t interval for the difference of population means. For paired data use a one-sample interval for the differences instead.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>9.5</b> \\((\\bar x_1-\\bar x_2)\\pm t_{1-\\alpha/2,\\nu}s_p\\sqrt{1/n_1+1/n_2}\\)</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(8,17,3), (n₂,x̄₂,s₂)=(12,20,7). Find the lower endpoint of the 98% CI for μ₁−μ₂.</p><p>ν=18; sₚ²=[7·3²+11·7²]/18=33.444; SE=2.6396. t*=2.5524; CI=-3±6.7373=(-9.7373, 3.7373).</p><p><strong>Answer: -9.7373</strong></p><h4>Example 2</h4><p>Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(9,21,6), (n₂,x̄₂,s₂)=(11,20,5). Find the upper endpoint of the 90% CI for μ₁−μ₂.</p><p>ν=18; sₚ²=[8·6²+10·5²]/18=29.889; SE=2.4573. t*=1.7341; CI=1±4.2611=(-3.2611, 5.2611).</p><p><strong>Answer: 5.2611</strong></p><h4>Example 3</h4><p>Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(11,16,4), (n₂,x̄₂,s₂)=(14,20,7). Find the half-width of the 95% CI for μ₁−μ₂.</p><p>ν=23; sₚ²=[10·4²+13·7²]/23=34.652; SE=2.3718. t*=2.0687; CI=-4±4.9064=(-8.9064, 0.90641).</p><p><strong>Answer: 4.9064</strong></p><h3>05 · Common errors and exam advice</h3><ul><li>A confidence interval containing zero does not prove equality.</li></ul><h3>06 · Check your understanding</h3><p>Complete the labs, then the mastery quiz; reattempt every wrong answer until mastery. Attempt the original exam-style practice without opening the solutions. Numerical options are rounded to 5 significant figures.</p><h3>07 · Further reading</h3><p>Refer to the textbook section listed at the top of this page. This is original supplementary material, not the textbook or official past papers.</p>",
    "zh": "<h2>均值差的置信区间</h2><h3>01 · 学习目标</h3><p>理解定义、选择适用方法、准确计算并结合情境解释结论。</p><h3>02 · 核心知识</h3><h4>9.5 均值差的置信区间</h4><p>独立正态样本、总体方差未知但相等时，用合并 t 区间估计总体均值差；若为配对数据，应改用差值的单样本区间。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;margin:8px 0;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\"><b>9.5</b> \\((\\bar x_1-\\bar x_2)\\pm t_{1-\\alpha/2,\\nu}s_p\\sqrt{1/n_1+1/n_2}\\)</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(8,17,3)，(n₂,x̄₂,s₂)=(12,20,7)。 求 μ₁−μ₂ 的 98% 置信区间下限。</p><p>ν=18；sₚ²=[7·3²+11·7²]/18=33.444；标准误=2.6396。 t*=2.5524；区间=-3±6.7373=(-9.7373, 3.7373)。</p><p><strong>答案：-9.7373</strong></p><h4>例题 2</h4><p>独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(9,21,6)，(n₂,x̄₂,s₂)=(11,20,5)。 求 μ₁−μ₂ 的 90% 置信区间上限。</p><p>ν=18；sₚ²=[8·6²+10·5²]/18=29.889；标准误=2.4573。 t*=1.7341；区间=1±4.2611=(-3.2611, 5.2611)。</p><p><strong>答案：5.2611</strong></p><h4>例题 3</h4><p>独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(11,16,4)，(n₂,x̄₂,s₂)=(14,20,7)。 求 μ₁−μ₂ 的 95% 置信区间半宽。</p><p>ν=23；sₚ²=[10·4²+13·7²]/23=34.652；标准误=2.3718。 t*=2.0687；区间=-4±4.9064=(-8.9064, 0.90641)。</p><p><strong>答案：4.9064</strong></p><h3>05 · 常见错误与考试建议</h3><ul><li>置信区间包含零并不能证明均值相等。</li></ul><h3>06 · 自我检查</h3><p>完成互动实验和错题循环，直至全部答对。独立完成原创考试风格练习后再看解析。数值选项按 5 位有效数字显示。</p><h3>07 · 延伸阅读</h3><p>参阅本页顶部对应的教材章节。本讲义为原创辅助材料，不是教材原文或官方真题。</p>"
  },
  "quiz": [
    {
      "id": "c09-t05-q01",
      "question": {
        "en": "Which statement is correct?",
        "zh": "以下哪项陈述正确？"
      },
      "options": [
        {
          "en": "The CI centre is always zero.",
          "zh": "区间中心总为零。"
        },
        {
          "en": "The interval estimates individual observations.",
          "zh": "区间估计单个观测值。"
        },
        {
          "en": "Containing zero proves equal means.",
          "zh": "包含零证明均值相等。"
        },
        {
          "en": "A two-sided 95% CI excluding zero rejects equal means at 5% using the matching test.",
          "zh": "匹配检验条件下，95% 双侧区间不含零可在 5% 水平拒绝均值相等。"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "A two-sided 95% CI excluding zero rejects equal means at 5% using the matching test. For independent normal samples with equal unknown variances, construct the pooled t interval for the difference of population means. For paired data use a one-sample interval for the differences instead.",
        "zh": "匹配检验条件下，95% 双侧区间不含零可在 5% 水平拒绝均值相等。独立正态样本、总体方差未知但相等时，用合并 t 区间估计总体均值差；若为配对数据，应改用差值的单样本区间。"
      }
    },
    {
      "id": "c09-t05-q02",
      "question": {
        "en": "Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(19,17,4), (n₂,x̄₂,s₂)=(18,20,4). Find the lower endpoint of the 90% CI for μ₁−μ₂.",
        "zh": "独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(19,17,4)，(n₂,x̄₂,s₂)=(18,20,4)。 求 μ₁−μ₂ 的 90% 置信区间下限。"
      },
      "options": [
        {
          "en": "-2.6115",
          "zh": "-2.6115"
        },
        {
          "en": "-5.2229",
          "zh": "-5.2229"
        },
        {
          "en": "-3.9172",
          "zh": "-3.9172"
        },
        {
          "en": "-6.5286",
          "zh": "-6.5286"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "ν=35; sₚ²=[18·4²+17·4²]/35=16; SE=1.3157. t*=1.6896; CI=-3±2.2229=(-5.2229, -0.77708).",
        "zh": "ν=35；sₚ²=[18·4²+17·4²]/35=16；标准误=1.3157。 t*=1.6896；区间=-3±2.2229=(-5.2229, -0.77708)。"
      }
    },
    {
      "id": "c09-t05-q03",
      "question": {
        "en": "Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(15,22,6), (n₂,x̄₂,s₂)=(9,20,2). Find the upper endpoint of the 95% CI for μ₁−μ₂.",
        "zh": "独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(15,22,6)，(n₂,x̄₂,s₂)=(9,20,2)。 求 μ₁−μ₂ 的 95% 置信区间上限。"
      },
      "options": [
        {
          "en": "7.8951",
          "zh": "7.8951"
        },
        {
          "en": "9.4741",
          "zh": "9.4741"
        },
        {
          "en": "6.3161",
          "zh": "6.3161"
        },
        {
          "en": "4.7371",
          "zh": "4.7371"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "ν=22; sₚ²=[14·6²+8·2²]/22=24.364; SE=2.0812. t*=2.0739; CI=2±4.3161=(-2.3161, 6.3161).",
        "zh": "ν=22；sₚ²=[14·6²+8·2²]/22=24.364；标准误=2.0812。 t*=2.0739；区间=2±4.3161=(-2.3161, 6.3161)。"
      }
    },
    {
      "id": "c09-t05-q04",
      "question": {
        "en": "Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(18,25,6), (n₂,x̄₂,s₂)=(17,20,6). Find the half-width of the 98% CI for μ₁−μ₂.",
        "zh": "独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(18,25,6)，(n₂,x̄₂,s₂)=(17,20,6)。 求 μ₁−μ₂ 的 98% 置信区间半宽。"
      },
      "options": [
        {
          "en": "3.7208",
          "zh": "3.7208"
        },
        {
          "en": "6.2012",
          "zh": "6.2012"
        },
        {
          "en": "4.961",
          "zh": "4.961"
        },
        {
          "en": "7.4415",
          "zh": "7.4415"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "ν=33; sₚ²=[17·6²+16·6²]/33=36; SE=2.0292. t*=2.4448; CI=5±4.961=(0.039027, 9.961).",
        "zh": "ν=33；sₚ²=[17·6²+16·6²]/33=36；标准误=2.0292。 t*=2.4448；区间=5±4.961=(0.039027, 9.961)。"
      }
    },
    {
      "id": "c09-t05-q05",
      "question": {
        "en": "Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(13,17,6), (n₂,x̄₂,s₂)=(18,20,5). Find the lower endpoint of the 90% CI for μ₁−μ₂.",
        "zh": "独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(13,17,6)，(n₂,x̄₂,s₂)=(18,20,5)。 求 μ₁−μ₂ 的 90% 置信区间下限。"
      },
      "options": [
        {
          "en": "-7.9524",
          "zh": "-7.9524"
        },
        {
          "en": "-4.7714",
          "zh": "-4.7714"
        },
        {
          "en": "-6.3619",
          "zh": "-6.3619"
        },
        {
          "en": "-3.181",
          "zh": "-3.181"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "ν=29; sₚ²=[12·6²+17·5²]/29=29.552; SE=1.9786. t*=1.6991; CI=-3±3.3619=(-6.3619, 0.36194).",
        "zh": "ν=29；sₚ²=[12·6²+17·5²]/29=29.552；标准误=1.9786。 t*=1.6991；区间=-3±3.3619=(-6.3619, 0.36194)。"
      }
    },
    {
      "id": "c09-t05-q06",
      "question": {
        "en": "Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(8,22,5), (n₂,x̄₂,s₂)=(8,20,8). Find the upper endpoint of the 98% CI for μ₁−μ₂.",
        "zh": "独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(8,22,5)，(n₂,x̄₂,s₂)=(8,20,8)。 求 μ₁−μ₂ 的 98% 置信区间上限。"
      },
      "options": [
        {
          "en": "8.0655",
          "zh": "8.0655"
        },
        {
          "en": "10.754",
          "zh": "10.754"
        },
        {
          "en": "13.442",
          "zh": "13.442"
        },
        {
          "en": "16.131",
          "zh": "16.131"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "ν=14; sₚ²=[7·5²+7·8²]/14=44.5; SE=3.3354. t*=2.6245; CI=2±8.7538=(-6.7538, 10.754).",
        "zh": "ν=14；sₚ²=[7·5²+7·8²]/14=44.5；标准误=3.3354。 t*=2.6245；区间=2±8.7538=(-6.7538, 10.754)。"
      }
    },
    {
      "id": "c09-t05-q07",
      "question": {
        "en": "Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(11,18,8), (n₂,x̄₂,s₂)=(8,20,5). Find the half-width of the 98% CI for μ₁−μ₂.",
        "zh": "独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(11,18,8)，(n₂,x̄₂,s₂)=(8,20,5)。 求 μ₁−μ₂ 的 98% 置信区间半宽。"
      },
      "options": [
        {
          "en": "8.2586",
          "zh": "8.2586"
        },
        {
          "en": "12.388",
          "zh": "12.388"
        },
        {
          "en": "10.323",
          "zh": "10.323"
        },
        {
          "en": "6.1939",
          "zh": "6.1939"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "ν=17; sₚ²=[10·8²+7·5²]/17=47.941; SE=3.2173. t*=2.5669; CI=-2±8.2586=(-10.259, 6.2586).",
        "zh": "ν=17；sₚ²=[10·8²+7·5²]/17=47.941；标准误=3.2173。 t*=2.5669；区间=-2±8.2586=(-10.259, 6.2586)。"
      }
    },
    {
      "id": "c09-t05-q08",
      "question": {
        "en": "Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(19,22,2), (n₂,x̄₂,s₂)=(12,20,3). Find the lower endpoint of the 90% CI for μ₁−μ₂.",
        "zh": "独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(19,22,2)，(n₂,x̄₂,s₂)=(12,20,3)。 求 μ₁−μ₂ 的 90% 置信区间下限。"
      },
      "options": [
        {
          "en": "0.47862",
          "zh": "0.47862"
        },
        {
          "en": "0.65068",
          "zh": "0.65068"
        },
        {
          "en": "0.35896",
          "zh": "0.35896"
        },
        {
          "en": "0.23931",
          "zh": "0.23931"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "ν=29; sₚ²=[18·2²+11·3²]/29=5.8966; SE=0.89539. t*=1.6991; CI=2±1.5214=(0.47862, 3.5214).",
        "zh": "ν=29；sₚ²=[18·2²+11·3²]/29=5.8966；标准误=0.89539。 t*=1.6991；区间=2±1.5214=(0.47862, 3.5214)。"
      }
    },
    {
      "id": "c09-t05-q09",
      "question": {
        "en": "Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(8,23,7), (n₂,x̄₂,s₂)=(16,20,8). Find the upper endpoint of the 95% CI for μ₁−μ₂.",
        "zh": "独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(8,23,7)，(n₂,x̄₂,s₂)=(16,20,8)。 求 μ₁−μ₂ 的 95% 置信区间上限。"
      },
      "options": [
        {
          "en": "12.389",
          "zh": "12.389"
        },
        {
          "en": "9.911",
          "zh": "9.911"
        },
        {
          "en": "7.4332",
          "zh": "7.4332"
        },
        {
          "en": "14.866",
          "zh": "14.866"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "ν=22; sₚ²=[7·7²+15·8²]/22=59.227; SE=3.3324. t*=2.0739; CI=3±6.911=(-3.911, 9.911).",
        "zh": "ν=22；sₚ²=[7·7²+15·8²]/22=59.227；标准误=3.3324。 t*=2.0739；区间=3±6.911=(-3.911, 9.911)。"
      }
    },
    {
      "id": "c09-t05-q10",
      "question": {
        "en": "Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(19,24,4), (n₂,x̄₂,s₂)=(17,20,2). Find the half-width of the 95% CI for μ₁−μ₂.",
        "zh": "独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(19,24,4)，(n₂,x̄₂,s₂)=(17,20,2)。 求 μ₁−μ₂ 的 95% 置信区间半宽。"
      },
      "options": [
        {
          "en": "1.6372",
          "zh": "1.6372"
        },
        {
          "en": "3.2745",
          "zh": "3.2745"
        },
        {
          "en": "2.183",
          "zh": "2.183"
        },
        {
          "en": "2.7287",
          "zh": "2.7287"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "ν=34; sₚ²=[18·4²+16·2²]/34=10.353; SE=1.0742. t*=2.0322; CI=4±2.183=(1.817, 6.183).",
        "zh": "ν=34；sₚ²=[18·4²+16·2²]/34=10.353；标准误=1.0742。 t*=2.0322；区间=4±2.183=(1.817, 6.183)。"
      }
    },
    {
      "id": "c09-t05-q11",
      "question": {
        "en": "Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(20,24,8), (n₂,x̄₂,s₂)=(16,20,8). Find the lower endpoint of the 90% CI for μ₁−μ₂.",
        "zh": "独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(20,24,8)，(n₂,x̄₂,s₂)=(16,20,8)。 求 μ₁−μ₂ 的 90% 置信区间下限。"
      },
      "options": [
        {
          "en": "-0.53723",
          "zh": "-0.53723"
        },
        {
          "en": "-0.40292",
          "zh": "-0.40292"
        },
        {
          "en": "-0.67154",
          "zh": "-0.67154"
        },
        {
          "en": "-0.26861",
          "zh": "-0.26861"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "ν=34; sₚ²=[19·8²+15·8²]/34=64; SE=2.6833. t*=1.6909; CI=4±4.5372=(-0.53723, 8.5372).",
        "zh": "ν=34；sₚ²=[19·8²+15·8²]/34=64；标准误=2.6833。 t*=1.6909；区间=4±4.5372=(-0.53723, 8.5372)。"
      }
    },
    {
      "id": "c09-t05-q12",
      "question": {
        "en": "Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(14,22,8), (n₂,x̄₂,s₂)=(16,20,6). Find the upper endpoint of the 98% CI for μ₁−μ₂.",
        "zh": "独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(14,22,8)，(n₂,x̄₂,s₂)=(16,20,6)。 求 μ₁−μ₂ 的 98% 置信区间上限。"
      },
      "options": [
        {
          "en": "8.3202",
          "zh": "8.3202"
        },
        {
          "en": "10.4",
          "zh": "10.4"
        },
        {
          "en": "6.2401",
          "zh": "6.2401"
        },
        {
          "en": "12.48",
          "zh": "12.48"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "ν=28; sₚ²=[13·8²+15·6²]/28=49; SE=2.5617. t*=2.4671; CI=2±6.3202=(-4.3202, 8.3202).",
        "zh": "ν=28；sₚ²=[13·8²+15·6²]/28=49；标准误=2.5617。 t*=2.4671；区间=2±6.3202=(-4.3202, 8.3202)。"
      }
    },
    {
      "id": "c09-t05-q13",
      "question": {
        "en": "Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(16,24,4), (n₂,x̄₂,s₂)=(8,20,2). Find the half-width of the 95% CI for μ₁−μ₂.",
        "zh": "独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(16,24,4)，(n₂,x̄₂,s₂)=(8,20,2)。 求 μ₁−μ₂ 的 95% 置信区间半宽。"
      },
      "options": [
        {
          "en": "3.1343",
          "zh": "3.1343"
        },
        {
          "en": "3.9179",
          "zh": "3.9179"
        },
        {
          "en": "4.7015",
          "zh": "4.7015"
        },
        {
          "en": "2.3507",
          "zh": "2.3507"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "ν=22; sₚ²=[15·4²+7·2²]/22=12.182; SE=1.5113. t*=2.0739; CI=4±3.1343=(0.86571, 7.1343).",
        "zh": "ν=22；sₚ²=[15·4²+7·2²]/22=12.182；标准误=1.5113。 t*=2.0739；区间=4±3.1343=(0.86571, 7.1343)。"
      }
    },
    {
      "id": "c09-t05-q14",
      "question": {
        "en": "Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(11,21,8), (n₂,x̄₂,s₂)=(10,20,4). Find the lower endpoint of the 90% CI for μ₁−μ₂.",
        "zh": "独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(11,21,8)，(n₂,x̄₂,s₂)=(10,20,4)。 求 μ₁−μ₂ 的 90% 置信区间下限。"
      },
      "options": [
        {
          "en": "-3.8531",
          "zh": "-3.8531"
        },
        {
          "en": "-1.9265",
          "zh": "-1.9265"
        },
        {
          "en": "-2.8898",
          "zh": "-2.8898"
        },
        {
          "en": "-4.8164",
          "zh": "-4.8164"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "ν=19; sₚ²=[10·8²+9·4²]/19=41.263; SE=2.8067. t*=1.7291; CI=1±4.8531=(-3.8531, 5.8531).",
        "zh": "ν=19；sₚ²=[10·8²+9·4²]/19=41.263；标准误=2.8067。 t*=1.7291；区间=1±4.8531=(-3.8531, 5.8531)。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Confidence intervals for the difference in means",
        "zh": "1. 均值差的置信区间"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c09-t05-P1 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c09-t05-P1 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(19,17,8), (n₂,x̄₂,s₂)=(16,20,3). Find the lower endpoint of the 90% CI for μ₁−μ₂.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(19,17,8)，(n₂,x̄₂,s₂)=(16,20,3)。 求 μ₁−μ₂ 的 90% 置信区间下限。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\((\\bar x_1-\\bar x_2)\\pm t_{1-\\alpha/2,\\nu}s_p\\sqrt{1/n_1+1/n_2}\\) [1]</p><p><b>(b)</b> ν=33; sₚ²=[18·8²+15·3²]/33=39; SE=2.119. t*=1.6924; CI=-3±3.5861=(-6.5861, 0.5861). <strong>-6.5861</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\((\\bar x_1-\\bar x_2)\\pm t_{1-\\alpha/2,\\nu}s_p\\sqrt{1/n_1+1/n_2}\\) [1]</p><p><b>(b)</b> ν=33；sₚ²=[18·8²+15·3²]/33=39；标准误=2.119。 t*=1.6924；区间=-3±3.5861=(-6.5861, 0.5861)。 <strong>-6.5861</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "2. Confidence intervals for the difference in means",
        "zh": "2. 均值差的置信区间"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c09-t05-P2 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c09-t05-P2 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(10,25,3), (n₂,x̄₂,s₂)=(7,20,8). Find the upper endpoint of the 95% CI for μ₁−μ₂.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(10,25,3)，(n₂,x̄₂,s₂)=(7,20,8)。 求 μ₁−μ₂ 的 95% 置信区间上限。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\((\\bar x_1-\\bar x_2)\\pm t_{1-\\alpha/2,\\nu}s_p\\sqrt{1/n_1+1/n_2}\\) [1]</p><p><b>(b)</b> ν=15; sₚ²=[9·3²+6·8²]/15=31; SE=2.7438. t*=2.1314; CI=5±5.8483=(-0.84832, 10.848). <strong>10.848</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\((\\bar x_1-\\bar x_2)\\pm t_{1-\\alpha/2,\\nu}s_p\\sqrt{1/n_1+1/n_2}\\) [1]</p><p><b>(b)</b> ν=15；sₚ²=[9·3²+6·8²]/15=31；标准误=2.7438。 t*=2.1314；区间=5±5.8483=(-0.84832, 10.848)。 <strong>10.848</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "3. Confidence intervals for the difference in means",
        "zh": "3. 均值差的置信区间"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c09-t05-P3 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c09-t05-P3 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(11,18,8), (n₂,x̄₂,s₂)=(9,20,6). Find the half-width of the 95% CI for μ₁−μ₂.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(11,18,8)，(n₂,x̄₂,s₂)=(9,20,6)。 求 μ₁−μ₂ 的 95% 置信区间半宽。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\((\\bar x_1-\\bar x_2)\\pm t_{1-\\alpha/2,\\nu}s_p\\sqrt{1/n_1+1/n_2}\\) [1]</p><p><b>(b)</b> ν=18; sₚ²=[10·8²+8·6²]/18=51.556; SE=3.2273. t*=2.1009; CI=-2±6.7802=(-8.7802, 4.7802). <strong>6.7802</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\((\\bar x_1-\\bar x_2)\\pm t_{1-\\alpha/2,\\nu}s_p\\sqrt{1/n_1+1/n_2}\\) [1]</p><p><b>(b)</b> ν=18；sₚ²=[10·8²+8·6²]/18=51.556；标准误=3.2273。 t*=2.1009；区间=-2±6.7802=(-8.7802, 4.7802)。 <strong>6.7802</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "4. Confidence intervals for the difference in means",
        "zh": "4. 均值差的置信区间"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c09-t05-P4 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c09-t05-P4 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(10,24,5), (n₂,x̄₂,s₂)=(10,20,6). Find the lower endpoint of the 98% CI for μ₁−μ₂.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(10,24,5)，(n₂,x̄₂,s₂)=(10,20,6)。 求 μ₁−μ₂ 的 98% 置信区间下限。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\((\\bar x_1-\\bar x_2)\\pm t_{1-\\alpha/2,\\nu}s_p\\sqrt{1/n_1+1/n_2}\\) [1]</p><p><b>(b)</b> ν=18; sₚ²=[9·5²+9·6²]/18=30.5; SE=2.4698. t*=2.5524; CI=4±6.3039=(-2.3039, 10.304). <strong>-2.3039</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\((\\bar x_1-\\bar x_2)\\pm t_{1-\\alpha/2,\\nu}s_p\\sqrt{1/n_1+1/n_2}\\) [1]</p><p><b>(b)</b> ν=18；sₚ²=[9·5²+9·6²]/18=30.5；标准误=2.4698。 t*=2.5524；区间=4±6.3039=(-2.3039, 10.304)。 <strong>-2.3039</strong> [3]</p>"
      }
    },
    {
      "title": {
        "en": "5. Confidence intervals for the difference in means",
        "zh": "5. 均值差的置信区间"
      },
      "source": {
        "en": "Math1234567 original exam-style practice · c09-t05-P5 · not an official past paper",
        "zh": "Math1234567 原创考试风格练习 · c09-t05-P5 · 非官方真题"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Independent normal samples, equal unknown variances: (n₁,x̄₁,s₁)=(18,24,5), (n₂,x̄₂,s₂)=(11,20,4). Find the upper endpoint of the 90% CI for μ₁−μ₂.</p><p><b>(a)</b> State the relevant formula or method. [1]</p><p><b>(b)</b> Give the answer, showing the calculation or reasoning. [3]</p>",
        "zh": "<p>独立正态样本，总体方差未知但相等：(n₁,x̄₁,s₁)=(18,24,5)，(n₂,x̄₂,s₂)=(11,20,4)。 求 μ₁−μ₂ 的 90% 置信区间上限。</p><p><b>(a)</b> 写出相关公式或方法。[1]</p><p><b>(b)</b> 给出答案，展示计算或推理过程。[3]</p>"
      },
      "solutionHtml": {
        "en": "<p><b>(a)</b> \\((\\bar x_1-\\bar x_2)\\pm t_{1-\\alpha/2,\\nu}s_p\\sqrt{1/n_1+1/n_2}\\) [1]</p><p><b>(b)</b> ν=27; sₚ²=[17·5²+10·4²]/27=21.667; SE=1.7814. t*=1.7033; CI=4±3.0342=(0.96575, 7.0342). <strong>7.0342</strong> [3]</p>",
        "zh": "<p><b>(a)</b> \\((\\bar x_1-\\bar x_2)\\pm t_{1-\\alpha/2,\\nu}s_p\\sqrt{1/n_1+1/n_2}\\) [1]</p><p><b>(b)</b> ν=27；sₚ²=[17·5²+10·4²]/27=21.667；标准误=1.7814。 t*=1.7033；区间=4±3.0342=(0.96575, 7.0342)。 <strong>7.0342</strong> [3]</p>"
      }
    }
  ],
  "references": []
};
