(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};
  var instances = [];
  var listening = false;

  function esc(value) {
    return FM.utils && FM.utils.format ? FM.utils.format.escapeHtml(value) : String(value || '');
  }

  function views() {
    return FM.config.navigation.views;
  }

  function panelsFor(container, options) {
    if (options && options.panels) {
      return options.panels;
    }
    var calculator = container.getAttribute('data-panel-calculator');
    var encyclopedia = container.getAttribute('data-panel-encyclopedia');
    if (calculator || encyclopedia) {
      return { calculator: calculator, encyclopedia: encyclopedia };
    }
    return null;
  }

  function render(container, options) {
    var lang = FM.state.get().lang;
    var currentView = FM.state.get().view;
    var panels = container._fmPanels || panelsFor(container, options);
    var tabs = views().map(function (item) {
      var selected = item.id === currentView;
      var controls = panels && panels[item.id] ? ' aria-controls="' + esc(panels[item.id]) + '"' : '';
      return '<button type="button" class="view-tab' + (selected ? ' is-active' : '') + '" role="tab"' +
        ' data-view="' + esc(item.id) + '" aria-selected="' + selected + '" tabindex="' + (selected ? '0' : '-1') + '"' +
        controls + '>' +
        esc(lang === 'en' ? item.label_en : item.label_zh) +
        '</button>';
    }).join('');
    container.classList.add('view-tabs');
    container.setAttribute('role', 'tablist');
    container.setAttribute('aria-label', lang === 'en' ? 'View' : '檢視方式');
    container.innerHTML = tabs;
  }

  function syncPanels(panels) {
    if (!panels) {
      return;
    }
    var currentView = FM.state.get().view;
    Object.keys(panels).forEach(function (view) {
      var panel = panels[view] ? global.document.getElementById(panels[view]) : null;
      if (panel) {
        panel.hidden = view !== currentView;
      }
    });
  }

  function sync(instance) {
    var currentView = FM.state.get().view;
    var buttons = instance.querySelectorAll('.view-tab');
    Array.prototype.forEach.call(buttons, function (button) {
      var selected = button.getAttribute('data-view') === currentView;
      button.setAttribute('aria-selected', String(selected));
      button.setAttribute('tabindex', selected ? '0' : '-1');
      button.classList.toggle('is-active', selected);
    });
    syncPanels(instance._fmPanels);
  }

  function refreshLanguage(instance) {
    var lang = FM.state.get().lang;
    var labels = {};
    views().forEach(function (item) {
      labels[item.id] = lang === 'en' ? item.label_en : item.label_zh;
    });
    var buttons = instance.querySelectorAll('.view-tab');
    Array.prototype.forEach.call(buttons, function (button) {
      var view = button.getAttribute('data-view');
      if (labels[view]) {
        button.textContent = labels[view];
      }
    });
    instance.setAttribute('aria-label', lang === 'en' ? 'View' : '檢視方式');
  }

  function ensureStateListener() {
    if (listening) {
      return;
    }
    listening = true;
    FM.state.subscribe(function (next, changedKey) {
      if (changedKey !== 'view' && changedKey !== 'lang') {
        return;
      }
      instances.slice().forEach(function (instance) {
        if (!global.document.body.contains(instance)) {
          return;
        }
        if (changedKey === 'lang') {
          refreshLanguage(instance);
        }
        sync(instance);
      });
    });
  }

  function bind(container) {
    if (container.dataset.fmViewTabsBound === '1') {
      return;
    }
    container.dataset.fmViewTabsBound = '1';
    container.addEventListener('click', function (event) {
      var button = event.target && event.target.closest ? event.target.closest('.view-tab') : null;
      if (!button) {
        return;
      }
      FM.state.set('view', button.getAttribute('data-view'), { source: 'view-tabs' });
    });
    container.addEventListener('keydown', function (event) {
      var key = event.key;
      if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].indexOf(key) === -1) {
        return;
      }
      var buttons = Array.prototype.slice.call(container.querySelectorAll('.view-tab'));
      if (!buttons.length) {
        return;
      }
      var current = event.target && event.target.closest ? event.target.closest('.view-tab') : null;
      var index = buttons.indexOf(current);
      if (index === -1) {
        return;
      }
      event.preventDefault();
      var nextIndex = index;
      if (key === 'ArrowLeft') {
        nextIndex = (index - 1 + buttons.length) % buttons.length;
      } else if (key === 'ArrowRight') {
        nextIndex = (index + 1) % buttons.length;
      } else if (key === 'Home') {
        nextIndex = 0;
      } else if (key === 'End') {
        nextIndex = buttons.length - 1;
      }
      buttons[nextIndex].focus();
      FM.state.set('view', buttons[nextIndex].getAttribute('data-view'), { source: 'view-tabs' });
    });
  }

  function mount(selector, options) {
    var container = typeof selector === 'string' ? global.document.querySelector(selector) : selector;
    if (!container) {
      return null;
    }
    container._fmPanels = panelsFor(container, options || {});
    render(container, options || {});
    bind(container);
    ensureStateListener();
    if (instances.indexOf(container) === -1) {
      instances.push(container);
    }
    sync(container);
    return container;
  }

  function autoMount() {
    var nodes = global.document.querySelectorAll('[data-view-tabs]');
    Array.prototype.forEach.call(nodes, function (node) {
      mount(node);
    });
    if (!nodes.length) {
      var single = global.document.querySelector('.view-tabs[data-view-tabs]');
      if (single) {
        mount(single);
      }
    }
  }

  var api = {
    mount: mount,
    sync: function () {
      instances.slice().forEach(sync);
    }
  };

  FM.components = FM.components || {};
  FM.components.viewTabs = api;
  global.FMViewTabs = api;

  if (global.document) {
    if (global.document.readyState === 'loading') {
      global.document.addEventListener('DOMContentLoaded', autoMount);
    } else {
      autoMount();
    }
  }

})(window);
