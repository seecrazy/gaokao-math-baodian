# 维护与交接手册 · 高考数学满分宝典

> 面向下一位维护者。先读本文，再读 `README.md` / `DESIGN.md` / `PROGRESS.md`。
> 最后更新：2026-12-17

## 1. 一分钟了解

- **项目**：高考数学满分宝典，零构建纯静态网站，无后端、无依赖。
- **页面**：`index.html` / `system.html` / `strategy.html` / `training.html` / `resources.html` / `404.html`。
- **样式**：`assets/css/styles.css`（单文件设计系统，令牌在顶部 `:root`）。
- **脚本**：`assets/js/site.js`（导航）、`quiz.js`（每日一练）、`progress.js`（进度清单）。
- **题库**：`assets/js/quiz.js` 内的 `BANK` 数组（14 题，含 2 多选）。
- **静态检查**：`tools/check.py`（Python 3，无第三方库）。
- **部署**：GitHub Pages，`.github/workflows/deploy.yml`（纯上传，无构建步骤）。
- **数据存储**：浏览器 `localStorage`，键名前缀 `gkbaodian:`。

## 2. 本地启动

**不需要 Node、不需要安装任何东西**。项目根目录起一个静态服务器：

```bash
python -m http.server 8046 --bind 127.0.0.1
```

打开 `http://127.0.0.1:8046/`。

- 必须走 HTTP；直接双击打开 `file://` 会导致相对资源加载与 localStorage 行为异常。
- 换端口无限制；站内全部是相对路径，任何挂载根都可用。

### 验证命令

```bash
python tools/check.py    # 退出码 0 = 通过
```

检查项：页面结构（lang/viewport/title/skip-link/导航/页脚）、站内链接与锚点存在性、**相对路径强制**（拦截以 `/` 开头的站内链接）、资源引用存在性、JS 括号配平、无障碍（alt、按钮可访问名称）、CSS 关键类与括号配平、部署必需文件（`.nojekyll`、workflow 等）。

**提交前至少跑一次 `python tools/check.py`。**

## 3. 部署

### 3.1 GitHub Pages（Actions 方式，推荐）

1. 推送到 GitHub 的 `main` 分支。
2. 仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
3. 工作流 `.github/workflows/deploy.yml` 自动执行：checkout → upload-pages-artifact（`path: '.'`，整个仓库根目录）→ deploy-pages。
4. 纯静态无构建，产物即源码；`.nojekyll` 已在根目录，即使走分支直发也会跳过 Jekyll。

### 3.2 分支直发方式

**Settings → Pages → Source** 选 `main` / `(root)` 即可，无需工作流。两种方式选一种，不要同时启用造成混淆。

### 3.3 部署前必做：替换 sitemap 占位符

`sitemap.xml` 当前是占位地址：

```xml
<loc>https://USERNAME.github.io/gaokao-math-baodian/index.html</loc>
```

把 6 处 `USERNAME` 全部替换为真实 GitHub 用户名（可用编辑器批量替换）。若不替换，搜索引擎会抓取 404 地址。`robots.txt` 中的 sitemap 引用是相对路径，不用改。

### 3.4 子路径规则（重要）

- GitHub Pages 项目页部署在 `https://<user>.github.io/gaokao-math-baodian/` 下。
- **所有站内链接与资源引用必须是相对路径**（`system.html`、`assets/css/styles.css`、`../` 等），禁止写 `/xxx`。
- `tools/check.py` 会强制拦截以 `/` 开头的站内链接——这是刻意设计，不要绕过它。
- 不需要 base path 配置、不需要任何运行时路径拼接。

## 4. 内容维护

### 4.1 新增一道题（`assets/js/quiz.js`）

在 `BANK` 数组追加对象：

```js
{
  id: "ellipse-e",            // 唯一，小写连字符
  topic: "解析几何",           // 会显示为专题标签，建议与 system.html 七大专题一致
  type: "single",             // "single" 单选 | "multi" 多选
  stem: "题干（可含 HTML：<span class='mono'>…</span>）",
  options: ["选项 A 文本", "…", "…", "…"],   // 固定 4 项
  answer: [1],                // 正确选项下标数组；单选也用数组，如 [1]
  explain: "讲解（可含 HTML 数学表达式）"
}
```

规则与同步项：

