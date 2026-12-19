/* 高考数学满分宝典 · 题库数据（单一数据源）
   BANK：专项训练/每日一练用客观题（单选 + 多选），120 题，覆盖 39 个考点。
   v1.2 扩容：在原 77 题基础上追加 43 题（35 单选 + 8 多选），diff3 压轴题补至 14 道。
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
    },
    /* ---------- v1.2 扩容（43 题） ---------- */
    {
      id: "fd-log", topic: "T1", kp: "func-domain", diff: 1, type: "single",
      stem: "函数 <span class='mono'>f(x) = lg(1 − x) + √(x + 2)</span> 的定义域是（　）",
      options: ["[−2, 1)", "(−2, 1)", "[−2, 1]", "(−∞, −2) ∪ (1, +∞)"],
      answer: [0],
      explain: "对数真数大于 0：<span class='mono'>1 − x &gt; 0 ⇒ x &lt; 1</span>；偶次根下非负：<span class='mono'>x + 2 ≥ 0 ⇒ x ≥ −2</span>。取交集得 <span class='mono'>[−2, 1)</span>。左端点 −2 使根号内为 0（可取），右端点 1 使真数为 0（不可取），开闭必须逐条核对。"
    },
    {
      id: "fp-odd", topic: "T1", kp: "func-prop", diff: 2, type: "single",
      stem: "已知 <span class='mono'>f(x)</span> 是定义在 R 上的奇函数，当 <span class='mono'>x ≥ 0</span> 时 <span class='mono'>f(x) = x(x − 2)</span>，则 <span class='mono'>f(−1) =</span>（　）",
      options: ["1", "−1", "3", "−3"],
      answer: [0],
      explain: "先代入已知段：<span class='mono'>f(1) = 1 × (1 − 2) = −1</span>。再用奇函数关系 <span class='mono'>f(−x) = −f(x)</span>，故 <span class='mono'>f(−1) = −f(1) = 1</span>。分段奇偶函数求值：先在有解析式的一段求值，再用奇偶性翻符号。"
    },
    {
      id: "fe-order", topic: "T1", kp: "func-basic-exp", diff: 1, type: "single",
      stem: "设 <span class='mono'>a = 0.6<sup>0.5</sup>，b = log<sub>0.6</sub>0.5，c = 0.6<sup>0.4</sup></span>，则大小关系是（　）",
      options: ["a &lt; c &lt; b", "c &lt; a &lt; b", "a &lt; b &lt; c", "b &lt; a &lt; c"],
      answer: [0],
      explain: "先与 0、1 分界：<span class='mono'>0.6<sup>x</sup> ∈ (0, 1)</span>，故 <span class='mono'>a、c &lt; 1</span>；而 <span class='mono'>0.6<sup>1</sup> = 0.6 &gt; 0.5</span> 且底数小于 1 时对数递减，故 <span class='mono'>b = log<sub>0.6</sub>0.5 &gt; 1</span>，<span class='mono'>b</span> 最大。<span class='mono'>a、c</span> 同底比较：指数函数 <span class='mono'>y = 0.6<sup>x</sup></span> 递减，由 <span class='mono'>0.5 &gt; 0.4</span> 得 <span class='mono'>a &lt; c</span>。综上 <span class='mono'>a &lt; c &lt; b</span>。"
    },
    {
      id: "dp-ln-max", topic: "T1", kp: "deriv-proof", diff: 3, type: "single",
      stem: "若 <span class='mono'>ln x ≤ mx</span> 对一切 <span class='mono'>x &gt; 0</span> 恒成立，则 <span class='mono'>m</span> 的最小值是（　）",
      options: ["1/e", "1", "0", "e"],
      answer: [0],
      explain: "分离参数：<span class='mono'>x &gt; 0</span> 时不等式等价于 <span class='mono'>m ≥ ln x / x</span> 恒成立，故 <span class='mono'>m ≥ max(ln x / x)</span>。令 <span class='mono'>g(x) = ln x / x</span>，则 <span class='mono'>g′(x) = (1 − ln x)/x²</span>，<span class='mono'>g</span> 在 <span class='mono'>(0, e)</span> 递增、<span class='mono'>(e, +∞)</span> 递减，最大值 <span class='mono'>g(e) = 1/e</span>。故 <span class='mono'>m ≥ 1/e</span>，最小值为 <span class='mono'>1/e</span>。恒成立求参数的通法：分离参数 → 求函数最值 → 端点单独验证。"
    },
    {
      id: "dt-tri-area", topic: "T1", kp: "deriv-tangent", diff: 1, type: "single",
      stem: "曲线 <span class='mono'>y = e<sup>x</sup></span> 在点 <span class='mono'>(0, 1)</span> 处的切线与两坐标轴围成的三角形面积是（　）",
      options: ["1/2", "1", "2", "e"],
      answer: [0],
      explain: "<span class='mono'>y′ = e<sup>x</sup></span>，斜率 <span class='mono'>k = e<sup>0</sup> = 1</span>，切线过 <span class='mono'>(0, 1)</span>：<span class='mono'>y = x + 1</span>。与 x 轴交于 <span class='mono'>(−1, 0)</span>、与 y 轴交于 <span class='mono'>(0, 1)</span>，两直角边长均为 1，面积 <span class='mono'>= (1/2) × 1 × 1 = 1/2</span>。"
    },
    {
      id: "fz-exp-param", topic: "T1", kp: "func-zero", diff: 3, type: "single",
      stem: "若函数 <span class='mono'>f(x) = e<sup>x</sup> − ax</span> 有两个零点，则 <span class='mono'>a</span> 的取值范围是（　）",
      options: ["a &gt; e", "a ≥ e", "a &gt; 1", "0 &lt; a &lt; e"],
      answer: [0],
      explain: "若 <span class='mono'>a ≤ 0</span>，则 <span class='mono'>−ax ≥ 0</span>，<span class='mono'>f(x) &gt; 0</span> 恒成立，无零点。设 <span class='mono'>a &gt; 0</span>：<span class='mono'>f′(x) = e<sup>x</sup> − a</span>，在 <span class='mono'>x = ln a</span> 取极小值 <span class='mono'>f(ln a) = a − a ln a = a(1 − ln a)</span>；且 <span class='mono'>x → −∞</span> 时 <span class='mono'>f → +∞</span>、<span class='mono'>x → +∞</span> 时 <span class='mono'>f → +∞</span>。两端趋于正无穷，有两个零点 ⟺ 极小值小于 0 ⟺ <span class='mono'>1 − ln a &lt; 0 ⇔ a &gt; e</span>。<span class='mono'>a = e</span> 时极小值恰为 0，只有一个零点，必须排除——含参零点问题的端点最容易错。"
    },
    {
      id: "fp-period", topic: "T1", kp: "func-prop", diff: 3, type: "multi",
      stem: "设 <span class='mono'>f(x)</span> 是定义在 R 上的偶函数，且 <span class='mono'>f(x + 2) = f(x)</span> 对一切实数 <span class='mono'>x</span> 成立，下列说法正确的有（　）",
      options: [
        "2 是 <span class='mono'>f(x)</span> 的一个周期",
        "图像关于直线 <span class='mono'>x = 2</span> 对称",
        "图像关于直线 <span class='mono'>x = 1</span> 对称",
        "在 <span class='mono'>(0, 1)</span> 上单调递增"
      ],
      answer: [0, 1, 2],
      explain: "A 对：<span class='mono'>f(x + 2) = f(x)</span> 就是周期的定义；B 对：<span class='mono'>f(2 + x) = f(x)</span>（周期），<span class='mono'>f(2 − x) = f(−x) = f(x)</span>（周期 + 偶函数），故 <span class='mono'>f(2 + x) = f(2 − x)</span>，图像关于 <span class='mono'>x = 2</span> 对称；C 对：<span class='mono'>f(1 + x) = f(x − 1)</span>（把 <span class='mono'>x</span> 换成 <span class='mono'>x − 1</span> 用周期），而 <span class='mono'>f(x − 1) = f(1 − x)</span>（偶函数），故 <span class='mono'>f(1 + x) = f(1 − x)</span>，关于 <span class='mono'>x = 1</span> 对称；D 错：条件只约束对称性，对 <span class='mono'>(0, 1)</span> 上的单调性毫无限制，无法断定。偶 + 周期 2 会「生成」无穷多条对称轴 <span class='mono'>x = k（k ∈ Z）</span>。"
    },
    {
      id: "dm-cubic12", topic: "T1", kp: "deriv-monotone", diff: 2, type: "multi",
      stem: "关于函数 <span class='mono'>f(x) = x³ − 12x</span>，下列说法正确的有（　）",
      options: [
        "单调递减区间是 <span class='mono'>(−2, 2)</span>",
        "极大值为 8",
        "极小值为 −16",
        "当 <span class='mono'>x &gt; 2</span> 时单调递增"
      ],
      answer: [0, 2, 3],
      explain: "<span class='mono'>f′(x) = 3x² − 12 = 3(x − 2)(x + 2)</span>，开口向上的抛物线在两根之间为负，故 A 对；<span class='mono'>x = −2</span> 是极大值点，<span class='mono'>f(−2) = −8 + 24 = 16 ≠ 8</span>，B 错；<span class='mono'>x = 2</span> 是极小值点，<span class='mono'>f(2) = 8 − 24 = −16</span>，C 对；<span class='mono'>x &gt; 2</span> 时 <span class='mono'>f′(x) &gt; 0</span>，D 对。求极值先解导数零点，再代回原函数，别把导数值当函数值。"
    },
    {
      id: "alc-tangent", topic: "T2", kp: "ana-line-circle", diff: 1, type: "single",
      stem: "圆 <span class='mono'>x² + y² = 25</span> 在点 <span class='mono'>(3, 4)</span> 处的切线方程是（　）",
      options: ["3x + 4y − 25 = 0", "3x + 4y + 25 = 0", "4x − 3y − 25 = 0", "3x − 4y + 25 = 0"],
      answer: [0],
      explain: "圆 <span class='mono'>x² + y² = r²</span> 在圆上一点 <span class='mono'>(x₀, y₀)</span> 处的切线是 <span class='mono'>xx₀ + yy₀ = r²</span>，代入得 <span class='mono'>3x + 4y = 25</span>。验证：点 <span class='mono'>(3, 4)</span> 满足方程（切线必过切点），且 <span class='mono'>9 + 16 = 25</span> 说明该点确在圆上。"
    },
    {
      id: "ach-latus", topic: "T2", kp: "ana-chord", diff: 2, type: "single",
      stem: "抛物线 <span class='mono'>y² = 4x</span> 的所有焦点弦中，最短弦长是（　）",
      options: ["4", "2", "1", "8"],
      answer: [0],
      explain: "设焦点弦倾斜角为 <span class='mono'>θ</span>，弦长 <span class='mono'>|AB| = 2p / sin²θ</span>（<span class='mono'>y² = 2px</span> 时 <span class='mono'>2p = 4</span>），当 <span class='mono'>sin²θ = 1</span> 即弦垂直于对称轴（通径）时取最短 <span class='mono'>2p = 4</span>。也可直接记：过焦点且垂直于对称轴的弦最短，长度等于通径 <span class='mono'>2p</span>。"
    },
    {
      id: "af-mid-k", topic: "T2", kp: "ana-fixed", diff: 3, type: "single",
      stem: "椭圆 <span class='mono'>x²/4 + y²/3 = 1</span> 中，<span class='mono'>AB</span> 是不经过原点的弦，<span class='mono'>M</span> 为 <span class='mono'>AB</span> 中点，则 <span class='mono'>k<sub>AB</sub> · k<sub>OM</sub> =</span>（　）",
      options: ["−3/4", "−4/3", "3/4", "−1"],
      answer: [0],
      explain: "点差法求定值：设 <span class='mono'>A(x₁, y₁)、B(x₂, y₂)</span> 在椭圆上，两式 <span class='mono'>b²x² + a²y² = a²b²</span> 相减得 <span class='mono'>b²(x₁² − x₂²) = −a²(y₁² − y₂²)</span>，即 <span class='mono'>b²(x₁ − x₂)(x₁ + x₂) = −a²(y₁ − y₂)(y₁ + y₂)</span>。整理得 <span class='mono'>[(y₁ − y₂)/(x₁ − x₂)] × [(y₁ + y₂)/(x₁ + x₂)] = −b²/a²</span>，而左边正是 <span class='mono'>k<sub>AB</sub> · k<sub>OM</sub></span>（<span class='mono'>M</span> 坐标是两端点坐标的平均）。此处 <span class='mono'>a² = 4，b² = 3</span>，故乘积为 <span class='mono'>−3/4</span>，与弦的位置无关——这就是「定值」。椭圆中「弦斜率 × 中点与原点连线斜率」恒为 <span class='mono'>−b²/a²</span>，双曲线对应为 <span class='mono'>+b²/a²</span>。"
    },
    {
      id: "acd-hyp-grad", topic: "T2", kp: "ana-conic-def", diff: 2, type: "single",
      stem: "双曲线的焦距为 10、实轴长为 6，则其渐近线方程是（　）",
      options: ["y = ±4x/3", "y = ±3x/4", "y = ±4x/5", "y = ±5x/3"],
      answer: [0],
      explain: "焦距 <span class='mono'>2c = 10 ⇒ c = 5</span>，实轴长 <span class='mono'>2a = 6 ⇒ a = 3</span>，故 <span class='mono'>b² = c² − a² = 25 − 9 = 16 ⇒ b = 4</span>。渐近线 <span class='mono'>y = ±(b/a)x = ±4x/3</span>。双曲线三量关系 <span class='mono'>c² = a² + b²</span> 别与椭圆的 <span class='mono'>a² = b² + c²</span> 混。"
    },
    {
      id: "acp-ftri", topic: "T2", kp: "ana-conic-prop", diff: 2, type: "single",
      stem: "椭圆 <span class='mono'>x²/4 + y²/3 = 1</span> 上一点 <span class='mono'>P</span> 满足 <span class='mono'>∠F₁PF₂ = 60°</span>（<span class='mono'>F₁、F₂</span> 为焦点），则 <span class='mono'>△F₁PF₂</span> 的面积是（　）",
      options: ["√3", "√3/2", "3", "2√3"],
      answer: [0],
      explain: "<span class='mono'>a = 2，b = √3，c = 1</span>，故 <span class='mono'>|PF₁| + |PF₂| = 4</span>，<span class='mono'>|F₁F₂| = 2</span>。设 <span class='mono'>u = |PF₁|，v = |PF₂|</span>，由余弦定理 <span class='mono'>u² + v² − 2uv·cos60° = |F₁F₂|²</span>，即 <span class='mono'>(u + v)² − 3uv = 4</span>，代入 <span class='mono'>u + v = 4</span> 得 <span class='mono'>16 − 3uv = 4 ⇒ uv = 4</span>。面积 <span class='mono'>S = (1/2)uv·sin60° = (1/2)×4×(√3/2) = √3</span>。焦点三角形面积公式 <span class='mono'>S = b²·tan(θ/2)</span>：代入 <span class='mono'>3·tan30° = √3</span> 一致。"
    },
    {
      id: "ac-circle-props", topic: "T2", kp: "ana-line-circle", diff: 2, type: "multi",
      stem: "关于圆 <span class='mono'>x² + y² − 4x + 2y − 4 = 0</span>，下列说法正确的有（　）",
      options: [
        "圆心为 <span class='mono'>(2, −1)</span>",
        "半径为 4",
        "被 x 轴截得的弦长为 4√2",
        "图像经过原点"
      ],
      answer: [0, 2],
      explain: "配方：<span class='mono'>(x − 2)² + (y + 1)² = 4 + 1 + 4 = 9</span>，故圆心 <span class='mono'>(2, −1)</span>、半径 3——A 对，B 错（9 是半径的平方，不是半径）；C 对：令 <span class='mono'>y = 0</span> 得 <span class='mono'>x² − 4x − 4 = 0</span>，两根 <span class='mono'>x = 2 ± 2√2</span>，弦长 <span class='mono'>= 4√2</span>（或用垂径定理：圆心到 x 轴距离 1，半弦长 <span class='mono'>√(9 − 1) = 2√2</span>）；D 错：代入 <span class='mono'>(0, 0)</span> 得 <span class='mono'>−4 ≠ 0</span>，原点不在圆上。"
    },
    {
      id: "gm-cone", topic: "T3", kp: "geo3-measure", diff: 1, type: "single",
      stem: "圆锥的底面半径为 3、母线为 5，则其体积是（　）",
      options: ["12π", "15π", "24π", "9π"],
      answer: [0],
      explain: "高 <span class='mono'>h = √(5² − 3²) = 4</span>（母线、高、底面半径构成直角三角形），故 <span class='mono'>V = (1/3)πr²h = (1/3)π×9×4 = 12π</span>。看到「母线」先用勾股求高，锥体体积别忘乘 <span class='mono'>1/3</span>。"
    },
    {
      id: "gv-angle", topic: "T3", kp: "geo3-vec", diff: 1, type: "single",
      stem: "已知空间向量 <span class='mono'>a = (1, 1, 0)，b = (0, 1, 1)</span>，则 <span class='mono'>a</span> 与 <span class='mono'>b</span> 的夹角是（　）",
      options: ["60°", "90°", "45°", "120°"],
      answer: [0],
      explain: "<span class='mono'>a · b = 1×0 + 1×1 + 0×1 = 1</span>，<span class='mono'>|a| = |b| = √2</span>，故 <span class='mono'>cosθ = 1/(√2×√2) = 1/2</span>，夹角 <span class='mono'>60°</span>。空间向量夹角公式与平面向量完全一致，只是多一个坐标分量。"
    },
    {
      id: "ga-dihedral", topic: "T3", kp: "geo3-angle", diff: 2, type: "single",
      stem: "棱长为 1 的正方体 <span class='mono'>ABCD-A₁B₁C₁D₁</span> 中，二面角 <span class='mono'>A₁-BD-A</span> 的正切值是（　）",
      options: ["√2", "√3", "√6", "√2/2"],
      answer: [0],
      explain: "在交线 <span class='mono'>BD</span> 上取中点 <span class='mono'>M</span>。<span class='mono'>△A₁BD</span> 三边均为 <span class='mono'>√2</span>（等边三角形），故 <span class='mono'>A₁M ⊥ BD</span>；底面中 <span class='mono'>△ABD</span> 为等腰直角三角形，<span class='mono'>AM ⊥ BD</span> 且 <span class='mono'>AM = BD/2 = √2/2</span>。故 <span class='mono'>∠A₁MA</span> 即二面角的平面角，又 <span class='mono'>AA₁ ⊥</span> 底面，直角三角形 <span class='mono'>A₁AM</span> 中 <span class='mono'>tan∠A₁MA = AA₁/AM = 1/(√2/2) = √2</span>。求二面角：找（作）交线的垂线 → 证明垂直 → 解三角形。"
    },
    {
      id: "gtetra-circum", topic: "T3", kp: "geo3-measure", diff: 3, type: "single",
      stem: "棱长为 2 的正四面体的外接球表面积是（　）",
      options: ["6π", "12π", "3π", "4π"],
      answer: [0],
      explain: "正四面体的高 <span class='mono'>h = √(2² − (√3)²)= √(4 − 3)…</span> 底面正三角形外接圆半径 <span class='mono'>r = √3/3 × 2 = 2√3/3</span>，故 <span class='mono'>h = √(2² − (2√3/3)²) = √(4 − 4/3) = √(8/3) = 2√6/3</span>。外心在高上，设球心距底面 <span class='mono'>d</span>，由 <span class='mono'>R² = d² + r²</span> 且 <span class='mono'>R = h − d</span> 解得 <span class='mono'>R = 3h/4 = √6/2</span>（正四面体有 <span class='mono'>R = √6a/4</span> 的结论，代 <span class='mono'>a = 2</span> 一致）。故 <span class='mono'>S = 4πR² = 4π×(6/4) = 6π</span>。"
    },
    {
      id: "g3p-cube-multi", topic: "T3", kp: "geo3-parallel", diff: 3, type: "multi",
      stem: "棱长为 1 的正方体 <span class='mono'>ABCD-A₁B₁C₁D₁</span> 中（<span class='mono'>A</span> 为原点建系），下列说法正确的有（　）",
      options: [
        "<span class='mono'>AC ⊥ B₁D₁</span>",
        "<span class='mono'>A₁B ∥ CD₁</span>",
        "<span class='mono'>AC₁ ⊥</span> 平面 <span class='mono'>BDC₁</span>",
        "<span class='mono'>BD₁ ⊥</span> 平面 <span class='mono'>AB₁C</span>"
      ],
      answer: [0, 1, 3],
      explain: "A 对：<span class='mono'>AC = (1,1,0)，B₁D₁ = (−1,1,0)</span>，数量积 <span class='mono'>−1 + 1 = 0</span>；B 对：<span class='mono'>A₁B = (1,0,−1)，CD₁ = (−1,0,1)</span>，互为相反向量故平行；C 错：平面 <span class='mono'>BDC₁</span> 的法向量由 <span class='mono'>BD = (−1,1,0)、BC₁ = (0,1,1)</span> 叉乘得 <span class='mono'>(1,1,−1)</span>，与 <span class='mono'>AC₁ = (1,1,1)</span> 不共线，故不垂直；D 对：平面 <span class='mono'>AB₁C</span> 中 <span class='mono'>AB₁ = (1,0,1)、AC = (1,1,0)</span>，法向量 <span class='mono'>(−1,1,1)</span>，恰与 <span class='mono'>BD₁ = (−1,1,1)</span> 共线，故 <span class='mono'>BD₁ ⊥</span> 平面 <span class='mono'>AB₁C</span>。线面垂直 ⇔ 直线方向向量与平面法向量共线。"
    },
    {
      id: "pc-parity", topic: "T4", kp: "prob-classical", diff: 1, type: "single",
      stem: "从 <span class='mono'>1、2、3、4</span> 中不放回地随机取两个不同的数，其和为偶数的概率是（　）",
      options: ["1/3", "1/2", "1/4", "2/3"],
      answer: [0],
      explain: "取两个不同的数共 <span class='mono'>C(4,2) = 6</span> 种；和为偶数要求同奇或同偶：<span class='mono'>{1, 3}</span>、<span class='mono'>{2, 4}</span> 共 2 种，概率 <span class='mono'>2/6 = 1/3</span>。奇偶分类是「和为偶数/奇数」型古典概型的固定套路。"
    },
    {
      id: "pcond-bayes", topic: "T4", kp: "prob-cond", diff: 3, type: "single",
      stem: "某厂甲、乙两条生产线产量各占一半，次品率分别为 2% 和 1%。现随机取一件产品，发现是次品，则它来自甲生产线的概率是（　）",
      options: ["2/3", "1/3", "1/2", "4/9"],
      answer: [0],
      explain: "记 <span class='mono'>A</span> = 来自甲线，<span class='mono'>D</span> = 次品。<span class='mono'>P(D) = P(A)P(D|A) + P(Ā)P(D|Ā) = 1/2×2% + 1/2×1% = 1.5%</span>。由贝叶斯公式：<span class='mono'>P(A|D) = P(A)P(D|A)/P(D) = 1%/1.5% = 2/3</span>。已知结果求原因，用「全概率作分母、该路径概率作分子」。"
    },
    {
      id: "dist-var", topic: "T4", kp: "dist-list", diff: 2, type: "single",
      stem: "随机变量 <span class='mono'>X</span> 的分布列为 <span class='mono'>P(X=1) = 1/3，P(X=2) = 1/2，P(X=3) = 1/6</span>，则 <span class='mono'>D(X) =</span>（　）",
      options: ["5/12", "11/6", "23/6", "7/12"],
      answer: [0],
      explain: "<span class='mono'>E(X) = 1/3 + 2×1/2 + 3×1/6 = 11/6</span>；<span class='mono'>E(X²) = 1×1/3 + 4×1/2 + 9×1/6 = 23/6</span>；故 <span class='mono'>D(X) = E(X²) − [E(X)]² = 23/6 − 121/36 = 136/36 − 121/36 = 15/36 = 5/12</span>。方差公式 <span class='mono'>D = E(X²) − E²(X)</span> 是分布列题的固定两步。"
    },
    {
      id: "sc-mean", topic: "T4", kp: "stat-chart", diff: 1, type: "single",
      stem: "频率分布直方图中，各组 <span class='mono'>[0,10)、[10,20)、[20,30)、[30,40)、[40,50]</span> 的「频率/组距」依次为 0.01、0.02、0.04、0.02、0.01，则该组数据的平均数约为（　）",
      options: ["25", "20", "30", "24"],
      answer: [0],
      explain: "频率 = 高 × 组距，各组频率依次为 0.1、0.2、0.4、0.2、0.1（和为 1 ✓）。平均数用组中值加权：<span class='mono'>5×0.1 + 15×0.2 + 25×0.4 + 35×0.2 + 45×0.1 = 0.5 + 3 + 10 + 7 + 4.5 = 25</span>（对称分布也可直接看出对称轴 25）。"
    },
    {
      id: "db-shot", topic: "T4", kp: "dist-model", diff: 1, type: "single",
      stem: "某射手射击一次命中目标的概率为 0.8，且各次射击相互独立。他独立射击 3 次，恰命中 2 次的概率是（　）",
      options: ["0.384", "0.512", "0.096", "0.32"],
      answer: [0],
      explain: "二项分布 <span class='mono'>X ~ B(3, 0.8)</span>：<span class='mono'>P(X=2) = C(3,2)×0.8²×0.2 = 3×0.64×0.2 = 0.384</span>。固定次数、独立重复、概率不变 → 二项分布，「恰 k 次」记得乘组合数。"
    },
    {
      id: "sd-var", topic: "T4", kp: "stat-data", diff: 1, type: "single",
      stem: "数据 2、4、6、8、10 的方差是（　）",
      options: ["8", "6", "4", "10"],
      answer: [0],
      explain: "平均数 <span class='mono'>x̄ = 6</span>，方差 <span class='mono'>D = [(2−6)² + (4−6)² + 0² + (8−6)² + (10−6)²]/5 = (16+4+0+4+16)/5 = 40/5 = 8</span>。方差是「偏差平方的平均」，先求均值再逐项平方。"
    },
    {
      id: "dist-mean-var", topic: "T4", kp: "dist-list", diff: 2, type: "multi",
      stem: "随机变量 <span class='mono'>X</span> 的分布列为 <span class='mono'>P(X=0) = 1/6，P(X=1) = 1/3，P(X=2) = 1/2</span>，下列说法正确的有（　）",
      options: [
        "<span class='mono'>E(X) = 4/3</span>",
        "<span class='mono'>D(X) = 5/9</span>",
        "<span class='mono'>D(X) = 5/3</span>",
        "<span class='mono'>P(X &gt; 1) = 1/2</span>"
      ],
      answer: [0, 1, 3],
      explain: "A 对：<span class='mono'>E(X) = 0×1/6 + 1×1/3 + 2×1/2 = 1/3 + 1 = 4/3</span>；B 对：<span class='mono'>E(X²) = 1×1/3 + 4×1/2 = 7/3</span>，<span class='mono'>D(X) = 7/3 − (4/3)² = 21/9 − 16/9 = 5/9</span>；C 错：5/3 是把 <span class='mono'>E(X²)</span> 与方差混淆的结果（或忘了平方期望）；D 对：<span class='mono'>X &gt; 1</span> 即 <span class='mono'>X = 2</span>，概率 1/2。先验证概率和为 1（<span class='mono'>1/6 + 1/3 + 1/2 = 1</span> ✓）再算期望。"
    },
    {
      id: "sc-multi", topic: "T4", kp: "stat-chart", diff: 1, type: "multi",
      stem: "关于频率分布直方图，下列说法正确的有（　）",
      options: [
        "各小矩形的面积之和为 1",
        "纵轴表示各组的频率",
        "由直方图无法估计数据的中位数",
        "可以用组中值估计平均数"
      ],
      answer: [0, 3],
      explain: "A 对：小矩形面积 = 频率，全部频率之和为 1；B 错：纵轴是「频率/组距」，面积才是频率；C 错：中位数即面积平分线的位置，直方图可以估计（累计面积到 0.5 处）；D 对：平均数 ≈ Σ(组中值 × 频率)。"
    },
    {
      id: "ta-heron", topic: "T5", kp: "tri-app", diff: 2, type: "single",
      stem: "<span class='mono'>△ABC</span> 的三边长分别为 5、6、7，则其面积是（　）",
      options: ["6√6", "6√7", "12", "3√6"],
      answer: [0],
      explain: "半周长 <span class='mono'>s = (5+6+7)/2 = 9</span>，海伦公式 <span class='mono'>S = √[s(s−a)(s−b)(s−c)] = √(9×4×3×2) = √216 = 6√6</span>。也可先用余弦定理求 <span class='mono'>cosC = (25+36−49)/(2×5×6) = 1/5</span>，得 <span class='mono'>sinC = 2√6/5</span>，再用 <span class='mono'>S = (1/2)ab·sinC = 6√6</span>，两法一致。"
    },
    {
      id: "ti-half", topic: "T5", kp: "tri-identity", diff: 1, type: "single",
      stem: "<span class='mono'>cos²(π/8)</span> 的值是（　）",
      options: ["(2 + √2)/4", "(2 − √2)/4", "√2/4", "(1 + √2)/2"],
      answer: [0],
      explain: "降幂公式 <span class='mono'>cos²α = (1 + cos2α)/2</span>，代入 <span class='mono'>α = π/8</span>：<span class='mono'>cos²(π/8) = [1 + cos(π/4)]/2 = (1 + √2/2)/2 = (2 + √2)/4</span>。平方的三角函数先降幂，22.5° 一类的半角随之出现。"
    },
    {
      id: "tr-range-t", topic: "T5", kp: "tri-graph", diff: 3, type: "single",
      stem: "函数 <span class='mono'>f(x) = sin x + cos x + sin x cos x</span> 在 <span class='mono'>[0, π/2]</span> 上的值域是（　）",
      options: ["[1, (1 + 2√2)/2]", "[0, √2]", "[1, 2]", "[√2, 1 + √2]"],
      answer: [0],
      explain: "换元：<span class='mono'>t = sin x + cos x = √2·sin(x + π/4)</span>，由 <span class='mono'>x ∈ [0, π/2]</span> 得 <span class='mono'>t ∈ [1, √2]</span>；又 <span class='mono'>sin x cos x = (t² − 1)/2</span>。故 <span class='mono'>f = t + (t² − 1)/2 = (t² + 2t − 1)/2</span>，它在 <span class='mono'>[1, √2]</span> 上递增，最小值 <span class='mono'>f(1) = 1</span>，最大值 <span class='mono'>f(√2) = (1 + 2√2)/2</span>。形如 <span class='mono'>sin x ± cos x</span> 与 <span class='mono'>sin x cos x</span> 混合的题，一律令 <span class='mono'>t = sin x ± cos x</span> 换元，并写明新变量范围。"
    },
    {
      id: "ts-one-sol", topic: "T5", kp: "tri-solve", diff: 2, type: "single",
      stem: "<span class='mono'>△ABC</span> 中，<span class='mono'>a = √3，b = 1，A = 60°</span>，则角 <span class='mono'>B =</span>（　）",
      options: ["30°", "150°", "30° 或 150°", "无解"],
      answer: [0],
      explain: "正弦定理：<span class='mono'>sinB = b·sinA/a = 1×(√3/2)/√3 = 1/2</span>，故 <span class='mono'>B = 30° 或 150°</span>。检验：<span class='mono'>B = 150°</span> 时 <span class='mono'>A + B = 210° &gt; 180°</span>，舍去；只剩 <span class='mono'>B = 30°</span>。SSA 两解必须逐一检验——本题与「两解」情形恰成对照。"
    },
    {
      id: "tg-cos-multi", topic: "T5", kp: "tri-graph", diff: 3, type: "multi",
      stem: "关于函数 <span class='mono'>f(x) = cos(2x + π/3)</span>，下列说法正确的有（　）",
      options: [
        "是偶函数",
        "最小正周期为 π",
        "图像关于点 <span class='mono'>(π/12, 0)</span> 中心对称",
        "图像关于直线 <span class='mono'>x = π/3</span> 对称"
      ],
      answer: [1, 2, 3],
      explain: "A 错：<span class='mono'>f(−x) = cos(−2x + π/3) = cos(2x − π/3) ≠ ±f(x)</span>；B 对：<span class='mono'>T = 2π/2 = π</span>；C 对：令相位 <span class='mono'>2x + π/3 = π/2 + kπ</span>，取 <span class='mono'>k = 0</span> 得 <span class='mono'>x = π/12</span>，此处函数值为 0，是对称中心；D 对：令 <span class='mono'>2x + π/3 = kπ</span>，取 <span class='mono'>k = 1</span> 得 <span class='mono'>x = π/3</span>，此处 <span class='mono'>cosπ = −1</span> 取最值，是对称轴。判断法：取最值处为对称轴，取零点处为对称中心。"
    },
    {
      id: "ap-neg", topic: "T6", kp: "seq-ap-gp", diff: 1, type: "single",
      stem: "等差数列 <span class='mono'>5, 2, −1, …</span> 中，第一个负数项是第几项（　）",
      options: ["3", "4", "8", "2"],
      answer: [0],
      explain: "<span class='mono'>a₁ = 5，d = −3</span>，通项 <span class='mono'>aₙ = 5 − 3(n − 1) = 8 − 3n</span>。<span class='mono'>aₙ &lt; 0 ⇔ n &gt; 8/3</span>，最小正整数 <span class='mono'>n = 3</span>（<span class='mono'>a₃ = −1 &lt; 0</span>，而 <span class='mono'>a₂ = 2 &gt; 0</span>）。求「第几项开始」用不等式取整，别忘验证前一项。"
    },
    {
      id: "sag-qsum", topic: "T6", kp: "seq-ap-gp", diff: 2, type: "single",
      stem: "等比数列 <span class='mono'>{a<sub>n</sub>}</span> 中，<span class='mono'>a₁ + a₃ = 10，a₂ + a₄ = 20</span>，则 <span class='mono'>a₅ =</span>（　）",
      options: ["32", "16", "64", "48"],
      answer: [0],
      explain: "两式相除：<span class='mono'>q = (a₂ + a₄)/(a₁ + a₃) = 20/10 = 2</span>（整体思想，不必拆项）。再代回 <span class='mono'>a₁(1 + q²) = a₁×5 = 10 ⇒ a₁ = 2</span>，故 <span class='mono'>a₅ = a₁q⁴ = 2×16 = 32</span>。等比中「整体相除」是求 <span class='mono'>q</span> 的最快路径。"
    },
    {
      id: "ss-telescope2", topic: "T6", kp: "seq-sum", diff: 1, type: "single",
      stem: "<span class='mono'>1/(1×3) + 1/(3×5) + … + 1/(99×101)</span> =（　）",
      options: ["50/101", "50/99", "1/2", "100/101"],
      answer: [0],
      explain: "裂项：<span class='mono'>1/[(2k−1)(2k+1)] = (1/2)[1/(2k−1) − 1/(2k+1)]</span>，中间全消，剩 <span class='mono'>S = (1/2)(1 − 1/101) = (1/2)×(100/101) = 50/101</span>。分母是等差数列乘积时先裂项，注意提取公差倒数 <span class='mono'>1/2</span>。"
    },
    {
      id: "sr-period3", topic: "T6", kp: "seq-recurrence", diff: 3, type: "single",
      stem: "数列 <span class='mono'>{a<sub>n</sub>}</span> 满足 <span class='mono'>a₁ = 2，a<sub>n+1</sub> = 1/(1 − a<sub>n</sub>)</span>，则 <span class='mono'>a<sub>2024</sub> =</span>（　）",
      options: ["−1", "2", "1/2", "1"],
      answer: [0],
      explain: "逐项算出周期：<span class='mono'>a₂ = 1/(1−2) = −1</span>，<span class='mono'>a₃ = 1/(1+1) = 1/2</span>，<span class='mono'>a₄ = 1/(1−1/2) = 2 = a₁</span>，故数列以 3 为周期循环 <span class='mono'>2, −1, 1/2, …</span>。用下标除以周期：<span class='mono'>2024 = 3×674 + 2</span>，余 2，故 <span class='mono'>a<sub>2024</sub> = a₂ = −1</span>。分式递推先算前三四项找周期，再用余数定位。"
    },
    {
      id: "sag-multi", topic: "T6", kp: "seq-ap-gp", diff: 2, type: "multi",
      stem: "等比数列 <span class='mono'>{a<sub>n</sub>}</span> 中 <span class='mono'>a₁ = 1，q = 2</span>，下列说法正确的有（　）",
      options: [
        "<span class='mono'>a₅ = 16</span>",
        "前 6 项和 <span class='mono'>S₆ = 63</span>",
        "<span class='mono'>a₂ + a₄ = 2a₃</span>",
        "<span class='mono'>{lg a<sub>n</sub>}</span> 是等差数列"
      ],
      answer: [0, 1, 3],
      explain: "A 对：<span class='mono'>a₅ = 2⁴ = 16</span>；B 对：<span class='mono'>S₆ = (2⁶ − 1)/(2 − 1) = 63</span>；C 错：<span class='mono'>a₂ + a₄ = 2 + 8 = 10</span>，而 <span class='mono'>2a₃ = 2×4 = 8</span>，等差中项性质只对等差数列成立；D 对：<span class='mono'>aₙ = 2<sup>n−1</sup> &gt; 0</span>，<span class='mono'>lg a<sub>n</sub> = (n − 1)lg2</span> 是公差为 <span class='mono'>lg2</span> 的等差数列——取对数把等比变等差，是通用变换。"
    },
    {
      id: "so-complement", topic: "T7", kp: "set-ops", diff: 1, type: "single",
      stem: "设全集 <span class='mono'>U = R</span>，<span class='mono'>A = {x | x &gt; 1}</span>，<span class='mono'>B = {x | −1 &lt; x &lt; 2}</span>，则 <span class='mono'>A ∪ (∁<sub>U</sub>B) =</span>（　）",
      options: ["(−∞, −1] ∪ (1, +∞)", "(−∞, −1) ∪ (1, +∞)", "[−1, 2]", "(−∞, 2)"],
      answer: [0],
      explain: "<span class='mono'>∁<sub>U</sub>B = (−∞, −1] ∪ [2, +∞)</span>（补集端点翻转：−1 取到、2 取不到）。再并上 <span class='mono'>A = (1, +∞)</span>：<span class='mono'>[2, +∞)</span> 已含于 <span class='mono'>(1, +∞)</span>，只需补上 <span class='mono'>(−∞, −1]</span>，得 <span class='mono'>(−∞, −1] ∪ (1, +∞)</span>。注意 <span class='mono'>x = −1</span> 属于补集要保留，<span class='mono'>x = 1</span> 不属于 A 也不属于补集，必须挖掉。"
    },
    {
      id: "sl-logic-ab", topic: "T7", kp: "set-logic", diff: 1, type: "single",
      stem: "「<span class='mono'>ab = 0</span>」是「<span class='mono'>a = 0</span>」的（　）",
      options: ["必要不充分条件", "充分不充分条件", "充要条件", "既不充分也不必要条件"],
      answer: [0],
      explain: "反向推：<span class='mono'>a = 0 ⇒ ab = 0</span> 成立，所以 <span class='mono'>ab = 0</span> 是 <span class='mono'>a = 0</span> 的必要条件；正向推：<span class='mono'>ab = 0</span> 还可能是 <span class='mono'>b = 0</span>（如 <span class='mono'>a = 2, b = 0</span>），推不出 <span class='mono'>a = 0</span>，不充分。故为必要不充分条件。判断充分性看「前推后」，必要性看「后推前」。"
    },
    {
      id: "ca-digits", topic: "T7", kp: "count-arrange", diff: 1, type: "single",
      stem: "用数字 0、1、2、3 组成没有重复数字的三位数，共有多少个（　）",
      options: ["18", "24", "12", "27"],
      answer: [0],
      explain: "百位不能为 0，有 <span class='mono'>3</span> 种选法（1、2、3）；十位从剩下 3 个数字中选，有 <span class='mono'>3</span> 种；个位剩 2 个，有 <span class='mono'>2</span> 种。共 <span class='mono'>3×3×2 = 18</span> 个。含 0 的排列先安排特殊元素（0 不能在首位），分步用乘法原理。"
    },
    {
      id: "cx-pow", topic: "T7", kp: "complex-num", diff: 1, type: "single",
      stem: "<span class='mono'>(1 + i)³ =</span>（　）",
      options: ["−2 + 2i", "2 + 2i", "−2 − 2i", "2 − 2i"],
      answer: [0],
      explain: "先平方再乘：<span class='mono'>(1 + i)² = 1 + 2i + i² = 2i</span>，故 <span class='mono'>(1 + i)³ = 2i(1 + i) = 2i + 2i² = −2 + 2i</span>。复数乘方先降幂（平方最易算），别硬展开三项。"
    },
    {
      id: "ib-cs", topic: "T7", kp: "ineq-basic", diff: 2, type: "single",
      stem: "已知 <span class='mono'>x &gt; 0，y &gt; 0，x + y = 1</span>，则 <span class='mono'>1/x + 4/y</span> 的最小值是（　）",
      options: ["9", "4", "8", "10"],
      answer: [0],
      explain: "乘 1 法：<span class='mono'>1/x + 4/y = (x + y)(1/x + 4/y) = 1 + 4x/y + y/x + 4 ≥ 5 + 2√(4x/y · y/x) = 5 + 4 = 9</span>（基本不等式），当且仅当 <span class='mono'>4x/y = y/x</span> 即 <span class='mono'>y = 2x</span>，配合 <span class='mono'>x + y = 1</span> 得 <span class='mono'>x = 1/3，y = 2/3</span> 时取等。条件求最值：把常数 <span class='mono'>x + y</span> 乘进去展开，再对交叉项用基本不等式。"
    },
    {
      id: "vp-sum-mod", topic: "T7", kp: "vec-plane", diff: 2, type: "single",
      stem: "已知 <span class='mono'>|a| = 2，|b| = 3</span>，<span class='mono'>a</span> 与 <span class='mono'>b</span> 的夹角为 <span class='mono'>60°</span>，则 <span class='mono'>|a + b| =</span>（　）",
      options: ["√19", "√13", "√22", "19"],
      answer: [0],
      explain: "先平方：<span class='mono'>|a + b|² = |a|² + 2a·b + |b|² = 4 + 2×2×3×cos60° + 9 = 4 + 6 + 9 = 19</span>，再开方 <span class='mono'>|a + b| = √19</span>。求向量和的模一律「先平方、后开方」，数量积 <span class='mono'>a·b = |a||b|cosθ</span> 千万别漏。"
    }
  ];

  window.GK_BANK = BANK;
})();
