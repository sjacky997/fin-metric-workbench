(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};
  var instances = [];
  var listening = false;

  function lang() {
    return FM.state && FM.state.get ? FM.state.get().lang : 'zh';
  }

  function icon(name) {
    if (name === 'list') {
      return '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">' +
        '<rect x="3" y="4" width="14" height="2" rx="1" fill="currentColor"/>' +
        '<rect x="3" y="9" width="14" height="2" rx="1" fill="currentColor"/>' +
        '<rect x="3" y="14" width="14" height="2" rx="1" fill="currentColor"/>' +
        '</svg>';
    }
    return '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">' +
      '<rect x="3" y="3" width="6" height="6" rx="1.5" fill="currentColor"/>' +
      '<rect x="11" y="3" width="6" height="6" rx="1.5" fill="currentColor"/>' +
      '<rect x="3" y="11" width="6" height="6" rx="1.5" fill="currentColor"/>' +
      '<rect x="11" y="11" width="6" height="6" rx="1.5" fill="currentColor"/>' +
      '</svg>';
  }

  function sync(button) {
    var layout = FM.state.get().layout === 'list' ? 'list' : 'grid';
    var language = lang();
    var targetList = layout !== 'list';
    var label = targetList
      ? (language === 'en' ? 'Switch to list view' : '切換為列表模式')
      : (language === 'en' ? 'Switch to card view' : '切換為卡片模式');
    button.innerHTML = icon(targetList ? 'list' : 'grid');
    button.setAttribute('aria-label', label);
    button.setAttribute('title', label);
    button.setAttribute('aria-pressed', String(layout === 'list'));
  }

  function syncAll() {
    instances.slice().forEach(function (button) {
      if (global.document.body && global.document.body.contains(button)) {
        sync(button);
      }
    });
  }

  function bind(button) {
    if (button.dataset.fmLayoutBound === '1') {
      return;
    }
    button.dataset.fmLayoutBound = '1';
    button.addEventListener('click', function () {
      var next = FM.state.get().layout === 'list' ? 'grid' : 'list';
      FM.state.set('layout', next);
    });
    instances.push(button);
  }

  function mountAll() {
    var buttons = global.document.querySelectorAll('[data-layout-toggle]');
    Array.prototype.forEach.call(buttons, function (button) {
      bind(button);
      sync(button);
    });
    if (!listening) {
      listening = true;
      FM.state.subscribe(function (next, changedKey) {
        if (changedKey === 'layout' || changedKey === 'lang') {
          syncAll();
        }
      });
    }
  }

  FM.components = FM.components || {};
  FM.components.layoutToggle = {
    mountAll: mountAll,
    syncAll: syncAll
  };
  global.FMLayoutToggle = FM.components.layoutToggle;

  if (global.document) {
    if (global.document.readyState === 'loading') {
      global.document.addEventListener('DOMContentLoaded', mountAll);
    } else {
      mountAll();
    }
  }

})(window);
