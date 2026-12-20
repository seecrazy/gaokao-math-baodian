/* 高考数学满分宝典 · 草稿纸（手绘画板 + 数学符号插入）
   职责：右下角浮动草稿面板——pointer 手绘画线（画笔/橡皮/三色/两档粗细/撤销/清空），
   笔画与文字便签以矢量形式持久化到 localStorage（归一化坐标，窗口缩放重放不失真）；
   数学符号一键插入：优先页面聚焦的文本输入框（如模考填空），否则插入面板便签。
   注入式 DOM，8 个页面共用本脚本；无外部依赖。 */
(function () {
  "use strict";

  var KEY = "gkbaodian:scratch:v1";
  var MAX_STROKES = 800; // 笔画上限：超出丢弃最老笔迹，防止撑爆 localStorage

  var COLORS = [
    { hex: "#14293d", name: "蓝黑墨水" },
    { hex: "#1f5f9e", name: "蓝墨水" },
    { hex: "#c0453c", name: "红笔" }
  ];
  var WIDTHS = [2, 5];

  var SYMBOL_GROUPS = [
    { name: "运算", items: ["±", "×", "÷", "−", "≈", "≠", "≤", "≥", "∞", "∝"] },
    { name: "根式指数", items: ["√", "∛", "²", "³", "₁", "₂", "/"] },
    { name: "希腊字母", items: ["π", "θ", "α", "β", "γ", "λ", "μ", "ω", "δ", "φ"] },
    { name: "集合逻辑", items: ["∈", "∉", "⊂", "⊆", "∪", "∩", "⇒", "⇔"] },
    { name: "几何其他", items: ["∠", "⊥", "∥", "≌", "△", "°", "∵", "∴"] }
  ];

  // ---- 状态 ----
  var strokes = []; // [{c:颜色, w:粗细, e:0|1橡皮, p:[nx,ny,…]}] 坐标归一化到 0..1
  var tool = "pen";
  var colorIdx = 0;
  var widthIdx = 0;
  var drawing = false;
  var active = null; // 正在画的笔画
  var lastInput = null; // 最近聚焦的文本输入框（符号插入的默认目标）

  // ---- DOM ----
  var fab, panel, canvas, ctx, note, closeBtn, hintEl;
  var penBtn, eraserBtn, undoBtn, clearBtn;

  function isTexty(el) {
    return (
      !!el &&
      (el.tagName === "TEXTAREA" ||
        (el.tagName === "INPUT" && (el.type === "text" || el.type === "")))
    );
  }

  // ---- 画布渲染 ----
  function paintStroke(s, w, h) {
    var p = s.p;
    if (!p || p.length < 2) return;
    ctx.save();
    if (s.e) ctx.globalCompositeOperation = "destination-out";
    ctx.strokeStyle = COLORS[s.c] ? COLORS[s.c].hex : COLORS[0].hex;
    ctx.lineWidth = WIDTHS[s.w] || WIDTHS[0];
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(p[0] * w, p[1] * h);
    if (p.length === 2) {
      ctx.lineTo(p[0] * w + 0.01, p[1] * h); // 单点：画一个圆点
    } else {
      for (var i = 2; i < p.length; i += 2) ctx.lineTo(p[i] * w, p[i + 1] * h);
    }
    ctx.stroke();
    ctx.restore();
  }

  function redrawAll() {
    var rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    ctx.clearRect(0, 0, rect.width, rect.height);
    for (var i = 0; i < strokes.length; i++) paintStroke(strokes[i], rect.width, rect.height);
  }

  // 增量：只画当前笔画的最后一段（mousemove 高频路径，避免全量重放）
  function paintTail(s) {
    var rect = canvas.getBoundingClientRect();
    var p = s.p;
    var n = p.length;
    if (n < 2) return;
    ctx.save();
    if (s.e) ctx.globalCompositeOperation = "destination-out";
    ctx.strokeStyle = COLORS[s.c] ? COLORS[s.c].hex : COLORS[0].hex;
    ctx.lineWidth = WIDTHS[s.w] || WIDTHS[0];
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    if (n === 2) {
      ctx.moveTo(p[0] * rect.width, p[1] * rect.height);
      ctx.lineTo(p[0] * rect.width + 0.01, p[1] * rect.height);
    } else {
      ctx.moveTo(p[n - 4] * rect.width, p[n - 3] * rect.height);
      ctx.lineTo(p[n - 2] * rect.width, p[n - 1] * rect.height);
    }
    ctx.stroke();
    ctx.restore();
  }

  function fitCanvas() {
    var dpr = window.devicePixelRatio || 1;
    var rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    redrawAll();
  }

  // ---- 持久化 ----
  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify({ v: 1, s: strokes, n: note.value }));
    } catch (err) {
      /* 存储满/禁用：静默降级，不阻塞书写 */
    }
  }

  function validStroke(s) {
    return !!s && Array.isArray(s.p) && s.p.length >= 2 && typeof s.p[0] === "number";
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return;
      var data = JSON.parse(raw);
      if (data && Array.isArray(data.s)) strokes = data.s.filter(validStroke);
      if (data && typeof data.n === "string") note.value = data.n;
    } catch (err) {
      strokes = [];
    }
  }

  var noteTimer = 0;
  function saveNoteSoon() {
    window.clearTimeout(noteTimer);
    noteTimer = window.setTimeout(save, 400);
  }

  // ---- 绘制交互 ----
  function pointOf(e) {
    var rect = canvas.getBoundingClientRect();
    return [(e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height];
  }

  function onDown(e) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (!e.isPrimary) return; // 多指只响应第一根
    e.preventDefault();
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch (err) { /* 个别浏览器不支持：忽略 */ }
    drawing = true;
    active = {
      c: colorIdx,
      w: widthIdx,
      e: tool === "eraser" ? 1 : 0,
      p: pointOf(e)
    };
    strokes.push(active);
    paintTail(active);
  }

  function onMove(e) {
    if (!drawing || !active) return;
    var p = pointOf(e);
    var last = active.p.length;
    if (Math.abs(p[0] - active.p[last - 2]) < 0.002 && Math.abs(p[1] - active.p[last - 1]) < 0.002) {
      return;
    }
    active.p.push(p[0], p[1]);
    paintTail(active);
  }

  function onUp() {
    if (!drawing) return;
    drawing = false;
    active = null;
    if (strokes.length > MAX_STROKES) {
      strokes.splice(0, strokes.length - MAX_STROKES);
      if (hintEl) hintEl.textContent = "笔迹已达上限，最早的笔迹被自动丢弃。";
    }
    save();
  }

  // ---- 符号插入 ----
  function insertSymbol(ch) {
    var target = null;
    if (lastInput && document.contains(lastInput) && isTexty(lastInput)) {
      target = lastInput;
    } else if (isTexty(document.activeElement)) {
      target = document.activeElement;
    } else {
      openPanel();
      target = note;
    }
    target.focus();
    var start = typeof target.selectionStart === "number" ? target.selectionStart : target.value.length;
    var end = typeof target.selectionEnd === "number" ? target.selectionEnd : start;
    if (typeof target.setRangeText === "function") {
      target.setRangeText(ch, start, end, "end");
    } else {
      target.value = target.value.slice(0, start) + ch + target.value.slice(end);
    }
    // 触发 input 事件：模考填空靠它保存答案、便签靠它触发自动保存
    target.dispatchEvent(new Event("input", { bubbles: true }));
  }

  // ---- 面板开关 ----
  function openPanel() {
    panel.hidden = false;
    fab.setAttribute("aria-expanded", "true");
    fitCanvas();
    closeBtn.focus();
  }

  function closePanel() {
    panel.hidden = true;
    fab.setAttribute("aria-expanded", "false");
    fab.focus();
  }

  // ---- 构建 DOM ----
  function build() {
    var html =
      '<button type="button" class="scratch-fab" id="scratch-fab" aria-expanded="false" aria-controls="scratch-panel">草稿纸</button>' +
      '<section class="scratch-panel" id="scratch-panel" role="dialog" aria-label="草稿纸" hidden>' +
      '<div class="scratch-head"><strong>草稿纸</strong><div class="scratch-tools">' +
      '<button type="button" class="scratch-chip" data-tool="pen" aria-pressed="true">画笔</button>' +
      '<button type="button" class="scratch-chip" data-tool="eraser" aria-pressed="false">橡皮</button>';
    for (var i = 0; i < COLORS.length; i++) {
      html +=
        '<button type="button" class="scratch-chip scratch-swatch" data-color="' + i + '"' +
        ' aria-pressed="' + (i === 0 ? "true" : "false") + '"' +
        ' aria-label="笔色：' + COLORS[i].name + '"' +
        ' style="background:' + COLORS[i].hex + '"></button>';
    }
    html +=
      '<button type="button" class="scratch-chip" data-width="0" aria-pressed="true">细</button>' +
      '<button type="button" class="scratch-chip" data-width="1" aria-pressed="false">粗</button>' +
      '<button type="button" class="scratch-chip" data-act="undo">撤销</button>' +
      '<button type="button" class="scratch-chip" data-act="clear">清空</button>' +
      "</div>" +
      '<button type="button" class="scratch-close" data-act="close" aria-label="关闭草稿纸">×</button></div>' +
      '<canvas class="scratch-canvas" id="scratch-canvas" aria-label="手绘画板：按住并拖动进行书写"></canvas>' +
      '<div class="scratch-symbols" role="group" aria-label="数学符号插入">';
    for (var g = 0; g < SYMBOL_GROUPS.length; g++) {
      var items = SYMBOL_GROUPS[g].items;
      for (var j = 0; j < items.length; j++) {
        html +=
          '<button type="button" class="scratch-chip" data-sym="' + items[j] + '"' +
          ' aria-label="插入 ' + items[j] + '">' + items[j] + "</button>";
      }
    }
    html +=
      "</div>" +
      '<textarea class="input scratch-note" id="scratch-note" rows="2"' +
      ' placeholder="文字便签：可打字，也可点上方符号插入（自动保存）"></textarea>' +
      '<p class="muted scratch-hint" id="scratch-hint">画笔自动保存到本机；点符号插入当前聚焦的输入框，无聚焦时插入便签。</p>' +
      "</section>";
    document.body.insertAdjacentHTML("beforeend", html);
  }

  function bind() {
    fab = document.getElementById("scratch-fab");
    panel = document.getElementById("scratch-panel");
    canvas = document.getElementById("scratch-canvas");
    note = document.getElementById("scratch-note");
    closeBtn = panel.querySelector(".scratch-close");
    hintEl = document.getElementById("scratch-hint");
    ctx = canvas.getContext("2d");
    penBtn = panel.querySelector('[data-tool="pen"]');
    eraserBtn = panel.querySelector('[data-tool="eraser"]');
    undoBtn = panel.querySelector('[data-act="undo"]');
    clearBtn = panel.querySelector('[data-act="clear"]');

    fab.addEventListener("click", function () {
      if (panel.hidden) openPanel();
      else closePanel();
    });

    panel.addEventListener("click", function (e) {
      var btn = e.target.closest("button");
      if (!btn) return;
      if (btn.dataset.tool) {
        tool = btn.dataset.tool;
        penBtn.setAttribute("aria-pressed", String(tool === "pen"));
        eraserBtn.setAttribute("aria-pressed", String(tool === "eraser"));
        return;
      }
      if (btn.dataset.color !== undefined) {
        colorIdx = Number(btn.dataset.color);
        tool = "pen"; // 上色即切回画笔
        penBtn.setAttribute("aria-pressed", "true");
        eraserBtn.setAttribute("aria-pressed", "false");
        panel.querySelectorAll("[data-color]").forEach(function (b) {
          b.setAttribute("aria-pressed", String(Number(b.dataset.color) === colorIdx));
        });
        return;
      }
      if (btn.dataset.width !== undefined) {
        widthIdx = Number(btn.dataset.width);
        panel.querySelectorAll("[data-width]").forEach(function (b) {
          b.setAttribute("aria-pressed", String(Number(b.dataset.width) === widthIdx));
        });
        return;
      }
      var act = btn.dataset.act;
      if (act === "undo") {
        if (!strokes.length) return;
        strokes.pop();
        redrawAll();
        save();
      } else if (act === "clear") {
        if (!strokes.length && !note.value) return;
        if (!window.confirm("清空草稿纸的全部笔迹与便签？")) return;
        strokes = [];
        note.value = "";
        redrawAll();
        save();
        if (hintEl) {
          hintEl.textContent = "画笔自动保存到本机；点符号插入当前聚焦的输入框，无聚焦时插入便签。";
        }
      } else if (act === "close") {
        closePanel();
      }
    });

    // 符号按钮：mousedown 时阻止抢焦点，保持输入框的光标位置
    panel.querySelectorAll("[data-sym]").forEach(function (btn) {
      btn.addEventListener("mousedown", function (ev) {
        ev.preventDefault();
      });
      btn.addEventListener("click", function () {
        insertSymbol(btn.dataset.sym);
      });
    });

    // 记录最近聚焦的文本输入框（模考填空、便签等）
    document.addEventListener("focusin", function (e) {
      if (isTexty(e.target)) lastInput = e.target;
    });

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);

    note.addEventListener("input", saveNoteSoon);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !panel.hidden) closePanel();
    });

    window.addEventListener("resize", function () {
      if (!panel.hidden) fitCanvas();
    });
  }

  build();
  bind();
  load();
})();
