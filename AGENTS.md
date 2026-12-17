# AGENTS.md — GitHub 项目更新动态

本文件写给在此仓库工作的 AI 编程代理与人类维护者。开始修改前请先通读；除非维护者明确要求，不要绕过这里的约束。

## 1. 项目定位与现状

- **是什么**：一个个人自用的纯静态 **GitHub 项目更新动态** 聚合页，界面模仿 **Apple 官网（apple.com.cn）** 风格（`#f5f5f7` 浅灰背景、白色圆角卡片、`#0071e3` 主题蓝、胶囊控件、毛玻璃下拉浮层、克制投影）。页面最上方是白色圆角标题卡片 `.page-head`（「GitHub 项目更新动态」+ 更新时间 `YYYY-MM-DD HH:mm （UTC+08） 星期X`），下面依次是「搜索/排序/更新条数/标签筛选工具栏 + 结果栏 + 卡片网格」，**页面没有页脚**；每个项目一张卡片，展示项目信息与最多 **5** 条更新（页面默认显示 2 条，可在工具栏用上下步进按钮切换 2–5 条）。内容容器最大宽度 1280px（常见桌面内容宽度），桌面三列时更新条目方块宽度更紧凑。
- **明确不要的东西**：顶部只保留 Apple 官网风格标题卡片（标题 + 更新时间），不要扩展成品牌页头、营销首屏、大标题介绍；不要恢复更新脉搏面板、徽章规则页脚、规则说明、旧 `.page-footer` 页脚（「数据来自 GitHub · 更新时间」与「回到顶部」已随页脚删除，更新时间只在顶部显示）、分类筛选按钮、卡片左上角分类名、卡片右上角徽章或原生 `<select>` 控件。维护者明确表示这是个人自用页面，只要卡片为主体。
- **数据怎么来**：手动只需要维护 `data/projects.js` 里的仓库与标签（`tags` 完全自定义）；项目名、语言、星标、Releases（无 Releases 时回退 Commits）全部由 `scripts/update-projects.mjs` 从 GitHub 拉取到 `data/updates.js`。仓库简介 `description` 仍会拉取并用于搜索，但**不在卡片头部显示**。
- **代码分工**：业务规则唯一实现处是 `assets/js/core.js`；渲染与交互在 `assets/js/app.js`；Apple 官网风格样式在 `assets/css/styles.css`；页面骨架在 `index.html`。
- **托管目标**：GitHub Pages（`.github/workflows/deploy.yml`）与 Cloudflare Pages（纯静态直接托管）。
- **当前快照**：`meta.updatedAt = 2026-12-16T23:56:00+08:00`（页面顶部显示 `2026-12-16 23:56 （UTC+08） 星期三`），29 个项目（`DS-Homebrew/TWiLightMenu`、`d0k3/GodMode9`、`DS-Homebrew/GodMode9i`、`zaksabeast/PokeReader`、`edo9300/SCSFW`、`Wokann/SCKILL`、`flashcarts/PassMeLoader`、`ezflash-team/ezbluekernel`、`zaksabeast/PokemonRNGGuides`、`SlyAceZeta/Ribbons.Guide`、`gonzalo-araoz/SV3DS-releases`、`mtvpls/MoonTVPlus`、`HaKu76/PokeRNGKit`、`Decryptu/pokeldn`、`axechaso/frlg-auto-rng`、`Admiral-Fish/PokeFinder`、`Finb/Bark`、`PokeAPI/pokeapi`、`Real96/PokeLua`、`RapidAI/RapidOCR`、`R-YaTian/Luma3DS`、`LumaTeam/Luma3DS`、`DasAmpharos/EonTimer`、`kwsch/PKHeX`、`LegoFigure11/owoow`、`easyworld/pokeldn`、`Wokann/bank_and_mover_offline_patch`、`Xzonn/PCTRGen6`、`vuejs/vitepress`）、40 个自定义标签、131 条已存储更新；单个项目最多 **5** 条更新（1–5 条，按发布时间从新到旧排列），页面默认每个项目显示 2 条，可切换为 2 / 3 / 4 / 5 条。

## 2. 硬性约束（不要破坏）

1. **只用原生 HTML / CSS / JS**。不要引入 Vue、React、Vite、Webpack、TypeScript 构建链、CSS 框架、npm 运行时依赖、外部字体、图标 CDN 或远程图片。没有 `package.json`、没有 `npm install`、没有构建步骤；任何能力都必须能在“直接双击 `index.html`”与纯静态托管下工作。
2. **本地数据同步加载**。页面通过 `index.html` 中的四个 `defer` 脚本按顺序取得：
   - `data/projects.js` → `window.REPO_PULSE_PROJECTS`
   - `data/updates.js` → `window.REPO_PULSE_UPDATES`
   - `assets/js/core.js` → `window.RepoPulseCore`，然后 `assets/js/app.js` 渲染。
   不要改成 `fetch()` 读取 JSON，否则 `file://` 下会因 CORS 失败。
3. **手动与自动数据分离**：
   - `data/projects.js` 的每个项目**只允许** `repo`、`tags` 两个字段；顶层只有 `projects`，**没有** `categories`。不要加 `name`、`description`、`stars`、`releases`、`category` 等字段。
   - `data/updates.js` 是生成文件，只由 `scripts/update-projects.mjs` 写入；不要手工润色或改结构。需要刷新时运行脚本或触发 CI。
4. **禁止内联脚本、内联样式与 `style="..."` 属性**。不要写 `<script>...</script>`、`<style>`、`style=""`，JS 也不要写 `element.style`。颜色与状态一律通过 class / `data-*` + CSS 变量控制。
5. **只用相对路径**。不要出现以 `/` 开头的 `href` / `src` / `url()`，以兼容 GitHub Pages 项目子路径。
6. **业务规则只在 `core.js` 实现**。合并、最多 5 条存储与 2–5 条显示切换、预发布/正式版选择规则、标签筛选、搜索匹配、自然日换算、徽章阈值、排序与转义都在 `assets/js/core.js`；`app.js` 只调用它，不要复制一份“30 / 365”“最多 5 条”或“预发布保底正式版”的判断。
7. **徽章规则不可擅自更改**。如确需调整，同时修改：`assets/js/core.js`、`README.md` 与本文件。徽章**只保留绿色「更新」**（最新一条更新距今 30 天内），并**与最新一条更新的版本胶囊合并**——即 `.version-stamp` 直接变成绿色徽章，不再单独渲染 `.badge` 元素；31 天以上不显示任何徽章 DOM，**不再有黄色「久未更新」徽章**。页面上不新增规则说明区域。
8. **Apple 官网设计语言不可退回旧样式**。不要恢复冷调纸面、衬线大标题、硬边偏移投影、深色胶囊、分类色条或旧 iOS 风格色值（`#f2f2f7` / `#007aff` / `rgba(118,118,128,...)`）；保持 `#f5f5f7` 浅灰背景、白色圆角卡片、`#0071e3` 主题蓝、胶囊控件、毛玻璃浮层与克制投影。不要加载网络字体，使用系统字体栈。
9. **不提交机密**。`scripts/update-projects.mjs` 读取环境变量 `GITHUB_TOKEN`；不要把 token、Cloudflare Deploy Hook URL 或真实 `.env` 写进仓库。

## 3. 文件地图

