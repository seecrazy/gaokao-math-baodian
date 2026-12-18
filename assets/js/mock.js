/* 高考数学满分宝典 · 限时模考引擎
   19 题 / 150 分 / 120 分钟倒计时；考试状态写入 localStorage，刷新可续考，超时自动交卷。
   判分：单选全对得满分；多选全对 6、对而不全 3、错选 0；填空比对 accept（归一化）；
        解答题按评分点逐项自评，得分 = 勾选分值之和（不超过该题满分）。
   客观题答错自动进错题本，全部成绩写掌握度统计。 */
(function () {
  "use strict";

  var GK = window.GK;
  var PAPER = window.GK_MOCK || [];
  var TOTAL_MS = 120 * 60 * 1000; // 120 分钟
  var LS = GK.KEYS.mockSession;

  var els = {
    intro: document.getElementById("mock-intro"),
    exam: document.getElementById("mock-exam"),
    report: document.getElementById("mock-report"),
    timer: document.getElementById("mock-timer"),
    stem: document.getElementById("mock-stem"),
    meta: document.getElementById("mock-meta"),
    area: document.getElementById("mock-area"),
    sheet: document.getElementById("mock-sheet"),
    prev: document.getElementById("mock-prev"),
    next: document.getElementById("mock-next"),
    submit: document.getElementById("mock-submit"),
    resume: document.getElementById("mock-resume"),
    start: document.getElementById("mock-start"),
    score: document.getElementById("mock-score"),
    scoreLog: document.getElementById("mock-score-log"),
    breakdown: document.getElementById("mock-breakdown"),
    details: document.getElementById("mock-details"),
    retry: document.getElementById("mock-retry")
  };

  if (!els.exam || !PAPER.length) return;

  /* ---------- 会话状态 ---------- */
  var session = null; // { endTs, current, answers:{}, submitted }
  var timerId = null;

  function loadSession() {
    return GK.readJSON(LS, null);
  }

  function saveSession() {
    if (session) GK.writeJSON(LS, session);
  }

  function clearSession() {
    GK.removeKey(LS);
  }

  function newSession() {
    return {
      endTs: Date.now() + TOTAL_MS,
      current: 0,
      answers: {},
      submitted: false
    };
  }

  /* ---------- 工具 ---------- */
  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function qTitle(q, idx) {
    var typeName =
      q.type === "single" ? "单选题"
      : q.type === "multi" ? "多选题"
      : q.type === "fill" ? "填空题"
      : "解答题";
    return "第 " + (idx + 1) + " 题 · " + typeName + " · " + q.max + " 分";
  }

  function answered(q) {
    var a = session.answers[q.id];
    if (q.type === "single" || q.type === "multi") {
      return Array.isArray(a) && a.length > 0;
    }
    if (q.type === "fill") {
      return typeof a === "string" && a.trim() !== "";
    }
    return Array.isArray(a) && a.length > 0; // solve：勾选的评分点
  }

  /* ---------- 倒计时 ---------- */
  function startTimer() {
    stopTimer();
    tick();
    timerId = setInterval(tick, 1000);
  }

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function tick() {
    if (!session || session.submitted) return;
    var left = session.endTs - Date.now();
    if (left <= 0) {
      els.timer.textContent = "00:00:00";
      els.timer.classList.add("is-over");
      stopTimer();
      submitExam(true);
      return;
    }
    var h = Math.floor(left / 3600000);
    var m = Math.floor((left % 3600000) / 60000);
    var s = Math.floor((left % 60000) / 1000);
    els.timer.textContent = pad(h) + ":" + pad(m) + ":" + pad(s);
    els.timer.classList.toggle("is-warn", left < 10 * 60 * 1000);
  }

  /* ---------- 考试渲染 ---------- */
  function renderQuestion() {
    var q = PAPER[session.current];
    if (!q) return;
    els.meta.textContent = qTitle(q, session.current);
    els.stem.innerHTML = q.stem;
    els.area.innerHTML = "";

    if (q.type === "single" || q.type === "multi") renderOptions(q);
    else if (q.type === "fill") renderFill(q);
    else renderSolve(q);

    renderSheet();
    els.prev.disabled = session.current === 0;
    els.next.textContent =
      session.current === PAPER.length - 1 ? "最后一题" : "下一题";
    els.next.disabled = session.current === PAPER.length - 1;
  }

  function renderOptions(q) {
    var picked = session.answers[q.id] || [];
    q.options.forEach(function (text, i) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      if (picked.indexOf(i) >= 0) btn.classList.add("is-picked");
      btn.innerHTML =
        "<span class='opt-key'>" + "ABCD"[i] + "</span><span>" + text + "</span>";
      btn.addEventListener("click", function () {
        var cur = session.answers[q.id] || [];
        var at = cur.indexOf(i);
        if (q.type === "single") {
          session.answers[q.id] = at >= 0 ? [] : [i];
        } else if (at >= 0) {
          cur.splice(at, 1);
          session.answers[q.id] = cur;
        } else {
          cur.push(i);
          session.answers[q.id] = cur;
        }
        saveSession();
        renderQuestion();
      });
      els.area.appendChild(btn);
    });
    var hint = document.createElement("p");
    hint.className = "muted mock-hint";
    hint.textContent =
      q.type === "multi"
        ? "多选题：全对得 6 分，对而不全得 3 分，有错选得 0 分。"
        : "单选题：答对得 5 分，答错或不答得 0 分。";
    els.area.appendChild(hint);
  }

  function renderFill(q) {
    var wrap = document.createElement("div");
    wrap.className = "mock-fill";
    var input = document.createElement("input");
    input.type = "text";
    input.className = "input";
    input.id = "mock-fill-input";
    input.setAttribute("aria-label", "填写答案");
    input.placeholder = "在此填写答案（支持全角/半角）";
    input.value = session.answers[q.id] || "";
    input.addEventListener("input", function () {
      session.answers[q.id] = input.value;
      saveSession();
      renderSheet();
    });
    wrap.appendChild(input);
    els.area.appendChild(wrap);
    var hint = document.createElement("p");
    hint.className = "muted mock-hint";
    hint.textContent = "填空题：答案正确得 5 分，错误或不答得 0 分。";
    els.area.appendChild(hint);
    setTimeout(function () { input.focus(); }, 0);
  }

  function renderSolve(q) {
    var saved = session.answers[q.id] || [];
    var list = document.createElement("div");
    list.className = "rubric";
    var head = document.createElement("p");
    head.className = "muted";
    head.textContent = "作答后交卷时，对照参考答案按评分点自评（勾选你拿到的步骤分）。";
    list.appendChild(head);

    q.points.forEach(function (pt, i) {
      var row = document.createElement("label");
      row.className = "rubric-row";
      var cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = saved.indexOf(i) >= 0;
      cb.addEventListener("change", function () {
        var cur = session.answers[q.id] || [];
        var at = cur.indexOf(i);
        if (cb.checked && at < 0) cur.push(i);
        if (!cb.checked && at >= 0) cur.splice(at, 1);
        session.answers[q.id] = cur;
        saveSession();
        renderSheet();
        updateSolveTotal();
      });
      var txt = document.createElement("span");
      txt.className = "rubric-text";
      txt.innerHTML = pt.t + " <b class='rubric-score'>+" + pt.s + "</b>";
      row.appendChild(cb);
      row.appendChild(txt);
      list.appendChild(row);
    });

    var total = document.createElement("p");
    total.className = "rubric-total";
    total.id = "mock-rubric-total";
    list.appendChild(total);
    els.area.appendChild(list);
    updateSolveTotal();
  }

  function updateSolveTotal() {
    var el = document.getElementById("mock-rubric-total");
    if (!el) return;
    var q = PAPER[session.current];
    var got = solveScore(q);
    el.textContent = "自评得分：" + got + " / " + q.max + " 分";
  }

  function solveScore(q) {
    var saved = session.answers[q.id] || [];
    var sum = 0;
    q.points.forEach(function (pt, i) {
      if (saved.indexOf(i) >= 0) sum += pt.s;
    });
    return Math.min(sum, q.max);
  }

  /* ---------- 答题卡 ---------- */
  function renderSheet() {
    if (!els.sheet) return;
    els.sheet.innerHTML = "";
    PAPER.forEach(function (q, i) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sheet-cell" + (answered(q) ? " is-done" : "") +
        (i === session.current ? " is-current" : "");
      btn.textContent = String(i + 1);
      btn.setAttribute("aria-label", "跳到第 " + (i + 1) + " 题");
      btn.addEventListener("click", function () {
        session.current = i;
        saveSession();
        renderQuestion();
      });
      els.sheet.appendChild(btn);
    });
  }

  /* ---------- 判分 ---------- */
  function gradeObjective(q, picked) {
    if (!picked || !picked.length) return 0;
    if (q.type === "single") {
      return picked.length === 1 && picked[0] === q.answer[0] ? q.max : 0;
    }
    // multi：全对满分、对而不全一半、错选 0
    var wrong = picked.some(function (i) { return q.answer.indexOf(i) < 0; });
    if (wrong) return 0;
    var all = picked.length === q.answer.length;
    return all ? q.max : q.max / 2;
  }

  function gradeFill(q, text) {
    if (!text) return 0;
    var norm = GK.normalizeAnswer(text);
    var hit = (q.accept || []).some(function (a) {
      return GK.normalizeAnswer(a) === norm;
    });
    return hit ? q.max : 0;
  }

  function submitExam(auto) {
    if (!session || session.submitted) return;
    if (!auto) {
      var ok = window.confirm(
        "确认交卷？未作答的题目按 0 分计。交卷后不可修改。"
      );
      if (!ok) return;
    }
    session.submitted = true;
    saveSession();
    stopTimer();
    gradeAndReport();
  }

  function gradeAndReport() {
    var byTopic = {};
    var wrongList = [];
    var total = 0;
    var wrongObjective = 0;

    PAPER.forEach(function (q, i) {
      var got;
      if (q.type === "single" || q.type === "multi") {
        got = gradeObjective(q, session.answers[q.id]);
        if (got < q.max) {
          wrongObjective++;
          GK.addMistake(q, "mock");
        }
      } else if (q.type === "fill") {
        got = gradeFill(q, session.answers[q.id]);
        if (got < q.max) {
          wrongObjective++;
          GK.addMistake(q, "mock");
        }
      } else {
        got = solveScore(q);
      }
      total += got;

      if (!byTopic[q.topic]) byTopic[q.topic] = { got: 0, max: 0 };
      byTopic[q.topic].got += got;
      byTopic[q.topic].max += q.max;

      var full = got >= q.max;
      GK.recordStat(q.topic, q.type === "solve" ? got >= q.max * 0.8 : full);

      if (got < q.max) {
        wrongList.push({ q: q, idx: i, got: got });
      }
    });

    // 最佳成绩
    var best = GK.readJSON(GK.KEYS.mockBest, null);
    var attempts = GK.readJSON(GK.KEYS.mockAttempts, 0) + 1;
    var isRecord = !best || total > best;
    if (isRecord) GK.writeJSON(GK.KEYS.mockBest, total);
    GK.writeJSON(GK.KEYS.mockAttempts, attempts);

    renderReport(total, byTopic, wrongList, best, isRecord, attempts, wrongObjective);
    clearSession();
  }

  function renderReport(total, byTopic, wrongList, best, isRecord, attempts, wrongObjective) {
    els.exam.style.display = "none";
    if (els.intro) els.intro.style.display = "none";
    els.report.style.display = "";
    els.report.classList.add("show");

    els.score.innerHTML = total + " <small>/ 150</small>";

    var msg;
    if (total >= 140) msg = "顶尖状态 —— 维持这个节奏。";
    else if (total >= 120) msg = "高分段，把丢分点按考点归因。";
    else if (total >= 90) msg = "中档达标，错题已按考点进入专项训练题库。";
    else msg = "先攻基础题与中档题，回「专项训练」按考点刷。";

    els.scoreLog.textContent =
      msg + "　|　历史最佳 " +
      (isRecord ? total : best === null ? total : best) +
      " / 150（已考 " + attempts + " 次）" + (isRecord ? "　★ 新纪录" : "") +
      "　|　客观题错 " + wrongObjective + " 题已进错题本";

    // 分专题明细
    els.breakdown.innerHTML = "";
    window.GK.TOPICS.forEach(function (t) {
      var b = byTopic[t.id];
      if (!b) return;
      var row = document.createElement("div");
      row.className = "mastery-row";
      var pct = Math.round((b.got / b.max) * 100);
      row.innerHTML =
        "<span class='mastery-name'>" + t.id + " " + t.name + "</span>" +
        "<span class='progress-meter mastery-meter'><span class='progress-fill' style='width:" +
        pct + "%'></span></span>" +
        "<span class='mastery-stat'>" + b.got + "/" + b.max + "</span>";
      els.breakdown.appendChild(row);
    });

    // 得分不足题明细
    els.details.innerHTML = "";
    if (!wrongList.length) {
      els.details.innerHTML = "<p class='muted'>全部题目拿满分，完美！</p>";
    } else {
      wrongList.forEach(function (item) {
        var q = item.q;
        var box = document.createElement("div");
        box.className = "mock-detail";
        var body =
          "<div class='mock-detail-head'><span class='tag tag-mini'>" +
          qTitle(q, item.idx) + "</span><span class='mock-detail-score'>得 " +
          item.got + " / " + q.max + "</span></div>" +
          "<div class='mock-detail-stem'>" + q.stem + "</div>";
        if (q.type === "single" || q.type === "multi") {
          body +=
            "<div class='muted'>正确答案：" +
            q.answer.map(function (i) { return "ABCD"[i]; }).join("") +
            "</div><div>" + q.explain + "</div>";
        } else if (q.type === "fill") {
          body +=
            "<div class='muted'>参考答案：" + (q.accept || []).join(" / ") +
            "</div><div>" + q.explain + "</div>";
        } else {
          body += "<div class='mock-ref'>" + q.ref + "</div>";
        }
        if (q.type !== "solve") {
          body +=
            "<a class='btn btn-ghost btn-mini' href='training.html?topic=" +
            q.topic + "&kp=" + q.kp + "'>练同类题 →</a>";
        }
        box.innerHTML = body;
        els.details.appendChild(box);
      });
    }

    if (els.retry) {
      els.retry.textContent = "再考一次";
      els.retry.focus();
    }
  }

  /* ---------- 启动流程 ---------- */
  function showExam() {
    if (els.intro) els.intro.style.display = "none";
    els.report.style.display = "none";
    els.report.classList.remove("show");
    els.exam.style.display = "";
    els.timer.classList.remove("is-over", "is-warn");
    startTimer();
    renderQuestion();
  }

  function bind() {
    if (els.start) {
      els.start.addEventListener("click", function () {
        session = newSession();
        saveSession();
        showExam();
      });
    }
    if (els.resume) {
      els.resume.addEventListener("click", function () {
        showExam();
      });
    }
    if (els.prev) {
      els.prev.addEventListener("click", function () {
        if (session.current > 0) {
          session.current--;
          saveSession();
          renderQuestion();
        }
      });
    }
    if (els.next) {
      els.next.addEventListener("click", function () {
        if (session.current < PAPER.length - 1) {
          session.current++;
          saveSession();
          renderQuestion();
        }
      });
    }
    if (els.submit) {
      els.submit.addEventListener("click", function () { submitExam(false); });
    }
    if (els.retry) {
      els.retry.addEventListener("click", function () {
        session = newSession();
        saveSession();
        showExam();
      });
    }
    window.addEventListener("beforeunload", saveSession);
  }

  function init() {
    bind();
    var saved = loadSession();
    if (saved && !saved.submitted) {
      session = saved;
      if (els.resume) {
        els.resume.hidden = false;
        var left = Math.max(0, session.endTs - Date.now());
        var m = Math.floor(left / 60000);
        var s = Math.floor((left % 60000) / 1000);
        els.resume.textContent =
          "检测到未完成的考试（剩余 " + pad(m) + ":" + pad(s) + "），点击继续";
      }
      if (left0(saved)) {
        // 已超时：直接按剩余作答交卷
        session.submitted = false;
        submitExam(true);
      }
    } else if (saved && saved.submitted) {
      clearSession();
    }
  }

  function left0(s) {
    return s.endTs - Date.now() <= 0;
  }

  init();
})();
