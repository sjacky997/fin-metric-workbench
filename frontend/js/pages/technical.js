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

  function renderGroupPills() {
    var container = byId('technical-group-pills');
    if (!container) {
      return;
    }
    var current = state.get().technicalGroup;
    var language = state.get().lang;
    container.innerHTML = FM.config.navigation.technicalGroups.map(function (group) {
      var selected = group.id === current;
      var label = language === 'en' ? group.label_en : group.label_zh;
      return '<button type="button" class="pill' + (selected ? ' is-active' : '') + '" data-tech-group="' +
        FM.utils.format.escapeHtml(group.id) + '" aria-pressed="' + selected + '">' +
        FM.utils.format.escapeHtml(label) + '</button>';
    }).join('');
  }

  function visibleItems() {
    var group = state.get().technicalGroup;
    if (!group || group === 'all') {
      return items;
    }
    return items.filter(function (item) {
      return item.technical_group === group;
    });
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
      var visible = visibleItems();
      node.textContent = t('共 ' + visible.length + ' 個指標', visible.length + (visible.length === 1 ? ' indicator' : ' indicators'));
    }
  }

  function renderCards() {
    var node = byId('technical-grid');
    if (node) {
      node.innerHTML = FM.components.indicatorCard.render(visibleItems());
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
    state.replaceQuery({
      q: state.get().q ? state.get().q : null,
      view: state.get().view,
      group: state.get().technicalGroup !== 'all' ? state.get().technicalGroup : null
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
    var pills = byId('technical-group-pills');
    if (pills) {
      pills.addEventListener('click', function (event) {
        var button = event.target && event.target.closest ? event.target.closest('[data-tech-group]') : null;
        if (!button) {
          return;
        }
        var next = button.getAttribute('data-tech-group');
        if (state.get().technicalGroup === next) {
          return;
        }
        state.set('technicalGroup', next);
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
      } else if (changedKey === 'view' || changedKey === 'layout' || changedKey === 'technicalGroup') {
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