| 路径 | 作用 | 修改时注意 |
| --- | --- | --- |
| `index.html` | 页面骨架：SVG 图标 sprite、Apple 官网风格顶部标题卡片 `.page-head`（`#page-title` + 单行 `#updated-at` 更新时间 `YYYY-MM-DD HH:mm （UTC+08） 星期X`）、工具栏（搜索 + 排序下拉 + 2–5 条显示上下步进按钮 + 标签胶囊）、结果栏、卡片网格、空状态 | 无内联脚本/样式；脚本顺序 `data/projects.js` → `data/updates.js` → `core.js` → `app.js`（均 `defer`）；标签容器 id 为 `tag-chips`，条数容器 id 为 `limit`（含 `#limit-down` / `#limit-up` 两个 `<button type="button">` 与 `#limit-value`）；**不要加回页脚** |
| `assets/css/styles.css` | 全部 Apple 官网风格样式、设计变量、响应式、减少动态效果 | 不要恢复旧品牌 header/hero/pulse/footer-legend、`.card__top`、`.card__category`、`.cat-dot`、`.chip__dot`、`.card__avatar`、`.card__desc`、`.badge` / `.badge__dot` / `.badge--fresh` / `.badge--stale` 样式；不要再引入分类色；旧的 `.limit__btn` / `.limit__segments` 分段控件、`.limit` 下拉菜单、`.page-footer*` 页脚样式及 `.page-head__times` / `.page-head__time-row` / `.page-head__zone` 双时区样式已删除，不要恢复 |
| `assets/js/core.js` | 纯函数核心（UMD：浏览器 `window.RepoPulseCore`，Node `require`） | 无 DOM 依赖；规则修改后同步 README / AGENTS |
| `assets/js/app.js` | 合并数据、渲染标签胶囊/排序菜单/卡片与更新小卡片、事件绑定、URL 状态、键盘 | 所有数据拼接必须经过 `esc` / `formatInline` / `safeUrl`；不要在 app.js 里重写筛选或截断规则 |
| `data/projects.js` | 手动清单：`projects` 数组，每项 `repo` / `tags` | 花括号内必须是严格 JSON；说明注释只能放在 `window.REPO_PULSE_PROJECTS = ` 之前 |
| `data/updates.js` | 自动数据：`meta` + 按仓库索引的 `items`（GitHub 信息与最多 5 条更新） | 由脚本生成；花括号内必须是严格 JSON；按发布时间倒序；不要手改 |
| `scripts/update-projects.mjs` | 数据刷新脚本（Node 20+，内置 fetch，无第三方依赖） | 只写 `data/updates.js`；`RELEASE_LIMIT = 5`；404/改名重定向不保留旧数据并让卡片标红；网络失败保留旧数据；无变化不写 |
| `.github/workflows/deploy.yml` | 定时刷新（每天北京时间 06:00 / 12:00 / 18:00 / 24:00）→ 提交 `data/updates.js` → 可选 Cloudflare Hook → 部署 GitHub Pages | 刷新与 Pages 部署必须在同一 workflow 内（原因见第 7 节） |
| `favicon.svg` | 站点图标 | 保持独立，不要再放回页头品牌区 |
| `README.md` | 面向使用者的功能、手动配置与部署说明 | 部署步骤、命令或数据结构变化时同步 |
| `AGENTS.md` | 本文件 | 规则、目录或命令变化时同步 |

## 4. 数据契约

### 4.1 手动清单 `data/projects.js`

文件格式：

```js
/* 可选的头部注释，不能出现在 marker 之后 */
window.REPO_PULSE_PROJECTS = {
  "projects": [
    { "repo": "DS-Homebrew/TWiLightMenu", "tags": ["菜单替换", "烧录卡", "DSi"] }
  ]
};
```

| 字段 | 类型 | 约束 |
| --- | --- | --- |
| `projects[].repo` | string | `owner/name`，唯一，格式 `[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+`；用于生成卡片锚点 `project-<slug>` 与请求 GitHub |
| `projects[].tags` | string[] | 手动填写，至少 2 个非空字符串；同一项目内不要重复。页面顶部标签胶囊与卡片上的 `#标签` 都由它自动生成并保持同步；点击任意一处都会按该标签精确筛选 |

不要添加其他字段，顶层不要有 `categories`。文件花括号内必须能被 `JSON.parse` 解析（双引号、无尾逗号、无注释）。

### 4.2 自动数据 `data/updates.js`

文件格式：

```js
/* 脚本生成的头部注释（已有文件会保留原头部） */
window.REPO_PULSE_UPDATES = {
  "meta": { "updatedAt": "YYYY-MM-DDTHH:mm:ss+08:00", "source": "GitHub", "releaseLimit": 5 },
  "items": {
    "owner/repo": {
      "name": "GitHub 仓库名（repo.name）",
      "description": "GitHub 仓库简介原文（可为空字符串）",
      "language": "GitHub 主要语言（可为空字符串）",
      "stars": 12345,
      "releases": [ /* 1–5 条，按 publishedAt 从新到旧 */ ]
    }
  }
};
```

`meta.updatedAt` 是北京时间（UTC+8）的 ISO 时间 `YYYY-MM-DDTHH:mm:ss+08:00`，在数据中精确到秒；`source` 为 `GitHub`；`releaseLimit` 固定 5（存储上限；页面默认展示 2 条，可切换 2–5 条）。`core.formatUpdatedAt(value)` 按北京时间将其格式化为页面顶部展示格式 `YYYY-MM-DD HH:mm （UTC+08） 星期X`（例如 `2026-12-16 23:56 （UTC+08） 星期三`，同时兼容 `Z` / 其他偏移量与旧纯日期）；`formatSnapshotDateTime` / `formatSnapshotUtc` 仍保留给需要秒级展示的场景。页面顶部的 `#updated-at` 使用 `formatUpdatedAt` 文本与原始 ISO `datetime`。页面没有页脚，更新时间只在顶部显示。`items` 的键必须与手动清单里的 `repo` 一一对应（不多不少）。`items` 的顺序跟随清单顺序。

单条更新字段：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `kind` | `"release" \| "commit"` | 优先 `release`；项目完全无可用 Release 时回退 `commit` |
| `version` | string | 版本印章显示文本；由 tag 规范化（见下）或 Commit 短 SHA（7 位） |
| `tag` | string | GitHub 原始 tag（或完整 SHA）；同一项目内唯一 |
| `publishedAt` | string | ISO 8601 UTC 时间戳（Release 取 `published_at \|\| created_at`，Commit 取 author/committer date） |
| `url` | string | 必须以 `https://github.com/` 开头 |
| `title` | string | 只取 GitHub Release 原始标题（清洗后）；若为空或与 tag / version 相同则留空字符串 `""`（**不再拼接 `version + " 更新"`**）；Commit 取首行 |
| `summary` | string | Release：首段有效说明（优先 ≥24 字符的段落；没有时接受 ≥10 字符的短段落）/ 首条要点，或中文兜底，不为空；Commit：直接取提交正文（清洗后），GitHub 提交没有正文时为 `""`——**不再写「提交 xxxxxxx，完整内容请查看 GitHub。」这类合成文案** |
| `highlights` | string[] | 0–3 条要点；可为空数组；不要写 HTML；仅用于搜索与数据保留，卡片不再单独展示要点列表 |
| `author` | string | 发布者 / 提交作者登录名（Release 取 `author.login`；Commit 取 `author.login`，缺失时回退 author/committer name）；可为空字符串 |
| `prerelease` | boolean | Release 是否为预发布；Commit 恒为 `false`；为 `true` 时更新卡片显示「预发布」胶囊 |

`version` 规范化规则：含 `==` 时把连续 `=` 换成空格并 trim（`langchain-core==1.9.5` → `langchain-core 1.9.5`）；匹配 `^[a-z0-9._-]+@(v?\d.*)$` 时取 `@` 后部分（`n8n@3.5.8` → `3.5.8`）；其他保持 tag 原样。

### 4.3 合并规则（`core.mergeProjects(config, updates)`）

- 按 `config.projects` 顺序为每个仓库生成一个合并后的项目对象：手动字段 `repo/tags` + GitHub 字段 `name/description/language/stars` + `releases`（归一化：`kind/version/tag/publishedAt/url/title/summary/highlights/author/prerelease`，按 `publishedAt` 倒序、最多 5 条）+ `hasGithubData`。**不再有 `category` 字段**。
- 缺失 `updates.items[repo]` 时：`name` 回退为仓库名第二段，`description`/`language` 为空字符串，`stars` 为 0，`releases` 为 `[]`，`hasGithubData=false`。
- 单条更新缺少有效 `publishedAt` 或空 `version` 时会被 `normalizeRelease` 丢弃；`getReleases` 也兼容旧对象上的单条 `release` 字段。
- **最新一条 = `releases[0]`**。徽章与「最近更新」排序都只看这一条的 `publishedAt`。没有更新的项目按 `neutral` 处理（不显示徽章）。

