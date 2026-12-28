(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};
  var state = FM.state;

  function isPage() {
    return global.document.body && global.document.body.getAttribute('data-page') === 'models';
  }

  function t(zh, en) {
    return state.t(zh, en);
  }

  function byId(id) {
    return global.document.getElementById(id);
  }

  function esc(value) {
    return FM.utils.format.escapeHtml(value);
  }

  function useEn() {
    return state.get().lang === 'en';
  }

  function field(item, base) {
    return useEn() ? (item[base + '_en'] || item[base + '_zh']) : (item[base + '_zh'] || item[base + '_en']);
  }

  function updateTitle() {
    var titles = FM.config.navigation.pageTitles.models;
    global.document.title = t(FM.config.navigation.site.title_zh, FM.config.navigation.site.title_en) + ' · ' +
      t(titles.zh, titles.en);
  }

  function updateCount() {
    var node = byId('models-count');
    if (!node) {
      return;
    }
    var count = (global.FM_MODELS || []).length;
    node.textContent = t('共 ' + count + ' 個模型', count + (count === 1 ? ' model' : ' models'));
  }

  function relatedLinks(item) {
    var ids = item.related_indicators || [];
    if (!ids.length) {
      return '';
    }
    var language = useEn();
    var links = ids.map(function (id) {
      var title = id;
      if (global.FM_FALLBACK_DATA && global.FM_FALLBACK_DATA.indicators) {
        global.FM_FALLBACK_DATA.indicators.some(function (indicator) {
          if (indicator.id === id) {
            title = language ? (indicator.title_en || indicator.name_en || id) : (indicator.title_zh || indicator.name_zh || id);
            return true;
          }
          return false;
        });
      }
      return '<a class="model-link" href="indicator.html?id=' + encodeURIComponent(id) + '">' + esc(title) + '</a>';
    }).join('');
    return '<div class="model-detail-block"><h4>' + esc(t('相關指標', 'Related indicators')) + '</h4><div class="model-links">' + links + '</div></div>';
  }

  function referenceLinks(item) {
    var refs = item.references || [];
    if (!refs.length) {
      return '';
    }
    var links = refs.map(function (ref) {
      var label = useEn() ? (ref.label_en || ref.label_zh) : (ref.label_zh || ref.label_en);
      return '<a class="model-link" href="' + esc(ref.url) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + ' ↗</a>';
    }).join('');
    return '<div class="model-detail-block"><h4>' + esc(t('參考資料', 'References')) + '</h4><div class="model-links">' + links + '</div></div>';
  }

  function renderDimensions(item) {
    var dimensions = item.dimensions || [];
    if (!dimensions.length) {
      return '';
    }
    return '<div class="model-detail-block"><h4>' + esc(t('關鍵維度', 'Key dimensions')) + '</h4><div class="model-dimensions">' +
      dimensions.map(function (dimension) {
        return '<div class="model-dimension"><strong>' + esc(field(dimension, 'name')) + '</strong><p>' +
          esc(field(dimension, 'detail')) + '</p></div>';
      }).join('') + '</div></div>';
  }

  function modelHref(item) {
    return 'model.html?id=' + encodeURIComponent(item.id);
  }

  function renderModel(item) {
    var tags = (item.tags || []).map(function (tag) {
      return '<span class="tag">' + esc(tag) + '</span>';
    }).join('');
    var href = modelHref(item);
    return '' +
      '<article class="model-card" id="' + esc(item.slug) + '">' +
        '<div class="model-card__top">' +
          '<span class="badge badge--model">' + esc(field(item, 'category')) + '</span>' +
          '<span class="model-card__provider">' + esc(field(item, 'provider')) + '</span>' +
        '</div>' +
        '<h2 class="model-card__name"><a href="' + esc(href) + '">' + esc(field(item, 'name')) + '</a></h2>' +
        '<p class="model-card__summary">' + esc(field(item, 'summary')) + '</p>' +
        '<div class="model-card__output"><span>' + esc(t('輸出', 'Output')) + '</span><strong>' +
          esc(field(item, 'output')) + '</strong></div>' +
        (tags ? '<div class="card-tags model-card__tags">' + tags + '</div>' : '') +
        '<div class="model-card__footer">' +
          '<a class="card-link" href="' + esc(href) + '">' + esc(t('查看模型 →', 'View model →')) + '</a>' +
        '</div>' +
      '</article>';
  }

  function renderModelRow(item) {
    var href = modelHref(item);
    return '<article class="model-row">' +
      '<div class="model-row__category"><span class="model-row__category-text">' + esc(field(item, 'category')) + '</span></div>' +
      '<div class="model-row__main">' +
        '<div class="model-row__text">' +
          '<h3 class="model-row__name"><a href="' + esc(href) + '">' + esc(field(item, 'name')) + '</a></h3>' +
          '<p class="model-row__summary">' + esc(field(item, 'summary')) + '</p>' +
          '<span class="model-row__provider">' + esc(field(item, 'provider')) + '</span>' +
        '</div>' +
      '</div>' +
      '<span class="model-row__output">' + esc(field(item, 'output')) + '</span>' +
      '<a class="model-row__link" href="' + esc(href) + '">' + esc(t('查看 →', 'Open →')) + '</a>' +
    '</article>';
  }

  function renderModels() {
    var node = byId('models-grid');
    if (!node) {
      return;
    }
    var models = global.FM_MODELS || [];
    if (!models.length) {
      node.innerHTML = '<div class="empty-state"><p class="empty-state__title">' +
        esc(t('找不到模型', 'No models found')) + '</p></div>';
      return;
    }
    if (state.get().layout === 'list') {
      node.innerHTML = '<div class="model-list">' +
        '<div class="model-list__head"><span>' + esc(t('類別', 'Category')) + '</span><span>' + esc(t('模型', 'Model')) + '</span><span>' + esc(t('輸出', 'Output')) + '</span><span>' + esc(t('操作', 'Action')) + '</span></div>' +
        models.map(renderModelRow).join('') + '</div>';
    } else {
      node.innerHTML = models.map(renderModel).join('');
    }
  }

  function refresh() {
    updateTitle();
    updateCount();
    renderModels();
  }

  function boot() {
    if (!isPage()) {
      return;
    }
    refresh();
    state.subscribe(function (next, changedKey) {
      if (changedKey === 'lang' || changedKey === 'layout') {
        refresh();
      }
    });
  }

  if (global.document) {
    if (global.document.readyState === 'loading') {
      global.document.addEventListener('DOMContentLoaded', boot);
    } else {
      boot();
    }
  }
})(window);
