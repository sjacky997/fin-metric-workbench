(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};
  var remembered = {};

  function esc(value) {
    return FM.utils && FM.utils.format ? FM.utils.format.escapeHtml(value) : String(value || '');
  }

  function lang() {
    return FM.state && FM.state.get ? FM.state.get().lang : 'zh';
  }

  function inputId(indicator, input) {
    return 'fm-input-' + String(indicator.id || 'indicator') + '-' + input.key;
  }

  function fieldHtml(indicator, input, value) {
    var language = lang();
    var id = inputId(indicator, input);
    var label = language === 'en' ? (input.label_en || input.key) : (input.label_zh || input.key);
    var placeholder = language === 'en' ? (input.placeholder_en || '') : (input.placeholder_zh || '');
    var unit = FM.utils.format.unitLabel(input.unit, language);
    var errorId = id + '-error';
    return '' +
      '<div class="field" data-field="' + esc(input.key) + '">' +
        '<label class="field__label" for="' + esc(id) + '">' + esc(label) +
          (input.required ? '<span class="field__required" aria-hidden="true"> *</span>' : '') +
        '</label>' +
        '<div class="field__control">' +
          '<input class="field__input" id="' + esc(id) + '" name="' + esc(input.key) + '" type="text" inputmode="decimal" autocomplete="off"' +
            ' data-input-key="' + esc(input.key) + '"' +
            ' placeholder="' + esc(placeholder) + '"' +
            ' value="' + esc(value || '') + '"' +
            ' aria-describedby="' + esc(errorId) + '"' +
            (input.required ? ' aria-required="true"' : '') +
          '>' +
          '<span class="field__unit">' + esc(unit) + '</span>' +
        '</div>' +
        '<p class="field__error" id="' + esc(errorId) + '" data-error-for="' + esc(input.key) + '" role="alert"></p>' +
      '</div>';
  }

  function render(container, indicator) {
    var language = lang();
    var inputs = (indicator && indicator.inputs) || [];
    var values = remembered[indicator.id] || {};
    var fields = inputs.map(function (input) {
      return fieldHtml(indicator, input, values[input.key]);
    }).join('');
    container.innerHTML = '' +
      '<form class="variable-form" data-fm-form="1" novalidate>' +
        '<div class="form-grid">' + fields + '</div>' +
        '<p class="form-status" data-form-status role="status" aria-live="polite"></p>' +
        '<div class="form-actions">' +
          '<button class="btn btn--primary" type="submit" data-submit-button>' +
            (language === 'en' ? 'Calculate' : '開始計算') +
          '</button>' +
          '<button class="btn btn--ghost" type="button" data-reset-button>' +
            (language === 'en' ? 'Reset' : '重設') +
          '</button>' +
        '</div>' +
      '</form>';
  }

  function collect(container) {
    var values = {};
    var inputs = container.querySelectorAll('[data-input-key]');
    Array.prototype.forEach.call(inputs, function (input) {
      values[input.getAttribute('data-input-key')] = input.value.trim();
    });
    return values;
  }

  function validate(indicator, values) {
    var language = lang();
    var errors = {};
    (indicator.inputs || []).forEach(function (input) {
      var value = values[input.key];
      if (input.required && (value === undefined || value === '')) {
        errors[input.key] = language === 'en' ? 'This field is required.' : '此欄位為必填。';
        return;
      }
      if (value !== undefined && value !== '' && !FM.utils.format.isNumeric(value)) {
        errors[input.key] = language === 'en' ? 'Enter a valid number.' : '請輸入有效數值。';
      }
    });
    return errors;
  }

  function showErrors(container, errors) {
    var first = null;
    var fields = container.querySelectorAll('[data-field]');
    Array.prototype.forEach.call(fields, function (field) {
      var key = field.getAttribute('data-field');
      var error = errors[key] || '';
      var errorNode = field.querySelector('[data-error-for]');
      var input = field.querySelector('[data-input-key]');
      field.classList.toggle('has-error', Boolean(error));
      if (errorNode) {
        errorNode.textContent = error;
      }
      if (input) {
        if (error) {
          input.setAttribute('aria-invalid', 'true');
          if (!first) {
            first = input;
          }
        } else {
          input.removeAttribute('aria-invalid');
        }
      }
    });
    if (first) {
      first.focus();
    }
    return Boolean(first);
  }

  function setFormStatus(container, message, type) {
    var node = container.querySelector('[data-form-status]');
    if (!node) {
      return;
    }
    node.textContent = message || '';
    node.classList.toggle('is-error', type === 'error');
  }

  function setSubmitting(container, submitting) {
    var form = container.querySelector('[data-fm-form]');
    var button = container.querySelector('[data-submit-button]');
    if (form) {
      form.setAttribute('aria-busy', String(submitting));
    }
    if (button) {
      button.disabled = submitting;
      button.textContent = submitting
        ? (lang() === 'en' ? 'Calculating…' : '計算中…')
        : (lang() === 'en' ? 'Calculate' : '開始計算');
    }
  }

  function remember(indicator, values) {
    remembered[indicator.id] = values || {};
  }

  function bind(container) {
    if (!container || container.dataset.fmVariableFormBound === '1') {
      return;
    }
    container.dataset.fmVariableFormBound = '1';
    container.addEventListener('input', function (event) {
      var input = event.target;
      if (!input || !input.getAttribute || !input.getAttribute('data-input-key')) {
        return;
      }
      var indicator = container._fmIndicator;
      if (indicator) {
        remember(indicator, collect(container));
      }
      var field = input.closest('[data-field]');
      if (field) {
        field.classList.remove('has-error');
        input.removeAttribute('aria-invalid');
        var errorNode = field.querySelector('[data-error-for]');
        if (errorNode) {
          errorNode.textContent = '';
        }
      }
      setFormStatus(container, '', '');
    });
    container.addEventListener('submit', function (event) {
      event.preventDefault();
      var indicator = container._fmIndicator;
      if (!indicator) {
        return;
      }
      var values = collect(container);
      var errors = validate(indicator, values);
      showErrors(container, errors);
      if (Object.keys(errors).length) {
        setFormStatus(container, lang() === 'en' ? 'Check the highlighted fields.' : '請檢查標示的欄位。', 'error');
        return;
      }
      remember(indicator, values);
      setFormStatus(container, '', '');
      setSubmitting(container, true);
      FM.api.calculate({
        indicator_id: indicator.id,
        inputs: values,
        language: lang()
      }).then(function (result) {
        setSubmitting(container, false);
        if (container._fmOptions && typeof container._fmOptions.onResult === 'function') {
          container._fmOptions.onResult(result, values);
        }
      }, function (error) {
        setSubmitting(container, false);
        var message = error && error.message ? error.message : (lang() === 'en' ? 'Calculation failed.' : '計算失敗。');
        setFormStatus(container, message, 'error');
        if (container._fmOptions && typeof container._fmOptions.onError === 'function') {
          container._fmOptions.onError(error, values);
        }
      });
    });
    container.addEventListener('click', function (event) {
      var reset = event.target && event.target.closest ? event.target.closest('[data-reset-button]') : null;
      if (!reset) {
        return;
      }
      var indicator = container._fmIndicator;
      if (!indicator) {
        return;
      }
      delete remembered[indicator.id];
      render(container, indicator);
      if (container._fmOptions && typeof container._fmOptions.onReset === 'function') {
        container._fmOptions.onReset();
      }
      var firstInput = container.querySelector('[data-input-key]');
      if (firstInput) {
        firstInput.focus();
      }
    });
  }

  function mount(container, indicator, options) {
    if (!container || !indicator) {
      return;
    }
    container._fmIndicator = indicator;
    container._fmOptions = options || {};
    render(container, indicator);
    bind(container);
  }

  function getRemembered(indicatorId) {
    return remembered[indicatorId] ? JSON.parse(JSON.stringify(remembered[indicatorId])) : {};
  }

  var api = {
    mount: mount,
    render: render,
    collect: collect,
    validate: validate,
    getRemembered: getRemembered
  };

  FM.components = FM.components || {};
  FM.components.variableForm = api;
  global.FMVariableForm = api;

})(window);
