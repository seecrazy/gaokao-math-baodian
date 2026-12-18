/* 高考数学满分宝典 · 考点知识层
   GK_KPS：39 个考点的元数据（考频/分值/题型），是知识地图与专项训练的公共数据源。
   职责：
     1. system.html —— 为考点表填充「题库 N 题」与覆盖率统计（静态行见 HTML，保证无 JS 可读）
     2. training.html —— 生成按专题分组的「考点」下拉筛选 */
(function () {
  "use strict";

  /* id / topic / name / freq 考频 / score 分值 / types 题型 */
  var KPS = [
    /* T1 函数与导数 */
    { id: "func-domain", topic: "T1", name: "函数定义域", freq: "高频", score: "5 分", types: "单选/填空" },
    { id: "func-prop", topic: "T1", name: "奇偶性·周期性·对称", freq: "高频", score: "5 分", types: "单选/多选" },
    { id: "func-basic-exp", topic: "T1", name: "指数对数比较大小", freq: "高频", score: "5 分", types: "单选" },
    { id: "func-zero", topic: "T1", name: "零点与零点存在定理", freq: "中频", score: "5 分", types: "单选" },
    { id: "deriv-tangent", topic: "T1", name: "导数与切线", freq: "高频", score: "5 分", types: "单选/填空" },
    { id: "deriv-monotone", topic: "T1", name: "单调性与单调区间", freq: "高频", score: "5–12 分", types: "单选/多选" },
    { id: "deriv-extreme", topic: "T1", name: "极值与最值", freq: "高频", score: "5–12 分", types: "单选/解答" },
    { id: "deriv-proof", topic: "T1", name: "导数综合与恒成立证明", freq: "高频", score: "12–17 分", types: "解答（压轴）" },
    /* T2 解析几何 */
    { id: "ana-line-circle", topic: "T2", name: "直线与圆的位置关系", freq: "高频", score: "5 分", types: "单选" },
    { id: "ana-conic-def", topic: "T2", name: "圆锥曲线定义与标准方程", freq: "高频", score: "5 分", types: "单选/填空" },
    { id: "ana-conic-prop", topic: "T2", name: "离心率与几何性质", freq: "高频", score: "5 分", types: "单选/填空" },
    { id: "ana-chord", topic: "T2", name: "焦点弦与弦长", freq: "中频", score: "5 分", types: "单选" },
    { id: "ana-fixed", topic: "T2", name: "定点定值与范围", freq: "中频", score: "17 分", types: "解答（压轴）" },
    /* T3 立体几何 */
    { id: "geo3-measure", topic: "T3", name: "表面积体积与外接球", freq: "高频", score: "5 分", types: "单选/多选" },
    { id: "geo3-parallel", topic: "T3", name: "平行与垂直的证明", freq: "高频", score: "6–15 分", types: "多选/解答" },
    { id: "geo3-angle", topic: "T3", name: "异面直线角与线面角", freq: "高频", score: "5–15 分", types: "单选/解答" },
    { id: "geo3-vec", topic: "T3", name: "空间向量运算", freq: "中频", score: "5 分", types: "单选" },
    /* T4 概率与统计 */
    { id: "prob-classical", topic: "T4", name: "古典概型·互斥与独立", freq: "高频", score: "5–15 分", types: "单选/多选/解答" },
    { id: "prob-cond", topic: "T4", name: "条件概率", freq: "中频", score: "5 分", types: "单选" },
    { id: "dist-list", topic: "T4", name: "分布列与期望方差", freq: "高频", score: "5 分", types: "单选/多选" },
    { id: "dist-model", topic: "T4", name: "二项与超几何分布", freq: "高频", score: "6 分", types: "多选/解答" },
    { id: "stat-data", topic: "T4", name: "百分位数与抽样", freq: "高频", score: "5 分", types: "单选" },
    { id: "stat-chart", topic: "T4", name: "频率分布直方图", freq: "中频", score: "5 分", types: "单选" },
    { id: "stat-case", topic: "T4", name: "回归分析与独立性检验", freq: "高频", score: "5 分", types: "单选" },
    /* T5 三角函数与解三角形 */
    { id: "tri-identity", topic: "T5", name: "三角恒等变换", freq: "高频", score: "5 分", types: "单选/填空" },
    { id: "tri-graph", topic: "T5", name: "图像变换与性质", freq: "高频", score: "5 分", types: "单选/多选" },
    { id: "tri-solve", topic: "T5", name: "解三角形", freq: "高频", score: "10–13 分", types: "单选/解答" },
    { id: "tri-app", topic: "T5", name: "面积与实际应用", freq: "中频", score: "5 分", types: "单选" },
    /* T6 数列 */
    { id: "seq-ap-gp", topic: "T6", name: "等差等比基本量", freq: "高频", score: "5 分", types: "单选/多选" },
    { id: "seq-sum", topic: "T6", name: "数列求和方法", freq: "高频", score: "5–12 分", types: "单选/解答" },
    { id: "seq-recurrence", topic: "T6", name: "递推与通项构造", freq: "中频", score: "5–12 分", types: "单选/解答" },
    /* T7 集合、不等式与常用工具 */
    { id: "set-ops", topic: "T7", name: "集合的交并补运算", freq: "高频", score: "5 分", types: "单选" },
    { id: "set-logic", topic: "T7", name: "充分必要条件与量词", freq: "高频", score: "5 分", types: "单选" },
    { id: "ineq-basic", topic: "T7", name: "基本不等式求最值", freq: "高频", score: "5 分", types: "单选/多选" },
    { id: "ineq-quad", topic: "T7", name: "一元二次不等式", freq: "中频", score: "5 分", types: "单选" },
    { id: "vec-plane", topic: "T7", name: "平面向量", freq: "高频", score: "5 分", types: "单选" },
    { id: "complex-num", topic: "T7", name: "复数运算", freq: "高频", score: "5 分", types: "单选" },
    { id: "count-arrange", topic: "T7", name: "排列与组合", freq: "中频", score: "5 分", types: "单选" },
    { id: "count-binomial", topic: "T7", name: "二项式定理", freq: "高频", score: "5 分", types: "单选/填空" }
  ];

  /* 每个考点的题库题数（专项训练 BANK + 模考卷 MOCK 均计入） */
  function countByKp() {
    var counts = {};
    var bank = window.GK_BANK || [];
    var mock = window.GK_MOCK || [];
    bank.concat(mock).forEach(function (q) {
      if (q.kp) counts[q.kp] = (counts[q.kp] || 0) + 1;
    });
    return counts;
  }

  function countByTopic() {
    var counts = {};
    var bank = window.GK_BANK || [];
    var mock = window.GK_MOCK || [];
    bank.concat(mock).forEach(function (q) {
      if (q.topic) counts[q.topic] = (counts[q.topic] || 0) + 1;
    });
    return counts;
  }

  /* ---------- system.html：填充题库数与覆盖率 ---------- */
  function enhanceKnowledgeMap() {
    var kpSpans = document.querySelectorAll("[data-count-kp]");
    if (!kpSpans.length) return;
    var kpCounts = countByKp();
    var topicCounts = countByTopic();
    var totalBank = (window.GK_BANK || []).length;
    var covered = 0;

    KPS.forEach(function (kp) {
      var n = kpCounts[kp.id] || 0;
      if (n > 0) covered++;
      var span = document.querySelector('[data-count-kp="' + kp.id + '"]');
      if (span) span.textContent = n > 0 ? n + " 题" : "—";
    });

    document.querySelectorAll("[data-count-topic]").forEach(function (el) {
      var t = el.getAttribute("data-count-topic");
      if (topicCounts[t]) el.textContent = topicCounts[t] + " 题";
    });

    var elTotal = document.querySelector("[data-count-total]");
    if (elTotal) elTotal.textContent = totalBank + " 题";
    var elCover = document.querySelector("[data-count-coverage]");
    if (elCover) elCover.textContent = covered + " / " + KPS.length + "（100%）";
    var elKpTotal = document.querySelector("[data-count-kp-total]");
    if (elKpTotal) elKpTotal.textContent = KPS.length + " 个";
  }

  /* ---------- training.html：考点下拉 ---------- */
  function enhanceKpSelect() {
    var select = document.getElementById("kp-select");
    if (!select || !window.GK || !window.GK.TOPICS) return;
    var kpCounts = countByKp();
    var frag = document.createDocumentFragment();

    var optAll = select.querySelector('option[value=""]');
    if (!optAll) {
      optAll = document.createElement("option");
      optAll.value = "";
      optAll.textContent = "全部考点";
      frag.appendChild(optAll);
    }

    window.GK.TOPICS.forEach(function (t) {
      var group = document.createElement("optgroup");
      group.label = t.id + " " + t.name;
      KPS.filter(function (kp) { return kp.topic === t.id; }).forEach(function (kp) {
        var opt = document.createElement("option");
        opt.value = kp.id;
        opt.textContent = kp.name + "（" + (kpCounts[kp.id] || 0) + " 题）";
        group.appendChild(opt);
      });
      frag.appendChild(group);
    });

    select.appendChild(frag);
  }

  document.addEventListener("DOMContentLoaded", function () {
    enhanceKnowledgeMap();
    enhanceKpSelect();
  });

  window.GK_KPS = KPS;
})();
