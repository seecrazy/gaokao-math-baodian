/* 高考数学满分宝典 · 参数化模板 · 填空题 T1–T7（v1.2）
   数据文件：注入 window.GK_TEMPLATES，由 paper-pool.js 统一展开。 */
(function () {
  "use strict";

  window.GK_TEMPLATES = (window.GK_TEMPLATES || []).concat([
    /* ---------- T1 · te-01 导数与切线斜率 ---------- */
    { id: "te-01", type: "fill", topic: "T1", kp: "deriv-tangent", diff: 1,
      vars: [["a", [1, 2, 3, 4]], ["t", [1, 2, 3]]],
      stem: "曲线 <span class='mono'>f(x) = x³ − {{a}}x + 5</span> 在 <span class='mono'>x = {{t}}</span> 处切线的斜率为 ______",
      accept: ["{{3*t*t-a}}"],
      explain: "切线斜率即导数值：<span class='mono'>f′(x) = 3x² − {{a}}</span>，故 <span class='mono'>f′({{t}}) = 3×{{t*t}} − {{a}} = {{3*t*t-a}}</span>。注意本题结果可能为负（如 <span class='mono'>t = 1、a = 4</span> 时为 <span class='mono'>−1</span>），负号要带全。" },
    /* ---------- T1 · te-02 极值计算 ---------- */
    { id: "te-02", type: "fill", topic: "T1", kp: "deriv-extreme", diff: 2,
      vars: [["s", [1, 2, 3, 4]], ["b", [1, 2, 3]]],
      stem: "函数 <span class='mono'>f(x) = x³ − 3{{s*s}}x + {{b}}</span> 的极大值为 ______",
      accept: ["{{2*s*s*s+b}}"],
      explain: "<span class='mono'>f′(x) = 3x² − 3{{s*s}}</span>，零点 <span class='mono'>x = ±{{s}}</span>；<span class='mono'>f″(x) = 6x</span>，在 <span class='mono'>x = −{{s}}</span> 处 <span class='mono'>f″ &lt; 0</span>，故极大值 <span class='mono'>f(−{{s}}) = −{{s*s*s}} + 3{{s*s*s}} + {{b}} = {{2*s*s*s+b}}</span>。先判单调性再代值，别把极小值当极大值。" },
    /* ---------- T1 · te-03 函数定义域 ---------- */
    { id: "te-03", type: "fill", topic: "T1", kp: "func-domain", diff: 1,
      vars: [["m", [1, 2, 3, 4]], ["n", [5, 6, 7]]],
      stem: "函数 <span class='mono'>f(x) = ln({{n}} − x) + √(x + {{m}})</span> 的定义域是 ______",
      accept: ["[−{{m}}, {{n}})"],
      explain: "对数真数大于 0：<span class='mono'>x &lt; {{n}}</span>；偶次根下非负：<span class='mono'>x ≥ −{{m}}</span>。取交集得 <span class='mono'>[−{{m}}, {{n}})</span>。左端点使根号内为 0（可取），右端点使真数为 0（不可取），开闭逐条核对。" },

    /* ---------- T2 · te-04 椭圆中的 c² ---------- */
    { id: "te-04", type: "fill", topic: "T2", kp: "ana-conic-def", diff: 2,
      vars: [["a", [4, 5, 6, 7]], ["b", [1, 2, 3]]],
      stem: "椭圆 <span class='mono'>x²/{{a*a}} + y²/{{b*b}} = 1</span>（<span class='mono'>a &gt; b &gt; 0</span>）的半焦距的平方 <span class='mono'>c² =</span> ______",
      accept: ["{{a*a-b*b}}"],
      explain: "椭圆中 <span class='mono'>a</span> 最大：<span class='mono'>c² = a² − b² = {{a*a}} − {{b*b}} = {{a*a-b*b}}</span>。若误用双曲线的 <span class='mono'>c² = a² + b²</span> 会得 <span class='mono'>{{a*a+b*b}}</span>——椭圆减、双曲线加，一句口诀定符号。" },

    /* ---------- T2 · te-05 双曲线的离心率 ---------- */
    { id: "te-05", type: "fill", topic: "T2", kp: "ana-conic-prop", diff: 2,
      vars: [["m", [3, 4, 5]], ["n", [1, 2]], ["t", [1, 2]]],
      stem: "已知双曲线的半实轴 <span class='mono'>a = {{t*(m*m-n*n)}}</span>，半焦距 <span class='mono'>c = {{t*(m*m+n*n)}}</span>，则离心率 <span class='mono'>e = c/a =</span> ______",
      accept: ["{{m*m+n*n}}/{{m*m-n*n}}"],
      explain: "<span class='mono'>e = c/a = {{t*(m*m+n*n)}}/{{t*(m*m-n*n)}}</span>，约去 <span class='mono'>t</span> 得 <span class='mono'>(m² + n²)/(m² − n²) = {{m*m+n*n}}/{{m*m-n*n}}</span>。本组参数下 <span class='mono'>e &gt; 1</span> 恒成立，符合双曲线特征。" },

    /* ---------- T2 · te-06 直线截圆的弦长 ---------- */
    { id: "te-06", type: "fill", topic: "T2", kp: "ana-line-circle", diff: 1,
      vars: [["m", [3, 4, 5]], ["n", [1, 2]], ["t", [1, 2, 3]]],
      stem: "圆的半径为 <span class='mono'>r = {{t*(m*m+n*n)}}</span>，圆心到直线的距离为 <span class='mono'>d = {{t*(m*m-n*n)}}</span>，则直线被圆截得的弦长为 ______",
      accept: ["{{4*m*n*t}}"],
      explain: "半弦长 <span class='mono'>= √(r² − d²)</span>，<span class='mono'>r² − d² = {{t*(m*m+n*n)}}² − {{t*(m*m-n*n)}}² = 4m²n²t²</span>（平方差），半弦长 <span class='mono'>= 2mnt</span>，弦长 <span class='mono'>= 4mnt = {{4*m*n*t}}</span>。垂径定理 + 勾股是弦长的固定套路。" },

    /* ---------- T3 · te-07 长方体体对角线 ---------- */
    { id: "te-07", type: "fill", topic: "T3", kp: "geo3-measure", diff: 1,
      vars: [["a", [2, 3, 4]], ["b", [2, 3]], ["c", [2, 3]]],
      stem: "长方体的长、宽、高分别为 <span class='mono'>{{a}}、{{b}}、{{c}}</span>，则其体对角线长的平方为 ______",
      accept: ["{{a*a+b*b+c*c}}"],
      explain: "体对角线 <span class='mono'>l = √(a² + b² + c²)</span>（三次勾股），故 <span class='mono'>l² = {{a*a}} + {{b*b}} + {{c*c}} = {{a*a+b*b+c*c}}</span>。题目问的是「平方」，不必开方。" },

    /* ---------- T3 · te-08 线面角的正弦 ---------- */
    { id: "te-08", type: "fill", topic: "T3", kp: "geo3-angle", diff: 2,
      vars: [["m", [3, 4, 5]], ["n", [1, 2]], ["t", [1, 2]]],
      stem: "已知 <span class='mono'>PA ⊥ 平面 ABC</span>，<span class='mono'>PA = {{t*(m*m-n*n)}}</span>，<span class='mono'>AC = {{2*m*n*t}}</span>，则直线 <span class='mono'>PC</span> 与平面 <span class='mono'>ABC</span> 所成角的正弦为 ______",
      accept: ["{{m*m-n*n}}/{{m*m+n*n}}"],
      explain: "线面角即 <span class='mono'>PC</span> 与其射影 <span class='mono'>AC</span> 的夹角 <span class='mono'>∠PCA</span>，<span class='mono'>sin∠PCA = PA/PC</span>。<span class='mono'>PC = √(PA² + AC²) = {{t*(m*m+n*n)}}</span>（由 <span class='mono'>(m²−n²)² + (2mn)² = (m²+n²)²</span>），故 <span class='mono'>sin = (m²−n²)/(m²+n²) = {{m*m-n*n}}/{{m*m+n*n}}</span>。" },

    /* ---------- T3 · te-09 空间向量的数量积 ---------- */
    { id: "te-09", type: "fill", topic: "T3", kp: "geo3-vec", diff: 1,
      vars: [["a", [2, 3, 4]], ["b", [1, 2]], ["c", [3, 4]]],
      stem: "已知空间向量 <span class='mono'>u = ({{a}}, −{{b}}, 1)</span>，<span class='mono'>v = (1, 1, {{c}})</span>，则 <span class='mono'>u · v =</span> ______",
      accept: ["{{a-b+c}}"],
      explain: "坐标对应相乘再相加：<span class='mono'>u · v = {{a}}×1 + (−{{b}})×1 + 1×{{c}} = {{a}} − {{b}} + {{c}} = {{a-b+c}}</span>。第二项的负号由 <span class='mono'>−b</span> 带入，是唯一易错点。" },

    /* ---------- T4 · te-10 至少一个红球的取法数 ---------- */
    { id: "te-10", type: "fill", topic: "T4", kp: "prob-classical", diff: 2,
      vars: [["n", [5, 6, 7, 8]], ["m", [2, 3, 4]]],
      stem: "袋中有 <span class='mono'>{{n}}</span> 个球，其中 <span class='mono'>{{m}}</span> 个红球，不放回任取 2 个球，「至少取到 1 个红球」的取法共有 ______ 种",
      accept: ["{{m*(2*n-m-1)/2}}"],
      explain: "正难则反：<span class='mono'>C({{n}},2) − C({{n-m}},2) = [n(n−1) − (n−m)(n−m−1)]/2 = m(2n − m − 1)/2 = {{m*(2*n-m-1)/2}}</span>。补集法把两类情形合成一步，比「恰 1 红 + 恰 2 红」更快。" },

    /* ---------- T4 · te-11 分布列的期望 ---------- */
    { id: "te-11", type: "fill", topic: "T4", kp: "dist-list", diff: 2,
      vars: [["a", [6, 10, 14, 18]], ["b", [2, 6, 10]]],
      stem: "随机变量 <span class='mono'>X</span> 的分布列为 <span class='mono'>P(X = {{a}}) = 1/4，P(X = {{b}}) = 1/4，P(X = 0) = 1/2</span>，则 <span class='mono'>E(X) =</span> ______",
      accept: ["{{(a+b)/4}}"],
      explain: "<span class='mono'>E(X) = {{a}}×1/4 + {{b}}×1/4 + 0×1/2 = ({{a}} + {{b}})/4 = {{(a+b)/4}}</span>。<span class='mono'>X = 0</span> 的概率最大，但 0 不贡献期望——期望只看「取值 × 权重」。" },

    /* ---------- T4 · te-12 中位数 ---------- */
    { id: "te-12", type: "fill", topic: "T4", kp: "stat-data", diff: 1,
      vars: [["n", [4, 6, 8, 10]], ["m", [1, 2, 3]]],
      stem: "一组数据为 <span class='mono'>{{n-m}}、{{n}}、{{n}}、{{n+m}}</span>，则这组数据的中位数为 ______",
      accept: ["{{n}}"],
      explain: "四个数从小到大为 <span class='mono'>{{n-m}} ≤ {{n}} ≤ {{n}} ≤ {{n+m}}</span>（<span class='mono'>m &gt; 0</span>），中位数是中间两数的平均：<span class='mono'>({{n}} + {{n}})/2 = {{n}}</span>。偶数个数据的中位数要取中间两项的均值，不是任取其一。" },

    /* ---------- T5 · te-13 二倍角公式（万能公式） ---------- */
    { id: "te-13", type: "fill", topic: "T5", kp: "tri-identity", diff: 2,
      vars: [["m", [1, 2, 3, 4]], ["n", [2, 3, 4]]],
      stem: "已知 <span class='mono'>tanα = {{m}}/{{n}}</span>（<span class='mono'>α</span> 为锐角），则 <span class='mono'>sin2α =</span> ______",
      accept: ["{{2*m*n}}/{{m*m+n*n}}"],
      explain: "万能公式：<span class='mono'>sin2α = 2tanα/(1 + tan²α)</span>。代入 <span class='mono'>tanα = {{m}}/{{n}}</span>：<span class='mono'>= 2({{m}}/{{n}})/(1 + {{m*m}}/{{n*n}}) = 2mn/(m² + n²) = {{2*m*n}}/{{m*m+n*n}}</span>。分子分母同乘 <span class='mono'>n²</span> 约分是关键一步。" },

    /* ---------- T5 · te-14 正弦定理求边 ---------- */
    { id: "te-14", type: "fill", topic: "T5", kp: "tri-solve", diff: 2,
      vars: [["R", [6, 8, 10, 12]], ["t", [1, 2, 3]]],
      stem: "在 <span class='mono'>△ABC</span> 中，外接圆半径 <span class='mono'>R = {{R}}</span>，且 <span class='mono'>sinA = {{t}}/4</span>，则边 <span class='mono'>a =</span> ______",
      accept: ["{{R*t/2}}"],
      explain: "正弦定理 <span class='mono'>a = 2R·sinA = 2×{{R}}×{{t}}/4 = {{R*t/2}}</span>。<span class='mono'>2R</span> 的 2 与分母 4 约分后剩 2，别漏乘。" },

    /* ---------- T5 · te-15 三角函数图像与 y 轴交点 ---------- */
    { id: "te-15", type: "fill", topic: "T5", kp: "tri-graph", diff: 1,
      vars: [["A", [2, 4, 6, 8]], ["w", [1, 2, 3]]],
      stem: "函数 <span class='mono'>f(x) = {{A}}sin({{w}}x + π/6)</span> 的图像与 <span class='mono'>y</span> 轴交点的纵坐标为 ______",
      accept: ["{{A/2}}"],
      explain: "令 <span class='mono'>x = 0</span>：<span class='mono'>f(0) = {{A}}sin(π/6) = {{A}}×1/2 = {{A/2}}</span>。与 <span class='mono'>y</span> 轴交点只看 <span class='mono'>x = 0</span> 处的取值，<span class='mono'>ω</span> 不参与。" },

    /* ---------- T6 · te-16 等比数列通项 ---------- */
    { id: "te-16", type: "fill", topic: "T6", kp: "seq-ap-gp", diff: 1,
      vars: [["a", [1, 2, 3, 4]], ["b", [2, 3, 4]]],
      stem: "等比数列 <span class='mono'>{aₙ}</span> 中，<span class='mono'>a₁ = {{a}}</span>，公比 <span class='mono'>q = {{b}}</span>，则 <span class='mono'>a₃ =</span> ______",
      accept: ["{{a*b*b}}"],
      explain: "<span class='mono'>a₃ = a₁q² = {{a}}×{{b}}² = {{a*b*b}}</span>。第 3 项乘的是 <span class='mono'>q</span> 的 2 次方——「项数减 1」是等比通项的固定指数。" },

    /* ---------- T6 · te-17 裂项相消求和 ---------- */
    { id: "te-17", type: "fill", topic: "T6", kp: "seq-sum", diff: 3,
      vars: [["t", [1, 2, 3, 4]], ["k", [3, 4, 5]]],
      stem: "数列 <span class='mono'>aₙ = {{t}}n(n+1)</span> 的前 <span class='mono'>k = {{k}}</span> 项和为 ______",
      accept: ["{{t*k*(k+1)*(k+2)/3}}"],
      explain: "裂项：<span class='mono'>n(n+1) = [n(n+1)(n+2) − (n−1)n(n+1)]/3</span>，逐项相消得 <span class='mono'>Σn(n+1) = k(k+1)(k+2)/3</span>，乘系数 <span class='mono'>{{t}}</span> 得 <span class='mono'>S = {{t*k*(k+1)*(k+2)/3}}</span>。三个连续整数之积必为 6 的倍数，除以 3 仍是整数。" },

    /* ---------- T7 · te-18 二项式定理 ---------- */
    { id: "te-18", type: "fill", topic: "T7", kp: "count-binomial", diff: 3,
      vars: [["n", [4, 5, 6, 7, 8, 9]], ["a", [2, 3]]],
      stem: "<span class='mono'>(1 + {{a}}x)^{{n}}</span> 的展开式中 <span class='mono'>x²</span> 的系数是 ______",
      accept: ["{{n*(n-1)*a*a/2}}"],
      explain: "通项 <span class='mono'>T<sub>r+1</sub> = C(n,r)·(ax)ʳ</span>，取 <span class='mono'>r = 2</span>：系数 <span class='mono'>= C({{n}},2)·{{a}}² = {{n}}×{{n-1}}/2×{{a*a}} = {{n*(n-1)*a*a/2}}</span>。注意 <span class='mono'>a²</span> 也要乘进去——只算组合数是最常见的失分点。" },

    /* ---------- T7 · te-19 基本不等式求最值 ---------- */
    { id: "te-19", type: "fill", topic: "T7", kp: "ineq-basic", diff: 2,
      vars: [["p", [1, 2, 3, 4]], ["q", [2, 3, 4]]],
      stem: "当 <span class='mono'>x &gt; 0</span> 时，<span class='mono'>x + {{p*p*q*q}}/x</span> 的最小值为 ______",
      accept: ["{{2*p*q}}"],
      explain: "基本不等式 <span class='mono'>x + k/x ≥ 2√k</span>（<span class='mono'>x &gt; 0</span>），当且仅当 <span class='mono'>x = √k</span> 取等。本题 <span class='mono'>k = ({{p}}×{{q}})²</span>，故最小值 <span class='mono'>= 2√((pq)²) = 2pq = {{2*p*q}}</span>。「一正二定三相等」——先确认 <span class='mono'>x &gt; 0</span> 再用。" },

    /* ---------- T7 · te-20 复数的运算 ---------- */
    { id: "te-20", type: "fill", topic: "T7", kp: "complex-num", diff: 1,
      vars: [["a", [3, 4, 5, 6, 7, 8]], ["b", [1, 2]]],
      stem: "已知复数 <span class='mono'>z = {{a}} + {{b}}i</span>，则 <span class='mono'>z²</span> 的实部为 ______",
      accept: ["{{a*a-b*b}}"],
      explain: "<span class='mono'>z² = ({{a}} + {{b}}i)² = {{a*a}} + 2{{a}}{{b}}i + ({{b}}i)² = ({{a*a}} − {{b*b}}) + 2{{a}}{{b}}i</span>，实部为 <span class='mono'>{{a*a-b*b}}</span>。<span class='mono'>i² = −1</span> 使实部「减」，虚部是 <span class='mono'>2ab</span>。" }
  ]);
})();
