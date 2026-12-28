(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};
  var state = FM.state;
  var FEATURE_KEY = 'fm_feature_flags';

  function byId(id) {
    return global.document.getElementById(id);
  }

  function t(zh, en) {
    return state.t(zh, en);
  }

  function updateTitle() {
    global.document.title = t(FM.config.navigation.site.title_zh, FM.config.navigation.site.title_en) + ' · ' +
      t('設定', 'Settings');
  }

  function status(text) {
    var node = byId('settings-status');
    if (!node) {
      return;
    }
    node.textContent = text;
    node.classList.add('is-visible');
  }

  function saveFeatureSnapshot() {
    try {
      global.localStorage.setItem(FEATURE_KEY, JSON.stringify(FM.config.featureFlags.snapshot()));
    } catch (error) {
      /* Storage is optional. */
    }
  }

  function sync() {
    var current = state.get();
    Array.prototype.forEach.call(global.document.querySelectorAll('[data-setting-lang]'), function (button) {
      button.classList.toggle('is-active', button.getAttribute('data-setting-lang') === current.lang);
      button.setAttribute('aria-pressed', String(button.getAttribute('data-setting-lang') === current.lang));
    });
    Array.prototype.forEach.call(global.document.querySelectorAll('[data-setting-layout]'), function (button) {
      button.classList.toggle('is-active', button.getAttribute('data-setting-layout') === current.layout);
      button.setAttribute('aria-pressed', String(button.getAttribute('data-setting-layout') === current.layout));
    });
    Array.prototype.forEach.call(global.document.querySelectorAll('[data-setting-feature]'), function (input) {
      input.checked = FM.config.featureFlags.isEnabled(input.getAttribute('data-setting-feature'));
    });
  }

  function bind() {
    Array.prototype.forEach.call(global.document.querySelectorAll('[data-setting-lang]'), function (button) {
      button.addEventListener('click', function () {
        state.setLanguage(button.getAttribute('data-setting-lang'));
        sync();
        status(t('已儲存', 'Saved'));
      });
    });
    Array.prototype.forEach.call(global.document.querySelectorAll('[data-setting-layout]'), function (button) {
      button.addEventListener('click', function () {
        state.set('layout', button.getAttribute('data-setting-layout'));
        sync();
        status(t('已儲存', 'Saved'));
      });
    });
    Array.prototype.forEach.call(global.document.querySelectorAll('[data-setting-feature]'), function (input) {
      input.addEventListener('change', function () {
        FM.config.featureFlags.set(input.getAttribute('data-setting-feature'), input.checked, 'settings');
        saveFeatureSnapshot();
        sync();
        status(t('已儲存', 'Saved'));
      });
    });
    var reset = byId('settings-reset');
    if (reset) {
      reset.addEventListener('click', function () {
        ['fm_lang', 'fm_layout', FEATURE_KEY].forEach(function (key) {
          try {
            global.localStorage.removeItem(key);
          } catch (error) {
            /* Storage is optional. */
          }
        });
        global.location.reload();
      });
    }
  }

  function boot() {
    if (global.document.body && global.document.body.getAttribute('data-page') !== 'settings') {
      return;
    }
    sync();
    bind();
    updateTitle();
    state.subscribe(function (next, changedKey) {
      if (changedKey === 'lang' || changedKey === 'layout') {
        sync();
        if (changedKey === 'lang') {
          updateTitle();
        }
      }
    });
    global.document.addEventListener('fm:feature-flags-change', function () {
      sync();
    });
  }

  if (global.document.readyState === 'loading') {
    global.document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  FM.pages = FM.pages || {};
  FM.pages.settings = { init: boot };
})(window);
