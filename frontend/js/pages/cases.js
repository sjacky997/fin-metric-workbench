(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};
  var state = FM.state;
  var items = [];
  var lastSource = 'api';
  var openCaseId = null;
  var lastTrigger = null;
  var requestId = 0;

  var CASE_DUPLICATES = [
    '案例', 'case', 'cases',
    '杜邦分析', '杜邦', 'dupont', 'dupont analysis',
    '行業對標', '對標', 'industry benchmark', 'benchmark', 'benchmarking',
    '基礎計算', '基礎', 'basic calculation', 'basic'
  ];

  function isPage() {
    return global.document.body && global.document.body.getAttribute('data-page') === 'cases';
  }

  function t(zh, en) {
    return state.t(zh, en);
  }

  function byId(id) {
    return global.document.getElementById(id);
  }

  function esc(value) {
    return FM.utils.format.escapeHtml(value);
  }

  function updateTitle() {
    global.document.title = t(FM.config.navigation.site.title_zh, FM.config.navigation.site.title_en) + ' · ' +
      t(FM.config.navigation.pageTitles.cases.zh, FM.config.navigation.pageTitles.cases.en);
  }

  function updateUrl() {
    var current = state.get();
    state.replaceQuery({ type: current.caseType !== 'all' ? current.caseType : null });
  }

  function caseTitle(item) {
    return state.get().lang === 'en' ? (item.title_en || item.title_zh) : (item.title_zh || item.title_en);
  }

  function caseSummary(item) {
    return state.get().lang === 'en' ? (item.summary_en || item.summary_zh) : (item.summary_zh || item.summary_en);
  }

  function caseBody(item) {
    return state.get().lang === 'en' ? (item.body_en || item.body_zh) : (item.body_zh || item.body_en);
  }

  function tagsFor(item) {
    var language = state.get().lang;
    var source = language === 'en' ? (item.tags_en || item.tags || []) : (item.tags || []);
    var seen = {};
    var words = CASE_DUPLICATES.slice();
    return source.filter(function (tag) {
      var lower = String(tag).toLowerCase();
      if (words.indexOf(lower) !== -1 || seen[lower]) {
        return false;
      }
      seen[lower] = true;
      return true;
    });
  }

  function badgeFor(item) {
    var language = state.get().lang;
    return {
      text: FM.config.navigation.caseTypeLabel(item.type, language),
      className: 'badge--case badge--' + (item.type || 'other')
    };
  }

  function renderCard(item) {
    var language = state.get().lang;
    var badge = badgeFor(item);
    var title = caseTitle(item);
    var summary = caseSummary(item);
    var tags = tagsFor(item);
    var tagHtml = tags.length
      ? '<div class="card-tags">' + tags.map(function (tag) {
        return '<span class="tag">' + esc(tag) + '</span>';
      }).join('') + '</div>'
      : '';
    return '' +
      '<article class="card case-card" data-case-id="' + esc(item.id) + '">' +
        '<div class="case-card__top">' +
          '<span class="badge ' + esc(badge.className) + '">' + esc(badge.text) + '</span>' +
        '</div>' +
        '<h3 class="card__title">' + esc(title) + '</h3>' +
        '<p class="case-card__summary">' + esc(summary) + '</p>' +
        tagHtml +
        '<div class="card__footer">' +
          '<button type="button" class="card-link case-card__open" data-case-open="' + esc(item.id) + '">' +
            esc(language === 'en' ? 'Read case →' : '查看案例 →') +
          '</button>' +
        '</div>' +
      '</article>';
  }

  function renderCards() {
    var node = byId('cases-grid');
    if (!node) {
      return;
    }
    if (!items.length) {
      node.innerHTML = '<div class="empty-state">' +
        '<p class="empty-state__title">' + esc(t('找不到案例', 'No cases found')) + '</p>' +
        '<p class="empty-state__text">' + esc(t('可切換案例類型查看其他內容。', 'Try another case type.')) + '</p>' +
        '</div>';
      return;
    }
    node.innerHTML = '<div class="card-grid">' + items.map(renderCard).join('') + '</div>';
  }

  function renderTypePills() {
    var container = byId('case-type-pills');
    if (!container) {
      return;
    }
    var language = state.get().lang;
    var current = state.get().caseType;
    container.innerHTML = FM.config.navigation.caseTypes.map(function (type) {
      var selected = type.id === current;
      var label = language === 'en' ? type.label_en : type.label_zh;
      return '<button type="button" class="pill' + (selected ? ' is-active' : '') + '" data-case-type="' +
        esc(type.id) + '" aria-pressed="' + selected + '">' + esc(label) + '</button>';
    }).join('');
  }

  function updateSource() {
    var node = byId('cases-data-source');
    if (!node) {
      return;
    }
    if (lastSource === 'local') {
      node.hidden = false;
      node.textContent = t('後端未連線，目前顯示本地示例資料。', 'The API is unavailable; showing local example data.');
    } else {
      node.hidden = true;
      node.textContent = '';
    }
  }

  function updateCount() {
    var node = byId('cases-result-count');
    if (node) {
      node.textContent = t('共 ' + items.length + ' 個案例', items.length + (items.length === 1 ? ' case' : ' cases'));
    }
  }

  function setLoading() {
    var node = byId('cases-grid');
    var count = byId('cases-result-count');
    if (count) {
      count.textContent = t('載入中…', 'Loading…');
    }
    if (node) {
      node.innerHTML = '<div class="loading-block"><span class="spinner" aria-hidden="true"></span>' +
        esc(t('正在載入案例…', 'Loading cases…')) + '</div>';
    }
  }

  function load() {
    var currentRequest = ++requestId;
    var type = state.get().caseType;
    setLoading();
    FM.api.getCases(type).then(function (result) {
      if (currentRequest !== requestId) {
        return;
      }
      items = result.items || [];
      lastSource = result.source || 'api';
      renderCards();
      updateCount();
      updateSource();
    }, function () {
      if (currentRequest !== requestId) {
        return;
      }
      items = [];
      lastSource = 'local';
      renderCards();
      updateCount();
      updateSource();
    });
  }

  function inline(text) {
    return esc(text)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');
  }

  function tableCells(line) {
    var trimmed = String(line).trim();
    if (trimmed.charAt(0) === '|') {
      trimmed = trimmed.slice(1);
    }
    if (trimmed.charAt(trimmed.length - 1) === '|') {
      trimmed = trimmed.slice(0, -1);
    }
    return trimmed.split('|').map(function (cell) {
      return cell.trim();
    });
  }

  function isSeparator(line) {
    if (String(line).indexOf('|') === -1) {
      return false;
    }
    return tableCells(line).every(function (cell) {
      return /^:?-{3,}:?$/.test(cell);
    });
  }

  function renderMarkdown(markdown) {
    var lines = String(markdown || '').replace(/\r\n/g, '\n').split('\n');
    var html = [];
    var paragraph = [];
    var listType = '';
    var i = 0;

    function flushParagraph() {
      if (!paragraph.length) {
        return;
      }
      html.push('<p>' + inline(paragraph.join(' ')) + '</p>');
      paragraph = [];
    }

    function closeList() {
      if (!listType) {
        return;
      }
      html.push('</' + listType + '>');
      listType = '';
    }

    while (i < lines.length) {
      var line = lines[i];
      if (!line.trim()) {
        flushParagraph();
        closeList();
        i += 1;
        continue;
      }
      var heading = /^(#{1,6})\s+(.*)$/.exec(line);
      if (heading) {
        flushParagraph();
        closeList();
        var level = Math.min(6, Math.max(2, heading[1].length));
        html.push('<h' + level + '>' + inline(heading[2]) + '</h' + level + '>');
        i += 1;
        continue;
      }
      if (line.trim() === '---') {
        flushParagraph();
        closeList();
        i += 1;
        continue;
      }
      if (line.indexOf('|') !== -1 && i + 1 < lines.length && isSeparator(lines[i + 1])) {
        flushParagraph();
        closeList();
        var headers = tableCells(line);
        var rows = [];
        i += 2;
        while (i < lines.length && lines[i].indexOf('|') !== -1 && lines[i].trim()) {
          rows.push(tableCells(lines[i]));
          i += 1;
        }
        html.push('<div class="table-wrap"><table><thead><tr>' + headers.map(function (cell) {
          return '<th scope="col">' + inline(cell) + '</th>';
        }).join('') + '</tr></thead><tbody>' + rows.map(function (row) {
          return '<tr>' + headers.map(function (cell, index) {
            return '<td>' + inline(row[index] || '') + '</td>';
          }).join('') + '</tr>';
        }).join('') + '</tbody></table></div>');
        continue;
      }
      var unordered = /^-\s+(.*)$/.exec(line);
      if (unordered) {
        flushParagraph();
        if (listType !== 'ul') {
          closeList();
          html.push('<ul>');
          listType = 'ul';
        }
        html.push('<li>' + inline(unordered[1]) + '</li>');
        i += 1;
        continue;
      }
      var ordered = /^\d+\.\s+(.*)$/.exec(line);
      if (ordered) {
        flushParagraph();
        if (listType !== 'ol') {
          closeList();
          html.push('<ol>');
          listType = 'ol';
        }
        html.push('<li>' + inline(ordered[1]) + '</li>');
        i += 1;
        continue;
      }
      closeList();
      paragraph.push(line.trim());
      i += 1;
    }
    flushParagraph();
    closeList();
    return html.join('');
  }

  function renderOpenCase() {
    var container = byId('case-detail-content');
    if (!container || !openCaseId) {
      return;
    }
    var item = null;
    items.some(function (entry) {
      if (entry.id === openCaseId) {
        item = entry;
        return true;
      }
      return false;
    });
    if (!item) {
      closeCase();
      return;
    }
    var language = state.get().lang;
    var badge = badgeFor(item);
    container.innerHTML = '' +
      '<div class="case-detail__header">' +
        '<div>' +
          '<span class="badge ' + esc(badge.className) + '">' + esc(badge.text) + '</span>' +
          '<h2 id="case-detail-title">' + esc(caseTitle(item)) + '</h2>' +
          '<p class="case-detail__summary">' + esc(caseSummary(item)) + '</p>' +
        '</div>' +
        '<button type="button" class="icon-button" data-case-close aria-label="' + esc(language === 'en' ? 'Close case' : '關閉案例') + '">×</button>' +
      '</div>' +
      '<div class="case-detail__body">' + renderMarkdown(caseBody(item)) + '</div>';
  }

  function openCase(id, trigger) {
    openCaseId = id;
    lastTrigger = trigger || null;
    var wrapper = byId('case-detail');
    if (!wrapper) {
      return;
    }
    renderOpenCase();
    wrapper.hidden = false;
    global.document.body.classList.add('is-locked');
    var close = wrapper.querySelector('[data-case-close]');
    if (close) {
      close.focus();
    }
  }

  function closeCase() {
    var wrapper = byId('case-detail');
    openCaseId = null;
    if (wrapper) {
      wrapper.hidden = true;
    }
    global.document.body.classList.remove('is-locked');
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
    lastTrigger = null;
  }

  function boot() {
    if (!isPage()) {
      return;
    }
    updateTitle();
    renderTypePills();
    var pills = byId('case-type-pills');
    if (pills) {
      pills.addEventListener('click', function (event) {
        var button = event.target && event.target.closest ? event.target.closest('[data-case-type]') : null;
        if (!button) {
          return;
        }
        var next = button.getAttribute('data-case-type');
        if (state.get().caseType === next) {
          return;
        }
        closeCase();
        state.set('caseType', next);
        updateUrl();
        renderTypePills();
        load();
      });
    }
    var grid = byId('cases-grid');
    if (grid) {
      grid.addEventListener('click', function (event) {
        var button = event.target && event.target.closest ? event.target.closest('[data-case-open]') : null;
        if (!button) {
          return;
        }
        openCase(button.getAttribute('data-case-open'), button);
      });
    }
    var wrapper = byId('case-detail');
    if (wrapper) {
      wrapper.addEventListener('click', function (event) {
        var close = event.target && event.target.closest ? event.target.closest('[data-case-close]') : null;
        if (close) {
          closeCase();
        }
      });
    }
    global.document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && openCaseId) {
        closeCase();
      }
    });
    state.subscribe(function (next, changedKey) {
      if (changedKey === 'lang') {
        renderTypePills();
        renderCards();
        updateCount();
        updateSource();
        updateTitle();
        if (openCaseId) {
          renderOpenCase();
        }
      }
    });
    load();
  }

  if (global.document.readyState === 'loading') {
    global.document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  FM.pages = FM.pages || {};
  FM.pages.cases = {
    init: function () {
      boot();
    },
    reload: load,
    close: closeCase
  };
  global.FMCases = FM.pages.cases;

})(window);
