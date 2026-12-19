/* 高考数学满分宝典 · 组题引擎（单一数据源：core.js + bank.js）
   三种模式：
     daily    每日一练（index.html）—— 按日期确定性抽题，含多选，记录最佳成绩
     practice 专项训练（training.html）—— 专题×难度×题型×考点筛选，15 题/组，URL 深链
     mistakes 错题重练（training.html）—— 从错题本取题，全对即消错
   每题作答后写掌握度统计（GK.recordStat）与错题本（GK.addMistake / removeMistake）。 */
(function () {
  "use strict";

  var GK = window.GK;
  var BANK = window.GK_BANK || [];
  var DAILY_COUNT = 5; // 每日一练题量
  var GROUP_SIZE = 15; // 专项训练每组上限

  var els = {
    topic: document.getElementById("quiz-topic"),
    type: document.getElementById("quiz-type"),
    counter: document.getElementById("quiz-counter"),
    bar: document.getElementById("quiz-bar-fill"),
    stem: document.getElementById("quiz-stem"),
    options: document.getElementById("quiz-options"),
    feedback: document.getElementById("quiz-feedback"),
    next: document.getElementById("quiz-next"),
    body: document.getElementById("quiz-body"),
    result: document.getElementById("quiz-result"),
    score: document.getElementById("quiz-score"),
    scoreLog: document.getElementById("quiz-score-log"),
    retry: document.getElementById("quiz-retry")
  };

  /* ---------- 工具 ---------- */
  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i];
      arr[i] = arr[j];
      arr[j] = t;
    }
    return arr;
  }

  function fmt(n) {
    return Number.isInteger(n) ? String(n) : n.toFixed(1);
  }

  function grade(q, picked) {
    if (!picked.length) return 0;
    var right = 0;
    var wrong = 0;
    q.answer.forEach(function (i) {
      if (picked.indexOf(i) >= 0) right++;
    });
    picked.forEach(function (i) {
      if (q.answer.indexOf(i) < 0) wrong++;
    });
    if (wrong > 0) return 0;
    if (right === q.answer.length) return 1;
    return right > 0 ? 0.5 : 0;
  }

  function isFullyCorrect(q, picked) {
    if (picked.length !== q.answer.length) return false;
    return q.answer.every(function (i) {
      return picked.indexOf(i) >= 0;
    });
  }

  function topicLabel(id) {
    var t = GK.TOPICS.filter(function (x) { return x.id === id; })[0];
    return t ? t.name : id;
  }

  /* 每题作答后落库：掌握度 + 错题本（全对则消错） */
  function record(q, full) {
    GK.recordStat(q.topic, full);
    if (full) GK.removeMistake(q.id);
    else GK.addMistake(q, currentMode);
  }

  /* ---------- 每日一练抽题（日期种子 LCG，保证 1 道多选 + 专题分散） ---------- */
  function daySeed() {
    var d = new Date();
    return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  }

  function pickDaily() {
    var s = daySeed() % 2147483647;
    if (s <= 0) s += 2147483646;
    function next() {
      s = (s * 48271) % 2147483647;
      return s;
    }

    var multis = BANK.filter(function (q) { return q.type === "multi"; });
    var singles = BANK.filter(function (q) { return q.type !== "multi"; });
    var picked = [];
    var usedTopics = {};

    if (multis.length) {
      var m = multis[next() % multis.length];
      picked.push(m);
      usedTopics[m.topic] = true;
    }
    while (picked.length < DAILY_COUNT) {
      // 优先未覆盖专题，其次任意单选
      var cand = singles.filter(function (q) { return !usedTopics[q.topic]; });
      if (!cand.length) cand = singles;
      var pick = cand[next() % cand.length];
      picked.push(pick);
      usedTopics[pick.topic] = true;
      singles.splice(singles.indexOf(pick), 1);
    }

    for (var j = picked.length - 1; j > 0; j--) {
      var k = next() % (j + 1);
      var tmp = picked[j];
      picked[j] = picked[k];
      picked[k] = tmp;
    }
    return picked;
  }

  /* ---------- 会话状态 ---------- */
  var currentMode = "daily"; // daily | practice | mistakes
  var questions = [];
  var pool = []; // practice/mistakes：剩余可练题
  var current = 0;
  var score = 0;
  var picked = [];
  var answered = false;
  var sessionMeta = {}; // practice: 当前筛选条件描述

  /* ---------- 渲染 ---------- */
  function renderQuestion() {
    var q = questions[current];
    if (!q) return;
    answered = false;
    picked = [];

    els.topic.textContent =
      topicLabel(q.topic) + (q.kp ? " · " + kpName(q.kp) : "");
    els.type.textContent = q.type === "multi" ? "多选题" : "单选题";
    els.type.className = "tag " + (q.type === "multi" ? "tag-gold" : "");
    els.counter.textContent = "第 " + (current + 1) + " / " + questions.length + " 题";
    els.stem.innerHTML = q.stem;

    els.options.innerHTML = "";
    q.options.forEach(function (text, i) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.innerHTML =
        "<span class='opt-key'>" + "ABCD"[i] + "</span><span>" + text + "</span>";
      btn.addEventListener("click", function () {
        onPick(i, btn);
      });
      els.options.appendChild(btn);
    });

    els.feedback.className = "quiz-feedback";
    els.feedback.innerHTML = "";
    els.next.style.display = "none";
    els.next.textContent =
      current === questions.length - 1 ? "查看成绩" : "下一题";
    els.bar.style.width = (current / questions.length) * 100 + "%";
    syncConfirm();
  }

  function kpName(id) {
    if (!window.GK_KPS) return "";
    var kp = window.GK_KPS.filter(function (x) { return x.id === id; })[0];
    return kp ? kp.name : "";
  }

  function onPick(i, btn) {
    if (answered) return;
    var q = questions[current];

    if (q.type === "multi") {
      var at = picked.indexOf(i);
      if (at >= 0) picked.splice(at, 1);
      else picked.push(i);
      btn.classList.toggle("is-picked", picked.indexOf(i) >= 0);
      syncConfirm();
      return;
    }

    picked = [i];
    finalize();
  }

  function confirmMulti() {
    if (answered || !picked.length) return;
    picked.sort(function (a, b) { return a - b; });
    finalize();
  }

  function finalize() {
    var q = questions[current];
    answered = true;
    var got = grade(q, picked);
    score += got;
    var full = isFullyCorrect(q, picked);
    record(q, full);
    paintAnswer(q);
    showFeedback(q, got, full);
    els.bar.style.width = ((current + 1) / questions.length) * 100 + "%";
    els.next.style.display = "inline-flex";
    syncConfirm();
    refreshSidePanels();
  }

  function paintAnswer(q) {
    var buttons = els.options.querySelectorAll(".quiz-option");
    buttons.forEach(function (btn, i) {
      btn.disabled = true;
      if (q.answer.indexOf(i) >= 0) btn.classList.add("is-right");
      else if (picked.indexOf(i) >= 0) btn.classList.add("is-wrong");
      else btn.classList.add("is-dim");
    });
  }

  function showFeedback(q, got, full) {
    var cls = got > 0 ? "ok" : "no";
    var title =
      full ? "✓ 完全正确" : got === 0.5 ? "◐ 部分正确" : "✗ 答错了";
    var head =
      q.type === "multi" && got === 0.5
        ? "选对但不全，按规则得一半分"
        : got === 1
        ? "拿下这一分"
        : got === 0.5
        ? ""
        : "先看讲解，再归因";
    if (!full && currentMode !== "mistakes") {
      head += " · 已加入错题本";
    }
    els.feedback.className = "quiz-feedback show " + cls;
    els.feedback.innerHTML =
      "<div class='fb-title'>" + title + (head ? " · " + head : "") +
      "</div><div>" + q.explain + "</div>";
  }

  function showResult() {
    els.bar.style.width = "100%";
    els.body.style.display = "none";
    els.result.classList.add("show");
    els.score.innerHTML = fmt(score) + " <small>/ " + questions.length + "</small>";

    var msg = "";
    if (currentMode === "daily") {
      var best = GK.readJSON(GK.KEYS.quizBest, null);
      var attempts = GK.readJSON(GK.KEYS.quizAttempts, 0) + 1;
      var isRecord = !best || score > best;
      if (isRecord) GK.writeJSON(GK.KEYS.quizBest, score);
      GK.writeJSON(GK.KEYS.quizAttempts, attempts);

      if (score === questions.length) msg = "满分！这就是目标状态。";
      else if (score >= questions.length - 1) msg = "接近满分，把错题归因记下来。";
      else if (score >= questions.length * 0.6) msg = "中档稳定，下一步攻正确率到 90%+。";
      else msg = "别急：回「知识地图」补对应专题，再来一轮。";

      var bestNow = isRecord ? score : best;
      els.scoreLog.textContent =
        msg + "　|　历史最佳 " + fmt(bestNow) + "/" + questions.length +
        "（已练 " + attempts + " 次）" + (isRecord ? "　★ 新纪录" : "");
    } else if (currentMode === "practice") {
      var pct = Math.round((score / questions.length) * 100);
      msg =
        pct === 100
          ? "全对！换一组或提高难度。"
          : pct >= 80
          ? "状态不错，错题已进错题本。"
          : "先把讲解看懂，再点「再来一组」巩固。";
      els.scoreLog.textContent =
        sessionMeta.label + "　|　正确率 " + pct + "%" +
        (pool.length ? "　|　还有 " + pool.length + " 题可练" : "　|　本组题已全部练完");
      if (els.retry) {
        els.retry.textContent = pool.length ? "再来一组" : "重新筛选";
      }
    } else {
      var remain = GK.getMistakes().length;
      msg =
        score === questions.length
          ? "全部消错！错题本清爽了。"
          : "没全对的题已保留在错题本，回头再战。";
      els.scoreLog.textContent = msg + "　|　错题本还剩 " + remain + " 题";
      if (els.retry) els.retry.textContent = "再练一轮";
    }
    if (els.retry) els.retry.focus();
  }

  function next() {
    if (current < questions.length - 1) {
      current++;
      renderQuestion();
    } else {
      showResult();
    }
  }

  function retry() {
    if (currentMode === "practice") {
      startPracticeFromPool();
      return;
    }
    if (currentMode === "mistakes") {
      startMistakes();
      return;
    }
    questions = pickDaily();
    current = 0;
    score = 0;
    els.result.classList.remove("show");
    els.body.style.display = "";
    renderQuestion();
  }

  /* ---------- 会话启动 ---------- */
  function beginSession(list, mode, label) {
    if (!list.length) return false;
    currentMode = mode;
    questions = list;
    current = 0;
    score = 0;
    sessionMeta = { filter: sessionMeta.filter, label: label || sessionMeta.label };
    els.result.classList.remove("show");
    if (els.body) els.body.style.display = "";
    renderQuestion();
    if (els.body && els.body.scrollIntoView) {
      els.body.scrollIntoView({ block: "nearest" });
    }
    return true;
  }

  function buildLabel(f) {
    var parts = [];
    if (f.topic) parts.push(topicLabel(f.topic));
    if (f.kp) parts.push(kpName(f.kp));
    if (f.diff) parts.push(GK.diffName(f.diff) + "难度");
    if (f.type) parts.push(f.type === "multi" ? "多选" : "单选");
    return parts.length ? parts.join(" · ") : "全部题目";
  }

  function filterPool(f) {
    return BANK.filter(function (q) {
      if (f.topic && q.topic !== f.topic) return false;
      if (f.diff && String(q.diff) !== String(f.diff)) return false;
      if (f.type && q.type !== f.type) return false;
      if (f.kp && q.kp !== f.kp) return false;
      return true;
    });
  }

  function startPracticeFromPool() {
    if (!pool.length) {
      // 题池耗尽：按当前条件重新洗牌再来
      pool = shuffle(filterPool(sessionMeta.filter || {}));
    }
    var group = pool.splice(0, GROUP_SIZE);
    if (!beginSession(group, "practice", sessionMeta.label)) {
      showEmptyHint();
    }
  }

  function startPractice(f) {
    currentMode = "practice";
    pool = shuffle(filterPool(f));
    sessionMeta = { filter: f, label: buildLabel(f) };
    if (!pool.length) {
      showEmptyHint();
      return;
    }
    startPracticeFromPool();
  }

  function startMistakes() {
    currentMode = "mistakes";
    var ids = GK.getMistakes().map(function (m) { return m.id; });
    var lookup = {};
    BANK.forEach(function (q) { lookup[q.id] = q; });
    (window.GK_MOCK || []).forEach(function (q) {
      if (q.type === "single" || q.type === "multi") lookup[q.id] = q;
    });
    /* v1.2：模考卷里的参数化模板实例（paper-pool.js 展开的 GK_POOL_INDEX） */
    var poolIndex = window.GK_POOL_INDEX || {};
    Object.keys(poolIndex).forEach(function (id) {
      var q = poolIndex[id];
      if (q.type === "single" || q.type === "multi") lookup[id] = q;
    });
    var list = ids
      .map(function (id) { return lookup[id]; })
      .filter(Boolean)
      .slice(0, 20);
    if (!list.length) {
      showEmptyHint("错题本是空的 —— 先去练一组专项训练吧。");
      return;
    }
    beginSession(shuffle(list), "mistakes", "错题重练");
  }

  function showEmptyHint(text) {
    if (!els.body) return;
    els.body.style.display = "none";
    els.result.classList.add("show");
    if (els.score) els.score.innerHTML = "0 <small>/ 0</small>";
    if (els.scoreLog) {
      els.scoreLog.textContent =
        text || "没有符合条件的题目 —— 放宽筛选条件再试试。";
    }
    if (els.retry) {
      els.retry.textContent = "重新筛选";
      els.retry.focus();
    }
  }

  /* ---------- 多选「确认」按钮 ---------- */
  var confirmBtn = document.createElement("button");
  confirmBtn.type = "button";
  confirmBtn.className = "btn btn-primary";
  confirmBtn.id = "quiz-confirm";
  confirmBtn.textContent = "确认答案";
  confirmBtn.style.display = "none";
  confirmBtn.addEventListener("click", confirmMulti);

  function syncConfirm() {
    if (!els.next) return;
    var q = questions[current];
    if (q && q.type === "multi" && !answered && els.body.style.display !== "none") {
      if (confirmBtn.parentNode !== els.next.parentNode) {
        els.next.insertAdjacentElement("beforebegin", confirmBtn);
      }
      confirmBtn.style.display = "inline-flex";
      confirmBtn.disabled = picked.length === 0;
    } else {
      confirmBtn.style.display = "none";
    }
  }

  /* ---------- 专项训练筛选 / 错题本 / 掌握度（training.html） ---------- */
  function initPracticePage() {
    var startBtn = document.getElementById("filter-start");
    var mistakeStart = document.getElementById("mistake-start");
    var topicSel = document.getElementById("filter-topic");
    var diffSel = document.getElementById("filter-diff");
    var typeSel = document.getElementById("filter-type");
    var kpSel = document.getElementById("kp-select");
    var clearBtn = document.getElementById("filter-clear");

    function readFilter() {
      return {
        topic: topicSel ? topicSel.value : "",
        diff: diffSel ? diffSel.value : "",
        type: typeSel ? typeSel.value : "",
        kp: kpSel ? kpSel.value : ""
      };
    }

    // 专题变化时同步考点下拉的可见分组
    if (topicSel && kpSel) {
      topicSel.addEventListener("change", function () {
        var t = topicSel.value;
        Array.prototype.forEach.call(kpSel.children, function (node) {
          if (node.tagName === "OPTGROUP") {
            node.hidden = !!t && node.label.indexOf(t + " ") !== 0;
            if (node.hidden && node.selected) kpSel.value = "";
          }
        });
      });
    }

    if (startBtn) {
      startBtn.addEventListener("click", function () {
        startPractice(readFilter());
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        if (topicSel) topicSel.value = "";
        if (diffSel) diffSel.value = "";
        if (typeSel) typeSel.value = "";
        if (kpSel) kpSel.value = "";
        if (topicSel) topicSel.dispatchEvent(new Event("change"));
      });
    }
    if (mistakeStart) {
      mistakeStart.addEventListener("click", function () {
        startMistakes();
      });
    }
    var dailyStart = document.getElementById("daily-start");
    if (dailyStart) {
      dailyStart.addEventListener("click", function () {
        currentMode = "daily";
        questions = pickDaily();
        current = 0;
        score = 0;
        sessionMeta = {};
        els.result.classList.remove("show");
        if (els.body) els.body.style.display = "";
        renderQuestion();
        if (els.body && els.body.scrollIntoView) {
          els.body.scrollIntoView({ block: "nearest" });
        }
      });
    }

    renderMistakes();
    renderMastery();

    // URL 深链：training.html?topic=T1&diff=2&type=single&kp=xxx
    var params = new URLSearchParams(window.location.search);
    if (params.has("topic") || params.has("diff") || params.has("type") || params.has("kp")) {
      var f = {
        topic: params.get("topic") || "",
        diff: params.get("diff") || "",
        type: params.get("type") || "",
        kp: params.get("kp") || ""
      };
      if (topicSel) topicSel.value = f.topic;
      if (diffSel) diffSel.value = f.diff;
      if (typeSel) typeSel.value = f.type;
      if (kpSel && f.kp) kpSel.value = f.kp;
      if (topicSel) topicSel.dispatchEvent(new Event("change"));
      startPractice(f);
      return true;
    }
    return false;
  }

  function renderMistakes() {
    var box = document.getElementById("mistake-list");
    if (!box) return;
    var list = GK.getMistakes();
    var countEl = document.getElementById("mistake-count");
    if (countEl) countEl.textContent = list.length + " 题";

    if (!list.length) {
      box.innerHTML =
        "<p class='muted'>错题本是空的。练习中答错的题会自动进来，做对即消错。</p>";
      return;
    }
    box.innerHTML = "";
    list.slice(0, 50).forEach(function (m) {
      var row = document.createElement("div");
      row.className = "mistake-row";
      var kpText = m.kp ? " · " + kpName(m.kp) : "";
      row.innerHTML =
        "<div class='mistake-main'>" +
        "<span class='tag tag-mini'>" + topicLabel(m.topic) + kpText + "</span>" +
        "<span class='mistake-stem'>" + m.stem + "</span></div>" +
        "<div class='mistake-side'><span class='mistake-count'>错 " + m.count + " 次</span>" +
        "<button type='button' class='btn btn-ghost btn-mini' data-id='" + m.id + "'>移除</button></div>";
      box.appendChild(row);
    });
    box.querySelectorAll("button[data-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        GK.removeMistake(btn.getAttribute("data-id"));
        renderMistakes();
      });
    });
  }

  function renderMastery() {
    var box = document.getElementById("mastery-list");
    if (!box) return;
    var stats = GK.getStats();
    box.innerHTML = "";
    var any = false;

    GK.TOPICS.forEach(function (t) {
      var s = stats[t.id];
      var a = s ? s.a : 0;
      var c = s ? s.c : 0;
      if (a > 0) any = true;
      var pct = a ? Math.round((c / a) * 100) : 0;
      var row = document.createElement("div");
      row.className = "mastery-row";
      row.innerHTML =
        "<span class='mastery-name'>" + t.id + " " + t.name + "</span>" +
        "<span class='progress-meter mastery-meter'><span class='progress-fill' style='width:" +
        pct + "%'></span></span>" +
        "<span class='mastery-stat'>" +
        (a ? c + "/" + a + "（" + pct + "%）" : "未练") + "</span>";
      box.appendChild(row);
    });

    if (!any) {
      var tip = document.createElement("p");
      tip.className = "muted";
      tip.textContent = "还没有练习记录 —— 完成一组专项训练后这里会出现掌握度。";
      box.appendChild(tip);
    }
  }

  function refreshSidePanels() {
    renderMistakes();
    renderMastery();
  }

  /* ---------- 启动 ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    if (!els.stem) return; // 非练习容器页面直接退出

    if (els.next) els.next.addEventListener("click", next);
    if (els.retry) els.retry.addEventListener("click", retry);
    if (els.options) {
      els.options.addEventListener("click", function () {
        syncConfirm();
      });
    }

    var isPracticePage = !!document.getElementById("filter-start");
    if (isPracticePage) {
      var deepLinked = initPracticePage();
      if (!deepLinked) {
        questions = pickDaily();
        renderQuestion();
      }
    } else {
      questions = pickDaily();
      renderQuestion();
    }
  });
})();
