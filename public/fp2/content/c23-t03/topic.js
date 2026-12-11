window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c23-t03"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c06-t02); NOT this FP2 lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c06-t02）视频，并非本节 FP2 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "The roots of unity · Explore 1",
        "zh": "单位根 · 探究 1"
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
        "en": "The roots of unity · Explore 2",
        "zh": "单位根 · 探究 2"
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
    "en": "<h2>The roots of unity</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving The roots of unity</li></ul><h3>02 · Core concepts and derivation</h3><h4>23.3 The roots of unity</h4><p>The n roots of z^n=1 lie at equal angular intervals on the unit circle. For n&gt;1 their sum is zero by the geometric series formula. More generally the roots of z^n=w have modulus |w|^(1/n) and arguments (arg w+2πk)/n.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(z_k=e^{2\\pi ik/n},\\quad k=0,1,\\ldots,n-1,\\quad\\sum_{k=0}^{n-1}z_k=0\\ (n&gt;1)\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>The 5th roots of unity are indexed by k=0,…,4 counterclockwise from 1. Find the argument in radians (in [0,2π)) of z_1.</p><p>z_k=cos(2πk/5)+i sin(2πk/5). At k=1, the requested value is 1.2566.</p><p><b>Answer: 1.2566</b></p><h4>Example 2</h4><p>The 5th roots of unity are indexed by k=0,…,4 counterclockwise from 1. Find the real part of z_2.</p><p>z_k=cos(2πk/5)+i sin(2πk/5). At k=2, the requested value is -0.809.</p><p><b>Answer: -0.809</b></p><h4>Example 3</h4><p>The 5th roots of unity are indexed by k=0,…,4 counterclockwise from 1. Find the imaginary part of z_3.</p><p>z_k=cos(2πk/5)+i sin(2πk/5). At k=3, the requested value is -0.5878.</p><p><b>Answer: -0.5878</b></p><h4>Example 4</h4><p>The 6th roots of unity are indexed by k=0,…,5 counterclockwise from 1. Find the argument in radians (in [0,2π)) of z_1.</p><p>z_k=cos(2πk/6)+i sin(2πk/6). At k=1, the requested value is 1.0472.</p><p><b>Answer: 1.0472</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>List exactly n distinct roots for nonzero w, not just the principal root.</li></ul><h3>05 · Independent practice</h3><p>Identify domains and assumptions, choose the appropriate mathematical method, and verify the result by substitution or an independent calculation. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>单位根</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：单位根</li></ul><h3>02 · 核心知识与推导思路</h3><h4>23.3 单位根</h4><p>z^n=1 的 n 个根均匀分布在单位圆上；n&gt;1 时由等比求和知其和为零。一般 z^n=w 的根模长为 |w|^(1/n)，辐角为 (arg w+2πk)/n。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(z_k=e^{2\\pi ik/n},\\quad k=0,1,\\ldots,n-1,\\quad\\sum_{k=0}^{n-1}z_k=0\\ (n&gt;1)\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>将 5 次单位根从 1 开始逆时针编号 k=0,…,4，求 z_1 的辐角（弧度，[0,2π)）。</p><p>单位根辐角为 2πk/n，代入 k=1 得 1.2566。</p><p><b>答案: 1.2566</b></p><h4>例题 2</h4><p>将 5 次单位根从 1 开始逆时针编号 k=0,…,4，求 z_2 的实部。</p><p>单位根辐角为 2πk/n，代入 k=2 得 -0.809。</p><p><b>答案: -0.809</b></p><h4>例题 3</h4><p>将 5 次单位根从 1 开始逆时针编号 k=0,…,4，求 z_3 的虚部。</p><p>单位根辐角为 2πk/n，代入 k=3 得 -0.5878。</p><p><b>答案: -0.5878</b></p><h4>例题 4</h4><p>将 6 次单位根从 1 开始逆时针编号 k=0,…,5，求 z_1 的辐角（弧度，[0,2π)）。</p><p>单位根辐角为 2πk/n，代入 k=1 得 1.0472。</p><p><b>答案: 1.0472</b></p><h3>04 · 易错点与建模假设</h3><ul><li>非零 w 的 n 次方根恰有 n 个不同根，不能只给主根。</li></ul><h3>05 · 自主练习</h3><p>明确数学定义域及条件，选择适当方法，通过代入或独立计算检验结果。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c23-t03-q01",
      "question": {
        "en": "The 10th roots of unity are indexed by k=0,…,9 counterclockwise from 1. Find the real part of z_2. (Choose the closest value.)",
        "zh": "将 10 次单位根从 1 开始逆时针编号 k=0,…,9，求 z_2 的实部。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.809",
          "zh": "0.809"
        },
        {
          "en": "0.559",
          "zh": "0.559"
        },
        {
          "en": "0.059",
          "zh": "0.059"
        },
        {
          "en": "0.309",
          "zh": "0.309"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "z_k=cos(2πk/10)+i sin(2πk/10). At k=2, the requested value is 0.309.",
        "zh": "单位根辐角为 2πk/n，代入 k=2 得 0.309。"
      }
    },
    {
      "id": "c23-t03-q02",
      "question": {
        "en": "The 10th roots of unity are indexed by k=0,…,9 counterclockwise from 1. Find the imaginary part of z_3. (Choose the closest value.)",
        "zh": "将 10 次单位根从 1 开始逆时针编号 k=0,…,9，求 z_3 的虚部。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.7011",
          "zh": "0.7011"
        },
        {
          "en": "0.9511",
          "zh": "0.9511"
        },
        {
          "en": "1.2011",
          "zh": "1.2011"
        },
        {
          "en": "1.4511",
          "zh": "1.4511"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "z_k=cos(2πk/10)+i sin(2πk/10). At k=3, the requested value is 0.9511.",
        "zh": "单位根辐角为 2πk/n，代入 k=3 得 0.9511。"
      }
    },
    {
      "id": "c23-t03-q03",
      "question": {
        "en": "The 11th roots of unity are indexed by k=0,…,10 counterclockwise from 1. Find the argument in radians (in [0,2π)) of z_1. (Choose the closest value.)",
        "zh": "将 11 次单位根从 1 开始逆时针编号 k=0,…,10，求 z_1 的辐角（弧度，[0,2π)）。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.8212",
          "zh": "0.8212"
        },
        {
          "en": "0.5712",
          "zh": "0.5712"
        },
        {
          "en": "1.0712",
          "zh": "1.0712"
        },
        {
          "en": "0.3212",
          "zh": "0.3212"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "z_k=cos(2πk/11)+i sin(2πk/11). At k=1, the requested value is 0.5712.",
        "zh": "单位根辐角为 2πk/n，代入 k=1 得 0.5712。"
      }
    },
    {
      "id": "c23-t03-q04",
      "question": {
        "en": "The 11th roots of unity are indexed by k=0,…,10 counterclockwise from 1. Find the real part of z_2. (Choose the closest value.)",
        "zh": "将 11 次单位根从 1 开始逆时针编号 k=0,…,10，求 z_2 的实部。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.1654",
          "zh": "0.1654"
        },
        {
          "en": "0.4154",
          "zh": "0.4154"
        },
        {
          "en": "0.6654",
          "zh": "0.6654"
        },
        {
          "en": "0.9154",
          "zh": "0.9154"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "z_k=cos(2πk/11)+i sin(2πk/11). At k=2, the requested value is 0.4154.",
        "zh": "单位根辐角为 2πk/n，代入 k=2 得 0.4154。"
      }
    },
    {
      "id": "c23-t03-q05",
      "question": {
        "en": "The 11th roots of unity are indexed by k=0,…,10 counterclockwise from 1. Find the imaginary part of z_3. (Choose the closest value.)",
        "zh": "将 11 次单位根从 1 开始逆时针编号 k=0,…,10，求 z_3 的虚部。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1.2398",
          "zh": "1.2398"
        },
        {
          "en": "1.4898",
          "zh": "1.4898"
        },
        {
          "en": "0.9898",
          "zh": "0.9898"
        },
        {
          "en": "0.7398",
          "zh": "0.7398"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "z_k=cos(2πk/11)+i sin(2πk/11). At k=3, the requested value is 0.9898.",
        "zh": "单位根辐角为 2πk/n，代入 k=3 得 0.9898。"
      }
    },
    {
      "id": "c23-t03-q06",
      "question": {
        "en": "The 12th roots of unity are indexed by k=0,…,11 counterclockwise from 1. Find the argument in radians (in [0,2π)) of z_1. (Choose the closest value.)",
        "zh": "将 12 次单位根从 1 开始逆时针编号 k=0,…,11，求 z_1 的辐角（弧度，[0,2π)）。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1.0236",
          "zh": "1.0236"
        },
        {
          "en": "0.7736",
          "zh": "0.7736"
        },
        {
          "en": "0.5236",
          "zh": "0.5236"
        },
        {
          "en": "0.2736",
          "zh": "0.2736"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "z_k=cos(2πk/12)+i sin(2πk/12). At k=1, the requested value is 0.5236.",
        "zh": "单位根辐角为 2πk/n，代入 k=1 得 0.5236。"
      }
    },
    {
      "id": "c23-t03-q07",
      "question": {
        "en": "The 12th roots of unity are indexed by k=0,…,11 counterclockwise from 1. Find the real part of z_2.",
        "zh": "将 12 次单位根从 1 开始逆时针编号 k=0,…,11，求 z_2 的实部。"
      },
      "options": [
        {
          "en": "0.5",
          "zh": "0.5"
        },
        {
          "en": "0.75",
          "zh": "0.75"
        },
        {
          "en": "0.25",
          "zh": "0.25"
        },
        {
          "en": "1",
          "zh": "1"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "z_k=cos(2πk/12)+i sin(2πk/12). At k=2, the requested value is 0.5.",
        "zh": "单位根辐角为 2πk/n，代入 k=2 得 0.5。"
      }
    },
    {
      "id": "c23-t03-q08",
      "question": {
        "en": "The 12th roots of unity are indexed by k=0,…,11 counterclockwise from 1. Find the imaginary part of z_3.",
        "zh": "将 12 次单位根从 1 开始逆时针编号 k=0,…,11，求 z_3 的虚部。"
      },
      "options": [
        {
          "en": "0.75",
          "zh": "0.75"
        },
        {
          "en": "1.5",
          "zh": "1.5"
        },
        {
          "en": "1",
          "zh": "1"
        },
        {
          "en": "1.25",
          "zh": "1.25"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "z_k=cos(2πk/12)+i sin(2πk/12). At k=3, the requested value is 1.",
        "zh": "单位根辐角为 2πk/n，代入 k=3 得 1。"
      }
    },
    {
      "id": "c23-t03-q09",
      "question": {
        "en": "The 13th roots of unity are indexed by k=0,…,12 counterclockwise from 1. Find the argument in radians (in [0,2π)) of z_1. (Choose the closest value.)",
        "zh": "将 13 次单位根从 1 开始逆时针编号 k=0,…,12，求 z_1 的辐角（弧度，[0,2π)）。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.9833",
          "zh": "0.9833"
        },
        {
          "en": "0.4833",
          "zh": "0.4833"
        },
        {
          "en": "0.2333",
          "zh": "0.2333"
        },
        {
          "en": "0.7333",
          "zh": "0.7333"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "z_k=cos(2πk/13)+i sin(2πk/13). At k=1, the requested value is 0.4833.",
        "zh": "单位根辐角为 2πk/n，代入 k=1 得 0.4833。"
      }
    },
    {
      "id": "c23-t03-q10",
      "question": {
        "en": "The 13th roots of unity are indexed by k=0,…,12 counterclockwise from 1. Find the real part of z_2. (Choose the closest value.)",
        "zh": "将 13 次单位根从 1 开始逆时针编号 k=0,…,12，求 z_2 的实部。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1.0681",
          "zh": "1.0681"
        },
        {
          "en": "0.8181",
          "zh": "0.8181"
        },
        {
          "en": "0.3181",
          "zh": "0.3181"
        },
        {
          "en": "0.5681",
          "zh": "0.5681"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "z_k=cos(2πk/13)+i sin(2πk/13). At k=2, the requested value is 0.5681.",
        "zh": "单位根辐角为 2πk/n，代入 k=2 得 0.5681。"
      }
    },
    {
      "id": "c23-t03-q11",
      "question": {
        "en": "The 13th roots of unity are indexed by k=0,…,12 counterclockwise from 1. Find the imaginary part of z_3. (Choose the closest value.)",
        "zh": "将 13 次单位根从 1 开始逆时针编号 k=0,…,12，求 z_3 的虚部。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1.4927",
          "zh": "1.4927"
        },
        {
          "en": "0.7427",
          "zh": "0.7427"
        },
        {
          "en": "0.9927",
          "zh": "0.9927"
        },
        {
          "en": "1.2427",
          "zh": "1.2427"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "z_k=cos(2πk/13)+i sin(2πk/13). At k=3, the requested value is 0.9927.",
        "zh": "单位根辐角为 2πk/n，代入 k=3 得 0.9927。"
      }
    },
    {
      "id": "c23-t03-q12",
      "question": {
        "en": "The 14th roots of unity are indexed by k=0,…,13 counterclockwise from 1. Find the argument in radians (in [0,2π)) of z_1. (Choose the closest value.)",
        "zh": "将 14 次单位根从 1 开始逆时针编号 k=0,…,13，求 z_1 的辐角（弧度，[0,2π)）。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.9488",
          "zh": "0.9488"
        },
        {
          "en": "0.6988",
          "zh": "0.6988"
        },
        {
          "en": "0.4488",
          "zh": "0.4488"
        },
        {
          "en": "0.1988",
          "zh": "0.1988"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "z_k=cos(2πk/14)+i sin(2πk/14). At k=1, the requested value is 0.4488.",
        "zh": "单位根辐角为 2πk/n，代入 k=1 得 0.4488。"
      }
    },
    {
      "id": "c23-t03-q13",
      "question": {
        "en": "The 14th roots of unity are indexed by k=0,…,13 counterclockwise from 1. Find the real part of z_2. (Choose the closest value.)",
        "zh": "将 14 次单位根从 1 开始逆时针编号 k=0,…,13，求 z_2 的实部。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.6235",
          "zh": "0.6235"
        },
        {
          "en": "0.3735",
          "zh": "0.3735"
        },
        {
          "en": "0.8735",
          "zh": "0.8735"
        },
        {
          "en": "1.1235",
          "zh": "1.1235"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "z_k=cos(2πk/14)+i sin(2πk/14). At k=2, the requested value is 0.6235.",
        "zh": "单位根辐角为 2πk/n，代入 k=2 得 0.6235。"
      }
    },
    {
      "id": "c23-t03-q14",
      "question": {
        "en": "The 14th roots of unity are indexed by k=0,…,13 counterclockwise from 1. Find the imaginary part of z_3. (Choose the closest value.)",
        "zh": "将 14 次单位根从 1 开始逆时针编号 k=0,…,13，求 z_3 的虚部。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "1.4749",
          "zh": "1.4749"
        },
        {
          "en": "0.9749",
          "zh": "0.9749"
        },
        {
          "en": "0.7249",
          "zh": "0.7249"
        },
        {
          "en": "1.2249",
          "zh": "1.2249"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "z_k=cos(2πk/14)+i sin(2πk/14). At k=3, the requested value is 0.9749.",
        "zh": "单位根辐角为 2πk/n，代入 k=3 得 0.9749。"
      }
    },
    {
      "id": "c23-t03-q15",
      "question": {
        "en": "The 15th roots of unity are indexed by k=0,…,14 counterclockwise from 1. Find the argument in radians (in [0,2π)) of z_1. (Choose the closest value.)",
        "zh": "将 15 次单位根从 1 开始逆时针编号 k=0,…,14，求 z_1 的辐角（弧度，[0,2π)）。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "0.6689",
          "zh": "0.6689"
        },
        {
          "en": "0.4189",
          "zh": "0.4189"
        },
        {
          "en": "0.9189",
          "zh": "0.9189"
        },
        {
          "en": "0.1689",
          "zh": "0.1689"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "z_k=cos(2πk/15)+i sin(2πk/15). At k=1, the requested value is 0.4189.",
        "zh": "单位根辐角为 2πk/n，代入 k=1 得 0.4189。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. The roots of unity",
        "zh": "1. 单位根"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>The 17th roots of unity are indexed by k=0,…,16 counterclockwise from 1. Find the argument in radians (in [0,2π)) of z_1.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>将 17 次单位根从 1 开始逆时针编号 k=0,…,16，求 z_1 的辐角（弧度，[0,2π)）。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>z_k=cos(2πk/17)+i sin(2πk/17). At k=1, the requested value is 0.3696.</p><p><b>Answer: 0.3696</b></p>",
        "zh": "<p>单位根辐角为 2πk/n，代入 k=1 得 0.3696。</p><p><b>答案：0.3696</b></p>"
      }
    },
    {
      "title": {
        "en": "2. The roots of unity",
        "zh": "2. 单位根"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>The 17th roots of unity are indexed by k=0,…,16 counterclockwise from 1. Find the real part of z_2.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>将 17 次单位根从 1 开始逆时针编号 k=0,…,16，求 z_2 的实部。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>z_k=cos(2πk/17)+i sin(2πk/17). At k=2, the requested value is 0.739.</p><p><b>Answer: 0.739</b></p>",
        "zh": "<p>单位根辐角为 2πk/n，代入 k=2 得 0.739。</p><p><b>答案：0.739</b></p>"
      }
    },
    {
      "title": {
        "en": "3. The roots of unity",
        "zh": "3. 单位根"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>The 17th roots of unity are indexed by k=0,…,16 counterclockwise from 1. Find the imaginary part of z_3.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>将 17 次单位根从 1 开始逆时针编号 k=0,…,16，求 z_3 的虚部。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>z_k=cos(2πk/17)+i sin(2πk/17). At k=3, the requested value is 0.8952.</p><p><b>Answer: 0.8952</b></p>",
        "zh": "<p>单位根辐角为 2πk/n，代入 k=3 得 0.8952。</p><p><b>答案：0.8952</b></p>"
      }
    },
    {
      "title": {
        "en": "4. The roots of unity",
        "zh": "4. 单位根"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>The 18th roots of unity are indexed by k=0,…,17 counterclockwise from 1. Find the argument in radians (in [0,2π)) of z_1.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>将 18 次单位根从 1 开始逆时针编号 k=0,…,17，求 z_1 的辐角（弧度，[0,2π)）。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>z_k=cos(2πk/18)+i sin(2πk/18). At k=1, the requested value is 0.3491.</p><p><b>Answer: 0.3491</b></p>",
        "zh": "<p>单位根辐角为 2πk/n，代入 k=1 得 0.3491。</p><p><b>答案：0.3491</b></p>"
      }
    },
    {
      "title": {
        "en": "5. The roots of unity",
        "zh": "5. 单位根"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>The 18th roots of unity are indexed by k=0,…,17 counterclockwise from 1. Find the real part of z_2.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>将 18 次单位根从 1 开始逆时针编号 k=0,…,17，求 z_2 的实部。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>z_k=cos(2πk/18)+i sin(2πk/18). At k=2, the requested value is 0.766.</p><p><b>Answer: 0.766</b></p>",
        "zh": "<p>单位根辐角为 2πk/n，代入 k=2 得 0.766。</p><p><b>答案：0.766</b></p>"
      }
    }
  ],
  "references": []
};
