(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};

  var sectors = [
    {
      id: 'banking',
      name_zh: '銀行業',
      name_en: 'Banking',
      description_zh: '以淨息差、資產質素、撥備覆蓋與資本充足程度為核心，觀察銀行的盈利韌性與風險緩衝。',
      description_en: 'Focuses on net interest margin, asset quality, provision coverage, and capital strength to assess earnings resilience and risk buffers.',
      aliases: ['銀行', '銀行業', 'bank', 'banks', 'banking'],
      note_zh: '通用財務指標在本行業可用作規模與效率的輔助觀察，但資本結構、信貸質量與流動性需要結合專業指標一同判斷。',
      note_en: 'General finance metrics help frame scale and efficiency in banking, while capital structure, loan quality, and liquidity need the sector metrics below.'
    },
    {
      id: 'technology-saas',
      name_zh: '科技與 SaaS',
      name_en: 'Technology & SaaS',
      description_zh: '重視訂閱收入的可持續性、客戶留存與獲客效率，ARR、NDR、CAC、LTV 與 Rule of 40 是常用組合。',
      description_en: 'Tracks recurring revenue durability, retention, and acquisition efficiency through ARR, NDR, CAC, LTV, and Rule of 40.',
      aliases: ['科技', 'SaaS', '軟件', '軟體', 'software', 'technology', 'tech', 'saas'],
      note_zh: '通用財務指標可補充盈利能力與現金流視角；訂閱業務宜同時關注收入質量、留存率與現金消耗速度。',
      note_en: 'General finance metrics add a profitability and cash flow lens; subscription businesses should be read alongside revenue quality, retention, and cash burn.'
    },
    {
      id: 'manufacturing',
      name_zh: '製造業',
      name_en: 'Manufacturing',
      description_zh: '產能利用、原材料價格傳導與存貨周轉決定盈利彈性，需結合訂單、產能與成本結構綜合判斷。',
      description_en: 'Capacity use, input price pass-through, and inventory turnover drive earnings sensitivity to orders and the production mix.',
      aliases: ['製造', '製造業', '工業', 'manufacturing', 'industrial', 'industry'],
      note_zh: '通用財務指標可觀察規模、周轉與槓桿；若原材料價格波動較大，應與產能利用率及原材料敏感度一併解讀。',
      note_en: 'General finance metrics describe scale, turnover, and leverage; when input prices are volatile, read them with capacity use and material sensitivity.'
    },
    {
      id: 'consumer-retail',
      name_zh: '消費零售',
      name_en: 'Consumer & Retail',
      description_zh: '同店增長、坪效與存貨天數反映需求強弱與門店效率，適合配合毛利率及經營現金流分析。',
      description_en: 'Same-store growth, sales per unit of space, and inventory days reveal demand and store productivity alongside margins and operating cash flow.',
      aliases: ['消費', '零售', 'consumer', 'retail', 'commerce'],
      note_zh: '通用財務指標可用於比較盈利與周轉；評估擴張質量時，宜同時觀察同店增長、坪效與存貨周轉。',
      note_en: 'General finance metrics support margin and turnover comparisons; assess expansion quality with same-store growth, space productivity, and inventory turnover.'
    },
    {
      id: 'real-estate',
      name_zh: '房地產',
      name_en: 'Real estate',
      description_zh: '合約負債、三道紅線與銷售周期串聯預售回款、財務約束與項目去化，是判斷現金流安全邊際的關鍵。',
      description_en: 'Contract liabilities, the three red lines, and the sales cycle connect presale receipts, balance-sheet constraints, and project absorption.',
      aliases: ['地產', '房地產', '房地產開發', 'real estate', 'property', 'developer'],
      note_zh: '通用財務指標需配合預售制度與項目周期理解；分析合約負債與負債結構時，注意口徑是否剔除預收款項。',
      note_en: 'General finance metrics need to be read with presale rules and project timing; contract liabilities and leverage should be checked for treatment of presale receipts.'
    },
    {
      id: 'energy-utilities',
      name_zh: '能源與公用事業',
      name_en: 'Energy & utilities',
      description_zh: '利用小時、平準化度電成本與碳強度連接產能效率、成本曲線與轉型壓力，受監管環境影響較大。',
      description_en: 'Utilisation hours, levelised energy expense, and carbon intensity link capacity efficiency, expense curves, and transition pressure under regulation.',
      aliases: ['能源', '公用事業', '電力', 'energy', 'utilities', 'utility', 'power'],
      note_zh: '通用財務指標可衡量資產回報與槓桿；公用事業需結合監管定價、資本開支節奏與利用小時一併評估。',
      note_en: 'General finance metrics frame asset returns and leverage; utilities should be read with regulated pricing, capital spending timing, and utilisation hours.'
    }
  ];

  var notes = {};
  sectors.forEach(function (sector) {
    notes[sector.id] = { zh: sector.note_zh, en: sector.note_en };
  });

  function find(id) {
    for (var i = 0; i < sectors.length; i += 1) {
      if (sectors[i].id === id) {
        return sectors[i];
      }
    }
    return null;
  }

  function nameOf(id, lang) {
    var sector = find(id);
    if (!sector) {
      return '';
    }
    return lang === 'en' ? sector.name_en : sector.name_zh;
  }

  function descriptionOf(id, lang) {
    var sector = find(id);
    if (!sector) {
      return '';
    }
    return lang === 'en' ? sector.description_en : sector.description_zh;
  }

  function noteOf(id, lang) {
    if (!notes[id]) {
      return '';
    }
    return notes[id][lang === 'en' ? 'en' : 'zh'] || '';
  }

  function normalize(text) {
    return String(text || '').trim().toLowerCase();
  }

  function infer(text) {
    var needle = normalize(text);
    if (!needle) {
      return 'all';
    }
    for (var i = 0; i < sectors.length; i += 1) {
      var sector = sectors[i];
      if (normalize(sector.id) === needle || normalize(sector.name_zh) === needle || normalize(sector.name_en) === needle) {
        return sector.id;
      }
      for (var j = 0; j < sector.aliases.length; j += 1) {
        if (normalize(sector.aliases[j]) === needle) {
          return sector.id;
        }
      }
    }
    return 'all';
  }

  function matches(sectorId, value) {
    if (sectorId === 'all') {
      return true;
    }
    var sector = find(sectorId);
    if (!sector) {
      return false;
    }
    var needle = normalize(value);
    if (!needle) {
      return false;
    }
    if (normalize(sector.id) === needle || normalize(sector.name_zh) === needle || normalize(sector.name_en) === needle) {
      return true;
    }
    return sector.aliases.some(function (alias) {
      return normalize(alias) === needle;
    });
  }

  function aliasesOf(id) {
    var sector = find(id);
    return sector ? sector.aliases.slice() : [];
  }

  var api = {
    sectorNotes: notes,
    sectors: sectors,
    getSector: find,
    getSectorName: nameOf,
    getDescription: descriptionOf,
    getNote: noteOf,
    infer: infer,
    matches: matches,
    aliasesOf: aliasesOf
  };

  FM.config = FM.config || {};
  FM.config.sectors = api;
  global.FMSectors = api;

})(window);
