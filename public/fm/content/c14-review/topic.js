window.MITS_CONTENT = window.MITS_CONTENT || {};
window.MITS_CONTENT["c14-review"] = {
  "videos": [
    {
      "title": {
        "en": "Temporary S1 video · replace before teaching",
        "zh": "临时借用 S1 视频 · 待替换"
      },
      "type": "mp4",
      "src": "https://1323554864.vod-qcloud.com/4f1788cbvodcq1323554864/5aeb7ade5001834830762089900/NgTUsP5K1xkA.mp4",
      "description": {
        "en": "Temporary video borrowed from S1 (c02-t03); NOT this FM lesson. Replace src in topic.js.",
        "zh": "临时借用 S1（c02-t03）视频，并非本节 FM 内容，请在 topic.js 替换 src。"
      }
    }
  ],
  "labs": [
    {
      "title": {
        "en": "End-of-chapter review exercise 14 · Explore 1",
        "zh": "第 14 章章末复习 · 探究 1"
      },
      "src": "lab01.html",
      "embed": true,
      "description": {
        "en": "Eight scenarios: change parameters, inspect diagrams or graphs, predict and reveal reasoning.",
        "zh": "八组情境：切换参数、观察示意图或图像、预测并揭晓推理。"
      }
    }
  ],
  "notes": {
    "en": "<h2>End-of-chapter review exercise 14</h2><h3>01 · Learning objectives</h3><ul><li>Explain, model and solve problems involving The moment of a force</li><li>Explain, model and solve problems involving Centres of mass of rods and laminas</li><li>Explain, model and solve problems involving Centres of mass of solids</li><li>Explain, model and solve problems involving Objects in equilibrium</li></ul><h3>02 · Core concepts and derivation</h3><h4>14.1 The moment of a force</h4><p>A moment measures the turning effect of a force about a specified point. Its magnitude equals force times perpendicular distance to the line of action. In a plane use a consistent clockwise/anticlockwise sign convention; a couple has moment independent of the reference point.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(M=Fd_\\perp,\\quad M_z=xF_y-yF_x\\)</div><h4>14.2 Centres of mass of rods and laminas</h4><p>For a uniform rod or lamina, use mass-weighted coordinates of components, or integrate along length/over area. For a hole, subtract the mass and its first moment. A triangular uniform lamina has its centroid at the average of its vertices.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\bar x=\\frac{\\sum m_i x_i}{\\sum m_i}=\\frac{\\int x\\,dm}{\\int dm},\\quad \\bar y=\\frac{\\int y\\,dm}{\\int dm}\\)</div><h4>14.3 Centres of mass of solids</h4><p>Slice a uniform solid along an axis. A slice with cross-sectional area A(x) has volume A(x)dx, so its first moment is xA(x)dx. For rotation around the x-axis, A=πr². Symmetry places the centre of mass on the axis.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\bar x=\\frac{\\int_a^b xA(x)\\,dx}{\\int_a^b A(x)\\,dx},\\quad A(x)=\\pi r(x)^2\\)</div><h4>14.4 Objects in equilibrium</h4><p>A rigid body in static equilibrium has zero resultant force and zero resultant moment. Draw all forces, including weights through centres of mass, contact reactions and friction. At limiting equilibrium the friction magnitude is μR; otherwise it can be smaller.</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\sum F_x=0,\\quad\\sum F_y=0,\\quad\\sum M=0,\\quad |F_f|\\leq\\mu R\\)</div><h3>03 · Worked examples</h3><h4>Example 1</h4><p>A 12 N upward force acts 3 m right of a pivot. Find anticlockwise moment.</p><p>M=Fd=12×3=36.</p><p><b>Answer: 36 N m</b></p><h4>Example 2</h4><p>Masses 2 kg and 4 kg lie at x=0 and x=4 m. Find centre of mass x.</p><p>x̄=(0+4×4)/6=2.6667.</p><p><b>Answer: 2.6667 m</b></p><h4>Example 3</h4><p>Uniform solid has radius r(x)=2·(x/4)^1 for 0≤x≤4 m. Find centroid x.</p><p>A∝x^2; x̄=(∫x^3dx)/(∫x^2dx)=3/4×4=3.</p><p><b>Answer: 3 m</b></p><h4>Example 4</h4><p>A uniform beam of length 8 m and weight 24 N rests on supports at both ends. A 12 N load is 3 m from left. Find right reaction.</p><p>Moments about left: Rᵣ×8=24×4+12×3; Rᵣ=16.5. Vertical balance: Rₗ=19.5, sum=36.</p><p><b>Answer: 16.5 N</b></p><h3>04 · Common errors and modelling assumptions</h3><ul><li>Use the perpendicular distance, not the distance to the application point unless the force is perpendicular.</li><li>Centres of mass are not always inside the material; weight by mass, not just the number of pieces.</li><li>A solid cone has centre of mass h/4 from the base, not h/3 (which is the centroid of a triangular lamina measured from its base).</li><li>A zero resultant force alone does not guarantee equilibrium. Check whether each reaction is physically admissible.</li></ul><h3>05 · Independent practice</h3><p>Draw a diagram, state the sign convention and assumptions, use consistent SI units, and check whether your result is physically possible. Use the labs and mastery quiz before exam practice. All material is original and aligned to the supplied table of contents.</p>",
    "zh": "<h2>第 14 章章末复习</h2><h3>01 · 学习目标</h3><ul><li>理解、建模并解决：力矩</li><li>理解、建模并解决：细杆与薄片的质心</li><li>理解、建模并解决：立体的质心</li><li>理解、建模并解决：物体的平衡</li></ul><h3>02 · 核心知识与推导思路</h3><h4>14.1 力矩</h4><p>力矩描述力相对于指定点的转动效应，大小等于力与力的作用线到该点的垂距之积。平面问题统一顺、逆时针符号；力偶矩与参考点无关。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(M=Fd_\\perp,\\quad M_z=xF_y-yF_x\\)</div><h4>14.2 细杆与薄片的质心</h4><p>均匀细杆或薄片可用各部分质量加权平均，也可对长度或面积积分。挖孔应减去该部分质量及其一阶矩。均匀三角形薄片质心为三个顶点坐标的平均。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\bar x=\\frac{\\sum m_i x_i}{\\sum m_i}=\\frac{\\int x\\,dm}{\\int dm},\\quad \\bar y=\\frac{\\int y\\,dm}{\\int dm}\\)</div><h4>14.3 立体的质心</h4><p>将均匀立体沿轴切成薄片，截面积 A(x) 对应体积 A(x)dx，一阶矩为 xA(x)dx。绕 x 轴旋转时 A=πr²，对称性使质心位于轴上。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\bar x=\\frac{\\int_a^b xA(x)\\,dx}{\\int_a^b A(x)\\,dx},\\quad A(x)=\\pi r(x)^2\\)</div><h4>14.4 物体的平衡</h4><p>静止刚体平衡要求合力与合力矩均为零。画出重力（通过质心）、接触反力及摩擦力。临界平衡时摩擦力大小为 μR，非临界时可能更小。</p><div style=\"padding:12px;border-left:4px solid #397bd5;background:#eaf3ff;color:#17375c;margin:10px 0;overflow:auto\">\\(\\sum F_x=0,\\quad\\sum F_y=0,\\quad\\sum M=0,\\quad |F_f|\\leq\\mu R\\)</div><h3>03 · 详细例题</h3><h4>例题 1</h4><p>支点右侧 3 m 处施加向上 12 N 的力，求逆时针力矩。</p><p>M=Fd=12×3=36。</p><p><b>答案: 36 N m</b></p><h4>例题 2</h4><p>质量 2 kg、4 kg 位于 x=0 与 x=4 m，求质心横坐标。</p><p>质量加权平均 x̄=2.6667。</p><p><b>答案: 2.6667 m</b></p><h4>例题 3</h4><p>均匀旋转体半径 r(x)=2·(x/4)^1，0≤x≤4 m，求质心 x。</p><p>截面积正比于 x^2，对 xA 与 A 积分取比得 3。</p><p><b>答案: 3 m</b></p><h4>例题 4</h4><p>长 8 m、重 24 N 的均匀梁两端支撑，12 N 载荷距左端 3 m。求右端支持力。</p><p>对左端取矩：Rᵣ=16.5；竖直平衡 Rₗ=19.5，合支持力=36。</p><p><b>答案: 16.5 N</b></p><h3>04 · 易错点与建模假设</h3><ul><li>使用垂直力臂，不一定是到作用点的距离。</li><li>质心不一定在材料内部；应按质量加权而不是按块数平均。</li><li>实心圆锥质心距底面 h/4，而非三角形薄片的 h/3。</li><li>合力为零并不足以保证平衡；还应检查反力是否符合物理约束。</li></ul><h3>05 · 自主练习</h3><p>画示意图、注明正方向与建模假设、统一国际单位，并检查结果是否符合物理约束。完成互动实验和错题循环后，再进行考试练习。所有教学内容依据所提供目录原创编写。</p>"
  },
  "quiz": [
    {
      "id": "c14-review-q01",
      "question": {
        "en": "A 20 N upward force acts 7 m right of a pivot. Find anticlockwise moment.",
        "zh": "支点右侧 7 m 处施加向上 20 N 的力，求逆时针力矩。"
      },
      "options": [
        {
          "en": "210 N m",
          "zh": "210 N m"
        },
        {
          "en": "175 N m",
          "zh": "175 N m"
        },
        {
          "en": "140 N m",
          "zh": "140 N m"
        },
        {
          "en": "105 N m",
          "zh": "105 N m"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "M=Fd=20×7=140.",
        "zh": "M=Fd=20×7=140。"
      }
    },
    {
      "id": "c14-review-q02",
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
          "en": "4 m",
          "zh": "4 m"
        },
        {
          "en": "6.6667 m",
          "zh": "6.6667 m"
        },
        {
          "en": "5.3333 m",
          "zh": "5.3333 m"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "x̄=(0+12×8)/18=5.3333.",
        "zh": "质量加权平均 x̄=5.3333。"
      }
    },
    {
      "id": "c14-review-q03",
      "question": {
        "en": "Uniform solid has radius r(x)=6·(x/8)^1 for 0≤x≤8 m. Find centroid x.",
        "zh": "均匀旋转体半径 r(x)=6·(x/8)^1，0≤x≤8 m，求质心 x。"
      },
      "options": [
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
        },
        {
          "en": "6 m",
          "zh": "6 m"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "A∝x^2; x̄=(∫x^3dx)/(∫x^2dx)=3/4×8=6.",
        "zh": "截面积正比于 x^2，对 xA 与 A 积分取比得 6。"
      }
    },
    {
      "id": "c14-review-q04",
      "question": {
        "en": "A uniform beam of length 16 m and weight 40 N rests on supports at both ends. A 20 N load is 7 m from left. Find right reaction.",
        "zh": "长 16 m、重 40 N 的均匀梁两端支撑，20 N 载荷距左端 7 m。求右端支持力。"
      },
      "options": [
        {
          "en": "43.125 N",
          "zh": "43.125 N"
        },
        {
          "en": "21.5625 N",
          "zh": "21.5625 N"
        },
        {
          "en": "35.9375 N",
          "zh": "35.9375 N"
        },
        {
          "en": "28.75 N",
          "zh": "28.75 N"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Moments about left: Rᵣ×16=40×8+20×7; Rᵣ=28.75. Vertical balance: Rₗ=31.25, sum=60.",
        "zh": "对左端取矩：Rᵣ=28.75；竖直平衡 Rₗ=31.25，合支持力=60。"
      }
    },
    {
      "id": "c14-review-q05",
      "question": {
        "en": "A force of 20 N acts at 30° above a 7 m horizontal lever. Find moment magnitude.",
        "zh": "20 N 的力与长 7 m 的水平杠杆夹角 30°，求力矩大小。"
      },
      "options": [
        {
          "en": "105 N m",
          "zh": "105 N m"
        },
        {
          "en": "52.5 N m",
          "zh": "52.5 N m"
        },
        {
          "en": "70 N m",
          "zh": "70 N m"
        },
        {
          "en": "87.5 N m",
          "zh": "87.5 N m"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "M=Fd sin30°=70.",
        "zh": "M=Fd sin30°=70。"
      }
    },
    {
      "id": "c14-review-q06",
      "question": {
        "en": "A uniform triangular lamina has vertices (0,0), (8,0), (0,7) m. Find centroid x. (Choose the closest value.)",
        "zh": "均匀三角形薄片顶点为 (0,0)、(8,0)、(0,7) m，求质心横坐标。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "4 m",
          "zh": "4 m"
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
          "en": "2 m",
          "zh": "2 m"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "x̄=(0+8+0)/3=2.6667.",
        "zh": "三角形质心为顶点平均，x̄=2.6667。"
      }
    },
    {
      "id": "c14-review-q07",
      "question": {
        "en": "Uniform solid has radius r(x)=6·(x/8)^0.5 for 0≤x≤8 m. Find centroid x. (Choose the closest value.)",
        "zh": "均匀旋转体半径 r(x)=6·(x/8)^0.5，0≤x≤8 m，求质心 x。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "5.3333 m",
          "zh": "5.3333 m"
        },
        {
          "en": "8 m",
          "zh": "8 m"
        },
        {
          "en": "4 m",
          "zh": "4 m"
        },
        {
          "en": "6.6667 m",
          "zh": "6.6667 m"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "A∝x^1; x̄=(∫x^2dx)/(∫x^1dx)=2/3×8=5.3333.",
        "zh": "截面积正比于 x^1，对 xA 与 A 积分取比得 5.3333。"
      }
    },
    {
      "id": "c14-review-q08",
      "question": {
        "en": "A uniform beam of length 16 m and weight 40 N rests on supports at both ends. A 20 N load is 7 m from left. Find left reaction.",
        "zh": "长 16 m、重 40 N 的均匀梁两端支撑，20 N 载荷距左端 7 m。求左端支持力。"
      },
      "options": [
        {
          "en": "46.875 N",
          "zh": "46.875 N"
        },
        {
          "en": "23.4375 N",
          "zh": "23.4375 N"
        },
        {
          "en": "31.25 N",
          "zh": "31.25 N"
        },
        {
          "en": "39.0625 N",
          "zh": "39.0625 N"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "Moments about left: Rᵣ×16=40×8+20×7; Rᵣ=28.75. Vertical balance: Rₗ=31.25, sum=60.",
        "zh": "对左端取矩：Rᵣ=28.75；竖直平衡 Rₗ=31.25，合支持力=60。"
      }
    },
    {
      "id": "c14-review-q09",
      "question": {
        "en": "A couple of two opposite 20 N forces has perpendicular separation 7 m. Find its moment.",
        "zh": "一对反向 20 N 的力作用线间距 7 m，求力偶矩大小。"
      },
      "options": [
        {
          "en": "210 N m",
          "zh": "210 N m"
        },
        {
          "en": "140 N m",
          "zh": "140 N m"
        },
        {
          "en": "175 N m",
          "zh": "175 N m"
        },
        {
          "en": "105 N m",
          "zh": "105 N m"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "M=Fd=140.",
        "zh": "M=Fd=140。"
      }
    },
    {
      "id": "c14-review-q10",
      "question": {
        "en": "A uniform rod of length 16 m and mass 12 kg is joined at x=0 to a rod extending left 8 m with mass 6 kg. Find x̄.",
        "zh": "两杆在 x=0 相接，右杆长 16 m、质量 12 kg，左杆长 8 m、质量 6 kg，求质心 x̄。"
      },
      "options": [
        {
          "en": "3 m",
          "zh": "3 m"
        },
        {
          "en": "4 m",
          "zh": "4 m"
        },
        {
          "en": "6 m",
          "zh": "6 m"
        },
        {
          "en": "5 m",
          "zh": "5 m"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Centres at 8 and −4; x̄=(12×8−6×4)/18=4.",
        "zh": "分别取两杆中点并按质量加权，x̄=4。"
      }
    },
    {
      "id": "c14-review-q11",
      "question": {
        "en": "Uniform cylinder has length 8 m. Find centroid distance from one end.",
        "zh": "均匀圆柱长 8 m，求质心距一端的距离。"
      },
      "options": [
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
        },
        {
          "en": "6 m",
          "zh": "6 m"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "By symmetry x̄=h/2=4.",
        "zh": "由对称性 x̄=h/2=4。"
      }
    },
    {
      "id": "c14-review-q12",
      "question": {
        "en": "A uniform beam of length 16 m and weight 40 N rests on supports at both ends. A 20 N load is 7 m from left. Find sum of reactions.",
        "zh": "长 16 m、重 40 N 的均匀梁两端支撑，20 N 载荷距左端 7 m。求两端支持力之和。"
      },
      "options": [
        {
          "en": "45 N",
          "zh": "45 N"
        },
        {
          "en": "90 N",
          "zh": "90 N"
        },
        {
          "en": "75 N",
          "zh": "75 N"
        },
        {
          "en": "60 N",
          "zh": "60 N"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "Moments about left: Rᵣ×16=40×8+20×7; Rᵣ=28.75. Vertical balance: Rₗ=31.25, sum=60.",
        "zh": "对左端取矩：Rᵣ=28.75；竖直平衡 Rₗ=31.25，合支持力=60。"
      }
    },
    {
      "id": "c14-review-q13",
      "question": {
        "en": "A force produces 140 N m of moment at perpendicular distance 7 m. Find force.",
        "zh": "垂直力臂 7 m，力矩 140 N m，求力大小。"
      },
      "options": [
        {
          "en": "15 N",
          "zh": "15 N"
        },
        {
          "en": "30 N",
          "zh": "30 N"
        },
        {
          "en": "20 N",
          "zh": "20 N"
        },
        {
          "en": "25 N",
          "zh": "25 N"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "F=M/d=140/7=20.",
        "zh": "F=M/d=20。"
      }
    },
    {
      "id": "c14-review-q14",
      "question": {
        "en": "A uniform rectangle spans 0≤x≤16, 0≤y≤2 m. Remove its upper-right quarter. Find remaining centroid x. (Choose the closest value.)",
        "zh": "均匀矩形范围 0≤x≤16、0≤y≤2 m，挖去右上四分之一，求剩余质心 x。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "8.3333 m",
          "zh": "8.3333 m"
        },
        {
          "en": "6.6667 m",
          "zh": "6.6667 m"
        },
        {
          "en": "5 m",
          "zh": "5 m"
        },
        {
          "en": "10 m",
          "zh": "10 m"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Area=32; removed area=8, centroid x=12. x̄=(32×8−8×12)/24=6.6667.",
        "zh": "用原矩形一阶矩减去挖孔一阶矩，再除以剩余面积，x̄=6.6667。"
      }
    },
    {
      "id": "c14-review-q15",
      "question": {
        "en": "A uniform solid hemisphere has radius 6 m. Find centroid distance from its flat face.",
        "zh": "均匀实心半球半径 6 m，求质心距平底面的距离。"
      },
      "options": [
        {
          "en": "2.8125 m",
          "zh": "2.8125 m"
        },
        {
          "en": "1.6875 m",
          "zh": "1.6875 m"
        },
        {
          "en": "3.375 m",
          "zh": "3.375 m"
        },
        {
          "en": "2.25 m",
          "zh": "2.25 m"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "A(x)=π(6²−x²); ratio of integrals ∫xA/∫A=3r/8=2.25.",
        "zh": "截面积 A(x)=π(r²−x²)，从 0 到 r 积分，质心 3r/8=2.25。"
      }
    },
    {
      "id": "c14-review-q16",
      "question": {
        "en": "A block weighing 40 N is on a rough horizontal surface with μ=0.2. Find limiting friction.",
        "zh": "重 40 N 的物块位于粗糙水平面，μ=0.2，求极限摩擦力。"
      },
      "options": [
        {
          "en": "10 N",
          "zh": "10 N"
        },
        {
          "en": "6 N",
          "zh": "6 N"
        },
        {
          "en": "12 N",
          "zh": "12 N"
        },
        {
          "en": "8 N",
          "zh": "8 N"
        }
      ],
      "correct": 3,
      "explanation": {
        "en": "R=W=40; Fmax=μR=8.",
        "zh": "支持力 R=W，极限摩擦力 μR=8。"
      }
    },
    {
      "id": "c14-review-q17",
      "question": {
        "en": "A 22 N upward force acts 8 m right of a pivot. Find anticlockwise moment.",
        "zh": "支点右侧 8 m 处施加向上 22 N 的力，求逆时针力矩。"
      },
      "options": [
        {
          "en": "220 N m",
          "zh": "220 N m"
        },
        {
          "en": "264 N m",
          "zh": "264 N m"
        },
        {
          "en": "176 N m",
          "zh": "176 N m"
        },
        {
          "en": "132 N m",
          "zh": "132 N m"
        }
      ],
      "correct": 2,
      "explanation": {
        "en": "M=Fd=22×8=176.",
        "zh": "M=Fd=22×8=176。"
      }
    },
    {
      "id": "c14-review-q18",
      "question": {
        "en": "Masses 7 kg and 14 kg lie at x=0 and x=9 m. Find centre of mass x.",
        "zh": "质量 7 kg、14 kg 位于 x=0 与 x=9 m，求质心横坐标。"
      },
      "options": [
        {
          "en": "9 m",
          "zh": "9 m"
        },
        {
          "en": "6 m",
          "zh": "6 m"
        },
        {
          "en": "4.5 m",
          "zh": "4.5 m"
        },
        {
          "en": "7.5 m",
          "zh": "7.5 m"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "x̄=(0+14×9)/21=6.",
        "zh": "质量加权平均 x̄=6。"
      }
    },
    {
      "id": "c14-review-q19",
      "question": {
        "en": "Uniform solid has radius r(x)=7·(x/9)^1 for 0≤x≤9 m. Find centroid x.",
        "zh": "均匀旋转体半径 r(x)=7·(x/9)^1，0≤x≤9 m，求质心 x。"
      },
      "options": [
        {
          "en": "6.75 m",
          "zh": "6.75 m"
        },
        {
          "en": "10.125 m",
          "zh": "10.125 m"
        },
        {
          "en": "5.0625 m",
          "zh": "5.0625 m"
        },
        {
          "en": "8.4375 m",
          "zh": "8.4375 m"
        }
      ],
      "correct": 0,
      "explanation": {
        "en": "A∝x^2; x̄=(∫x^3dx)/(∫x^2dx)=3/4×9=6.75.",
        "zh": "截面积正比于 x^2，对 xA 与 A 积分取比得 6.75。"
      }
    },
    {
      "id": "c14-review-q20",
      "question": {
        "en": "A uniform beam of length 18 m and weight 44 N rests on supports at both ends. A 22 N load is 8 m from left. Find right reaction. (Choose the closest value.)",
        "zh": "长 18 m、重 44 N 的均匀梁两端支撑，22 N 载荷距左端 8 m。求右端支持力。（选择最接近的值。）"
      },
      "options": [
        {
          "en": "23.8333 N",
          "zh": "23.8333 N"
        },
        {
          "en": "31.7778 N",
          "zh": "31.7778 N"
        },
        {
          "en": "39.7222 N",
          "zh": "39.7222 N"
        },
        {
          "en": "47.6667 N",
          "zh": "47.6667 N"
        }
      ],
      "correct": 1,
      "explanation": {
        "en": "Moments about left: Rᵣ×18=44×9+22×8; Rᵣ=31.7778. Vertical balance: Rₗ=34.2222, sum=66.",
        "zh": "对左端取矩：Rᵣ=31.7778；竖直平衡 Rₗ=34.2222，合支持力=66。"
      }
    }
  ],
  "pastpapers": [
    {
      "title": {
        "en": "1. The moment of a force",
        "zh": "1. 力矩"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A 30 N upward force acts 12 m right of a pivot. Find anticlockwise moment.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>支点右侧 12 m 处施加向上 30 N 的力，求逆时针力矩。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>M=Fd=30×12=360.</p><p><b>Answer: 360 N m</b></p>",
        "zh": "<p>M=Fd=30×12=360。</p><p><b>答案：360 N m</b></p>"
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
        "en": "3. Centres of mass of solids",
        "zh": "3. 立体的质心"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>Uniform solid has radius r(x)=11·(x/13)^1 for 0≤x≤13 m. Find centroid x.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>均匀旋转体半径 r(x)=11·(x/13)^1，0≤x≤13 m，求质心 x。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>A∝x^2; x̄=(∫x^3dx)/(∫x^2dx)=3/4×13=9.75.</p><p><b>Answer: 9.75 m</b></p>",
        "zh": "<p>截面积正比于 x^2，对 xA 与 A 积分取比得 9.75。</p><p><b>答案：9.75 m</b></p>"
      }
    },
    {
      "title": {
        "en": "4. Objects in equilibrium",
        "zh": "4. 物体的平衡"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A uniform beam of length 26 m and weight 60 N rests on supports at both ends. A 30 N load is 12 m from left. Find right reaction.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>长 26 m、重 60 N 的均匀梁两端支撑，30 N 载荷距左端 12 m。求右端支持力。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>Moments about left: Rᵣ×26=60×13+30×12; Rᵣ=43.8462. Vertical balance: Rₗ=46.1538, sum=90.</p><p><b>Answer: 43.8462 N</b></p>",
        "zh": "<p>对左端取矩：Rᵣ=43.8462；竖直平衡 Rₗ=46.1538，合支持力=90。</p><p><b>答案：43.8462 N</b></p>"
      }
    },
    {
      "title": {
        "en": "5. The moment of a force",
        "zh": "5. 力矩"
      },
      "source": {
        "en": "Math1234567 · Original exam-style practice (not official past paper)",
        "zh": "Math1234567 · 原创考试风格练习（非官方真题）"
      },
      "questionHtml": {
        "en": "<p>A force of 30 N acts at 30° above a 12 m horizontal lever. Find moment magnitude.</p><p>Show your method. Give non-exact answers to 4 decimal places.</p>",
        "zh": "<p>30 N 的力与长 12 m 的水平杠杆夹角 30°，求力矩大小。</p><p>写出计算步骤；非精确答案保留四位小数。</p>"
      },
      "solutionHtml": {
        "en": "<p>M=Fd sin30°=180.</p><p><b>Answer: 180 N m</b></p>",
        "zh": "<p>M=Fd sin30°=180。</p><p><b>答案：180 N m</b></p>"
      }
    },
    {
      "title": {
        "en": "6. Centres of mass of rods and laminas",
        "zh": "6. 细杆与薄片的质心"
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
    }
  ],
  "references": []
};
