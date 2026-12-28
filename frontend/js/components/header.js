(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};
  var listening = false;

  function esc(value) {
    return FM.utils && FM.utils.format ? FM.utils.format.escapeHtml(value) : String(value || '');
  }

  function pageFromPath(pathname) {
    var path = String(pathname || '');
    var mapping = {
      'index.html': 'home',
      'indicator.html': 'detail',
      'macro.html': 'macro',
      'general.html': 'general',
      'sector.html': 'sector',
      'valuation.html': 'valuation',
      'technical.html': 'technical',
      'models.html': 'models',
      'model.html': 'models',
      'search.html': 'search',
      'cases.html': 'cases',
      'feedback.html': 'feedback',
      'settings.html': 'settings'
    };
    var file = path.split('/').pop() || 'index.html';
    if (file === '') {
      file = 'index.html';
    }
    return mapping[file] || '';
  }

  function currentPage() {
    var body = global.document.body;
    var fromBody = body ? body.getAttribute('data-page') : '';
    return fromBody || pageFromPath(global.location.pathname);
  }

  function build() {
    var lang = FM.state.get().lang;
    var active = currentPage();
    var featureFlags = FM.config.featureFlags;
    var links = FM.config.navigation.headerLinks.filter(function (item) {
      return !item.feature || !featureFlags || featureFlags.isEnabled(item.feature);
    }).map(function (item) {
      var current = item.id === active ? ' aria-current="page"' : '';
      return '<a class="site-nav__link" href="' + esc(item.href) + '"' + current + '>' +
        esc(lang === 'en' ? item.label_en : item.label_zh) + '</a>';
    }).join('');
    var settingsIcon = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="M12 8.2a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6Zm0 2.1a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4Z" fill="currentColor"/>' +
      '<path d="m19.4 13.4 1.2.7-1.5 2.6-1.3-.6a7 7 0 0 1-1.4.8l-.2 1.4h-3l-.2-1.4a7 7 0 0 1-1.4-.8l-1.3.6L8.8 15l1.2-.7a7 7 0 0 1 0-1.6l-1.2-.7 1.5-2.6 1.3.6a7 7 0 0 1 1.4-.8l.2-1.4h3l.2 1.4a7 7 0 0 1 1.4.8l1.3-.6 1.5 2.6-1.2.7a7 7 0 0 1 0 1.6Z" fill="currentColor"/>' +
      '</svg>';
    var settingsLink = '<a class="site-icon-link' + (active === 'settings' ? ' is-active' : '') +
      '" href="settings.html" aria-label="' + esc(lang === 'en' ? 'Settings' : '設定') +
      '" title="' + esc(lang === 'en' ? 'Settings' : '設定') + '"' +
      (active === 'settings' ? ' aria-current="page"' : '') + '>' + settingsIcon + '</a>';
    var site = FM.config.navigation.site;
    var currentLang = FM.state.get().lang;
    var categoryActive = currentPage() === 'home' ? 'all' : currentPage();
    if (['all', 'macro', 'general', 'sector', 'valuation'].indexOf(categoryActive) === -1) {
      categoryActive = '';
    }
    var categoryLinks = FM.config.navigation.getFundamentalCategories().map(function (item) {
      var selected = item.id === categoryActive;
      return '<a class="category-nav__link' + (selected ? ' is-active' : '') + '" href="' +
        esc(FM.config.navigation.categoryHref(item.id)) + '"' +
        (selected ? ' aria-current="page"' : '') + '>' +
        esc(lang === 'en' ? item.label_en : item.label_zh) + '</a>';
    }).join('');
    return '' +
      '<div class="site-header__inner">' +
        '<a class="site-title" href="index.html">' + esc(lang === 'en' ? site.title_en : site.title_zh) + '</a>' +
        '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">' +
          esc(lang === 'en' ? 'Menu' : '選單') +
        '</button>' +
        '<div class="site-header__menu" id="primary-nav">' +
          '<nav class="site-nav" aria-label="' + esc(lang === 'en' ? 'Main navigation' : '主導航') + '">' +
            links + settingsLink +
          '</nav>' +
          '<div class="language-switch" role="group" aria-label="' + esc(lang === 'en' ? 'Language' : '語言') + '">' +
            '<button type="button" class="lang-button' + (currentLang === 'zh' ? ' is-active' : '') + '" data-lang="zh" aria-pressed="' + (currentLang === 'zh') + '">中文</button>' +
            '<button type="button" class="lang-button' + (currentLang === 'en' ? ' is-active' : '') + '" data-lang="en" aria-pressed="' + (currentLang === 'en') + '">EN</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<nav class="category-nav" aria-label="' + esc(lang === 'en' ? 'Indicator categories' : '指標分類') + '">' +
        '<div class="category-nav__inner">' + categoryLinks + '</div>' +
      '</nav>';
  }

  function ensureStateListener() {
    if (listening) {
      return;
    }
    listening = true;
    function refreshHeader() {
      var root = global.document.getElementById('site-header');
      if (root) {
        root.innerHTML = build();
      }
    }
    FM.state.subscribe(function (next, changedKey) {
      if (changedKey === 'lang') {
        refreshHeader();
      }
    });
    global.document.addEventListener('fm:feature-flags-change', refreshHeader);
  }

  function bind(container) {
    if (!container || container.dataset.fmHeaderBound === '1') {
      return;
    }
    container.dataset.fmHeaderBound = '1';
    container.addEventListener('click', function (event) {
      var target = event.target;
      if (!target || !target.closest) {
        return;
      }
      var languageButton = target.closest('[data-lang]');
      if (languageButton) {
        FM.state.setLanguage(languageButton.getAttribute('data-lang'));
        return;
      }
      var toggle = target.closest('.nav-toggle');
      if (toggle) {
        var menu = container.querySelector('.site-header__menu');
        var expanded = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!expanded));
        if (menu) {
          menu.classList.toggle('is-open', !expanded);
        }
        return;
      }
      if (target.closest('.site-nav__link')) {
        var button = container.querySelector('.nav-toggle');
        var openMenu = container.querySelector('.site-header__menu');
        if (button && openMenu) {
          button.setAttribute('aria-expanded', 'false');
          openMenu.classList.remove('is-open');
        }
      }
    });
  }

  function mount(selector) {
    var container = typeof selector === 'string' ? global.document.querySelector(selector) : selector;
    if (!container) {
      container = global.document.getElementById('site-header');
    }
    if (!container) {
      return null;
    }
    ensureStateListener();
    container.innerHTML = build();
    bind(container);
    return container;
  }

  var api = {
    mount: mount,
    render: mount
  };

  FM.components = FM.components || {};
  FM.components.header = api;
  global.FMHeader = api;

  if (global.document) {
    if (global.document.readyState === 'loading') {
      global.document.addEventListener('DOMContentLoaded', function () {
        mount('#site-header');
      });
    } else {
      mount('#site-header');
    }
  }

})(window);
