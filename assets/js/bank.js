/* 高考数学满分宝典 · 题库数据（单一数据源）
   BANK：专项训练/每日一练用客观题（单选 + 多选），77 题，覆盖 39 个考点。
   MOCK：限时模考仿真卷，见 mock-paper.js（19 题 / 150 分 / 120 分钟）。
   字段：
     id      唯一标识（小写连字符）
     topic   专题 T1–T7（见 core.js TOPICS）
     kp      考点 id（见 knowledge.js KPS）
     diff    难度 1 基础 / 2 中档 / 3 压轴
     type    "single" 单选 | "multi" 多选
     stem    题干 HTML
     options 选项文本数组（固定 4 项）
     answer  正确选项下标数组（单选也用数组，如 [1]）
     explain 判分后展示的讲解 HTML */
(function () {
  "use strict";

  var BANK = [
    /* ---------- T1 函数与导数（12） ---------- */
    {
      id: "func-min", topic: "T1", kp: "deriv-extreme", diff: 2, type: "single",
      stem: "函数 <span class='mono'>f(x) = e<sup>x</sup> − x</span> 的最小值是（　）",
      options: ["0", "1", "−1", "e"],
      answer: [1],
      explain: "求导：<span class='mono'>f′(x) = e<sup>x</sup> − 1</span>，令其为 0 得 <span class='mono'>x = 0</span>。当 <span class='mono'>x &lt; 0</span> 时导数为负、<span class='mono'>x &gt; 0</span> 时为正，故 <span class='mono'>x = 0</span> 是极小值点也是最小值点，<span class='mono'>f(0) = 1</span>。"
    },
    {
      id: "tangent", topic: "T1", kp: "deriv-tangent", diff: 1, type: "single",
      stem: "曲线 <span class='mono'>y = x<sup>3</sup></span> 在点 <span class='mono'>(1, 1)</span> 处切线的斜率是（　）",
      options: ["1", "2", "3", "6"],
      answer: [2],
      explain: "<span class='mono'>y′ = 3x²</span>，代入 <span class='mono'>x = 1</span> 得斜率 3。导数的几何意义：该点切线斜率。"
    },
    {
      id: "fd-domain", topic: "T1", kp: "func-domain", diff: 1, type: "single",
      stem: "函数 <span class='mono'>f(x) = √(x − 2) + 1/(x − 3)</span> 的定义域是（　）",
      options: ["[2, 3) ∪ (3, +∞)", "(2, 3) ∪ (3, +∞)", "[2, +∞)", "[2, 3)"],
      answer: [0],
      explain: "偶次根下非负：<span class='mono'>x − 2 ≥ 0 ⇒ x ≥ 2</span>；分母非零：<span class='mono'>x ≠ 3</span>。取交集得 <span class='mono'>[2, 3) ∪ (3, +∞)</span>。定义域三件事：根号、分母、对数真数。"
    },
    {
      id: "fp-square", topic: "T1", kp: "func-prop", diff: 2, type: "multi",
      stem: "关于函数 <span class='mono'>f(x) = x² − 2x + 3</span>，下列说法正确的有（　）",
      options: [
        "是偶函数",
        "最小值为 2",
        "在 <span class='mono'>(−∞, 1)</span> 上单调递减",
        "图像关于直线 <span class='mono'>x = 1</span> 对称"
      ],
      answer: [1, 2, 3],
      explain: "配方：<span class='mono'>f(x) = (x − 1)² + 2</span>，顶点 <span class='mono'>(1, 2)</span>。B 对：最小值 2；C 对：开口向上、对称轴左侧递减；D 对：抛物线关于对称轴对称；A 错：<span class='mono'>f(−x) = x² + 2x + 3 ≠ f(x)</span>。"
    },
    {
      id: "fe-compare", topic: "T1", kp: "func-basic-exp", diff: 2, type: "single",
      stem: "设 <span class='mono'>a = 2<sup>0.3</sup>，b = log<sub>2</sub>0.3，c = 0.3²</span>，则大小关系是（　）",
      options: ["b &lt; c &lt; a", "c &lt; b &lt; a", "b &lt; a &lt; c", "a &lt; c &lt; b"],
      answer: [0],
      explain: "分界线定大小：<span class='mono'>b = log<sub>2</sub>0.3 &lt; 0</span>（真数小于 1）；<span class='mono'>c = 0.09 ∈ (0, 1)</span>；<span class='mono'>a = 2<sup>0.3</sup> &gt; 1</span>。所以 <span class='mono'>b &lt; c &lt; a</span>。比较大小先与 0、1 分界。"
    },
    {
      id: "fz-interval", topic: "T1", kp: "func-zero", diff: 1, type: "single",
      stem: "函数 <span class='mono'>f(x) = 2<sup>x</sup> + x − 2</span> 的零点所在区间是（　）",
      options: ["(−1, 0)", "(0, 1)", "(1, 2)", "(2, 3)"],
      answer: [1],
      explain: "<span class='mono'>f</span> 在 R 上单调递增（两增函数之和），且 <span class='mono'>f(0) = −1 &lt; 0，f(1) = 1 &gt; 0</span>。由零点存在定理，零点在 <span class='mono'>(0, 1)</span>。两端异号是判区间的唯一依据。"
    },
    {
      id: "fz-count", topic: "T1", kp: "func-zero", diff: 3, type: "single",
      stem: "函数 <span class='mono'>f(x) = e<sup>x</sup> − x²</span> 的零点个数是（　）",
      options: ["0 个", "1 个", "2 个", "无穷多个"],
      answer: [1],
      explain: "<span class='mono'>f′(x) = e<sup>x</sup> − 2x</span>，<span class='mono'>f″(x) = e<sup>x</sup> − 2</span>，故 <span class='mono'>f′</span> 在 <span class='mono'>x = ln2</span> 取最小值 <span class='mono'>2 − 2ln2 ≈ 0.61 &gt; 0</span>，即 <span class='mono'>f′ &gt; 0</span> 恒成立，<span class='mono'>f</span> 严格递增。又 <span class='mono'>x → −∞</span> 时 <span class='mono'>f → −∞</span>、<span class='mono'>f(0) = 1 &gt; 0</span>，故恰有 1 个零点。二阶导定一阶导的符号，是这类题的通用解法。"
    },
    {
      id: "dt-eq", topic: "T1", kp: "deriv-tangent", diff: 2, type: "single",
      stem: "曲线 <span class='mono'>y = ln x</span> 在点 <span class='mono'>(1, 0)</span> 处的切线方程是（　）",
      options: ["y = x − 1", "y = x", "y = ex − 1", "y = x + 1"],
      answer: [0],
      explain: "<span class='mono'>y′ = 1/x</span>，斜率 <span class='mono'>k = 1/1 = 1</span>，过点 <span class='mono'>(1, 0)</span>：<span class='mono'>y − 0 = 1·(x − 1)</span>，即 <span class='mono'>y = x − 1</span>。切线题先验证切点在曲线上。"
    },
    {
      id: "dm-interval", topic: "T1", kp: "deriv-monotone", diff: 2, type: "single",
      stem: "函数 <span class='mono'>f(x) = x³ − 3x + 1</span> 的单调递减区间是（　）",
      options: ["(−∞, −1)", "(−1, 1)", "(1, +∞)", "(−1, +∞)"],
      answer: [1],
      explain: "<span class='mono'>f′(x) = 3x² − 3 = 3(x − 1)(x + 1)</span>，开口向上的抛物线，在两根之间为负，故递减区间 <span class='mono'>(−1, 1)</span>。"
    },
    {
      id: "dm-param", topic: "T1", kp: "deriv-monotone", diff: 3, type: "single",
      stem: "若函数 <span class='mono'>f(x) = x² + a/x</span> 在 <span class='mono'>(1, +∞)</span> 上单调递增，则 <span class='mono'>a</span> 的取值范围是（　）",
      options: ["a ≤ 2", "a &lt; 2", "a ≥ 2", "a ≤ 1"],
      answer: [0],
      explain: "<span class='mono'>f′(x) = 2x − a/x²</span>，递增要求 <span class='mono'>f′ ≥ 0</span> 在 <span class='mono'>x &gt; 1</span> 恒成立，即 <span class='mono'>a ≤ 2x³</span> 对一切 <span class='mono'>x &gt; 1</span> 成立。<span class='mono'>2x³</span> 在 <span class='mono'>(1, +∞)</span> 的下确界是 2（且 <span class='mono'>a = 2</span> 时 <span class='mono'>f′ = 2(x³ − 1)/x² &gt; 0</span> 仍成立），故 <span class='mono'>a ≤ 2</span>。恒成立问题：分离参数后取「最值的边界」，端点单独代回验证。"
    },
    {
      id: "de-exp", topic: "T1", kp: "deriv-extreme", diff: 2, type: "single",
      stem: "函数 <span class='mono'>f(x) = x·e<sup>x</sup></span> 的极小值是（　）",
      options: ["−1/e", "−e", "0", "1/e"],
      answer: [0],
      explain: "<span class='mono'>f′(x) = (x + 1)e<sup>x</sup></span>，<span class='mono'>e<sup>x</sup> &gt; 0</span> 恒成立，符号由 <span class='mono'>x + 1</span> 决定：<span class='mono'>x &lt; −1</span> 递减、<span class='mono'>x &gt; −1</span> 递增，故 <span class='mono'>x = −1</span> 取极小值 <span class='mono'>f(−1) = −1/e</span>。"
    },
    {
      id: "de-const", topic: "T1", kp: "deriv-proof", diff: 2, type: "single",
      stem: "若 <span class='mono'>e<sup>x</sup> ≥ x + a</span> 对一切实数 <span class='mono'>x</span> 恒成立，则 <span class='mono'>a</span> 的最大值是（　）",
      options: ["1", "0", "e", "−1"],
      answer: [0],
      explain: "恒成立求参数最值：分离得 <span class='mono'>a ≤ e<sup>x</sup> − x</span> 恒成立，故 <span class='mono'>a ≤ min(e<sup>x</sup> − x)</span>。令 <span class='mono'>g(x) = e<sup>x</sup> − x</span>，<span class='mono'>g′(x) = e<sup>x</sup> − 1 = 0 ⇒ x = 0</span>，最小值 <span class='mono'>g(0) = 1</span>，故 <span class='mono'>a</span> 最大为 1。"
    },

    /* ---------- T2 解析几何（10） ---------- */
    {
      id: "ellipse-e", topic: "T2", kp: "ana-conic-prop", diff: 1, type: "single",
      stem: "椭圆 <span class='mono'>x²/4 + y²/3 = 1</span> 的离心率是（　）",
      options: ["1/4", "1/2", "√3/2", "3/4"],
      answer: [1],
      explain: "<span class='mono'>a² = 4，b² = 3</span>，故 <span class='mono'>c² = a² − b² = 1</span>，<span class='mono'>e = c/a = 1/2</span>。离心率永远记住 <span class='mono'>e = c/a</span>，先算 <span class='mono'>c</span> 再相除。"
    },
    {
      id: "alc-relation", topic: "T2", kp: "ana-line-circle", diff: 1, type: "single",
      stem: "直线 <span class='mono'>3x + 4y − 10 = 0</span> 与圆 <span class='mono'>x² + y² = 4</span> 的位置关系是（　）",
      options: ["相离", "相交", "相切", "无法判断"],
      answer: [2],
      explain: "圆心 <span class='mono'>(0, 0)</span> 到直线的距离 <span class='mono'>d = |−10|/√(3²+4²) = 10/5 = 2 = r</span>，距离等于半径 ⇒ 相切。位置关系三步：算 <span class='mono'>d</span>、比 <span class='mono'>r</span>、下结论。"
    },
    {
      id: "alc-chord", topic: "T2", kp: "ana-line-circle", diff: 2, type: "single",
      stem: "直线 <span class='mono'>y = x + 5</span> 被圆 <span class='mono'>x² + y² = 25</span> 截得的弦长是（　）",
      options: ["5√2", "5", "10", "10√2"],
      answer: [0],
      explain: "圆心到直线距离 <span class='mono'>d = |5|/√2 = 5/√2</span>，半弦长 <span class='mono'>= √(r² − d²) = √(25 − 12.5) = 5/√2</span>，弦长 <span class='mono'>= 2 × 5/√2 = 5√2</span>。垂径定理 + 勾股是弦长的唯一正解，别去联立求交点。"
    },
    {
      id: "acd-ellipse", topic: "T2", kp: "ana-conic-def", diff: 1, type: "single",
      stem: "椭圆 <span class='mono'>x²/25 + y²/9 = 1</span> 的焦点坐标是（　）",
      options: ["(±4, 0)", "(±3, 0)", "(0, ±4)", "(±5, 0)"],
      answer: [0],
      explain: "<span class='mono'>a² = 25，b² = 9</span>，焦点在 x 轴：<span class='mono'>c² = a² − b² = 16</span>，<span class='mono'>c = 4</span>，故焦点 <span class='mono'>(±4, 0)</span>。先看分母谁大，定焦点轴向。"
    },
    {
      id: "acd-hyperbola", topic: "T2", kp: "ana-conic-def", diff: 1, type: "single",
      stem: "双曲线 <span class='mono'>x²/4 − y² = 1</span> 的渐近线方程是（　）",
      options: ["y = ±x/2", "y = ±2x", "y = ±x/4", "y = ±4x"],
      answer: [0],
      explain: "双曲线 <span class='mono'>x²/a² − y²/b² = 1</span> 的渐近线是 <span class='mono'>y = ±(b/a)x</span>，此处 <span class='mono'>a = 2，b = 1</span>，故 <span class='mono'>y = ±x/2</span>。记法：把方程右边的 1 换成 0，再解出 <span class='mono'>y</span>。"
    },
    {
      id: "acd-parabola", topic: "T2", kp: "ana-conic-def", diff: 2, type: "single",
      stem: "过抛物线 <span class='mono'>y² = 8x</span> 焦点的直线交抛物线于 <span class='mono'>A、B</span> 两点，若 <span class='mono'>|AF| = 6</span>，则 <span class='mono'>|BF| =</span>（　）",
      options: ["3", "4", "6", "12"],
      answer: [0],
      explain: "<span class='mono'>4a = 8 ⇒ a = 2</span>，焦半径倒数和为定值：<span class='mono'>1/|AF| + 1/|BF| = 1/a = 1/2</span>，代入 <span class='mono'>|AF| = 6</span> 得 <span class='mono'>1/|BF| = 1/2 − 1/6 = 1/3</span>，故 <span class='mono'>|BF| = 3</span>。抛物线过焦点弦：倒数和 = <span class='mono'>1/a</span>。"
    },
    {
      id: "acp-range", topic: "T2", kp: "ana-conic-prop", diff: 2, type: "single",
      stem: "椭圆 <span class='mono'>x²/a² + y²/b² = 1（a &gt; b &gt; 0）</span> 的离心率范围是 <span class='mono'>(√2/2, 1)</span>，则（　）",
      options: ["a &gt; √2 b", "a &gt; 2b", "b &gt; √2 a", "a &lt; √2 b"],
      answer: [0],
      explain: "<span class='mono'>e² = 1 − b²/a²</span>，由 <span class='mono'>e² &gt; 1/2</span> 得 <span class='mono'>b²/a² &lt; 1/2</span>，即 <span class='mono'>a² &gt; 2b²</span>，开方得 <span class='mono'>a &gt; √2 b</span>。离心率范围问题一律化成 <span class='mono'>a、b</span> 比值不等式。"
    },
    {
      id: "ana-multi", topic: "T2", kp: "ana-conic-prop", diff: 1, type: "multi",
      stem: "关于椭圆 <span class='mono'>x²/4 + y²/3 = 1</span>，下列说法正确的有（　）",
      options: [
        "焦距为 2",
        "离心率为 1/2",
        "长轴长为 4",
        "<span class='mono'>a² + b² = c²</span>"
      ],
      answer: [0, 1, 2],
      explain: "<span class='mono'>a = 2，b = √3，c = 1</span>。A 对：<span class='mono'>2c = 2</span>；B 对：<span class='mono'>e = 1/2</span>；C 对：<span class='mono'>2a = 4</span>；D 错：椭圆的关系是 <span class='mono'>a² = b² + c²</span>（双曲线才是 <span class='mono'>c² = a² + b²</span>），别混。"
    },
    {
      id: "ach-focal", topic: "T2", kp: "ana-chord", diff: 2, type: "single",
      stem: "过椭圆 <span class='mono'>x²/4 + y² = 1</span> 右焦点 <span class='mono'>F</span> 的弦 <span class='mono'>AB</span> 满足 <span class='mono'>|AF| = 2/3</span>，则 <span class='mono'>|BF| =</span>（　）",
      options: ["2/5", "1/2", "2/3", "3/4"],
      answer: [0],
      explain: "过焦点的弦满足 <span class='mono'>1/|AF| + 1/|BF| = 2a/b²</span>（半通径的倒数和），此处 <span class='mono'>a = 2，b = 1</span>，故倒数和为 4：<span class='mono'>1/|BF| = 4 − 3/2 = 5/2</span>，<span class='mono'>|BF| = 2/5</span>。椭圆焦点弦倒数和为定值 <span class='mono'>2a/b²</span>。"
    },
    {
      id: "ach-orth", topic: "T2", kp: "ana-fixed", diff: 3, type: "single",
      stem: "抛物线 <span class='mono'>y² = 4x</span> 的弦 <span class='mono'>AB</span> 满足 <span class='mono'>OA ⊥ OB</span>（<span class='mono'>O</span> 为原点），则直线 <span class='mono'>AB</span> 恒过定点（　）",
      options: ["(4, 0)", "(2, 0)", "(1, 0)", "(0, 4)"],
      answer: [0],
      explain: "设直线 <span class='mono'>x = ty + c</span>，联立 <span class='mono'>y² = 4x</span> 得 <span class='mono'>y² − 4ty − 4c = 0</span>，则 <span class='mono'>y₁y₂ = −4c</span>，<span class='mono'>x₁x₂ = c²</span>。<span class='mono'>OA ⊥ OB ⇔ x₁x₂ + y₁y₂ = 0 ⇔ c² − 4c = 0</span>，舍去退化的 <span class='mono'>c = 0</span> 得 <span class='mono'>c = 4</span>，故直线恒过 <span class='mono'>(4, 0)</span>。定点问题：设线 → 联立 → 韦达 → 条件转成参数方程 → 与参数无关。"
    },

    /* ---------- T3 立体几何（10） ---------- */
    {
      id: "cube-sphere", topic: "T3", kp: "geo3-measure", diff: 1, type: "single",
      stem: "棱长为 1 的正方体，其外接球的表面积是（　）",
      options: ["π", "2π", "3π", "4π"],
      answer: [2],
      explain: "正方体的外接球直径等于体对角线 <span class='mono'>√(1²+1²+1²) = √3</span>，故 <span class='mono'>2R = √3</span>，<span class='mono'>S = 4πR² = 4π × 3/4 = 3π</span>。"
    },
    {
      id: "pyramid-h", topic: "T3", kp: "geo3-measure", diff: 1, type: "single",
      stem: "正四棱锥底面边长为 2，侧棱长为 <span class='mono'>√5</span>，则它的高是（　）",
      options: ["1", "√2", "√3", "2"],
      answer: [2],
      explain: "底面正方形对角线的一半为 <span class='mono'>√2</span>，由勾股关系 <span class='mono'>h² = (√5)² − (√2)² = 3</span>，故 <span class='mono'>h = √3</span>。正棱锥的高、侧棱、底面外接圆半径构成直角三角形。"
    },
    {
      id: "gm-volume", topic: "T3", kp: "geo3-measure", diff: 1, type: "single",
      stem: "圆柱的底面半径为 2、高为 3，其体积是（　）",
      options: ["12π", "6π", "24π", "8π"],
      answer: [0],
      explain: "<span class='mono'>V = πr²h = π × 4 × 3 = 12π</span>。锥体记得乘 <span class='mono'>1/3</span>，球的表面积 <span class='mono'>4πR²</span>、体积 <span class='mono'>4πR³/3</span> 别混。"
    },
    {
      id: "geo3-multi", topic: "T3", kp: "geo3-measure", diff: 1, type: "multi",
      stem: "棱长为 1 的正方体，下列结论正确的有（　）",
      options: [
        "体对角线长为 √3",
        "表面积为 6",
        "内切球半径为 1/2",
        "外接球半径为 1"
      ],
      answer: [0, 1, 2],
      explain: "A 对：体对角线 <span class='mono'>√3</span>；B 对：<span class='mono'>6 × 1² = 6</span>；C 对：内切球与六个面相切，直径 = 棱长，<span class='mono'>r = 1/2</span>；D 错：外接球直径 = 体对角线 <span class='mono'>√3</span>，<span class='mono'>R = √3/2</span>。"
    },
    {
      id: "gp-perp", topic: "T3", kp: "geo3-parallel", diff: 2, type: "single",
      stem: "已知平面 <span class='mono'>α ⊥ β</span>，<span class='mono'>α ∩ β = l</span>，直线 <span class='mono'>a ⊂ β</span> 且 <span class='mono'>a ⊥ l</span>，则（　）",
      options: ["a ⊥ α", "a ∥ α", "a ⊂ α", "无法确定"],
      answer: [0],
      explain: "面面垂直的性质定理：两平面垂直，在一个平面内垂直于交线的直线必垂直于另一个平面。结论 <span class='mono'>a ⊥ α</span>。这是「面面垂直 → 线面垂直」的唯一通道，解答题书写时必须先写「<span class='mono'>α ⊥ β，α ∩ β = l，a ⊂ β，a ⊥ l</span>」四个条件。"
    },
    {
      id: "gp-ortho", topic: "T3", kp: "geo3-parallel", diff: 3, type: "single",
      stem: "四面体 <span class='mono'>P-ABC</span> 中，<span class='mono'>PA ⊥ BC</span>，<span class='mono'>PB ⊥ AC</span>，则（　）",
      options: ["PC ⊥ AB", "PC 与 AB 成 60°", "无法确定", "PC ∥ AB"],
      answer: [0],
      explain: "两组对棱分别垂直的四面体，第三组对棱也垂直（垂心四面体）。用向量证：<span class='mono'>PA ⊥ BC ⇒ PA·(PC − PB) = 0</span>，<span class='mono'>PB ⊥ AC ⇒ PB·(PC − PA) = 0</span>，两式相减整理即得 <span class='mono'>PC·(PB − PA) = 0</span>，即 <span class='mono'>PC ⊥ AB</span>。"
    },
    {
      id: "ga-angle", topic: "T3", kp: "geo3-angle", diff: 2, type: "single",
      stem: "棱长为 1 的正方体 <span class='mono'>ABCD-A₁B₁C₁D₁</span> 中，异面直线 <span class='mono'>A₁B</span> 与 <span class='mono'>B₁C</span> 所成角是（　）",
      options: ["60°", "90°", "45°", "30°"],
      answer: [0],
      explain: "平移求异面直线角：<span class='mono'>A₁B ∥ D₁C</span>，转求 <span class='mono'>∠D₁CB₁</span>（或建系算向量夹角）：<span class='mono'>A₁B = (0, 1, −1)，B₁C = (−1, 0, −1)</span>（以 D 为原点），<span class='mono'>cosθ = 1/2</span>，故角为 60°。正方体中 <span class='mono'>A₁B、B₁C、CD₁</span> 两两成 60°，构成等边三角形。"
    },
    {
      id: "ga-sin", topic: "T3", kp: "geo3-angle", diff: 2, type: "single",
      stem: "棱长为 1 的正方体中，直线 <span class='mono'>AC₁</span> 与平面 <span class='mono'>BB₁C₁C</span> 所成角的正弦值是（　）",
      options: ["√3/3", "√6/3", "√2/2", "1/2"],
      answer: [0],
      explain: "建系：<span class='mono'>A(0,0,0)，C₁(1,1,1)</span>，<span class='mono'>AC₁ = (1,1,1)</span>；平面 <span class='mono'>BB₁C₁C</span> 即 <span class='mono'>x = 1</span>，法向量 <span class='mono'>n = (1,0,0)</span>。线面角正弦 <span class='mono'>sinθ = |v·n|/(|v||n|) = 1/√3 = √3/3</span>。线面角：向量与法向量的夹角余角。"
    },
    {
      id: "gv-len", topic: "T3", kp: "geo3-vec", diff: 1, type: "single",
      stem: "正方体 <span class='mono'>ABCD-A₁B₁C₁D₁</span> 棱长为 1，建立如图坐标系（<span class='mono'>A</span> 为原点），则 <span class='mono'>|BD₁| =</span>（　）",
      options: ["√3", "√2", "3", "2"],
      answer: [0],
      explain: "<span class='mono'>B(1,0,0)，D₁(0,1,1)</span>，故 <span class='mono'>BD₁ = (−1, 1, 1)</span>，<span class='mono'>|BD₁| = √(1+1+1) = √3</span>。空间两点距离公式即向量模长。"
    },
    {
      id: "gv-perp", topic: "T3", kp: "geo3-vec", diff: 1, type: "single",
      stem: "已知向量 <span class='mono'>a = (1, λ, 2)，b = (2, −1, 1)</span>，若 <span class='mono'>a ⊥ b</span>，则 <span class='mono'>λ =</span>（　）",
      options: ["4", "−4", "2", "1"],
      answer: [0],
      explain: "垂直即数量积为 0：<span class='mono'>1×2 + λ×(−1) + 2×1 = 4 − λ = 0</span>，故 <span class='mono'>λ = 4</span>。空间向量垂直/平行的坐标条件与平面向量完全一致。"
    },

    /* ---------- T4 概率与统计（12） ---------- */
    {
      id: "dice7", topic: "T4", kp: "prob-classical", diff: 1, type: "single",
      stem: "同时抛掷两枚均匀骰子，点数之和为 7 的概率是（　）",
      options: ["1/6", "1/9", "5/36", "1/12"],
      answer: [0],
      explain: "样本空间共 <span class='mono'>6 × 6 = 36</span> 种等可能结果；和为 7 的有 <span class='mono'>(1,6)(2,5)(3,4)(4,3)(5,2)(6,1)</span> 共 6 种，概率 <span class='mono'>6/36 = 1/6</span>。"
    },
    {
      id: "sd-percentile", topic: "T4", kp: "stat-data", diff: 2, type: "single",
      stem: "一组数据 2、3、5、7、11 的 60 百分位数是（　）",
      options: ["6", "5", "7", "5.5"],
      answer: [0],
      explain: "<span class='mono'>n = 5</span>，<span class='mono'>60% × 5 = 3</span> 为整数，按规则取第 3、4 个数的平均：<span class='mono'>(5 + 7)/2 = 6</span>。百分位数：算 <span class='mono'>n × p%</span>，不是整数向上取整取该位，是整数取该位与下一位的平均。"
    },
    {
      id: "sc-histogram", topic: "T4", kp: "stat-chart", diff: 2, type: "single",
      stem: "频率分布直方图中，区间 <span class='mono'>[10, 15)</span> 的「频率/组距」为 0.06，则该组的频率是（　）",
      options: ["0.3", "0.06", "0.6", "0.15"],
      answer: [0],
      explain: "直方图小矩形面积 = 频率，面积 = 高 × 组距 <span class='mono'>= 0.06 × 5 = 0.3</span>。纵轴读数不是频率，乘组距才是。"
    },
    {
      id: "sc-layered", topic: "T4", kp: "stat-data", diff: 1, type: "single",
      stem: "某校高一 800 人、高二 600 人、高三 400 人，用分层抽样抽取 90 人，则高三应抽（　）",
      options: ["20", "15", "30", "45"],
      answer: [0],
      explain: "总人数 <span class='mono'>1800</span>，抽样比 <span class='mono'>90/1800 = 1/20</span>，高三应抽 <span class='mono'>400/20 = 20</span> 人。分层抽样：每层按同一比例抽。"
    },
    {
      id: "sr-regression", topic: "T4", kp: "stat-case", diff: 1, type: "single",
      stem: "已知 <span class='mono'>x̄ = 5，ȳ = 7</span>，回归直线 <span class='mono'>ŷ = 1.2x + b</span> 必过样本中心，则 <span class='mono'>b =</span>（　）",
      options: ["1", "1.2", "7", "0.8"],
      answer: [0],
      explain: "回归直线必过 <span class='mono'>(x̄, ȳ)</span>：<span class='mono'>7 = 1.2 × 5 + b ⇒ b = 7 − 6 = 1</span>。看到回归方程求参数，先代样本中心。"
    },
    {
      id: "sk-ktest", topic: "T4", kp: "stat-case", diff: 2, type: "single",
      stem: "2×2 列联表中 <span class='mono'>a = 20，b = 80，c = 10，d = 90</span>（<span class='mono'>n = 200</span>），则 <span class='mono'>K²</span> 的观测值约为（　）",
      options: ["2.02", "0.20", "20.2", "0.02"],
      answer: [0],
      explain: "<span class='mono'>K² = n(ad − bc)² / [(a+b)(c+d)(a+d)(b+c)]</span>。<span class='mono'>ad − bc = 1800 − 800 = 1000</span>，分子 <span class='mono'>= 200 × 10⁶ = 2×10⁸</span>，分母 <span class='mono'>= 100 × 100 × 110 × 90 = 9.9×10⁷</span>，故 <span class='mono'>K² ≈ 2.02</span>（&lt; 2.706，没有 90% 把握认为两者有关）。公式与三个临界值 2.706 / 3.841 / 6.635 必须背熟。"
    },
    {
      id: "pc-match", topic: "T4", kp: "prob-classical", diff: 2, type: "single",
      stem: "甲、乙两人下棋，每局甲获胜的概率为 <span class='mono'>2/3</span>，各局独立，采用三局两胜制，则甲最终获胜的概率是（　）",
      options: ["20/27", "8/27", "4/9", "1/2"],
      answer: [0],
      explain: "甲获胜含互斥两情形：2:0 胜 <span class='mono'>= (2/3)² = 4/9</span>；2:1 胜 <span class='mono'>= C(2,1)(2/3)(1/3) × (2/3) = 8/27</span>。相加 <span class='mono'>= 12/27 + 8/27 = 20/27</span>。多局赛制先拆互斥情形再相加。"
    },
    {
      id: "prob-multi", topic: "T4", kp: "prob-classical", diff: 2, type: "multi",
      stem: "关于事件 <span class='mono'>A、B</span> 的概率，下列说法正确的有（　）",
      options: [
        "对立事件的概率之和为 1",
        "若 <span class='mono'>A、B</span> 互斥，则 <span class='mono'>P(A∪B) = P(A) + P(B)</span>",
        "若 <span class='mono'>A、B</span> 独立，则 <span class='mono'>P(AB) = P(A)P(B)</span>",
        "若 <span class='mono'>A、B</span> 互斥，则 <span class='mono'>A、B</span> 独立"
      ],
      answer: [0, 1, 2],
      explain: "A 对：对立是互斥的特例，概率和为 1；B 对：互斥即 <span class='mono'>P(AB) = 0</span>，加法公式退化为求和；C 对：独立的定义；D 错：互斥说明「同时发生概率为 0」，独立要求「互不影响」，除非概率为 0，两者矛盾——互斥且独立不可兼得。"
    },
    {
      id: "pcond-dice", topic: "T4", kp: "prob-cond", diff: 2, type: "single",
      stem: "掷两枚骰子，已知点数之和为 8，则至少有一枚点数为 5 的概率是（　）",
      options: ["2/5", "1/5", "1/4", "2/9"],
      answer: [0],
      explain: "和为 8 的情形共 5 种：<span class='mono'>(2,6)(3,5)(4,4)(5,3)(6,2)</span>，其中含 5 的有 <span class='mono'>(3,5)(5,3)</span> 两种，条件概率 <span class='mono'>= 2/5</span>。条件概率：把条件当缩小后的样本空间。"
    },
    {
      id: "dist-expect", topic: "T4", kp: "dist-list", diff: 2, type: "single",
      stem: "随机变量 <span class='mono'>X</span> 的分布列为 <span class='mono'>P(X=0) = 1/3，P(X=1) = 1/2，P(X=2) = 1/6</span>，则 <span class='mono'>E(X) =</span>（　）",
      options: ["5/6", "1/2", "1/3", "7/6"],
      answer: [0],
      explain: "<span class='mono'>E(X) = 0 × 1/3 + 1 × 1/2 + 2 × 1/6 = 1/2 + 1/3 = 5/6</span>。分布列先验证概率和为 1，再按定义乘加。"
    },
    {
      id: "dm-hyper", topic: "T4", kp: "dist-model", diff: 2, type: "single",
      stem: "10 件产品中有 3 件次品，不放回抽取 2 件，恰有 1 件次品的概率是（　）",
      options: ["7/15", "7/30", "1/3", "21/50"],
      answer: [0],
      explain: "超几何分布：从 3 件次品取 1、7 件正品取 1，除以总的取法 <span class='mono'>C(10,2) = 45</span>：<span class='mono'>C(3,1)×C(7,1)/45 = 21/45 = 7/15</span>。不放回 = 超几何，放回独立 = 二项。"
    },
    {
      id: "dist-multi", topic: "T4", kp: "dist-model", diff: 2, type: "multi",
      stem: "随机变量 <span class='mono'>X ~ B(10, 0.3)</span>，下列说法正确的有（　）",
      options: ["E(X) = 3", "D(X) = 2.1", "X 最可能取值为 3", "E(2X) = 6.3"],
      answer: [0, 1, 2],
      explain: "A 对：<span class='mono'>E = np = 3</span>；B 对：<span class='mono'>D = np(1−p) = 10×0.3×0.7 = 2.1</span>；C 对：二项分布最可能取值在 <span class='mono'>(n+1)p = 3.3</span> 附近取 3；D 错：<span class='mono'>E(2X) = 2E(X) = 6</span>，期望的线性性质不乘方差。"
    },

    /* ---------- T5 三角函数与解三角形（9） ---------- */
    {
      id: "sin75", topic: "T5", kp: "tri-identity", diff: 1, type: "single",
      stem: "<span class='mono'>sin 75°</span> 的值是（　）",
      options: ["(√6 + √2) / 4", "(√6 − √2) / 4", "(√2 + 1) / 4", "√3 / 2"],
      answer: [0],
      explain: "拆角：<span class='mono'>sin 75° = sin(45° + 30°) = sin45°cos30° + cos45°sin30° = (√2/2)(√3/2) + (√2/2)(1/2) = (√6 + √2) / 4</span>。看到 75°、15° 一律拆成 45° ± 30°。"
    },
    {
      id: "sin-props", topic: "T5", kp: "tri-graph", diff: 2, type: "multi",
      stem: "关于函数 <span class='mono'>f(x) = sin 2x</span>，下列说法正确的有（　）",
      options: [
        "最小正周期为 π",
        "是奇函数",
        "最大值为 2",
        "图像关于点 (0, 0) 中心对称"
      ],
      answer: [0, 1, 3],
      explain: "周期 <span class='mono'>T = 2π/2 = π</span>（A 对）；<span class='mono'>sin(−2x) = −sin 2x</span>，是奇函数（B 对）；振幅为 1，最大值是 1 而非 2（C 错）；正弦曲线过原点且为对称中心（D 对）。多选题按规则判分：全对得满分，选对但不全得一半，有错选不得分。"
    },
    {
      id: "ti-tan15", topic: "T5", kp: "tri-identity", diff: 2, type: "single",
      stem: "<span class='mono'>tan 15°</span> 的值是（　）",
      options: ["2 − √3", "2 + √3", "√3 − 1", "1/2"],
      answer: [0],
      explain: "<span class='mono'>tan 15° = tan(45° − 30°) = (1 − √3/3)/(1 + √3/3) = (3 − √3)/(3 + √3)</span>，有理化分母：<span class='mono'>= (3 − √3)²/6 = (12 − 6√3)/6 = 2 − √3</span>。15°、75° 的正切值是高频填空，直接背下来更稳。"
    },
    {
      id: "ti-aux", topic: "T5", kp: "tri-identity", diff: 1, type: "single",
      stem: "<span class='mono'>sin 20° cos 10° + cos 20° sin 10°</span> =（　）",
      options: ["1/2", "√3/2", "1/4", "1"],
      answer: [0],
      explain: "逆用两角和公式：<span class='mono'>= sin(20° + 10°) = sin 30° = 1/2</span>。看到「同角正余弦交叉相加」立即想到和角公式逆用。"
    },
    {
      id: "tg-axis", topic: "T5", kp: "tri-graph", diff: 2, type: "single",
      stem: "下列直线中，是函数 <span class='mono'>f(x) = 2sin(2x + π/6)</span> 图像的一条对称轴的是（　）",
      options: ["x = π/6", "x = π/12", "x = 0", "x = π/3"],
      answer: [0],
      explain: "对称轴处函数取最值：代入 <span class='mono'>x = π/6</span> 得 <span class='mono'>2×π/6 + π/6 = π/2</span>，<span class='mono'>sin(π/2) = 1</span> 取最大值，是对称轴。其余选项代入均不取最值。判断对称轴：令相位等于 <span class='mono'>π/2 + kπ</span>。"
    },
    {
      id: "ts-two-sol", topic: "T5", kp: "tri-solve", diff: 2, type: "single",
      stem: "<span class='mono'>△ABC</span> 中，<span class='mono'>a = 2，b = 2√3，A = 30°</span>，则角 <span class='mono'>B =</span>（　）",
      options: ["60° 或 120°", "60°", "120°", "无解"],
      answer: [0],
      explain: "正弦定理：<span class='mono'>sinB = b·sinA/a = 2√3 × (1/2) / 2 = √3/2</span>，故 <span class='mono'>B = 60° 或 120°</span>。检验：两种情形下 <span class='mono'>A + B</span> 均小于 180°，都成立。已知两边及一边对角（SSA）可能两解，必须逐一检验。"
    },
    {
      id: "ts-cos", topic: "T5", kp: "tri-solve", diff: 2, type: "single",
      stem: "<span class='mono'>△ABC</span> 中，<span class='mono'>a = 7，b = 8，c = 3</span>，则 <span class='mono'>cos C =</span>（　）",
      options: ["13/14", "1/2", "7/8", "3/4"],
      answer: [0],
      explain: "余弦定理：<span class='mono'>cosC = (a² + b² − c²)/(2ab) = (49 + 64 − 9)/112 = 104/112 = 13/14</span>。三边求角用余弦定理，注意分子是「两边平方和减第三边平方」。"
    },
    {
      id: "ts-shape", topic: "T5", kp: "tri-solve", diff: 2, type: "single",
      stem: "<span class='mono'>△ABC</span> 中，若 <span class='mono'>sinA : sinB : sinC = 2 : 3 : 4</span>，则 <span class='mono'>△ABC</span> 是（　）",
      options: ["钝角三角形", "锐角三角形", "直角三角形", "无法确定"],
      answer: [0],
      explain: "由正弦定理 <span class='mono'>a : b : c = 2 : 3 : 4</span>，取 <span class='mono'>a = 2，b = 3，c = 4</span>：<span class='mono'>cosC = (4 + 9 − 16)/(2×2×3) = −3/12 = −1/4 &lt; 0</span>，故 <span class='mono'>C</span> 为钝角。最大角对最长边，判断形状先算最大角的余弦。"
    },
    {
      id: "ta-area", topic: "T5", kp: "tri-app", diff: 1, type: "single",
      stem: "<span class='mono'>△ABC</span> 中，<span class='mono'>b = 3，c = 4，A = 60°</span>，则其面积是（　）",
      options: ["3√3", "6√3", "3", "6"],
      answer: [0],
      explain: "<span class='mono'>S = (1/2)bc·sinA = (1/2) × 3 × 4 × sin60° = 6 × √3/2 = 3√3</span>。两边夹一角求面积：直接套 <span class='mono'>(1/2)ab sinC</span>。"
    },

    /* ---------- T6 数列（9） ---------- */
    {
      id: "ap-sum", topic: "T6", kp: "seq-sum", diff: 1, type: "single",
      stem: "等差数列 <span class='mono'>{a<sub>n</sub>}</span> 中，<span class='mono'>a<sub>1</sub> = 1</span>，<span class='mono'>d = 2</span>，则前 10 项和 <span class='mono'>S<sub>10</sub></span> =（　）",
      options: ["90", "100", "110", "120"],
      answer: [1],
      explain: "<span class='mono'>S<sub>10</sub> = 10a<sub>1</sub> + 10×9/2 × d = 10 + 90 = 100</span>。也可先求 <span class='mono'>a<sub>10</sub> = 19</span>，再用 <span class='mono'>S<sub>10</sub> = 10(a<sub>1</sub> + a<sub>10</sub>)/2 = 100</span>。"
    },
    {
      id: "ap-general", topic: "T6", kp: "seq-ap-gp", diff: 2, type: "multi",
      stem: "已知数列 <span class='mono'>{a<sub>n</sub>}</span> 满足 <span class='mono'>a<sub>n</sub> = 2n − 3</span>（<span class='mono'>n ∈ N*</span>），下列说法正确的有（　）",
      options: [
        "是等差数列，公差为 2",
        "前 n 项和 <span class='mono'>S<sub>n</sub> = n² − 2n</span>",
        "数列中存在值为 0 的项",
        "<span class='mono'>a<sub>1</sub> = 1</span>"
      ],
      answer: [0, 1],
      explain: "A 对：<span class='mono'>a<sub>n+1</sub> − a<sub>n</sub> = 2</span> 为常数，是公差 2 的等差数列；B 对：<span class='mono'>S<sub>n</sub> = n(a<sub>1</sub> + a<sub>n</sub>)/2 = n(−1 + 2n − 3)/2 = n(n − 2) = n² − 2n</span>；C 错：令 <span class='mono'>2n − 3 = 0</span> 得 <span class='mono'>n = 1.5</span>，不是正整数，数列中没有 0；D 错：<span class='mono'>a<sub>1</sub> = 2 − 3 = −1</span>。"
    },
    {
      id: "sag-q", topic: "T6", kp: "seq-ap-gp", diff: 1, type: "single",
      stem: "等比数列 <span class='mono'>{a<sub>n</sub>}</span> 中，<span class='mono'>a<sub>2</sub> = 6，a<sub>5</sub> = 162</span>，则 <span class='mono'>a<sub>4</sub> =</span>（　）",
      options: ["54", "162", "18", "108"],
      answer: [0],
      explain: "<span class='mono'>a<sub>5</sub>/a<sub>2</sub> = q³ = 27 ⇒ q = 3</span>，故 <span class='mono'>a<sub>4</sub> = a<sub>5</sub>/q = 162/3 = 54</span>。等比中用「下标差 = 指数」快速换算，不必先求 <span class='mono'>a<sub>1</sub></span>。"
    },
    {
      id: "sag-s9", topic: "T6", kp: "seq-ap-gp", diff: 2, type: "single",
      stem: "等差数列 <span class='mono'>{a<sub>n</sub>}</span> 中，<span class='mono'>a<sub>3</sub> + a<sub>7</sub> = 20</span>，则前 9 项和 <span class='mono'>S<sub>9</sub> =</span>（　）",
      options: ["90", "100", "180", "45"],
      answer: [0],
      explain: "下标和性质：<span class='mono'>a<sub>3</sub> + a<sub>7</sub> = 2a<sub>5</sub> = 20 ⇒ a<sub>5</sub> = 10</span>；<span class='mono'>S<sub>9</sub> = 9a<sub>5</sub> = 90</span>（项数为奇数时 <span class='mono'>S<sub>n</sub> = n × 中间项</span>）。"
    },
    {
      id: "ss-offset", topic: "T6", kp: "seq-sum", diff: 2, type: "single",
      stem: "<span class='mono'>1×2 + 2×2² + 3×2³ + 4×2⁴</span> =（　）",
      options: ["98", "96", "100", "94"],
      answer: [0],
      explain: "错位相减：<span class='mono'>S = 2 + 8 + 24 + 64</span>，逐项相加即 98。一般地 <span class='mono'>Σk·2<sup>k</sup> = (n−1)2<sup>n+1</sup> + 2</span>，代 <span class='mono'>n = 4</span> 得 <span class='mono'>3×32 + 2 = 98</span>。错位相减的固定流程：乘公比 → 错位相减 → 查末项符号。"
    },
    {
      id: "ss-tel", topic: "T6", kp: "seq-sum", diff: 1, type: "single",
      stem: "<span class='mono'>1/(1×2) + 1/(2×3) + … + 1/(9×10)</span> =（　）",
      options: ["9/10", "1/10", "10/11", "1"],
      answer: [0],
      explain: "裂项：<span class='mono'>1/[k(k+1)] = 1/k − 1/(k+1)</span>，中间全消，剩 <span class='mono'>1 − 1/10 = 9/10</span>。裂项相消先写三项看「剩头剩尾」。"
    },
    {
      id: "ss-root", topic: "T6", kp: "seq-sum", diff: 2, type: "single",
      stem: "数列 <span class='mono'>a<sub>n</sub> = 1/(√n + √(n+1))</span> 的前 99 项和 <span class='mono'>S<sub>99</sub> =</span>（　）",
      options: ["9", "10", "99", "√99"],
      answer: [0],
      explain: "分母有理化：<span class='mono'>a<sub>n</sub> = √(n+1) − √n</span>，累加相消：<span class='mono'>S<sub>99</sub> = √100 − √1 = 10 − 1 = 9</span>。根式数列先有理化再看能否相消。"
    },
    {
      id: "sr-sn", topic: "T6", kp: "seq-recurrence", diff: 2, type: "single",
      stem: "数列 <span class='mono'>{a<sub>n</sub>}</span> 的前 <span class='mono'>n</span> 项和 <span class='mono'>S<sub>n</sub> = n² + n</span>，则通项 <span class='mono'>a<sub>n</sub> =</span>（　）",
      options: ["2n", "2n − 1", "n²", "n² + n"],
      answer: [0],
      explain: "<span class='mono'>n ≥ 2 时 a<sub>n</sub> = S<sub>n</sub> − S<sub>n−1</sub> = (n² + n) − ((n−1)² + (n−1)) = 2n</span>；<span class='mono'>n = 1</span> 时 <span class='mono'>a<sub>1</sub> = S<sub>1</sub> = 2 = 2×1</span> 也符合，故 <span class='mono'>a<sub>n</sub> = 2n</span>。<span class='mono'>S<sub>n</sub> → a<sub>n</sub></span> 必须单独验证 <span class='mono'>n = 1</span>。"
    },
    {
      id: "sr-construct", topic: "T6", kp: "seq-recurrence", diff: 2, type: "single",
      stem: "数列 <span class='mono'>{a<sub>n</sub>}</span> 满足 <span class='mono'>a<sub>1</sub> = 1，a<sub>n+1</sub> = 2a<sub>n</sub> + 1</span>，则通项 <span class='mono'>a<sub>n</sub> =</span>（　）",
      options: ["2<sup>n</sup> − 1", "2<sup>n</sup> + 1", "3×2<sup>n−1</sup> − 1", "2n + 1"],
      answer: [0],
      explain: "待定系数构造：<span class='mono'>a<sub>n+1</sub> + 1 = 2(a<sub>n</sub> + 1)</span>，故 <span class='mono'>{a<sub>n</sub> + 1}</span> 是首项 2、公比 2 的等比数列，<span class='mono'>a<sub>n</sub> + 1 = 2<sup>n</sup></span>，即 <span class='mono'>a<sub>n</sub> = 2<sup>n</sup> − 1</span>。形如 <span class='mono'>a<sub>n+1</sub> = pa<sub>n</sub> + q</span> 一律加常数构造等比。"
    },

    /* ---------- T7 集合、不等式与常用工具（15） ---------- */
    {
      id: "basic-ineq", topic: "T7", kp: "ineq-basic", diff: 2, type: "single",
      stem: "已知 <span class='mono'>a &gt; 0，b &gt; 0，a + b = 1</span>，则 <span class='mono'>1/a + 1/b</span> 的最小值是（　）",
      options: ["2", "3", "4", "8"],
      answer: [2],
      explain: "<span class='mono'>1/a + 1/b = (a+b)(1/a+1/b) = 2 + b/a + a/b ≥ 2 + 2 = 4</span>（基本不等式），当且仅当 <span class='mono'>a = b = 1/2</span> 取等。条件求最值优先考虑「乘 1 法」。"
    },
    {
      id: "vector-dot", topic: "T7", kp: "vec-plane", diff: 1, type: "single",
      stem: "已知向量 <span class='mono'>a = (1, 2)，b = (2, −1)</span>，则 <span class='mono'>a · b</span> =（　）",
      options: ["0", "1", "2", "4"],
      answer: [0],
      explain: "<span class='mono'>a · b = 1×2 + 2×(−1) = 0</span>。数量积为 0 说明两向量垂直——这道题常作为「垂直」的快速判定。"
    },
    {
      id: "complex-mod", topic: "T7", kp: "complex-num", diff: 1, type: "single",
      stem: "复数 <span class='mono'>z = (1 + i) / (1 − i)</span> 的模 <span class='mono'>|z|</span> =（　）",
      options: ["0", "1", "√2", "2"],
      answer: [1],
      explain: "分子分母同乘共轭：<span class='mono'>z = (1+i)² / 2 = (1 + 2i − 1)/2 = i</span>，故 <span class='mono'>|z| = 1</span>。也可直接用模的运算：<span class='mono'>|z| = |1+i| / |1−i| = √2/√2 = 1</span>。"
    },
    {
      id: "sufficient", topic: "T7", kp: "set-logic", diff: 1, type: "single",
      stem: "「<span class='mono'>x &gt; 1</span>」是「<span class='mono'>x² &gt; 1</span>」的（　）",
      options: ["充分不必要条件", "必要不充分条件", "充要条件", "既不充分也不必要条件"],
      answer: [0],
      explain: "<span class='mono'>x &gt; 1 ⇒ x² &gt; 1</span> 成立（充分）；但 <span class='mono'>x² &gt; 1</span> 还允许 <span class='mono'>x &lt; −1</span>，推不出 <span class='mono'>x &gt; 1</span>（不必要）。结论：充分不必要。"
    },
    {
      id: "so-ops", topic: "T7", kp: "set-ops", diff: 1, type: "single",
      stem: "已知集合 <span class='mono'>A = {x | −1 &lt; x &lt; 3}，B = {x | x ≥ 1}</span>，则 <span class='mono'>A ∩ B =</span>（　）",
      options: ["[1, 3)", "(−1, 3]", "(−1, 1)", "(1, 3)"],
      answer: [0],
      explain: "数轴取公共部分：<span class='mono'>x</span> 既要大于等于 1、又要小于 3，且左端点 1 属于 B，故 <span class='mono'>[1, 3)</span>。端点开闭逐个核对，<span class='mono'>1</span> 取到、<span class='mono'>3</span> 取不到。"
    },
    {
      id: "sl-quant", topic: "T7", kp: "set-logic", diff: 1, type: "single",
      stem: "命题「<span class='mono'>∀x ∈ R，x² ≥ 0</span>」的否定是（　）",
      options: [
        "∃x ∈ R，x² &lt; 0",
        "∀x ∈ R，x² &lt; 0",
        "∃x ∈ R，x² ≤ 0",
        "∀x ∈ R，x² ≤ 0"
      ],
      answer: [0],
      explain: "全称量词命题的否定：换存在量词 + 否定结论，即 <span class='mono'>∃x ∈ R，x² &lt; 0</span>。量词否定口诀：全称换存在、存在换全称，结论只否定一次。"
    },
    {
      id: "ib-xy", topic: "T7", kp: "ineq-basic", diff: 2, type: "single",
      stem: "已知 <span class='mono'>x &gt; 0，y &gt; 0，xy = 8</span>，则 <span class='mono'>x + 2y</span> 的最小值是（　）",
      options: ["8", "4√2", "16", "6"],
      answer: [0],
      explain: "<span class='mono'>x + 2y ≥ 2√(2xy) = 2√16 = 8</span>，当且仅当 <span class='mono'>x = 2y</span>（配合 <span class='mono'>xy = 8</span> 得 <span class='mono'>x = 4，y = 2</span>）取等。积为定值时，和用基本不等式直接得最值——先找「定值」再套公式。"
    },
    {
      id: "ineq-multi", topic: "T7", kp: "ineq-basic", diff: 2, type: "multi",
      stem: "已知 <span class='mono'>a &gt; 0，b &gt; 0</span>，下列不等式恒成立的有（　）",
      options: [
        "<span class='mono'>a + b ≥ 2√(ab)</span>",
        "<span class='mono'>1/a + 1/b ≥ 4/(a+b)</span>",
        "<span class='mono'>a/b + b/a ≥ 2</span>",
        "<span class='mono'>(a+b)(1/a+1/b) ≤ 4</span>"
      ],
      answer: [0, 1, 2],
      explain: "A 对：基本不等式标准形式；B 对：展开 <span class='mono'>(a+b)(1/a+1/b) = 2 + b/a + a/b ≥ 4</span> 两边除以 <span class='mono'>a+b</span>；C 对：同 A 形式（把 <span class='mono'>a/b</span> 当整体）；D 错：方向反了，恒成立的是 <span class='mono'>≥ 4</span>。等号均在 <span class='mono'>a = b</span> 时取得。"
    },
    {
      id: "iq-quad", topic: "T7", kp: "ineq-quad", diff: 1, type: "single",
      stem: "不等式 <span class='mono'>x² − 3x + 2 &lt; 0</span> 的解集是（　）",
      options: ["(1, 2)", "(−∞, 1) ∪ (2, +∞)", "[1, 2]", "(−1, 2)"],
      answer: [0],
      explain: "因式分解 <span class='mono'>(x − 1)(x − 2) &lt; 0</span>，开口向上、小于 0 取两根之间： <span class='mono'>(1, 2)</span>。一元二次不等式：先分解定根，再看开口方向取「中间」或「两边」。"
    },
    {
      id: "iq-hold", topic: "T7", kp: "ineq-quad", diff: 2, type: "single",
      stem: "若 <span class='mono'>x² − 2x + a &gt; 0</span> 对一切实数 <span class='mono'>x</span> 恒成立，则 <span class='mono'>a</span> 的取值范围是（　）",
      options: ["a &gt; 1", "a ≥ 1", "a &lt; 1", "a &gt; 0"],
      answer: [0],
      explain: "开口向上恒正 ⇔ 判别式小于 0：<span class='mono'>Δ = 4 − 4a &lt; 0 ⇒ a &gt; 1</span>。注意是严格小于 0（<span class='mono'>Δ = 0</span> 时等于 0，不满足严格大于）。二次型恒成立先算 Δ。"
    },
    {
      id: "vp-parallel", topic: "T7", kp: "vec-plane", diff: 1, type: "single",
      stem: "已知向量 <span class='mono'>a = (2, −1)，b = (m, 3)</span>，若 <span class='mono'>a ∥ b</span>，则 <span class='mono'>m =</span>（　）",
      options: ["−6", "6", "−1", "1"],
      answer: [0],
      explain: "平行（共线）条件：<span class='mono'>x₁y₂ − y₁x₂ = 0</span>，即 <span class='mono'>2×3 − (−1)×m = 6 + m = 0</span>，故 <span class='mono'>m = −6</span>。"
    },
    {
      id: "cx-two", topic: "T7", kp: "complex-num", diff: 2, type: "single",
      stem: "复数 <span class='mono'>z</span> 满足 <span class='mono'>z + z̄ = 4，|z| = √5</span>，则 <span class='mono'>z =</span>（　）",
      options: ["2 ± i", "2 ± 2i", "4 ± i", "1 ± 2i"],
      answer: [0],
      explain: "<span class='mono'>z + z̄ = 2Re(z) = 4 ⇒ 实部为 2</span>；设 <span class='mono'>z = 2 + bi</span>，由 <span class='mono'>|z|² = 4 + b² = 5</span> 得 <span class='mono'>b = ±1</span>，故 <span class='mono'>z = 2 ± i</span>。设出代数形式是复数求值的通法。"
    },
    {
      id: "ca-rank", topic: "T7", kp: "count-arrange", diff: 1, type: "single",
      stem: "从 5 名学生中选 2 名分别担任正、副班长，共有多少种选法（　）",
      options: ["20", "10", "25", "5"],
      answer: [0],
      explain: "正副有顺序 = 排列：<span class='mono'>A(5,2) = 5×4 = 20</span>。有顺序用排列、无顺序用组合——「分别担任不同职务」是典型的顺序信号。"
    },
    {
      id: "cb-term1", topic: "T7", kp: "count-binomial", diff: 1, type: "single",
      stem: "<span class='mono'>(x + 1)<sup>5</sup></span> 展开式中 <span class='mono'>x²</span> 的系数是（　）",
      options: ["10", "5", "15", "20"],
      answer: [0],
      explain: "通项 <span class='mono'>T<sub>r+1</sub> = C(5,r)x<sup>5−r</sup></span>，取 <span class='mono'>5 − r = 2 ⇒ r = 3</span>？不——<span class='mono'>x²</span> 项即 <span class='mono'>C(5,2)x²·1³</span>，系数 <span class='mono'>C(5,2) = 10</span>。二项式系数 = 组合数，先定 <span class='mono'>r</span> 再算。"
    },
    {
      id: "cb-term2", topic: "T7", kp: "count-binomial", diff: 2, type: "single",
      stem: "<span class='mono'>(2x − 1)<sup>5</sup></span> 展开式中 <span class='mono'>x³</span> 的系数是（　）",
      options: ["80", "−80", "40", "160"],
      answer: [0],
      explain: "通项 <span class='mono'>T<sub>r+1</sub> = C(5,r)(2x)<sup>5−r</sup>(−1)<sup>r</sup></span>，<span class='mono'>x³ ⇒ 5 − r = 3 ⇒ r = 2</span>，系数 <span class='mono'>= C(5,2)×2³×(−1)² = 10×8 = 80</span>。符号与系数一起算，别只顾组合数。"
    }
  ];

  window.GK_BANK = BANK;
})();
