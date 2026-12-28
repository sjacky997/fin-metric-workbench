(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};

  var types = [
    { id: 'macro', label_zh: '宏觀', label_en: 'Macro' },
    { id: 'profitability', label_zh: '盈利能力', label_en: 'Profitability' },
    { id: 'growth', label_zh: '成長能力', label_en: 'Growth' },
    { id: 'solvency', label_zh: '償債能力', label_en: 'Solvency' },
    { id: 'operation', label_zh: '營運效率', label_en: 'Operating efficiency' },
    { id: 'cashflow', label_zh: '現金流', label_en: 'Cash flow' },
    { id: 'valuation', label_zh: '估值', label_en: 'Valuation' },
    { id: 'quality', label_zh: '品質', label_en: 'Quality' },
    { id: 'risk', label_zh: '風險', label_en: 'Risk' },
    { id: 'trend', label_zh: '趨勢', label_en: 'Trend' },
    { id: 'momentum', label_zh: '動量', label_en: 'Momentum' },
    { id: 'volatility', label_zh: '波動率', label_en: 'Volatility' },
    { id: 'volume', label_zh: '成交量', label_en: 'Volume' },
    { id: 'composite', label_zh: '綜合', label_en: 'Composite' },
    { id: 'per_share', label_zh: '每股', label_en: 'Per share' },
    { id: 'governance', label_zh: '公司治理', label_en: 'Governance' }
  ];

  var frequencies = [
    { id: 'daily', label_zh: '每日', label_en: 'Daily' },
    { id: 'weekly', label_zh: '每週', label_en: 'Weekly' },
    { id: 'monthly', label_zh: '每月', label_en: 'Monthly' },
    { id: 'quarterly', label_zh: '每季', label_en: 'Quarterly' },
    { id: 'yearly', label_zh: '每年', label_en: 'Yearly' }
  ];

  var accountingStandards = [
    { id: 'official', label_zh: '官方統計口徑', label_en: 'Official statistical methodology' },
    { id: 'sector', label_zh: '行業披露口徑', label_en: 'Sector disclosure basis' },
    { id: 'market', label_zh: '市場數據口徑', label_en: 'Market data basis' },
    { id: 'CAS', label_zh: '中國企業會計準則', label_en: 'Chinese Accounting Standards' },
    { id: 'IFRS', label_zh: '國際財務報告準則', label_en: 'IFRS' },
    { id: 'US GAAP', label_zh: '美國公認會計原則', label_en: 'US GAAP' }
  ];

  var thumbnailTypes = [
    { id: 'trend', label_zh: '趨勢', label_en: 'Trend' },
    { id: 'bars', label_zh: '柱狀', label_en: 'Bars' },
    { id: 'ring', label_zh: '環形', label_en: 'Ring' },
    { id: 'grid', label_zh: '網格', label_en: 'Grid' },
    { id: 'flow', label_zh: '流向', label_en: 'Flow' },
    { id: 'formula', label_zh: '公式', label_en: 'Formula' }
  ];

  var sectorLabels = [
    { id: 'banking', label_zh: '銀行業', label_en: 'Banking' },
    { id: 'technology-saas', label_zh: '科技與 SaaS', label_en: 'Technology & SaaS' },
    { id: 'manufacturing', label_zh: '製造業', label_en: 'Manufacturing' },
    { id: 'consumer-retail', label_zh: '消費零售', label_en: 'Consumer & retail' },
    { id: 'real-estate', label_zh: '房地產', label_en: 'Real estate' },
    { id: 'energy-utilities', label_zh: '能源與公用事業', label_en: 'Energy & utilities' }
  ];

  function find(list, id) {
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].id === id) {
        return list[i];
      }
    }
    return null;
  }

  function labelOf(list, id, lang) {
    var item = find(list, id);
    if (!item) {
      return id || '';
    }
    return lang === 'en' ? item.label_en : item.label_zh;
  }

  function inferType(item) {
    if (item && item.indicator_types && item.indicator_types.length) {
      return item.indicator_types[0];
    }
    if (!item) {
      return '';
    }
    if (item.category === 'macro') {
      return 'macro';
    }
    if (item.category === 'valuation') {
      return 'valuation';
    }
    if (item.category === 'sector') {
      return 'risk';
    }
    return 'profitability';
  }

  function inferFrequency(item) {
    return (item && item.frequency) || 'quarterly';
  }

  function inferThumbnail(item) {
    if (item && item.ui && item.ui.thumbnail_type) {
      return item.ui.thumbnail_type;
    }
    if (!item) {
      return 'formula';
    }
    var mapping = {
      macro: 'trend',
      general: 'bars',
      sector: 'grid',
      valuation: 'ring'
    };
    return mapping[item.category] || 'formula';
  }

  function inferSectors(item) {
    return (item && item.sector_tags) || [];
  }

  var api = {
    types: types,
    frequencies: frequencies,
    accountingStandards: accountingStandards,
    thumbnailTypes: thumbnailTypes,
    sectorLabels: sectorLabels,
    typeLabel: function (id, lang) {
      return labelOf(types, id, lang);
    },
    frequencyLabel: function (id, lang) {
      return labelOf(frequencies, id, lang);
    },
    thumbnailLabel: function (id, lang) {
      return labelOf(thumbnailTypes, id, lang);
    },
    sectorLabel: function (id, lang) {
      return labelOf(sectorLabels, id, lang);
    },
    inferType: inferType,
    inferFrequency: inferFrequency,
    inferThumbnail: inferThumbnail,
    inferSectors: inferSectors
  };

  FM.config = FM.config || {};
  FM.config.indicatorTypes = api;
  global.FMIndicatorTypes = api;

})(window);
