/*
 * GitHub 项目更新动态 · 页面交互
 * ------------------------------------------------------------
 * 读取手动清单（data/projects.js）与 GitHub 自动数据（data/updates.js），
 * 负责标签筛选、搜索、排序、卡片渲染与 URL 状态同步。
 * 业务规则（合并、截断、徽章判定、搜索匹配、标签筛选、排序）全部来自 assets/js/core.js。
 */
(function () {
  'use strict';

  var core = window.RepoPulseCore;
  var config = window.REPO_PULSE_PROJECTS;
  var updates = window.REPO_PULSE_UPDATES || {};

  function fatal(message) {
    var grid = document.getElementById('project-grid');
    if (!grid) return;
    grid.innerHTML = '';
    grid.removeAttribute('aria-busy');
    var p = document.createElement('p');
    p.className = 'load-error';
    p.textContent = message;
    grid.appendChild(p);
    var summary = document.getElementById('results-summary');
    if (summary) summary.textContent = '数据未能加载';
  }

  if (!core || !config || !Array.isArray(config.projects)) {
    fatal('数据加载失败：请确认 data/projects.js、data/updates.js 与 assets/js/core.js 已正确加载。');
    return;
  }

  var meta = updates && updates.meta ? updates.meta : {};
  var projects = core.mergeProjects(config, updates || {});
  var allTags = {};
  projects.forEach(function (project) {
    (project.tags || []).forEach(function (tag) {
      allTags[tag] = true;
    });
  });

  var NOW = new Date();
  var SORT_VALUES = ['recent', 'stars', 'name'];
  var SORT_LABELS = { recent: '最近更新', stars: '星标最多', name: '名称 A–Z' };
  var DEFAULT_DISPLAY_LIMIT = core.DEFAULT_DISPLAY_LIMIT || 2;
  var state = { tag: 'all', query: '', sort: 'recent', limit: DEFAULT_DISPLAY_LIMIT };

  var els = {
    searchInput: document.getElementById('search-input'),
    searchClear: document.getElementById('search-clear'),
    sortRoot: document.getElementById('sort'),
    sortTrigger: document.getElementById('sort-trigger'),
    sortValue: document.getElementById('sort-value'),
    sortMenu: document.getElementById('sort-menu'),
    limitRoot: document.getElementById('limit'),
    limitDown: document.getElementById('limit-down'),
    limitUp: document.getElementById('limit-up'),
    limitValue: document.getElementById('limit-value'),
    tagChips: document.getElementById('tag-chips'),
    toolbar: document.getElementById('toolbar'),
    resultsSummary: document.getElementById('results-summary'),
    resetFilters: document.getElementById('reset-filters'),
    grid: document.getElementById('project-grid'),
    emptyState: document.getElementById('empty-state'),
    emptyText: document.getElementById('empty-text'),
    emptyReset: document.getElementById('empty-reset'),
    emptyBrowse: document.getElementById('empty-browse'),
    updatedAt: document.getElementById('updated-at')
  };

  if (!els.searchInput || !els.sortTrigger || !els.sortMenu || !els.limitRoot || !els.limitDown || !els.limitUp || !els.tagChips || !els.grid || !els.resultsSummary) {
    fatal('页面结构不完整：找不到必要的交互区域。');
    return;
  }

  function esc(value) {
    return core.escapeHtml(value);
  }

  function formatInline(text) {
    return esc(text).replace(/`([^`]+)`/g, '<code>$1</code>');
  }

  function reducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function projectId(project) {
    return 'project-' + core.slugifyRepo(project.repo);
  }

  function formatFullStars(stars) {
    return (Number(stars) || 0).toLocaleString('en-US') + ' 个星标';
  }

  function scrollToElement(element, block) {
    if (!element || typeof element.scrollIntoView !== 'function') return;
    element.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: block || 'start' });
  }

  function focusWithoutScroll(element) {
    if (!element) return;
    try {
      element.focus({ preventScroll: true });
    } catch (error) {
      element.focus();
    }
  }

  function totalReleaseCount() {
    return projects.reduce(function (total, project) {
      return total + core.getReleases(project, state.limit).length;
    }, 0);
  }

  /* ---------- 标签筛选按钮（与卡片上的 #标签 同步） ---------- */

  function chipHtml(tag, count, isAll) {
    var label = isAll
      ? '<span class="chip__label">全部</span>'
      : '<span class="chip__hash" aria-hidden="true">#</span><span class="chip__label">' + esc(tag) + '</span>';
    return '<button class="chip" type="button" data-tag="' + esc(isAll ? 'all' : tag) + '" aria-pressed="false">' + label + '<span class="chip__count">' + count + '</span></button>';
  }

  function renderChips() {
    var counts = {};
    var order = [];
    projects.forEach(function (project) {
      var seen = {};
      (project.tags || []).forEach(function (tag) {
        if (seen[tag]) return;
        seen[tag] = true;
        if (counts[tag] === undefined) {
          counts[tag] = 0;
          order.push(tag);
        }
        counts[tag] += 1;
      });
    });
    // 多个项目共用的标签排在前面，数量相同则保持首次出现的顺序。
    order.sort(function (a, b) {
      return counts[b] - counts[a];
    });

    var html = [chipHtml('all', projects.length, true)];
    order.forEach(function (tag) {
      html.push(chipHtml(tag, counts[tag], false));
    });
    els.tagChips.innerHTML = html.join('');
    syncChipState();
  }

  function syncChipState() {
    var chips = els.tagChips.querySelectorAll('button.chip');
    Array.prototype.forEach.call(chips, function (chip) {
      var active = chip.getAttribute('data-tag') === state.tag;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  /* ---------- 卡片 ---------- */

  // 只展示 GitHub 原始 Release 标题；标题为空或与版本号/ tag 相同时不渲染标题行（版本胶囊已经显示版本）。
  function updateTitle(release) {
    var title = String(release.title || '').trim();
    if (!title) return '';
    if (title === release.version || title === release.tag) return '';
    return title;
  }

  function updateHtml(project, release, index, freshness) {
    var dateHtml = '<time class="update__date" datetime="' + esc(release.publishedAt) + '">' + esc(core.formatDate(release.publishedAt)) + '</time>';
    var title = updateTitle(release);
    var summary = release.summary
      ? '<p class="update__desc">' + formatInline(release.summary) + '</p>'
      : '';
    var prerelease = release.prerelease
      ? '<span class="update__prerelease">预发布</span>'
      : '';
    // 徽章只保留绿色「更新」，并与版本胶囊合并：最新一条更新距今 30 天内时，版本胶囊本身就是绿色徽章。
    var fresh = index === 0 && freshness && freshness.badge === 'green';
    var stampTitle = fresh
      ? ' title="发布于 ' + esc(core.formatDate(release.publishedAt)) + '，距今 ' + freshness.days + ' 天"'
      : ' title="' + esc(release.version) + '"';
    var stamp = '<span class="version-stamp' + (fresh ? ' version-stamp--fresh' : '') + '"' + stampTitle + '><span class="version-stamp__text">' + esc(release.version) + '</span></span>';
    var author = release.author
      ? '<span class="update__author">' + esc(release.author) + '</span>'
      : '<span class="update__author"></span>';
    var releaseUrl = core.safeUrl(release.url);
    var linkHtml = releaseUrl !== '#'
      ? '<a class="update__link" href="' + esc(releaseUrl) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc('查看 ' + project.name + ' ' + release.version + ' 的发布详情（在新窗口打开）') + '">查看详情<svg class="icon" aria-hidden="true"><use href="#i-arrow-right"></use></svg></a>'
      : '';

    return [
      '<article class="update" data-kind="' + esc(release.kind) + '">',
      '  <div class="update__top">',
      '    <div class="update__status">',
      '      ' + stamp,
      prerelease ? '      ' + prerelease : '',
      '    </div>',
      '    ' + dateHtml,
      '  </div>',
      title ? '  <h4 class="update__title" title="' + esc(title) + '">' + formatInline(title) + '</h4>' : '',
      summary ? '  ' + summary : '',
      '  <div class="update__foot">',
      '    ' + author,
      linkHtml ? '    ' + linkHtml : '',
      '  </div>',
      '</article>'
    ].filter(Boolean).join('\n');
  }

  function cardHtml(project) {
    var releases = core.getReleases(project, state.limit);
    var freshness = core.getProjectFreshness(project, NOW);
    var unavailable = !project.hasGithubData;
    var id = projectId(project);
    var repoUrl = core.safeUrl('https://github.com/' + project.repo);

    var sourceLabel = releases.length && releases[0].kind === 'commit' ? 'Commits' : 'Releases';
    var sourcePill = releases.length ? '<span class="source-pill">' + esc(sourceLabel) + '</span>' : '';

    var tags = Array.isArray(project.tags) ? project.tags : [];
    var tagsHtml = tags.length
      ? '<ul class="card__tags" aria-label="' + esc(project.name) + ' 的标签">' + tags.map(function (tag) {
        return '<li><button class="tag" type="button" data-tag="' + esc(tag) + '" aria-label="' + esc('筛选标签 #' + tag) + '">#' + esc(tag) + '</button></li>';
      }).join('') + '</ul>'
      : '';

    var languageHtml = project.language
      ? '<span class="lang" data-language="' + esc(project.language) + '"><i class="lang__dot" aria-hidden="true"></i>' + esc(project.language) + '</span>'
      : '';
    var metaExtra = (languageHtml ? '<span class="meta-sep" aria-hidden="true">·</span>' + languageHtml : '');
    var updatesHtml = releases.length
      ? releases.map(function (release, index) {
        return updateHtml(project, release, index, freshness);
      }).join('\n')
      : '<p class="updates__empty">暂时无法获取这个仓库的更新数据。仓库可能已被删除、改名，或还没有完成第一次同步。</p>';

    return [
      '<article class="card' + (unavailable ? ' card--unavailable' : '') + '" id="' + esc(id) + '" data-freshness="' + esc(freshness.state) + '" data-repo="' + esc(project.repo) + '" data-unavailable="' + (unavailable ? 'true' : 'false') + '" tabindex="-1" aria-labelledby="' + esc(id) + '-title">',
      '  <header class="card__identity">',
      '    <div class="card__title-row">',
      '      <div class="card__title-main">',
      '        <h3 class="card__name" id="' + esc(id) + '-title"><a href="' + esc(repoUrl) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(project.name) + ' GitHub 仓库（在新窗口打开）">' + esc(project.name) + '</a></h3>',
      sourcePill ? '        ' + sourcePill : '',
      '      </div>',
      '      <span class="card__stars" role="img" aria-label="' + esc(formatFullStars(project.stars)) + '" title="' + esc(formatFullStars(project.stars)) + '"><svg class="icon" aria-hidden="true"><use href="#i-star"></use></svg>' + esc(core.formatStars(project.stars)) + '</span>',
      '    </div>',
      '    <p class="card__meta">',
      '      <span class="card__repo">' + esc(project.repo) + '</span>',
      metaExtra ? '      ' + metaExtra : '',
      '    </p>',
      '  </header>',
      '  <section class="card__updates" aria-label="' + esc(project.name) + ' 最近 ' + releases.length + ' 条更新">',
      updatesHtml.split('\n').map(function (line) { return '    ' + line; }).join('\n'),
      '  </section>',
      tagsHtml ? '  ' + tagsHtml : '',
      '  <footer class="card__foot">',
      '    <a class="card__link" href="' + esc(repoUrl) + '" target="_blank" rel="noopener noreferrer" aria-label="打开 ' + esc(project.name) + ' 的 GitHub 仓库（在新窗口打开）">GitHub 仓库<svg class="icon" aria-hidden="true"><use href="#i-arrow-up-right"></use></svg></a>',
      '  </footer>',
      '</article>'
    ].filter(Boolean).join('\n');
  }

  /* ---------- 结果栏 / 空状态 ---------- */

  function activeFilterBits() {
    var bits = [];
    var query = state.query.trim();
    if (query) bits.push('关键词「' + query + '」');
    if (state.tag !== 'all') bits.push('标签「#' + state.tag + '」');
    return bits;
  }

  function updateResultsSummary(shown, shownUpdates) {
    var sortLabel = SORT_LABELS[state.sort] || SORT_LABELS.recent;
    var bits = activeFilterBits();
    if (bits.length === 0) {
      els.resultsSummary.textContent = '共 ' + projects.length + ' 个项目 · ' + totalReleaseCount() + ' 条更新，排序：' + sortLabel + '。';
      return;
    }
    els.resultsSummary.textContent = '显示 ' + shown + ' / ' + projects.length + ' 个项目 · ' + shownUpdates + ' 条更新：' + bits.join('，') + '，排序：' + sortLabel + '。';
  }

  function updateEmptyText() {
    if (!els.emptyText) return;
    var bits = activeFilterBits();
    if (bits.length === 0) {
      els.emptyText.textContent = '当前没有可显示的项目。';
    } else if (bits.length === 2) {
      els.emptyText.textContent = '没有同时匹配' + bits[0] + '和' + bits[1] + '的项目。换个更短的关键词，或清空筛选再试试。';
    } else {
      els.emptyText.textContent = '没有匹配' + bits[0] + '的项目。换个更短的关键词，或清空筛选再试试。';
    }
  }

  function renderCards() {
    var filtered = core.filterProjects(projects, {
      tag: state.tag,
      query: state.query,
      sort: state.sort
    });

    els.grid.setAttribute('data-limit', String(state.limit));
    els.grid.innerHTML = filtered.map(function (project) {
      return cardHtml(project);
    }).join('\n');
    els.grid.setAttribute('aria-busy', 'false');

    var hasResults = filtered.length > 0;
    var shownUpdates = filtered.reduce(function (total, project) {
      return total + core.getReleases(project, state.limit).length;
    }, 0);
    els.grid.hidden = !hasResults;
    if (els.emptyState) els.emptyState.hidden = hasResults;
    if (!hasResults) updateEmptyText();

    updateResultsSummary(filtered.length, shownUpdates);

    if (els.resetFilters) {
      els.resetFilters.hidden = !(state.tag !== 'all' || state.query !== '' || state.sort !== 'recent' || state.limit !== DEFAULT_DISPLAY_LIMIT);
    }
    if (els.searchClear) els.searchClear.hidden = state.query === '';
    syncChipState();
  }

  /* ---------- URL 状态 ---------- */

  function readStateFromURL() {
    var params = new URLSearchParams(window.location.search);
    var tag = params.get('tag') || 'all';
    var sort = params.get('sort') || 'recent';
    state.tag = tag === 'all' || allTags[tag] ? tag : 'all';
    state.query = (params.get('q') || '').slice(0, 120);
    state.sort = SORT_VALUES.indexOf(sort) !== -1 ? sort : 'recent';
    state.limit = core.normalizeDisplayLimit(params.get('limit'));
  }

  function syncControls() {
    if (els.searchInput.value !== state.query) els.searchInput.value = state.query;
    if (els.sortValue) els.sortValue.textContent = SORT_LABELS[state.sort] || SORT_LABELS.recent;
    var options = els.sortMenu.querySelectorAll('[role="option"]');
    Array.prototype.forEach.call(options, function (option) {
      var selected = option.getAttribute('data-value') === state.sort;
      option.setAttribute('aria-selected', selected ? 'true' : 'false');
      option.classList.toggle('is-selected', selected);
    });
    var limits = core.DISPLAY_LIMITS || [2, 3, 4, 5];
    var limitIndex = limits.indexOf(state.limit);
    if (els.limitValue) els.limitValue.textContent = state.limit + ' 条';
    if (els.limitDown) els.limitDown.disabled = limitIndex <= 0;
    if (els.limitUp) els.limitUp.disabled = limitIndex === -1 || limitIndex >= limits.length - 1;
    syncChipState();
  }

  function syncURL() {
    if (!/^https?:$/.test(window.location.protocol)) return;
    var params = new URLSearchParams();
    if (state.tag !== 'all') params.set('tag', state.tag);
    if (state.query.trim() !== '') params.set('q', state.query.trim());
    if (state.sort !== 'recent') params.set('sort', state.sort);
    if (state.limit !== DEFAULT_DISPLAY_LIMIT) params.set('limit', String(state.limit));
    var queryString = params.toString();
    var next = window.location.pathname + (queryString ? '?' + queryString : '') + window.location.hash;
    try {
      window.history.replaceState(null, '', next);
    } catch (error) {
      /* 某些 file:// 环境会拒绝修改历史记录，忽略即可。 */
    }
  }

  function applyAndRender() {
    syncControls();
    syncURL();
    renderCards();
  }

  function resetAll(options) {
    var opts = options || {};
    state.tag = 'all';
    state.query = '';
    state.sort = 'recent';
    state.limit = DEFAULT_DISPLAY_LIMIT;
    applyAndRender();
    if (opts.scroll) scrollToElement(els.toolbar, 'start');
  }

  /* ---------- 排序下拉菜单 ---------- */

  function sortOptions() {
    return Array.prototype.slice.call(els.sortMenu.querySelectorAll('[role="option"]'));
  }

  function sortOptionByValue(value) {
    var options = sortOptions();
    for (var i = 0; i < options.length; i += 1) {
      if (options[i].getAttribute('data-value') === value) return options[i];
    }
    return null;
  }

  function isSortOpen() {
    return !els.sortMenu.hidden;
  }

  function closeSortMenu(restoreFocus) {
    if (!isSortOpen()) return;
    els.sortMenu.hidden = true;
    els.sortTrigger.setAttribute('aria-expanded', 'false');
    if (restoreFocus) els.sortTrigger.focus();
  }

  function openSortMenu(focusValue) {
    els.sortMenu.hidden = false;
    els.sortTrigger.setAttribute('aria-expanded', 'true');
    var target = sortOptionByValue(focusValue || state.sort) || sortOptions()[0];
    if (target) target.focus();
  }

  function selectSort(value) {
    state.sort = SORT_VALUES.indexOf(value) !== -1 ? value : 'recent';
    closeSortMenu(true);
    applyAndRender();
  }

  /* ---------- 显示条数上下步进按钮 ---------- */

  function stepLimit(delta) {
    var limits = core.DISPLAY_LIMITS || [2, 3, 4, 5];
    var index = limits.indexOf(state.limit);
    if (index === -1) index = 0;
    var nextIndex = Math.min(limits.length - 1, Math.max(0, index + delta));
    var next = core.normalizeDisplayLimit(limits[nextIndex]);
    if (next === state.limit) return;
    state.limit = next;
    applyAndRender();
  }

  /* ---------- 事件绑定 ---------- */

  function bindEvents() {
    els.searchInput.addEventListener('input', function () {
      state.query = els.searchInput.value;
      applyAndRender();
    });

    if (els.searchClear) {
      els.searchClear.addEventListener('click', function () {
        state.query = '';
        applyAndRender();
        els.searchInput.focus();
      });
    }

    els.sortTrigger.addEventListener('click', function (event) {
      event.stopPropagation();
      if (isSortOpen()) closeSortMenu(false);
      else openSortMenu(state.sort);
    });

    els.sortTrigger.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        openSortMenu(state.sort);
      }
    });

    els.sortMenu.addEventListener('click', function (event) {
      var option = event.target && event.target.closest ? event.target.closest('[role="option"]') : null;
      if (!option) return;
      selectSort(option.getAttribute('data-value') || 'recent');
    });

    els.sortMenu.addEventListener('keydown', function (event) {
      var options = sortOptions();
      var current = options.indexOf(document.activeElement);
      var next = null;
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        next = options[(current + 1) % options.length];
        if (next) next.focus();
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        next = options[(current - 1 + options.length) % options.length];
        if (next) next.focus();
      } else if (event.key === 'Home') {
        event.preventDefault();
        if (options[0]) options[0].focus();
      } else if (event.key === 'End') {
        event.preventDefault();
        if (options[options.length - 1]) options[options.length - 1].focus();
      } else if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        if (current !== -1) selectSort(options[current].getAttribute('data-value') || 'recent');
      } else if (event.key === 'Escape') {
        event.preventDefault();
        closeSortMenu(true);
      } else if (event.key === 'Tab') {
        closeSortMenu(false);
      }
    });

    els.limitDown.addEventListener('click', function () {
      stepLimit(-1);
    });

    els.limitUp.addEventListener('click', function () {
      stepLimit(1);
    });

    document.addEventListener('click', function (event) {
      if (isSortOpen() && !(els.sortRoot && els.sortRoot.contains(event.target))) closeSortMenu(false);
    });

    els.tagChips.addEventListener('click', function (event) {
      var button = event.target && event.target.closest ? event.target.closest('button.chip') : null;
      if (!button) return;
      var tag = button.getAttribute('data-tag') || 'all';
      state.tag = tag === 'all' || allTags[tag] ? tag : 'all';
      applyAndRender();
    });

    els.grid.addEventListener('click', function (event) {
      var button = event.target && event.target.closest ? event.target.closest('button.tag') : null;
      if (!button) return;
      var tag = button.getAttribute('data-tag') || '';
      if (!tag) return;
      state.tag = allTags[tag] ? tag : 'all';
      state.query = '';
      applyAndRender();
      scrollToElement(els.toolbar, 'start');
      focusWithoutScroll(els.resultsSummary);
    });

    if (els.resetFilters) {
      els.resetFilters.addEventListener('click', function () {
        resetAll();
      });
    }

    if (els.emptyReset) {
      els.emptyReset.addEventListener('click', function () {
        resetAll({ scroll: true });
      });
    }

    if (els.emptyBrowse) {
      els.emptyBrowse.addEventListener('click', function () {
        resetAll({ scroll: true });
      });
    }

    document.addEventListener('keydown', function (event) {
      var target = event.target;
      var editable = !!(target && (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable
      ));

      if ((event.key === 'k' || event.key === 'K') && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        closeSortMenu(false);
        els.searchInput.focus();
        els.searchInput.select();
        return;
      }

      if (event.key === '/' && !editable && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        closeSortMenu(false);
        els.searchInput.focus();
        els.searchInput.select();
        return;
      }

      if (event.key === 'Escape' && target === els.searchInput) {
        if (els.searchInput.value !== '') {
          event.preventDefault();
          state.query = '';
          applyAndRender();
        } else {
          els.searchInput.blur();
        }
      }
    });

    window.addEventListener('popstate', function () {
      readStateFromURL();
      applyAndRender();
    });
  }

  /* ---------- 初始化 ---------- */

  function init() {
    if (meta.updatedAt) {
      var rawUpdated = String(meta.updatedAt);
      if (els.updatedAt) {
        els.updatedAt.textContent = core.formatUpdatedAt(rawUpdated) || rawUpdated;
        els.updatedAt.setAttribute('datetime', rawUpdated);
      }
    }

    els.resultsSummary.setAttribute('tabindex', '-1');

    readStateFromURL();
    renderChips();
    syncControls();
    renderCards();
    bindEvents();
  }

  init();
})();
