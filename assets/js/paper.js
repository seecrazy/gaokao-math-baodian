/* 高考数学满分宝典 · 组卷引擎（v1.2 · 200 套全真模拟卷）
   卷 = 蓝图 + 种子：build(id) 用套号派生的确定性随机数从题池选题，
   同一套号永远生成同一张卷（成绩可比、断点续考可靠）。
   结构固定 19 题 / 150 分：8 单选(5) + 3 多选(6) + 3 填空(5) + 5 解答(13/15/15/17/17)。
   难度四档只改变选题的难度权重，不改变结构：
     1–50 基础 / 51–120 标准 / 121–170 挑战 / 171–200 压轴。
   跨卷去重（前 60 套两两零重复的保证）：
     - build(id) 顺序构建 1..id-1（结果缓存，确定性不变）；
     - usedBy 只登记前 60 套用过的题 id；
     - 第 1–60 套放宽链：专题∧未用 → 任意未用 → 专题（可重复）→ 任意；
       即宁可放宽专题也不跨卷重复，题池耗尽才重复（check_papers.py 会拦截）；
     - 第 61 套起：专题∧未用 → 专题（可跨卷重复）→ 任意未用 → 任意。
   题池：GK_BANK 客观题 ∪ GK_MOCK 19 题 ∪ GK_PAPER_POOL（paper-pool.js 模板实例）。
   槽位蓝图：
     单选 1–8：T7×2 + T5 + T4/T6/T3 + T1 + T2 + T3/T4/T6 + T1/T2/T3；
     多选 9–11：T1–T6 中 3 个互异专题（软约束）；
     填空 12–14：≥2 个专题、≥1 道中难（软约束）；
     解答：13 分 ∈ {T5,T6,T7}，15×2 ∈ {T3,T4}，17 = T2，17 = T1。
   依赖：core.js（GK 命名空间）、bank.js、mock-paper.js、paper-pool.js。 */
