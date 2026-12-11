window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c20-t03"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c02-t03); NOT this FP2 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c02-t03）视频，并非本节 FP2 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Diagonalisation · Explore 1",
        "zh": "对角化 · 探究 1"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Eight scenarios: change parameters, inspect diagrams or graphs, predict and reveal reasoning.",
        "zh": "八组情境：切换参数、观察示意图或图像、预测并揭晓推理。"
      }
    },
    {
      "title": {
        "en": "Diagonalisation · Explore 2",
        "zh": "对角化 · 探究 2"
      },
      "src": "lab02.html",
      "embed": true,
      "description": {
        "en": "Eight scenarios: change parameters, inspect diagrams or graphs, predict and reveal reasoning.",
        "zh": "八组情境：切换参数、观察示意图或图像、预测并揭晓推理。"
      }
    }
  ],
  "notes": {
    "en": "<h2>Diagonalisation</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Diagonalisation</li></ul><h3>02 · Core concepts and derivation</h3><h4>20.3 Diagonalisation</h4><p>If A has a basis of eigenvectors, put them as columns of P and corresponding eigenvalues in D. Then AP=PD, so A=PDP⁻¹ and powers reduce to powers of diagonal entries. Distinct eigenvalues guarantee independent eigenvectors.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(A=PDP^{-1},\\quad A^n=PD^nP^{-1}\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>A=[[3,1],[0,4]]. Find entry (1,2) of A^2 using diagonalisation.</p><p>P=[[1,1],[0,1]], D=diag(3,4), P⁻¹=[[1,−1],[0,1]]. PD^2P⁻¹ has upper-right entry 4^2−3^2=7.</p><p><b>Answer: 7</b></p><h4>Example 2</h4><p>A=[[3,1],[0,4]]. Find entry (1,2) of A^3 using diagonalisation.</p><p>P=[[1,1],[0,1]], D=diag(3,4), P⁻¹=[[1,−1],[0,1]]. PD^3P⁻¹ has upper-right entry 4^3−3^3=37.</p><p><b>Answer: 37</b></p><h4>Example 3</h4><p>A=[[3,1],[0,4]]. Find entry (1,2) of A^4 using diagonalisation.</p><p>P=[[1,1],[0,1]], D=diag(3,4), P⁻¹=[[1,−1],[0,1]]. PD^4P⁻¹ has upper-right entry 4^4−3^4=175.</p><p><b>Answer: 175</b></p><h4>Example 4</h4><p>A=[[4,1],[0,5]]. Find entry (1,2) of A^2 using diagonalisation.</p><p>P=[[1,1],[0,1]], D=diag(4,5), P⁻¹=[[1,−1],[0,1]]. PD^2P⁻¹ has upper-right entry 5^2−4^2=9.</p><p><b>Answer: 9</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>Repeated eigenvalues do not guarantee diagonalisation; check the dimension of eigenspaces.</li></ul><h3>05 · Independent practice</h3><p>Identify domains and assumptions, choose the appropriate mathematical method, and verify the result by substitution or an independent calculation. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>对角化</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：对角化</li></ul><h3>02 · 核心知识与推导思路</h3><h4>20.3 对角化</h4><p>若 A 有一组特征向量基，将其作为 P 的列，对应特征值放在 D 的对角线。由 AP=PD 得 A=PDP⁻¹，幂运算化为对角元素乘方。不同特征值对应的特征向量线性无关。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(A=PDP^{-1},\\quad A^n=PD^nP^{-1}\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>A=[[3,1],[0,4]]，用对角化求 A^2 的 (1,2) 元。</p><p>P=[[1,1],[0,1]]，D=diag(3,4)，P⁻¹=[[1,−1],[0,1]]。由 PD^2P⁻¹ 得右上元 4^2−3^2=7。</p><p><b>答案: 7</b></p><h4>例题 2</h4><p>A=[[3,1],[0,4]]，用对角化求 A^3 的 (1,2) 元。</p><p>P=[[1,1],[0,1]]，D=diag(3,4)，P⁻¹=[[1,−1],[0,1]]。由 PD^3P⁻¹ 得右上元 4^3−3^3=37。</p><p><b>答案: 37</b></p><h4>例题 3</h4><p>A=[[3,1],[0,4]]，用对角化求 A^4 的 (1,2) 元。</p><p>P=[[1,1],[0,1]]，D=diag(3,4)，P⁻¹=[[1,−1],[0,1]]。由 PD^4P⁻¹ 得右上元 4^4−3^4=175。</p><p><b>答案: 175</b></p><h4>例题 4</h4><p>A=[[4,1],[0,5]]，用对角化求 A^2 的 (1,2) 元。</p><p>P=[[1,1],[0,1]]，D=diag(4,5)，P⁻¹=[[1,−1],[0,1]]。由 PD^2P⁻¹ 得右上元 5^2−4^2=9。</p><p><b>答案: 9</b></p><h3>04 · 易错点与建模假设</h3><ul><li>重特征值不保证可对角化，必须检查特征空间维数。</li></ul><h3>05 · 自主练习</h3><p>明确数学定义域及条件，选择适当方法，通过代入或独立计算检验结果。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c20-t03-q01",
      "question": {
        "en": "A=[[8,1],[0,9]]. Find entry (1,2) of A^3 using diagonalisation.",
        "zh": "A=[[8,1],[0,9]]，用对角化求 A^3 的 (1,2) 元。"
      },
      "options": [
        {
          "en": "325.5",
          "zh": "325.5"
        },
        {
          "en": "217",
          "zh": "217"
        },
        {
          "en": "271.25",
          "zh": "271.25"
        },
        {
          "en": "162.75",
          "zh": "162.75"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "P=[[1,1],[0,1]], D=diag(8,9), P⁻¹=[[1,−1],[0,1]]. PD^3P⁻¹ has upper-right entry 9^3−8^3=217.",
        "zh": "P=[[1,1],[0,1]]，D=diag(8,9)，P⁻¹=[[1,−1],[0,1]]。由 PD^3P⁻¹ 得右上元 9^3−8^3=217。"
      }
    },
    {
      "id": "c20-t03-q02",
      "question": {
        "en": "A=[[8,1],[0,9]]. Find entry (1,2) of A^4 using diagonalisation.",
        "zh": "A=[[8,1],[0,9]]，用对角化求 A^4 的 (1,2) 元。"
      },
      "options": [
        {
          "en": "3081.25",
          "zh": "3081.25"
        },
        {
          "en": "2465",
          "zh": "2465"
        },
        {
          "en": "1848.75",
          "zh": "1848.75"
        },
        {
          "en": "3697.5",
          "zh": "3697.5"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "P=[[1,1],[0,1]], D=diag(8,9), P⁻¹=[[1,−1],[0,1]]. PD^4P⁻¹ has upper-right entry 9^4−8^4=2465.",
        "zh": "P=[[1,1],[0,1]]，D=diag(8,9)，P⁻¹=[[1,−1],[0,1]]。由 PD^4P⁻¹ 得右上元 9^4−8^4=2465。"
      }
    },
    {
      "id": "c20-t03-q03",
      "question": {
        "en": "A=[[9,1],[0,10]]. Find entry (1,2) of A^2 using diagonalisation.",
        "zh": "A=[[9,1],[0,10]]，用对角化求 A^2 的 (1,2) 元。"
      },
      "options": [
        {
          "en": "14.25",
          "zh": "14.25"
        },
        {
          "en": "19",
          "zh": "19"
        },
        {
          "en": "28.5",
          "zh": "28.5"
        },
        {
          "en": "23.75",
          "zh": "23.75"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "P=[[1,1],[0,1]], D=diag(9,10), P⁻¹=[[1,−1],[0,1]]. PD^2P⁻¹ has upper-right entry 10^2−9^2=19.",
        "zh": "P=[[1,1],[0,1]]，D=diag(9,10)，P⁻¹=[[1,−1],[0,1]]。由 PD^2P⁻¹ 得右上元 10^2−9^2=19。"
      }
    },
    {
      "id": "c20-t03-q04",
      "question": {
        "en": "A=[[9,1],[0,10]]. Find entry (1,2) of A^3 using diagonalisation.",
        "zh": "A=[[9,1],[0,10]]，用对角化求 A^3 的 (1,2) 元。"
      },
      "options": [
        {
          "en": "271",
          "zh": "271"
        },
        {
          "en": "203.25",
          "zh": "203.25"
        },
        {
          "en": "338.75",
          "zh": "338.75"
        },
        {
          "en": "406.5",
          "zh": "406.5"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "P=[[1,1],[0,1]], D=diag(9,10), P⁻¹=[[1,−1],[0,1]]. PD^3P⁻¹ has upper-right entry 10^3−9^3=271.",
        "zh": "P=[[1,1],[0,1]]，D=diag(9,10)，P⁻¹=[[1,−1],[0,1]]。由 PD^3P⁻¹ 得右上元 10^3−9^3=271。"
      }
    },
    {
      "id": "c20-t03-q05",
      "question": {
        "en": "A=[[9,1],[0,10]]. Find entry (1,2) of A^4 using diagonalisation.",
        "zh": "A=[[9,1],[0,10]]，用对角化求 A^4 的 (1,2) 元。"
      },
      "options": [
        {
          "en": "4298.75",
          "zh": "4298.75"
        },
        {
          "en": "2579.25",
          "zh": "2579.25"
        },
        {
          "en": "3439",
          "zh": "3439"
        },
        {
          "en": "5158.5",
          "zh": "5158.5"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "P=[[1,1],[0,1]], D=diag(9,10), P⁻¹=[[1,−1],[0,1]]. PD^4P⁻¹ has upper-right entry 10^4−9^4=3439.",
        "zh": "P=[[1,1],[0,1]]，D=diag(9,10)，P⁻¹=[[1,−1],[0,1]]。由 PD^4P⁻¹ 得右上元 10^4−9^4=3439。"
      }
    },
    {
      "id": "c20-t03-q06",
      "question": {
        "en": "A=[[10,1],[0,11]]. Find entry (1,2) of A^2 using diagonalisation.",
        "zh": "A=[[10,1],[0,11]]，用对角化求 A^2 的 (1,2) 元。"
      },
      "options": [
        {
          "en": "26.25",
          "zh": "26.25"
        },
        {
          "en": "31.5",
          "zh": "31.5"
        },
        {
          "en": "21",
          "zh": "21"
        },
        {
          "en": "15.75",
          "zh": "15.75"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "P=[[1,1],[0,1]], D=diag(10,11), P⁻¹=[[1,−1],[0,1]]. PD^2P⁻¹ has upper-right entry 11^2−10^2=21.",
        "zh": "P=[[1,1],[0,1]]，D=diag(10,11)，P⁻¹=[[1,−1],[0,1]]。由 PD^2P⁻¹ 得右上元 11^2−10^2=21。"
      }
    },
    {
      "id": "c20-t03-q07",
      "question": {
        "en": "A=[[10,1],[0,11]]. Find entry (1,2) of A^3 using diagonalisation.",
        "zh": "A=[[10,1],[0,11]]，用对角化求 A^3 的 (1,2) 元。"
      },
      "options": [
        {
          "en": "331",
          "zh": "331"
        },
        {
          "en": "248.25",
          "zh": "248.25"
        },
        {
          "en": "413.75",
          "zh": "413.75"
        },
        {
          "en": "496.5",
          "zh": "496.5"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "P=[[1,1],[0,1]], D=diag(10,11), P⁻¹=[[1,−1],[0,1]]. PD^3P⁻¹ has upper-right entry 11^3−10^3=331.",
        "zh": "P=[[1,1],[0,1]]，D=diag(10,11)，P⁻¹=[[1,−1],[0,1]]。由 PD^3P⁻¹ 得右上元 11^3−10^3=331。"
      }
    },
    {
      "id": "c20-t03-q08",
      "question": {
        "en": "A=[[10,1],[0,11]]. Find entry (1,2) of A^4 using diagonalisation.",
        "zh": "A=[[10,1],[0,11]]，用对角化求 A^4 的 (1,2) 元。"
      },
      "options": [
        {
          "en": "5801.25",
          "zh": "5801.25"
        },
        {
          "en": "4641",
          "zh": "4641"
        },
        {
          "en": "6961.5",
          "zh": "6961.5"
        },
        {
          "en": "3480.75",
          "zh": "3480.75"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "P=[[1,1],[0,1]], D=diag(10,11), P⁻¹=[[1,−1],[0,1]]. PD^4P⁻¹ has upper-right entry 11^4−10^4=4641.",
        "zh": "P=[[1,1],[0,1]]，D=diag(10,11)，P⁻¹=[[1,−1],[0,1]]。由 PD^4P⁻¹ 得右上元 11^4−10^4=4641。"
      }
    },
    {
      "id": "c20-t03-q09",
      "question": {
        "en": "A=[[11,1],[0,12]]. Find entry (1,2) of A^2 using diagonalisation.",
        "zh": "A=[[11,1],[0,12]]，用对角化求 A^2 的 (1,2) 元。"
      },
      "options": [
        {
          "en": "28.75",
          "zh": "28.75"
        },
        {
          "en": "23",
          "zh": "23"
        },
        {
          "en": "17.25",
          "zh": "17.25"
        },
        {
          "en": "34.5",
          "zh": "34.5"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "P=[[1,1],[0,1]], D=diag(11,12), P⁻¹=[[1,−1],[0,1]]. PD^2P⁻¹ has upper-right entry 12^2−11^2=23.",
        "zh": "P=[[1,1],[0,1]]，D=diag(11,12)，P⁻¹=[[1,−1],[0,1]]。由 PD^2P⁻¹ 得右上元 12^2−11^2=23。"
      }
    },
    {
      "id": "c20-t03-q10",
      "question": {
        "en": "A=[[11,1],[0,12]]. Find entry (1,2) of A^3 using diagonalisation.",
        "zh": "A=[[11,1],[0,12]]，用对角化求 A^3 的 (1,2) 元。"
      },
      "options": [
        {
          "en": "397",
          "zh": "397"
        },
        {
          "en": "297.75",
          "zh": "297.75"
        },
        {
          "en": "595.5",
          "zh": "595.5"
        },
        {
          "en": "496.25",
          "zh": "496.25"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "P=[[1,1],[0,1]], D=diag(11,12), P⁻¹=[[1,−1],[0,1]]. PD^3P⁻¹ has upper-right entry 12^3−11^3=397.",
        "zh": "P=[[1,1],[0,1]]，D=diag(11,12)，P⁻¹=[[1,−1],[0,1]]。由 PD^3P⁻¹ 得右上元 12^3−11^3=397。"
      }
    },
    {
      "id": "c20-t03-q11",
      "question": {
        "en": "A=[[11,1],[0,12]]. Find entry (1,2) of A^4 using diagonalisation.",
        "zh": "A=[[11,1],[0,12]]，用对角化求 A^4 的 (1,2) 元。"
      },
      "options": [
        {
          "en": "9142.5",
          "zh": "9142.5"
        },
        {
          "en": "6095",
          "zh": "6095"
        },
        {
          "en": "7618.75",
          "zh": "7618.75"
        },
        {
          "en": "4571.25",
          "zh": "4571.25"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "P=[[1,1],[0,1]], D=diag(11,12), P⁻¹=[[1,−1],[0,1]]. PD^4P⁻¹ has upper-right entry 12^4−11^4=6095.",
        "zh": "P=[[1,1],[0,1]]，D=diag(11,12)，P⁻¹=[[1,−1],[0,1]]。由 PD^4P⁻¹ 得右上元 12^4−11^4=6095。"
      }
    },
    {
      "id": "c20-t03-q12",
      "question": {
        "en": "A=[[12,1],[0,13]]. Find entry (1,2) of A^2 using diagonalisation.",
        "zh": "A=[[12,1],[0,13]]，用对角化求 A^2 的 (1,2) 元。"
      },
      "options": [
        {
          "en": "37.5",
          "zh": "37.5"
        },
        {
          "en": "25",
          "zh": "25"
        },
        {
          "en": "31.25",
          "zh": "31.25"
        },
        {
          "en": "18.75",
          "zh": "18.75"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "P=[[1,1],[0,1]], D=diag(12,13), P⁻¹=[[1,−1],[0,1]]. PD^2P⁻¹ has upper-right entry 13^2−12^2=25.",
        "zh": "P=[[1,1],[0,1]]，D=diag(12,13)，P⁻¹=[[1,−1],[0,1]]。由 PD^2P⁻¹ 得右上元 13^2−12^2=25。"
      }
    },
    {
      "id": "c20-t03-q13",
      "question": {
        "en": "A=[[12,1],[0,13]]. Find entry (1,2) of A^3 using diagonalisation.",
        "zh": "A=[[12,1],[0,13]]，用对角化求 A^3 的 (1,2) 元。"
      },
      "options": [
        {
          "en": "586.25",
          "zh": "586.25"
        },
        {
          "en": "469",
          "zh": "469"
        },
        {
          "en": "703.5",
          "zh": "703.5"
        },
        {
          "en": "351.75",
          "zh": "351.75"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "P=[[1,1],[0,1]], D=diag(12,13), P⁻¹=[[1,−1],[0,1]]. PD^3P⁻¹ has upper-right entry 13^3−12^3=469.",
        "zh": "P=[[1,1],[0,1]]，D=diag(12,13)，P⁻¹=[[1,−1],[0,1]]。由 PD^3P⁻¹ 得右上元 13^3−12^3=469。"
      }
    },
    {
      "id": "c20-t03-q14",
      "question": {
        "en": "A=[[12,1],[0,13]]. Find entry (1,2) of A^4 using diagonalisation.",
        "zh": "A=[[12,1],[0,13]]，用对角化求 A^4 的 (1,2) 元。"
      },
      "options": [
        {
          "en": "7825",
          "zh": "7825"
        },
        {
          "en": "5868.75",
          "zh": "5868.75"
        },
        {
          "en": "11737.5",
          "zh": "11737.5"
        },
        {
          "en": "9781.25",
          "zh": "9781.25"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "P=[[1,1],[0,1]], D=diag(12,13), P⁻¹=[[1,−1],[0,1]]. PD^4P⁻¹ has upper-right entry 13^4−12^4=7825.",
        "zh": "P=[[1,1],[0,1]]，D=diag(12,13)，P⁻¹=[[1,−1],[0,1]]。由 PD^4P⁻¹ 得右上元 13^4−12^4=7825。"
      }
    },
    {
      "id": "c20-t03-q15",
      "question": {
        "en": "A=[[13,1],[0,14]]. Find entry (1,2) of A^2 using diagonalisation.",
        "zh": "A=[[13,1],[0,14]]，用对角化求 A^2 的 (1,2) 元。"
      },
      "options": [
        {
          "en": "27",
          "zh": "27"
        },
        {
          "en": "20.25",
          "zh": "20.25"
        },
        {
          "en": "40.5",
          "zh": "40.5"
        },
        {
          "en": "33.75",
          "zh": "33.75"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "P=[[1,1],[0,1]], D=diag(13,14), P⁻¹=[[1,−1],[0,1]]. PD^2P⁻¹ has upper-right entry 14^2−13^2=27.",
        "zh": "P=[[1,1],[0,1]]，D=diag(13,14)，P⁻¹=[[1,−1],[0,1]]。由 PD^2P⁻¹ 得右上元 14^2−13^2=27。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Diagonalisation",
        "zh": "1. 对角化"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A=[[15,1],[0,16]]. Find entry (1,2) of A^2 using diagonalisation.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>A=[[15,1],[0,16]]，用对角化求 A^2 的 (1,2) 元。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>P=[[1,1],[0,1]], D=diag(15,16), P⁻¹=[[1,−1],[0,1]]. PD^2P⁻¹ has upper-right entry 16^2−15^2=31.</p><p><b>Answer: 31</b></p>",
        "zh": "<p>P=[[1,1],[0,1]]，D=diag(15,16)，P⁻¹=[[1,−1],[0,1]]。由 PD^2P⁻¹ 得右上元 16^2−15^2=31。</p><p><b>答案：31</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Diagonalisation",
        "zh": "2. 对角化"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A=[[15,1],[0,16]]. Find entry (1,2) of A^3 using diagonalisation.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>A=[[15,1],[0,16]]，用对角化求 A^3 的 (1,2) 元。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>P=[[1,1],[0,1]], D=diag(15,16), P⁻¹=[[1,−1],[0,1]]. PD^3P⁻¹ has upper-right entry 16^3−15^3=721.</p><p><b>Answer: 721</b></p>",
        "zh": "<p>P=[[1,1],[0,1]]，D=diag(15,16)，P⁻¹=[[1,−1],[0,1]]。由 PD^3P⁻¹ 得右上元 16^3−15^3=721。</p><p><b>答案：721</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Diagonalisation",
        "zh": "3. 对角化"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A=[[15,1],[0,16]]. Find entry (1,2) of A^4 using diagonalisation.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>A=[[15,1],[0,16]]，用对角化求 A^4 的 (1,2) 元。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>P=[[1,1],[0,1]], D=diag(15,16), P⁻¹=[[1,−1],[0,1]]. PD^4P⁻¹ has upper-right entry 16^4−15^4=14911.</p><p><b>Answer: 14911</b></p>",
        "zh": "<p>P=[[1,1],[0,1]]，D=diag(15,16)，P⁻¹=[[1,−1],[0,1]]。由 PD^4P⁻¹ 得右上元 16^4−15^4=14911。</p><p><b>答案：14911</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Diagonalisation",
        "zh": "4. 对角化"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A=[[16,1],[0,17]]. Find entry (1,2) of A^2 using diagonalisation.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>A=[[16,1],[0,17]]，用对角化求 A^2 的 (1,2) 元。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>P=[[1,1],[0,1]], D=diag(16,17), P⁻¹=[[1,−1],[0,1]]. PD^2P⁻¹ has upper-right entry 17^2−16^2=33.</p><p><b>Answer: 33</b></p>",
        "zh": "<p>P=[[1,1],[0,1]]，D=diag(16,17)，P⁻¹=[[1,−1],[0,1]]。由 PD^2P⁻¹ 得右上元 17^2−16^2=33。</p><p><b>答案：33</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Diagonalisation",
        "zh": "5. 对角化"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A=[[16,1],[0,17]]. Find entry (1,2) of A^3 using diagonalisation.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>A=[[16,1],[0,17]]，用对角化求 A^3 的 (1,2) 元。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>P=[[1,1],[0,1]], D=diag(16,17), P⁻¹=[[1,−1],[0,1]]. PD^3P⁻¹ has upper-right entry 17^3−16^3=817.</p><p><b>Answer: 817</b></p>",
        "zh": "<p>P=[[1,1],[0,1]]，D=diag(16,17)，P⁻¹=[[1,−1],[0,1]]。由 PD^3P⁻¹ 得右上元 17^3−16^3=817。</p><p><b>答案：817</b></p>"
      }
    }
  ],
  "references": []
};
