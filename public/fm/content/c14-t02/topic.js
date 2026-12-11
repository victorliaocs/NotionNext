window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c14-t02"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c02-review); NOT this FM lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c02-review）视频，并非本节 FM 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "Centres of mass of rods and laminas · Explore 1",
        "zh": "细杆与薄片的质心 · 探究 1"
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
        "en": "Centres of mass of rods and laminas · Explore 2",
        "zh": "细杆与薄片的质心 · 探究 2"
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
    "en": "<h2>Centres of mass of rods and laminas</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving Centres of mass of rods and laminas</li></ul><h3>02 · Core concepts and derivation</h3><h4>14.2 Centres of mass of rods and laminas</h4><p>For a uniform rod or lamina, use mass-weighted coordinates of components, or integrate along length/over area. For a hole, subtract the mass and its first moment. A triangular uniform lamina has its centroid at the average of its vertices.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\bar x=\\frac{\\sum m_i x_i}{\\sum m_i}=\\frac{\\int x\\,dm}{\\int dm},\\quad \\bar y=\\frac{\\int y\\,dm}{\\int dm}\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>Masses 2 kg and 4 kg lie at x=0 and x=4 m. Find centre of mass x.</p><p>x̄=(0+4×4)/6=2.6667.</p><p><b>Answer: 2.6667 m</b></p><h4>Example 2</h4><p>A uniform triangular lamina has vertices (0,0), (4,0), (0,3) m. Find centroid x.</p><p>x̄=(0+4+0)/3=1.3333.</p><p><b>Answer: 1.3333 m</b></p><h4>Example 3</h4><p>A uniform rod of length 8 m and mass 4 kg is joined at x=0 to a rod extending left 4 m with mass 2 kg. Find x̄.</p><p>Centres at 4 and −2; x̄=(4×4−2×2)/6=2.</p><p><b>Answer: 2 m</b></p><h4>Example 4</h4><p>A uniform rectangle spans 0≤x≤8, 0≤y≤2 m. Remove its upper-right quarter. Find remaining centroid x.</p><p>Area=16; removed area=4, centroid x=6. x̄=(16×4−4×6)/12=3.3333.</p><p><b>Answer: 3.3333 m</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>Centres of mass are not always inside the material; weight by mass, not just the number of pieces.</li></ul><h3>05 · Independent practice</h3><p>Draw a diagram, state the sign convention and assumptions, use consistent SI units, and check whether your result is physically possible. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>细杆与薄片的质心</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：细杆与薄片的质心</li></ul><h3>02 · 核心知识与推导思路</h3><h4>14.2 细杆与薄片的质心</h4><p>均匀细杆或薄片可用各部分质量加权平均，也可对长度或面积积分。挖孔应减去该部分质量及其一阶矩。均匀三角形薄片质心为三个顶点坐标的平均。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\bar x=\\frac{\\sum m_i x_i}{\\sum m_i}=\\frac{\\int x\\,dm}{\\int dm},\\quad \\bar y=\\frac{\\int y\\,dm}{\\int dm}\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>质量 2 kg、4 kg 位于 x=0 与 x=4 m，求质心横坐标。</p><p>质量加权平均 x̄=2.6667。</p><p><b>答案: 2.6667 m</b></p><h4>例题 2</h4><p>均匀三角形薄片顶点为 (0,0)、(4,0)、(0,3) m，求质心横坐标。</p><p>三角形质心为顶点平均，x̄=1.3333。</p><p><b>答案: 1.3333 m</b></p><h4>例题 3</h4><p>两杆在 x=0 相接，右杆长 8 m、质量 4 kg，左杆长 4 m、质量 2 kg，求质心 x̄。</p><p>分别取两杆中点并按质量加权，x̄=2。</p><p><b>答案: 2 m</b></p><h4>例题 4</h4><p>均匀矩形范围 0≤x≤8、0≤y≤2 m，挖去右上四分之一，求剩余质心 x。</p><p>用原矩形一阶矩减去挖孔一阶矩，再除以剩余面积，x̄=3.3333。</p><p><b>答案: 3.3333 m</b></p><h3>04 · 易错点与建模假设</h3><ul><li>质心不一定在材料内部；应按质量加权而不是按块数平均。</li></ul><h3>05 · 自主练习</h3><p>画示意图、注明正方向与建模假设、统一国际单位，并检查结果是否符合物理约束。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c14-t02-q01",
      "question": {
        "en": "Masses 6 kg and 12 kg lie at x=0 and x=8 m. Find centre of mass x. (Choose the closest value.)",
        "zh": "质量 6 kg、12 kg 位于 x=0 与 x=8 m，求质心横坐标。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "8 m",
          "zh": "8 m"
        },
        {
          "en": "5.3333 m",
          "zh": "5.3333 m"
        },
        {
          "en": "6.6667 m",
          "zh": "6.6667 m"
        },
        {
          "en": "4 m",
          "zh": "4 m"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "x̄=(0+12×8)/18=5.3333.",
        "zh": "质量加权平均 x̄=5.3333。"
      }
    },
    {
      "id": "c14-t02-q02",
      "question": {
        "en": "A uniform triangular lamina has vertices (0,0), (8,0), (0,7) m. Find centroid x. (Choose the closest value.)",
        "zh": "均匀三角形薄片顶点为 (0,0)、(8,0)、(0,7) m，求质心横坐标。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "2 m",
          "zh": "2 m"
        },
        {
          "en": "3.3333 m",
          "zh": "3.3333 m"
        },
        {
          "en": "2.6667 m",
          "zh": "2.6667 m"
        },
        {
          "en": "4 m",
          "zh": "4 m"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "x̄=(0+8+0)/3=2.6667.",
        "zh": "三角形质心为顶点平均，x̄=2.6667。"
      }
    },
    {
      "id": "c14-t02-q03",
      "question": {
        "en": "A uniform rod of length 16 m and mass 12 kg is joined at x=0 to a rod extending left 8 m with mass 6 kg. Find x̄.",
        "zh": "两杆在 x=0 相接，右杆长 16 m、质量 12 kg，左杆长 8 m、质量 6 kg，求质心 x̄。"
      },
      "options": [
        {
          "en": "6 m",
          "zh": "6 m"
        },
        {
          "en": "3 m",
          "zh": "3 m"
        },
        {
          "en": "5 m",
          "zh": "5 m"
        },
        {
          "en": "4 m",
          "zh": "4 m"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Centres at 8 and −4; x̄=(12×8−6×4)/18=4.",
        "zh": "分别取两杆中点并按质量加权，x̄=4。"
      }
    },
    {
      "id": "c14-t02-q04",
      "question": {
        "en": "A uniform rectangle spans 0≤x≤16, 0≤y≤2 m. Remove its upper-right quarter. Find remaining centroid x. (Choose the closest value.)",
        "zh": "均匀矩形范围 0≤x≤16、0≤y≤2 m，挖去右上四分之一，求剩余质心 x。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "6.6667 m",
          "zh": "6.6667 m"
        },
        {
          "en": "10 m",
          "zh": "10 m"
        },
        {
          "en": "8.3333 m",
          "zh": "8.3333 m"
        },
        {
          "en": "5 m",
          "zh": "5 m"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Area=32; removed area=8, centroid x=12. x̄=(32×8−8×12)/24=6.6667.",
        "zh": "用原矩形一阶矩减去挖孔一阶矩，再除以剩余面积，x̄=6.6667。"
      }
    },
    {
      "id": "c14-t02-q05",
      "question": {
        "en": "Masses 7 kg and 14 kg lie at x=0 and x=9 m. Find centre of mass x.",
        "zh": "质量 7 kg、14 kg 位于 x=0 与 x=9 m，求质心横坐标。"
      },
      "options": [
        {
          "en": "6 m",
          "zh": "6 m"
        },
        {
          "en": "9 m",
          "zh": "9 m"
        },
        {
          "en": "7.5 m",
          "zh": "7.5 m"
        },
        {
          "en": "4.5 m",
          "zh": "4.5 m"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "x̄=(0+14×9)/21=6.",
        "zh": "质量加权平均 x̄=6。"
      }
    },
    {
      "id": "c14-t02-q06",
      "question": {
        "en": "A uniform triangular lamina has vertices (0,0), (9,0), (0,8) m. Find centroid x.",
        "zh": "均匀三角形薄片顶点为 (0,0)、(9,0)、(0,8) m，求质心横坐标。"
      },
      "options": [
        {
          "en": "3 m",
          "zh": "3 m"
        },
        {
          "en": "2.25 m",
          "zh": "2.25 m"
        },
        {
          "en": "4.5 m",
          "zh": "4.5 m"
        },
        {
          "en": "3.75 m",
          "zh": "3.75 m"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "x̄=(0+9+0)/3=3.",
        "zh": "三角形质心为顶点平均，x̄=3。"
      }
    },
    {
      "id": "c14-t02-q07",
      "question": {
        "en": "A uniform rod of length 18 m and mass 14 kg is joined at x=0 to a rod extending left 9 m with mass 7 kg. Find x̄.",
        "zh": "两杆在 x=0 相接，右杆长 18 m、质量 14 kg，左杆长 9 m、质量 7 kg，求质心 x̄。"
      },
      "options": [
        {
          "en": "4.5 m",
          "zh": "4.5 m"
        },
        {
          "en": "3.375 m",
          "zh": "3.375 m"
        },
        {
          "en": "6.75 m",
          "zh": "6.75 m"
        },
        {
          "en": "5.625 m",
          "zh": "5.625 m"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "Centres at 9 and −4.5; x̄=(14×9−7×4.5)/21=4.5.",
        "zh": "分别取两杆中点并按质量加权，x̄=4.5。"
      }
    },
    {
      "id": "c14-t02-q08",
      "question": {
        "en": "A uniform rectangle spans 0≤x≤18, 0≤y≤2 m. Remove its upper-right quarter. Find remaining centroid x.",
        "zh": "均匀矩形范围 0≤x≤18、0≤y≤2 m，挖去右上四分之一，求剩余质心 x。"
      },
      "options": [
        {
          "en": "11.25 m",
          "zh": "11.25 m"
        },
        {
          "en": "9.375 m",
          "zh": "9.375 m"
        },
        {
          "en": "7.5 m",
          "zh": "7.5 m"
        },
        {
          "en": "5.625 m",
          "zh": "5.625 m"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Area=36; removed area=9, centroid x=13.5. x̄=(36×9−9×13.5)/27=7.5.",
        "zh": "用原矩形一阶矩减去挖孔一阶矩，再除以剩余面积，x̄=7.5。"
      }
    },
    {
      "id": "c14-t02-q09",
      "question": {
        "en": "Masses 8 kg and 16 kg lie at x=0 and x=10 m. Find centre of mass x. (Choose the closest value.)",
        "zh": "质量 8 kg、16 kg 位于 x=0 与 x=10 m，求质心横坐标。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "6.6667 m",
          "zh": "6.6667 m"
        },
        {
          "en": "10 m",
          "zh": "10 m"
        },
        {
          "en": "5 m",
          "zh": "5 m"
        },
        {
          "en": "8.3333 m",
          "zh": "8.3333 m"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "x̄=(0+16×10)/24=6.6667.",
        "zh": "质量加权平均 x̄=6.6667。"
      }
    },
    {
      "id": "c14-t02-q10",
      "question": {
        "en": "A uniform triangular lamina has vertices (0,0), (10,0), (0,9) m. Find centroid x. (Choose the closest value.)",
        "zh": "均匀三角形薄片顶点为 (0,0)、(10,0)、(0,9) m，求质心横坐标。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "2.5 m",
          "zh": "2.5 m"
        },
        {
          "en": "5 m",
          "zh": "5 m"
        },
        {
          "en": "3.3333 m",
          "zh": "3.3333 m"
        },
        {
          "en": "4.1667 m",
          "zh": "4.1667 m"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "x̄=(0+10+0)/3=3.3333.",
        "zh": "三角形质心为顶点平均，x̄=3.3333。"
      }
    },
    {
      "id": "c14-t02-q11",
      "question": {
        "en": "A uniform rod of length 20 m and mass 16 kg is joined at x=0 to a rod extending left 10 m with mass 8 kg. Find x̄.",
        "zh": "两杆在 x=0 相接，右杆长 20 m、质量 16 kg，左杆长 10 m、质量 8 kg，求质心 x̄。"
      },
      "options": [
        {
          "en": "3.75 m",
          "zh": "3.75 m"
        },
        {
          "en": "7.5 m",
          "zh": "7.5 m"
        },
        {
          "en": "6.25 m",
          "zh": "6.25 m"
        },
        {
          "en": "5 m",
          "zh": "5 m"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Centres at 10 and −5; x̄=(16×10−8×5)/24=5.",
        "zh": "分别取两杆中点并按质量加权，x̄=5。"
      }
    },
    {
      "id": "c14-t02-q12",
      "question": {
        "en": "A uniform rectangle spans 0≤x≤20, 0≤y≤2 m. Remove its upper-right quarter. Find remaining centroid x. (Choose the closest value.)",
        "zh": "均匀矩形范围 0≤x≤20、0≤y≤2 m，挖去右上四分之一，求剩余质心 x。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "6.25 m",
          "zh": "6.25 m"
        },
        {
          "en": "10.4167 m",
          "zh": "10.4167 m"
        },
        {
          "en": "8.3333 m",
          "zh": "8.3333 m"
        },
        {
          "en": "12.5 m",
          "zh": "12.5 m"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Area=40; removed area=10, centroid x=15. x̄=(40×10−10×15)/30=8.3333.",
        "zh": "用原矩形一阶矩减去挖孔一阶矩，再除以剩余面积，x̄=8.3333。"
      }
    },
    {
      "id": "c14-t02-q13",
      "question": {
        "en": "Masses 9 kg and 18 kg lie at x=0 and x=11 m. Find centre of mass x. (Choose the closest value.)",
        "zh": "质量 9 kg、18 kg 位于 x=0 与 x=11 m，求质心横坐标。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "11 m",
          "zh": "11 m"
        },
        {
          "en": "5.5 m",
          "zh": "5.5 m"
        },
        {
          "en": "7.3333 m",
          "zh": "7.3333 m"
        },
        {
          "en": "9.1667 m",
          "zh": "9.1667 m"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "x̄=(0+18×11)/27=7.3333.",
        "zh": "质量加权平均 x̄=7.3333。"
      }
    },
    {
      "id": "c14-t02-q14",
      "question": {
        "en": "A uniform triangular lamina has vertices (0,0), (11,0), (0,10) m. Find centroid x. (Choose the closest value.)",
        "zh": "均匀三角形薄片顶点为 (0,0)、(11,0)、(0,10) m，求质心横坐标。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "3.6667 m",
          "zh": "3.6667 m"
        },
        {
          "en": "4.5833 m",
          "zh": "4.5833 m"
        },
        {
          "en": "5.5 m",
          "zh": "5.5 m"
        },
        {
          "en": "2.75 m",
          "zh": "2.75 m"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "x̄=(0+11+0)/3=3.6667.",
        "zh": "三角形质心为顶点平均，x̄=3.6667。"
      }
    },
    {
      "id": "c14-t02-q15",
      "question": {
        "en": "A uniform rod of length 22 m and mass 18 kg is joined at x=0 to a rod extending left 11 m with mass 9 kg. Find x̄.",
        "zh": "两杆在 x=0 相接，右杆长 22 m、质量 18 kg，左杆长 11 m、质量 9 kg，求质心 x̄。"
      },
      "options": [
        {
          "en": "6.875 m",
          "zh": "6.875 m"
        },
        {
          "en": "4.125 m",
          "zh": "4.125 m"
        },
        {
          "en": "5.5 m",
          "zh": "5.5 m"
        },
        {
          "en": "8.25 m",
          "zh": "8.25 m"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Centres at 11 and −5.5; x̄=(18×11−9×5.5)/27=5.5.",
        "zh": "分别取两杆中点并按质量加权，x̄=5.5。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. Centres of mass of rods and laminas",
        "zh": "1. 细杆与薄片的质心"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Masses 11 kg and 22 kg lie at x=0 and x=13 m. Find centre of mass x.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>质量 11 kg、22 kg 位于 x=0 与 x=13 m，求质心横坐标。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>x̄=(0+22×13)/33=8.6667.</p><p><b>Answer: 8.6667 m</b></p>",
        "zh": "<p>质量加权平均 x̄=8.6667。</p><p><b>答案：8.6667 m</b></p>"
      }
    },
    {
      "title": {
        "en": "2. Centres of mass of rods and laminas",
        "zh": "2. 细杆与薄片的质心"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A uniform triangular lamina has vertices (0,0), (13,0), (0,12) m. Find centroid x.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>均匀三角形薄片顶点为 (0,0)、(13,0)、(0,12) m，求质心横坐标。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>x̄=(0+13+0)/3=4.3333.</p><p><b>Answer: 4.3333 m</b></p>",
        "zh": "<p>三角形质心为顶点平均，x̄=4.3333。</p><p><b>答案：4.3333 m</b></p>"
      }
    },
    {
      "title": {
        "en": "3. Centres of mass of rods and laminas",
        "zh": "3. 细杆与薄片的质心"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A uniform rod of length 26 m and mass 22 kg is joined at x=0 to a rod extending left 13 m with mass 11 kg. Find x̄.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>两杆在 x=0 相接，右杆长 26 m、质量 22 kg，左杆长 13 m、质量 11 kg，求质心 x̄。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Centres at 13 and −6.5; x̄=(22×13−11×6.5)/33=6.5.</p><p><b>Answer: 6.5 m</b></p>",
        "zh": "<p>分别取两杆中点并按质量加权，x̄=6.5。</p><p><b>答案：6.5 m</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Centres of mass of rods and laminas",
        "zh": "4. 细杆与薄片的质心"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A uniform rectangle spans 0≤x≤26, 0≤y≤2 m. Remove its upper-right quarter. Find remaining centroid x.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>均匀矩形范围 0≤x≤26、0≤y≤2 m，挖去右上四分之一，求剩余质心 x。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Area=52; removed area=13, centroid x=19.5. x̄=(52×13−13×19.5)/39=10.8333.</p><p><b>Answer: 10.8333 m</b></p>",
        "zh": "<p>用原矩形一阶矩减去挖孔一阶矩，再除以剩余面积，x̄=10.8333。</p><p><b>答案：10.8333 m</b></p>"
      }
    },
    {
      "title": {
        "en": "5. Centres of mass of rods and laminas",
        "zh": "5. 细杆与薄片的质心"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Masses 12 kg and 24 kg lie at x=0 and x=14 m. Find centre of mass x.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>质量 12 kg、24 kg 位于 x=0 与 x=14 m，求质心横坐标。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>x̄=(0+24×14)/36=9.3333.</p><p><b>Answer: 9.3333 m</b></p>",
        "zh": "<p>质量加权平均 x̄=9.3333。</p><p><b>答案：9.3333 m</b></p>"
      }
    }
  ],
  "references": []
};
