(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};
  var state = FM.state;
  var items = [];
  var lastSource = 'api';
  var lastCriteria = null;
  var requestId = 0;

  function isPage() {
    return global.document.body && global.document.body.getAttribute('data-page') === 'search';
  }

  function t(zh, en) {
    return state.t(zh, en);
  }

  function byId(id) {
    return global.document.getElementById(id);
  }

  function updateTitle() {
    global.document.title = t(FM.config.navigation.site.title_zh, FM.config.navigation.site.title_en) + ' · ' +
      t(FM.config.navigation.pageTitles.search.zh, FM.config.navigation.pageTitles.search.en);
  }

  function updateSource() {
    var node = byId('search-data-source');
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
    var node = byId('search-result-count');
    if (node) {
      node.textContent = t('找到 ' + items.length + ' 個指標', items.length + (items.length === 1 ? ' indicator found' : ' indicators found'));
    }
  }

  function renderCards() {
    var node = byId('search-grid');
    if (node) {
      node.innerHTML = FM.components.indicatorCard.render(items);
    }
  }

  function setLoading() {
    var node = byId('search-grid');
    var count = byId('search-result-count');
    if (count) {
      count.textContent = t('載入中…', 'Loading…');
    }
    if (node) {
      node.innerHTML = '<div class="loading-block"><span class="spinner" aria-hidden="true"></span>' +
        FM.utils.format.escapeHtml(t('正在搜尋…', 'Searching…')) + '</div>';
    }
  }

  function criteriaFromState() {
    var current = state.get();
    return {
      q: current.q,
      category: current.category,
      type: current.type,
      frequency: current.frequency,
      sector: current.sector,
      standard: current.standard
    };
  }

  function load(criteria) {
    var currentRequest = ++requestId;
    lastCriteria = criteria || criteriaFromState();
    setLoading();
    var node = byId('search-grid');
    if (node) {
      node.setAttribute('aria-busy', 'true');
    }
    FM.api.getIndicators(lastCriteria).then(function (result) {
      if (currentRequest !== requestId) {
        return;
      }
      items = result.items || [];
      lastSource = result.source || 'api';
      if (node) {
        node.setAttribute('aria-busy', 'false');
      }
      renderCards();
      updateCount();
      updateSource();
    }, function () {
      if (currentRequest !== requestId) {
        return;
      }
      items = [];
      lastSource = 'local';
      if (node) {
        node.setAttribute('aria-busy', 'false');
      }
      renderCards();
      updateCount();
      updateSource();
    });
  }

  function updateUrl() {
    state.replaceQuery({ view: state.get().view });
  }

  function boot() {
    if (!isPage()) {
      return;
    }
    updateTitle();
    var filters = byId('search-filter');
    if (filters) {
      FM.components.filters.mount(filters, {
        onChange: function (criteria) {
          lastCriteria = criteria;
          load(criteria);
        }
      });
    }
    state.subscribe(function (next, changedKey) {
      if (changedKey === 'lang') {
        renderCards();
        updateCount();
        updateSource();
        updateTitle();
      } else if (changedKey === 'view' || changedKey === 'layout') {
        updateUrl();
        renderCards();
      }
    });
    load(lastCriteria || criteriaFromState());
  }

  if (global.document.readyState === 'loading') {
    global.document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  FM.pages = FM.pages || {};
  FM.pages.search = {
    init: function () {
      boot();
    },
    reload: function () {
      load(lastCriteria || criteriaFromState());
    }
  };
  global.FMSearch = FM.pages.search;

})(window);