### 4.4 常见修改步骤

- **只改标签**：直接改 `data/projects.js` 里对应 `tags`，刷新页面即可，不需要运行脚本；顶部标签胶囊、卡片 `#标签`、标签筛选与搜索会立即同步。
- **新增项目**：在 `data/projects.js` 的 `projects` 追加 `{ repo, tags }`，然后在本地运行刷新脚本或等 CI 定时任务；拉取前卡片为红色不可用背景，显示仓库名和「暂时无法获取这个仓库的更新数据」提示。
- **仓库删除 / 改名 / 读取不到**：页面始终按 `data/projects.js` 渲染项目。若 `data/updates.js` 没有对应仓库数据，`mergeProjects` 回退 `name` 为仓库名、`description`/`language` 为空字符串、`stars` 为 0、`releases` 为 `[]`、`hasGithubData=false`，`app.js` 给卡片加 `.card--unavailable` 与 `data-unavailable="true"`，整张卡片使用红色背景（`--danger-soft: #fee2e2`、`--danger-line`、`--danger-ink`），更新区显示「暂时无法获取这个仓库的更新数据。仓库可能已被删除、改名，或还没有完成第一次同步。」（不显示徽章，仍可打开 GitHub 仓库链接）。刷新脚本请求 GitHub API 时使用 `redirect: 'manual'`，**不跟随仓库改名重定向**：404 / 301 / 302 / 303 / 307 / 308 都视为仓库不存在或已改名，不保留旧数据并从 `data/updates.js` 的 `items` 中移除该仓库，页面卡片随之变为红色；只有网络错误、限流、5xx 等临时失败才保留上次数据并打印警告。从 `data/projects.js` 移除后页面立即不显示该项目，下次成功刷新会将其从 `data/updates.js` 中清理。
- **调整最多条数**：同时修改 `core.js` 的 `RELEASE_LIMIT`（存储上限，当前 5）、`DEFAULT_DISPLAY_LIMIT`（默认显示，当前 2）与 `DISPLAY_LIMITS`（可切换选项，当前 `[2, 3, 4, 5]`）、`scripts/update-projects.mjs` 的 `RELEASE_LIMIT`/`RELEASE_PAGE_SIZE`、`data/updates.js` 的 `meta.releaseLimit`，再更新 `README.md`、`AGENTS.md` 并重新生成数据；如果改可切换选项，还要同步 `index.html` 中 `#limit-value` 的初始文案与 `#limit-down` / `#limit-up` 的初始 `disabled` 状态。

### 4.5 更新条数切换与预发布/正式版选择规则

- **存储与显示分离**：`data/updates.js` 每项目最多保存 5 条（`RELEASE_LIMIT = 5`）；页面默认显示 2 条（`DEFAULT_DISPLAY_LIMIT = 2`），工具栏「显示」上下步进按钮可在 2 / 3 / 4 / 5 条间切换（`DISPLAY_LIMITS = [2, 3, 4, 5]`），卡片只渲染 `core.getReleases(project, state.limit)` 返回的条目；搜索结果摘要与空状态也按当前条数统计已显示的更新数。
- **选择算法（`core.getReleases(project, limit)`，脚本 `pickReleases` 同规则）**：
  1. 归一化并按 `publishedAt` 从新到旧排序，按时间取前 `limit` 条（`limit` 默认取存储上限 5；页面传入 2–5）；
  2. 如果所选条目里已经有正式版（`prerelease === false`，Commit 也是 `prerelease: false`），直接返回这 `limit` 条。例：正式版 v2 > 正式版 v1 > 预发布 → 显示正式版 v2、正式版 v1；
  3. 如果所选条目全是预发布版（`prerelease === true`），且完整列表里存在正式版：用**最新的一条正式版**替换所选列表中**最早的一条**，再按时间倒序排序；没有正式版时保留预发布。例：预发布 v2 > 预发布 v1 > 正式版，显示 2 条时为「预发布 v2 + 最新正式版」；显示 3 条时为「预发布 v2 + 预发布 v1 + 最新正式版」；
  4. `prerelease: true` 的更新在版本胶囊右侧显示橙色描边「预发布」胶囊作为测试版标记，正式版没有该胶囊；`data/updates.js` 中的 `prerelease` 字段来自 GitHub Release 的 `prerelease` 标记。
- **当前示例**：`zaksabeast/PokeReader` 的 canary 预发布（`prerelease: true`）领先于正式版 `0.8.0`，存储列表为 4 条预发布 + 最新正式版 `0.8.0`；默认显示 2 条时展示「最新 canary + 0.8.0」，切换到 3–5 条会依次展示更多 canary 并始终保留 `0.8.0`。

## 5. 徽章与日期规则（核心）

- 常量：`FRESH_DAYS = 30`，`STALE_AFTER_DAYS = 365`，定义在 `core.js`。
- **自然日**：统一按北京时间（UTC+8）计算。实现是给时间戳加 8 小时后取 `YYYY-MM-DD`（`shanghaiDateKey`），再用两个日历日期的 UTC 零点差除以一天并四舍五入得到 `days`；负数（未来日期）夹紧为 `0`。
- **三档状态与徽章**：

  | `days` | `state` | `badge` | `badgeText` | 最新一条更新条目内 |
  | --- | --- | --- | --- | --- |
  | `0..30`（含第 30 天） | `fresh` | `"green"` | `"更新"` | 版本胶囊 `.version-stamp` 直接变绿（加 `version-stamp--fresh`，即徽章与版本胶囊合并），无独立 `.badge` 元素 |
  | `31..365`（含第 365 天） | `neutral` | `null` | `""` | 默认灰色版本胶囊，**不渲染任何徽章 DOM** |
  | `>= 366` | `stale` | `null` | `""` | 默认灰色版本胶囊，**不渲染任何徽章 DOM**（不再有黄色「久未更新」徽章） |

- **边界样例**（参考日 2026-12-15）：`2026-11-15` 为第 30 天（绿色更新胶囊）；`2026-11-14` 为第 31 天（灰色，无徽章）；`2025-12-15` 为第 365 天（灰色，无徽章）；`2025-12-14` 为第 366 天（`state = stale`，但 `badge = null`、`badgeText = ""`，不显示徽章）。`2026-12-14T16:30:00Z` 已是北京时间 12-15 00:30，按 12-15 计。
- **展示位置**：
  - 徽章不在卡片右上角，也不是状态行里单独的 `.badge` 胶囊；它**合并到最新一条更新卡片（`releases[0]`）的版本胶囊 `.version-stamp` 上**：当 `getProjectFreshness().badge === 'green'` 时，`app.js` 给该 `.version-stamp` 加 `version-stamp--fresh` 类（并附 `title="发布于 YYYY-MM-DD，距今 N 天"` 悬浮提示）。同一行右侧 `.update__date` 只显示日期；可选「预发布」胶囊仍跟在版本胶囊之后。
  - 卡片没有 `.card__top` 区域，也没有「最新」文字胶囊；普通/超过一年的更新（`neutral` / `stale`）版本胶囊保持默认灰色，**不渲染 `badge`、不显示「久未更新」、不加占位符**。核心仍返回 `badgeText: "更新"` 仅用于语义，界面上不额外写「更新」文字。
  - 每条更新卡片上的发布日期由 `core.formatDate(release.publishedAt)` 输出 `YYYY-MM-DD`；`getFreshness()` 仍负责计算 `state` / `badge` / 相对时间描述（供核心与外部调用使用），不要另写一套阈值。
  - 页面**没有**徽章规则说明、图例、脉搏面板或 `computeStats()` 驱动的 UI；`computeStats` 仅作为核心函数保留（仍按 `fresh` / `neutral` / `stale` 三档计数）。
