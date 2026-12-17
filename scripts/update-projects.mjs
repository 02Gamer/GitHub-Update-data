#!/usr/bin/env node
/*
 * GitHub 项目更新动态 · 数据刷新脚本
 * ------------------------------------------------------------
 * 用法：node scripts/update-projects.mjs
 * 可选环境变量：GITHUB_TOKEN（GitHub Actions 会自动提供，用于提高 API 限额）
 * 运行环境：Node.js 20+（使用内置 fetch），无任何第三方依赖。
 *
 * 行为：
 *   1. 读取手动清单 data/projects.js（只有 repo / tags 需要人工维护）；
 *   2. 对每个仓库从 GitHub REST API 拉取仓库信息与最近 30 条 Releases：
 *      - 过滤 draft、过滤 stable / v2 这类移动标签；
 *      - 按发布时间倒序取最多 5 条（页面默认显示 2 条，可切换 2–5 条），自动生成 version / title / summary / highlights；
 *      - 时间优先 + 正式版保底：先按时间取最近 5 条；如果选中的条目全是预发布且仓库存在正式版，
 *        就保留最新的预发布，并用最新正式版替换掉所选列表中最早的一条（例如 预发布v2 > 预发布v1 > 正式版
 *        时显示「预发布v2 + 最新正式版」；如果选中的最近条目里已有正式版则正常显示）；
 *      - title 只取 GitHub Release 原始标题（清洗后为空或与 tag/version 相同时留空字符串，不拼接「更新」）；
 *      - 完全没有可用 Release 时，回退到最近 5 条 Commits（仓库不足 5 条时有多少取多少）；
 *   3. 生成 data/updates.js（项目名、简介、语言、星标与更新列表全部来自 GitHub）；
 *   4. 仓库不存在（404）或已改名（GitHub API 返回重定向）时不跟随重定向，也不保留旧数据，
 *      该仓库从 items 中移除，页面会把对应卡片显示为红色不可用状态；
 *      网络/API 临时失败时保留上次数据；全部失败则不写文件；内容无变化不写文件。
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PROJECTS_FILE = path.join(ROOT, 'data', 'projects.js');
const UPDATES_FILE = path.join(ROOT, 'data', 'updates.js');
const WATCHLIST_MARKER = 'window.REPO_PULSE_PROJECTS = ';
const UPDATES_MARKER = 'window.REPO_PULSE_UPDATES = ';
const API_BASE = 'https://api.github.com';
const TOKEN = process.env.GITHUB_TOKEN || '';
const RELEASE_LIMIT = 5;
const RELEASE_PAGE_SIZE = 30;
const MOVING_TAGS = new Set(['stable', 'latest', 'nightly', 'canary', 'edge', 'current', 'head', 'main', 'master']);

const DEFAULT_UPDATES_HEADER = `/*
 * GitHub 自动数据（由 scripts/update-projects.mjs 生成，请勿手动修改）
 * ------------------------------------------------------------
 * - 数据来源：GitHub REST API 的仓库信息、Releases（优先）与 Commits（无 Releases 时回退）
 * - 每个项目最多保留 5 条最近更新，按发布时间从新到旧排列（页面默认显示 2 条，可切换 2–5 条）
 * - meta.updatedAt 为北京时间（UTC+8）的 ISO 时间，精确到秒
 * - 修改项目或标签请编辑 data/projects.js，然后运行：
 *   GITHUB_TOKEN=... node scripts/update-projects.mjs
 */
