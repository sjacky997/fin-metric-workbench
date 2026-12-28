(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};
  var state = FM.state;
  var indicator = null;
  var catalog = [];
  var currentId = '';
  var lastResult = null;
  var lastInputs = null;

  function isPage() {
    return global.document.body && global.document.body.getAttribute('data-page') === 'detail';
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

  function readId() {
    var query = state.readQuery();
    return query.id ? String(query.id).trim() : '';
  }

  function titleFor(item) {
    var language = state.get().lang;
    return language === 'en' ? (item.title_en || item.name_en) : (item.title_zh || item.name_zh);
  }

  function currentTitle() {
    if (indicator) {
      return titleFor(indicator);
    }
    return t(FM.config.navigation.pageTitles.detail.zh, FM.config.navigation.pageTitles.detail.en);
  }

  function updateTitle() {
    global.document.title = t(FM.config.navigation.site.title_zh, FM.config.navigation.site.title_en) + ' · ' + currentTitle();
  }

  function updateUrl() {
    state.replaceQuery({ id: currentId, view: state.get().view });
  }

  function categoryLink(item) {
    var category = item.category || 'general';
    if (category === 'sector' && item.sector_tags && item.sector_tags.length) {
      return 'sector.html?sector=' + encodeURIComponent(item.sector_tags[0]);
    }
    return FM.config.navigation.categoryHref(category);
  }

  function categoryBadge(item) {
    var language = state.get().lang;
    var label = FM.config.navigation.categoryLabel(item.category, language);
    return '<span class="badge badge--cat badge--' + esc(item.category || 'other') + '">' + esc(label) + '</span>';
  }

  function renderHero() {
    var node = byId('detail-hero');
    if (!node || !indicator) {
      return;
    }
    var language = state.get().lang;
    var item = indicator;
    var title = titleFor(item);
    var subtitle = language === 'en' ? item.subtitle_en : item.subtitle_zh;
    var frequency = FM.config.indicatorTypes.frequencyLabel(item.frequency, language);
    var type = FM.config.indicatorTypes.typeLabel(FM.config.indicatorTypes.inferType(item), language);
    var categoryLabel = FM.config.navigation.categoryLabel(item.category, language);
    var categoryHref = categoryLink(item);
    var sourceNote = item.source === 'local'
      ? '<p class="data-source">' + esc(t('後端未連線，目前顯示本地示例資料。', 'The API is unavailable; showing local example data.')) + '</p>'
      : '';
    node.innerHTML = '' +
      '<nav class="breadcrumb" aria-label="' + esc(language === 'en' ? 'Breadcrumb' : '麵包屑') + '">' +
        '<a href="index.html">' + esc(language === 'en' ? 'Home' : '首頁') + '</a>' +
        '<span class="breadcrumb__sep" aria-hidden="true">/</span>' +
        '<a href="' + esc(categoryHref) + '">' + esc(categoryLabel) + '</a>' +
        '<span class="breadcrumb__sep" aria-hidden="true">/</span>' +
        '<span aria-current="page">' + esc(title) + '</span>' +
      '</nav>' +
      '<div class="detail-hero__meta">' +
        categoryBadge(item) +
        '<span class="meta-chip">' + esc(frequency) + '</span>' +
        '<span class="meta-chip">' + esc(type) + '</span>' +
        (item.abbr ? '<span class="meta-chip meta-chip--code">' + esc(item.abbr) + '</span>' : '') +
      '</div>' +
      '<h1 class="detail-hero__title">' + esc(title) + '</h1>' +
      '<p class="detail-hero__subtitle">' + esc(subtitle) + '</p>' +
      sourceNote;
  }

  function relatedHtml(item) {
    var language = state.get().lang;
    var ids = (item.relations && item.relations.related_indicators) || [];
    var links = [];
    ids.forEach(function (id) {
      var related = null;
      catalog.some(function (entry) {
        if (entry.id === id) {
          related = entry;
          return true;
        }
        return false;
      });
      if (!related) {
        return;
      }
      var title = language === 'en' ? (related.title_en || related.name_en) : (related.title_zh || related.name_zh);
      links.push('<a class="related-link" href="indicator.html?id=' + encodeURIComponent(related.id) +
        '&amp;view=' + encodeURIComponent(state.get().view) + '">' +
        '<span class="related-link__abbr">' + esc(related.abbr || '') + '</span>' +
        '<span class="related-link__title">' + esc(title) + '</span>' +
        '</a>');
    });
    if (!links.length) {
      return '';
    }
    return '<section class="panel related-panel">' +
      '<div class="section-heading"><h2>' + esc(t('關聯指標', 'Related indicators')) + '</h2></div>' +
      '<div class="related-list">' + links.join('') + '</div>' +
      '</section>';
  }

  function sectorInfo(item) {
    var language = state.get().lang;
    var tags = item.sector_tags || [];
    if (!tags.length) {
      return t('通用', 'General');
    }
    return tags.map(function (sectorId) {
      return FM.config.sectors.getSectorName(sectorId, language) || sectorId;
    }).join('、');
  }

  function infoHtml(item) {
    var language = state.get().lang;
    var status = item.status === 'active'
      ? t('啟用', 'Active')
      : (item.status || '—');
    var rows = [
      [t('分類', 'Category'), FM.config.navigation.categoryLabel(item.category, language)],
      [t('類型', 'Type'), FM.config.indicatorTypes.typeLabel(FM.config.indicatorTypes.inferType(item), language)],
      [t('頻率', 'Frequency'), FM.config.indicatorTypes.frequencyLabel(item.frequency, language)],
      [t('行業', 'Sector'), sectorInfo(item)],
      [t('版本', 'Version'), item.version || '1.0'],
      [t('狀態', 'Status'), status]
    ];
    var tags = (item.ui && item.ui.tags) || [];
    var tagsHtml = tags.length
      ? '<div class="info-tags">' + tags.map(function (tag) {
        return '<span class="tag">' + esc(tag) + '</span>';
      }).join('') + '</div>'
      : '';
    return '<section class="panel info-panel">' +
      '<div class="section-heading"><h2>' + esc(t('基本資訊', 'Basic information')) + '</h2></div>' +
      '<dl class="info-list">' + rows.map(function (row) {
        return '<div><dt>' + esc(row[0]) + '</dt><dd>' + esc(row[1]) + '</dd></div>';
      }).join('') + '</dl>' +
      tagsHtml +
      '</section>';
  }

  function termsHtml(item) {
    var terms = item && item.key_terms;
    if (!terms || !terms.length) {
      return '';
    }
    var language = state.get().lang;
    return '<section class="panel terms-panel">' +
      '<div class="section-heading"><h2>' + esc(t('關鍵詞', 'Terminology')) + '</h2></div>' +
      '<dl class="term-list">' + terms.map(function (term) {
        var label = language === 'en' ? term.label_en : term.label_zh;
        var definition = language === 'en' ? term.definition_en : term.definition_zh;
        return '<div class="term-item">' +
          '<dt><span class="term-chip">' + esc(term.term) + '</span><span>' + esc(label) + '</span></dt>' +
          '<dd>' + esc(definition) + '</dd>' +
          '</div>';
      }).join('') + '</dl>' +
      '</section>';
  }

  function referencesHtml(item) {
    var data = global.FM_FALLBACK_DATA || {};
    var allSources = data.data_sources || [];
    var category = item && item.category;
    var sources = allSources.filter(function (source) {
      return (source.categories || []).indexOf(category) !== -1;
    });
    if (!sources.length) {
      return '';
    }
    var language = state.get().lang;
    return '<section class="panel references-panel">' +
      '<div class="section-heading">' +
        '<div>' +
          '<h2>References</h2>' +
          '<p class="section-heading__hint">' + esc(t('以下為本分類常用數據來源；請以原始機構公告為準。', 'Common data sources for this category; always verify with the original institution.')) + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="reference-grid">' + sources.map(function (source) {
        var name = language === 'en' ? source.name_en : source.name_zh;
        var region = language === 'en' ? source.region_en : source.region_zh;
        var note = language === 'en' ? source.note_en : source.note_zh;
        return '<a class="reference-card" href="' + esc(source.url) + '" target="_blank" rel="noopener noreferrer">' +
          '<span class="reference-card__region">' + esc(region) + '</span>' +
          '<strong>' + esc(name) + '</strong>' +
          '<span class="reference-card__note">' + esc(note) + '</span>' +
          '</a>';
      }).join('') + '</div>' +
      '<p class="reference-note">' + esc(t('資料來源連結已於 2026-12-28 檢查；部分官方網站會限制自動存取。', 'Source links were checked on 2026-12-28; some official sites limit automated requests.')) + '</p>' +
      '</section>';
  }

  function diagramHtml(item) {
    if (!item || item.category !== 'technical' || !FM.components.indicatorDiagram) {
      return '';
    }
    return FM.components.indicatorDiagram.renderHtml(item);
  }

  function renderCalculator() {
    var node = byId('detail-calculator');
    if (!node || !indicator) {
      return;
    }
    var language = state.get().lang;
    node.innerHTML = '' +
      diagramHtml(indicator) +
      '<div class="detail-layout">' +
        '<div class="detail-layout__main">' +
          '<div id="detail-formula"></div>' +
          '<section class="panel form-panel">' +
            '<div class="section-heading">' +
              '<div>' +
                '<h2>' + esc(t('輸入數值', 'Enter values')) + '</h2>' +
                '<p class="section-heading__hint">' + esc(t('所有欄位會保留在頁面上，可切換檢視或語言後繼續。', 'Values stay on the page while you switch views or language.')) + '</p>' +
              '</div>' +
            '</div>' +
            '<div id="detail-form"></div>' +
          '</section>' +
        '</div>' +
        '<aside class="detail-layout__aside">' +
          '<div id="detail-result"></div>' +
        '</aside>' +
      '</div>';
    FM.components.formulaView.mount(byId('detail-formula'), indicator);
    FM.components.variableForm.mount(byId('detail-form'), indicator, {
      onResult: function (result, values) {
        lastResult = result;
        lastInputs = values || null;
        FM.components.resultPanel.render(byId('detail-result'), lastResult, indicator);
      },
      onError: function (error) {
        lastResult = null;
        lastInputs = null;
        FM.components.resultPanel.renderError(byId('detail-result'), error, indicator);
      },
      onReset: function () {
        lastResult = null;
        lastInputs = null;
        FM.components.resultPanel.renderIdle(byId('detail-result'), indicator);
      }
    });
    if (lastResult) {
      FM.components.resultPanel.render(byId('detail-result'), lastResult, indicator);
    } else {
      FM.components.resultPanel.renderIdle(byId('detail-result'), indicator);
    }
  }

  function interpretationHtml(item) {
    var interpretation = item && item.interpretation;
    if (!interpretation) {
      return '';
    }
    var language = state.get().lang;
    var standard = language === 'en' ? interpretation.standard_en : interpretation.standard_zh;
    var shortTerm = language === 'en' ? interpretation.short_term_en : interpretation.short_term_zh;
    var longTerm = language === 'en' ? interpretation.long_term_en : interpretation.long_term_zh;
    if (!standard && !shortTerm && !longTerm) {
      return '';
    }
    return '' +
      '<section class="panel interpretation-panel">' +
        '<div class="section-heading">' +
          '<div>' +
            '<h2>' + esc(t('判斷標準', 'How to read it')) + '</h2>' +
            '<p class="section-heading__hint">' + esc(t('以下為一般觀察，非投資建議；實際閾值會因經濟體、行業與週期而異。', 'General guidance only, not investment advice; thresholds vary by economy, industry, and cycle.')) + '</p>' +
          '</div>' +
        '</div>' +
        (standard ? '<p class="interpretation-text">' + esc(standard) + '</p>' : '') +
        '<div class="impact-grid">' +
          (shortTerm ? '<div class="impact-card impact-card--short"><h3>' + esc(t('短期影響', 'Short-term impact')) + '</h3><p>' + esc(shortTerm) + '</p></div>' : '') +
          (longTerm ? '<div class="impact-card impact-card--long"><h3>' + esc(t('長期影響', 'Long-term impact')) + '</h3><p>' + esc(longTerm) + '</p></div>' : '') +
        '</div>' +
      '</section>';
  }

  function signalsHtml(item) {
    var sections = item && item.signal_guide;
    if (!sections || !sections.length) {
      return '';
    }
    var language = state.get().lang;
    return '<section class="panel signal-panel">' +
      '<div class="section-heading">' +
        '<div>' +
          '<h2>' + esc(t('訊號解讀', 'Signal guide')) + '</h2>' +
          '<p class="section-heading__hint">' + esc(t('以下為一般技術訊號，需配合趨勢、成交量與風險管理使用。', 'Technical signals are general references and should be combined with trend, volume, and risk management.')) + '</p>' +
        '</div>' +
      '</div>' +
      sections.map(function (section) {
        var title = language === 'en' ? section.title_en : section.title_zh;
        var points = (section.points || []).map(function (point) {
          var text = language === 'en' ? point.point_en : point.point_zh;
          return '<li>' + esc(text) + '</li>';
        }).join('');
        return '<div class="signal-section"><h3>' + esc(title) + '</h3><ul>' + points + '</ul></div>';
      }).join('') +
      '</section>';
  }

  function thresholdsHtml(item) {
    var rows = item && item.industry_thresholds;
    if (!rows || !rows.length) {
      return '';
    }
    var language = state.get().lang;
    return '<section class="panel threshold-panel">' +
      '<div class="section-heading">' +
        '<div>' +
          '<h2>' + esc(t('行業閾值', 'Industry thresholds')) + '</h2>' +
          '<p class="section-heading__hint">' + esc(t('以下為常見範圍，會因商業模式、生命週期與監管而異；不是硬性標準。', 'Common ranges only; business model, life cycle, and regulation can change them. Not hard rules.')) + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="threshold-table-wrap"><table class="threshold-table">' +
        '<thead><tr><th>' + esc(t('行業', 'Industry')) + '</th><th>' + esc(t('一般參考', 'Typical range')) + '</th><th>' + esc(t('說明', 'Note')) + '</th></tr></thead>' +
        '<tbody>' + rows.map(function (row) {
          var industry = language === 'en' ? row.industry_en : row.industry_zh;
          var range = language === 'en' ? row.range_en : row.range_zh;
          var note = language === 'en' ? row.note_en : row.note_zh;
          return '<tr><td>' + esc(industry) + '</td><td><strong>' + esc(range) + '</strong></td><td>' + esc(note) + '</td></tr>';
        }).join('') + '</tbody>' +
      '</table></div>' +
      '</section>';
  }

  function renderEncyclopedia() {
    var node = byId('detail-encyclopedia');
    if (!node || !indicator) {
      return;
    }
    var language = state.get().lang;
    var definition = language === 'en' ? indicator.definition_en : indicator.definition_zh;
    node.innerHTML = '' +
      '<div class="encyclopedia-grid">' +
        '<section class="panel definition-panel">' +
          '<div class="section-heading"><h2>' + esc(t('定義', 'Definition')) + '</h2></div>' +
          '<p class="definition-text">' + esc(definition || '') + '</p>' +
        '</section>' +
        diagramHtml(indicator) +
        termsHtml(indicator) +
        interpretationHtml(indicator) +
        signalsHtml(indicator) +
        thresholdsHtml(indicator) +
        '<div id="detail-encyclopedia-formula"></div>' +
        infoHtml(indicator) +
        relatedHtml(indicator) +
        referencesHtml(indicator) +
      '</div>';
    FM.components.formulaView.mount(byId('detail-encyclopedia-formula'), indicator);
  }

  function refreshLocalSteps() {
    if (!lastResult || lastResult.source !== 'local' || !lastInputs || !indicator || !indicator.formula) {
      return;
    }
    var labels = state.get().lang === 'en'
      ? { formula: 'Formula', substitute: 'Substitution' }
      : { formula: '公式', substitute: '代入' };
    lastResult.steps = FM.utils.formula.buildSteps(indicator.formula.expression, lastInputs, labels);
  }

  function renderIndicator() {
    if (!indicator) {
      return;
    }
    refreshLocalSteps();
    renderHero();
    renderCalculator();
    renderEncyclopedia();
    updateTitle();
  }

  function showLoading() {
    var loading = byId('detail-loading');
    var toolbar = byId('detail-toolbar');
    var calculator = byId('detail-calculator');
    var encyclopedia = byId('detail-encyclopedia');
    var hero = byId('detail-hero');
    if (loading) {
      loading.hidden = false;
    }
    if (toolbar) {
      toolbar.hidden = true;
    }
    if (calculator) {
      calculator.hidden = true;
    }
    if (encyclopedia) {
      encyclopedia.hidden = true;
    }
    if (hero) {
      hero.innerHTML = '';
    }
  }

  function showMissing(message) {
    var loading = byId('detail-loading');
    var toolbar = byId('detail-toolbar');
    var calculator = byId('detail-calculator');
    var encyclopedia = byId('detail-encyclopedia');
    var hero = byId('detail-hero');
    if (loading) {
      loading.hidden = true;
    }
    if (toolbar) {
      toolbar.hidden = true;
    }
    if (calculator) {
      calculator.hidden = true;
    }
    if (encyclopedia) {
      encyclopedia.hidden = true;
    }
    if (hero) {
      hero.innerHTML = '<div class="empty-state empty-state--page">' +
        '<p class="empty-state__title">' + esc(t('找不到指標', 'Indicator not found')) + '</p>' +
        '<p class="empty-state__text">' + esc(message || t('請確認指標編號是否正確。', 'Check that the indicator ID is correct.')) + '</p>' +
        '<a class="btn btn--primary" href="index.html">' + esc(t('返回首頁', 'Back to home')) + '</a>' +
        '</div>';
    }
    updateTitle();
  }

  function showError(error) {
    showMissing(error && error.message ? error.message : t('指標載入失敗，請稍後再試。', 'The indicator could not be loaded. Please try again.'));
  }

  function boot() {
    if (!isPage()) {
      return;
    }
    currentId = readId();
    showLoading();
    updateTitle();
    if (!currentId) {
      showMissing(t('網址缺少指標編號。', 'The address is missing an indicator ID.'));
      return;
    }
    state.subscribe(function (next, changedKey) {
      if (changedKey === 'lang') {
        if (indicator) {
          renderIndicator();
        } else {
          updateTitle();
        }
      } else if (changedKey === 'view') {
        updateUrl();
      }
    });
    Promise.all([
      FM.api.getIndicator(currentId),
      FM.api.getIndicators({})
    ]).then(function (results) {
      indicator = results[0];
      catalog = (results[1] && results[1].items) || [];
      var loading = byId('detail-loading');
      var toolbar = byId('detail-toolbar');
      if (loading) {
        loading.hidden = true;
      }
      if (toolbar) {
        toolbar.hidden = false;
      }
      renderIndicator();
      updateUrl();
      FM.components.viewTabs.mount(byId('detail-view-tabs'), {
        panels: {
          calculator: 'detail-calculator',
          encyclopedia: 'detail-encyclopedia'
        }
      });
    }, function (error) {
      showError(error);
    });
  }

  if (global.document.readyState === 'loading') {
    global.document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  FM.pages = FM.pages || {};
  FM.pages.indicatorDetail = {
    init: function () {
      boot();
    }
  };
  global.FMIndicatorDetail = FM.pages.indicatorDetail;

})(window);
