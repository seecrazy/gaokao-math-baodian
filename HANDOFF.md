# 维护与交接手册 · 高考数学满分宝典

> 面向下一位维护者。先读本文，再读 `README.md` / `DESIGN.md` / `PROGRESS.md`。
> 最后更新：2026-12-19

## 1. 一分钟了解

- **项目**：高考数学满分宝典，零构建纯静态网站，无后端、无依赖。
- **页面**：`index.html` / `system.html`（知识地图）/ `concept.html`（知识点精讲 39 篇）/ `strategy.html` / `training.html`（专项训练）/ `mock.html`（限时模考 200 套）/ `resources.html` / `404.html`。
- **样式**：`assets/css/styles.css`（单文件设计系统，令牌在顶部 `:root`，v1.1 组件在第 21 节）。
- **脚本**：`site.js`（导航）、`core.js`（GK 命名空间/存储/判分工具）、`bank.js`（120 题题库）、`mock-paper.js`（手写参考卷 19 题）、`knowledge.js`（39 考点 + 地图填充）、`quiz.js`（三模式练习引擎）、`mock.js`（模考引擎）、`progress.js`（进度清单）、`scratch.js`（草稿纸画板 + 数学符号插入）；组卷层 `paper-pool.js`（模板展开）+ `paper.js`（200 套确定性组卷）+ `paper-tpl-a..e/s.js`（126 个模板）。
- **题库**：`bank.js` 的 `window.GK_BANK` 数组（120 题：单选 + 多选，覆盖 39 考点）；手写参考卷在 `mock-paper.js` 的 `window.GK_MOCK`（19 题，含 5 道解答题评分点，也是组卷题池的一部分）；参数化题目在 `paper-tpl-*.js` 的 `window.GK_TEMPLATES`（126 模板 → 1632 实例）。
- **静态检查**：`tools/check.py`（页面）+ `tools/check_papers.py`（200 套组卷，底层 `tools/jsharness.js` 走 cscript/JScript，Python 3 无第三方库）。
- **部署**：GitHub Pages，`.github/workflows/deploy.yml`（纯上传，无构建步骤）。
- **数据存储**：浏览器 `localStorage`，键名前缀 `gkbaodian:`（清单见第 5.1 节）。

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
python tools/check.py          # 页面静态检查，退出码 0 = 通过
python tools/check_papers.py   # 200 套组卷校验，退出码 0 = 通过
```

`check.py` 检查项：页面结构（lang/viewport/title/skip-link/导航/页脚）、站内链接与锚点存在性、**相对路径强制**（拦截以 `/` 开头的站内链接）、资源引用存在性、JS 括号配平、无障碍（alt、按钮可访问名称）、CSS 关键类与括号配平、部署必需文件（`.nojekyll`、workflow 等）。

`check_papers.py` 检查项：模板层（总数与分型下限、组合/实例 ≥ 12、kp 命中 39 考点、展开无 TERR/PERR）、200 套 × 19 题结构与 150 分分值序列、**前 60 套两两零重复（硬断言）**、前 60 套蓝图（专题配比/多选互异/解答槽位）、确定性（两遍逐字节一致）。61–200 套的重复只作统计展示。

**提交前至少跑一次 `python tools/check.py`；动了题池或组卷相关文件必须再跑 `python tools/check_papers.py`。**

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

### 4.1 新增一道题（`assets/js/bank.js`）

在 `window.GK_BANK` 数组追加对象：

```js
{
  id: "ellipse-e",            // 唯一，小写连字符（模考卷用 mk01–mk19 前缀区分）
  topic: "T2",                // 专题键 T1–T7（与 core.js TOPICS 一致）
  kp: "ana-conic-prop",       // 考点键，必须是 knowledge.js 39 考点之一
  diff: 2,                    // 1 基础 | 2 中档 | 3 压轴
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
3. 每日题组 = 4 单选 + 1 多选（`pickDaily()` 保证）；**单选池至少要 4 道**，多选池至少 1 道。
4. `kp` 必须存在于 `knowledge.js` 的 `GK_KPS`，否则考点筛选/地图题数会漏计；新增考点要同时改 `knowledge.js` 与 `system.html` 对应表格行，以及 `concept.html` 的对应 `.kp-block` 精讲块（见 4.4）。
5. 数学表达式用 Unicode + `<sup>/<sub>`，不引入 KaTeX；行内包 `.mono`。
6. 新题写完后：起本地服务器 → 打开 `training.html` → 用筛选选中该考点开组，确认新题出现且判分/讲解正确；再看 `system.html` 该考点「题数」是否 +1。
7. 题量数字散落在文案里（首页、README、PROGRESS 的「120 题」「39 考点」「200 套」）——**改题量后全局搜索同步更新**（`system.html` 覆盖条等 `data-count-*` 由 JS 自动填充，不用改）。

### 4.2 新增/修改组卷模板（`assets/js/paper-tpl-*.js`）

200 套模考卷不是静态数据，而是「蓝图 + 种子 → `paper.js` 的 `build(id)`」确定性组卷；题目来自 `paper-tpl-*.js` 的 `window.GK_TEMPLATES` 模板（126 个 → 1632 实例）。改模板后必须跑 `python tools/check_papers.py`。

模板结构（客观题，single/multi/fill 同构）：

```js
{ id: "tc-01", type: "single", topic: "T7", kp: "set-ops", diff: 1,
  vars: [["n", [2, 3, 4, 5]], ["a", [1, 2, 3]]],        // 参数域：组合数 = 各域长度之积
  stem: "…<span class='mono'>{{n}}</span>…",            // {{expr}} 占位
  options: ["…", "…", "…", "…"],                        // 纯数值选项需逐组合互异
  answer: [0],                                           // 正确下标；multi ≥ 2 项且 ≤3 项
  explain: "…{{a*n}}…" }                                // answerExpr 必须以 {{expr}} 出现在正确选项
```

硬规则（`paper-pool.js` 展开时逐条校验，违反即 PERR/TERR）：

1. **`evalExpr` 只认 `数字 / 参数 / + - * / ( )`**（支持一元负号），且每个 `{{expr}}` 对**每个组合必须求值为整数**。除法不能直接写进表达式（除非恒整数）——分式拆成文本里两个独立占位，如 `<span class='mono'>{{p*p}}/{{u}}</span>`。
2. 每模板**参数组合 ≥ 12、实例 ≥ 12**；纯数值选项在同一组合内互异。
3. `kp` 必须逐字取自 `knowledge.js` 的 39 考点；`topic` 用 T1–T7。
4. 新增模板放对应类型文件（单选 a/c、多选 d、填空 e、解答 s），挂具 `jsharness.js` 会自动加载 `paper-tpl-*.js`，无需改挂具；但 **`mock.html` 与 `training.html` 要手动加 `<script>` 标签**（新增文件时）。
5. 答案与讲解里的数值必须用 `{{}}` 从参数推导，**不要手写常数**（换参数就错）。

解答题模板（`type: "solve"`，`paper-tpl-s.js`）额外字段：

```js
{ id: "ts-07", type: "solve", topic: "T3", kp: "solid-geom", diff: 2,
  vars: [["n", [3, 4, 5, 6]]],
  stem: "…", max: 15,                    // 必须 ∈ {13, 15, 17}
  points: [{ t: "…", s: 4 }, { t: "…", s: 6 }, { t: "…", s: 5 }],  // 各 s > 0 且和 = max
  ref: "参考解答文本（非空）" }
```

槽位供给红线：**各分值档的模板实例数必须大于前 60 套的消耗量**（13 分 × 60、15 分 × 120、17 分 × 120），否则 `pick()` 放宽链会破坏解答专题匹配断言。当前配比：13 分 6 模板、15 分 11 模板、17 分 12 模板——**加卷或加槽位前先算账**。

常见报错定位：`check_papers.py` 输出 `× 模板展开失败: <id>: …` 直接指向模板；需要精确行号时把文件读成 UTF-16 副本跑 `cscript`，或看挂具输出的 `TERR|<id>|<msg>` / `PERR|<msg>` 行。

### 4.3 修改进度清单（`training.html` + `progress.js`）

- 清单项在 `training.html` 的 `input[data-task]` 复选框（24 项，六大组），`data-task` 是稳定键。
- **不要复用或改写已有 `data-task` 值**——用户本地已存勾选状态，改键等于清空他人进度；要改文案可以，改键不行。
- 新增任务直接追加 checkbox，进度条分母由 JS 自动统计。
- 清空逻辑带 `confirm()`，不要去掉确认框。

### 4.4 修改知识地图（`system.html` + `knowledge.js`）

- 考点表是静态 HTML 行：`<tr><td>考点名</td>…<td class="mono" data-count-kp="考点键">—</td><td><a href="training.html?topic=…&kp=…">去练题 →</a></td></tr>`。
- **题数与覆盖条由 `knowledge.js` 自动填充**（`data-count-kp` / `data-count-total` / `data-count-coverage`），不要手写数字。
- 新增考点的同步清单：`knowledge.js` 的 `GK_KPS` 加条目 → `system.html` 加表格行（含 `data-count-kp`、「精讲 →」「去练题 →」两条深链）→ `concept.html` 加对应 `<div class="kp-block" id="kp-考点键">` 六段精讲块（并入目录卡）→ `bank.js` 至少配 1 道题。
- **知识点精讲（`concept.html`）**：每块固定六段（六个 `h4`：考情/概念/结论/例题/陷阱/满分视角）+ `h3.kp-topic` 内「去练题 →」深链；锚点 `kp-<id>` 必须与 `knowledge.js` 考点键逐字一致（`system.html` 的深链依赖它）。纯静态无 JS，新增块无需改脚本。
- 考点表最后一列表头必须有文字（空 `<th></th>` 会让 axe `td-has-header` 失败——v1.1 踩过）。
- 每个专题的 `<details>` 内专题名保持 `h3`（标题层级不跳级）。
- 分值地图表格的占比是估算值，改动时保留「估算、非题号预测」的免责说明。

### 4.5 修改站点文案 / 导航

- **七链接**导航（首页/知识地图/知识点精讲/满分策略/专项训练/限时模考/资料站）在**每个页面**的 `<header>` 里（纯静态无模板，改导航要改 8 处）；当前页高亮由 `site.js` 按文件名打 `aria-current`，新页面无需改 JS，**不要在 HTML 里手写 `aria-current`**（会重复打标）。
- 页脚同理，每个页面一份；页脚栏目标题用 `<div class="footer-title">`，**不要改回 `<h4>`**（会造成标题跳级）。
- 全站声明（非官方、不承诺分数、估算免责）分散在页脚与各页角落，删除前先读 DESIGN.md 第 6 节内容原则。

### 4.6 修改草稿纸 / 数学符号（`scratch.js` + `styles.css`）

- **符号集**：改 `scratch.js` 顶部 `SYMBOL_GROUPS`（每项一个 Unicode 字符）。新符号若要能被判分，确认 `core.js normalizeAnswer` 的归一规则与题库 `accept` 写法一致（如 `−–—` 都归一成 `-`，`√` 与题库同码位）。
- **画笔颜色/粗细**：`COLORS` / `WIDTHS` 数组（颜色同时出现在面板按钮 `style` 里，由脚本生成）。
- **面板样式**：`styles.css` 第 21 节（`.scratch-*`）；画布底色恒为 `#ffffff`（深色模式下也保持白纸 + 对比度），改色前先读 DESIGN 5.9。
- **持久化键**：只有 `gkbaodian:scratch:v1` 一个；改数据结构升 `:v2` 并写迁移（见 5.1 规则）。
- 页面接入方式是**每页一行 `<script defer>`**（8 处）；新增页面记得加（见 Q9）。

## 5. 数据与状态

### 5.1 localStorage 键

| 键 | 内容 | 写入方 |
| --- | --- | --- |
| `gkbaodian:quiz-best` | 每日一练历史最佳分（数字字符串） | `quiz.js` |
| `gkbaodian:quiz-attempts` | 累计练习次数 | `quiz.js` |
| `gkbaodian:mistakes:v1` | 错题本 `[{id, stem, topic, kp, count, ts, source}]` | `core.js` |
| `gkbaodian:stats:v1` | 掌握度 `{"T1": {a: 已练, c: 全对}, …}` | `core.js` |
| `gkbaodian:mock-best` | 模考历史最佳分 | `mock.js` |
| `gkbaodian:mock-attempts` | 累计模考次数 | `mock.js` |
| `gkbaodian:mock-session:v1` | 模考断点（作答 + 截止时间戳 + submitted） | `mock.js` |
| `gkbaodian:checklist:v1` | 进度清单 `{ "task-id": true, … }` | `progress.js` |
| `gkbaodian:scratch:v1` | 草稿纸 `{v, s:[笔画矢量], n:便签文本}` | `scratch.js` |

- 前缀 `gkbaodian:` 与兄弟项目 `zkbaodian:` 区分；新增键**必须**带前缀。
- 列表/对象键带版本号 `:v1`；改数据结构时升 `:v2` 并写迁移（读旧键 → 转换 → 写新键 → 删旧键）。
- 所有读写已包 try/catch（隐私模式禁用存储时不报错、不阻塞）。新增读写沿用同样写法（`GK.readJSON/writeJSON`）。

### 5.2 无备份导出

当前**没有** JSON 导出/导入功能。清空按钮是唯一数据出口。若加导出，见 PROGRESS「后续计划 P2」。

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
| JS（题库/判分/清单/模考） | 起服 → 浏览器跑一遍专项训练全流程 + 一遍模考交卷 + 刷新确认持久化 |
| 题池/组卷（`bank.js`、`paper*.js`、`paper-tpl-*`） | `python tools/check_papers.py` 退出码 0（含前 60 套零重复断言） |
| HTML 结构/文案 | 浏览器巡检该页 + 控制台 0 错误 |
| CSS/颜色 | Lighthouse a11y（深浅两套主题都要，见下） |

### 7.2 Lighthouse 对比度验证（深浅双主题）

站点跟随系统主题，**两套都要过**：

1. 系统为深色时直接对页面跑 Lighthouse（accessibility 应为 100）。
2. 浅色验证：在 DevTools 控制台注入浅色令牌覆盖（把 `:root` 的浅色变量连同 `--btn-*` 一起写进 `html:root` 的 style），再跑一次，完事移除。

失败项以 `color-contrast` 和 `heading-order` 最常见，处理方式见 4.4 与第 6 节。

### 7.3 交互回归清单（专项训练 + 限时模考）

专项训练：

- 单选：点选 → 立即判分 → 讲解出现 → 下一题。
- 多选：点选不判分 → 「确认答案」→ 三档徽标（✓ 全对 / ◐ 部分正确 / ✗ 含错选）。
- 筛选：选专题/难度/题型/考点 → 「开始专项训练」组题；「清空条件」归零。
- 深链：`training.html?topic=T1&diff=2&type=single&kp=xxx` → 下拉回填且直接开考。
- 每日一练：5 题结果页 + 最佳/次数更新；「再练一组」回到第 1 题。
- 错题本：答错入本（计次 +1）→ 错题重练全对 → 自动移出；掌握度进度条更新。
- 清单勾选 → 刷新仍在；清空 → confirm → 归零。
- 同日重进题组相同（按日种子，属设计行为）。

限时模考：

- 选卷：200 套列表分档筛选（基础/标准/挑战/压轴）与状态筛选；`?paper=137` 深链聚焦该卷卡片。
- 开考 → 倒计时走动 → 答题卡 19 格 → 点选/填空/评分点勾选均即时保存。
- 刷新页面 → 「继续未完成的考试」→ 恢复题位、作答与剩余时间。
- 交卷（confirm）→ 成绩环 + 分专题得分率 + 失分明细 + 错题入库 + 最佳分记录。
- 报告里「练同类题」深链 → 专项训练带筛选开组。
- 改题池后：`python tools/check_papers.py` 全绿（零重复/蓝图/确定性）。

草稿纸（全站）：

- FAB 开面板 → 画线（鼠标 + 触摸）→ `gkbaodian:scratch:v1` 有笔画 → 刷新后笔迹重放。
- 橡皮擦除、撤销（笔画 -1）、清空（confirm → 笔迹/便签/画布三清）。
- 点符号：聚焦填空输入框时插入**光标处**且焦点不丢（答案随 `input` 事件保存）；无聚焦时插入便签（400ms 防抖保存）。
- Esc 关闭面板、`aria-expanded` 同步；打印时 FAB/面板不出现。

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
3. 导航加链接（8 个页面的 header 都要加，除非你先做模板化重构）。
4. `sitemap.xml` 加 URL（记得是替换后的真域名）。
5. `tools/check.py` 的 `PAGE_FILES` 与 `NAV_LINKS` 加入新文件名。
6. 跑 `python tools/check.py` + 浏览器巡检。

## 9. 交接检查清单

- [ ] `python tools/check.py` 退出码 0。
- [ ] 改动题池/组卷后 `python tools/check_papers.py` 退出码 0（前 60 套零重复断言在内）。
- [ ] 本地起服，8 页控制台 0 错误，导航高亮正确。
- [ ] 专项训练全流程（筛选/深链/每日一练/错题重练/掌握度/清单持久化/清空）可用。
- [ ] 限时模考全流程（选卷筛选/开考/作答/刷新续考/交卷判分/报告/错题入库）可用。
- [ ] Lighthouse 深浅双主题 a11y = 100。
- [ ] `sitemap.xml` 的 `USERNAME` 已替换为真实地址。
- [ ] GitHub Pages 已开启（Actions 或分支直发二选一），线上冒烟通过。
- [ ] 文档中的数量（题数、考点数、清单项数、页面数）与实际一致。
- [ ] 变更已提交到 Git。

## 10. 当前仓库状态

- 版本：v1.4。
- 内容：8 页；知识点精讲 39 篇（六段式，`concept.html`）；**草稿纸 + 43 个数学符号（全站浮动面板，`scratch.js`）**；专项题库 120 题（39 考点全覆盖）+ 手写参考卷 19 题 + **200 套组卷模板 126 个（1632 实例）**；进度清单 24 项。
- 验证：check.py PASS（0/0，8 页）；check_papers.py PASS（前 60 套零重复 / 蓝图 / 确定性）；8 页 Lighthouse a11y/best-practices/seo 深浅双主题全 100（16 次审计）；39 篇六段结构与深链实测通过；草稿纸画线/恢复/撤销/符号插入全流程实测通过；专项训练与模考交互回归全通过（详见 PROGRESS.md）。
- 文档：`README.md`、`DESIGN.md`、`PROGRESS.md`、`HANDOFF.md` 已同步 v1.4。
- Git：本地仓库已初始化并提交（见 `git log`）。
- 已知待办：GitHub Pages 实跑、`sitemap` 占位符替换、题库薄弱考点继续扩容（P0/P1 清单见 PROGRESS.md 第 6 节）。
