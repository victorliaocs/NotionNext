window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c04-t03"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c04-t05). It is not this FP1 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c04-t05）视频，并非本节 FP1 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Determinants · Explore 1",
        "zh": "行列式 · 探究 1"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Eight adjustable scenarios with mathematical visualisation and worked reasoning.",
        "zh": "八组可切换参数情境，配数学图形及计算推理。"
      }
    },
    {
      "title": {
        "en": "Determinants · Explore 2",
        "zh": "行列式 · 探究 2"
      },
      "src": "lab02.html",
      "embed": true,
      "description": {
        "en": "Eight adjustable scenarios with mathematical visualisation and worked reasoning.",
        "zh": "八组可切换参数情境，配数学图形及计算推理。"
      }
    }
  ],
  "notes": {
    "en": "<h2>Determinants</h2><h3>01 · Learning objectives</h3><ul><li>Explain and apply Determinants.</li></ul><h3>02 · Core concepts and derivation</h3><h4>4.3 Determinants</h4><p>For 2×2 matrices the determinant is ad−bc. For 3×3 matrices use cofactor expansion, with alternating signs. Determinants multiply and measure signed area or volume scaling.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\det A=\\sum_j(-1)^{i+j}a_{ij}M_{ij},\\quad\\det(AB)=\\det A\\det B\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Find det A for A=[2, 1; 1, 3].</p><p>ad−bc=2·3−1·1=5.</p><p><b>Answer: 5</b></p><h4>Example 2</h4><p>Find det M for M=[3, 1, 1; 1, 3, 0; 1, 1, 2].</p><p>Expand along row 1: 3·6−1·2+1·(-2)=14.</p><p><b>Answer: 14</b></p><h4>Example 3</h4><p>A=[4, 1; 1, 5], B=[1, 2; 4, 1]. Find det(AB).</p><p>det A=19, det B=-7; multiply to obtain -133.</p><p><b>Answer: -133</b></p><h4>Example 4</h4><p>Find det M for M=[6, 1, 1; 1, 6, 0; 1, 1, 2].</p><p>Expand along row 1: 6·12−1·2+1·(-5)=65.</p><p><b>Answer: 65</b></p><h3>04 · Common errors</h3><ul><li>Swapping two rows changes the sign of the determinant.</li></ul><h3>05 · Independent practice</h3><p>Try the two learning modes: interactive exploration and one-question-at-a-time mastery practice. Then complete the original exam-style questions without looking at the solutions. Source alignment: textbook contents only.</p>",
    "zh": "<h2>行列式</h2><h3>01 · 学习目标</h3><ul><li>理解并运用行列式。</li></ul><h3>02 · 核心知识与推导思路</h3><h4>4.3 行列式</h4><p>二阶行列式为 ad−bc；三阶行列式可按余子式展开，符号交替。行列式满足乘法性质，表示有向面积或体积缩放。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0\">\\(\\det A=\\sum_j(-1)^{i+j}a_{ij}M_{ij},\\quad\\det(AB)=\\det A\\det B\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>求 A=[2, 1; 1, 3] 的行列式。</p><p>ad−bc=2·3−1·1=5。</p><p><b>答案: 5</b></p><h4>例题 2</h4><p>求 M=[3, 1, 1; 1, 3, 0; 1, 1, 2] 的行列式。</p><p>按第一行展开：3·6−1·2+1·(-2)=14。</p><p><b>答案: 14</b></p><h4>例题 3</h4><p>A=[4, 1; 1, 5], B=[1, 2; 4, 1]。求 det(AB)。</p><p>det A=19，det B=-7；相乘得 -133。</p><p><b>答案: -133</b></p><h4>例题 4</h4><p>求 M=[6, 1, 1; 1, 6, 0; 1, 1, 2] 的行列式。</p><p>按第一行展开：6·12−1·2+1·(-5)=65。</p><p><b>答案: 65</b></p><h3>04 · 常见错误</h3><ul><li>交换两行使行列式变号。</li></ul><h3>05 · 自主练习</h3><p>先通过互动实验探究，再逐题完成错题循环测评。独立做完原创考试风格练习后再看解析。教材依据仅为所提供的目录。</p>"
  },
  "quiz": [
    {
      "id": "c04-t03-q01",
      "question": {
        "en": "What happens to det A when two rows are swapped?",
        "zh": "交换两行，行列式如何变化？"
      },
      "options": [
        {
          "en": "Doubles",
          "zh": "加倍"
        },
        {
          "en": "Changes sign",
          "zh": "变号"
        },
        {
          "en": "Unchanged",
          "zh": "不变"
        },
        {
          "en": "Becomes zero",
          "zh": "变零"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "For 2×2 matrices the determinant is ad−bc. For 3×3 matrices use cofactor expansion, with alternating signs. Determinants multiply and measure signed area or volume scaling. Swapping two rows changes the sign of the determinant.",
        "zh": "二阶行列式为 ad−bc；三阶行列式可按余子式展开，符号交替。行列式满足乘法性质，表示有向面积或体积缩放。 交换两行使行列式变号。"
      }
    },
    {
      "id": "c04-t03-q02",
      "question": {
        "en": "Find det A for A=[8, 1; 1, 9].",
        "zh": "求 A=[8, 1; 1, 9] 的行列式。"
      },
      "options": [
        {
          "en": "-71",
          "zh": "-71"
        },
        {
          "en": "72",
          "zh": "72"
        },
        {
          "en": "71",
          "zh": "71"
        },
        {
          "en": "70",
          "zh": "70"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "ad−bc=8·9−1·1=71.",
        "zh": "ad−bc=8·9−1·1=71。"
      }
    },
    {
      "id": "c04-t03-q03",
      "question": {
        "en": "Find det M for M=[2, 2, 1; 1, 2, 0; 2, 1, 2].",
        "zh": "求 M=[2, 2, 1; 1, 2, 0; 2, 1, 2] 的行列式。"
      },
      "options": [
        {
          "en": "1",
          "zh": "1"
        },
        {
          "en": "0",
          "zh": "0"
        },
        {
          "en": "2",
          "zh": "2"
        },
        {
          "en": "-1",
          "zh": "-1"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Expand along row 1: 2·4−2·2+1·(-3)=1.",
        "zh": "按第一行展开：2·4−2·2+1·(-3)=1。"
      }
    },
    {
      "id": "c04-t03-q04",
      "question": {
        "en": "A=[3, 2; 1, 4], B=[2, 2; 3, 1]. Find det(AB).",
        "zh": "A=[3, 2; 1, 4], B=[2, 2; 3, 1]。求 det(AB)。"
      },
      "options": [
        {
          "en": "-41",
          "zh": "-41"
        },
        {
          "en": "40",
          "zh": "40"
        },
        {
          "en": "-39",
          "zh": "-39"
        },
        {
          "en": "-40",
          "zh": "-40"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "det A=10, det B=-4; multiply to obtain -40.",
        "zh": "det A=10，det B=-4；相乘得 -40。"
      }
    },
    {
      "id": "c04-t03-q05",
      "question": {
        "en": "Find det A for A=[4, 2; 1, 5].",
        "zh": "求 A=[4, 2; 1, 5] 的行列式。"
      },
      "options": [
        {
          "en": "-18",
          "zh": "-18"
        },
        {
          "en": "17",
          "zh": "17"
        },
        {
          "en": "18",
          "zh": "18"
        },
        {
          "en": "19",
          "zh": "19"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "ad−bc=4·5−2·1=18.",
        "zh": "ad−bc=4·5−2·1=18。"
      }
    },
    {
      "id": "c04-t03-q06",
      "question": {
        "en": "Find det M for M=[5, 2, 1; 1, 5, 0; 2, 1, 2].",
        "zh": "求 M=[5, 2, 1; 1, 5, 0; 2, 1, 2] 的行列式。"
      },
      "options": [
        {
          "en": "36",
          "zh": "36"
        },
        {
          "en": "38",
          "zh": "38"
        },
        {
          "en": "37",
          "zh": "37"
        },
        {
          "en": "-37",
          "zh": "-37"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Expand along row 1: 5·10−2·2+1·(-9)=37.",
        "zh": "按第一行展开：5·10−2·2+1·(-9)=37。"
      }
    },
    {
      "id": "c04-t03-q07",
      "question": {
        "en": "A=[6, 2; 1, 7], B=[2, 2; 6, 1]. Find det(AB).",
        "zh": "A=[6, 2; 1, 7], B=[2, 2; 6, 1]。求 det(AB)。"
      },
      "options": [
        {
          "en": "-401",
          "zh": "-401"
        },
        {
          "en": "-399",
          "zh": "-399"
        },
        {
          "en": "400",
          "zh": "400"
        },
        {
          "en": "-400",
          "zh": "-400"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "det A=40, det B=-10; multiply to obtain -400.",
        "zh": "det A=40，det B=-10；相乘得 -400。"
      }
    },
    {
      "id": "c04-t03-q08",
      "question": {
        "en": "Find det A for A=[7, 2; 1, 8].",
        "zh": "求 A=[7, 2; 1, 8] 的行列式。"
      },
      "options": [
        {
          "en": "53",
          "zh": "53"
        },
        {
          "en": "54",
          "zh": "54"
        },
        {
          "en": "-54",
          "zh": "-54"
        },
        {
          "en": "55",
          "zh": "55"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "ad−bc=7·8−2·1=54.",
        "zh": "ad−bc=7·8−2·1=54。"
      }
    },
    {
      "id": "c04-t03-q09",
      "question": {
        "en": "Find det M for M=[8, 2, 1; 1, 8, 0; 2, 1, 2].",
        "zh": "求 M=[8, 2, 1; 1, 8, 0; 2, 1, 2] 的行列式。"
      },
      "options": [
        {
          "en": "109",
          "zh": "109"
        },
        {
          "en": "110",
          "zh": "110"
        },
        {
          "en": "108",
          "zh": "108"
        },
        {
          "en": "-109",
          "zh": "-109"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Expand along row 1: 8·16−2·2+1·(-15)=109.",
        "zh": "按第一行展开：8·16−2·2+1·(-15)=109。"
      }
    },
    {
      "id": "c04-t03-q10",
      "question": {
        "en": "A=[2, 3; 1, 3], B=[3, 2; 2, 1]. Find det(AB).",
        "zh": "A=[2, 3; 1, 3], B=[3, 2; 2, 1]。求 det(AB)。"
      },
      "options": [
        {
          "en": "-3",
          "zh": "-3"
        },
        {
          "en": "-4",
          "zh": "-4"
        },
        {
          "en": "-2",
          "zh": "-2"
        },
        {
          "en": "3",
          "zh": "3"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "det A=3, det B=-1; multiply to obtain -3.",
        "zh": "det A=3，det B=-1；相乘得 -3。"
      }
    },
    {
      "id": "c04-t03-q11",
      "question": {
        "en": "Find det A for A=[3, 3; 1, 4].",
        "zh": "求 A=[3, 3; 1, 4] 的行列式。"
      },
      "options": [
        {
          "en": "9",
          "zh": "9"
        },
        {
          "en": "10",
          "zh": "10"
        },
        {
          "en": "8",
          "zh": "8"
        },
        {
          "en": "-9",
          "zh": "-9"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "ad−bc=3·4−3·1=9.",
        "zh": "ad−bc=3·4−3·1=9。"
      }
    },
    {
      "id": "c04-t03-q12",
      "question": {
        "en": "Find det M for M=[4, 3, 1; 1, 4, 0; 3, 1, 2].",
        "zh": "求 M=[4, 3, 1; 1, 4, 0; 3, 1, 2] 的行列式。"
      },
      "options": [
        {
          "en": "14",
          "zh": "14"
        },
        {
          "en": "15",
          "zh": "15"
        },
        {
          "en": "-15",
          "zh": "-15"
        },
        {
          "en": "16",
          "zh": "16"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Expand along row 1: 4·8−3·2+1·(-11)=15.",
        "zh": "按第一行展开：4·8−3·2+1·(-11)=15。"
      }
    },
    {
      "id": "c04-t03-q13",
      "question": {
        "en": "A=[5, 3; 1, 6], B=[3, 2; 5, 1]. Find det(AB).",
        "zh": "A=[5, 3; 1, 6], B=[3, 2; 5, 1]。求 det(AB)。"
      },
      "options": [
        {
          "en": "-189",
          "zh": "-189"
        },
        {
          "en": "-188",
          "zh": "-188"
        },
        {
          "en": "-190",
          "zh": "-190"
        },
        {
          "en": "189",
          "zh": "189"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "det A=27, det B=-7; multiply to obtain -189.",
        "zh": "det A=27，det B=-7；相乘得 -189。"
      }
    },
    {
      "id": "c04-t03-q14",
      "question": {
        "en": "Find det A for A=[6, 3; 1, 7].",
        "zh": "求 A=[6, 3; 1, 7] 的行列式。"
      },
      "options": [
        {
          "en": "40",
          "zh": "40"
        },
        {
          "en": "38",
          "zh": "38"
        },
        {
          "en": "-39",
          "zh": "-39"
        },
        {
          "en": "39",
          "zh": "39"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "ad−bc=6·7−3·1=39.",
        "zh": "ad−bc=6·7−3·1=39。"
      }
    },
    {
      "id": "c04-t03-q15",
      "question": {
        "en": "Find det M for M=[7, 3, 1; 1, 7, 0; 3, 1, 2].",
        "zh": "求 M=[7, 3, 1; 1, 7, 0; 3, 1, 2] 的行列式。"
      },
      "options": [
        {
          "en": "71",
          "zh": "71"
        },
        {
          "en": "-72",
          "zh": "-72"
        },
        {
          "en": "73",
          "zh": "73"
        },
        {
          "en": "72",
          "zh": "72"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Expand along row 1: 7·14−3·2+1·(-20)=72.",
        "zh": "按第一行展开：7·14−3·2+1·(-20)=72。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Determinants",
        "zh": "1. 行列式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find det M for M=[5, 5, 1; 1, 5, 0; 5, 1, 2].</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求 M=[5, 5, 1; 1, 5, 0; 5, 1, 2] 的行列式。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\det A=\\sum_j(-1)^{i+j}a_{ij}M_{ij},\\quad\\det(AB)=\\det A\\det B\\)</p><p>Expand along row 1: 5·10−5·2+1·(-24)=16.</p><p><b>Answer: 16</b></p>",
        "zh": "<p><b>方法:</b> \\(\\det A=\\sum_j(-1)^{i+j}a_{ij}M_{ij},\\quad\\det(AB)=\\det A\\det B\\)</p><p>按第一行展开：5·10−5·2+1·(-24)=16。</p><p><b>答案: 16</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Determinants",
        "zh": "2. 行列式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A=[6, 5; 1, 7], B=[5, 2; 6, 1]. Find det(AB).</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>A=[6, 5; 1, 7], B=[5, 2; 6, 1]。求 det(AB)。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\det A=\\sum_j(-1)^{i+j}a_{ij}M_{ij},\\quad\\det(AB)=\\det A\\det B\\)</p><p>det A=37, det B=-7; multiply to obtain -259.</p><p><b>Answer: -259</b></p>",
        "zh": "<p><b>方法:</b> \\(\\det A=\\sum_j(-1)^{i+j}a_{ij}M_{ij},\\quad\\det(AB)=\\det A\\det B\\)</p><p>det A=37，det B=-7；相乘得 -259。</p><p><b>答案: -259</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Determinants",
        "zh": "3. 行列式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find det A for A=[7, 5; 1, 8].</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求 A=[7, 5; 1, 8] 的行列式。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\det A=\\sum_j(-1)^{i+j}a_{ij}M_{ij},\\quad\\det(AB)=\\det A\\det B\\)</p><p>ad−bc=7·8−5·1=51.</p><p><b>Answer: 51</b></p>",
        "zh": "<p><b>方法:</b> \\(\\det A=\\sum_j(-1)^{i+j}a_{ij}M_{ij},\\quad\\det(AB)=\\det A\\det B\\)</p><p>ad−bc=7·8−5·1=51。</p><p><b>答案: 51</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Determinants",
        "zh": "4. 行列式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Find det M for M=[8, 5, 1; 1, 8, 0; 5, 1, 2].</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>求 M=[8, 5, 1; 1, 8, 0; 5, 1, 2] 的行列式。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\det A=\\sum_j(-1)^{i+j}a_{ij}M_{ij},\\quad\\det(AB)=\\det A\\det B\\)</p><p>Expand along row 1: 8·16−5·2+1·(-39)=79.</p><p><b>Answer: 79</b></p>",
        "zh": "<p><b>方法:</b> \\(\\det A=\\sum_j(-1)^{i+j}a_{ij}M_{ij},\\quad\\det(AB)=\\det A\\det B\\)</p><p>按第一行展开：8·16−5·2+1·(-39)=79。</p><p><b>答案: 79</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Determinants",
        "zh": "5. 行列式"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A=[2, 1; 1, 3], B=[1, 2; 2, 1]. Find det(AB).</p><p>Show your method and justify your answer.</p>",
        "zh": "<p>A=[2, 1; 1, 3], B=[1, 2; 2, 1]。求 det(AB)。</p><p>展示计算过程并说明理由。</p>"
      },
      "solutionHtml": {
        "en": "<p><b>Method:</b> \\(\\det A=\\sum_j(-1)^{i+j}a_{ij}M_{ij},\\quad\\det(AB)=\\det A\\det B\\)</p><p>det A=5, det B=-3; multiply to obtain -15.</p><p><b>Answer: -15</b></p>",
        "zh": "<p><b>方法:</b> \\(\\det A=\\sum_j(-1)^{i+j}a_{ij}M_{ij},\\quad\\det(AB)=\\det A\\det B\\)</p><p>det A=5，det B=-3；相乘得 -15。</p><p><b>答案: -15</b></p>"
      }
    }
  ],
  "references": []
};