- **计算时机**：页面加载时取一次 `new Date()`（`app.js` 里的 `NOW`）。不要求跨午夜自动刷新；刷新页面即可得到新状态。
- **禁止**：在数据里写颜色/状态字段；在 `app.js` 重新写阈值判断；给中性或超过一年的卡片添加“稳定”“久未更新”“无更新”之类的替代徽章、色块或标题属性；恢复独立的 `.badge*` 样式或黄色「久未更新」徽章；把徽章放回卡片右上角；恢复「最新」文字胶囊；把徽章规则说明加回页面。

## 6. 交互与状态（`assets/js/app.js`）

- **状态**：`state = { tag: 'all' | <标签字符串>, query: string, sort: 'recent' | 'stars' | 'name', limit: 2 | 3 | 4 | 5 }`，模块作用域内保存，无全局变量泄漏。`DEFAULT_DISPLAY_LIMIT = core.DEFAULT_DISPLAY_LIMIT`（2），`limit` 由 `core.normalizeDisplayLimit()` 校验（非法值回退 2）。初始化时从合并后的项目收集 `allTags` 映射，用于校验 URL 与点击。
- **URL 同步**：`?tag=<标签>&q=<关键词>&sort=<sort>&limit=<2|3|4|5>`。`syncURL()` 用 `history.replaceState` 且仅在 `http:` / `https:` 下执行；`limit` 等于默认值 2 时不写入参数；`readStateFromURL()` 在初始化和 `popstate` 时恢复并用 `core.normalizeDisplayLimit()` 解析 `limit`；非法标签/排序/条数静默回退默认值；`q` 截断到 120 字符。旧的 `cat` 参数已废弃。
- **更新条数切换控件（`#limit`）**：位于工具栏搜索行，采用**上下步进按钮**：`<div class="stepper" id="limit">` 内左侧标签 `#limit-label`（「显示」），右侧 `.stepper__control`（`role="group" aria-labelledby="limit-label"`）依次是下按钮 `#limit-down`（`#i-caret-down` 实心三角，`aria-label="减少显示的更新条数"`）、数值 `#limit-value`（`aria-live="polite"`，显示「N 条」）、上按钮 `#limit-up`（`#i-caret-up` 实心三角，`aria-label="增加显示的更新条数"`）。点击调用 `stepLimit(-1 | +1)`：在 `core.DISPLAY_LIMITS` 中前后移动一位，`core.normalizeDisplayLimit(...)` 校验后若值变化则 `applyAndRender()`（保留当前搜索词与标签筛选）。`syncControls()` 同步 `#limit-value` 文案并根据边界设置 `disabled`（2 条时下按钮禁用，5 条时上按钮禁用）；`renderCards()` 在 `#project-grid` 上写入 `data-limit="N"` 供 CSS 调整更新区最小高度；切到 5 条时结果摘要的更新总数、卡片内容与占位高度同步变化。重置筛选会把 `limit` 恢复为 2。不要改回下拉菜单、原生 `<select>` 或分段按钮。
- **搜索**：`core.tokenizeQuery` 做 NFKC、转小写、压缩空白、按空格分词、去掉每个 token 的前导 `#`；所有 token 都必须命中 `core.getSearchText` 生成的 haystack（名称、仓库、简介、语言、标签，以及**全部**更新条目的版本、tag、标题、摘要、要点）。空白查询等价于不过滤。
- **标签筛选胶囊（顶部）**：`#tag-chips` 动态生成。统计每个标签覆盖的项目数（同一项目重复标签只计一次），按数量降序、数量相同按首次出现顺序稳定排序；先渲染 `全部`（项目总数），再渲染每个标签 `#标签 + 数量`。胶囊 `data-tag` 与卡片 `.tag` 的 `data-tag` 使用同一份标签字符串；`aria-pressed` 与 `.is-active` 由 `syncChipState()` 同步。
- **卡片标签（与顶部同步）**：卡片内 `.card__tags` 渲染 `<button class="tag" data-tag="...">#标签</button>`。点击卡片标签时：`state.tag = 该标签`、`state.query = ''`、`applyAndRender()`，然后滚动到工具栏顶部并把焦点移到 `#results-summary`（`focusWithoutScroll`，`tabindex="-1"`）。点击顶部胶囊只改 `state.tag`（保留当前搜索词），由 `renderCards()` 重新渲染卡片与高亮状态。**顶部胶囊与卡片标签的标签文本必须完全一致，不得引入第二套分类体系。**
- **排序**：`recent` 按 `releases[0].publishedAt` 降序（并列看星标再按 repo）；`stars` 降序；`name` 用 `localeCompare('zh-Hans-CN')`。**任何排序模式下，不可用仓库（`hasGithubData === false`，如删除/改名/读取不到）都先于可用仓库排在最前面**，然后再按各自排序规则排列。`filterProjects` 不修改入参数组，选项名是 `tag`（不再是 `category`）。工具栏使用自定义下拉菜单而不是原生 `<select>`：`#sort-trigger`（`aria-haspopup="listbox"`、`aria-expanded`）显示当前排序 `#sort-value`；`#sort-menu`（`role="listbox"`）内是 `[role="option"][data-value]`，选中项加 `aria-selected="true"` 与 `.is-selected`，文案由 `SORT_LABELS` 统一维护。**菜单宽度必须与「排序 + 当前排序」控件（`.sort`）一致**：`.sort` 为 `position: relative`，`.sort__control` 为 `position: static`，`.sort__menu` 使用 `left: 0; right: 0; min-width: 0` 并 `top: calc(100% + 8px)`；不要给菜单设置固定最小宽度或负偏移；`.sort__trigger` 的当前值文字与箭头以 `justify-content: center` 整体居中，`.sort__label` 与触发器 `line-height: 1` 保证上下居中。
- **排序菜单交互**：点击触发器展开/收起并聚焦当前选项；触发器上 `ArrowDown` / `ArrowUp` 也可展开；菜单内 `ArrowDown` / `ArrowUp` 循环移动、`Home` / `End` 到首尾、`Enter` / 空格选中、`Esc` 关闭并把焦点还给触发器、`Tab` 关闭菜单；点击菜单外部关闭；按 `/` 或 `Ctrl/⌘ + K` 聚焦搜索时也关闭菜单。选择后调用 `selectSort()` → `applyAndRender()`，状态与 URL 同步。`<select id="sort-select">` 已删除，不要恢复原生下拉；显示条数已改为上下步进按钮，不要改回下拉菜单、原生 `<select>` 或分段按钮。
- **卡片渲染**：每张卡片 `.card` 依次包含：
  1. `<header class="card__identity">`（**模仿 GitHub 头部排版，已精简**）：`.card__title-row` 左侧 `.card__title-main` 为项目名 `.card__name`（26px / 700 / 单行省略，链接到 GitHub 仓库）+ 来源胶囊 `.source-pill`（`Releases` 或 `Commits`，由 `releases[0].kind` 决定；无更新时不渲染），右侧是星标胶囊 `.card__stars`（星形图标 + `core.formatStars()`，GitHub 风格 k / m 缩写，如 `18.6k`、`190k`、`1.3m`，`role="img"`，`aria-label` / `title` 为完整星标数）；标题下一行 `.card__meta`：**只有加粗的 `owner/repo` `.card__repo` + `·` 分隔符 `.meta-sep` + 语言圆点语言名 `.lang`**——**不再渲染 owner 首字母圆形头像 `.card__avatar`，也不再渲染仓库简介 `.card__desc`**（`description` 仍保留在数据与搜索索引里，但卡片头部不显示）；header 底部有细分隔线。**卡片没有左上角分类名，也没有右上角徽章行**；
  2. `<section class="card__updates">`：更新列表（`core.getReleases(project, state.limit)`，按 §4.5 规则最多返回 2–5 条，默认 2 条；`data-limit` 决定最小占位高度）。**每个版本是一张独立 `.update` 小卡片，全部直接展开，不再使用 `<details>` 折叠，也没有「最新」文字胶囊**。每张 `.update` 依次包含：
     - `.update__top`：左侧 `.update__status` 内有 `.version-stamp` 版本胶囊（15px 加粗、28px 高；内部 `.version-stamp__text` 在窄卡片/长版本号时省略号收缩；Release 与 Commit 统一默认灰色，最新一条且 30 天内时加 `version-stamp--fresh` 变成绿色徽章；`index === 0` 且 `freshness.badge === 'green'`）、当 `prerelease === true` 时的 `.update__prerelease`（文案「预发布」）；**不再有独立 `.badge` 元素**；右侧 `<time class="update__date">` 只显示 `YYYY-MM-DD` 日期；
     - `h4.update__title`（**可选**）：只显示 GitHub 原始 Release 标题（清洗后）；当 `release.title` 为空字符串、或与 `release.version` / `release.tag` 相同时，**完全不渲染这个 `<h4>`**（版本胶囊已经显示版本号，避免「v1.8」+「v1.8 更新」重复；不再拼接 `{version} 更新`）。非空时单行省略（16px / 600 / 20px 行高），`title` 属性保留完整标题，支持反引号行内代码；
     - `p.update__desc`：摘要（只展示 `summary`；**固定显示两行**——`height: 40px`、`line-height: 20px`、`-webkit-line-clamp: 2`，超出两行自动省略；`summary` 为空字符串（例如没有正文的 Commit）时**完全不渲染这个 `<p>`**；没有标题时摘要直接跟在 `.update__top` 之后；`highlights` 仍保留在数据与搜索里，但不再单独渲染列表）；
     - `.update__foot`：左侧 `.update__author` 发布者 / 提交作者，右侧 `.update__link`「查看详情」链接（`#i-arrow-right` 图标，`kind === "commit"` 时同样使用「查看详情」）；`.update__foot` 用 `margin-top: auto` 贴底，保证有标题与无标题的更新卡片作者/链接仍在同一水平线；
  3. 标签列表 `.card__tags`：每项是 `<button class="tag" data-tag="标签">#标签</button>`，可点击并筛选（见上）；
  4. `.card__foot`：**顶部有与卡片头部同款的细分隔线（`border-top: 1px solid var(--line-soft)`），下面居中显示唯一的 GitHub 仓库链接**（`justify-content: center`；星标已移到标题右边，不要再放回卡片底部）。
