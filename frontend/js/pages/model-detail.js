(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};
  var state = FM.state;

  function isPage() {
    return global.document.body && global.document.body.getAttribute('data-page') === 'models' &&
      !!global.document.getElementById('model-detail-root');
  }

  function t(zh, en) {
    return state.t(zh, en);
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

  function queryId() {
    var query = state.readQuery ? state.readQuery() : {};
    return query.id ? String(query.id).trim() : '';
  }

  function findModel(id) {
    var models = global.FM_MODELS || [];
    for (var i = 0; i < models.length; i += 1) {
      if (models[i].id === id) {
        return models[i];
      }
    }
    return null;
  }

  function indicatorTitle(id) {
    var title = id;
    var list = global.FM_FALLBACK_DATA && global.FM_FALLBACK_DATA.indicators;
    if (list) {
      list.some(function (indicator) {
        if (indicator.id === id) {
          title = useEn() ? (indicator.title_en || indicator.name_en || id) : (indicator.title_zh || indicator.name_zh || id);
          return true;
        }
        return false;
      });
    }
    return title;
  }

  function relatedLinks(item) {
    var ids = (item.related_indicators || []).slice(0, 8);
    if (!ids.length) {
      return '<div class="model-detail-empty">' + esc(t('未指定相關指標。', 'No related indicators.')) + '</div>';
    }
    return '<div class="model-link-list">' + ids.map(function (id) {
      return '<a class="model-link" href="indicator.html?id=' + encodeURIComponent(id) + '">' +
        esc(indicatorTitle(id)) + '</a>';
    }).join('') + '</div>';
  }

  function referenceLinks(item) {
    var refs = item.references || [];
    if (!refs.length) {
      return '';
    }
    return '<div class="model-link-list">' + refs.map(function (ref) {
      var label = useEn() ? (ref.label_en || ref.label_zh) : (ref.label_zh || ref.label_en);
      return '<a class="model-link" href="' + esc(ref.url) + '" target="_blank" rel="noopener noreferrer">' +
        esc(label) + ' ↗</a>';
    }).join('') + '</div>';
  }

  function dimensionsHtml(item) {
    return (item.dimensions || []).map(function (dimension) {
      return '<div class="model-dimension"><strong>' + esc(field(dimension, 'name')) + '</strong><p>' +
        esc(field(dimension, 'detail')) + '</p></div>';
    }).join('');
  }

  function section(titleZh, titleEn, body, rule) {
    return '<section class="panel model-detail-section' + (rule ? ' model-detail-section--rule' : '') + '">' +
      '<h2>' + esc(t(titleZh, titleEn)) + '</h2>' + body + '</section>';
  }

  function renderNotFound() {
    var root = global.document.getElementById('model-detail-root');
    if (!root) {
      return;
    }
    root.innerHTML = '<div class="empty-state"><p class="empty-state__title">' +
      esc(t('找不到模型', 'Model not found')) + '</p><p class="empty-state__text">' +
      esc(t('請返回模型庫重新選擇。', 'Return to the model library and choose another model.')) +
      '</p><p><a class="card-link" href="models.html">' + esc(t('返回模型庫', 'Back to models')) + '</a></p></div>';
    global.document.title = t(FM.config.navigation.site.title_zh, FM.config.navigation.site.title_en) + ' · ' +
      t(FM.config.navigation.pageTitles.modelDetail.zh, FM.config.navigation.pageTitles.modelDetail.en);
  }

  function algorithmSection(item) {
    var text = field(item, 'algorithm');
    if (!text) {
      return '';
    }
    return '<section class="panel model-detail-section model-detail-section--code">' +
      '<div class="model-section-head">' +
        '<h2>' + esc(t('演算法（偽代碼）', 'Algorithm (pseudocode)')) + '</h2>' +
        '<button type="button" class="model-copy-button" data-copy-algorithm>' + esc(t('複製', 'Copy')) + '</button>' +
      '</div>' +
      '<pre class="model-algorithm">' + esc(text) + '</pre>' +
      '</section>';
  }

  function bindCopy(root) {
    var button = root.querySelector('[data-copy-algorithm]');
    var code = root.querySelector('.model-algorithm');
    if (!button || !code) {
      return;
    }
    button.addEventListener('click', function () {
      var text = code.textContent || '';
      function success() {
        button.textContent = t('已複製', 'Copied');
        global.setTimeout(function () {
          button.textContent = t('複製', 'Copy');
        }, 1600);
      }
      if (global.navigator && global.navigator.clipboard && global.navigator.clipboard.writeText) {
        global.navigator.clipboard.writeText(text).then(success, function () { /* fall through to selection */ });
      }
      var area = global.document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      global.document.body.appendChild(area);
      area.select();
      try {
        global.document.execCommand('copy');
        success();
      } catch (error) {
        /* selection remains available for manual copy */
      }
      global.document.body.removeChild(area);
    });
  }

  function renderModel(item) {
    var root = global.document.getElementById('model-detail-root');
    if (!root) {
      return;
    }
    var tags = (item.tags || []).map(function (tag) {
      return '<span class="tag">' + esc(tag) + '</span>';
    }).join('');
    root.innerHTML = '' +
      '<nav class="breadcrumb" aria-label="' + esc(useEn() ? 'Breadcrumb' : '麵包屑') + '">' +
        '<a href="index.html">' + esc(t('首頁', 'Home')) + '</a>' +
        '<span class="breadcrumb__sep" aria-hidden="true">/</span>' +
        '<a href="models.html">' + esc(t('模型', 'Models')) + '</a>' +
        '<span class="breadcrumb__sep" aria-hidden="true">/</span>' +
        '<span aria-current="page">' + esc(field(item, 'name')) + '</span>' +
      '</nav>' +
      '<section class="model-detail-hero">' +
        '<div class="model-detail-hero__meta">' +
          '<span class="badge badge--model">' + esc(field(item, 'category')) + '</span>' +
          '<span class="model-detail-hero__provider">' + esc(field(item, 'provider')) + '</span>' +
        '</div>' +
        '<h1>' + esc(field(item, 'name')) + '</h1>' +
        '<p class="model-detail-hero__summary">' + esc(field(item, 'summary')) + '</p>' +
        '<div class="model-detail-hero__output"><span>' + esc(t('輸出', 'Output')) + '</span><strong>' +
          esc(field(item, 'output')) + '</strong></div>' +
        (tags ? '<div class="card-tags">' + tags + '</div>' : '') +
      '</section>' +
      '<div class="model-detail-layout">' +
        '<div class="model-detail-main">' +
          section('方法論', 'Methodology', '<p>' + esc(field(item, 'methodology')) + '</p>') +
          algorithmSection(item) +
          section('關鍵維度', 'Key dimensions', '<div class="model-dimensions">' + dimensionsHtml(item) + '</div>') +
          section('評分／輸出邏輯', 'Rating / output logic', '<p>' + esc(field(item, 'rating')) + '</p>') +
          section('使用場景', 'Use cases', '<p>' + esc(field(item, 'usage')) + '</p>') +
          section('限制', 'Limitations', '<p>' + esc(field(item, 'limitations')) + '</p>') +
        '</div>' +
        '<aside class="model-detail-aside">' +
          section('訓練標籤要求', 'Training-label requirement', '<p>' + esc(field(item, 'training_label')) + '</p>', true) +
          section('相關指標', 'Related indicators', relatedLinks(item)) +
          section('參考資料', 'References', referenceLinks(item)) +
          '<p><a class="card-link" href="models.html">' + esc(t('← 返回模型庫', '← Back to models')) + '</a></p>' +
        '</aside>' +
      '</div>';
    bindCopy(root);
    global.document.title = t(FM.config.navigation.site.title_zh, FM.config.navigation.site.title_en) + ' · ' +
      field(item, 'name');
  }

  function render() {
    var item = findModel(queryId());
    if (!item) {
      renderNotFound();
      return;
    }
    renderModel(item);
  }

  function boot() {
    if (!isPage()) {
      return;
    }
    render();
    state.subscribe(function (next, changedKey) {
      if (changedKey === 'lang') {
        render();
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
