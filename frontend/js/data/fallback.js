(function (global) {
  'use strict';
  global.FM_FALLBACK_DATA = {
  "meta": {
    "indicator_count": 46,
    "case_count": 3
  },
  "indicators": [
    {
      "id": "macro-cpi",
      "slug": "cpi",
      "name_zh": "CPI · 居民消費價格指數",
      "name_en": "CPI · Consumer Price Index",
      "abbr": "CPI",
      "title_zh": "CPI · 居民消費價格指數",
      "title_en": "CPI · Consumer Price Index",
      "subtitle_zh": "月度 · 衡量通脹水平",
      "subtitle_en": "Monthly · measures inflation",
      "category": "macro",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "居民消費價格指數衡量一個固定消費籃子在一段時間內的價格變動，是觀察通脹壓力的核心指標。",
      "definition_en": "The Consumer Price Index tracks price changes for a fixed basket of consumer goods and services and is a core gauge of inflation.",
      "inputs": [
        {
          "key": "current_index",
          "label_zh": "當期指數",
          "label_en": "Current index",
          "unit": "number",
          "placeholder_zh": "例如 103.5",
          "placeholder_en": "e.g. 103.5",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "base_index",
          "label_zh": "基期指數",
          "label_en": "Base index",
          "unit": "number",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "((current_index / base_index) - 1) * 100",
        "latex": "\\left( \\left( \\text{current\\_index} \\div \\text{base\\_index} \\right) - 1 \\right) \\times 100",
        "logic_desc_zh": "將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。",
        "logic_desc_en": "Substitute the inputs into the formula, evaluate parentheses first, then multiplication and division, then addition and subtraction, and round to the output precision.",
        "edge_cases_zh": "基期指數為零時不可計算；指數需使用相同的籃子、基期與編制口徑。",
        "edge_cases_en": "The result is undefined when the base index is zero; use the same basket, base period, and compilation methodology."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "採用官方統計口徑；比較不同期間時需留意基期、季節調整與編制方法變更。",
        "adjustment_en": "Uses the official statistical methodology. Compare periods with care for base changes, seasonal adjustment, and methodology revisions."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "月度",
          "通脹",
          "物價"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-ppi",
          "macro-policy-rate"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "macro-exchange-rate",
      "slug": "exchange-rate",
      "name_zh": "匯率 · CNY/USD 即期匯率",
      "name_en": "Exchange rate · CNY/USD spot rate",
      "abbr": "CNY/USD",
      "title_zh": "匯率 · CNY/USD 即期匯率",
      "title_en": "Exchange rate · CNY/USD spot rate",
      "subtitle_zh": "每日 · 外匯價格",
      "subtitle_en": "Daily · foreign exchange",
      "category": "macro",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "daily",
      "definition_zh": "以人民幣金額除以美元金額，得到每一美元可兌換的人民幣數量。",
      "definition_en": "Divide the CNY amount by the USD amount to obtain the number of yuan per US dollar.",
      "inputs": [
        {
          "key": "cny_amount",
          "label_zh": "人民幣金額",
          "label_en": "CNY amount",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "usd_amount",
          "label_zh": "美元金額",
          "label_en": "USD amount",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "cny_amount / usd_amount",
        "latex": "\\text{cny\\_amount} \\div \\text{usd\\_amount}",
        "logic_desc_zh": "以同一時點的人民幣金額除以美元金額，得到 CNY/USD 報價。",
        "logic_desc_en": "Divide the CNY amount by the USD amount at the same observation time to obtain the CNY/USD quote.",
        "edge_cases_zh": "美元金額不可為零；比較不同報價慣例時應確認是直接報價還是間接報價。",
        "edge_cases_en": "The USD amount must not be zero; confirm whether the quote convention is direct or indirect when comparing sources."
      },
      "output": {
        "unit": "ratio",
        "precision": 4
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "採用官方統計口徑；比較不同期間時需留意基期、季節調整與編制方法變更。",
        "adjustment_en": "Uses the official statistical methodology. Compare periods with care for base changes, seasonal adjustment, and methodology revisions."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "每日",
          "外匯",
          "匯率"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-policy-rate",
          "macro-treasury-yield"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "macro-gdp",
      "slug": "gdp",
      "name_zh": "GDP · 支出法國內生產總值",
      "name_en": "GDP · Expenditure-based gross domestic product",
      "abbr": "GDP",
      "title_zh": "GDP · 支出法國內生產總值",
      "title_en": "GDP · Expenditure-based gross domestic product",
      "subtitle_zh": "季度 · 經濟總量與增長",
      "subtitle_en": "Quarterly · economic output",
      "category": "macro",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "quarterly",
      "definition_zh": "支出法國內生產總值從最終消費、資本形成與淨出口三個角度加總，衡量一段時間內經濟體創造的最終產品與服務價值。",
      "definition_en": "Expenditure-based GDP sums final consumption, gross capital formation, and net exports to measure the value of final goods and services produced in an economy.",
      "inputs": [
        {
          "key": "final_consumption",
          "label_zh": "最終消費支出",
          "label_en": "Final consumption expenditure",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "gross_capital_formation",
          "label_zh": "資本形成總額",
          "label_en": "Gross capital formation",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "net_exports",
          "label_zh": "貨物和服務淨出口",
          "label_en": "Net exports of goods and services",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "final_consumption + gross_capital_formation + net_exports",
        "latex": "\\text{final\\_consumption} + \\text{gross\\_capital\\_formation} + \\text{net\\_exports}",
        "logic_desc_zh": "將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。",
        "logic_desc_en": "Substitute the inputs into the formula, evaluate parentheses first, then multiplication and division, then addition and subtraction, and round to the output precision.",
        "edge_cases_zh": "淨出口可為負值；三項金額需使用同一幣種、同一期間與同一價格口徑。",
        "edge_cases_en": "Net exports can be negative; all three amounts must use the same currency, period, and price basis."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "CNY"
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "採用官方統計口徑；比較不同期間時需留意基期、季節調整與編制方法變更。",
        "adjustment_en": "Uses the official statistical methodology. Compare periods with care for base changes, seasonal adjustment, and methodology revisions."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "季度",
          "經濟增長",
          "總量"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-cpi",
          "macro-pmi"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "macro-m1-m2-scissors",
      "slug": "m1-m2-scissors",
      "name_zh": "M1-M2 · 剪刀差",
      "name_en": "M1-M2 · Growth differential",
      "abbr": "M1-M2",
      "title_zh": "M1-M2 · 剪刀差",
      "title_en": "M1-M2 · Growth differential",
      "subtitle_zh": "月度 · 貨幣活躍程度",
      "subtitle_en": "Monthly · monetary activity",
      "category": "macro",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "M1 與 M2 增速之差，反映活期資金與廣義貨幣的相對活躍程度，亦稱剪刀差。",
      "definition_en": "The gap between M1 and M2 growth reflects the relative activity of narrow and broad money, often called the scissors differential.",
      "inputs": [
        {
          "key": "m1_growth",
          "label_zh": "M1 同比增速",
          "label_en": "M1 growth rate",
          "unit": "percent",
          "placeholder_zh": "例如 12.5",
          "placeholder_en": "e.g. 12.5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "m2_growth",
          "label_zh": "M2 同比增速",
          "label_en": "M2 growth rate",
          "unit": "percent",
          "placeholder_zh": "例如 12.5",
          "placeholder_en": "e.g. 12.5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "m1_growth - m2_growth",
        "latex": "\\text{m1\\_growth} - \\text{m2\\_growth}",
        "logic_desc_zh": "以 M1 同比增速減去 M2 同比增速，得到兩個增速之間的百分點差距。",
        "logic_desc_en": "Subtract the M2 growth rate from the M1 growth rate to obtain the gap in percentage points.",
        "edge_cases_zh": "增速需使用同一統計口徑與同一期間；差值為負不代表貨幣供應收縮，只表示 M1 增速低於 M2。",
        "edge_cases_en": "Use the same methodology and period; a negative gap does not mean money supply is contracting, only that M1 is growing more slowly than M2."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "採用官方統計口徑；比較不同期間時需留意基期、季節調整與編制方法變更。",
        "adjustment_en": "Uses the official statistical methodology. Compare periods with care for base changes, seasonal adjustment, and methodology revisions."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "月度",
          "流動性",
          "貨幣"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-policy-rate",
          "macro-cpi"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "macro-pmi",
      "slug": "pmi",
      "name_zh": "PMI · 採購經理指數",
      "name_en": "PMI · Purchasing Managers Index",
      "abbr": "PMI",
      "title_zh": "PMI · 採購經理指數",
      "title_en": "PMI · Purchasing Managers Index",
      "subtitle_zh": "月度 · 景氣擴張與收縮",
      "subtitle_en": "Monthly · expansion and contraction",
      "category": "macro",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "採購經理指數由新訂單、生產、就業、供應商配送時間與存貨五個擴散指數加權組成，以五十作為景氣擴張與收縮的分界。",
      "definition_en": "The Purchasing Managers' Index combines five diffusion indices, with 50 marking the boundary between expansion and contraction.",
      "inputs": [
        {
          "key": "new_orders",
          "label_zh": "新訂單指數",
          "label_en": "New orders index",
          "unit": "number",
          "placeholder_zh": "例如 51.2",
          "placeholder_en": "e.g. 51.2",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "production",
          "label_zh": "生產指數",
          "label_en": "Production index",
          "unit": "number",
          "placeholder_zh": "例如 50.8",
          "placeholder_en": "e.g. 50.8",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "employment",
          "label_zh": "就業指數",
          "label_en": "Employment index",
          "unit": "number",
          "placeholder_zh": "例如 49.5",
          "placeholder_en": "e.g. 49.5",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "supplier_deliveries",
          "label_zh": "供應商配送時間指數",
          "label_en": "Supplier deliveries index",
          "unit": "number",
          "placeholder_zh": "例如 50.1",
          "placeholder_en": "e.g. 50.1",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "inventories",
          "label_zh": "存貨指數",
          "label_en": "Inventories index",
          "unit": "number",
          "placeholder_zh": "例如 48.7",
          "placeholder_en": "e.g. 48.7",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "new_orders * 0.3 + production * 0.25 + employment * 0.2 + supplier_deliveries * 0.15 + inventories * 0.1",
        "latex": "\\text{new\\_orders} \\times 0.3 + \\text{production} \\times 0.25 + \\text{employment} \\times 0.2 + \\text{supplier\\_deliveries} \\times 0.15 + \\text{inventories} \\times 0.1",
        "logic_desc_zh": "按權重將五個分項指數加權求和：新訂單 30%、生產 25%、就業 20%、供應商配送時間 15%、存貨 10%。",
        "logic_desc_en": "Weight the five sub-indices as follows: new orders 30%, production 25%, employment 20%, supplier deliveries 15%, and inventories 10%.",
        "edge_cases_zh": "分項指數通常介於 0 與 100；輸入需為同一調查期間與同一統計口徑。",
        "edge_cases_en": "Sub-indices normally range from 0 to 100; use the same survey period and methodology for all inputs."
      },
      "output": {
        "unit": "number",
        "precision": 1
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "採用官方統計口徑；比較不同期間時需留意基期、季節調整與編制方法變更。",
        "adjustment_en": "Uses the official statistical methodology. Compare periods with care for base changes, seasonal adjustment, and methodology revisions."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "月度",
          "景氣",
          "採購"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-gdp",
          "macro-ppi"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "macro-policy-rate",
      "slug": "policy-rate",
      "name_zh": "政策利率 · 實際政策利率",
      "name_en": "Policy rate · Real policy rate",
      "abbr": "Policy rate",
      "title_zh": "政策利率 · 實際政策利率",
      "title_en": "Policy rate · Real policy rate",
      "subtitle_zh": "月度 · 政策利率與通脹",
      "subtitle_en": "Monthly · policy rate and inflation",
      "category": "macro",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "以名義政策利率減去通脹率，衡量政策利率扣除物價變動後的實際水平。",
      "definition_en": "The nominal policy rate less inflation measures the real level of the policy rate after price changes.",
      "inputs": [
        {
          "key": "policy_rate",
          "label_zh": "名義政策利率",
          "label_en": "Nominal policy rate",
          "unit": "percent",
          "placeholder_zh": "例如 12.5",
          "placeholder_en": "e.g. 12.5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "inflation_rate",
          "label_zh": "通脹率",
          "label_en": "Inflation rate",
          "unit": "percent",
          "placeholder_zh": "例如 12.5",
          "placeholder_en": "e.g. 12.5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "policy_rate - inflation_rate",
        "latex": "\\text{policy\\_rate} - \\text{inflation\\_rate}",
        "logic_desc_zh": "以名義政策利率減去通脹率，得到實際政策利率；兩項均以百分點輸入。",
        "logic_desc_en": "Subtract inflation from the nominal policy rate to obtain the real policy rate; both inputs are in percentage points.",
        "edge_cases_zh": "名義利率與通脹率需採用同一期間；負實際利率代表名義利率低於通脹率。",
        "edge_cases_en": "Match the periods for the nominal rate and inflation; a negative real rate means the nominal rate is below inflation."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "採用官方統計口徑；比較不同期間時需留意基期、季節調整與編制方法變更。",
        "adjustment_en": "Uses the official statistical methodology. Compare periods with care for base changes, seasonal adjustment, and methodology revisions."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "月度",
          "利率",
          "央行"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-treasury-yield",
          "macro-cpi"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "macro-ppi",
      "slug": "ppi",
      "name_zh": "PPI · 工業生產者出廠價格指數",
      "name_en": "PPI · Producer Price Index",
      "abbr": "PPI",
      "title_zh": "PPI · 工業生產者出廠價格指數",
      "title_en": "PPI · Producer Price Index",
      "subtitle_zh": "月度 · 觀察上游價格壓力",
      "subtitle_en": "Monthly · upstream price pressure",
      "category": "macro",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "工業生產者出廠價格指數衡量工業企業產品出廠價格的變動，常用於觀察上游價格壓力。",
      "definition_en": "The Producer Price Index tracks changes in factory-gate prices and helps gauge upstream price pressure.",
      "inputs": [
        {
          "key": "current_index",
          "label_zh": "當期指數",
          "label_en": "Current index",
          "unit": "number",
          "placeholder_zh": "例如 101.2",
          "placeholder_en": "e.g. 101.2",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "base_index",
          "label_zh": "基期指數",
          "label_en": "Base index",
          "unit": "number",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "((current_index / base_index) - 1) * 100",
        "latex": "\\left( \\left( \\text{current\\_index} \\div \\text{base\\_index} \\right) - 1 \\right) \\times 100",
        "logic_desc_zh": "將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。",
        "logic_desc_en": "Substitute the inputs into the formula, evaluate parentheses first, then multiplication and division, then addition and subtraction, and round to the output precision.",
        "edge_cases_zh": "基期指數為零時不可計算；需區分同比與環比，並注意出廠價格與採購價格的差異。",
        "edge_cases_en": "The result is undefined when the base index is zero; distinguish year-on-year from month-on-month and note the difference between factory-gate and purchase prices."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "採用官方統計口徑；比較不同期間時需留意基期、季節調整與編制方法變更。",
        "adjustment_en": "Uses the official statistical methodology. Compare periods with care for base changes, seasonal adjustment, and methodology revisions."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "月度",
          "工業",
          "上游價格"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-cpi",
          "macro-pmi"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "macro-treasury-yield",
      "slug": "treasury-yield",
      "name_zh": "國債收益率 · 10Y-1Y 期限利差",
      "name_en": "Treasury yields · 10Y-1Y term spread",
      "abbr": "10Y-1Y",
      "title_zh": "國債收益率 · 10Y-1Y 期限利差",
      "title_en": "Treasury yields · 10Y-1Y term spread",
      "subtitle_zh": "每日 · 利率曲線形態",
      "subtitle_en": "Daily · shape of the yield curve",
      "category": "macro",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "daily",
      "definition_zh": "長短期國債收益率之差，常用於觀察利率曲線形態與市場對增長及通脹的預期。",
      "definition_en": "The spread between long- and short-term treasury yields is used to read the yield curve and expectations for growth and inflation.",
      "inputs": [
        {
          "key": "yield_10y",
          "label_zh": "10 年期國債收益率",
          "label_en": "10-year treasury yield",
          "unit": "percent",
          "placeholder_zh": "例如 12.5",
          "placeholder_en": "e.g. 12.5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "yield_1y",
          "label_zh": "1 年期國債收益率",
          "label_en": "1-year treasury yield",
          "unit": "percent",
          "placeholder_zh": "例如 12.5",
          "placeholder_en": "e.g. 12.5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "yield_10y - yield_1y",
        "latex": "\\text{yield\\_10y} - \\text{yield\\_1y}",
        "logic_desc_zh": "以 10 年期收益率減去 1 年期收益率，得到期限利差（百分點）。",
        "logic_desc_en": "Subtract the 1-year yield from the 10-year yield to obtain the term spread in percentage points.",
        "edge_cases_zh": "兩項收益率需為同一市場、同一時點；負值代表收益率曲線倒掛。",
        "edge_cases_en": "Use the same market and observation time; a negative spread indicates an inverted yield curve."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "採用官方統計口徑；比較不同期間時需留意基期、季節調整與編制方法變更。",
        "adjustment_en": "Uses the official statistical methodology. Compare periods with care for base changes, seasonal adjustment, and methodology revisions."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "每日",
          "利率",
          "曲線"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-policy-rate",
          "macro-cpi"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "general-asset-turnover",
      "slug": "asset-turnover",
      "name_zh": "總資產周轉率 · Asset turnover",
      "name_en": "Asset turnover · Asset turnover",
      "abbr": "Asset turnover",
      "title_zh": "總資產周轉率 · Asset turnover",
      "title_en": "Asset turnover · Asset turnover",
      "subtitle_zh": "季度 · 資產運用效率",
      "subtitle_en": "Quarterly · asset utilisation",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "operation"
      ],
      "frequency": "quarterly",
      "definition_zh": "營業收入除以平均總資產，衡量企業每一元資產在期間內產生的收入。",
      "definition_en": "Revenue divided by average total assets measures the revenue generated per unit of assets during the period.",
      "inputs": [
        {
          "key": "revenue",
          "label_zh": "營業收入",
          "label_en": "Revenue",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "average_total_assets",
          "label_zh": "平均總資產",
          "label_en": "Average total assets",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "revenue / average_total_assets",
        "latex": "\\text{revenue} \\div \\text{average\\_total\\_assets}",
        "logic_desc_zh": "將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。",
        "logic_desc_en": "Substitute the inputs into the formula, evaluate parentheses first, then multiplication and division, then addition and subtraction, and round to the output precision.",
        "edge_cases_zh": "平均總資產不可為零；季節性明顯的企業宜使用同期平均餘額。",
        "edge_cases_en": "Average total assets must not be zero; seasonal businesses should use averages from the matching period."
      },
      "output": {
        "unit": "times",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債的分類可能不同，跨公司比較前應先統一會計口徑。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently. Normalise the basis before comparing companies."
      },
      "ui": {
        "thumbnail_type": "grid",
        "tags": [
          "季度",
          "營運",
          "資產效率"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-roa",
          "general-inventory-turnover"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "general-current-ratio",
      "slug": "current-ratio",
      "name_zh": "流動比率 · Current ratio",
      "name_en": "Current ratio · Current ratio",
      "abbr": "Current ratio",
      "title_zh": "流動比率 · Current ratio",
      "title_en": "Current ratio · Current ratio",
      "subtitle_zh": "季度 · 短期償債能力",
      "subtitle_en": "Quarterly · short-term liquidity",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "solvency"
      ],
      "frequency": "quarterly",
      "definition_zh": "流動資產除以流動負債，衡量企業運用短期資產覆蓋短期負債的能力。",
      "definition_en": "Current assets divided by current liabilities measures the ability of short-term assets to cover short-term obligations.",
      "inputs": [
        {
          "key": "current_assets",
          "label_zh": "流動資產",
          "label_en": "Current assets",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "current_liabilities",
          "label_zh": "流動負債",
          "label_en": "Current liabilities",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "current_assets / current_liabilities",
        "latex": "\\text{current\\_assets} \\div \\text{current\\_liabilities}",
        "logic_desc_zh": "將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。",
        "logic_desc_en": "Substitute the inputs into the formula, evaluate parentheses first, then multiplication and division, then addition and subtraction, and round to the output precision.",
        "edge_cases_zh": "流動負債不可為零；比率高不一定代表效率高，仍需觀察存貨與應收款質量。",
        "edge_cases_en": "Current liabilities must not be zero; a high ratio does not automatically mean high efficiency, so inventory and receivable quality also matter."
      },
      "output": {
        "unit": "times",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債的分類可能不同，跨公司比較前應先統一會計口徑。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently. Normalise the basis before comparing companies."
      },
      "ui": {
        "thumbnail_type": "grid",
        "tags": [
          "季度",
          "流動性",
          "償債"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-debt-to-asset",
          "general-inventory-turnover"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "general-debt-to-asset",
      "slug": "debt-to-asset",
      "name_zh": "資產負債率 · Debt-to-asset ratio",
      "name_en": "Debt-to-asset ratio · Debt-to-asset ratio",
      "abbr": "Debt/assets",
      "title_zh": "資產負債率 · Debt-to-asset ratio",
      "title_en": "Debt-to-asset ratio · Debt-to-asset ratio",
      "subtitle_zh": "季度 · 財務槓桿",
      "subtitle_en": "Quarterly · financial leverage",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "solvency"
      ],
      "frequency": "quarterly",
      "definition_zh": "總負債佔總資產的比例，衡量企業資產中有多少由負債提供，是常用的槓桿指標。",
      "definition_en": "Total liabilities as a share of total assets shows how much of the asset base is financed by debt and is a common leverage gauge.",
      "inputs": [
        {
          "key": "total_liabilities",
          "label_zh": "總負債",
          "label_en": "Total liabilities",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "total_assets",
          "label_zh": "總資產",
          "label_en": "Total assets",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "total_liabilities / total_assets * 100",
        "latex": "\\text{total\\_liabilities} \\div \\text{total\\_assets} \\times 100",
        "logic_desc_zh": "將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。",
        "logic_desc_en": "Substitute the inputs into the formula, evaluate parentheses first, then multiplication and division, then addition and subtraction, and round to the output precision.",
        "edge_cases_zh": "總資產不可為零；金融企業與一般企業的負債結構差異較大。",
        "edge_cases_en": "Total assets must not be zero; financial and non-financial companies have very different liability structures."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債的分類可能不同，跨公司比較前應先統一會計口徑。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently. Normalise the basis before comparing companies."
      },
      "ui": {
        "thumbnail_type": "grid",
        "tags": [
          "季度",
          "槓桿",
          "償債"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-current-ratio",
          "general-interest-coverage"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "general-free-cashflow",
      "slug": "free-cashflow",
      "name_zh": "自由現金流 · Free cash flow",
      "name_en": "Free cash flow · Free cash flow",
      "abbr": "FCF",
      "title_zh": "自由現金流 · Free cash flow",
      "title_en": "Free cash flow · Free cash flow",
      "subtitle_zh": "季度 · 可分配現金",
      "subtitle_en": "Quarterly · cash available after investment",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "cashflow"
      ],
      "frequency": "quarterly",
      "definition_zh": "經營活動現金流扣除資本開支後的餘額，代表企業在維持及擴充資產後可用於償債、回購或再投資的現金。",
      "definition_en": "Operating cash flow less capital expenditure is the cash left after maintaining and expanding assets, before uses such as debt repayment or shareholder returns.",
      "inputs": [
        {
          "key": "operating_cashflow",
          "label_zh": "經營活動現金流",
          "label_en": "Operating cash flow",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "capital_expenditure",
          "label_zh": "資本開支",
          "label_en": "Capital expenditure",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "operating_cashflow - capital_expenditure",
        "latex": "\\text{operating\\_cashflow} - \\text{capital\\_expenditure}",
        "logic_desc_zh": "將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。",
        "logic_desc_en": "Substitute the inputs into the formula, evaluate parentheses first, then multiplication and division, then addition and subtraction, and round to the output precision.",
        "edge_cases_zh": "資本開支可高於經營現金流，此時結果為負；需區分維持性與擴張性資本開支。",
        "edge_cases_en": "Capital expenditure can exceed operating cash flow, producing a negative result; distinguish maintenance from expansion spending."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "CNY"
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債的分類可能不同，跨公司比較前應先統一會計口徑。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently. Normalise the basis before comparing companies."
      },
      "ui": {
        "thumbnail_type": "flow",
        "tags": [
          "季度",
          "現金流",
          "自由現金流"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-operating-cashflow",
          "general-roic"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "general-gross-margin",
      "slug": "gross-margin",
      "name_zh": "毛利率 · Gross profit margin",
      "name_en": "Gross margin · Gross profit margin",
      "abbr": "GPM",
      "title_zh": "毛利率 · Gross profit margin",
      "title_en": "Gross margin · Gross profit margin",
      "subtitle_zh": "季度 · 毛利水平",
      "subtitle_en": "Quarterly · gross profit level",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "profitability"
      ],
      "frequency": "quarterly",
      "definition_zh": "營業收入扣除營業成本（COGS）後佔收入的比例，反映產品或服務的初始盈利能力。",
      "definition_en": "Revenue less COGS, expressed as a share of revenue, shows the initial profitability of products or services.",
      "inputs": [
        {
          "key": "revenue",
          "label_zh": "營業收入",
          "label_en": "Revenue",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "cogs",
          "label_zh": "營業成本（COGS）",
          "label_en": "COGS",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(revenue - cogs) / revenue * 100",
        "latex": "\\left( \\text{revenue} - \\text{cogs} \\right) \\div \\text{revenue} \\times 100",
        "logic_desc_zh": "將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。",
        "logic_desc_en": "Substitute the inputs into the formula, evaluate parentheses first, then multiplication and division, then addition and subtraction, and round to the output precision.",
        "edge_cases_zh": "營業收入不可為零；不同公司對 COGS 的歸類可能不同，比較前需調整口徑。",
        "edge_cases_en": "Revenue must not be zero; companies classify COGS differently, so align the basis before comparing."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債的分類可能不同，跨公司比較前應先統一會計口徑。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently. Normalise the basis before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "季度",
          "盈利",
          "毛利率"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-net-margin",
          "general-operating-cashflow"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "general-interest-coverage",
      "slug": "interest-coverage",
      "name_zh": "利息保障倍數 · Interest coverage",
      "name_en": "Interest coverage · Interest coverage",
      "abbr": "Interest coverage",
      "title_zh": "利息保障倍數 · Interest coverage",
      "title_en": "Interest coverage · Interest coverage",
      "subtitle_zh": "季度 · 利息覆蓋",
      "subtitle_en": "Quarterly · interest cover",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "solvency"
      ],
      "frequency": "quarterly",
      "definition_zh": "息稅前利潤對利息費用的覆蓋倍數，衡量企業以經營利潤支付利息的能力。",
      "definition_en": "EBIT divided by interest expense measures how many times operating profit covers the interest bill.",
      "inputs": [
        {
          "key": "ebit",
          "label_zh": "息稅前利潤",
          "label_en": "EBIT",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "interest_expense",
          "label_zh": "利息費用",
          "label_en": "Interest expense",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "ebit / interest_expense",
        "latex": "\\text{ebit} \\div \\text{interest\\_expense}",
        "logic_desc_zh": "將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。",
        "logic_desc_en": "Substitute the inputs into the formula, evaluate parentheses first, then multiplication and division, then addition and subtraction, and round to the output precision.",
        "edge_cases_zh": "利息費用不可為零；若利息費用由資本化項目轉入，需注意可比性。",
        "edge_cases_en": "Interest expense must not be zero; check comparability when interest has been capitalised and later released."
      },
      "output": {
        "unit": "times",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債的分類可能不同，跨公司比較前應先統一會計口徑。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently. Normalise the basis before comparing companies."
      },
      "ui": {
        "thumbnail_type": "grid",
        "tags": [
          "季度",
          "償債",
          "利息"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-debt-to-asset",
          "general-roic"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "general-inventory-turnover",
      "slug": "inventory-turnover",
      "name_zh": "存貨周轉率 · Inventory turnover",
      "name_en": "Inventory turnover · Inventory turnover",
      "abbr": "Inventory turnover",
      "title_zh": "存貨周轉率 · Inventory turnover",
      "title_en": "Inventory turnover · Inventory turnover",
      "subtitle_zh": "季度 · 存貨變現速度",
      "subtitle_en": "Quarterly · inventory velocity",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "operation"
      ],
      "frequency": "quarterly",
      "definition_zh": "營業成本除以平均存貨，衡量存貨在期間內被消耗或售出的次數。",
      "definition_en": "COGS divided by average inventory measures how many times inventory is consumed or sold during the period.",
      "inputs": [
        {
          "key": "cogs",
          "label_zh": "營業成本（COGS）",
          "label_en": "COGS",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "average_inventory",
          "label_zh": "平均存貨",
          "label_en": "Average inventory",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "cogs / average_inventory",
        "latex": "\\text{cogs} \\div \\text{average\\_inventory}",
        "logic_desc_zh": "將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。",
        "logic_desc_en": "Substitute the inputs into the formula, evaluate parentheses first, then multiplication and division, then addition and subtraction, and round to the output precision.",
        "edge_cases_zh": "平均存貨不可為零；不同存貨計價方法會影響可比性。",
        "edge_cases_en": "Average inventory must not be zero; inventory valuation methods affect comparability."
      },
      "output": {
        "unit": "times",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債的分類可能不同，跨公司比較前應先統一會計口徑。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently. Normalise the basis before comparing companies."
      },
      "ui": {
        "thumbnail_type": "grid",
        "tags": [
          "季度",
          "營運",
          "存貨"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-inventory-days",
          "general-asset-turnover"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "general-net-margin",
      "slug": "net-margin",
      "name_zh": "淨利率 · Net profit margin",
      "name_en": "Net margin · Net profit margin",
      "abbr": "NPM",
      "title_zh": "淨利率 · Net profit margin",
      "title_en": "Net margin · Net profit margin",
      "subtitle_zh": "季度 · 最終盈利水平",
      "subtitle_en": "Quarterly · bottom-line profitability",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "profitability"
      ],
      "frequency": "quarterly",
      "definition_zh": "淨利潤佔營業收入的比例，衡量每一元收入最終轉化為淨利潤的程度。",
      "definition_en": "Net income as a share of revenue measures how much of each unit of revenue reaches the bottom line.",
      "inputs": [
        {
          "key": "net_income",
          "label_zh": "淨利潤",
          "label_en": "Net income",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "revenue",
          "label_zh": "營業收入",
          "label_en": "Revenue",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "net_income / revenue * 100",
        "latex": "\\text{net\\_income} \\div \\text{revenue} \\times 100",
        "logic_desc_zh": "將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。",
        "logic_desc_en": "Substitute the inputs into the formula, evaluate parentheses first, then multiplication and division, then addition and subtraction, and round to the output precision.",
        "edge_cases_zh": "營業收入不可為零；一次性收益或稅務項目可能令比率波動。",
        "edge_cases_en": "Revenue must not be zero; one-off gains or tax items can make the ratio volatile."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債的分類可能不同，跨公司比較前應先統一會計口徑。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently. Normalise the basis before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "季度",
          "盈利",
          "淨利率"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-gross-margin",
          "general-roe"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "general-net-profit-growth",
      "slug": "net-profit-growth",
      "name_zh": "淨利潤增長率 · Net profit growth",
      "name_en": "Net profit growth · Net profit growth",
      "abbr": "Net profit growth",
      "title_zh": "淨利潤增長率 · Net profit growth",
      "title_en": "Net profit growth · Net profit growth",
      "subtitle_zh": "季度 · 盈利增長",
      "subtitle_en": "Quarterly · earnings growth",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "growth"
      ],
      "frequency": "quarterly",
      "definition_zh": "比較本期與上期淨利潤，衡量企業盈利的增長速度。",
      "definition_en": "Compares current and prior-period net profit to measure the pace of earnings growth.",
      "inputs": [
        {
          "key": "current_net_profit",
          "label_zh": "本期淨利潤",
          "label_en": "Current net profit",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "prior_net_profit",
          "label_zh": "上期淨利潤",
          "label_en": "Prior-period net profit",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(current_net_profit - prior_net_profit) / prior_net_profit * 100",
        "latex": "\\left( \\text{current\\_net\\_profit} - \\text{prior\\_net\\_profit} \\right) \\div \\text{prior\\_net\\_profit} \\times 100",
        "logic_desc_zh": "將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。",
        "logic_desc_en": "Substitute the inputs into the formula, evaluate parentheses first, then multiplication and division, then addition and subtraction, and round to the output precision.",
        "edge_cases_zh": "上期淨利潤不可為零；若上期為負，增長率的解讀需特別謹慎。",
        "edge_cases_en": "Prior-period net profit must not be zero; when the base is negative, interpret the growth rate with care."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債的分類可能不同，跨公司比較前應先統一會計口徑。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently. Normalise the basis before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "季度",
          "增長",
          "盈利"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-revenue-growth",
          "general-net-margin"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "general-operating-cashflow",
      "slug": "operating-cashflow",
      "name_zh": "經營活動現金流 · Operating cash flow",
      "name_en": "Operating cash flow · Cash from operations",
      "abbr": "CFO",
      "title_zh": "經營活動現金流 · Operating cash flow",
      "title_en": "Operating cash flow · Cash from operations",
      "subtitle_zh": "季度 · 經營現金創造",
      "subtitle_en": "Quarterly · cash generation from operations",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "cashflow"
      ],
      "frequency": "quarterly",
      "definition_zh": "以淨利潤加回折舊攤銷、再扣除營運資金增加額，估算經營活動產生的現金流。",
      "definition_en": "Net income plus depreciation and amortisation, less the increase in working capital, gives an estimate of cash generated by operations.",
      "inputs": [
        {
          "key": "net_income",
          "label_zh": "淨利潤",
          "label_en": "Net income",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "depreciation_amortization",
          "label_zh": "折舊與攤銷",
          "label_en": "Depreciation and amortisation",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "working_capital_change",
          "label_zh": "營運資金增加額",
          "label_en": "Increase in working capital",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "net_income + depreciation_amortization - working_capital_change",
        "latex": "\\text{net\\_income} + \\text{depreciation\\_amortization} - \\text{working\\_capital\\_change}",
        "logic_desc_zh": "淨利潤 + 折舊與攤銷 − 營運資金增加額；營運資金增加會佔用現金，因此以減項處理。",
        "logic_desc_en": "Net income + depreciation and amortisation - increase in working capital; a rise in working capital absorbs cash, so it is subtracted.",
        "edge_cases_zh": "營運資金增加額可為負值（表示釋放現金）；此為間接法估算，需與現金流量表核對。",
        "edge_cases_en": "An increase in working capital can be negative (a cash release); this is an indirect-method estimate and should be tied to the cash flow statement."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "CNY"
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債的分類可能不同，跨公司比較前應先統一會計口徑。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently. Normalise the basis before comparing companies."
      },
      "ui": {
        "thumbnail_type": "flow",
        "tags": [
          "季度",
          "現金流",
          "經營"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-free-cashflow",
          "general-net-profit-growth"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "general-revenue-growth",
      "slug": "revenue-growth",
      "name_zh": "營業收入增長率 · Revenue growth",
      "name_en": "Revenue growth · Revenue growth",
      "abbr": "Revenue growth",
      "title_zh": "營業收入增長率 · Revenue growth",
      "title_en": "Revenue growth · Revenue growth",
      "subtitle_zh": "季度 · 收入增長",
      "subtitle_en": "Quarterly · top-line growth",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "growth"
      ],
      "frequency": "quarterly",
      "definition_zh": "比較本期與上期營業收入，衡量企業收入規模的增長速度。",
      "definition_en": "Compares current and prior-period revenue to measure the pace of top-line growth.",
      "inputs": [
        {
          "key": "current_revenue",
          "label_zh": "本期營業收入",
          "label_en": "Current revenue",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "prior_revenue",
          "label_zh": "上期營業收入",
          "label_en": "Prior-period revenue",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(current_revenue - prior_revenue) / prior_revenue * 100",
        "latex": "\\left( \\text{current\\_revenue} - \\text{prior\\_revenue} \\right) \\div \\text{prior\\_revenue} \\times 100",
        "logic_desc_zh": "將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。",
        "logic_desc_en": "Substitute the inputs into the formula, evaluate parentheses first, then multiplication and division, then addition and subtraction, and round to the output precision.",
        "edge_cases_zh": "上期收入不可為零；併購、匯率與會計政策變動會影響可比性。",
        "edge_cases_en": "Prior-period revenue must not be zero; acquisitions, currency moves, and accounting changes affect comparability."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債的分類可能不同，跨公司比較前應先統一會計口徑。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently. Normalise the basis before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "季度",
          "增長",
          "收入"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-net-profit-growth",
          "general-roe"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "general-roa",
      "slug": "roa",
      "name_zh": "ROA · 總資產收益率",
      "name_en": "ROA · Return on assets",
      "abbr": "ROA",
      "title_zh": "ROA · 總資產收益率",
      "title_en": "ROA · Return on assets",
      "subtitle_zh": "季度 · 資產使用效率",
      "subtitle_en": "Quarterly · asset productivity",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "profitability"
      ],
      "frequency": "quarterly",
      "definition_zh": "淨利潤除以平均總資產，衡量企業運用全部資產創造利潤的效率。",
      "definition_en": "Net income divided by average total assets measures how efficiently the asset base generates profit.",
      "inputs": [
        {
          "key": "net_income",
          "label_zh": "淨利潤",
          "label_en": "Net income",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "average_total_assets",
          "label_zh": "平均總資產",
          "label_en": "Average total assets",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "net_income / average_total_assets * 100",
        "latex": "\\text{net\\_income} \\div \\text{average\\_total\\_assets} \\times 100",
        "logic_desc_zh": "將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。",
        "logic_desc_en": "Substitute the inputs into the formula, evaluate parentheses first, then multiplication and division, then addition and subtraction, and round to the output precision.",
        "edge_cases_zh": "平均總資產不可為零；資本密集型企業與輕資產企業的比率不宜直接比較。",
        "edge_cases_en": "Average total assets must not be zero; capital-intensive and asset-light businesses need careful comparison."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債的分類可能不同，跨公司比較前應先統一會計口徑。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently. Normalise the basis before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "季度",
          "盈利",
          "資產效率"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-roe",
          "general-asset-turnover"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "general-roe",
      "slug": "roe",
      "name_zh": "ROE · 淨資產收益率",
      "name_en": "ROE · Return on equity",
      "abbr": "ROE",
      "title_zh": "ROE · 淨資產收益率",
      "title_en": "ROE · Return on equity",
      "subtitle_zh": "季度 · 股東資本回報",
      "subtitle_en": "Quarterly · return on shareholder funds",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "profitability"
      ],
      "frequency": "quarterly",
      "definition_zh": "淨利潤除以平均股東權益，衡量每一元股東投入資本所產生的淨利潤。",
      "definition_en": "Net income divided by average shareholders equity measures profit generated per unit of shareholder capital.",
      "inputs": [
        {
          "key": "net_income",
          "label_zh": "淨利潤",
          "label_en": "Net income",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "average_equity",
          "label_zh": "平均股東權益",
          "label_en": "Average shareholders equity",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "net_income / average_equity * 100",
        "latex": "\\text{net\\_income} \\div \\text{average\\_equity} \\times 100",
        "logic_desc_zh": "將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。",
        "logic_desc_en": "Substitute the inputs into the formula, evaluate parentheses first, then multiplication and division, then addition and subtraction, and round to the output precision.",
        "edge_cases_zh": "平均股東權益不可為零；若權益為負，比率會失去一般比較意義。",
        "edge_cases_en": "Average equity must not be zero; a negative equity balance makes the ratio hard to compare in the usual way."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債的分類可能不同，跨公司比較前應先統一會計口徑。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently. Normalise the basis before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "季度",
          "盈利",
          "股東回報"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-roa",
          "general-roic"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "general-roic",
      "slug": "roic",
      "name_zh": "ROIC · 投入資本回報率",
      "name_en": "ROIC · Return on invested capital",
      "abbr": "ROIC",
      "title_zh": "ROIC · 投入資本回報率",
      "title_en": "ROIC · Return on invested capital",
      "subtitle_zh": "季度 · 投入資本效率",
      "subtitle_en": "Quarterly · return on invested capital",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "profitability"
      ],
      "frequency": "quarterly",
      "definition_zh": "息稅前利潤扣除稅項後除以投入資本，衡量企業運用債權與股權資金創造稅後經營利潤的能力。",
      "definition_en": "EBIT after tax divided by invested capital measures after-tax operating profit generated from debt and equity funding.",
      "inputs": [
        {
          "key": "ebit",
          "label_zh": "息稅前利潤",
          "label_en": "EBIT",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "tax_rate",
          "label_zh": "有效稅率",
          "label_en": "Effective tax rate",
          "unit": "percent",
          "placeholder_zh": "例如 12.5",
          "placeholder_en": "e.g. 12.5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "invested_capital",
          "label_zh": "投入資本",
          "label_en": "Invested capital",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "ebit * (1 - tax_rate / 100) / invested_capital * 100",
        "latex": "\\text{ebit} \\times \\left( 1 - \\text{tax\\_rate} \\div 100 \\right) \\div \\text{invested\\_capital} \\times 100",
        "logic_desc_zh": "先以 EBIT 乘以（1 − 稅率）得到稅後經營利潤，再除以投入資本並乘以 100。",
        "logic_desc_en": "Multiply EBIT by (1 minus the tax rate) to obtain after-tax operating profit, then divide by invested capital and multiply by 100.",
        "edge_cases_zh": "投入資本不可為零；稅率通常以 0% 至 100% 表示。",
        "edge_cases_en": "Invested capital must not be zero; the tax rate is normally expressed between 0% and 100%."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債的分類可能不同，跨公司比較前應先統一會計口徑。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently. Normalise the basis before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "季度",
          "盈利",
          "投入資本"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-roe",
          "general-roa"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "sector-banking-capital-adequacy",
      "slug": "capital-adequacy",
      "name_zh": "資本充足率 · Capital adequacy ratio",
      "name_en": "Capital adequacy · Capital adequacy ratio",
      "abbr": "Capital adequacy",
      "title_zh": "資本充足率 · Capital adequacy ratio",
      "title_en": "Capital adequacy · Capital adequacy ratio",
      "subtitle_zh": "季度 · 資本緩衝",
      "subtitle_en": "Quarterly · capital buffer",
      "category": "sector",
      "sector_tags": [
        "banking"
      ],
      "indicator_types": [
        "solvency"
      ],
      "frequency": "quarterly",
      "definition_zh": "總資本佔風險加權資產的比例，衡量銀行資本對各類風險的緩衝能力。",
      "definition_en": "Total capital as a share of risk-weighted assets measures a bank capital buffer against risk exposures.",
      "inputs": [
        {
          "key": "total_capital",
          "label_zh": "總資本",
          "label_en": "Total capital",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "risk_weighted_assets",
          "label_zh": "風險加權資產",
          "label_en": "Risk-weighted assets",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "total_capital / risk_weighted_assets * 100",
        "latex": "\\text{total\\_capital} \\div \\text{risk\\_weighted\\_assets} \\times 100",
        "logic_desc_zh": "將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。",
        "logic_desc_en": "Substitute the inputs into the formula, evaluate parentheses first, then multiplication and division, then addition and subtraction, and round to the output precision.",
        "edge_cases_zh": "風險加權資產不可為零；需確認資本層級（核心一級、一級或總資本）與監管口徑。",
        "edge_cases_en": "Risk-weighted assets must not be zero; confirm the capital measure (CET1, additional core capital, or total capital) and regulatory basis."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "行業披露口徑"
        ],
        "adjustment_zh": "行業指標需按披露口徑與期末或平均餘額的定義調整，並注意合併報表範圍。",
        "adjustment_en": "Sector metrics depend on disclosure definitions for period-end or average balances and on the consolidation boundary."
      },
      "ui": {
        "thumbnail_type": "grid",
        "tags": [
          "銀行",
          "資本",
          "監管"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "sector-banking-npl-ratio",
          "sector-banking-nim"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "sector-banking-nim",
      "slug": "nim",
      "name_zh": "NIM · 淨息差",
      "name_en": "NIM · Net interest margin",
      "abbr": "NIM",
      "title_zh": "NIM · 淨息差",
      "title_en": "NIM · Net interest margin",
      "subtitle_zh": "季度 · 銀行生息資產收益",
      "subtitle_en": "Quarterly · bank earning-asset spread",
      "category": "sector",
      "sector_tags": [
        "banking"
      ],
      "indicator_types": [
        "profitability"
      ],
      "frequency": "quarterly",
      "definition_zh": "淨利息收入除以平均生息資產，衡量銀行生息資產的盈利能力。",
      "definition_en": "Net interest income divided by average earning assets measures the profitability of a bank lending and securities portfolio.",
      "inputs": [
        {
          "key": "interest_income",
          "label_zh": "利息收入",
          "label_en": "Interest income",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "interest_expense",
          "label_zh": "利息支出",
          "label_en": "Interest expense",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "average_earning_assets",
          "label_zh": "平均生息資產",
          "label_en": "Average earning assets",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(interest_income - interest_expense) / average_earning_assets * 100",
        "latex": "\\left( \\text{interest\\_income} - \\text{interest\\_expense} \\right) \\div \\text{average\\_earning\\_assets} \\times 100",
        "logic_desc_zh": "將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。",
        "logic_desc_en": "Substitute the inputs into the formula, evaluate parentheses first, then multiplication and division, then addition and subtraction, and round to the output precision.",
        "edge_cases_zh": "平均生息資產不可為零；需使用同一期間的平均餘額，並注意利息收入與支出的口徑。",
        "edge_cases_en": "Average earning assets must not be zero; use average balances from the same period and align interest income and expense definitions."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "行業披露口徑"
        ],
        "adjustment_zh": "行業指標需按披露口徑與期末或平均餘額的定義調整，並注意合併報表範圍。",
        "adjustment_en": "Sector metrics depend on disclosure definitions for period-end or average balances and on the consolidation boundary."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "銀行",
          "淨息差",
          "生息資產"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "sector-banking-npl-ratio",
          "sector-banking-capital-adequacy"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "sector-banking-npl-ratio",
      "slug": "npl-ratio",
      "name_zh": "不良貸款率 · Non-performing loan ratio",
      "name_en": "NPL ratio · Non-performing loan ratio",
      "abbr": "NPL ratio",
      "title_zh": "不良貸款率 · Non-performing loan ratio",
      "title_en": "NPL ratio · Non-performing loan ratio",
      "subtitle_zh": "季度 · 信貸資產質量",
      "subtitle_en": "Quarterly · loan quality",
      "category": "sector",
      "sector_tags": [
        "banking"
      ],
      "indicator_types": [
        "risk"
      ],
      "frequency": "quarterly",
      "definition_zh": "不良貸款餘額佔貸款總額的比例，衡量銀行信貸資產的質量。",
      "definition_en": "Non-performing loans as a share of total loans measure the quality of a bank loan portfolio.",
      "inputs": [
        {
          "key": "non_performing_loans",
          "label_zh": "不良貸款餘額",
          "label_en": "Non-performing loans",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "total_loans",
          "label_zh": "貸款總額",
          "label_en": "Total loans",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "non_performing_loans / total_loans * 100",
        "latex": "\\text{non\\_performing\\_loans} \\div \\text{total\\_loans} \\times 100",
        "logic_desc_zh": "將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。",
        "logic_desc_en": "Substitute the inputs into the formula, evaluate parentheses first, then multiplication and division, then addition and subtraction, and round to the output precision.",
        "edge_cases_zh": "貸款總額不可為零；不良貸款分類標準與核銷政策會影響可比性。",
        "edge_cases_en": "Total loans must not be zero; classification rules and write-off policies affect comparability."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "行業披露口徑"
        ],
        "adjustment_zh": "行業指標需按披露口徑與期末或平均餘額的定義調整，並注意合併報表範圍。",
        "adjustment_en": "Sector metrics depend on disclosure definitions for period-end or average balances and on the consolidation boundary."
      },
      "ui": {
        "thumbnail_type": "grid",
        "tags": [
          "銀行",
          "不良貸款",
          "信用風險"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "sector-banking-provision-coverage",
          "sector-banking-capital-adequacy"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "sector-banking-provision-coverage",
      "slug": "provision-coverage",
      "name_zh": "撥備覆蓋率 · Provision coverage",
      "name_en": "Provision coverage · Provision coverage",
      "abbr": "Provision coverage",
      "title_zh": "撥備覆蓋率 · Provision coverage",
      "title_en": "Provision coverage · Provision coverage",
      "subtitle_zh": "季度 · 風險緩衝",
      "subtitle_en": "Quarterly · risk buffer",
      "category": "sector",
      "sector_tags": [
        "banking"
      ],
      "indicator_types": [
        "risk"
      ],
      "frequency": "quarterly",
      "definition_zh": "貸款損失準備對不良貸款餘額的覆蓋程度，反映銀行吸收信貸損失的緩衝。",
      "definition_en": "Loan loss provisions as a share of non-performing loans show the buffer available to absorb loan losses.",
      "inputs": [
        {
          "key": "loan_loss_provisions",
          "label_zh": "貸款損失準備",
          "label_en": "Loan loss provisions",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "non_performing_loans",
          "label_zh": "不良貸款餘額",
          "label_en": "Non-performing loans",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "loan_loss_provisions / non_performing_loans * 100",
        "latex": "\\text{loan\\_loss\\_provisions} \\div \\text{non\\_performing\\_loans} \\times 100",
        "logic_desc_zh": "將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。",
        "logic_desc_en": "Substitute the inputs into the formula, evaluate parentheses first, then multiplication and division, then addition and subtraction, and round to the output precision.",
        "edge_cases_zh": "不良貸款餘額不可為零；需確認準備與不良貸款的定義及計提基礎。",
        "edge_cases_en": "Non-performing loans must not be zero; confirm the definitions and basis of provisions and NPLs."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "行業披露口徑"
        ],
        "adjustment_zh": "行業指標需按披露口徑與期末或平均餘額的定義調整，並注意合併報表範圍。",
        "adjustment_en": "Sector metrics depend on disclosure definitions for period-end or average balances and on the consolidation boundary."
      },
      "ui": {
        "thumbnail_type": "grid",
        "tags": [
          "銀行",
          "撥備",
          "風險緩衝"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "sector-banking-npl-ratio",
          "sector-banking-capital-adequacy"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "sector-consumer-retail-inventory-days",
      "slug": "inventory-days",
      "name_zh": "存貨周轉天數 · Inventory days",
      "name_en": "Inventory days · Inventory days",
      "abbr": "Inventory days",
      "title_zh": "存貨周轉天數 · Inventory days",
      "title_en": "Inventory days · Inventory days",
      "subtitle_zh": "季度 · 存貨去化",
      "subtitle_en": "Quarterly · inventory clearing",
      "category": "sector",
      "sector_tags": [
        "consumer-retail"
      ],
      "indicator_types": [
        "operation"
      ],
      "frequency": "quarterly",
      "definition_zh": "以平均存貨除以營業成本，再乘以期間天數，估算存貨周轉一次所需天數。",
      "definition_en": "Average inventory divided by COGS and multiplied by days in the period estimates how many days it takes to turn inventory.",
      "inputs": [
        {
          "key": "average_inventory",
          "label_zh": "平均存貨",
          "label_en": "Average inventory",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "cogs",
          "label_zh": "營業成本（COGS）",
          "label_en": "COGS",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "period_days",
          "label_zh": "期間天數",
          "label_en": "Period days",
          "unit": "number",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "average_inventory / cogs * period_days",
        "latex": "\\text{average\\_inventory} \\div \\text{cogs} \\times \\text{period\\_days}",
        "logic_desc_zh": "平均存貨 ÷ 營業成本 × 期間天數；季報常用 90 天、年報常用 365 天。",
        "logic_desc_en": "Average inventory ÷ COGS × period days; quarterly reports often use 90 days and annual reports 365 days.",
        "edge_cases_zh": "營業成本不可為零；期間天數需與財務數據的覆蓋期間一致。",
        "edge_cases_en": "COGS must not be zero; period days must match the period covered by the financial data."
      },
      "output": {
        "unit": "number",
        "precision": 1,
        "suffix_zh": "天",
        "suffix_en": "days"
      },
      "accounting_notes": {
        "standards": [
          "行業披露口徑"
        ],
        "adjustment_zh": "行業指標需按披露口徑與期末或平均餘額的定義調整，並注意合併報表範圍。",
        "adjustment_en": "Sector metrics depend on disclosure definitions for period-end or average balances and on the consolidation boundary."
      },
      "ui": {
        "thumbnail_type": "grid",
        "tags": [
          "零售",
          "存貨",
          "周轉"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-inventory-turnover",
          "sector-consumer-retail-sales-per-area"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "sector-consumer-retail-sales-per-area",
      "slug": "sales-per-area",
      "name_zh": "坪效 · Sales per unit of area",
      "name_en": "Sales per area · Sales per unit of area",
      "abbr": "Sales/area",
      "title_zh": "坪效 · Sales per unit of area",
      "title_en": "Sales per area · Sales per unit of area",
      "subtitle_zh": "季度 · 門店空間效率",
      "subtitle_en": "Quarterly · store space productivity",
      "category": "sector",
      "sector_tags": [
        "consumer-retail"
      ],
      "indicator_types": [
        "operation"
      ],
      "frequency": "quarterly",
      "definition_zh": "營業收入除以營業面積，衡量每單位空間所產生的銷售，常用於零售門店效率比較。",
      "definition_en": "Revenue divided by selling area measures sales generated per unit of space and is commonly used to compare retail stores.",
      "inputs": [
        {
          "key": "revenue",
          "label_zh": "營業收入",
          "label_en": "Revenue",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "selling_area",
          "label_zh": "營業面積",
          "label_en": "Selling area",
          "unit": "number",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "revenue / selling_area",
        "latex": "\\text{revenue} \\div \\text{selling\\_area}",
        "logic_desc_zh": "將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。",
        "logic_desc_en": "Substitute the inputs into the formula, evaluate parentheses first, then multiplication and division, then addition and subtraction, and round to the output precision.",
        "edge_cases_zh": "營業面積不可為零；面積口徑需區分建築面積與可售面積，並保持期間一致。",
        "edge_cases_en": "Selling area must not be zero; distinguish gross floor area from selling area and keep the period consistent."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "CNY",
        "suffix_zh": "/平方米",
        "suffix_en": "/m²"
      },
      "accounting_notes": {
        "standards": [
          "行業披露口徑"
        ],
        "adjustment_zh": "行業指標需按披露口徑與期末或平均餘額的定義調整，並注意合併報表範圍。",
        "adjustment_en": "Sector metrics depend on disclosure definitions for period-end or average balances and on the consolidation boundary."
      },
      "ui": {
        "thumbnail_type": "grid",
        "tags": [
          "零售",
          "門店效率",
          "坪效"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "sector-consumer-retail-sssg",
          "sector-consumer-retail-inventory-days"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "sector-consumer-retail-sssg",
      "slug": "sssg",
      "name_zh": "同店銷售增長率 · Same-store sales growth",
      "name_en": "SSSG · Same-store sales growth",
      "abbr": "SSSG",
      "title_zh": "同店銷售增長率 · Same-store sales growth",
      "title_en": "SSSG · Same-store sales growth",
      "subtitle_zh": "季度 · 存量門店表現",
      "subtitle_en": "Quarterly · existing-store performance",
      "category": "sector",
      "sector_tags": [
        "consumer-retail"
      ],
      "indicator_types": [
        "growth"
      ],
      "frequency": "quarterly",
      "definition_zh": "只比較可比門店的銷售變化，排除新店與關店影響，衡量存量業務的表現。",
      "definition_en": "Compares sales at comparable stores, excluding openings and closures, to measure the performance of the existing base.",
      "inputs": [
        {
          "key": "current_same_store_sales",
          "label_zh": "本期同店銷售額",
          "label_en": "Current same-store sales",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "prior_same_store_sales",
          "label_zh": "上期同店銷售額",
          "label_en": "Prior-period same-store sales",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(current_same_store_sales - prior_same_store_sales) / prior_same_store_sales * 100",
        "latex": "\\left( \\text{current\\_same\\_store\\_sales} - \\text{prior\\_same\\_store\\_sales} \\right) \\div \\text{prior\\_same\\_store\\_sales} \\times 100",
        "logic_desc_zh": "將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。",
        "logic_desc_en": "Substitute the inputs into the formula, evaluate parentheses first, then multiplication and division, then addition and subtraction, and round to the output precision.",
        "edge_cases_zh": "上期同店銷售額不可為零；需明確可比門店的定義及新店納入時點。",
        "edge_cases_en": "Prior-period same-store sales must not be zero; define comparable stores and the timing of new-store inclusion clearly."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "行業披露口徑"
        ],
        "adjustment_zh": "行業指標需按披露口徑與期末或平均餘額的定義調整，並注意合併報表範圍。",
        "adjustment_en": "Sector metrics depend on disclosure definitions for period-end or average balances and on the consolidation boundary."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "零售",
          "同店",
          "消費"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "sector-consumer-retail-sales-per-area",
          "sector-consumer-retail-inventory-days"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "sector-energy-utilities-carbon-intensity",
      "slug": "carbon-intensity",
      "name_zh": "碳強度 · Carbon intensity",
      "name_en": "Carbon intensity · Carbon intensity",
      "abbr": "Carbon intensity",
      "title_zh": "碳強度 · Carbon intensity",
      "title_en": "Carbon intensity · Carbon intensity",
      "subtitle_zh": "年度 · 發電排放強度",
      "subtitle_en": "Yearly · generation emissions intensity",
      "category": "sector",
      "sector_tags": [
        "energy-utilities"
      ],
      "indicator_types": [
        "risk"
      ],
      "frequency": "yearly",
      "definition_zh": "將碳排放量由噸轉為千克後除以發電量，衡量每兆瓦時電力的碳排放強度。",
      "definition_en": "Converts emissions from tonnes to kilograms and divides by generation to measure emissions per megawatt-hour.",
      "inputs": [
        {
          "key": "emissions_tonnes",
          "label_zh": "碳排放量",
          "label_en": "Emissions",
          "unit": "number",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "generation_mwh",
          "label_zh": "發電量",
          "label_en": "Generation",
          "unit": "number",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "emissions_tonnes * 1000 / generation_mwh",
        "latex": "\\text{emissions\\_tonnes} \\times 1000 \\div \\text{generation\\_mwh}",
        "logic_desc_zh": "碳排放量（噸）× 1000 ÷ 發電量（兆瓦時）。",
        "logic_desc_en": "Emissions in tonnes × 1,000 ÷ generation in megawatt-hours.",
        "edge_cases_zh": "發電量不可為零；需確認排放是否涵蓋範圍一至三及所用排放因子。",
        "edge_cases_en": "Generation must not be zero; confirm whether emissions cover scopes 1 to 3 and which emissions factors are used."
      },
      "output": {
        "unit": "number",
        "precision": 2,
        "suffix_zh": "千克/兆瓦時",
        "suffix_en": "kg/MWh"
      },
      "accounting_notes": {
        "standards": [
          "行業披露口徑"
        ],
        "adjustment_zh": "行業指標需按披露口徑與期末或平均餘額的定義調整，並注意合併報表範圍。",
        "adjustment_en": "Sector metrics depend on disclosure definitions for period-end or average balances and on the consolidation boundary."
      },
      "ui": {
        "thumbnail_type": "grid",
        "tags": [
          "能源",
          "碳排放",
          "轉型"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "sector-energy-utilities-lcoe",
          "sector-energy-utilities-utilization-hours"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "sector-energy-utilities-lcoe",
      "slug": "lcoe",
      "name_zh": "LCOE · 平準化能源開支",
      "name_en": "LCOE · Levelised energy expense",
      "abbr": "LCOE",
      "title_zh": "LCOE · 平準化能源開支",
      "title_en": "LCOE · Levelised energy expense",
      "subtitle_zh": "年度 · 發電全生命周期開支",
      "subtitle_en": "Yearly · lifetime generation expense",
      "category": "sector",
      "sector_tags": [
        "energy-utilities"
      ],
      "indicator_types": [
        "profitability"
      ],
      "frequency": "yearly",
      "definition_zh": "將資本開支年度化後與營運、燃料開支相加，再除以年度發電量，估算每單位電量的平準化開支。",
      "definition_en": "Adds annualised capital spending to operating and fuel expenses, then divides by annual generation to estimate a levelised expense per unit of electricity.",
      "inputs": [
        {
          "key": "annualized_capital_expenditure",
          "label_zh": "年度化資本開支",
          "label_en": "Annualised capital expenditure",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "annual_operating_expense",
          "label_zh": "年度營運開支",
          "label_en": "Annual operating expense",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "fuel_expense",
          "label_zh": "年度燃料開支",
          "label_en": "Annual fuel expense",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "annual_generation",
          "label_zh": "年度發電量",
          "label_en": "Annual generation",
          "unit": "number",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(annualized_capital_expenditure + annual_operating_expense + fuel_expense) / annual_generation",
        "latex": "\\left( \\text{annualized\\_capital\\_expenditure} + \\text{annual\\_operating\\_expense} + \\text{fuel\\_expense} \\right) \\div \\text{annual\\_generation}",
        "logic_desc_zh": "（年度化資本開支 + 年度營運開支 + 年度燃料開支）÷ 年度發電量。",
        "logic_desc_en": "(Annualised capital expenditure + annual operating expense + annual fuel expense) ÷ annual generation.",
        "edge_cases_zh": "年度發電量不可為零；此為簡化 LCOE，未計入貼現、稅項、衰減與融資結構。",
        "edge_cases_en": "Annual generation must not be zero; this is a simplified LCOE and omits discounting, taxes, degradation, and financing structure."
      },
      "output": {
        "unit": "currency",
        "precision": 4,
        "currency": "USD",
        "suffix_zh": "/MWh",
        "suffix_en": "/MWh"
      },
      "accounting_notes": {
        "standards": [
          "行業披露口徑"
        ],
        "adjustment_zh": "行業指標需按披露口徑與期末或平均餘額的定義調整，並注意合併報表範圍。",
        "adjustment_en": "Sector metrics depend on disclosure definitions for period-end or average balances and on the consolidation boundary."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "能源",
          "LCOE",
          "平準化"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "sector-energy-utilities-utilization-hours",
          "sector-energy-utilities-carbon-intensity"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "sector-energy-utilities-utilization-hours",
      "slug": "utilization-hours",
      "name_zh": "利用小時 · Utilisation hours",
      "name_en": "Utilisation hours · Utilisation hours",
      "abbr": "Util. hours",
      "title_zh": "利用小時 · Utilisation hours",
      "title_en": "Utilisation hours · Utilisation hours",
      "subtitle_zh": "月度 · 發電設備使用",
      "subtitle_en": "Monthly · generation asset use",
      "category": "sector",
      "sector_tags": [
        "energy-utilities"
      ],
      "indicator_types": [
        "operation"
      ],
      "frequency": "monthly",
      "definition_zh": "發電量除以裝機容量，得到設備在期間內的平均利用小時，衡量產能使用程度。",
      "definition_en": "Generation divided by installed capacity gives average utilisation hours for the period and measures capacity use.",
      "inputs": [
        {
          "key": "generation_mwh",
          "label_zh": "發電量",
          "label_en": "Generation",
          "unit": "number",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "capacity_mw",
          "label_zh": "裝機容量",
          "label_en": "Installed capacity",
          "unit": "number",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "generation_mwh / capacity_mw",
        "latex": "\\text{generation\\_mwh} \\div \\text{capacity\\_mw}",
        "logic_desc_zh": "將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。",
        "logic_desc_en": "Substitute the inputs into the formula, evaluate parentheses first, then multiplication and division, then addition and subtraction, and round to the output precision.",
        "edge_cases_zh": "裝機容量不可為零；需確保發電量與容量的期間及設備範圍一致。",
        "edge_cases_en": "Installed capacity must not be zero; keep generation and capacity on the same period and asset scope."
      },
      "output": {
        "unit": "number",
        "precision": 1,
        "suffix_zh": "小時",
        "suffix_en": "hours"
      },
      "accounting_notes": {
        "standards": [
          "行業披露口徑"
        ],
        "adjustment_zh": "行業指標需按披露口徑與期末或平均餘額的定義調整，並注意合併報表範圍。",
        "adjustment_en": "Sector metrics depend on disclosure definitions for period-end or average balances and on the consolidation boundary."
      },
      "ui": {
        "thumbnail_type": "grid",
        "tags": [
          "能源",
          "發電",
          "產能"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "sector-energy-utilities-lcoe",
          "sector-energy-utilities-carbon-intensity"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "sector-manufacturing-capacity-utilization",
      "slug": "capacity-utilization",
      "name_zh": "產能利用率 · Capacity utilisation",
      "name_en": "Capacity utilisation · Capacity utilisation",
      "abbr": "Capacity use",
      "title_zh": "產能利用率 · Capacity utilisation",
      "title_en": "Capacity utilisation · Capacity utilisation",
      "subtitle_zh": "季度 · 產能使用程度",
      "subtitle_en": "Quarterly · capacity use",
      "category": "sector",
      "sector_tags": [
        "manufacturing"
      ],
      "indicator_types": [
        "operation"
      ],
      "frequency": "quarterly",
      "definition_zh": "實際產量除以設計產能，衡量生產設施的使用程度。",
      "definition_en": "Actual output divided by designed capacity measures how fully production facilities are used.",
      "inputs": [
        {
          "key": "actual_output",
          "label_zh": "實際產量",
          "label_en": "Actual output",
          "unit": "number",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "capacity_output",
          "label_zh": "設計產能",
          "label_en": "Designed capacity",
          "unit": "number",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "actual_output / capacity_output * 100",
        "latex": "\\text{actual\\_output} \\div \\text{capacity\\_output} \\times 100",
        "logic_desc_zh": "將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。",
        "logic_desc_en": "Substitute the inputs into the formula, evaluate parentheses first, then multiplication and division, then addition and subtraction, and round to the output precision.",
        "edge_cases_zh": "設計產能不可為零；實際與設計產能需使用同一產品、期間與設備範圍。",
        "edge_cases_en": "Designed capacity must not be zero; use the same product, period, and equipment scope for actual and designed capacity."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "行業披露口徑"
        ],
        "adjustment_zh": "行業指標需按披露口徑與期末或平均餘額的定義調整，並注意合併報表範圍。",
        "adjustment_en": "Sector metrics depend on disclosure definitions for period-end or average balances and on the consolidation boundary."
      },
      "ui": {
        "thumbnail_type": "grid",
        "tags": [
          "製造",
          "產能",
          "運營"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "sector-manufacturing-raw-material-sensitivity",
          "general-asset-turnover"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "sector-manufacturing-raw-material-sensitivity",
      "slug": "raw-material-sensitivity",
      "name_zh": "原材料價格敏感度 · Input price sensitivity",
      "name_en": "Input price sensitivity · Input price sensitivity",
      "abbr": "Input sensitivity",
      "title_zh": "原材料價格敏感度 · Input price sensitivity",
      "title_en": "Input price sensitivity · Input price sensitivity",
      "subtitle_zh": "季度 · 原材料價格傳導",
      "subtitle_en": "Quarterly · input price pass-through",
      "category": "sector",
      "sector_tags": [
        "manufacturing"
      ],
      "indicator_types": [
        "risk"
      ],
      "frequency": "quarterly",
      "definition_zh": "假設其他條件不變，估算原材料價格變動對營業收入佔比的影響，衡量價格傳導壓力。",
      "definition_en": "Holding other things constant, estimates the effect of an input price change on the share of revenue, indicating pass-through pressure.",
      "inputs": [
        {
          "key": "raw_material_expense",
          "label_zh": "原材料支出",
          "label_en": "Raw material expense",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "material_price_change",
          "label_zh": "原材料價格變動",
          "label_en": "Raw material price change",
          "unit": "percent",
          "placeholder_zh": "例如 12.5",
          "placeholder_en": "e.g. 12.5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "revenue",
          "label_zh": "營業收入",
          "label_en": "Revenue",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(raw_material_expense * (material_price_change / 100)) / revenue * 100",
        "latex": "\\left( \\text{raw\\_material\\_expense} \\times \\left( \\text{material\\_price\\_change} \\div 100 \\right) \\right) \\div \\text{revenue} \\times 100",
        "logic_desc_zh": "原材料支出 ×（價格變動 ÷ 100）得到新增支出，再除以營業收入並乘以 100。",
        "logic_desc_en": "Multiply raw material expense by the price change as a decimal, divide by revenue, and multiply by 100.",
        "edge_cases_zh": "營業收入不可為零；此為局部敏感度，未考慮售價調整、採購對沖與產品組合變化。",
        "edge_cases_en": "Revenue must not be zero; this is a partial sensitivity and ignores selling-price adjustments, hedging, and product-mix changes."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "行業披露口徑"
        ],
        "adjustment_zh": "行業指標需按披露口徑與期末或平均餘額的定義調整，並注意合併報表範圍。",
        "adjustment_en": "Sector metrics depend on disclosure definitions for period-end or average balances and on the consolidation boundary."
      },
      "ui": {
        "thumbnail_type": "grid",
        "tags": [
          "製造",
          "原材料",
          "價格傳導"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "sector-manufacturing-capacity-utilization",
          "general-gross-margin"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "sector-real-estate-contract-liabilities",
      "slug": "contract-liabilities",
      "name_zh": "合同負債佔比 · Contract liabilities ratio",
      "name_en": "Contract liabilities ratio · Contract liabilities ratio",
      "abbr": "Contract liabilities",
      "title_zh": "合同負債佔比 · Contract liabilities ratio",
      "title_en": "Contract liabilities ratio · Contract liabilities ratio",
      "subtitle_zh": "季度 · 預售回款結構",
      "subtitle_en": "Quarterly · presale receipts structure",
      "category": "sector",
      "sector_tags": [
        "real-estate"
      ],
      "indicator_types": [
        "solvency"
      ],
      "frequency": "quarterly",
      "definition_zh": "合同負債佔總負債的比例，反映預售回款在負債結構中的權重。",
      "definition_en": "Contract liabilities as a share of total liabilities show the weight of presale receipts in the liability structure.",
      "inputs": [
        {
          "key": "contract_liabilities",
          "label_zh": "合同負債",
          "label_en": "Contract liabilities",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "total_liabilities",
          "label_zh": "總負債",
          "label_en": "Total liabilities",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "contract_liabilities / total_liabilities * 100",
        "latex": "\\text{contract\\_liabilities} \\div \\text{total\\_liabilities} \\times 100",
        "logic_desc_zh": "將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。",
        "logic_desc_en": "Substitute the inputs into the formula, evaluate parentheses first, then multiplication and division, then addition and subtraction, and round to the output precision.",
        "edge_cases_zh": "總負債不可為零；需確認合同負債是否包含預售物業款項及相關稅項。",
        "edge_cases_en": "Total liabilities must not be zero; confirm whether contract liabilities include presale property receipts and related taxes."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "行業披露口徑"
        ],
        "adjustment_zh": "行業指標需按披露口徑與期末或平均餘額的定義調整，並注意合併報表範圍。",
        "adjustment_en": "Sector metrics depend on disclosure definitions for period-end or average balances and on the consolidation boundary."
      },
      "ui": {
        "thumbnail_type": "grid",
        "tags": [
          "房地產",
          "合同負債",
          "預售"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "sector-real-estate-three-red-lines",
          "sector-real-estate-sales-cycle"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "sector-real-estate-sales-cycle",
      "slug": "sales-cycle",
      "name_zh": "銷售周期 · Sales cycle",
      "name_en": "Sales cycle · Sales cycle",
      "abbr": "Sales cycle",
      "title_zh": "銷售周期 · Sales cycle",
      "title_en": "Sales cycle · Sales cycle",
      "subtitle_zh": "季度 · 項目去化",
      "subtitle_en": "Quarterly · project absorption",
      "category": "sector",
      "sector_tags": [
        "real-estate"
      ],
      "indicator_types": [
        "operation"
      ],
      "frequency": "quarterly",
      "definition_zh": "存貨周轉天數加應收款周轉天數，再減去應付款周轉天數，估算從投入資項目到收回現金的營運周期。",
      "definition_en": "Inventory days plus receivables days less payables days estimates the operating cycle from project spending to cash collection.",
      "inputs": [
        {
          "key": "inventory_days",
          "label_zh": "存貨周轉天數",
          "label_en": "Inventory days",
          "unit": "number",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "receivables_days",
          "label_zh": "應收款周轉天數",
          "label_en": "Receivables days",
          "unit": "number",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "payables_days",
          "label_zh": "應付款周轉天數",
          "label_en": "Payables days",
          "unit": "number",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "inventory_days + receivables_days - payables_days",
        "latex": "\\text{inventory\\_days} + \\text{receivables\\_days} - \\text{payables\\_days}",
        "logic_desc_zh": "存貨周轉天數 + 應收款周轉天數 − 應付款周轉天數。",
        "logic_desc_en": "Inventory days + receivables days - payables days.",
        "edge_cases_zh": "負值可能代表應付款周期長於存貨與應收款周期；需結合預售收款安排理解。",
        "edge_cases_en": "A negative result can mean payables take longer than inventory and receivables to turn; read it with presale collection arrangements."
      },
      "output": {
        "unit": "number",
        "precision": 1,
        "suffix_zh": "天",
        "suffix_en": "days"
      },
      "accounting_notes": {
        "standards": [
          "行業披露口徑"
        ],
        "adjustment_zh": "行業指標需按披露口徑與期末或平均餘額的定義調整，並注意合併報表範圍。",
        "adjustment_en": "Sector metrics depend on disclosure definitions for period-end or average balances and on the consolidation boundary."
      },
      "ui": {
        "thumbnail_type": "grid",
        "tags": [
          "房地產",
          "銷售",
          "營運周期"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "sector-real-estate-contract-liabilities",
          "general-operating-cashflow"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "sector-real-estate-three-red-lines",
      "slug": "three-red-lines",
      "name_zh": "三道紅線 · 平均安全墊",
      "name_en": "Three red lines · Average safety margin",
      "abbr": "Three red lines",
      "title_zh": "三道紅線 · 平均安全墊",
      "title_en": "Three red lines · Average safety margin",
      "subtitle_zh": "季度 · 財務約束",
      "subtitle_en": "Quarterly · financial constraints",
      "category": "sector",
      "sector_tags": [
        "real-estate"
      ],
      "indicator_types": [
        "solvency"
      ],
      "frequency": "quarterly",
      "definition_zh": "以三道紅線門檻為基準，將三項指標相對門檻的安全距離平均，正值表示平均仍有安全墊，負值表示平均已越線。",
      "definition_en": "Measures the average distance from the three red-line thresholds; a positive value indicates an average buffer and a negative value an average breach.",
      "inputs": [
        {
          "key": "adjusted_liability_ratio",
          "label_zh": "剔除預收款後的資產負債率",
          "label_en": "Adjusted liability ratio",
          "unit": "percent",
          "placeholder_zh": "例如 12.5",
          "placeholder_en": "e.g. 12.5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "net_debt_to_equity",
          "label_zh": "淨負債率",
          "label_en": "Net debt to equity",
          "unit": "percent",
          "placeholder_zh": "例如 12.5",
          "placeholder_en": "e.g. 12.5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "cash_to_short_term_debt",
          "label_zh": "現金短債比",
          "label_en": "Cash to short-term debt",
          "unit": "times",
          "placeholder_zh": "例如 1.5",
          "placeholder_en": "e.g. 1.5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "((70 - adjusted_liability_ratio) + (100 - net_debt_to_equity) + (cash_to_short_term_debt - 1) * 100) / 3",
        "latex": "\\left( \\left( 70 - \\text{adjusted\\_liability\\_ratio} \\right) + \\left( 100 - \\text{net\\_debt\\_to\\_equity} \\right) + \\left( \\text{cash\\_to\\_short\\_term\\_debt} - 1 \\right) \\times 100 \\right) \\div 3",
        "logic_desc_zh": "分別計算三項指標距離門檻的安全距離：資產負債率 70%、淨負債率 100%、現金短債比 1.0；再取三者平均。",
        "logic_desc_en": "Calculate the distance to each threshold: liability ratio 70%, net debt to equity 100%, and cash-to-short-term-debt 1.0; then average the three distances.",
        "edge_cases_zh": "此為平均值摘要，不同紅線的觸發與監管後果並不相同；現金短債比低於 1.0 代表越線，不是安全。",
        "edge_cases_en": "This is an average summary; the red lines have different triggers and consequences. A cash-to-short-term-debt ratio below 1.0 is a breach, not a buffer."
      },
      "output": {
        "unit": "number",
        "precision": 2,
        "suffix_zh": "個百分點",
        "suffix_en": "pp"
      },
      "accounting_notes": {
        "standards": [
          "行業披露口徑"
        ],
        "adjustment_zh": "行業指標需按披露口徑與期末或平均餘額的定義調整，並注意合併報表範圍。",
        "adjustment_en": "Sector metrics depend on disclosure definitions for period-end or average balances and on the consolidation boundary."
      },
      "ui": {
        "thumbnail_type": "grid",
        "tags": [
          "房地產",
          "槓桿",
          "三道紅線"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "sector-real-estate-contract-liabilities",
          "general-debt-to-asset"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "sector-technology-saas-arr",
      "slug": "arr",
      "name_zh": "ARR · 年度經常性收入",
      "name_en": "ARR · Annual recurring revenue",
      "abbr": "ARR",
      "title_zh": "ARR · 年度經常性收入",
      "title_en": "ARR · Annual recurring revenue",
      "subtitle_zh": "季度 · 訂閱收入規模",
      "subtitle_en": "Quarterly · recurring revenue base",
      "category": "sector",
      "sector_tags": [
        "technology-saas"
      ],
      "indicator_types": [
        "growth"
      ],
      "frequency": "quarterly",
      "definition_zh": "年度經常性收入將訂閱合約的經常性金額年化，衡量訂閱業務的收入基礎與變化。",
      "definition_en": "Annual recurring revenue annualises recurring subscription amounts and shows the revenue base and its movement.",
      "inputs": [
        {
          "key": "starting_arr",
          "label_zh": "期初 ARR",
          "label_en": "Starting ARR",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "new_arr",
          "label_zh": "新客戶 ARR",
          "label_en": "New-customer ARR",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "expansion_arr",
          "label_zh": "擴張 ARR",
          "label_en": "Expansion ARR",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "churned_arr",
          "label_zh": "流失 ARR",
          "label_en": "Churned ARR",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "contraction_arr",
          "label_zh": "收縮 ARR",
          "label_en": "Contraction ARR",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "starting_arr + new_arr + expansion_arr - churned_arr - contraction_arr",
        "latex": "\\text{starting\\_arr} + \\text{new\\_arr} + \\text{expansion\\_arr} - \\text{churned\\_arr} - \\text{contraction\\_arr}",
        "logic_desc_zh": "以期初 ARR 加上新客戶與擴張 ARR，再減去流失與收縮 ARR，得到期末 ARR。",
        "logic_desc_en": "Start with opening ARR, add new-customer and expansion ARR, then subtract churned and contraction ARR to obtain closing ARR.",
        "edge_cases_zh": "各項 ARR 需使用同一幣種與同一合約口徑；流失與收縮不應重複計算。",
        "edge_cases_en": "Use the same currency and contract basis for all ARR components; do not double-count churn and contraction."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "行業披露口徑"
        ],
        "adjustment_zh": "行業指標需按披露口徑與期末或平均餘額的定義調整，並注意合併報表範圍。",
        "adjustment_en": "Sector metrics depend on disclosure definitions for period-end or average balances and on the consolidation boundary."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "SaaS",
          "訂閱",
          "經常性收入"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "sector-technology-saas-ndr",
          "sector-technology-saas-rule-of-40"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "sector-technology-saas-cac",
      "slug": "cac",
      "name_zh": "CAC · 客戶獲取成本",
      "name_en": "CAC · Customer acquisition expense",
      "abbr": "CAC",
      "title_zh": "CAC · 客戶獲取成本",
      "title_en": "CAC · Customer acquisition expense",
      "subtitle_zh": "季度 · 獲客效率",
      "subtitle_en": "Quarterly · acquisition efficiency",
      "category": "sector",
      "sector_tags": [
        "technology-saas"
      ],
      "indicator_types": [
        "operation"
      ],
      "frequency": "quarterly",
      "definition_zh": "銷售與市場費用除以同期新增客戶數，衡量取得一位新客戶所需投入。",
      "definition_en": "Sales and marketing expense divided by new customers acquired in the same period measures the expense required to win one customer.",
      "inputs": [
        {
          "key": "sales_marketing_expense",
          "label_zh": "銷售與市場費用",
          "label_en": "Sales and marketing expense",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "new_customers",
          "label_zh": "新增客戶數",
          "label_en": "New customers",
          "unit": "number",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "sales_marketing_expense / new_customers",
        "latex": "\\text{sales\\_marketing\\_expense} \\div \\text{new\\_customers}",
        "logic_desc_zh": "將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。",
        "logic_desc_en": "Substitute the inputs into the formula, evaluate parentheses first, then multiplication and division, then addition and subtraction, and round to the output precision.",
        "edge_cases_zh": "新增客戶數不可為零；需區分新客戶與擴張收入，並確認費用與獲客期間匹配。",
        "edge_cases_en": "New customers must not be zero; separate new customers from expansion revenue and match expense with the acquisition period."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "行業披露口徑"
        ],
        "adjustment_zh": "行業指標需按披露口徑與期末或平均餘額的定義調整，並注意合併報表範圍。",
        "adjustment_en": "Sector metrics depend on disclosure definitions for period-end or average balances and on the consolidation boundary."
      },
      "ui": {
        "thumbnail_type": "grid",
        "tags": [
          "SaaS",
          "獲客",
          "客戶"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "sector-technology-saas-ltv",
          "sector-technology-saas-arr"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "sector-technology-saas-ltv",
      "slug": "ltv",
      "name_zh": "LTV · 客戶終身價值",
      "name_en": "LTV · Customer lifetime value",
      "abbr": "LTV",
      "title_zh": "LTV · 客戶終身價值",
      "title_en": "LTV · Customer lifetime value",
      "subtitle_zh": "季度 · 客戶價值",
      "subtitle_en": "Quarterly · customer value",
      "category": "sector",
      "sector_tags": [
        "technology-saas"
      ],
      "indicator_types": [
        "profitability"
      ],
      "frequency": "quarterly",
      "definition_zh": "以每月每客戶收入、毛利率與月流失率估算客戶在生命周期內貢獻的毛利現值。",
      "definition_en": "Estimates the gross profit contributed over a customer lifetime using monthly revenue per customer, gross margin, and monthly churn.",
      "inputs": [
        {
          "key": "monthly_arpu",
          "label_zh": "每月每客戶收入",
          "label_en": "Monthly revenue per customer",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "gross_margin_rate",
          "label_zh": "毛利率",
          "label_en": "Gross margin rate",
          "unit": "percent",
          "placeholder_zh": "例如 12.5",
          "placeholder_en": "e.g. 12.5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "monthly_churn_rate",
          "label_zh": "每月流失率",
          "label_en": "Monthly churn rate",
          "unit": "percent",
          "placeholder_zh": "例如 12.5",
          "placeholder_en": "e.g. 12.5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "monthly_arpu * (gross_margin_rate / 100) / (monthly_churn_rate / 100)",
        "latex": "\\text{monthly\\_arpu} \\times \\left( \\text{gross\\_margin\\_rate} \\div 100 \\right) \\div \\left( \\text{monthly\\_churn\\_rate} \\div 100 \\right)",
        "logic_desc_zh": "每月每客戶收入 × 毛利率 ÷ 月流失率；毛利率與流失率以百分點輸入後先換算為小數。",
        "logic_desc_en": "Monthly revenue per customer × gross margin ÷ monthly churn; convert the percentage inputs to decimals first.",
        "edge_cases_zh": "月流失率不可為零；此為簡化估算，未計入貼現、擴張收入與服務費用。",
        "edge_cases_en": "Monthly churn must not be zero; this is a simplified estimate that ignores discounting, expansion revenue, and service expense."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "行業披露口徑"
        ],
        "adjustment_zh": "行業指標需按披露口徑與期末或平均餘額的定義調整，並注意合併報表範圍。",
        "adjustment_en": "Sector metrics depend on disclosure definitions for period-end or average balances and on the consolidation boundary."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "SaaS",
          "客戶價值",
          "留存"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "sector-technology-saas-cac",
          "sector-technology-saas-ndr"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "sector-technology-saas-ndr",
      "slug": "ndr",
      "name_zh": "NDR · 淨收入留存率",
      "name_en": "NDR · Net dollar retention",
      "abbr": "NDR",
      "title_zh": "NDR · 淨收入留存率",
      "title_en": "NDR · Net dollar retention",
      "subtitle_zh": "季度 · 客戶收入留存",
      "subtitle_en": "Quarterly · customer revenue retention",
      "category": "sector",
      "sector_tags": [
        "technology-saas"
      ],
      "indicator_types": [
        "growth"
      ],
      "frequency": "quarterly",
      "definition_zh": "同一批客戶在期末的 ARR 相對期初的比率，衡量擴張收入能否抵銷收縮與流失。",
      "definition_en": "The closing ARR from the same customer cohort as a share of opening ARR shows whether expansion offsets contraction and churn.",
      "inputs": [
        {
          "key": "starting_arr",
          "label_zh": "期初 ARR",
          "label_en": "Starting ARR",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "expansion_arr",
          "label_zh": "擴張 ARR",
          "label_en": "Expansion ARR",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "contraction_arr",
          "label_zh": "收縮 ARR",
          "label_en": "Contraction ARR",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "churned_arr",
          "label_zh": "流失 ARR",
          "label_en": "Churned ARR",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(starting_arr + expansion_arr - contraction_arr - churned_arr) / starting_arr * 100",
        "latex": "\\left( \\text{starting\\_arr} + \\text{expansion\\_arr} - \\text{contraction\\_arr} - \\text{churned\\_arr} \\right) \\div \\text{starting\\_arr} \\times 100",
        "logic_desc_zh": "以期初 ARR 加上擴張、減去收縮與流失，再除以期初 ARR 並乘以 100。",
        "logic_desc_en": "Add expansion to opening ARR, subtract contraction and churn, divide by opening ARR, and multiply by 100.",
        "edge_cases_zh": "期初 ARR 不可為零；此比率通常以同一客戶群組計算，不可混入新客戶。",
        "edge_cases_en": "Opening ARR must not be zero; calculate the ratio on the same customer cohort and exclude new customers."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "行業披露口徑"
        ],
        "adjustment_zh": "行業指標需按披露口徑與期末或平均餘額的定義調整，並注意合併報表範圍。",
        "adjustment_en": "Sector metrics depend on disclosure definitions for period-end or average balances and on the consolidation boundary."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "SaaS",
          "留存",
          "客戶成功"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "sector-technology-saas-arr",
          "sector-technology-saas-ltv"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "sector-technology-saas-rule-of-40",
      "slug": "rule-of-40",
      "name_zh": "Rule of 40 · 四十法則",
      "name_en": "Rule of 40 · Growth plus margin",
      "abbr": "Rule of 40",
      "title_zh": "Rule of 40 · 四十法則",
      "title_en": "Rule of 40 · Growth plus margin",
      "subtitle_zh": "季度 · 增長與盈利平衡",
      "subtitle_en": "Quarterly · growth and profitability balance",
      "category": "sector",
      "sector_tags": [
        "technology-saas"
      ],
      "indicator_types": [
        "profitability"
      ],
      "frequency": "quarterly",
      "definition_zh": "將收入增長率與自由現金流利潤率相加，用單一指標觀察軟件企業在增長與盈利之間的平衡。",
      "definition_en": "Adds revenue growth and free cash flow margin to assess the balance between growth and profitability.",
      "inputs": [
        {
          "key": "revenue_growth_rate",
          "label_zh": "收入增長率",
          "label_en": "Revenue growth rate",
          "unit": "percent",
          "placeholder_zh": "例如 12.5",
          "placeholder_en": "e.g. 12.5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "fcf_margin",
          "label_zh": "自由現金流利潤率",
          "label_en": "Free cash flow margin",
          "unit": "percent",
          "placeholder_zh": "例如 12.5",
          "placeholder_en": "e.g. 12.5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "revenue_growth_rate + fcf_margin",
        "latex": "\\text{revenue\\_growth\\_rate} + \\text{fcf\\_margin}",
        "logic_desc_zh": "收入增長率加自由現金流利潤率，兩項均以百分點輸入。",
        "logic_desc_en": "Add the revenue growth rate to the free cash flow margin; both inputs are percentage points.",
        "edge_cases_zh": "兩項應使用同一期間；結果高於 40 常被視為增長與盈利的組合較好，但行業差異較大。",
        "edge_cases_en": "Use the same period for both inputs; a result above 40 is often read as a balance of growth and profitability, though industry norms differ."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "行業披露口徑"
        ],
        "adjustment_zh": "行業指標需按披露口徑與期末或平均餘額的定義調整，並注意合併報表範圍。",
        "adjustment_en": "Sector metrics depend on disclosure definitions for period-end or average balances and on the consolidation boundary."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "SaaS",
          "增長",
          "盈利平衡"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "sector-technology-saas-arr",
          "general-free-cashflow"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "valuation-dividend-yield",
      "slug": "dividend-yield",
      "name_zh": "股息率 · Dividend yield",
      "name_en": "Dividend yield · Dividend yield",
      "abbr": "Dividend yield",
      "title_zh": "股息率 · Dividend yield",
      "title_en": "Dividend yield · Dividend yield",
      "subtitle_zh": "每日 · 現金回報",
      "subtitle_en": "Daily · cash return",
      "category": "valuation",
      "sector_tags": [],
      "indicator_types": [
        "valuation"
      ],
      "frequency": "daily",
      "definition_zh": "每股股息除以每股價格，衡量投資者以當前價格持有股票所獲得的年度現金股息回報。",
      "definition_en": "Dividend per share divided by price per share measures annual cash dividend return at the current price.",
      "inputs": [
        {
          "key": "dividend_per_share",
          "label_zh": "每股股息",
          "label_en": "Dividend per share",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "price_per_share",
          "label_zh": "每股價格",
          "label_en": "Price per share",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "dividend_per_share / price_per_share * 100",
        "latex": "\\text{dividend\\_per\\_share} \\div \\text{price\\_per\\_share} \\times 100",
        "logic_desc_zh": "將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。",
        "logic_desc_en": "Substitute the inputs into the formula, evaluate parentheses first, then multiplication and division, then addition and subtraction, and round to the output precision.",
        "edge_cases_zh": "每股價格不可為零；需區分年度派息、特別股息與預期股息。",
        "edge_cases_en": "Price per share must not be zero; distinguish annual, special, and forward dividends."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "價格與財務數據的時點需一致；跨市場比較時另需注意匯率、股本變動與交易時段。",
        "adjustment_en": "Keep prices and financial data on the same date; cross-market comparisons also need care for currency, share count, and trading hours."
      },
      "ui": {
        "thumbnail_type": "ring",
        "tags": [
          "股息",
          "收益率",
          "現金回報"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "valuation-pe",
          "general-operating-cashflow"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "valuation-ev-ebitda",
      "slug": "ev-ebitda",
      "name_zh": "企業價值倍數 · EV/EBITDA",
      "name_en": "EV/EBITDA · Enterprise value to EBITDA",
      "abbr": "EV/EBITDA",
      "title_zh": "企業價值倍數 · EV/EBITDA",
      "title_en": "EV/EBITDA · Enterprise value to EBITDA",
      "subtitle_zh": "每日 · 企業價值倍數",
      "subtitle_en": "Daily · enterprise value multiple",
      "category": "valuation",
      "sector_tags": [],
      "indicator_types": [
        "valuation"
      ],
      "frequency": "daily",
      "definition_zh": "企業價值除以 EBITDA，將股權與債務融資的影響合併，衡量整體業務的估值倍數。",
      "definition_en": "Enterprise value divided by EBITDA captures the whole business, including debt financing, in a single valuation multiple.",
      "inputs": [
        {
          "key": "market_cap",
          "label_zh": "市值",
          "label_en": "Market capitalisation",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "total_debt",
          "label_zh": "總負債",
          "label_en": "Total debt",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "cash",
          "label_zh": "現金",
          "label_en": "Cash",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "ebitda",
          "label_zh": "EBITDA",
          "label_en": "EBITDA",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(market_cap + total_debt - cash) / ebitda",
        "latex": "\\left( \\text{market\\_cap} + \\text{total\\_debt} - \\text{cash} \\right) \\div \\text{ebitda}",
        "logic_desc_zh": "企業價值 = 市值 + 總負債 − 現金；再除以 EBITDA。",
        "logic_desc_en": "Enterprise value = market capitalisation + total debt - cash; then divide by EBITDA.",
        "edge_cases_zh": "EBITDA 不可為零；虧損或現金為負時，倍數的經濟含義需另行解讀。",
        "edge_cases_en": "EBITDA must not be zero; with negative EBITDA or negative cash, interpret the multiple with care."
      },
      "output": {
        "unit": "times",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "價格與財務數據的時點需一致；跨市場比較時另需注意匯率、股本變動與交易時段。",
        "adjustment_en": "Keep prices and financial data on the same date; cross-market comparisons also need care for currency, share count, and trading hours."
      },
      "ui": {
        "thumbnail_type": "ring",
        "tags": [
          "企業價值",
          "EBITDA",
          "倍數"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "valuation-pe",
          "general-roic"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "valuation-pb",
      "slug": "pb",
      "name_zh": "市淨率 · Price-to-book",
      "name_en": "P/B · Price-to-book",
      "abbr": "P/B",
      "title_zh": "市淨率 · Price-to-book",
      "title_en": "P/B · Price-to-book",
      "subtitle_zh": "每日 · 資產倍數",
      "subtitle_en": "Daily · asset multiple",
      "category": "valuation",
      "sector_tags": [],
      "indicator_types": [
        "valuation"
      ],
      "frequency": "daily",
      "definition_zh": "每股價格除以每股淨資產，表示市場價格相對會計淨資產的倍數。",
      "definition_en": "Price per share divided by book value per share compares market price with accounting net assets.",
      "inputs": [
        {
          "key": "price_per_share",
          "label_zh": "每股價格",
          "label_en": "Price per share",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "book_value_per_share",
          "label_zh": "每股淨資產",
          "label_en": "Book value per share",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "price_per_share / book_value_per_share",
        "latex": "\\text{price\\_per\\_share} \\div \\text{book\\_value\\_per\\_share}",
        "logic_desc_zh": "將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。",
        "logic_desc_en": "Substitute the inputs into the formula, evaluate parentheses first, then multiplication and division, then addition and subtraction, and round to the output precision.",
        "edge_cases_zh": "每股淨資產不可為零或負值；輕資產行業的賬面價值可能無法反映無形資產。",
        "edge_cases_en": "Book value per share must be positive and non-zero; in asset-light industries book value may not reflect intangible assets."
      },
      "output": {
        "unit": "times",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "價格與財務數據的時點需一致；跨市場比較時另需注意匯率、股本變動與交易時段。",
        "adjustment_en": "Keep prices and financial data on the same date; cross-market comparisons also need care for currency, share count, and trading hours."
      },
      "ui": {
        "thumbnail_type": "ring",
        "tags": [
          "市淨率",
          "每股淨資產",
          "賬面價值"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "valuation-pe",
          "valuation-ev-ebitda"
        ]
      },
      "version": "1.0",
      "status": "active"
    },
    {
      "id": "valuation-pe",
      "slug": "pe",
      "name_zh": "市盈率 · Price-to-earnings",
      "name_en": "P/E · Price-to-earnings",
      "abbr": "P/E",
      "title_zh": "市盈率 · Price-to-earnings",
      "title_en": "P/E · Price-to-earnings",
      "subtitle_zh": "每日 · 盈利倍數",
      "subtitle_en": "Daily · earnings multiple",
      "category": "valuation",
      "sector_tags": [],
      "indicator_types": [
        "valuation"
      ],
      "frequency": "daily",
      "definition_zh": "每股價格除以每股盈利，表示市場願意為每一元盈利支付多少價格。",
      "definition_en": "Price per share divided by earnings per share shows how much the market is paying for each unit of earnings.",
      "inputs": [
        {
          "key": "price_per_share",
          "label_zh": "每股價格",
          "label_en": "Price per share",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "eps",
          "label_zh": "每股盈利",
          "label_en": "Earnings per share",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "price_per_share / eps",
        "latex": "\\text{price\\_per\\_share} \\div \\text{eps}",
        "logic_desc_zh": "將各輸入值代入公式，先處理括號，再按乘除、加減的順序計算，最後依輸出精度四捨五入。",
        "logic_desc_en": "Substitute the inputs into the formula, evaluate parentheses first, then multiplication and division, then addition and subtraction, and round to the output precision.",
        "edge_cases_zh": "每股盈利不可為零；虧損企業的市盈率通常不具直接可比性，需區分基本與稀釋每股盈利。",
        "edge_cases_en": "EPS must not be zero; for loss-making companies the multiple is not directly comparable, and basic versus diluted EPS matters."
      },
      "output": {
        "unit": "times",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "價格與財務數據的時點需一致；跨市場比較時另需注意匯率、股本變動與交易時段。",
        "adjustment_en": "Keep prices and financial data on the same date; cross-market comparisons also need care for currency, share count, and trading hours."
      },
      "ui": {
        "thumbnail_type": "ring",
        "tags": [
          "市盈率",
          "股價",
          "盈利"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "valuation-pb",
          "valuation-ev-ebitda"
        ]
      },
      "version": "1.0",
      "status": "active"
    }
  ],
  "cases": [
    {
      "id": "basic-calculation",
      "type": "basic",
      "title_zh": "基礎計算：市盈率、市淨率與 EV/EBITDA",
      "title_en": "Basic calculation: P/E, P/B, and EV/EBITDA",
      "summary_zh": "從分子與分母的選擇開始，理解三個常見估值倍數的計算、適用場景與常見陷阱。",
      "summary_en": "Start with the choice of numerator and denominator, then work through the calculation, use case, and pitfalls of three common valuation multiples.",
      "tags": [
        "基礎計算",
        "估值倍數",
        "P/E"
      ],
      "tags_en": [
        "Basic calculation",
        "Valuation multiples",
        "P/E"
      ],
      "body_zh": "估值倍數的計算很簡單，難的是分子與分母是否匹配。\n\n### 市盈率（P/E）\n\n**P/E = 每股價格 ÷ 每股盈利**\n\n- 適用於已盈利、盈利相對穩定的公司。\n- 分子是股權價格，分母是股東可得盈利，口徑一致。\n- 虧損時分母為負，倍數通常失去比較意義；此外要區分基本 EPS 與稀釋 EPS。\n\n### 市淨率（P/B）\n\n**P/B = 每股價格 ÷ 每股淨資產**\n\n- 適用於資產負債表驅動的行業，例如銀行與保險。\n- 對於輕資產公司，賬面價值可能低估無形資產與品牌，P/B 的解釋力下降。\n- 淨資產為負時，倍數不可直接使用。\n\n### 企業價值倍數（EV/EBITDA）\n\n**EV = 市值 + 總負債 − 現金**\n\n**EV/EBITDA = 企業價值 ÷ EBITDA**\n\n- EV 是對整個企業的索償權，包含股權與債務，因此與 EBITDA（尚未扣除利息、稅項、折舊與攤銷的盈利）較為匹配。\n- 與 P/E 相比，EV/EBITDA 較不受資本結構差異影響，跨公司比較時較方便。\n- 資本開支密集的行業仍要小心：EBITDA 沒有扣除維持資產所需的資本開支，可能高估現金創造能力。\n\n### 一個簡單練習\n\n假設：\n\n- 股價 25 元，EPS 2 元 → P/E = 12.5×\n- 每股淨資產 10 元 → P/B = 2.5×\n- 市值 500 億元，總負債 200 億元，現金 50 億元，EBITDA 60 億元\n  → EV = 500 + 200 − 50 = 650 億元 → EV/EBITDA ≈ 10.8×",
      "body_en": "Calculating a multiple is simple; matching the numerator and denominator is the hard part.\n\n### Price-to-earnings (P/E)\n\n**P/E = price per share ÷ earnings per share**\n\n- Use it for profitable companies with relatively stable earnings.\n- The numerator is an equity price and the denominator is earnings to shareholders, so the pair is consistent.\n- When earnings are negative, the multiple loses its usual comparative meaning; also distinguish basic EPS from diluted EPS.\n\n### Price-to-book (P/B)\n\n**P/B = price per share ÷ book value per share**\n\n- Use it for balance-sheet-driven industries such as banking and insurance.\n- For asset-light companies, book value can understate intangible assets and brands, reducing the usefulness of P/B.\n- When book value is negative, the multiple cannot be used directly.\n\n### Enterprise value to EBITDA (EV/EBITDA)\n\n**EV = market capitalisation + total debt − cash**\n\n**EV/EBITDA = enterprise value ÷ EBITDA**\n\n- EV is a claim on the whole business, including equity and debt, so it pairs with EBITDA, which is earnings before interest, taxes, depreciation, and amortisation.\n- Compared with P/E, EV/EBITDA is less affected by differences in capital structure, which helps cross-company comparison.\n- Be careful with capital-intensive industries: EBITDA does not deduct the capital expenditure needed to maintain assets, so it can overstate cash generation.\n\n### A simple exercise\n\nSuppose:\n\n- Price per share is 25 and EPS is 2, so P/E = 12.5×.\n- Book value per share is 10, so P/B = 2.5×.\n- Market capitalisation is 50 billion, total debt is 20 billion, cash is 5 billion, and EBITDA is 6 billion.\n  EV = 50 + 20 − 5 = 65 billion, so EV/EBITDA ≈ 10.8×."
    },
    {
      "id": "dupont-analysis",
      "type": "dupont",
      "title_zh": "杜邦分析：把 ROE 拆成三個驅動力",
      "title_en": "DuPont analysis: decomposing ROE into three drivers",
      "summary_zh": "用淨利率、總資產周轉率與權益乘數拆解股東回報，理解盈利、效率與槓桿各自的貢獻。",
      "summary_en": "Break return on equity into net margin, asset turnover, and the equity multiplier to separate profitability, efficiency, and leverage.",
      "tags": [
        "杜邦分析",
        "ROE",
        "槓桿"
      ],
      "tags_en": [
        "DuPont",
        "ROE",
        "Leverage"
      ],
      "body_zh": "杜邦分析把淨資產收益率（ROE）拆成三個可比較的驅動力：\n\n**ROE = 淨利率 × 總資產周轉率 × 權益乘數**\n\n其中：\n\n- **淨利率** = 淨利潤 ÷ 營業收入，反映每一元收入留下多少利潤。\n- **總資產周轉率** = 營業收入 ÷ 平均總資產，反映資產創造收入的效率。\n- **權益乘數** = 平均總資產 ÷ 平均股東權益，反映企業使用負債放大股東回報的程度。\n\n這三個比率相乘後，會回到 ROE。與其只看 ROE 高低，更值得問的是：回報來自更高的利潤率、更快的資產周轉，還是更高的槓桿？\n\n### 示例\n\n假設一家公司：\n\n- 淨利率 12%\n- 總資產周轉率 0.80 倍\n- 權益乘數 2.00 倍\n\n則 ROE ≈ 12% × 0.80 × 2.00 = 19.2%。\n\n如果另一家公司的 ROE 同樣是 19.2%，但淨利率只有 4%、權益乘數高達 4.0，兩者的風險輪廓便完全不同。低利潤率加上高槓桿，通常意味着盈利對需求下滑與利率變動更敏感。\n\n### 使用提示\n\n- 使用平均股東權益與平均總資產，避免期末數的時點偏差。\n- 一次性收益、資產減值與會計政策變動會扭曲各分項，需先調整。\n- 權益為負時，權益乘數與 ROE 的符號可能失去一般比較意義。",
      "body_en": "DuPont analysis splits return on equity into three comparable drivers:\n\n**ROE = net margin × asset turnover × equity multiplier**\n\nWhere:\n\n- **Net margin** = net income ÷ revenue, showing how much profit remains from each unit of revenue.\n- **Asset turnover** = revenue ÷ average total assets, showing how efficiently assets generate revenue.\n- **Equity multiplier** = average total assets ÷ average shareholders equity, showing how leverage amplifies the return to shareholders.\n\nThe three ratios multiply back to ROE. Rather than reading ROE alone, ask whether the return comes from a higher margin, faster asset turnover, or higher leverage.\n\n### Example\n\nSuppose a company has:\n\n- Net margin of 12%\n- Asset turnover of 0.80×\n- Equity multiplier of 2.00×\n\nThen ROE is approximately 12% × 0.80 × 2.00 = 19.2%.\n\nIf another company also reports 19.2% but has a net margin of only 4% and an equity multiplier of 4.0×, its risk profile is very different. A thin margin combined with high leverage usually makes earnings more sensitive to a fall in demand and to interest-rate changes.\n\n### How to use it\n\n- Use average equity and average assets to avoid a period-end timing bias.\n- One-off gains, impairments, and accounting-policy changes can distort the components; adjust for them first.\n- When equity is negative, the signs of the equity multiplier and ROE can lose their usual comparative meaning."
    },
    {
      "id": "sector-benchmark",
      "type": "benchmark",
      "title_zh": "行業對標：銀行業的息差、不良率與資本",
      "title_en": "Sector benchmarking: bank margins, NPLs, and capital",
      "summary_zh": "把淨息差、不良貸款率、撥備覆蓋率與資本充足率放在一起，理解銀行的盈利與風險緩衝如何互相牽制。",
      "summary_en": "Read net interest margin, NPL ratio, provision coverage, and capital adequacy together to see how earnings and risk buffers interact.",
      "tags": [
        "行業對標",
        "銀行",
        "風險緩衝"
      ],
      "tags_en": [
        "Industry benchmark",
        "Banking",
        "Risk buffer"
      ],
      "body_zh": "銀行業的指標不能孤立地看。單看淨息差，容易忽略為了追求息差而承擔的信用風險；單看資本充足率，也無法判斷資本緩衝是否被潛在不良貸款消耗。\n\n一個實用的對標框架是四層：\n\n1. **息差（NIM）**：生息資產的盈利能力。\n2. **資產質量（NPL ratio）**：不良貸款佔貸款總額的比例。\n3. **風險緩衝（Provision coverage）**：貸款損失準備對不良貸款的覆蓋程度。\n4. **資本緩衝（Capital adequacy）**：總資本對風險加權資產的覆蓋程度。\n\n### 如何一起解讀\n\n- 如果 NIM 上升，但不良貸款率也同步上升，需要檢查收入增長是否來自更高風險的資產。\n- 如果 NPL ratio 上升而撥備覆蓋率下降，銀行吸收損失的空間可能變薄。\n- 如果資本充足率接近監管要求，而撥備覆蓋率偏低，未來補充撥備或補充資本的壓力可能較大。\n\n### 一個示意性比較\n\n以下數字只用來說明解讀方式，不是任何真實銀行的數據：\n\n| 銀行 | NIM | NPL ratio | Provision coverage | Capital adequacy |\n|---|---:|---:|---:|---:|\n| A | 2.1% | 1.2% | 180% | 14.0% |\n| B | 2.8% | 2.4% | 110% | 11.5% |\n\n銀行 B 的息差較高，但資產質量與風險緩衝同時較弱。對標時，不能只因 NIM 較高就判定其盈利能力更好；要追問高息差是否對應更高的風險定價，以及撥備是否足以覆蓋潛在損失。",
      "body_en": "Bank metrics should not be read in isolation. A high net interest margin can hide lending risk taken to earn it; a strong capital adequacy ratio says little about whether capital is being absorbed by potential loan losses.\n\nA practical benchmarking framework has four layers:\n\n1. **Net interest margin (NIM)**: earnings from earning assets.\n2. **Asset quality (NPL ratio)**: non-performing loans as a share of total loans.\n3. **Risk buffer (Provision coverage)**: loan loss provisions relative to non-performing loans.\n4. **Capital buffer (Capital adequacy)**: total capital relative to risk-weighted assets.\n\n### Reading them together\n\n- If NIM rises while the NPL ratio also rises, check whether the extra income comes from higher-risk assets.\n- If the NPL ratio rises and provision coverage falls, the buffer against losses may be thinning.\n- If capital adequacy is close to a regulatory minimum while provision coverage is low, there may be pressure to add provisions or capital.\n\n### Illustrative comparison\n\nThe figures below only illustrate the approach; they are not data from any real bank:\n\n| Bank | NIM | NPL ratio | Provision coverage | Capital adequacy |\n|---|---:|---:|---:|---:|\n| A | 2.1% | 1.2% | 180% | 14.0% |\n| B | 2.8% | 2.4% | 110% | 11.5% |\n\nBank B has the higher margin, but its asset quality and risk buffer are both weaker. A higher NIM alone does not show better earnings power; ask whether the margin reflects higher risk pricing and whether provisions cover potential losses."
    }
  ]
};
})(window);
