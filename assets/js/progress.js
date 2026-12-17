/* 高考数学满分宝典 · 学习进度追踪
   勾选状态存入 localStorage（键前缀 gkbaodian:），刷新不丢。
   任务清单定义在 HTML 的 data 属性中，增删任务只需改 HTML。 */
(function () {
  "use strict";

  var STORE_KEY = "gkbaodian:checklist:v1";

  var panel = document.getElementById("progress-panel");
  if (!panel) return;

  var boxes = Array.prototype.slice.call(
    panel.querySelectorAll("input[type='checkbox'][data-task]")
  );
  var fill = document.getElementById("progress-fill");
  var doneEl = document.getElementById("progress-done");
  var totalEl = document.getElementById("progress-total");
  var resetBtn = document.getElementById("progress-reset");

  function read() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function write(state) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch (e) {
      /* 隐私模式：仅本次会话有效 */
    }
  }

  function render() {
    var done = boxes.filter(function (b) { return b.checked; }).length;
    var total = boxes.length;
    var pct = total ? Math.round((done / total) * 100) : 0;
    if (fill) fill.style.width = pct + "%";
    if (doneEl) doneEl.textContent = done;
    if (totalEl) totalEl.textContent = total;
    var pctEl = document.getElementById("progress-pct");
    if (pctEl) pctEl.textContent = pct + "%";
  }

  // 恢复
  var state = read();
  boxes.forEach(function (b) {
    b.checked = !!state[b.dataset.task];
    b.addEventListener("change", function () {
      var s = read();
      s[b.dataset.task] = b.checked;
      write(s);
      render();
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      if (!confirm("确定清空全部进度记录？此操作不可恢复。")) return;
      boxes.forEach(function (b) { b.checked = false; });
      write({});
      render();
    });
  }

  render();
})();
