/*
 * GitHub 自动数据（由 scripts/update-projects.mjs 生成，请勿手动修改）
 * ------------------------------------------------------------
 * - 数据来源：GitHub 公开仓库信息与 Releases（无 Releases 时回退 Commits）
 * - 每个项目最多保留 5 条最近更新，按发布时间从新到旧排列（页面默认显示 2 条，可切换 2–5 条）
 * - meta.updatedAt 为北京时间（UTC+8）的 ISO 时间，精确到秒
 * - 修改项目或标签请编辑 data/projects.js，然后重新运行刷新脚本：
 *   GITHUB_TOKEN=... node scripts/update-projects.mjs
 */
window.REPO_PULSE_UPDATES = {
  "meta": {
    "updatedAt": "2027-01-01T10:33:07+08:00",
    "source": "GitHub",
    "releaseLimit": 5
  },
  "items": {
    "DS-Homebrew/TWiLightMenu": {
      "name": "TWiLightMenu",
      "description": "DSi Menu replacement for DS/DSi/3DS/2DS",
      "language": "C++",
      "stars": 4212,
      "releases": [
        {
          "kind": "release",
          "version": "v27.25.1",
          "tag": "v27.25.1",
          "publishedAt": "2026-10-13T02:28:25Z",
          "url": "https://github.com/DS-Homebrew/TWiLightMenu/releases/tag/v27.25.1",
          "title": "v27.25.1 (hotfix)",
          "summary": "Check here on how to update TWiLight Menu++:",
          "highlights": [
            "In the DS Classic Menu, ??? is now displayed instead of slot1 if no Slot-1 info was found.",
            "Fixed a regression which caused a non-inited game card slot (aka Slot-1) to crash when attempting to read…"
          ],
          "author": "RocketRobz",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v27.25.0",
          "tag": "v27.25.0",
          "publishedAt": "2026-10-13T00:26:33Z",
          "url": "https://github.com/DS-Homebrew/TWiLightMenu/releases/tag/v27.25.0",
          "title": "",
          "summary": "Includes nds-bootstrap v2.17.0 (10th Anniversary Release!)",
          "highlights": [
            "Multimedia: Image viewer, and Rocket Video Player",
            "Virtual Console",
            "To reduce load times each time a screen mode loads (or loading a different .srldr file), the currently set…"
          ],
          "author": "RocketRobz",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v27.24.1",
          "tag": "v27.24.1",
          "publishedAt": "2026-05-24T03:11:51Z",
          "url": "https://github.com/DS-Homebrew/TWiLightMenu/releases/tag/v27.24.1",
          "title": "v27.24.1 (hotfix)",
          "summary": "Check here on how to update TWiLight Menu++:",
          "highlights": [
            "Fixed an overlooked bug which caused box art to not appear in the 3DS UI."
          ],
          "author": "RocketRobz",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v27.24.0",
          "tag": "v27.24.0",
          "publishedAt": "2026-05-23T09:46:23Z",
          "url": "https://github.com/DS-Homebrew/TWiLightMenu/releases/tag/v27.24.0",
          "title": "Rocket Robz' Birthday Release",
          "summary": "Includes nds-bootstrap v2.16.0",
          "highlights": [
            "As some of the emulators included in the Virtual Console add-on have better alternatives for 3DS users, the…",
            "Minimal: Does not include NES/GEN/SNES/GBA emulators (recommended for most users)",
            "Full: Does include NES/GEN/SNES/GBA emulators"
          ],
          "author": "RocketRobz",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v27.23.0",
          "tag": "v27.23.0",
          "publishedAt": "2026-03-17T22:25:53Z",
          "url": "https://github.com/DS-Homebrew/TWiLightMenu/releases/tag/v27.23.0",
          "title": "St. Patrick's Day ☘️ Release",
          "summary": "Includes nds-bootstrap v2.15.0",
          "highlights": [
            "Virtual Console: Updated NitroGrafx.",
            "Added support for reading DSiWare banner.sav files (named as romname.bnr) from the current save path.",
            "Moved snemul.cfg to the Virtual Console add-on."
          ],
          "author": "RocketRobz",
          "prerelease": false
        }
      ]
    },
    "d0k3/GodMode9": {
      "name": "GodMode9",
      "description": "GodMode9 Explorer - A full access file browser for the Nintendo 3DS console :godmode:",
      "language": "C",
      "stars": 2719,
      "releases": [
        {
          "kind": "release",
          "version": "v2.2.3",
          "tag": "v2.2.3",
          "publishedAt": "2026-03-31T13:36:06Z",
          "url": "https://github.com/d0k3/GodMode9/releases/tag/v2.2.3",
          "title": "GodMode9 v2.2.3 Tenth Anniversary Hotfix",
          "summary": "You didn’t expect another release this soon, did you? Well, these things happen — the previous release v2.2.2 broke translations.",
          "highlights": [
            "[fixed] Translations work again (thanks @Epicpkmn11)"
          ],
          "author": "d0k3",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v2.2.2",
          "tag": "v2.2.2",
          "publishedAt": "2026-03-29T20:07:32Z",
          "url": "https://github.com/d0k3/GodMode9/releases/tag/v2.2.2",
          "title": "GodMode9 v2.2.2 Tenth Anniversary Release",
          "summary": "Is it really ten years already? On March 22nd, 2016, a simple ARM9-based file browser was first released to the public. Back then, it was little more than a nerdy tool for…",
          "highlights": [
            "[new] Text editor replaces the text viewer (@nevumx)",
            "[new] Ability to write to nvram.mem (@Wolfvak)",
            "[new] Implemented Lua io file:lines function (@ihaveamac)"
          ],
          "author": "d0k3",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v2.2.0",
          "tag": "v2.2.0",
          "publishedAt": "2026-03-29T20:00:46Z",
          "url": "https://github.com/d0k3/GodMode9/releases/tag/v2.2.0",
          "title": "GodMode9 v2.2.0 Ninth Anniversary Release",
          "summary": "On the faraway date of March 22nd, 2016, a simple ARM9-based file browser with one very cool feature (browsing your 3DS NAND file system) was released to the general public. At…",
          "highlights": [
            "[new] Translations support, thanks to @Epicpkmn11",
            "[new] Lua scriping support, thanks to @ihaveamac",
            "[improved?] A shiny new anniversary splash logo"
          ],
          "author": "d0k3",
          "prerelease": true
        },
        {
          "kind": "release",
          "version": "v2.2.1",
          "tag": "v2.2.1",
          "publishedAt": "2025-10-24T09:29:03Z",
          "url": "https://github.com/d0k3/GodMode9/releases/tag/v2.2.1",
          "title": "GodMode9 v2.2.1 Ninth Anniversary Release",
          "summary": "Didn't we already have a Ninth Anniversary Release? That's what you'd be asking if you closely followed the GodMode9 repo and noticed the prerelease that came out on the proper…",
          "highlights": [
            "[new] Translation support, thanks to @Epicpkmn11",
            "[new] Lua scripting support, thanks to @ihaveamac",
            "[improved?] A shiny new anniversary splash logo"
          ],
          "author": "d0k3",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v2.1.1",
          "tag": "v2.1.1",
          "publishedAt": "2022-03-22T19:11:38Z",
          "url": "https://github.com/d0k3/GodMode9/releases/tag/v2.1.1",
          "title": "GodMode9 v2.1.1 Sixth Anniversary Release",
          "summary": "Is it really that time of the year again? Six years ago, on March 22nd of the faraway year of 2016, GodMode9 was first released to the public. It has come a long way, reaching…",
          "highlights": [
            "[improved] Improved installation of DSiWare games (thanks @Epicpkmn11)",
            "[scripting] Faster script loading as well as other improvements and fixes (thanks @aspargas2)",
            "[fixed] Fixed a nasty bug when trimming certain DS cart dumps"
          ],
          "author": "d0k3",
          "prerelease": false
        }
      ]
    },
    "DS-Homebrew/GodMode9i": {
      "name": "GodMode9i",
      "description": "GodMode9i Explorer - A full access file browser for the Nintendo DS and DSi consoles :godmode:",
      "language": "C",
      "stars": 673,
      "releases": [
        {
          "kind": "release",
          "version": "v3.10.0",
          "tag": "v3.10.0",
          "publishedAt": "2026-10-10T00:36:13Z",
          "url": "https://github.com/DS-Homebrew/GodMode9i/releases/tag/v3.10.0",
          "title": "",
          "summary": "= Improved by @RocketRobz",
          "highlights": [
            "@Wokann: Fixed DSi binaries not being dumped when dumping ROMs of DSi-Enhanced/Exclusive game cards on DS/DS…",
            "You'll be prompted to re-insert the game card before dumping.",
            "@xp0x00: Add dev DSi blowfish key in order to dump dev ROMs."
          ],
          "author": "RocketRobz",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v3.9.0",
          "tag": "v3.9.0",
          "publishedAt": "2025-12-25T10:39:19Z",
          "url": "https://github.com/DS-Homebrew/GodMode9i/releases/tag/v3.9.0",
          "title": "TWL Christmas Release 🎄",
          "summary": "@ApacheThunder: Added support for mounting these flashcards without the need to launch them first:",
          "highlights": [
            "@ApacheThunder: Added support for mounting these flashcards without the need to launch them first:",
            "CycloDS Evolution",
            "Demon/DSTTi clones"
          ],
          "author": "RocketRobz",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v3.8.0",
          "tag": "v3.8.0",
          "publishedAt": "2025-06-15T03:01:30Z",
          "url": "https://github.com/DS-Homebrew/GodMode9i/releases/tag/v3.8.0",
          "title": "",
          "summary": "Expanded RAM drive on DSi & 3DS consoles to use all 768KB of DSi WRAM + 32KB of shared WRAM!",
          "highlights": [
            "Expanded RAM drive on DSi & 3DS consoles to use all 768KB of DSi WRAM + 32KB of shared WRAM!",
            "The expanded space will not be used if Memory Pit is used to start GM9i.",
            "@ellieplayswow: Added error message if SD card space is full when dumping."
          ],
          "author": "RocketRobz",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v3.7.0",
          "tag": "v3.7.0",
          "publishedAt": "2024-11-15T22:52:50Z",
          "url": "https://github.com/DS-Homebrew/GodMode9i/releases/tag/v3.7.0",
          "title": "",
          "summary": "Expanded DLDI driver space to 32KB by using libnds32 (by @lifehackerhansol)!",
          "highlights": [
            "Expanded DLDI driver space to 32KB by using libnds32 (by @lifehackerhansol)!",
            "@ApacheThunder: Added support for mounting the N-Card and original R4 DLDI drivers when launched from…",
            "Added workaround to make homebrew only supporting up to 16KB DLDI drivers, now working with 32KB DLDI drivers!"
          ],
          "author": "RocketRobz",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v3.6.0",
          "tag": "v3.6.0",
          "publishedAt": "2024-09-17T04:11:34Z",
          "url": "https://github.com/DS-Homebrew/GodMode9i/releases/tag/v3.6.0",
          "title": "",
          "summary": "@rvtr: Added support for NAND save \"DS Guide\" card!",
          "highlights": [
            "@rvtr: Added support for NAND save \"DS Guide\" card!",
            "DSi MBK settings are now read and set from the booted .nds file."
          ],
          "author": "RocketRobz",
          "prerelease": false
        }
      ]
    },
    "zaksabeast/PokeReader": {
      "name": "PokeReader",
      "description": "",
      "language": "Rust",
      "stars": 58,
      "releases": [
        {
          "kind": "release",
          "version": "canary-2026-12-22-14-43",
          "tag": "canary-2026-12-22-14-43",
          "publishedAt": "2026-12-22T14:43:04Z",
          "url": "https://github.com/zaksabeast/PokeReader/releases/tag/canary-2026-12-22-14-43",
          "title": "Canary 2026-12-22 14:43",
          "summary": "Fix only applying to specified games",
          "highlights": [],
          "author": "github-actions[bot]",
          "prerelease": true
        },
        {
          "kind": "release",
          "version": "canary-2026-12-22-14-33",
          "tag": "canary-2026-12-22-14-33",
          "publishedAt": "2026-12-22T14:33:27Z",
          "url": "https://github.com/zaksabeast/PokeReader/releases/tag/canary-2026-12-22-14-33",
          "title": "Canary 2026-12-22 14:33",
          "summary": "Fix gen 7 overlay flicker while loading (#80)",
          "highlights": [],
          "author": "github-actions[bot]",
          "prerelease": true
        },
        {
          "kind": "release",
          "version": "v0.9.0",
          "tag": "v0.9.0",
          "publishedAt": "2026-12-22T14:22:20Z",
          "url": "https://github.com/zaksabeast/PokeReader/releases/tag/v0.9.0",
          "title": "0.9.0",
          "summary": "SOS state and index in the Gen 7 SOS view (Thanks @serenagrace!)",
          "highlights": [
            "SOS state and index in the Gen 7 SOS view (Thanks @serenagrace!)",
            "Egg view in Crystal, which shows the next egg as soon as its DVs are generated (Thanks @afti-githobo!)",
            "Show whether a Dunsparce will evolve into a 2 or 3 segment Dudunsparce (Thanks @ghribacki!)"
          ],
          "author": "github-actions[bot]",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "canary-2026-11-15-14-28",
          "tag": "canary-2026-11-15-14-28",
          "publishedAt": "2026-11-15T14:28:40Z",
          "url": "https://github.com/zaksabeast/PokeReader/releases/tag/canary-2026-11-15-14-28",
          "title": "Canary 2026-11-15 14:28",
          "summary": "Ignore cstick in button press checks",
          "highlights": [],
          "author": "github-actions[bot]",
          "prerelease": true
        },
        {
          "kind": "release",
          "version": "canary-2026-11-01-13-14",
          "tag": "canary-2026-11-01-13-14",
          "publishedAt": "2026-11-01T13:14:42Z",
          "url": "https://github.com/zaksabeast/PokeReader/releases/tag/canary-2026-11-01-13-14",
          "title": "Canary 2026-11-01 13:14",
          "summary": "Show Dunsparce number of segments when evolved (#77)",
          "highlights": [],
          "author": "github-actions[bot]",
          "prerelease": true
        }
      ]
    },
    "edo9300/SCSFW": {
      "name": "SCSFW",
      "description": "SCSFW Supercard Simple Firmware",
      "language": "C",
      "stars": 14,
      "releases": [
        {
          "kind": "release",
          "version": "v1.9",
          "tag": "v1.9",
          "publishedAt": "2026-11-30T22:31:45Z",
          "url": "https://github.com/edo9300/SCSFW/releases/tag/v1.9",
          "title": "",
          "summary": "Update bundled scsd/sclite dldis with ones that work with current nds bootstrap",
          "highlights": [],
          "author": "edo9300",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v1.8",
          "tag": "v1.8",
          "publishedAt": "2025-07-12T14:59:29Z",
          "url": "https://github.com/edo9300/SCSFW/releases/tag/v1.8",
          "title": "",
          "summary": "Fix SuperCard CF support",
          "highlights": [],
          "author": "edo9300",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v1.7",
          "tag": "v1.7",
          "publishedAt": "2024-12-31T14:39:37Z",
          "url": "https://github.com/edo9300/SCSFW/releases/tag/v1.7",
          "title": "",
          "summary": "Update bundled dldis Don't make the custom hbmenu put its own bootstub in memory, so that homebrews can properly return to the loder",
          "highlights": [],
          "author": "edo9300",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v1.6",
          "tag": "v1.6",
          "publishedAt": "2024-12-28T22:47:48Z",
          "url": "https://github.com/edo9300/SCSFW/releases/tag/v1.6",
          "title": "",
          "summary": "Cleaned up bundled hbmenu's code Fixed a bug that made impossible to load any file in GBA mode",
          "highlights": [],
          "author": "edo9300",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v1.5",
          "tag": "v1.5",
          "publishedAt": "2024-12-23T00:13:42Z",
          "url": "https://github.com/edo9300/SCSFW/releases/tag/v1.5",
          "title": "",
          "summary": "Reduced file size by removing unneded code Added support for the SuperCard CF (untested) Fixed loading gba files bigger than 132kb",
          "highlights": [],
          "author": "edo9300",
          "prerelease": false
        }
      ]
    },
    "Wokann/SCKILL": {
      "name": "SCKILL",
      "description": "Branch of SCFW dedicated to SCKILL",
      "language": "C",
      "stars": 1,
      "releases": [
        {
          "kind": "release",
          "version": "2fa1d4e",
          "tag": "2fa1d4e",
          "publishedAt": "2025-10-19T10:01:42Z",
          "url": "https://github.com/Wokann/SCKILL/releases/tag/2fa1d4e",
          "title": "2fa1d4e release",
          "summary": "adding file selectot for random path",
          "highlights": [],
          "author": "Wokann",
          "prerelease": false
        }
      ]
    },
    "flashcarts/PassMeLoader": {
      "name": "PassMeLoader",
      "description": "",
      "language": "Makefile",
      "stars": 7,
      "releases": [
        {
          "kind": "release",
          "version": "v0.0.2",
          "tag": "v0.0.2",
          "publishedAt": "2026-07-18T19:27:53Z",
          "url": "https://github.com/flashcarts/PassMeLoader/releases/tag/v0.0.2",
          "title": "Maintenance release",
          "summary": "Rebuilt with updated BlocksDS and minor bootloader fixes.",
          "highlights": [],
          "author": "lifehackerhansol",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v0.0.1",
          "tag": "v0.0.1",
          "publishedAt": "2023-05-20T10:55:51Z",
          "url": "https://github.com/flashcarts/PassMeLoader/releases/tag/v0.0.1",
          "title": "People are still using GBA today?",
          "summary": "M3-SD is reportedly not working, all others seem fine.",
          "highlights": [],
          "author": "lifehackerhansol",
          "prerelease": false
        }
      ]
    },
    "ezflash-team/ezbluekernel": {
      "name": "ezbluekernel",
      "description": "EZ-FLASH OMEGA DE BLUE kernel source code",
      "language": "C",
      "stars": 10,
      "releases": [
        {
          "kind": "commit",
          "version": "109f1a0",
          "tag": "109f1a050d9c35008379ce61ae40d05dc528c614",
          "publishedAt": "2026-11-10T12:22:18Z",
          "url": "https://github.com/ezflash-team/ezbluekernel/commit/109f1a050d9c35008379ce61ae40d05dc528c614",
          "title": "first upload",
          "summary": "",
          "highlights": [],
          "author": "ezflash-team",
          "prerelease": false
        },
        {
          "kind": "commit",
          "version": "e4f3e99",
          "tag": "e4f3e99f61d7281b3676cadc29cf62431cf0e973",
          "publishedAt": "2026-11-10T12:15:43Z",
          "url": "https://github.com/ezflash-team/ezbluekernel/commit/e4f3e99f61d7281b3676cadc29cf62431cf0e973",
          "title": "Initial commit",
          "summary": "",
          "highlights": [],
          "author": "ezflash-team",
          "prerelease": false
        }
      ]
    },
    "zaksabeast/PokemonRNGGuides": {
      "name": "PokemonRNGGuides",
      "description": "A repository of Pokemon RNG abuse guides",
      "language": "TypeScript",
      "stars": 121,
      "releases": [
        {
          "kind": "commit",
          "version": "3db0278",
          "tag": "3db0278d00421e94a07cfad5af3ff4aff157d54d",
          "publishedAt": "2026-12-26T15:28:07Z",
          "url": "https://github.com/zaksabeast/PokemonRNGGuides/commit/3db0278d00421e94a07cfad5af3ff4aff157d54d",
          "title": "DPPt Starters: account for moving NPCs in Platinum (#512)",
          "summary": "",
          "highlights": [],
          "author": "ShinySylveon04",
          "prerelease": false
        },
        {
          "kind": "commit",
          "version": "a711b98",
          "tag": "a711b9845636ccbc877f9393cc9d3cda68a3197b",
          "publishedAt": "2026-12-26T15:13:12Z",
          "url": "https://github.com/zaksabeast/PokemonRNGGuides/commit/a711b9845636ccbc877f9393cc9d3cda68a3197b",
          "title": "Find seeds with Chatot",
          "summary": "",
          "highlights": [],
          "author": "zaksabeast",
          "prerelease": false
        },
        {
          "kind": "commit",
          "version": "792a519",
          "tag": "792a51923a5d024b869f2d6bb821b05aa98eec90",
          "publishedAt": "2026-12-26T14:54:40Z",
          "url": "https://github.com/zaksabeast/PokemonRNGGuides/commit/792a51923a5d024b869f2d6bb821b05aa98eec90",
          "title": "Add friendship checker seed method",
          "summary": "",
          "highlights": [],
          "author": "zaksabeast",
          "prerelease": false
        },
        {
          "kind": "commit",
          "version": "b48df40",
          "tag": "b48df401b69b583ba9d0abbb3aff70fb04592189",
          "publishedAt": "2026-12-24T15:53:26Z",
          "url": "https://github.com/zaksabeast/PokemonRNGGuides/commit/b48df401b69b583ba9d0abbb3aff70fb04592189",
          "title": "Fix lint errors",
          "summary": "",
          "highlights": [],
          "author": "zaksabeast",
          "prerelease": false
        },
        {
          "kind": "commit",
          "version": "f1ca877",
          "tag": "f1ca87799b7ff4f5e8bb89d866c2abebde9668b3",
          "publishedAt": "2026-12-24T15:35:50Z",
          "url": "https://github.com/zaksabeast/PokemonRNGGuides/commit/f1ca87799b7ff4f5e8bb89d866c2abebde9668b3",
          "title": "Add maps for Swarm RNG (Gen 4) (#511)",
          "summary": "",
          "highlights": [],
          "author": "fiaskotto",
          "prerelease": false
        }
      ]
    },
    "SlyAceZeta/Ribbons.Guide": {
      "name": "Ribbons.Guide",
      "description": "Keep track of your Pokémon's Ribbons!",
      "language": "JavaScript",
      "stars": 39,
      "releases": [
        {
          "kind": "commit",
          "version": "e99a1b2",
          "tag": "e99a1b248ded39e89f0c39b1969418f48afab22f",
          "publishedAt": "2026-10-26T21:37:45Z",
          "url": "https://github.com/SlyAceZeta/Ribbons.Guide/commit/e99a1b248ded39e89f0c39b1969418f48afab22f",
          "title": "fixing broken ribbon checklists",
          "summary": "",
          "highlights": [],
          "author": "SlyAceZeta",
          "prerelease": false
        },
        {
          "kind": "commit",
          "version": "0e21aec",
          "tag": "0e21aec3a5b7b5b58dfec318d148659d3d113a2c",
          "publishedAt": "2026-10-26T18:27:25Z",
          "url": "https://github.com/SlyAceZeta/Ribbons.Guide/commit/0e21aec3a5b7b5b58dfec318d148659d3d113a2c",
          "title": "multiple updates",
          "summary": "- prevent more than one update popup from appearing - allow GO Safari Ball Pokémon to move to other games - show Bank shutdown warning for Alolan Rattata and Raticate, closes…",
          "highlights": [],
          "author": "SlyAceZeta",
          "prerelease": false
        },
        {
          "kind": "commit",
          "version": "d610d64",
          "tag": "d610d64e83a7c3aa5715e51a0f163a502d320f1d",
          "publishedAt": "2026-10-07T15:41:34Z",
          "url": "https://github.com/SlyAceZeta/Ribbons.Guide/commit/d610d64e83a7c3aa5715e51a0f163a502d320f1d",
          "title": "FRLG update",
          "summary": "also fixing bugs, closes #173",
          "highlights": [],
          "author": "SlyAceZeta",
          "prerelease": false
        },
        {
          "kind": "commit",
          "version": "0eda4b7",
          "tag": "0eda4b7691b5e926e37c724f788683fd0e9311bb",
          "publishedAt": "2026-09-08T01:42:12Z",
          "url": "https://github.com/SlyAceZeta/Ribbons.Guide/commit/0eda4b7691b5e926e37c724f788683fd0e9311bb",
          "title": "fix data comparison arrow on light themes",
          "summary": "closes #172",
          "highlights": [],
          "author": "SlyAceZeta",
          "prerelease": false
        },
        {
          "kind": "commit",
          "version": "d13d5ed",
          "tag": "d13d5ed2b494d58db2ad0f7a1e18efc6a3160468",
          "publishedAt": "2026-08-28T01:24:14Z",
          "url": "https://github.com/SlyAceZeta/Ribbons.Guide/commit/d13d5ed2b494d58db2ad0f7a1e18efc6a3160468",
          "title": "fixing issue where USUM Totems had a Bank warning",
          "summary": "fixes #171",
          "highlights": [],
          "author": "SlyAceZeta",
          "prerelease": false
        }
      ]
    },
    "gonzalo-araoz/SV3DS-releases": {
      "name": "SV3DS-releases",
      "description": "Builds of SV3DS (unofficial Stardew Valley port for 3DS). No game files.",
      "language": "",
      "stars": 296,
      "releases": [
        {
          "kind": "release",
          "version": "v0.1.307",
          "tag": "v0.1.307",
          "publishedAt": "2026-12-31T22:15:03Z",
          "url": "https://github.com/gonzalo-araoz/SV3DS-releases/releases/tag/v0.1.307",
          "title": "",
          "summary": "FBI → Remote Install → Scan QR Code:",
          "highlights": [
            "#683 Mr. Qi is in the casino again, with his lines; passing out from exhaustion uses the right frames (eyes…",
            "The game converts its data again on the first start.",
            "#683 El Sr. Qi vuelve a estar en el casino, con sus diálogos; al desmayarse de cansancio se usan los cuadros…"
          ],
          "author": "gonzalo-araoz",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v0.1.306",
          "tag": "v0.1.306",
          "publishedAt": "2026-12-31T18:12:52Z",
          "url": "https://github.com/gonzalo-araoz/SV3DS-releases/releases/tag/v0.1.306",
          "title": "",
          "summary": "FBI → Remote Install → Scan QR Code:",
          "highlights": [
            "#678 Options shows the port's version, and has Exit to Title (the .cia restarts at the title; the .3dsx…",
            "#679 #680 Wallpaper and flooring work again in the parts of the house that renovations change.",
            "#681 Marlon's item recovery: he looks for the item that night and it comes in his letter the next morning…"
          ],
          "author": "gonzalo-araoz",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v0.1.305",
          "tag": "v0.1.305",
          "publishedAt": "2026-12-30T20:29:31Z",
          "url": "https://github.com/gonzalo-araoz/SV3DS-releases/releases/tag/v0.1.305",
          "title": "",
          "summary": "FBI → Remote Install → Scan QR Code:",
          "highlights": [
            "#676 House renovations: with the house upgraded twice, Robin offers Renovate. Rooms can be added, opened or…",
            "#676 Renovaciones de la casa: con la casa mejorada dos veces, Robin ofrece Renovar. Se pueden agregar, abrir…",
            "#676 Reformas da casa: com a casa melhorada duas vezes, Robin oferece Reformar. Dá para adicionar, abrir ou…"
          ],
          "author": "gonzalo-araoz",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v0.1.304",
          "tag": "v0.1.304",
          "publishedAt": "2026-12-30T17:20:37Z",
          "url": "https://github.com/gonzalo-araoz/SV3DS-releases/releases/tag/v0.1.304",
          "title": "",
          "summary": "FBI → Remote Install → Scan QR Code:",
          "highlights": [
            "#675 The Trout Derby's fishermen no longer vanish on an Old 3DS after leaving the Forest (they were missing…",
            "#677 Co-op: the deepest mine floor a farmhand reaches is shared with the farm and saved, as in the original…",
            "#667 Grass tufts are drawn on whole pixels, so they no longer flicker while the screen scrolls."
          ],
          "author": "gonzalo-araoz",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v0.1.303",
          "tag": "v0.1.303",
          "publishedAt": "2026-12-29T23:19:17Z",
          "url": "https://github.com/gonzalo-araoz/SV3DS-releases/releases/tag/v0.1.303",
          "title": "",
          "summary": "FBI → Remote Install → Scan QR Code:",
          "highlights": [
            "#671 While reeling a fish in, the rod is held bent in the hands as in the original, not stretched out from…",
            "#671 Al recoger un pez, la caña se ve doblada en las manos como en el original, no estirada lejos del…",
            "#671 Ao puxar um peixe, a vara aparece curvada nas mãos como no original, não esticada longe do fazendeiro…"
          ],
          "author": "gonzalo-araoz",
          "prerelease": false
        }
      ]
    },
    "mtvpls/MoonTVPlus": {
      "name": "MoonTVPlus",
      "description": "MoonTVPlus 是基于 MoonTV v100 二次开发的增强版影视聚合播放器。它在原版基础上新增了外部播放器支持、视频超分、弹幕系统、评论抓取等实用功能，提供更强大的观影体验。",
      "language": "TypeScript",
      "stars": 4092,
      "releases": [
        {
          "kind": "commit",
          "version": "053928e",
          "tag": "053928e83d1b33bb0c3ffd988258131bf8a0d252",
          "publishedAt": "2026-12-28T12:12:49Z",
          "url": "https://github.com/mtvpls/MoonTVPlus/commit/053928e83d1b33bb0c3ffd988258131bf8a0d252",
          "title": "v228",
          "summary": "",
          "highlights": [],
          "author": "mtvpls",
          "prerelease": false
        },
        {
          "kind": "commit",
          "version": "88255bc",
          "tag": "88255bcec0f5e759183239e99e4a03473bc07030",
          "publishedAt": "2026-12-28T08:28:06Z",
          "url": "https://github.com/mtvpls/MoonTVPlus/commit/88255bcec0f5e759183239e99e4a03473bc07030",
          "title": "调整登录注册页面元素间距",
          "summary": "",
          "highlights": [],
          "author": "mtvpls",
          "prerelease": false
        },
        {
          "kind": "commit",
          "version": "92bb67f",
          "tag": "92bb67ffb1c8625b08329a889e7286f8f49b6d4f",
          "publishedAt": "2026-12-25T14:22:56Z",
          "url": "https://github.com/mtvpls/MoonTVPlus/commit/92bb67ffb1c8625b08329a889e7286f8f49b6d4f",
          "title": "增加只搜tvbox",
          "summary": "",
          "highlights": [],
          "author": "mtvpls",
          "prerelease": false
        },
        {
          "kind": "commit",
          "version": "0f5ca47",
          "tag": "0f5ca47547eb66aad73e6a526b16119d35c89104",
          "publishedAt": "2026-12-18T17:00:32Z",
          "url": "https://github.com/mtvpls/MoonTVPlus/commit/0f5ca47547eb66aad73e6a526b16119d35c89104",
          "title": "恢复turso-migrate工作流以备其他部署方式使用",
          "summary": "",
          "highlights": [],
          "author": "mtvpls",
          "prerelease": false
        },
        {
          "kind": "commit",
          "version": "d0cdac9",
          "tag": "d0cdac931df72ef3b966c0b3091937403df9fa92",
          "publishedAt": "2026-12-18T14:39:45Z",
          "url": "https://github.com/mtvpls/MoonTVPlus/commit/d0cdac931df72ef3b966c0b3091937403df9fa92",
          "title": "修复搜索结果传递问题",
          "summary": "",
          "highlights": [],
          "author": "mtvpls",
          "prerelease": false
        }
      ]
    },
    "HaKu76/PokeRNGKit": {
      "name": "PokeRNGKit",
      "description": "",
      "language": "TypeScript",
      "stars": 4,
      "releases": [
        {
          "kind": "commit",
          "version": "9bd50a3",
          "tag": "9bd50a33dfa54314572a021fe57b30e48dad765e",
          "publishedAt": "2026-12-08T09:23:21Z",
          "url": "https://github.com/HaKu76/PokeRNGKit/commit/9bd50a33dfa54314572a021fe57b30e48dad765e",
          "title": "test: 让选项文字断言兼容样式属性",
          "summary": "",
          "highlights": [],
          "author": "HaKu76",
          "prerelease": false
        },
        {
          "kind": "commit",
          "version": "986d36d",
          "tag": "986d36d03399b65e332159caa6e15a9d8fefd249",
          "publishedAt": "2026-12-08T09:17:16Z",
          "url": "https://github.com/HaKu76/PokeRNGKit/commit/986d36d03399b65e332159caa6e15a9d8fefd249",
          "title": "fix: 修复共享选择器与八代孵化控件错位",
          "summary": "",
          "highlights": [],
          "author": "HaKu76",
          "prerelease": false
        },
        {
          "kind": "commit",
          "version": "015c760",
          "tag": "015c760d098558d335d9803b940e8b3feb7adfb1",
          "publishedAt": "2026-12-08T08:56:14Z",
          "url": "https://github.com/HaKu76/PokeRNGKit/commit/015c760d098558d335d9803b940e8b3feb7adfb1",
          "title": "fix: 补齐第五世代 ID 空状态翻译",
          "summary": "",
          "highlights": [],
          "author": "HaKu76",
          "prerelease": false
        },
        {
          "kind": "commit",
          "version": "3ea8ab9",
          "tag": "3ea8ab91b5f63d548e5ce06ff34e399728204510",
          "publishedAt": "2026-12-08T08:49:18Z",
          "url": "https://github.com/HaKu76/PokeRNGKit/commit/3ea8ab91b5f63d548e5ce06ff34e399728204510",
          "title": "fix: 统一模块布局与中文术语并精简文档",
          "summary": "",
          "highlights": [],
          "author": "HaKu76",
          "prerelease": false
        },
        {
          "kind": "commit",
          "version": "822ddfa",
          "tag": "822ddfa3f9967304df7be7023d1ce5daa9fd1a27",
          "publishedAt": "2026-12-08T08:08:16Z",
          "url": "https://github.com/HaKu76/PokeRNGKit/commit/822ddfa3f9967304df7be7023d1ce5daa9fd1a27",
          "title": "fix: 对齐 ID 面板并统一页脚与工具提示",
          "summary": "",
          "highlights": [],
          "author": "HaKu76",
          "prerelease": false
        }
      ]
    },
    "Decryptu/pokeldn": {
      "name": "pokeldn",
      "description": "An ESP32 board as the radio speaks Nintendo Switch local wireless (LDN/Pia) to Pokémon games on a real Switch: trades and Mystery Gift with FRLG, LGPE, SwSh, BDSP, PLA, SV and PLZA, from the desktop app, Android (USB) or iPhone (Bluetooth).",
      "language": "Python",
      "stars": 354,
      "releases": [
        {
          "kind": "release",
          "version": "v0.83.2",
          "tag": "v0.83.2",
          "publishedAt": "2026-12-31T09:04:46Z",
          "url": "https://github.com/Decryptu/pokeldn/releases/tag/v0.83.2",
          "title": "pokeldn v0.83.2",
          "summary": "This desktop app trades with seven Pokemon game families on a Switch or Switch 2 through an ESP32 radio connected by USB. Nothing is installed on the console.",
          "highlights": [
            "Incomplete installs are named: when a file pokeldn needs for wireless play is missing or blocked, such as the",
            "Release check: every desktop build is now checked for working zstandard compression before it is published.",
            "Extract the archive for your computer. On Windows, run pokeldn.exe inside the extracted pokeldn folder."
          ],
          "author": "Decryptu",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v0.83.1",
          "tag": "v0.83.1",
          "publishedAt": "2026-12-29T20:06:31Z",
          "url": "https://github.com/Decryptu/pokeldn/releases/tag/v0.83.1",
          "title": "pokeldn v0.83.1",
          "summary": "This desktop app trades with seven Pokemon game families on a Switch or Switch 2 through an ESP32 radio connected by USB. Nothing is installed on the console.",
          "highlights": [
            "CH340 boards on macOS: Automatic serial speed now keeps 115200 baud on WCH CH340 USB-to-UART",
            "Serial speed settings: Settings -> Advanced -> Serial speed now offers Automatic (default),",
            "Clearer baud-switch errors: when a manual speed switch fails to reconnect, the app reports the"
          ],
          "author": "Decryptu",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v0.83.0",
          "tag": "v0.83.0",
          "publishedAt": "2026-12-28T16:11:35Z",
          "url": "https://github.com/Decryptu/pokeldn/releases/tag/v0.83.0",
          "title": "pokeldn v0.83.0",
          "summary": "This desktop app trades with seven Pokemon game families on a Switch or Switch 2 through an ESP32 radio connected by USB. Nothing is installed on the console.",
          "highlights": [
            "Archipelago multiworld for FireRed and LeafGreen (bin/frlgaphost.py): a resident mod, RFU/LDN bridge,",
            "Form sprites in Pokemon previews: regional and alternate forms now resolve to the right sprites in the app",
            "Localized plugins: plugin tool names, summaries, and console steps are translated when registered."
          ],
          "author": "github-actions[bot]",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v0.82.0",
          "tag": "v0.82.0",
          "publishedAt": "2026-12-27T08:06:52Z",
          "url": "https://github.com/Decryptu/pokeldn/releases/tag/v0.82.0",
          "title": "pokeldn v0.82.0",
          "summary": "This desktop app trades with seven Pokemon game families on a Switch or Switch 2 through an ESP32 radio connected by USB. Nothing is installed on the console.",
          "highlights": [
            "Shiny chain, an option of the Roaming Pokemon and Quality of Life mods: beat or catch the same species again…",
            "No wild Pokemon, an option of the Kanto 3D and Minecraft mods: nothing attacks while you look around or build.",
            "Roaming Pokemon and Kanto 3D no longer switch off the small mods sent before them, such as Nuzlocke or…"
          ],
          "author": "Decryptu",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v0.81.1",
          "tag": "v0.81.1",
          "publishedAt": "2026-12-26T21:22:38Z",
          "url": "https://github.com/Decryptu/pokeldn/releases/tag/v0.81.1",
          "title": "pokeldn v0.81.1",
          "summary": "This desktop app trades with seven Pokemon game families on a Switch or Switch 2 through an ESP32 radio connected by USB. Nothing is installed on the console.",
          "highlights": [
            "Scrolling on Windows, macOS and Linux: when a box reaches its top or bottom, the same swipe or wheel turn…",
            "Extract the archive for your computer. On Windows, run pokeldn.exe inside the extracted pokeldn folder.",
            "macOS: the app is unsigned, so the first launch is blocked. Open it once and close the warning,"
          ],
          "author": "Decryptu",
          "prerelease": false
        }
      ]
    },
    "axechaso/frlg-auto-rng": {
      "name": "frlg-auto-rng",
      "description": "Pokemon FireRed/LeafGreen automatic RNG planner for EasyCon 1.6.4-a",
      "language": "IL Assembly",
      "stars": 1,
      "releases": [
        {
          "kind": "release",
          "version": "v0.9.5",
          "tag": "v0.9.5",
          "publishedAt": "2026-10-07T17:12:58Z",
          "url": "https://github.com/axechaso/frlg-auto-rng/releases/tag/v0.9.5",
          "title": "FRLG Auto RNG 0.9.5 PySide6版",
          "summary": "本版同步 2026-10-06 更新的 2.0 正式版、时间轴版及全部运行库，内部版本码为 2026100701。TID 母本保留已验收的 2026-09-25-r5，不回退到下载包中恢复的 r4。",
          "highlights": [
            "完整同步两个 2.0 入口、31 个 ECS 运行库及 Seed 表状态文件，包含新增的 29孵蛋校准.ecs。保留母本的模块委托与状态传递，不再用旧覆盖层替换新版 Seed 校准和孵蛋帧校准。",
            "Seed 校准方案 1、2 统一使用新版控制器：先粗调、近目标确认，再做毫秒微调；持续漂移时重新粗调。方案 1 保留为旧配置兼容编号。野生／定点默认仍为 0，孵蛋默认 2，连续御三家固定 0。",
            "孵蛋的野生 Seed 复核窗口默认随目标变化：从 Held 到 Pickup +4000。开启高级模式仍保留自动窗口；只有选择手动才使用输入范围，且不会在运行时被自动初始化改回。保存全部配置可保留自动／手动选择。"
          ],
          "author": "axechaso",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v0.9.4.2",
          "tag": "v0.9.4.2",
          "publishedAt": "2026-10-01T17:30:32Z",
          "url": "https://github.com/axechaso/frlg-auto-rng/releases/tag/v0.9.4.2",
          "title": "FRLG Auto RNG 0.9.4.2 PySide6版",
          "summary": "本版同步 2026-10-02 的 2.0 脚本母本，内部版本码为 2026100201。",
          "highlights": [
            "同步正式版和时间轴版最新入口脚本及 lib 更新。",
            "同步孵蛋流程最新等待时序更新，领取/菜单操作使用原包的 1500ms 等待。",
            "保留 1.6.4-a 兼容运行器、SID 采集关闭游戏的双主机标签判断和暗色关闭动画等待修正。"
          ],
          "author": "axechaso",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v0.9.4.1",
          "tag": "v0.9.4.1",
          "publishedAt": "2026-09-27T08:14:20Z",
          "url": "https://github.com/axechaso/frlg-auto-rng/releases/tag/v0.9.4.1",
          "title": "FRLG Auto RNG 0.9.4.1 PySide6版",
          "summary": "本版同步 2026-09-27 的 2.0 母本与 PySide6 生成流程，内部版本码为 2026092701。",
          "highlights": [
            "孵蛋指定 Seed 默认自动搜索精确可达的 Seed 模式，优先选择启动等待时间最短的模式；仍可手动固定 0–9。",
            "同步孵蛋 Held 无蛋证据的 ±1 帧吸收、恢复锚点重置及完成后不存档日志分支；保留母本已实测的普通菜单 114 帧推进值。",
            "所有普通钓鱼路线统一用 Y 快捷键使用钓竿；TV 钓鱼从重要道具第一格打开 Teachy TV，并按普通TV、普通非TV与狩猎区分别修正抓获后的主菜单光标。"
          ],
          "author": "axechaso",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v0.9.4",
          "tag": "v0.9.4",
          "publishedAt": "2026-09-25T09:12:57Z",
          "url": "https://github.com/axechaso/frlg-auto-rng/releases/tag/v0.9.4",
          "title": "FRLG Auto RNG 0.9.4 PySide6版",
          "summary": "同步 2026-09-25 的 TID → 御三家连续流程修正版，内部版本码为 2026092501。",
          "highlights": [
            "TID 关闭阶段识别已经在 HOME 且游戏未运行的状态，连续确认后直接进入后续流程，不再无意义地递增关闭延迟。",
            "球前覆盖存档改为使用当前母脚本的语言分支：英文版执行六次 A / WAIT 1500，日文版执行七次；随后统一执行 UP / WAIT 500 / A / WAIT 2500。",
            "同步 TID 连续流程的测试与文档，覆盖英文、日文、HOME 已关闭和球前存档分支。"
          ],
          "author": "axechaso",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v0.9.2",
          "tag": "v0.9.2",
          "publishedAt": "2026-09-12T07:43:39Z",
          "url": "https://github.com/axechaso/frlg-auto-rng/releases/tag/v0.9.2",
          "title": "FRLG Auto RNG 0.9.2 PySide6版",
          "summary": "同步当前 2.0 正式脚本原包，并合入 0.9.1 发布后的修复。",
          "highlights": [
            "修复日版“取得任意 TID 后继续”未进入御三家流程的问题。去噪开启时等待重复确认，关闭时首个完整合法 TID 即可接续；缺位或非法识别仍不放行。",
            "同步 NS2 Blackout 固定等待与孵蛋机型参数，避免早期 Seed 被错误的最低时间拦截；TID 原有机型补偿不重复扣减。",
            "同步游走按格跑步、换区计步和黄金喷雾补充流程；游走目标按火红/叶绿截断 IV 规则搜索。"
          ],
          "author": "axechaso",
          "prerelease": false
        }
      ]
    },
    "Admiral-Fish/PokeFinder": {
      "name": "PokeFinder",
      "description": "Cross platform Pokémon RNG tool",
      "language": "C++",
      "stars": 499,
      "releases": [
        {
          "kind": "release",
          "version": "v4.4.3",
          "tag": "v4.4.3",
          "publishedAt": "2026-12-08T00:03:26Z",
          "url": "https://github.com/Admiral-Fish/PokeFinder/releases/tag/v4.4.3",
          "title": "PokéFinder 4.4.3",
          "summary": "If you download a windows build you might need to install the c++ redistributable. You can find the download page here.",
          "highlights": [
            "Improve performance to SHA1 cache loading",
            "Improve performance to SHA1 seed hashing",
            "Fix issue where Marvelous Bridge Magikarp had the wrong speed IV"
          ],
          "author": "Admiral-Fish",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v1.0.0-iv-cache",
          "tag": "v1.0.0-iv-cache",
          "publishedAt": "2026-10-18T19:42:10Z",
          "url": "https://github.com/Admiral-Fish/PokeFinder/releases/tag/v1.0.0-iv-cache",
          "title": "IV Cache",
          "summary": "该项目发布了新版本 v1.0.0-iv-cache，完整变更请查看 GitHub 发布说明。",
          "highlights": [],
          "author": "Admiral-Fish",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v4.4.2",
          "tag": "v4.4.2",
          "publishedAt": "2026-10-18T19:37:50Z",
          "url": "https://github.com/Admiral-Fish/PokeFinder/releases/tag/v4.4.2",
          "title": "PokéFinder 4.4.2",
          "summary": "An issue with IV cache files was identified while using Pass Powers. it is required to download the updated ivcache files provided in this release (or recreate ones created…",
          "highlights": [
            "Improve performance for Jirachi Advancer",
            "Updated Italian translations (thanks @Real96)",
            "Fix issue where in Gen 5 Static/Wild using Pass Powers doesn't have correct IVs"
          ],
          "author": "Admiral-Fish",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v4.4.1",
          "tag": "v4.4.1",
          "publishedAt": "2026-10-05T05:47:47Z",
          "url": "https://github.com/Admiral-Fish/PokeFinder/releases/tag/v4.4.1",
          "title": "PokéFinder 4.4.1",
          "summary": "An issue with IV cache files was identified for Larvesta/Happiny eggs. It is required to download the updated ivcache files provided in this release (or recreate ones created…",
          "highlights": [
            "Fix issue where using filters would cause most Gen 5 windows to not give correct results",
            "Fix issue where Larvesta/Happiny eggs don't have correct IVs with cache searching"
          ],
          "author": "Admiral-Fish",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v4.4.0",
          "tag": "v4.4.0",
          "publishedAt": "2026-10-01T02:03:50Z",
          "url": "https://github.com/Admiral-Fish/PokeFinder/releases/tag/v4.4.0",
          "title": "PokéFinder 4.4.0",
          "summary": "If you download a windows build you might need to install the c++ redistributable. You can find the download page here.",
          "highlights": [
            "Added Height/Weight to Underground",
            "Added level filtering (thanks @NickPlayeZ)",
            "Added encounter modifiers to Gen 3 Rock Smash (thanks @Real96)"
          ],
          "author": "Admiral-Fish",
          "prerelease": false
        }
      ]
    },
    "Finb/Bark": {
      "name": "Bark",
      "description": "Bark is an iOS App which allows you to push custom notifications to your iPhone",
      "language": "Swift",
      "stars": 9870,
      "releases": [
        {
          "kind": "commit",
          "version": "6480da4",
          "tag": "6480da4b204cafcf0d5bdaf7813f749a68e9a179",
          "publishedAt": "2026-12-30T07:43:39Z",
          "url": "https://github.com/Finb/Bark/commit/6480da4b204cafcf0d5bdaf7813f749a68e9a179",
          "title": "feat: add random key generation",
          "summary": "",
          "highlights": [],
          "author": "Finb",
          "prerelease": false
        },
        {
          "kind": "commit",
          "version": "650faca",
          "tag": "650faca67afa6826e892fdd144ce3a7050f0c6b3",
          "publishedAt": "2026-12-30T06:46:46Z",
          "url": "https://github.com/Finb/Bark/commit/650faca67afa6826e892fdd144ce3a7050f0c6b3",
          "title": "feat: add close button to CryptoSettingController",
          "summary": "",
          "highlights": [],
          "author": "Finb",
          "prerelease": false
        },
        {
          "kind": "commit",
          "version": "fed6827",
          "tag": "fed68274381764b118694752d6a8e8793cbba653",
          "publishedAt": "2026-12-30T06:15:21Z",
          "url": "https://github.com/Finb/Bark/commit/fed68274381764b118694752d6a8e8793cbba653",
          "title": "fix: remove leftover INStartCallIntent declaration",
          "summary": "",
          "highlights": [],
          "author": "Finb",
          "prerelease": false
        },
        {
          "kind": "commit",
          "version": "6b9b824",
          "tag": "6b9b824367832856129198c2499a75c9fe076a07",
          "publishedAt": "2026-12-30T05:23:56Z",
          "url": "https://github.com/Finb/Bark/commit/6b9b824367832856129198c2499a75c9fe076a07",
          "title": "feat: add App Intents to read latest notification via Siri and Shortcuts (#405)",
          "summary": "",
          "highlights": [],
          "author": "Finb",
          "prerelease": false
        },
        {
          "kind": "commit",
          "version": "0056e6d",
          "tag": "0056e6d8a468bc3f71bab9677f271698561c768a",
          "publishedAt": "2026-12-30T01:40:44Z",
          "url": "https://github.com/Finb/Bark/commit/0056e6d8a468bc3f71bab9677f271698561c768a",
          "title": "feat: 加密設定頁新增取消按鈕 (#399)",
          "summary": "",
          "highlights": [],
          "author": "Hermeslien",
          "prerelease": false
        }
      ]
    },
    "PokeAPI/pokeapi": {
      "name": "pokeapi",
      "description": "The Pokémon API",
      "language": "Python",
      "stars": 5545,
      "releases": [
        {
          "kind": "release",
          "version": "master-branch",
          "tag": "master-branch",
          "publishedAt": "2026-07-10T06:13:50Z",
          "url": "https://github.com/PokeAPI/pokeapi/releases/tag/master-branch",
          "title": "",
          "summary": "Release Information:",
          "highlights": [
            "Date: 2026-12-21T18:06:27+09:00",
            "Commit: acf7a9d3a061c6865648e8dc6ce970ae664962fc"
          ],
          "author": "github-actions[bot]",
          "prerelease": true
        },
        {
          "kind": "release",
          "version": "2.9.0",
          "tag": "2.9.0",
          "publishedAt": "2025-01-31T09:32:45Z",
          "url": "https://github.com/PokeAPI/pokeapi/releases/tag/2.9.0",
          "title": "",
          "summary": "update deps",
          "highlights": [
            "update deps",
            "update data",
            "remove data from container"
          ],
          "author": "github-actions[bot]",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "2.7.0",
          "tag": "2.7.0",
          "publishedAt": "2024-01-13T16:25:42Z",
          "url": "https://github.com/PokeAPI/pokeapi/releases/tag/2.7.0",
          "title": "",
          "summary": "Django upgrade to 3.1",
          "highlights": [
            "Django upgrade to 3.1",
            "sprites field conversion to JSONfield",
            "data update"
          ],
          "author": "Naramsim",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "2.6.0",
          "tag": "2.6.0",
          "publishedAt": "2023-11-15T13:44:46Z",
          "url": "https://github.com/PokeAPI/pokeapi/releases/tag/2.6.0",
          "title": "",
          "summary": "New data and new changelog tables",
          "highlights": [
            "data: fix pound id on SV pokemonmoves",
            "Fix pound move",
            "Fixed Hisuian Braviary Hidden Ability to be Tinted Lens"
          ],
          "author": "Naramsim",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "2.5.0",
          "tag": "2.5.0",
          "publishedAt": "2023-05-26T08:48:28Z",
          "url": "https://github.com/PokeAPI/pokeapi/releases/tag/2.5.0",
          "title": "",
          "summary": "Minor changes including updated copyright and new data.",
          "highlights": [
            "Add growth rate to generation 9 Pokémon",
            "Fix Gen/Region/Version data inconsistencies for Gen9",
            "Add Paldea Pokedex Entries"
          ],
          "author": "Naramsim",
          "prerelease": false
        }
      ]
    },
    "Real96/PokeLua": {
      "name": "PokeLua",
      "description": "Useful lua scripts for RNG abusing in Pokémon games",
      "language": "Lua",
      "stars": 89,
      "releases": [
        {
          "kind": "commit",
          "version": "333a093",
          "tag": "333a09328c6d13680bba53d7161eadf57d1f16df",
          "publishedAt": "2026-11-04T06:31:27Z",
          "url": "https://github.com/Real96/PokeLua/commit/333a09328c6d13680bba53d7161eadf57d1f16df",
          "title": "[Gen4 Dolphin] Add Ranch script",
          "summary": "",
          "highlights": [],
          "author": "Real96",
          "prerelease": false
        },
        {
          "kind": "commit",
          "version": "2fedf75",
          "tag": "2fedf75f891aec925808f7f6c8a7d92d666af500",
          "publishedAt": "2026-10-15T00:53:43Z",
          "url": "https://github.com/Real96/PokeLua/commit/2fedf75f891aec925808f7f6c8a7d92d666af500",
          "title": "Merge pull request #8 from LegoFigure11/parasect-fix",
          "summary": "[Gen 1] Increase frameLimit for In-Game Trades",
          "highlights": [],
          "author": "Real96",
          "prerelease": false
        },
        {
          "kind": "commit",
          "version": "ca214ab",
          "tag": "ca214aba075c3e5d8ca61fd69f2eb8d7f5533a29",
          "publishedAt": "2026-10-15T00:49:35Z",
          "url": "https://github.com/Real96/PokeLua/commit/ca214aba075c3e5d8ca61fd69f2eb8d7f5533a29",
          "title": "[Gen 1] Increase frameLimit for In-Game Trades",
          "summary": "",
          "highlights": [],
          "author": "LegoFigure11",
          "prerelease": false
        },
        {
          "kind": "commit",
          "version": "b76caf6",
          "tag": "b76caf669872897295db5304eebbdf5e53125efb",
          "publishedAt": "2026-09-05T15:47:27Z",
          "url": "https://github.com/Real96/PokeLua/commit/b76caf669872897295db5304eebbdf5e53125efb",
          "title": "[Gen3 mGBA] Add held item rng scripts",
          "summary": "",
          "highlights": [],
          "author": "Real96",
          "prerelease": false
        },
        {
          "kind": "commit",
          "version": "5ae99f9",
          "tag": "5ae99f9b948d965fcf7b9afa0e42f263209c4ebd",
          "publishedAt": "2026-08-27T13:19:17Z",
          "url": "https://github.com/Real96/PokeLua/commit/5ae99f9b948d965fcf7b9afa0e42f263209c4ebd",
          "title": "[Gen3 mGBA] Remove wrong text",
          "summary": "",
          "highlights": [],
          "author": "Real96",
          "prerelease": false
        }
      ]
    },
    "HaKu76/PokeRNGPilot": {
      "name": "PokeRNGPilot",
      "description": "",
      "language": "C#",
      "stars": 7,
      "releases": [
        {
          "kind": "release",
          "version": "v0.5",
          "tag": "v0.5",
          "publishedAt": "2026-12-31T07:06:18Z",
          "url": "https://github.com/HaKu76/PokeRNGPilot/releases/tag/v0.5",
          "title": "PokeRNGPilot v0.5",
          "summary": "日版《圆形竞技场》全部 51 只可异色暗影宝可梦均已通过人工实测验收（剧情 48 只，e 卡联动 3 只）。",
          "highlights": [
            "日版《圆形竞技场》全部 51 只可异色暗影宝可梦均已通过人工实测验收（剧情 48 只，e 卡联动 3 只）。",
            "修复 Dolphin 队伍面板重复显示、展开模拟器菜单时窗口吸附错位的问题。"
          ],
          "author": "github-actions[bot]",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v0.4",
          "tag": "v0.4",
          "publishedAt": "2026-12-30T14:03:36Z",
          "url": "https://github.com/HaKu76/PokeRNGPilot/releases/tag/v0.4",
          "title": "PokeRNGPilot v0.4",
          "summary": "该项目发布了新版本 v0.4，完整变更请查看 GitHub 发布说明。",
          "highlights": [],
          "author": "github-actions[bot]",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v0.3",
          "tag": "v0.3",
          "publishedAt": "2026-12-29T17:42:17Z",
          "url": "https://github.com/HaKu76/PokeRNGPilot/releases/tag/v0.3",
          "title": "PokeRNGPilot v0.3",
          "summary": "GBA 和 NGC 读取游戏时默认暂停，可在设置中关闭。",
          "highlights": [
            "GBA 和 NGC 读取游戏时默认暂停，可在设置中关闭。",
            "修复部分 GBA 存档无法自动识别的问题。"
          ],
          "author": "github-actions[bot]",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v0.2",
          "tag": "v0.2",
          "publishedAt": "2026-12-28T02:14:20Z",
          "url": "https://github.com/HaKu76/PokeRNGPilot/releases/tag/v0.2",
          "title": "PokeRNGPilot v0.2",
          "summary": "GBA、NDS 新增战斗面板，可查看招式打击面、属性相性和场上状态（韩版第五世代部分数据暂缺）。",
          "highlights": [
            "GBA、NDS 新增战斗面板，可查看招式打击面、属性相性和场上状态（韩版第五世代部分数据暂缺）。",
            "《圆形竞技场》和《XD 暗之旋风》新增训练家队伍和暗影招式查询。",
            "存档管理支持批量移至回收站，GBA、NDS 导入同名存档时可保留备份。"
          ],
          "author": "github-actions[bot]",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v0.1",
          "tag": "v0.1",
          "publishedAt": "2026-12-24T06:11:37Z",
          "url": "https://github.com/HaKu76/PokeRNGPilot/releases/tag/v0.1",
          "title": "PokeRNGPilot v0.1",
          "summary": "GBA、NDS 支持 TID/SID、定点、野生、孵化和捕捉乱数。",
          "highlights": [
            "GBA、NDS 支持 TID/SID、定点、野生、孵化和捕捉乱数。",
            "《圆形竞技场》和《XD 暗之旋风》支持 TID/SID、定点乱数和暗影队伍查询。",
            "3DS 支持启动游戏和查看队伍。"
          ],
          "author": "github-actions[bot]",
          "prerelease": false
        }
      ]
    },
    "RapidAI/RapidOCR": {
      "name": "RapidOCR",
      "description": "📄 Awesome OCR multiple programing languages toolkits based on ONNX Runtime, OpenVINO, MNN, PaddlePaddle, TensorRT and PyTorch.",
      "language": "Python",
      "stars": 8970,
      "releases": [
        {
          "kind": "release",
          "version": "v3.10.1",
          "tag": "v3.10.1",
          "publishedAt": "2026-12-08T03:03:06Z",
          "url": "https://github.com/RapidAI/RapidOCR/releases/tag/v3.10.1",
          "title": "Release v3.10.1",
          "summary": "(openvino) make CPU inference precision explicit by @SWHL in 1145ef4",
          "highlights": [
            "(openvino) make CPU inference precision explicit by @SWHL in 1145ef4",
            "(openvino) add inferenceprecisionhint to the CPU config by @nicdeluc in b885ecf",
            "(python) draw Arabic text in vis() with khatt from the rtl extra by @DrEssam97 in a538d3a"
          ],
          "author": "SWHL",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v3.10.0",
          "tag": "v3.10.0",
          "publishedAt": "2026-10-08T15:21:09Z",
          "url": "https://github.com/RapidAI/RapidOCR/releases/tag/v3.10.0",
          "title": "Release v3.10.0",
          "summary": "(model-routing) centralize routes in YAML and expose supported languages by SWHL in 75946b1",
          "highlights": [
            "(model-routing) centralize routes in YAML and expose supported languages by SWHL in 75946b1",
            "(models) add multilingual model routing and licensing metadata. (issue #739) by SWHL in 4a3070f",
            "support loading raw memory image buffers with format and stride metadata by SWHL in deea2a0"
          ],
          "author": "SWHL",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v3.9.2",
          "tag": "v3.9.2",
          "publishedAt": "2026-07-21T10:53:34Z",
          "url": "https://github.com/RapidAI/RapidOCR/releases/tag/v3.9.2",
          "title": "Release v3.9.2",
          "summary": "add usepreprocessimg and useverticalpadding logic by @SWHL in 3cc33f8",
          "highlights": [
            "add usepreprocessimg and useverticalpadding logic by @SWHL in 3cc33f8",
            "add usepreprocessimg and useapplyverticalpadding parameter by @SWHL in 83866d6",
            "improve IDE support for lazy package exports by @SWHL in 0962933"
          ],
          "author": "SWHL",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v3.9.1",
          "tag": "v3.9.1",
          "publishedAt": "2026-07-02T13:52:44Z",
          "url": "https://github.com/RapidAI/RapidOCR/releases/tag/v3.9.1",
          "title": "Release v3.9.1",
          "summary": "(python) add PP-OCRv6 PaddlePaddle backend support by @JinmingMei in 29b812f",
          "highlights": [
            "(python) add PP-OCRv6 PaddlePaddle backend support by @JinmingMei in 29b812f",
            "support PP-OCRv6 PyTorch as the inference engine by @SWHL in 370f01d",
            "add PP-OCrv6 MNN backend support."
          ],
          "author": "SWHL",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v3.9.0",
          "tag": "v3.9.0",
          "publishedAt": "2026-06-23T02:29:23Z",
          "url": "https://github.com/RapidAI/RapidOCR/releases/tag/v3.9.0",
          "title": "Release v3.9.0",
          "summary": "This release sets the PP-OCRv6 det small detection model and rec small recognition model as the default…",
          "highlights": [
            "This release sets the PP-OCRv6 det small detection model and rec small recognition model as the default…",
            "The total size of the whl package has increased from the previous 15 MB to 29 MB, resulting from the larger…",
            "This version currently supports inference with only two engines: ONNXRuntime and OpenVINO. Support for…"
          ],
          "author": "SWHL",
          "prerelease": false
        }
      ]
    },
    "LumaTeam/Luma3DS": {
      "name": "Luma3DS",
      "description": "Nintendo 3DS \"Custom Firmware\"",
      "language": "C",
      "stars": 7030,
      "releases": [
        {
          "kind": "release",
          "version": "v13.5",
          "tag": "v13.5",
          "publishedAt": "2026-11-02T00:07:07Z",
          "url": "https://github.com/LumaTeam/Luma3DS/releases/tag/v13.5",
          "title": "",
          "summary": "This release of Luma3DS brings many quality-of-life improvements and lays the groundwork for future releases.",
          "highlights": [
            "\"Enhance top/bottom screen colors\" in the Screen Filters menu",
            "Audio routing (automatic, force speakers, force headphones)",
            "Volume slider override and left/right audio balance"
          ],
          "author": "TuxSH",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v13.4",
          "tag": "v13.4",
          "publishedAt": "2026-04-02T22:54:32Z",
          "url": "https://github.com/LumaTeam/Luma3DS/releases/tag/v13.4",
          "title": "",
          "summary": "Small release this time, mostly shipping external contributions.",
          "highlights": [
            "Remove the Year 2050 limit in System Settings date picker (rest of system handles 2000-30 Dec. 2099 just fine)",
            "HOME menu may crash when setting date to 31 Dec. 2099",
            "pluginloader: make plugin reply timeout configurable"
          ],
          "author": "TuxSH",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v13.3.3",
          "tag": "v13.3.3",
          "publishedAt": "2025-07-15T19:36:12Z",
          "url": "https://github.com/LumaTeam/Luma3DS/releases/tag/v13.3.3",
          "title": "",
          "summary": "Fix screen-flickering and burn-in issues sometimes happening on IPS screens (usually after using the splash…",
          "highlights": [
            "Fix screen-flickering and burn-in issues sometimes happening on IPS screens (usually after using the splash…",
            "This was caused by the very old code we were using disabling PWM and signal on screen \"deinit\" but…",
            "Improved LCD controller initialization. While some technical debt remains, this fix should cover the vast…"
          ],
          "author": "TuxSH",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v13.3.2",
          "tag": "v13.3.2",
          "publishedAt": "2025-03-10T21:17:09Z",
          "url": "https://github.com/LumaTeam/Luma3DS/releases/tag/v13.3.2",
          "title": "",
          "summary": "Fix regression introduced by latest commit/release, where essential file backup wasn't done if /luma/backups…",
          "highlights": [
            "Fix regression introduced by latest commit/release, where essential file backup wasn't done if /luma/backups…"
          ],
          "author": "TuxSH",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v13.3.1",
          "tag": "v13.3.1",
          "publishedAt": "2025-03-04T23:30:23Z",
          "url": "https://github.com/LumaTeam/Luma3DS/releases/tag/v13.3.1",
          "title": "",
          "summary": "Automatic backups of essential files, executed each time a new release of Luma3DS is run on a console, now…",
          "highlights": [
            "Automatic backups of essential files, executed each time a new release of Luma3DS is run on a console, now…"
          ],
          "author": "TuxSH",
          "prerelease": false
        }
      ]
    },
    "DasAmpharos/EonTimer": {
      "name": "EonTimer",
      "description": "Pokémon RNG Timer",
      "language": "TypeScript",
      "stars": 136,
      "releases": [
        {
          "kind": "release",
          "version": "3.0.0-rc.8",
          "tag": "3.0.0-rc.8",
          "publishedAt": "2026-03-17T00:01:14Z",
          "url": "https://github.com/DasAmpharos/EonTimer/releases/tag/3.0.0-rc.8",
          "title": "",
          "summary": "fix: revert logging from loguru to stdlib to fix Windows startup crash",
          "highlights": [
            "fix: revert logging from loguru to stdlib to fix Windows startup crash"
          ],
          "author": "DasAmpharos",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "3.0.0-rc.7",
          "tag": "3.0.0-rc.7",
          "publishedAt": "2026-03-16T02:19:02Z",
          "url": "https://github.com/DasAmpharos/EonTimer/releases/tag/3.0.0-rc.7",
          "title": "",
          "summary": "Bump packaging from 24.0 to 24.1 by @dependabot[bot] in https://github.com/DasAmpharos/EonTimer/pull/173",
          "highlights": [
            "Bump packaging from 24.0 to 24.1 by @dependabot[bot] in https://github.com/DasAmpharos/EonTimer/pull/173",
            "Bump the pyinstaller group across 1 directory with 2 updates by @dependabot[bot] in…",
            "Bump the pyside group across 1 directory with 4 updates by @dependabot[bot] in…"
          ],
          "author": "DasAmpharos",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "3.0.0-rc.6-calibration-fix",
          "tag": "3.0.0-rc.6-calibration-fix",
          "publishedAt": "2025-02-04T20:36:42Z",
          "url": "https://github.com/DasAmpharos/EonTimer/releases/tag/3.0.0-rc.6-calibration-fix",
          "title": "",
          "summary": "(currently no ubuntu or macos version available; use 3.0.0-rc.6 there instead unless you want to use it for Gen 5 RNG in which case use 3.0.0-rc.4 or earlier)",
          "highlights": [
            "Fixing bug where Gen 5 calibration would not update when using the update button after inputting second hit."
          ],
          "author": "NickPlayeZ",
          "prerelease": true
        },
        {
          "kind": "release",
          "version": "3.0.0-rc.6",
          "tag": "3.0.0-rc.6",
          "publishedAt": "2024-08-10T23:20:17Z",
          "url": "https://github.com/DasAmpharos/EonTimer/releases/tag/3.0.0-rc.6",
          "title": "",
          "summary": "Known Issues: Gen 5 calibration does not update when using the update button after inputting second hit. Use 3.0.0-rc.6-calibration-fix for Gen 5 RNG instead.",
          "highlights": [
            "Fixing bug where setradix was called instead of using the radix property"
          ],
          "author": "DasAmpharos",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "3.0.0-rc.5",
          "tag": "3.0.0-rc.5",
          "publishedAt": "2024-08-08T04:06:26Z",
          "url": "https://github.com/DasAmpharos/EonTimer/releases/tag/3.0.0-rc.5",
          "title": "",
          "summary": "Known Issues: Gen 5 calibration does not update when using the update button after inputting second hit. Use 3.0.0-rc.4 or earlier",
          "highlights": [
            "Bump requests from 2.31.0 to 2.32.2",
            "Bump platformdirs from 4.2.1 to 4.2.2",
            "Bump the pyside group with 4 updates"
          ],
          "author": "DasAmpharos",
          "prerelease": false
        }
      ]
    },
    "kwsch/PKHeX": {
      "name": "PKHeX",
      "description": "Pokémon Save File Editor",
      "language": "C#",
      "stars": 5371,
      "releases": [
        {
          "kind": "release",
          "version": "26.12.02",
          "tag": "26.12.02",
          "publishedAt": "2026-12-03T03:14:49Z",
          "url": "https://github.com/kwsch/PKHeX/releases/tag/26.12.02",
          "title": "",
          "summary": "26/12/02 - New Update:",
          "highlights": [
            "- Added: Legends: Z-A Spewpa and Vivillon encounter checks, including Poké Ball Vivillon's never-shiny…",
            "- Added: Pokéwalker PP glitch legality recognition. Thanks @SnorlaxMonster & @Lusamine !",
            "- Added: Pokémon GO ball legality restrictions for GO Pass, Special Research, and Wild Area 2026 encounters."
          ],
          "author": "kwsch",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "26.10.18",
          "tag": "26.10.18",
          "publishedAt": "2026-10-19T05:50:18Z",
          "url": "https://github.com/kwsch/PKHeX/releases/tag/26.10.18",
          "title": "",
          "summary": "26/10/18 - New Update:",
          "highlights": [
            "- Added: FireRed/LeafGreen Virtual Console transfer to HOME now recognized.",
            "- Added: FireRed/LeafGreen Virtual Console legality checks enhanced (mostly around breeding egg move…",
            "- Added: Gen3/4 EV checks now verify that sufficient EXP was gained to obtain the current EVs."
          ],
          "author": "kwsch",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "26.08.26",
          "tag": "26.08.26",
          "publishedAt": "2026-08-27T19:24:26Z",
          "url": "https://github.com/kwsch/PKHeX/releases/tag/26.08.26",
          "title": "",
          "summary": "26/08/26 - New Update:",
          "highlights": [
            "- Added: Gen2-5 Recursive Egg Move inheritance checking to verify chain breeding movesets.",
            "- Added: Gen4 My Pokémon Ranch IV reversal and improved LCRNG seed recovery. Thanks @StarfBerry !",
            "- Added: Gen5 Global Link promotion language restrictions and additional Mystery Gift restrictions from card…"
          ],
          "author": "kwsch",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "26.07.07",
          "tag": "26.07.07",
          "publishedAt": "2026-07-08T03:08:36Z",
          "url": "https://github.com/kwsch/PKHeX/releases/tag/26.07.07",
          "title": "",
          "summary": "26/07/07 - New Update:",
          "highlights": [
            "- Added: Handling for HOME 4.0.0 absolute (float) size mismatches with Legends: Arceus.",
            "- Added: Handling for HOME BD/SP \"None\" location remapping unused location IDs.",
            "- Added: Handling for Gen1/2=>Gen7 Virtual Console bugged current PP values. Thanks @Lusamine, @santacrab2…"
          ],
          "author": "kwsch",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "26.05.05",
          "tag": "26.05.05",
          "publishedAt": "2026-05-05T03:48:05Z",
          "url": "https://github.com/kwsch/PKHeX/releases/tag/26.05.05",
          "title": "",
          "summary": "26/05/05 - New Update:",
          "highlights": [
            "Legality: Updated handling for HOME=>ZA transfers.",
            "- Added: Gen9a HOME gifts are now recognized. Thanks @Manu098vm !",
            "- Added: Gen9a HOME 4.0.0 scale reset handling. Thanks ILCA !"
          ],
          "author": "kwsch",
          "prerelease": false
        }
      ]
    },
    "LegoFigure11/owoow": {
      "name": "owoow",
      "description": "Overworld RNG Tool for Pokémon Sword and Shield",
      "language": "C#",
      "stars": 25,
      "releases": [
        {
          "kind": "release",
          "version": "v2.2.0",
          "tag": "v2.2.0",
          "publishedAt": "2026-12-13T08:51:36Z",
          "url": "https://github.com/LegoFigure11/owoow/releases/tag/v2.2.0",
          "title": "Tree Item RNG",
          "summary": "This release adds support for RNGing the Items you get from shaking Trees on Routes and in Wild Areas. Thanks Anubis for the table dumps that you will need to reference to use…",
          "highlights": [],
          "author": "LegoFigure11",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v2.1.2",
          "tag": "v2.1.2",
          "publishedAt": "2026-09-21T11:28:09Z",
          "url": "https://github.com/LegoFigure11/owoow/releases/tag/v2.1.2",
          "title": "Bugfix, Titles, and minor optimizations",
          "summary": "This release fixes missing Overcast, Stormy, Intense Sun, and Heavy Fog encounters in Insular Sea (thanks Nyashiro/nyashiniku for reporting on Discord!) and also adds the Title…",
          "highlights": [],
          "author": "LegoFigure11",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v2.1.1",
          "tag": "v2.1.1",
          "publishedAt": "2026-09-02T02:16:46Z",
          "url": "https://github.com/LegoFigure11/owoow/releases/tag/v2.1.1",
          "title": "Bugfix",
          "summary": "This release fixes an off-by-one error in seed reidentification for retail users.",
          "highlights": [],
          "author": "LegoFigure11",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v2.1.0",
          "tag": "v2.1.0",
          "publishedAt": "2026-08-05T06:00:02Z",
          "url": "https://github.com/LegoFigure11/owoow/releases/tag/v2.1.0",
          "title": "Fix Level generation and Capture Card Feed improvements",
          "summary": "This release fixes a generation inaccuracy affecting encounters where the min and max level is the same. Thanks to Nyashiro on discord for reporting, and Anubis and Billo for…",
          "highlights": [],
          "author": "LegoFigure11",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v2.0.3",
          "tag": "v2.0.3",
          "publishedAt": "2026-07-26T07:51:04Z",
          "url": "https://github.com/LegoFigure11/owoow/releases/tag/v2.0.3",
          "title": "Filter Update",
          "summary": "This release adds support for an \"Any Mark except Uncommon\" filter, and also updates the bundle sys-module to be compatible with the latest release (this was meant to be done…",
          "highlights": [],
          "author": "LegoFigure11",
          "prerelease": false
        }
      ]
    },
    "easyworld/pokeldn": {
      "name": "pokeldn",
      "description": "pokeldn 简体中文本地化分支，提供中文桌面界面与文档。通过 ESP32 与真实 Nintendo Switch 上的宝可梦游戏进行本地无线通信（LDN/Pia），支持《火红／叶绿》《Let's Go! 皮卡丘／伊布》《剑／盾》《晶灿钻石／明亮珍珠》《传说 阿尔宙斯》《朱／紫》和《传说 Z-A》的宝可梦交换，以及《火红／叶绿》和《剑／盾》的神秘礼物分发。",
      "language": "Python",
      "stars": 11,
      "releases": [
        {
          "kind": "release",
          "version": "plugin-zh-hans-v3.23.2",
          "tag": "plugin-zh-hans-v3.23.2",
          "publishedAt": "2026-12-31T13:40:52Z",
          "url": "https://github.com/easyworld/pokeldn/releases/tag/plugin-zh-hans-v3.23.2",
          "title": "Simplified Chinese language plugin 3.23.2 (pokeldn 0.83.2)",
          "summary": "Simplified Chinese language plugin 3.23.2 for pokeldn v0.83.2 (upstream d2d797461b7f053ca0b4bacdf8ad9dc33afcc2d3).",
          "highlights": [
            "Translate the session warning for missing or blocked files, including zstandard. The setup guide now…",
            "Translate three navigation titles (Code signing policy, Code organization and Desktop builds). Match the…",
            "All five language checks reported zero differences. All 68 plugin tests passed. All 51 packaged files…"
          ],
          "author": "easyworld",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "plugin-zh-hans-v3.23.1",
          "tag": "plugin-zh-hans-v3.23.1",
          "publishedAt": "2026-12-29T21:33:07Z",
          "url": "https://github.com/easyworld/pokeldn/releases/tag/plugin-zh-hans-v3.23.1",
          "title": "Simplified Chinese language plugin 3.23.1 (pokeldn 0.83.1)",
          "summary": "Simplified Chinese language plugin 3.23.1 for pokeldn v0.83.1 (upstream c1a45290b7be4a413f75cc198d93bb1e73b1518e).",
          "highlights": [
            "Update the serial speed menu and help in Advanced settings. Automatic normally uses 921600 and keeps 115200…",
            "Translate the recovery message for a failed speed switch and update the setup and hardware guides. Add a…",
            "All five language checks clean. All 67 plugin tests passed. Selected upstream Windows suites passed 756…"
          ],
          "author": "easyworld",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "plugin-zh-hans-v3.23.0",
          "tag": "plugin-zh-hans-v3.23.0",
          "publishedAt": "2026-12-28T21:29:53Z",
          "url": "https://github.com/easyworld/pokeldn/releases/tag/plugin-zh-hans-v3.23.0",
          "title": "Simplified Chinese language plugin 3.23.0 (pokeldn 0.83.0)",
          "summary": "Simplified Chinese language plugin 3.23.0 for pokeldn v0.83.0 (upstream 980c2a3b38f5b5959875610bfc0e7ca3b87d7178).",
          "highlights": [
            "Translate the Archipelago multiworld mod description, controls, 13 settings and in-app guide for FireRed and…",
            "Document form previews. The new upstream plugin translation support now displays the existing Chinese title…",
            "All five language checks clean. All 66 plugin tests passed. Selected upstream tests had 951 passes and 39…"
          ],
          "author": "easyworld",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "plugin-zh-hans-v3.22.0",
          "tag": "plugin-zh-hans-v3.22.0",
          "publishedAt": "2026-12-28T10:05:01Z",
          "url": "https://github.com/easyworld/pokeldn/releases/tag/plugin-zh-hans-v3.22.0",
          "title": "Simplified Chinese language plugin 3.22.0 (pokeldn 0.82.0)",
          "summary": "Simplified Chinese language plugin 3.22.0 for pokeldn v0.82.0 (upstream 29cc0f18933ebdfd813569d549f60cb5add45233).",
          "highlights": [
            "Update the pack from v0.76.0 through v0.82.0. Translate shiny chains, wild encounter toggles, mod…",
            "Update FireRed and LeafGreen mod, save and controller guides, Windows adapter and firmware prompts, and…",
            "Title — Tera Raid (served battle)"
          ],
          "author": "easyworld",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "plugin-zh-hans-v3.21.0",
          "tag": "plugin-zh-hans-v3.21.0",
          "publishedAt": "2026-12-24T13:14:56Z",
          "url": "https://github.com/easyworld/pokeldn/releases/tag/plugin-zh-hans-v3.21.0",
          "title": "Simplified Chinese language plugin 3.21.0 (pokeldn 0.76.0)",
          "summary": "Simplified Chinese language plugin 3.21.0 for pokeldn v0.76.0 (upstream 090b403422f84158b2057c824121769396c4be9d).",
          "highlights": [
            "Translate the new FireRed and LeafGreen Linux 7.4 preset, BusyBox preview, on-screen keyboard controls and…",
            "Update the guide for long trade queues and explain the Scarlet and Violet cancellation fix. Document the…",
            "All five language checks clean. All 60 plugin tests passed. Selected upstream suites passed 766 tests with…"
          ],
          "author": "easyworld",
          "prerelease": false
        }
      ]
    },
    "Wokann/bank_and_mover_offline_patch": {
      "name": "bank_and_mover_offline_patch",
      "description": "luma3ds layeredfs patch for pokemon bank and mover offline using",
      "language": "C",
      "stars": 52,
      "releases": [
        {
          "kind": "release",
          "version": "v1.0.0",
          "tag": "v1.0.0",
          "publishedAt": "2026-10-31T11:41:22Z",
          "url": "https://github.com/Wokann/bank_and_mover_offline_patch/releases/tag/v1.0.0",
          "title": "v1.0.0 release",
          "summary": "Added six configurable Bank gift distributions, enabled by default, with PL6, WC6, WC7 and other supported…",
          "highlights": [
            "Added six configurable Bank gift distributions, enabled by default, with PL6, WC6, WC7 and other supported…",
            "Added configurable free-use periods, 30-day trial passes, 365-day annual passes and virtual top-ups. Virtual…",
            "Fixed discovery of SD Gen5 sources when no cartridge or valid VC save is available, retaining source…"
          ],
          "author": "Wokann",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v0.9.1",
          "tag": "v0.9.1",
          "publishedAt": "2026-10-10T18:00:03Z",
          "url": "https://github.com/Wokann/bank_and_mover_offline_patch/releases/tag/v0.9.1",
          "title": "v0.9.1 release",
          "summary": "Added Unlock Mode, which displays one server-returned unlock candidate on the official challenge-code screen…",
          "highlights": [
            "Added Unlock Mode, which displays one server-returned unlock candidate on the official challenge-code screen…",
            "Added Original Mode, restoring official menus, messages, tickets, HOME, eShop, and online Bank operations.",
            "Offline Mode stores the local record in sd:/3ds/Bank/sav.bin. Download, Unlock, and Original modes reload…"
          ],
          "author": "Wokann",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v0.9",
          "tag": "v0.9",
          "publishedAt": "2026-09-15T23:41:17Z",
          "url": "https://github.com/Wokann/bank_and_mover_offline_patch/releases/tag/v0.9",
          "title": "v0.9 release",
          "summary": "This release provides Luma3DS patches that let Pokemon Bank and Poke Mover use a shared local Bank file:",
          "highlights": [
            "Pokemon Bank — Offline Mode: load, edit, and save Bank data locally without a server connection.",
            "Pokemon Bank — Download Mode: download the complete Bank associated with the current official account and…",
            "Poke Mover — Offline Mode: transfer supported Pokemon into the Transport Box of the same local Bank."
          ],
          "author": "Wokann",
          "prerelease": false
        }
      ]
    },
    "Xzonn/PCTRGen6": {
      "name": "PCTRGen6",
      "description": "《宝可梦 X／Y》汉化修正补丁",
      "language": "Python",
      "stars": 23,
      "releases": [
        {
          "kind": "release",
          "version": "v261017",
          "tag": "v261017",
          "publishedAt": "2026-10-17T13:41:42Z",
          "url": "https://github.com/Xzonn/PCTRGen6/releases/tag/v261017",
          "title": "《宝可梦》第六世代汉化修正补丁 261017 版本",
          "summary": "本补丁是对《宝可梦 X／Y／欧米伽红宝石／阿尔法蓝宝石》汉化版的修正补丁，基于起航汉化组制作的“精灵宝可梦”版汉化版制作，感谢他们用心的汉化，汉化历程可以参考： 。",
          "highlights": [
            "新增 CIA 格式的更新补丁。",
            "0004000000055D00：《宝可梦 X》",
            "0004000000055E00：《宝可梦 Y》"
          ],
          "author": "Xzonn",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v261013",
          "tag": "v261013",
          "publishedAt": "2026-10-13T05:04:39Z",
          "url": "https://github.com/Xzonn/PCTRGen6/releases/tag/v261013",
          "title": "《宝可梦》第六世代汉化修正补丁 261013 版本",
          "summary": "本补丁是对《宝可梦 X／Y／欧米伽红宝石／阿尔法蓝宝石》汉化版的修正补丁，基于起航汉化组制作的“精灵宝可梦”版汉化版制作，感谢他们用心的汉化，汉化历程可以参考： 。",
          "highlights": [
            "0004000000055D00：《宝可梦 X》",
            "0004000000055E00：《宝可梦 Y》",
            "000400000011C400：《宝可梦 欧米伽红宝石》"
          ],
          "author": "Xzonn",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "251013",
          "tag": "251013",
          "publishedAt": "2025-10-13T14:27:32Z",
          "url": "https://github.com/Xzonn/PCTRGen6/releases/tag/251013",
          "title": "",
          "summary": "本补丁是对《宝可梦 X／Y》汉化版的修正补丁，基于起航汉化组制作的“精灵宝可梦”版汉化版制作，感谢他们用心的汉化，汉化历程可以参考： 。",
          "highlights": [],
          "author": "Xzonn",
          "prerelease": false
        }
      ]
    },
    "vuejs/vitepress": {
      "name": "vitepress",
      "description": "Vite & Vue powered static site generator.",
      "language": "TypeScript",
      "stars": 18652,
      "releases": [
        {
          "kind": "release",
          "version": "v2.0.0-alpha.21",
          "tag": "v2.0.0-alpha.21",
          "publishedAt": "2026-10-25T12:58:44Z",
          "url": "https://github.com/vuejs/vitepress/releases/tag/v2.0.0-alpha.21",
          "title": "",
          "summary": "Please refer to CHANGELOG.md for details.",
          "highlights": [],
          "author": "github-actions[bot]",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v2.0.0-alpha.20",
          "tag": "v2.0.0-alpha.20",
          "publishedAt": "2026-09-04T10:59:16Z",
          "url": "https://github.com/vuejs/vitepress/releases/tag/v2.0.0-alpha.20",
          "title": "",
          "summary": "Please refer to CHANGELOG.md for details.",
          "highlights": [],
          "author": "github-actions[bot]",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v2.0.0-alpha.19",
          "tag": "v2.0.0-alpha.19",
          "publishedAt": "2026-08-02T00:44:09Z",
          "url": "https://github.com/vuejs/vitepress/releases/tag/v2.0.0-alpha.19",
          "title": "",
          "summary": "Please refer to CHANGELOG.md for details.",
          "highlights": [],
          "author": "github-actions[bot]",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v2.0.0-alpha.18",
          "tag": "v2.0.0-alpha.18",
          "publishedAt": "2026-07-06T19:31:45Z",
          "url": "https://github.com/vuejs/vitepress/releases/tag/v2.0.0-alpha.18",
          "title": "",
          "summary": "Please refer to CHANGELOG.md for details.",
          "highlights": [],
          "author": "github-actions[bot]",
          "prerelease": false
        },
        {
          "kind": "release",
          "version": "v2.0.0-alpha.17",
          "tag": "v2.0.0-alpha.17",
          "publishedAt": "2026-03-19T17:06:52Z",
          "url": "https://github.com/vuejs/vitepress/releases/tag/v2.0.0-alpha.17",
          "title": "",
          "summary": "Please refer to CHANGELOG.md for details.",
          "highlights": [],
          "author": "github-actions[bot]",
          "prerelease": false
        }
      ]
    }
  }
};
