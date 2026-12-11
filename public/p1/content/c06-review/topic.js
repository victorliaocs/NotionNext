window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c06-review"] = {
  "videos": [
    {
      "title": {
        "en": "End-of-chapter review exercise 6 · temporary S1 preview",
        "zh": "第 6 章章末复习 · S1 临时占位视频"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Placeholder from S1 (cumulative frequency graphs). This is not a P1 teaching video; replace with the matching P1 video before public release.",
        "zh": "借用 S1 累积频数图视频占位，并非 P1 本课视频；正式发布前请替换成相应 P1 视频。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "End-of-chapter review exercise 6 · Mixed visual review",
        "zh": "第 6 章章末复习 · 综合可视化复习"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Interactive case slider, mathematical graph, prediction and worked solution.",
        "zh": "情境滑块、数学图像、答案预测与详细推导。"
      }
    }
  ],
  "notes": {
    "en": "<h2>End-of-chapter review exercise 6</h2><p>Review the following concepts and methods.</p><h3><a href=\"#c06-t01\">6.1 Binomial expansion of (a + b)^n</a></h3><p>For a nonnegative integer power, each term uses a binomial coefficient with complementary exponents.</p><p>\\((u+v)^n=\\sum_{r=0}^{n}\\binom nr u^{n-r}v^r\\)</p><p>Include both the coefficient and the power of each factor.</p><h3><a href=\"#c06-t02\">6.2 Binomial coefficients</a></h3><p>Binomial coefficients count selections and are symmetric in r and n−r.</p><p>\\(\\binom nr=\\frac{n!}{r!(n-r)!}\\)</p><p>Do not use permutations when order is irrelevant.</p><h3><a href=\"#c06-t03\">6.3 Arithmetic progressions</a></h3><p>An arithmetic progression has constant difference d; its sum is the number of terms times the mean of the first and last terms.</p><p>\\(u_n=u_1+(n-1)d,\\quad S_n=\\frac n2[2u_1+(n-1)d]\\)</p><p>Use n−1 increments, not n.</p><h3><a href=\"#c06-t04\">6.4 Geometric progressions</a></h3><p>A geometric progression has constant ratio r. The finite sum follows by subtracting r times the sum from the sum.</p><p>\\(u_n=u_1r^{n-1},\\quad S_n=u_1\\frac{1-r^n}{1-r}\\ (r\\ne1)\\)</p><p>Use S_n=nu_1 when r=1.</p><h3><a href=\"#c06-t05\">6.5 Infinite geometric series</a></h3><p>An infinite geometric series has a finite sum when |r|&lt;1; its partial sums approach u₁/(1−r).</p><p>\\(S_\\infty=\\frac{u_1}{1-r}\\quad(|r|<1)\\)</p><p>A negative ratio may converge; its absolute value must be less than one.</p><h3><a href=\"#c06-t06\">6.6 Further arithmetic and geometric series</a></h3><p>Use the given terms or sums to set up equations for the first term and common difference or ratio.</p><p>\\(u_q-u_p=(q-p)d,\\qquad u_q/u_p=r^{q-p}\\)</p><p>Do not confuse the term number with the term value.</p>",
    "zh": "<h2>第 6 章章末复习</h2><p>本页复习覆盖以下知识点。</p><h3><a href=\"#c06-t01\">6.1 二项式展开</a></h3><p>非负整数次幂的展开中，每项使用二项式系数，两因子的幂次之和为 n。</p><p>\\((u+v)^n=\\sum_{r=0}^{n}\\binom nr u^{n-r}v^r\\)</p><p>注意系数与每个因子的幂次。</p><h3><a href=\"#c06-t02\">6.2 二项式系数</a></h3><p>二项式系数计算选取方式数，关于 r 与 n−r 对称。</p><p>\\(\\binom nr=\\frac{n!}{r!(n-r)!}\\)</p><p>顺序无关时不要使用排列数。</p><h3><a href=\"#c06-t03\">6.3 等差数列</a></h3><p>等差数列公差固定；前 n 项和等于项数乘首末项平均数。</p><p>\\(u_n=u_1+(n-1)d,\\quad S_n=\\frac n2[2u_1+(n-1)d]\\)</p><p>从首项到第 n 项只有 n−1 次增量。</p><h3><a href=\"#c06-t04\">6.4 等比数列</a></h3><p>等比数列的公比固定；有限项和可由原和式减去公比倍的和式导出。</p><p>\\(u_n=u_1r^{n-1},\\quad S_n=u_1\\frac{1-r^n}{1-r}\\ (r\\ne1)\\)</p><p>当 r=1 时，使用 S_n=nu_1。</p><h3><a href=\"#c06-t05\">6.5 无穷等比级数</a></h3><p>当 |r|&lt;1 时无穷等比级数收敛，部分和趋于 u₁/(1−r)。</p><p>\\(S_\\infty=\\frac{u_1}{1-r}\\quad(|r|<1)\\)</p><p>负公比也可收敛，关键是绝对值小于 1。</p><h3><a href=\"#c06-t06\">6.6 等差与等比级数进阶</a></h3><p>利用给定项或和建立关于首项、公差或公比的方程。</p><p>\\(u_q-u_p=(q-p)d,\\qquad u_q/u_p=r^{q-p}\\)</p><p>不要混淆项数与项的数值。</p>"
  },
  "quiz": [
    {
      "id": "c06-review-q01",
      "question": {
        "en": "Find the coefficient of x² in (1+\\(8\\)x)^\\(7\\).",
        "zh": "求 (1+\\(8\\)x)^\\(7\\) 展开式中 x² 的系数。"
      },
      "options": [
        {
          "en": "\\(21\\)",
          "zh": "\\(21\\)"
        },
        {
          "en": "\\(1344\\)",
          "zh": "\\(1344\\)"
        },
        {
          "en": "\\(448\\)",
          "zh": "\\(448\\)"
        },
        {
          "en": "\\(168\\)",
          "zh": "\\(168\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "The r=2 term is C(\\(7\\),2) (\\(8\\)x)²; its coefficient is \\(1344\\).",
        "zh": "r=2 项为 C(\\(7\\),2) (\\(8\\)x)²，系数为 \\(1344\\)。"
      }
    },
    {
      "id": "c06-review-q02",
      "question": {
        "en": "Find the coefficient of x² in (1+\\(4\\)x)^\\(7\\).",
        "zh": "求 (1+\\(4\\)x)^\\(7\\) 展开式中 x² 的系数。"
      },
      "options": [
        {
          "en": "\\(84\\)",
          "zh": "\\(84\\)"
        },
        {
          "en": "\\(112\\)",
          "zh": "\\(112\\)"
        },
        {
          "en": "\\(21\\)",
          "zh": "\\(21\\)"
        },
        {
          "en": "\\(336\\)",
          "zh": "\\(336\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The r=2 term is C(\\(7\\),2) (\\(4\\)x)²; its coefficient is \\(336\\).",
        "zh": "r=2 项为 C(\\(7\\),2) (\\(4\\)x)²，系数为 \\(336\\)。"
      }
    },
    {
      "id": "c06-review-q03",
      "question": {
        "en": "Evaluate C(\\(15\\),2).",
        "zh": "计算组合数 C(\\(15\\),2)。"
      },
      "options": [
        {
          "en": "\\(455\\)",
          "zh": "\\(455\\)"
        },
        {
          "en": "\\(105\\)",
          "zh": "\\(105\\)"
        },
        {
          "en": "\\(210\\)",
          "zh": "\\(210\\)"
        },
        {
          "en": "\\(15\\)",
          "zh": "\\(15\\)"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Use n(n−1)/2 with n=\\(15\\), obtaining \\(105\\).",
        "zh": "将 n=\\(15\\) 代入 n(n−1)/2，得到 \\(105\\)."
      }
    },
    {
      "id": "c06-review-q04",
      "question": {
        "en": "Evaluate C(\\(20\\),2).",
        "zh": "计算组合数 C(\\(20\\),2)。"
      },
      "options": [
        {
          "en": "\\(190\\)",
          "zh": "\\(190\\)"
        },
        {
          "en": "\\(380\\)",
          "zh": "\\(380\\)"
        },
        {
          "en": "\\(1140\\)",
          "zh": "\\(1140\\)"
        },
        {
          "en": "\\(20\\)",
          "zh": "\\(20\\)"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Use n(n−1)/2 with n=\\(20\\), obtaining \\(190\\).",
        "zh": "将 n=\\(20\\) 代入 n(n−1)/2，得到 \\(190\\)."
      }
    },
    {
      "id": "c06-review-q05",
      "question": {
        "en": "Find the sum of the first \\(7\\) terms of an AP with first term \\(9\\) and difference 3.",
        "zh": "等差数列首项 \\(9\\)，公差 3，求前 \\(7\\) 项和。"
      },
      "options": [
        {
          "en": "\\(189\\)",
          "zh": "\\(189\\)"
        },
        {
          "en": "\\(27\\)",
          "zh": "\\(27\\)"
        },
        {
          "en": "\\(126\\)",
          "zh": "\\(126\\)"
        },
        {
          "en": "\\(\\frac{273}{2}\\)",
          "zh": "\\(\\frac{273}{2}\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "The last term is \\(27\\). Multiply the average of first and last by \\(7\\): \\(126\\).",
        "zh": "末项 \\(27\\)，首末项平均数乘项数 \\(7\\)，得 \\(126\\)。"
      }
    },
    {
      "id": "c06-review-q06",
      "question": {
        "en": "Find the sum of the first \\(13\\) terms of an AP with first term \\(7\\) and difference 3.",
        "zh": "等差数列首项 \\(7\\)，公差 3，求前 \\(13\\) 项和。"
      },
      "options": [
        {
          "en": "\\(43\\)",
          "zh": "\\(43\\)"
        },
        {
          "en": "\\(559\\)",
          "zh": "\\(559\\)"
        },
        {
          "en": "\\(\\frac{689}{2}\\)",
          "zh": "\\(\\frac{689}{2}\\)"
        },
        {
          "en": "\\(325\\)",
          "zh": "\\(325\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "The last term is \\(43\\). Multiply the average of first and last by \\(13\\): \\(325\\).",
        "zh": "末项 \\(43\\)，首末项平均数乘项数 \\(13\\)，得 \\(325\\)。"
      }
    },
    {
      "id": "c06-review-q07",
      "question": {
        "en": "Find the first \\(4\\) terms’ sum of a GP with first term \\(9\\) and ratio 2.",
        "zh": "等比数列首项 \\(9\\)，公比 2，求前 \\(4\\) 项和。"
      },
      "options": [
        {
          "en": "\\(72\\)",
          "zh": "\\(72\\)"
        },
        {
          "en": "\\(63\\)",
          "zh": "\\(63\\)"
        },
        {
          "en": "\\(153\\)",
          "zh": "\\(153\\)"
        },
        {
          "en": "\\(135\\)",
          "zh": "\\(135\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Use S_n=a(2ⁿ−1), with n=\\(4\\): \\(135\\).",
        "zh": "用 S_n=a(2ⁿ−1)，n=\\(4\\)，得到 \\(135\\)。"
      }
    },
    {
      "id": "c06-review-q08",
      "question": {
        "en": "Find the first \\(7\\) terms’ sum of a GP with first term \\(9\\) and ratio 2.",
        "zh": "等比数列首项 \\(9\\)，公比 2，求前 \\(7\\) 项和。"
      },
      "options": [
        {
          "en": "\\(576\\)",
          "zh": "\\(576\\)"
        },
        {
          "en": "\\(1161\\)",
          "zh": "\\(1161\\)"
        },
        {
          "en": "\\(1143\\)",
          "zh": "\\(1143\\)"
        },
        {
          "en": "\\(567\\)",
          "zh": "\\(567\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Use S_n=a(2ⁿ−1), with n=\\(7\\): \\(1143\\).",
        "zh": "用 S_n=a(2ⁿ−1)，n=\\(7\\)，得到 \\(1143\\)。"
      }
    },
    {
      "id": "c06-review-q09",
      "question": {
        "en": "Find the infinite sum with first term \\(11\\) and ratio \\(\\frac{1}{3}\\).",
        "zh": "求首项 \\(11\\)、公比 \\(\\frac{1}{3}\\) 的无穷等比级数和。"
      },
      "options": [
        {
          "en": "\\(33\\)",
          "zh": "\\(33\\)"
        },
        {
          "en": "\\(\\frac{11}{3}\\)",
          "zh": "\\(\\frac{11}{3}\\)"
        },
        {
          "en": "\\(\\frac{33}{4}\\)",
          "zh": "\\(\\frac{33}{4}\\)"
        },
        {
          "en": "\\(\\frac{33}{2}\\)",
          "zh": "\\(\\frac{33}{2}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Since |r|<1, divide \\(11\\) by 1−\\(\\frac{1}{3}\\) to obtain \\(\\frac{33}{2}\\).",
        "zh": "因 |r|<1，将 \\(11\\) 除以 1−\\(\\frac{1}{3}\\) 得 \\(\\frac{33}{2}\\)。"
      }
    },
    {
      "id": "c06-review-q10",
      "question": {
        "en": "Find the infinite sum with first term \\(4\\) and ratio \\(\\frac{1}{11}\\).",
        "zh": "求首项 \\(4\\)、公比 \\(\\frac{1}{11}\\) 的无穷等比级数和。"
      },
      "options": [
        {
          "en": "\\(\\frac{11}{3}\\)",
          "zh": "\\(\\frac{11}{3}\\)"
        },
        {
          "en": "\\(\\frac{4}{11}\\)",
          "zh": "\\(\\frac{4}{11}\\)"
        },
        {
          "en": "\\(44\\)",
          "zh": "\\(44\\)"
        },
        {
          "en": "\\(\\frac{22}{5}\\)",
          "zh": "\\(\\frac{22}{5}\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Since |r|<1, divide \\(4\\) by 1−\\(\\frac{1}{11}\\) to obtain \\(\\frac{22}{5}\\).",
        "zh": "因 |r|<1，将 \\(4\\) 除以 1−\\(\\frac{1}{11}\\) 得 \\(\\frac{22}{5}\\)。"
      }
    },
    {
      "id": "c06-review-q11",
      "question": {
        "en": "An AP has u₂=\\(27\\) and u₅=\\(72\\). Find its common difference.",
        "zh": "等差数列 u₂=\\(27\\)、u₅=\\(72\\)，求公差。"
      },
      "options": [
        {
          "en": "\\(27\\)",
          "zh": "\\(27\\)"
        },
        {
          "en": "\\(5\\)",
          "zh": "\\(5\\)"
        },
        {
          "en": "\\(45\\)",
          "zh": "\\(45\\)"
        },
        {
          "en": "\\(15\\)",
          "zh": "\\(15\\)"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Subtract the second term from the fifth; 3d=\\(45\\), hence d=\\(15\\).",
        "zh": "第五项减第二项得到 3d=\\(45\\)，故 d=\\(15\\)。"
      }
    },
    {
      "id": "c06-review-q12",
      "question": {
        "en": "An AP has u₂=\\(28\\) and u₅=\\(73\\). Find its common difference.",
        "zh": "等差数列 u₂=\\(28\\)、u₅=\\(73\\)，求公差。"
      },
      "options": [
        {
          "en": "\\(28\\)",
          "zh": "\\(28\\)"
        },
        {
          "en": "\\(45\\)",
          "zh": "\\(45\\)"
        },
        {
          "en": "\\(15\\)",
          "zh": "\\(15\\)"
        },
        {
          "en": "\\(5\\)",
          "zh": "\\(5\\)"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Subtract the second term from the fifth; 3d=\\(45\\), hence d=\\(15\\).",
        "zh": "第五项减第二项得到 3d=\\(45\\)，故 d=\\(15\\)。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "Binomial expansion of (a + b)^n · 1",
        "zh": "二项式展开 · 1"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c06-review-P01 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c06-review-P01 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the coefficient of x² in (1+\\(16\\)x)^\\(5\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>求 (1+\\(16\\)x)^\\(5\\) 展开式中 x² 的系数。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>The r=2 term is C(\\(5\\),2) (\\(16\\)x)²; its coefficient is \\(2560\\).</p><p><b>Answer: \\(2560\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>r=2 项为 C(\\(5\\),2) (\\(16\\)x)²，系数为 \\(2560\\)。</p><p><b>答案：\\(2560\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Binomial coefficients · 2",
        "zh": "二项式系数 · 2"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c06-review-P02 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c06-review-P02 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Evaluate C(\\(24\\),2).</p><p><small>Show your working.</small></p>",
        "zh": "<p>计算组合数 C(\\(24\\),2)。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Use n(n−1)/2 with n=\\(24\\), obtaining \\(276\\).</p><p><b>Answer: \\(276\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>将 n=\\(24\\) 代入 n(n−1)/2，得到 \\(276\\).</p><p><b>答案：\\(276\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Arithmetic progressions · 3",
        "zh": "等差数列 · 3"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c06-review-P03 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c06-review-P03 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the sum of the first \\(9\\) terms of an AP with first term \\(11\\) and difference 3.</p><p><small>Show your working.</small></p>",
        "zh": "<p>等差数列首项 \\(11\\)，公差 3，求前 \\(9\\) 项和。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>The last term is \\(35\\). Multiply the average of first and last by \\(9\\): \\(207\\).</p><p><b>Answer: \\(207\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>末项 \\(35\\)，首末项平均数乘项数 \\(9\\)，得 \\(207\\)。</p><p><b>答案：\\(207\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Geometric progressions · 4",
        "zh": "等比数列 · 4"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c06-review-P04 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c06-review-P04 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the first \\(13\\) terms’ sum of a GP with first term \\(9\\) and ratio 2.</p><p><small>Show your working.</small></p>",
        "zh": "<p>等比数列首项 \\(9\\)，公比 2，求前 \\(13\\) 项和。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Use S_n=a(2ⁿ−1), with n=\\(13\\): \\(73719\\).</p><p><b>Answer: \\(73719\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>用 S_n=a(2ⁿ−1)，n=\\(13\\)，得到 \\(73719\\)。</p><p><b>答案：\\(73719\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Infinite geometric series · 5",
        "zh": "无穷等比级数 · 5"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c06-review-P05 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c06-review-P05 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>Find the infinite sum with first term \\(13\\) and ratio \\(\\frac{1}{11}\\).</p><p><small>Show your working.</small></p>",
        "zh": "<p>求首项 \\(13\\)、公比 \\(\\frac{1}{11}\\) 的无穷等比级数和。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Since |r|&lt;1, divide \\(13\\) by 1−\\(\\frac{1}{11}\\) to obtain \\(\\frac{143}{10}\\).</p><p><b>Answer: \\(\\frac{143}{10}\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>因 |r|&lt;1，将 \\(13\\) 除以 1−\\(\\frac{1}{11}\\) 得 \\(\\frac{143}{10}\\)。</p><p><b>答案：\\(\\frac{143}{10}\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    },
    {
      "title": {
        "en": "Further arithmetic and geometric series · 6",
        "zh": "等差与等比级数进阶 · 6"
      },
      "source": {
        "en": "Math1234567 original short-answer practice · c06-review-P06 · NOT an official Cambridge question",
        "zh": "Math1234567 原创考试风格简答题 · c06-review-P06 · 非 Cambridge 真题"
      },
      "marks": 3,
      "questionHtml": {
        "en": "<p>An AP has u₂=\\(27\\) and u₅=\\(63\\). Find its common difference.</p><p><small>Show your working.</small></p>",
        "zh": "<p>等差数列 u₂=\\(27\\)、u₅=\\(63\\)，求公差。</p><p><small>写出必要的计算过程。</small></p>"
      },
      "solutionHtml": {
        "en": "<p>Subtract the second term from the fifth; 3d=\\(36\\), hence d=\\(12\\).</p><p><b>Answer: \\(12\\)</b></p><small>Suggested scoring: method [1], substitution or algebra [1], result [1].</small>",
        "zh": "<p>第五项减第二项得到 3d=\\(36\\)，故 d=\\(12\\)。</p><p><b>答案：\\(12\\)</b></p><small>建议评分：方法 [1]，代入或代数步骤 [1]，结果 [1]。</small>"
      }
    }
  ],
  "references": []
};
