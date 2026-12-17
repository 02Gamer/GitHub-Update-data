# GitHub 项目更新动态

一个自用的纯静态 GitHub 项目更新聚合页，界面模仿 Apple 官网（apple.com.cn）风格：`#f5f5f7` 浅灰背景、白色圆角卡片、`#0071e3` 主题蓝与胶囊控件。页面最上方是白色圆角标题卡片「GitHub 项目更新动态」，更新时间格式为 `2026-12-16 23:56 （UTC+08） 星期三`；下面是搜索/排序/显示条数/标签工具栏和项目卡片。你只需要在 `data/projects.js` 里维护仓库和标签；项目名称、语言、星标以及最近最多 5 条 Releases（页面默认显示 2 条，可切换 2–5 条；没有 Releases 时回退到 Commits）全部由脚本从 GitHub 自动拉取到 `data/updates.js`（仓库简介也会拉取用于搜索，但不在卡片上显示）。

全站使用原生 HTML / CSS / JS：没有 Vue、Vite、Rust 工具链，没有构建步骤，没有 npm 依赖，也不加载外部字体、图片或 CDN。

## 功能

- **Apple 官网风格界面**：`#f5f5f7` 浅灰背景、白色圆角卡片、系统字体栈、`#0071e3` 主题蓝强调色、胶囊标签与按钮、毛玻璃下拉浮层、克制投影；内容最大宽度 1280px（常见桌面容器宽度），桌面上更新条目方块宽度合适，适配桌面与窄屏。
- **顶部标题与更新时间**：页面最上方是白色圆角标题卡片，左侧为「GitHub 项目更新动态」，右侧（窄屏自动换行）为「更新时间」与 `YYYY-MM-DD HH:mm （UTC+08） 星期X` 格式的时间（例如 `2026-12-16 23:56 （UTC+08） 星期三`）；页面底部不再有页脚。
- **主题蓝数字**：标签胶囊里的条目数字与「显示 N 条」步进数值使用与主题一致的蓝色 `#0071e3`。
- **卡片内容**：
  - 头部模仿 GitHub 排版：大号项目名 + 来源胶囊（`Releases` / `Commits`）+ 右侧 GitHub 星标胶囊（GitHub 风格缩写，如 `18.6k`、`190k`）；下一行只有加粗的 `owner/repo` 与语言（没有首字母头像胶囊，也不显示简介）；头部底部有细分隔线。
  - 更新区：每个版本是一张独立的小卡片，顶部一行显示更大字号（15px 加粗、28px 高）的版本胶囊、可选「预发布」胶囊与右侧日期（Release 与 Commit 的版本胶囊统一为默认灰色）；只有 GitHub 上有原始 Release 标题时才显示单行标题（16px，标题为空或与版本号相同时不渲染，不再拼接「v1.8 更新」这类重复标题）；中间是固定两行的摘要（超出两行自动省略，没有摘要时直接省略该行）；底部左侧是发布作者，右侧是「查看详情 →」链接。
  - 底部：可点击的 `#标签` 胶囊，以及上方带同款横线、**居中**显示的「GitHub 仓库 ↗」链接。
  - 桌面 3 列（>1024px）、平板 2 列（701–1024px）、手机 1 列（≤700px）；同一行卡片等高：头部、更新区占位（按当前所选 2–5 条动态预留）、标签行与底部链接都对齐。
