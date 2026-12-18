/* 高考数学满分宝典 · 限时模考仿真卷（新课标Ⅰ卷结构）
   19 题 / 150 分 / 120 分钟：
     单选 8 × 5 = 40 分，多选 3 × 6 = 18 分，填空 3 × 5 = 15 分，
     解答 4 题 = 13 + 15 + 15 + 17 = 60 分（第 19 题为导数压轴）。
   字段：
     id / topic / kp / type: "single" | "multi" | "fill" | "solve"
     stem 题干 HTML，options 选项，answer 正确下标数组（客观题）
     accept 填空可接受答案数组（fill），max 分值
     points 解答题评分点 [{ t: 说明, s: 分值 }]（solve），ref 参考答案
     explain 讲解（客观题判分后展示） */
(function () {
  "use strict";

  var PAPER = [
    /* ---------- 一、单选题（8 × 5 分） ---------- */
    {
      id: "mk01", topic: "T7", kp: "set-ops", type: "single", max: 5,
      stem: "已知集合 <span class='mono'>A = {x | 1 &lt; x &lt; 4}，B = {x | 2 &lt; x &lt; 6}</span>，则 <span class='mono'>A ∩ B =</span>（　）",
      options: ["{x | 2 &lt; x &lt; 4}", "{x | 1 &lt; x &lt; 6}", "{x | 2 &lt; x &lt; 6}", "{x | 1 &lt; x &lt; 4}"],
      answer: [0],
      explain: "数轴取公共部分：既要大于 2、又要小于 4，得 <span class='mono'>(2, 4)</span>。集合运算先画数轴，端点开闭逐一核对。"
    },
    {
      id: "mk02", topic: "T7", kp: "complex-num", type: "single", max: 5,
      stem: "复数 <span class='mono'>z = (2 + i)(1 − i)</span>（<span class='mono'>i</span> 为虚数单位），则 <span class='mono'>|z| =</span>（　）",
      options: ["√10", "√5", "2", "3"],
      answer: [0],
      explain: "乘法展开 <span class='mono'>z = 2 − 2i + i − i² = 3 − i</span>，故 <span class='mono'>|z| = √(9 + 1) = √10</span>。也可用模的乘法：<span class='mono'>|z| = |2+i|·|1−i| = √5 × √2 = √10</span>。"
    },
    {
      id: "mk03", topic: "T5", kp: "tri-identity", type: "single", max: 5,
      stem: "已知 <span class='mono'>sinα = 3/5</span>，<span class='mono'>α ∈ (0, π/2)</span>，则 <span class='mono'>cos 2α =</span>（　）",
      options: ["7/25", "−7/25", "12/25", "−12/25"],
      answer: [0],
      explain: "二倍角公式 <span class='mono'>cos2α = 1 − 2sin²α = 1 − 2×9/25 = 7/25</span>。已知正弦求余弦的二倍角，优先选只含 <span class='mono'>sinα</span> 的形式，免去求 <span class='mono'>cosα</span> 的符号讨论。"
    },
    {
      id: "mk04", topic: "T4", kp: "stat-data", type: "single", max: 5,
      stem: "某小组 8 名学生的身高（单位：<span class='mono'>cm</span>）依次为 165、170、172、175、178、180、183、185，则这组数据的 75 百分位数是（　）",
      options: ["180", "178", "181.5", "183"],
      answer: [2],
      explain: "<span class='mono'>n = 8</span>，<span class='mono'>8 × 75% = 6</span> 为整数，按规则取第 6、7 个数的平均：<span class='mono'>(180 + 183)/2 = 181.5</span>。百分位数：先算 <span class='mono'>n × p%</span>，是整数取该位与下一位的平均，不是整数向上取整取该位。"
    },
    {
      id: "mk05", topic: "T3", kp: "geo3-measure", type: "single", max: 5,
      stem: "一个长方体的长、宽、高分别为 3、4、12，则该长方体外接球的表面积是（　）",
      options: ["169π", "144π", "196π", "25π"],
      answer: [0],
      explain: "长方体外接球直径 = 体对角线 <span class='mono'>= √(3²+4²+12²) = √169 = 13</span>，故 <span class='mono'>S = 4πR² = πd² = 169π</span>。"
    },
    {
      id: "mk06", topic: "T1", kp: "func-basic-exp", type: "single", max: 5,
      stem: "函数 <span class='mono'>f(x) = 2<sup>x</sup> + 2<sup>−x</sup></span>（　）",
      options: ["是偶函数，最小值为 2", "是奇函数，最小值为 2", "是偶函数，最小值为 0", "是奇函数，最小值为 0"],
      answer: [0],
      explain: "<span class='mono'>f(−x) = 2<sup>−x</sup> + 2<sup>x</sup> = f(x)</span>，是偶函数；由基本不等式 <span class='mono'>2<sup>x</sup> + 2<sup>−x</sup> ≥ 2√(2<sup>x</sup>·2<sup>−x</sup>) = 2</span>，当 <span class='mono'>x = 0</span> 取等，最小值 2。"
    },
    {
      id: "mk07", topic: "T6", kp: "seq-ap-gp", type: "single", max: 5,
      stem: "等差数列 <span class='mono'>{a<sub>n</sub>}</span> 中，<span class='mono'>a<sub>2</sub> = 5，a<sub>6</sub> = 17</span>，则前 10 项和 <span class='mono'>S<sub>10</sub> =</span>（　）",
      options: ["155", "150", "160", "145"],
      answer: [0],
      explain: "<span class='mono'>a<sub>6</sub> − a<sub>2</sub> = 4d = 12 ⇒ d = 3</span>，<span class='mono'>a<sub>1</sub> = a<sub>2</sub> − d = 2</span>，<span class='mono'>S<sub>10</sub> = 10×2 + 10×9/2×3 = 20 + 135 = 155</span>。"
    },
    {
      id: "mk08", topic: "T2", kp: "ana-conic-def", type: "single", max: 5,
      stem: "双曲线 <span class='mono'>x² − y²/3 = 1</span> 的离心率是（　）",
      options: ["2", "√2", "√3", "3/2"],
      answer: [0],
      explain: "<span class='mono'>a² = 1，b² = 3</span>，故 <span class='mono'>c² = a² + b² = 4</span>，<span class='mono'>e = c/a = 2</span>。双曲线是 <span class='mono'>c² = a² + b²</span>，别和椭圆的 <span class='mono'>a² = b² + c²</span> 记混。"
    },

    /* ---------- 二、多选题（3 × 6 分，全对 6 分、部分对 3 分、错选 0 分） ---------- */
    {
      id: "mk09", topic: "T1", kp: "deriv-monotone", type: "multi", max: 6,
      stem: "已知函数 <span class='mono'>f(x) = x³ − 3x</span>，则（　）",
      options: [
        "<span class='mono'>f(x)</span> 的极大值为 2",
        "<span class='mono'>f(x)</span> 在 <span class='mono'>(−∞, −1)</span> 上单调递增",
        "<span class='mono'>f(x)</span> 的极小值为 −2",
        "<span class='mono'>f(x)</span> 有 2 个零点"
      ],
      answer: [0, 1, 2],
      explain: "<span class='mono'>f′(x) = 3x² − 3 = 3(x−1)(x+1)</span>，<span class='mono'>x &lt; −1</span> 时导数为正递增（B 对）；<span class='mono'>x = −1</span> 取极大值 <span class='mono'>(−1)³ − 3(−1) = 2</span>（A 对）、<span class='mono'>x = 1</span> 取极小值 −2（C 对）；<span class='mono'>f(x) = x(x² − 3)</span>，零点为 <span class='mono'>0、±√3</span> 共 3 个，D 错。"
    },
    {
      id: "mk10", topic: "T3", kp: "geo3-parallel", type: "multi", max: 6,
      stem: "正方体 <span class='mono'>ABCD-A₁B₁C₁D₁</span> 棱长为 2，<span class='mono'>E</span> 为棱 <span class='mono'>CC₁</span> 的中点，则（　）",
      options: [
        "<span class='mono'>AC ⊥ BD₁</span>",
        "直线 <span class='mono'>AE</span> 与 <span class='mono'>BD₁</span> 所成角为 60°",
        "三棱锥 <span class='mono'>E-ABC</span> 的体积为 <span class='mono'>2/3</span>",
        "<span class='mono'>BD₁ ⊥ 平面 AB₁C</span>"
      ],
      answer: [0, 2, 3],
      explain: "建系：A(0,0,0)、B(2,0,0)、C(2,2,0)、C₁(2,2,2)、D₁(0,2,2)、E(2,2,1)，则 <span class='mono'>AC = (2,2,0)，BD₁ = (−2,2,2)，AE = (2,2,1)，AB₁ = (2,0,2)</span>。A 对：<span class='mono'>AC·BD₁ = −4 + 4 + 0 = 0</span>；C 对：<span class='mono'>V = (1/3)·S△ABC·h = (1/3)×2×1 = 2/3</span>（<span class='mono'>E</span> 到底面距离为 1）；D 对：<span class='mono'>BD₁ ⊥ AC</span> 且 <span class='mono'>BD₁·AB₁ = −4 + 0 + 4 = 0</span>，<span class='mono'>AC ∩ AB₁ = A</span>，故线面垂直；B 错：<span class='mono'>cosθ = |AE·BD₁|/(|AE||BD₁|) = 2/(3×2√3) = √3/9 ≠ 1/2</span>，所成角不是 60°。"
    },
    {
      id: "mk11", topic: "T4", kp: "dist-model", type: "multi", max: 6,
      stem: "已知随机变量 <span class='mono'>X ~ B(5, 1/2)</span>，则（　）",
      options: [
        "<span class='mono'>E(X) = 5/2</span>",
        "<span class='mono'>D(X) = 5/4</span>",
        "<span class='mono'>P(X = 0) = P(X = 5)</span>",
        "<span class='mono'>P(X ≤ 1) = 1/2</span>"
      ],
      answer: [0, 1, 2],
      explain: "A 对：<span class='mono'>E = np = 5/2</span>；B 对：<span class='mono'>D = np(1−p) = 5/4</span>；C 对：对称分布 <span class='mono'>C(5,0) = C(5,5)</span>；D 错：<span class='mono'>P(X ≤ 1) = [C(5,0) + C(5,1)]/32 = 6/32 = 3/16 ≠ 1/2</span>。"
    },

    /* ---------- 三、填空题（3 × 5 分） ---------- */
    {
      id: "mk12", topic: "T7", kp: "count-binomial", type: "fill", max: 5,
      stem: "二项式 <span class='mono'>(x − 2)<sup>4</sup></span> 的展开式中 <span class='mono'>x²</span> 的系数为 ______。",
      accept: ["24"],
      explain: "通项 <span class='mono'>T<sub>r+1</sub> = C(4,r)x<sup>4−r</sup>(−2)<sup>r</sup></span>，取 <span class='mono'>4 − r = 2 ⇒ r = 2</span>，系数 <span class='mono'>= C(4,2)×(−2)² = 6×4 = 24</span>。符号与系数一起算。"
    },
    {
      id: "mk13", topic: "T2", kp: "ana-conic-prop", type: "fill", max: 5,
      stem: "椭圆 <span class='mono'>x²/4 + y²/2 = 1</span> 的离心率为 ______。",
      accept: ["√2/2"],
      explain: "<span class='mono'>a² = 4，b² = 2</span>，故 <span class='mono'>c² = a² − b² = 2</span>，<span class='mono'>e = c/a = √2/2</span>。先算 <span class='mono'>c</span> 再相除。"
    },
    {
      id: "mk14", topic: "T2", kp: "ana-conic-def", type: "fill", max: 5,
      stem: "抛物线 <span class='mono'>y² = 4x</span> 上一点 <span class='mono'>P</span> 到焦点的距离为 5，则点 <span class='mono'>P</span> 到 <span class='mono'>y</span> 轴的距离是 ______。",
      accept: ["4"],
      explain: "焦点 <span class='mono'>F(1, 0)</span>，准线 <span class='mono'>x = −1</span>。由抛物线定义，点到焦点距离 = 点到准线距离：<span class='mono'>x<sub>P</sub> + 1 = 5 ⇒ x<sub>P</sub> = 4</span>，故点 <span class='mono'>P</span> 到 <span class='mono'>y</span> 轴的距离为 4。定义是抛物线计算的第一入口。"
    },

    /* ---------- 四、解答题（13 + 15 + 15 + 17 = 60 分，按评分点自评） ---------- */
    {
      id: "mk15", topic: "T5", kp: "tri-solve", type: "solve", max: 13,
      stem: "<span class='mono'>△ABC</span> 的内角 <span class='mono'>A、B、C</span> 的对边分别为 <span class='mono'>a、b、c</span>，已知 <span class='mono'>2c·cosB = 2a − b</span>。<br>（1）求角 <span class='mono'>C</span>；<br>（2）若 <span class='mono'>c = √7，S<sub>△ABC</sub> = 3√3/2</span>，求 <span class='mono'>a、b</span>。",
      points: [
        { t: "由正弦定理或余弦定理将已知式化为角的关系", s: 3 },
        { t: "求得 <span class='mono'>C = π/3</span>", s: 2 },
        { t: "规范作答：内角范围检验", s: 1 },
        { t: "由面积公式得 <span class='mono'>ab = 6</span>", s: 3 },
        { t: "由余弦定理得 <span class='mono'>a² + b² = 13</span>", s: 2 },
        { t: "解出 <span class='mono'>{a, b} = {2, 3}</span>", s: 2 }
      ],
      ref: "（1）由正弦定理 <span class='mono'>2sinC·cosB = 2sinA − sinB</span>，即 <span class='mono'>2sinC·cosB = 2sin(B+C) − sinB = 2sinB·cosC + 2cosB·sinC − sinB</span>，整理得 <span class='mono'>0 = 2sinB·cosC − sinB</span>，因 <span class='mono'>sinB &gt; 0</span>，故 <span class='mono'>cosC = 1/2</span>，又 <span class='mono'>C ∈ (0, π)</span>，所以 <span class='mono'>C = π/3</span>。<br>（2）由 <span class='mono'>S = (1/2)ab·sinC = 3√3/2</span> 得 <span class='mono'>ab = 6</span>；由余弦定理 <span class='mono'>c² = a² + b² − 2ab·cosC</span> 得 <span class='mono'>7 = a² + b² − 6</span>，即 <span class='mono'>a² + b² = 13</span>。联立 <span class='mono'>(a+b)² = 25</span>、<span class='mono'>(a−b)² = 1</span>，得 <span class='mono'>a = 3，b = 2</span> 或 <span class='mono'>a = 2，b = 3</span>。"
    },
    {
      id: "mk16", topic: "T3", kp: "geo3-parallel", type: "solve", max: 15,
      stem: "如图，四边形 <span class='mono'>ABCD</span> 为正方形，<span class='mono'>PA ⊥ 平面ABCD</span>，<span class='mono'>PA = AB = 2</span>，<span class='mono'>E</span> 是 <span class='mono'>PD</span> 的中点。<br>（1）求证：<span class='mono'>BD ⊥ 平面 PAC</span>；<br>（2）求直线 <span class='mono'>PB</span> 与平面 <span class='mono'>PCD</span> 所成角的正弦值。",
      points: [
        { t: "由 <span class='mono'>PA ⊥ 平面ABCD</span> 得 <span class='mono'>PA ⊥ BD</span>", s: 3 },
        { t: "正方形性质 <span class='mono'>AC ⊥ BD</span>，两线相交证得 <span class='mono'>BD ⊥ 平面 PAC</span>", s: 3 },
        { t: "以 <span class='mono'>A</span> 为原点建系，写出 <span class='mono'>P、B、C、D</span> 坐标", s: 3 },
        { t: "求平面 <span class='mono'>PCD</span> 的一个法向量 <span class='mono'>n = (0, 1, 1)</span>", s: 3 },
        { t: "由线面角公式得 <span class='mono'>sinθ = 1/2</span>，即所成角为 30°", s: 3 }
      ],
      ref: "（1）因为 <span class='mono'>PA ⊥ 平面ABCD</span>，<span class='mono'>BD ⊂ 平面ABCD</span>，所以 <span class='mono'>PA ⊥ BD</span>；正方形 <span class='mono'>ABCD</span> 中 <span class='mono'>AC ⊥ BD</span>，又 <span class='mono'>PA ∩ AC = A</span>，<span class='mono'>PA、AC ⊂ 平面PAC</span>，故 <span class='mono'>BD ⊥ 平面PAC</span>。<br>（2）以 <span class='mono'>A</span> 为原点，<span class='mono'>AB、AD、AP</span> 所在直线为轴建立空间直角坐标系：<span class='mono'>P(0,0,2)，B(2,0,0)，C(2,2,0)，D(0,2,0)</span>。<span class='mono'>PB = (2,0,−2)，PC = (2,2,−2)，PD = (0,2,−2)</span>。设平面 <span class='mono'>PCD</span> 的法向量 <span class='mono'>n = (x,y,z)</span>，由 <span class='mono'>n·PC = 0 且 n·PD = 0</span> 得 <span class='mono'>2x + 2y − 2z = 0，2y − 2z = 0</span>，取 <span class='mono'>y = z = 1</span> 得 <span class='mono'>x = 0</span>，即 <span class='mono'>n = (0,1,1)</span>。设直线 <span class='mono'>PB</span> 与平面 <span class='mono'>PCD</span> 所成角为 <span class='mono'>θ</span>，则 <span class='mono'>sinθ = |PB·n|/(|PB|·|n|) = |0 + 0 − 2|/(2√2 × √2) = 2/4 = 1/2</span>，又 <span class='mono'>θ ∈ [0°, 90°]</span>，故 <span class='mono'>θ = 30°</span>。"
    },
    {
      id: "mk17", topic: "T4", kp: "prob-classical", type: "solve", max: 15,
      stem: "甲、乙两人进行乒乓球比赛，每局甲获胜的概率为 <span class='mono'>3/4</span>，各局结果相互独立。<br>（1）采用三局两胜制，求甲最终获胜的概率；<br>（2）采用五局三胜制，设比赛结束时共打了 <span class='mono'>X</span> 局，求 <span class='mono'>X</span> 的分布列与数学期望。",
      points: [
        { t: "拆互斥情形：甲 2:0 胜 <span class='mono'>= 9/16</span>", s: 3 },
        { t: "甲 2:1 胜 <span class='mono'>= 9/32</span>，相加得 <span class='mono'>27/32</span>", s: 3 },
        { t: "<span class='mono'>X</span> 的可能取值为 3、4、5", s: 1 },
        { t: "<span class='mono'>P(X=3) = 7/16</span>", s: 3 },
        { t: "<span class='mono'>P(X=4) = 45/128，P(X=5) = 27/128</span>", s: 2 },
        { t: "写出分布列并求得 <span class='mono'>E(X) = 483/128</span>", s: 3 }
      ],
      ref: "（1）甲获胜含两种互斥情形：2:0 胜 <span class='mono'>= (3/4)² = 9/16</span>；2:1 胜（前两局各胜一局、第三局甲胜）<span class='mono'>= C(2,1)×(3/4)×(1/4)×(3/4) = 9/32</span>。相加 <span class='mono'>= 18/32 + 9/32 = 27/32</span>。<br>（2）五局三胜下 <span class='mono'>X ∈ {3, 4, 5}</span>。<span class='mono'>P(X=3) = (3/4)³ + (1/4)³ = 27/64 + 1/64 = 7/16</span>（一方 3:0）；<span class='mono'>P(X=4) = C(3,2)(3/4)²(1/4)×(3/4) + C(3,2)(1/4)²(3/4)×(1/4) = 81/256 + 9/256 = 45/128</span>（一方 3:1）；<span class='mono'>P(X=5) = 1 − 7/16 − 45/128 = 1 − 56/128 − 45/128 = 27/128</span>（打满 5 局）。分布列：<span class='mono'>P(X=3) = 7/16，P(X=4) = 45/128，P(X=5) = 27/128</span>。<span class='mono'>E(X) = 3×56/128 + 4×45/128 + 5×27/128 = (168 + 180 + 135)/128 = 483/128</span>。"
    },
    {
      id: "mk18", topic: "T2", kp: "ana-conic-prop", type: "solve", max: 17,
      stem: "已知椭圆 <span class='mono'>C: x²/a² + y²/b² = 1（a &gt; b &gt; 0）</span> 的离心率为 <span class='mono'>√3/2</span>，且椭圆 <span class='mono'>C</span> 的短轴长为 2。<br>（1）求椭圆 <span class='mono'>C</span> 的方程；<br>（2）若过点 <span class='mono'>F(√3, 0)</span> 的直线 <span class='mono'>l</span> 与椭圆 <span class='mono'>C</span> 交于 <span class='mono'>A、B</span> 两点，且 <span class='mono'>|AB| = 8/3</span>，求直线 <span class='mono'>l</span> 的方程。",
      points: [
        { t: "由 <span class='mono'>e = √3/2、2b = 2</span> 求出 <span class='mono'>a² = 4、b² = 1</span>", s: 3 },
        { t: "写出椭圆方程 <span class='mono'>x²/4 + y² = 1</span>", s: 3 },
        { t: "设直线方程并讨论斜率不存在的情形（舍去）", s: 2 },
        { t: "联立椭圆，用韦达定理表示弦长 <span class='mono'>|AB| = 4(1+k²)/(1+4k²)</span>", s: 4 },
        { t: "由 <span class='mono'>|AB| = 8/3</span> 解得 <span class='mono'>k² = 1/5</span>", s: 3 },
        { t: "写出直线方程 <span class='mono'>y = ±(√5/5)(x − √3)</span>", s: 2 }
      ],
      ref: "（1）<span class='mono'>e = c/a = √3/2</span>，<span class='mono'>2b = 2 ⇒ b = 1</span>；由 <span class='mono'>a² = b² + c²</span> 且 <span class='mono'>c² = (3/4)a²</span> 得 <span class='mono'>a² = 4</span>，故椭圆方程为 <span class='mono'>x²/4 + y² = 1</span>。<br>（2）若直线 <span class='mono'>l</span> 斜率不存在，方程为 <span class='mono'>x = √3</span>，代入椭圆得 <span class='mono'>y² = 1/4</span>，<span class='mono'>|AB| = 1 ≠ 8/3</span>，舍去。设 <span class='mono'>l: y = k(x − √3)</span>，代入 <span class='mono'>x² + 4k²(x − √3)² = 4</span>，整理得 <span class='mono'>(1 + 4k²)x² − 8√3k²x + 12k² − 4 = 0</span>。判别式 <span class='mono'>Δ = 192k⁴ − 4(1+4k²)(12k²−4) = 16(k² + 1)</span>。<span class='mono'>|AB| = √(1+k²)·√Δ/(1+4k²) = 4(1+k²)/(1+4k²)</span>。令 <span class='mono'>4(1+k²)/(1+4k²) = 8/3</span>，解得 <span class='mono'>k² = 1/5</span>，即 <span class='mono'>k = ±√5/5</span>，故直线 <span class='mono'>l</span> 的方程为 <span class='mono'>y = ±(√5/5)(x − √3)</span>。"
    },
    {
      id: "mk19", topic: "T1", kp: "deriv-proof", type: "solve", max: 17,
      stem: "已知函数 <span class='mono'>f(x) = x − 1 − lnx</span>。<br>（1）证明：<span class='mono'>f(x) ≥ 0</span> 对 <span class='mono'>x ∈ (0, +∞)</span> 恒成立；<br>（2）证明：<span class='mono'>ln(n+1) &lt; 1 + 1/2 + 1/3 + … + 1/n</span> 对正整数 <span class='mono'>n ≥ 2</span> 恒成立。",
      points: [
        { t: "求导 <span class='mono'>f′(x) = 1 − 1/x</span> 并讨论单调性", s: 3 },
        { t: "得最小值 <span class='mono'>f(1) = 0</span>，证得 <span class='mono'>f(x) ≥ 0</span>", s: 3 },
        { t: "由（1）得 <span class='mono'>lnx &lt; x − 1</span>（<span class='mono'>x ≠ 1</span> 时严格小于）", s: 3 },
        { t: "取 <span class='mono'>x = (k+1)/k</span> 得 <span class='mono'>ln(k+1) − lnk &lt; 1/k</span>", s: 4 },
        { t: "对 <span class='mono'>k = 1, 2, …, n</span> 累加并化简得结论", s: 4 }
      ],
      ref: "（1）<span class='mono'>f(x)</span> 定义域为 <span class='mono'>(0, +∞)</span>，<span class='mono'>f′(x) = 1 − 1/x = (x − 1)/x</span>。当 <span class='mono'>0 &lt; x &lt; 1</span> 时 <span class='mono'>f′(x) &lt; 0</span>，<span class='mono'>f</span> 递减；当 <span class='mono'>x &gt; 1</span> 时 <span class='mono'>f′(x) &gt; 0</span>，<span class='mono'>f</span> 递增。故 <span class='mono'>f</span> 在 <span class='mono'>x = 1</span> 处取最小值 <span class='mono'>f(1) = 1 − 1 − 0 = 0</span>，即 <span class='mono'>f(x) ≥ 0</span> 恒成立。<br>（2）由（1）知 <span class='mono'>x − 1 − lnx &gt; 0</span>（<span class='mono'>x ≠ 1</span> 时严格大于），即 <span class='mono'>lnx &lt; x − 1</span>。取 <span class='mono'>x = (k+1)/k</span>（<span class='mono'>k ≥ 1</span>），得 <span class='mono'>ln[(k+1)/k] &lt; (k+1)/k − 1 = 1/k</span>，即 <span class='mono'>ln(k+1) − lnk &lt; 1/k</span>。对 <span class='mono'>k = 1, 2, …, n</span> 累加：左边 = <span class='mono'>ln(n+1) − ln1 = ln(n+1)</span>，右边 = <span class='mono'>1 + 1/2 + … + 1/n</span>，故 <span class='mono'>ln(n+1) &lt; 1 + 1/2 + … + 1/n</span>。"
    }
  ];

  window.GK_MOCK = PAPER;
})();