- **空状态**：`0` 个结果时给 `#project-grid` 加 `hidden`、去掉 `aria-busy`，显示 `#empty-state`；文案由 `activeFilterBits()` 组合当前关键词/标签（标签显示为 `标签「#xxx」`），不要写死。
- **清空与重置**：搜索框的 `#search-clear` 只清空关键词并重新聚焦输入框；`#reset-filters`（有任意筛选、非默认排序或非默认条数时显示）重置全部（标签回到「全部」、关键词清空、排序回到最近更新、条数回到 2 条）；空状态的 `#empty-reset` 与 `#empty-browse` 重置全部并滚回工具栏。
- **键盘**：`/`（非输入控件聚焦时）与 `Ctrl/⌘ + K` 聚焦并全选搜索框；搜索框内 `Esc` 有关键词则清空，否则失焦；排序菜单键盘行为见上（显示条数是两个原生按钮，支持 Tab 焦点与 Enter / 空格触发）；`popstate` 重新读取 URL。
- **安全输出**：所有写入 `innerHTML` 的数据字段必须经过 `core.escapeHtml`；允许反引号代码的字段用 `formatInline()`（内部先转义再替换为 `<code>`）；`href` 必须用 `core.safeUrl`（仅允许绝对 `http(s)://`，其余返回 `#`）。新增字段时同步更新 `cardHtml()` 与 `getSearchText()`。
- **无障碍**：结果摘要 `role="status" aria-live="polite"`；按钮必须有可辨名称；标签按钮带 `aria-label="筛选标签 #xxx"`；外部链接 `target="_blank" rel="noopener noreferrer"` 并在 `aria-label` 里说明（在新窗口打开）；排序菜单使用 `aria-haspopup="listbox"` / `role="listbox"` / `role="option"` / `aria-selected`；显示条数步进控件使用 `role="group" aria-labelledby="limit-label"`，上下按钮是带 `aria-label` 的原生 `<button type="button">`，到达边界时设置 `disabled`，数值 `#limit-value` 带 `aria-live="polite"`；顶部更新时间使用单个 `<time class="page-head__time" id="updated-at" datetime="...">`（文本为 `YYYY-MM-DD HH:mm （UTC+08） 星期X`，没有旧的 UTC 时间节点和页脚时间）；更新卡片使用 `<article>` + `<h4>` + `<time>` 等语义元素，不要用 div 堆叠交互控件。
- **已删除的旧功能**：不要恢复「更新脉搏」圆点面板、roving tabindex、`goToProject()`、`.card.is-target` 高亮、`headerUpdated`、`pulseStamp`、卡片左上角分类名、分类筛选、卡片右上角徽章、原生 `<select id="sort-select">`、静态不可点击标签、`<details>` 折叠更新、「最新」文字胶囊、卡片底部星标、要点列表渲染、圆形首字母头像 `.card__avatar`、卡片简介 `.card__desc`、独立徽章 `.badge` / `.badge--fresh` / `.badge--stale`、黄色「久未更新」徽章、合成的 `{version} 更新` 标题、Commit 专用蓝色版本胶囊（`.update[data-kind="commit"] .version-stamp`）、合成的「提交 …，完整内容请查看 GitHub。」摘要、`.page-footer` 页脚（`#footer-updated`、`回到顶部`）、显示条数下拉菜单（`#limit-trigger` / `#limit-menu` / `selectLimit` 等）与分段控件（`.limit__btn` / `.limit__segments`）等；`app.js` 不再要求这些 DOM 存在。

## 7. 数据刷新脚本与 CI 流程

### 7.1 `scripts/update-projects.mjs`

- 读 `data/projects.js`（`window.REPO_PULSE_PROJECTS = ` 标记后必须是严格 JSON）；读已有 `data/updates.js`（`window.REPO_PULSE_UPDATES = `）用于对比与失败兜底；写回时保留已有头部注释，2 空格缩进 JSON。
- 每个项目请求两个 GitHub REST API 端点（并发）：
  - `/repos/{owner}/{repo}` → `name`、`description`、`language`、`stargazers_count`；
  - `/repos/{owner}/{repo}/releases?per_page=30` → 发布列表。
- Release 选取规则（`pickReleases`）：
  1. 忽略 `draft` 或没有 tag/时间的条目；
  2. 过滤移动标签：`stable`、`latest`、`nightly`、`canary`、`edge`、`current`、`head`、`main`、`master`，以及只有主版本的 `v2` / `3` 这类 tag（注意只过滤 tag 完全等于这些词的发布，像 PokeReader 的 `canary-2026-11-15-14-28` 不会命中）；
  3. 若过滤后为空，退回全部非 draft 发布（保证不空手而归）；
  4. 按 `published_at || created_at` 倒序取最多 5 条（`RELEASE_LIMIT = 5`），然后执行与 `core.getReleases` 相同的**时间优先 + 正式版保底**规则：如果所选 5 条里已经有正式版（`prerelease === false`）就保持不变；如果所选 5 条全是预发布且列表中存在正式版，就用最新的一条正式版替换所选列表中最早的一条并重新按时间倒序排序；没有任何正式版时保留预发布。保持这一顺序写入；`core.getReleases` 也会按发布时间倒序并执行同样规则（并支持按 2–5 条截取）。每条额外写入 `author`（`release.author.login`，缺失为空字符串）与 `prerelease`（`!!release.prerelease`）。