- **更新条数自由切换（2–5 条）**：工具栏「显示」采用上下步进按钮（白色圆形按钮内是实心三角 `▼` / `▲`，与排序下拉的细线 chevron 明显区分），可在 2 条 / 3 条 / 4 条 / 5 条之间逐步增减，默认 2 条（到 2 条时下按钮禁用，到 5 条时上按钮禁用）；`data/updates.js` 每个项目最多保存 5 条更新，切换时卡片数量、占位高度、结果栏总数与 URL `limit` 参数同步变化，全部直接展开，不需要点击折叠。
- **预发布 / 正式版选择规则**：按发布时间从新到旧取前 N 条；如果选中的条目里已有正式版就正常显示（例如 正式版v2 > 正式版v1 > 预发布 → 显示两条正式版）；如果选中的条目全是预发布且仓库存在正式版，就用最新正式版替换最早的一条（例如 预发布v2 > 预发布v1 > 正式版 → 显示 2 条时为「预发布v2 + 最新正式版」，显示 3 条时为「预发布v2 + 预发布v1 + 最新正式版」）；没有正式版时保留预发布。`prerelease: true` 的更新在版本胶囊旁显示橙色描边「预发布」胶囊作为测试版标记，正式版没有该胶囊。`zaksabeast/PokeReader` 的 canary 预发布即按此规则展示，并始终保留正式版 `0.8.0`。
- **更新时间徽章（与最新一条更新的版本胶囊合并）**：不再显示「最新」文字标记，也不再单独渲染徽章；徽章只保留绿色「更新」，按最新一条更新发布时间实时计算，不写死在数据里。
  - 30 天内更新：最新一条更新的版本胶囊直接变成绿色徽章（例如 `v1.9` 整个胶囊为绿色）
  - 31 天以上（含超过 1 年）：版本胶囊保持默认灰色，不显示任何徽章，也没有黄色「久未更新」标记
- **顶部标签与卡片标签同步**：工具栏里的胶囊标签由 `data/projects.js` 中所有 `tags` 自动汇总生成（带数量，按使用次数排序）；卡片里的 `#标签` 与顶部一一对应。点击顶部标签或卡片上的 `#标签` 都会切换到同一个标签筛选状态，并同步高亮、URL 与结果栏。
- **手动配置只有两样**：`repo`、`tags`。标签完全由你在 `data/projects.js` 里自定义；仓库信息、星标与更新全部自动拉取。
- **自动拉取 GitHub 数据**：`scripts/update-projects.mjs` 拉取仓库信息和 Releases，每个项目最多保存 5 条；过滤 draft、跳过 `stable` / `v2` 等移动标签，并按上面的「预发布 / 正式版选择规则」选取（时间优先 + 正式版保底）；没有可用 Release 时回退到最近最多 5 条 Commits（摘要直接取提交正文，没有正文时为空，不写合成的「提交 …」提示语）；每条更新同时记录作者 `author` 与预发布标记 `prerelease`。
- **搜索栏**：搜索项目名、仓库简介、仓库名、标签、版本号、标题、摘要和要点——包括全部已存储的历史更新条目；支持多关键词（同时命中）、`#标签`、全角/大小写归一。按 `/` 或 `Ctrl/⌘ K` 聚焦搜索，`Esc` 清空。
- **排序与空状态**：最近更新 / 星标最多 / 名称 A–Z，使用 Apple 官网风格的毛玻璃下拉菜单，菜单宽度与控件完全一致，触发器内文字与箭头整体居中；**仓库删除、改名或读取不到（卡片标红）的项目在任意排序方式下都会自动排在最前面**；支持鼠标与方向键、Home / End、Enter / 空格、Esc；无结果时给出清空入口。
- **可分享的筛选状态**：筛选、排序与显示条数写入 `?tag=烧录卡&q=…&sort=stars&limit=5` 查询参数（`limit` 默认 2 时不写入），刷新或分享链接后状态保持。
- **离线可用**：双击 `index.html` 即可打开，不依赖本地服务器或网络请求。
- **可访问性与响应式**：语义化结构、键盘操作、可见焦点、`prefers-reduced-motion`；桌面 3 列、平板 2 列、手机 1 列。

## 本地预览

直接双击打开 `index.html` 即可；也可以起一个静态服务器：

```bash
python3 -m http.server 4173
# 然后访问 http://localhost:4173
```

没有 `npm install`，没有 `npm run build`。

## 目录结构

