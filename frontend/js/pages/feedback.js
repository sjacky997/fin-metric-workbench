(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};
  var state = FM.state;
  var submitting = false;

  function isPage() {
    return global.document.body && global.document.body.getAttribute('data-page') === 'feedback';
  }

  function t(zh, en) {
    return state.t(zh, en);
  }

  function byId(id) {
    return global.document.getElementById(id);
  }

  function updateTitle() {
    global.document.title = t(FM.config.navigation.site.title_zh, FM.config.navigation.site.title_en) + ' · ' +
      t(FM.config.navigation.pageTitles.feedback.zh, FM.config.navigation.pageTitles.feedback.en);
  }

  function setStatus(message, type) {
    var node = byId('feedback-status');
    if (!node) {
      return;
    }
    node.textContent = message || '';
    node.className = 'status-message' + (type ? ' is-' + type : '');
  }

  function showFieldErrors(errors) {
    var fields = ['type', 'content', 'indicator', 'contact'];
    var first = null;
    fields.forEach(function (key) {
      var input = byId('feedback-' + key);
      var errorNode = global.document.querySelector('[data-feedback-error="' + key + '"]');
      var message = errors[key] || '';
      if (errorNode) {
        errorNode.textContent = message;
      }
      if (input) {
        if (message) {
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
  }

  function validate() {
    var type = byId('feedback-type').value;
    var content = byId('feedback-content').value.trim();
    var indicator = byId('feedback-indicator').value.trim();
    var contact = byId('feedback-contact').value.trim();
    var errors = {};
    if (!type) {
      errors.type = t('請選擇反饋類型。', 'Choose a feedback type.');
    }
    if (content.length < 5) {
      errors.content = t('內容至少需要 5 個字元。', 'Enter at least 5 characters.');
    } else if (content.length > 1000) {
      errors.content = t('內容不可超過 1000 個字元。', 'Keep the content within 1,000 characters.');
    }
    if (indicator.length > 100) {
      errors.indicator = t('相關指標欄位過長。', 'The indicator reference is too long.');
    }
    if (contact.length > 200) {
      errors.contact = t('聯絡方式欄位過長。', 'The contact field is too long.');
    }
    return {
      errors: errors,
      payload: {
        type: type,
        indicator: indicator,
        content: content,
        contact: contact,
        language: state.get().lang,
        created_at: new Date().toISOString()
      }
    };
  }

  function updateCount() {
    var content = byId('feedback-content');
    var count = byId('feedback-count');
    if (!content || !count) {
      return;
    }
    var length = content.value.length;
    count.textContent = length + ' / 1000';
    count.classList.toggle('is-near-limit', length > 900);
  }

  function setSubmitting(value) {
    submitting = value;
    var button = byId('feedback-submit');
    if (!button) {
      return;
    }
    button.disabled = value;
    button.textContent = value
      ? t('提交中…', 'Sending…')
      : t('提交反饋', 'Send feedback');
  }

  function boot() {
    if (!isPage()) {
      return;
    }
    updateTitle();
    var form = byId('feedback-form');
    var content = byId('feedback-content');
    var indicator = byId('feedback-indicator');
    if (indicator) {
      var query = state.readQuery();
      if (query.indicator) {
        indicator.value = query.indicator;
      }
    }
    if (content) {
      content.addEventListener('input', updateCount);
    }
    if (form) {
      form.addEventListener('input', function (event) {
        var target = event.target;
        if (!target) {
          return;
        }
        var key = target.id && target.id.indexOf('feedback-') === 0 ? target.id.slice('feedback-'.length) : '';
        if (key) {
          var errorNode = global.document.querySelector('[data-feedback-error="' + key + '"]');
          if (errorNode) {
            errorNode.textContent = '';
          }
          target.removeAttribute('aria-invalid');
        }
        setStatus('', '');
      });
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        if (submitting) {
          return;
        }
        var result = validate();
        showFieldErrors(result.errors);
        if (Object.keys(result.errors).length) {
          setStatus(t('請檢查表單欄位。', 'Check the form fields.'), 'error');
          return;
        }
        setStatus('', '');
        setSubmitting(true);
        FM.api.submitFeedback(result.payload).then(function (response) {
          setSubmitting(false);
          form.reset();
          updateCount();
          setStatus(
            response && response.source === 'local'
              ? t('未能連接後端，反饋已暫存於本地（最多保留最近 20 筆）。', 'The API is unavailable; feedback was saved locally (up to 20 recent entries).')
              : t('已收到你的反饋，謝謝。', 'Your feedback has been received. Thank you.'),
            'success'
          );
        }, function (error) {
          setSubmitting(false);
          setStatus(error && error.message ? error.message : t('提交失敗，請稍後再試。', 'The feedback could not be sent. Please try again.'), 'error');
        });
      });
    }
    updateCount();
    state.subscribe(function (next, changedKey) {
      if (changedKey === 'lang') {
        updateTitle();
        if (!submitting) {
          setSubmitting(false);
        }
        updateCount();
      }
    });
  }

  if (global.document.readyState === 'loading') {
    global.document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  FM.pages = FM.pages || {};
  FM.pages.feedback = {
    init: function () {
      boot();
    }
  };
  global.FMFeedback = FM.pages.feedback;

})(window);
