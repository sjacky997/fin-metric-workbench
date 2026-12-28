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

  function containsCjk(value) {
    return /[\u3400-\u9fff]/.test(String(value || ''));
  }

  function lhsOf(indicator, language) {
    var formula = (indicator && indicator.formula) || {};
    var explicit = formula.lhs_en || formula.lhs_zh;
    if (explicit && !containsCjk(explicit)) {
      return explicit;
    }
    if (indicator && indicator.abbr && !containsCjk(indicator.abbr)) {
      return indicator.abbr;
    }
    if (indicator) {
      var title = indicator.title_en || indicator.title_zh || '';
      var head = String(title).split('·')[0].trim();
      if (head && !containsCjk(head)) {
        return head;
      }
      var tail = String(title).split('·').pop().trim();
      if (tail && !containsCjk(tail)) {
        return tail;
      }
    }
    return '';
  }

  function unitLabel(unit, language) {
    var labels = {
      number: language === 'en' ? 'number' : '數值',
      currency: language === 'en' ? 'currency' : '貨幣',
      percent: language === 'en' ? '%' : '%',
      times: language === 'en' ? 'times' : '倍',
      ratio: language === 'en' ? 'ratio' : '比率'
    };
    return labels[unit] || unit || '';
  }

  function variableNote(input, language) {
    var explicit = language === 'en' ? input.note_en : input.note_zh;
    if (explicit) {
      return explicit;
    }
    var key = input.key || '';
    if (key === 'current_index') {
      return language === 'en'
        ? 'Current-period index value; use the same index, institution, base period, and period as the base index.'
        : '指數當期值；需與基期使用同一指數、同一機構、同一基期與同一期間。';
    }
    if (key === 'base_index') {
      return language === 'en'
        ? 'Base-period index value; use the same month last year for year-over-year change or the fixed base for a fixed-base comparison.'
        : '指數基期值；若計同比，使用去年同月；若計定基，使用固定基期。';
    }
    if (key.indexOf('current_') === 0) {
      return language === 'en'
        ? 'Current-period value; keep the period and accounting basis aligned with the comparison value.'
        : '本期（當期）數值；需與比較期使用同一期間與同一會計口徑。';
    }
    if (key.indexOf('prior_') === 0) {
      return language === 'en'
        ? 'Prior-period value; keep the period and accounting basis aligned with the current value.'
        : '上期（比較期）數值；需與本期使用同一期間與同一會計口徑。';
    }
    if (key.indexOf('base_') === 0) {
      return language === 'en'
        ? 'Base-period value used to calculate the relative change.'
        : '基期數值，用於計算相對變化。';
    }
    if (key.indexOf('average_') === 0) {
      return language === 'en'
        ? 'Average balance or average level over the same period.'
        : '同一期間的平均餘額或平均水準。';
    }
    if (key.slice(-5) === '_rate') {
      return language === 'en'
        ? 'Rate in percent; enter 5 for 5%.'
        : '百分比利率／比率；5 表示 5%。';
    }
    if (key.slice(-6) === '_price') {
      return language === 'en'
        ? 'Price; use the same currency and observation time as the other price inputs.'
        : '價格；需與其他價格輸入使用同一幣種與同一時點。';
    }
    if (key.slice(-7) === '_growth') {
      return language === 'en'
        ? 'Growth rate in percent; enter 5 for 5%.'
        : '增速百分比；5 表示 5%。';
    }
    return language === 'en'
      ? 'Enter a value with the same period, currency, and accounting basis as the other inputs.'
      : '請填入與其他輸入同一期間、同一幣種與同一會計口徑的數值。';
  }

  function variablesHtml(indicator, lhs, language) {
    var formula = (indicator && indicator.formula) || {};
    var inputs = (indicator && indicator.inputs) || [];
    if (!inputs.length) {
      return '';
    }
    var outputNote = language === 'en' ? formula.output_note_en : formula.output_note_zh;
    if (!outputNote) {
      outputNote = language === 'en'
        ? 'The value on the left-hand side of the formula; its unit is shown above.'
        : '公式左側的輸出值；單位見上方。';
    }
    var rows = '<tr><td><code>' + esc(lhs || 'output') + '</code><span class="variable-role">' +
      (language === 'en' ? 'output' : '輸出') + '</span></td><td>' +
      esc(language === 'en' ? (indicator.title_en || indicator.name_en) : (indicator.title_zh || indicator.name_zh)) +
      '</td><td>' + esc(unitLabel((indicator.output || {}).unit, language)) + '</td><td>' +
      esc(outputNote) + '</td></tr>';
    rows += inputs.map(function (input) {
      return '<tr><td><code>' + esc(input.key) + '</code></td><td>' +
        esc(language === 'en' ? (input.label_en || input.label_zh) : (input.label_zh || input.label_en)) +
        '</td><td>' + esc(unitLabel(input.unit, language)) + '</td><td>' +
        esc(variableNote(input, language)) + '</td></tr>';
    }).join('');
    return '<div class="formula-block formula-block--variables"><h3>' +
      (language === 'en' ? 'Formula factors' : '公式因子說明') + '</h3>' +
      '<div class="formula-variables-wrap"><table class="formula-variables">' +
      '<thead><tr><th>' + (language === 'en' ? 'Factor' : '因子') + '</th><th>' +
      (language === 'en' ? 'Name' : '名稱') + '</th><th>' + (language === 'en' ? 'Unit' : '單位') +
      '</th><th>' + (language === 'en' ? 'Meaning' : '說明') + '</th></tr></thead><tbody>' +
      rows + '</tbody></table></div></div>';
  }

  function renderHtml(indicator, options) {
    options = options || {};
    var language = lang();
    var formula = (indicator && indicator.formula) || {};
    var expression = formula.expression || '';
    var pretty = FM.utils.formula.prettifyExpression(expression);
    var lhs = lhsOf(indicator, language);
    var displayExpression = (formula.display && !containsCjk(formula.display)) ? formula.display : (lhs ? lhs + ' = ' + pretty : pretty);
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
        variablesHtml(indicator, lhs, language) +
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
