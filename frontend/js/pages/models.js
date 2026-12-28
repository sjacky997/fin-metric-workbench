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

  function renderModel(item) {
    var tags = (item.tags || []).map(function (tag) {
      return '<span class="tag">' + esc(tag) + '</span>';
    }).join('');
    return '' +
      '<article class="model-card" id="' + esc(item.slug) + '">' +
        '<div class="model-card__top">' +
          '<span class="badge badge--model">' + esc(field(item, 'category')) + '</span>' +
          '<span class="model-card__provider">' + esc(field(item, 'provider')) + '</span>' +
        '</div>' +
        '<h2 class="model-card__name">' + esc(field(item, 'name')) + '</h2>' +
        '<p class="model-card__summary">' + esc(field(item, 'summary')) + '</p>' +
        '<div class="model-card__output"><span>' + esc(t('輸出', 'Output')) + '</span><strong>' +
          esc(field(item, 'output')) + '</strong></div>' +
        (tags ? '<div class="card-tags model-card__tags">' + tags + '</div>' : '') +
        '<details class="model-card__details">' +
          '<summary>' + esc(t('方法論、維度與限制', 'Methodology, dimensions, and limitations')) + '</summary>' +
          '<div class="model-detail-block"><h4>' + esc(t('方法論', 'Methodology')) + '</h4><p>' +
            esc(field(item, 'methodology')) + '</p></div>' +
          renderDimensions(item) +
          '<div class="model-detail-block"><h4>' + esc(t('評分／輸出邏輯', 'Rating / output logic')) + '</h4><p>' +
            esc(field(item, 'rating')) + '</p></div>' +
          '<div class="model-detail-block"><h4>' + esc(t('使用場景', 'Use cases')) + '</h4><p>' +
            esc(field(item, 'usage')) + '</p></div>' +
          '<div class="model-detail-block"><h4>' + esc(t('限制', 'Limitations')) + '</h4><p>' +
            esc(field(item, 'limitations')) + '</p></div>' +
          '<div class="model-detail-block model-detail-block--rule"><h4>' + esc(t('訓練標籤要求', 'Training-label requirement')) + '</h4><p>' +
            esc(field(item, 'training_label')) + '</p></div>' +
          relatedLinks(item) +
          referenceLinks(item) +
        '</details>' +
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
    node.innerHTML = models.map(renderModel).join('');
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
      if (changedKey === 'lang') {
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
