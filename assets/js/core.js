/*
 * 项目更新看板 · 纯函数核心
 * ------------------------------------------------------------
 * 不依赖 DOM，同时支持：
 *   - 浏览器：window.RepoPulseCore
 *   - Node.js：require('./assets/js/core.js')
 *
 * 这里集中所有业务规则：手动清单与 GitHub 数据的合并、每个项目最多保存 5 条更新、
 * 默认展示 2 条并可在 2–5 条之间切换、预发布/正式版的选择规则、
 * 最近更新日期的取法、徽章三档判定、搜索、标签筛选、排序与输出转义。
 *
 * 徽章规则（唯一实现处）：
 *   days = 最新一条更新发布时间距今天的北京时间（UTC+8）自然日差值，未来日期夹紧为 0
 *   days <= 30   → fresh   → 绿色「更新」徽章（与最新一条更新的版本胶囊合并显示，badge = "green"）
 *   days > 30    → neutral / stale → 不显示任何徽章（badge = null，badgeText = ""）
 *   （state 仍保留 stale 档位用于统计与测试，但不再渲染黄色「久未更新」徽章）
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.RepoPulseCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var FRESH_DAYS = 30;
  var STALE_AFTER_DAYS = 365;
  var RELEASE_LIMIT = 5;
  var DEFAULT_DISPLAY_LIMIT = 2;
  var DISPLAY_LIMITS = [2, 3, 4, 5];
  var SHANGHAI_OFFSET_MS = 8 * 60 * 60 * 1000;
  var DAY_MS = 24 * 60 * 60 * 1000;
  var SORT_OPTIONS = ['recent', 'stars', 'name'];

  function toDate(value) {
    var d = value instanceof Date ? new Date(value.getTime()) : new Date(value);
    if (Number.isNaN(d.getTime())) throw new TypeError('无效的日期：' + String(value));
    return d;
  }

  function shanghaiDateKey(value) {
    var d = toDate(value);
    return new Date(d.getTime() + SHANGHAI_OFFSET_MS).toISOString().slice(0, 10);
  }

  function dateKeyToTimestamp(key) {
    var parts = key.split('-').map(Number);
    return Date.UTC(parts[0], parts[1] - 1, parts[2]);
  }

  function daysSince(publishedAt, now) {
    var reference = now === undefined ? new Date() : now;
    var diff = dateKeyToTimestamp(shanghaiDateKey(reference)) - dateKeyToTimestamp(shanghaiDateKey(publishedAt));
    return Math.max(0, Math.round(diff / DAY_MS));
  }

  function freshnessState(days) {
    if (days <= FRESH_DAYS) return 'fresh';
    if (days <= STALE_AFTER_DAYS) return 'neutral';
    return 'stale';
  }

  function relativeDayLabel(days) {
    if (days <= 0) return '今天';
    if (days === 1) return '昨天';
    if (days <= STALE_AFTER_DAYS) return days + ' 天前';
    return '超过一年';
  }

  function getFreshness(publishedAt, now) {
    var days = daysSince(publishedAt, now);
    var state = freshnessState(days);
    var result = { state: state, days: days, relative: relativeDayLabel(days) };

    if (state === 'fresh') {
      result.badge = 'green';
      result.badgeText = '更新';
      result.description = days === 0 ? '今天更新' : days === 1 ? '昨天更新' : days + ' 天前更新';
      return result;
    }

    if (state === 'stale') {
      result.badge = null;
      result.badgeText = '';
      result.description = '超过一年未更新';
      return result;
    }

    result.badge = null;
    result.badgeText = '';
    result.description = days + ' 天前更新';
    return result;
  }

  function formatDate(publishedAt) {
    return shanghaiDateKey(publishedAt);
  }

  function formatSnapshotDate(dateKey) {
    var value = String(dateKey || '');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return '';
    return value.replace(/-/g, '.');
  }

  // 把 meta.updatedAt（ISO 时间或纯日期）格式化为北京时间 YYYY-MM-DD HH:mm:ss，精确到秒。
  function formatSnapshotDateTime(value) {
    var raw = String(value || '').trim();
    if (!raw) return '';
    if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
      return Number.isNaN(Date.parse(raw + 'T00:00:00Z')) ? '' : raw + ' 00:00:00';
    }
    var time = Date.parse(raw);
    if (Number.isNaN(time)) return '';
    var iso = new Date(time + SHANGHAI_OFFSET_MS).toISOString();
    return iso.slice(0, 10) + ' ' + iso.slice(11, 19);
  }

  // 把 meta.updatedAt 格式化为 UTC 时间 YYYY-MM-DD HH:mm:ss，精确到秒。
  function formatSnapshotUtc(value) {
    var raw = String(value || '').trim();
    if (!raw) return '';
    if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
      return Number.isNaN(Date.parse(raw + 'T00:00:00Z')) ? '' : raw + ' 00:00:00';
    }
    var time = Date.parse(raw);
    if (Number.isNaN(time)) return '';
    var iso = new Date(time).toISOString();
    return iso.slice(0, 10) + ' ' + iso.slice(11, 19);
  }

  // 页面顶部更新时间展示格式：YYYY-MM-DD HH:mm （UTC+08） 星期X（按北京时间换算）。
  function formatUpdatedAt(value) {
    var raw = String(value || '').trim();
    if (!raw) return '';
    var time;
    if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
      time = Date.parse(raw + 'T00:00:00+08:00');
    } else {
      time = Date.parse(raw);
    }
    if (Number.isNaN(time)) return '';
    var iso = new Date(time + SHANGHAI_OFFSET_MS).toISOString();
    var dateKey = iso.slice(0, 10);
    var hm = iso.slice(11, 16);
    var weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
    var weekday = weekdays[new Date(dateKey + 'T00:00:00Z').getUTCDay()];
    return dateKey + ' ' + hm + ' （UTC+08） ' + weekday;
  }

  // GitHub 风格星标缩写：999 → 999，18587 → 18.6k，190194 → 190k，1250000 → 1.3m。
  function formatStars(stars) {
    var n = Number(stars);
    if (!Number.isFinite(n) || n <= 0) return '0';
    if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, '') + 'm';
    if (n >= 100000) return Math.round(n / 1000) + 'k';
    if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
    return String(Math.round(n));
  }

  /* ---------- 更新条目与项目合并 ---------- */

  function normalizeRelease(value) {
    if (!value || typeof value !== 'object') return null;
    var publishedAt = String(value.publishedAt || '');
    if (!publishedAt || Number.isNaN(Date.parse(publishedAt))) return null;
    var version = String(value.version || value.tag || '').trim();
    if (!version) return null;

    var highlights = [];
    if (Array.isArray(value.highlights)) {
      value.highlights.forEach(function (item) {
        if (item === null || item === undefined) return;
        var text = String(item).trim();
        if (text) highlights.push(text);
      });
    }

    return {
      kind: value.kind === 'commit' ? 'commit' : 'release',
      version: version,
      tag: String(value.tag || version),
      publishedAt: publishedAt,
      url: String(value.url || ''),
      title: String(value.title || ''),
      summary: String(value.summary || ''),
      highlights: highlights,
      author: String(value.author || ''),
      prerelease: !!value.prerelease
    };
  }

  function rawReleases(project) {
    if (!project) return [];
    if (Array.isArray(project.releases)) return project.releases;
    // 兼容旧的单条 release 字段（仅用于测试与过渡）。
    if (project.release) return [project.release];
    return [];
  }

  function comparePublishedDesc(a, b) {
    return Date.parse(b.publishedAt) - Date.parse(a.publishedAt);
  }

  function normalizedReleases(project) {
    var list = [];
    rawReleases(project).forEach(function (item) {
      var normalized = normalizeRelease(item);
      if (normalized) list.push(normalized);
    });
    list.sort(comparePublishedDesc);
    return list;
  }

  function normalizeDisplayLimit(value) {
    var n = Number(value);
    return DISPLAY_LIMITS.indexOf(n) !== -1 ? n : DEFAULT_DISPLAY_LIMIT;
  }

  function clampLimit(limit) {
    if (limit === undefined || limit === null) return RELEASE_LIMIT;
    var n = Number(limit);
    if (!Number.isFinite(n)) return RELEASE_LIMIT;
    n = Math.floor(n);
    if (n < 1) return 1;
    return Math.min(n, RELEASE_LIMIT);
  }

  // 按发布时间倒序取前 limit 条；若选中的条目全是预发布版、但完整列表中存在正式版，
  // 则用最新的一条正式版替换所选列表里最早的一条，再按时间重新排序。
  // 这样“正式版更新 > 预发布”时正常显示正式版；“预发布领先于正式版”时始终保留一条正式版。
  function selectReleases(sorted, limit) {
    var top = sorted.slice(0, limit);
    if (top.length === 0 || top.length === sorted.length) return top;

    var hasStable = false;
    for (var i = 0; i < top.length; i += 1) {
      if (!top[i].prerelease) {
        hasStable = true;
        break;
      }
    }
    if (hasStable) return top;

    var stable = null;
    for (var j = 0; j < sorted.length; j += 1) {
      if (!sorted[j].prerelease) {
        stable = sorted[j];
        break;
      }
    }
    if (!stable) return top;

    top[top.length - 1] = stable;
    top.sort(comparePublishedDesc);
    return top;
  }

  function getReleases(project, limit) {
    return selectReleases(normalizedReleases(project), clampLimit(limit));
  }

  function getLatestRelease(project) {
    var list = getReleases(project);
    return list.length ? list[0] : null;
  }

  function getProjectFreshness(project, now) {
    var latest = getLatestRelease(project);
    if (!latest) {
      return {
        state: 'neutral',
        days: null,
        relative: '暂无更新',
        badge: null,
        badgeText: '',
        description: '暂无更新'
      };
    }
    return getFreshness(latest.publishedAt, now);
  }

  function mergeProjects(config, updates) {
    var sourceProjects = config && Array.isArray(config.projects) ? config.projects : [];
    var items = updates && updates.items && typeof updates.items === 'object' ? updates.items : {};

    return sourceProjects.map(function (entry) {
      var repo = String(entry && entry.repo || '').trim();
      var item = items[repo] || null;
      var releases = getReleases(item || {});
      var fallbackName = repo.split('/').filter(Boolean).pop() || repo || '未知项目';
      var tags = entry && Array.isArray(entry.tags)
        ? entry.tags.map(function (tag) { return String(tag).trim(); }).filter(Boolean)
        : [];
      var stars = item && item.stars !== null && item.stars !== undefined ? Number(item.stars) : 0;

      return {
        repo: repo,
        tags: tags,
        name: item && item.name ? String(item.name) : fallbackName,
        description: item && item.description ? String(item.description) : '',
        language: item && item.language ? String(item.language) : '',
        stars: Number.isFinite(stars) ? stars : 0,
        releases: releases,
        hasGithubData: !!item
      };
    });
  }

  /* ---------- 搜索 / 筛选 / 排序 ---------- */

  function normalizeText(value) {
    var text = value === null || value === undefined ? '' : String(value);
    if (typeof text.normalize === 'function') text = text.normalize('NFKC');
    return text.toLowerCase().replace(/\s+/g, ' ').trim();
  }

  function tokenizeQuery(query) {
    return normalizeText(query)
      .split(' ')
      .map(function (token) { return token.replace(/^#+/, ''); })
      .filter(Boolean);
  }

  function getSearchText(project) {
    var p = project || {};
    var parts = [
      p.name,
      p.repo,
      p.description,
      p.language,
      Array.isArray(p.tags) ? p.tags.join(' ') : ''
    ];

    getReleases(p).forEach(function (release) {
      parts.push(
        release.version,
        release.tag,
        release.title,
        release.summary,
        release.highlights.join(' ')
      );
    });

    return normalizeText(parts.filter(Boolean).join(' '));
  }

  function matchesQuery(project, tokens) {
    if (!tokens || tokens.length === 0) return true;
    var haystack = getSearchText(project);
    return tokens.every(function (token) {
      return haystack.indexOf(token) !== -1;
    });
  }

  function hasTag(project, tag) {
    return Array.isArray(project && project.tags) && project.tags.indexOf(tag) !== -1;
  }

  function publishedAtMs(project) {
    var latest = getLatestRelease(project);
    if (!latest) return 0;
    var time = Date.parse(latest.publishedAt);
    return Number.isNaN(time) ? 0 : time;
  }

  function filterProjects(projects, options) {
    var opts = options || {};
    var tag = opts.tag || 'all';
    var tokens = Array.isArray(opts.tokens) ? opts.tokens : tokenizeQuery(opts.query || '');
    var sort = SORT_OPTIONS.indexOf(opts.sort) !== -1 ? opts.sort : 'recent';

    var list = (Array.isArray(projects) ? projects : []).filter(function (project) {
      if (tag !== 'all' && !hasTag(project, tag)) return false;
      return matchesQuery(project, tokens);
    });

    list.sort(function (a, b) {
      // 仓库删除、改名或读取不到（无 GitHub 数据）的项目始终排在最前，不随排序方式变化。
      var aUnavailable = !!(a && a.hasGithubData === false);
      var bUnavailable = !!(b && b.hasGithubData === false);
      if (aUnavailable !== bUnavailable) return aUnavailable ? -1 : 1;
      if (sort === 'stars') {
        var starDiff = (Number(b.stars) || 0) - (Number(a.stars) || 0);
        if (starDiff !== 0) return starDiff;
      } else if (sort === 'name') {
        var nameDiff = String(a.name || '').localeCompare(String(b.name || ''), 'zh-Hans-CN', { sensitivity: 'base' });
        if (nameDiff !== 0) return nameDiff;
      } else {
        var timeDiff = publishedAtMs(b) - publishedAtMs(a);
        if (timeDiff !== 0) return timeDiff;
        var tieStars = (Number(b.stars) || 0) - (Number(a.stars) || 0);
        if (tieStars !== 0) return tieStars;
      }
      return String(a.repo || '').localeCompare(String(b.repo || ''));
    });

    return list;
  }

  function computeStats(projects, now) {
    var stats = { total: 0, fresh: 0, neutral: 0, stale: 0 };
    (Array.isArray(projects) ? projects : []).forEach(function (project) {
      stats.total += 1;
      stats[getProjectFreshness(project, now).state] += 1;
    });
    return stats;
  }

  /* ---------- 安全与格式化工具 ---------- */

  function escapeHtml(value) {
    return String(value === null || value === undefined ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(value) {
    var raw = String(value || '').trim();
    if (!/^https?:\/\//i.test(raw)) return '#';
    try {
      var parsed = new URL(raw);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return '#';
      return parsed.href;
    } catch (error) {
      return '#';
    }
  }

  function slugifyRepo(repo) {
    var slug = String(repo || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    return slug || 'project';
  }

  return {
    FRESH_DAYS: FRESH_DAYS,
    STALE_AFTER_DAYS: STALE_AFTER_DAYS,
    RELEASE_LIMIT: RELEASE_LIMIT,
    DEFAULT_DISPLAY_LIMIT: DEFAULT_DISPLAY_LIMIT,
    DISPLAY_LIMITS: DISPLAY_LIMITS,
    SORT_OPTIONS: SORT_OPTIONS,
    shanghaiDateKey: shanghaiDateKey,
    daysSince: daysSince,
    freshnessState: freshnessState,
    getFreshness: getFreshness,
    formatDate: formatDate,
    formatSnapshotDate: formatSnapshotDate,
    formatSnapshotDateTime: formatSnapshotDateTime,
    formatSnapshotUtc: formatSnapshotUtc,
    formatUpdatedAt: formatUpdatedAt,
    formatStars: formatStars,
    normalizeRelease: normalizeRelease,
    normalizeDisplayLimit: normalizeDisplayLimit,
    getReleases: getReleases,
    getLatestRelease: getLatestRelease,
    getProjectFreshness: getProjectFreshness,
    mergeProjects: mergeProjects,
    normalizeText: normalizeText,
    tokenizeQuery: tokenizeQuery,
    getSearchText: getSearchText,
    matchesQuery: matchesQuery,
    filterProjects: filterProjects,
    computeStats: computeStats,
    escapeHtml: escapeHtml,
    safeUrl: safeUrl,
    slugifyRepo: slugifyRepo
  };
});
