/* 高考数学满分宝典 · 参数化模板 · 解答题（v1.2 / B3）
   数据文件：注入 window.GK_TEMPLATES，由 paper-pool.js 统一展开。
   槽位供给：max=13 → T5/T6/T7；max=15 → T3/T4；max=17 → T2 / T1。
   评分点分值 s 之和必须等于 max；所有 {{expr}} 对每组合都必须求值为整数。 */
(function () {
  "use strict";

  window.GK_TEMPLATES = (window.GK_TEMPLATES || []).concat([
    /* ---------- max13 · T5 · ts-01 余弦定理解三角形 ---------- */
    { id: "ts-01", type: "solve", topic: "T5", kp: "tri-solve", diff: 2,
      vars: [["p", [2, 3, 4, 5]], ["q", [1, 2, 3]]],
      stem: "在 <span class='mono'>△ABC</span> 中，已知两边 <span class='mono'>a = {{p*(p+2*q)}}</span>、<span class='mono'>b = {{q*(2*p+q)}}</span>，夹角 <span class='mono'>C = 60°</span>，求第三边 <span class='mono'>c</span>。",
      max: 13,
      points: [
        { t: "由余弦定理列式：c² = a² + b² − 2ab·cos60° = a² + b² − ab。", s: 4 },
        { t: "代入 a = {{p*(p+2*q)}}、b = {{q*(2*p+q)}} 展开合并同类项，得 a² + b² − ab = (p² + pq + q²)²。", s: 5 },
        { t: "开方取正值：c = p² + pq + q² = {{p*p+p*q+q*q}}。", s: 4 }
      ],
      ref: "余弦定理：c² = a² + b² − 2ab·cosC。C = 60° 时 cosC = 1/2，故 c² = a² + b² − ab。代入 a = {{p*(p+2*q)}}、b = {{q*(2*p+q)}} 展开：a² + b² − ab = (p² + pq + q²)²（交叉项恰好抵消），所以 c = p² + pq + q² = {{p*p+p*q+q*q}}。" },

    /* ---------- max13 · T5 · ts-02 万能公式 ---------- */
    { id: "ts-02", type: "solve", topic: "T5", kp: "tri-identity", diff: 1,
      vars: [["m", [1, 2, 3, 4]], ["n", [2, 3, 4]]],
      stem: "已知 <span class='mono'>tanα = {{m}}/{{n}}</span>，求 <span class='mono'>sin2α</span> 与 <span class='mono'>cos2α</span> 的值。",
      max: 13,
      points: [
        { t: "万能公式：sin2α = 2tanα/(1 + tan²α)，代入通分得 sin2α = 2mn/(m² + n²) = {{2*m*n}}/{{m*m+n*n}}。", s: 6 },
        { t: "同理 cos2α = (1 − tan²α)/(1 + tan²α)，代入通分得 cos2α = (n² − m²)/(m² + n²) = {{n*n-m*m}}/{{m*m+n*n}}。", s: 7 }
      ],
      ref: "由 tanα = {{m}}/{{n}}，万能公式 sin2α = 2tanα/(1+tan²α) = 2({{m}}/{{n}})/(1 + {{m*m}}/{{n*n}})，分子分母同乘 n² 得 2mn/(m²+n²) = {{2*m*n}}/{{m*m+n*n}}。cos2α = (1−tan²α)/(1+tan²α)，同乘 n² 得 (n²−m²)/(m²+n²) = {{n*n-m*m}}/{{m*m+n*n}}。本题 m 可能大于 n，cos2α 为负属正常结果。" },

    /* ---------- max13 · T6 · ts-03 裂项相消求和 ---------- */
    { id: "ts-03", type: "solve", topic: "T6", kp: "seq-sum", diff: 2,
      vars: [["t", [1, 2, 3, 4]], ["k", [3, 4, 5]]],
      stem: "数列 <span class='mono'>aₙ = {{t}}n(n+1)</span>，求其前 <span class='mono'>k = {{k}}</span> 项和 <span class='mono'>Sₖ</span>。",
      max: 13,
      points: [
        { t: "裂项：n(n+1) = [n(n+1)(n+2) − (n−1)n(n+1)]/3，即每项写成两个三连乘积之差的 1/3。", s: 4 },
        { t: "逐项相消：Σn(n+1) = [k(k+1)(k+2) − 0]/3 = k(k+1)(k+2)/3。", s: 4 },
        { t: "乘回系数 t：Sₖ = t·k(k+1)(k+2)/3 = {{t*k*(k+1)*(k+2)/3}}。", s: 5 }
      ],
      ref: "裂项相消：n(n+1) = [n(n+1)(n+2) − (n−1)n(n+1)]/3。求和时中间项全部抵消，只剩末项与首项（首项为 0），故 Σn(n+1) = k(k+1)(k+2)/3。乘以系数 t 得 Sₖ = {{t*k*(k+1)*(k+2)/3}}。三个连续整数之积必被 6 整除，除以 3 后仍为整数。" },

    /* ---------- max13 · T6 · ts-04 递推与通项构造 ---------- */
    { id: "ts-04", type: "solve", topic: "T6", kp: "seq-recurrence", diff: 3,
      vars: [["n", [3, 4, 5, 6]], ["t", [2, 3, 4]]],
      stem: "数列 <span class='mono'>{aₙ}</span> 满足 <span class='mono'>a₁ = {{t*t}}</span>，且 <span class='mono'>aₙ − aₙ₋₁ = {{2*t-1}} + 2(n−1)</span>（<span class='mono'>n ≥ 2</span>），求 <span class='mono'>a_{{n}}</span>。",
      max: 13,
      points: [
        { t: "写出增量：n = 2, 3, … 时增量依次为 {{2*t+1}}、{{2*t+3}}、…，是公差为 2 的等差增量，原数列呈完全平方结构。", s: 4 },
        { t: "构造 aₙ = (t + n − 1)²：n = 1 时 (t)² = {{t*t}} = a₁；相邻差 (t+n−1)² − (t+n−2)² = 2(t+n−1) − 1，恰等于递推式。", s: 5 },
        { t: "代入 n = {{n}}：aₙ = ({{t}} + {{n}} − 1)² = {{(n+t-1)*(n+t-1)}}。", s: 4 }
      ],
      ref: "增量 aₙ − aₙ₋₁ = {{2*t-1}} + 2(n−1) 随 n 依次取 {{2*t+1}}、{{2*t+3}}、…，是公差 2 的等差数列，联想完全平方数列。验证 aₙ = (t+n−1)²：n = 1 时 (t)² = {{t*t}} = a₁；相邻差 (t+n−1)² − (t+n−2)² = 2(t+n−1) − 1 = {{2*t-1}} + 2(n−1) 与递推一致。故 a_{{n}} = {{(n+t-1)*(n+t-1)}}。" },

    /* ---------- max13 · T7 · ts-05 基本不等式求最值 ---------- */
    { id: "ts-05", type: "solve", topic: "T7", kp: "ineq-basic", diff: 2,
      vars: [["p", [1, 2, 3, 4]], ["q", [2, 3, 4]]],
      stem: "当 <span class='mono'>x &gt; 0</span> 时，求函数 <span class='mono'>f(x) = x + {{p*p*q*q}}/x</span> 的最小值。",
      max: 13,
      points: [
        { t: "x > 0 时由基本不等式：x + k/x ≥ 2√k（k = (p·q)² 为正常数），当且仅当 x = √k 时取等。", s: 4 },
        { t: "取等条件：x = √(({{p}}·{{q}})²) = {{p*q}} > 0，符合 x > 0 的前提。", s: 4 },
        { t: "最小值 = 2√((pq)²) = 2pq = {{2*p*q}}。", s: 5 }
      ],
      ref: "一正二定三相等：x > 0，x 与 k/x 之积为常数 k = {{p*p*q*q}}，故 x + k/x ≥ 2√k，当且仅当 x = √k = {{p*q}} 时取等。最小值 2√k = 2·({{p}}×{{q}}) = {{2*p*q}}。" },

    /* ---------- max13 · T7 · ts-06 二项式定理 ---------- */
    { id: "ts-06", type: "solve", topic: "T7", kp: "count-binomial", diff: 3,
      vars: [["n", [4, 5, 6, 7, 8, 9]], ["a", [2, 3]]],
      stem: "已知 <span class='mono'>(1 + {{a}}x)^{{n}}</span>，求展开式中 <span class='mono'>x²</span> 与 <span class='mono'>x³</span> 的系数。",
      max: 13,
      points: [
        { t: "写出通项：T(r+1) = C(n, r)·(ax)^r，系数为 C(n, r)·a^r。", s: 4 },
        { t: "取 r = 2：x² 系数 = C({{n}}, 2)·{{a}}² = {{n}}×{{n-1}}/2×{{a*a}} = {{n*(n-1)*a*a/2}}。", s: 5 },
        { t: "取 r = 3：x³ 系数 = C({{n}}, 3)·{{a}}³ = {{n}}×{{n-1}}×{{n-2}}/6×{{a*a*a}} = {{n*(n-1)*(n-2)*a*a*a/6}}。", s: 4 }
      ],
      ref: "通项 T(r+1) = C(n,r)·(ax)^r，x^r 的系数为 C(n,r)·a^r。r = 2 时系数 = C({{n}},2)·{{a}}² = {{n*(n-1)*a*a/2}}；r = 3 时系数 = C({{n}},3)·{{a}}³ = {{n*(n-1)*(n-2)*a*a*a/6}}。易错点是漏乘 a 的幂次。" },

    /* ---------- max15 · T3 · ts-07 中位线与线面平行 ---------- */
    { id: "ts-07", type: "solve", topic: "T3", kp: "geo3-parallel", diff: 1,
      vars: [["n", [3, 4, 5, 6]], ["t", [1, 2, 3]]],
      stem: "三棱锥 <span class='mono'>P-ABC</span> 中，<span class='mono'>D、E</span> 分别是 <span class='mono'>PA、PB</span> 的中点，且 <span class='mono'>AB = {{2*n*t}}</span>。（1）求证 <span class='mono'>DE ∥ AB</span>；（2）求 <span class='mono'>DE</span> 的长；（3）求证 <span class='mono'>DE ∥ 平面 ABC</span>。",
      max: 15,
      points: [
        { t: "在 △PAB 中，D、E 分别为 PA、PB 中点，由中位线定理得 DE ∥ AB 且 DE = AB/2。", s: 5 },
        { t: "DE = AB/2 = {{2*n*t}}/2 = {{n*t}}。", s: 5 },
        { t: "DE ∥ AB，AB ⊂ 平面 ABC，DE ⊄ 平面 ABC，由线面平行的判定定理得 DE ∥ 平面 ABC。", s: 5 }
      ],
      ref: "（1）△PAB 中 D、E 为中点，中位线 DE ∥ AB。（2）DE = AB/2 = {{n*t}}。（3）DE ∥ AB，AB 在平面 ABC 内而 DE 不在平面 ABC 内，故 DE ∥ 平面 ABC。三步分别用到中位线定理、中位线公式、线面平行判定定理。" },

    /* ---------- max15 · T3 · ts-08 线面角 ---------- */
    { id: "ts-08", type: "solve", topic: "T3", kp: "geo3-angle", diff: 2,
      vars: [["m", [3, 4, 5]], ["n", [1, 2]], ["t", [1, 2]]],
      stem: "如图，<span class='mono'>PA ⊥ 平面 ABC</span>，<span class='mono'>PA = {{t*(m*m-n*n)}}</span>，<span class='mono'>AC = {{2*m*n*t}}</span>，求直线 <span class='mono'>PC</span> 与平面 <span class='mono'>ABC</span> 所成角的正弦。",
      max: 15,
      points: [
        { t: "PA ⊥ 平面 ABC，AC 为 PC 在平面内的射影，故 PC 与平面所成角即 ∠PCA。", s: 4 },
        { t: "由勾股定理 PC = √(PA² + AC²)，利用 (m²−n²)² + (2mn)² = (m²+n²)² 得 PC = {{t*(m*m+n*n)}}。", s: 6 },
        { t: "sin∠PCA = PA/PC = {{t*(m*m-n*n)}}/{{t*(m*m+n*n)}} = {{m*m-n*n}}/{{m*m+n*n}}。", s: 5 }
      ],
      ref: "PA ⊥ 平面 ABC，PC 在平面内的射影是 AC，线面角为 ∠PCA。PC = √(PA²+AC²)：由恒等式 (m²−n²)² + (2mn)² = (m²+n²)²，PA = t(m²−n²)、AC = 2mnt，故 PC = t(m²+n²) = {{t*(m*m+n*n)}}。sin∠PCA = PA/PC = (m²−n²)/(m²+n²) = {{m*m-n*n}}/{{m*m+n*n}}。" },

    /* ---------- max15 · T3 · ts-09 长方体的度量 ---------- */
    { id: "ts-09", type: "solve", topic: "T3", kp: "geo3-measure", diff: 1,
      vars: [["a", [2, 3, 4]], ["b", [2, 3]], ["c", [2, 3]]],
      stem: "长方体的长、宽、高分别为 <span class='mono'>{{a}}、{{b}}、{{c}}</span>，求：（1）表面积；（2）体积；（3）体对角线长的平方。",
      max: 15,
      points: [
        { t: "三组相对面各两个：S = 2(ab + bc + ca) = 2({{a*b}} + {{b*c}} + {{a*c}}) = {{2*(a*b+b*c+a*c)}}。", s: 5 },
        { t: "V = abc = {{a}}×{{b}}×{{c}} = {{a*b*c}}。", s: 4 },
        { t: "三次勾股：l² = a² + b² + c² = {{a*a}} + {{b*b}} + {{c*c}} = {{a*a+b*b+c*c}}。", s: 6 }
      ],
      ref: "（1）表面积 S = 2(ab+bc+ca) = {{2*(a*b+b*c+a*c)}}。（2）体积 V = abc = {{a*b*c}}。（3）体对角线 l = √(a²+b²+c²)，故 l² = {{a*a+b*b+c*c}}。体对角线公式是「逐棱平方和」，不是棱长和。" },

    /* ---------- max15 · T3 · ts-10 空间向量运算 ---------- */
    { id: "ts-10", type: "solve", topic: "T3", kp: "geo3-vec", diff: 1,
      vars: [["a", [2, 3, 4]], ["b", [1, 2]], ["c", [3, 4]]],
      stem: "已知空间向量 <span class='mono'>u = ({{a}}, −{{b}}, 1)</span>，<span class='mono'>v = (1, 1, {{c}})</span>，求：（1）<span class='mono'>u · v</span>；（2）<span class='mono'>|u|²</span>；（3）<span class='mono'>|v|²</span>。",
      max: 15,
      points: [
        { t: "坐标对应相乘再相加：u·v = {{a}}×1 + (−{{b}})×1 + 1×{{c}} = {{a}} − {{b}} + {{c}} = {{a-b+c}}。", s: 6 },
        { t: "|u|² = {{a}}² + (−{{b}})² + 1² = {{a*a+b*b+1}}。", s: 5 },
        { t: "|v|² = 1² + 1² + {{c}}² = {{c*c+2}}。", s: 4 }
      ],
      ref: "（1）u·v = {{a}}×1 + (−{{b}})×1 + 1×{{c}} = {{a-b+c}}，第二项的负号由 −b 带入。（2）|u|² = a² + b² + 1 = {{a*a+b*b+1}}。（3）|v|² = 1 + 1 + c² = {{c*c+2}}。注意问的是模的平方，不必开方。" },

    /* ---------- max15 · T3 · ts-11 中点与体积比 ---------- */
    { id: "ts-11", type: "solve", topic: "T3", kp: "geo3-parallel", diff: 2,
      vars: [["n", [2, 3, 4, 6]], ["t", [3, 4, 5]]],
      stem: "三棱锥 <span class='mono'>A-BCD</span> 中，<span class='mono'>E、F、G</span> 分别是 <span class='mono'>AB、AC、AD</span> 的中点，且 <span class='mono'>V(A-BCD) = {{8*n*t}}</span>。求：（1）平面 <span class='mono'>EFG</span> 与平面 <span class='mono'>BCD</span> 的关系；（2）<span class='mono'>V(A-EFG)</span>。",
      max: 15,
      points: [
        { t: "E、F 为 AB、AC 中点 ⇒ EF ∥ BC；F、G 为 AC、AD 中点 ⇒ FG ∥ CD。EF、FG 是平面 EFG 内的相交直线，故平面 EFG ∥ 平面 BCD。", s: 6 },
        { t: "从 A 出发的三条棱各取中点，AE/AB = AF/AC = AG/AD = 1/2，相似比 1/2，体积比为 (1/2)³ = 1/8。", s: 4 },
        { t: "V(A-EFG) = {{8*n*t}}/8 = {{n*t}}。", s: 5 }
      ],
      ref: "（1）EF ∥ BC、FG ∥ CD，两组相交直线分别平行 ⇒ 平面 EFG ∥ 平面 BCD。（2）三棱锥 A-EFG 与 A-BCD 从公共顶点 A 出发，对应棱之比均为 1/2，体积比 = (1/2)³ = 1/8，故 V(A-EFG) = {{8*n*t}}/8 = {{n*t}}。体积比是相似比的立方，不是边比——1/2 是最常见的误答。" },

    /* ---------- max15 · T3 · ts-12 三垂线与二面角 ---------- */
    { id: "ts-12", type: "solve", topic: "T3", kp: "geo3-angle", diff: 3,
      vars: [["m", [3, 4, 5]], ["n", [1, 2]], ["t", [1, 2]]],
      stem: "如图，<span class='mono'>PA ⊥ 平面 ABC</span>，<span class='mono'>AH ⊥ BC</span> 于 <span class='mono'>H</span>，<span class='mono'>PA = {{t*(m*m-n*n)}}</span>，<span class='mono'>AH = {{2*m*n*t}}</span>。求：（1）二面角 <span class='mono'>P-BC-A</span> 的平面角；（2）<span class='mono'>PH</span> 的长；（3）<span class='mono'>cos∠PHA</span>。",
      max: 15,
      points: [
        { t: "PA ⊥ 平面，AH ⊥ BC，由三垂线定理 PH ⊥ BC；又 AH ⊥ BC，故 ∠PHA 即二面角 P-BC-A 的平面角。", s: 5 },
        { t: "PH = √(PA² + AH²)，由 (m²−n²)² + (2mn)² = (m²+n²)² 得 PH = {{t*(m*m+n*n)}}。", s: 5 },
        { t: "cos∠PHA = AH/PH = {{2*m*n*t}}/{{t*(m*m+n*n)}} = {{2*m*n}}/{{m*m+n*n}}。", s: 5 }
      ],
      ref: "（1）三垂线定理：PA ⊥ 平面，AH ⊥ BC，则斜线 PH ⊥ BC；AH、PH 都垂直于 BC 且相交于 H，∠PHA 是二面角 P-BC-A 的平面角。（2）PH = √(PA²+AH²) = t(m²+n²) = {{t*(m*m+n*n)}}（勾股数恒等式）。（3）cos∠PHA = AH/PH = {{2*m*n}}/{{m*m+n*n}}。" },

    /* ---------- max15 · T4 · ts-13 古典概型（至少一次的补集） ---------- */
    { id: "ts-13", type: "solve", topic: "T4", kp: "prob-classical", diff: 1,
      vars: [["n", [5, 6, 7, 8]], ["m", [2, 3, 4]]],
      stem: "袋中有 <span class='mono'>{{n}}</span> 个球，其中 <span class='mono'>{{m}}</span> 个红球，其余为白球。不放回任取 2 个球，求「至少取到 1 个红球」的取法数及概率。",
      max: 15,
      points: [
        { t: "总取法：C(n, 2) = n(n−1)/2 = {{n*(n-1)/2}}。", s: 4 },
        { t: "全白取法：C(n−m, 2) = (n−m)(n−m−1)/2 = {{(n-m)*(n-m-1)/2}}。", s: 4 },
        { t: "至少 1 红取法 = 总取法 − 全白取法 = {{n*(n-1)/2}} − {{(n-m)*(n-m-1)/2}} = m(2n − m − 1)/2 = {{m*(2*n-m-1)/2}}。", s: 4 },
        { t: "概率 = {{m*(2*n-m-1)/2}} ÷ {{n*(n-1)/2}} = {{m*(2*n-m-1)}}/{{n*(n-1)}}。", s: 3 }
      ],
      ref: "正难则反：至少 1 红 = 总取法 − 全白取法。总取法 C({{n}},2) = {{n*(n-1)/2}}，全白取法 C({{n-m}},2) = {{(n-m)*(n-m-1)/2}}，相减得 m(2n−m−1)/2 = {{m*(2*n-m-1)/2}}。概率 = {{m*(2*n-m-1)}}/{{n*(n-1)}}。补集法比「恰 1 红 + 恰 2 红」的分类讨论少算一半。" },

    /* ---------- max15 · T4 · ts-14 分布列的期望与方差 ---------- */
    { id: "ts-14", type: "solve", topic: "T4", kp: "dist-list", diff: 2,
      vars: [["a", [6, 10, 14, 18]], ["b", [2, 6, 10]]],
      stem: "随机变量 <span class='mono'>X</span> 的分布列为 <span class='mono'>P(X = {{a}}) = 1/4，P(X = {{b}}) = 1/4，P(X = 0) = 1/2</span>，求 <span class='mono'>E(X)</span> 与 <span class='mono'>D(X)</span>。",
      max: 15,
      points: [
        { t: "E(X) = a×1/4 + b×1/4 + 0×1/2 = (a + b)/4 = {{(a+b)/4}}。", s: 5 },
        { t: "E(X²) = a²×1/4 + b²×1/4 + 0 = (a² + b²)/4 = {{(a*a+b*b)/4}}。", s: 5 },
        { t: "D(X) = E(X²) − [E(X)]² = (a²+b²)/4 − (a+b)²/16 = (3a² − 2ab + 3b²)/16 = {{(3*a*a-2*a*b+3*b*b)/16}}。", s: 5 }
      ],
      ref: "E(X) = {{a}}×1/4 + {{b}}×1/4 + 0 = {{(a+b)/4}}。E(X²) = {{a}}²×1/4 + {{b}}²×1/4 = {{(a*a+b*b)/4}}。D(X) = E(X²) − [E(X)]² = (a²+b²)/4 − (a+b)²/16 = [4(a²+b²) − (a+b)²]/16 = (3a² − 2ab + 3b²)/16 = {{(3*a*a-2*a*b+3*b*b)/16}}。X = 0 的概率最大但不贡献期望，方差公式先算 E(X²) 再减平方。" },

    /* ---------- max15 · T4 · ts-15 超几何分布的期望 ---------- */
    { id: "ts-15", type: "solve", topic: "T4", kp: "dist-model", diff: 2,
      vars: [["p", [2, 3, 4]], ["q", [2, 3]], ["r", [3, 4]]],
      stem: "一批产品共 <span class='mono'>{{p*r}}</span> 件，其中次品 <span class='mono'>{{p*q}}</span> 件。不放回任取 <span class='mono'>{{r}}</span> 件，记次品件数为 <span class='mono'>X</span>。求：（1）任取 1 件是次品的概率；（2）<span class='mono'>X</span> 服从的分布类型；（3）<span class='mono'>E(X)</span>。",
      max: 15,
      points: [
        { t: "次品率 = 次品数/总数 = pq/pr = {{q}}/{{p}}（约去 p、r 中的 p）。", s: 4 },
        { t: "不放回抽取、只计次品件数，X 服从超几何分布（总体 {{p*r}} 件、次品 {{p*q}} 件、抽取 {{r}} 件）。", s: 5 },
        { t: "超几何期望 E(X) = 抽取件数 × 次品率 = {{r}}×{{p*q}}/{{p*r}} = {{q}}。", s: 6 }
      ],
      ref: "（1）次品率 = {{p*q}}/{{p*r}} = {{q}}/{{p}}。（2）不放回抽取的次品件数服从超几何分布。（3）E(X) = nM/N = {{r}}×{{p*q}}/{{p*r}}，约去 p 与 r 得 {{q}}。超几何与二项分布的期望公式同形——都是「抽取件数 × 次品率」，区别只在有放回与否。" },

    /* ---------- max15 · T4 · ts-16 独立性检验 K² ---------- */
    { id: "ts-16", type: "solve", topic: "T4", kp: "stat-case", diff: 2,
      vars: [["b", [1, 2, 3, 4]], ["t", [1, 2, 4]]],
      stem: "为研究某因素是否影响产品合格率，采集数据得 <span class='mono'>2×2</span> 列联表：甲组合格 <span class='mono'>{{3*b*t}}</span> 件、不合格 <span class='mono'>{{b*t}}</span> 件；乙组合格 <span class='mono'>{{b*t}}</span> 件、不合格 <span class='mono'>{{3*b*t}}</span> 件。求：（1）样本容量 <span class='mono'>n</span>；（2）<span class='mono'>K²</span> 的观测值。",
      max: 15,
      points: [
        { t: "n = 四格之和 = {{3*b*t}} + {{b*t}} + {{b*t}} + {{3*b*t}} = {{8*b*t}}。", s: 5 },
        { t: "ad − bc = {{3*b*t}}×{{3*b*t}} − {{b*t}}×{{b*t}} = {{8*b*t*b*t}}；四个边缘和均为 {{4*b*t}}。", s: 5 },
        { t: "K² = n(ad−bc)²/[(a+b)(c+d)(a+c)(b+d)] = {{8*b*t}}×({{8*b*t*b*t}})²/({{4*b*t}})⁴ = {{2*b*t}}。", s: 5 }
      ],
      ref: "（1）n = 3bt + bt + bt + 3bt = {{8*b*t}}。（2）ad − bc = 9b²t² − b²t² = {{8*b*t*b*t}}，四个边缘和都是 4bt = {{4*b*t}}，分母 = (4bt)⁴ = 256b⁴t⁴。K² = 8bt × 64b⁴t⁴ / 256b⁴t⁴ = {{2*b*t}}。列联表题先算对角线差，再核对四个边缘和。" },

    /* ---------- max15 · T4 · ts-17 独立事件与条件概率 ---------- */
    { id: "ts-17", type: "solve", topic: "T4", kp: "prob-classical", diff: 3,
      vars: [["n", [5, 10, 20]], ["k", [1, 2]], ["m", [3, 4]]],
      stem: "甲射击命中率为 <span class='mono'>{{k}}/{{n}}</span>，乙射击命中率为 <span class='mono'>{{m}}/{{n}}</span>，两人射击相互独立。求：（1）两人都命中的概率；（2）至少一人命中的概率；（3）已知至少一人命中，求两人都命中的概率。",
      max: 15,
      points: [
        { t: "独立事件交概率 = 概率之积：P(AB) = ({{k}}/{{n}})×({{m}}/{{n}}) = {{k*m}}/{{n*n}}。", s: 4 },
        { t: "补集法：P(A∪B) = 1 − P(Ā)P(B̄) = 1 − {{(n-k)*(n-m)}}/{{n*n}} = {{k*n+m*n-k*m}}/{{n*n}}。", s: 5 },
        { t: "条件概率 P(AB | A∪B) = P(AB)/P(A∪B) = {{k*m}}/{{k*n+m*n-k*m}}（分母 n² 约去）。", s: 6 }
      ],
      ref: "（1）独立性：P(AB) = P(A)P(B) = {{k*m}}/{{n*n}}。（2）P(A∪B) = 1 − P(Ā)P(B̄) = 1 − {{(n-k)*(n-m)}}/{{n*n}} = {{k*n+m*n-k*m}}/{{n*n}}（展开 n² − (n−k)(n−m) = kn + mn − km）。（3）P(AB | A∪B) = P(AB)/P(A∪B) = {{k*m}}/{{k*n+m*n-k*m}}。两事件不互斥，直接把概率相加会把「都命中」算两次。" },

    /* ---------- max17 · T2 · ts-18 椭圆的基本量 ---------- */
    { id: "ts-18", type: "solve", topic: "T2", kp: "ana-conic-def", diff: 1,
      vars: [["a", [4, 5, 6, 7]], ["b", [1, 2, 3]]],
      stem: "椭圆 <span class='mono'>x²/{{a*a}} + y²/{{b*b}} = 1</span>（<span class='mono'>a &gt; b &gt; 0</span>），半焦距为 <span class='mono'>c</span>。求：（1）<span class='mono'>c²</span>；（2）离心率的平方 <span class='mono'>e²</span>；（3）通径的长。",
      max: 17,
      points: [
        { t: "椭圆中 a 最大：c² = a² − b² = {{a*a}} − {{b*b}} = {{a*a-b*b}}。", s: 5 },
        { t: "e = c/a，故 e² = c²/a² = {{a*a-b*b}}/{{a*a}}。", s: 6 },
        { t: "通径（过焦点且垂直于长轴的弦）长 = 2b²/a = {{2*b*b}}/{{a}}。", s: 6 }
      ],
      ref: "（1）椭圆 c² = a² − b² = {{a*a-b*b}}（双曲线才是加号）。（2）e² = c²/a² = {{a*a-b*b}}/{{a*a}}，注意问的是平方，不必开方。（3）通径长 = 2b²/a = {{2*b*b}}/{{a}}。三个量都用 a、b 表示，避免开方。" },

    /* ---------- max17 · T2 · ts-19 双曲线的基本量 ---------- */
    { id: "ts-19", type: "solve", topic: "T2", kp: "ana-conic-prop", diff: 2,
      vars: [["a", [1, 2, 3]], ["b", [2, 3, 4, 5]]],
      stem: "双曲线 <span class='mono'>x²/{{a*a}} − y²/{{b*b}} = 1</span>（<span class='mono'>a, b &gt; 0</span>）。求：（1）半焦距的平方 <span class='mono'>c²</span>；（2）离心率的平方 <span class='mono'>e²</span>；（3）渐近线方程。",
      max: 17,
      points: [
        { t: "双曲线中 c 最大：c² = a² + b² = {{a*a}} + {{b*b}} = {{a*a+b*b}}。", s: 5 },
        { t: "e = c/a，故 e² = c²/a² = {{a*a+b*b}}/{{a*a}}（本组参数下 e² > 1，符合双曲线特征）。", s: 6 },
        { t: "渐近线：把右端 0 写成 x²/a² − y²/b² = 0 分解，得 y = ±(b/a)x，即 y = ±{{b}}/{{a}}x。", s: 6 }
      ],
      ref: "（1）双曲线 c² = a² + b² = {{a*a+b*b}}（椭圆是减号，对比记忆）。（2）e² = c²/a² = {{a*a+b*b}}/{{a*a}}。（3）渐近线 y = ±(b/a)x = ±{{b}}/{{a}}x——「跟着 x² 项分母走」：x 下除以 a、y 下除以 b，斜率是 ±b/a 而非 ±a/b。" },

    /* ---------- max17 · T2 · ts-20 抛物线焦点弦 ---------- */
    { id: "ts-20", type: "solve", topic: "T2", kp: "ana-chord", diff: 3,
      vars: [["p", [1, 2, 3, 4]], ["u", [1, 2, 3]]],
      stem: "抛物线 <span class='mono'>y² = {{4*p}}x</span> 的焦点弦 <span class='mono'>AB</span> 过焦点，<span class='mono'>A</span> 的横坐标 <span class='mono'>x₁ = {{u}}</span>，<span class='mono'>B</span> 的横坐标为 <span class='mono'>x₂</span>。求：（1）<span class='mono'>x₁x₂</span>；（2）<span class='mono'>x₂</span>；（3）<span class='mono'>|AB|</span>。",
      max: 17,
      points: [
        { t: "过焦点的弦两端点横坐标之积为定值：x₁x₂ = p² = {{p*p}}。", s: 5 },
        { t: "x₂ = p²/x₁ = {{p*p}}/{{u}}。", s: 4 },
        { t: "焦点弦长 |AB| = x₁ + x₂ + p（抛物线定义：到焦点距离 = 到准线距离）= {{u}} + {{p*p}}/{{u}} + {{p}} = (u² + p² + pu)/u = {{u*u+p*p+p*u}}/{{u}}。", s: 8 }
      ],
      ref: "（1）抛物线焦点弦性质：x₁x₂ = p² = {{p*p}}。（2）x₂ = {{p*p}}/{{u}}。（3）由定义 |AF| = x₁ + p、|BF| = x₂ + p，故 |AB| = x₁ + x₂ + p = {{u}} + {{p*p}}/{{u}} + {{p}}，通分得 (u² + p² + pu)/u = {{u*u+p*p+p*u}}/{{u}}。最短焦点弦是通径，长 4p。" },

    /* ---------- max17 · T2 · ts-21 直线截圆的弦长 ---------- */
    { id: "ts-21", type: "solve", topic: "T2", kp: "ana-line-circle", diff: 2,
      vars: [["m", [3, 4, 5]], ["n", [1, 2]], ["t", [1, 2, 3]]],
      stem: "圆的半径 <span class='mono'>r = {{t*(m*m+n*n)}}</span>，圆心到直线的距离 <span class='mono'>d = {{t*(m*m-n*n)}}</span>。求：（1）<span class='mono'>r² − d²</span>；（2）半弦长；（3）弦长。",
      max: 17,
      points: [
        { t: "平方差：r² − d² = t²[(m²+n²)² − (m²−n²)²] = t²·(2m²)·(2n²) = 4m²n²t² = {{4*m*m*n*n*t*t}}。", s: 6 },
        { t: "半弦长 = √(r² − d²) = {{2*m*n*t}}（垂径定理 + 勾股）。", s: 5 },
        { t: "弦长 = 2 × 半弦长 = {{4*m*n*t}}。", s: 6 }
      ],
      ref: "（1）r² − d² = [t(m²+n²)]² − [t(m²−n²)]²，平方差分解：[(m²+n²)+(m²−n²)][(m²+n²)−(m²−n²)] = 2m²·2n² = 4m²n²，故 r² − d² = 4m²n²t² = {{4*m*m*n*n*t*t}}。（2）半弦长 = √(r²−d²) = 2mnt = {{2*m*n*t}}。（3）弦长 = {{4*m*n*t}}。垂径定理：半径、弦心距、半弦长构成直角三角形。" },

    /* ---------- max17 · T2 · ts-22 椭圆的定义与焦点距离 ---------- */
    { id: "ts-22", type: "solve", topic: "T2", kp: "ana-conic-def", diff: 3,
      vars: [["a", [5, 6, 7, 8]], ["b", [3, 4]], ["d", [2, 3, 4]]],
      stem: "椭圆 <span class='mono'>x²/{{a*a}} + y²/{{b*b}} = 1</span>（<span class='mono'>a &gt; b &gt; 0</span>），<span class='mono'>F₁、F₂</span> 为焦点，<span class='mono'>P</span> 为椭圆上一点且 <span class='mono'>|PF₁| = {{d}}</span>。求：（1）<span class='mono'>|PF₁| + |PF₂|</span>；（2）<span class='mono'>|PF₂|</span>；（3）<span class='mono'>c²</span>。",
      max: 17,
      points: [
        { t: "椭圆定义：椭圆上任意一点到两焦点距离之和 = 2a = {{2*a}}。", s: 5 },
        { t: "|PF₂| = 2a − |PF₁| = {{2*a}} − {{d}} = {{2*a-d}}。", s: 6 },
        { t: "c² = a² − b² = {{a*a}} − {{b*b}} = {{a*a-b*b}}。", s: 6 }
      ],
      ref: "（1）椭圆定义：|PF₁| + |PF₂| = 2a = {{2*a}}，与 P 的位置无关。（2）|PF₂| = 2a − d = {{2*a-d}}，本组参数下 d 在 [a−c, a+c] 内，点 P 存在。（3）c² = a² − b² = {{a*a-b*b}}。定义法是焦点距离问题的第一入手点，不要试图求 P 的坐标。" },

    /* ---------- max17 · T2 · ts-23 抛物线的定义 ---------- */
    { id: "ts-23", type: "solve", topic: "T2", kp: "ana-conic-def", diff: 1,
      vars: [["p", [1, 2, 3, 4]], ["x0", [2, 3, 5]]],
      stem: "抛物线 <span class='mono'>y² = {{4*p}}x</span> 上一点 <span class='mono'>M</span> 的横坐标为 <span class='mono'>x₀ = {{x0}}</span>。求：（1）焦点坐标与准线方程；（2）<span class='mono'>|MF|</span>；（3）<span class='mono'>M</span> 的纵坐标的平方。",
      max: 17,
      points: [
        { t: "y² = 2·(2p)·x 型：焦点 F({{p}}, 0)，准线方程 x = −{{p}}。", s: 6 },
        { t: "由抛物线定义，|MF| = M 到准线的距离 = x₀ + p = {{x0}} + {{p}} = {{x0+p}}。", s: 6 },
        { t: "M 在抛物线上：y₀² = 4p·x₀ = {{4*p*x0}}。", s: 5 }
      ],
      ref: "（1）y² = 4px 的焦点 F(p, 0) = ({{p}}, 0)，准线 x = −{{p}}。（2）定义法：|MF| = x₀ + p = {{x0+p}}，比先求 M 的纵坐标再用距离公式快得多。（3）y₀² = 4p·x₀ = {{4*p*x0}}，代入抛物线方程即可，不必开方。" },

    /* ---------- max17 · T1 · ts-24 三次函数的极值 ---------- */
    { id: "ts-24", type: "solve", topic: "T1", kp: "deriv-extreme", diff: 2,
      vars: [["s", [1, 2, 3, 4]], ["b", [1, 2, 3]]],
      stem: "设 <span class='mono'>f(x) = x³ − 3{{s*s}}x + {{b}}</span>，求：（1）<span class='mono'>f′(x)</span>；（2）极大值；（3）极小值。",
      max: 17,
      points: [
        { t: "f′(x) = 3x² − 3s² = 3x² − {{3*s*s}}，令 f′(x) = 0 得 x = ±{{s}}。", s: 4 },
        { t: "f″(x) = 6x，在 x = −{{s}} 处 f″ < 0，故 x = −{{s}} 为极大值点，极大值 f(−s) = −{{s*s*s}} + 3{{s*s*s}} + {{b}} = {{2*s*s*s+b}}。", s: 7 },
        { t: "在 x = {{s}} 处 f″ > 0，极小值 f(s) = {{s*s*s}} − 3{{s*s*s}} + {{b}} = {{b-2*s*s*s}}。", s: 6 }
      ],
      ref: "f′(x) = 3x² − 3s²，零点 x = ±s = ±{{s}}。f″(x) = 6x：x = −s 处 f″ < 0 为极大值点，极大值 f(−s) = 2s³ + b = {{2*s*s*s+b}}；x = s 处 f″ > 0 为极小值点，极小值 f(s) = b − 2s³ = {{b-2*s*s*s}}（可为负）。先判单调性再代值，别把两个极值写反。" },

    /* ---------- max17 · T1 · ts-25 导数与切线方程 ---------- */
    { id: "ts-25", type: "solve", topic: "T1", kp: "deriv-tangent", diff: 1,
      vars: [["a", [1, 2, 3, 4]], ["t", [1, 2, 3]]],
      stem: "设 <span class='mono'>f(x) = x³ − {{a}}x + 5</span>，求曲线 <span class='mono'>y = f(x)</span> 在 <span class='mono'>x = {{t}}</span> 处的切线方程。",
      max: 17,
      points: [
        { t: "f′(x) = 3x² − {{a}}。", s: 4 },
        { t: "切线斜率 k = f′({{t}}) = 3×{{t*t}} − {{a}} = {{3*t*t-a}}。", s: 6 },
        { t: "f({{t}}) = {{t*t*t}} − {{a}}×{{t}} + 5 = {{t*t*t-a*t+5}}，由点斜式 y − f(t) = k(x − t)，化简得 y = {{3*t*t-a}}x + {{5-2*t*t*t}}。", s: 7 }
      ],
      ref: "f′(x) = 3x² − {{a}}，斜率 k = f′({{t}}) = {{3*t*t-a}}。切点 ({t}, f(t))，f({{t}}) = {{t*t*t-a*t+5}}。点斜式 y − f(t) = k(x − t)，化简截距：f(t) − kt = t³ − at + 5 − t(3t² − a) = −2t³ + 5，故切线方程 y = {{3*t*t-a}}x + {{5-2*t*t*t}}。截距可能为负，属正常结果。" },

    /* ---------- max17 · T1 · ts-26 单调区间与导数零点 ---------- */
    { id: "ts-26", type: "solve", topic: "T1", kp: "deriv-monotone", diff: 2,
      vars: [["s", [1, 2, 3, 4]], ["b", [1, 2, 3]]],
      stem: "设 <span class='mono'>f(x) = x³ − 3{{s*s}}x + {{b}}</span>，求：（1）<span class='mono'>f′(x)</span>；（2）<span class='mono'>f′(x) = 0</span> 的根；（3）<span class='mono'>f(x)</span> 的单调递减区间；（4）<span class='mono'>f(0)</span>。",
      max: 17,
      points: [
        { t: "f′(x) = 3x² − 3s² = 3x² − {{3*s*s}}。", s: 4 },
        { t: "3x² − 3s² = 0 ⇒ x² = s² ⇒ x = ±{{s}}。", s: 5 },
        { t: "f′(x) < 0 当且仅当 x² < s²，即 −{{s}} < x < {{s}}，故递减区间为 (−{{s}}, {{s}})。", s: 5 },
        { t: "f(0) = 0 − 0 + {{b}} = {{b}}。", s: 3 }
      ],
      ref: "f′(x) = 3x² − 3s²，零点 x = ±{{s}}。开口向上的导数在两根之间为负，故 f 在 (−{{s}}, {{s}}) 上单调递减、在两根之外递增。f(0) = {{b}}。三次函数的单调性完全由导数二次式的根与开口方向决定。" },

    /* ---------- max17 · T1 · ts-27 判别式与零点个数 ---------- */
    { id: "ts-27", type: "solve", topic: "T1", kp: "func-zero", diff: 3,
      vars: [["m", [1, 2, 3, 4]], ["k", [1, 2, 3]]],
      stem: "设 <span class='mono'>f(x) = x² − 2{{m}}x + {{m*m}} + {{k}}</span>，求：（1）判别式 <span class='mono'>Δ</span>；（2）将 <span class='mono'>f(x)</span> 配方；（3）判断 <span class='mono'>f(x)</span> 的零点个数并说明理由。",
      max: 17,
      points: [
        { t: "Δ = (−2m)² − 4(m² + k) = 4m² − 4m² − 4k = {{4*m*m-4*(m*m+k)}}。", s: 6 },
        { t: "配方：f(x) = (x² − 2mx + m²) + k = (x − m)² + k，即 (x − {{m}})² + {{k}}。", s: 5 },
        { t: "对任意实数 x，(x − m)² ≥ 0，故 f(x) ≥ k ≥ {{k}} > 0，f(x) 恒正，没有零点（Δ < 0 与此一致）。", s: 6 }
      ],
      ref: "（1）Δ = 4m² − 4(m²+k) = {{4*m*m-4*(m*m+k)}} = −4k < 0。（2）f(x) = (x−m)² + k = (x − {{m}})² + {{k}}。（3）平方项非负，f(x) ≥ k > 0 恒成立，故无零点。判别式与配方法互相印证：Δ < 0 且开口向上 ⇒ 恒正。" },

    /* ---------- max17 · T1 · ts-28 二次函数恒成立问题 ---------- */
    { id: "ts-28", type: "solve", topic: "T1", kp: "func-prop", diff: 2,
      vars: [["a", [1, 2, 3, 4]], ["b", [2, 3, 4]]],
      stem: "设 <span class='mono'>f(x) = x² + {{a}}x + {{b}}</span>（<span class='mono'>a, b &gt; 0</span>），求：（1）对称轴；（2）<span class='mono'>f(x)</span> 在 <span class='mono'>[0, +∞)</span> 上的单调性；（3）判断 <span class='mono'>f(x) &gt; 0</span> 在 <span class='mono'>[0, +∞)</span> 上是否恒成立。",
      max: 17,
      points: [
        { t: "对称轴 x = −a/2 = −{{a}}/2 < 0。", s: 5 },
        { t: "开口向上，对称轴在 y 轴左侧，故 [0, +∞) 全部位于对称轴右侧的递增区间上，f(x) 在 [0, +∞) 单调递增。", s: 6 },
        { t: "递增区间上最小值为 f(0) = {{b}} > 0，故 f(x) ≥ {{b}} > 0 在 [0, +∞) 上恒成立。", s: 6 }
      ],
      ref: "（1）对称轴 x = −a/2 = −{{a}}/2 < 0。（2）开口向上，[0, +∞) 在对称轴右侧，f 单调递增。（3）最小值 f(0) = {{b}} > 0，故 f(x) > 0 在 [0, +∞) 上恒成立。注意：在整个 R 上 f 并不恒正（最小值 f(−a/2) = b − 3a²/4 可能为负），区间端点必须逐个核对。" },

    /* ---------- max17 · T1 · ts-29 函数的定义域 ---------- */
    { id: "ts-29", type: "solve", topic: "T1", kp: "func-domain", diff: 1,
      vars: [["m", [1, 2, 3, 4]], ["n", [5, 6, 7]]],
      stem: "设 <span class='mono'>f(x) = ln({{n}} − x) + √(x + {{m}})</span>，求 <span class='mono'>f(x)</span> 的定义域。",
      max: 17,
      points: [
        { t: "对数真数必须大于 0：{{n}} − x > 0 ⇒ x < {{n}}。", s: 5 },
        { t: "偶次根号内必须非负：x + {{m}} ≥ 0 ⇒ x ≥ −{{m}}。", s: 5 },
        { t: "两条件取交集：−{{m}} ≤ x < {{n}}，即定义域为 [−{{m}}, {{n}})。", s: 7 }
      ],
      ref: "ln 要求真数 > 0：x < {{n}}；根号要求被开方数 ≥ 0：x ≥ −{{m}}。取交集得定义域 [−{{m}}, {{n}})。左端点使根号内为 0（可取，闭），右端点使真数为 0（不可取，开）——开闭逐条核对是定义域题的唯一失分点。" }
  ]);
})();
