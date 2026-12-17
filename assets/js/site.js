/* 高考数学满分宝典 · 公共脚本
   职责：移动端导航、当前页高亮、页脚年份。无外部依赖。 */
(function () {
  "use strict";

  // 移动端导航开合
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    // 点击链接后收起
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // 标记当前页（依据文件名，兼容 GitHub Pages 子路径）
  var here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".site-nav a").forEach(function (a) {
    var target = a.getAttribute("href");
    if (target === here || (here === "" && target === "index.html")) {
      a.setAttribute("aria-current", "page");
    }
  });

  // 页脚年份
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
