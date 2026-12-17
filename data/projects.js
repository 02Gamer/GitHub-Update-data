/*
 * 项目清单（手动维护）
 * ------------------------------------------------------------
 * 这里只放需要自己维护的内容：仓库与标签。
 * 其余信息（项目名、简介、语言、星标、Releases / Commits）全部由
 * scripts/update-projects.mjs 从 GitHub 自动拉取，写入 data/updates.js。
 *
 * - 新增项目：在 projects 数组追加 { "repo": "owner/repo", "tags": ["标签"] }。
 * - 修改标签：直接改 tags 数组即可，不需要碰 data/updates.js；
 *   页面顶部标签筛选与卡片上的 #标签 都由这里自动生成并保持同步。
 * - 花括号内必须是严格 JSON（双引号、无尾逗号、无注释）。
 */
window.REPO_PULSE_PROJECTS = {
  "projects": [
    { "repo": "DS-Homebrew/TWiLightMenu", "tags": ["菜单替换", "烧录卡", "DSi"] },
    { "repo": "d0k3/GodMode9", "tags": ["3DS", "NAND"] },
    { "repo": "DS-Homebrew/GodMode9i", "tags": ["文件管理器", "Nintendo DS", "NAND"] },
    { "repo": "zaksabeast/PokeReader", "tags": ["3DS", "Pokemon", "RNG"] },

    { "repo": "edo9300/SCSFW", "tags": ["烧录卡", "固件", "GBA"] },
    { "repo": "Wokann/SCKILL", "tags": ["烧录卡", "固件", "GBA"] },
    { "repo": "flashcarts/PassMeLoader", "tags": ["烧录卡", "引导", "GBA"] },
    { "repo": "ezflash-team/ezbluekernel", "tags": ["烧录卡", "核心", "GBA"] },

    { "repo": "zaksabeast/PokemonRNGGuides", "tags": ["Pokemon", "RNG", "指南"] },
    { "repo": "SlyAceZeta/Ribbons.Guide", "tags": ["Pokemon", "工具", "图鉴"] },
    { "repo": "gonzalo-araoz/SV3DS-releases", "tags": ["3DS", "游戏", "移植"] },
    { "repo": "mtvpls/MoonTVPlus", "tags": ["影视", "播放器", "自托管"] },
    { "repo": "HaKu76/PokeRNGKit", "tags": ["Pokemon", "RNG", "工具"] },
    { "repo": "Decryptu/pokeldn", "tags": ["Pokemon", "ESP32", "Switch"] },
    { "repo": "axechaso/frlg-auto-rng", "tags": ["Pokemon", "RNG", "自动化"] },
    { "repo": "Admiral-Fish/PokeFinder", "tags": ["Pokemon", "RNG", "工具"] },
    { "repo": "Finb/Bark", "tags": ["iOS", "推送", "工具"] },

    { "repo": "PokeAPI/pokeapi", "tags": ["Pokemon", "API", "数据"] },
    { "repo": "Real96/PokeLua", "tags": ["Pokemon", "RNG", "Lua"] },
    { "repo": "RapidAI/RapidOCR", "tags": ["OCR", "AI", "工具"] },
    { "repo": "R-YaTian/Luma3DS", "tags": ["3DS", "固件", "中文"] },
    { "repo": "LumaTeam/Luma3DS", "tags": ["3DS", "固件", "CFW"] },
    { "repo": "DasAmpharos/EonTimer", "tags": ["Pokemon", "RNG", "计时器"] },
    { "repo": "kwsch/PKHeX", "tags": ["Pokemon", "工具", "存档"] },
    { "repo": "LegoFigure11/owoow", "tags": ["Pokemon", "RNG", "Switch"] },
    { "repo": "easyworld/pokeldn", "tags": ["Pokemon", "Switch", "中文"] },
    { "repo": "Wokann/bank_and_mover_offline_patch", "tags": ["3DS", "Pokemon", "补丁"] },
    { "repo": "Xzonn/PCTRGen6", "tags": ["3DS", "Pokemon", "汉化"] },

    { "repo": "vuejs/vitepress", "tags": ["静态站点", "Vue", "Markdown"] }
  ]
};
