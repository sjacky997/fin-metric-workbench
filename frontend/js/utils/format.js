(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};

  var UNIT_LABELS = {
    number: { zh: '數值', en: 'Number' },
    currency: { zh: '金額', en: 'Amount' },
    percent: { zh: '%', en: '%' },
    times: { zh: '倍', en: '×' },
    ratio: { zh: '比率', en: 'Ratio' }
  };

  var CURRENCY_SYMBOLS = {
    USD: '$',
    CNY: '¥',
    HKD: 'HK$',
    EUR: '€',
    GBP: '£',
    JPY: '¥'
  };

  function localeTag(lang) {
    return lang === 'en' ? 'en-US' : 'zh-HK';
  }

  function isNumeric(value) {
    return value !== null && value !== '' && typeof value !== 'boolean' && isFinite(Number(value));
  }

  function escapeHtml(value) {
    return String(value === null || value === undefined ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatNumber(value, precision, lang) {
    if (!isNumeric(value)) {
      return '—';
    }
    var digits = typeof precision === 'number' ? precision : 2;
    var number = Number(value);
    try {
      return new Intl.NumberFormat(localeTag(lang), {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits
      }).format(number);
    } catch (error) {
      return number.toFixed(digits);
    }
  }

  function formatPercent(value, precision, lang) {
    if (!isNumeric(value)) {
      return '—';
    }
    return formatNumber(value, typeof precision === 'number' ? precision : 2, lang) + '%';
  }

  function formatTimes(value, precision, lang) {
    if (!isNumeric(value)) {
      return '—';
    }
    return formatNumber(value, typeof precision === 'number' ? precision : 2, lang) + '×';
  }

  function formatRatio(value, precision, lang) {
    if (!isNumeric(value)) {
      return '—';
    }
    return formatNumber(value, typeof precision === 'number' ? precision : 2, lang);
  }

  function formatCurrency(value, precision, lang, currency) {
    if (!isNumeric(value)) {
      return '—';
    }
    var digits = typeof precision === 'number' ? precision : 2;
    var code = currency || 'USD';
    try {
      return new Intl.NumberFormat(localeTag(lang), {
        style: 'currency',
        currency: code,
        minimumFractionDigits: digits,
        maximumFractionDigits: digits
      }).format(Number(value));
    } catch (error) {
      var symbol = CURRENCY_SYMBOLS[code] || code + ' ';
      return symbol + formatNumber(value, digits, lang);
    }
  }

  function unitLabel(unit, lang) {
    var item = UNIT_LABELS[unit] || UNIT_LABELS.number;
    return lang === 'en' ? item.en : item.zh;
  }

  function formatByUnit(value, unit, precision, lang, currency) {
    if (unit === 'percent') {
      return formatPercent(value, precision, lang);
    }
    if (unit === 'times') {
      return formatTimes(value, precision, lang);
    }
    if (unit === 'currency') {
      return formatCurrency(value, precision, lang, currency);
    }
    if (unit === 'ratio') {
      return formatRatio(value, precision, lang);
    }
    return formatNumber(value, precision, lang);
  }

  function formatDate(value, lang) {
    if (!value) {
      return '—';
    }
    var date = new Date(value);
    if (isNaN(date.getTime())) {
      return String(value);
    }
    try {
      return new Intl.DateTimeFormat(localeTag(lang), {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      }).format(date);
    } catch (error) {
      return date.toISOString().slice(0, 10);
    }
  }

  function formatText(value, maxLength) {
    var text = String(value === null || value === undefined ? '' : value).trim();
    if (!maxLength || text.length <= maxLength) {
      return text;
    }
    return text.slice(0, maxLength - 1).replace(/\s+\S*$/, '') + '…';
  }

  var api = {
    isNumeric: isNumeric,
    escapeHtml: escapeHtml,
    formatNumber: formatNumber,
    formatPercent: formatPercent,
    formatTimes: formatTimes,
    formatRatio: formatRatio,
    formatCurrency: formatCurrency,
    formatByUnit: formatByUnit,
    formatDate: formatDate,
    formatText: formatText,
    unitLabel: unitLabel
  };

  FM.utils = FM.utils || {};
  FM.utils.format = api;
  global.FMFormat = api;

})(window);
