(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};
  var state = FM.state;
  var items = [];
  var lastSource = 'api';
  var timer = null;
  var requestId = 0;

  function isPage() {
    return global.document.body && global.document.body.getAttribute('data-page') === 'technical';
  }

  function t(zh, en) {
    return state.t(zh, en);
  }

  function byId(id) {
    return global.document.getElementById(id);
  }

  function updateTitle() {
    global.document.title = t(FM.config.navigation.site.title_zh, FM.config.navigation.site.title_en) + ' · ' +
      t(FM.config.navigation.pageTitles.technical.zh, FM.config.navigation.pageTitles.technical.en);
  }

  function updateSource() {
    var node = byId('technical-data-source');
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
    var node = byId('technical-result-count');
    if (node) {
      node.textContent = t('共 ' + items.length + ' 個指標', items.length + (items.length === 1 ? ' indicator' : ' indicators'));
    }
  }

  function renderCards() {
    var node = byId('technical-grid');
    if (node) {
      node.innerHTML = FM.components.indicatorCard.renderGrid(items);
    }
  }

  function setLoading() {
    var node = byId('technical-grid');
    var count = byId('technical-result-count');
    if (count) {
      count.textContent = t('載入中…', 'Loading…');
    }
    if (node) {
      node.innerHTML = '<div class="loading-block"><span class="spinner" aria-hidden="true"></span>' +
        FM.utils.format.escapeHtml(t('正在載入指標…', 'Loading indicators…')) + '</div>';
    }
  }

  function load() {
    var currentRequest = ++requestId;
    setLoading();
    FM.api.getIndicators({
      category: 'technical',
      q: state.get().q
    }).then(function (result) {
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

  function updateUrl() {
    state.replaceQuery({ q: state.get().q ? state.get().q : null, view: state.get().view });
  }

  function applySearch(value, immediate) {
    if (timer) {
      global.clearTimeout(timer);
      timer = null;
    }
    var next = String(value || '').trim();
    var run = function () {
      if (state.get().q === next) {
        return;
      }
      state.set('q', next);
      updateUrl();
      load();
    };
    if (immediate) {
      run();
    } else {
      timer = global.setTimeout(run, 250);
    }
  }

  function boot() {
    if (!isPage()) {
      return;
    }
    updateTitle();
    var search = byId('technical-search-input');
    var form = byId('technical-search-form');
    if (search) {
      search.value = state.get().q || '';
      search.addEventListener('input', function () {
        applySearch(search.value, false);
      });
    }
    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        if (search) {
          applySearch(search.value, true);
        }
      });
    }
    state.subscribe(function (next, changedKey) {
      if (changedKey === 'lang') {
        renderCards();
        updateCount();
        updateSource();
        updateTitle();
      } else if (changedKey === 'view') {
        updateUrl();
        renderCards();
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
  FM.pages.technical = {
    init: function () {
      boot();
    },
    reload: load
  };
  global.FMTechnical = FM.pages.technical;

})(window);
