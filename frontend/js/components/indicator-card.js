(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};

  var CATEGORY_DUPLICATES = {
    macro: ['宏觀', '宏觀市場', '宏觀經濟', 'macro'],
    general: ['通用財務', '通用', '財務通用', 'general'],
    sector: ['行業板塊', '行業', '行業專業', '板塊', 'sector', 'industry', 'professional'],
    valuation: ['估值與市場', '估值', '市場', 'valuation', 'market'],
    technical: ['技術分析', '技術', 'technical']
  };

  function esc(value) {
    return FM.utils && FM.utils.format ? FM.utils.format.escapeHtml(value) : String(value || '');
  }

  function lang() {
    return FM.state && FM.state.get ? FM.state.get().lang : 'zh';
  }

  function view() {
    var current = FM.state && FM.state.get ? FM.state.get().view : 'calculator';
    return current === 'encyclopedia' ? 'encyclopedia' : 'calculator';
  }

  function thumbnailSvg(type) {
    var label = FM.state && FM.state.get && FM.state.get().lang === 'en' ? 'Illustration' : '示意圖';
    var open = '<svg class="thumb-svg" viewBox="0 0 160 96" role="img" aria-label="' + esc(label) + '" focusable="false">';
    var close = '</svg>';
    if (type === 'bars') {
      return open +
        '<rect x="18" y="58" width="18" height="28" rx="4" class="thumb-fill thumb-fill--soft"></rect>' +
        '<rect x="48" y="42" width="18" height="44" rx="4" class="thumb-fill thumb-fill--mid"></rect>' +
        '<rect x="78" y="26" width="18" height="60" rx="4" class="thumb-fill thumb-fill--strong"></rect>' +
        '<rect x="108" y="48" width="18" height="38" rx="4" class="thumb-fill thumb-fill--mid"></rect>' +
        '<path d="M14 86 H146" class="thumb-stroke thumb-stroke--axis"></path>' +
        close;
    }
    if (type === 'ring') {
      return open +
        '<circle cx="80" cy="48" r="29" class="thumb-stroke thumb-stroke--axis" stroke-width="12" fill="none"></circle>' +
        '<circle cx="80" cy="48" r="29" class="thumb-stroke thumb-stroke--strong" stroke-width="12" fill="none" stroke-linecap="round" stroke-dasharray="112 190" transform="rotate(-90 80 48)"></circle>' +
        '<circle cx="80" cy="48" r="12" class="thumb-fill thumb-fill--soft"></circle>' +
        close;
    }
    if (type === 'grid') {
      return open +
        '<rect x="18" y="18" width="34" height="26" rx="6" class="thumb-fill thumb-fill--soft"></rect>' +
        '<rect x="63" y="18" width="34" height="26" rx="6" class="thumb-fill thumb-fill--mid"></rect>' +
        '<rect x="108" y="18" width="34" height="26" rx="6" class="thumb-fill thumb-fill--soft"></rect>' +
        '<rect x="18" y="52" width="34" height="26" rx="6" class="thumb-fill thumb-fill--mid"></rect>' +
        '<rect x="63" y="52" width="34" height="26" rx="6" class="thumb-fill thumb-fill--strong"></rect>' +
        '<rect x="108" y="52" width="34" height="26" rx="6" class="thumb-fill thumb-fill--soft"></rect>' +
        close;
    }
    if (type === 'flow') {
      return open +
        '<path d="M18 48 C38 18, 58 78, 78 48 S118 18, 142 48" class="thumb-stroke thumb-stroke--strong" fill="none" stroke-width="4" stroke-linecap="round"></path>' +
        '<circle cx="18" cy="48" r="5" class="thumb-fill thumb-fill--mid"></circle>' +
        '<circle cx="78" cy="48" r="5" class="thumb-fill thumb-fill--mid"></circle>' +
        '<circle cx="142" cy="48" r="5" class="thumb-fill thumb-fill--strong"></circle>' +
        close;
    }
    if (type === 'formula') {
      return open +
        '<rect x="18" y="18" width="124" height="60" rx="12" class="thumb-fill thumb-fill--soft"></rect>' +
        '<text x="80" y="58" text-anchor="middle" class="thumb-text">ƒ(x)</text>' +
        close;
    }
    return open +
      '<path d="M16 74 L38 58 L58 64 L82 34 L104 46 L142 20" class="thumb-stroke thumb-stroke--strong" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path>' +
      '<path d="M16 84 H144" class="thumb-stroke thumb-stroke--axis"></path>' +
      '<circle cx="82" cy="34" r="4" class="thumb-fill thumb-fill--mid"></circle>' +
      '<circle cx="142" cy="20" r="4" class="thumb-fill thumb-fill--strong"></circle>' +
      close;
  }

  function normalizeList(values) {
    if (!Array.isArray(values)) {
      return [];
    }
    return values.filter(function (value) {
      return value !== null && value !== undefined && String(value).trim() !== '';
    }).map(function (value) {
      return String(value).trim();
    });
  }

  function removeWords(words, values) {
    return words.filter(function (tag) {
      var lower = String(tag).toLowerCase();
      return !values.some(function (word) {
        return String(word).toLowerCase() === lower;
      });
    });
  }

  function filterTags(tags, options) {
    options = options || {};
    var item = options.item || {};
    var category = options.category || item.category || '';
    var words = (CATEGORY_DUPLICATES[category] || []).slice();
    if (options.sectorMode) {
      words = words.concat(['專業', '通用', 'professional', 'general']);
    }
    if (options.sectorId && options.sectorId !== 'all' && FM.config.sectors) {
      var sector = FM.config.sectors.getSector(options.sectorId);
      if (sector) {
        words.push(sector.id, sector.name_zh, sector.name_en);
        words = words.concat(sector.aliases || []);
      }
    }
    var cleaned = removeWords(normalizeList(tags), words);
    var seen = {};
    return cleaned.filter(function (tag) {
      var key = tag.toLowerCase();
      if (seen[key]) {
        return false;
      }
      seen[key] = true;
      return true;
    });
  }

  function badgeInfo(item, options) {
    options = options || {};
    var language = lang();
    if (options.sectorMode && options.sectorId && options.sectorId !== 'all') {
      var professional = (item.sector_tags || []).indexOf(options.sectorId) !== -1;
      return {
        text: professional
          ? (language === 'en' ? 'Sector-specific' : '專業')
          : (language === 'en' ? 'General' : '通用'),
        className: 'badge--role',
        professional: professional
      };
    }
    var label = FM.config.navigation.categoryLabel(item.category, language);
    return {
      text: label,
      className: 'badge--cat badge--' + (item.category || 'other'),
      professional: false
    };
  }

  function indicatorUrl(item, options) {
    var currentView = options && options.view ? options.view : view();
    return 'indicator.html?id=' + encodeURIComponent(item.id) + '&view=' + encodeURIComponent(currentView);
  }

  function renderCard(item, options) {
    options = options || {};
    var language = lang();
    var badge = badgeInfo(item, options);
    var tags = filterTags(item.ui && item.ui.tags, {
      item: item,
      category: item.category,
      sectorMode: options.sectorMode,
      sectorId: options.sectorId
    });
    var title = language === 'en' ? (item.title_en || item.name_en) : (item.title_zh || item.name_zh);
    var subtitle = language === 'en' ? item.subtitle_en : item.subtitle_zh;
    var frequency = FM.config.indicatorTypes.frequencyLabel(item.frequency, language);
    var hasSignal = !!(item.signal_guide && item.signal_guide.length);
    var signalBadge = hasSignal
      ? '<span class="card-signal-badge">' + (language === 'en' ? 'Signal guide' : '訊號圖示') + '</span>'
      : '';
    var note = '';
    if (options.sectorMode && options.sectorId && options.sectorId !== 'all' && !badge.professional &&
        (!FM.config.featureFlags || FM.config.featureFlags.isEnabled('sectorNotes'))) {
      note = FM.config.sectors.getNote(options.sectorId, language);
    }
    var tagHtml = tags.length
      ? '<div class="card-tags">' + tags.map(function (tag) {
        return '<span class="tag">' + esc(tag) + '</span>';
      }).join('') + '</div>'
      : '';
    var noteHtml = note
      ? '<p class="card-note">' + esc(note) + '</p>'
      : '';
    var terms = (item.key_terms || []).slice(0, 2);
    var termsHtml = terms.length
      ? '<div class="card-terms">' + terms.map(function (term) {
        var label = language === 'en' ? term.label_en : term.label_zh;
        var definition = language === 'en' ? term.definition_en : term.definition_zh;
        return '<span class="card-term" title="' + esc(definition || '') + '"><strong>' +
          esc(term.term) + '</strong> ' + esc(label) + '</span>';
      }).join('') + '</div>'
      : '';
    var linkLabel = language === 'en'
      ? (view() === 'encyclopedia' ? 'View encyclopedia →' : 'Open calculator →')
      : (view() === 'encyclopedia' ? '查看百科 →' : '打開服務 →');
    var type = item.ui && item.ui.thumbnail_type
      ? item.ui.thumbnail_type
      : FM.config.indicatorTypes.inferThumbnail(item);
    return '' +
      '<article class="card" data-id="' + esc(item.id) + '">' +
        '<div class="card__thumb card__thumb--' + esc(type) + '">' +
          thumbnailSvg(type) +
          '<span class="badge ' + esc(badge.className) + '">' + esc(badge.text) + '</span>' +
        '</div>' +
        '<div class="card__body">' +
          '<div class="card__meta">' +
            '<span class="card__abbr">' + esc(item.abbr || '') + '</span>' +
            '<span class="card__freq">' + esc(frequency) + '</span>' +
            signalBadge +
          '</div>' +
          '<h3 class="card__title">' + esc(title) + '</h3>' +
          '<p class="card__subtitle">' + esc(subtitle) + '</p>' +
          termsHtml +
          tagHtml +
          noteHtml +
        '</div>' +
        '<div class="card__footer">' +
          '<a class="card-link" href="' + esc(indicatorUrl(item, options)) + '">' + esc(linkLabel) + '</a>' +
        '</div>' +
      '</article>';
  }

  function renderGrid(items, options) {
    var list = Array.isArray(items) ? items : [];
    if (!list.length) {
      var language = lang();
      return '<div class="empty-state">' +
        '<p class="empty-state__title">' + (language === 'en' ? 'No matching indicators' : '找不到符合條件的指標') + '</p>' +
        '<p class="empty-state__text">' + (language === 'en' ? 'Try a broader keyword or reset the filters.' : '可嘗試更寬鬆的關鍵詞，或重設篩選條件。') + '</p>' +
        '</div>';
    }
    return '<div class="card-grid">' + list.map(function (item) {
      return renderCard(item, options);
    }).join('') + '</div>';
  }

  function renderRow(item, options) {
    options = options || {};
    var language = lang();
    var badge = badgeInfo(item, options);
    var title = language === 'en' ? (item.title_en || item.name_en) : (item.title_zh || item.name_zh);
    var subtitle = language === 'en' ? item.subtitle_en : item.subtitle_zh;
    var frequency = FM.config.indicatorTypes.frequencyLabel(item.frequency, language);
    var typeId = FM.config.indicatorTypes.inferType(item);
    var type = FM.config.indicatorTypes.typeLabel(typeId, language);
    var href = indicatorUrl(item, options);
    var abbr = item.abbr || '';
    var linkLabel = language === 'en'
      ? (view() === 'encyclopedia' ? 'Encyclopedia →' : 'Open →')
      : (view() === 'encyclopedia' ? '百科 →' : '打開 →');
    return '' +
      '<article class="indicator-row" data-id="' + esc(item.id) + '">' +
        '<div class="indicator-row__main">' +
          '<span class="indicator-row__abbr">' + esc(abbr) + '</span>' +
          '<div class="indicator-row__text">' +
            '<h3 class="indicator-row__title"><a href="' + esc(href) + '">' + esc(title) + '</a></h3>' +
            '<p class="indicator-row__subtitle">' + esc(subtitle || '') + '</p>' +
          '</div>' +
        '</div>' +
        '<span class="badge ' + esc(badge.className) + '">' + esc(badge.text) + '</span>' +
        '<span class="indicator-row__freq">' + esc(frequency) + '</span>' +
        '<span class="indicator-row__type">' + esc(type) + '</span>' +
        '<a class="indicator-row__link" href="' + esc(href) + '">' + esc(linkLabel) + '</a>' +
      '</article>';
  }

  function renderList(items, options) {
    var list = Array.isArray(items) ? items : [];
    var language = lang();
    if (!list.length) {
      return '<div class="empty-state">' +
        '<p class="empty-state__title">' + (language === 'en' ? 'No matching indicators' : '找不到符合條件的指標') + '</p>' +
        '<p class="empty-state__text">' + (language === 'en' ? 'Try a broader keyword or reset the filters.' : '可嘗試更寬鬆的關鍵詞，或重設篩選條件。') + '</p>' +
        '</div>';
    }
    return '<div class="indicator-list">' +
      '<div class="indicator-list__head">' +
        '<span>' + (language === 'en' ? 'Indicator' : '指標') + '</span>' +
        '<span>' + (language === 'en' ? 'Category' : '分類') + '</span>' +
        '<span>' + (language === 'en' ? 'Frequency' : '頻率') + '</span>' +
        '<span>' + (language === 'en' ? 'Type' : '類型') + '</span>' +
        '<span></span>' +
      '</div>' +
      list.map(function (item) { return renderRow(item, options); }).join('') +
      '</div>';
  }

  function render(items, options) {
    var layout = FM.state && FM.state.get ? FM.state.get().layout : 'grid';
    return layout === 'list' ? renderList(items, options) : renderGrid(items, options);
  }

  var api = {
    renderCard: renderCard,
    render: render,
    renderGrid: renderGrid,
    renderList: renderList,
    filterTags: filterTags,
    thumbnailSvg: thumbnailSvg
  };

  FM.components = FM.components || {};
  FM.components.indicatorCard = api;
  global.FMIndicatorCard = api;

})(window);
