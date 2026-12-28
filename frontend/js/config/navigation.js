(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};

  var site = {
    title_zh: '金融指標計算服務',
    title_en: 'Financial Indicator Workbench',
    tagline_zh: '查公式、看口徑、輸入數值，即可得到可追溯的指標結果。',
    tagline_en: 'Look up formulas, inspect definitions, and calculate with traceable inputs.'
  };

  var categories = [
    { id: 'all', label_zh: '全部', label_en: 'All' },
    { id: 'macro', label_zh: '宏觀市場', label_en: 'Macro' },
    { id: 'general', label_zh: '通用財務', label_en: 'General finance' },
    { id: 'sector', label_zh: '行業板塊', label_en: 'Sector' },
    { id: 'valuation', label_zh: '估值與市場', label_en: 'Valuation & market' },
    { id: 'technical', label_zh: '技術分析', label_en: 'Technical analysis' }
  ];

  var views = [
    { id: 'calculator', label_zh: '計算服務', label_en: 'Calculator' },
    { id: 'encyclopedia', label_zh: '指標百科', label_en: 'Encyclopedia' }
  ];

  var valuationGroups = [
    { id: 'all', label_zh: '全部估值', label_en: 'All valuation' },
    { id: 'pe', label_zh: '市盈率類', label_en: 'Price multiples' },
    { id: 'pb', label_zh: '市淨率類', label_en: 'Book multiples' },
    { id: 'ev', label_zh: '企業價值類', label_en: 'Enterprise value' },
    { id: 'yield', label_zh: '收益率類', label_en: 'Yield' },
    { id: 'other', label_zh: '其他市場指標', label_en: 'Other market metrics' }
  ];

  var macroGroups = [
    { id: 'all', label_zh: '全部宏觀', label_en: 'All macro' },
    { id: 'growth', label_zh: '經濟增長與實體活動', label_en: 'Growth and real activity' },
    { id: 'prices', label_zh: '價格與通脹', label_en: 'Prices and inflation' },
    { id: 'money', label_zh: '貨幣、信貸與流動性', label_en: 'Money, lending, and liquidity' },
    { id: 'fiscal', label_zh: '財政政策', label_en: 'Fiscal policy' },
    { id: 'labor', label_zh: '就業與勞動市場', label_en: 'Employment and labour' },
    { id: 'trade', label_zh: '對外貿易與國際收支', label_en: 'Trade and international payments' },
    { id: 'property', label_zh: '房地產與資產價格', label_en: 'Real estate and asset prices' },
    { id: 'markets', label_zh: '金融市場與風險偏好', label_en: 'Financial markets and risk appetite' }
  ];

  var technicalGroups = [
    { id: 'all', label_zh: '全部技術', label_en: 'All technical' },
    { id: 'trend', label_zh: '趨勢與均線', label_en: 'Trend & moving averages' },
    { id: 'momentum', label_zh: '動量與震盪', label_en: 'Momentum & oscillators' },
    { id: 'volatility', label_zh: '波動率與通道', label_en: 'Volatility & channels' },
    { id: 'volume', label_zh: '成交量與資金流', label_en: 'Volume & money flow' },
    { id: 'composite', label_zh: '綜合與其他', label_en: 'Composite & miscellaneous' }
  ];

  var caseTypes = [
    { id: 'all', label_zh: '全部案例', label_en: 'All cases' },
    { id: 'dupont', label_zh: '杜邦分析', label_en: 'DuPont analysis' },
    { id: 'benchmark', label_zh: '行業對標', label_en: 'Sector benchmarking' },
    { id: 'basic', label_zh: '基礎計算', label_en: 'Basic calculation' }
  ];

  var headerLinks = [
    { id: 'home', href: 'index.html', label_zh: '首頁', label_en: 'Home' },
    { id: 'technical', href: 'technical.html', label_zh: '技術分析', label_en: 'Technical analysis', feature: 'technical' },
    { id: 'models', href: 'models.html', label_zh: '模型', label_en: 'Models' },
    { id: 'search', href: 'search.html', label_zh: '搜尋', label_en: 'Search' },
    { id: 'cases', href: 'cases.html', label_zh: '案例庫', label_en: 'Cases' },
    { id: 'feedback', href: 'feedback.html', label_zh: '意見反饋', label_en: 'Feedback' }
  ];

  var pageUrls = {
    home: 'index.html',
    detail: 'indicator.html',
    macro: 'macro.html',
    general: 'general.html',
    sector: 'sector.html',
    valuation: 'valuation.html',
    technical: 'technical.html',
    models: 'models.html',
    modelDetail: 'model.html',
    search: 'search.html',
    cases: 'cases.html',
    feedback: 'feedback.html',
    settings: 'settings.html'
  };

  var pageTitles = {
    home: { zh: '指標總覽', en: 'Indicator overview' },
    detail: { zh: '指標詳情', en: 'Indicator detail' },
    macro: { zh: '宏觀市場', en: 'Macro market' },
    general: { zh: '通用財務', en: 'General finance' },
    sector: { zh: '行業板塊', en: 'Sector' },
    valuation: { zh: '估值與市場', en: 'Valuation & market' },
    technical: { zh: '技術分析', en: 'Technical analysis' },
    models: { zh: '量化模型', en: 'Models' },
    modelDetail: { zh: '模型詳情', en: 'Model detail' },
    search: { zh: '搜尋與篩選', en: 'Search' },
    cases: { zh: '案例庫', en: 'Cases' },
    feedback: { zh: '意見反饋', en: 'Feedback' },
    settings: { zh: '設定', en: 'Settings' }
  };

  function technicalEnabled() {
    return !FM.config || !FM.config.featureFlags || FM.config.featureFlags.isEnabled('technical');
  }

  function getCategories() {
    return categories.filter(function (item) {
      return item.id !== 'technical' || technicalEnabled();
    });
  }

  function findIn(list, id) {
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].id === id) {
        return list[i];
      }
    }
    return null;
  }

  function getCategory(id) {
    return findIn(getCategories(), id) || null;
  }

  function getView(id) {
    return findIn(views, id) || views[0];
  }

  function getValuationGroup(id) {
    return findIn(valuationGroups, id) || valuationGroups[0];
  }

  function getCaseType(id) {
    return findIn(caseTypes, id) || caseTypes[0];
  }

  function labelOf(list, id, lang) {
    var item = findIn(list, id);
    if (!item) {
      return id;
    }
    return lang === 'en' ? item.label_en : item.label_zh;
  }

  function categoryLabel(id, lang) {
    return labelOf(categories, id, lang);
  }

  function viewLabel(id, lang) {
    return labelOf(views, id, lang);
  }

  function valuationGroupLabel(id, lang) {
    return labelOf(valuationGroups, id, lang);
  }

  function caseTypeLabel(id, lang) {
    return labelOf(caseTypes, id, lang);
  }

  function categoryHref(id) {
    if (id === 'macro') {
      return 'macro.html';
    }
    if (id === 'general') {
      return 'general.html';
    }
    if (id === 'sector') {
      return 'sector.html';
    }
    if (id === 'valuation') {
      return 'valuation.html';
    }
    if (id === 'technical') {
      return 'technical.html';
    }
    return 'index.html';
  }

  function getFundamentalCategories() {
    return categories.filter(function (item) {
      return item.id !== 'technical';
    });
  }

  var api = {
    site: site,
    categories: categories,
    views: views,
    valuationGroups: valuationGroups,
    macroGroups: macroGroups,
    technicalGroups: technicalGroups,
    caseTypes: caseTypes,
    headerLinks: headerLinks,
    pageUrls: pageUrls,
    pageTitles: pageTitles,
    getCategories: getCategories,
    getFundamentalCategories: getFundamentalCategories,
    getCategory: getCategory,
    getView: getView,
    getValuationGroup: getValuationGroup,
    getMacroGroup: function (id) {
      return findIn(macroGroups, id) || macroGroups[0];
    },
    getTechnicalGroup: function (id) {
      return findIn(technicalGroups, id) || technicalGroups[0];
    },
    getCaseType: getCaseType,
    categoryLabel: categoryLabel,
    viewLabel: viewLabel,
    valuationGroupLabel: valuationGroupLabel,
    caseTypeLabel: caseTypeLabel,
    categoryHref: categoryHref,
    labelOf: labelOf
  };

  FM.config = FM.config || {};
  FM.config.navigation = api;
  global.FMNavigation = api;

})(window);