1. **单选 `answer` 长度 1，多选长度 ≥ 2**，且都必须是 0–3 的下标。
2. 多选题至少要有 1 个错误项（否则「全对/错选」档位无意义）。
3. 每日题组 = 4 单选 + 1 多选（`pickDaily()` 保证）；**单选池至少要 4 道**，多选池至少 1 道，否则抽题退化。
4. 数学表达式用 Unicode + `<sup>/<sub>`，不引入 KaTeX；行内包 `.mono`。
5. 新题写完后：起本地服务器 → 打开 `training.html` → 连点「再练一组」多轮，确认新题出现且判分/讲解正确。
6. 题量数字散落在文案里（首页、README、PROGRESS 的「14 题」）——**改题量后全局搜索 `14` 同步更新**。

### 4.2 修改进度清单（`training.html` + `progress.js`）

- 清单项在 `training.html` 的 `input[data-task]` 复选框（24 项，六大组），`data-task` 是稳定键。
- **不要复用或改写已有 `data-task` 值**——用户本地已存勾选状态，改键等于清空他人进度；要改文案可以，改键不行。
- 新增任务直接追加 checkbox，进度条分母由 JS 自动统计。
- 清空逻辑带 `confirm()`，不要去掉确认框。

### 4.3 修改七大专题（`system.html`）

- 每个专题是 `<details class="topic-card">`，内部结构：`<h3 class="topic-name">` + 考点清单 / 满分策略 / 易错点三段。
- 专题名必须保持 `h3`（标题层级 `h1→h2→h3` 不跳级，Lighthouse axe 会查）。
- 分值地图表格的占比是估算值，改动时保留「估算、非题号预测」的免责说明。

### 4.4 修改站点文案 / 导航

- 五链接导航在**每个页面**的 `<header>` 里（纯静态无模板，改导航要改 6 处）；当前页高亮由 `site.js` 按文件名打 `aria-current`，新页面无需改 JS。
- 页脚同理，每个页面一份；页脚栏目标题用 `<div class="footer-title">`，**不要改回 `<h4>`**（会造成标题跳级）。
- 全站声明（非官方、不承诺分数、估算免责）分散在页脚与各页角落，删除前先读 DESIGN.md 第 6 节内容原则。

## 5. 数据与状态

### 5.1 localStorage 键

| 键 | 内容 | 写入方 |
| --- | --- | --- |
| `gkbaodian:quiz-best` | 每日一练历史最佳分（数字字符串） | `quiz.js` |
| `gkbaodian:quiz-attempts` | 累计练习次数 | `quiz.js` |
| `gkbaodian:checklist:v1` | 进度清单 `{ "task-id": true, … }` | `progress.js` |

- 前缀 `gkbaodian:` 与兄弟项目 `zkbaodian:` 区分；新增键**必须**带前缀。
- 清单键带版本号 `:v1`；改数据结构时升 `:v2` 并写迁移（读旧键 → 转换 → 写新键 → 删旧键）。
- 所有读写已包 try/catch（隐私模式禁用存储时不报错、不阻塞）。新增读写沿用同样写法。

### 5.2 无备份导出

当前**没有** JSON 导出/导入功能（v1.0 范围外）。清空按钮是唯一数据出口。若加导出，见 PROGRESS「后续计划 P2」。

## 6. 样式维护

- 全部样式在 `assets/css/styles.css` 单文件，按「令牌 → 基础 → 布局 → 组件 → 页面 → 响应式 → 动效 → 打印」顺序组织。
- **颜色/字体/圆角一律用 `:root` 令牌**，不写魔法值；深色模式在 `@media (prefers-color-scheme: dark)` 整体覆盖令牌。
- 断点：`900px`（栅格降列）→ `720px`（导航折叠为菜单按钮、单列化）。移动端样式写在对应 `@media (max-width: …)` 内。
- 新增页面/区块后至少检查 390px / 768px / 1280px 三个宽度。
- **按钮颜色必须走 `--btn-*-fg/bg` 令牌**。历史教训：初版白字压金色（2.65:1）与白字压浅蓝（2.69:1）均低于 WCAG 4.5:1，两轮返工才令牌化修复。新按钮禁止写死 `color: #fff`。
- 页脚/CTA 深色区块用 `--navy` + `--on-navy` 系令牌，勿直接用 `#000/#fff`。
- 改动颜色后跑一次 Lighthouse（见第 7 节）确认对比度没回退。
- 打印样式在文件末尾 `@media print`；动效降级在 `prefers-reduced-motion`。

## 7. 验证

### 7.1 每次改动的最低验证

| 改动类型 | 最低验证 |
| --- | --- |
| 任意 | `python tools/check.py` |
| JS（题库/判分/清单） | 起服 → 浏览器跑一遍训练中心全流程 + 刷新确认持久化 |
| HTML 结构/文案 | 浏览器巡检该页 + 控制台 0 错误 |
| CSS/颜色 | Lighthouse a11y（深浅两套主题都要，见下） |

