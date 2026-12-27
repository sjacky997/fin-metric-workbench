(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};
  var state = FM.state;
  var items = [];
  var lastSource = 'api';
  var timer = null;
  var requestId = 0;

  function isHomePage() {
    return global.document.body && global.document.body.getAttribute('data-page') === 'home';
  }

  function t(zh, en) {
    return state.t(zh, en);
  }

  function byId(id) {
    return global.document.getElementById(id);
  }

  function updateTitle() {
    var title = t(FM.config.navigation.site.title_zh, FM.config.navigation.site.title_en);
    var page = t(FM.config.navigation.pageTitles.home.zh, FM.config.navigation.pageTitles.home.en);
    global.document.title = title + ' · ' + page;
  }

  function updateUrl() {
    var current = state.get();
    state.replaceQuery({
      category: current.category !== 'all' ? current.category : null,
      view: current.view,
      q: current.q ? current.q : null
    });
  }

  function updateSourceNote() {
    var node = byId('home-data-source');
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
    var node = byId('home-result-count');
    if (!node) {
      return;
    }
    node.textContent = t('共 ' + items.length + ' 個指標', items.length + (items.length === 1 ? ' indicator' : ' indicators'));
  }

  function renderCategoryPills() {
    var container = byId('category-pills');
    if (!container) {
      return;
    }
    var current = state.get().category;
    var language = state.get().lang;
    container.innerHTML = FM.config.navigation.getCategories().map(function (category) {
      var selected = category.id === current;
      var label = language === 'en' ? category.label_en : category.label_zh;
      return '<button type="button" class="pill' + (selected ? ' is-active' : '') + '" data-category="' +
        FM.utils.format.escapeHtml(category.id) + '" aria-pressed="' + selected + '">' +
        FM.utils.format.escapeHtml(label) + '</button>';
    }).join('');
  }

  function renderCards() {
    var container = byId('home-grid');
    if (!container) {
      return;
    }
    if (!items.length) {
      container.innerHTML = FM.components.indicatorCard.renderGrid([]);
      return;
    }
    container.innerHTML = FM.components.indicatorCard.renderGrid(items);
  }

  function setLoading() {
    var container = byId('home-grid');
    var count = byId('home-result-count');
    if (count) {
      count.textContent = t('載入中…', 'Loading…');
    }
    if (container) {
      container.innerHTML = '<div class="loading-block"><span class="spinner" aria-hidden="true"></span>' +
        FM.utils.format.escapeHtml(t('正在載入指標…', 'Loading indicators…')) + '</div>';
    }
  }

  function load() {
    var current = state.get();
    var thisRequest = ++requestId;
    setLoading();
    var node = byId('home-grid');
    if (node) {
      node.setAttribute('aria-busy', 'true');
    }
    FM.api.getIndicators({
      category: current.category,
      q: current.q
    }).then(function (result) {
      if (thisRequest !== requestId) {
        return;
      }
      items = result.items || [];
      lastSource = result.source || 'api';
      if (node) {
        node.setAttribute('aria-busy', 'false');
      }
      renderCards();
      updateCount();
      updateSourceNote();
    }, function () {
      if (thisRequest !== requestId) {
        return;
      }
      items = [];
      lastSource = 'local';
      if (node) {
        node.setAttribute('aria-busy', 'false');
      }
      renderCards();
      updateCount();
      updateSourceNote();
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

  function onCategoryClick(event) {
    var button = event.target && event.target.closest ? event.target.closest('[data-category]') : null;
    if (!button) {
      return;
    }
    var next = button.getAttribute('data-category');
    if (state.get().category === next) {
      return;
    }
    state.set('category', next);
    updateUrl();
    renderCategoryPills();
    load();
  }

  function onViewChange(next, changedKey) {
    if (changedKey === 'view') {
      updateUrl();
      renderCards();
    }
  }

  function onLanguageChange() {
    renderCategoryPills();
    renderCards();
    updateCount();
    updateSourceNote();
    updateTitle();
  }

  function boot() {
    if (!isHomePage()) {
      return;
    }
    updateTitle();
    renderCategoryPills();
    var search = byId('home-search-input');
    if (search) {
      search.value = state.get().q || '';
    }
    var form = byId('home-search-form');
    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        if (search) {
          applySearch(search.value, true);
        }
      });
    }
    if (search) {
      search.addEventListener('input', function () {
        applySearch(search.value, false);
      });
    }
    var pills = byId('category-pills');
    if (pills) {
      pills.addEventListener('click', onCategoryClick);
    }
    state.subscribe(function (next, changedKey) {
      if (changedKey === 'lang') {
        onLanguageChange();
      } else if (changedKey === 'view') {
        onViewChange(next, changedKey);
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
  FM.pages.home = {
    init: function () {
      boot();
    },
    reload: load
  };
  global.FMHome = FM.pages.home;

})(window);