```text
.
├── index.html                      # 页面骨架：Apple 官网风格顶部标题卡片（更新时间）与 SVG 图标
├── assets/
│   ├── css/styles.css              # Apple 官网风格全部样式与设计变量
│   └── js/
│       ├── core.js                 # 纯函数核心：合并、5 条存储/2–5 条切换、预发布选择规则、徽章规则、搜索、标签筛选、排序、转义
│       └── app.js                  # 渲染与交互：工具栏、自定义排序下拉菜单、显示条数步进按钮、标签同步、卡片、URL 状态、键盘
├── data/
│   ├── projects.js                 # 手动清单：只放 repo / tags
│   └── updates.js                  # 自动数据：GitHub 项目信息与最多 5 条更新（脚本生成）
├── scripts/update-projects.mjs     # Node 20+ 数据刷新脚本（无第三方依赖）
├── .github/workflows/deploy.yml    # 刷新数据、提交并部署 GitHub Pages
├── favicon.svg
├── README.md
└── AGENTS.md                       # 面向 AI 编程代理的维护约定
```

## 修改项目与标签（手动）

日常只需要编辑 `data/projects.js`。它是严格 JSON，外层包着 `window.REPO_PULSE_PROJECTS = ...;`，里面的每个项目**只放两个字段**，其他信息都不要写：

```jsonc
{
  "projects": [
    {
      "repo": "DS-Homebrew/TWiLightMenu",   // 必填：owner/repo
      "tags": ["菜单替换", "烧录卡", "DSi"] // 自己填写的标签；顶部与卡片 #标签 自动同步
    }
  ]
}
```

当前清单包含 29 个仓库：`DS-Homebrew/TWiLightMenu`、`d0k3/GodMode9`、`DS-Homebrew/GodMode9i`、`zaksabeast/PokeReader`、`edo9300/SCSFW`、`Wokann/SCKILL`、`flashcarts/PassMeLoader`、`ezflash-team/ezbluekernel`、`zaksabeast/PokemonRNGGuides`、`SlyAceZeta/Ribbons.Guide`、`gonzalo-araoz/SV3DS-releases`、`mtvpls/MoonTVPlus`、`HaKu76/PokeRNGKit`、`Decryptu/pokeldn`、`axechaso/frlg-auto-rng`、`Admiral-Fish/PokeFinder`、`Finb/Bark`、`PokeAPI/pokeapi`、`Real96/PokeLua`、`RapidAI/RapidOCR`、`R-YaTian/Luma3DS`、`LumaTeam/Luma3DS`、`DasAmpharos/EonTimer`、`kwsch/PKHeX`、`LegoFigure11/owoow`、`easyworld/pokeldn`、`Wokann/bank_and_mover_offline_patch`、`Xzonn/PCTRGen6`、`vuejs/vitepress`（共 40 个自定义标签）。

修改标签后刷新页面即可生效（顶部标签与卡片 `#标签` 会一起变化），不需要重新拉取 GitHub 数据。新增项目后，运行刷新脚本（或等 GitHub Actions 每日任务）生成 `data/updates.js`；在数据拉取前，卡片会先显示仓库名和「暂时无法获取这个仓库的更新数据」提示。

**仓库删除 / 改名时**：页面按 `data/projects.js` 展示项目，若 `data/updates.js` 里没有对应数据（仓库已删除、改名后还没同步，或从未拉取成功），卡片会使用**红色背景**提示不可用，标题回退为仓库名、星标为 0、语言留空，更新区显示「暂时无法获取这个仓库的更新数据。仓库可能已被删除、改名，或还没有完成第一次同步。」。刷新脚本请求 GitHub API 时不跟随改名重定向：遇到 404 或 301/302/303/307/308 重定向时，会移除该仓库的旧数据并打印警告，让页面卡片变红；只有网络错误、限流或 5xx 等临时失败才保留上次数据。从 `data/projects.js` 移除项目后页面立即不再显示它，下次成功刷新会把它从 `data/updates.js` 中清理掉。

## 自动数据（`data/updates.js`）