### 7.2 Lighthouse 对比度验证（深浅双主题）

站点跟随系统主题，**两套都要过**：

1. 系统为深色时直接对页面跑 Lighthouse（accessibility 应为 100）。
2. 浅色验证：在 DevTools 控制台注入浅色令牌覆盖（把 `:root` 的浅色变量连同 `--btn-*` 一起写进 `html:root` 的 style），再跑一次，完事移除。

失败项以 `color-contrast` 和 `heading-order` 最常见，处理方式见 4.3 与第 6 节。

### 7.3 交互回归清单（训练中心）

- 单选：点选 → 立即判分 → 讲解出现 → 下一题。
- 多选：点选不判分 → 「确认答案」→ 三档徽标（✓ 全对 / ◐ 部分正确 / ✗ 含错选）。
- 第 5 题后结果页 + 历史最佳/次数更新；「再练一组」回到第 1 题。
- 清单勾选 → 刷新仍在；清空 → confirm → 归零。
- 同日重进题组相同（按日种子，属设计行为）。

## 8. 常见问题

### Q1：GitHub Pages 上样式/脚本 404？

几乎一定是写了绝对路径。全局搜索 `href="/` 与 `src="/`，改成相对路径，然后 `python tools/check.py`（它会拦）。

### Q2：sitemap 里的地址是 USERNAME？

占位符没替换。见 3.3，批量替换 6 处后提交。

### Q3：每天的题都一样 / 题组不变？

同一天内题组固定（`daySeed()` 按 `YYYYMMDD` 播种），跨天才轮换——这是设计行为，保证「今日一练」的仪式感与可对比性。调试时想换题：改设备日期或临时改 `daySeed()`。

### Q4：用户的学习数据会丢吗？

会。localStorage 是浏览器本机数据，清理浏览器、换设备、隐私模式都会丢，且**没有导出功能**。这是无后端的硬边界，页脚已向用户声明。

### Q5：localStorage 被禁用（隐私模式）会白屏吗？

不会。所有存取在 try/catch 内，失败则退化为「仅本次会话有效」，页面功能正常。

### Q6：深色模式下按钮/文字看不清？

先跑第 7.2 节双主题 Lighthouse。常见根因是新增样式写死了颜色而没走 `--btn-*` / `*-deep` 令牌。

### Q7：Safari 老版本（< 16.2）毛玻璃/半透明失效？

用了 `color-mix()`，老 Safari 只降级外观（header 实底色），布局与功能不受影响，不处理。

### Q8：PowerShell 里跑 check.py 中文乱码？

控制台 GBK 编码问题，文件本身 UTF-8 正常。可 `chcp 65001` 或忽略——退出码 0/1 才是判据。

### Q9：想加新页面？

1. 新建 `xxx.html`，复制任一页的 header/footer/skip-link 结构。
2. 顶部 `<head>` 补 title/description/canonical（对照现有页）。
3. 导航加链接（6 个页面的 header 都要加，除非你先做模板化重构）。
4. `sitemap.xml` 加 URL（记得是替换后的真域名）。
5. `tools/check.py` 的 `PAGE_FILES` 与 `NAV_LINKS` 加入新文件名。
6. 跑 `python tools/check.py` + 浏览器巡检。

## 9. 交接检查清单

- [ ] `python tools/check.py` 退出码 0。
- [ ] 本地起服，6 页控制台 0 错误，导航高亮正确。
- [ ] 训练中心全流程（单选/多选三档/结果页/再来一组/清单持久化/清空）可用。
- [ ] Lighthouse 深浅双主题 a11y = 100。
- [ ] `sitemap.xml` 的 `USERNAME` 已替换为真实地址。
- [ ] GitHub Pages 已开启（Actions 或分支直发二选一），线上冒烟通过。
- [ ] 文档中的数量（题数、清单项数、页面数）与实际一致。
- [ ] 变更已提交到 Git。

## 10. 当前仓库状态

- 版本：v1.0。
- 内容：6 页；题库 14 题（12 单选 + 2 多选，每日 4+1）；进度清单 24 项；七大专题。
- 验证：check.py PASS（0/0）；6 页 Lighthouse a11y/best-practices/seo 深浅双主题全 100；交互回归全通过（详见 PROGRESS.md）。
- 文档：`README.md`、`DESIGN.md`、`PROGRESS.md`、`HANDOFF.md` 已就位。
- Git：本地仓库已初始化并提交（见 `git log`）。
- 已知待办：GitHub Pages 实跑、`sitemap` 占位符替换、题库扩容、错题本地留存（P0/P1 清单见 PROGRESS.md 第 6 节）。
