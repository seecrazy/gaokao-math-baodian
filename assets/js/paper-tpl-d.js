/* 高考数学满分宝典 · 参数化模板 · 多选题 T1–T6（v1.2）
   数据文件：注入 window.GK_TEMPLATES，由 paper-pool.js 统一展开。 */
(function () {
  "use strict";

  window.GK_TEMPLATES = (window.GK_TEMPLATES || []).concat([
    /* ---------- T1 · td-01 二次函数图像性质 ---------- */
    { id: "td-01", type: "multi", topic: "T1", kp: "func-prop", diff: 1,
      vars: [["a", [2, 3, 4, 5]], ["b", [1, 2, 3]]],
      stem: "设 <span class='mono'>f(x) = x² + {{a}}x + {{b}}</span>，下列说法正确的有（　）",
      options: [
        "图像的对称轴为 <span class='mono'>x = −{{a}}/2</span>",
        "图像开口向上",
        "<span class='mono'>f(x)</span> 是 <span class='mono'>R</span> 上的奇函数",
        "<span class='mono'>f(x)</span> 在 <span class='mono'>(0, +∞)</span> 上单调递增"
      ],
      answer: [0, 1, 3],
      explain: "A 对：二次函数对称轴 <span class='mono'>x = −a/2 = −{{a}}/2</span>；B 对：二次项系数 1 &gt; 0；C 错：二次函数不可能是奇函数（除非恒为 0），且常数项 <span class='mono'>{{b}} ≠ 0</span>；D 对：对称轴 <span class='mono'>−{{a}}/2 &lt; 0</span>，故 <span class='mono'>(0, +∞)</span> 全在对称轴右侧的递增区间上。" },
    /* ---------- T1 · td-02 三次函数的极值与奇偶性 ---------- */
    { id: "td-02", type: "multi", topic: "T1", kp: "deriv-monotone", diff: 2,
      vars: [["a", [1, 2, 3, 4]], ["b", [1, 2, 3]]],
      stem: "设 <span class='mono'>f(x) = x³ − {{a}}x + {{b}}</span>，下列说法正确的有（　）",
      options: [
        "<span class='mono'>f(x)</span> 既有极大值又有极小值",
        "<span class='mono'>f′(x) ≥ 0</span> 对一切实数 <span class='mono'>x</span> 成立",
        "当 <span class='mono'>x → −∞</span> 时 <span class='mono'>f(x) → −∞</span>",
        "<span class='mono'>f(x)</span> 是 <span class='mono'>R</span> 上的奇函数"
      ],
      answer: [0, 2],
      explain: "A 对：<span class='mono'>f′(x) = 3x² − {{a}}</span> 有两个零点 <span class='mono'>±√({{a}}/3)</span>，导数变号，故既有极大值又有极小值；B 错：<span class='mono'>f′(0) = −{{a}} &lt; 0</span>；C 对：三次项主导，<span class='mono'>x → −∞</span> 时 <span class='mono'>x³ → −∞</span>；D 错：常数项 <span class='mono'>{{b}} ≠ 0</span> 破坏奇函数关于原点对称的要求。" },
    /* ---------- T1 · td-03 极值计算与单调区间 ---------- */
    { id: "td-03", type: "multi", topic: "T1", kp: "deriv-extreme", diff: 3,
      vars: [["s", [1, 2, 3, 4]], ["b", [1, 2, 3]]],
      stem: "设 <span class='mono'>f(x) = x³ − 3{{s*s}}x + {{b}}</span>，下列说法正确的有（　）",
      options: [
        "<span class='mono'>f(x)</span> 的极大值为 <span class='mono'>{{2*s*s*s+b}}</span>",
        "<span class='mono'>f(x)</span> 的极小值为 <span class='mono'>{{2*s*s*s+b}}</span>",
        "<span class='mono'>f′(x)</span> 的图像开口向上",
        "<span class='mono'>f(x)</span> 在 <span class='mono'>(−{{s}}, {{s}})</span> 上单调递减"
      ],
      answer: [0, 2, 3],
      explain: "<span class='mono'>f′(x) = 3x² − 3{{s*s}}</span>，零点 <span class='mono'>x = ±{{s}}</span>。A 对：极大值 <span class='mono'>f(−{{s}}) = −{{s*s*s}} + 3{{s*s*s}} + {{b}} = {{2*s*s*s+b}}</span>；B 错：极小值是 <span class='mono'>f({{s}}) = {{b-2*s*s*s}}</span>（<span class='mono'>2s³ + b ≠ b − 2s³</span>）；C 对：二次项系数 3 &gt; 0；D 对：两根之间 <span class='mono'>f′ &lt; 0</span>。" },
    /* ---------- T1 · td-04 指数函数比较大小 ---------- */
    { id: "td-04", type: "multi", topic: "T1", kp: "func-basic-exp", diff: 2,
      vars: [["a", [2, 3, 4, 5]], ["b", [6, 7, 8]]],
      stem: "已知 <span class='mono'>1 &lt; a &lt; b</span>（本题 <span class='mono'>a = {{a}}，b = {{b}}</span>），下列说法正确的有（　）",
      options: [
        "<span class='mono'>a<sup>0.3</sup> &lt; a<sup>0.5</sup></span>",
        "<span class='mono'>b<sup>0.3</sup> &lt; b<sup>0.5</sup></span>",
        "<span class='mono'>a<sup>0.3</sup> &lt; b<sup>0.3</sup></span>",
        "<span class='mono'>a<sup>0.5</sup> &gt; b<sup>0.5</sup></span>"
      ],
      answer: [0, 1, 2],
      explain: "A、B 对：底数大于 1 的指数函数单调递增，指数大则值大；C 对：指数为正时幂函数（视为底数的函数）随底数增大而增大；D 错：<span class='mono'>a &lt; b</span> 且指数为正，应有 <span class='mono'>a<sup>0.5</sup> &lt; b<sup>0.5</sup></span>。指数大小比较先固定底数看指数、或固定指数看底数，两条准则不可混用。" },

    /* ---------- T2 · td-05 椭圆的基本性质 ---------- */
    { id: "td-05", type: "multi", topic: "T2", kp: "ana-conic-def", diff: 1,
      vars: [["a", [4, 5, 6, 7]], ["b", [1, 2, 3]]],
      stem: "椭圆 <span class='mono'>x²/{{a*a}} + y²/{{b*b}} = 1</span>（<span class='mono'>a &gt; b &gt; 0</span>），半焦距为 <span class='mono'>c</span>，下列说法正确的有（　）",
      options: [
        "焦点在 <span class='mono'>x</span> 轴上",
        "离心率 <span class='mono'>e &lt; 1</span>",
        "<span class='mono'>c² = a² − b²</span>",
        "<span class='mono'>c² = a² + b²</span>"
      ],
      answer: [0, 1, 2],
      explain: "A 对：<span class='mono'>x²</span> 项分母更大，焦点在 <span class='mono'>x</span> 轴；B 对：椭圆离心率 <span class='mono'>e = c/a ∈ (0,1)</span>；C 对：椭圆中 <span class='mono'>a</span> 最大，<span class='mono'>c² = a² − b²</span>；D 错：<span class='mono'>c² = a² + b²</span> 是双曲线的关系，椭圆与双曲线的 <span class='mono'>a、b、c</span> 关系只差一个符号，务必对比记忆。" },
    /* ---------- T2 · td-06 双曲线的基本性质 ---------- */
    { id: "td-06", type: "multi", topic: "T2", kp: "ana-conic-prop", diff: 2,
      vars: [["a", [1, 2, 3]], ["b", [4, 5, 6, 7]]],
      stem: "双曲线 <span class='mono'>x²/{{a*a}} − y²/{{b*b}} = 1</span>（<span class='mono'>a, b &gt; 0</span>），下列说法正确的有（　）",
      options: [
        "焦点在 <span class='mono'>x</span> 轴上",
        "离心率 <span class='mono'>e &gt; 1</span>",
        "若半焦距为 <span class='mono'>c</span>，则 <span class='mono'>c² = a² + b²</span>",
        "渐近线方程为 <span class='mono'>y = ±(a/b)x</span>"
      ],
      answer: [0, 1, 2],
      explain: "A 对：<span class='mono'>x²</span> 项为正，焦点在 <span class='mono'>x</span> 轴；B 对：双曲线 <span class='mono'>e = c/a &gt; 1</span>；C 对：双曲线中 <span class='mono'>c</span> 最大，<span class='mono'>c² = a² + b²</span>；D 错：渐近线是 <span class='mono'>y = ±(b/a)x</span>——「跟着 <span class='mono'>x²</span> 项分母走」，<span class='mono'>x</span> 下除以 <span class='mono'>a</span>、<span class='mono'>y</span> 下除以 <span class='mono'>b</span>，写成 <span class='mono'>±b/a</span> 才对。" },
    /* ---------- T2 · td-07 抛物线焦点弦性质 ---------- */
    { id: "td-07", type: "multi", topic: "T2", kp: "ana-chord", diff: 3,
      vars: [["p", [1, 2, 3, 4]], ["u", [1, 2, 3]]],
      stem: "抛物线 <span class='mono'>y² = {{4*p}}x</span> 的焦点弦 <span class='mono'>AB</span> 过焦点，<span class='mono'>A</span> 的横坐标为 <span class='mono'>x₁ = {{u}}</span>，<span class='mono'>B</span> 的横坐标为 <span class='mono'>x₂</span>，下列说法正确的有（　）",
      options: [
        "<span class='mono'>x₁x₂ = {{p*p}}</span>",
        "<span class='mono'>x₂ = {{p*p}}/{{u}}</span>",
        "最短焦点弦的长为 <span class='mono'>{{2*p}}</span>",
        "以 <span class='mono'>AB</span> 为直径的圆与准线相切"
      ],
      answer: [0, 1, 3],
      explain: "A、B 对：过焦点的弦两端点满足 <span class='mono'>x₁x₂ = p²</span>（通径结构），故 <span class='mono'>x₂ = {{p*p}}/{{u}}</span>；C 错：最短焦点弦是通径，长 <span class='mono'>= 4p = {{4*p}}</span>，不是 <span class='mono'>2p</span>；D 对：这是抛物线的经典结论——弦中点到准线的距离等于半径，圆与准线相切。" },

    /* ---------- T3 · td-08 长方体的度量 ---------- */
    { id: "td-08", type: "multi", topic: "T3", kp: "geo3-measure", diff: 1,
      vars: [["a", [2, 3, 4]], ["b", [2, 3]], ["c", [2, 3]]],
      stem: "长方体的长、宽、高分别为 <span class='mono'>{{a}}、{{b}}、{{c}}</span>，下列说法正确的有（　）",
      options: [
        "表面积为 <span class='mono'>2({{a*b}} + {{b*c}} + {{a*c}})</span>",
        "体积为 <span class='mono'>{{a*b*c}}</span>",
        "体对角线长为 <span class='mono'>{{a+b+c}}</span>",
        "体对角线与共顶点的三条棱都垂直"
      ],
      answer: [0, 1],
      explain: "A 对：三组相对面各两个，<span class='mono'>S = 2(ab+bc+ca)</span>；B 对：<span class='mono'>V = abc = {{a*b*c}}</span>；C 错：体对角线 <span class='mono'>= √(a²+b²+c²)</span>，不是棱长和；D 错：体对角线方向向量为 <span class='mono'>(a,b,c)</span>，与棱方向 <span class='mono'>(1,0,0)</span> 的数量积为 <span class='mono'>a ≠ 0</span>，不垂直。" },
    /* ---------- T3 · td-09 中位线与线面平行 ---------- */
    { id: "td-09", type: "multi", topic: "T3", kp: "geo3-parallel", diff: 1,
      vars: [["n", [3, 4, 5, 6]], ["t", [1, 2, 3]]],
      stem: "三棱锥 <span class='mono'>P-ABC</span> 中，<span class='mono'>D、E</span> 分别是 <span class='mono'>PA、PB</span> 的中点，且 <span class='mono'>AB = {{2*n*t}}</span>，下列说法正确的有（　）",
      options: [
        "<span class='mono'>DE = {{n*t}}</span>",
        "<span class='mono'>DE ∥ AB</span>",
        "<span class='mono'>DE ∥ 平面 ABC</span>",
        "<span class='mono'>DE ⊥ 平面 PAB</span>"
      ],
      answer: [0, 1, 2],
      explain: "A、B 对：<span class='mono'>△PAB</span> 中位线 <span class='mono'>DE = AB/2 = {{n*t}}</span> 且 <span class='mono'>DE ∥ AB</span>；C 对：<span class='mono'>DE ∥ AB</span>，<span class='mono'>AB ⊂ 平面 ABC</span> 而 <span class='mono'>DE ⊄ 平面 ABC</span>，由线面平行判定得 <span class='mono'>DE ∥ 平面 ABC</span>；D 错：<span class='mono'>DE ∥ AB</span> 而 <span class='mono'>AB</span> 就在平面 <span class='mono'>PAB</span> 内，平面内的直线不可能与该平面垂直。" },
    /* ---------- T3 · td-10 等比分割与体积比 ---------- */
    { id: "td-10", type: "multi", topic: "T3", kp: "geo3-parallel", diff: 2,
      vars: [["n", [2, 3, 4, 6]], ["t", [3, 4, 5]]],
      stem: "三棱锥 <span class='mono'>A-BCD</span> 中，<span class='mono'>E、F、G</span> 分别是 <span class='mono'>AB、AC、AD</span> 的中点，且 <span class='mono'>V(A-BCD) = {{8*n*t}}</span>，下列说法正确的有（　）",
      options: [
        "平面 <span class='mono'>EFG ∥ 平面 BCD</span>",
        "<span class='mono'>V(A-EFG) = {{n*t}}</span>",
        "<span class='mono'>EF = BC/2</span>",
        "<span class='mono'>V(A-EFG) = {{4*n*t}}</span>"
      ],
      answer: [0, 1, 2],
      explain: "A 对：<span class='mono'>EF ∥ BC、FG ∥ CD</span>，两组相交直线分别平行，面面平行；B 对：从 <span class='mono'>A</span> 出发三棱各缩为一半，体积比 <span class='mono'>(1/2)³ = 1/8</span>，<span class='mono'>V(A-EFG) = {{8*n*t}}/8 = {{n*t}}</span>；C 对：中位线；D 错：应为 1/8 而非 1/2，体积比是「相似比的立方」，不是边比。" },

    /* ---------- T3 · td-11 三垂线与二面角 ---------- */
    { id: "td-11", type: "multi", topic: "T3", kp: "geo3-angle", diff: 3,
      vars: [["m", [3, 4, 5]], ["n", [1, 2]], ["t", [1, 2]]],
      stem: "如图，<span class='mono'>PA ⊥ 平面 ABC</span>，<span class='mono'>AH ⊥ BC</span> 于 <span class='mono'>H</span>，<span class='mono'>PA = {{t*(m*m-n*n)}}</span>，<span class='mono'>AH = {{2*m*n*t}}</span>，下列说法正确的有（　）",
      options: [
        "<span class='mono'>PH ⊥ BC</span>",
        "<span class='mono'>∠PHA</span> 是二面角 <span class='mono'>P-BC-A</span> 的平面角",
        "直线 <span class='mono'>PC</span> 与平面 <span class='mono'>ABC</span> 所成的角是 <span class='mono'>∠PCA</span>",
        "<span class='mono'>PH = {{t*(m*m-n*n)}}</span>"
      ],
      answer: [0, 1, 2],
      explain: "A 对：三垂线定理——<span class='mono'>PA ⊥</span> 平面，<span class='mono'>AH ⊥ BC</span>，则斜线 <span class='mono'>PH ⊥ BC</span>；B 对：<span class='mono'>BC ⊥ AH、BC ⊥ PH</span>，<span class='mono'>∠PHA</span> 即二面角的平面角；C 对：<span class='mono'>PC</span> 在平面内射影为 <span class='mono'>AC</span>，线面角即 <span class='mono'>∠PCA</span>；D 错：<span class='mono'>PH = √(PA² + AH²) = {{t*(m*m+n*n)}}</span>（由 <span class='mono'>(m²−n²)² + (2mn)² = (m²+n²)²</span>），比 <span class='mono'>PA</span> 长。" },

    /* ---------- T4 · td-12 古典概型的基本计算 ---------- */
    { id: "td-12", type: "multi", topic: "T4", kp: "prob-classical", diff: 1,
      vars: [["n", [11, 13, 15, 17]], ["m", [2, 3, 4]]],
      stem: "袋中有 <span class='mono'>{{n}}</span> 个球，其中 <span class='mono'>{{m}}</span> 个红球，其余为白球，从中任取 1 个球，下列说法正确的有（　）",
      options: [
        "取到红球的概率为 <span class='mono'>{{m}}/{{n}}</span>",
        "取到白球的概率为 <span class='mono'>{{n-m}}/{{n}}</span>",
        "取到红球与取到白球的概率之和为 1",
        "取到红球的概率为 <span class='mono'>{{m}}/{{n-m}}</span>"
      ],
      answer: [0, 1, 2],
      explain: "A 对：古典概型 = 目标数/总数；B 对：白球 <span class='mono'>n − m = {{n-m}}</span> 个；C 对：互斥且完备的两事件概率之和为 1，<span class='mono'>{{m}}/{{n}} + {{n-m}}/{{n}} = 1</span>；D 错：分母应为总数 <span class='mono'>n</span> 而非白球数 <span class='mono'>n − m</span>。" },
    /* ---------- T4 · td-13 相互独立事件的概率 ---------- */
    { id: "td-13", type: "multi", topic: "T4", kp: "prob-cond", diff: 2,
      vars: [["n", [5, 10, 20]], ["m", [1, 2]], ["k", [1, 2]]],
      stem: "甲射击命中率为 <span class='mono'>{{m}}/{{n}}</span>，乙射击命中率为 <span class='mono'>{{k}}/{{n}}</span>，两人射击相互独立，下列说法正确的有（　）",
      options: [
        "两人都命中的概率为 <span class='mono'>{{m*k}}/{{n*n}}</span>",
        "两人都未命中的概率为 <span class='mono'>{{(n-m)*(n-k)}}/{{n*n}}</span>",
        "至少一人命中的概率等于 1 减去两人都未命中的概率",
        "至少一人命中的概率为 <span class='mono'>({{m}} + {{k}})/{{n}}</span>"
      ],
      answer: [0, 1, 2],
      explain: "A 对：独立事件交概率 = 概率之积 <span class='mono'>= ({{m}}/{{n}})({{k}}/{{n}}) = {{m*k}}/{{n*n}}</span>；B 对：未命中率分别为 <span class='mono'>(n−m)/n、(n−k)/n</span>，相乘即得；C 对：「至少一次」的标准补集法；D 错：两事件不互斥，<span class='mono'>P(A∪B) = P(A) + P(B) − P(AB)</span>，直接相加会把「都命中」算两次。" },
    /* ---------- T4 · td-14 分布列的期望与方差 ---------- */
    { id: "td-14", type: "multi", topic: "T4", kp: "dist-list", diff: 2,
      vars: [["a", [6, 10, 14, 18]], ["b", [2, 6, 10]]],
      stem: "随机变量 <span class='mono'>X</span> 的分布列为 <span class='mono'>P(X = {{a}}) = 1/4，P(X = {{b}}) = 1/4，P(X = 0) = 1/2</span>，下列说法正确的有（　）",
      options: [
        "<span class='mono'>E(X) = {{(a+b)/4}}</span>",
        "<span class='mono'>D(X) = E(X²) − [E(X)]²</span>",
        "<span class='mono'>E(X) = {{(a+b)/2}}</span>",
        "<span class='mono'>P(X &gt; 0) = 1/2</span>"
      ],
      answer: [0, 1, 3],
      explain: "A 对：<span class='mono'>E(X) = {{a}}×1/4 + {{b}}×1/4 + 0 = ({{a}}+{{b}})/4 = {{(a+b)/4}}</span>；B 对：方差的定义式 <span class='mono'>D(X) = E(X²) − [E(X)]²</span> 恒成立；C 错：把两个 1/4 权重误当成 1/2 各算一次（<span class='mono'>{{(a+b)/2}}</span> 是 <span class='mono'>a、b</span> 各以 1/2 为权重的均值）；D 对：<span class='mono'>X &gt; 0</span> 即取到 <span class='mono'>a</span> 或 <span class='mono'>b</span>，概率 <span class='mono'>1/4 + 1/4 = 1/2</span>。" },
    /* ---------- T4 · td-15 超几何分布 ---------- */
    { id: "td-15", type: "multi", topic: "T4", kp: "dist-model", diff: 3,
      vars: [["n", [10, 15, 20]], ["m", [2, 3, 4]], ["k", [1, 2]]],
      stem: "一批产品共 <span class='mono'>{{n}}</span> 件，其中次品 <span class='mono'>{{m}}</span> 件，不放回任取 <span class='mono'>{{k}}</span> 件，次品件数记为 <span class='mono'>X</span>，下列说法正确的有（　）",
      options: [
        "<span class='mono'>X</span> 服从超几何分布",
        "<span class='mono'>E(X) = {{m*k}}/{{n}}</span>",
        "<span class='mono'>P(X = 0) = C({{n-m}}, {{k}})/C({{n}}, {{k}})</span>",
        "<span class='mono'>E(X) = {{k}}</span>"
      ],
      answer: [0, 1, 2],
      explain: "A 对：不放回抽取、只关心次品件数，正是超几何分布；B 对：<span class='mono'>E(X) = kM/N = {{m}}×{{k}}/{{n}}</span>；C 对：0 件次品 = 从 <span class='mono'>n − m = {{n-m}}</span> 件正品中全取；D 错：<span class='mono'>E(X) = k·(m/n)</span>，次品率 <span class='mono'>m/n &lt; 1</span>，期望必小于 <span class='mono'>k</span>，只有全为次品时才取等。" },
    /* ---------- T4 · td-16 独立性检验 ---------- */
    { id: "td-16", type: "multi", topic: "T4", kp: "stat-case", diff: 2,
      vars: [["b", [1, 2, 3, 4]], ["t", [1, 2, 4]]],
      stem: "对某 2×2 列联表计算得 <span class='mono'>K²</span> 的观测值为 <span class='mono'>{{2*b*t}}</span>（甲组合格 <span class='mono'>{{3*b*t}}</span>、不合格 <span class='mono'>{{b*t}}</span>；乙组合格 <span class='mono'>{{b*t}}</span>、不合格 <span class='mono'>{{3*b*t}}</span>），下列说法正确的有（　）",
      options: [
        "<span class='mono'>K²</span> 越大，推断「两变量有关」的把握越大",
        "<span class='mono'>K² = n(ad − bc)²/[(a+b)(c+d)(a+c)(b+d)]</span>",
        "<span class='mono'>K² = 0</span> 当且仅当 <span class='mono'>ad = bc</span>",
        "<span class='mono'>K²</span> 的值与样本容量 <span class='mono'>n</span> 无关"
      ],
      answer: [0, 1, 2],
      explain: "A 对：这是 <span class='mono'>K²</span> 检验的基本用法，与临界值比较后下结论；B 对：卡方统计量的标准公式；C 对：分子为 0 时 <span class='mono'>K² = 0</span>，对应两变量在样本中无关联；D 错：公式分子含 <span class='mono'>n</span>，样本容量越大（构成比不变时）<span class='mono'>K²</span> 越大——这正是大样本更容易拒绝原假设的原因。" },

    /* ---------- T5 · td-17 三角函数图像性质 ---------- */
    { id: "td-17", type: "multi", topic: "T5", kp: "tri-graph", diff: 1,
      vars: [["A", [2, 4, 6, 8]], ["w", [1, 2, 3]]],
      stem: "函数 <span class='mono'>f(x) = {{A}}sin({{w}}x + π/6)</span>，下列说法正确的有（　）",
      options: [
        "振幅为 <span class='mono'>{{A}}</span>",
        "最小正周期为 <span class='mono'>2π/{{w}}</span>",
        "<span class='mono'>f(0) = {{A/2}}</span>",
        "值域为 <span class='mono'>[−{{A/2}}, {{A/2}}]</span>"
      ],
      answer: [0, 1, 2],
      explain: "A 对：系数 <span class='mono'>A = {{A}}</span> 即振幅；B 对：<span class='mono'>T = 2π/ω = 2π/{{w}}</span>；C 对：<span class='mono'>f(0) = {{A}}sin(π/6) = {{A}}×1/2 = {{A/2}}</span>；D 错：值域是 <span class='mono'>[−{{A}}, {{A}}]</span>，振幅是 <span class='mono'>A</span> 不是 <span class='mono'>A/2</span>——相位 <span class='mono'>π/6</span> 只影响起点，不改变上下界。" },
    /* ---------- T5 · td-18 万能公式与和角公式 ---------- */
    { id: "td-18", type: "multi", topic: "T5", kp: "tri-identity", diff: 2,
      vars: [["m", [1, 2, 3, 4]], ["n", [4, 5, 6]]],
      stem: "已知 <span class='mono'>tanα = {{m}}</span>，<span class='mono'>tanβ = {{n}}</span>，下列说法正确的有（　）",
      options: [
        "<span class='mono'>sin2α = {{2*m}}/(1 + {{m*m}})</span>",
        "<span class='mono'>cos2α = (1 − {{m*m}})/(1 + {{m*m}})</span>",
        "<span class='mono'>tan(α + β) = {{m+n}}/(1 − {{m*n}})</span>",
        "<span class='mono'>sin2α = {{2*m}}</span>"
      ],
      answer: [0, 1, 2],
      explain: "A 对：万能公式 <span class='mono'>sin2α = 2tanα/(1+tan²α)</span>；B 对：<span class='mono'>cos2α = (1−tan²α)/(1+tan²α)</span>；C 对：和角公式 <span class='mono'>tan(α+β) = (tanα+tanβ)/(1−tanαtanβ)</span>；D 错：漏掉了分母 <span class='mono'>1 + tan²α</span>，<span class='mono'>sin2α ≤ 1</span> 而 <span class='mono'>{{2*m}} ≥ 2</span>，等式不可能成立。" },

    /* ---------- T6 · td-19 等差数列的通项与求和 ---------- */
    { id: "td-19", type: "multi", topic: "T6", kp: "seq-ap-gp", diff: 2,
      vars: [["a", [1, 2, 3, 4]], ["d", [2, 3, 4]]],
      stem: "等差数列 <span class='mono'>{aₙ}</span> 中，首项 <span class='mono'>a₁ = {{a}}</span>，公差 <span class='mono'>d = {{d}}</span>，下列说法正确的有（　）",
      options: [
        "<span class='mono'>aₙ = {{a}} + (n−1)·{{d}}</span>",
        "<span class='mono'>Sₙ = n(a₁ + aₙ)/2</span>",
        "<span class='mono'>Sₙ</span> 是关于 <span class='mono'>n</span> 的常数函数",
        "<span class='mono'>a₅ = {{a+4*d}}</span>"
      ],
      answer: [0, 1, 3],
      explain: "A 对：等差通项公式；B 对：倒序相加得 <span class='mono'>Sₙ = n(a₁+aₙ)/2</span>；C 错：<span class='mono'>Sₙ = na₁ + n(n−1)d/2</span> 是 <span class='mono'>n</span> 的二次函数（<span class='mono'>d ≠ 0</span>），非常数；D 对：<span class='mono'>a₅ = a₁ + 4d = {{a}} + 4×{{d}} = {{a+4*d}}</span>。" },
    /* ---------- T6 · td-20 等比数列的基本性质 ---------- */
    { id: "td-20", type: "multi", topic: "T6", kp: "seq-ap-gp", diff: 3,
      vars: [["a", [2, 3, 4, 5]], ["q", [2, 3, 4]]],
      stem: "等比数列 <span class='mono'>{aₙ}</span> 中，首项 <span class='mono'>a₁ = {{a}}</span>，公比 <span class='mono'>q = {{q}}</span>，下列说法正确的有（　）",
      options: [
        "<span class='mono'>a₃ = {{a*q*q}}</span>",
        "前 <span class='mono'>n</span> 项和 <span class='mono'>Sₙ = a₁(qⁿ − 1)/(q − 1)</span>",
        "<span class='mono'>{{a}}</span>、<span class='mono'>{{a*q}}</span>、<span class='mono'>{{a*q*q}}</span> 三个数成等比数列",
        "<span class='mono'>a₂ = {{a*q*q}}</span>"
      ],
      answer: [0, 1, 2],
      explain: "A 对：<span class='mono'>a₃ = a₁q² = {{a}}×{{q}}² = {{a*q*q}}</span>；B 对：<span class='mono'>q ≠ 1</span> 时的等比求和公式；C 对：连续三项按定义成等比（公比 <span class='mono'>q = {{q}}</span>）；D 错：<span class='mono'>a₂ = a₁q = {{a*q}}</span>，而 <span class='mono'>{{a*q*q}}</span> 是 <span class='mono'>a₃</span> 的值，<span class='mono'>a₂ = a₃</span> 仅当 <span class='mono'>q = 1</span>，与公比 <span class='mono'>{{q}}</span> 矛盾。" },

    /* ---------- T5 · td-21 三角函数图像性质（负相位） ---------- */
    { id: "td-21", type: "multi", topic: "T5", kp: "tri-graph", diff: 1,
      vars: [["a", [2, 4, 6, 8]], ["w", [1, 2, 3]]],
      stem: "函数 <span class='mono'>f(x) = {{a}}sin({{w}}x − π/6)</span>，下列说法正确的有（　）",
      options: [
        "振幅为 <span class='mono'>{{a}}</span>",
        "最小正周期为 <span class='mono'>2π/{{w}}</span>",
        "<span class='mono'>f(0) = −{{a/2}}</span>",
        "值域为 <span class='mono'>[−{{a/2}}, {{a/2}}]</span>"
      ],
      answer: [0, 1, 2],
      explain: "A 对：系数 <span class='mono'>a = {{a}}</span> 即振幅；B 对：<span class='mono'>T = 2π/ω = 2π/{{w}}</span>；C 对：<span class='mono'>f(0) = {{a}}sin(−π/6) = {{a}}×(−1/2) = −{{a/2}}</span>，负相位使函数值取负；D 错：值域是 <span class='mono'>[−{{a}}, {{a}}]</span>，相位只改变起点不改变上下界。" },

    /* ---------- T6 · td-22 等差数列的通项与求和 ---------- */
    { id: "td-22", type: "multi", topic: "T6", kp: "seq-ap-gp", diff: 2,
      vars: [["a", [1, 2, 3, 4]], ["d", [2, 3, 4]]],
      stem: "等差数列 <span class='mono'>{aₙ}</span> 中，首项 <span class='mono'>a₁ = {{a}}</span>，公差 <span class='mono'>d = {{d}}</span>，下列说法正确的有（　）",
      options: [
        "<span class='mono'>aₙ = {{a}} + (n−1)·{{d}}</span>",
        "<span class='mono'>a₃ = {{a+2*d}}</span>",
        "<span class='mono'>S₃ = {{3*a+3*d}}</span>",
        "<span class='mono'>a₂ = {{a}} + {{d}}²</span>"
      ],
      answer: [0, 1, 2],
      explain: "A 对：等差通项公式 <span class='mono'>aₙ = a₁ + (n−1)d</span>；B 对：<span class='mono'>a₃ = a₁ + 2d = {{a}} + 2×{{d}} = {{a+2*d}}</span>；C 对：<span class='mono'>S₃ = 3a₁ + 3d = 3×{{a}} + 3×{{d}} = {{3*a+3*d}}</span>（或 <span class='mono'>3(a₁+a₃)/2</span> 验证）；D 错：<span class='mono'>a₂ = a₁ + d = {{a}} + {{d}}</span>，公差是一次项不是平方——<span class='mono'>d² ≠ d</span>（本题 <span class='mono'>d ≥ 2</span>）。" }
  ]);
})();
