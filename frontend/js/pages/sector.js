(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};
  var state = FM.state;
  var professional = [];
  var general = [];
  var lastSource = 'api';
  var timer = null;
  var requestId = 0;

  function isPage() {
    return global.document.body && global.document.body.getAttribute('data-page') === 'sector';
  }

  function t(zh, en) {
    return state.t(zh, en);
  }

  function byId(id) {
    return global.document.getElementById(id);
  }

  function sectorName(id) {
    if (id === 'all') {
      return t('行業板塊', 'Sector board');
    }
    return FM.config.sectors.getSectorName(id, state.get().lang);
  }

  function sectorDescription(id) {
    if (id === 'all') {
      return t(
        '按行業查看專業指標，並以通用財務指標作對照。選擇一個行業後，通用指標會附上該行業的適用性提示。',
        'Review sector-specific metrics alongside general finance indicators. Select an industry to see applicability notes for the general metrics.'
      );
    }
    return FM.config.sectors.getDescription(id, state.get().lang);
  }

  function updateTitle() {
    var current = state.get();
    var page = current.sector === 'all'
      ? t(FM.config.navigation.pageTitles.sector.zh, FM.config.navigation.pageTitles.sector.en)
      : sectorName(current.sector);
    global.document.title = t(FM.config.navigation.site.title_zh, FM.config.navigation.site.title_en) + ' · ' + page;
  }

  function updateHero() {
    var current = state.get();
    var title = byId('sector-title');
    var description = byId('sector-description');
    if (title) {
      title.textContent = sectorName(current.sector);
    }
    if (description) {
      description.textContent = sectorDescription(current.sector);
    }
  }

  function renderSectorPills() {
    var container = byId('sector-pills');
    if (!container) {
      return;
    }
    var current = state.get().sector;
    var language = state.get().lang;
    var items = [{ id: 'all', name_zh: '全部行業', name_en: 'All sectors' }].concat(FM.config.sectors.sectors);
    container.innerHTML = items.map(function (sector) {
      var selected = sector.id === current;
      var label = language === 'en' ? sector.name_en : sector.name_zh;
      return '<button type="button" class="pill' + (selected ? ' is-active' : '') + '" data-sector="' +
        FM.utils.format.escapeHtml(sector.id) + '" aria-pressed="' + selected + '">' +
        FM.utils.format.escapeHtml(label) + '</button>';
    }).join('');
  }

  function updateSource() {
    var node = byId('sector-data-source');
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

  function updateCounts() {
    var pro = byId('sector-professional-count');
    var gen = byId('sector-general-count');
    if (pro) {
      pro.textContent = t('共 ' + professional.length + ' 個指標', professional.length + (professional.length === 1 ? ' indicator' : ' indicators'));
    }
    if (gen) {
      gen.textContent = t('共 ' + general.length + ' 個指標', general.length + (general.length === 1 ? ' indicator' : ' indicators'));
    }
  }

  function renderCards() {
    var current = state.get();
    var proNode = byId('sector-professional-grid');
    var genNode = byId('sector-general-grid');
    var specific = current.sector !== 'all';
    var options = specific
      ? { sectorMode: true, sectorId: current.sector }
      : { sectorMode: false };
    if (proNode) {
      proNode.innerHTML = FM.components.indicatorCard.render(professional, options);
    }
    if (genNode) {
      genNode.innerHTML = FM.components.indicatorCard.render(general, options);
    }
  }

  function setLoading() {
    var proNode = byId('sector-professional-grid');
    var genNode = byId('sector-general-grid');
    var proCount = byId('sector-professional-count');
    var genCount = byId('sector-general-count');
    var loading = '<div class="loading-block"><span class="spinner" aria-hidden="true"></span>' +
      FM.utils.format.escapeHtml(t('正在載入指標…', 'Loading indicators…')) + '</div>';
    if (proNode) {
      proNode.innerHTML = loading;
    }
    if (genNode) {
      genNode.innerHTML = loading;
    }
    if (proCount) {
      proCount.textContent = t('載入中…', 'Loading…');
    }
    if (genCount) {
      genCount.textContent = t('載入中…', 'Loading…');
    }
  }

  function load() {
    var currentRequest = ++requestId;
    var current = state.get();
    setLoading();
    var proRequest = FM.api.getIndicators({
      category: 'sector',
      sector: current.sector !== 'all' ? current.sector : undefined,
      q: current.q
    });
    var genRequest = FM.api.getIndicators({
      category: 'general',
      q: current.q
    });
    Promise.all([proRequest, genRequest]).then(function (results) {
      if (currentRequest !== requestId) {
        return;
      }
      var proResult = results[0] || {};
      var genResult = results[1] || {};
      professional = proResult.items || [];
      general = genResult.items || [];
      lastSource = proResult.source === 'local' || genResult.source === 'local' ? 'local' : 'api';
      renderCards();
      updateCounts();
      updateSource();
    }, function () {
      if (currentRequest !== requestId) {
        return;
      }
      professional = [];
      general = [];
      lastSource = 'local';
      renderCards();
      updateCounts();
      updateSource();
    });
  }

  function updateUrl() {
    var current = state.get();
    state.replaceQuery({
      sector: current.sector !== 'all' ? current.sector : null,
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
    updateHero();
    renderSectorPills();
    var search = byId('sector-search-input');
    var form = byId('sector-search-form');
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
    var pills = byId('sector-pills');
    if (pills) {
      pills.addEventListener('click', function (event) {
        var button = event.target && event.target.closest ? event.target.closest('[data-sector]') : null;
        if (!button) {
          return;
        }
        var next = button.getAttribute('data-sector');
        if (state.get().sector === next) {
          return;
        }
        state.set('sector', next);
        updateUrl();
        renderSectorPills();
        updateHero();
        updateTitle();
        load();
      });
    }
    state.subscribe(function (next, changedKey) {
      if (changedKey === 'lang') {
        renderSectorPills();
        updateHero();
        updateTitle();
        renderCards();
        updateCounts();
        updateSource();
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
  FM.pages.sector = {
    init: function () {
      boot();
    },
    reload: load
  };
  global.FMSector = FM.pages.sector;

})(window);
