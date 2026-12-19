# 高考数学满分宝典

> 把会做的分，全部拿到手。

一个面向高考数学冲刺满分（130–150 分）的静态学习网站。无需登录、无后端、无构建工具，直接部署到 GitHub Pages；训练进度保存在浏览器本机。

站点把「看清分值结构 → 三轮复习打法 → 专项训练与限时模考闭环 → 资料取舍」串成一条可执行的提分路径，强调选填零失误、解答题步骤分拿满、压轴题能拆解、考场会止损。

## 功能一览

- **分值地图**：新高考 19 题卷结构（8 单选 + 3 多选 + 3 填空 + 5 解答 = 150 分 / 120 分钟），七大专题占比估算与「保底/达标/满分」目标分解。
- **知识地图**：七大专题拆成 **39 个考点全覆盖**，每个考点标注考频、分值、题型与题库题数，一键深链进入专项训练对应题组。
- **三轮复习时间线**：一轮建网（7–1 月）→ 二轮建模（2–4 月）→ 三轮闭环（5–6 月），每轮给动作与验收标准。
- **考场 120 分钟分配表**：按题型阶段拆时间，附超时止损铁律与多选期望值策略。
- **分步得分模板**：解析几何、导数、概率、立体几何四类解答题的书写模板——步骤分是给阅卷人看的。
- **专项训练**：**120 题原创题库**（39 考点全覆盖）支持按专题/难度/题型/考点组题（每组最多 15 题）；单选点选即判分、多选三档判分（全对 / 对而不全 / 错选），每题附完整讲解。
- **每日一练**：按日期确定性抽 5 题（同日必同题组、保证含 1 道多选），历史最佳与练习次数本地留存。
- **错题本与掌握度**：练习与模考答错的题自动进错题本，重练全对自动消错；按专题统计「全对/已练」掌握度进度条。
- **限时模考**：**200 套全真模拟卷**（19 题 / 150 分 / 120 分钟，按 1–50 基础 / 51–120 标准 / 121–170 挑战 / 171–200 压轴分四档），确定性混合组卷（蓝图 + 种子 → 同卷号恒定），前 60 套保证两两零重复；倒计时开考、断点续考、超时自动交卷；客观题自动判分，解答题按评分点自评，报告按专题给出得分率与失分明细。
- **错题五步法**：登记 → 归因 → 重做 → 三轮回炉 → 模板化，24 项进度清单勾选追踪（localStorage 持久化）。
- **提分优先级与真题三遍法**：资料取舍清单 + 三轮刷真题的阶段用法 + 「别这样用」边界表。
- **响应式与可访问性**：深色模式跟随系统，键盘可达、语义化标题、颜色对比度经 axe 校验。

## 技术栈

- **纯静态 HTML + CSS + 原生 JavaScript**：零构建、零依赖、零 CDN，离线可用。
- **单文件设计系统** `assets/css/styles.css`：设计令牌 + 组件 + 响应式 + 深色模式 + 打印样式。
- **十几个无依赖脚本**：`site.js`（导航）、`core.js`（GK 命名空间/存储/判分工具）、`bank.js`（120 题题库）、`mock-paper.js`（手写 19 题参考卷）、`knowledge.js`（39 考点与地图填充）、`quiz.js`（每日一练/专项/错题三模式引擎）、`mock.js`（模考引擎）、`progress.js`（进度清单）；组卷引擎 `paper-pool.js`（模板展开）+ `paper.js`（200 套确定性组卷）+ `paper-tpl-a..e/s.js`（126 个模板：单选/多选/填空/解答）。
- **Python 静态检查**：`tools/check.py`（页面结构、站内链接/锚点、相对路径、无障碍属性、JS 括号配平）与 `tools/check_papers.py`（200 套组卷校验：模板层断言、卷面结构、前 60 套零重复、蓝图、确定性；底层用 `tools/jsharness.js` 驱动 Windows 自带 cscript 直接跑线上引擎）。

