(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};
  var state = FM.state;
  var items = [];
  var lastSource = 'api';
  var timer = null;
  var requestId = 0;

  function isPage() {
    return global.document.body && global.document.body.getAttribute('data-page') === 'macro';
  }

  function t(zh, en) {
    return state.t(zh, en);
  }

  function byId(id) {
    return global.document.getElementById(id);
  }

  function updateTitle() {
    global.document.title = t(FM.config.navigation.site.title_zh, FM.config.navigation.site.title_en) + ' · ' +
      t(FM.config.navigation.pageTitles.macro.zh, FM.config.navigation.pageTitles.macro.en);
  }

  function renderGroupPills() {
    var container = byId('macro-group-pills');
    if (!container) {
      return;
    }
    var current = state.get().macroGroup;
    var language = state.get().lang;
    container.innerHTML = FM.config.navigation.macroGroups.map(function (group) {
      var selected = group.id === current;
      var label = language === 'en' ? group.label_en : group.label_zh;
      return '<button type="button" class="pill' + (selected ? ' is-active' : '') + '" data-macro-group="' +
        FM.utils.format.escapeHtml(group.id) + '" aria-pressed="' + selected + '">' +
        FM.utils.format.escapeHtml(label) + '</button>';
    }).join('');
  }

  function visibleItems() {
    var group = state.get().macroGroup;
    if (!group || group === 'all') {
      return items;
    }
    return items.filter(function (item) {
      return item.macro_group === group;
    });
  }

  function updateSource() {
    var node = byId('macro-data-source');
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
    var node = byId('macro-result-count');
    if (node) {
      var visible = visibleItems();
      node.textContent = t('共 ' + visible.length + ' 個指標', visible.length + (visible.length === 1 ? ' indicator' : ' indicators'));
    }
  }

  function renderCards() {
    var node = byId('macro-grid');
    if (node) {
      node.innerHTML = FM.components.indicatorCard.render(visibleItems());
    }
  }

  function setLoading() {
    var node = byId('macro-grid');
    var count = byId('macro-result-count');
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
      category: 'macro',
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
    state.replaceQuery({
      q: state.get().q ? state.get().q : null,
      view: state.get().view,
      group: state.get().macroGroup !== 'all' ? state.get().macroGroup : null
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
    var search = byId('macro-search-input');
    var form = byId('macro-search-form');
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
    var pills = byId('macro-group-pills');
    if (pills) {
      pills.addEventListener('click', function (event) {
        var button = event.target && event.target.closest ? event.target.closest('[data-macro-group]') : null;
        if (!button) {
          return;
        }
        var next = button.getAttribute('data-macro-group');
        if (state.get().macroGroup === next) {
          return;
        }
        state.set('macroGroup', next);
        updateUrl();
        renderGroupPills();
        renderCards();
        updateCount();
      });
    }
    state.subscribe(function (next, changedKey) {
      if (changedKey === 'lang') {
        renderGroupPills();
        renderCards();
        updateCount();
        updateSource();
        updateTitle();
      } else if (changedKey === 'view' || changedKey === 'layout' || changedKey === 'macroGroup') {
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
  FM.pages.macro = {
    init: function () {
      boot();
    },
    reload: load
  };
  global.FMMacro = FM.pages.macro;

})(window);
