(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};
  var state = FM.state;
  var items = [];
  var lastSource = 'api';
  var timer = null;
  var requestId = 0;

  function isPage() {
    return global.document.body && global.document.body.getAttribute('data-page') === 'valuation';
  }

  function t(zh, en) {
    return state.t(zh, en);
  }

  function byId(id) {
    return global.document.getElementById(id);
  }

  function updateTitle() {
    global.document.title = t(FM.config.navigation.site.title_zh, FM.config.navigation.site.title_en) + ' · ' +
      t(FM.config.navigation.pageTitles.valuation.zh, FM.config.navigation.pageTitles.valuation.en);
  }

  function renderGroupPills() {
    var container = byId('valuation-group-pills');
    if (!container) {
      return;
    }
    var current = state.get().valuationGroup;
    var language = state.get().lang;
    container.innerHTML = FM.config.navigation.valuationGroups.map(function (group) {
      var selected = group.id === current;
      var label = language === 'en' ? group.label_en : group.label_zh;
      return '<button type="button" class="pill' + (selected ? ' is-active' : '') + '" data-group="' +
        FM.utils.format.escapeHtml(group.id) + '" aria-pressed="' + selected + '">' +
        FM.utils.format.escapeHtml(label) + '</button>';
    }).join('');
  }

  function updateSource() {
    var node = byId('valuation-data-source');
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
    var node = byId('valuation-result-count');
    if (node) {
      node.textContent = t('共 ' + items.length + ' 個指標', items.length + (items.length === 1 ? ' indicator' : ' indicators'));
    }
  }

  function renderCards() {
    var node = byId('valuation-grid');
    if (node) {
      node.innerHTML = FM.components.indicatorCard.render(items);
    }
  }

  function setLoading() {
    var node = byId('valuation-grid');
    var count = byId('valuation-result-count');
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
    var current = state.get();
    setLoading();
    FM.api.getIndicators({
      category: 'valuation',
      group: current.valuationGroup,
      q: current.q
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
    var current = state.get();
    state.replaceQuery({
      group: current.valuationGroup !== 'all' ? current.valuationGroup : null,
      q: current.q ? current.q : null,
      view: current.view
    });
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
    renderGroupPills();
    var search = byId('valuation-search-input');
    var form = byId('valuation-search-form');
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
    var pills = byId('valuation-group-pills');
    if (pills) {
      pills.addEventListener('click', function (event) {
        var button = event.target && event.target.closest ? event.target.closest('[data-group]') : null;
        if (!button) {
          return;
        }
        var next = button.getAttribute('data-group');
        if (state.get().valuationGroup === next) {
          return;
        }
        state.set('valuationGroup', next);
        updateUrl();
        renderGroupPills();
        load();
      });
    }
    state.subscribe(function (next, changedKey) {
      if (changedKey === 'lang') {
        renderGroupPills();
        renderCards();
        updateCount();
        updateSource();
        updateTitle();
      } else if (changedKey === 'view' || changedKey === 'layout') {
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
  FM.pages.valuation = {
    init: function () {
      boot();
    },
    reload: load
  };
  global.FMValuation = FM.pages.valuation;

})(window);