- 文本提取（`extractAutoContent`）：
  - `cleanReleaseTitle` 清洗 release name，去掉与 tag/version 重复的前缀；若结果为空或与 tag/version 相同，`title` 留空字符串（**不再回落 `version + " 更新"`**），最长 96 字符；
  - `collectParagraphs` 取有效段落（跳过标题、列表、引用、表格、HTML、图片、`What's Changed`、`Full Changelog`、`New Contributors`、`Changes since`、`Note:` 等噪音）：优先第一段长度 ≥ 24 字符的有效段落；若没有，则接受第一段长度 ≥ 10 字符的短段落（例如 PokeReader 的 `Fix Ultra Sun on citra`），`clip` 到 180 字符；
  - `collectBullets` 取前 3 条有效列表项（过滤短句、无空格标题、链接、重复项，去掉 `by @user in #123` 尾巴），每条 `clip` 到 110 字符；
  - 没有可用段落时用首条要点作摘要；都没有时写中文兜底 `该项目发布了新版本 {version}，完整变更请查看 GitHub 发布说明。`；
  - 全部内容来自 GitHub 原文，脚本不翻译、不编造。
- 如果某个项目没有任何可用 Release，则请求 `/repos/{owner}/{repo}/commits?per_page=5`，生成 `kind: "commit"` 的最多 5 条更新（仓库不足 5 条提交时有多少取多少；7 位短 SHA 作 `version`，提交信息首行作标题，提交正文清洗后作 `summary`——**直接提取 GitHub 原文，没有正文时 `summary` 为空字符串 `""`，不写「提交 xxxxxxx，完整内容请查看 GitHub。」之类的合成文案**；`author` 取 `commit.author.login`，没有时回退 author/committer name；`prerelease` 恒为 `false`）。
- 失败与写入策略：
  - 单项目异常只 `console.warn`；若 `data/updates.js` 里有该仓库上次的数据则原样保留，否则跳过该仓库；
  - 全部项目失败时 exit 1 且不写文件；
  - `items` 与 `meta.source` / `meta.releaseLimit` 都未变化时不写文件；
  - 仅在写回时把 `meta.updatedAt` 更新为北京时间（UTC+8）的 ISO 时间 `YYYY-MM-DDTHH:mm:ss+08:00`（`shanghaiNow()`，精确到秒）；
  - 某仓库在 `projects.js` 中被删除后，下次成功刷新会从 `data/updates.js` 中移除。
- API 限额：匿名 60 次/小时；29 个项目每次运行约 66 个请求（其中 8 个没有 Releases 的项目——`ezflash-team/ezbluekernel`、`Real96/PokeLua` 与上一批的 6 个项目——会触发 Commits 回退再多 1 个请求）。本地批量运行请带 `GITHUB_TOKEN`。

### 7.2 `.github/workflows/deploy.yml`

- 触发：`push` 到 `main`、`schedule`（`0 4,10,16,22 * * *`，对应北京时间每天 06:00、12:00、18:00、24:00 四次）、`workflow_dispatch`。
- 权限：`contents: write`、`pages: write`、`id-token: write`；`concurrency: pages`。
- `build` job 顺序：`checkout@v7` → `setup-node@v7`（Node 22）→（非 push 时，`continue-on-error`）`node scripts/update-projects.mjs`（带 `GITHUB_TOKEN`）→（非 push 时）若 `data/updates.js` 有 diff 则 bot 提交并推送，输出 `changed=true/false` →（可选、`continue-on-error`）POST `CLOUDFLARE_DEPLOY_HOOK` → `configure-pages@v6` → `upload-pages-artifact@v5`（`path: .`、`include-hidden-files: true`）。
- `deploy` job：`needs: build`，`environment: github-pages`，`deploy-pages@v5`。
- **不要把它拆成“只更新数据”和“只部署 Pages”两个 workflow**：用 `GITHUB_TOKEN` 推送的提交不会再触发其他 `push` workflow，因此定时刷新必须在同一次运行里完成 Pages 部署。
- 失败处理：刷新步骤 `continue-on-error: true`，即使 GitHub API 暂时失败或刷新失败，Pages 仍会使用现有数据部署。
- 默认分支必须是 `main`；用户仓库若用其他默认分支，需要同步修改 `on.push.branches` 与文档。

## 8. 设计与 CSS 约定（`assets/css/styles.css`）

- **Apple 官网视觉变量**：背景 `--bg/--paper: #f5f5f7`、卡片 `--surface: #ffffff`、内嵌更新条目 `--surface-2: #f5f5f7`、文字 `--ink: #1d1d1f` / `--ink-2: #424245` / `--ink-muted: #6e6e73` / `--ink-tertiary: #86868b`、主题蓝 `--accent: #0071e3`（hover `#0077ed`、浅底 `rgba(0,113,227,0.1)`）、灰度填充 `--fill-gray: #f5f5f7` / `--fill-gray-strong: #e8e8ed`、分隔线 `--line: #d2d2d7` / `--line-soft`；容器 `--container: 1280px`（常见桌面内容宽度）、卡片圆角 `--radius-card: 18px`、控件胶囊圆角 `--radius-control: 999px`。绿色 `--fresh-*` 用于 30 天内的绿色更新版本胶囊；橙色 `--amber-*`（`#bf4800` 体系）仅用于「预发布」胶囊与加载错误文案，不再用于「久未更新」徽章；红色 `--danger-*`（`#d70015` 体系，浅底 `#fee2e2`）仅用于删除/改名/读取不到的不可用卡片背景与提示文字。**不要恢复分类色 `[data-category]`、`.cat-dot`、`.card__category` 或旧 iOS 色值（`#f2f2f7` / `#007aff`）**。
- **字体**：`--font-display` 与 `--font-sans` 都是系统 UI 字体栈（`"SF Pro Display" / "SF Pro Text"` 优先，其次 `-apple-system, BlinkMacSystemFont, "PingFang SC", "Helvetica Neue", "Segoe UI", "Microsoft YaHei", sans-serif`）；`--font-mono`（`"SF Mono", ui-monospace, ...`）**仅**用于版本印章、`/` 快捷键提示与内联代码。不要加载网络字体，不要恢复衬线标题。
- **页面结构**：
  - `main > section.browser.container#updates` 内依次是 `.page-head`（`.page-head__title` 标题「GitHub 项目更新动态」+ `.page-head__updated`：`.page-head__updated-label`「更新时间」+ 单个 `<time class="page-head__time" id="updated-at">`，文本为 `YYYY-MM-DD HH:mm （UTC+08） 星期X`）、`.toolbar`（搜索 + 自定义排序菜单 + `#limit` 显示条数上下步进按钮 + `#tag-chips` 标签胶囊）、`.results-bar`（结果摘要 + 重置按钮）、`.card-grid#project-grid`、`.empty-state`、`<noscript>`；
  - **页面没有页脚**：`</main>` 后直接 `</body>`，不要恢复 `.page-footer`、「数据来自 GitHub · 更新时间」或「回到顶部」；
  - `.page-head` 是唯一的页面标题区：Apple 官网风格白色圆角卡片（`background: var(--surface); border-radius: var(--radius-card); box-shadow: var(--shadow-card); padding: 22px 26px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 24px`）；标题 `clamp(28px, 4vw, 40px)` / 600 / `letter-spacing: -0.025em`；更新时间为 `.page-head__updated` 内的「更新时间」小标签 + `.page-head__time`（`13px` 次级灰、`font-variant-numeric: tabular-nums`，单行显示如 `2026-12-16 23:56 （UTC+08） 星期三`）；`640px` 以下卡片内边距收紧为 `18px` 且更新时间自动换行左对齐。没有 sticky 头部，也不要把标题卡片扩展成旧的品牌首屏或大标题介绍。