`data/updates.js` 由脚本生成，日常**不需要手动修改**。结构是 `window.REPO_PULSE_UPDATES = {...};`：

```jsonc
{
  "meta": { "updatedAt": "2026-12-16T16:40:00+08:00", "source": "GitHub", "releaseLimit": 5 },
  "items": {
    "DS-Homebrew/TWiLightMenu": {
      "name": "TWiLightMenu",
      "description": "……",          // GitHub 仓库简介原文
      "language": "C++",
      "stars": 4195,
      "releases": [
        {
          "kind": "release",          // release 或 commit（无 Releases 时回退）
          "version": "v27.25.1",
          "tag": "v27.25.1",
          "publishedAt": "2026-10-13T02:28:25Z",
          "url": "https://github.com/DS-Homebrew/TWiLightMenu/releases/tag/v27.25.1",
          "title": "v27.25.1 (hotfix)",  // 仅 GitHub 原始 Release 标题；为空或与版本号相同时留空字符串 ""
          "summary": "……",                // Release 从发布说明提取的段落或中文兜底；Commit 直接取提交正文，没有正文时为 ""
          "highlights": ["……", "……"],
          "author": "RocketRobz",     // 发布者 / 提交作者
          "prerelease": false         // 是否预发布（界面显示「预发布」胶囊）
        }
      ]
    }
  }
}
```

徽章颜色由 `releases[0].publishedAt` 与访问当天（北京时间自然日）实时计算，不需要也不应该在数据里写颜色或状态。`meta.updatedAt` 为北京时间 ISO 时间，页面顶部按 `YYYY-MM-DD HH:mm （UTC+08） 星期X` 格式显示（例如 `2026-12-16 23:56 （UTC+08） 星期三`）。页面默认显示前 2 条（按预发布/正式版选择规则），可用工具栏的上下步进按钮切换到 2–5 条。更详细的字段约束与维护约定见 [`AGENTS.md`](AGENTS.md)。

## 部署到 GitHub Pages

1. 在 GitHub 新建仓库，把本目录推送到 `main` 分支（workflow 默认监听 `main`；如果使用其他默认分支，请同步修改 `.github/workflows/deploy.yml` 的 `branches`）。
2. 打开仓库 **Settings → Pages → Build and deployment → Source**，选择 **GitHub Actions**。
3. 推送后，`.github/workflows/deploy.yml` 会上传静态文件并部署。站点地址为 `https://<用户名>.github.io/<仓库名>/`（用户主页仓库则是 `https://<用户名>.github.io/`）。
4. 之后每天北京时间 06:00、12:00、18:00、24:00（对应 UTC 22:00、04:00、10:00、16:00，cron `0 4,10,16,22 * * *`）会自动运行刷新脚本；`data/updates.js` 有变化时自动提交并重新部署，也可以在 Actions 页面手动点击 **Run workflow**。

说明：

- 全站只使用相对路径，放在仓库子路径下无需修改任何配置。
- GitHub Actions 使用 `deploy-pages` 直接部署静态产物，不经过 Jekyll，因此不需要 `.nojekyll`。
- 刷新脚本使用 Actions 自带的 `GITHUB_TOKEN` 调用 GitHub REST API，无需额外配置 Secret。

## 部署到 Cloudflare Pages

### 方式一：Git 集成（推荐）

1. 进入 Cloudflare Dashboard → **Workers & Pages → Create → Pages → Connect to Git**，选择同一个 GitHub 仓库。
2. 构建设置填写：
   - **Production branch**：`main`
   - **Framework preset**：`None`
   - **Build command**：`exit 0`
   - **Build output directory**：`.`（仓库根目录；如果面板提示无效，可改试 `/`）
