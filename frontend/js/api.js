(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};
  var FEEDBACK_KEY = 'fin_metric_feedback_local';
  var DEFAULTS = {
    timeout: 4500,
    limit: 0
  };

  function apiBase() {
    if (global.FM_CONFIG && global.FM_CONFIG.apiBase) {
      return String(global.FM_CONFIG.apiBase).replace(/\/$/, '');
    }
    return '/api/v1';
  }

  function createError(message, code, status) {
    var error = new Error(message);
    error.code = code || 'request_failed';
    error.status = status || 0;
    return error;
  }

  function fallback() {
    return global.FM_FALLBACK_DATA || { indicators: [], cases: [] };
  }

  function indicators() {
    return fallback().indicators || [];
  }

  function cases() {
    return fallback().cases || [];
  }

  function isObject(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }

  function normalizeItems(payload) {
    if (Array.isArray(payload)) {
      return { items: payload, total: payload.length };
    }
    if (!isObject(payload)) {
      return { items: [], total: 0 };
    }
    if (Array.isArray(payload.items)) {
      return { items: payload.items, total: typeof payload.total === 'number' ? payload.total : payload.items.length };
    }
    if (Array.isArray(payload.data)) {
      return { items: payload.data, total: typeof payload.total === 'number' ? payload.total : payload.data.length };
    }
    if (isObject(payload.data)) {
      if (Array.isArray(payload.data.items)) {
        return {
          items: payload.data.items,
          total: typeof payload.data.total === 'number' ? payload.data.total : payload.data.items.length
        };
      }
      return { items: [payload.data], total: 1 };
    }
    return { items: [payload], total: 1 };
  }

  function unwrap(payload) {
    if (isObject(payload) && isObject(payload.data) && !Array.isArray(payload.data)) {
      return payload.data;
    }
    return payload;
  }

  function queryString(params) {
    var parts = [];
    Object.keys(params || {}).forEach(function (key) {
      var value = params[key];
      if (value === null || value === undefined || value === '' || value === 'all') {
        return;
      }
      parts.push(encodeURIComponent(key) + '=' + encodeURIComponent(value));
    });
    return parts.length ? '?' + parts.join('&') : '';
  }

  function request(path, options) {
    options = options || {};
    if (typeof global.fetch !== 'function') {
      return Promise.reject(createError('此瀏覽器不支援 fetch，已使用本地資料', 'fetch_unavailable', 0));
    }
    var timeout = options.timeout || DEFAULTS.timeout;
    var requestOptions = {
      method: options.method || 'GET',
      headers: {
        Accept: 'application/json'
      }
    };
    if (options.body !== undefined) {
      requestOptions.headers['Content-Type'] = 'application/json';
      requestOptions.body = JSON.stringify(options.body);
    }

    var timer;
    var timeoutPromise = new Promise(function (resolve, reject) {
      timer = setTimeout(function () {
        reject(createError('請求逾時，已使用本地資料', 'timeout', 0));
      }, timeout);
    });
    var fetchPromise = global.fetch(apiBase() + path, requestOptions).then(function (response) {
      return response.text().then(function (text) {
        var payload = null;
        if (text) {
          try {
            payload = JSON.parse(text);
          } catch (error) {
            payload = null;
          }
        }
        if (!response.ok) {
          var message = payload && (payload.message || payload.detail) ? (payload.message || payload.detail) : '請求失敗';
          throw createError(String(message), 'http_error', response.status);
        }
        return payload;
      });
    });

    return Promise.race([fetchPromise, timeoutPromise]).then(function (payload) {
      clearTimeout(timer);
      return payload;
    }, function (error) {
      clearTimeout(timer);
      throw error;
    });
  }

  function matchesText(item, query) {
    if (!query) {
      return true;
    }
    var needle = String(query).toLowerCase();
    var haystack = [
      item.id,
      item.slug,
      item.abbr,
      item.name_zh,
      item.name_en,
      item.title_zh,
      item.title_en,
      item.subtitle_zh,
      item.subtitle_en,
      item.definition_zh,
      item.definition_en,
      (item.ui && item.ui.tags ? item.ui.tags.join(' ') : '')
    ].join(' ').toLowerCase();
    return haystack.indexOf(needle) !== -1;
  }

  var STANDARD_ALIASES = {
    '官方統計口徑': 'official',
    '行業披露口徑': 'sector',
    '市場數據口徑': 'market'
  };

  function standardMatches(item, standard) {
    var standards = (item.accounting_notes && item.accounting_notes.standards) || [];
    if (Array.isArray(standards) && standards.indexOf(standard) !== -1) {
      return true;
    }
    return standards.some(function (value) {
      return STANDARD_ALIASES[value] === standard;
    });
  }

  function deriveValuationGroup(item) {
    if (item.valuation_group) {
      return item.valuation_group;
    }
    var id = String(item.id || item.slug || '').toLowerCase();
    if (id === 'pe' || id.indexOf('-pe') !== -1) {
      return 'pe';
    }
    if (id === 'pb' || id.indexOf('-pb') !== -1) {
      return 'pb';
    }
    if (id.indexOf('ev-ebitda') !== -1 || id.indexOf('enterprise') !== -1) {
      return 'ev';
    }
    if (id.indexOf('dividend') !== -1 || id.indexOf('yield') !== -1) {
      return 'yield';
    }
    return 'other';
  }

  function filterIndicators(list, params) {
    params = params || {};
    var filtered = list.filter(function (item) {
      if (params.category && params.category !== 'all' && item.category !== params.category) {
        return false;
      }
      if (params.category === 'sector' && params.sector && params.sector !== 'all') {
        return (item.sector_tags || []).indexOf(params.sector) !== -1;
      }
      if (params.category !== 'sector' && params.sector && params.sector !== 'all') {
        if ((item.sector_tags || []).indexOf(params.sector) === -1) {
          return false;
        }
      }
      if (params.type && params.type !== 'all' && (item.indicator_types || []).indexOf(params.type) === -1) {
        return false;
      }
      if (params.frequency && params.frequency !== 'all' && item.frequency !== params.frequency) {
        return false;
      }
      if (params.group && params.group !== 'all' && deriveValuationGroup(item) !== params.group) {
        return false;
      }
      if (params.standard && params.standard !== 'all' && !standardMatches(item, params.standard)) {
        return false;
      }
      if (params.q && !matchesText(item, params.q)) {
        return false;
      }
      return true;
    });
    var limit = Number(params.limit);
    if (limit > 0) {
      filtered = filtered.slice(0, limit);
    }
    return filtered;
  }

  function localIndicators(params, reason) {
    var items = filterIndicators(indicators(), params);
    return {
      items: items,
      total: items.length,
      source: 'local',
      reason: reason || 'api_unavailable'
    };
  }

  function getIndicators(params) {
    var query = queryString(params || {});
    return request('/indicators' + query, { timeout: (params && params.timeout) || DEFAULTS.timeout }).then(function (payload) {
      var result = normalizeItems(payload);
      result.source = 'api';
      return result;
    }, function (error) {
      return localIndicators(params || {}, error.message);
    });
  }

  function getIndicator(id) {
    return request('/indicators/' + encodeURIComponent(id)).then(function (payload) {
      var result = unwrap(payload);
      if (isObject(result) && isObject(result.item)) {
        result = result.item;
      }
      result.source = 'api';
      return result;
    }, function (error) {
      var found = null;
      indicators().some(function (item) {
        if (item.id === id) {
          found = item;
          return true;
        }
        return false;
      });
      if (!found) {
        throw createError('找不到指標：' + id, 'indicator_not_found', 404);
      }
      var copy = JSON.parse(JSON.stringify(found));
      copy.source = 'local';
      return copy;
    });
  }

  function getCases(type) {
    var query = type && type !== 'all' ? '?type=' + encodeURIComponent(type) : '';
    return request('/cases' + query).then(function (payload) {
      var result = normalizeItems(payload);
      result.source = 'api';
      return result;
    }, function () {
      var items = cases().filter(function (item) {
        return !type || type === 'all' || item.type === type;
      });
      return { items: items, total: items.length, source: 'local' };
    });
  }

  function calculateLocally(indicator, payload) {
    var expression = indicator && indicator.formula && indicator.formula.expression;
    if (!expression) {
      throw createError('此指標尚未提供公式', 'missing_formula', 422);
    }
    var inputs = payload && payload.inputs ? payload.inputs : {};
    var check = FM.utils.formula.validateExpression(expression);
    if (!check.valid) {
      throw createError(check.message, 'invalid_formula', 422);
    }
    var declared = indicator.inputs || [];
    declared.forEach(function (input) {
      if (input.required && (inputs[input.key] === undefined || inputs[input.key] === null || inputs[input.key] === '')) {
        throw createError('請填寫必填欄位：' + (input.label_zh || input.key), 'missing_input', 422);
      }
      if (inputs[input.key] !== undefined && inputs[input.key] !== '' && !isFinite(Number(inputs[input.key]))) {
        throw createError('輸入不是有效數值：' + (input.label_zh || input.key), 'invalid_input', 422);
      }
    });
    (indicator.validation || []).forEach(function (rule) {
      if (!rule || rule.type !== 'greater_than') {
        return;
      }
      var left = Number(inputs[rule.left]);
      var right = typeof rule.right === 'number' ? rule.right : Number(inputs[rule.right]);
      if (isFinite(left) && isFinite(right) && !(left > right)) {
        var message = (payload && payload.language === 'en') ? rule.message_en : rule.message_zh;
        throw createError(message || '輸入不符合指標條件', 'validation_error', 422);
      }
    });
    var raw;
    try {
      raw = FM.utils.formula.evaluateExpression(expression, inputs);
    } catch (error) {
      throw createError(error.message, 'calculation_error', 422);
    }
    var output = indicator.output || {};
    var precision = typeof output.precision === 'number' ? output.precision : 2;
    var rendered = raw;
    if (output.unit !== 'ratio') {
      rendered = Number(raw.toFixed(precision));
    } else {
      rendered = raw;
    }
    var labels = payload.language === 'en'
      ? { formula: 'Formula', substitute: 'Substitution' }
      : { formula: '公式', substitute: '代入' };
    var localSteps = FM.utils.formula.buildSteps(expression, inputs, labels);
    return {
      result: rendered,
      raw_result: raw,
      unit: output.unit || 'number',
      currency: output.currency || '',
      steps: localSteps,
      formula_version: indicator.version || '1.0',
      source: 'local'
    };
  }

  function calculate(payload) {
    payload = payload || {};
    return request('/calculate', { method: 'POST', body: payload }).then(function (response) {
      var result = unwrap(response);
      result.source = 'api';
      return result;
    }, function () {
      var target = null;
      indicators().some(function (item) {
        if (item.id === payload.indicator_id) {
          target = item;
          return true;
        }
        return false;
      });
      if (!target) {
        throw createError('找不到指標：' + payload.indicator_id, 'indicator_not_found', 404);
      }
      return calculateLocally(target, payload);
    });
  }

  function readLocalFeedback() {
    try {
      var raw = global.localStorage.getItem(FEEDBACK_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  function storeLocalFeedback(payload) {
    var list = readLocalFeedback();
    list.unshift({
      type: payload.type,
      indicator: payload.indicator || '',
      content: payload.content,
      contact: payload.contact || '',
      language: payload.language || 'zh',
      created_at: payload.created_at || new Date().toISOString()
    });
    list = list.slice(0, 20);
    try {
      global.localStorage.setItem(FEEDBACK_KEY, JSON.stringify(list));
    } catch (error) {
      /* The page still reports a local store attempt. */
    }
    return list.length;
  }

  function submitFeedback(payload) {
    return request('/feedback', { method: 'POST', body: payload }).then(function (response) {
      var result = unwrap(response) || { ok: true };
      result.source = 'api';
      return result;
    }, function () {
      var stored = storeLocalFeedback(payload || {});
      return { ok: true, source: 'local', stored: stored };
    });
  }

  var api = {
    base: apiBase,
    request: request,
    getIndicators: getIndicators,
    getIndicator: getIndicator,
    getCases: getCases,
    calculate: calculate,
    submitFeedback: submitFeedback,
    localFeedback: readLocalFeedback,
    filterIndicators: filterIndicators,
    fallback: fallback
  };

  FM.api = api;
  global.FMApi = api;

})(window);