- **工具栏与控件**：`.toolbar` 白底、18px 圆角、`--shadow-card`；`.search` / `.sort` / `.stepper` 使用 `--fill-gray`（#f5f5f7）灰底、999px 胶囊圆角，聚焦时变白并用 `rgba(0,113,227,...)` 蓝色外圈；`.chip` 为胶囊（999px 圆角），未选中灰底深字且 `font-weight: 400`，`.is-active` 为 `--accent` 蓝底白字，标签胶囊内 `.chip__hash` 显示主题蓝 `#`、`.chip__count` 使用主题蓝文字（`color: var(--accent)`）与浅蓝底（`--accent-soft`），激活态下两者变白。`.sort__trigger` 用主题蓝文字 + 蓝色 chevron；`.sort` 为 `position: relative`、`.sort__control` 为 `position: static`，`.sort__menu` 为绝对定位毛玻璃浮层（`z-index: 40`、`top: calc(100% + 8px)`、`left: 0; right: 0; min-width: 0`，宽度与排序控件 `.sort` 完全一致；白色半透明 + `backdrop-filter`、14px 圆角、`--shadow-pop`），`.sort__option` 圆角 10px（`min-height: 38px; padding: 0 10px` 保证上下居中），`.is-selected` 为浅蓝底蓝字并用 `::after` 显示蓝色「✓」。`.sort__trigger` 内当前值文字与 `.sort__chevron` 用 `justify-content: center; gap: 5px` 整体居中，`.sort__label` / `.sort__trigger` 用 `line-height: 1` 保证上下居中。显示条数控件 `#limit` 为上下步进按钮：`.stepper`（灰底、999px 圆角、`padding: 0 4px 0 12px`）内左侧 `.stepper__label`（「显示」）+ `.stepper__control`（高 44px、`gap: 4px`，含 `.stepper__btn` 下箭头 `#limit-down`、`.stepper__value` `#limit-value`、`.stepper__btn` 上箭头 `#limit-up`）；排序使用 `#i-chevron-down` 细线 chevron，步进按钮使用 `#i-caret-down` / `#i-caret-up` 实心三角图标（12px）以区分两种控件；`.stepper__btn` 为 30px 白色圆形（999px）按钮并带轻微投影，hover 浅蓝底，`:disabled` 透明底、次级灰并降低透明度，`:focus-visible` 蓝色外圈；`.stepper__value` 同样使用主题蓝文字与标签计数保持同色。旧的 `.limit__btn` / `.limit__segments`、`.limit` 下拉菜单与 `.page-footer*` 页脚样式已删除，不要再引入分段按钮、显示条数下拉菜单或页脚。不要再引入硬边偏移投影、深色选中态或比触发器更宽的菜单。
- **卡片（统一尺寸与对齐）**：白底、`--radius-card`（18px）圆角、`--shadow-card`（克制投影）、hover 仅上移 1px 并加深投影；不可用仓库卡片（`.card--unavailable` / `data-unavailable="true"`）整张使用红色背景 `--danger-soft` 与红色系边框/文字，用于删除、改名或读取不到数据的项目。`--container: 1280px` 是常见桌面容器宽度，使页面左右留白更合理，同时桌面三列卡片与其中更新条目方块保持合适宽度。同一行卡片必须等高且内部区块对齐（顶部横线、标签行、底部分隔线与 GitHub 链接处在同一水平线）：
  - **头部固定高度**：`<header class="card__identity">` 底部有 `1px solid var(--line-soft)` 分隔线。`.card__title-row` 固定高度 34px、两端对齐：左侧 `.card__title-main`（`.card__name` 26px / 600 / 单行省略 + `.source-pill` 灰底胶囊 `Releases` / `Commits`），右侧 `.card__stars` 灰底胶囊 + 橙黄色星形图标；`.card__meta` 固定高度 20px、`margin-top: 8px`，**只含加粗 `.card__repo`（单行省略）+ `.meta-sep` + `.lang`**——已删除 `.card__avatar` 与 `.card__desc`，不要恢复；header `padding-bottom: 14px`。
  - **更新区**：`.card-grid` 默认一行 **3** 列（桌面）；`.card__updates` 为纵向 flex，`gap: var(--update-gap)`（10px），`margin-top: 14px`，最小高度由 `#project-grid` 的 `data-limit` 决定：`[data-limit="2"]` 为 310px（`150*2+10`）、`"3"` 为 470px（`150*3+20`）、`"4"` 为 630px（`150*4+30`）、`"5"` 为 790px（`150*5+40`），保证同一行卡片下方标签行与底部对齐；基础规则保留 `min-height: calc(var(--update-height) * 2 + var(--update-gap))` 作为无属性时的回退。每张 `.update` 固定 `height: var(--update-height)`（150px），`flex: none`、`display: flex; flex-direction: column; overflow: hidden`，`padding: 12px 14px`、`--surface-2`（#f5f5f7）背景、`1px solid var(--line-soft)` 描边、12px 圆角；内容区高度 126px，内部固定高度为：`.update__top` 28px、**可选** `.update__title` 20px（`margin-top: 8px`，16px / 600，无标题时不渲染）、`.update__desc` 40px（两行省略；有标题时 `margin-top: 4px`，紧跟 `.update__top` 时由 `.update__top + .update__desc` 设为 `margin-top: 8px`；`summary` 为空时不渲染）、`.update__foot` 20px 且 `margin-top: auto` 贴底。改动字号、行高或间距时必须重新检查是否溢出，不要破坏统一尺寸与底部对齐。
  - **更新卡片内部**：`.update__top` 两端对齐（左 `.update__status` 内是 `.version-stamp` + 可选 `.update__prerelease`，右 `.update__date`；**没有 `.badge`**）；`.version-stamp` 高度 28px、字号 15px / 600 / 等宽字体、`padding: 0 10px`、圆角 8px，`flex: 0 1 auto; min-width: 0`，内部 `.version-stamp__text` 负责 `overflow: hidden; text-overflow: ellipsis; white-space: nowrap`，让长版本号（如 PokeReader 的 `canary-2026-11-15-14-28`）在窄卡片里收缩而不挤掉「预发布」胶囊与日期；默认 `#e8e8ed` 灰底胶囊——**Release 与 Commit 统一使用默认灰色，不再给 Commit 单独上蓝色**；`.version-stamp--fresh` 为绿底绿字（`--fresh-soft` / `--fresh-ink`），作为最新一条更新 30 天内的绿色「更新」徽章并覆盖默认灰色；`.update__prerelease` 是橙色描边透明底胶囊（`flex: none`）；`.update__foot` 两端对齐（左 `.update__author` 次级灰单行省略，右 `.update__link` 蓝色链接 + `#i-arrow-right` 箭头，悬停箭头右移 2px）。
  - **标签行**：`.card__tags` 固定 `height: 28px; margin: 14px 0; flex-wrap: nowrap; overflow: hidden`，标签不换行、保持单行高度；`.tag` 是浅蓝底主题蓝字可点击胶囊（999px 圆角，hover 加深、active 轻微缩放）。
  - **底部**：`.card__foot` 使用 `margin-top: auto; padding-top: 12px; border-top: 1px solid var(--line-soft); justify-content: center`（顶部横线风格与卡片头部一致），`.card__link` 高 28px 并居中。
  - 根变量 `--update-height: 150px` 与 `--update-gap: 10px` 控制更新卡片尺寸；不要随意修改而不更新 `min-height` 与内部固定高度。