3. 点击 **Save and Deploy**，之后会得到 `https://<project>.pages.dev`。每次推送到 `main` 都会自动重新部署；纯静态文件原样托管，不需要额外响应头配置。
4. 可选：如果希望定时数据刷新也稳定触发 Cloudflare 构建，在 Cloudflare 项目的 **Settings → Builds & deployments → Deploy hooks** 创建一个 Deploy Hook，把返回的 URL 保存为 GitHub 仓库的 **Settings → Secrets and variables → Actions → New repository secret**，名称填 `CLOUDFLARE_DEPLOY_HOOK`。`deploy.yml` 在定时刷新产生新数据时会自动 POST 这个地址；不配置 Secret 时会跳过这一步。

### 方式二：直接上传

- Dashboard 里选择 **Create application → Pages → Drag and drop your files**，把项目根目录（或它的 zip）拖进去即可。
- 或者使用 Wrangler：

```bash
npx wrangler pages deploy . --project-name repo-pulse
```

> Cloudflare 当前文档对全新的静态站点也推荐 Workers Static Assets；本项目是纯静态文件，同样可以直接作为 Workers 静态资源上传，不需要任何适配。

## 数据自动刷新

`scripts/update-projects.mjs` 只依赖 Node 20+ 的内置 `fetch`，没有任何 npm 依赖：

```bash
GITHUB_TOKEN=ghp_xxx node scripts/update-projects.mjs
```

- 读取 `data/projects.js`，逐个仓库请求 GitHub REST API：
  - `/repos/{owner}/{repo}`：`name`、`description`、`language`、`stargazers_count`
  - `/repos/{owner}/{repo}/releases?per_page=30`：提取最多 5 条更新
  - 没有任何可用 Release 时再请求 `/repos/{owner}/{repo}/commits?per_page=5`
- Release 过滤规则：忽略 draft；跳过 `stable`、`latest`、`nightly` 以及 `v2` 这类移动标签；按 `published_at` 倒序取前 5 条，并按时间优先 + 正式版保底规则选取（若选中的条目全是预发布且存在正式版，用最新正式版替换最早一条；正式版领先时正常显示）。
- 每条更新的 `version` 由 tag 规范化（`langchain-core==1.9.5` → `langchain-core 1.9.5`，`n8n@3.5.8` → `3.5.8`）；`title` 只取 GitHub Release 原始标题（清洗后为空或与 tag / version 相同则留空字符串，不再拼接「更新」）；Release 的 `summary`、`highlights` 从发布说明自动提取，不翻译、不编造（优先 ≥24 字符段落，没有时接受 ≥10 字符短段落，再退回首条要点或中文兜底文案）；Commit 的 `title` 取提交信息首行，`summary` 直接取提交正文清洗后的文本，没有正文时为空字符串（不写「提交 …，完整内容请查看 GitHub。」这类合成文案）。`author` 取 Release 作者 `author.login`（Commit 取 `author.login`，没有时回退提交者名称），`prerelease` 取 Release 的 `prerelease` 标记（Commit 恒为 `false`）。
- 仓库不存在（404）或已改名（GitHub API 返回重定向）时不跟随重定向，也不保留旧数据：该仓库会从 `data/updates.js` 的 `items` 中移除，页面对应卡片显示为红色不可用状态；网络错误、限流或 5xx 等临时失败只打印警告并保留 `data/updates.js` 里上次的数据；全部都是临时失败时不改动文件并返回非 0；内容没有变化时不写文件；只有写回时才把 `meta.updatedAt` 更新为北京时间 ISO 时间 `YYYY-MM-DDTHH:mm:ss+08:00`（精确到秒）。
- 匿名调用限额为 60 次/小时，29 个项目通常需要约 66 次请求（其中 8 个没有 Releases 的项目——含 `ezflash-team/ezbluekernel`、`Real96/PokeLua` 与上一批的 6 个项目——会回退到 Commits 再多 1 次），本地运行仍建议带上 `GITHUB_TOKEN`。
- CI 不依赖任何第三方服务或包。

更多维护约定（硬性约束、线上交互、CSS 规约、发布检查清单）见 [`AGENTS.md`](AGENTS.md)。
