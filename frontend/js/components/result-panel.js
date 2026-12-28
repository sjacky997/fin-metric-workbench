(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};

  function esc(value) {
    return FM.utils && FM.utils.format ? FM.utils.format.escapeHtml(value) : String(value || '');
  }

  function lang() {
    return FM.state && FM.state.get ? FM.state.get().lang : 'zh';
  }

  function outputOf(indicator, result) {
    var output = (indicator && indicator.output) || {};
    return {
      unit: (result && result.unit) || output.unit || 'number',
      precision: typeof output.precision === 'number' ? output.precision : 2,
      currency: (result && result.currency) || output.currency || '',
      suffix: lang() === 'en' ? (output.suffix_en || '') : (output.suffix_zh || '')
    };
  }

  function renderValue(result, indicator) {
    var output = outputOf(indicator, result);
    var language = lang();
    var value = result && result.result !== undefined ? result.result : result && result.value;
    var formatted = FM.utils.format.formatByUnit(value, output.unit, output.precision, language, output.currency);
    var suffix = output.suffix;
    if (suffix) {
      formatted += suffix;
    }
    var unitText = '';
    if (output.unit === 'ratio' && !suffix) {
      unitText = language === 'en' ? 'Ratio' : '比率';
    } else if (output.unit === 'number' && !suffix) {
      unitText = FM.utils.format.unitLabel('number', language);
    } else if (output.unit === 'currency' && !output.currency) {
      unitText = FM.utils.format.unitLabel('currency', language);
    }
    return {
      value: formatted,
      unit: unitText
    };
  }

  function stepHtml(steps) {
    if (!Array.isArray(steps) || !steps.length) {
      return '';
    }
    return '<ol class="result-steps">' + steps.map(function (step) {
      if (step && typeof step === 'object') {
        return '<li>' +
          (step.label ? '<span class="result-step__label">' + esc(step.label) + '</span>' : '') +
          '<span class="result-step__text">' + esc(step.text || '') + '</span>' +
          '</li>';
      }
      return '<li><span class="result-step__text">' + esc(step) + '</span></li>';
    }).join('') + '</ol>';
  }

  function renderHtml(result, indicator) {
    var language = lang();
    var output = renderValue(result, indicator);
    var title = language === 'en'
      ? (indicator.title_en || indicator.name_en || '')
      : (indicator.title_zh || indicator.name_zh || '');
    var source = result && result.source === 'local' ? 'local' : 'api';
    var sourceLabel = source === 'local'
      ? (language === 'en' ? 'Local example calculation' : '本地示例計算')
      : (language === 'en' ? 'API calculation' : 'API 計算');
    var statusText = source === 'local'
      ? (language === 'en'
        ? 'Local calculation: the API is unavailable, so the browser used the built-in formula.'
        : '本地計算：後端未連線，瀏覽器已使用內置公式計算。')
      : (language === 'en'
        ? 'API calculation: the FastAPI backend used the same formula, input validation, and precision as the local calculator.'
        : 'API 計算：由 FastAPI 後端使用與本地計算器相同的公式、輸入驗證與輸出精度計算。');
    var version = result && result.formula_version ? result.formula_version : (indicator.version || '1.0');
    var steps = stepHtml(result && result.steps);
    return '' +
      '<section class="result-panel" aria-live="polite">' +
        '<div class="result-panel__head">' +
          '<div>' +
            '<p class="eyebrow">' + (language === 'en' ? 'Result' : '計算結果') + '</p>' +
            '<h2 class="result-panel__title">' + esc(title) + '</h2>' +
          '</div>' +
          '<span class="status-pill status-pill--' + esc(source) + '">' + esc(sourceLabel) + '</span>' +
        '</div>' +
        '<div class="result-value" data-result-value>' +
          '<span class="result-value__number">' + esc(output.value) + '</span>' +
          (output.unit ? '<span class="result-value__unit">' + esc(output.unit) + '</span>' : '') +
        '</div>' +
        (statusText ? '<p class="status-message is-info">' + esc(statusText) + '</p>' : '') +
        (steps ? '<div class="result-steps-wrap"><h3>' + (language === 'en' ? 'Working' : '計算過程') + '</h3>' + steps + '</div>' : '') +
        '<dl class="result-meta">' +
          '<div><dt>' + (language === 'en' ? 'Formula version' : '公式版本') + '</dt><dd>' + esc(version) + '</dd></div>' +
          '<div><dt>' + (language === 'en' ? 'Source' : '計算來源') + '</dt><dd>' + esc(sourceLabel) + '</dd></div>' +
        '</dl>' +
      '</section>';
  }

  function idleHtml(indicator) {
    var language = lang();
    return '' +
      '<section class="result-panel result-panel--idle" aria-live="polite">' +
        '<div class="result-panel__head">' +
          '<div>' +
            '<p class="eyebrow">' + (language === 'en' ? 'Result' : '計算結果') + '</p>' +
            '<h2 class="result-panel__title">' + esc(language === 'en' ? 'Waiting for inputs' : '等待輸入') + '</h2>' +
          '</div>' +
        '</div>' +
        '<p class="status-message is-info">' +
          esc(language === 'en'
            ? 'Enter the values and press Calculate. The result and working will appear here.'
            : '輸入數值後按「開始計算」，結果與計算過程會顯示在這裡。') +
        '</p>' +
      '</section>';
  }

  function errorHtml(error, indicator) {
    var language = lang();
    var message = error && error.message ? error.message : (language === 'en' ? 'Calculation failed.' : '計算失敗。');
    return '' +
      '<section class="result-panel" aria-live="polite">' +
        '<div class="result-panel__head">' +
          '<div>' +
            '<p class="eyebrow">' + (language === 'en' ? 'Result' : '計算結果') + '</p>' +
            '<h2 class="result-panel__title">' + esc(indicator && (language === 'en' ? indicator.title_en : indicator.title_zh) || '') + '</h2>' +
          '</div>' +
        '</div>' +
        '<p class="status-message is-error">' + esc(message) + '</p>' +
      '</section>';
  }

  function render(container, result, indicator) {
    if (!container) {
      return;
    }
    if (!result) {
      container.innerHTML = idleHtml(indicator);
      return;
    }
    container.innerHTML = renderHtml(result, indicator);
  }

  function renderIdle(container, indicator) {
    if (container) {
      container.innerHTML = idleHtml(indicator);
    }
  }

  function renderError(container, error, indicator) {
    if (container) {
      container.innerHTML = errorHtml(error, indicator);
    }
  }

  var api = {
    render: render,
    renderHtml: renderHtml,
    renderIdle: renderIdle,
    renderError: renderError,
    html: {
      idle: idleHtml,
      error: errorHtml
    }
  };

  FM.components = FM.components || {};
  FM.components.resultPanel = api;
  global.FMResultPanel = api;

})(window);
