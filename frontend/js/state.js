(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};

  var LANG_KEY = 'fm_lang';
  var LAYOUT_KEY = 'fm_layout';
  var listeners = [];
  var state = {
    lang: 'zh',
    category: 'all',
    view: 'calculator',
    q: '',
    type: 'all',
    frequency: 'all',
    sector: 'all',
    standard: 'all',
    valuationGroup: 'all',
    macroGroup: 'all',
    technicalGroup: 'all',
    caseType: 'all',
    layout: 'grid'
  };

  function safeStorageGet(key) {
    try {
      return global.localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      global.localStorage.setItem(key, value);
    } catch (error) {
      /* Storage is optional for the static fallback mode. */
    }
  }

  function readQuery() {
    var query = (global.location && global.location.search) || '';
    var output = {};
    if (query.charAt(0) === '?') {
      query = query.slice(1);
    }
    if (!query) {
      return output;
    }
    query.split('&').forEach(function (pair) {
      if (!pair) {
        return;
      }
      var index = pair.indexOf('=');
      var rawKey = index === -1 ? pair : pair.slice(0, index);
      var rawValue = index === -1 ? '' : pair.slice(index + 1);
      try {
        output[decodeURIComponent(rawKey.replace(/\+/g, ' '))] =
          decodeURIComponent(rawValue.replace(/\+/g, ' '));
      } catch (error) {
        output[rawKey] = rawValue;
      }
    });
    return output;
  }

  function isVisibleCategory(id) {
    if (!id) {
      return false;
    }
    var categories = FM.config && FM.config.navigation && FM.config.navigation.getCategories
      ? FM.config.navigation.getCategories()
      : [];
    return categories.some(function (item) {
      return item.id === id;
    });
  }

  function validView(id) {
    return id === 'calculator' || id === 'encyclopedia';
  }

  function validId(list, id, fallback) {
    if (!id) {
      return fallback;
    }
    var found = list.some(function (item) {
      return item.id === id;
    });
    return found ? id : fallback;
  }

  function init() {
    var query = readQuery();
    var storedLang = safeStorageGet(LANG_KEY);
    var lang = query.lang || storedLang || 'zh';
    state.lang = lang === 'en' ? 'en' : 'zh';

    if (query.category && isVisibleCategory(query.category)) {
      state.category = query.category;
    } else if (query.category && query.category !== 'technical') {
      state.category = 'all';
    }

    if (query.view && validView(query.view)) {
      state.view = query.view;
    }
    if (typeof query.q === 'string') {
      state.q = query.q;
    }
    if (query.type) {
      state.type = validId(FM.config.indicatorTypes.types, query.type, 'all');
    }
    if (query.frequency) {
      state.frequency = validId(FM.config.indicatorTypes.frequencies, query.frequency, 'all');
    }
    if (query.sector) {
      var sector = FM.config.sectors.infer(query.sector);
      if (sector !== 'all') {
        state.sector = sector;
      }
    }
    if (query.standard) {
      state.standard = validId(FM.config.indicatorTypes.accountingStandards, query.standard, 'all');
    }
    if (query.group) {
      state.valuationGroup = validId(FM.config.navigation.valuationGroups, query.group, 'all');
      state.macroGroup = validId(FM.config.navigation.macroGroups, query.group, 'all');
      state.technicalGroup = validId(FM.config.navigation.technicalGroups, query.group, 'all');
    }
    var storedLayout = safeStorageGet(LAYOUT_KEY);
    state.layout = storedLayout === 'list' ? 'list' : 'grid';
    if (query.layout === 'list' || query.layout === 'grid') {
      state.layout = query.layout;
    }
    if (query.caseType) {
      state.caseType = validId(FM.config.navigation.caseTypes, query.caseType, 'all');
    }

    try {
      global.document.documentElement.lang = state.lang === 'en' ? 'en' : 'zh-Hant';
    } catch (error) {
      /* The page can still render without a root element. */
    }
    safeStorageSet(LANG_KEY, state.lang);
    return state;
  }

  function notify(changedKey) {
    var snapshot = get();
    listeners.slice().forEach(function (listener) {
      try {
        listener(snapshot, changedKey);
      } catch (error) {
        if (global.console && global.console.error) {
          global.console.error(error);
        }
      }
    });
  }

  function emit(eventName, detail) {
    if (typeof global.CustomEvent === 'function') {
      global.document.dispatchEvent(new global.CustomEvent(eventName, { detail: detail }));
    }
  }

  function translateDom(root) {
    var scope = root || global.document;
    if (!scope || !scope.querySelectorAll) {
      return;
    }
    var language = state.lang === 'en' ? 'en' : 'zh';
    var textNodes = scope.querySelectorAll('[data-zh][data-en]');
    Array.prototype.forEach.call(textNodes, function (node) {
      var value = node.getAttribute('data-' + language);
      if (value !== null) {
        node.textContent = value;
      }
    });
    var placeholderNodes = scope.querySelectorAll('[data-placeholder-zh][data-placeholder-en]');
    Array.prototype.forEach.call(placeholderNodes, function (node) {
      var value = node.getAttribute('data-placeholder-' + language);
      if (value !== null) {
        node.setAttribute('placeholder', value);
      }
    });
    var ariaNodes = scope.querySelectorAll('[data-aria-zh][data-aria-en]');
    Array.prototype.forEach.call(ariaNodes, function (node) {
      var value = node.getAttribute('data-aria-' + language);
      if (value !== null) {
        node.setAttribute('aria-label', value);
      }
    });
  }

  function set(key, value, options) {
    if (!Object.prototype.hasOwnProperty.call(state, key)) {
      return false;
    }
    if (state[key] === value) {
      return false;
    }
    var previous = state[key];
    state[key] = value;
    if (key === 'lang') {
      state.lang = value === 'en' ? 'en' : 'zh';
      safeStorageSet(LANG_KEY, state.lang);
      try {
        global.document.documentElement.lang = state.lang === 'en' ? 'en' : 'zh-Hant';
      } catch (error) {
        /* Ignore document state. */
      }
      emit('fm:language-change', { lang: state.lang });
      translateDom();
    }
    if (key === 'layout') {
      safeStorageSet(LAYOUT_KEY, value === 'list' ? 'list' : 'grid');
    }
    if (key === 'view') {
      emit('fm:view-change', {
        view: state.view,
        source: options && options.source ? options.source : 'state'
      });
    }
    notify(key);
    return previous !== state[key];
  }

  function get() {
    return {
      lang: state.lang,
      category: state.category,
      view: state.view,
      q: state.q,
      type: state.type,
      frequency: state.frequency,
      sector: state.sector,
      standard: state.standard,
      valuationGroup: state.valuationGroup,
      macroGroup: state.macroGroup,
      technicalGroup: state.technicalGroup,
      caseType: state.caseType,
      layout: state.layout
    };
  }

  function subscribe(listener) {
    if (typeof listener !== 'function') {
      return function () {};
    }
    listeners.push(listener);
    return function () {
      var index = listeners.indexOf(listener);
      if (index !== -1) {
        listeners.splice(index, 1);
      }
    };
  }

  function t(zh, en) {
    return state.lang === 'en' ? en : zh;
  }

  function setLanguage(lang, options) {
    return set('lang', lang === 'en' ? 'en' : 'zh', options);
  }

  function localized(item, base) {
    if (!item) {
      return '';
    }
    var key = base + '_' + (state.lang === 'en' ? 'en' : 'zh');
    if (Object.prototype.hasOwnProperty.call(item, key)) {
      return item[key];
    }
    return item[base] || item[base + '_zh'] || '';
  }

  function replaceQuery(patch) {
    var next = {};
    var current = readQuery();
    Object.keys(current).forEach(function (key) {
      next[key] = current[key];
    });
    Object.keys(patch || {}).forEach(function (key) {
      var value = patch[key];
      if (value === null || value === undefined || value === '') {
        delete next[key];
      } else {
        next[key] = value;
      }
    });
    var parts = [];
    Object.keys(next).forEach(function (key) {
      parts.push(encodeURIComponent(key) + '=' + encodeURIComponent(next[key]));
    });
    if (global.history && global.history.replaceState) {
      try {
        global.history.replaceState(null, '', global.location.pathname + (parts.length ? '?' + parts.join('&') : '') + global.location.hash);
      } catch (error) {
        /* Browsers can restrict history updates for local file previews. */
      }
    }
    return parts.length ? '?' + parts.join('&') : '';
  }

  var api = {
    init: init,
    get: get,
    set: set,
    subscribe: subscribe,
    translateDom: translateDom,
    setLanguage: setLanguage,
    t: t,
    localized: localized,
    readQuery: readQuery,
    replaceQuery: replaceQuery,
    storageKey: LANG_KEY
  };

  init();
  if (global.document) {
    translateDom();
    if (global.document.readyState === 'loading') {
      global.document.addEventListener('DOMContentLoaded', function () {
        translateDom();
      });
    }
  }

  FM.state = api;
  global.FMState = api;

})(window);
