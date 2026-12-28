(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};
  var globalConfig = global.FM_CONFIG = global.FM_CONFIG || {};

  var DEFAULTS = {
    technical: true,
    macroLinkage: false,
    macroScenario: false,
    formulaSandbox: false,
    batchCalculation: false,
    macroRealtime: false,
    technicalPlugin: false,
    technicalFusion: false,
    sectorNotes: true
  };

  var COMPAT_KEYS = {
    macro_linkage: 'macroLinkage',
    macro_scenario: 'macroScenario',
    formula_sandbox: 'formulaSandbox',
    batch_calculation: 'batchCalculation',
    macro_realtime: 'macroRealtime',
    technical_plugin: 'technicalPlugin',
    technical_fusion: 'technicalFusion',
    sector_notes: 'sectorNotes'
  };

  var state = {};
  var STORAGE_KEY = 'fm_feature_flags';

  function normalizeName(name) {
    if (!name) {
      return '';
    }
    if (COMPAT_KEYS[name]) {
      return COMPAT_KEYS[name];
    }
    if (Object.prototype.hasOwnProperty.call(DEFAULTS, name)) {
      return name;
    }
    var lower = String(name).toLowerCase();
    if (COMPAT_KEYS[lower]) {
      return COMPAT_KEYS[lower];
    }
    var parts = lower.split(/[_-]+/);
    return parts[0] + parts.slice(1).map(function (part) {
      return part.charAt(0).toUpperCase() + part.slice(1);
    }).join('');
  }

  function toBoolean(value) {
    if (value === true || value === 1) {
      return true;
    }
    if (value === false || value === 0) {
      return false;
    }
    if (typeof value === 'string') {
      var text = value.toLowerCase();
      if (text === '1' || text === 'true' || text === 'on' || text === 'yes') {
        return true;
      }
      if (text === '0' || text === 'false' || text === 'off' || text === 'no') {
        return false;
      }
    }
    return Boolean(value);
  }

  function applyConfigOverrides() {
    var configured = globalConfig.featureFlags || {};
    Object.keys(configured).forEach(function (key) {
      var name = normalizeName(key);
      if (Object.prototype.hasOwnProperty.call(DEFAULTS, name)) {
        state[name] = toBoolean(configured[key]);
      }
    });
  }

  function parseQuery() {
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
      var key = decodeURIComponent(rawKey.replace(/\+/g, ' '));
      var value = decodeURIComponent(rawValue.replace(/\+/g, ' '));
      output[key] = value;
    });
    return output;
  }

  function emit(name, value, source) {
    var detail = {
      name: name,
      value: value,
      snapshot: snapshot(),
      source: source
    };
    if (typeof global.CustomEvent === 'function') {
      global.document.dispatchEvent(new global.CustomEvent('fm:feature-flags-change', { detail: detail }));
    }
  }

  function set(name, value, source) {
    var key = normalizeName(name);
    if (!Object.prototype.hasOwnProperty.call(DEFAULTS, key)) {
      return false;
    }
    var next = toBoolean(value);
    if (state[key] === next) {
      return false;
    }
    state[key] = next;
    emit(key, next, source || 'runtime');
    return true;
  }

  function reset() {
    state = {};
    Object.keys(DEFAULTS).forEach(function (key) {
      state[key] = DEFAULTS[key];
    });
  }

  function applyQueryOverrides() {
    var query = parseQuery();
    if (query.ff_reset === '1' || query.ff_reset === 'true') {
      reset();
      return;
    }
    Object.keys(query).forEach(function (key) {
      if (key.indexOf('ff_') === 0) {
        var name = normalizeName(key.slice(3));
        if (Object.prototype.hasOwnProperty.call(DEFAULTS, name)) {
          set(name, query[key], 'url');
        }
      }
    });
    if (query.ff) {
      String(query.ff).split(',').forEach(function (token) {
        token = token.trim();
        if (!token) {
          return;
        }
        var enabled = token.charAt(0) !== '!';
        var name = normalizeName(enabled ? token : token.slice(1));
        if (Object.prototype.hasOwnProperty.call(DEFAULTS, name)) {
          set(name, enabled, 'url');
        }
      });
    }
  }

  function applyStored() {
    try {
      var raw = global.localStorage ? global.localStorage.getItem(STORAGE_KEY) : null;
      var stored = raw ? JSON.parse(raw) : null;
      if (!stored || typeof stored !== 'object') {
        return;
      }
      Object.keys(stored).forEach(function (key) {
        var name = normalizeName(key);
        if (Object.prototype.hasOwnProperty.call(DEFAULTS, name)) {
          state[name] = toBoolean(stored[key]);
        }
      });
    } catch (error) {
      /* Stored preferences are optional. */
    }
  }

  function snapshot() {
    var copy = {};
    Object.keys(DEFAULTS).forEach(function (key) {
      copy[key] = Boolean(state[key]);
    });
    return copy;
  }

  function isEnabled(name) {
    var key = normalizeName(name);
    return Boolean(state[key]);
  }

  reset();
  applyConfigOverrides();
  applyStored();
  applyQueryOverrides();

  var api = {
    defaults: DEFAULTS,
    names: Object.keys(DEFAULTS),
    isEnabled: isEnabled,
    set: set,
    reset: function () {
      reset();
      applyConfigOverrides();
    },
    snapshot: snapshot,
    parseQuery: parseQuery
  };

  FM.config = FM.config || {};
  FM.config.featureFlags = api;
  global.FMFeatureFlags = api;

})(window);
