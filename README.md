# 高考数学满分宝典

> 把会做的分，全部拿到手。

一个面向高考数学冲刺满分（130–150 分）的静态学习网站。无需登录、无后端、无构建工具，直接部署到 GitHub Pages；训练进度保存在浏览器本机。

站点把「看清分值结构 → 三轮复习打法 → 每日一练闭环 → 资料取舍」串成一条可执行的提分路径，强调选填零失误、解答题步骤分拿满、压轴题能拆解、考场会止损。

## 功能一览

- **分值地图**：新高考 19 题卷结构（8 单选 + 3 多选 + 3 填空 + 5 解答 = 150 分 / 120 分钟），七大专题占比估算与「保底/达标/满分」目标分解。
- **七大专题**：函数与导数、解析几何、立体几何、概率统计、三角与解三角形、数列、不等式与工具板块，每个专题含考点清单、满分策略与易错点（可折叠展开）。
- **三轮复习时间线**：一轮建网（7–1 月）→ 二轮建模（2–4 月）→ 三轮闭环（5–6 月），每轮给动作与验收标准。
- **考场 120 分钟分配表**：按题型阶段拆时间，附超时止损铁律与多选期望值策略。
- **分步得分模板**：解析几何、导数、概率、立体几何四类解答题的书写模板——步骤分是给阅卷人看的。
- **每日一练**：14 题原创题库，按日期确定性抽 5 题（同日必同题组、保证含 1 道多选）；单选点选即判分、多选三档判分（全对 1 / 对而不全 0.5 / 错选 0），每题附完整讲解；历史最佳与练习次数本地留存。
- **错题五步法**：登记 → 归因 → 重做 → 三轮回炉 → 模板化，24 项进度清单勾选追踪（localStorage 持久化）。
- **提分优先级与真题三遍法**：资料取舍清单 + 三轮刷真题的阶段用法 + 「别这样用」边界表。
- **响应式与可访问性**：深色模式跟随系统，键盘可达、语义化标题、颜色对比度经 axe 校验。

## 技术栈

- **纯静态 HTML + CSS + 原生 JavaScript**：零构建、零依赖、零 CDN，离线可用。
- **单文件设计系统** `assets/css/styles.css`：设计令牌 + 组件 + 响应式 + 深色模式 + 打印样式。
- **三个小脚本**：`site.js`（导航）、`quiz.js`（每日一练）、`progress.js`（进度清单）。
- **Python 静态检查** `tools/check.py`：页面结构、站内链接/锚点、相对路径、无障碍属性、JS 括号配平。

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
python tools/check.py    # 静态检查：结构 / 链接 / 锚点 / 无障碍 / JS 配平
```

当前基线：**PASS，0 错误 0 警告**（6 页）。详细验证记录见 [PROGRESS.md](./PROGRESS.md)。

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
├─ index.html                  # 首页：Hero + 三步法 + 150 分结构
├─ system.html                 # 知识体系：分值地图 + 七大专题
├─ strategy.html               # 满分策略：三轮复习 + 时间分配 + 得分模板
├─ training.html               # 训练中心：每日一练 + 五步法 + 进度追踪
├─ resources.html              # 资料站：提分优先级 + 真题三遍法
├─ 404.html                    # 友好 404（noindex）
├─ assets/
│  ├─ css/styles.css           # 设计系统（令牌 + 组件 + 响应式 + 深色 + 打印）
│  ├─ js/site.js               # 导航开合、当前页高亮、页脚年份
│  ├─ js/quiz.js               # 题库 14 题、按日抽题、判分讲解、成绩存档
│  ├─ js/progress.js           # 24 项清单持久化、进度条、清空
│  └─ img/favicon.svg          # 满分印章图标
├─ robots.txt · sitemap.xml · site.webmanifest · .nojekyll
├─ .github/workflows/deploy.yml   # GitHub Pages 部署
├─ tools/check.py              # 静态检查脚本
├─ DESIGN.md                   # 设计系统与视觉规范
├─ PROGRESS.md                 # 实施进度与验证记录
├─ HANDOFF.md                  # 维护与交接手册
└─ README.md
```

## 数据与隐私

- 不收集账号、手机号或任何服务端数据；无 Cookie、无统计脚本。
- 训练记录存储在本机 `localStorage`，键名统一以 `gkbaodian:` 开头：
  - `gkbaodian:quiz-best` — 每日一练历史最佳（分值）
  - `gkbaodian:quiz-attempts` — 累计练习次数
  - `gkbaodian:checklist:v1` — 24 项进度清单勾选状态
- 清理浏览器数据、换设备或使用隐私模式会导致记录丢失；页面提供清单「清空进度」按钮（带确认）。
- 存储不可用时（隐私模式禁用 localStorage），脚本 try/catch 静默降级，不阻塞刷题。

## 内容边界

- 题库 14 题为**原创训练题**，不冒充历年真题；真题使用请自行获取官方授权版本。
- 试卷结构（19 题 / 150 分 / 120 分钟、解答题 13-15-15-17-17）基于 2024–2025 新课标Ⅰ卷公开信息整理；各卷型与年份可能调整，**以教育部考试院官方发布为准**。
- 分值地图的专题占比为经验估算，**非题号预测**。
- 「满分」是训练目标，不构成考试结果承诺；本站为个人学习方法整理，非官方考试机构。

## 测试与质量

```bash
python tools/check.py
```

浏览器实测基线（Chromium，2026-12-17）：

- 6 页控制台 0 错误；每日一练完整流程（单选判分 / 多选三档判分 / 结果页 / 再来一组）通过。
- 进度勾选 → 刷新持久化、清空确认流程通过。
- Lighthouse（axe）：深色与浅色模式下 6 页 **accessibility / best-practices / seo 全部 100**。

详细记录与未执行项（Pages 实跑、真机测试）见 [PROGRESS.md](./PROGRESS.md)。

## 文档

- [DESIGN.md](./DESIGN.md)：视觉概念（演算纸 × 蓝墨水 × 满分金印）、设计令牌、信息架构与页面模式。
- [PROGRESS.md](./PROGRESS.md)：已完成范围、验证证据、已知限制与后续计划。
- [HANDOFF.md](./HANDOFF.md)：维护者运行手册、内容扩展方式与常见问题。