## 本地运行

无需安装任何依赖。任选一种静态服务器（必须走 HTTP，`file://` 下浏览器会拦截 JS 模块之外的相对加载与 localStorage 行为差异）：

```bash
# 方式一：Python（推荐，本项目验证所用）
python -m http.server 8046 --bind 127.0.0.1

# 方式二：Node（如果你有）
npx serve -l 8046
```

打开 `http://127.0.0.1:8046/`。

### 验证命令

```bash
python tools/check.py        # 静态检查：结构 / 链接 / 锚点 / 无障碍 / JS 配平
python tools/check_papers.py # 200 套组卷校验：模板 / 结构 / 前 60 套零重复 / 蓝图 / 确定性
```

当前基线：`check.py` **PASS，0 错误 0 警告**（7 页）；`check_papers.py` **PASS**（126 模板 / 1632 实例 / 前 60 套两两零重复 / 200 套蓝图与确定性全过）。详细验证记录见 [PROGRESS.md](./PROGRESS.md)。

## 部署到 GitHub Pages

仓库已包含 `.github/workflows/deploy.yml`，两种方式任选：

### 方式一：Actions 自动部署（推荐）

1. 推送到 GitHub 的 `main` 分支。
2. 仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
3. 工作流自动执行：checkout → upload-pages-artifact（整个仓库目录）→ deploy-pages。

> 本站是纯静态源码即产物，工作流不执行任何构建，`path: '.'` 直接发布仓库根目录。

### 方式二：分支直发

**Settings → Pages → Source** 选择 `main` / `(root)`。GitHub Pages 会自动识别 `.nojekyll`（已提供，跳过 Jekyll 处理）。

### 部署前必做：替换 sitemap 占位符

`sitemap.xml` 中的 `https://USERNAME.github.io/...` 需替换为真实地址，否则搜索引擎会收到错误 URL。详见 [HANDOFF.md](./HANDOFF.md) 第 3 节。

### 子路径兼容

项目页部署在 `https://<user>.github.io/gaokao-math-baodian/` 下。全部站内链接与资源引用均为**相对路径**，`tools/check.py` 会强制拦截以 `/` 开头的站内链接，因此无需 base path 配置。

## 目录结构

```text
.
├─ index.html                  # 首页：Hero + 三步法 + 150 分结构 + 训练/模考入口
├─ system.html                 # 知识地图：39 考点全覆盖 + 分值地图 + 七大专题
├─ strategy.html               # 满分策略：三轮复习 + 时间分配 + 得分模板
├─ training.html               # 专项训练：筛选组题 + 每日一练 + 错题本 + 掌握度 + 进度追踪
├─ mock.html                   # 限时模考：200 套全真模拟卷（19 题 150 分 120 分钟，计时/续考/判分报告）
├─ resources.html              # 资料站：提分优先级 + 真题三遍法
├─ 404.html                    # 友好 404
├─ assets/
│  ├─ css/styles.css           # 设计系统（令牌 + 组件 + 响应式 + 深色 + 打印）
│  ├─ js/site.js               # 导航开合、当前页高亮、页脚年份
│  ├─ js/core.js               # GK 命名空间：专题/难度/存储/错题本/掌握度统计/判分工具
│  ├─ js/bank.js               # 专项题库 120 题（39 考点全覆盖，单选+多选）
│  ├─ js/mock-paper.js         # 手写参考卷 19 题（含解答题评分点，题池组成部分）
│  ├─ js/paper-pool.js         # 模板展开引擎（变量代换、组合枚举、整数约束、solve 校验）
│  ├─ js/paper.js              # 200 套确定性组卷引擎（蓝图/种子/分层难度/零重复选取）
│  ├─ js/paper-tpl-a..e.js     # 客观题模板池（单选 A/C、多选 D、填空 E 等）
│  ├─ js/paper-tpl-s.js        # 解答题模板池（29 个，13/15/17 分槽位）
│  ├─ js/knowledge.js          # 39 考点数据 + 知识地图题数填充 + 考点下拉
│  ├─ js/quiz.js               # 三模式练习引擎：每日一练 / 专项 / 错题重练
│  ├─ js/mock.js               # 模考引擎：倒计时/断点续考/判分/报告
│  ├─ js/progress.js           # 24 项清单持久化、进度条、清空
│  └─ img/favicon.svg          # 满分印章图标
├─ robots.txt · sitemap.xml · site.webmanifest · .nojekyll
├─ .github/workflows/deploy.yml   # GitHub Pages 部署
├─ tools/check.py              # 静态检查脚本
├─ tools/check_papers.py       # 200 套组卷校验脚本
├─ tools/jsharness.js          # cscript(JScript) 挂具：加载引擎并导出模板/卷面
├─ DESIGN.md                   # 设计系统与视觉规范
├─ PROGRESS.md                 # 实施进度与验证记录
├─ HANDOFF.md                  # 维护与交接手册
└─ README.md
```

