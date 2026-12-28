(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};

  function esc(value) {
    return FM.utils && FM.utils.format ? FM.utils.format.escapeHtml(value) : String(value || '');
  }

  function lang() {
    return FM.state && FM.state.get ? FM.state.get().lang : 'zh';
  }

  function standardLabel(standard, language) {
    if (language !== 'en') {
      return standard;
    }
    var labels = {
      '官方統計口徑': 'Official statistical methodology',
      '行業披露口徑': 'Sector disclosure basis',
      '市場數據口徑': 'Market data basis',
      'official': 'Official statistical methodology',
      'sector': 'Sector disclosure basis',
      'market': 'Market data basis'
    };
    return labels[standard] || standard;
  }

  function lhsOf(indicator, language) {
    var formula = (indicator && indicator.formula) || {};
    var explicit = language === 'en' ? formula.lhs_en : formula.lhs_zh;
    if (explicit) {
      return explicit;
    }
    if (indicator && indicator.abbr) {
      return indicator.abbr;
    }
    var title = indicator ? (language === 'en' ? indicator.title_en : indicator.title_zh) : '';
    return title ? String(title).split('·')[0].trim() : '';
  }

  function renderHtml(indicator, options) {
    options = options || {};
    var language = lang();
    var formula = (indicator && indicator.formula) || {};
    var expression = formula.expression || '';
    var pretty = FM.utils.formula.prettifyExpression(expression);
    var lhs = lhsOf(indicator, language);
    var displayExpression = formula.display || (lhs ? lhs + ' = ' + pretty : pretty);
    var copyExpression = lhs ? lhs + ' = ' + expression : expression;
    var latex = formula.latex || '';
    var logic = language === 'en' ? formula.logic_desc_en : formula.logic_desc_zh;
    var edge = language === 'en' ? formula.edge_cases_en : formula.edge_cases_zh;
    var notes = (indicator && indicator.accounting_notes) || {};
    var adjustment = language === 'en' ? notes.adjustment_en : notes.adjustment_zh;
    var standards = Array.isArray(notes.standards) ? notes.standards : [];
    var standardHtml = standards.length
      ? '<div class="standard-list">' + standards.map(function (standard) {
        return '<span class="standard-chip">' + esc(standardLabel(standard, language)) + '</span>';
      }).join('') + '</div>'
      : '';
    var showAccounting = options.accounting !== false;
    var copyLabel = language === 'en' ? 'Copy formula' : '複製公式';
    return '' +
      '<section class="formula-card">' +
        '<div class="section-heading">' +
          '<h2>' + (language === 'en' ? 'Formula and methodology' : '公式與口徑') + '</h2>' +
          (expression ? '<button type="button" class="btn btn--ghost btn--sm" data-copy-formula data-copy-text="' + esc(copyExpression) + '">' + esc(copyLabel) + '</button>' : '') +
        '</div>' +
        (expression
          ? '<div class="formula-expression" role="textbox" aria-readonly="true">' + esc(displayExpression) + '</div>'
          : '<p class="muted-text">' + (language === 'en' ? 'No formula is available for this indicator yet.' : '此指標尚未提供公式。') + '</p>') +
        (logic
          ? '<div class="formula-block"><h3>' + (language === 'en' ? 'How to read it' : '計算邏輯') + '</h3><p>' + esc(logic) + '</p></div>'
          : '') +
        (edge
          ? '<div class="formula-block"><h3>' + (language === 'en' ? 'Edge cases' : '邊界條件') + '</h3><p>' + esc(edge) + '</p></div>'
          : '') +
        (showAccounting
          ? '<div class="formula-block formula-block--accounting"><h3>' + (language === 'en' ? 'Accounting basis' : '會計口徑') + '</h3>' +
            (adjustment ? '<p>' + esc(adjustment) + '</p>' : '') + standardHtml + '</div>'
          : '') +
        (latex
          ? '<details class="formula-latex"><summary>' + (language === 'en' ? 'LaTeX source' : 'LaTeX 原始碼') + '</summary>' +
            '<code>' + esc(latex) + '</code></details>'
          : '') +
      '</section>';
  }

  function copyText(text) {
    if (global.navigator && global.navigator.clipboard && global.navigator.clipboard.writeText) {
      return global.navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var textarea = global.document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', 'readonly');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        global.document.body.appendChild(textarea);
        textarea.select();
        var ok = global.document.execCommand && global.document.execCommand('copy');
        global.document.body.removeChild(textarea);
        if (ok) {
          resolve();
        } else {
          reject(new Error('copy failed'));
        }
      } catch (error) {
        reject(error);
      }
    });
  }

  function bind(container) {
    if (!container || container.dataset.fmFormulaBound === '1') {
      return;
    }
    container.dataset.fmFormulaBound = '1';
    container.addEventListener('click', function (event) {
      var button = event.target && event.target.closest ? event.target.closest('[data-copy-formula]') : null;
      if (!button) {
        return;
      }
      var text = button.getAttribute('data-copy-text') || '';
      var language = lang();
      var original = button.textContent;
      copyText(text).then(function () {
        button.textContent = language === 'en' ? 'Copied' : '已複製';
        button.classList.add('is-copied');
        global.setTimeout(function () {
          button.textContent = original;
          button.classList.remove('is-copied');
        }, 1600);
      }, function () {
        button.textContent = language === 'en' ? 'Copy failed' : '複製失敗';
        global.setTimeout(function () {
          button.textContent = original;
        }, 1600);
      });
    });
  }

  function mount(container, indicator, options) {
    if (!container) {
      return;
    }
    container.innerHTML = renderHtml(indicator, options);
    bind(container);
  }

  var api = {
    renderHtml: renderHtml,
    mount: mount,
    bind: bind
  };

  FM.components = FM.components || {};
  FM.components.formulaView = api;
  global.FMFormulaView = api;

})(window);
