/* 高考数学满分宝典 · 每日一练
   题库 + 按日期轮换抽题 + 判分讲解 + 最佳成绩记录（localStorage）。
   无外部依赖；纯静态站点可离线使用。 */
(function () {
  "use strict";

  var STORE_BEST = "gkbaodian:quiz-best";
  var STORE_ATTEMPTS = "gkbaodian:quiz-attempts";
  var DAILY_COUNT = 5; // 每日一练题量

  /* ---------- 题库 ----------
     type: "single" 单选 | "multi" 多选
     answer: 正确选项下标数组
     explain: 判分后展示的讲解 */
  var BANK = [
    {
      id: "func-min",
      topic: "函数与导数",
      type: "single",
      stem: "函数 <span class='mono'>f(x) = e<sup>x</sup> − x</span> 的最小值是（　）",
      options: ["0", "1", "−1", "e"],
      answer: [1],
      explain: "求导：<span class='mono'>f′(x) = e<sup>x</sup> − 1</span>，令其为 0 得 <span class='mono'>x = 0</span>。当 <span class='mono'>x &lt; 0</span> 时导数为负、<span class='mono'>x &gt; 0</span> 时为正，故 <span class='mono'>x = 0</span> 是极小值点也是最小值点，<span class='mono'>f(0) = 1</span>。"
    },
    {
      id: "sin75",
      topic: "三角函数",
      type: "single",
      stem: "<span class='mono'>sin 75°</span> 的值是（　）",
      options: ["(√6 + √2) / 4", "(√6 − √2) / 4", "(√2 + 1) / 4", "√3 / 2"],
      answer: [0],
      explain: "拆角：<span class='mono'>sin 75° = sin(45° + 30°) = sin45°cos30° + cos45°sin30° = (√2/2)(√3/2) + (√2/2)(1/2) = (√6 + √2) / 4</span>。看到 75°、15° 一律拆成 45° ± 30°。"
    },
    {
      id: "ap-sum",
      topic: "数列",
      type: "single",
      stem: "等差数列 <span class='mono'>{a<sub>n</sub>}</span> 中，<span class='mono'>a<sub>1</sub> = 1</span>，<span class='mono'>d = 2</span>，则前 10 项和 <span class='mono'>S<sub>10</sub></span> =（　）",
      options: ["90", "100", "110", "120"],
      answer: [1],
      explain: "<span class='mono'>S<sub>10</sub> = 10a<sub>1</sub> + 10×9/2 × d = 10 + 90 = 100</span>。也可先求 <span class='mono'>a<sub>10</sub> = 19</span>，再用 <span class='mono'>S<sub>10</sub> = 10(a<sub>1</sub> + a<sub>10</sub>)/2 = 100</span>。"
    },
    {
      id: "cube-sphere",
      topic: "立体几何",
      type: "single",
      stem: "棱长为 1 的正方体，其外接球的表面积是（　）",
      options: ["π", "2π", "3π", "4π"],
      answer: [2],
      explain: "正方体的外接球直径等于体对角线 <span class='mono'>√(1²+1²+1²) = √3</span>，故 <span class='mono'>2R = √3</span>，<span class='mono'>S = 4πR² = 4π × 3/4 = 3π</span>。"
    },
    {
      id: "ellipse-e",
      topic: "解析几何",
      type: "single",
      stem: "椭圆 <span class='mono'>x²/4 + y²/3 = 1</span> 的离心率是（　）",
      options: ["1/4", "1/2", "√3/2", "3/4"],
      answer: [1],
      explain: "<span class='mono'>a² = 4，b² = 3</span>，故 <span class='mono'>c² = a² − b² = 1</span>，<span class='mono'>e = c/a = 1/2</span>。离心率永远记住 <span class='mono'>e = c/a</span>，先算 <span class='mono'>c</span> 再相除。"
    },
    {
      id: "dice7",
      topic: "概率统计",
      type: "single",
      stem: "同时抛掷两枚均匀骰子，点数之和为 7 的概率是（　）",
      options: ["1/6", "1/9", "5/36", "1/12"],
      answer: [0],
      explain: "样本空间共 <span class='mono'>6 × 6 = 36</span> 种等可能结果；和为 7 的有 <span class='mono'>(1,6)(2,5)(3,4)(4,3)(5,2)(6,1)</span> 共 6 种，概率 <span class='mono'>6/36 = 1/6</span>。"
    },
    {
      id: "basic-ineq",
      topic: "不等式",
      type: "single",
      stem: "已知 <span class='mono'>a &gt; 0，b &gt; 0，a + b = 1</span>，则 <span class='mono'>1/a + 1/b</span> 的最小值是（　）",
      options: ["2", "3", "4", "8"],
      answer: [2],
      explain: "<span class='mono'>1/a + 1/b = (a+b)(1/a+1/b) = 2 + b/a + a/b ≥ 2 + 2 = 4</span>（基本不等式），当且仅当 <span class='mono'>a = b = 1/2</span> 取等。条件求最值优先考虑「乘 1 法」。"
    },
    {
      id: "tangent",
      topic: "函数与导数",
      type: "single",
      stem: "曲线 <span class='mono'>y = x<sup>3</sup></span> 在点 <span class='mono'>(1, 1)</span> 处切线的斜率是（　）",
      options: ["1", "2", "3", "6"],
      answer: [2],
      explain: "<span class='mono'>y′ = 3x²</span>，代入 <span class='mono'>x = 1</span> 得斜率 3。导数的几何意义：该点切线斜率。"
    },
    {
      id: "vector-dot",
      topic: "平面向量",
      type: "single",
      stem: "已知向量 <span class='mono'>a = (1, 2)，b = (2, −1)</span>，则 <span class='mono'>a · b</span> =（　）",
      options: ["0", "1", "2", "4"],
      answer: [0],
      explain: "<span class='mono'>a · b = 1×2 + 2×(−1) = 0</span>。数量积为 0 说明两向量垂直——这道题常作为「垂直」的快速判定。"
    },
    {
      id: "pyramid-h",
      topic: "立体几何",
      type: "single",
      stem: "正四棱锥底面边长为 2，侧棱长为 <span class='mono'>√5</span>，则它的高是（　）",
      options: ["1", "√2", "√3", "2"],
      answer: [2],
      explain: "底面正方形对角线的一半为 <span class='mono'>√2</span>，由勾股关系 <span class='mono'>h² = (√5)² − (√2)² = 3</span>，故 <span class='mono'>h = √3</span>。正棱锥的高、侧棱、底面外接圆半径构成直角三角形。"
    },
    {
      id: "complex-mod",
      topic: "复数",
      type: "single",
      stem: "复数 <span class='mono'>z = (1 + i) / (1 − i)</span> 的模 <span class='mono'>|z|</span> =（　）",
      options: ["0", "1", "√2", "2"],
      answer: [1],
      explain: "分子分母同乘共轭：<span class='mono'>z = (1+i)² / 2 = (1 + 2i − 1)/2 = i</span>，故 <span class='mono'>|z| = 1</span>。也可直接用模的运算：<span class='mono'>|z| = |1+i| / |1−i| = √2/√2 = 1</span>。"
    },
    {
      id: "sufficient",
      topic: "常用逻辑",
      type: "single",
      stem: "「<span class='mono'>x &gt; 1</span>」是「<span class='mono'>x² &gt; 1</span>」的（　）",
      options: ["充分不必要条件", "必要不充分条件", "充要条件", "既不充分也不必要条件"],
      answer: [0],
      explain: "<span class='mono'>x &gt; 1 ⇒ x² &gt; 1</span> 成立（充分）；但 <span class='mono'>x² &gt; 1</span> 还允许 <span class='mono'>x &lt; −1</span>，推不出 <span class='mono'>x &gt; 1</span>（不必要）。结论：充分不必要。"
    },
    {
      id: "sin-props",
      topic: "三角函数",
      type: "multi",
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
      id: "ap-general",
      topic: "数列",
      type: "multi",
      stem: "已知数列 <span class='mono'>{a<sub>n</sub>}</span> 满足 <span class='mono'>a<sub>n</sub> = 2n − 3</span>（<span class='mono'>n ∈ N*</span>），下列说法正确的有（　）",
      options: [
        "是等差数列，公差为 2",
        "前 n 项和 <span class='mono'>S<sub>n</sub> = n² − 2n</span>",
        "数列中存在值为 0 的项",
        "<span class='mono'>a<sub>1</sub> = 1</span>"
      ],
      answer: [0, 1],
      explain: "A 对：<span class='mono'>a<sub>n+1</sub> − a<sub>n</sub> = 2</span> 为常数，是公差 2 的等差数列；B 对：<span class='mono'>S<sub>n</sub> = n(a<sub>1</sub> + a<sub>n</sub>)/2 = n(−1 + 2n − 3)/2 = n(n − 2) = n² − 2n</span>；C 错：令 <span class='mono'>2n − 3 = 0</span> 得 <span class='mono'>n = 1.5</span>，不是正整数，数列中没有 0；D 错：<span class='mono'>a<sub>1</sub> = 2 − 3 = −1</span>。"
    }
  ];

  /* ---------- 按日期确定性抽题 ---------- */
  function daySeed() {
    var d = new Date();
    var key = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
    return key;
  }

  function pickDaily() {
    var seed = daySeed();
    // 线性同余生成当日随机流
    var s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    function next() {
      s = (s * 48271) % 2147483647;
      return s;
    }

    var singles = BANK.filter(function (q) { return q.type !== "multi"; });
    var multis = BANK.filter(function (q) { return q.type === "multi"; });
    var picked = [];

    // 每日题组保证含 1 道多选（多选策略需要天天练）
    if (multis.length) {
      picked.push(multis[next() % multis.length]);
    }
    var need = DAILY_COUNT - picked.length;
    for (var i = 0; i < need && singles.length; i++) {
      var idx = next() % singles.length;
      picked.push(singles[idx]);
      singles.splice(idx, 1);
    }

    // Fisher–Yates 洗牌（同一随机流）
    for (var j = picked.length - 1; j > 0; j--) {
      var k = next() % (j + 1);
      var tmp = picked[j];
      picked[j] = picked[k];
      picked[k] = tmp;
    }
    return picked;
  }

  /* ---------- 存储 ---------- */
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

  /* ---------- 判分 ---------- */
  function grade(question, picked) {
    if (!picked.length) return 0;
    var right = 0;
    var wrong = 0;
    question.answer.forEach(function (i) {
      if (picked.indexOf(i) >= 0) right++;
    });
    picked.forEach(function (i) {
      if (question.answer.indexOf(i) < 0) wrong++;
    });
    if (wrong > 0) return 0;
    if (right === question.answer.length) return 1;
    return right > 0 ? 0.5 : 0; // 选对但不全：一半分
  }

  function isFullyCorrect(question, picked) {
    if (picked.length !== question.answer.length) return false;
    return question.answer.every(function (i) {
      return picked.indexOf(i) >= 0;
    });
  }

  /* ---------- 渲染 ---------- */
  var questions = pickDaily();
  var current = 0;
  var score = 0;
  var picked = [];
  var answered = false;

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

  if (!els.stem) return; // 非训练页直接退出

  function fmt(n) {
    return Number.isInteger(n) ? String(n) : n.toFixed(1);
  }

  function renderQuestion() {
    var q = questions[current];
    answered = false;
    picked = [];

    els.topic.textContent = q.topic;
    els.type.textContent = q.type === "multi" ? "多选题" : "单选题";
    els.type.className = "tag " + (q.type === "multi" ? "tag-gold" : "");
    els.counter.textContent = "第 " + (current + 1) + " / " + questions.length + " 题";
    els.bar.style.width = (current / questions.length) * 100 + "%";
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
  }

  function onPick(i, btn) {
    if (answered) return;
    var q = questions[current];

    if (q.type === "multi") {
      var at = picked.indexOf(i);
      if (at >= 0) picked.splice(at, 1);
      else picked.push(i);
      btn.classList.toggle("is-picked", picked.indexOf(i) >= 0);
      return;
    }

    // 单选：立即判分
    picked = [i];
    answered = true;
    var got = grade(q, picked);
    score += got;
    paintAnswer(q);
    showFeedback(q, got, isFullyCorrect(q, picked));
    els.bar.style.width = ((current + 1) / questions.length) * 100 + "%";
    els.next.style.display = "inline-flex";
  }

  function confirmMulti() {
    if (answered || !picked.length) return;
    var q = questions[current];
    answered = true;
    picked.sort(function (a, b) { return a - b; });
    var got = grade(q, picked);
    score += got;
    paintAnswer(q);
    showFeedback(q, got, isFullyCorrect(q, picked));
    els.bar.style.width = ((current + 1) / questions.length) * 100 + "%";
    els.next.style.display = "inline-flex";
  }

  function paintAnswer(q) {
    var buttons = els.options.querySelectorAll(".quiz-option");
    buttons.forEach(function (btn, i) {
      btn.disabled = true;
      if (q.answer.indexOf(i) >= 0) {
        btn.classList.add("is-right");
      } else if (picked.indexOf(i) >= 0) {
        btn.classList.add("is-wrong");
      } else {
        btn.classList.add("is-dim");
      }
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

    var best = readJSON(STORE_BEST, null);
    var attempts = readJSON(STORE_ATTEMPTS, 0) + 1;
    var isRecord = !best || score > best;
    if (isRecord) writeJSON(STORE_BEST, score);
    writeJSON(STORE_ATTEMPTS, attempts);

    var msg;
    if (score === questions.length) msg = "满分！这就是目标状态。";
    else if (score >= questions.length - 1) msg = "接近满分，把错题归因记下来。";
    else if (score >= questions.length * 0.6) msg = "中档稳定，下一步攻正确率到 90%+。";
    else msg = "别急：回「知识体系」补对应专题，再来一轮。";

    var bestNow = isRecord ? score : best;
    els.scoreLog.textContent =
      msg + "　|　历史最佳 " + fmt(bestNow) + "/" + questions.length +
      "（已练 " + attempts + " 次）" + (isRecord ? "　★ 新纪录" : "");
    els.retry.focus();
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
    current = 0;
    score = 0;
    questions = pickDaily();
    els.result.classList.remove("show");
    els.body.style.display = "";
    renderQuestion();
  }

  // 多选题的「确认」按钮：动态注入
  var confirmBtn = document.createElement("button");
  confirmBtn.type = "button";
  confirmBtn.className = "btn btn-primary";
  confirmBtn.id = "quiz-confirm";
  confirmBtn.textContent = "确认答案";
  confirmBtn.style.display = "none";

  var originalRender = renderQuestion;
  renderQuestion = function () {
    originalRender();
    if (questions[current].type === "multi") {
      confirmBtn.style.display = "inline-flex";
      confirmBtn.disabled = true;
      els.next.insertAdjacentElement("beforebegin", confirmBtn);
    } else {
      confirmBtn.style.display = "none";
    }
  };

  confirmBtn.addEventListener("click", confirmMulti);
  els.options.addEventListener("click", function () {
    if (questions[current].type === "multi" && !answered) {
      confirmBtn.disabled = picked.length === 0;
    }
  });
  els.next.addEventListener("click", next);
  els.retry.addEventListener("click", retry);

  renderQuestion();
})();
