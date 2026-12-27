(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};
  var instances = [];
  var listening = false;
  var counter = 0;

  var STATE_KEYS = ['q', 'category', 'type', 'frequency', 'sector', 'standard'];

  function esc(value) {
    return FM.utils && FM.utils.format ? FM.utils.format.escapeHtml(value) : String(value || '');
  }

  function lang() {
    return FM.state && FM.state.get ? FM.state.get().lang : 'zh';
  }

  function option(value, label, selected) {
    return '<option value="' + esc(value) + '"' + (selected ? ' selected' : '') + '>' + esc(label) + '</option>';
  }

  function options(list, selected, allLabel) {
    var language = lang();
    var html = option('all', allLabel, selected === 'all');
    (list || []).forEach(function (item) {
      if (item.id === 'all') {
        return;
      }
      html += option(item.id, language === 'en' ? item.label_en : item.label_zh, selected === item.id);
    });
    return html;
  }

  function currentCriteria() {
    return FM.state.get();
  }

  function readCriteria(container) {
    var criteria = {};
    STATE_KEYS.forEach(function (key) {
      var control = container.querySelector('[data-filter="' + key + '"]');
      var value = control ? control.value : '';
      criteria[key] = String(value || '').trim();
    });
    if (!criteria.category) {
      criteria.category = 'all';
    }
    if (!criteria.type) {
      criteria.type = 'all';
    }
    if (!criteria.frequency) {
      criteria.frequency = 'all';
    }
    if (!criteria.sector) {
      criteria.sector = 'all';
    }
    if (!criteria.standard) {
      criteria.standard = 'all';
    }
    return criteria;
  }

  function render(container) {
    var state = currentCriteria();
    var language = lang();
    if (!container._fmFilterId) {
      counter += 1;
      container._fmFilterId = 'filter' + counter;
    }
    var prefix = container._fmFilterId;
    var categories = FM.config.navigation.getCategories();
    var types = FM.config.indicatorTypes.types;
    var frequencies = FM.config.indicatorTypes.frequencies;
    var sectors = FM.config.sectors.sectors;
    var standards = FM.config.indicatorTypes.accountingStandards;
    var html = '' +
      '<div class="filter-panel" role="search">' +
        '<div class="filter-panel__grid">' +
          '<div class="filter-field filter-field--search">' +
            '<label class="filter-field__label" for="' + prefix + '-q">' + esc(language === 'en' ? 'Keyword' : '關鍵詞') + '</label>' +
            '<input class="filter-field__control" id="' + prefix + '-q" type="search" data-filter="q" autocomplete="off"' +
              ' placeholder="' + esc(language === 'en' ? 'Name, abbreviation, or variable' : '指標名稱、縮寫或公式變量') + '"' +
              ' value="' + esc(state.q || '') + '">' +
          '</div>' +
          '<div class="filter-field">' +
            '<label class="filter-field__label" for="' + prefix + '-category">' + esc(language === 'en' ? 'Category' : '分類') + '</label>' +
            '<select class="filter-field__control" id="' + prefix + '-category" data-filter="category">' +
              options(categories, state.category, language === 'en' ? 'All categories' : '全部分類') +
            '</select>' +
          '</div>' +
          '<div class="filter-field">' +
            '<label class="filter-field__label" for="' + prefix + '-type">' + esc(language === 'en' ? 'Type' : '類型') + '</label>' +
            '<select class="filter-field__control" id="' + prefix + '-type" data-filter="type">' +
              options(types, state.type, language === 'en' ? 'All types' : '全部類型') +
            '</select>' +
          '</div>' +
          '<div class="filter-field">' +
            '<label class="filter-field__label" for="' + prefix + '-frequency">' + esc(language === 'en' ? 'Frequency' : '頻率') + '</label>' +
            '<select class="filter-field__control" id="' + prefix + '-frequency" data-filter="frequency">' +
              options(frequencies, state.frequency, language === 'en' ? 'All frequencies' : '全部頻率') +
            '</select>' +
          '</div>' +
          '<div class="filter-field">' +
            '<label class="filter-field__label" for="' + prefix + '-sector">' + esc(language === 'en' ? 'Sector' : '行業') + '</label>' +
            '<select class="filter-field__control" id="' + prefix + '-sector" data-filter="sector">' +
              options(sectors.map(function (sector) {
                return { id: sector.id, label_zh: sector.name_zh, label_en: sector.name_en };
              }), state.sector, language === 'en' ? 'All sectors' : '全部行業') +
            '</select>' +
          '</div>' +
          '<div class="filter-field">' +
            '<label class="filter-field__label" for="' + prefix + '-standard">' + esc(language === 'en' ? 'Accounting basis' : '會計口徑') + '</label>' +
            '<select class="filter-field__control" id="' + prefix + '-standard" data-filter="standard">' +
              options(standards, state.standard, language === 'en' ? 'All bases' : '全部口徑') +
            '</select>' +
          '</div>' +
        '</div>' +
        '<div class="filter-panel__footer">' +
          '<p class="filter-panel__hint">' + esc(language === 'en'
            ? 'Results update as you type. Filters are reflected in the address bar.'
            : '輸入時即時篩選，條件會同步到網址。') + '</p>' +
          '<button class="btn btn--ghost btn--sm" type="button" data-filter-reset>' +
            esc(language === 'en' ? 'Reset filters' : '重設篩選') +
          '</button>' +
        '</div>' +
      '</div>';
    container.innerHTML = html;
  }

  function viewParam() {
    return FM.state.get().view;
  }

  function apply(container) {
    var criteria = readCriteria(container);
    STATE_KEYS.forEach(function (key) {
      FM.state.set(key, criteria[key]);
    });
    FM.state.replaceQuery({
      q: criteria.q ? criteria.q : null,
      category: criteria.category !== 'all' ? criteria.category : null,
      type: criteria.type !== 'all' ? criteria.type : null,
      frequency: criteria.frequency !== 'all' ? criteria.frequency : null,
      sector: criteria.sector !== 'all' ? criteria.sector : null,
      standard: criteria.standard !== 'all' ? criteria.standard : null,
      view: viewParam()
    });
    if (container._fmFilterOptions && typeof container._fmFilterOptions.onChange === 'function') {
      container._fmFilterOptions.onChange(criteria);
    }
  }

  function schedule(container) {
    if (container._fmFilterTimer) {
      global.clearTimeout(container._fmFilterTimer);
    }
    container._fmFilterTimer = global.setTimeout(function () {
      container._fmFilterTimer = null;
      apply(container);
    }, 260);
  }

  function reset(container) {
    if (container._fmFilterTimer) {
      global.clearTimeout(container._fmFilterTimer);
      container._fmFilterTimer = null;
    }
    var defaults = { q: '', category: 'all', type: 'all', frequency: 'all', sector: 'all', standard: 'all' };
    STATE_KEYS.forEach(function (key) {
      FM.state.set(key, defaults[key]);
    });
    render(container);
    FM.state.replaceQuery({
      q: null,
      category: null,
      type: null,
      frequency: null,
      sector: null,
      standard: null,
      view: viewParam()
    });
    if (container._fmFilterOptions && typeof container._fmFilterOptions.onChange === 'function') {
      container._fmFilterOptions.onChange(defaults);
    }
    var search = container.querySelector('[data-filter="q"]');
    if (search) {
      search.focus();
    }
  }

  function bind(container) {
    if (container.dataset.fmFiltersBound === '1') {
      return;
    }
    container.dataset.fmFiltersBound = '1';
    container.addEventListener('input', function (event) {
      var target = event.target;
      if (!target || target.getAttribute('data-filter') !== 'q') {
        return;
      }
      schedule(container);
    });
    container.addEventListener('keydown', function (event) {
      var target = event.target;
      if (!target || target.getAttribute('data-filter') !== 'q' || event.key !== 'Enter') {
        return;
      }
      event.preventDefault();
      if (container._fmFilterTimer) {
        global.clearTimeout(container._fmFilterTimer);
        container._fmFilterTimer = null;
      }
      apply(container);
    });
    container.addEventListener('change', function (event) {
      var target = event.target;
      if (!target || !target.getAttribute || !target.getAttribute('data-filter') || target.getAttribute('data-filter') === 'q') {
        return;
      }
      if (container._fmFilterTimer) {
        global.clearTimeout(container._fmFilterTimer);
        container._fmFilterTimer = null;
      }
      apply(container);
    });
    container.addEventListener('click', function (event) {
      var button = event.target && event.target.closest ? event.target.closest('[data-filter-reset]') : null;
      if (button) {
        reset(container);
      }
    });
  }

  function ensureStateListener() {
    if (listening) {
      return;
    }
    listening = true;
    FM.state.subscribe(function (next, changedKey) {
      if (changedKey !== 'lang') {
        return;
      }
      instances.slice().forEach(function (instance) {
        if (global.document.body.contains(instance)) {
          render(instance);
        }
      });
    });
  }

  function mount(selector, options) {
    var container = typeof selector === 'string' ? global.document.querySelector(selector) : selector;
    if (!container) {
      return null;
    }
    container._fmFilterOptions = options || {};
    render(container);
    bind(container);
    ensureStateListener();
    if (instances.indexOf(container) === -1) {
      instances.push(container);
    }
    return container;
  }

  function filterList(items, criteria) {
    return FM.api.filterIndicators(items, criteria || currentCriteria());
  }

  var api = {
    mount: mount,
    read: readCriteria,
    filterList: filterList
  };

  FM.components = FM.components || {};
  FM.components.filters = api;
  global.FMFilters = api;

})(window);
