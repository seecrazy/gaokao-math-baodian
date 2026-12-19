/* 高考数学满分宝典 · 核心共享层
   专题/难度分类、localStorage 存取、错题本与掌握度记录、填空判分归一化。
   无模块系统：挂载到 window.GK，被 bank.js / knowledge.js / quiz.js / mock.js 共用。 */
(function () {
  "use strict";

  /* ---------- 七大专题（与 system.html 分值地图、T 标签一致） ---------- */
  var TOPICS = [
    { id: "T1", name: "函数与导数", score: "约 30–38 分", priority: "P0" },
    { id: "T2", name: "解析几何", score: "约 22–27 分", priority: "P0" },
    { id: "T3", name: "立体几何", score: "约 17–22 分", priority: "P1" },
    { id: "T4", name: "概率与统计", score: "约 17–22 分", priority: "P1" },
    { id: "T5", name: "三角函数与解三角形", score: "约 15–20 分", priority: "P1" },
    { id: "T6", name: "数列", score: "约 12–20 分", priority: "P1" },
    { id: "T7", name: "集合、不等式与常用工具", score: "约 5–10 分", priority: "P2" }
  ];

  /* ---------- 难度三档 ---------- */
  var DIFFS = [
    { id: 1, name: "基础" },
    { id: 2, name: "中档" },
    { id: 3, name: "压轴" }
  ];

  /* ---------- localStorage 键（前缀 gkbaodian:） ---------- */
  var KEYS = {
    quizBest: "gkbaodian:quiz-best",
    quizAttempts: "gkbaodian:quiz-attempts",
    checklist: "gkbaodian:checklist:v1",
    mistakes: "gkbaodian:mistakes:v1",
    stats: "gkbaodian:stats:v1",
    mockBest: "gkbaodian:mock-best",
    mockAttempts: "gkbaodian:mock-attempts",
    mockSession: "gkbaodian:mock-session:v1",
    mockScores: "gkbaodian:mock-scores:v1"
  };

  function readJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      /* 隐私模式下静默失败 */
    }
  }

  function removeKey(key) {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      /* 同上 */
    }
  }

  /* ---------- 名称查询 ---------- */
  function topicName(id) {
    for (var i = 0; i < TOPICS.length; i++) {
      if (TOPICS[i].id === id) return TOPICS[i].name;
    }
    return id;
  }

  function diffName(d) {
    for (var i = 0; i < DIFFS.length; i++) {
      if (DIFFS[i].id === Number(d)) return DIFFS[i].name;
    }
    return "综合";
  }

  /* ---------- 错题本 ----------
     结构：[{ id, stem, topic, kp, count, ts, source }] */
  function getMistakes() {
    var list = readJSON(KEYS.mistakes, []);
    return Array.isArray(list) ? list : [];
  }

  function addMistake(q, source) {
    var list = getMistakes();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === q.id) {
        list[i].count = (list[i].count || 1) + 1;
        list[i].ts = Date.now();
        writeJSON(KEYS.mistakes, list);
        return;
      }
    }
    list.unshift({
      id: q.id,
      stem: q.stem,
      topic: q.topic,
      kp: q.kp || "",
      count: 1,
      ts: Date.now(),
      source: source || "practice"
    });
    writeJSON(KEYS.mistakes, list);
  }

  function removeMistake(id) {
    var list = getMistakes().filter(function (m) { return m.id !== id; });
    writeJSON(KEYS.mistakes, list);
  }

  /* ---------- 掌握度（按专题） ----------
     结构：{ T1: { a: 已练, c: 全对 }, … } */
  function getStats() {
    var s = readJSON(KEYS.stats, {});
    return s && typeof s === "object" ? s : {};
  }

  function recordStat(topic, correct) {
    if (!topic) return;
    var s = getStats();
    if (!s[topic]) s[topic] = { a: 0, c: 0 };
    s[topic].a += 1;
    if (correct) s[topic].c += 1;
    writeJSON(KEYS.stats, s);
  }

  /* ---------- 填空判分归一化 ----------
     全角→半角、去空白与常见干扰字符、统一负号与小数点 */
  function normalizeAnswer(s) {
    if (s === null || s === undefined) return "";
    var t = String(s);
    try {
      t = t.normalize("NFKC");
    } catch (e) {
      /* 老浏览器不支持 normalize 时按原样继续 */
    }
    return t
      .replace(/\s+/g, "")
      .replace(/[，,]/g, "")
      .replace(/[−–—]/g, "-")
      .replace(/。|\./g, ".")
      .toLowerCase();
  }

  window.GK = {
    TOPICS: TOPICS,
    DIFFS: DIFFS,
    KEYS: KEYS,
    readJSON: readJSON,
    writeJSON: writeJSON,
    removeKey: removeKey,
    topicName: topicName,
    diffName: diffName,
    getMistakes: getMistakes,
    addMistake: addMistake,
    removeMistake: removeMistake,
    getStats: getStats,
    recordStat: recordStat,
    normalizeAnswer: normalizeAnswer
  };
})();
