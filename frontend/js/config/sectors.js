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
    },
    {
      id: 'insurance',
      name_zh: '保險業',
      name_en: 'Insurance',
      description_zh: '以 NBV、內含價值、續期率、代理人產能與償付能力為核心，觀察壽險與財險的價值創造與資本約束。',
      description_en: 'Uses NBV, embedded value, persistency, agent productivity, and solvency to assess value creation and capital constraints.',
      aliases: ['保險', '保險業', 'insurance', 'insurer'],
      note_zh: '保險指標受精算假設與監管口徑影響大，應同時看價值成長、現金流與資本充足。',
      note_en: 'Insurance metrics depend heavily on actuarial assumptions and regulation; read value growth with cash flow and capital.'
    },
    {
      id: 'brokers',
      name_zh: '券商',
      name_en: 'Brokerages',
      description_zh: '經紀市佔、兩融、投行儲備、AUM、自營倉位與景氣綜合指標，串聯交易、資本中介與投資業務。',
      description_en: 'Brokerage share, margin financing, investment-banking pipeline, AUM, proprietary positions, and activity composites connect trading and capital intermediation.',
      aliases: ['券商', '證券', 'broker', 'brokerage', 'securities'],
      note_zh: '券商盈利對成交額、流動性與政策預期高度敏感，需注意自營倉位放大的 Beta。',
      note_en: 'Brokerage earnings are sensitive to turnover, liquidity, and policy expectations; proprietary positions amplify beta.'
    },
    {
      id: 'semiconductor',
      name_zh: '半導體',
      name_en: 'Semiconductors',
      description_zh: '稼動率、出貨量、良率、Capex、先進製程與存貨週轉，共同決定晶圓廠的供需與折舊吸收。',
      description_en: 'Utilisation, shipments, yield, capex, advanced nodes, and inventory days determine supply-demand and depreciation absorption.',
      aliases: ['半導體', '晶圓', 'semiconductor', 'wafer', 'foundry'],
      note_zh: '半導體是資本與技術密集產業，Capex 與良率領先毛利，庫存拐點常領先毛利率 1–2 季。',
      note_en: 'Semiconductors are capital- and technology-intensive; capex and yield lead margins, while inventory turns often lead margins by one to two quarters.'
    },
    {
      id: 'new-energy-vehicle',
      name_zh: '新能源車與鋰電',
      name_en: 'EV & lithium',
      description_zh: '以單車帶電量、電池稼動率、鋰價傳導、TCO 與儲能佔比，觀察電池需求與產業鏈利潤分配。',
      description_en: 'Tracks battery capacity per vehicle, battery utilisation, lithium pass-through, TCO, and storage mix.',
      aliases: ['新能源車', '電動車', '鋰電', '電池', 'EV', 'lithium', 'battery'],
      note_zh: '鋰價與補貼政策會快速改變產業鏈利潤分配，需同時看量、價與庫存。',
      note_en: 'Lithium prices and subsidies quickly shift supply-chain profit; read volume, price, and inventory together.'
    },
    {
      id: 'internet-platforms',
      name_zh: '互聯網平台',
      name_en: 'Internet platforms',
      description_zh: 'DAU/MAU、ARPU、每 DAU 收入、Take Rate、使用時長與 CAC 回收期，衡量用戶黏性與變現效率。',
      description_en: 'DAU/MAU, ARPU, revenue per DAU, take rate, time spent, and CAC payback measure engagement and monetisation.',
      aliases: ['互聯網', '平台', 'internet', 'platform', 'social', 'e-commerce'],
      note_zh: '平台應同時看用戶規模、黏性與變現，避免以總收入掩蓋 ARPU 或留存惡化。',
      note_en: 'Read scale with engagement and monetisation to avoid headline revenue masking ARPU or retention weakness.'
    },
    {
      id: 'pharma-biotech',
      name_zh: '醫藥與生物科技',
      name_en: 'Pharma & biotech',
      description_zh: '管線 NPV／rNPV、研發回報、專利懸崖、臨床成功率與研發資本化，是創新藥價值與風險的核心。',
      description_en: 'Pipeline NPV/rNPV, R&D returns, patent cliffs, clinical success, and R&D capitalisation drive innovative-drug value and risk.',
      aliases: ['醫藥', '生物科技', '生技', 'pharma', 'biotech', 'biopharma'],
      note_zh: '創新藥估值高度依賴成功率與折現率假設；資本化率需與現金流及研發階段交叉檢查。',
      note_en: 'Innovative-drug valuation is highly assumption-driven; check capitalisation against cash flow and R&D stage.'
    },
    {
      id: 'automotive',
      name_zh: '傳統汽車',
      name_en: 'Automotive',
      description_zh: '單車毛利與淨利、產能利用率、經銷商庫存、終端折扣與金融滲透，衡量整車廠的盈利壓力。',
      description_en: 'Per-vehicle profit, utilisation, dealer inventory, discounts, and finance penetration measure automaker pressure.',
      aliases: ['汽車', '整車', 'automotive', 'auto', 'OEM'],
      note_zh: '汽車業固定成本高，銷量與價格戰會快速放大盈利波動；需看庫存與折扣。',
      note_en: 'Automakers have high fixed expense; volume and price competition amplify earnings volatility; watch inventory and discounts.'
    },
    {
      id: 'agriculture',
      name_zh: '農業與養殖',
      name_en: 'Agriculture',
      description_zh: '完全成本、豬糧比價、能繁母豬存欄、頭均盈利與出欄體重，串聯生豬周期的供給與利潤。',
      description_en: 'Full expense, hog-corn ratio, sow inventory, per-head profit, and slaughter weight connect hog-cycle supply and profit.',
      aliases: ['農業', '養殖', '生豬', 'agriculture', 'farming', 'hog'],
      note_zh: '生豬周期由能繁母豬領先約 10 個月，成本與豬糧比價決定周期底部的虧損深度。',
      note_en: 'Breeding sows lead the hog cycle by about 10 months; expense and the hog-corn ratio determine losses at the cycle low.'
    },
    {
      id: 'chemicals',
      name_zh: '化工',
      name_en: 'Chemicals',
      description_zh: '價差、開工率、產成品存貨與庫存周期，反映化工企業毛利率與供需位置。',
      description_en: 'Spreads, operating rates, finished-goods inventory, and cycle position reflect chemical margins and supply-demand.',
      aliases: ['化工', '化學', 'chemical', 'chemicals', 'petrochemical'],
      note_zh: '價差比絕對價格更重要；開工率需分品種並與庫存周期交叉驗證。',
      note_en: 'Spreads matter more than absolute prices; read operating rates by product and cross-check with the inventory cycle.'
    },
    {
      id: 'steel',
      name_zh: '鋼鐵',
      name_en: 'Steel',
      description_zh: '高爐與電爐噸鋼毛利、開工率、產能利用率、盈利面與鐵水產量，衡量供給彈性與周期位置。',
      description_en: 'Blast and electric-furnace margins, operating and utilisation rates, profitable-mill share, and hot metal output gauge supply flexibility.',
      aliases: ['鋼鐵', '鋼廠', 'steel', 'steelmaker', 'iron'],
      note_zh: '電爐對利潤更敏感，接近盈虧線時率先減產；高爐調整較慢但成本曲線不同。',
      note_en: 'Electric furnaces respond first near break-even; blast furnaces adjust more slowly with a different expense curve.'
    },
    {
      id: 'consumer-electronics',
      name_zh: '消費電子',
      name_en: 'Consumer electronics',
      description_zh: '出貨量、BOM 佔比、稼動率、良率、渠道庫存、ASP 與搭載率，衡量供應鏈量價與新機周期。',
      description_en: 'Shipments, BOM share, utilisation, yield, channel inventory, ASP, and attach rates measure supply-chain volume and pricing.',
      aliases: ['消費電子', '電子', '手機', 'consumer electronics', 'smartphone', 'hardware'],
      note_zh: '新機周期與渠道庫存會放大波動；良率與稼動率是固定成本攤薄的關鍵。',
      note_en: 'Launch cycles and channel inventory amplify volatility; yield and utilisation drive fixed-expense absorption.'
    },
    {
      id: 'telecom',
      name_zh: '電信運營商',
      name_en: 'Telecom',
      description_zh: '移動與家庭 ARPU、5G 滲透、用戶淨增、Capex 與流量增速，衡量收入與現金流結構。',
      description_en: 'Mobile and home ARPU, 5G penetration, net adds, capex, and data growth measure revenue and cash flow.',
      aliases: ['電信', '運營商', 'telecom', 'carrier', 'mobile'],
      note_zh: '5G 滲透見頂後，ARPU 與流量變現成為主要增長來源；Capex 下降可改善現金流。',
      note_en: 'After 5G saturation, ARPU and data monetisation drive growth; lower capex improves cash flow.'
    },
    {
      id: 'logistics',
      name_zh: '物流',
      name_en: 'Logistics',
      description_zh: '單票收入與單票成本，衡量快遞企業件量與單位經濟效益的賽跑。',
      description_en: 'Revenue and expense per parcel measure the race between volume and unit economics.',
      aliases: ['物流', '快遞', 'logistics', 'express', 'courier'],
      note_zh: '單票毛利是核心，需看件量增速、規模效應與末端派送成本。',
      note_en: 'Per-parcel gross profit is central; watch volume growth, scale, and last-mile expense.'
    },
    {
      id: 'shipping',
      name_zh: '航運',
      name_en: 'Shipping',
      description_zh: 'BDI、SCFI、BCI 等運價指數與船舶利用率，直接驅動航運企業收入與固定成本攤薄。',
      description_en: 'Freight indices such as BDI, SCFI, and BCI, plus vessel utilisation, drive shipping revenue and fixed-expense absorption.',
      aliases: ['航運', '海運', 'shipping', 'freight', 'container'],
      note_zh: '運價指數波動大，需看航線、船型與季節性；船舶利用率影響固定成本攤薄。',
      note_en: 'Freight indices are volatile; consider routes, vessel types, and seasonality; utilisation drives fixed-expense absorption.'
    },
    {
      id: 'restaurants',
      name_zh: '餐飲',
      name_en: 'Restaurants',
      description_zh: '翻台率、客單價、單店 EBITDA 與投資回收期，拆解同店增長的量價與單店經濟性。',
      description_en: 'Table turnover, average ticket, store EBITDA, and payback decompose same-store growth and unit economics.',
      aliases: ['餐飲', '餐廳', 'restaurant', 'dining', 'food service'],
      note_zh: '連鎖擴張的可持續性取決於單店模型與回收期；同店增長需區分量、價與新店。',
      note_en: 'Sustainable expansion depends on unit economics and payback; decompose same-store growth into volume, price, and new stores.'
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