`;

// 北京时间（UTC+8）的 ISO 时间，精确到秒，例如 2026-12-16T16:40:00+08:00
function shanghaiNow() {
  return new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString().slice(0, 19) + '+08:00';
}

function formatVersion(tag) {
  const raw = String(tag || '').trim();
  if (!raw) return '';
  if (raw.includes('==')) return raw.replace(/==+/g, ' ').trim();
  const scoped = raw.match(/^[a-z0-9._-]+@(v?\d.*)$/i);
  if (scoped) return scoped[1];
  return raw;
}

function decodeEntities(text) {
  return text
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&#x27;/gi, "'");
}

function stripInlineMarkdown(input) {
  let text = String(input || '');
  text = text.replace(/<!--[\s\S]*?-->/g, ' ');
  text = text.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ');
  text = text.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');
  text = text.replace(/<https?:\/\/[^>]+>/g, ' ');
  text = text.replace(/<[^>]+>/g, ' ');
  text = decodeEntities(text);
  text = text.replace(/`/g, '');
  text = text.replace(/[*_~]{1,3}/g, '');
  text = text.replace(/\s+/g, ' ').trim();
  return text;
}

function clip(text, max) {
  const value = String(text || '').trim();
  if (value.length <= max) return value;
  let sliced = value.slice(0, max - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  if (lastSpace >= Math.floor((max - 1) * 0.6)) sliced = sliced.slice(0, lastSpace);
  return sliced.trimEnd().replace(/[,;:.!?，。；：、]+$/u, '') + '…';
}

function isNoise(text) {
  const value = String(text || '').trim();
  if (value.length < 10) return true;
  if (!/\s/.test(value)) return true;
  if (/^https?:\/\//i.test(value)) return true;
  const noisePatterns = [
    /full changelog/i,
    /what'?s changed/i,
    /new contributors/i,
    /^contributors?\b/i,
    /^install\b/i,
    /^download\b/i,
    /^verif/i,
    /compare\//i,
    /^huge thanks/i,
    /^thanks\b/i,
    /sponsor/i,
    /^co-authored-by/i,
    /^release notes$/i,
    /^released on\b/i,
    /^changes since\b/i,
    /^see \[/i,
    /^please report\b/i,
    /^note\s*:/i,
    /^changelog\b/i
  ];
  return noisePatterns.some((pattern) => pattern.test(value));
}

function cleanBullet(line) {
  let cleaned = stripInlineMarkdown(line.replace(/^\s*(?:[-*+]|\d+\.)\s+/, ''));
  cleaned = cleaned.replace(/\s*\((?:#\d+|\d+)\)\s*/g, ' ');
  cleaned = cleaned.replace(/\s+by\s+@[\w-]+\s+in\s+(?:#\d+|https?:\/\/\S+)\s*$/i, '');
  return cleaned.replace(/\s+/g, ' ').trim();
}

function collectBullets(lines) {
  const bullets = [];
  let inFence = false;

  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    if (!/^\s*(?:[-*+]|\d+\.)\s+/.test(line)) continue;

    const cleaned = cleanBullet(line);
    if (isNoise(cleaned)) continue;
    if (!bullets.includes(cleaned)) bullets.push(cleaned);
    if (bullets.length >= 6) break;
  }
  return bullets;
}

function collectParagraphs(lines) {
  const paragraphs = [];
  let current = [];
  let inFence = false;

  const flush = () => {
    if (current.length === 0) return;
    const text = stripInlineMarkdown(current.join(' '));
    if (text) paragraphs.push(text);
    current = [];
  };

  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      flush();
      continue;
    }
    if (inFence) continue;

    if (/^\s*$/.test(line)) {
      flush();
      continue;
    }
    if (
      /^\s{0,3}#{1,6}\s/.test(line) ||
      /^\s*(?:[-*+]|\d+\.)\s+/.test(line) ||
      /^\s*[|>]/.test(line) ||
      /^\s*<!--/.test(line) ||
      /^\s*<details/i.test(line) ||
      /^\s*<summary/i.test(line)
    ) {
      flush();
      continue;
    }
    current.push(line.trim());
  }
  flush();

  return paragraphs.map((item) => item.replace(/\s+/g, ' ').trim());
}

function cleanReleaseTitle(releaseName, tag, version) {
  let title = stripInlineMarkdown(releaseName || '').replace(/==+/g, ' ').trim();
  if (!title) return '';

  for (const prefix of [tag, version].filter(Boolean)) {
    if (title === prefix) return '';
    const escaped = prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const match = title.match(new RegExp('^' + escaped + '\\s*[:：\\-—–]\\s*(.+)$'));
    if (match) {
      title = match[1].trim();
      break;
    }
  }

  if (!title || title === tag || title === version) return '';
  return clip(title, 96);
}

function extractAutoContent(markdown, version, releaseName, tag) {
  const body = String(markdown || '').replace(/\r/g, '');
  const lines = body.split('\n');

  const bullets = collectBullets(lines);
  const paragraphs = collectParagraphs(lines);

  const highlights = bullets.slice(0, 3).map((item) => clip(item, 110));
  const goodParagraph = paragraphs.find((item) => !isNoise(item) && item.length >= 24);
  const shortParagraph = paragraphs.find((item) => !isNoise(item) && item.length >= 10);
  const title = cleanReleaseTitle(releaseName, tag, version);

  const fallbackSummary = '该项目发布了新版本 ' + version + '，完整变更请查看 GitHub 发布说明。';
  const summary = goodParagraph
    ? clip(goodParagraph, 180)
    : shortParagraph
      ? clip(shortParagraph, 180)
      : highlights[0]
        ? clip(highlights[0], 180)
        : fallbackSummary;

  return { title, summary, highlights };
}

function isNoiseTag(tag) {
  const value = String(tag || '').trim().toLowerCase();
  if (!value) return true;
  if (MOVING_TAGS.has(value)) return true;
  // 只有主版本的移动标签（如 v2、v3）通常指向最新分支，而不是一次具体发布。
  if (/^v?\d+$/.test(value)) return true;
  return false;
}

function byPublishedDesc(a, b) {
  return Date.parse(b.published_at || b.created_at) - Date.parse(a.published_at || a.created_at);
}

function pickReleases(list, repo) {
  const published = (Array.isArray(list) ? list : []).filter((release) => (
    release &&
    release.tag_name &&
    !release.draft &&
    (release.published_at || release.created_at)
  ));

  const cleaned = published.filter((release) => !isNoiseTag(release.tag_name));
  const pool = cleaned.length ? cleaned : published;
  const sorted = pool.slice().sort(byPublishedDesc);
  let chosen = sorted.slice(0, RELEASE_LIMIT);

  // 时间优先 + 正式版保底：
  // - 选中的最近条目里已有正式版（如 正式版v2 > 正式版v1 > 预发布）→ 正常显示；
  // - 选中的条目全是预发布且仓库存在正式版（如 预发布v2 > 预发布v1 > 正式版）→
  //   保留最新的预发布，用最新正式版替换所选列表里最早的一条；
  // - 仓库没有任何正式版时，就保留按时间排序的最近预发布。
  if (chosen.length > 0 && chosen.every((release) => release.prerelease)) {
    const latestStable = sorted.find((release) => !release.prerelease);
    if (latestStable) {
      chosen = chosen.slice(0, Math.max(0, chosen.length - 1)).concat(latestStable);
      chosen.sort(byPublishedDesc);
    }
  }

  return chosen
    .map((release) => {
      const tag = String(release.tag_name);
      const version = formatVersion(tag);
      const auto = extractAutoContent(release.body, version, release.name, tag);
      return {
        kind: 'release',
        version: version,
        tag: tag,
        publishedAt: release.published_at || release.created_at,
        url: release.html_url || ('https://github.com/' + repo + '/releases/tag/' + encodeURIComponent(tag)),
        title: auto.title,
        summary: auto.summary,
        highlights: auto.highlights,
        author: release.author && release.author.login ? String(release.author.login) : '',
        prerelease: !!release.prerelease
      };
    });
}

function pickCommits(list, repo) {
  const commits = (Array.isArray(list) ? list : []).filter((commit) => commit && commit.commit && commit.commit.message);

  return commits.slice(0, RELEASE_LIMIT).map((commit) => {
    const sha = String(commit.sha || '');
    const short = sha.slice(0, 7) || sha;
    const raw = String(commit.commit.message || '').replace(/\r/g, '');
    const lines = raw.split('\n');
    const titleText = stripInlineMarkdown(lines[0] || '');
    const bodyText = stripInlineMarkdown(lines.slice(1).join(' '));
    return {
      kind: 'commit',
      version: short,
      tag: sha || short,
      publishedAt: (commit.commit.author && commit.commit.author.date) ||
        (commit.commit.committer && commit.commit.committer.date) || '',
      url: commit.html_url || ('https://github.com/' + repo + '/commit/' + sha),
      title: clip(titleText, 96) || (short + ' 提交'),
      summary: clip(bodyText, 180),
      highlights: [],
      author: (commit.author && commit.author.login) ||
        (commit.commit.author && commit.commit.author.name) ||
        (commit.commit.committer && commit.commit.committer.name) || '',
      prerelease: false
    };
  }).filter((item) => item.publishedAt && item.version);
}

const REDIRECT_STATUSES = [301, 302, 303, 307, 308];

async function githubGet(endpoint) {
  const response = await fetch(API_BASE + endpoint, {
    // 不自动跟随 GitHub 的仓库改名重定向：改名/删除统一按“仓库不可用”处理。
    redirect: 'manual',
    headers: {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'github-project-updates',
      ...(TOKEN ? { Authorization: 'Bearer ' + TOKEN } : {})
    }
  });

  if (response.status === 404) return null;
  if (response.status === 409) return null;
  if (REDIRECT_STATUSES.indexOf(response.status) !== -1 || response.type === 'opaqueredirect') return null;
  if (!response.ok) {
    let detail = '';
    try {
      const payload = await response.json();
      detail = payload && payload.message ? '：' + payload.message : '';
    } catch (error) {
      detail = '';
    }
    throw new Error('GitHub API ' + response.status + detail);
  }
  return response.json();
}

function repoEndpoint(repo) {
  return String(repo).split('/').map(encodeURIComponent).join('/');
}

async function readTrackedFile(file, marker) {
  let source;
  try {
    source = await readFile(file, 'utf8');
  } catch (error) {
    if (error && error.code === 'ENOENT') return null;
    throw error;
  }
  // 只匹配行首的赋值语句，避免头部注释或数据内容里出现同名文字时误命中。
  const escapedMarker = marker.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = new RegExp('^' + escapedMarker + '\\s', 'm').exec(source);
  if (!match) throw new Error(path.relative(ROOT, file) + ' 中找不到标记：' + marker.trim());
  const index = match.index;
  const header = source.slice(0, index);
  const jsonText = source.slice(index + match[0].length).trim().replace(/;\s*$/, '');
  return { header, data: JSON.parse(jsonText) };
}

async function fetchProject(project) {
  const endpoint = repoEndpoint(project.repo);
  const [repoInfo, releases] = await Promise.all([
    githubGet('/repos/' + endpoint),
    githubGet('/repos/' + endpoint + '/releases?per_page=' + RELEASE_PAGE_SIZE)
  ]);

  if (!repoInfo) {
    const error = new Error('仓库不存在、已删除或已改名');
    error.unavailable = true;
    throw error;
  }

  let nextReleases = pickReleases(releases, project.repo);
  if (nextReleases.length === 0) {
    const commits = await githubGet('/repos/' + endpoint + '/commits?per_page=' + RELEASE_LIMIT);
    nextReleases = pickCommits(commits, project.repo);
  }

  return {
    name: repoInfo.name || String(project.repo).split('/')[1] || project.repo,
    description: repoInfo.description || '',
    language: repoInfo.language || '',
    stars: typeof repoInfo.stargazers_count === 'number' ? repoInfo.stargazers_count : 0,
    releases: nextReleases
  };
}

async function main() {
  const watchlistFile = await readTrackedFile(PROJECTS_FILE, WATCHLIST_MARKER);
  if (!watchlistFile || !watchlistFile.data || !Array.isArray(watchlistFile.data.projects) || watchlistFile.data.projects.length === 0) {
    throw new Error('data/projects.js 中没有可同步的项目');
  }

  let existing = null;
  let existingHeader = DEFAULT_UPDATES_HEADER;
  try {
    const updatesFile = await readTrackedFile(UPDATES_FILE, UPDATES_MARKER);
    if (updatesFile) {
      existing = updatesFile.data;
      if (updatesFile.header && updatesFile.header.trim()) existingHeader = updatesFile.header;
    }
  } catch (error) {
    console.warn('无法解析旧的 data/updates.js，将重新生成：' + (error && error.message ? error.message : String(error)));
  }

  const previousItems = existing && existing.items && typeof existing.items === 'object' ? existing.items : {};
  const nextItems = {};
  let succeeded = 0;
  let failed = 0;
  let unavailable = 0;
  let totalReleases = 0;

  for (const project of watchlistFile.data.projects) {
    const repo = String(project && project.repo || '').trim();
    if (!repo) continue;
    try {
      const item = await fetchProject(project);
      nextItems[repo] = item;
      succeeded += 1;
      totalReleases += item.releases.length;
      console.log('[ok] ' + repo + '：' + item.releases.length + ' 条更新');
    } catch (error) {
      if (error && error.unavailable) {
        // 仓库被删除、改名（重定向）或无法访问：不保留旧数据，让前端卡片变红提示。
        unavailable += 1;
        console.warn('[warn] ' + repo + ' 仓库不存在、已删除或已改名，页面卡片将标红：' + error.message);
        continue;
      }
      failed += 1;
      if (previousItems[repo]) {
        nextItems[repo] = previousItems[repo];
        console.warn('[warn] ' + repo + ' 刷新失败，保留上次数据：' + (error && error.message ? error.message : String(error)));
      } else {
        console.warn('[warn] ' + repo + ' 刷新失败，暂无历史数据：' + (error && error.message ? error.message : String(error)));
      }
    }
  }

  if (succeeded === 0 && unavailable === 0) {
    console.error('所有项目都刷新失败，保留原有数据文件。');
    process.exitCode = 1;
    return;
  }

  const now = shanghaiNow();
  const previousMeta = existing && existing.meta ? existing.meta : {};
  const meta = Object.assign({}, previousMeta, {
    updatedAt: previousMeta.updatedAt || now,
    source: 'GitHub',
    releaseLimit: RELEASE_LIMIT
  });

  const itemsUnchanged = JSON.stringify(previousItems) === JSON.stringify(nextItems);
  const metaUnchanged = previousMeta.source === meta.source &&
    previousMeta.releaseLimit === meta.releaseLimit &&
    typeof previousMeta.updatedAt === 'string';
  if (itemsUnchanged && metaUnchanged) {
    console.log('数据已是最新，无需写入 data/updates.js。' +
      (unavailable ? '（' + unavailable + ' 个仓库不可用，卡片保持红色）' : '') +
      (failed ? '（' + failed + ' 个项目刷新失败，已保留旧数据）' : ''));
    return;
  }

  meta.updatedAt = now;
  const nextData = { meta, items: nextItems };
  const output = existingHeader + UPDATES_MARKER + JSON.stringify(nextData, null, 2) + ';\n';
  await writeFile(UPDATES_FILE, output, 'utf8');
  console.log(
    '已刷新 data/updates.js：' + succeeded + ' 个项目，共 ' + totalReleases + ' 条更新，快照时间 ' + meta.updatedAt +
    (unavailable ? '，' + unavailable + ' 个仓库不可用（页面卡片已标红）' : '') +
    (failed ? '，' + failed + ' 个项目刷新失败（已保留旧数据）' : '') + '。'
  );
}

main().catch((error) => {
  console.error(error && error.stack ? error.stack : String(error));
  process.exitCode = 1;
});