- **徽章样式**：徽章已与版本胶囊合并——最新一条更新距今 30 天内时，`.version-stamp` 加 `.version-stamp--fresh` 直接呈现为绿色胶囊（`--fresh-soft` 底、`--fresh-ink` 字），并带 `title` 悬浮说明；不再有独立 `.badge` / `.badge__dot` / `.badge--fresh` / `.badge--stale` 样式，也不再有任何黄色「久未更新」样式，也没有 Commit 专用的蓝色版本胶囊。页面已没有 `.card__top`、`.card__avatar`、`.card__desc`、`.update--latest`、`.update--older`、`.update__flag`、`.update__points`、`.legend-badge-*` 等样式，不要恢复。
- **断点**：**响应式列数**——桌面（`>1024px`）卡片一行 3 列；平板（`701–1024px`）一行 2 列（`@media (max-width: 1024px)`，gap 16px）；手机（`≤700px`）一行 1 列（`@media (max-width: 700px)`，gap 16px，同时收紧工具栏内边距与 chips）。`640px` 搜索/排序/显示条数控件纵向排列（隐藏 `/` 提示、排序触发器右对齐，标题卡片内边距收紧为 18px 且更新时间自动换行左对齐，步进控件 `justify-content: space-between` 且 `.stepper__control { flex: 1; justify-content: flex-end; gap: 6px; }` 让上下按钮与数值成组靠右），排序下拉菜单仍 `left: 0; right: 0` 跟随 `.sort` 容器全宽；`560px` 收紧卡片与更新内边距、缩窄标题（`.update__title` 15px）；`390px` 再缩小版本胶囊（`height: 26px; font-size: 13.5px; padding: 0 8px`）、日期与星标胶囊。所有改动必须在 360px 宽度下不横向溢出（长版本号、长标题、长 URL 都要能换行或省略）。
- **动效与焦点**：只有 hover/active 过渡与下拉菜单 chevron 旋转，没有卡片入场动画；`@media (prefers-reduced-motion: reduce)` 中禁用平滑滚动、过渡与悬停/按压缩放。全局 `:focus-visible { outline: 3px solid rgba(0,113,227,0.55); outline-offset: 2px; }`；搜索与排序容器用 `:focus-within` 画蓝色外圈；步进按钮用自身 `.stepper__btn:focus-visible` 蓝色外圈；下拉选项与胶囊保留可见键盘焦点；不要移除可见焦点。
- **`[hidden]`**：`[hidden] { display: none !important; }` 必须保留，否则 `.empty-state { display:flex }`、`.text-btn { display:inline-flex }` 会覆盖 `hidden` 属性。

## 9. 常用命令与验证

```bash
# 本地预览（任选其一）
# 1) 直接双击 index.html
python3 -m http.server 4173          # 2) 然后打开 http://localhost:4173

# 手动刷新 GitHub 数据（有 token 更稳）
GITHUB_TOKEN=ghp_xxx node scripts/update-projects.mjs
```

- 当前环境没有 `npm` 脚本、没有测试/linter/打包器；也不要为了“方便”添加它们或把测试文件上传到仓库。
- 本地刷新脚本失败时：检查网络、`GITHUB_TOKEN` 是否有效、API 限额（匿名 60 次/小时，带 token 5000 次/小时）。
- 部署注意：GitHub Pages 需在仓库 Settings → Pages → Source 选 **GitHub Actions**；Cloudflare Pages Git 集成的 Build command 填 `exit 0`、Build output directory 填 `.`（无效时试 `/`）。GitHub Actions 通过 `deploy-pages` 直接部署静态产物，不经过 Jekyll，因此不需要 `.nojekyll`。

## 10. 修改前检查清单

- [ ] 双击 `index.html` 无控制台报错；页面最上方是 Apple 官网风格白色圆角标题卡片：`GitHub 项目更新动态` 与「更新时间」，时间格式为 `YYYY-MM-DD HH:mm （UTC+08） 星期X`（例如 `2026-12-16 23:56 （UTC+08） 星期三`，与 `meta.updatedAt` 的北京时间一致），下面是搜索/排序/显示条数/标签工具栏、结果栏与卡片网格；页面底部没有页脚；没有额外品牌首屏、脉搏面板、徽章规则说明；整体是 Apple 官网风格（#f5f5f7 浅灰背景、白圆角卡片、#0071e3 主题蓝、胶囊控件、克制投影），内容最大宽度 1280px。
- [ ] 顶部标签胶囊与卡片上的 `#标签` 完全同步：顶部标签由 `tags` 自动汇总并带数量，点击顶部胶囊或卡片 `#标签` 都能筛选同一标签并高亮对应胶囊；搜索、空状态、重置按钮均正常；更新卡片全部直接展开；标签胶囊数量与步进数值为与主题一致的蓝色。
- [ ] 自定义排序下拉菜单（鼠标与键盘）外观符合 Apple 官网风格，不出现系统原生下拉弹层；触发器内文字与箭头左右、上下居中；菜单宽度与排序控件完全一致。
- [ ] 工具栏「显示」上下步进按钮可在 2 / 3 / 4 / 5 条之间切换：点击上/下按钮数值每次增减 1 条，2 条时下按钮禁用、5 条时上按钮禁用；切换后卡片更新数量即时变化、同排卡片标签与底部仍对齐（`#project-grid[data-limit]` 控制 `min-height`）、结果栏更新总数同步变化、URL 带 `limit=…`（默认 2 不带参数）、重置恢复 2 条。
- [ ] 响应式列数：PC（>1024px）一行 3 张卡片；平板（701–1024px）一行 2 张；手机（≤700px）一行 1 张；360px 与 1280px+ 宽度下无横向溢出。
- [ ] 预发布/正式版选择规则正确：按时间倒序取前 N 条；若前 N 条全是预发布且存在正式版，则用最新正式版替换最早一条；正式版领先时正常显示；`prerelease: true` 的更新显示橙色描边「预发布」胶囊（例如 PokeReader 默认显示最新 canary + 正式版 0.8.0）。
- [ ] 卡片头部模仿 GitHub 排版：标题 + `Releases` / `Commits` 胶囊 + 右侧星标胶囊；下一行只有加粗 `owner/repo` + `·` + 语言，没有首字母头像胶囊，也没有简介行；头部底部有细分隔线。
- [ ] 卡片左上角没有分类名；徽章只保留绿色「更新」并与最新一条更新的版本胶囊合并（30 天内版本胶囊直接为绿色），超过 30 天保持灰色、没有任何独立徽章或黄色「久未更新」徽章；没有「最新」文字胶囊；标签是 `#标签` 可点击按钮；卡片底部「GitHub 仓库」链接居中且上方有与头部同款的横线。
- [ ] 每个项目卡片按当前所选条数显示 2–5 张更新小卡片（数据不足时显示已有条数），按时间倒序；每张更新卡片都有版本胶囊（15px 加粗、28px 高的较大胶囊；最新 30 天内为绿色更新徽章，Release 与 Commit 统一默认灰色，可选「预发布」）、日期、有 GitHub 原始标题时才显示的单行标题（空标题或与版本号相同时不显示，不出现「v1.8 更新」这类重复标题）、固定两行摘要（超出省略；无正文的 Commit 不显示摘要，也不出现「提交 …，完整内容请查看 GitHub。」）、作者与「查看详情」链接；无更新时显示空提示。
- [ ] 桌面 3 列时同一行卡片等高：头部横线、更新区起止位置、标签行、底部分隔线与 GitHub 链接均在相同水平线（条数不足的项目通过对应 `data-limit` 的 `min-height` 占位对齐）。
- [ ] 徽章边界仍是 30 天内绿色「更新」/ 31 天无 / 365 天无 / 366 天 `state = stale` 但同样不显示徽章（`badge = null`）；中性/超过一年不渲染任何徽章 DOM；规则没有写进数据。
- [ ] `data/projects.js` 仅含顶层 `projects`，每个项目只含 `repo` / `tags`；`data/updates.js` 的 `meta.updatedAt` 为精确到秒的北京时间 ISO 时间（`YYYY-MM-DDTHH:mm:ss+08:00`），`meta.releaseLimit` 为 5，每个项目 1–5 条更新，且每条更新含 `author`（字符串）与 `prerelease`（布尔），`title` 为字符串（只来自 GitHub 原始标题，可为空字符串，不含 `{version} 更新` 合成标题），`summary` 对 Release 不为空、对 Commit 允许为空字符串且不含「提交 …，完整内容请查看 GitHub。」合成文案；没有手改 `data/updates.js` 的业务字段。
- [ ] 360px 与 1280px+ 宽度下无横向溢出；键盘可以到达所有控件，焦点可见；`prefers-reduced-motion` 下无位移动画。
- [ ] 没有引入框架、构建步骤、外部 CDN/字体、内联脚本、内联样式或 `style=""`；没有以 `/` 开头的资源路径。
- [ ] 没有把 `publishedAt` 写死成徽章状态或颜色。
- [ ] 改动 schema、命令、条数上限或部署流程时，已同步 `README.md`、`AGENTS.md` 与 workflow。