(function () {
  "use strict";

  var GK = window.GK;
  if (!GK) return;

  var COUNT = 200;
  var ZERO_REPEAT_ZONE = 60; // 前 60 套保证两两零重复
  var TIER_NAMES = ["基础", "标准", "挑战", "压轴"];

  /* 各档难度权重 [diff1, diff2, diff3]（缺 diff 视为 2） */
  var TIER_DIFF_W = [
    null,               // 占位（档位从 1 起）
    [0.55, 0.35, 0.10], // 1 基础
    [0.30, 0.50, 0.20], // 2 标准
    [0.15, 0.45, 0.40], // 3 挑战
    [0.08, 0.32, 0.60]  // 4 压轴
  ];

  /* 单选槽位主题（4/7/8 为轮换位，处理顺序即优先级：稀缺专题先占） */
  var SINGLE_SLOTS = [
    ["T7"], ["T7"], ["T5"], ["T4", "T6", "T3"],
    ["T1"], ["T2"], ["T3", "T4", "T6"], ["T1", "T2", "T3"]
  ];

  /* 多选：T1–T6 抽 3 个互异专题 */
  var MULTI_TOPICS = ["T1", "T2", "T3", "T4", "T5", "T6"];

  /* 解答槽位：{ 分值, 允许专题 } */
  var SOLVE_SLOTS = [
    { max: 13, topics: ["T5", "T6", "T7"] },
    { max: 15, topics: ["T3", "T4"] },
    { max: 15, topics: ["T3", "T4"] },
    { max: 17, topics: ["T2"] },
    { max: 17, topics: ["T1"] }
  ];

  /* ---------- 确定性随机（mulberry32） ---------- */
  function makeRng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function tierOf(id) {
    if (id <= 50) return 1;
    if (id <= 120) return 2;
    if (id <= 170) return 3;
    return 4;
  }

  /* ---------- 题池收集（paper-pool.js 经 GK_PAPER_POOL 注入模板实例） ---------- */
  var poolCache = null;

  function collectPool() {
    if (poolCache) return poolCache;
    var extra = window.GK_PAPER_POOL || {};
    function arr(k) { return Array.isArray(extra[k]) ? extra[k] : []; }

    var singles = [], multis = [], fills = [], solves = [];
    function bucket(q) {
      if (q.type === "single") singles.push(q);
      else if (q.type === "multi") multis.push(q);
      else if (q.type === "fill") fills.push(q);
      else if (q.type === "solve") solves.push(q);
    }
    (window.GK_BANK || []).forEach(bucket);
    (window.GK_MOCK || []).forEach(bucket);

    poolCache = {
      single: singles.concat(arr("single")),
      multi: multis.concat(arr("multi")),
      fill: fills.concat(arr("fill")),
      solve: solves.concat(arr("solve"))
    };
    return poolCache;
  }

  /* ---------- 选题原语 ---------- */
  function usedKey(id) { return "q_" + id; }

  function matchTopic(q, topic) {
    if (!topic) return true;
    if (Array.isArray(topic)) return topic.indexOf(q.topic) >= 0;
    return q.topic === topic;
  }

  /* 加权抽取：档位难度权重 × 槽位难度偏好 */
  function pickWeighted(rng, cands, tier, slotW) {
    if (!cands.length) return null;
    if (cands.length === 1) return cands[0];
    var tw = TIER_DIFF_W[tier] || TIER_DIFF_W[2];
    var total = 0, ws = [], i, w;
    for (i = 0; i < cands.length; i++) {
      var d = cands[i].diff || 2;
      w = tw[d - 1] * (slotW ? slotW[d - 1] : 1);
      ws.push(w);
      total += w;
    }
    if (total <= 0) return cands[Math.floor(rng() * cands.length)];
    var r = rng() * total;
    for (i = 0; i < cands.length; i++) {
      r -= ws[i];
      if (r <= 0) return cands[i];
    }
    return cands[cands.length - 1];
  }

  /* 按放宽链选一道题：
     pred      专题等软约束（函数 q → bool）
     inPaper   本卷已用（硬约束，绝不重复——判分按 q.id 存答案）
     usedBy    前 60 套已用（strictUnique 时按档位放宽）
     strictUnique = 套号 ≤ 60（零重复区）
     放宽链（见文件头注释），每级都先过滤 inPaper。 */
  function pick(rng, pool, tier, pred, inPaper, usedBy, strictUnique) {
    var i, level, lists = [];

    function notUsedBy(q) { return !usedBy[usedKey(q.id)]; }
    function pass(q) { return inPaper[usedKey(q.id)] ? false : true; }

    if (strictUnique) {
      lists = [
        function (q) { return pass(q) && notUsedBy(q) && pred(q); },
        function (q) { return pass(q) && notUsedBy(q); },
        function (q) { return pass(q) && pred(q); },
        function (q) { return pass(q); }
      ];
    } else {
      lists = [
        function (q) { return pass(q) && notUsedBy(q) && pred(q); },
        function (q) { return pass(q) && pred(q); },
        function (q) { return pass(q) && notUsedBy(q); },
        function (q) { return pass(q); }
      ];
    }

    for (i = 0; i < lists.length; i++) {
      level = pool.filter(lists[i]);
      var q = pickWeighted(rng, level, tier, null);
      if (q) return q;
    }
    return null; // 题池连 19 道互异题都不够：调用方告警，check_papers 拦截
  }

  function clone(q) {
    var o = {}, k;
    for (k in q) {
      if (Object.prototype.hasOwnProperty.call(q, k)) o[k] = q[k];
    }
    if (!o.max) o.max = o.type === "single" ? 5 : o.type === "multi" ? 6 : 5;
    if (!o.diff) o.diff = 2;
    return o;
  }

  function topicPred(topics) {
    return function (q) { return matchTopic(q, topics); };
  }

  /* ---------- 槽位选择 ---------- */
  function pickSingles(rng, pool, used, usedBy, tier, strict, paper) {
    var i;
    for (i = 0; i < SINGLE_SLOTS.length; i++) {
      var topics = SINGLE_SLOTS[i];
      var topic = topics[Math.floor(rng() * topics.length)];
      var q = pick(rng, pool, tier, topicPred(topic), used, usedBy, strict);
      if (!q) {
        console.warn("[paper] 单选题池不足（槽位 " + (i + 1) + "）");
        continue;
      }
      used[usedKey(q.id)] = 1;
      paper.push(clone(q));
    }
  }

  function pickMultis(rng, pool, used, usedBy, tier, strict, paper) {
    var topics = MULTI_TOPICS.slice(), i;
    /* 洗牌决定“互异专题”的偏好顺序 */
    for (i = topics.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var tmp = topics[i]; topics[i] = topics[j]; topics[j] = tmp;
    }
    function count() {
      return paper.filter(function (x) { return x.type === "multi"; }).length;
    }
    var guard = 0;
    while (count() < 3 && guard < 12) {
      guard++;
      /* 期望专题 = 洗牌序列里第一个还没被占的专题 */
      var want = null;
      for (i = 0; i < topics.length; i++) {
        var taken = paper.some(function (x) {
          return x.type === "multi" && x.topic === topics[i];
        });
        if (!taken) { want = topics[i]; break; }
      }
      var pred = want ? topicPred(want) : function () { return true; };
      var q = pick(rng, pool, tier, pred, used, usedBy, strict);
      if (!q) break;
      used[usedKey(q.id)] = 1;
      paper.push(clone(q));
    }
    if (count() < 3) console.warn("[paper] 多选题池不足：" + count() + " / 3");
  }

  function pickFills(rng, pool, used, usedBy, tier, strict, paper) {
    var picked = [];

    function take(pred) {
      var q = pick(rng, pool, tier, pred, used, usedBy, strict);
      if (!q) return false;
      used[usedKey(q.id)] = 1;
      picked.push(q);
      paper.push(clone(q));
      return true;
    }

    /* 第 1 道：不限专题；第 2 道：换专题；第 3 道：前两道全基础时优先补中难 */
    take(function () { return true; });
    if (picked.length) {
      var first = picked[0];
      take(function (q) { return q.topic !== first.topic; });
    }
    if (picked.length >= 2) {
      var easySoFar = picked.every(function (q) { return (q.diff || 2) < 2; });
      if (easySoFar) take(function (q) { return (q.diff || 2) >= 2; });
    }
    var guard = 0;
    while (picked.length < 3 && guard < 4) {
      guard++;
      if (!take(function () { return true; })) break;
    }
    if (picked.length < 3) {
      console.warn("[paper] 填空题池不足：" + picked.length + " / 3");
    }
  }

  function pickSolves(rng, pool, used, usedBy, tier, strict, paper) {
    SOLVE_SLOTS.forEach(function (slot) {
      var byMax = pool.filter(function (q) { return q.max === slot.max; });
      var q = pick(rng, byMax, tier, topicPred(slot.topics), used, usedBy, strict) ||
        pick(rng, byMax, tier, function () { return true; }, used, usedBy, strict);
      if (q) {
        used[usedKey(q.id)] = 1;
        paper.push(clone(q));
      } else {
        console.warn("[paper] 解答题池不足：max=" + slot.max);
      }
    });
  }

  /* ---------- 组卷（顺序构建，前 60 套跨卷去重） ---------- */
  var built = {};   // 套号 → 卷
  var usedBy = {};  // 前 60 套用过的题 id → 1

  function buildOne(id) {
    var rng = makeRng((id * 48271 + 12345) % 2147483647);
    rng(); rng(); rng(); // 预热，拉开相邻套号的序列距离
    var tier = tierOf(id);
    var strict = id <= ZERO_REPEAT_ZONE;
    var pool = collectPool();
    var used = {};   // 本卷已用
    var paper = [];

    pickSingles(rng, pool.single, used, usedBy, tier, strict, paper);
    pickMultis(rng, pool.multi, used, usedBy, tier, strict, paper);
    pickFills(rng, pool.fill, used, usedBy, tier, strict, paper);
    pickSolves(rng, pool.solve, used, usedBy, tier, strict, paper);

    if (paper.length !== 19) {
      console.warn("[paper] 第 " + id + " 套题数异常：" + paper.length + " / 19");
    }
    if (strict) {
      paper.forEach(function (q) { usedBy[usedKey(q.id)] = 1; });
    }
    built[id] = paper;
    return paper;
  }

  function build(id) {
    id = Math.floor(Number(id));
    if (!(id >= 1 && id <= COUNT)) id = 1;
    if (built[id]) return built[id];
    /* 顺序构建之前的套号（跨卷去重依赖 1..id-1 的登记；结果缓存，总代价 O(200×19)） */
    var i;
    for (i = 1; i < id; i++) {
      if (!built[i]) buildOne(i);
    }
    return buildOne(id);
  }

  GK.PAPER = {
    count: COUNT,
    zeroRepeatZone: ZERO_REPEAT_ZONE,
    TIER_NAMES: TIER_NAMES,
    tierOf: tierOf,
    build: build
  };
})();