## 数据与隐私

- 不收集账号、手机号或任何服务端数据；无 Cookie、无统计脚本。
- 训练记录存储在本机 `localStorage`，键名统一以 `gkbaodian:` 开头：
  - `gkbaodian:quiz-best` / `gkbaodian:quiz-attempts` — 每日一练最佳与次数
  - `gkbaodian:mistakes:v1` — 错题本（练习与模考答错的题）
  - `gkbaodian:stats:v1` — 分专题掌握度统计
  - `gkbaodian:mock-best` / `gkbaodian:mock-attempts` — 模考最佳分与次数
  - `gkbaodian:mock-session:v1` — 模考断点续考进度
  - `gkbaodian:checklist:v1` — 24 项进度清单勾选状态
- 清理浏览器数据、换设备或使用隐私模式会导致记录丢失；页面提供清单「清空进度」按钮（带确认）。
- 存储不可用时（隐私模式禁用 localStorage），脚本 try/catch 静默降级，不阻塞刷题。

## 内容边界

- 专项题库 120 题与 200 套模拟卷的题目均为**原创训练题**（由模板参数化生成），不冒充历年真题；真题使用请自行获取官方授权版本。
- 试卷结构（19 题 / 150 分 / 120 分钟、解答题 13-15-15-17-17）基于 2024–2025 新课标Ⅰ卷公开信息整理；各卷型与年份可能调整，**以教育部考试院官方发布为准**。
- 分值地图的专题占比与考点考频为经验估算，**非题号预测**。
- 「满分」是训练目标，不构成考试结果承诺；本站为个人学习方法整理，非官方考试机构。

## 测试与质量

```bash
python tools/check.py          # 静态检查
python tools/check_papers.py   # 200 套组卷校验
```

浏览器实测基线（Chromium，2026-12-19）：

- 7 页控制台 0 错误；专项训练全流程（筛选组题 / URL 深链 / 每日一练 / 错题重练 / 掌握度 / 清单持久化）通过。
- 限时模考全流程（200 套列表分档筛选 / 开考计时 / 答题卡跳转 / 填空与评分点自评 / 交卷判分 / 报告与失分明细 / 错题入库 / 断点续考 / `?paper=N` 深链）通过。
- Lighthouse（axe）：深色与浅色模式下 7 页 **accessibility / best-practices / seo 全部 100**（404 页已移除 `noindex` 以恢复 SEO 满分，sitemap 不含 404）。

详细记录与未执行项（Pages 实跑、真机测试）见 [PROGRESS.md](./PROGRESS.md)。

## 文档

- [DESIGN.md](./DESIGN.md)：视觉概念（演算纸 × 蓝墨水 × 满分金印）、设计令牌、信息架构与页面模式。
- [PROGRESS.md](./PROGRESS.md)：已完成范围、验证证据、已知限制与后续计划。
- [HANDOFF.md](./HANDOFF.md)：维护者运行手册、内容扩展方式与常见问题。
