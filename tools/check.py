#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""高考数学满分宝典 · 站点静态检查

检查项：
  1. 页面结构：lang / viewport / title / skip-link / 导航 / 页脚 / site.js
  2. 站内链接：href、src 指向的本地文件必须存在（含锚点目标 id）
  3. 子路径兼容：站内链接必须用相对路径（GitHub Pages 项目页部署在 /repo/ 下）
  4. 资源引用：页面引用的 css/js 必须存在；JS 括号/引号配平粗检
  5. 无障碍：图片必须有 alt；表单控件必须有可访问名称

用法： python tools/check.py        （退出码 0 = 全部通过）
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PAGE_FILES = ["index.html", "system.html", "concept.html", "strategy.html",
              "training.html", "mock.html", "resources.html", "404.html"]
NAV_LINKS = {"index.html", "system.html", "concept.html", "strategy.html",
             "training.html", "mock.html", "resources.html"}

errors: list[str] = []
warnings: list[str] = []


def err(page: str, msg: str) -> None:
    errors.append(f"[{page}] {msg}")


def warn(page: str, msg: str) -> None:
    warnings.append(f"[{page}] {msg}")


def read(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def check_page_structure(name: str, html: str) -> None:
    if not re.search(r'<html[^>]*\slang="zh-CN"', html):
        err(name, "缺少 <html lang=\"zh-CN\">")
    if "viewport" not in html:
        err(name, "缺少 viewport meta")
    if not re.search(r"<title>.+?</title>", html, re.S):
        err(name, "缺少 <title>")
    if 'class="skip-link"' not in html:
        err(name, "缺少 skip-link（无障碍跳转）")
    if 'class="site-header"' not in html:
        err(name, "缺少 site-header")
    if 'class="site-footer"' not in html:
        err(name, "缺少 site-footer")
    if "assets/js/site.js" not in html:
        err(name, "未引用 site.js")
    if "assets/css/styles.css" not in html:
        err(name, "未引用 styles.css")

    # 导航七链接齐全
    for link in NAV_LINKS:
        if f'href="{link}"' not in html:
            err(name, f"导航缺少 {link}")

    # 当前页 aria-current（除 404）
    if name != "404.html" and 'aria-current="page"' in html:
        pass  # 由 JS 运行时添加，HTML 中不应硬编码
    if name != "404.html" and re.search(r'<a href="[^"]+"[^>]*aria-current', html):
        warn(name, "HTML 中硬编码了 aria-current（应由 site.js 设置）")


def collect_ids(html: str) -> set[str]:
    return set(re.findall(r'\sid="([^"]+)"', html))


def check_links(name: str, html: str, all_ids: dict[str, set[str]]) -> None:
    # href / src：本地目标必须存在，站内必须用相对路径
    for m in re.finditer(r'\s(href|src)="([^"]*)"', html):
        url = m.group(2)
        if url.startswith(("http://", "https://", "mailto:", "tel:", "data:",
                           "javascript:")):
            continue
        if url.startswith("/"):
            err(name, f"站内链接必须用相对路径（子路径部署会 404）：{url}")
            continue
        if url.startswith("#"):
            anchor = url[1:]
            if anchor and anchor not in all_ids.get(name, set()):
                err(name, f"锚点目标不存在：{url}")
            continue
        path_part, _, frag = url.partition("#")
        path_part = path_part.split("?")[0]
        if not path_part:
            continue
        target = (ROOT / path_part)
        if not target.exists():
            err(name, f"链接目标不存在：{url}")
            continue
        if frag:
            target_name = path_part
            if frag not in all_ids.get(target_name, set()):
                err(name, f"目标页锚点不存在：{url}")


def check_a11y(name: str, html: str) -> None:
    for m in re.finditer(r"<img\b[^>]*>", html, re.I):
        if "alt=" not in m.group(0):
            err(name, f"图片缺少 alt：{m.group(0)[:60]}…")
    # 仅检查 button 没有文本且没有 aria-label
    for m in re.finditer(r"<button\b([^>]*)>(.*?)</button>", html, re.S | re.I):
        attrs, inner = m.group(1), re.sub(r"<[^>]+>", "", m.group(2)).strip()
        if not inner and "aria-label" not in attrs and "aria-labelledby" not in attrs:
            err(name, "button 无可访问名称")


def check_js() -> None:
    for js in sorted((ROOT / "assets" / "js").glob("*.js")):
        text = js.read_text(encoding="utf-8")
        # 粗检：去掉字符串与注释后配平括号
        stripped = re.sub(r'"(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\'' , "''", text)
        stripped = re.sub(r"/\*.*?\*/", "", stripped, flags=re.S)
        stripped = re.sub(r"//[^\n]*", "", stripped)
        for open_c, close_c in (("{", "}"), ("(", ")"), ("[", "]")):
            if stripped.count(open_c) != stripped.count(close_c):
                err(js.name, f"括号不配平：{open_c}={stripped.count(open_c)} "
                             f"{close_c}={stripped.count(close_c)}")
        if not text.startswith(("/*", "//")):
            warn(js.name, "文件头缺少说明注释")


def check_css() -> None:
    css_path = ROOT / "assets" / "css" / "styles.css"
    if not css_path.exists():
        err("styles.css", "文件不存在")
        return
    text = css_path.read_text(encoding="utf-8")
    if text.count("{") != text.count("}"):
        err("styles.css", "花括号不配平")
    # 页面引用的类名至少在 CSS 中出现（抽样关键类）
    key_classes = ["site-header", "site-nav", "btn", "card", "quiz", "stamp",
                   "topic-card", "progress-panel", "checklist", "timeline",
                   "rank-item", "band", "site-footer", "scratch-panel"]
    for c in key_classes:
        if f".{c}" not in text:
            warn("styles.css", f"关键类 .{c} 未定义")


def main() -> int:
    for name in PAGE_FILES:
        path = ROOT / name
        if not path.exists():
            err(name, "页面文件不存在")
            continue
        html = read(path)
        check_page_structure(name, html)

    all_ids = {n: collect_ids(read(ROOT / n)) for n in PAGE_FILES
               if (ROOT / n).exists()}

    for name in PAGE_FILES:
        path = ROOT / name
        if path.exists():
            check_links(name, read(path), all_ids)
            check_a11y(name, read(path))

    check_js()
    check_css()

    # robots / sitemap / nojekyll
    for f in ("robots.txt", "sitemap.xml", ".nojekyll", "site.webmanifest"):
        if not (ROOT / f).exists():
            err(f, "部署必需文件缺失")

    print("=" * 60)
    print("高考数学满分宝典 · 静态检查")
    print("=" * 60)
    for w in warnings:
        print(f"WARN  {w}")
    for e in errors:
        print(f"ERROR {e}")
    print("-" * 60)
    print(f"页面 {len(PAGE_FILES)} 个 · 错误 {len(errors)} · 警告 {len(warnings)}")
    if errors:
        print("结果：FAIL")
        return 1
    print("结果：PASS")
    return 0


if __name__ == "__main__":
    sys.exit(main())
