window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c07-t01"] = {
  "videos": [
    {
      "title": {
        "en": "The binomial distribution",
        "zh": "二项分布"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "The binomial distribution · CIE 9709 S1 · Bilingual mathematics video by Math1234567.",
        "zh": "二项分布 · CIE 9709 S1 · Math1234567 双语数学教学视频。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "The binomial distribution · Explore method 1",
        "zh": "二项分布 · 方法探究1"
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
        "en": "The binomial distribution · Explore methods 2–3",
        "zh": "二项分布 · 方法探究2–3"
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
    "en": "<h2>The binomial distribution</h2><h3>01 · Learning objectives</h3><p>Explain the concept, apply the method to data, and interpret the result in context.</p><h3>02 · Core concepts</h3><p>A binomial variable counts successes in a fixed number n of independent Bernoulli trials, each with constant success probability p. The support is 0,1,…,n.</p><h3>03 · Key formula and method</h3><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\">\\(P(X=r)={}^nC_r p^r(1-p)^{n-r},\\ E(X)=np,\\ Var(X)=np(1-p)\\).</div><h3>04 · Worked examples</h3><h4>Example 1</h4><p>X ~ B(10, 0.3). Find P(X=2). Give 3 significant figures.</p><p>C(10,2)×0.3²×0.7^8 ≈ 0.233.</p><p><strong>Answer: 0.233</strong></p><h4>Example 2</h4><p>X ~ B(11, 0.3). Find P(X≤2). Give 3 significant figures.</p><p>Σ(k=0…2) C(11,k)×0.3^k×0.7^(11−k) ≈ 0.313.</p><p><strong>Answer: 0.313</strong></p><h4>Example 3</h4><p>X ~ B(12, 0.3). Find P(X≥1). Give 3 significant figures.</p><p>1−0.7^12 ≈ 0.986.</p><p><strong>Answer: 0.986</strong></p><h3>05 · Common errors and exam advice</h3><p>For at least r use 1−P(X≤r−1). Check fixed n, independence, two outcomes and constant p.</p><h3>06 · Check your understanding</h3><p>Complete both labs and the mastery quiz. Reattempt every incorrect question; then attempt the exam-style practice without opening solutions.</p><h3>07 · Official exam resources</h3><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge official past papers and specimen papers</a></p>",
    "zh": "<h2>二项分布</h2><h3>01 · 学习目标</h3><p>解释核心概念，应用方法解决数据问题，并结合情境解释结果。</p><h3>02 · 核心知识</h3><p>二项随机变量计数固定 n 次独立伯努利试验中的成功次数，每次成功概率恒为 p。取值为0到n。</p><h3>03 · 核心公式与方法</h3><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c\">P(X=r)=C(n,r)pʳ(1−p)ⁿ⁻ʳ；期望 np，方差 np(1−p)。</div><h3>04 · 完整例题</h3><h4>例题 1</h4><p>X ~ B(10, 0.3)。求 P(X=2)。 保留3位有效数字。</p><p>C(10,2)×0.3²×0.7^8 ≈ 0.233。</p><p><strong>答案：0.233</strong></p><h4>例题 2</h4><p>X ~ B(11, 0.3)。求 P(X≤2)。 保留3位有效数字。</p><p>Σ(k=0…2) C(11,k)×0.3^k×0.7^(11−k) ≈ 0.313。</p><p><strong>答案：0.313</strong></p><h4>例题 3</h4><p>X ~ B(12, 0.3)。求 P(X≥1)。 保留3位有效数字。</p><p>1−0.7^12 ≈ 0.986。</p><p><strong>答案：0.986</strong></p><h3>05 · 常见错误与考试建议</h3><p>至少 r 用 1−P(X≤r−1)。检查固定次数、独立、两结果、恒定 p。</p><h3>06 · 自我检查</h3><p>完成两个互动实验及错题循环测评；重做每道错题，然后独立完成考试风格练习，最后查看解析。</p><h3>07 · 官方考试资源</h3><p><a href=\"https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/\" target=\"_blank\" rel=\"noopener\">Cambridge 官方历年真题及样卷入口</a></p>"
  },
  "quiz": [
    {
      "id": "c07-t01-q01",
      "question": {
        "en": "X ~ B(6, 0.3). Find P(X=2). Give 3 significant figures.",
        "zh": "X ~ B(6, 0.3)。求 P(X=2)。 保留3位有效数字。"
      },
      "options": [
        "0.676",
        "0.162",
        "0.324",
        "0.486"
      ],
      "correct": 2,
      "explanation": {
        "en": "C(6,2)×0.3²×0.7^4 ≈ 0.324.",
        "zh": "C(6,2)×0.3²×0.7^4 ≈ 0.324。"
      }
    },
    {
      "id": "c07-t01-q02",
      "question": {
        "en": "X ~ B(6, 0.3). Find P(X≤2). Give 3 significant figures.",
        "zh": "X ~ B(6, 0.3)。求 P(X≤2)。 保留3位有效数字。"
      },
      "options": [
        "0.372",
        "0.744",
        "0.256",
        "0.999999"
      ],
      "correct": 1,
      "explanation": {
        "en": "Σ(k=0…2) C(6,k)×0.3^k×0.7^(6−k) ≈ 0.744.",
        "zh": "Σ(k=0…2) C(6,k)×0.3^k×0.7^(6−k) ≈ 0.744。"
      }
    },
    {
      "id": "c07-t01-q03",
      "question": {
        "en": "X ~ B(6, 0.3). Find P(X≥1). Give 3 significant figures.",
        "zh": "X ~ B(6, 0.3)。求 P(X≥1)。 保留3位有效数字。"
      },
      "options": [
        "0.441",
        "0.882",
        "0.118",
        "0.999999"
      ],
      "correct": 1,
      "explanation": {
        "en": "1−0.7^6 ≈ 0.882.",
        "zh": "1−0.7^6 ≈ 0.882。"
      }
    },
    {
      "id": "c07-t01-q04",
      "question": {
        "en": "X ~ B(7, 0.3). Find P(X=2). Give 3 significant figures.",
        "zh": "X ~ B(7, 0.3)。求 P(X=2)。 保留3位有效数字。"
      },
      "options": [
        "0.318",
        "0.682",
        "0.159",
        "0.477"
      ],
      "correct": 0,
      "explanation": {
        "en": "C(7,2)×0.3²×0.7^5 ≈ 0.318.",
        "zh": "C(7,2)×0.3²×0.7^5 ≈ 0.318。"
      }
    },
    {
      "id": "c07-t01-q05",
      "question": {
        "en": "X ~ B(7, 0.3). Find P(X≤2). Give 3 significant figures.",
        "zh": "X ~ B(7, 0.3)。求 P(X≤2)。 保留3位有效数字。"
      },
      "options": [
        "0.3235",
        "0.9705",
        "0.647",
        "0.353"
      ],
      "correct": 2,
      "explanation": {
        "en": "Σ(k=0…2) C(7,k)×0.3^k×0.7^(7−k) ≈ 0.647.",
        "zh": "Σ(k=0…2) C(7,k)×0.3^k×0.7^(7−k) ≈ 0.647。"
      }
    },
    {
      "id": "c07-t01-q06",
      "question": {
        "en": "X ~ B(7, 0.3). Find P(X≥1). Give 3 significant figures.",
        "zh": "X ~ B(7, 0.3)。求 P(X≥1)。 保留3位有效数字。"
      },
      "options": [
        "0.918",
        "0.999999",
        "0.459",
        "0.082"
      ],
      "correct": 0,
      "explanation": {
        "en": "1−0.7^7 ≈ 0.918.",
        "zh": "1−0.7^7 ≈ 0.918。"
      }
    },
    {
      "id": "c07-t01-q07",
      "question": {
        "en": "X ~ B(8, 0.3). Find P(X=2). Give 3 significant figures.",
        "zh": "X ~ B(8, 0.3)。求 P(X=2)。 保留3位有效数字。"
      },
      "options": [
        "0.148",
        "0.296",
        "0.444",
        "0.704"
      ],
      "correct": 1,
      "explanation": {
        "en": "C(8,2)×0.3²×0.7^6 ≈ 0.296.",
        "zh": "C(8,2)×0.3²×0.7^6 ≈ 0.296。"
      }
    },
    {
      "id": "c07-t01-q08",
      "question": {
        "en": "X ~ B(8, 0.3). Find P(X≤2). Give 3 significant figures.",
        "zh": "X ~ B(8, 0.3)。求 P(X≤2)。 保留3位有效数字。"
      },
      "options": [
        "0.448",
        "0.828",
        "0.552",
        "0.276"
      ],
      "correct": 2,
      "explanation": {
        "en": "Σ(k=0…2) C(8,k)×0.3^k×0.7^(8−k) ≈ 0.552.",
        "zh": "Σ(k=0…2) C(8,k)×0.3^k×0.7^(8−k) ≈ 0.552。"
      }
    },
    {
      "id": "c07-t01-q09",
      "question": {
        "en": "X ~ B(8, 0.3). Find P(X≥1). Give 3 significant figures.",
        "zh": "X ~ B(8, 0.3)。求 P(X≥1)。 保留3位有效数字。"
      },
      "options": [
        "0.999999",
        "0.942",
        "0.058",
        "0.471"
      ],
      "correct": 1,
      "explanation": {
        "en": "1−0.7^8 ≈ 0.942.",
        "zh": "1−0.7^8 ≈ 0.942。"
      }
    },
    {
      "id": "c07-t01-q10",
      "question": {
        "en": "X ~ B(9, 0.3). Find P(X=2). Give 3 significant figures.",
        "zh": "X ~ B(9, 0.3)。求 P(X=2)。 保留3位有效数字。"
      },
      "options": [
        "0.267",
        "0.1335",
        "0.4005",
        "0.733"
      ],
      "correct": 0,
      "explanation": {
        "en": "C(9,2)×0.3²×0.7^7 ≈ 0.267.",
        "zh": "C(9,2)×0.3²×0.7^7 ≈ 0.267。"
      }
    },
    {
      "id": "c07-t01-q11",
      "question": {
        "en": "X ~ B(9, 0.3). Find P(X≤2). Give 3 significant figures.",
        "zh": "X ~ B(9, 0.3)。求 P(X≤2)。 保留3位有效数字。"
      },
      "options": [
        "0.2315",
        "0.6945",
        "0.537",
        "0.463"
      ],
      "correct": 3,
      "explanation": {
        "en": "Σ(k=0…2) C(9,k)×0.3^k×0.7^(9−k) ≈ 0.463.",
        "zh": "Σ(k=0…2) C(9,k)×0.3^k×0.7^(9−k) ≈ 0.463。"
      }
    },
    {
      "id": "c07-t01-q12",
      "question": {
        "en": "X ~ B(9, 0.3). Find P(X≥1). Give 3 significant figures.",
        "zh": "X ~ B(9, 0.3)。求 P(X≥1)。 保留3位有效数字。"
      },
      "options": [
        "0.96",
        "0.999999",
        "0.04",
        "0.48"
      ],
      "correct": 0,
      "explanation": {
        "en": "1−0.7^9 ≈ 0.96.",
        "zh": "1−0.7^9 ≈ 0.96。"
      }
    },
    {
      "id": "c07-t01-concept-1",
      "question": {
        "en": "Which condition is required for a binomial model?",
        "zh": "二项模型要求哪个条件？"
      },
      "options": [
        {
          "en": "Fixed trial count and constant success probability",
          "zh": "固定试验数和恒定成功概率"
        },
        {
          "en": "Different probabilities every trial",
          "zh": "每次概率不同"
        },
        {
          "en": "Only one outcome",
          "zh": "只有一种结果"
        },
        {
          "en": "Stop at first success",
          "zh": "首次成功即停止"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Binomial counts successes in a fixed number of independent Bernoulli trials.",
        "zh": "二项变量计数固定次数独立伯努利试验的成功次数。"
      }
    },
    {
      "id": "c07-t01-concept-2",
      "question": {
        "en": "Which expression is P(X≥r)?",
        "zh": "P(X≥r)的正确表达式是哪项？"
      },
      "options": [
        {
          "en": "1−P(X≤r)",
          "zh": "1−P(X≤r)"
        },
        {
          "en": "1−P(X≤r−1)",
          "zh": "1−P(X≤r−1)"
        },
        {
          "en": "P(X=r)",
          "zh": "P(X=r)"
        },
        {
          "en": "P(X≤r−1)",
          "zh": "P(X≤r−1)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The complement of at least r is at most r−1.",
        "zh": "至少r的补集是至多r−1。"
      }
    }
  ],
  "pastpapers": [
    {
      "id": "c07-t01-QB-H203",
      "title": {
        "en": "The binomial distribution",
        "zh": "二项分布"
      },
      "source": {
        "en": "Giles Hayter · Five Thousand Questions · Q203 · p. 11 · adapted wording",
        "zh": "Giles Hayter · 5000题题库 · 第203题 · PDF第11页 · 题意改写"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Four fair coins are tossed. Without using the binomial formula, show that the probability of two tails is 3/8.</p>",
        "zh": "<p>抛四枚公平硬币，不使用二项分布公式，证明恰有两个反面的概率为3/8。</p>"
      },
      "solutionHtml": {
        "en": "<p>There are 16 equiprobable outcomes. The six with two tails are TTHH,THTH,THHT,HTTH,HTHT,HHTT. Thus 6/16=3/8.</p>",
        "zh": "<p>16种等可能结果中，恰有两个反面的有 TTHH,THTH,THHT,HTTH,HTHT,HHTT 六种，因此6/16=3/8。</p>"
      },
      "bankMeta": {
        "sourceId": 203,
        "origin": "source_adaptation",
        "review": "curated_needs_review",
        "topic": "c07-t01"
      }
    },
    {
      "id": "c07-t01-QB-H1373",
      "title": {
        "en": "The binomial distribution",
        "zh": "二项分布"
      },
      "source": {
        "en": "Giles Hayter · Five Thousand Questions · Q1373 · p. 81 · adapted wording",
        "zh": "Giles Hayter · 5000题题库 · 第1373题 · PDF第81页 · 题意改写"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Show that X~B(5,1/3) has two modes.</p>",
        "zh": "<p>证明 X~B(5,1/3) 有两个众数。</p>"
      },
      "solutionHtml": {
        "en": "<p>The probabilities for x=0,…,5, with denominator 243, have numerators 32,80,80,40,10,1. Their equal maxima occur at x=1 and x=2.</p>",
        "zh": "<p>x=0至5的概率统一为分母243，分子依次32,80,80,40,10,1。最大概率在1和2处取得。</p>"
      },
      "bankMeta": {
        "sourceId": 1373,
        "origin": "source_adaptation",
        "review": "curated_needs_review",
        "topic": "c07-t01"
      }
    },
    {
      "id": "c07-t01-QB-H343",
      "title": {
        "en": "The binomial distribution",
        "zh": "二项分布"
      },
      "source": {
        "en": "Giles Hayter · Five Thousand Questions · Q343 · p. 17 · adapted wording",
        "zh": "Giles Hayter · 5000题题库 · 第343题 · PDF第17页 · 题意改写"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Let X~B(2n,1/2). Prove that P(X=n+k)=P(X=n−k) for integer k with |k|≤n.</p>",
        "zh": "<p>设X~B(2n,1/2)，证明整数k满足|k|≤n时P(X=n+k)=P(X=n−k)。</p>"
      },
      "solutionHtml": {
        "en": "<p>Both probabilities are a binomial coefficient multiplied by (1/2)^(2n). By symmetry \\(\\binom{2n}{n+k}=\\binom{2n}{n-k}\\), so they are equal.</p>",
        "zh": "<p>两个概率都等于组合数乘(1/2)^(2n)。利用组合数对称性 \\(\\binom{2n}{n+k}=\\binom{2n}{n-k}\\)，两者相等。</p>"
      },
      "bankMeta": {
        "sourceId": 343,
        "origin": "source_adaptation",
        "review": "curated_needs_review",
        "topic": "c07-t01"
      }
    },
    {
      "id": "c07-t01-QB-O1",
      "title": {
        "en": "The binomial distribution",
        "zh": "二项分布"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Let X~B(6,1/3). Find P(X=2), E(X) and Var(X).</p>",
        "zh": "<p>设 X~B(6,1/3)，求 P(X=2)、期望与方差。</p>"
      },
      "solutionHtml": {
        "en": "<p>\\(P(X=r)=\\binom nr p^r(1-p)^{n-r}\\); P(X=2)=80/243≈0.329218; E(X)=2, Var(X)=4/3.</p>",
        "zh": "<p>代入二项概率公式得 P(X=2)=80/243≈0.329218；期望=2，方差=4/3。</p>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c07-t01"
      }
    },
    {
      "id": "c07-t01-QB-O2",
      "title": {
        "en": "The binomial distribution",
        "zh": "二项分布"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice",
        "zh": "Math1234567 · 原创考试风格练习"
      },
      "marks": 4,
      "questionHtml": {
        "en": "<p>Let X~B(7,1/3). Find P(X=2), E(X) and Var(X).</p>",
        "zh": "<p>设 X~B(7,1/3)，求 P(X=2)、期望与方差。</p>"
      },
      "solutionHtml": {
        "en": "<p>\\(P(X=r)=\\binom nr p^r(1-p)^{n-r}\\); P(X=2)=224/729≈0.30727; E(X)=7/3, Var(X)=14/9.</p>",
        "zh": "<p>代入二项概率公式得 P(X=2)=224/729≈0.30727；期望=7/3，方差=14/9。</p>"
      },
      "bankMeta": {
        "sourceId": null,
        "origin": "original",
        "review": "computed_template",
        "topic": "c07-t01"
      }
    }
  ],
  "references": []
};

// MITS AUTO PLACEHOLDER NOTICE BEGIN
(function () {
  var v = window.MITS_CONTENT["c07-t01"].videos[0];
  if (v && typeof v.src === "string" && v.src.split(/[?#]/)[0].endsWith("/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4")) {
    v.description = {en: "Temporary preview: this video is from Topic 1.4 (cumulative frequency graphs), not the current lesson.", zh: "临时预览：当前视频来自 1.4 累积频数图，并非本课对应视频。"};
  }
})();
// MITS AUTO PLACEHOLDER NOTICE END
