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

  function signalCallout(item) {
    if (!item || !item.signal_guide || !item.signal_guide.length) {
      return '';
    }
    return '<div class="signal-callout">' +
      '<div class="signal-callout__icon">' + signalIcon((item.signal_guide[0] || {}).visual) + '</div>' +
      '<div class="signal-callout__body">' +
        '<strong>' + esc(t('此指標有訊號圖示與歷史案例', 'This indicator has signal icons and historical examples')) + '</strong>' +
        '<span>' + esc(t('訊號解讀位於「指標百科」的分頁中，下方按鈕可直接前往。', 'The signal guide is in the Encyclopedia tab; use the button to open it.')) + '</span>' +
      '</div>' +
      '<button type="button" class="button button--secondary signal-callout__button" data-open-signal-guide="1">' +
        esc(t('查看訊號圖示', 'View signal guide')) +
      '</button>' +
    '</div>';
  }

  function renderCalculator() {
    var node = byId('detail-calculator');
    if (!node || !indicator) {
      return;
    }
    var language = state.get().lang;
    node.innerHTML = '' +
      signalCallout(indicator) +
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
    var signalButton = node.querySelector('[data-open-signal-guide]');
    if (signalButton) {
      signalButton.addEventListener('click', function () {
        state.set('view', 'encyclopedia', { source: 'signal-callout' });
        var panel = global.document.getElementById('signal-panel');
        if (panel) {
          global.setTimeout(function () { panel.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 50);
        }
      });
    }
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
    var dataReference = language === 'en' ? interpretation.data_en : interpretation.data_zh;
    if (!standard && !shortTerm && !longTerm && !dataReference) {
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
        (dataReference ? '<div class="data-reference"><h3>' + esc(t('歷史數據參考', 'Historical data reference')) + '</h3><p>' + esc(dataReference) + '</p></div>' : '') +
        '<div class="impact-grid">' +
          (shortTerm ? '<div class="impact-card impact-card--short"><h3>' + esc(t('短期影響', 'Short-term impact')) + '</h3><p>' + esc(shortTerm) + '</p></div>' : '') +
          (longTerm ? '<div class="impact-card impact-card--long"><h3>' + esc(t('長期影響', 'Long-term impact')) + '</h3><p>' + esc(longTerm) + '</p></div>' : '') +
        '</div>' +
      '</section>';
  }

  function signalIcon(type) {
    var body = '';
    if (type === 'overbought') {
      body = '<path d="M10 34a22 22 0 0 1 44 0" fill="none" stroke="currentColor" stroke-width="3"/><path d="M32 34 44 17" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="34" r="3" fill="currentColor"/>';
    } else if (type === 'divergence') {
      body = '<path d="M8 32 22 18 36 24 56 10" fill="none" stroke="currentColor" stroke-width="3"/><path d="M8 14 22 26 36 20 56 30" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/>';
    } else if (type === 'crossover') {
      body = '<path d="M7 30 22 16 34 26 57 12" fill="none" stroke="currentColor" stroke-width="3"/><path d="M7 14 24 28 38 22 57 30" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="38" cy="21" r="3" fill="currentColor"/>';
    } else if (type === 'trend') {
      body = '<path d="M8 34 20 26 30 30 44 14 56 8" fill="none" stroke="currentColor" stroke-width="3"/><path d="M48 10h9v9" fill="none" stroke="currentColor" stroke-width="3"/>';
    } else if (type === 'range') {
      body = '<path d="M8 13h48M8 31h48" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4"/><path d="M10 23 18 15 26 29 34 18 42 27 54 20" fill="none" stroke="currentColor" stroke-width="3"/>';
    } else if (type === 'reversal') {
      body = '<path d="M8 12 22 33 34 22 56 34" fill="none" stroke="currentColor" stroke-width="3"/><path d="M46 34h10V24" fill="none" stroke="currentColor" stroke-width="3"/>';
    } else if (type === 'breakout') {
      body = '<path d="M10 13h30v18H10z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M32 30 54 9" stroke="currentColor" stroke-width="3"/><path d="M45 9h10v10" fill="none" stroke="currentColor" stroke-width="3"/>';
    } else if (type === 'support') {
      body = '<path d="M8 34h48M8 18h48" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4"/><path d="M12 20 22 31 32 22 42 31 54 20" fill="none" stroke="currentColor" stroke-width="3"/>';
    } else if (type === 'channel') {
      body = '<path d="M8 12 56 4M8 40 56 32" stroke="currentColor" stroke-width="2"/><path d="M10 34 22 16 34 27 46 10" fill="none" stroke="currentColor" stroke-width="3"/>';
    } else if (type === 'volatility') {
      body = '<path d="M32 7v10M32 27v10M16 22h10M38 22h10" stroke="currentColor" stroke-width="3"/><path d="M22 12l10 10-10 10M42 12 32 22l10 10" fill="none" stroke="currentColor" stroke-width="2"/>';
    } else if (type === 'momentum') {
      body = '<path d="M8 34 22 28 32 30 56 8" fill="none" stroke="currentColor" stroke-width="3"/><path d="M47 8h10v10" fill="none" stroke="currentColor" stroke-width="3"/><path d="M10 15h10" stroke="currentColor" stroke-width="2"/>';
    } else if (type === 'volume') {
      body = '<path d="M10 34v-8M19 34V18M28 34V9M37 34v-12M46 34V14M55 34V22" stroke="currentColor" stroke-width="5"/>';
    } else if (type === 'breadth') {
      body = '<path d="M10 34V24M19 34V13M28 34V19M37 34V8M46 34V16M55 34V26" stroke="currentColor" stroke-width="4"/><path d="M8 8h48" stroke="currentColor" stroke-width="1" opacity=".4"/>';
    } else {
      body = '<path d="M8 30 24 18 38 24 56 12" fill="none" stroke="currentColor" stroke-width="3"/><path d="M8 15h48" stroke="currentColor" stroke-width="1" opacity=".4"/>';
    }
    return '<svg class="signal-icon" viewBox="0 0 64 44" aria-hidden="true" role="img">' + body + '</svg>';
  }

  var signalExamples = {
    overbought: [
      ['2020 年 3 月 COVID 衝擊：VIX 升破 80，主要指數 RSI 進入深度超賣，其後在政策刺激下反彈。', 'March 2020 COVID shock: VIX rose above 80, major indices became deeply oversold, and markets rebounded after policy support.'],
      ['2008 年金融危機：信用利差與波動率同步飆升，RSI 長時間處於超賣區。', '2008 financial crisis: spreads and volatility surged while RSI stayed oversold for extended periods.']
    ],
    divergence: [
      ['2000 年納斯達克見頂前，價格創新高而多項動能指標未能同步創新高，其後出現長期熊市。', 'Before the 2000 Nasdaq peak, price made new highs without confirming momentum highs, followed by a long bear market.'],
      ['2015 年 A 股急漲後，指數高位與量能／動能出現背離，隨後去槓桿引發快速回調。', 'After the 2015 A-share rally, price diverged from volume and momentum before deleveraging triggered a sharp selloff.']
    ],
    crossover: [
      ['2020 年 4 月前後，主要指數在極端超賣後出現均線與 MACD 由下向上的交叉，市場進入反彈。', 'Around April 2020, major indices produced upside moving-average and MACD crosses after extreme oversold conditions, marking a rebound.'],
      ['2022 年加息周期中，納斯達克多次出現下向交叉，反彈多為短暫修復而非趨勢反轉。', 'During the 2022 rate-hike cycle, Nasdaq produced repeated downside crosses; rallies were often short-lived rather than trend reversals.']
    ],
    trend: [
      ['2008 年金融危機後，ADX 長期高企且 +DI/−DI 方向明確，顯示強趨勢環境。', 'After the 2008 crisis, ADX stayed elevated with clear +DI/−DI direction, a strong-trend environment.'],
      ['2022 年利率快速上升期間，趨勢型指標長時間維持空方方向，逆勢交易容易失效。', 'During the rapid 2022 rate shock, trend indicators stayed bearish for extended periods and counter-trend trades often failed.']
    ],
    range: [
      ['2015 年 A 股急跌後的震盪期，CHOP 偏高、趨勢指標反覆交叉，均值回歸較趨勢策略有效。', 'In the choppy period after the 2015 A-share selloff, CHOP stayed high and trend signals whipsawed, favoring mean reversion.']
    ],
    reversal: [
      ['2000 年納斯達克高位反轉與 2020 年 3 月低位反轉，都是結構性轉折的典型例子；事後看清晰，事前需確認。', 'The 2000 Nasdaq top and the March 2020 low were structural turns; they look clear in hindsight but need confirmation in real time.']
    ],
    breakout: [
      ['2020 年疫情後復甦期間，指數突破區間高點並伴隨量能放大，是較典型的量價突破。', 'During the post-COVID recovery in 2020, index breakouts above range highs came with volume expansion, a classic volume-price breakout.'],
      ['假突破常見於消息驅動的急漲：突破後迅速收回區間，形成反向訊號。', 'False breakouts are common in news-driven spikes: price breaks out then quickly returns into the range, creating a reversal signal.']
    ],
    support: [
      ['2008 年與 2020 年的急跌段，前低與整數關口多次成為短線支撐；跌破後反彈不過則轉為壓力。', 'In the 2008 and 2020 selloffs, prior lows and round levels repeatedly acted as support; after a break, failed rebounds turned them into resistance.']
    ],
    channel: [
      ['2022 年納斯達克熊市期間，價格多次沿布林帶下軌運行；反彈觸及中軌後再回落。', 'During the 2022 Nasdaq bear market, price often rode the lower Bollinger band; rebounds to the middle band failed.']
    ],
    volatility: [
      ['2020 年 3 月 VIX 急升、ATR 與布林帶寬同步放大，其後波動壓縮並醞釀新方向。', 'In March 2020, VIX and ATR jumped and Bollinger width expanded; volatility later compressed before a new move.'],
      ['2022 年加息期間，震盪後多次出現波動擴張與方向性突破，波動率本身成為重要訊號。', 'During the 2022 tightening cycle, periods of compression repeatedly led to volatility expansion and directional breaks.']
    ],
    momentum: [
      ['2015 年 A 股去槓桿與 2022 年加息周期，動能指標由正轉負後，價格延續下跌；背離訊號需配合價格確認。', 'In the 2015 A-share deleveraging and 2022 rate-hike cycles, momentum turned negative and price followed lower; divergence needs price confirmation.']
    ],
    volume: [
      ['2015 年 A 股高位放量後轉為下跌，量價背離與後續縮量下跌是重要觀察。', 'The 2015 A-share peak saw heavy volume followed by a decline; volume-price divergence and later shrinking-volume drops were important clues.'],
      ['2020 年反彈初期量能回升，OBV 與價格同步，顯示資金確認。', 'In the early 2020 rebound, volume recovered and OBV rose with price, showing money-flow confirmation.']
    ],
    breadth: [
      ['2000 年互聯網泡沫與 2008 年金融危機前，指數創新高但市場寬度未能同步，是典型的寬度背離。', 'Before the 2000 internet bubble and the 2008 crisis, indices made highs without confirming breadth, a classic breadth divergence.']
    ]
  };

  function signalExamplesHtml(visual) {
    var examples = signalExamples[visual] || [];
    if (!examples.length) {
      return '';
    }
    var language = state.get().lang;
    return '<div class="signal-example"><strong>' + esc(t('歷史觀察（僅供理解，不保證重現）', 'Historical observations (for context only; not guaranteed to repeat)')) + '</strong><ul>' +
      examples.map(function (item) {
        return '<li>' + esc(language === 'en' ? item[1] : item[0]) + '</li>';
      }).join('') + '</ul></div>';
  }

  function signalFigure(visual, kind, title) {
    var language = state.get().lang;
    var isPattern = kind === 'pattern';
    var alt = isPattern
      ? (language === 'en' ? 'Illustrative signal diagram' : '訊號示意圖')
      : (language === 'en' ? 'Historical market data chart' : '歷史市場數據圖');
    var caption = isPattern
      ? (language === 'en' ? 'Pattern illustration (not actual price data)' : '訊號示意圖（非實際價格數據）')
      : (language === 'en'
        ? 'Historical data example: S&P 500/Nasdaq; source: Yahoo Finance. For context only.'
        : '歷史數據示例：S&P 500／Nasdaq；資料來源：Yahoo Finance。僅供理解。');
    return '<figure class="signal-art signal-art--' + kind + '">' +
      '<img src="assets/signals/' + esc(visual) + '-' + kind + '.svg?v=20261228-13" alt="' +
      esc(alt + ' · ' + title) + '" loading="lazy">' +
      '<figcaption>' + esc(caption) + '</figcaption>' +
      '</figure>';
  }

  function signalsHtml(item) {
    var sections = item && item.signal_guide;
    if (!sections || !sections.length) {
      return '';
    }
    var language = state.get().lang;
    return '<section class="panel signal-panel" id="signal-panel">' +
      '<div class="section-heading">' +
        '<div>' +
          '<h2>' + esc(t('訊號解讀', 'Signal guide')) + '</h2>' +
          '<p class="section-heading__hint">' + esc(t('以下為一般技術訊號，需配合趨勢、成交量與風險管理使用；圖示為示意。', 'Technical signals are general references and should be combined with trend, volume, and risk management; icons are illustrative.')) + '</p>' +
        '</div>' +
      '</div>' +
      sections.map(function (section) {
        var title = language === 'en' ? section.title_en : section.title_zh;
        var points = (section.points || []).map(function (point) {
          var text = language === 'en' ? point.point_en : point.point_zh;
          return '<li>' + esc(text) + '</li>';
        }).join('');
        return '<div class="signal-section">' +
          '<div class="signal-section__head">' + signalIcon(section.visual) + '<h3>' + esc(title) + '</h3></div>' +
          signalFigure(section.visual, 'pattern', title) +
          '<ul>' + points + '</ul>' +
          signalFigure(section.visual, 'history', title) +
          signalExamplesHtml(section.visual) +
          '</div>';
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
