(function (global) {
  'use strict';
  global.FM_FALLBACK_DATA = {
  "meta": {
    "indicator_count": 237,
    "case_count": 3
  },
  "indicators": [
    {
      "id": "macro-70-city-new-home-price",
      "slug": "70-city-new-home-price",
      "name_zh": "70 大中城市新房價格指數 · 70-city new-home prices",
      "name_en": "70-city new-home price index",
      "abbr": "New home prices",
      "title_zh": "70 大中城市新房價格指數 · 70-city new-home prices",
      "title_en": "70-city new-home price index",
      "subtitle_zh": "月度 · 房地產與資產價格",
      "subtitle_en": "Monthly · real estate and asset prices",
      "category": "macro",
      "macro_group": "property",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "70 大中城市新房價格指數衡量新房價格變化，是房地產價格端的核心指標。",
      "definition_en": "The 70-city new-home price index measures new-home price changes and is a core property price indicator.",
      "inputs": [
        {
          "key": "current_index",
          "label_zh": "本期新房價格指數",
          "label_en": "Current new-home price index",
          "unit": "number",
          "placeholder_zh": "例如 102",
          "placeholder_en": "e.g. 102",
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
        "expression": "(current_index / base_index - 1) * 100",
        "latex": "(current\\_index  \\div  base\\_index - 1)  \\times  100",
        "logic_desc_zh": "以本期指數除以基期，減一後乘以 100。",
        "logic_desc_en": "Divide current by base index, subtract one, and multiply by 100.",
        "edge_cases_zh": "基期不可為零；需注意城市層級與統計口徑。",
        "edge_cases_en": "Base must not be zero; watch city segments and coverage changes."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "房價",
          "新房"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-70-city-resale-price",
          "macro-mortgage-rate"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；需看一二線與三四線分化。",
        "standard_en": "No universal threshold; watch divergence across city segments.",
        "short_term_zh": "房價轉正短期可能支持地產鏈與財富效應。",
        "short_term_en": "House prices turning positive can support the property chain and wealth effects short term.",
        "long_term_zh": "長期需看人口、收入與庫存。",
        "long_term_en": "Long-run analysis needs population, income, and inventory."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "New home prices",
          "label_zh": "70 大中城市新房價格指數",
          "label_en": "70-city new-home price index",
          "definition_zh": "70 大中城市新房價格指數衡量新房價格變化，是房地產價格端的核心指標。",
          "definition_en": "The 70-city new-home price index measures new-home price changes and is a core property price indicator."
        }
      ]
    },
    {
      "id": "macro-70-city-resale-price",
      "slug": "70-city-resale-price",
      "name_zh": "70 大中城市二手房價格指數 · 70-city resale prices",
      "name_en": "70-city resale price index",
      "abbr": "Resale prices",
      "title_zh": "70 大中城市二手房價格指數 · 70-city resale prices",
      "title_en": "70-city resale price index",
      "subtitle_zh": "月度 · 房地產與資產價格",
      "subtitle_en": "Monthly · real estate and asset prices",
      "category": "macro",
      "macro_group": "property",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "70 大中城市二手房價格指數衡量二手房價格變化，二手房價格環比轉正通常被視為修復的先行信號。",
      "definition_en": "The 70-city resale price index measures resale price changes; resale prices turning positive is often seen as a leading recovery signal.",
      "inputs": [
        {
          "key": "current_index",
          "label_zh": "本期二手房價指數",
          "label_en": "Current resale price index",
          "unit": "number",
          "placeholder_zh": "例如 101",
          "placeholder_en": "e.g. 101",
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
        "expression": "(current_index / base_index - 1) * 100",
        "latex": "(current\\_index  \\div  base\\_index - 1)  \\times  100",
        "logic_desc_zh": "以本期指數除以基期，減一後乘以 100。",
        "logic_desc_en": "Divide current by base index, subtract one, and multiply by 100.",
        "edge_cases_zh": "基期不可為零；需注意城市與統計口徑。",
        "edge_cases_en": "Base must not be zero; watch city coverage."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "二手房價",
          "房價"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-70-city-new-home-price",
          "macro-mortgage-rate"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；二手房價格通常比新房更敏感。",
        "standard_en": "No universal threshold; resale prices are usually more sensitive than new-home prices.",
        "short_term_zh": "二手房價轉正短期可能改善購房預期。",
        "short_term_en": "Resale prices turning positive can improve purchase expectations short term.",
        "long_term_zh": "長期需看人口與房價收入比。",
        "long_term_en": "Long-run analysis needs population and price-to-income ratios."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Resale prices",
          "label_zh": "70 大中城市二手房價格指數",
          "label_en": "70-city resale price index",
          "definition_zh": "70 大中城市二手房價格指數衡量二手房價格變化，二手房價格環比轉正通常被視為修復的先行信號。",
          "definition_en": "The 70-city resale price index measures resale price changes; resale prices turning positive is often seen as a leading recovery signal."
        }
      ]
    },
    {
      "id": "macro-average-hourly-earnings",
      "slug": "average-hourly-earnings",
      "name_zh": "平均時薪增速 · Average hourly earnings growth",
      "name_en": "Average hourly earnings growth",
      "abbr": "AHE growth",
      "title_zh": "平均時薪增速 · Average hourly earnings growth",
      "title_en": "Average hourly earnings growth",
      "subtitle_zh": "月度／每週 · 就業與勞動市場",
      "subtitle_en": "Monthly / weekly · employment and labour",
      "category": "macro",
      "macro_group": "labor",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "平均時薪增速衡量薪資通脹，與核心服務通脹密切相關。",
      "definition_en": "Average hourly earnings growth measures wage inflation and is closely linked to core services inflation.",
      "inputs": [
        {
          "key": "current_earnings",
          "label_zh": "本期平均時薪",
          "label_en": "Current average hourly earnings",
          "unit": "currency",
          "placeholder_zh": "例如 31",
          "placeholder_en": "e.g. 31",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "prior_earnings",
          "label_zh": "上期平均時薪",
          "label_en": "Prior average hourly earnings",
          "unit": "currency",
          "placeholder_zh": "例如 30",
          "placeholder_en": "e.g. 30",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(current_earnings / prior_earnings - 1) * 100",
        "latex": "(current\\_earnings  \\div  prior\\_earnings - 1)  \\times  100",
        "logic_desc_zh": "以本期時薪除以上期，減一後乘以 100。",
        "logic_desc_en": "Divide current by prior hourly earnings, subtract one, and multiply by 100.",
        "edge_cases_zh": "上期時薪不可為零；需注意構成與季節性。",
        "edge_cases_en": "Prior earnings must not be zero; watch composition and seasonality."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "時薪",
          "薪資通脹"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-core-cpi",
          "macro-nonfarm-payrolls"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；需與生產率與服務通脹一起看。",
        "standard_en": "No universal threshold; compare with productivity and services inflation.",
        "short_term_zh": "時薪超預期短期可能推高服務通脹與利率預期。",
        "short_term_en": "An earnings beat can raise services-inflation and rate expectations short term.",
        "long_term_zh": "長期需看生產率與勞動供給。",
        "long_term_en": "Long-run analysis needs productivity and labour supply."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "AHE growth",
          "label_zh": "平均時薪增速",
          "label_en": "Average hourly earnings growth",
          "definition_zh": "平均時薪增速衡量薪資通脹，與核心服務通脹密切相關。",
          "definition_en": "Average hourly earnings growth measures wage inflation and is closely linked to core services inflation."
        }
      ]
    },
    {
      "id": "macro-bond-spread",
      "slug": "bond-spread",
      "name_zh": "信用利差 · Corporate bond spread",
      "name_en": "Corporate bond spread",
      "abbr": "Bond spread",
      "title_zh": "信用利差 · Corporate bond spread",
      "title_en": "Corporate bond spread",
      "subtitle_zh": "每日／月度 · 金融市場與風險偏好",
      "subtitle_en": "Daily / monthly · financial markets and risk appetite",
      "category": "macro",
      "macro_group": "markets",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "daily",
      "definition_zh": "信用利差以企業債或城投債收益率減國債收益率，衡量違約風險與風險偏好。",
      "definition_en": "The corporate bond spread subtracts government yields from corporate or local financing yields to measure default risk and risk appetite.",
      "inputs": [
        {
          "key": "corporate_bond_yield",
          "label_zh": "企業債收益率",
          "label_en": "Corporate bond yield",
          "unit": "percent",
          "placeholder_zh": "例如 4.5",
          "placeholder_en": "e.g. 4.5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "government_bond_yield",
          "label_zh": "國債收益率",
          "label_en": "Government bond yield",
          "unit": "percent",
          "placeholder_zh": "例如 3.0",
          "placeholder_en": "e.g. 3.0",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "corporate_bond_yield - government_bond_yield",
        "latex": "corporate\\_bond\\_yield - government\\_bond\\_yield",
        "logic_desc_zh": "以企業債收益率減國債收益率。",
        "logic_desc_en": "Subtract the government bond yield from the corporate bond yield.",
        "edge_cases_zh": "需使用同一期限與同一信用等級。",
        "edge_cases_en": "Use the same maturity and rating."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "信用利差",
          "風險偏好"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-treasury-yield",
          "macro-dxy"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；利差走闊通常代表風險偏好下降與融資收緊。",
        "standard_en": "No universal threshold; widening spreads usually mean lower risk appetite and tighter financing.",
        "short_term_zh": "利差快速走闊短期可能壓制風險資產。",
        "short_term_en": "Rapid spread widening can pressure risk assets short term.",
        "long_term_zh": "長期需看信用周期與違約率。",
        "long_term_en": "Long-run analysis needs the lending cycle and default rates."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Bond spread",
          "label_zh": "信用利差",
          "label_en": "Corporate bond spread",
          "definition_zh": "信用利差以企業債或城投債收益率減國債收益率，衡量違約風險與風險偏好。",
          "definition_en": "The corporate bond spread subtracts government yields from corporate or local financing yields to measure default risk and risk appetite."
        }
      ]
    },
    {
      "id": "macro-breakeven-inflation",
      "slug": "breakeven-inflation",
      "name_zh": "盈虧平衡通脹率 · Breakeven inflation",
      "name_en": "Breakeven inflation",
      "abbr": "Breakeven",
      "title_zh": "盈虧平衡通脹率 · Breakeven inflation",
      "title_en": "Breakeven inflation",
      "subtitle_zh": "月度 · 價格與通脹",
      "subtitle_en": "Monthly · prices and inflation",
      "category": "macro",
      "macro_group": "prices",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "盈虧平衡通脹率以名義與實際國債收益率之差，反映市場隱含的未來通脹路徑。",
      "definition_en": "Breakeven inflation is the gap between nominal and real government bond yields, reflecting market-implied inflation.",
      "inputs": [
        {
          "key": "nominal_yield",
          "label_zh": "名義國債收益率",
          "label_en": "Nominal government bond yield",
          "unit": "percent",
          "placeholder_zh": "例如 4",
          "placeholder_en": "e.g. 4",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "real_yield",
          "label_zh": "實際收益率",
          "label_en": "Real yield",
          "unit": "percent",
          "placeholder_zh": "例如 1.5",
          "placeholder_en": "e.g. 1.5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "nominal_yield - real_yield",
        "latex": "nominal\\_yield - real\\_yield",
        "logic_desc_zh": "以名義收益率減實際收益率。",
        "logic_desc_en": "Subtract real yield from nominal yield.",
        "edge_cases_zh": "需使用同一期限與同一市場的收益率。",
        "edge_cases_en": "Use the same maturity and market for both yields."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "通脹預期",
          "國債"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-treasury-yield",
          "macro-core-cpi"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；需與歷史區間與通脹目標比較。",
        "standard_en": "No universal threshold; compare with history and the inflation target.",
        "short_term_zh": "盈虧平衡上升短期可能推高利率預期。",
        "short_term_en": "Rising breakeven inflation can raise rate expectations short term.",
        "long_term_zh": "長期需看流動性溢價與政策可信度。",
        "long_term_en": "Long-run analysis needs liquidity premium and policy credibility."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Breakeven",
          "label_zh": "盈虧平衡通脹率",
          "label_en": "Breakeven inflation",
          "definition_zh": "盈虧平衡通脹率以名義與實際國債收益率之差，反映市場隱含的未來通脹路徑。",
          "definition_en": "Breakeven inflation is the gap between nominal and real government bond yields, reflecting market-implied inflation."
        }
      ]
    },
    {
      "id": "macro-capacity-utilization",
      "slug": "capacity-utilization",
      "name_zh": "產能利用率 · Capacity utilisation",
      "name_en": "Capacity utilisation",
      "abbr": "Capacity util.",
      "title_zh": "產能利用率 · Capacity utilisation",
      "title_en": "Capacity utilisation",
      "subtitle_zh": "月度／季度 · 經濟增長與實體活動",
      "subtitle_en": "Monthly / quarterly · growth and real activity",
      "category": "macro",
      "macro_group": "growth",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "產能利用率以實際產出除以潛在產出，衡量工業部門的閒置程度，用於判斷周期與通脹壓力。",
      "definition_en": "Capacity utilisation divides actual by potential output to gauge idle capacity, the cycle, and inflation pressure.",
      "inputs": [
        {
          "key": "actual_output",
          "label_zh": "實際產出",
          "label_en": "Actual output",
          "unit": "number",
          "placeholder_zh": "例如 82",
          "placeholder_en": "e.g. 82",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "potential_output",
          "label_zh": "潛在產出",
          "label_en": "Potential output",
          "unit": "number",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "actual_output / potential_output * 100",
        "latex": "actual\\_output  \\div  potential\\_output  \\times  100",
        "logic_desc_zh": "以實際產出除以潛在產出，再乘以 100。",
        "logic_desc_en": "Divide actual by potential output and multiply by 100.",
        "edge_cases_zh": "潛在產出不可為零；需使用同一行業與期間口徑。",
        "edge_cases_en": "Potential output must not be zero; use the same industry and period."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "產能",
          "周期"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-industrial-production",
          "macro-pmi"
        ]
      },
      "interpretation": {
        "standard_zh": "一般以 80% 以上為偏緊、70%–80% 為正常、低於 70% 為偏鬆；行業差異大。",
        "standard_en": "Above 80% is often tight, 70%–80% normal, and below 70% loose; industry differences are large.",
        "short_term_zh": "利用率上升短期可能推高價格與投資需求。",
        "short_term_en": "Rising utilisation can raise prices and investment demand short term.",
        "long_term_zh": "長期需與新增產能比較；高利用率未必持續。",
        "long_term_en": "Long-run analysis needs new capacity; high utilisation may not persist."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Capacity util.",
          "label_zh": "產能利用率",
          "label_en": "Capacity utilisation",
          "definition_zh": "產能利用率以實際產出除以潛在產出，衡量工業部門的閒置程度，用於判斷周期與通脹壓力。",
          "definition_en": "Capacity utilisation divides actual by potential output to gauge idle capacity, the cycle, and inflation pressure."
        }
      ]
    },
    {
      "id": "macro-capital-financial-account",
      "slug": "capital-financial-account",
      "name_zh": "資本與金融帳戶差額 · Capital and financial account",
      "name_en": "Capital and financial account",
      "abbr": "Capital account",
      "title_zh": "資本與金融帳戶差額 · Capital and financial account",
      "title_en": "Capital and financial account",
      "subtitle_zh": "月度 · 對外貿易與國際收支",
      "subtitle_en": "Monthly · trade and international payments",
      "category": "macro",
      "macro_group": "trade",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "資本與金融帳戶差額以直接投資、證券投資與其他投資加總，判斷資本流動的性質。",
      "definition_en": "The capital and financial account sums direct, portfolio, and other investment to identify the nature of capital flows.",
      "inputs": [
        {
          "key": "direct_investment",
          "label_zh": "直接投資",
          "label_en": "Direct investment",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "portfolio_investment",
          "label_zh": "證券投資",
          "label_en": "Portfolio investment",
          "unit": "currency",
          "placeholder_zh": "例如 50",
          "placeholder_en": "e.g. 50",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "other_investment",
          "label_zh": "其他投資",
          "label_en": "Other investment",
          "unit": "currency",
          "placeholder_zh": "例如 20",
          "placeholder_en": "e.g. 20",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "direct_investment + portfolio_investment + other_investment",
        "latex": "direct\\_investment + portfolio\\_investment + other\\_investment",
        "logic_desc_zh": "將三類投資相加。",
        "logic_desc_en": "Add the three investment categories.",
        "edge_cases_zh": "需注意方向與估值效應；不同國家口徑可能不同。",
        "edge_cases_en": "Watch signs and valuation effects; bases differ across countries."
      },
      "output": {
        "unit": "currency",
        "precision": 0,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "資本帳",
          "直接投資",
          "證券投資"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-fx-reserves",
          "macro-current-account-gdp"
        ]
      },
      "interpretation": {
        "standard_zh": "直接投資較穩定，證券投資較敏感；需看結構而非只看總量。",
        "standard_en": "Direct investment is more stable and portfolio investment more sensitive; examine composition, not only the total.",
        "short_term_zh": "證券投資流出短期可能加大匯率與流動性壓力。",
        "short_term_en": "Portfolio outflows can increase currency and liquidity pressure short term.",
        "long_term_zh": "長期需看投資環境與外部失衡。",
        "long_term_en": "Long-run analysis needs the investment climate and external imbalance."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Capital account",
          "label_zh": "資本與金融帳戶差額",
          "label_en": "Capital and financial account",
          "definition_zh": "資本與金融帳戶差額以直接投資、證券投資與其他投資加總，判斷資本流動的性質。",
          "definition_en": "The capital and financial account sums direct, portfolio, and other investment to identify the nature of capital flows."
        }
      ]
    },
    {
      "id": "macro-china-vix",
      "slug": "china-vix",
      "name_zh": "中國波指 · China VIX",
      "name_en": "China VIX",
      "abbr": "China VIX",
      "title_zh": "中國波指 · China VIX",
      "title_en": "China VIX",
      "subtitle_zh": "每日／月度 · 金融市場與風險偏好",
      "subtitle_en": "Daily / monthly · financial markets and risk appetite",
      "category": "macro",
      "macro_group": "markets",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "daily",
      "definition_zh": "中國波指衡量 A 股市場的隱含波動率，是境內風險偏好的高頻指標。",
      "definition_en": "China VIX measures implied volatility in A-shares and is a high-frequency domestic risk-appetite gauge.",
      "inputs": [
        {
          "key": "china_vix",
          "label_zh": "中國波指",
          "label_en": "China VIX",
          "unit": "number",
          "placeholder_zh": "例如 20",
          "placeholder_en": "e.g. 20",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "china_vix",
        "latex": "china\\_vix",
        "logic_desc_zh": "直接使用中國波指。",
        "logic_desc_en": "Use the China VIX directly.",
        "edge_cases_zh": "需注意合約期限與流動性。",
        "edge_cases_en": "Watch contract tenor and liquidity."
      },
      "output": {
        "unit": "number",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "中國波指",
          "隱含波動"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-vix",
          "macro-equity-risk-premium"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；需與歷史區間比較。",
        "standard_en": "No universal threshold; compare with history.",
        "short_term_zh": "波指上升短期可能壓制風險偏好。",
        "short_term_en": "Rising VIX can pressure risk appetite short term.",
        "long_term_zh": "長期需看波動率周期。",
        "long_term_en": "Long-run analysis needs volatility cycles."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "China VIX",
          "label_zh": "中國波指",
          "label_en": "China VIX",
          "definition_zh": "中國波指衡量 A 股市場的隱含波動率，是境內風險偏好的高頻指標。",
          "definition_en": "China VIX measures implied volatility in A-shares and is a high-frequency domestic risk-appetite gauge."
        }
      ]
    },
    {
      "id": "macro-commercial-housing-sales-area",
      "slug": "commercial-housing-sales-area",
      "name_zh": "商品房銷售面積 · Commercial housing sales area",
      "name_en": "Commercial housing sales area",
      "abbr": "Sales area",
      "title_zh": "商品房銷售面積 · Commercial housing sales area",
      "title_en": "Commercial housing sales area",
      "subtitle_zh": "月度 · 房地產與資產價格",
      "subtitle_en": "Monthly · real estate and asset prices",
      "category": "macro",
      "macro_group": "property",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "商品房銷售面積衡量房地產銷售的量，需區分城市層級與口徑。",
      "definition_en": "Commercial housing sales area measures property sales volume and should be read by city segment and coverage.",
      "inputs": [
        {
          "key": "current_area",
          "label_zh": "本期銷售面積",
          "label_en": "Current sales area",
          "unit": "number",
          "placeholder_zh": "例如 105",
          "placeholder_en": "e.g. 105",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "prior_area",
          "label_zh": "上期銷售面積",
          "label_en": "Prior sales area",
          "unit": "number",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(current_area / prior_area - 1) * 100",
        "latex": "(current\\_area  \\div  prior\\_area - 1)  \\times  100",
        "logic_desc_zh": "以本期面積除以上期，減一後乘以 100。",
        "logic_desc_en": "Divide current by prior area, subtract one, and multiply by 100.",
        "edge_cases_zh": "上期面積不可為零；需注意統計口徑與基期。",
        "edge_cases_en": "Prior area must not be zero; watch coverage and base effects."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "房地產銷售",
          "面積"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-commercial-housing-sales-value",
          "macro-real-estate-investment-growth"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；銷售面積回升代表地產鏈需求改善。",
        "standard_en": "No universal threshold; recovering sales area signals better property-chain demand.",
        "short_term_zh": "銷售面積改善短期可能支持地產鏈。",
        "short_term_en": "Improving sales area can support the property chain short term.",
        "long_term_zh": "長期需看人口與城鎮化。",
        "long_term_en": "Long-run analysis needs population and urbanisation."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Sales area",
          "label_zh": "商品房銷售面積",
          "label_en": "Commercial housing sales area",
          "definition_zh": "商品房銷售面積衡量房地產銷售的量，需區分城市層級與口徑。",
          "definition_en": "Commercial housing sales area measures property sales volume and should be read by city segment and coverage."
        }
      ]
    },
    {
      "id": "macro-commercial-housing-sales-value",
      "slug": "commercial-housing-sales-value",
      "name_zh": "商品房銷售額 · Commercial housing sales value",
      "name_en": "Commercial housing sales value",
      "abbr": "Sales value",
      "title_zh": "商品房銷售額 · Commercial housing sales value",
      "title_en": "Commercial housing sales value",
      "subtitle_zh": "月度 · 房地產與資產價格",
      "subtitle_en": "Monthly · real estate and asset prices",
      "category": "macro",
      "macro_group": "property",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "商品房銷售額衡量房地產銷售的金額，與銷售面積一起可判斷價格與量的貢獻。",
      "definition_en": "Commercial housing sales value measures property sales value and, with sales area, shows price and volume effects.",
      "inputs": [
        {
          "key": "current_value",
          "label_zh": "本期銷售額",
          "label_en": "Current sales value",
          "unit": "currency",
          "placeholder_zh": "例如 105",
          "placeholder_en": "e.g. 105",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "prior_value",
          "label_zh": "上期銷售額",
          "label_en": "Prior sales value",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(current_value / prior_value - 1) * 100",
        "latex": "(current\\_value  \\div  prior\\_value - 1)  \\times  100",
        "logic_desc_zh": "以本期銷售額除以上期，減一後乘以 100。",
        "logic_desc_en": "Divide current by prior sales value, subtract one, and multiply by 100.",
        "edge_cases_zh": "上期銷售額不可為零；需注意價格與區域結構。",
        "edge_cases_en": "Prior sales value must not be zero; watch price and regional mix."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "房地產銷售",
          "金額"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-commercial-housing-sales-area",
          "macro-real-estate-investment-growth"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；金額與面積的差異反映均價變化。",
        "standard_en": "No universal threshold; divergence from area reflects average price changes.",
        "short_term_zh": "銷售額改善短期可能支持現金流與投資。",
        "short_term_en": "Improving sales value can support cash flow and investment short term.",
        "long_term_zh": "長期需看價格與銷售持續性。",
        "long_term_en": "Long-run analysis needs price and sales durability."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Sales value",
          "label_zh": "商品房銷售額",
          "label_en": "Commercial housing sales value",
          "definition_zh": "商品房銷售額衡量房地產銷售的金額，與銷售面積一起可判斷價格與量的貢獻。",
          "definition_en": "Commercial housing sales value measures property sales value and, with sales area, shows price and volume effects."
        }
      ]
    },
    {
      "id": "macro-completions",
      "slug": "completions",
      "name_zh": "竣工面積 · Completions",
      "name_en": "Completions",
      "abbr": "Completions",
      "title_zh": "竣工面積 · Completions",
      "title_en": "Completions",
      "subtitle_zh": "月度 · 房地產與資產價格",
      "subtitle_en": "Monthly · real estate and asset prices",
      "category": "macro",
      "macro_group": "property",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "竣工面積是供給鏈的後端，影響交付與地產銷售。",
      "definition_en": "Completions are the back end of the supply chain and affect delivery and property sales.",
      "inputs": [
        {
          "key": "completions_area",
          "label_zh": "竣工面積",
          "label_en": "Completions area",
          "unit": "number",
          "placeholder_zh": "例如 2,000",
          "placeholder_en": "e.g. 2,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "completions_area",
        "latex": "completions\\_area",
        "logic_desc_zh": "直接使用竣工面積。",
        "logic_desc_en": "Use completions area directly.",
        "edge_cases_zh": "需使用同一口徑與期間。",
        "edge_cases_en": "Use the same basis and period."
      },
      "output": {
        "unit": "number",
        "precision": 0,
        "suffix_zh": "萬平方公尺",
        "suffix_en": "10k sqm"
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "竣工",
          "交付"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-new-starts",
          "macro-construction-area"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；竣工回升可能支持交付與家居需求。",
        "standard_en": "No universal threshold; recovering completions can support delivery and home-furnishing demand.",
        "short_term_zh": "竣工改善短期可能減少交付風險。",
        "short_term_en": "Improving completions can reduce delivery risk short term.",
        "long_term_zh": "長期需看新開工與施工的可持續性。",
        "long_term_en": "Long-run analysis needs starts and construction sustainability."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Completions",
          "label_zh": "竣工面積",
          "label_en": "Completions",
          "definition_zh": "竣工面積是供給鏈的後端，影響交付與地產銷售。",
          "definition_en": "Completions are the back end of the supply chain and affect delivery and property sales."
        }
      ]
    },
    {
      "id": "macro-construction-area",
      "slug": "construction-area",
      "name_zh": "施工面積 · Construction area",
      "name_en": "Construction area",
      "abbr": "Construction area",
      "title_zh": "施工面積 · Construction area",
      "title_en": "Construction area",
      "subtitle_zh": "月度 · 房地產與資產價格",
      "subtitle_en": "Monthly · real estate and asset prices",
      "category": "macro",
      "macro_group": "property",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "施工面積是供給鏈的中段，連接新開工與竣工。",
      "definition_en": "Construction area is the middle of the supply chain, linking new starts and completions.",
      "inputs": [
        {
          "key": "construction_area",
          "label_zh": "施工面積",
          "label_en": "Construction area",
          "unit": "number",
          "placeholder_zh": "例如 8,000",
          "placeholder_en": "e.g. 8,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "construction_area",
        "latex": "construction\\_area",
        "logic_desc_zh": "直接使用施工面積。",
        "logic_desc_en": "Use construction area directly.",
        "edge_cases_zh": "需使用同一口徑與期間。",
        "edge_cases_en": "Use the same basis and period."
      },
      "output": {
        "unit": "number",
        "precision": 0,
        "suffix_zh": "萬平方公尺",
        "suffix_en": "10k sqm"
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "施工",
          "房地產供給"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-new-starts",
          "macro-completions"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；需與新開工和竣工一起看。",
        "standard_en": "No universal threshold; read with new starts and completions.",
        "short_term_zh": "施工面積回升短期可能支持建材需求。",
        "short_term_en": "Recovering construction area can support materials demand short term.",
        "long_term_zh": "長期需看竣工與交付。",
        "long_term_en": "Long-run analysis needs completions and delivery."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Construction area",
          "label_zh": "施工面積",
          "label_en": "Construction area",
          "definition_zh": "施工面積是供給鏈的中段，連接新開工與竣工。",
          "definition_en": "Construction area is the middle of the supply chain, linking new starts and completions."
        }
      ]
    },
    {
      "id": "macro-consumer-inflation-expectations",
      "slug": "consumer-inflation-expectations",
      "name_zh": "消費者通脹預期 · Consumer inflation expectations",
      "name_en": "Consumer inflation expectations",
      "abbr": "Inflation expectations",
      "title_zh": "消費者通脹預期 · Consumer inflation expectations",
      "title_en": "Consumer inflation expectations",
      "subtitle_zh": "月度 · 價格與通脹",
      "subtitle_en": "Monthly · prices and inflation",
      "category": "macro",
      "macro_group": "prices",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "消費者通脹預期以調查得到的未來通脹率衡量家庭對價格路徑的預期。",
      "definition_en": "Consumer inflation expectations measure surveyed households expected future inflation.",
      "inputs": [
        {
          "key": "expected_inflation",
          "label_zh": "預期未來一年通脹率",
          "label_en": "Expected one-year inflation",
          "unit": "percent",
          "placeholder_zh": "例如 2.5",
          "placeholder_en": "e.g. 2.5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "expected_inflation",
        "latex": "expected\\_inflation",
        "logic_desc_zh": "直接使用調查預期值。",
        "logic_desc_en": "Use the survey expectation directly.",
        "edge_cases_zh": "調查口徑與期間需一致；預期可能偏離實際。",
        "edge_cases_en": "Keep survey basis and period consistent; expectations can deviate from outcomes."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "通脹預期",
          "調查"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-cpi",
          "macro-breakeven-inflation"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；明顯高於實際通脹可能增加工資與價格壓力。",
        "standard_en": "No universal threshold; expectations well above actual inflation can add wage and price pressure.",
        "short_term_zh": "預期上升短期可能影響消費與議價。",
        "short_term_en": "Rising expectations can affect spending and bargaining short term.",
        "long_term_zh": "長期需看央行可信度與供給衝擊。",
        "long_term_en": "Long-run analysis needs central-bank credibility and supply shocks."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Inflation expectations",
          "label_zh": "消費者通脹預期",
          "label_en": "Consumer inflation expectations",
          "definition_zh": "消費者通脹預期以調查得到的未來通脹率衡量家庭對價格路徑的預期。",
          "definition_en": "Consumer inflation expectations measure surveyed households expected future inflation."
        }
      ]
    },
    {
      "id": "macro-core-cpi",
      "slug": "core-cpi",
      "name_zh": "核心 CPI · Core CPI",
      "name_en": "Core CPI",
      "abbr": "Core CPI",
      "title_zh": "核心 CPI · Core CPI",
      "title_en": "Core CPI",
      "subtitle_zh": "月度 · 價格與通脹",
      "subtitle_en": "Monthly · prices and inflation",
      "category": "macro",
      "macro_group": "prices",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "核心 CPI 剔除食品與能源，反映更具持續性的通脹趨勢。",
      "definition_en": "Core CPI excludes food and energy to reflect more persistent inflation trends.",
      "inputs": [
        {
          "key": "current_index",
          "label_zh": "本期核心 CPI",
          "label_en": "Current core CPI index",
          "unit": "number",
          "placeholder_zh": "例如 104",
          "placeholder_en": "e.g. 104",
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
        "expression": "(current_index / base_index - 1) * 100",
        "latex": "(current\\_index  \\div  base\\_index - 1)  \\times  100",
        "logic_desc_zh": "以本期核心 CPI 除以基期，減一後乘以 100。",
        "logic_desc_en": "Divide current by base core CPI, subtract one, and multiply by 100.",
        "edge_cases_zh": "基期不可為零；需使用同一籃子與季節調整。",
        "edge_cases_en": "Base must not be zero; use the same basket and seasonal adjustment."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "核心CPI",
          "通脹"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-cpi",
          "macro-ppi"
        ]
      },
      "interpretation": {
        "standard_zh": "央行常見目標約 2%；持續高於目標代表通脹黏性，低於目標代表需求偏弱。",
        "standard_en": "Central banks often target about 2%; persistent above-target readings mean sticky inflation and below-target readings weak demand.",
        "short_term_zh": "核心 CPI 超預期短期可能推高利率預期。",
        "short_term_en": "A core CPI beat can raise rate expectations short term.",
        "long_term_zh": "長期需看服務與工資；核心通脹更能反映政策持續性。",
        "long_term_en": "Long-run analysis needs services and wages; core inflation better reflects policy persistence."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Core CPI",
          "label_zh": "核心 CPI",
          "label_en": "Core CPI",
          "definition_zh": "核心 CPI 剔除食品與能源，反映更具持續性的通脹趨勢。",
          "definition_en": "Core CPI excludes food and energy to reflect more persistent inflation trends."
        }
      ]
    },
    {
      "id": "macro-core-ppi",
      "slug": "core-ppi",
      "name_zh": "核心 PPI · Core PPI",
      "name_en": "Core PPI",
      "abbr": "Core PPI",
      "title_zh": "核心 PPI · Core PPI",
      "title_en": "Core PPI",
      "subtitle_zh": "月度 · 價格與通脹",
      "subtitle_en": "Monthly · prices and inflation",
      "category": "macro",
      "macro_group": "prices",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "核心 PPI 剔除大宗商品劇烈波動，用於區分需求驅動與供給衝擊。",
      "definition_en": "Core PPI excludes volatile commodities to separate demand-driven from supply-driven price moves.",
      "inputs": [
        {
          "key": "current_index",
          "label_zh": "本期核心 PPI",
          "label_en": "Current core PPI index",
          "unit": "number",
          "placeholder_zh": "例如 103",
          "placeholder_en": "e.g. 103",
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
        "expression": "(current_index / base_index - 1) * 100",
        "latex": "(current\\_index  \\div  base\\_index - 1)  \\times  100",
        "logic_desc_zh": "以本期核心 PPI 除以基期，減一後乘以 100。",
        "logic_desc_en": "Divide current by base core PPI, subtract one, and multiply by 100.",
        "edge_cases_zh": "基期不可為零；需使用同一籃子。",
        "edge_cases_en": "Base must not be zero; use the same basket."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "核心PPI",
          "上游價格"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-ppi",
          "macro-ppi-cpi-scissors"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；核心 PPI 持續上升代表上游需求或成本壓力較持續。",
        "standard_en": "No universal threshold; persistent increases indicate more durable upstream demand or expense pressure.",
        "short_term_zh": "核心 PPI 上升短期可能壓縮中下游利潤。",
        "short_term_en": "Rising core PPI can pressure downstream margins short term.",
        "long_term_zh": "長期需看傳導至 CPI 的程度。",
        "long_term_en": "Long-run analysis needs pass-through to CPI."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Core PPI",
          "label_zh": "核心 PPI",
          "label_en": "Core PPI",
          "definition_zh": "核心 PPI 剔除大宗商品劇烈波動，用於區分需求驅動與供給衝擊。",
          "definition_en": "Core PPI excludes volatile commodities to separate demand-driven from supply-driven price moves."
        }
      ]
    },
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
      "status": "active",
      "interpretation": {
        "standard_zh": "常見觀察：CPI 同比低於 0% 為通縮，0%–2% 為溫和通脹，2%–4% 為偏高，4% 以上為高通脹；實際目標與門檻因經濟體而異。",
        "standard_en": "Common reading: CPI YoY below 0% is deflation, 0%–2% is moderate inflation, 2%–4% is elevated, and above 4% is high; targets and thresholds vary by economy.",
        "short_term_zh": "高通脹短期會壓縮實質購買力、推高利率預期並壓抑股債估值；低通脹或通縮則可能削弱企業定價能力。",
        "short_term_en": "High inflation can quickly erode purchasing power, lift rate expectations, and pressure equity and bond valuations; low inflation or deflation can weaken pricing power.",
        "long_term_zh": "持續高通脹可能改變工資與長期通脹預期，促使央行收緊政策；長期通縮則可能令需求與投資延後。",
        "long_term_en": "Persistent high inflation can shift wage and long-run inflation expectations and force tighter policy; prolonged deflation can delay demand and investment."
      },
      "key_terms": [
        {
          "term": "CPI",
          "label_zh": "居民消費價格指數",
          "label_en": "Consumer Price Index",
          "definition_zh": "衡量固定消費籃子價格變動的指數。",
          "definition_en": "An index that tracks price changes in a fixed basket of consumer goods and services."
        }
      ],
      "macro_group": "prices"
    },
    {
      "id": "macro-cpi-components",
      "slug": "cpi-components",
      "name_zh": "CPI 分項 · CPI components",
      "name_en": "CPI components",
      "abbr": "CPI basket",
      "title_zh": "CPI 分項 · CPI components",
      "title_en": "CPI components",
      "subtitle_zh": "月度 · 價格與通脹",
      "subtitle_en": "Monthly · prices and inflation",
      "category": "macro",
      "macro_group": "prices",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "CPI 分項以食品、非食品與服務的權重乘各自同比，得到加權貢獻，用於識別通脹來源。",
      "definition_en": "CPI components weight food, non-food, and services YoY changes to show their contributions and identify inflation sources.",
      "inputs": [
        {
          "key": "food_weight",
          "label_zh": "食品權重",
          "label_en": "Food weight",
          "unit": "percent",
          "placeholder_zh": "例如 20",
          "placeholder_en": "e.g. 20",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "food_yoy",
          "label_zh": "食品同比",
          "label_en": "Food YoY",
          "unit": "percent",
          "placeholder_zh": "例如 4",
          "placeholder_en": "e.g. 4",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "non_food_weight",
          "label_zh": "非食品權重",
          "label_en": "Non-food weight",
          "unit": "percent",
          "placeholder_zh": "例如 60",
          "placeholder_en": "e.g. 60",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "non_food_yoy",
          "label_zh": "非食品同比",
          "label_en": "Non-food YoY",
          "unit": "percent",
          "placeholder_zh": "例如 1",
          "placeholder_en": "e.g. 1",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "services_weight",
          "label_zh": "服務權重",
          "label_en": "Services weight",
          "unit": "percent",
          "placeholder_zh": "例如 20",
          "placeholder_en": "e.g. 20",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "services_yoy",
          "label_zh": "服務同比",
          "label_en": "Services YoY",
          "unit": "percent",
          "placeholder_zh": "例如 2",
          "placeholder_en": "e.g. 2",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "food_weight / 100 * food_yoy + non_food_weight / 100 * non_food_yoy + services_weight / 100 * services_yoy",
        "latex": "food\\_weight  \\div  100  \\times  food\\_yoy + non\\_food\\_weight  \\div  100  \\times  non\\_food\\_yoy + services\\_weight  \\div  100  \\times  services\\_yoy",
        "logic_desc_zh": "以三類權重乘各自同比後加總。",
        "logic_desc_en": "Multiply each category weight by its YoY and sum.",
        "edge_cases_zh": "權重合計應接近 100；需使用同一籃子口徑。",
        "edge_cases_en": "Weights should sum close to 100; use the same basket."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "CPI分項",
          "結構"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-cpi",
          "macro-core-cpi"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一高標；需看哪一分項貢獻最大，例如食品、能源或服務。",
        "standard_en": "No universal high mark; identify the largest contribution, such as food, energy, or services.",
        "short_term_zh": "服務或食品貢獻上升短期可能改變政策預期。",
        "short_term_en": "A rising services or food contribution can shift policy expectations short term.",
        "long_term_zh": "長期需看服務價格黏性與食品周期。",
        "long_term_en": "Long-run analysis needs service price stickiness and food cycles."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "CPI basket",
          "label_zh": "CPI 分項",
          "label_en": "CPI components",
          "definition_zh": "CPI 分項以食品、非食品與服務的權重乘各自同比，得到加權貢獻，用於識別通脹來源。",
          "definition_en": "CPI components weight food, non-food, and services YoY changes to show their contributions and identify inflation sources."
        }
      ]
    },
    {
      "id": "macro-current-account-gdp",
      "slug": "current-account-gdp",
      "name_zh": "經常帳戶差額／GDP · Current account to GDP",
      "name_en": "Current account to GDP",
      "abbr": "CA/GDP",
      "title_zh": "經常帳戶差額／GDP · Current account to GDP",
      "title_en": "Current account to GDP",
      "subtitle_zh": "月度 · 對外貿易與國際收支",
      "subtitle_en": "Monthly · trade and international payments",
      "category": "macro",
      "macro_group": "trade",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "經常帳戶差額／GDP 衡量國際收支的結構性位置與外部失衡程度。",
      "definition_en": "Current account to GDP measures the structural external position and imbalance.",
      "inputs": [
        {
          "key": "current_account",
          "label_zh": "經常帳戶差額",
          "label_en": "Current account balance",
          "unit": "currency",
          "placeholder_zh": "例如 20",
          "placeholder_en": "e.g. 20",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "gdp",
          "label_zh": "GDP",
          "label_en": "GDP",
          "unit": "currency",
          "placeholder_zh": "例如 1,000",
          "placeholder_en": "e.g. 1,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "current_account / gdp * 100",
        "latex": "current\\_account  \\div  gdp  \\times  100",
        "logic_desc_zh": "以經常帳戶差額除以 GDP，再乘以 100。",
        "logic_desc_en": "Divide the current account balance by GDP and multiply by 100.",
        "edge_cases_zh": "GDP 不可為零；需區分貨物、服務與初次收入。",
        "edge_cases_en": "GDP must not be zero; separate goods, services, and primary income."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "經常帳",
          "外部失衡"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-trade-balance",
          "macro-gdp"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；順差過高或逆差過高都可能帶來外部壓力。",
        "standard_en": "No universal threshold; very large surpluses or deficits can create external pressure.",
        "short_term_zh": "順差擴大短期可能支持本幣。",
        "short_term_en": "A wider surplus can support the currency short term.",
        "long_term_zh": "長期需看儲蓄、投資與資本流動。",
        "long_term_en": "Long-run analysis needs savings, investment, and capital flows."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "CA/GDP",
          "label_zh": "經常帳戶差額／GDP",
          "label_en": "Current account to GDP",
          "definition_zh": "經常帳戶差額／GDP 衡量國際收支的結構性位置與外部失衡程度。",
          "definition_en": "Current account to GDP measures the structural external position and imbalance."
        }
      ]
    },
    {
      "id": "macro-disposable-income",
      "slug": "disposable-income",
      "name_zh": "居民人均可支配收入 · Per capita disposable income",
      "name_en": "Per capita disposable income",
      "abbr": "DPI",
      "title_zh": "居民人均可支配收入 · Per capita disposable income",
      "title_en": "Per capita disposable income",
      "subtitle_zh": "月度／季度 · 經濟增長與實體活動",
      "subtitle_en": "Monthly / quarterly · growth and real activity",
      "category": "macro",
      "macro_group": "growth",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "居民人均可支配收入以居民可支配收入總額除以人口，是消費的基礎變量。",
      "definition_en": "Per capita disposable income divides total household disposable income by population and is a base variable for consumption.",
      "inputs": [
        {
          "key": "disposable_income",
          "label_zh": "居民可支配收入總額",
          "label_en": "Total household disposable income",
          "unit": "currency",
          "placeholder_zh": "例如 500,000",
          "placeholder_en": "e.g. 500,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "population",
          "label_zh": "人口",
          "label_en": "Population",
          "unit": "number",
          "placeholder_zh": "例如 1,400",
          "placeholder_en": "e.g. 1,400",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "disposable_income / population",
        "latex": "disposable\\_income  \\div  population",
        "logic_desc_zh": "以可支配收入總額除以人口。",
        "logic_desc_en": "Divide total disposable income by population.",
        "edge_cases_zh": "人口不可為零；名義值需與 CPI 一起看實際增速。",
        "edge_cases_en": "Population must not be zero; compare nominal income with CPI to get real growth."
      },
      "output": {
        "unit": "currency",
        "precision": 0,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "收入",
          "消費"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-retail-sales",
          "macro-gdp"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；需看實際增速與收入分配結構。",
        "standard_en": "No universal threshold; look at real growth and income distribution.",
        "short_term_zh": "收入改善短期可能支持消費傾向。",
        "short_term_en": "Higher income can support consumption short term.",
        "long_term_zh": "長期需看收入分配與社保；高收入不等於高消費。",
        "long_term_en": "Long-run analysis needs distribution and social security; higher income need not raise consumption."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "DPI",
          "label_zh": "居民人均可支配收入",
          "label_en": "Per capita disposable income",
          "definition_zh": "居民人均可支配收入以居民可支配收入總額除以人口，是消費的基礎變量。",
          "definition_en": "Per capita disposable income divides total household disposable income by population and is a base variable for consumption."
        }
      ]
    },
    {
      "id": "macro-dr007",
      "slug": "dr007",
      "name_zh": "DR007 · 銀行間回購利率",
      "name_en": "DR007",
      "abbr": "DR007",
      "title_zh": "DR007 · 銀行間回購利率",
      "title_en": "DR007",
      "subtitle_zh": "月度／每日 · 貨幣、信貸與流動性",
      "subtitle_en": "Monthly / daily · money, lending, and liquidity",
      "category": "macro",
      "macro_group": "money",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "daily",
      "definition_zh": "DR007 是銀行間存款類機構質押式回購加權利率，衡量短期資金鬆緊。",
      "definition_en": "DR007 is the weighted pledged repo rate among deposit-taking institutions, measuring short-term funding conditions.",
      "inputs": [
        {
          "key": "dr007_rate",
          "label_zh": "DR007 利率",
          "label_en": "DR007 rate",
          "unit": "percent",
          "placeholder_zh": "例如 1.8",
          "placeholder_en": "e.g. 1.8",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "dr007_rate",
        "latex": "dr007\\_rate",
        "logic_desc_zh": "直接使用 DR007 加權利率。",
        "logic_desc_en": "Use the weighted DR007 rate directly.",
        "edge_cases_zh": "需使用同一交易時段與口徑；不同日期不可直接比較。",
        "edge_cases_en": "Use the same session and basis; different dates are not directly comparable."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "DR007",
          "回購利率"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-r007",
          "macro-lpr"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；需與政策利率與歷史分位比較。",
        "standard_en": "No universal threshold; compare with the policy rate and historical percentiles.",
        "short_term_zh": "DR007 上升短期代表資金面偏緊。",
        "short_term_en": "Rising DR007 signals tighter short-term funding.",
        "long_term_zh": "長期需看政策傳導與銀行負債成本。",
        "long_term_en": "Long-run analysis needs policy transmission and bank funding costs."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "DR007",
          "label_zh": "DR007",
          "label_en": "DR007",
          "definition_zh": "DR007 是銀行間存款類機構質押式回購加權利率，衡量短期資金鬆緊。",
          "definition_en": "DR007 is the weighted pledged repo rate among deposit-taking institutions, measuring short-term funding conditions."
        }
      ]
    },
    {
      "id": "macro-dxy",
      "slug": "dxy",
      "name_zh": "美元指數 · US dollar index",
      "name_en": "US dollar index",
      "abbr": "DXY",
      "title_zh": "美元指數 · US dollar index",
      "title_en": "US dollar index",
      "subtitle_zh": "月度 · 對外貿易與國際收支",
      "subtitle_en": "Monthly · trade and international payments",
      "category": "macro",
      "macro_group": "trade",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "daily",
      "definition_zh": "美元指數衡量美元對一籃子貨幣的綜合強弱，是全球美元流動性與風險偏好的刻度。",
      "definition_en": "The US dollar index measures the dollar against a basket of currencies and is a gauge of global dollar liquidity and risk appetite.",
      "inputs": [
        {
          "key": "dxy",
          "label_zh": "美元指數",
          "label_en": "US dollar index",
          "unit": "number",
          "placeholder_zh": "例如 105",
          "placeholder_en": "e.g. 105",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "dxy",
        "latex": "dxy",
        "logic_desc_zh": "直接使用 DXY 指數。",
        "logic_desc_en": "Use the DXY index directly.",
        "edge_cases_zh": "需注意籃子構成與交易時段。",
        "edge_cases_en": "Watch the basket composition and trading sessions."
      },
      "output": {
        "unit": "number",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "DXY",
          "美元"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-exchange-rate",
          "macro-us-china-10y-spread"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；美元走強通常壓抑新興市場與商品。",
        "standard_en": "No universal threshold; a stronger dollar often pressures emerging markets and commodities.",
        "short_term_zh": "DXY 快速上升短期可能加大新興市場資金流出壓力。",
        "short_term_en": "A rapid DXY rise can increase emerging-market outflow pressure short term.",
        "long_term_zh": "長期需看美國利率與全球風險偏好。",
        "long_term_en": "Long-run analysis needs US rates and global risk appetite."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "DXY",
          "label_zh": "美元指數",
          "label_en": "US dollar index",
          "definition_zh": "美元指數衡量美元對一籃子貨幣的綜合強弱，是全球美元流動性與風險偏好的刻度。",
          "definition_en": "The US dollar index measures the dollar against a basket of currencies and is a gauge of global dollar liquidity and risk appetite."
        }
      ]
    },
    {
      "id": "macro-equity-risk-premium",
      "slug": "equity-risk-premium",
      "name_zh": "股權風險溢價 · Equity risk premium",
      "name_en": "Equity risk premium",
      "abbr": "ERP",
      "title_zh": "股權風險溢價 · Equity risk premium",
      "title_en": "Equity risk premium",
      "subtitle_zh": "每日／月度 · 金融市場與風險偏好",
      "subtitle_en": "Daily / monthly · financial markets and risk appetite",
      "category": "macro",
      "macro_group": "markets",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "股權風險溢價以盈利收益率減無風險利率，衡量股票相對債券的吸引力。",
      "definition_en": "The equity risk premium subtracts the risk-free rate from the earnings yield to measure equity attractiveness versus bonds.",
      "inputs": [
        {
          "key": "earnings_yield",
          "label_zh": "盈利收益率",
          "label_en": "Earnings yield",
          "unit": "percent",
          "placeholder_zh": "例如 6",
          "placeholder_en": "e.g. 6",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "risk_free_rate",
          "label_zh": "無風險利率",
          "label_en": "Risk-free rate",
          "unit": "percent",
          "placeholder_zh": "例如 3",
          "placeholder_en": "e.g. 3",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "earnings_yield - risk_free_rate",
        "latex": "earnings\\_yield - risk\\_free\\_rate",
        "logic_desc_zh": "以盈利收益率減無風險利率。",
        "logic_desc_en": "Subtract the risk-free rate from the earnings yield.",
        "edge_cases_zh": "需使用同一時點與同一盈利定義；虧損公司不可用。",
        "edge_cases_en": "Use the same date and earnings definition; not usable for loss-making companies."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "ERP",
          "股債比較"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "valuation-pe",
          "macro-real-interest-rate"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；ERP 越高代表股票相對便宜，但需看增長與風險。",
        "standard_en": "No universal threshold; a higher ERP means cheaper equities, but growth and risk matter.",
        "short_term_zh": "ERP 上升短期可能吸引股票配置。",
        "short_term_en": "A rising ERP can attract equity allocation short term.",
        "long_term_zh": "長期需看盈利增長與利率。",
        "long_term_en": "Long-run analysis needs earnings growth and rates."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "ERP",
          "label_zh": "股權風險溢價",
          "label_en": "Equity risk premium",
          "definition_zh": "股權風險溢價以盈利收益率減無風險利率，衡量股票相對債券的吸引力。",
          "definition_en": "The equity risk premium subtracts the risk-free rate from the earnings yield to measure equity attractiveness versus bonds."
        }
      ]
    },
    {
      "id": "macro-excess-reserve-ratio",
      "slug": "excess-reserve-ratio",
      "name_zh": "超額準備金率 · Excess reserve ratio",
      "name_en": "Excess reserve ratio",
      "abbr": "Excess reserves",
      "title_zh": "超額準備金率 · Excess reserve ratio",
      "title_en": "Excess reserve ratio",
      "subtitle_zh": "月度／每日 · 貨幣、信貸與流動性",
      "subtitle_en": "Monthly / daily · money, lending, and liquidity",
      "category": "macro",
      "macro_group": "money",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "超額準備金率以超額準備金除以存款，衡量銀行體系閒置流動性。",
      "definition_en": "The excess reserve ratio divides excess reserves by deposits to measure idle banking-system liquidity.",
      "inputs": [
        {
          "key": "excess_reserves",
          "label_zh": "超額準備金",
          "label_en": "Excess reserves",
          "unit": "currency",
          "placeholder_zh": "例如 20",
          "placeholder_en": "e.g. 20",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "deposits",
          "label_zh": "存款",
          "label_en": "Deposits",
          "unit": "currency",
          "placeholder_zh": "例如 1,000",
          "placeholder_en": "e.g. 1,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "excess_reserves / deposits * 100",
        "latex": "excess\\_reserves  \\div  deposits  \\times  100",
        "logic_desc_zh": "以超額準備金除以存款，再乘以 100。",
        "logic_desc_en": "Divide excess reserves by deposits and multiply by 100.",
        "edge_cases_zh": "存款不可為零；需使用同一機構口徑。",
        "edge_cases_en": "Deposits must not be zero; use the same institution basis."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "超額準備金",
          "流動性"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-dr007",
          "macro-omo-net-injection"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；上升代表銀行閒置流動性增加。",
        "standard_en": "No universal threshold; a rise means more idle bank liquidity.",
        "short_term_zh": "超額準備金上升短期可能代表資金供給寬鬆。",
        "short_term_en": "Rising excess reserves can signal easier liquidity short term.",
        "long_term_zh": "長期需看貸款需求與政策傳導。",
        "long_term_en": "Long-run analysis needs loan demand and policy transmission."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Excess reserves",
          "label_zh": "超額準備金率",
          "label_en": "Excess reserve ratio",
          "definition_zh": "超額準備金率以超額準備金除以存款，衡量銀行體系閒置流動性。",
          "definition_en": "The excess reserve ratio divides excess reserves by deposits to measure idle banking-system liquidity."
        }
      ]
    },
    {
      "id": "macro-exchange-rate",
      "slug": "exchange-rate",
      "name_zh": "即期匯率 · Spot exchange rate",
      "name_en": "Spot exchange rate",
      "abbr": "FX",
      "title_zh": "即期匯率 · Spot exchange rate",
      "title_en": "Spot exchange rate",
      "subtitle_zh": "每日 · 外匯價格",
      "subtitle_en": "Daily · foreign exchange",
      "category": "macro",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "daily",
      "definition_zh": "以貨幣 1 金額除以貨幣 2 金額，得到即期匯率；使用時需指定貨幣對。",
      "definition_en": "Divide currency 1 amount by currency 2 amount to obtain the spot exchange rate; specify the currency pair when using it.",
      "inputs": [
        {
          "key": "currency1",
          "label_zh": "貨幣 1 金額（CNY）",
          "label_en": "Currency 1 amount (CNY)",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "currency2",
          "label_zh": "貨幣 2 金額（USD）",
          "label_en": "Currency 2 amount (USD)",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "currency1 / currency2",
        "latex": "\\text{currency1} \\div \\text{currency2}",
        "logic_desc_zh": "以同一時點的貨幣 1 金額除以貨幣 2 金額，得到即期匯率。",
        "logic_desc_en": "Divide currency 1 amount by currency 2 amount at the same observation time to obtain the spot rate.",
        "edge_cases_zh": "貨幣 2 金額不可為零；比較不同報價慣例時應確認是直接報價還是間接報價。",
        "edge_cases_en": "Currency 2 amount must not be zero; confirm whether the quote convention is direct or indirect when comparing sources.",
        "lhs_zh": "Exchange_rate",
        "lhs_en": "Exchange_rate",
        "display": "Exchange_rate = currency1 / currency2"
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
          "即期匯率"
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
      "status": "active",
      "interpretation": {
        "standard_zh": "絕對高低沒有通用標準；應與歷史區間、政策利率差、貿易條件與購買力比較。貨幣 1／貨幣 2 數值越大，表示貨幣 1 相對貨幣 2 貶值。",
        "standard_en": "There is no universal high or low level; compare with historical ranges, policy-rate differentials, terms of trade, and purchasing power. A higher currency1/currency2 value means currency 1 is weaker against currency 2.",
        "short_term_zh": "短期貶值有利出口競爭力但推高進口價格；升值則相反。",
        "short_term_en": "Near-term depreciation can help export competitiveness but raises import prices; appreciation works in reverse.",
        "long_term_zh": "長期走勢受增長差、通脹差、利率與資本流動影響，不能由單一短期數據定義。",
        "long_term_en": "Long-run direction reflects growth, inflation, interest-rate differentials, and capital flows; no single short-term print defines it."
      },
      "key_terms": [
        {
          "term": "currency1",
          "label_zh": "貨幣 1",
          "label_en": "Currency 1",
          "definition_zh": "被報價的貨幣；數值表示每一單位貨幣 2 可兌換多少貨幣 1。",
          "definition_en": "The quoted currency; the value shows how many units of currency 1 one unit of currency 2 buys."
        },
        {
          "term": "currency2",
          "label_zh": "貨幣 2",
          "label_en": "Currency 2",
          "definition_zh": "報價的基準貨幣；即期匯率的分母。",
          "definition_en": "The base currency of the quote; the denominator of the spot rate."
        }
      ],
      "macro_group": "trade"
    },
    {
      "id": "macro-export-growth",
      "slug": "export-growth",
      "name_zh": "出口增速 · Export growth",
      "name_en": "Export growth",
      "abbr": "Export growth",
      "title_zh": "出口增速 · Export growth",
      "title_en": "Export growth",
      "subtitle_zh": "月度 · 對外貿易與國際收支",
      "subtitle_en": "Monthly · trade and international payments",
      "category": "macro",
      "macro_group": "trade",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "出口增速衡量外需變化，需區分美元與人民幣口徑及價格與量的貢獻。",
      "definition_en": "Export growth measures external demand and should be read by currency basis and price-versus-volume contribution.",
      "inputs": [
        {
          "key": "current_exports",
          "label_zh": "本期出口",
          "label_en": "Current exports",
          "unit": "currency",
          "placeholder_zh": "例如 105",
          "placeholder_en": "e.g. 105",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "prior_exports",
          "label_zh": "上期出口",
          "label_en": "Prior exports",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(current_exports / prior_exports - 1) * 100",
        "latex": "(current\\_exports  \\div  prior\\_exports - 1)  \\times  100",
        "logic_desc_zh": "以本期出口除以上期，減一後乘以 100。",
        "logic_desc_en": "Divide current by prior exports, subtract one, and multiply by 100.",
        "edge_cases_zh": "上期出口不可為零；需注意幣種與價格因素。",
        "edge_cases_en": "Prior exports must not be zero; watch currency and prices."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "出口",
          "外需"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-import-growth",
          "macro-trade-balance"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；需看全球需求、匯率與基期。",
        "standard_en": "No universal threshold; global demand, currency, and base effects matter.",
        "short_term_zh": "出口改善短期可能支持製造業與匯率。",
        "short_term_en": "Improving exports can support manufacturing and the currency short term.",
        "long_term_zh": "長期需看產業升級與贸易夥伴需求。",
        "long_term_en": "Long-run analysis needs industrial upgrading and trading-partner demand."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Export growth",
          "label_zh": "出口增速",
          "label_en": "Export growth",
          "definition_zh": "出口增速衡量外需變化，需區分美元與人民幣口徑及價格與量的貢獻。",
          "definition_en": "Export growth measures external demand and should be read by currency basis and price-versus-volume contribution."
        }
      ]
    },
    {
      "id": "macro-fiscal-deficit-ratio",
      "slug": "fiscal-deficit-ratio",
      "name_zh": "財政赤字率 · Fiscal deficit ratio",
      "name_en": "Fiscal deficit ratio",
      "abbr": "Deficit/GDP",
      "title_zh": "財政赤字率 · Fiscal deficit ratio",
      "title_en": "Fiscal deficit ratio",
      "subtitle_zh": "月度／季度 · 財政政策",
      "subtitle_en": "Monthly / quarterly · fiscal policy",
      "category": "macro",
      "macro_group": "fiscal",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "財政赤字率以赤字除以 GDP，衡量財政擴張或緊縮的總量刻度。",
      "definition_en": "The fiscal deficit ratio divides the deficit by GDP to measure the overall fiscal stance.",
      "inputs": [
        {
          "key": "fiscal_deficit",
          "label_zh": "財政赤字",
          "label_en": "Fiscal deficit",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "gdp",
          "label_zh": "GDP",
          "label_en": "GDP",
          "unit": "currency",
          "placeholder_zh": "例如 1,000",
          "placeholder_en": "e.g. 1,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "fiscal_deficit / gdp * 100",
        "latex": "fiscal\\_deficit  \\div  gdp  \\times  100",
        "logic_desc_zh": "以財政赤字除以 GDP，再乘以 100。",
        "logic_desc_en": "Divide the fiscal deficit by GDP and multiply by 100.",
        "edge_cases_zh": "GDP 不可為零；需區分廣義與狹義赤字。",
        "edge_cases_en": "GDP must not be zero; distinguish headline and broad deficits."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "赤字率",
          "財政"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-gdp",
          "macro-government-debt-gdp"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一口徑；一般以 3% 為國際參考，但需看經濟周期與債務。",
        "standard_en": "No universal definition; 3% is an international reference, but the cycle and debt matter.",
        "short_term_zh": "赤字率提高短期可能支持總需求。",
        "short_term_en": "A higher deficit ratio can support demand short term.",
        "long_term_zh": "長期需看債務可持續性與財政空間。",
        "long_term_en": "Long-run analysis needs debt sustainability and fiscal space."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Deficit/GDP",
          "label_zh": "財政赤字率",
          "label_en": "Fiscal deficit ratio",
          "definition_zh": "財政赤字率以赤字除以 GDP，衡量財政擴張或緊縮的總量刻度。",
          "definition_en": "The fiscal deficit ratio divides the deficit by GDP to measure the overall fiscal stance."
        }
      ]
    },
    {
      "id": "macro-fiscal-expenditure-growth",
      "slug": "fiscal-expenditure-growth",
      "name_zh": "財政支出增速 · Fiscal expenditure growth",
      "name_en": "Fiscal expenditure growth",
      "abbr": "Spending growth",
      "title_zh": "財政支出增速 · Fiscal expenditure growth",
      "title_en": "Fiscal expenditure growth",
      "subtitle_zh": "月度／季度 · 財政政策",
      "subtitle_en": "Monthly / quarterly · fiscal policy",
      "category": "macro",
      "macro_group": "fiscal",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "財政支出增速衡量政府支出的同比變化，支出方向決定財政脈衝對總需求的行業分佈。",
      "definition_en": "Fiscal expenditure growth measures year-over-year spending, whose direction determines the sectoral demand impulse.",
      "inputs": [
        {
          "key": "current_expenditure",
          "label_zh": "本期財政支出",
          "label_en": "Current fiscal expenditure",
          "unit": "currency",
          "placeholder_zh": "例如 700",
          "placeholder_en": "e.g. 700",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "prior_expenditure",
          "label_zh": "上期財政支出",
          "label_en": "Prior fiscal expenditure",
          "unit": "currency",
          "placeholder_zh": "例如 650",
          "placeholder_en": "e.g. 650",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(current_expenditure / prior_expenditure - 1) * 100",
        "latex": "(current\\_expenditure  \\div  prior\\_expenditure - 1)  \\times  100",
        "logic_desc_zh": "以本期支出除以上期，減一後乘以 100。",
        "logic_desc_en": "Divide current by prior spending, subtract one, and multiply by 100.",
        "edge_cases_zh": "上期支出不可為零；需使用同一預算口徑。",
        "edge_cases_en": "Prior spending must not be zero; use the same budget basis."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "財政支出",
          "基建"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-fiscal-revenue-growth",
          "macro-fiscal-expenditure-structure"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；需看支出結構與資金到位速度。",
        "standard_en": "No universal threshold; look at structure and disbursement speed.",
        "short_term_zh": "支出加速短期可能支持基建與相關行業。",
        "short_term_en": "Faster spending can support infrastructure and related sectors short term.",
        "long_term_zh": "長期需看支出效率與債務成本。",
        "long_term_en": "Long-run analysis needs spending efficiency and debt expense."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Spending growth",
          "label_zh": "財政支出增速",
          "label_en": "Fiscal expenditure growth",
          "definition_zh": "財政支出增速衡量政府支出的同比變化，支出方向決定財政脈衝對總需求的行業分佈。",
          "definition_en": "Fiscal expenditure growth measures year-over-year spending, whose direction determines the sectoral demand impulse."
        }
      ]
    },
    {
      "id": "macro-fiscal-expenditure-structure",
      "slug": "fiscal-expenditure-structure",
      "name_zh": "財政支出結構 · Fiscal expenditure structure",
      "name_en": "Fiscal expenditure structure",
      "abbr": "Spending mix",
      "title_zh": "財政支出結構 · Fiscal expenditure structure",
      "title_en": "Fiscal expenditure structure",
      "subtitle_zh": "月度／季度 · 財政政策",
      "subtitle_en": "Monthly / quarterly · fiscal policy",
      "category": "macro",
      "macro_group": "fiscal",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "財政支出結構以基建、社保與轉移支付合計占總支出比重，衡量財政脈衝的行業分佈。",
      "definition_en": "Fiscal expenditure structure measures the combined infrastructure, social-security, and transfer share of total spending to show the sectoral impulse.",
      "inputs": [
        {
          "key": "infrastructure_expenditure",
          "label_zh": "基建支出",
          "label_en": "Infrastructure spending",
          "unit": "currency",
          "placeholder_zh": "例如 200",
          "placeholder_en": "e.g. 200",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "social_security_expenditure",
          "label_zh": "社保支出",
          "label_en": "Social security spending",
          "unit": "currency",
          "placeholder_zh": "例如 150",
          "placeholder_en": "e.g. 150",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "transfer_payments",
          "label_zh": "轉移支付",
          "label_en": "Transfer payments",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "total_expenditure",
          "label_zh": "財政支出總額",
          "label_en": "Total fiscal expenditure",
          "unit": "currency",
          "placeholder_zh": "例如 700",
          "placeholder_en": "e.g. 700",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(infrastructure_expenditure + social_security_expenditure + transfer_payments) / total_expenditure * 100",
        "latex": "(infrastructure\\_expenditure + social\\_security\\_expenditure + transfer\\_payments)  \\div  total\\_expenditure  \\times  100",
        "logic_desc_zh": "以三類支出相加，除以總支出，再乘以 100。",
        "logic_desc_en": "Add the three categories, divide by total spending, and multiply by 100.",
        "edge_cases_zh": "總支出不可為零；三項分類需與預算口徑一致。",
        "edge_cases_en": "Total spending must not be zero; categories must match the budget basis."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "支出結構",
          "財政"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-fiscal-expenditure-growth",
          "macro-gdp"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；基建占比高代表投資脈衝，社保與轉移支付占比高代表消費與民生支持。",
        "standard_en": "No universal threshold; a high infrastructure share means an investment impulse, while social security and transfers support consumption.",
        "short_term_zh": "基建占比上升短期可能支持投資品需求。",
        "short_term_en": "A rising infrastructure share can support investment demand short term.",
        "long_term_zh": "長期需看支出效率與結構轉型。",
        "long_term_en": "Long-run analysis needs spending efficiency and structural transition."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Spending mix",
          "label_zh": "財政支出結構",
          "label_en": "Fiscal expenditure structure",
          "definition_zh": "財政支出結構以基建、社保與轉移支付合計占總支出比重，衡量財政脈衝的行業分佈。",
          "definition_en": "Fiscal expenditure structure measures the combined infrastructure, social-security, and transfer share of total spending to show the sectoral impulse."
        }
      ]
    },
    {
      "id": "macro-fiscal-revenue-growth",
      "slug": "fiscal-revenue-growth",
      "name_zh": "財政收入增速 · Fiscal revenue growth",
      "name_en": "Fiscal revenue growth",
      "abbr": "Revenue growth",
      "title_zh": "財政收入增速 · Fiscal revenue growth",
      "title_en": "Fiscal revenue growth",
      "subtitle_zh": "月度／季度 · 財政政策",
      "subtitle_en": "Monthly / quarterly · fiscal policy",
      "category": "macro",
      "macro_group": "fiscal",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "財政收入增速以稅收與非稅收入合計的同比變化，交叉驗證經濟活動與政策取向。",
      "definition_en": "Fiscal revenue growth measures the year-over-year change in tax and non-tax revenue and cross-checks activity and policy.",
      "inputs": [
        {
          "key": "current_tax",
          "label_zh": "本期稅收",
          "label_en": "Current tax revenue",
          "unit": "currency",
          "placeholder_zh": "例如 600",
          "placeholder_en": "e.g. 600",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "current_non_tax",
          "label_zh": "本期非稅收入",
          "label_en": "Current non-tax revenue",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "prior_tax",
          "label_zh": "上期稅收",
          "label_en": "Prior tax revenue",
          "unit": "currency",
          "placeholder_zh": "例如 550",
          "placeholder_en": "e.g. 550",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "prior_non_tax",
          "label_zh": "上期非稅收入",
          "label_en": "Prior non-tax revenue",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "((current_tax + current_non_tax) / (prior_tax + prior_non_tax) - 1) * 100",
        "latex": "((current\\_tax + current\\_non\\_tax)  \\div  (prior\\_tax + prior\\_non\\_tax) - 1)  \\times  100",
        "logic_desc_zh": "以本期總收入除以上期總收入，減一後乘以 100。",
        "logic_desc_en": "Divide current total revenue by prior total, subtract one, and multiply by 100.",
        "edge_cases_zh": "上期總收入不可為零；需區分稅收與非稅收入。",
        "edge_cases_en": "Prior revenue must not be zero; separate tax and non-tax revenue."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "財政收入",
          "稅收"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-gdp",
          "macro-fiscal-expenditure-growth"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；稅收增速與名義 GDP 的偏離可反映政策或經濟結構。",
        "standard_en": "No universal threshold; divergence from nominal GDP can reflect policy or structure.",
        "short_term_zh": "收入改善短期可能增加財政支出空間。",
        "short_term_en": "Improving revenue can expand fiscal spending capacity short term.",
        "long_term_zh": "長期需看稅基與支出效率。",
        "long_term_en": "Long-run analysis needs the tax base and spending efficiency."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Revenue growth",
          "label_zh": "財政收入增速",
          "label_en": "Fiscal revenue growth",
          "definition_zh": "財政收入增速以稅收與非稅收入合計的同比變化，交叉驗證經濟活動與政策取向。",
          "definition_en": "Fiscal revenue growth measures the year-over-year change in tax and non-tax revenue and cross-checks activity and policy."
        }
      ]
    },
    {
      "id": "macro-fixed-asset-investment",
      "slug": "fixed-asset-investment",
      "name_zh": "固定資產投資 · FAI",
      "name_en": "Fixed asset investment",
      "abbr": "FAI",
      "title_zh": "固定資產投資 · FAI",
      "title_en": "Fixed asset investment",
      "subtitle_zh": "月度／季度 · 經濟增長與實體活動",
      "subtitle_en": "Monthly / quarterly · growth and real activity",
      "category": "macro",
      "macro_group": "growth",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "固定資產投資以製造業、基建與房地產三類投資加總，用於觀察增長驅動來源。",
      "definition_en": "Fixed asset investment sums manufacturing, infrastructure, and real estate investment to show the sources of growth.",
      "inputs": [
        {
          "key": "manufacturing_investment",
          "label_zh": "製造業投資",
          "label_en": "Manufacturing investment",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "infrastructure_investment",
          "label_zh": "基建投資",
          "label_en": "Infrastructure investment",
          "unit": "currency",
          "placeholder_zh": "例如 80",
          "placeholder_en": "e.g. 80",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "real_estate_investment",
          "label_zh": "房地產投資",
          "label_en": "Real estate investment",
          "unit": "currency",
          "placeholder_zh": "例如 120",
          "placeholder_en": "e.g. 120",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "manufacturing_investment + infrastructure_investment + real_estate_investment",
        "latex": "manufacturing\\_investment + infrastructure\\_investment + real\\_estate\\_investment",
        "logic_desc_zh": "將三類投資相加。",
        "logic_desc_en": "Add the three investment categories.",
        "edge_cases_zh": "三項需使用同一期間與同一統計口徑。",
        "edge_cases_en": "All three must use the same period and statistical basis."
      },
      "output": {
        "unit": "currency",
        "precision": 0,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "FAI",
          "投資",
          "基建"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-gdp",
          "macro-industrial-production"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一標準；需比較三項占比與增速，判斷增長是製造、基建還是地產驅動。",
        "standard_en": "No universal threshold; compare shares and growth of the three components to see the driver.",
        "short_term_zh": "基建或地產投資加速短期可能支撐需求；製造業投資放緩代表企業信心轉弱。",
        "short_term_en": "Accelerating infrastructure or property investment can support demand; slower manufacturing investment signals weaker business confidence.",
        "long_term_zh": "長期需看投資回報與產能利用率；高投資不等於高質量增長。",
        "long_term_en": "Long-run analysis needs returns and utilisation; high investment does not guarantee quality growth."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "FAI",
          "label_zh": "固定資產投資",
          "label_en": "Fixed asset investment",
          "definition_zh": "固定資產投資以製造業、基建與房地產三類投資加總，用於觀察增長驅動來源。",
          "definition_en": "Fixed asset investment sums manufacturing, infrastructure, and real estate investment to show the sources of growth."
        }
      ]
    },
    {
      "id": "macro-fx-reserves",
      "slug": "fx-reserves",
      "name_zh": "外匯儲備變動 · FX reserves change",
      "name_en": "FX reserves change",
      "abbr": "FX reserves",
      "title_zh": "外匯儲備變動 · FX reserves change",
      "title_en": "FX reserves change",
      "subtitle_zh": "月度 · 對外貿易與國際收支",
      "subtitle_en": "Monthly · trade and international payments",
      "category": "macro",
      "macro_group": "trade",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "外匯儲備變動衡量央行干預能力與資本流動壓力。",
      "definition_en": "The change in FX reserves measures intervention capacity and capital-flow pressure.",
      "inputs": [
        {
          "key": "reserves_current",
          "label_zh": "本期外匯儲備",
          "label_en": "Current FX reserves",
          "unit": "currency",
          "placeholder_zh": "例如 3,200",
          "placeholder_en": "e.g. 3,200",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "reserves_prior",
          "label_zh": "上期外匯儲備",
          "label_en": "Prior FX reserves",
          "unit": "currency",
          "placeholder_zh": "例如 3,100",
          "placeholder_en": "e.g. 3,100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "reserves_current - reserves_prior",
        "latex": "reserves\\_current - reserves\\_prior",
        "logic_desc_zh": "以本期儲備減上期儲備。",
        "logic_desc_en": "Subtract prior reserves from current reserves.",
        "edge_cases_zh": "需注意估值效應與匯率換算；儲備水平本身亦是重要變量。",
        "edge_cases_en": "Watch valuation and currency translation effects; the level itself also matters."
      },
      "output": {
        "unit": "currency",
        "precision": 0,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "外匯儲備",
          "資本流動"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-exchange-rate",
          "macro-capital-financial-account"
        ]
      },
      "interpretation": {
        "standard_zh": "儲備下降代表干預或資本外流壓力增加；上升代表流入或增值。",
        "standard_en": "Falling reserves indicate intervention or outflow pressure; rising reserves indicate inflows or valuation gains.",
        "short_term_zh": "儲備快速下降短期可能提高匯率貶值壓力。",
        "short_term_en": "A rapid reserve decline can increase depreciation pressure short term.",
        "long_term_zh": "長期需看儲備充足率與資本流動結構。",
        "long_term_en": "Long-run analysis needs reserve adequacy and capital-flow composition."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "FX reserves",
          "label_zh": "外匯儲備變動",
          "label_en": "FX reserves change",
          "definition_zh": "外匯儲備變動衡量央行干預能力與資本流動壓力。",
          "definition_en": "The change in FX reserves measures intervention capacity and capital-flow pressure."
        }
      ]
    },
    {
      "id": "macro-gdp",
      "slug": "gdp",
      "name_zh": "GDP · 國內生產總值",
      "name_en": "GDP · Expenditure-based gross domestic product",
      "abbr": "GDP",
      "title_zh": "GDP · 國內生產總值",
      "title_en": "GDP · Expenditure-based gross domestic product",
      "subtitle_zh": "季度 · 支出法 GDP",
      "subtitle_en": "Quarterly · economic output",
      "category": "macro",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "quarterly",
      "definition_zh": "國內生產總值（支出法）從最終消費、資本形成與淨出口三個角度加總，衡量一段時間內經濟體創造的最終產品與服務價值。",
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
      "status": "active",
      "interpretation": {
        "standard_zh": "沒有單一通用高低標準。成熟經濟體 0%–2% 常視為低增長，2%–5% 為溫和至正常，5% 以上為高增長，負值為收縮。",
        "standard_en": "There is no single universal threshold. For mature economies, 0%–2% is often low growth, 2%–5% is moderate to normal, above 5% is high growth, and a negative reading is contraction.",
        "short_term_zh": "GDP 放緩短期影響就業、收入與企業盈利預期；加速則改善風險偏好。",
        "short_term_en": "Slower GDP can quickly weigh on employment, income, and earnings expectations; faster growth improves risk appetite.",
        "long_term_zh": "長期趨勢取決於人口、生產率與投資；單季數據需看基數、季節調整與修訂。",
        "long_term_en": "Long-run performance depends on demographics, productivity, and investment; quarterly data needs base effects, seasonal adjustment, and revisions."
      },
      "key_terms": [
        {
          "term": "GDP",
          "label_zh": "國內生產總值",
          "label_en": "Gross Domestic Product",
          "definition_zh": "一段期間內最終產品與服務的市場價值。",
          "definition_en": "The market value of final goods and services produced in a period."
        }
      ],
      "macro_group": "growth"
    },
    {
      "id": "macro-gdp-deflator",
      "slug": "gdp-deflator",
      "name_zh": "GDP 平減指數 · GDP deflator",
      "name_en": "GDP deflator",
      "abbr": "GDP deflator",
      "title_zh": "GDP 平減指數 · GDP deflator",
      "title_en": "GDP deflator",
      "subtitle_zh": "月度／季度 · 經濟增長與實體活動",
      "subtitle_en": "Monthly / quarterly · growth and real activity",
      "category": "macro",
      "macro_group": "growth",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "GDP 平減指數覆蓋全部經濟活動的價格變動，比 CPI 更全面反映通脹壓力。",
      "definition_en": "The GDP deflator covers price changes across the whole economy and is a broader inflation gauge than CPI.",
      "inputs": [
        {
          "key": "current_deflator",
          "label_zh": "本期平減指數",
          "label_en": "Current deflator",
          "unit": "number",
          "placeholder_zh": "例如 102",
          "placeholder_en": "e.g. 102",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "prior_deflator",
          "label_zh": "上期平減指數",
          "label_en": "Prior deflator",
          "unit": "number",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(current_deflator / prior_deflator - 1) * 100",
        "latex": "(current\\_deflator  \\div  prior\\_deflator - 1)  \\times  100",
        "logic_desc_zh": "以本期平減指數除以上期，減一後乘以 100。",
        "logic_desc_en": "Divide current by prior deflator, subtract one, and multiply by 100.",
        "edge_cases_zh": "上期平減指數不可為零；需使用同一基期。",
        "edge_cases_en": "Prior deflator must not be zero; use the same base period."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "平減指數",
          "通脹"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-gdp",
          "macro-cpi"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；需與 CPI、PPI 與工資增長一起看。",
        "standard_en": "No universal threshold; compare with CPI, PPI, and wages.",
        "short_term_zh": "平減指數上升短期可能提高名義增長與政策收緊預期。",
        "short_term_en": "A rising deflator can lift nominal growth and tightening expectations short term.",
        "long_term_zh": "長期需看生產率與需求；平減指數與 CPI 的分歧反映結構差異。",
        "long_term_en": "Long-run analysis needs productivity and demand; divergence from CPI reflects structural differences."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "GDP deflator",
          "label_zh": "GDP 平減指數",
          "label_en": "GDP deflator",
          "definition_zh": "GDP 平減指數覆蓋全部經濟活動的價格變動，比 CPI 更全面反映通脹壓力。",
          "definition_en": "The GDP deflator covers price changes across the whole economy and is a broader inflation gauge than CPI."
        }
      ]
    },
    {
      "id": "macro-government-bond-net-financing",
      "slug": "government-bond-net-financing",
      "name_zh": "國債與地方債淨融資 · Government bond net financing",
      "name_en": "Government bond net financing",
      "abbr": "Net bond financing",
      "title_zh": "國債與地方債淨融資 · Government bond net financing",
      "title_en": "Government bond net financing",
      "subtitle_zh": "月度／季度 · 財政政策",
      "subtitle_en": "Monthly / quarterly · fiscal policy",
      "category": "macro",
      "macro_group": "fiscal",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "國債與地方債淨融資衡量政府債券供給對利率曲線和流動性的影響。",
      "definition_en": "Government bond net financing measures the supply of government bonds and its effect on the yield curve and liquidity.",
      "inputs": [
        {
          "key": "treasury_net_financing",
          "label_zh": "國債淨融資",
          "label_en": "Treasury net financing",
          "unit": "currency",
          "placeholder_zh": "例如 500",
          "placeholder_en": "e.g. 500",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "local_net_financing",
          "label_zh": "地方債淨融資",
          "label_en": "Local bond net financing",
          "unit": "currency",
          "placeholder_zh": "例如 700",
          "placeholder_en": "e.g. 700",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "treasury_net_financing + local_net_financing",
        "latex": "treasury\\_net\\_financing + local\\_net\\_financing",
        "logic_desc_zh": "將國債與地方債淨融資相加。",
        "logic_desc_en": "Add treasury and local net financing.",
        "edge_cases_zh": "需使用同一期間與同一口徑；需區分到期與再融資。",
        "edge_cases_en": "Use the same period and basis; separate maturities and refinancing."
      },
      "output": {
        "unit": "currency",
        "precision": 0,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "政府債",
          "利率曲線"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-special-bond-progress",
          "macro-treasury-yield"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；供給增加可能推高長期利率。",
        "standard_en": "No universal threshold; higher supply can lift long-term yields.",
        "short_term_zh": "淨融資加速短期可能增加資產供給並壓制債券價格。",
        "short_term_en": "Faster net financing can increase bond supply and weigh on prices short term.",
        "long_term_zh": "長期需看赤字與債券需求結構。",
        "long_term_en": "Long-run analysis needs deficits and bond demand structure."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Net bond financing",
          "label_zh": "政府債券淨融資",
          "label_en": "Government bond net financing",
          "definition_zh": "國債與地方債淨融資衡量政府債券供給對利率曲線和流動性的影響。",
          "definition_en": "Government bond net financing measures the supply of government bonds and its effect on the yield curve and liquidity."
        }
      ]
    },
    {
      "id": "macro-government-debt-gdp",
      "slug": "government-debt-gdp",
      "name_zh": "政府債務餘額／GDP · Government debt to GDP",
      "name_en": "Government debt to GDP",
      "abbr": "Debt/GDP",
      "title_zh": "政府債務餘額／GDP · Government debt to GDP",
      "title_en": "Government debt to GDP",
      "subtitle_zh": "月度／季度 · 財政政策",
      "subtitle_en": "Monthly / quarterly · fiscal policy",
      "category": "macro",
      "macro_group": "fiscal",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "政府債務餘額／GDP 區分中央與地方債務，衡量財政空間與可持續性。",
      "definition_en": "Government debt to GDP separates central and local debt to measure fiscal space and sustainability.",
      "inputs": [
        {
          "key": "central_debt",
          "label_zh": "中央政府債務",
          "label_en": "Central government debt",
          "unit": "currency",
          "placeholder_zh": "例如 400",
          "placeholder_en": "e.g. 400",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "local_debt",
          "label_zh": "地方政府債務",
          "label_en": "Local government debt",
          "unit": "currency",
          "placeholder_zh": "例如 300",
          "placeholder_en": "e.g. 300",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "gdp",
          "label_zh": "GDP",
          "label_en": "GDP",
          "unit": "currency",
          "placeholder_zh": "例如 1,000",
          "placeholder_en": "e.g. 1,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(central_debt + local_debt) / gdp * 100",
        "latex": "(central\\_debt + local\\_debt)  \\div  gdp  \\times  100",
        "logic_desc_zh": "以中央與地方債務相加，除以 GDP，再乘以 100。",
        "logic_desc_en": "Add central and local debt, divide by GDP, and multiply by 100.",
        "edge_cases_zh": "GDP 不可為零；需區分顯性與隱性債務。",
        "edge_cases_en": "GDP must not be zero; distinguish explicit and implicit debt."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "政府槓桿",
          "債務"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-fiscal-deficit-ratio",
          "macro-gdp"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；需看利率、期限與增長率。",
        "standard_en": "No universal threshold; rates, maturity, and growth matter.",
        "short_term_zh": "債務率上升短期可能壓制財政空間。",
        "short_term_en": "Rising debt can constrain fiscal space short term.",
        "long_term_zh": "長期需看債務成本與增長差。",
        "long_term_en": "Long-run analysis needs debt expense and the growth differential."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Debt/GDP",
          "label_zh": "政府債務餘額／GDP",
          "label_en": "Government debt to GDP",
          "definition_zh": "政府債務餘額／GDP 區分中央與地方債務，衡量財政空間與可持續性。",
          "definition_en": "Government debt to GDP separates central and local debt to measure fiscal space and sustainability."
        }
      ]
    },
    {
      "id": "macro-import-growth",
      "slug": "import-growth",
      "name_zh": "進口增速 · Import growth",
      "name_en": "Import growth",
      "abbr": "Import growth",
      "title_zh": "進口增速 · Import growth",
      "title_en": "Import growth",
      "subtitle_zh": "月度 · 對外貿易與國際收支",
      "subtitle_en": "Monthly · trade and international payments",
      "category": "macro",
      "macro_group": "trade",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "進口增速衡量內需與輸入成本，需區分價格與量的貢獻。",
      "definition_en": "Import growth measures domestic demand and input expense, and should separate price and volume effects.",
      "inputs": [
        {
          "key": "current_imports",
          "label_zh": "本期進口",
          "label_en": "Current imports",
          "unit": "currency",
          "placeholder_zh": "例如 105",
          "placeholder_en": "e.g. 105",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "prior_imports",
          "label_zh": "上期進口",
          "label_en": "Prior imports",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(current_imports / prior_imports - 1) * 100",
        "latex": "(current\\_imports  \\div  prior\\_imports - 1)  \\times  100",
        "logic_desc_zh": "以本期進口除以上期，減一後乘以 100。",
        "logic_desc_en": "Divide current by prior imports, subtract one, and multiply by 100.",
        "edge_cases_zh": "上期進口不可為零；需注意幣種與商品價格。",
        "edge_cases_en": "Prior imports must not be zero; watch currency and commodity prices."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "進口",
          "內需"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-export-growth",
          "macro-trade-balance"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；進口上升可能代表內需強或價格高。",
        "standard_en": "No universal threshold; higher imports can mean strong demand or higher prices.",
        "short_term_zh": "進口改善短期可能支持內需與全球貿易。",
        "short_term_en": "Improving imports can support domestic demand and global trade short term.",
        "long_term_zh": "長期需看進口結構與國產替代。",
        "long_term_en": "Long-run analysis needs import composition and local substitution."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Import growth",
          "label_zh": "進口增速",
          "label_en": "Import growth",
          "definition_zh": "進口增速衡量內需與輸入成本，需區分價格與量的貢獻。",
          "definition_en": "Import growth measures domestic demand and input expense, and should separate price and volume effects."
        }
      ]
    },
    {
      "id": "macro-import-price-index",
      "slug": "import-price-index",
      "name_zh": "進口價格指數 · Import price index",
      "name_en": "Import price index",
      "abbr": "Import prices",
      "title_zh": "進口價格指數 · Import price index",
      "title_en": "Import price index",
      "subtitle_zh": "月度 · 價格與通脹",
      "subtitle_en": "Monthly · prices and inflation",
      "category": "macro",
      "macro_group": "prices",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "進口價格指數衡量輸入性通脹，與匯率及大宗商品價格聯動。",
      "definition_en": "The import price index measures imported inflation and links to exchange rates and commodity prices.",
      "inputs": [
        {
          "key": "current_index",
          "label_zh": "本期進口價格指數",
          "label_en": "Current import price index",
          "unit": "number",
          "placeholder_zh": "例如 104",
          "placeholder_en": "e.g. 104",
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
        "expression": "(current_index / base_index - 1) * 100",
        "latex": "(current\\_index  \\div  base\\_index - 1)  \\times  100",
        "logic_desc_zh": "以本期指數除以基期，減一後乘以 100。",
        "logic_desc_en": "Divide current by base index, subtract one, and multiply by 100.",
        "edge_cases_zh": "基期不可為零；需注意匯率與商品籃子。",
        "edge_cases_en": "Base must not be zero; watch exchange rates and the commodity basket."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "進口價格",
          "輸入性通脹"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-exchange-rate",
          "macro-ppi"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；持續上升代表輸入性通脹壓力。",
        "standard_en": "No universal threshold; persistent increases mean imported inflation pressure.",
        "short_term_zh": "進口價格上升短期可能壓縮進口商毛利。",
        "short_term_en": "Rising import prices can pressure importers margins short term.",
        "long_term_zh": "長期需看匯率與大宗商品周期。",
        "long_term_en": "Long-run analysis needs exchange rates and commodity cycles."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Import prices",
          "label_zh": "進口價格指數",
          "label_en": "Import price index",
          "definition_zh": "進口價格指數衡量輸入性通脹，與匯率及大宗商品價格聯動。",
          "definition_en": "The import price index measures imported inflation and links to exchange rates and commodity prices."
        }
      ]
    },
    {
      "id": "macro-industrial-inventory",
      "slug": "industrial-inventory",
      "name_zh": "企業庫存 · Industrial finished goods inventory",
      "name_en": "Industrial finished goods inventory",
      "abbr": "Industrial inventory",
      "title_zh": "企業庫存 · Industrial finished goods inventory",
      "title_en": "Industrial finished goods inventory",
      "subtitle_zh": "月度／季度 · 經濟增長與實體活動",
      "subtitle_en": "Monthly / quarterly · growth and real activity",
      "category": "macro",
      "macro_group": "growth",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "工業產成品存貨的變化衡量庫存周期，可與 PMI 庫存分項相互印證。",
      "definition_en": "The change in industrial finished goods inventory measures the inventory cycle and can be cross-checked with PMI inventories.",
      "inputs": [
        {
          "key": "current_inventory",
          "label_zh": "本期存貨",
          "label_en": "Current inventory",
          "unit": "currency",
          "placeholder_zh": "例如 110",
          "placeholder_en": "e.g. 110",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "prior_inventory",
          "label_zh": "上期存貨",
          "label_en": "Prior inventory",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(current_inventory / prior_inventory - 1) * 100",
        "latex": "(current\\_inventory  \\div  prior\\_inventory - 1)  \\times  100",
        "logic_desc_zh": "以本期存貨除以上期，減一後乘以 100。",
        "logic_desc_en": "Divide current by prior inventory, subtract one, and multiply by 100.",
        "edge_cases_zh": "上期存貨不可為零；需使用同一價格與季節調整口徑。",
        "edge_cases_en": "Prior inventory must not be zero; use the same price and seasonal basis."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "庫存",
          "周期"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-pmi",
          "macro-industrial-production"
        ]
      },
      "interpretation": {
        "standard_zh": "存貨由去化轉補庫代表需求改善；由補庫轉去化代表需求轉弱。",
        "standard_en": "A shift from destocking to restocking signals improving demand; the reverse signals weakening demand.",
        "short_term_zh": "補庫短期可能支撐生產與價格。",
        "short_term_en": "Restocking can support production and prices short term.",
        "long_term_zh": "長期需看銷售與庫存銷比；高庫存可能壓毛利。",
        "long_term_en": "Long-run analysis needs sales and inventory-to-sales ratios; high inventory can pressure margins."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Industrial inventory",
          "label_zh": "企業庫存",
          "label_en": "Industrial finished goods inventory",
          "definition_zh": "工業產成品存貨的變化衡量庫存周期，可與 PMI 庫存分項相互印證。",
          "definition_en": "The change in industrial finished goods inventory measures the inventory cycle and can be cross-checked with PMI inventories."
        }
      ]
    },
    {
      "id": "macro-industrial-production",
      "slug": "industrial-production",
      "name_zh": "工業增加值 · Industrial production",
      "name_en": "Industrial production",
      "abbr": "IP",
      "title_zh": "工業增加值 · Industrial production",
      "title_en": "Industrial production",
      "subtitle_zh": "月度／季度 · 經濟增長與實體活動",
      "subtitle_en": "Monthly / quarterly · growth and real activity",
      "category": "macro",
      "macro_group": "growth",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "工業增加值衡量製造業、採礦業與公用事業的月度產出變化，是 GDP 的月度代理。",
      "definition_en": "Industrial production measures monthly output in manufacturing, mining, and utilities as a monthly proxy for GDP.",
      "inputs": [
        {
          "key": "current_output",
          "label_zh": "本期產出",
          "label_en": "Current output",
          "unit": "number",
          "placeholder_zh": "例如 105",
          "placeholder_en": "e.g. 105",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "prior_output",
          "label_zh": "上期產出",
          "label_en": "Prior output",
          "unit": "number",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(current_output / prior_output - 1) * 100",
        "latex": "(current\\_output  \\div  prior\\_output - 1)  \\times  100",
        "logic_desc_zh": "以本期產出除以上期產出，減一後乘以 100。",
        "logic_desc_en": "Divide current by prior output, subtract one, and multiply by 100.",
        "edge_cases_zh": "上期產出不可為零；需使用同一季節調整口徑。",
        "edge_cases_en": "Prior output must not be zero; use the same seasonal adjustment basis."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "工業增加值",
          "實體活動"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-pmi",
          "macro-gdp"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；連續回升代表實體活動改善，連續下降代表放緩。",
        "standard_en": "No universal threshold; sustained gains indicate improving activity and sustained declines weakening activity.",
        "short_term_zh": "當月超預期短期可能改善增長與盈利預期。",
        "short_term_en": "A beat can improve growth and earnings expectations short term.",
        "long_term_zh": "長期需與訂單、庫存與 PMI 交叉驗證。",
        "long_term_en": "Long-run analysis should cross-check orders, inventories, and PMI."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "IP",
          "label_zh": "工業增加值",
          "label_en": "Industrial production",
          "definition_zh": "工業增加值衡量製造業、採礦業與公用事業的月度產出變化，是 GDP 的月度代理。",
          "definition_en": "Industrial production measures monthly output in manufacturing, mining, and utilities as a monthly proxy for GDP."
        }
      ]
    },
    {
      "id": "macro-initial-claims",
      "slug": "initial-claims",
      "name_zh": "初請失業金人數（當週） · Initial jobless claims",
      "name_en": "Initial jobless claims",
      "abbr": "Initial claims",
      "title_zh": "初請失業金人數（當週） · Initial jobless claims",
      "title_en": "Initial jobless claims",
      "subtitle_zh": "月度／每週 · 就業與勞動市場",
      "subtitle_en": "Monthly / weekly · employment and labour",
      "category": "macro",
      "macro_group": "labor",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "weekly",
      "definition_zh": "初請失業金人數是每週裁員信號，通常領先失業率變化。",
      "definition_en": "Initial jobless claims are a weekly layoff signal that usually leads unemployment.",
      "inputs": [
        {
          "key": "initial_claims",
          "label_zh": "初請失業金人數",
          "label_en": "Initial claims",
          "unit": "number",
          "placeholder_zh": "例如 220",
          "placeholder_en": "e.g. 220",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "initial_claims",
        "latex": "initial\\_claims",
        "logic_desc_zh": "直接使用當週初請人數。",
        "logic_desc_en": "Use weekly initial claims directly.",
        "edge_cases_zh": "需注意季節調整與颶風等一次性因素。",
        "edge_cases_en": "Watch seasonal adjustment and one-off events such as hurricanes."
      },
      "output": {
        "unit": "number",
        "precision": 0,
        "suffix_zh": "千人",
        "suffix_en": "k"
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "初請",
          "裁員"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-nonfarm-payrolls",
          "macro-surveyed-unemployment"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；需看四週均值與歷史區間。",
        "standard_en": "No universal threshold; use the four-week average and historical range.",
        "short_term_zh": "初請上升短期可能提高經濟放緩預期。",
        "short_term_en": "Rising claims can raise slowdown expectations short term.",
        "long_term_zh": "長期需看續請與勞動需求。",
        "long_term_en": "Long-run analysis needs continuing claims and labour demand."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Initial claims",
          "label_zh": "初請失業金人數",
          "label_en": "Initial jobless claims",
          "definition_zh": "初請失業金人數是每週裁員信號，通常領先失業率變化。",
          "definition_en": "Initial jobless claims are a weekly layoff signal that usually leads unemployment."
        }
      ]
    },
    {
      "id": "macro-jolts",
      "slug": "jolts",
      "name_zh": "職位空缺數 · JOLTS job openings",
      "name_en": "JOLTS job openings",
      "abbr": "JOLTS",
      "title_zh": "職位空缺數 · JOLTS job openings",
      "title_en": "JOLTS job openings",
      "subtitle_zh": "月度／每週 · 就業與勞動市場",
      "subtitle_en": "Monthly / weekly · employment and labour",
      "category": "macro",
      "macro_group": "labor",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "職位空缺數衡量勞動需求，空缺／失業比值反映勞動市場緊張程度。",
      "definition_en": "Job openings measure labour demand; the openings-to-unemployed ratio reflects labour-market tightness.",
      "inputs": [
        {
          "key": "job_openings",
          "label_zh": "職位空缺",
          "label_en": "Job openings",
          "unit": "number",
          "placeholder_zh": "例如 9,000",
          "placeholder_en": "e.g. 9,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "job_openings",
        "latex": "job\\_openings",
        "logic_desc_zh": "直接使用職位空缺數。",
        "logic_desc_en": "Use job openings directly.",
        "edge_cases_zh": "需使用同一調查與季節調整口徑。",
        "edge_cases_en": "Use the same survey and seasonal adjustment basis."
      },
      "output": {
        "unit": "number",
        "precision": 0,
        "suffix_zh": "千人",
        "suffix_en": "k"
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "JOLTS",
          "勞動需求"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-nonfarm-payrolls",
          "macro-surveyed-unemployment"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；空缺／失業比值高於 1 代表勞動市場偏緊。",
        "standard_en": "No universal threshold; an openings-to-unemployed ratio above 1 indicates a tight labour market.",
        "short_term_zh": "空缺下降短期可能緩和薪資壓力。",
        "short_term_en": "Falling openings can ease wage pressure short term.",
        "long_term_zh": "長期需看匹配效率與勞動供給。",
        "long_term_en": "Long-run analysis needs matching efficiency and labour supply."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "JOLTS",
          "label_zh": "職位空缺數",
          "label_en": "JOLTS job openings",
          "definition_zh": "職位空缺數衡量勞動需求，空缺／失業比值反映勞動市場緊張程度。",
          "definition_en": "Job openings measure labour demand; the openings-to-unemployed ratio reflects labour-market tightness."
        }
      ]
    },
    {
      "id": "macro-labor-force-participation",
      "slug": "labor-force-participation",
      "name_zh": "勞動參與率 · Labour force participation rate",
      "name_en": "Labour force participation rate",
      "abbr": "Participation",
      "title_zh": "勞動參與率 · Labour force participation rate",
      "title_en": "Labour force participation rate",
      "subtitle_zh": "月度／每週 · 就業與勞動市場",
      "subtitle_en": "Monthly / weekly · employment and labour",
      "category": "macro",
      "macro_group": "labor",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "勞動參與率以勞動力除以勞動年齡人口，用於區分失業率變化來自就業創造還是勞動力退出。",
      "definition_en": "The participation rate divides the labour force by the working-age population to separate job creation from labour-force exit.",
      "inputs": [
        {
          "key": "labor_force",
          "label_zh": "勞動力",
          "label_en": "Labour force",
          "unit": "number",
          "placeholder_zh": "例如 65",
          "placeholder_en": "e.g. 65",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "working_age_population",
          "label_zh": "勞動年齡人口",
          "label_en": "Working-age population",
          "unit": "number",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "labor_force / working_age_population * 100",
        "latex": "labor\\_force  \\div  working\\_age\\_population  \\times  100",
        "logic_desc_zh": "以勞動力除以勞動年齡人口，再乘以 100。",
        "logic_desc_en": "Divide the labour force by the working-age population and multiply by 100.",
        "edge_cases_zh": "勞動年齡人口不可為零；需使用同一口徑。",
        "edge_cases_en": "Working-age population must not be zero; use the same basis."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "參與率",
          "勞動供給"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-surveyed-unemployment",
          "macro-nonfarm-payrolls"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；需看人口結構與參與率趨勢。",
        "standard_en": "No universal threshold; population structure and trends matter.",
        "short_term_zh": "參與率下降短期可能讓失業率看起來較低。",
        "short_term_en": "A falling participation rate can make unemployment look lower short term.",
        "long_term_zh": "長期需看人口老化與女性／移民參與。",
        "long_term_en": "Long-run analysis needs ageing and female/immigration participation."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Participation",
          "label_zh": "勞動參與率",
          "label_en": "Labour force participation rate",
          "definition_zh": "勞動參與率以勞動力除以勞動年齡人口，用於區分失業率變化來自就業創造還是勞動力退出。",
          "definition_en": "The participation rate divides the labour force by the working-age population to separate job creation from labour-force exit."
        }
      ]
    },
    {
      "id": "macro-loan-structure",
      "slug": "loan-structure",
      "name_zh": "信貸結構 · Loan structure",
      "name_en": "Loan structure",
      "abbr": "Loan structure",
      "title_zh": "信貸結構 · Loan structure",
      "title_en": "Loan structure",
      "subtitle_zh": "月度／每日 · 貨幣、信貸與流動性",
      "subtitle_en": "Monthly / daily · money, lending, and liquidity",
      "category": "macro",
      "macro_group": "money",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "信貸結構以企業中長期貸款占企業與居民中長期貸款的比重，區分信用擴張的部門來源。",
      "definition_en": "Loan structure shows the corporate share of medium/long-term loans to separate the sectors driving lending.",
      "inputs": [
        {
          "key": "corporate_medium_long_loans",
          "label_zh": "企業中長期貸款",
          "label_en": "Corporate medium/long-term loans",
          "unit": "currency",
          "placeholder_zh": "例如 300",
          "placeholder_en": "e.g. 300",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "household_medium_long_loans",
          "label_zh": "居民中長期貸款",
          "label_en": "Household medium/long-term loans",
          "unit": "currency",
          "placeholder_zh": "例如 200",
          "placeholder_en": "e.g. 200",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "corporate_medium_long_loans / (corporate_medium_long_loans + household_medium_long_loans) * 100",
        "latex": "corporate\\_medium\\_long\\_loans  \\div  (corporate\\_medium\\_long\\_loans + household\\_medium\\_long\\_loans)  \\times  100",
        "logic_desc_zh": "以企業中長期貸款除以兩者之和，再乘以 100。",
        "logic_desc_en": "Divide corporate medium/long-term loans by the total and multiply by 100.",
        "edge_cases_zh": "兩者之和不可為零；需使用同一期間。",
        "edge_cases_en": "The total must not be zero; use the same period."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "信貸",
          "中長期貸款"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-social-financing",
          "macro-m1-growth"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；企業占比上升通常代表投資意願較強，居民占比上升對應地產與消費。",
        "standard_en": "No universal threshold; a rising corporate share suggests investment intent, while a rising household share points to property and consumption.",
        "short_term_zh": "企業中長貸回升短期可能支持投資與周期。",
        "short_term_en": "Recovering corporate medium/long-term loans can support investment and cyclicals short term.",
        "long_term_zh": "長期需看貸款投向與還款能力。",
        "long_term_en": "Long-run analysis needs loan destination and repayment capacity."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Loan structure",
          "label_zh": "信貸結構",
          "label_en": "Loan structure",
          "definition_zh": "信貸結構以企業中長期貸款占企業與居民中長期貸款的比重，區分信用擴張的部門來源。",
          "definition_en": "Loan structure shows the corporate share of medium/long-term loans to separate the sectors driving lending."
        }
      ]
    },
    {
      "id": "macro-lpr",
      "slug": "lpr",
      "name_zh": "LPR · 貸款市場報價利率",
      "name_en": "LPR",
      "abbr": "LPR",
      "title_zh": "LPR · 貸款市場報價利率",
      "title_en": "LPR",
      "subtitle_zh": "月度／每日 · 貨幣、信貸與流動性",
      "subtitle_en": "Monthly / daily · money, lending, and liquidity",
      "category": "macro",
      "macro_group": "money",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "LPR 是政策利率向實體貸款利率傳導的中間變量。",
      "definition_en": "LPR is the intermediate variable through which the policy rate transmits to real-economy lending rates.",
      "inputs": [
        {
          "key": "lpr_rate",
          "label_zh": "LPR 利率",
          "label_en": "LPR rate",
          "unit": "percent",
          "placeholder_zh": "例如 3.5",
          "placeholder_en": "e.g. 3.5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "lpr_rate",
        "latex": "lpr\\_rate",
        "logic_desc_zh": "直接使用 LPR 報價。",
        "logic_desc_en": "Use the LPR quote directly.",
        "edge_cases_zh": "需區分 1 年期與 5 年期以上；需使用同一期限。",
        "edge_cases_en": "Distinguish 1-year and 5-year-plus tenors; use the same tenor."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "LPR",
          "貸款利率"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-policy-rate",
          "macro-dr007"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；需與政策利率、存款利率與貸款需求比較。",
        "standard_en": "No universal threshold; compare with policy and deposit rates and loan demand.",
        "short_term_zh": "LPR 下調短期可能降低貸款成本與支持地產。",
        "short_term_en": "An LPR cut can lower lending expense and support property short term.",
        "long_term_zh": "長期需看銀行淨息差與傳導效率。",
        "long_term_en": "Long-run analysis needs bank net interest margin and transmission."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "LPR",
          "label_zh": "LPR",
          "label_en": "Loan prime rate",
          "definition_zh": "LPR 是政策利率向實體貸款利率傳導的中間變量。",
          "definition_en": "LPR is the intermediate variable through which the policy rate transmits to real-economy lending rates."
        }
      ]
    },
    {
      "id": "macro-m0-growth",
      "slug": "m0-growth",
      "name_zh": "M0 增速 · M0 growth",
      "name_en": "M0 growth",
      "abbr": "M0 growth",
      "title_zh": "M0 增速 · M0 growth",
      "title_en": "M0 growth",
      "subtitle_zh": "月度／每日 · 貨幣、信貸與流動性",
      "subtitle_en": "Monthly / daily · money, lending, and liquidity",
      "category": "macro",
      "macro_group": "money",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "M0 增速衡量流通中現金的同比變化。",
      "definition_en": "M0 growth measures the year-over-year change in currency in circulation.",
      "inputs": [
        {
          "key": "current_m0",
          "label_zh": "本期 M0",
          "label_en": "Current M0",
          "unit": "currency",
          "placeholder_zh": "例如 105",
          "placeholder_en": "e.g. 105",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "prior_m0",
          "label_zh": "上期 M0",
          "label_en": "Prior M0",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(current_m0 / prior_m0 - 1) * 100",
        "latex": "(current\\_m0  \\div  prior\\_m0 - 1)  \\times  100",
        "logic_desc_zh": "以本期 M0 除以上期，減一後乘以 100。",
        "logic_desc_en": "Divide current by prior M0, subtract one, and multiply by 100.",
        "edge_cases_zh": "上期 M0 不可為零；需使用同一時點與口徑。",
        "edge_cases_en": "Prior M0 must not be zero; use the same time point and basis."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "M0",
          "貨幣"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-m1-growth",
          "macro-m2-growth"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；需與消費、M1 與支付習慣一起看。",
        "standard_en": "No universal threshold; view with consumption, M1, and payment habits.",
        "short_term_zh": "M0 增速上升短期可能反映現金需求增加。",
        "short_term_en": "Rising M0 growth can reflect higher cash demand short term.",
        "long_term_zh": "長期需看電子支付與經濟活動。",
        "long_term_en": "Long-run analysis needs digital payment trends and activity."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "M0 growth",
          "label_zh": "M0 增速",
          "label_en": "M0 growth",
          "definition_zh": "M0 增速衡量流通中現金的同比變化。",
          "definition_en": "M0 growth measures the year-over-year change in currency in circulation."
        }
      ]
    },
    {
      "id": "macro-m1-growth",
      "slug": "m1-growth",
      "name_zh": "M1 增速 · M1 growth",
      "name_en": "M1 growth",
      "abbr": "M1 growth",
      "title_zh": "M1 增速 · M1 growth",
      "title_en": "M1 growth",
      "subtitle_zh": "月度／每日 · 貨幣、信貸與流動性",
      "subtitle_en": "Monthly / daily · money, lending, and liquidity",
      "category": "macro",
      "macro_group": "money",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "M1 增速反映企業活期存款與貨幣活化程度。",
      "definition_en": "M1 growth reflects corporate demand deposits and money activation.",
      "inputs": [
        {
          "key": "current_m1",
          "label_zh": "本期 M1",
          "label_en": "Current M1",
          "unit": "currency",
          "placeholder_zh": "例如 108",
          "placeholder_en": "e.g. 108",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "prior_m1",
          "label_zh": "上期 M1",
          "label_en": "Prior M1",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(current_m1 / prior_m1 - 1) * 100",
        "latex": "(current\\_m1  \\div  prior\\_m1 - 1)  \\times  100",
        "logic_desc_zh": "以本期 M1 除以上期，減一後乘以 100。",
        "logic_desc_en": "Divide current by prior M1, subtract one, and multiply by 100.",
        "edge_cases_zh": "上期 M1 不可為零；需使用同一口徑。",
        "edge_cases_en": "Prior M1 must not be zero; use the same basis."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "M1",
          "活期存款"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-m1-m2-scissors",
          "macro-m2-growth"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；M1 增速回升常與企業交易活動改善相關。",
        "standard_en": "No universal threshold; recovering M1 growth is often linked to better corporate transactions.",
        "short_term_zh": "M1 回升短期可能支持風險偏好與周期股。",
        "short_term_en": "Recovering M1 can support risk appetite and cyclicals short term.",
        "long_term_zh": "長期需看企業盈利與地產銷售。",
        "long_term_en": "Long-run analysis needs corporate earnings and property sales."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "M1 growth",
          "label_zh": "M1 增速",
          "label_en": "M1 growth",
          "definition_zh": "M1 增速反映企業活期存款與貨幣活化程度。",
          "definition_en": "M1 growth reflects corporate demand deposits and money activation."
        }
      ]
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
      "status": "active",
      "interpretation": {
        "standard_zh": "剪刀差通常以 0 為分界：負值表示 M1 增速低於 M2，正值則相反；差距越大，資金活化或定期化程度越明顯。",
        "standard_en": "The spread is usually read around zero: a negative value means M1 growth is below M2 growth, while a positive value means the reverse; larger gaps signal more money activation or more term deposits.",
        "short_term_zh": "剪刀差快速擴大短期反映企業活期資金更活躍；快速轉負則可能預示投資與交易意願轉弱。",
        "short_term_en": "A rapidly widening positive spread suggests more active corporate demand deposits in the near term; a rapid turn negative may signal weaker investment and transaction activity.",
        "long_term_zh": "長期持續負值可能反映存款定期化與經濟活化不足；需配合信貸與房地產周期。",
        "long_term_en": "A persistently negative spread may reflect a shift into term deposits and weaker economic activation; read it with lending and property cycles."
      },
      "key_terms": [
        {
          "term": "M1",
          "label_zh": "狹義貨幣",
          "label_en": "Narrow money",
          "definition_zh": "主要包括流通中現金與活期存款。",
          "definition_en": "Mainly currency in circulation and demand deposits."
        },
        {
          "term": "M2",
          "label_zh": "廣義貨幣",
          "label_en": "Broad money",
          "definition_zh": "通常為 M1 加上定期存款、儲蓄存款等準貨幣。",
          "definition_en": "Usually M1 plus term deposits, savings deposits, and other near money."
        }
      ],
      "macro_group": "money"
    },
    {
      "id": "macro-m2-growth",
      "slug": "m2-growth",
      "name_zh": "M2 增速 · M2 growth",
      "name_en": "M2 growth",
      "abbr": "M2 growth",
      "title_zh": "M2 增速 · M2 growth",
      "title_en": "M2 growth",
      "subtitle_zh": "月度／每日 · 貨幣、信貸與流動性",
      "subtitle_en": "Monthly / daily · money, lending, and liquidity",
      "category": "macro",
      "macro_group": "money",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "M2 增速衡量廣義貨幣供給的同比變化。",
      "definition_en": "M2 growth measures the year-over-year change in broad money.",
      "inputs": [
        {
          "key": "current_m2",
          "label_zh": "本期 M2",
          "label_en": "Current M2",
          "unit": "currency",
          "placeholder_zh": "例如 108",
          "placeholder_en": "e.g. 108",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "prior_m2",
          "label_zh": "上期 M2",
          "label_en": "Prior M2",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(current_m2 / prior_m2 - 1) * 100",
        "latex": "(current\\_m2  \\div  prior\\_m2 - 1)  \\times  100",
        "logic_desc_zh": "以本期 M2 除以上期，減一後乘以 100。",
        "logic_desc_en": "Divide current by prior M2, subtract one, and multiply by 100.",
        "edge_cases_zh": "上期 M2 不可為零；需使用同一口徑。",
        "edge_cases_en": "Prior M2 must not be zero; use the same basis."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "M2",
          "廣義流動性"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-m1-growth",
          "macro-social-financing"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；需與名義 GDP 與社融一起看。",
        "standard_en": "No universal threshold; compare with nominal GDP and social financing.",
        "short_term_zh": "M2 超預期短期可能支持流動性預期。",
        "short_term_en": "An M2 beat can support liquidity expectations short term.",
        "long_term_zh": "長期需看資金活化與資產價格。",
        "long_term_en": "Long-run analysis needs money activation and asset prices."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "M2 growth",
          "label_zh": "M2 增速",
          "label_en": "M2 growth",
          "definition_zh": "M2 增速衡量廣義貨幣供給的同比變化。",
          "definition_en": "M2 growth measures the year-over-year change in broad money."
        }
      ]
    },
    {
      "id": "macro-mortgage-rate",
      "slug": "mortgage-rate",
      "name_zh": "居民房貸利率（加權平均） · Weighted mortgage rate",
      "name_en": "Weighted mortgage rate",
      "abbr": "Mortgage rate",
      "title_zh": "居民房貸利率（加權平均） · Weighted mortgage rate",
      "title_en": "Weighted mortgage rate",
      "subtitle_zh": "月度 · 房地產與資產價格",
      "subtitle_en": "Monthly · real estate and asset prices",
      "category": "macro",
      "macro_group": "property",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "居民房貸利率是購房成本，與房價預期共同決定居民槓桿行為。",
      "definition_en": "The mortgage rate is the expense of buying a home and, with price expectations, shapes household leverage.",
      "inputs": [
        {
          "key": "weighted_mortgage_rate",
          "label_zh": "加權平均房貸利率",
          "label_en": "Weighted average mortgage rate",
          "unit": "percent",
          "placeholder_zh": "例如 3.8",
          "placeholder_en": "e.g. 3.8",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "weighted_mortgage_rate",
        "latex": "weighted\\_mortgage\\_rate",
        "logic_desc_zh": "直接使用加權平均房貸利率。",
        "logic_desc_en": "Use the weighted average mortgage rate directly.",
        "edge_cases_zh": "需區分首套與二套、公積金與商業貸款。",
        "edge_cases_en": "Separate first and second homes and policy versus commercial loans."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "房貸利率",
          "購房成本"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-70-city-new-home-price",
          "macro-lpr"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；利率下降通常支持購房需求。",
        "standard_en": "No universal threshold; lower rates usually support housing demand.",
        "short_term_zh": "房貸利率下降短期可能改善銷售。",
        "short_term_en": "Lower mortgage rates can improve sales short term.",
        "long_term_zh": "長期需看收入與房價收入比。",
        "long_term_en": "Long-run analysis needs income and price-to-income ratios."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Mortgage rate",
          "label_zh": "居民房貸利率",
          "label_en": "Weighted mortgage rate",
          "definition_zh": "居民房貸利率是購房成本，與房價預期共同決定居民槓桿行為。",
          "definition_en": "The mortgage rate is the expense of buying a home and, with price expectations, shapes household leverage."
        }
      ]
    },
    {
      "id": "macro-ncd",
      "slug": "ncd",
      "name_zh": "同業存單利率 · NCD rate",
      "name_en": "NCD rate",
      "abbr": "NCD",
      "title_zh": "同業存單利率 · NCD rate",
      "title_en": "NCD rate",
      "subtitle_zh": "月度／每日 · 貨幣、信貸與流動性",
      "subtitle_en": "Monthly / daily · money, lending, and liquidity",
      "category": "macro",
      "macro_group": "money",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "同業存單利率是銀行負債端成本的市場化定價，反映流動性預期。",
      "definition_en": "The NCD rate is the market price of bank funding and reflects liquidity expectations.",
      "inputs": [
        {
          "key": "ncd_rate",
          "label_zh": "同業存單利率",
          "label_en": "NCD rate",
          "unit": "percent",
          "placeholder_zh": "例如 2.2",
          "placeholder_en": "e.g. 2.2",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "ncd_rate",
        "latex": "ncd\\_rate",
        "logic_desc_zh": "直接使用同業存單利率。",
        "logic_desc_en": "Use the NCD rate directly.",
        "edge_cases_zh": "需區分期限與評級；需使用同一時點。",
        "edge_cases_en": "Distinguish tenor and rating; use the same date."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "NCD",
          "銀行負債"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-dr007",
          "macro-lpr"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；需與政策利率與銀行負債成本比較。",
        "standard_en": "No universal threshold; compare with the policy rate and bank funding expense.",
        "short_term_zh": "NCD 上升短期可能讓銀行負債成本增加。",
        "short_term_en": "Rising NCD rates can raise bank funding expense short term.",
        "long_term_zh": "長期需看銀行資產負債結構。",
        "long_term_en": "Long-run analysis needs bank balance-sheet structure."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "NCD",
          "label_zh": "同業存單利率",
          "label_en": "NCD rate",
          "definition_zh": "同業存單利率是銀行負債端成本的市場化定價，反映流動性預期。",
          "definition_en": "The NCD rate is the market price of bank funding and reflects liquidity expectations."
        }
      ]
    },
    {
      "id": "macro-new-starts",
      "slug": "new-starts",
      "name_zh": "新開工面積 · New starts",
      "name_en": "New starts",
      "abbr": "New starts",
      "title_zh": "新開工面積 · New starts",
      "title_en": "New starts",
      "subtitle_zh": "月度 · 房地產與資產價格",
      "subtitle_en": "Monthly · real estate and asset prices",
      "category": "macro",
      "macro_group": "property",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "新開工面積是房地產供給鏈的前端，通常領先施工與竣工。",
      "definition_en": "New starts are the front end of the property supply chain and usually lead construction and completions.",
      "inputs": [
        {
          "key": "new_starts_area",
          "label_zh": "新開工面積",
          "label_en": "New starts area",
          "unit": "number",
          "placeholder_zh": "例如 1,000",
          "placeholder_en": "e.g. 1,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "new_starts_area",
        "latex": "new\\_starts\\_area",
        "logic_desc_zh": "直接使用新開工面積。",
        "logic_desc_en": "Use new starts area directly.",
        "edge_cases_zh": "需使用同一口徑與期間。",
        "edge_cases_en": "Use the same basis and period."
      },
      "output": {
        "unit": "number",
        "precision": 0,
        "suffix_zh": "萬平方公尺",
        "suffix_en": "10k sqm"
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "新開工",
          "供給"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-construction-area",
          "macro-completions"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；新開工回升通常領先施工與竣工。",
        "standard_en": "No universal threshold; recovering starts usually lead construction and completions.",
        "short_term_zh": "新開工回升短期可能支持遠期地產投資。",
        "short_term_en": "Recovering starts can support future property investment short term.",
        "long_term_zh": "長期需看銷售與土地供應。",
        "long_term_en": "Long-run analysis needs sales and land supply."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "New starts",
          "label_zh": "新開工面積",
          "label_en": "New starts",
          "definition_zh": "新開工面積是房地產供給鏈的前端，通常領先施工與竣工。",
          "definition_en": "New starts are the front end of the property supply chain and usually lead construction and completions."
        }
      ]
    },
    {
      "id": "macro-nonfarm-payrolls",
      "slug": "nonfarm-payrolls",
      "name_zh": "非農就業人數（美國） · Nonfarm payrolls",
      "name_en": "Nonfarm payrolls",
      "abbr": "NFP",
      "title_zh": "非農就業人數（美國） · Nonfarm payrolls",
      "title_en": "Nonfarm payrolls",
      "subtitle_zh": "月度／每週 · 就業與勞動市場",
      "subtitle_en": "Monthly / weekly · employment and labour",
      "category": "macro",
      "macro_group": "labor",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "非農就業人數變動是全球最重要的單一就業數據，對聯準會政策路徑影響顯著。",
      "definition_en": "The nonfarm payroll change is the most closely watched single employment release and significantly affects Federal Reserve policy.",
      "inputs": [
        {
          "key": "payroll_change",
          "label_zh": "非農就業變動",
          "label_en": "Nonfarm payroll change",
          "unit": "number",
          "placeholder_zh": "例如 200",
          "placeholder_en": "e.g. 200",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "payroll_change",
        "latex": "payroll\\_change",
        "logic_desc_zh": "直接使用月度非農就業變動。",
        "logic_desc_en": "Use the monthly nonfarm payroll change directly.",
        "edge_cases_zh": "單位通常為千人；需注意修訂值與基準調整。",
        "edge_cases_en": "The unit is usually thousands; watch revisions and benchmark updates."
      },
      "output": {
        "unit": "number",
        "precision": 0,
        "suffix_zh": "千人",
        "suffix_en": "k"
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "非農",
          "美國就業"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-average-hourly-earnings",
          "macro-initial-claims"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；需與失業率、時薪與參與率一起看。",
        "standard_en": "No universal threshold; combine with unemployment, hourly earnings, and participation.",
        "short_term_zh": "非農超預期短期可能推高利率與美元。",
        "short_term_en": "A payroll beat can lift rates and the dollar short term.",
        "long_term_zh": "長期需看薪資與勞動供給。",
        "long_term_en": "Long-run analysis needs wages and labour supply."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "NFP",
          "label_zh": "非農就業人數",
          "label_en": "Nonfarm payrolls",
          "definition_zh": "非農就業人數變動是全球最重要的單一就業數據，對聯準會政策路徑影響顯著。",
          "definition_en": "The nonfarm payroll change is the most closely watched single employment release and significantly affects Federal Reserve policy."
        }
      ]
    },
    {
      "id": "macro-omo-net-injection",
      "slug": "omo-net-injection",
      "name_zh": "央行公開市場操作淨投放 · OMO net injection",
      "name_en": "OMO net injection",
      "abbr": "OMO net",
      "title_zh": "央行公開市場操作淨投放 · OMO net injection",
      "title_en": "OMO net injection",
      "subtitle_zh": "月度／每日 · 貨幣、信貸與流動性",
      "subtitle_en": "Monthly / daily · money, lending, and liquidity",
      "category": "macro",
      "macro_group": "money",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "daily",
      "definition_zh": "OMO 淨投放以投放減到期，衡量央行短期流動性調節方向。",
      "definition_en": "OMO net injection subtracts maturities from injections to show short-term liquidity policy.",
      "inputs": [
        {
          "key": "omo_injection",
          "label_zh": "公開市場操作投放",
          "label_en": "OMO injection",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "omo_maturity",
          "label_zh": "公開市場操作到期",
          "label_en": "OMO maturity",
          "unit": "currency",
          "placeholder_zh": "例如 80",
          "placeholder_en": "e.g. 80",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "omo_injection - omo_maturity",
        "latex": "omo\\_injection - omo\\_maturity",
        "logic_desc_zh": "以投放減到期。",
        "logic_desc_en": "Subtract maturities from injections.",
        "edge_cases_zh": "需使用同一日期與同一工具範圍。",
        "edge_cases_en": "Use the same date and instrument scope."
      },
      "output": {
        "unit": "currency",
        "precision": 0,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "OMO",
          "流動性"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-dr007",
          "macro-excess-reserve-ratio"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；淨投放為正代表流動性淨增加。",
        "standard_en": "No universal threshold; positive net injection means liquidity has increased.",
        "short_term_zh": "淨投放增加短期可能緩和資金面。",
        "short_term_en": "Higher net injection can ease funding conditions short term.",
        "long_term_zh": "長期需看政策利率與銀行信用投放。",
        "long_term_en": "Long-run analysis needs policy rates and bank lending."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "OMO net",
          "label_zh": "公開市場操作淨投放",
          "label_en": "OMO net injection",
          "definition_zh": "OMO 淨投放以投放減到期，衡量央行短期流動性調節方向。",
          "definition_en": "OMO net injection subtracts maturities from injections to show short-term liquidity policy."
        }
      ]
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
      "status": "active",
      "interpretation": {
        "standard_zh": "以 50 為榮枯線：低於 50 表示收縮，等於 50 表示持平，高於 50 表示擴張；離 50 越遠，景氣動能越強。",
        "standard_en": "The 50 line divides contraction from expansion: below 50 means contraction, 50 is neutral, and above 50 is expansion; the further from 50, the stronger the signal.",
        "short_term_zh": "PMI 下行通常預告訂單、生產與就業短期轉弱；上行則改善周期品與企業盈利預期。",
        "short_term_en": "A falling PMI often points to weaker orders, output, and hiring in the near term; a rising PMI improves expectations for cyclicals and earnings.",
        "long_term_zh": "持續高於或低於 50 才代表趨勢；單月波動可能只是調查噪音或季節因素。",
        "long_term_en": "Only a sustained reading above or below 50 establishes a trend; one-month moves can be survey noise or seasonal effects."
      },
      "key_terms": [
        {
          "term": "PMI",
          "label_zh": "採購經理指數",
          "label_en": "Purchasing Managers Index",
          "definition_zh": "以 50 為榮枯線的景氣調查指數。",
          "definition_en": "A survey index with 50 as the line between contraction and expansion."
        }
      ],
      "macro_group": "growth"
    },
    {
      "id": "macro-policy-rate",
      "slug": "policy-rate",
      "name_zh": "實際政策利率 · Real policy rate",
      "name_en": "Real policy rate",
      "abbr": "Real policy rate",
      "title_zh": "實際政策利率 · Real policy rate",
      "title_en": "Real policy rate",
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
        "edge_cases_en": "Match the periods for the nominal rate and inflation; a negative real rate means the nominal rate is below inflation.",
        "lhs_zh": "Real policy rate",
        "lhs_en": "Real policy rate",
        "display": "Real policy rate = policy_rate - inflation_rate"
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
      "status": "active",
      "interpretation": {
        "standard_zh": "實際政策利率低於 0% 通常視為寬鬆，0%–1% 近中性，高於 1% 偏緊；這是常見分類，不是機械規則。",
        "standard_en": "A real policy rate below 0% is generally accommodative, 0%–1% is near neutral, and above 1% is restrictive; these bands are conventions, not mechanical rules.",
        "short_term_zh": "實際利率下降短期有利風險資產與融資；上升則提高折現率並壓抑槓桿。",
        "short_term_en": "Falling real rates can quickly support risk assets and borrowing; rising real rates raise discount rates and weigh on leverage.",
        "long_term_zh": "長期負實際利率可能推升通脹預期與資產價格；持續偏緊則可能抑制投資與通脹。",
        "long_term_en": "A prolonged negative real rate can lift inflation expectations and asset prices; persistently tight policy can restrain investment and inflation."
      },
      "key_terms": [
        {
          "term": "實際利率",
          "label_zh": "實際利率",
          "label_en": "Real interest rate",
          "definition_zh": "名義利率扣除通脹後的利率。",
          "definition_en": "Nominal interest rate less inflation."
        }
      ],
      "macro_group": "money"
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
      "status": "active",
      "interpretation": {
        "standard_zh": "PPI 同比低於 0% 反映上游價格下跌，0%–2% 屬溫和，2% 以上反映上游壓力上升；向 CPI 的傳導時滯與程度不一。",
        "standard_en": "PPI YoY below 0% shows falling factory-gate prices, 0%–2% is mild, and above 2% signals rising upstream pressure; pass-through to CPI varies in timing and degree.",
        "short_term_zh": "PPI 上升短期可能改善上游企業收入，卻壓縮下游毛利率；下跌則相反，但可能反映需求疲弱。",
        "short_term_en": "Rising PPI can quickly help upstream revenue while compressing downstream margins; falling PPI works in reverse but may also signal weak demand.",
        "long_term_zh": "持續高 PPI 可能逐步傳導至消費價格與工資；長期負增長則常與產能過剩或需求不足有關。",
        "long_term_en": "Persistent high PPI can feed into consumer prices and wages over time; prolonged negative growth often reflects excess capacity or weak demand."
      },
      "key_terms": [
        {
          "term": "PPI",
          "label_zh": "工業生產者出廠價格指數",
          "label_en": "Producer Price Index",
          "definition_zh": "衡量工業企業產品出廠價格變動的指數。",
          "definition_en": "An index that tracks changes in factory-gate prices."
        }
      ],
      "macro_group": "prices"
    },
    {
      "id": "macro-ppi-cpi-scissors",
      "slug": "ppi-cpi-scissors",
      "name_zh": "PPI-CPI 剪刀差 · PPI-CPI scissors",
      "name_en": "PPI-CPI scissors",
      "abbr": "PPI-CPI",
      "title_zh": "PPI-CPI 剪刀差 · PPI-CPI scissors",
      "title_en": "PPI-CPI scissors",
      "subtitle_zh": "月度 · 價格與通脹",
      "subtitle_en": "Monthly · prices and inflation",
      "category": "macro",
      "macro_group": "prices",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "PPI-CPI 剪刀差以兩者同比增速相減，衡量中下游企業的利潤空間。",
      "definition_en": "The PPI-CPI scissors subtracts CPI growth from PPI growth to measure downstream margin pressure.",
      "inputs": [
        {
          "key": "ppi_yoy",
          "label_zh": "PPI 同比",
          "label_en": "PPI YoY",
          "unit": "percent",
          "placeholder_zh": "例如 3",
          "placeholder_en": "e.g. 3",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "cpi_yoy",
          "label_zh": "CPI 同比",
          "label_en": "CPI YoY",
          "unit": "percent",
          "placeholder_zh": "例如 1",
          "placeholder_en": "e.g. 1",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "ppi_yoy - cpi_yoy",
        "latex": "ppi\\_yoy - cpi\\_yoy",
        "logic_desc_zh": "以 PPI 同比減 CPI 同比。",
        "logic_desc_en": "Subtract CPI YoY from PPI YoY.",
        "edge_cases_zh": "兩項需使用同一期間與同一對比口徑。",
        "edge_cases_en": "Both must use the same period and comparison basis."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "剪刀差",
          "利潤"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-ppi",
          "macro-cpi"
        ]
      },
      "interpretation": {
        "standard_zh": "正值擴大代表上游漲價快於下游，利潤可能受擠壓；負值代表下游相對強。",
        "standard_en": "A widening positive gap means upstream prices rise faster than downstream, pressuring margins; negative means downstream is relatively stronger.",
        "short_term_zh": "剪刀差擴大短期可能壓縮中下游毛利。",
        "short_term_en": "A widening spread can squeeze downstream gross margins short term.",
        "long_term_zh": "長期需看成本轉嫁能力與需求。",
        "long_term_en": "Long-run analysis needs pass-through ability and demand."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "PPI-CPI",
          "label_zh": "PPI-CPI 剪刀差",
          "label_en": "PPI-CPI scissors",
          "definition_zh": "PPI-CPI 剪刀差以兩者同比增速相減，衡量中下游企業的利潤空間。",
          "definition_en": "The PPI-CPI scissors subtracts CPI growth from PPI growth to measure downstream margin pressure."
        }
      ]
    },
    {
      "id": "macro-price-to-income",
      "slug": "price-to-income",
      "name_zh": "房價收入比 · Price-to-income ratio",
      "name_en": "Price-to-income ratio",
      "abbr": "Price/income",
      "title_zh": "房價收入比 · Price-to-income ratio",
      "title_en": "Price-to-income ratio",
      "subtitle_zh": "每日／月度 · 金融市場與風險偏好",
      "subtitle_en": "Daily / monthly · financial markets and risk appetite",
      "category": "macro",
      "macro_group": "markets",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "房價收入比以平均房價除以家庭年收入，衡量購房負擔。",
      "definition_en": "The price-to-income ratio divides average home price by annual household income to measure affordability.",
      "inputs": [
        {
          "key": "average_home_price",
          "label_zh": "平均房價",
          "label_en": "Average home price",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "annual_household_income",
          "label_zh": "家庭年收入",
          "label_en": "Annual household income",
          "unit": "currency",
          "placeholder_zh": "例如 100,000",
          "placeholder_en": "e.g. 100,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "average_home_price / annual_household_income",
        "latex": "average\\_home\\_price  \\div  annual\\_household\\_income",
        "logic_desc_zh": "以平均房價除以家庭年收入。",
        "logic_desc_en": "Divide average home price by annual household income.",
        "edge_cases_zh": "家庭年收入不可為零；需使用同一城市與同一時期。",
        "edge_cases_en": "Household income must not be zero; use the same city and period."
      },
      "output": {
        "unit": "times",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "房價收入比",
          "房地產估值"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-mortgage-rate",
          "macro-rental-yield"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；高比值代表購房負擔重。",
        "standard_en": "No universal threshold; a high ratio means a heavy housing burden.",
        "short_term_zh": "房價收入比上升短期可能壓制購房需求。",
        "short_term_en": "Rising price-to-income can suppress housing demand short term.",
        "long_term_zh": "長期需看收入增長與人口。",
        "long_term_en": "Long-run analysis needs income growth and population."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Price/income",
          "label_zh": "房價收入比",
          "label_en": "Price-to-income ratio",
          "definition_zh": "房價收入比以平均房價除以家庭年收入，衡量購房負擔。",
          "definition_en": "The price-to-income ratio divides average home price by annual household income to measure affordability."
        }
      ]
    },
    {
      "id": "macro-r007",
      "slug": "r007",
      "name_zh": "R007 · 銀行間回購利率",
      "name_en": "R007",
      "abbr": "R007",
      "title_zh": "R007 · 銀行間回購利率",
      "title_en": "R007",
      "subtitle_zh": "月度／每日 · 貨幣、信貸與流動性",
      "subtitle_en": "Monthly / daily · money, lending, and liquidity",
      "category": "macro",
      "macro_group": "money",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "daily",
      "definition_zh": "R007 是銀行間質押式回購加權利率，覆蓋更廣泛的參與機構。",
      "definition_en": "R007 is the weighted interbank pledged repo rate across a broader set of participants.",
      "inputs": [
        {
          "key": "r007_rate",
          "label_zh": "R007 利率",
          "label_en": "R007 rate",
          "unit": "percent",
          "placeholder_zh": "例如 2.0",
          "placeholder_en": "e.g. 2.0",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "r007_rate",
        "latex": "r007\\_rate",
        "logic_desc_zh": "直接使用 R007 加權利率。",
        "logic_desc_en": "Use the weighted R007 rate directly.",
        "edge_cases_zh": "需使用同一交易時段與口徑。",
        "edge_cases_en": "Use the same session and basis."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "R007",
          "回購利率"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-dr007",
          "macro-lpr"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；與 DR007 的利差可反映非銀行機構資金壓力。",
        "standard_en": "No universal threshold; the DR007-R007 spread can reflect non-bank funding pressure.",
        "short_term_zh": "R007 與 DR007 利差擴大短期可能代表流動性分層。",
        "short_term_en": "A wider R007-DR007 spread can signal liquidity segmentation short term.",
        "long_term_zh": "長期需看金融體系槓桿與監管。",
        "long_term_en": "Long-run analysis needs financial leverage and regulation."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "R007",
          "label_zh": "R007",
          "label_en": "R007",
          "definition_zh": "R007 是銀行間質押式回購加權利率，覆蓋更廣泛的參與機構。",
          "definition_en": "R007 is the weighted interbank pledged repo rate across a broader set of participants."
        }
      ]
    },
    {
      "id": "macro-real-estate-inventory-broad",
      "slug": "real-estate-inventory-broad",
      "name_zh": "房地產廣義庫存 · Broad inventory",
      "name_en": "Broad real estate inventory",
      "abbr": "Broad inventory",
      "title_zh": "房地產廣義庫存 · Broad inventory",
      "title_en": "Broad real estate inventory",
      "subtitle_zh": "月度 · 房地產與資產價格",
      "subtitle_en": "Monthly · real estate and asset prices",
      "category": "macro",
      "macro_group": "property",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "廣義房地產庫存包含未開工與在建等，衡量更全面的供需壓力。",
      "definition_en": "Broad real estate inventory includes land and ongoing projects for a more complete supply-pressure view.",
      "inputs": [
        {
          "key": "broad_inventory_months",
          "label_zh": "廣義庫存去化月數",
          "label_en": "Broad inventory months",
          "unit": "number",
          "placeholder_zh": "例如 30",
          "placeholder_en": "e.g. 30",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "broad_inventory_months",
        "latex": "broad\\_inventory\\_months",
        "logic_desc_zh": "直接使用去化月數。",
        "logic_desc_en": "Use months of supply directly.",
        "edge_cases_zh": "需使用同一城市口徑與統計期間。",
        "edge_cases_en": "Use the same city coverage and period."
      },
      "output": {
        "unit": "number",
        "precision": 1,
        "suffix_zh": "個月",
        "suffix_en": "months"
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "房地產庫存",
          "去化"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-real-estate-inventory-narrow",
          "macro-new-starts"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；高廣義庫存壓制新開工。",
        "standard_en": "No universal threshold; high broad inventory suppresses new starts.",
        "short_term_zh": "廣義庫存下降短期可能支持地產投資。",
        "short_term_en": "Falling broad inventory can support property investment short term.",
        "long_term_zh": "長期需看去化與人口需求。",
        "long_term_en": "Long-run analysis needs clearing and demographic demand."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Broad inventory",
          "label_zh": "房地產廣義庫存",
          "label_en": "Broad real estate inventory",
          "definition_zh": "廣義房地產庫存包含未開工與在建等，衡量更全面的供需壓力。",
          "definition_en": "Broad real estate inventory includes land and ongoing projects for a more complete supply-pressure view."
        }
      ]
    },
    {
      "id": "macro-real-estate-inventory-narrow",
      "slug": "real-estate-inventory-narrow",
      "name_zh": "房地產狹義庫存 · Narrow inventory",
      "name_en": "Narrow real estate inventory",
      "abbr": "Narrow inventory",
      "title_zh": "房地產狹義庫存 · Narrow inventory",
      "title_en": "Narrow real estate inventory",
      "subtitle_zh": "月度 · 房地產與資產價格",
      "subtitle_en": "Monthly · real estate and asset prices",
      "category": "macro",
      "macro_group": "property",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "狹義房地產庫存以已竣工未售庫存計，衡量去化週期。",
      "definition_en": "Narrow real estate inventory uses completed unsold stock to measure months of supply.",
      "inputs": [
        {
          "key": "narrow_inventory_months",
          "label_zh": "狹義庫存去化月數",
          "label_en": "Narrow inventory months",
          "unit": "number",
          "placeholder_zh": "例如 18",
          "placeholder_en": "e.g. 18",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "narrow_inventory_months",
        "latex": "narrow\\_inventory\\_months",
        "logic_desc_zh": "直接使用去化月數。",
        "logic_desc_en": "Use months of supply directly.",
        "edge_cases_zh": "需使用同一城市口徑與統計期間。",
        "edge_cases_en": "Use the same city coverage and period."
      },
      "output": {
        "unit": "number",
        "precision": 1,
        "suffix_zh": "個月",
        "suffix_en": "months"
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "房地產庫存",
          "去化"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-real-estate-inventory-broad",
          "macro-commercial-housing-sales-area"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；去化月數越高代表供需壓力越大。",
        "standard_en": "No universal threshold; higher months of supply mean more pressure.",
        "short_term_zh": "庫存下降短期可能支持房價預期。",
        "short_term_en": "Falling inventory can support price expectations short term.",
        "long_term_zh": "長期需看銷售與新開工。",
        "long_term_en": "Long-run analysis needs sales and starts."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Narrow inventory",
          "label_zh": "房地產狹義庫存",
          "label_en": "Narrow real estate inventory",
          "definition_zh": "狹義房地產庫存以已竣工未售庫存計，衡量去化週期。",
          "definition_en": "Narrow real estate inventory uses completed unsold stock to measure months of supply."
        }
      ]
    },
    {
      "id": "macro-real-estate-investment-growth",
      "slug": "real-estate-investment-growth",
      "name_zh": "房地產開發投資增速 · Real estate investment growth",
      "name_en": "Real estate investment growth",
      "abbr": "Property investment",
      "title_zh": "房地產開發投資增速 · Real estate investment growth",
      "title_en": "Real estate investment growth",
      "subtitle_zh": "月度 · 房地產與資產價格",
      "subtitle_en": "Monthly · real estate and asset prices",
      "category": "macro",
      "macro_group": "property",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "房地產開發投資增速衡量投資端對 GDP 的直接拉動。",
      "definition_en": "Real estate investment growth measures the direct investment contribution to GDP.",
      "inputs": [
        {
          "key": "current_investment",
          "label_zh": "本期房地產投資",
          "label_en": "Current real estate investment",
          "unit": "currency",
          "placeholder_zh": "例如 110",
          "placeholder_en": "e.g. 110",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "prior_investment",
          "label_zh": "上期房地產投資",
          "label_en": "Prior real estate investment",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(current_investment / prior_investment - 1) * 100",
        "latex": "(current\\_investment  \\div  prior\\_investment - 1)  \\times  100",
        "logic_desc_zh": "以本期投資除以上期，減一後乘以 100。",
        "logic_desc_en": "Divide current by prior investment, subtract one, and multiply by 100.",
        "edge_cases_zh": "上期投資不可為零；需注意土地購置與建安投資口徑。",
        "edge_cases_en": "Prior investment must not be zero; watch land and construction components."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "房地產投資",
          "GDP"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-fixed-asset-investment",
          "macro-commercial-housing-sales-value"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；需看銷售與新開工。",
        "standard_en": "No universal threshold; compare with sales and new starts.",
        "short_term_zh": "投資加速短期可能支持建築與建材需求。",
        "short_term_en": "Faster investment can support construction and materials demand short term.",
        "long_term_zh": "長期需看銷售與庫存去化。",
        "long_term_en": "Long-run analysis needs sales and inventory clearing."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Property investment",
          "label_zh": "房地產開發投資增速",
          "label_en": "Real estate investment growth",
          "definition_zh": "房地產開發投資增速衡量投資端對 GDP 的直接拉動。",
          "definition_en": "Real estate investment growth measures the direct investment contribution to GDP."
        }
      ]
    },
    {
      "id": "macro-real-interest-rate",
      "slug": "real-interest-rate",
      "name_zh": "實際利率 · Real interest rate",
      "name_en": "Real interest rate",
      "abbr": "Real rate",
      "title_zh": "實際利率 · Real interest rate",
      "title_en": "Real interest rate",
      "subtitle_zh": "每日／月度 · 金融市場與風險偏好",
      "subtitle_en": "Daily / monthly · financial markets and risk appetite",
      "category": "macro",
      "macro_group": "markets",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "實際利率以名義利率減通脹預期，是貨幣政策真實鬆緊與估值貼現的刻度。",
      "definition_en": "The real interest rate subtracts expected inflation from nominal rates and gauges the true stance of policy and valuation discounting.",
      "inputs": [
        {
          "key": "nominal_yield",
          "label_zh": "名義利率",
          "label_en": "Nominal yield",
          "unit": "percent",
          "placeholder_zh": "例如 4",
          "placeholder_en": "e.g. 4",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "expected_inflation",
          "label_zh": "通脹預期",
          "label_en": "Expected inflation",
          "unit": "percent",
          "placeholder_zh": "例如 2",
          "placeholder_en": "e.g. 2",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "nominal_yield - expected_inflation",
        "latex": "nominal\\_yield - expected\\_inflation",
        "logic_desc_zh": "以名義利率減通脹預期。",
        "logic_desc_en": "Subtract expected inflation from the nominal yield.",
        "edge_cases_zh": "需使用同一期限與同一通脹預期口徑。",
        "edge_cases_en": "Use the same maturity and inflation-expectation basis."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "實際利率",
          "估值"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-policy-rate",
          "macro-breakeven-inflation"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；實際利率上升通常壓抑風險資產估值。",
        "standard_en": "No universal threshold; higher real rates usually pressure risk-asset valuations.",
        "short_term_zh": "實際利率快速上升短期可能壓制成長股。",
        "short_term_en": "A rapid rise in real rates can pressure growth stocks short term.",
        "long_term_zh": "長期需看自然利率與增長。",
        "long_term_en": "Long-run analysis needs the neutral rate and growth."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Real rate",
          "label_zh": "實際利率",
          "label_en": "Real interest rate",
          "definition_zh": "實際利率以名義利率減通脹預期，是貨幣政策真實鬆緊與估值貼現的刻度。",
          "definition_en": "The real interest rate subtracts expected inflation from nominal rates and gauges the true stance of policy and valuation discounting."
        }
      ]
    },
    {
      "id": "macro-rental-yield",
      "slug": "rental-yield",
      "name_zh": "租金回報率 · Rental yield",
      "name_en": "Rental yield",
      "abbr": "Rental yield",
      "title_zh": "租金回報率 · Rental yield",
      "title_en": "Rental yield",
      "subtitle_zh": "每日／月度 · 金融市場與風險偏好",
      "subtitle_en": "Daily / monthly · financial markets and risk appetite",
      "category": "macro",
      "macro_group": "markets",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "租金回報率以年租金除以房價，衡量房地產估值的基本面錨。",
      "definition_en": "Rental yield divides annual rent by home price and is a fundamental property-valuation anchor.",
      "inputs": [
        {
          "key": "annual_rent",
          "label_zh": "年租金",
          "label_en": "Annual rent",
          "unit": "currency",
          "placeholder_zh": "例如 30,000",
          "placeholder_en": "e.g. 30,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "home_price",
          "label_zh": "房價",
          "label_en": "Home price",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "annual_rent / home_price * 100",
        "latex": "annual\\_rent  \\div  home\\_price  \\times  100",
        "logic_desc_zh": "以年租金除以房價，再乘以 100。",
        "logic_desc_en": "Divide annual rent by home price and multiply by 100.",
        "edge_cases_zh": "房價不可為零；需使用同一城市與同一時期。",
        "edge_cases_en": "Home price must not be zero; use the same city and period."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "租金回報",
          "房地產估值"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-price-to-income",
          "macro-mortgage-rate"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；需與無風險利率與房價收入比比較。",
        "standard_en": "No universal threshold; compare with the risk-free rate and price-to-income.",
        "short_term_zh": "租金回報上升短期可能吸引投資需求。",
        "short_term_en": "Rising rental yield can attract investment demand short term.",
        "long_term_zh": "長期需看租金增長與利率。",
        "long_term_en": "Long-run analysis needs rent growth and rates."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Rental yield",
          "label_zh": "租金回報率",
          "label_en": "Rental yield",
          "definition_zh": "租金回報率以年租金除以房價，衡量房地產估值的基本面錨。",
          "definition_en": "Rental yield divides annual rent by home price and is a fundamental property-valuation anchor."
        }
      ]
    },
    {
      "id": "macro-retail-sales",
      "slug": "retail-sales",
      "name_zh": "社會消費品零售總額 · Retail sales",
      "name_en": "Retail sales",
      "abbr": "Retail sales",
      "title_zh": "社會消費品零售總額 · Retail sales",
      "title_en": "Retail sales",
      "subtitle_zh": "月度／季度 · 經濟增長與實體活動",
      "subtitle_en": "Monthly / quarterly · growth and real activity",
      "category": "macro",
      "macro_group": "growth",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "社會消費品零售總額衡量居民與社會集團消費品銷售的月度變化，對應家庭消費活動。",
      "definition_en": "Retail sales measure monthly changes in consumer goods sales and correspond to household consumption.",
      "inputs": [
        {
          "key": "current_sales",
          "label_zh": "本期零售額",
          "label_en": "Current retail sales",
          "unit": "currency",
          "placeholder_zh": "例如 105",
          "placeholder_en": "e.g. 105",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "prior_sales",
          "label_zh": "上期零售額",
          "label_en": "Prior retail sales",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(current_sales / prior_sales - 1) * 100",
        "latex": "(current\\_sales  \\div  prior\\_sales - 1)  \\times  100",
        "logic_desc_zh": "以本期零售額除以上期，減一後乘以 100。",
        "logic_desc_en": "Divide current by prior retail sales, subtract one, and multiply by 100.",
        "edge_cases_zh": "上期零售額不可為零；需注意價格因素與口徑調整。",
        "edge_cases_en": "Prior sales must not be zero; watch prices and coverage changes."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "社零",
          "消費"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-gdp",
          "macro-disposable-income"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；需與收入、就業與消費者信心一起看。",
        "standard_en": "No universal threshold; combine with income, employment, and consumer confidence.",
        "short_term_zh": "零售改善短期可能支持消費與服務業盈利。",
        "short_term_en": "Improving retail sales can support consumer and service earnings short term.",
        "long_term_zh": "長期需看收入增長與儲蓄率；消費升級或降級會改變結構。",
        "long_term_en": "Long-run analysis needs income growth and savings; consumption upgrading or downgrading changes mix."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Retail sales",
          "label_zh": "社會消費品零售總額",
          "label_en": "Retail sales",
          "definition_zh": "社會消費品零售總額衡量居民與社會集團消費品銷售的月度變化，對應家庭消費活動。",
          "definition_en": "Retail sales measure monthly changes in consumer goods sales and correspond to household consumption."
        }
      ]
    },
    {
      "id": "macro-social-financing",
      "slug": "social-financing",
      "name_zh": "社會融資規模 · Total social financing",
      "name_en": "Total social financing",
      "abbr": "TSF",
      "title_zh": "社會融資規模 · Total social financing",
      "title_en": "Total social financing",
      "subtitle_zh": "月度／每日 · 貨幣、信貸與流動性",
      "subtitle_en": "Monthly / daily · money, lending, and liquidity",
      "category": "macro",
      "macro_group": "money",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "社會融資規模以貸款、直接融資與其他融資加總，衡量實體經濟從金融體系獲得的資金總量。",
      "definition_en": "Total social financing sums loans, direct financing, and other funding to measure funds received by the real economy.",
      "inputs": [
        {
          "key": "new_rmb_loans",
          "label_zh": "新增人民幣貸款",
          "label_en": "New RMB loans",
          "unit": "currency",
          "placeholder_zh": "例如 500",
          "placeholder_en": "e.g. 500",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "new_fc_loans",
          "label_zh": "新增外幣貸款",
          "label_en": "New foreign-currency loans",
          "unit": "currency",
          "placeholder_zh": "例如 20",
          "placeholder_en": "e.g. 20",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "direct_financing",
          "label_zh": "直接融資",
          "label_en": "Direct financing",
          "unit": "currency",
          "placeholder_zh": "例如 150",
          "placeholder_en": "e.g. 150",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "other_financing",
          "label_zh": "其他融資",
          "label_en": "Other financing",
          "unit": "currency",
          "placeholder_zh": "例如 30",
          "placeholder_en": "e.g. 30",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "new_rmb_loans + new_fc_loans + direct_financing + other_financing",
        "latex": "new\\_rmb\\_loans + new\\_fc\\_loans + direct\\_financing + other\\_financing",
        "logic_desc_zh": "將四類融資相加。",
        "logic_desc_en": "Add the four financing components.",
        "edge_cases_zh": "四項需使用同一期間與同一口徑；需注意地方債置換影響。",
        "edge_cases_en": "All four must use the same period and basis; watch local bond swap effects."
      },
      "output": {
        "unit": "currency",
        "precision": 0,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "社融",
          "融資"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-m2-growth",
          "macro-loan-structure"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；需與 M2 增速、貸款結構與名義 GDP 比較。",
        "standard_en": "No universal threshold; compare with M2 growth, loan structure, and nominal GDP.",
        "short_term_zh": "社融超預期短期可能支持信用與需求預期。",
        "short_term_en": "A social-financing beat can support lending and demand expectations short term.",
        "long_term_zh": "長期需看資金是否進入實體與投資回報。",
        "long_term_en": "Long-run analysis needs funds reaching the real economy and investment returns."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "TSF",
          "label_zh": "社會融資規模",
          "label_en": "Total social financing",
          "definition_zh": "社會融資規模以貸款、直接融資與其他融資加總，衡量實體經濟從金融體系獲得的資金總量。",
          "definition_en": "Total social financing sums loans, direct financing, and other funding to measure funds received by the real economy."
        }
      ]
    },
    {
      "id": "macro-special-bond-progress",
      "slug": "special-bond-progress",
      "name_zh": "專項債發行進度 · Special bond issuance progress",
      "name_en": "Special bond issuance progress",
      "abbr": "Special bond progress",
      "title_zh": "專項債發行進度 · Special bond issuance progress",
      "title_en": "Special bond issuance progress",
      "subtitle_zh": "月度／季度 · 財政政策",
      "subtitle_en": "Monthly / quarterly · fiscal policy",
      "category": "macro",
      "macro_group": "fiscal",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "專項債發行進度以已發行金額除以年度額度，發行節奏影響基建投資的月度節奏。",
      "definition_en": "Special bond issuance progress divides issued bonds by the annual quota and affects the monthly infrastructure impulse.",
      "inputs": [
        {
          "key": "issued_special_bonds",
          "label_zh": "已發行專項債",
          "label_en": "Issued special bonds",
          "unit": "currency",
          "placeholder_zh": "例如 2,000",
          "placeholder_en": "e.g. 2,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "annual_quota",
          "label_zh": "年度額度",
          "label_en": "Annual quota",
          "unit": "currency",
          "placeholder_zh": "例如 3,000",
          "placeholder_en": "e.g. 3,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "issued_special_bonds / annual_quota * 100",
        "latex": "issued\\_special\\_bonds  \\div  annual\\_quota  \\times  100",
        "logic_desc_zh": "以已發行專項債除以年度額度，再乘以 100。",
        "logic_desc_en": "Divide issued special bonds by the annual quota and multiply by 100.",
        "edge_cases_zh": "年度額度不可為零；需區分發行與實際使用。",
        "edge_cases_en": "Annual quota must not be zero; distinguish issuance from actual use."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "專項債",
          "基建"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-fiscal-expenditure-growth",
          "macro-fiscal-expenditure-structure"
        ]
      },
      "interpretation": {
        "standard_zh": "進度快於往年通常代表財政前置，慢於往年可能拖累基建。",
        "standard_en": "Faster progress than usual suggests front-loaded fiscal policy; slower progress can drag infrastructure.",
        "short_term_zh": "發行加速短期可能支持基建投資。",
        "short_term_en": "Faster issuance can support infrastructure investment short term.",
        "long_term_zh": "長期需看資金落地與項目回報。",
        "long_term_en": "Long-run analysis needs disbursement and project returns."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Special bond progress",
          "label_zh": "專項債發行進度",
          "label_en": "Special bond issuance progress",
          "definition_zh": "專項債發行進度以已發行金額除以年度額度，發行節奏影響基建投資的月度節奏。",
          "definition_en": "Special bond issuance progress divides issued bonds by the annual quota and affects the monthly infrastructure impulse."
        }
      ]
    },
    {
      "id": "macro-surveyed-unemployment",
      "slug": "surveyed-unemployment",
      "name_zh": "調查失業率 · Surveyed unemployment rate",
      "name_en": "Surveyed unemployment rate",
      "abbr": "Unemployment",
      "title_zh": "調查失業率 · Surveyed unemployment rate",
      "title_en": "Surveyed unemployment rate",
      "subtitle_zh": "月度／每週 · 就業與勞動市場",
      "subtitle_en": "Monthly / weekly · employment and labour",
      "category": "macro",
      "macro_group": "labor",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "調查失業率以失業人數除以勞動力，是中國就業狀況的月度核心指標。",
      "definition_en": "The surveyed unemployment rate divides unemployed persons by the labour force and is a core monthly China labour indicator.",
      "inputs": [
        {
          "key": "unemployed",
          "label_zh": "失業人數",
          "label_en": "Unemployed persons",
          "unit": "number",
          "placeholder_zh": "例如 5",
          "placeholder_en": "e.g. 5",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "labor_force",
          "label_zh": "勞動力",
          "label_en": "Labour force",
          "unit": "number",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "unemployed / labor_force * 100",
        "latex": "unemployed  \\div  labor\\_force  \\times  100",
        "logic_desc_zh": "以失業人數除以勞動力，再乘以 100。",
        "logic_desc_en": "Divide unemployed persons by the labour force and multiply by 100.",
        "edge_cases_zh": "勞動力不可為零；需使用同一調查口徑。",
        "edge_cases_en": "Labour force must not be zero; use the same survey basis."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "失業率",
          "就業"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-nonfarm-payrolls",
          "macro-labor-force-participation"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；需看年齡、城鎮化與農民工分項。",
        "standard_en": "No universal threshold; age, urbanisation, and migrant-worker segments matter.",
        "short_term_zh": "失業率上升短期可能增加政策寬鬆預期。",
        "short_term_en": "Rising unemployment can raise easing expectations short term.",
        "long_term_zh": "長期需看勞動參與與結構性失業。",
        "long_term_en": "Long-run analysis needs participation and structural unemployment."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Unemployment",
          "label_zh": "調查失業率",
          "label_en": "Surveyed unemployment rate",
          "definition_zh": "調查失業率以失業人數除以勞動力，是中國就業狀況的月度核心指標。",
          "definition_en": "The surveyed unemployment rate divides unemployed persons by the labour force and is a core monthly China labour indicator."
        }
      ]
    },
    {
      "id": "macro-term-spread-10y-2y",
      "slug": "term-spread-10y-2y",
      "name_zh": "10Y-2Y 期限利差 · 10Y-2Y term spread",
      "name_en": "10Y-2Y term spread",
      "abbr": "10Y-2Y",
      "title_zh": "10Y-2Y 期限利差 · 10Y-2Y term spread",
      "title_en": "10Y-2Y term spread",
      "subtitle_zh": "每日／月度 · 金融市場與風險偏好",
      "subtitle_en": "Daily / monthly · financial markets and risk appetite",
      "category": "macro",
      "macro_group": "markets",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "daily",
      "definition_zh": "10Y-2Y 期限利差與 10Y-1Y 互補，不同期限組合對衰退預警含義不同。",
      "definition_en": "The 10Y-2Y term spread complements 10Y-1Y; different combinations carry different recession-warning signals.",
      "inputs": [
        {
          "key": "ten_year_yield",
          "label_zh": "10 年期收益率",
          "label_en": "10-year yield",
          "unit": "percent",
          "placeholder_zh": "例如 4.0",
          "placeholder_en": "e.g. 4.0",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "two_year_yield",
          "label_zh": "2 年期收益率",
          "label_en": "2-year yield",
          "unit": "percent",
          "placeholder_zh": "例如 3.5",
          "placeholder_en": "e.g. 3.5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "ten_year_yield - two_year_yield",
        "latex": "ten\\_year\\_yield - two\\_year\\_yield",
        "logic_desc_zh": "以 10 年期收益率減 2 年期收益率。",
        "logic_desc_en": "Subtract the 2-year yield from the 10-year yield.",
        "edge_cases_zh": "需使用同一國家與同一時點。",
        "edge_cases_en": "Use the same country and date."
      },
      "output": {
        "unit": "number",
        "precision": 2,
        "suffix_zh": "個百分點",
        "suffix_en": "pp"
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "期限利差",
          "曲線"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-treasury-yield",
          "macro-term-spread-10y-3m"
        ]
      },
      "interpretation": {
        "standard_zh": "利差轉負（倒掛）歷史上常被視為衰退警訊；沒有統一門檻。",
        "standard_en": "An inverted spread has historically been a recession warning; no universal threshold.",
        "short_term_zh": "利差快速收窄或倒掛短期可能壓制風險偏好。",
        "short_term_en": "Rapid narrowing or inversion can pressure risk appetite short term.",
        "long_term_zh": "長期需看倒掛持續時間與增長。",
        "long_term_en": "Long-run analysis needs inversion duration and growth."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "10Y-2Y",
          "label_zh": "10Y-2Y 期限利差",
          "label_en": "10Y-2Y term spread",
          "definition_zh": "10Y-2Y 期限利差與 10Y-1Y 互補，不同期限組合對衰退預警含義不同。",
          "definition_en": "The 10Y-2Y term spread complements 10Y-1Y; different combinations carry different recession-warning signals."
        }
      ]
    },
    {
      "id": "macro-term-spread-10y-3m",
      "slug": "term-spread-10y-3m",
      "name_zh": "10Y-3M 期限利差 · 10Y-3M term spread",
      "name_en": "10Y-3M term spread",
      "abbr": "10Y-3M",
      "title_zh": "10Y-3M 期限利差 · 10Y-3M term spread",
      "title_en": "10Y-3M term spread",
      "subtitle_zh": "每日／月度 · 金融市場與風險偏好",
      "subtitle_en": "Daily / monthly · financial markets and risk appetite",
      "category": "macro",
      "macro_group": "markets",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "daily",
      "definition_zh": "10Y-3M 期限利差以長短期收益率差衡量曲線形態，對衰退預警含義不同。",
      "definition_en": "The 10Y-3M term spread measures the curve shape and has a different recession-warning signal.",
      "inputs": [
        {
          "key": "ten_year_yield",
          "label_zh": "10 年期收益率",
          "label_en": "10-year yield",
          "unit": "percent",
          "placeholder_zh": "例如 4.0",
          "placeholder_en": "e.g. 4.0",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "three_month_yield",
          "label_zh": "3 個月收益率",
          "label_en": "3-month yield",
          "unit": "percent",
          "placeholder_zh": "例如 4.5",
          "placeholder_en": "e.g. 4.5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "ten_year_yield - three_month_yield",
        "latex": "ten\\_year\\_yield - three\\_month\\_yield",
        "logic_desc_zh": "以 10 年期收益率減 3 個月收益率。",
        "logic_desc_en": "Subtract the 3-month yield from the 10-year yield.",
        "edge_cases_zh": "需使用同一國家與同一時點。",
        "edge_cases_en": "Use the same country and date."
      },
      "output": {
        "unit": "number",
        "precision": 2,
        "suffix_zh": "個百分點",
        "suffix_en": "pp"
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "期限利差",
          "曲線"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-treasury-yield",
          "macro-term-spread-10y-2y"
        ]
      },
      "interpretation": {
        "standard_zh": "利差轉負或快速收窄常被視為警訊；沒有統一門檻。",
        "standard_en": "A negative or rapidly narrowing spread is often a warning; no universal threshold.",
        "short_term_zh": "短端上升導致利差收窄，短期可能壓制估值。",
        "short_term_en": "A rising front end narrowing the spread can pressure valuations short term.",
        "long_term_zh": "長期需看實際利率與增長。",
        "long_term_en": "Long-run analysis needs real rates and growth."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "10Y-3M",
          "label_zh": "10Y-3M 期限利差",
          "label_en": "10Y-3M term spread",
          "definition_zh": "10Y-3M 期限利差以長短期收益率差衡量曲線形態，對衰退預警含義不同。",
          "definition_en": "The 10Y-3M term spread measures the curve shape and has a different recession-warning signal."
        }
      ]
    },
    {
      "id": "macro-trade-balance",
      "slug": "trade-balance",
      "name_zh": "貿易差額 · Trade balance",
      "name_en": "Trade balance",
      "abbr": "Trade balance",
      "title_zh": "貿易差額 · Trade balance",
      "title_en": "Trade balance",
      "subtitle_zh": "月度 · 對外貿易與國際收支",
      "subtitle_en": "Monthly · trade and international payments",
      "category": "macro",
      "macro_group": "trade",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "貿易差額以出口減進口，是淨出口對 GDP 的直接貢獻，也是外匯流動的基礎。",
      "definition_en": "The trade balance is exports minus imports, the direct net-export contribution to GDP and a base for foreign-exchange flows.",
      "inputs": [
        {
          "key": "exports",
          "label_zh": "出口",
          "label_en": "Exports",
          "unit": "currency",
          "placeholder_zh": "例如 500",
          "placeholder_en": "e.g. 500",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "imports",
          "label_zh": "進口",
          "label_en": "Imports",
          "unit": "currency",
          "placeholder_zh": "例如 450",
          "placeholder_en": "e.g. 450",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "exports - imports",
        "latex": "exports - imports",
        "logic_desc_zh": "以出口減進口。",
        "logic_desc_en": "Subtract imports from exports.",
        "edge_cases_zh": "需使用同一幣種與海關口徑；需注意轉口貿易。",
        "edge_cases_en": "Use the same currency and customs basis; watch re-exports."
      },
      "output": {
        "unit": "currency",
        "precision": 0,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "貿易差額",
          "淨出口"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-export-growth",
          "macro-import-growth"
        ]
      },
      "interpretation": {
        "standard_zh": "順差擴大代表外需較強；逆差擴大代表進口需求或能源價格壓力。",
        "standard_en": "A larger surplus indicates stronger external demand; a larger deficit indicates import demand or energy pressure.",
        "short_term_zh": "順差超預期短期可能支持本幣與出口鏈。",
        "short_term_en": "A trade surplus beat can support the currency and exporters short term.",
        "long_term_zh": "長期需看貿易結構與全球需求。",
        "long_term_en": "Long-run analysis needs export composition and global demand."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Trade balance",
          "label_zh": "貿易差額",
          "label_en": "Trade balance",
          "definition_zh": "貿易差額以出口減進口，是淨出口對 GDP 的直接貢獻，也是外匯流動的基礎。",
          "definition_en": "The trade balance is exports minus imports, the direct net-export contribution to GDP and a base for foreign-exchange flows."
        }
      ]
    },
    {
      "id": "macro-treasury-yield",
      "slug": "treasury-yield",
      "name_zh": "國債收益率 · 10Y-1Y 期限利差",
      "name_en": "10Y-1Y Treasury yield spread",
      "abbr": "10Y-1Y",
      "title_zh": "國債收益率 · 10Y-1Y 期限利差",
      "title_en": "10Y-1Y Treasury yield spread",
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
      "status": "active",
      "interpretation": {
        "standard_zh": "10Y-1Y 利差低於 0% 為倒掛，0%–0.5% 為平坦，0.5%–1.5% 為正常，1.5% 以上為陡峭。",
        "standard_en": "A 10Y-1Y spread below 0% is inverted, 0%–0.5% is flat, 0.5%–1.5% is normal, and above 1.5% is steep.",
        "short_term_zh": "倒掛短期常被視為衰退前兆，但時滯可長達數月；陡峭化可能反映政策寬鬆或增長預期改善。",
        "short_term_en": "An inversion is often read as a recession warning in the near term, though the lead time can be many months; steepening can reflect easier policy or better growth expectations.",
        "long_term_zh": "長期倒掛與經濟衰退的關聯較強；曲線形狀也受期限溢價與央行購債影響。",
        "long_term_en": "A prolonged inversion has a stronger association with recessions; the curve is also shaped by term premia and central-bank bond purchases."
      },
      "key_terms": [
        {
          "term": "期限利差",
          "label_zh": "期限利差",
          "label_en": "Term spread",
          "definition_zh": "長短期利率之間的差距。",
          "definition_en": "The gap between long- and short-term yields."
        }
      ],
      "macro_group": "markets"
    },
    {
      "id": "macro-urban-new-jobs",
      "slug": "urban-new-jobs",
      "name_zh": "城鎮新增就業 · Urban new jobs",
      "name_en": "Urban new jobs",
      "abbr": "Urban jobs",
      "title_zh": "城鎮新增就業 · Urban new jobs",
      "title_en": "Urban new jobs",
      "subtitle_zh": "月度／每週 · 就業與勞動市場",
      "subtitle_en": "Monthly / weekly · employment and labour",
      "category": "macro",
      "macro_group": "labor",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "城鎮新增就業是中國年度政策目標口徑，代表政策就業底線。",
      "definition_en": "Urban new jobs are the Chinese annual policy-target series and represent the policy employment floor.",
      "inputs": [
        {
          "key": "new_jobs",
          "label_zh": "城鎮新增就業",
          "label_en": "Urban new jobs",
          "unit": "number",
          "placeholder_zh": "例如 1,200",
          "placeholder_en": "e.g. 1,200",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "new_jobs",
        "latex": "new\\_jobs",
        "logic_desc_zh": "直接使用年度城鎮新增就業。",
        "logic_desc_en": "Use annual urban new jobs directly.",
        "edge_cases_zh": "單位通常為萬人；需注意年度目標與累計進度。",
        "edge_cases_en": "The unit is usually tens of thousands; watch annual targets and cumulative progress."
      },
      "output": {
        "unit": "number",
        "precision": 0,
        "suffix_zh": "萬人",
        "suffix_en": "10k"
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "城鎮就業",
          "政策目標"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-surveyed-unemployment",
          "macro-gdp"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；需與調查失業率一起看。",
        "standard_en": "No universal threshold; compare with surveyed unemployment.",
        "short_term_zh": "新增就業低於目標短期可能增加政策支持預期。",
        "short_term_en": "New jobs below target can raise policy-support expectations short term.",
        "long_term_zh": "長期需看就業質量與青年失業。",
        "long_term_en": "Long-run analysis needs job quality and youth unemployment."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Urban jobs",
          "label_zh": "城鎮新增就業",
          "label_en": "Urban new jobs",
          "definition_zh": "城鎮新增就業是中國年度政策目標口徑，代表政策就業底線。",
          "definition_en": "Urban new jobs are the Chinese annual policy-target series and represent the policy employment floor."
        }
      ]
    },
    {
      "id": "macro-us-china-10y-spread",
      "slug": "us-china-10y-spread",
      "name_zh": "中美 10 年期利差 · China-US 10-year yield spread",
      "name_en": "China-US 10-year yield spread",
      "abbr": "US-China 10Y",
      "title_zh": "中美 10 年期利差 · China-US 10-year yield spread",
      "title_en": "China-US 10-year yield spread",
      "subtitle_zh": "月度 · 對外貿易與國際收支",
      "subtitle_en": "Monthly · trade and international payments",
      "category": "macro",
      "macro_group": "trade",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "monthly",
      "definition_zh": "中美 10 年期利差以中國收益率減美國收益率，是匯率壓力與跨境資本流動的重要驅動。",
      "definition_en": "The China-US 10-year spread subtracts the US yield from the China yield and is a key driver of currency pressure and cross-border flows.",
      "inputs": [
        {
          "key": "china_10y",
          "label_zh": "中國 10 年期收益率",
          "label_en": "China 10-year yield",
          "unit": "percent",
          "placeholder_zh": "例如 2.5",
          "placeholder_en": "e.g. 2.5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "us_10y",
          "label_zh": "美國 10 年期收益率",
          "label_en": "US 10-year yield",
          "unit": "percent",
          "placeholder_zh": "例如 4.0",
          "placeholder_en": "e.g. 4.0",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "china_10y - us_10y",
        "latex": "china\\_10y - us\\_10y",
        "logic_desc_zh": "以中國 10 年期收益率減美國 10 年期收益率。",
        "logic_desc_en": "Subtract the US 10-year yield from the China 10-year yield.",
        "edge_cases_zh": "需使用同一期限與同一時點；需注意稅收與流動性溢價。",
        "edge_cases_en": "Use the same maturity and time point; tax and liquidity premia matter."
      },
      "output": {
        "unit": "number",
        "precision": 2,
        "suffix_zh": "個百分點",
        "suffix_en": "pp"
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "中美利差",
          "匯率"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-exchange-rate",
          "macro-dxy"
        ]
      },
      "interpretation": {
        "standard_zh": "利差縮窄或轉負通常增加人民幣貶值與資本外流壓力。",
        "standard_en": "A narrower or negative spread usually increases yuan depreciation and outflow pressure.",
        "short_term_zh": "利差快速收窄短期可能壓制人民幣與外資流入。",
        "short_term_en": "A rapid spread narrowing can pressure the yuan and foreign inflows short term.",
        "long_term_zh": "長期需看中美增長差與利率周期。",
        "long_term_en": "Long-run analysis needs growth differentials and rate cycles."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "US-China 10Y",
          "label_zh": "中美 10 年期利差",
          "label_en": "China-US 10-year yield spread",
          "definition_zh": "中美 10 年期利差以中國收益率減美國收益率，是匯率壓力與跨境資本流動的重要驅動。",
          "definition_en": "The China-US 10-year spread subtracts the US yield from the China yield and is a key driver of currency pressure and cross-border flows."
        }
      ]
    },
    {
      "id": "macro-vix",
      "slug": "vix",
      "name_zh": "VIX · 市場隱含波動率",
      "name_en": "VIX",
      "abbr": "VIX",
      "title_zh": "VIX · 市場隱含波動率",
      "title_en": "VIX",
      "subtitle_zh": "每日／月度 · 金融市場與風險偏好",
      "subtitle_en": "Daily / monthly · financial markets and risk appetite",
      "category": "macro",
      "macro_group": "markets",
      "sector_tags": [],
      "indicator_types": [
        "macro"
      ],
      "frequency": "daily",
      "definition_zh": "VIX 衡量美股市場隱含波動率，是風險偏好的高頻情緒指標。",
      "definition_en": "VIX measures implied volatility in US equities and is a high-frequency risk-appetite gauge.",
      "inputs": [
        {
          "key": "vix",
          "label_zh": "VIX 指數",
          "label_en": "VIX index",
          "unit": "number",
          "placeholder_zh": "例如 18",
          "placeholder_en": "e.g. 18",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "vix",
        "latex": "vix",
        "logic_desc_zh": "直接使用 VIX 指數。",
        "logic_desc_en": "Use the VIX index directly.",
        "edge_cases_zh": "需注意隱含波動率不等於實際波動。",
        "edge_cases_en": "Implied volatility is not realised volatility."
      },
      "output": {
        "unit": "number",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "官方統計口徑"
        ],
        "adjustment_zh": "宏觀指標需使用同一機構、同一基期與同一季節調整口徑；不同國家或期間的修訂值可能改變比較結果。",
        "adjustment_en": "Use the same institution, base period, and seasonal adjustment for macro series; revisions across countries or periods can change comparisons."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "VIX",
          "風險偏好"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "macro-china-vix",
          "macro-bond-spread"
        ]
      },
      "interpretation": {
        "standard_zh": "一般以 20 以下為平靜、20–30 為警戒、30 以上為高波動；沒有絕對門檻。",
        "standard_en": "Below 20 is often calm, 20–30 alert, and above 30 high volatility; no absolute threshold.",
        "short_term_zh": "VIX 跳升短期通常對應風險資產回調。",
        "short_term_en": "A VIX spike usually accompanies risk-asset pullbacks short term.",
        "long_term_zh": "長期需看波動率均值回歸與危機持續性。",
        "long_term_en": "Long-run analysis needs volatility mean reversion and crisis persistence."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "VIX",
          "label_zh": "VIX",
          "label_en": "VIX",
          "definition_zh": "VIX 衡量美股市場隱含波動率，是風險偏好的高頻情緒指標。",
          "definition_en": "VIX measures implied volatility in US equities and is a high-frequency risk-appetite gauge."
        }
      ]
    },
    {
      "id": "general-accruals-ratio",
      "slug": "accruals-ratio",
      "name_zh": "應計利潤比率 · Accruals ratio",
      "name_en": "Accruals ratio",
      "abbr": "Accruals ratio",
      "title_zh": "應計利潤比率 · Accruals ratio",
      "title_en": "Accruals ratio",
      "subtitle_zh": "季度 · 盈餘質量",
      "subtitle_en": "Quarterly · earnings quality",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "cashflow"
      ],
      "frequency": "quarterly",
      "definition_zh": "應計利潤比率以淨利潤減經營現金流，再除以總資產，衡量應計項目佔比。",
      "definition_en": "The accruals ratio subtracts operating cash flow from net income and divides by total assets to measure accruals.",
      "inputs": [
        {
          "key": "net_income",
          "label_zh": "淨利潤",
          "label_en": "Net income",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "operating_cash_flow",
          "label_zh": "經營現金流",
          "label_en": "Operating cash flow",
          "unit": "currency",
          "placeholder_zh": "例如 80",
          "placeholder_en": "e.g. 80",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "total_assets",
          "label_zh": "總資產",
          "label_en": "Total assets",
          "unit": "currency",
          "placeholder_zh": "例如 1,000",
          "placeholder_en": "e.g. 1,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(net_income - operating_cash_flow) / total_assets * 100",
        "latex": "(net\\_income - operating\\_cash\\_flow)  \\div  total\\_assets  \\times  100",
        "logic_desc_zh": "以淨利潤減經營現金流，除以總資產，再乘以 100。",
        "logic_desc_en": "Subtract operating cash flow from net income, divide by total assets, and multiply by 100.",
        "edge_cases_zh": "總資產不可為零；需使用同一期間。",
        "edge_cases_en": "Total assets must not be zero; use the same period."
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
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "應計比率",
          "盈餘質量"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-ocf-to-net-income",
          "general-beneish-m-score"
        ]
      },
      "interpretation": {
        "standard_zh": "比率越高代表盈利越依賴應計項目；低或負值通常代表現金支撐較強。",
        "standard_en": "A higher ratio means earnings rely more on accruals; low or negative values usually mean stronger cash support.",
        "short_term_zh": "應計比率上升短期可能預警盈餘質量下降；下降則改善。",
        "short_term_en": "Rising accruals can quickly warn of lower earnings quality; a decline improves it.",
        "long_term_zh": "長期需看應計項目可持續性；高應計與低現金流組合是價值陷阱信號。",
        "long_term_en": "Long-run analysis needs accrual sustainability; high accruals with low cash flow are a value-trap signal."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Accruals ratio",
          "label_zh": "應計利潤比率",
          "label_en": "Accruals ratio",
          "definition_zh": "應計利潤比率以淨利潤減經營現金流，再除以總資產，衡量應計項目佔比。",
          "definition_en": "The accruals ratio subtracts operating cash flow from net income and divides by total assets to measure accruals."
        }
      ]
    },
    {
      "id": "general-adjusted-eps",
      "slug": "adjusted-eps",
      "name_zh": "扣非每股收益 · Adjusted EPS",
      "name_en": "Adjusted EPS",
      "abbr": "Adjusted EPS",
      "title_zh": "扣非每股收益 · Adjusted EPS",
      "title_en": "Adjusted EPS",
      "subtitle_zh": "季度 · 剔除一次性損益",
      "subtitle_en": "Quarterly · excluding one-off items",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "per_share"
      ],
      "frequency": "quarterly",
      "definition_zh": "扣非每股收益以扣除非經常性損益後的淨利潤除以股數，檢驗核心盈利。",
      "definition_en": "Adjusted EPS divides net income excluding non-recurring items by shares to test core earnings.",
      "inputs": [
        {
          "key": "adjusted_net_income",
          "label_zh": "扣非淨利潤",
          "label_en": "Adjusted net income",
          "unit": "currency",
          "placeholder_zh": "例如 90,000,000",
          "placeholder_en": "e.g. 90,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "weighted_average_shares",
          "label_zh": "加權平均股數",
          "label_en": "Weighted average shares",
          "unit": "number",
          "placeholder_zh": "例如 100,000,000",
          "placeholder_en": "e.g. 100,000,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "adjusted_net_income / weighted_average_shares",
        "latex": "adjusted\\_net\\_income  \\div  weighted\\_average\\_shares",
        "logic_desc_zh": "以扣非淨利潤除以加權平均股數。",
        "logic_desc_en": "Divide adjusted net income by weighted average shares.",
        "edge_cases_zh": "加權股數不可為零；扣非口徑需一致。",
        "edge_cases_en": "Weighted shares must not be zero; the adjustment basis must be consistent."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "扣非EPS",
          "核心盈利"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-basic-eps",
          "general-diluted-eps"
        ]
      },
      "interpretation": {
        "standard_zh": "扣非 EPS 持續低於基本 EPS，代表一次性收益佔比高，盈利質量需打折。",
        "standard_en": "Adjusted EPS persistently below basic EPS means one-off gains are significant and earnings quality deserves a discount.",
        "short_term_zh": "核心 EPS 改善短期可能支持盈利質量；下降則相反。",
        "short_term_en": "Improving core EPS can support earnings quality; a decline works in reverse.",
        "long_term_zh": "長期需看扣非與基本差距；差距擴大代表依賴非經常性項目。",
        "long_term_en": "Long-run analysis needs the gap between adjusted and basic EPS; a widening gap means reliance on non-recurring items."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Adjusted EPS",
          "label_zh": "扣非每股收益",
          "label_en": "Adjusted earnings per share",
          "definition_zh": "扣非每股收益以扣除非經常性損益後的淨利潤除以股數，檢驗核心盈利。",
          "definition_en": "Adjusted EPS divides net income excluding non-recurring items by shares to test core earnings."
        }
      ]
    },
    {
      "id": "general-altman-z-score",
      "slug": "altman-z-score",
      "name_zh": "Altman Z-Score · 財務困境風險",
      "name_en": "Altman Z-Score · Financial distress risk",
      "abbr": "Z-Score",
      "title_zh": "Altman Z-Score · 財務困境風險",
      "title_en": "Altman Z-Score · Financial distress risk",
      "subtitle_zh": "季度 · 五項財務比率",
      "subtitle_en": "Quarterly · five financial ratios",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "risk"
      ],
      "frequency": "quarterly",
      "definition_zh": "Altman Z-Score 以營運資金、留存收益、EBIT、市值與銷售相對資產負債的組合，估算上市製造業企業的財務困境風險。",
      "definition_en": "The Altman Z-Score combines working capital, retained earnings, EBIT, market value, and sales relative to assets and liabilities to estimate financial distress risk for listed manufacturers.",
      "inputs": [
        {
          "key": "working_capital",
          "label_zh": "營運資金",
          "label_en": "Working capital",
          "unit": "currency",
          "placeholder_zh": "例如 100,000,000",
          "placeholder_en": "e.g. 100,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "retained_earnings",
          "label_zh": "留存收益",
          "label_en": "Retained earnings",
          "unit": "currency",
          "placeholder_zh": "例如 200,000,000",
          "placeholder_en": "e.g. 200,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "ebit",
          "label_zh": "息稅前利潤",
          "label_en": "EBIT",
          "unit": "currency",
          "placeholder_zh": "例如 80,000,000",
          "placeholder_en": "e.g. 80,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "total_assets",
          "label_zh": "總資產",
          "label_en": "Total assets",
          "unit": "currency",
          "placeholder_zh": "例如 800,000,000",
          "placeholder_en": "e.g. 800,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "market_cap",
          "label_zh": "股權市值",
          "label_en": "Market value of equity",
          "unit": "currency",
          "placeholder_zh": "例如 600,000,000",
          "placeholder_en": "e.g. 600,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "total_liabilities",
          "label_zh": "總負債",
          "label_en": "Total liabilities",
          "unit": "currency",
          "placeholder_zh": "例如 300,000,000",
          "placeholder_en": "e.g. 300,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "sales",
          "label_zh": "營業收入",
          "label_en": "Sales",
          "unit": "currency",
          "placeholder_zh": "例如 700,000,000",
          "placeholder_en": "e.g. 700,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "1.2 * working_capital / total_assets + 1.4 * retained_earnings / total_assets + 3.3 * ebit / total_assets + 0.6 * market_cap / total_liabilities + 1.0 * sales / total_assets",
        "latex": "1.2  \\times  working\\_capital  \\div  total\\_assets + 1.4  \\times  retained\\_earnings  \\div  total\\_assets + 3.3  \\times  ebit  \\div  total\\_assets + 0.6  \\times  market\\_cap  \\div  total\\_liabilities + 1.0  \\times  sales  \\div  total\\_assets",
        "logic_desc_zh": "先分別計算五個比率，再以 1.2、1.4、3.3、0.6 與 1.0 的權重加總。",
        "logic_desc_en": "Calculate the five ratios, then weight them by 1.2, 1.4, 3.3, 0.6, and 1.0.",
        "edge_cases_zh": "總資產與總負債不可為零；金融企業與非製造業的模型適用性不同，另有私營企業與新興市場版本。",
        "edge_cases_en": "Total assets and total liabilities must not be zero; the model fits financial firms and non-manufacturers differently, and private or emerging-market variants exist."
      },
      "output": {
        "unit": "number",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用與資產負債分類可能不同；比較不同公司前需統一會計口徑。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "季度",
          "財務風險",
          "困境"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-debt-to-asset",
          "general-interest-coverage",
          "general-piotroski-f-score"
        ]
      },
      "interpretation": {
        "standard_zh": "一般以高於 2.99 為安全區、1.81–2.99 為灰色區、低於 1.81 為困境區；這是原始的上市製造業版本。",
        "standard_en": "A common reading is above 2.99 safe, 1.81–2.99 grey, and below 1.81 distress; this is the original listed-manufacturer version.",
        "short_term_zh": "Z 值下降短期可能提高融資與股價風險；上升則改善。",
        "short_term_en": "A falling Z-Score can quickly raise financing and equity risk; a rising one improves the picture.",
        "long_term_zh": "長期需配合現金流、債務到期與行業周期；模型不是違約預測的定論。",
        "long_term_en": "Long-run analysis should include cash flow, debt maturities, and the industry cycle; the model is not a definitive default forecast."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Z-Score",
          "label_zh": "Altman Z-Score",
          "label_en": "Altman Z-Score",
          "definition_zh": "五比率財務困境分數，越高越安全。",
          "definition_en": "A five-ratio financial-distress score; higher is safer."
        }
      ]
    },
    {
      "id": "general-asset-turnover",
      "slug": "asset-turnover",
      "name_zh": "總資產周轉率 · Asset turnover",
      "name_en": "Asset turnover",
      "abbr": "Asset turnover",
      "title_zh": "總資產周轉率 · Asset turnover",
      "title_en": "Asset turnover",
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
      "status": "active",
      "interpretation": {
        "standard_zh": "一般以 0.5 倍以下偏低、0.5–1 倍中等、1 倍以上較高；行業差異很大。",
        "standard_en": "A rough guide is below 0.5× low, 0.5×–1× moderate, and above 1× high; industry differences are large.",
        "short_term_zh": "資產周轉上升短期反映收入相對資產加快；下降可能反映資產擴張快於收入。",
        "short_term_en": "Rising asset turnover can quickly show revenue growing faster than assets; a decline may mean assets are expanding faster than revenue.",
        "long_term_zh": "長期高周轉需要持續的需求與營運效率；資本密集型企業的比率通常較低。",
        "long_term_en": "Long-run high turnover needs demand and operating efficiency; capital-intensive businesses usually run lower ratios."
      },
      "industry_thresholds": [
        {
          "industry_zh": "銀行業",
          "industry_en": "Banking",
          "range_zh": "不適用",
          "range_en": "Not meaningful",
          "note_zh": "資產主要為金融資產，與一般企業不可比。",
          "note_en": "Assets are mainly financial and are not comparable with ordinary companies."
        },
        {
          "industry_zh": "能源與公用事業",
          "industry_en": "Energy & utilities",
          "range_zh": "0.3–0.6×",
          "range_en": "0.3–0.6×",
          "note_zh": "資本密集，資產基數大。",
          "note_en": "Capital-intensive with a large asset base."
        },
        {
          "industry_zh": "房地產",
          "industry_en": "Real estate",
          "range_zh": "0.2–0.5×",
          "range_en": "0.2–0.5×",
          "note_zh": "項目周期長，結轉較慢。",
          "note_en": "Long project cycles slow revenue recognition."
        },
        {
          "industry_zh": "製造業",
          "industry_en": "Manufacturing",
          "range_zh": "0.8–1.5×",
          "range_en": "0.8–1.5×",
          "note_zh": "產能利用率與自動化會影響。",
          "note_en": "Utilisation and automation matter."
        },
        {
          "industry_zh": "消費零售",
          "industry_en": "Consumer & retail",
          "range_zh": "1.5–3.0×",
          "range_en": "1.5–3.0×",
          "note_zh": "周轉快，但存貨與門店效率會影響。",
          "note_en": "High turnover, though inventory and store efficiency matter."
        },
        {
          "industry_zh": "科技與 SaaS",
          "industry_en": "Technology & SaaS",
          "range_zh": "0.5–1.0×",
          "range_en": "0.5–1.0×",
          "note_zh": "輕資產，遞延收入會影響。",
          "note_en": "Asset-light; deferred revenue matters."
        }
      ]
    },
    {
      "id": "general-asset-turnover-change",
      "slug": "asset-turnover-change",
      "name_zh": "資產周轉率變動 · ATO change",
      "name_en": "ATO change · Asset turnover change",
      "abbr": "ATO change",
      "title_zh": "資產周轉率變動 · ATO change",
      "title_en": "ATO change · Asset turnover change",
      "subtitle_zh": "季度 · 周轉率邊際改善",
      "subtitle_en": "Quarterly · marginal change in turnover",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "operation"
      ],
      "frequency": "quarterly",
      "definition_zh": "ATO 變動以本期資產周轉率減上期值，觀察周轉效率的邊際改善或惡化。",
      "definition_en": "ATO change subtracts prior asset turnover from the current value to observe marginal improvement or deterioration.",
      "inputs": [
        {
          "key": "asset_turnover_current",
          "label_zh": "本期資產周轉率",
          "label_en": "Current asset turnover",
          "unit": "times",
          "placeholder_zh": "例如 0.85",
          "placeholder_en": "e.g. 0.85",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "asset_turnover_prior",
          "label_zh": "上期資產周轉率",
          "label_en": "Prior asset turnover",
          "unit": "times",
          "placeholder_zh": "例如 0.80",
          "placeholder_en": "e.g. 0.80",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "asset_turnover_current - asset_turnover_prior",
        "latex": "asset\\_turnover\\_current - asset\\_turnover\\_prior",
        "logic_desc_zh": "以本期資產周轉率減上期值。",
        "logic_desc_en": "Subtract prior asset turnover from the current value.",
        "edge_cases_zh": "兩期口徑需一致；正值代表改善。",
        "edge_cases_en": "Both periods must use the same basis; positive means improvement."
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
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "ATO",
          "周轉率變動"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-asset-turnover",
          "general-growth-acceleration"
        ]
      },
      "interpretation": {
        "standard_zh": "正值代表周轉加速，負值代表減慢；需與營收與資產變化一起看。",
        "standard_en": "Positive means accelerating turnover and negative slowing; read with revenue and asset changes.",
        "short_term_zh": "改善短期可能領先盈利改善；惡化則相反。",
        "short_term_en": "Improvement can lead earnings improvement; deterioration works the opposite way.",
        "long_term_zh": "長期需看持續性；單季變動可能受季節性影響。",
        "long_term_en": "Long-run analysis needs persistence; single-quarter changes can be seasonal."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "ATO change",
          "label_zh": "資產周轉率變動",
          "label_en": "Asset turnover change",
          "definition_zh": "ATO 變動以本期資產周轉率減上期值，觀察周轉效率的邊際改善或惡化。",
          "definition_en": "ATO change subtracts prior asset turnover from the current value to observe marginal improvement or deterioration."
        }
      ]
    },
    {
      "id": "general-basic-eps",
      "slug": "basic-eps",
      "name_zh": "基本每股收益 · Basic EPS",
      "name_en": "Basic EPS",
      "abbr": "Basic EPS",
      "title_zh": "基本每股收益 · Basic EPS",
      "title_en": "Basic EPS",
      "subtitle_zh": "季度 · 歸母淨利潤／加權股數",
      "subtitle_en": "Quarterly · net income / weighted shares",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "per_share"
      ],
      "frequency": "quarterly",
      "definition_zh": "基本每股收益以歸母淨利潤除以加權平均普通股數。",
      "definition_en": "Basic EPS divides net income attributable to owners by weighted average ordinary shares.",
      "inputs": [
        {
          "key": "net_income_attributable",
          "label_zh": "歸母淨利潤",
          "label_en": "Net income attributable to owners",
          "unit": "currency",
          "placeholder_zh": "例如 100,000,000",
          "placeholder_en": "e.g. 100,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "weighted_average_shares",
          "label_zh": "加權平均普通股數",
          "label_en": "Weighted average ordinary shares",
          "unit": "number",
          "placeholder_zh": "例如 100,000,000",
          "placeholder_en": "e.g. 100,000,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "net_income_attributable / weighted_average_shares",
        "latex": "net\\_income\\_attributable  \\div  weighted\\_average\\_shares",
        "logic_desc_zh": "以歸母淨利潤除以加權平均普通股數。",
        "logic_desc_en": "Divide attributable net income by weighted average ordinary shares.",
        "edge_cases_zh": "加權股數不可為零；需使用同一期間。",
        "edge_cases_en": "Weighted shares must not be zero; use the same period."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "EPS",
          "每股"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "valuation-pe",
          "general-diluted-eps"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一高低標準；需與股價、增長與股本變化一起看。",
        "standard_en": "No universal threshold; read with share price, growth, and share count.",
        "short_term_zh": "EPS 超預期短期可能支持股價；低於預期則相反。",
        "short_term_en": "An EPS beat can support the share price; a miss works in reverse.",
        "long_term_zh": "長期需看每股盈利增長是否被股本稀釋。",
        "long_term_en": "Long-run analysis needs EPS growth and share dilution."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Basic EPS",
          "label_zh": "基本每股收益",
          "label_en": "Basic earnings per share",
          "definition_zh": "基本每股收益以歸母淨利潤除以加權平均普通股數。",
          "definition_en": "Basic EPS divides net income attributable to owners by weighted average ordinary shares."
        }
      ]
    },
    {
      "id": "general-beneish-m-score",
      "slug": "beneish-m-score",
      "name_zh": "Beneish M-Score · 盈利操縱風險",
      "name_en": "Beneish M-Score · Earnings manipulation risk",
      "abbr": "M-Score",
      "title_zh": "Beneish M-Score · 盈利操縱風險",
      "title_en": "Beneish M-Score · Earnings manipulation risk",
      "subtitle_zh": "季度 · 八項財務指數",
      "subtitle_en": "Quarterly · eight financial indices",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "quality"
      ],
      "frequency": "quarterly",
      "definition_zh": "Beneish M-Score 以八個財務指數估算企業盈利被操縱的可能性，常用於欺詐風險篩查。",
      "definition_en": "The Beneish M-Score uses eight financial indices to estimate the likelihood of earnings manipulation and is commonly used as a fraud-risk screen.",
      "inputs": [
        {
          "key": "dsri",
          "label_zh": "應收帳款天數指數（DSRI）",
          "label_en": "Days sales receivables index (DSRI)",
          "unit": "number",
          "placeholder_zh": "例如 1.1",
          "placeholder_en": "e.g. 1.1",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "gmi",
          "label_zh": "毛利率指數（GMI）",
          "label_en": "Gross margin index (GMI)",
          "unit": "number",
          "placeholder_zh": "例如 1.05",
          "placeholder_en": "e.g. 1.05",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "aqi",
          "label_zh": "資產質量指數（AQI）",
          "label_en": "Asset quality index (AQI)",
          "unit": "number",
          "placeholder_zh": "例如 1.0",
          "placeholder_en": "e.g. 1.0",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "sgi",
          "label_zh": "銷售增長指數（SGI）",
          "label_en": "Sales growth index (SGI)",
          "unit": "number",
          "placeholder_zh": "例如 1.2",
          "placeholder_en": "e.g. 1.2",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "depi",
          "label_zh": "折舊指數（DEPI）",
          "label_en": "Depreciation index (DEPI)",
          "unit": "number",
          "placeholder_zh": "例如 1.0",
          "placeholder_en": "e.g. 1.0",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "sgai",
          "label_zh": "銷售及行政費用指數（SGAI）",
          "label_en": "SG&A expense index (SGAI)",
          "unit": "number",
          "placeholder_zh": "例如 1.0",
          "placeholder_en": "e.g. 1.0",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "tata",
          "label_zh": "總應計項目佔總資產比率（TATA）",
          "label_en": "Total accruals to total assets (TATA)",
          "unit": "number",
          "placeholder_zh": "例如 0.02",
          "placeholder_en": "e.g. 0.02",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "lvgi",
          "label_zh": "槓桿指數（LVGI）",
          "label_en": "Leverage index (LVGI)",
          "unit": "number",
          "placeholder_zh": "例如 1.0",
          "placeholder_en": "e.g. 1.0",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "-4.84 + 0.92 * dsri + 0.528 * gmi + 0.404 * aqi + 0.892 * sgi + 0.115 * depi - 0.172 * sgai + 4.679 * tata - 0.327 * lvgi",
        "latex": "-4.84 + 0.92  \\times  dsri + 0.528  \\times  gmi + 0.404  \\times  aqi + 0.892  \\times  sgi + 0.115  \\times  depi - 0.172  \\times  sgai + 4.679  \\times  tata - 0.327  \\times  lvgi",
        "logic_desc_zh": "將八個指數代入原始模型係數；M 值越高，操縱風險越高。",
        "logic_desc_en": "Plug the eight indices into the original model coefficients; a higher M-Score indicates higher manipulation risk.",
        "edge_cases_zh": "指數需使用相同公司、相同會計期間與相近口徑；模型不是操縱的證明，且不適用於所有行業。",
        "edge_cases_en": "All indices need the same company, period, and comparable basis; the model is not proof of manipulation and does not fit every industry."
      },
      "output": {
        "unit": "number",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用與資產負債分類可能不同；比較不同公司前需統一會計口徑。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "季度",
          "盈利質量",
          "操縱風險"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-operating-cashflow",
          "general-net-profit-growth",
          "general-piotroski-f-score"
        ]
      },
      "interpretation": {
        "standard_zh": "一般以 -1.78 為參考門檻：高於 -1.78 表示操縱風險較高，低於 -2.22 表示風險較低，中間為灰色區。",
        "standard_en": "A common threshold is -1.78: above -1.78 suggests higher manipulation risk, below -2.22 lower risk, and the middle is a grey zone.",
        "short_term_zh": "M 值快速上升短期可能引發會計質量疑慮；下降則改善。",
        "short_term_en": "A rapid rise in M-Score can quickly raise accounting-quality concerns; a decline improves the picture.",
        "long_term_zh": "長期需配合現金流、應計項目與審計意見；模型不能單獨判定造假。",
        "long_term_en": "Long-run analysis should combine cash flow, accruals, and audit opinions; the model alone cannot establish fraud."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "M-Score",
          "label_zh": "Beneish M-Score",
          "label_en": "Beneish M-Score",
          "definition_zh": "八變數盈利操縱風險分數，越高越需留意。",
          "definition_en": "An eight-variable earnings-manipulation risk score; higher needs more attention."
        }
      ]
    },
    {
      "id": "general-book-value-per-share",
      "slug": "book-value-per-share",
      "name_zh": "每股淨資產 · BPS",
      "name_en": "BPS · Book value per share",
      "abbr": "BPS",
      "title_zh": "每股淨資產 · BPS",
      "title_en": "BPS · Book value per share",
      "subtitle_zh": "季度 · 每股帳面價值",
      "subtitle_en": "Quarterly · book value per share",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "per_share"
      ],
      "frequency": "quarterly",
      "definition_zh": "每股淨資產以歸母股東權益除以總股數，是市淨率的分母。",
      "definition_en": "Book value per share divides equity attributable to owners by total shares and is the denominator of P/B.",
      "inputs": [
        {
          "key": "equity_attributable",
          "label_zh": "歸母股東權益",
          "label_en": "Equity attributable to owners",
          "unit": "currency",
          "placeholder_zh": "例如 500,000,000",
          "placeholder_en": "e.g. 500,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "total_shares",
          "label_zh": "總股數",
          "label_en": "Total shares",
          "unit": "number",
          "placeholder_zh": "例如 100,000,000",
          "placeholder_en": "e.g. 100,000,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "equity_attributable / total_shares",
        "latex": "equity\\_attributable  \\div  total\\_shares",
        "logic_desc_zh": "以歸母股東權益除以總股數。",
        "logic_desc_en": "Divide attributable equity by total shares.",
        "edge_cases_zh": "總股數不可為零；需使用同一時點。",
        "edge_cases_en": "Total shares must not be zero; use the same date."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "BPS",
          "每股淨資產"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "valuation-pb",
          "valuation-graham-value"
        ]
      },
      "interpretation": {
        "standard_zh": "BPS 越高代表帳面價值越厚；需與 ROE 與資產質量一起看。",
        "standard_en": "A higher BPS means thicker book value; combine with ROE and asset quality.",
        "short_term_zh": "BPS 上升短期可能支持 PB 估值；下降則相反。",
        "short_term_en": "Rising BPS can support P/B valuation; a decline works in reverse.",
        "long_term_zh": "長期需看留存收益與股本變化；高 BPS 不代表高回報。",
        "long_term_en": "Long-run analysis needs retained earnings and share count; high BPS does not imply high returns."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "BPS",
          "label_zh": "每股淨資產",
          "label_en": "Book value per share",
          "definition_zh": "每股淨資產以歸母股東權益除以總股數，是市淨率的分母。",
          "definition_en": "Book value per share divides equity attributable to owners by total shares and is the denominator of P/B."
        }
      ]
    },
    {
      "id": "general-capex-to-depreciation",
      "slug": "capex-to-depreciation",
      "name_zh": "資本支出／折舊攤銷 · Capex/D&A",
      "name_en": "Capex / D&A",
      "abbr": "Capex/D&A",
      "title_zh": "資本支出／折舊攤銷 · Capex/D&A",
      "title_en": "Capex / D&A",
      "subtitle_zh": "季度 · 擴張與維持性資本開支",
      "subtitle_en": "Quarterly · expansion vs maintenance spending",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "cashflow"
      ],
      "frequency": "quarterly",
      "definition_zh": "Capex/D&A 以資本支出除以折舊攤銷；低於 1 偏向維持，高於 1 偏向擴張。",
      "definition_en": "Capex/D&A divides capital expenditure by depreciation and amortisation; below 1 leans maintenance and above 1 expansion.",
      "inputs": [
        {
          "key": "capital_expenditure",
          "label_zh": "資本支出",
          "label_en": "Capital expenditure",
          "unit": "currency",
          "placeholder_zh": "例如 80",
          "placeholder_en": "e.g. 80",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "depreciation_amortization",
          "label_zh": "折舊與攤銷",
          "label_en": "Depreciation and amortisation",
          "unit": "currency",
          "placeholder_zh": "例如 50",
          "placeholder_en": "e.g. 50",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "capital_expenditure / depreciation_amortization",
        "latex": "capital\\_expenditure  \\div  depreciation\\_amortization",
        "logic_desc_zh": "以資本支出除以折舊攤銷。",
        "logic_desc_en": "Divide capital expenditure by depreciation and amortisation.",
        "edge_cases_zh": "折舊攤銷不可為零；需區分擴張與維持性支出。",
        "edge_cases_en": "Depreciation and amortisation must not be zero; separate expansion and maintenance spending."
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
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "Capex/D&A",
          "資本開支"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-free-cashflow",
          "general-fixed-assets-turnover"
        ]
      },
      "interpretation": {
        "standard_zh": "低於 1 代表僅維持產能，高於 1 代表擴張；沒有統一好壞。",
        "standard_en": "Below 1 suggests maintenance and above 1 expansion; neither is universally good.",
        "short_term_zh": "比率上升短期可能壓低 FCF；下降可能代表投資收縮。",
        "short_term_en": "A rising ratio can lower FCF short term; a decline can indicate investment contraction.",
        "long_term_zh": "長期需看增長回報與產能；高 Capex 不一定創造價值。",
        "long_term_en": "Long-run analysis needs growth returns and capacity; high capex need not create value."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Capex/D&A",
          "label_zh": "資本支出／折舊攤銷",
          "label_en": "Capital expenditure to depreciation and amortisation",
          "definition_zh": "Capex/D&A 以資本支出除以折舊攤銷；低於 1 偏向維持，高於 1 偏向擴張。",
          "definition_en": "Capex/D&A divides capital expenditure by depreciation and amortisation; below 1 leans maintenance and above 1 expansion."
        }
      ]
    },
    {
      "id": "general-cash-flow-current-liabilities",
      "slug": "cash-flow-current-liabilities",
      "name_zh": "現金流動負債比率 · CCR",
      "name_en": "CCR · Cash flow to current liabilities",
      "abbr": "CCR",
      "title_zh": "現金流動負債比率 · CCR",
      "title_en": "CCR · Cash flow to current liabilities",
      "subtitle_zh": "季度 · 現金流覆蓋短期債務",
      "subtitle_en": "Quarterly · cash flow coverage of current liabilities",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "solvency"
      ],
      "frequency": "quarterly",
      "definition_zh": "CCR 以經營淨現金流除以流動負債，衡量以現金流而非流動資產償付短期負債的能力。",
      "definition_en": "CCR divides operating cash flow by current liabilities to measure short-term debt service with cash flow rather than current assets.",
      "inputs": [
        {
          "key": "operating_cash_flow",
          "label_zh": "經營現金流",
          "label_en": "Operating cash flow",
          "unit": "currency",
          "placeholder_zh": "例如 60",
          "placeholder_en": "e.g. 60",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "current_liabilities",
          "label_zh": "流動負債",
          "label_en": "Current liabilities",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "operating_cash_flow / current_liabilities",
        "latex": "operating\\_cash\\_flow  \\div  current\\_liabilities",
        "logic_desc_zh": "以經營現金流除以流動負債。",
        "logic_desc_en": "Divide operating cash flow by current liabilities.",
        "edge_cases_zh": "流動負債不可為零；經營現金流可為負。",
        "edge_cases_en": "Current liabilities must not be zero; operating cash flow can be negative."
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
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "ring",
        "tags": [
          "CCR",
          "現金流",
          "流動負債"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-operating-cashflow",
          "general-quick-ratio"
        ]
      },
      "interpretation": {
        "standard_zh": "大於 1 代表一年經營現金流可覆蓋流動負債；0.5–1 為中等；低於 0.5 需留意。",
        "standard_en": "Above 1 means operating cash flow covers current liabilities in a year; 0.5–1 is moderate; below 0.5 needs attention.",
        "short_term_zh": "CCR 上升短期代表償債現金流改善；下降則壓力增加。",
        "short_term_en": "A rising CCR means improving cash-flow debt service; a decline increases pressure.",
        "long_term_zh": "長期需看現金流穩定與季節性；高比率也可能代表負債管理保守。",
        "long_term_en": "Long-run analysis needs cash-flow stability and seasonality; a high ratio can also mean conservative debt management."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "CCR",
          "label_zh": "現金流動負債比率",
          "label_en": "Cash flow to current liabilities",
          "definition_zh": "CCR 以經營淨現金流除以流動負債，衡量以現金流而非流動資產償付短期負債的能力。",
          "definition_en": "CCR divides operating cash flow by current liabilities to measure short-term debt service with cash flow rather than current assets."
        }
      ]
    },
    {
      "id": "general-cash-flow-total-debt",
      "slug": "cash-flow-total-debt",
      "name_zh": "經營現金流／總債務 · CFO/Total debt",
      "name_en": "CFO / Total debt",
      "abbr": "CFO/Total debt",
      "title_zh": "經營現金流／總債務 · CFO/Total debt",
      "title_en": "CFO / Total debt",
      "subtitle_zh": "季度 · 現金流覆蓋總債務",
      "subtitle_en": "Quarterly · cash flow coverage of total debt",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "solvency"
      ],
      "frequency": "quarterly",
      "definition_zh": "經營現金流／總債務以現金流衡量債務覆蓋，比利息保障倍數更嚴格。",
      "definition_en": "Operating cash flow to total debt measures debt coverage with cash flow and is stricter than interest coverage.",
      "inputs": [
        {
          "key": "operating_cash_flow",
          "label_zh": "經營現金流",
          "label_en": "Operating cash flow",
          "unit": "currency",
          "placeholder_zh": "例如 80",
          "placeholder_en": "e.g. 80",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "total_debt",
          "label_zh": "總債務",
          "label_en": "Total debt",
          "unit": "currency",
          "placeholder_zh": "例如 300",
          "placeholder_en": "e.g. 300",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "operating_cash_flow / total_debt",
        "latex": "operating\\_cash\\_flow  \\div  total\\_debt",
        "logic_desc_zh": "以經營現金流除以總債務。",
        "logic_desc_en": "Divide operating cash flow by total debt.",
        "edge_cases_zh": "總債務不可為零；經營現金流可為負。",
        "edge_cases_en": "Total debt must not be zero; operating cash flow can be negative."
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
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "CFO/Total debt",
          "現金流",
          "債務覆蓋"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-operating-cashflow",
          "general-total-debt-ebitda"
        ]
      },
      "interpretation": {
        "standard_zh": "一般以 0.2 以上為較健康、0.1–0.2 為中等、低於 0.1 為壓力較高；行業差異大。",
        "standard_en": "Above 0.2 is generally healthier, 0.1–0.2 moderate, and below 0.1 higher pressure; industry differences are large.",
        "short_term_zh": "比率上升短期代表現金流覆蓋改善；下降則壓力增加。",
        "short_term_en": "A rising ratio means improving cash-flow coverage; a decline increases pressure.",
        "long_term_zh": "長期需看現金流穩定與資本開支；高比率也可能代表低槓桿。",
        "long_term_en": "Long-run analysis needs cash-flow stability and capital spending; a high ratio may also mean low leverage."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "CFO/Total debt",
          "label_zh": "經營現金流／總債務",
          "label_en": "Operating cash flow to total debt",
          "definition_zh": "經營現金流／總債務以現金流衡量債務覆蓋，比利息保障倍數更嚴格。",
          "definition_en": "Operating cash flow to total debt measures debt coverage with cash flow and is stricter than interest coverage."
        }
      ]
    },
    {
      "id": "general-cash-flow-volatility",
      "slug": "cash-flow-volatility",
      "name_zh": "現金流波動率 · Cash flow volatility",
      "name_en": "Cash flow volatility",
      "abbr": "Cash flow volatility",
      "title_zh": "現金流波動率 · Cash flow volatility",
      "title_en": "Cash flow volatility",
      "subtitle_zh": "季度 · 多年現金流穩定性",
      "subtitle_en": "Quarterly · multi-year cash-flow stability",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "cashflow"
      ],
      "frequency": "quarterly",
      "definition_zh": "現金流波動率以經營現金流標準差除以平均經營現金流，衡量多年現金流穩定性。",
      "definition_en": "Cash flow volatility divides operating cash flow standard deviation by average operating cash flow to measure multi-year stability.",
      "inputs": [
        {
          "key": "cash_flow_standard_deviation",
          "label_zh": "經營現金流標準差",
          "label_en": "Operating cash flow standard deviation",
          "unit": "currency",
          "placeholder_zh": "例如 15",
          "placeholder_en": "e.g. 15",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "average_cash_flow",
          "label_zh": "平均經營現金流",
          "label_en": "Average operating cash flow",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "cash_flow_standard_deviation / average_cash_flow",
        "latex": "cash\\_flow\\_standard\\_deviation  \\div  average\\_cash\\_flow",
        "logic_desc_zh": "以經營現金流標準差除以平均經營現金流。",
        "logic_desc_en": "Divide operating cash flow standard deviation by average operating cash flow.",
        "edge_cases_zh": "平均經營現金流不可為零或負值；需使用同一多年窗口。",
        "edge_cases_en": "Average operating cash flow must not be zero or negative; use the same multi-year window."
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
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "現金流波動",
          "穩定性"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-operating-cashflow",
          "general-ocf-to-net-income"
        ]
      },
      "interpretation": {
        "standard_zh": "越低代表現金流越穩定；高 ROIC 但高波動的公司護城河需要打折。",
        "standard_en": "Lower means more stable cash flow; high ROIC with high volatility deserves a durability discount.",
        "short_term_zh": "波動率上升短期可能增加風險溢價；下降則改善。",
        "short_term_en": "Rising volatility can increase the risk premium short term; a decline improves it.",
        "long_term_zh": "長期需看商業模式與周期；高波動行業的穩定公司更稀缺。",
        "long_term_en": "Long-run analysis needs business model and cycle; stable companies are scarcer in volatile industries."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Cash flow volatility",
          "label_zh": "現金流波動率",
          "label_en": "Cash flow volatility",
          "definition_zh": "現金流波動率以經營現金流標準差除以平均經營現金流，衡量多年現金流穩定性。",
          "definition_en": "Cash flow volatility divides operating cash flow standard deviation by average operating cash flow to measure multi-year stability."
        }
      ]
    },
    {
      "id": "general-cash-ratio",
      "slug": "cash-ratio",
      "name_zh": "現金比率 · Cash ratio",
      "name_en": "Cash ratio",
      "abbr": "Cash ratio",
      "title_zh": "現金比率 · Cash ratio",
      "title_en": "Cash ratio",
      "subtitle_zh": "季度 · 最保守的短期流動性",
      "subtitle_en": "Quarterly · most conservative short-term liquidity",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "solvency"
      ],
      "frequency": "quarterly",
      "definition_zh": "現金比率以現金及等價物除以流動負債，是最保守的短期流動性指標。",
      "definition_en": "The cash ratio divides cash and equivalents by current liabilities, the most conservative short-term liquidity measure.",
      "inputs": [
        {
          "key": "cash_and_equivalents",
          "label_zh": "現金及等價物",
          "label_en": "Cash and equivalents",
          "unit": "currency",
          "placeholder_zh": "例如 80",
          "placeholder_en": "e.g. 80",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "current_liabilities",
          "label_zh": "流動負債",
          "label_en": "Current liabilities",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "cash_and_equivalents / current_liabilities",
        "latex": "cash\\_and\\_equivalents  \\div  current\\_liabilities",
        "logic_desc_zh": "以現金及等價物除以流動負債。",
        "logic_desc_en": "Divide cash and equivalents by current liabilities.",
        "edge_cases_zh": "流動負債不可為零；現金定義需包含受限現金與否。",
        "edge_cases_en": "Current liabilities must not be zero; the cash definition should state whether restricted cash is included."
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
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "ring",
        "tags": [
          "現金比率",
          "流動性"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-quick-ratio",
          "general-current-ratio"
        ]
      },
      "interpretation": {
        "standard_zh": "一般以 0.2–0.5 為常見緩衝，低於 0.1 較依賴再融資；科技公司可能更高。",
        "standard_en": "0.2–0.5 is a common buffer and below 0.1 relies more on refinancing; technology companies can be higher.",
        "short_term_zh": "現金比率下降短期可能增加流動性風險；上升則提高安全墊。",
        "short_term_en": "A falling cash ratio can raise short-term liquidity risk; a rise increases the buffer.",
        "long_term_zh": "長期需看現金流與債務結構；過高現金可能拖累回報。",
        "long_term_en": "Long-run analysis needs cash flow and debt structure; excess cash may drag returns."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Cash ratio",
          "label_zh": "現金比率",
          "label_en": "Cash ratio",
          "definition_zh": "現金比率以現金及等價物除以流動負債，是最保守的短期流動性指標。",
          "definition_en": "The cash ratio divides cash and equivalents by current liabilities, the most conservative short-term liquidity measure."
        }
      ]
    },
    {
      "id": "general-current-assets-turnover",
      "slug": "current-assets-turnover",
      "name_zh": "流動資產周轉率 · Current asset turnover",
      "name_en": "Current asset turnover",
      "abbr": "Current asset turnover",
      "title_zh": "流動資產周轉率 · Current asset turnover",
      "title_en": "Current asset turnover",
      "subtitle_zh": "季度 · 流動資產運用效率",
      "subtitle_en": "Quarterly · current asset utilisation",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "operation"
      ],
      "frequency": "quarterly",
      "definition_zh": "流動資產周轉率以營業收入除以平均流動資產，衡量流動資產的運用效率。",
      "definition_en": "Current asset turnover divides revenue by average current assets to measure current asset utilisation.",
      "inputs": [
        {
          "key": "revenue",
          "label_zh": "營業收入",
          "label_en": "Revenue",
          "unit": "currency",
          "placeholder_zh": "例如 1,000",
          "placeholder_en": "e.g. 1,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "average_current_assets",
          "label_zh": "平均流動資產",
          "label_en": "Average current assets",
          "unit": "currency",
          "placeholder_zh": "例如 500",
          "placeholder_en": "e.g. 500",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "revenue / average_current_assets",
        "latex": "revenue  \\div  average\\_current\\_assets",
        "logic_desc_zh": "以營業收入除以平均流動資產。",
        "logic_desc_en": "Divide revenue by average current assets.",
        "edge_cases_zh": "平均流動資產不可為零；需使用同一期間。",
        "edge_cases_en": "Average current assets must not be zero; use the same period."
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
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "流動資產周轉",
          "營運效率"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-asset-turnover",
          "general-current-ratio"
        ]
      },
      "interpretation": {
        "standard_zh": "越高代表流動資產使用效率越高；行業差異大。",
        "standard_en": "Higher means more efficient use of current assets; industry differences are large.",
        "short_term_zh": "周轉率下降短期可能佔用現金；上升則改善。",
        "short_term_en": "A falling turnover can tie up cash short term; a rise improves it.",
        "long_term_zh": "長期需看現金與存貨結構；過高可能代表流動資產不足。",
        "long_term_en": "Long-run analysis needs cash and inventory mix; too high can mean insufficient current assets."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Current asset turnover",
          "label_zh": "流動資產周轉率",
          "label_en": "Current asset turnover",
          "definition_zh": "流動資產周轉率以營業收入除以平均流動資產，衡量流動資產的運用效率。",
          "definition_en": "Current asset turnover divides revenue by average current assets to measure current asset utilisation."
        }
      ]
    },
    {
      "id": "general-current-ratio",
      "slug": "current-ratio",
      "name_zh": "流動比率 · Current ratio",
      "name_en": "Current ratio",
      "abbr": "Current ratio",
      "title_zh": "流動比率 · Current ratio",
      "title_en": "Current ratio",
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
      "status": "active",
      "interpretation": {
        "standard_zh": "一般以 1 以下偏緊、1–2 為正常、2 以上較寬裕；行業的營運資金需求差異很大。",
        "standard_en": "A rough guide is below 1 tight, 1–2 normal, and above 2 ample; working-capital needs vary widely by industry.",
        "short_term_zh": "流動比率下降短期可能增加短期償債壓力；上升則提高緩衝。",
        "short_term_en": "A falling current ratio can quickly raise short-term repayment pressure; a rising ratio adds a buffer.",
        "long_term_zh": "長期過高可能代表資金運用效率不足；過低則需看現金流與借貸彈性。",
        "long_term_en": "A persistently high ratio may signal inefficient use of funds; a low ratio needs cash flow and borrowing flexibility."
      },
      "industry_thresholds": [
        {
          "industry_zh": "銀行業",
          "industry_en": "Banking",
          "range_zh": "不適用",
          "range_en": "Not meaningful",
          "note_zh": "資產負債結構不同，改看流動性覆蓋率。",
          "note_en": "The balance-sheet structure differs; use liquidity coverage instead."
        },
        {
          "industry_zh": "能源與公用事業",
          "industry_en": "Energy & utilities",
          "range_zh": "0.8–1.2",
          "range_en": "0.8–1.2",
          "note_zh": "穩定收費現金流支持較低比率。",
          "note_en": "Stable utility cash flow supports a lower ratio."
        },
        {
          "industry_zh": "房地產",
          "industry_en": "Real estate",
          "range_zh": "1.0–1.5",
          "range_en": "1.0–1.5",
          "note_zh": "預收與應付工程款會影響。",
          "note_en": "Pre-sales and construction payables affect the ratio."
        },
        {
          "industry_zh": "製造業",
          "industry_en": "Manufacturing",
          "range_zh": "1.2–2.0",
          "range_en": "1.2–2.0",
          "note_zh": "存貨與應收帳款佔比較高。",
          "note_en": "Inventory and receivables are relatively large."
        },
        {
          "industry_zh": "消費零售",
          "industry_en": "Consumer & retail",
          "range_zh": "1.0–1.5",
          "range_en": "1.0–1.5",
          "note_zh": "現金銷售有助流動性，但存貨佔比高。",
          "note_en": "Cash sales help liquidity, but inventory is large."
        },
        {
          "industry_zh": "科技與 SaaS",
          "industry_en": "Technology & SaaS",
          "range_zh": "1.5–3.0",
          "range_en": "1.5–3.0",
          "note_zh": "遞延收入與現金餘額會影響。",
          "note_en": "Deferred revenue and cash balances matter."
        }
      ]
    },
    {
      "id": "general-days-inventory",
      "slug": "days-inventory",
      "name_zh": "Days Inventory · 存貨周轉天數",
      "name_en": "Days inventory",
      "abbr": "Days inventory",
      "title_zh": "Days Inventory · 存貨周轉天數",
      "title_en": "Days inventory",
      "subtitle_zh": "季度 · 存貨去化速度",
      "subtitle_en": "Quarterly · inventory clearing speed",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "operation"
      ],
      "frequency": "quarterly",
      "definition_zh": "平均存貨除以營業成本，再乘以期間天數，估算存貨周轉一次所需的天數。",
      "definition_en": "Average inventory divided by COGS and multiplied by period days estimates how long it takes to turn inventory.",
      "inputs": [
        {
          "key": "average_inventory",
          "label_zh": "平均存貨",
          "label_en": "Average inventory",
          "unit": "currency",
          "placeholder_zh": "例如 100,000,000",
          "placeholder_en": "e.g. 100,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "cogs",
          "label_zh": "營業成本（COGS）",
          "label_en": "COGS",
          "unit": "currency",
          "placeholder_zh": "例如 300,000,000",
          "placeholder_en": "e.g. 300,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "period_days",
          "label_zh": "期間天數",
          "label_en": "Period days",
          "unit": "number",
          "placeholder_zh": "例如 90",
          "placeholder_en": "e.g. 90",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "average_inventory / cogs * period_days",
        "latex": "average\\_inventory  \\div  cogs  \\times  period\\_days",
        "logic_desc_zh": "平均存貨 ÷ 營業成本 × 期間天數。",
        "logic_desc_en": "Average inventory ÷ COGS × period days.",
        "edge_cases_zh": "營業成本不可為零；期間天數需與財務數據覆蓋期間一致。",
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
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用與資產負債分類可能不同；比較不同公司前需統一會計口徑。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "季度",
          "存貨",
          "周轉"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-inventory-turnover",
          "sector-consumer-retail-inventory-days"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有跨行業通用閾值；一般以 30 天以下為快、30–90 天為正常、90 天以上為慢，需按行業調整。",
        "standard_en": "No cross-industry threshold; below 30 days is generally fast, 30–90 days normal, and above 90 days slow, adjusted by industry.",
        "short_term_zh": "存貨天數上升短期佔用現金並提高折價風險；下降則改善現金流。",
        "short_term_en": "Higher inventory days can quickly tie up cash and raise markdown risk; lower days improve cash flow.",
        "long_term_zh": "長期需看存貨結構、季節性與需求；過低可能代表缺貨風險。",
        "long_term_en": "Long-run analysis should consider inventory mix, seasonality, and demand; very low days can signal stock-out risk."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "COGS",
          "label_zh": "銷貨成本",
          "label_en": "COGS",
          "definition_zh": "直接與產品銷售相關的營業支出。",
          "definition_en": "Direct operating expense tied to goods sold."
        }
      ],
      "industry_thresholds": [
        {
          "industry_zh": "銀行業",
          "industry_en": "Banking",
          "range_zh": "不適用",
          "range_en": "Not applicable",
          "note_zh": "銀行沒有實體存貨。",
          "note_en": "Banks have no physical inventory."
        },
        {
          "industry_zh": "能源與公用事業",
          "industry_en": "Energy & utilities",
          "range_zh": "不適用",
          "range_en": "Not applicable",
          "note_zh": "公用事業通常沒有存貨周轉概念。",
          "note_en": "Utilities generally do not report inventory days."
        },
        {
          "industry_zh": "房地產",
          "industry_en": "Real estate",
          "range_zh": "高（數年）",
          "range_en": "High (several years)",
          "note_zh": "開發周期長，應看存貨去化與預售。",
          "note_en": "Development cycles are long; use inventory clearing and pre-sales."
        },
        {
          "industry_zh": "製造業",
          "industry_en": "Manufacturing",
          "range_zh": "45–90 天",
          "range_en": "45–90 days",
          "note_zh": "原材料與製成品結構會影響。",
          "note_en": "Raw-material and finished-goods mix matter."
        },
        {
          "industry_zh": "消費零售",
          "industry_en": "Consumer & retail",
          "range_zh": "30–90 天",
          "range_en": "30–90 days",
          "note_zh": "生鮮與快時尚較短，耐用品的存貨天數較長。",
          "note_en": "Fresh food and fast fashion are shorter; durables are longer."
        },
        {
          "industry_zh": "科技與 SaaS",
          "industry_en": "Technology & SaaS",
          "range_zh": "不適用",
          "range_en": "Not applicable",
          "note_zh": "通常沒有實體存貨。",
          "note_en": "Usually no physical inventory."
        }
      ]
    },
    {
      "id": "general-days-sales-outstanding",
      "slug": "days-sales-outstanding",
      "name_zh": "應收賬款周轉天數 · DSO",
      "name_en": "DSO · Days sales outstanding",
      "abbr": "DSO",
      "title_zh": "應收賬款周轉天數 · DSO",
      "title_en": "DSO · Days sales outstanding",
      "subtitle_zh": "季度 · 應收回款天數",
      "subtitle_en": "Quarterly · receivables collection days",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "operation"
      ],
      "frequency": "quarterly",
      "definition_zh": "DSO 以平均應收賬款除以營業收入再乘以 360，衡量平均回款天數。",
      "definition_en": "DSO divides average receivables by revenue and multiplies by 360 to measure average collection days.",
      "inputs": [
        {
          "key": "average_receivables",
          "label_zh": "平均應收賬款",
          "label_en": "Average receivables",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "revenue",
          "label_zh": "營業收入",
          "label_en": "Revenue",
          "unit": "currency",
          "placeholder_zh": "例如 1,000",
          "placeholder_en": "e.g. 1,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "average_receivables / revenue * 360",
        "latex": "average\\_receivables  \\div  revenue  \\times  360",
        "logic_desc_zh": "以平均應收賬款除以營業收入，再乘以 360。",
        "logic_desc_en": "Divide average receivables by revenue and multiply by 360.",
        "edge_cases_zh": "營業收入不可為零；年度天數可按 365 調整。",
        "edge_cases_en": "Revenue must not be zero; the day count can be adjusted to 365."
      },
      "output": {
        "unit": "number",
        "precision": 1,
        "suffix_zh": "天",
        "suffix_en": "days"
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "DSO",
          "應收天數"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-receivables-turnover",
          "general-operating-cycle"
        ]
      },
      "interpretation": {
        "standard_zh": "一般以 30 天以下為快、30–60 天為正常、60 天以上為較慢；行業差異大。",
        "standard_en": "Below 30 days is fast, 30–60 normal, and above 60 slower; industry differences are large.",
        "short_term_zh": "DSO 上升短期佔用現金；下降則改善現金流。",
        "short_term_en": "Rising DSO ties up cash short term; a decline improves cash flow.",
        "long_term_zh": "長期需看賬齡與客戶集中度；DSO 惡化可能預警壞賬。",
        "long_term_en": "Long-run analysis needs ageing and customer concentration; worsening DSO can warn of bad debts."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "DSO",
          "label_zh": "應收賬款周轉天數",
          "label_en": "Days sales outstanding",
          "definition_zh": "DSO 以平均應收賬款除以營業收入再乘以 360，衡量平均回款天數。",
          "definition_en": "DSO divides average receivables by revenue and multiplies by 360 to measure average collection days."
        }
      ]
    },
    {
      "id": "general-debt-to-asset",
      "slug": "debt-to-asset",
      "name_zh": "資產負債率 · Debt-to-asset ratio",
      "name_en": "Debt-to-asset ratio",
      "abbr": "Debt/assets",
      "title_zh": "資產負債率 · Debt-to-asset ratio",
      "title_en": "Debt-to-asset ratio",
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
      "status": "active",
      "interpretation": {
        "standard_zh": "一般以 40% 以下偏低、40%–60% 中等、60%–70% 偏高、70% 以上高；金融企業的負債結構不同。",
        "standard_en": "A rough guide is below 40% low, 40%–60% moderate, 60%–70% elevated, and above 70% high; financial companies have different liability structures.",
        "short_term_zh": "槓桿上升短期提高股東回報彈性，也提高利息與再融資風險。",
        "short_term_en": "Higher leverage can quickly amplify equity returns but also raises interest and refinancing risk.",
        "long_term_zh": "長期高槓桿需靠現金流與資產質量支撐；去槓桿可能壓抑增長。",
        "long_term_en": "Long-run high leverage needs cash flow and asset quality; deleveraging can restrain growth."
      },
      "industry_thresholds": [
        {
          "industry_zh": "銀行業",
          "industry_en": "Banking",
          "range_zh": "90%–95%+",
          "range_en": "Above 90%–95%",
          "note_zh": "存款負債為主，與一般企業不可直接比較；資本另看 CET1。",
          "note_en": "Deposits dominate liabilities and are not comparable with ordinary companies; capital is measured by CET1."
        },
        {
          "industry_zh": "能源與公用事業",
          "industry_en": "Energy & utilities",
          "range_zh": "50%–70%",
          "range_en": "50%–70%",
          "note_zh": "收費現金流穩定，可承受較高槓桿。",
          "note_en": "Stable utility cash flow supports higher leverage."
        },
        {
          "industry_zh": "房地產",
          "industry_en": "Real estate",
          "range_zh": "70%–80%+",
          "range_en": "70%–80%+",
          "note_zh": "預售、項目融資與土地儲備會影響；三道紅線另有限制。",
          "note_en": "Pre-sales, project finance, and land reserves matter; the three red lines add separate limits."
        },
        {
          "industry_zh": "製造業",
          "industry_en": "Manufacturing",
          "range_zh": "40%–60%",
          "range_en": "40%–60%",
          "note_zh": "資本密集度與行業周期會影響。",
          "note_en": "Capital intensity and the industry cycle matter."
        },
        {
          "industry_zh": "消費零售",
          "industry_en": "Consumer & retail",
          "range_zh": "50%–70%",
          "range_en": "50%–70%",
          "note_zh": "租賃負債可能推高比率。",
          "note_en": "Lease liabilities can raise the ratio."
        },
        {
          "industry_zh": "科技與 SaaS",
          "industry_en": "Technology & SaaS",
          "range_zh": "20%–50%",
          "range_en": "20%–50%",
          "note_zh": "輕資產、低負債較常見，但收購與遞延收入會影響。",
          "note_en": "Asset-light companies often carry less debt; acquisitions and deferred revenue can change the picture."
        }
      ]
    },
    {
      "id": "general-debt-to-equity",
      "slug": "debt-to-equity",
      "name_zh": "產權比率 · Debt-to-equity",
      "name_en": "DTE · Debt-to-equity",
      "abbr": "DTE",
      "title_zh": "產權比率 · Debt-to-equity",
      "title_en": "DTE · Debt-to-equity",
      "subtitle_zh": "季度 · 負債相對股東權益",
      "subtitle_en": "Quarterly · liabilities relative to equity",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "solvency"
      ],
      "frequency": "quarterly",
      "definition_zh": "產權比率以總負債除以歸母股東權益，從權益角度衡量槓桿，與資產負債率互為鏡像。",
      "definition_en": "Debt-to-equity divides total liabilities by equity attributable to owners, measuring leverage from the equity side and mirroring debt-to-assets.",
      "inputs": [
        {
          "key": "total_liabilities",
          "label_zh": "總負債",
          "label_en": "Total liabilities",
          "unit": "currency",
          "placeholder_zh": "例如 300",
          "placeholder_en": "e.g. 300",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "equity",
          "label_zh": "歸母股東權益",
          "label_en": "Equity attributable to owners",
          "unit": "currency",
          "placeholder_zh": "例如 200",
          "placeholder_en": "e.g. 200",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "total_liabilities / equity",
        "latex": "total\\_liabilities  \\div  equity",
        "logic_desc_zh": "以總負債除以歸母股東權益。",
        "logic_desc_en": "Divide total liabilities by equity attributable to owners.",
        "edge_cases_zh": "股東權益不可為零或負值；負權益時比率失去比較意義。",
        "edge_cases_en": "Equity must not be zero or negative; the ratio becomes hard to compare with negative equity."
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
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "DTE",
          "產權比率",
          "槓桿"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-debt-to-asset",
          "general-interest-bearing-debt-ratio"
        ]
      },
      "interpretation": {
        "standard_zh": "一般以 1 以下為保守、1–2 為中等、2 以上為較高；銀行與公用事業可更高。",
        "standard_en": "Below 1 is generally conservative, 1–2 moderate, and above 2 higher; banks and utilities can be higher.",
        "short_term_zh": "DTE 上升短期提高財務風險；下降則改善。",
        "short_term_en": "Rising DTE increases short-term financial risk; a decline improves it.",
        "long_term_zh": "長期需看債務成本與現金流；高 DTE 在利率上升時更脆弱。",
        "long_term_en": "Long-run analysis needs debt expense and cash flow; high DTE is more fragile when rates rise."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "DTE",
          "label_zh": "產權比率",
          "label_en": "Debt-to-equity",
          "definition_zh": "產權比率以總負債除以歸母股東權益，從權益角度衡量槓桿，與資產負債率互為鏡像。",
          "definition_en": "Debt-to-equity divides total liabilities by equity attributable to owners, measuring leverage from the equity side and mirroring debt-to-assets."
        }
      ]
    },
    {
      "id": "general-diluted-eps",
      "slug": "diluted-eps",
      "name_zh": "稀釋每股收益 · Diluted EPS",
      "name_en": "Diluted EPS",
      "abbr": "Diluted EPS",
      "title_zh": "稀釋每股收益 · Diluted EPS",
      "title_en": "Diluted EPS",
      "subtitle_zh": "季度 · 考慮潛在稀釋",
      "subtitle_en": "Quarterly · after potential dilution",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "per_share"
      ],
      "frequency": "quarterly",
      "definition_zh": "稀釋每股收益以稀釋後淨利潤除以稀釋後股數，考慮可轉債與期權等潛在稀釋。",
      "definition_en": "Diluted EPS divides diluted net income by diluted shares, accounting for potential dilution from convertibles and options.",
      "inputs": [
        {
          "key": "diluted_net_income",
          "label_zh": "稀釋後淨利潤",
          "label_en": "Diluted net income",
          "unit": "currency",
          "placeholder_zh": "例如 100,000,000",
          "placeholder_en": "e.g. 100,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "diluted_shares",
          "label_zh": "稀釋後股數",
          "label_en": "Diluted shares",
          "unit": "number",
          "placeholder_zh": "例如 110,000,000",
          "placeholder_en": "e.g. 110,000,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "diluted_net_income / diluted_shares",
        "latex": "diluted\\_net\\_income  \\div  diluted\\_shares",
        "logic_desc_zh": "以稀釋後淨利潤除以稀釋後股數。",
        "logic_desc_en": "Divide diluted net income by diluted shares.",
        "edge_cases_zh": "稀釋後股數不可為零；需使用同一期間。",
        "edge_cases_en": "Diluted shares must not be zero; use the same period."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "稀釋EPS",
          "每股"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-basic-eps",
          "general-adjusted-eps"
        ]
      },
      "interpretation": {
        "standard_zh": "稀釋 EPS 通常低於或等於基本 EPS；差距越大代表潛在稀釋越高。",
        "standard_en": "Diluted EPS is usually at or below basic EPS; a larger gap means more potential dilution.",
        "short_term_zh": "稀釋幅度擴大短期可能壓抑每股價值；收窄則改善。",
        "short_term_en": "Rising dilution can weigh on per-share value short term; narrowing improves it.",
        "long_term_zh": "長期需看可轉債與期權結構；稀釋可能延後但不會消失。",
        "long_term_en": "Long-run analysis needs convertible and option structure; dilution can be deferred but not eliminated."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Diluted EPS",
          "label_zh": "稀釋每股收益",
          "label_en": "Diluted earnings per share",
          "definition_zh": "稀釋每股收益以稀釋後淨利潤除以稀釋後股數，考慮可轉債與期權等潛在稀釋。",
          "definition_en": "Diluted EPS divides diluted net income by diluted shares, accounting for potential dilution from convertibles and options."
        }
      ]
    },
    {
      "id": "general-dividend-coverage",
      "slug": "dividend-coverage",
      "name_zh": "股利保障倍數 · Dividend coverage",
      "name_en": "Dividend coverage",
      "abbr": "Dividend coverage",
      "title_zh": "股利保障倍數 · Dividend coverage",
      "title_en": "Dividend coverage",
      "subtitle_zh": "年度 · 利潤對股利的覆蓋",
      "subtitle_en": "Annual · earnings coverage of dividends",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "solvency"
      ],
      "frequency": "quarterly",
      "definition_zh": "股利保障倍數以淨利潤除以現金股利總額，衡量利潤對股利的覆蓋程度，避免借錢派息。",
      "definition_en": "Dividend coverage divides net income by total cash dividends to measure earnings coverage and detect debt-funded dividends.",
      "inputs": [
        {
          "key": "net_income",
          "label_zh": "淨利潤",
          "label_en": "Net income",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "dividends_paid",
          "label_zh": "現金股利總額",
          "label_en": "Total cash dividends",
          "unit": "currency",
          "placeholder_zh": "例如 50",
          "placeholder_en": "e.g. 50",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "net_income / dividends_paid",
        "latex": "net\\_income  \\div  dividends\\_paid",
        "logic_desc_zh": "以淨利潤除以現金股利總額。",
        "logic_desc_en": "Divide net income by total cash dividends.",
        "edge_cases_zh": "股利不可為零；虧損公司需改看現金流與負債。",
        "edge_cases_en": "Dividends must not be zero; for loss-making companies, examine cash flow and debt."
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
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "股利保障",
          "派息"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-dividend-payout-ratio"
        ]
      },
      "interpretation": {
        "standard_zh": "一般以 2 倍以上為較安全、1.5–2 倍為中等、低於 1 倍為不足；行業與周期需一起看。",
        "standard_en": "Above 2× is generally safer, 1.5–2× moderate, and below 1× insufficient; consider industry and cycle.",
        "short_term_zh": "保障倍數下降短期可能引發減息疑慮；上升則改善。",
        "short_term_en": "Falling coverage can raise dividend-cut concerns short term; a rise improves it.",
        "long_term_zh": "長期需看盈利與現金流穩定性；高負債下的高股利不可持續。",
        "long_term_en": "Long-run analysis needs earnings and cash-flow stability; high dividends with high debt are unsustainable."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Dividend coverage",
          "label_zh": "股利保障倍數",
          "label_en": "Dividend coverage",
          "definition_zh": "股利保障倍數以淨利潤除以現金股利總額，衡量利潤對股利的覆蓋程度，避免借錢派息。",
          "definition_en": "Dividend coverage divides net income by total cash dividends to measure earnings coverage and detect debt-funded dividends."
        }
      ]
    },
    {
      "id": "general-dividend-payout-ratio",
      "slug": "dividend-payout-ratio",
      "name_zh": "股利支付率 · Payout ratio",
      "name_en": "Dividend payout ratio",
      "abbr": "Payout ratio",
      "title_zh": "股利支付率 · Payout ratio",
      "title_en": "Dividend payout ratio",
      "subtitle_zh": "年度 · 利潤分配比例",
      "subtitle_en": "Annual · share of earnings distributed",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "per_share"
      ],
      "frequency": "quarterly",
      "definition_zh": "股利支付率以現金股利總額除以淨利潤，衡量利潤分配比例。",
      "definition_en": "The dividend payout ratio divides total cash dividends by net income to measure distribution.",
      "inputs": [
        {
          "key": "dividends_paid",
          "label_zh": "現金股利總額",
          "label_en": "Total cash dividends",
          "unit": "currency",
          "placeholder_zh": "例如 50,000,000",
          "placeholder_en": "e.g. 50,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "net_income",
          "label_zh": "淨利潤",
          "label_en": "Net income",
          "unit": "currency",
          "placeholder_zh": "例如 100,000,000",
          "placeholder_en": "e.g. 100,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "dividends_paid / net_income * 100",
        "latex": "dividends\\_paid  \\div  net\\_income  \\times  100",
        "logic_desc_zh": "以現金股利總額除以淨利潤，再乘以 100。",
        "logic_desc_en": "Divide total cash dividends by net income and multiply by 100.",
        "edge_cases_zh": "淨利潤不可為零；虧損公司派息需另看現金流。",
        "edge_cases_en": "Net income must not be zero; for loss-making companies, examine cash flow separately."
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
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "派息率",
          "股利"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-dividend-per-share",
          "general-dividend-coverage"
        ]
      },
      "interpretation": {
        "standard_zh": "一般以 30%–60% 為常見區間；高於 80% 需留意可持續性，低於 20% 代表留存較多。",
        "standard_en": "30%–60% is a common range; above 80% needs sustainability checks, and below 20% means more retention.",
        "short_term_zh": "派息率提高短期可能支持股息預期；過高也可能減少再投資。",
        "short_term_en": "A higher payout can support dividend expectations; too high may reduce reinvestment.",
        "long_term_zh": "長期需看盈利與資本開支；高派息率加上高負債風險較大。",
        "long_term_en": "Long-run analysis needs earnings and capital spending; high payout with high debt is riskier."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Payout ratio",
          "label_zh": "股利支付率",
          "label_en": "Dividend payout ratio",
          "definition_zh": "股利支付率以現金股利總額除以淨利潤，衡量利潤分配比例。",
          "definition_en": "The dividend payout ratio divides total cash dividends by net income to measure distribution."
        }
      ]
    },
    {
      "id": "general-dividend-per-share",
      "slug": "dividend-per-share",
      "name_zh": "每股股利 · DPS",
      "name_en": "DPS · Dividend per share",
      "abbr": "DPS",
      "title_zh": "每股股利 · DPS",
      "title_en": "DPS · Dividend per share",
      "subtitle_zh": "年度 · 每股現金分紅",
      "subtitle_en": "Annual · cash dividend per share",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "per_share"
      ],
      "frequency": "quarterly",
      "definition_zh": "每股股利以現金股利總額除以總股數。",
      "definition_en": "Dividend per share divides total cash dividends by total shares.",
      "inputs": [
        {
          "key": "dividends_paid",
          "label_zh": "現金股利總額",
          "label_en": "Total cash dividends",
          "unit": "currency",
          "placeholder_zh": "例如 50,000,000",
          "placeholder_en": "e.g. 50,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "total_shares",
          "label_zh": "總股數",
          "label_en": "Total shares",
          "unit": "number",
          "placeholder_zh": "例如 100,000,000",
          "placeholder_en": "e.g. 100,000,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "dividends_paid / total_shares",
        "latex": "dividends\\_paid  \\div  total\\_shares",
        "logic_desc_zh": "以現金股利總額除以總股數。",
        "logic_desc_en": "Divide total cash dividends by total shares.",
        "edge_cases_zh": "總股數不可為零；需注意特別股息。",
        "edge_cases_en": "Total shares must not be zero; watch special dividends."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "DPS",
          "股利"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "valuation-dividend-yield",
          "general-dividend-payout-ratio"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一高低標準；需與盈利、現金流與派息率一起看。",
        "standard_en": "No universal threshold; read with earnings, cash flow, and payout ratio.",
        "short_term_zh": "DPS 提高短期可能支持股息率；減少則相反。",
        "short_term_en": "Higher DPS can support dividend yield short term; a cut works in reverse.",
        "long_term_zh": "長期需看派息可持續性；借債派息不可持續。",
        "long_term_en": "Long-run analysis needs payout sustainability; debt-funded dividends are not sustainable."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "DPS",
          "label_zh": "每股股利",
          "label_en": "Dividend per share",
          "definition_zh": "每股股利以現金股利總額除以總股數。",
          "definition_en": "Dividend per share divides total cash dividends by total shares."
        }
      ]
    },
    {
      "id": "general-fcf-to-net-income",
      "slug": "fcf-to-net-income",
      "name_zh": "自由現金流／淨利潤 · FCF/NP",
      "name_en": "FCF / Net income",
      "abbr": "FCF/NP",
      "title_zh": "自由現金流／淨利潤 · FCF/NP",
      "title_en": "FCF / Net income",
      "subtitle_zh": "季度 · 資本支出後的現金轉化",
      "subtitle_en": "Quarterly · cash conversion after capital spending",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "cashflow"
      ],
      "frequency": "quarterly",
      "definition_zh": "FCF/NP 以自由現金流除以淨利潤，剔除資本支出後衡量現金轉化率。",
      "definition_en": "FCF/NP divides free cash flow by net income to measure cash conversion after capital spending.",
      "inputs": [
        {
          "key": "free_cash_flow",
          "label_zh": "自由現金流",
          "label_en": "Free cash flow",
          "unit": "currency",
          "placeholder_zh": "例如 80",
          "placeholder_en": "e.g. 80",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "net_income",
          "label_zh": "淨利潤",
          "label_en": "Net income",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "free_cash_flow / net_income",
        "latex": "free\\_cash\\_flow  \\div  net\\_income",
        "logic_desc_zh": "以自由現金流除以淨利潤。",
        "logic_desc_en": "Divide free cash flow by net income.",
        "edge_cases_zh": "淨利潤不可為零；高資本開支會壓低比率。",
        "edge_cases_en": "Net income must not be zero; high capital spending lowers the ratio."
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
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "FCF/NP",
          "自由現金流",
          "利潤含金量"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-free-cashflow",
          "general-ocf-to-net-income"
        ]
      },
      "interpretation": {
        "standard_zh": "高於 1 代表現金轉化較好；低於 1 需看擴張性資本開支。",
        "standard_en": "Above 1 indicates better cash conversion; below 1 needs reading with growth capital spending.",
        "short_term_zh": "比率下降短期可能代表資本開支增加；上升則改善。",
        "short_term_en": "A falling ratio can mean higher capital spending; a rise improves conversion.",
        "long_term_zh": "長期需區分維持性與成長性資本開支；高增長公司可能暫時偏低。",
        "long_term_en": "Long-run analysis must separate maintenance and growth capital spending; high-growth companies can be temporarily low."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "FCF/NP",
          "label_zh": "自由現金流／淨利潤",
          "label_en": "Free cash flow to net income",
          "definition_zh": "FCF/NP 以自由現金流除以淨利潤，剔除資本支出後衡量現金轉化率。",
          "definition_en": "FCF/NP divides free cash flow by net income to measure cash conversion after capital spending."
        }
      ]
    },
    {
      "id": "general-fixed-assets-turnover",
      "slug": "fixed-assets-turnover",
      "name_zh": "固定資產周轉率 · Fixed asset turnover",
      "name_en": "Fixed asset turnover",
      "abbr": "Fixed asset turnover",
      "title_zh": "固定資產周轉率 · Fixed asset turnover",
      "title_en": "Fixed asset turnover",
      "subtitle_zh": "季度 · 產能利用效率",
      "subtitle_en": "Quarterly · capacity utilisation efficiency",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "operation"
      ],
      "frequency": "quarterly",
      "definition_zh": "固定資產周轉率以營業收入除以平均固定資產，用於觀察重資產行業的產能利用效率。",
      "definition_en": "Fixed asset turnover divides revenue by average fixed assets to gauge capacity utilisation in asset-heavy industries.",
      "inputs": [
        {
          "key": "revenue",
          "label_zh": "營業收入",
          "label_en": "Revenue",
          "unit": "currency",
          "placeholder_zh": "例如 1,000",
          "placeholder_en": "e.g. 1,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "average_fixed_assets",
          "label_zh": "平均固定資產",
          "label_en": "Average fixed assets",
          "unit": "currency",
          "placeholder_zh": "例如 700",
          "placeholder_en": "e.g. 700",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "revenue / average_fixed_assets",
        "latex": "revenue  \\div  average\\_fixed\\_assets",
        "logic_desc_zh": "以營業收入除以平均固定資產。",
        "logic_desc_en": "Divide revenue by average fixed assets.",
        "edge_cases_zh": "平均固定資產不可為零；需使用同一期間。",
        "edge_cases_en": "Average fixed assets must not be zero; use the same period."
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
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "固定資產周轉",
          "產能"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-asset-turnover",
          "general-current-assets-turnover"
        ]
      },
      "interpretation": {
        "standard_zh": "越高代表固定資產產出越高；行業差異大。",
        "standard_en": "Higher means more revenue per unit of fixed assets; industry differences are large.",
        "short_term_zh": "周轉率下降短期可能反映產能閒置；上升代表利用改善。",
        "short_term_en": "A falling turnover can reflect idle capacity; a rise means better utilisation.",
        "long_term_zh": "長期需看資本開支與折舊政策；過高可能代表設備老化。",
        "long_term_en": "Long-run analysis needs capital spending and depreciation policy; too high can indicate ageing assets."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Fixed asset turnover",
          "label_zh": "固定資產周轉率",
          "label_en": "Fixed asset turnover",
          "definition_zh": "固定資產周轉率以營業收入除以平均固定資產，用於觀察重資產行業的產能利用效率。",
          "definition_en": "Fixed asset turnover divides revenue by average fixed assets to gauge capacity utilisation in asset-heavy industries."
        }
      ]
    },
    {
      "id": "general-free-cashflow",
      "slug": "free-cashflow",
      "name_zh": "自由現金流 · Free cash flow",
      "name_en": "Free cash flow",
      "abbr": "FCF",
      "title_zh": "自由現金流 · Free cash flow",
      "title_en": "Free cash flow",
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
      "status": "active",
      "interpretation": {
        "standard_zh": "持續負值可能代表擴張投資或現金流壓力；持續正值且與淨利潤匹配較健康。",
        "standard_en": "Persistent negative values can reflect expansion investment or cash-flow stress; persistent positive values that track net income are healthier.",
        "short_term_zh": "自由現金流轉弱短期可能提高融資需求；轉強則支持回購、還債或再投資。",
        "short_term_en": "Weaker free cash flow can quickly increase financing needs; stronger free cash flow supports buybacks, debt repayment, or reinvestment.",
        "long_term_zh": "長期自由現金流受資本開支與競爭優勢影響；高資本開支需要驗證回報。",
        "long_term_en": "Long-run free cash flow depends on capital spending and competitive advantage; high capital spending needs a return test."
      },
      "key_terms": [
        {
          "term": "FCF",
          "label_zh": "自由現金流",
          "label_en": "Free cash flow",
          "definition_zh": "經營現金流扣除資本開支後的餘額。",
          "definition_en": "Cash flow from operations less capital expenditure."
        }
      ]
    },
    {
      "id": "general-governance-factor",
      "slug": "governance-factor",
      "name_zh": "公司治理因子 · Governance factor",
      "name_en": "Governance factor",
      "abbr": "Governance factor",
      "title_zh": "公司治理因子 · Governance factor",
      "title_en": "Governance factor",
      "subtitle_zh": "季度 · 五項治理子分數等權",
      "subtitle_en": "Quarterly · equal-weighted governance sub-scores",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "governance"
      ],
      "frequency": "quarterly",
      "definition_zh": "公司治理因子將流通股占比、薪酬、管理層持股、處罰記錄與股權激勵五項方向調整後等權平均。",
      "definition_en": "The governance factor equally weights direction-adjusted scores for free float, compensation, management ownership, penalties, and equity incentives.",
      "inputs": [
        {
          "key": "float_score",
          "label_zh": "流通股占比分數",
          "label_en": "Free-float score",
          "unit": "number",
          "placeholder_zh": "例如 80",
          "placeholder_en": "e.g. 80",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "compensation_score",
          "label_zh": "薪酬激勵分數",
          "label_en": "Compensation alignment score",
          "unit": "number",
          "placeholder_zh": "例如 75",
          "placeholder_en": "e.g. 75",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "ownership_score",
          "label_zh": "管理層持股分數",
          "label_en": "Management ownership score",
          "unit": "number",
          "placeholder_zh": "例如 70",
          "placeholder_en": "e.g. 70",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "penalty_score",
          "label_zh": "合規處罰分數",
          "label_en": "Compliance penalty score",
          "unit": "number",
          "placeholder_zh": "例如 90",
          "placeholder_en": "e.g. 90",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "incentive_score",
          "label_zh": "股權激勵分數",
          "label_en": "Equity incentive score",
          "unit": "number",
          "placeholder_zh": "例如 80",
          "placeholder_en": "e.g. 80",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(float_score + compensation_score + ownership_score + penalty_score + incentive_score) / 5",
        "latex": "(float\\_score + compensation\\_score + ownership\\_score + penalty\\_score + incentive\\_score)  \\div  5",
        "logic_desc_zh": "五項子分數相加後除以 5。",
        "logic_desc_en": "Add the five sub-scores and divide by 5.",
        "edge_cases_zh": "子分數需先方向調整（處罰分數越高越好）；各項建議使用同一期間。",
        "edge_cases_en": "Sub-scores must be direction-adjusted (higher is better for penalties) and use the same period."
      },
      "output": {
        "unit": "number",
        "precision": 1,
        "suffix_zh": "分",
        "suffix_en": "pts"
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "grid",
        "tags": [
          "公司治理",
          "治理因子"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-piotroski-f-score",
          "general-beneish-m-score"
        ]
      },
      "interpretation": {
        "standard_zh": "分數越高代表治理品質越好；沒有統一門檻，適合與財務質量交叉比較。",
        "standard_en": "Higher scores mean better governance; no universal cutoff, best used with financial quality.",
        "short_term_zh": "治理分數改善短期可能降低治理折價；惡化則提高。",
        "short_term_en": "Improving governance scores can reduce a governance discount short term; worsening raises it.",
        "long_term_zh": "長期治理與資本成本、尾部風險相關；分數需定期更新。",
        "long_term_en": "Long-run governance relates to capital expense and tail risk; scores need regular updates."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Governance factor",
          "label_zh": "公司治理因子",
          "label_en": "Corporate governance factor",
          "definition_zh": "公司治理因子將流通股占比、薪酬、管理層持股、處罰記錄與股權激勵五項方向調整後等權平均。",
          "definition_en": "The governance factor equally weights direction-adjusted scores for free float, compensation, management ownership, penalties, and equity incentives."
        }
      ]
    },
    {
      "id": "general-graham-g-score",
      "slug": "graham-g-score",
      "name_zh": "Graham G-Score · 價值品質評分",
      "name_en": "Graham G-Score",
      "abbr": "Graham G-Score",
      "title_zh": "Graham G-Score · 價值品質評分",
      "title_en": "Graham G-Score",
      "subtitle_zh": "季度 · 八項價值品質條件",
      "subtitle_en": "Quarterly · eight value-quality criteria",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "quality"
      ],
      "frequency": "quarterly",
      "definition_zh": "Graham G-Score 以八項價值品質條件評分：五年盈利、五年派息、EPS 增長、負債權益比低於 1、流動比率高於 2、每股淨資產為正、PE 低於 15、PB 低於 1.5。",
      "definition_en": "Graham G-Score scores eight value-quality criteria: five-year positive earnings, five-year dividends, positive EPS growth, debt-to-equity below 1, current ratio above 2, positive book value per share, P/E below 15, and P/B below 1.5.",
      "inputs": [
        {
          "key": "positive_earnings_years",
          "label_zh": "盈利為正年數",
          "label_en": "Years with positive earnings",
          "unit": "number",
          "placeholder_zh": "例如 5",
          "placeholder_en": "e.g. 5",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "period_years",
          "label_zh": "觀察年數",
          "label_en": "Observation years",
          "unit": "number",
          "placeholder_zh": "例如 5",
          "placeholder_en": "e.g. 5",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "dividend_years",
          "label_zh": "派息年數",
          "label_en": "Years with dividends",
          "unit": "number",
          "placeholder_zh": "例如 5",
          "placeholder_en": "e.g. 5",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "eps_growth_pct",
          "label_zh": "EPS 增長率",
          "label_en": "EPS growth",
          "unit": "percent",
          "placeholder_zh": "例如 8",
          "placeholder_en": "e.g. 8",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "debt_to_equity",
          "label_zh": "負債權益比",
          "label_en": "Debt-to-equity",
          "unit": "times",
          "placeholder_zh": "例如 0.8",
          "placeholder_en": "e.g. 0.8",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "current_ratio",
          "label_zh": "流動比率",
          "label_en": "Current ratio",
          "unit": "times",
          "placeholder_zh": "例如 2.2",
          "placeholder_en": "e.g. 2.2",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "book_value_per_share",
          "label_zh": "每股淨資產",
          "label_en": "Book value per share",
          "unit": "currency",
          "placeholder_zh": "例如 20",
          "placeholder_en": "e.g. 20",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "pe",
          "label_zh": "市盈率",
          "label_en": "P/E",
          "unit": "times",
          "placeholder_zh": "例如 12",
          "placeholder_en": "e.g. 12",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "pb",
          "label_zh": "市淨率",
          "label_en": "P/B",
          "unit": "times",
          "placeholder_zh": "例如 1.2",
          "placeholder_en": "e.g. 1.2",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "eq(positive_earnings_years, period_years) + eq(dividend_years, period_years) + gt(eps_growth_pct, 0) + lt(debt_to_equity, 1) + gt(current_ratio, 2) + gt(book_value_per_share, 0) + lt(pe, 15) + lt(pb, 1.5)",
        "latex": "eq(positive\\_earnings\\_years, period\\_years) + eq(dividend\\_years, period\\_years) + gt(eps\\_growth\\_pct, 0) + lt(debt\\_to\\_equity, 1) + gt(current\\_ratio, 2) + gt(book\\_value\\_per\\_share, 0) + lt(pe, 15) + lt(pb, 1.5)",
        "logic_desc_zh": "符合條件得 1 分，否則 0 分，共 8 分。",
        "logic_desc_en": "Each met condition adds 1 and each missed condition adds 0, for a maximum of 8.",
        "edge_cases_zh": "這是透明化的價值品質評分，不是單一官方模型；觀察年數與門檻可按需要使用不同版本。",
        "edge_cases_en": "This is a transparent value-quality score rather than a single official model; period and thresholds can be adapted."
      },
      "output": {
        "unit": "number",
        "precision": 0,
        "suffix_zh": "分",
        "suffix_en": "pts"
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "Graham",
          "質量",
          "價值"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-piotroski-f-score",
          "valuation-graham-value"
        ]
      },
      "interpretation": {
        "standard_zh": "分數越高代表同時符合更多格雷厄姆式價值與品質條件；8 分為全數符合。",
        "standard_en": "A higher score means more Graham-style value and quality conditions are met; 8 means all are met.",
        "short_term_zh": "分數改善短期可能支持價值+質量交叉策略。",
        "short_term_en": "A rising score can support value-plus-quality screen strategies short term.",
        "long_term_zh": "長期需配合盈利質量與負債結構；高分不保證未來回報。",
        "long_term_en": "Long-run analysis needs earnings quality and debt structure; a high score does not guarantee future returns."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Graham G-Score",
          "label_zh": "格雷厄姆價值品質評分",
          "label_en": "Graham G-Score",
          "definition_zh": "Graham G-Score 以八項價值品質條件評分：五年盈利、五年派息、EPS 增長、負債權益比低於 1、流動比率高於 2、每股淨資產為正、PE 低於 15、PB 低於 1.5。",
          "definition_en": "Graham G-Score scores eight value-quality criteria: five-year positive earnings, five-year dividends, positive EPS growth, debt-to-equity below 1, current ratio above 2, positive book value per share, P/E below 15, and P/B below 1.5."
        }
      ]
    },
    {
      "id": "general-gross-margin",
      "slug": "gross-margin",
      "name_zh": "毛利率 · Gross profit margin",
      "name_en": "Gross margin",
      "abbr": "GPM",
      "title_zh": "毛利率 · Gross profit margin",
      "title_en": "Gross margin",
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
      "status": "active",
      "interpretation": {
        "standard_zh": "沒有跨行業通用閾值；20% 以下偏低、20%–40% 中等、40% 以上較高僅作粗略參考，需與同業比較。",
        "standard_en": "There is no cross-industry threshold; below 20% low, 20%–40% moderate, and above 40% high is only a rough guide and needs peer comparison.",
        "short_term_zh": "毛利率上升短期改善毛利與盈利彈性；下降可能來自售價、產品組合或營業成本變化。",
        "short_term_en": "Rising gross margin can quickly improve gross profit and earnings sensitivity; a decline may come from pricing, product mix, or COGS.",
        "long_term_zh": "長期毛利率優勢需有定價能力與成本結構支撐；會計分類差異會影響比較。",
        "long_term_en": "A long-run margin advantage needs pricing power and a supporting expense structure; classification differences affect comparison."
      },
      "key_terms": [
        {
          "term": "COGS",
          "label_zh": "銷貨成本",
          "label_en": "COGS",
          "definition_zh": "直接與產品銷售相關的營業支出。",
          "definition_en": "Direct operating expense tied to goods sold."
        }
      ],
      "industry_thresholds": [
        {
          "industry_zh": "銀行業",
          "industry_en": "Banking",
          "range_zh": "不適用",
          "range_en": "Not meaningful",
          "note_zh": "銀行看淨息差 NIM，而非毛利率。",
          "note_en": "Banks use net interest margin rather than gross margin."
        },
        {
          "industry_zh": "能源與公用事業",
          "industry_en": "Energy & utilities",
          "range_zh": "20%–40%",
          "range_en": "20%–40%",
          "note_zh": "燃料、監管與電價機制會影響。",
          "note_en": "Fuel, regulation, and tariff mechanisms matter."
        },
        {
          "industry_zh": "房地產",
          "industry_en": "Real estate",
          "range_zh": "20%–35%",
          "range_en": "20%–35%",
          "note_zh": "項目結轉與土地成本會影響。",
          "note_en": "Project recognition and land expense matter."
        },
        {
          "industry_zh": "製造業",
          "industry_en": "Manufacturing",
          "range_zh": "15%–30%",
          "range_en": "15%–30%",
          "note_zh": "原材料與規模經濟會影響。",
          "note_en": "Raw materials and scale matter."
        },
        {
          "industry_zh": "消費零售",
          "industry_en": "Consumer & retail",
          "range_zh": "20%–40%",
          "range_en": "20%–40%",
          "note_zh": "折扣、產品組合與渠道會影響。",
          "note_en": "Discounts, product mix, and channels matter."
        },
        {
          "industry_zh": "科技與 SaaS",
          "industry_en": "Technology & SaaS",
          "range_zh": "70%–85%",
          "range_en": "70%–85%",
          "note_zh": "軟件與訂閱收入通常有較高毛利。",
          "note_en": "Software and subscription revenue often carries higher gross margin."
        }
      ]
    },
    {
      "id": "general-growth-acceleration",
      "slug": "growth-acceleration",
      "name_zh": "業績增速加速度 · Growth acceleration",
      "name_en": "Growth acceleration",
      "abbr": "Growth acceleration",
      "title_zh": "業績增速加速度 · Growth acceleration",
      "title_en": "Growth acceleration",
      "subtitle_zh": "季度 · 增速的二階變化",
      "subtitle_en": "Quarterly · second-order growth change",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "growth"
      ],
      "frequency": "quarterly",
      "definition_zh": "業績增速加速度以本期增速減上期增速，捕捉「增速在加快」的二階變化。",
      "definition_en": "Growth acceleration subtracts prior growth from current growth to capture second-order acceleration.",
      "inputs": [
        {
          "key": "current_growth",
          "label_zh": "本期增速",
          "label_en": "Current growth",
          "unit": "percent",
          "placeholder_zh": "例如 20",
          "placeholder_en": "e.g. 20",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "prior_growth",
          "label_zh": "上期增速",
          "label_en": "Prior growth",
          "unit": "percent",
          "placeholder_zh": "例如 15",
          "placeholder_en": "e.g. 15",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "current_growth - prior_growth",
        "latex": "current\\_growth - prior\\_growth",
        "logic_desc_zh": "以本期增速減上期增速。",
        "logic_desc_en": "Subtract prior growth from current growth.",
        "edge_cases_zh": "增速口徑需一致；負值代表趨緩。",
        "edge_cases_en": "Growth definitions must match; negative means deceleration."
      },
      "output": {
        "unit": "number",
        "precision": 2,
        "suffix_zh": "個百分點",
        "suffix_en": "pp"
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "成長加速度",
          "趨勢"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-operating-profit-growth",
          "general-revenue-growth"
        ]
      },
      "interpretation": {
        "standard_zh": "正值代表增速加快，負值代表趨緩；不能只看增速正負。",
        "standard_en": "Positive means accelerating and negative decelerating; a positive growth rate alone is not enough.",
        "short_term_zh": "加速度轉正短期可能帶來盈利上修；轉負則下修風險。",
        "short_term_en": "Acceleration turning positive can trigger earnings upgrades; turning negative raises downgrade risk.",
        "long_term_zh": "長期需看持續性；單季加速度可能受季節性與基期影響。",
        "long_term_en": "Long-run analysis needs persistence; single-quarter acceleration is affected by seasonality and base effects."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Growth acceleration",
          "label_zh": "業績增速加速度",
          "label_en": "Growth acceleration",
          "definition_zh": "業績增速加速度以本期增速減上期增速，捕捉「增速在加快」的二階變化。",
          "definition_en": "Growth acceleration subtracts prior growth from current growth to capture second-order acceleration."
        }
      ]
    },
    {
      "id": "general-interest-bearing-debt-ratio",
      "slug": "interest-bearing-debt-ratio",
      "name_zh": "有息負債率 · Interest-bearing debt ratio",
      "name_en": "Interest-bearing debt ratio",
      "abbr": "Interest-bearing debt ratio",
      "title_zh": "有息負債率 · Interest-bearing debt ratio",
      "title_en": "Interest-bearing debt ratio",
      "subtitle_zh": "季度 · 有息債務相對總資產",
      "subtitle_en": "Quarterly · interest-bearing debt relative to assets",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "solvency"
      ],
      "frequency": "quarterly",
      "definition_zh": "有息負債率以有息債務除以總資產，剔除經營性負債，較能反映融資壓力。",
      "definition_en": "The interest-bearing debt ratio divides interest-bearing debt by total assets, excluding operating liabilities to better reflect financing pressure.",
      "inputs": [
        {
          "key": "interest_bearing_debt",
          "label_zh": "有息債務",
          "label_en": "Interest-bearing debt",
          "unit": "currency",
          "placeholder_zh": "例如 150",
          "placeholder_en": "e.g. 150",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "total_assets",
          "label_zh": "總資產",
          "label_en": "Total assets",
          "unit": "currency",
          "placeholder_zh": "例如 500",
          "placeholder_en": "e.g. 500",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "interest_bearing_debt / total_assets * 100",
        "latex": "interest\\_bearing\\_debt  \\div  total\\_assets  \\times  100",
        "logic_desc_zh": "以有息債務除以總資產，再乘以 100。",
        "logic_desc_en": "Divide interest-bearing debt by total assets and multiply by 100.",
        "edge_cases_zh": "總資產不可為零；需確認租賃與可轉債是否計入。",
        "edge_cases_en": "Total assets must not be zero; confirm whether leases and convertible bonds are included."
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
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "有息負債率",
          "財務槓桿"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-debt-to-asset",
          "general-total-debt-ebitda"
        ]
      },
      "interpretation": {
        "standard_zh": "一般以 20% 以下為較保守、20%–40% 為中等、40% 以上為較高；行業差異大。",
        "standard_en": "Below 20% is generally conservative, 20%–40% moderate, and above 40% higher; industry differences are large.",
        "short_term_zh": "比率上升短期提高融資壓力；下降則改善。",
        "short_term_en": "A rising ratio increases short-term financing pressure; a decline improves it.",
        "long_term_zh": "長期需看債務期限與利率；高比率在再融資時更敏感。",
        "long_term_en": "Long-run analysis needs maturities and rates; high ratios are more sensitive to refinancing."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Interest-bearing debt ratio",
          "label_zh": "有息負債率",
          "label_en": "Interest-bearing debt ratio",
          "definition_zh": "有息負債率以有息債務除以總資產，剔除經營性負債，較能反映融資壓力。",
          "definition_en": "The interest-bearing debt ratio divides interest-bearing debt by total assets, excluding operating liabilities to better reflect financing pressure."
        }
      ]
    },
    {
      "id": "general-interest-coverage",
      "slug": "interest-coverage",
      "name_zh": "利息保障倍數 · Interest coverage",
      "name_en": "Interest coverage",
      "abbr": "Interest coverage",
      "title_zh": "利息保障倍數 · Interest coverage",
      "title_en": "Interest coverage",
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
      "status": "active",
      "interpretation": {
        "standard_zh": "一般以 1.5 倍以下偏弱、1.5–3 倍中等、3 倍以上較寬裕作粗略參考。",
        "standard_en": "A rough guide is below 1.5× weak, 1.5×–3× moderate, and above 3× comfortable.",
        "short_term_zh": "覆蓋倍數下降短期增加利息支付壓力；上升則提高抗風險能力。",
        "short_term_en": "A lower coverage ratio can quickly increase interest-payment pressure; a higher one improves resilience.",
        "long_term_zh": "長期覆蓋倍數需配合利率與債務到期結構；一次性收益會影響分子。",
        "long_term_en": "Long-run coverage should be read with rates and debt maturities; one-off gains affect the numerator."
      },
      "key_terms": [
        {
          "term": "EBIT",
          "label_zh": "息稅前利潤",
          "label_en": "Earnings before interest and taxes",
          "definition_zh": "扣除利息與稅項前的經營利潤。",
          "definition_en": "Operating profit before interest and taxes."
        }
      ],
      "industry_thresholds": [
        {
          "industry_zh": "銀行業",
          "industry_en": "Banking",
          "range_zh": "不適用",
          "range_en": "Not meaningful",
          "note_zh": "利息是銀行核心業務，不能看一般利息保障倍數。",
          "note_en": "Interest is a core banking business, so a general coverage ratio is not meaningful."
        },
        {
          "industry_zh": "能源與公用事業",
          "industry_en": "Energy & utilities",
          "range_zh": "2.5–4.0×",
          "range_en": "2.5–4.0×",
          "note_zh": "穩定但高負債。",
          "note_en": "Stable but highly leveraged."
        },
        {
          "industry_zh": "房地產",
          "industry_en": "Real estate",
          "range_zh": "3.0–5.0×",
          "range_en": "3.0–5.0×",
          "note_zh": "項目周期與利率敏感度會影響。",
          "note_en": "Project cycles and rate sensitivity matter."
        },
        {
          "industry_zh": "製造業",
          "industry_en": "Manufacturing",
          "range_zh": "5.0–10.0×",
          "range_en": "5.0–10.0×",
          "note_zh": "盈利波動與負債水平會影響。",
          "note_en": "Earnings volatility and debt levels matter."
        },
        {
          "industry_zh": "消費零售",
          "industry_en": "Consumer & retail",
          "range_zh": "4.0–8.0×",
          "range_en": "4.0–8.0×",
          "note_zh": "租賃利息會拉低倍數。",
          "note_en": "Lease interest lowers coverage."
        },
        {
          "industry_zh": "科技與 SaaS",
          "industry_en": "Technology & SaaS",
          "range_zh": "10.0×+",
          "range_en": "10.0×+",
          "note_zh": "不少公司負債低或無債務。",
          "note_en": "Many companies carry little or no debt."
        }
      ]
    },
    {
      "id": "general-inventory-turnover",
      "slug": "inventory-turnover",
      "name_zh": "存貨周轉率 · Inventory turnover",
      "name_en": "Inventory turnover",
      "abbr": "Inventory turnover",
      "title_zh": "存貨周轉率 · Inventory turnover",
      "title_en": "Inventory turnover",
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
      "status": "active",
      "interpretation": {
        "standard_zh": "沒有跨行業通用閾值；3 次以下偏低、3–8 次中等、8 次以上較快僅作粗略參考。",
        "standard_en": "There is no cross-industry threshold; below 3× low, 3×–8× moderate, and above 8× fast is only a rough guide.",
        "short_term_zh": "周轉率上升短期改善現金流與存貨效率；下降可能反映需求轉弱或存貨積壓。",
        "short_term_en": "Faster turnover can quickly improve cash flow and inventory efficiency; a decline may reflect weaker demand or inventory build-up.",
        "long_term_zh": "長期周轉率需與毛利率及產品周期一起看；存貨計價方式會影響比較。",
        "long_term_en": "Long-run turnover should be read with margins and product cycles; inventory valuation methods affect comparison."
      },
      "key_terms": [
        {
          "term": "COGS",
          "label_zh": "銷貨成本",
          "label_en": "COGS",
          "definition_zh": "直接與產品銷售相關的營業支出。",
          "definition_en": "Direct operating expense tied to goods sold."
        }
      ],
      "industry_thresholds": [
        {
          "industry_zh": "銀行業",
          "industry_en": "Banking",
          "range_zh": "不適用",
          "range_en": "Not applicable",
          "note_zh": "銀行沒有實體存貨。",
          "note_en": "Banks have no physical inventory."
        },
        {
          "industry_zh": "能源與公用事業",
          "industry_en": "Energy & utilities",
          "range_zh": "不適用",
          "range_en": "Not applicable",
          "note_zh": "公用事業通常沒有存貨周轉概念。",
          "note_en": "Utilities generally do not report inventory turnover."
        },
        {
          "industry_zh": "房地產",
          "industry_en": "Real estate",
          "range_zh": "低；不以倍數",
          "range_en": "Low; use days",
          "note_zh": "開發周期長，宜看存貨去化與項目進度。",
          "note_en": "Development cycles are long; use inventory clearing and project progress."
        },
        {
          "industry_zh": "製造業",
          "industry_en": "Manufacturing",
          "range_zh": "4–8×",
          "range_en": "4–8×",
          "note_zh": "行業差異大，原材料與製成品結構會影響。",
          "note_en": "Wide industry variation; raw-material and finished-goods mix matter."
        },
        {
          "industry_zh": "消費零售",
          "industry_en": "Consumer & retail",
          "range_zh": "6–12×",
          "range_en": "6–12×",
          "note_zh": "生鮮與快時尚較高，耐用品較低。",
          "note_en": "Fresh food and fast fashion turn faster; durables turn slower."
        },
        {
          "industry_zh": "科技與 SaaS",
          "industry_en": "Technology & SaaS",
          "range_zh": "不適用",
          "range_en": "Not applicable",
          "note_zh": "通常沒有實體存貨。",
          "note_en": "Usually no physical inventory."
        }
      ]
    },
    {
      "id": "general-inventory-turnover-change",
      "slug": "inventory-turnover-change",
      "name_zh": "存貨周轉率變動 · INVTD",
      "name_en": "INVTD · Inventory turnover change",
      "abbr": "INVTD",
      "title_zh": "存貨周轉率變動 · INVTD",
      "title_en": "INVTD · Inventory turnover change",
      "subtitle_zh": "季度 · 存貨效率邊際變化",
      "subtitle_en": "Quarterly · marginal inventory efficiency change",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "operation"
      ],
      "frequency": "quarterly",
      "definition_zh": "INVTD 以本期存貨周轉率減上期值，觀察存貨效率的邊際變化。",
      "definition_en": "INVTD subtracts prior inventory turnover from the current value to observe marginal inventory efficiency change.",
      "inputs": [
        {
          "key": "inventory_turnover_current",
          "label_zh": "本期存貨周轉率",
          "label_en": "Current inventory turnover",
          "unit": "times",
          "placeholder_zh": "例如 6",
          "placeholder_en": "e.g. 6",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "inventory_turnover_prior",
          "label_zh": "上期存貨周轉率",
          "label_en": "Prior inventory turnover",
          "unit": "times",
          "placeholder_zh": "例如 5.5",
          "placeholder_en": "e.g. 5.5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "inventory_turnover_current - inventory_turnover_prior",
        "latex": "inventory\\_turnover\\_current - inventory\\_turnover\\_prior",
        "logic_desc_zh": "以本期存貨周轉率減上期值。",
        "logic_desc_en": "Subtract prior inventory turnover from the current value.",
        "edge_cases_zh": "兩期口徑需一致；正值代表改善。",
        "edge_cases_en": "Both periods must use the same basis; positive means improvement."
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
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "INVTD",
          "存貨周轉"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-inventory-turnover",
          "general-days-inventory"
        ]
      },
      "interpretation": {
        "standard_zh": "正值代表存貨效率改善，負值代表惡化。",
        "standard_en": "Positive means improving inventory efficiency; negative means deterioration.",
        "short_term_zh": "改善短期可能釋放現金；惡化可能佔用現金。",
        "short_term_en": "Improvement can free cash; deterioration can tie up cash.",
        "long_term_zh": "長期需看需求與存貨結構；存貨周轉改善不一定代表利潤改善。",
        "long_term_en": "Long-run analysis needs demand and inventory mix; faster turnover need not improve profit."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "INVTD",
          "label_zh": "存貨周轉率變動",
          "label_en": "Inventory turnover change",
          "definition_zh": "INVTD 以本期存貨周轉率減上期值，觀察存貨效率的邊際變化。",
          "definition_en": "INVTD subtracts prior inventory turnover from the current value to observe marginal inventory efficiency change."
        }
      ]
    },
    {
      "id": "general-net-margin",
      "slug": "net-margin",
      "name_zh": "淨利率 · Net profit margin",
      "name_en": "Net margin",
      "abbr": "NPM",
      "title_zh": "淨利率 · Net profit margin",
      "title_en": "Net margin",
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
      "status": "active",
      "interpretation": {
        "standard_zh": "一般以 5% 以下偏低、5%–15% 中等、15% 以上較高作粗略參考；行業與商業模式差異很大。",
        "standard_en": "A rough guide is below 5% low, 5%–15% moderate, and above 15% high; industries and business models differ widely.",
        "short_term_zh": "淨利率上升短期推動盈利與估值預期；下降可能來自毛利、費用或稅項變化。",
        "short_term_en": "Rising net margin can quickly lift earnings and valuation expectations; a decline may reflect gross profit, expenses, or taxes.",
        "long_term_zh": "長期淨利率需觀察費用控制與一次性項目；高利潤率可能吸引競爭。",
        "long_term_en": "Long-run net margin requires watching expense discipline and one-off items; high margins can attract competition."
      },
      "industry_thresholds": [
        {
          "industry_zh": "銀行業",
          "industry_en": "Banking",
          "range_zh": "20%–35%",
          "range_en": "20%–35%",
          "note_zh": "撥備與利息會影響，通常更常看 ROA/ROE。",
          "note_en": "Provisions and interest matter; ROA/ROE are usually more relevant."
        },
        {
          "industry_zh": "能源與公用事業",
          "industry_en": "Energy & utilities",
          "range_zh": "10%–20%",
          "range_en": "10%–20%",
          "note_zh": "資本開支與監管回報會影響。",
          "note_en": "Capital spending and regulated returns matter."
        },
        {
          "industry_zh": "房地產",
          "industry_en": "Real estate",
          "range_zh": "5%–15%",
          "range_en": "5%–15%",
          "note_zh": "利息資本化與項目結轉會影響。",
          "note_en": "Capitalised interest and project recognition matter."
        },
        {
          "industry_zh": "製造業",
          "industry_en": "Manufacturing",
          "range_zh": "5%–10%",
          "range_en": "5%–10%",
          "note_zh": "規模、價格與自動化程度會影響。",
          "note_en": "Scale, pricing, and automation matter."
        },
        {
          "industry_zh": "消費零售",
          "industry_en": "Consumer & retail",
          "range_zh": "2%–8%",
          "range_en": "2%–8%",
          "note_zh": "薄利多銷，周轉與費用控制重要。",
          "note_en": "Low-margin, high-volume models need turnover and expense control."
        },
        {
          "industry_zh": "科技與 SaaS",
          "industry_en": "Technology & SaaS",
          "range_zh": "10%–25%",
          "range_en": "10%–25%",
          "note_zh": "成熟期水平；高增長期可能虧損。",
          "note_en": "Mature-stage levels; high-growth companies may be loss-making."
        }
      ]
    },
    {
      "id": "general-net-operating-cycle",
      "slug": "net-operating-cycle",
      "name_zh": "淨營業周期 · Net operating cycle",
      "name_en": "Net operating cycle",
      "abbr": "Net operating cycle",
      "title_zh": "淨營業周期 · Net operating cycle",
      "title_en": "Net operating cycle",
      "subtitle_zh": "季度 · 扣除應付賬款後的周期",
      "subtitle_en": "Quarterly · cycle after payables",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "operation"
      ],
      "frequency": "quarterly",
      "definition_zh": "淨營業周期以存貨天數加應收天數減應付天數；負值代表公司佔用供應商資金。",
      "definition_en": "The net operating cycle adds inventory and receivables days and subtracts payables days; a negative value means the company uses supplier funds.",
      "inputs": [
        {
          "key": "inventory_days",
          "label_zh": "存貨周轉天數",
          "label_en": "Days inventory",
          "unit": "number",
          "placeholder_zh": "例如 60",
          "placeholder_en": "e.g. 60",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "receivables_days",
          "label_zh": "應收周轉天數",
          "label_en": "Days sales outstanding",
          "unit": "number",
          "placeholder_zh": "例如 40",
          "placeholder_en": "e.g. 40",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "payables_days",
          "label_zh": "應付周轉天數",
          "label_en": "Days payables outstanding",
          "unit": "number",
          "placeholder_zh": "例如 50",
          "placeholder_en": "e.g. 50",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "inventory_days + receivables_days - payables_days",
        "latex": "inventory\\_days + receivables\\_days - payables\\_days",
        "logic_desc_zh": "以存貨天數加應收天數，再減應付天數。",
        "logic_desc_en": "Add inventory and receivables days, then subtract payables days.",
        "edge_cases_zh": "三項需使用同一期間與同一營業收入基礎。",
        "edge_cases_en": "All three must use the same period and revenue basis."
      },
      "output": {
        "unit": "number",
        "precision": 1,
        "suffix_zh": "天",
        "suffix_en": "days"
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "淨營業周期",
          "現金轉換周期"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-operating-cycle",
          "general-days-inventory"
        ]
      },
      "interpretation": {
        "standard_zh": "越短越好；負值可能是產業話語權的表現，但需注意過度佔用供應商。",
        "standard_en": "Shorter is better; a negative value can signal bargaining power but may overuse suppliers.",
        "short_term_zh": "周期縮短短期改善現金；延長則佔用現金。",
        "short_term_en": "A shorter cycle frees cash short term; a longer one ties it up.",
        "long_term_zh": "長期需看供應鏈關係與信用成本；過度壓縮應付可能傷害供應穩定。",
        "long_term_en": "Long-run analysis needs supplier relations and financing expense; stretching payables can hurt supply stability."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Net operating cycle",
          "label_zh": "淨營業周期",
          "label_en": "Net operating cycle",
          "definition_zh": "淨營業周期以存貨天數加應收天數減應付天數；負值代表公司佔用供應商資金。",
          "definition_en": "The net operating cycle adds inventory and receivables days and subtracts payables days; a negative value means the company uses supplier funds."
        }
      ]
    },
    {
      "id": "general-net-profit-growth",
      "slug": "net-profit-growth",
      "name_zh": "淨利潤增長率 · Net profit growth",
      "name_en": "Net profit growth",
      "abbr": "Net profit growth",
      "title_zh": "淨利潤增長率 · Net profit growth",
      "title_en": "Net profit growth",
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
      "status": "active",
      "interpretation": {
        "standard_zh": "一般以 0% 以下為衰退、0%–10% 為中等、10% 以上為較高成長；低基期與一次性項目會扭曲比率。",
        "standard_en": "A rough guide is below 0% decline, 0%–10% moderate growth, and above 10% high growth; a low base and one-off items can distort the rate.",
        "short_term_zh": "淨利潤增長加速短期推升盈利預期；放緩或轉負可能壓抑估值。",
        "short_term_en": "Accelerating net profit can quickly lift earnings expectations; a slowdown or negative turn can weigh on valuation.",
        "long_term_zh": "長期盈利增長需與收入及現金流匹配；會計利潤與現金流的缺口值得留意。",
        "long_term_en": "Long-run profit growth should be read with revenue and cash flow; gaps between accounting profit and cash generation matter."
      }
    },
    {
      "id": "general-ocf-per-share",
      "slug": "ocf-per-share",
      "name_zh": "每股經營現金流 · OCF/share",
      "name_en": "OCF per share",
      "abbr": "OCF/share",
      "title_zh": "每股經營現金流 · OCF/share",
      "title_en": "OCF per share",
      "subtitle_zh": "季度 · 每股現金流支撐",
      "subtitle_en": "Quarterly · cash-flow support per share",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "per_share"
      ],
      "frequency": "quarterly",
      "definition_zh": "每股經營現金流以經營現金流除以總股數，與 EPS 對照可判斷每股盈利的現金支撐。",
      "definition_en": "Operating cash flow per share divides operating cash flow by total shares and can be compared with EPS to check cash support.",
      "inputs": [
        {
          "key": "operating_cash_flow",
          "label_zh": "經營現金流",
          "label_en": "Operating cash flow",
          "unit": "currency",
          "placeholder_zh": "例如 120,000,000",
          "placeholder_en": "e.g. 120,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "total_shares",
          "label_zh": "總股數",
          "label_en": "Total shares",
          "unit": "number",
          "placeholder_zh": "例如 100,000,000",
          "placeholder_en": "e.g. 100,000,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "operating_cash_flow / total_shares",
        "latex": "operating\\_cash\\_flow  \\div  total\\_shares",
        "logic_desc_zh": "以經營現金流除以總股數。",
        "logic_desc_en": "Divide operating cash flow by total shares.",
        "edge_cases_zh": "總股數不可為零。",
        "edge_cases_en": "Total shares must not be zero."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "每股經營現金流",
          "現金流"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-basic-eps",
          "general-ocf-to-net-income"
        ]
      },
      "interpretation": {
        "standard_zh": "與 EPS 比較，若每股現金流持續高於 EPS，盈利含金量較好。",
        "standard_en": "Compared with EPS, a persistently higher cash flow per share indicates better earnings cash conversion.",
        "short_term_zh": "每股現金流改善短期可能支持派息與回購。",
        "short_term_en": "Improving cash flow per share can support dividends and buybacks short term.",
        "long_term_zh": "長期需看資本開支與股本變化；高每股現金流未必可持續。",
        "long_term_en": "Long-run analysis needs capital spending and share count; high cash flow per share may not be sustainable."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "OCF/share",
          "label_zh": "每股經營現金流",
          "label_en": "Operating cash flow per share",
          "definition_zh": "每股經營現金流以經營現金流除以總股數，與 EPS 對照可判斷每股盈利的現金支撐。",
          "definition_en": "Operating cash flow per share divides operating cash flow by total shares and can be compared with EPS to check cash support."
        }
      ]
    },
    {
      "id": "general-ocf-to-net-income",
      "slug": "ocf-to-net-income",
      "name_zh": "經營現金流／淨利潤 · OCF/NP",
      "name_en": "OCF / Net income",
      "abbr": "OCF/NP",
      "title_zh": "經營現金流／淨利潤 · OCF/NP",
      "title_en": "OCF / Net income",
      "subtitle_zh": "季度 · 利潤含金量",
      "subtitle_en": "Quarterly · earnings cash conversion",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "cashflow"
      ],
      "frequency": "quarterly",
      "definition_zh": "OCF/NP 以經營現金流除以淨利潤，檢驗帳面利潤是否轉化為現金。",
      "definition_en": "OCF/NP divides operating cash flow by net income to test whether accounting profit converts into cash.",
      "inputs": [
        {
          "key": "operating_cash_flow",
          "label_zh": "經營現金流",
          "label_en": "Operating cash flow",
          "unit": "currency",
          "placeholder_zh": "例如 120",
          "placeholder_en": "e.g. 120",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "net_income",
          "label_zh": "淨利潤",
          "label_en": "Net income",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "operating_cash_flow / net_income",
        "latex": "operating\\_cash\\_flow  \\div  net\\_income",
        "logic_desc_zh": "以經營現金流除以淨利潤。",
        "logic_desc_en": "Divide operating cash flow by net income.",
        "edge_cases_zh": "淨利潤不可為零；虧損公司比率失去一般比較意義。",
        "edge_cases_en": "Net income must not be zero; the ratio is not comparable for loss-making companies."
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
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "OCF/NP",
          "利潤含金量"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-operating-cashflow",
          "general-accruals-ratio"
        ]
      },
      "interpretation": {
        "standard_zh": "持續高於 1 代表利潤含金量較高；長期低於 1 需留意應計項目與價值陷阱。",
        "standard_en": "Persistently above 1 indicates higher earnings cash conversion; long periods below 1 need attention to accruals and value traps.",
        "short_term_zh": "比率下降短期可能代表現金流落後盈利；上升則改善。",
        "short_term_en": "A falling ratio can mean cash flow lags earnings; a rise improves quality.",
        "long_term_zh": "長期需看商業模式與營運資本變化；高利潤但低現金流的公司風險較高。",
        "long_term_en": "Long-run analysis needs business model and working-capital changes; high profit with weak cash flow is riskier."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "OCF/NP",
          "label_zh": "經營現金流／淨利潤",
          "label_en": "Operating cash flow to net income",
          "definition_zh": "OCF/NP 以經營現金流除以淨利潤，檢驗帳面利潤是否轉化為現金。",
          "definition_en": "OCF/NP divides operating cash flow by net income to test whether accounting profit converts into cash."
        }
      ]
    },
    {
      "id": "general-ocf-to-revenue",
      "slug": "ocf-to-revenue",
      "name_zh": "經營現金流／營業收入 · OCF/Revenue",
      "name_en": "OCF / Revenue",
      "abbr": "OCF/Revenue",
      "title_zh": "經營現金流／營業收入 · OCF/Revenue",
      "title_en": "OCF / Revenue",
      "subtitle_zh": "季度 · 現金流利潤率",
      "subtitle_en": "Quarterly · cash-flow margin",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "cashflow"
      ],
      "frequency": "quarterly",
      "definition_zh": "OCF/Revenue 以經營現金流除以營業收入，衡量現金流利潤率，較不易受應計項目影響。",
      "definition_en": "OCF/Revenue divides operating cash flow by revenue to measure cash-flow margin, which is less affected by accruals.",
      "inputs": [
        {
          "key": "operating_cash_flow",
          "label_zh": "經營現金流",
          "label_en": "Operating cash flow",
          "unit": "currency",
          "placeholder_zh": "例如 120",
          "placeholder_en": "e.g. 120",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "revenue",
          "label_zh": "營業收入",
          "label_en": "Revenue",
          "unit": "currency",
          "placeholder_zh": "例如 1,000",
          "placeholder_en": "e.g. 1,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "operating_cash_flow / revenue * 100",
        "latex": "operating\\_cash\\_flow  \\div  revenue  \\times  100",
        "logic_desc_zh": "以經營現金流除以營業收入，再乘以 100。",
        "logic_desc_en": "Divide operating cash flow by revenue and multiply by 100.",
        "edge_cases_zh": "營業收入不可為零；經營現金流可為負。",
        "edge_cases_en": "Revenue must not be zero; operating cash flow can be negative."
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
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "OCF/Revenue",
          "現金流利潤率"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-net-margin",
          "general-ocf-to-net-income"
        ]
      },
      "interpretation": {
        "standard_zh": "越高代表現金流轉化越好；行業差異大。",
        "standard_en": "Higher means better cash conversion; industry differences are large.",
        "short_term_zh": "比率下降短期可能代表現金流壓力；上升則改善。",
        "short_term_en": "A falling ratio can signal cash-flow pressure; a rise improves it.",
        "long_term_zh": "長期需與淨利率比較；現金流利潤率持續低於淨利率代表應計項目較多。",
        "long_term_en": "Compare with net margin; cash-flow margin persistently below net margin implies higher accruals."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "OCF/Revenue",
          "label_zh": "經營現金流／營業收入",
          "label_en": "Operating cash flow to revenue",
          "definition_zh": "OCF/Revenue 以經營現金流除以營業收入，衡量現金流利潤率，較不易受應計項目影響。",
          "definition_en": "OCF/Revenue divides operating cash flow by revenue to measure cash-flow margin, which is less affected by accruals."
        }
      ]
    },
    {
      "id": "general-ohlson-o-score",
      "slug": "ohlson-o-score",
      "name_zh": "Ohlson O-Score · 破產風險",
      "name_en": "Ohlson O-Score",
      "abbr": "Ohlson O-Score",
      "title_zh": "Ohlson O-Score · 破產風險",
      "title_en": "Ohlson O-Score",
      "subtitle_zh": "季度 · Logit 破產風險模型",
      "subtitle_en": "Quarterly · logit bankruptcy-risk model",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "risk"
      ],
      "frequency": "quarterly",
      "definition_zh": "Ohlson O-Score 以九個財務變數的 logistic 回歸（以 logit 表示）估算破產風險，與 Altman Z-Score 形成互補。",
      "definition_en": "Ohlson O-Score estimates bankruptcy risk with a nine-variable logit model, complementing Altman Z-Score.",
      "inputs": [
        {
          "key": "total_assets",
          "label_zh": "總資產",
          "label_en": "Total assets",
          "unit": "currency",
          "placeholder_zh": "例如 1,000",
          "placeholder_en": "e.g. 1,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "gnp_price_index",
          "label_zh": "GNP 物價指數",
          "label_en": "GNP price-level index",
          "unit": "number",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "total_liabilities",
          "label_zh": "總負債",
          "label_en": "Total liabilities",
          "unit": "currency",
          "placeholder_zh": "例如 400",
          "placeholder_en": "e.g. 400",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "working_capital",
          "label_zh": "營運資金",
          "label_en": "Working capital",
          "unit": "currency",
          "placeholder_zh": "例如 200",
          "placeholder_en": "e.g. 200",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "current_liabilities",
          "label_zh": "流動負債",
          "label_en": "Current liabilities",
          "unit": "currency",
          "placeholder_zh": "例如 150",
          "placeholder_en": "e.g. 150",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "current_assets",
          "label_zh": "流動資產",
          "label_en": "Current assets",
          "unit": "currency",
          "placeholder_zh": "例如 350",
          "placeholder_en": "e.g. 350",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "net_income",
          "label_zh": "淨利潤",
          "label_en": "Net income",
          "unit": "currency",
          "placeholder_zh": "例如 80",
          "placeholder_en": "e.g. 80",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "funds_from_operations",
          "label_zh": "經營資金",
          "label_en": "Funds from operations",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "loss_dummy",
          "label_zh": "虧損標記（0／1）",
          "label_en": "Loss dummy (0/1)",
          "unit": "number",
          "placeholder_zh": "例如 0",
          "placeholder_en": "e.g. 0",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "default_dummy",
          "label_zh": "違約標記（0／1）",
          "label_en": "Default dummy (0/1)",
          "unit": "number",
          "placeholder_zh": "例如 0",
          "placeholder_en": "e.g. 0",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "change_in_net_income",
          "label_zh": "淨利潤變動",
          "label_en": "Change in net income",
          "unit": "currency",
          "placeholder_zh": "例如 10",
          "placeholder_en": "e.g. 10",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "-1.32 - 0.407 * log10(total_assets / gnp_price_index) + 6.03 * total_liabilities / total_assets - 1.43 * working_capital / total_assets + 0.0757 * current_liabilities / current_assets - 2.37 * net_income / total_assets - 1.83 * funds_from_operations / total_liabilities + 0.285 * loss_dummy - 1.72 * default_dummy - 0.521 * change_in_net_income",
        "latex": "-1.32 - 0.407  \\times  log10(total\\_assets  \\div  gnp\\_price\\_index) + 6.03  \\times  total\\_liabilities  \\div  total\\_assets - 1.43  \\times  working\\_capital  \\div  total\\_assets + 0.0757  \\times  current\\_liabilities  \\div  current\\_assets - 2.37  \\times  net\\_income  \\div  total\\_assets - 1.83  \\times  funds\\_from\\_operations  \\div  total\\_liabilities + 0.285  \\times  loss\\_dummy - 1.72  \\times  default\\_dummy - 0.521  \\times  change\\_in\\_net\\_income",
        "logic_desc_zh": "將資產規模、槓桿、流動性、盈利、經營資金、虧損、違約與盈利變動代入原始模型。",
        "logic_desc_en": "Plug assets, leverage, liquidity, profitability, operating funds, loss/default flags, and earnings change into the original model.",
        "edge_cases_zh": "總資產、GNP 指數、總負債與流動資產不可為零；dummy 只可用 0 或 1；模型以 logit 表示，數值越高風險越高。",
        "edge_cases_en": "Total assets, GNP index, total liabilities, and current assets must not be zero; dummies must be 0 or 1; higher logit means higher risk."
      },
      "output": {
        "unit": "number",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "Ohlson",
          "破產風險",
          "綜合評分"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-altman-z-score",
          "general-beneish-m-score"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一門檻；可轉成機率 1/(1+e^−O) 後比較，或以同業分布排序。",
        "standard_en": "No universal cutoff; convert to probability 1/(1+e^-O) or rank within peers.",
        "short_term_zh": "O-Score 上升短期可能提高風險溢價；下降則改善。",
        "short_term_en": "A rising O-Score can raise risk premium short term; a decline improves it.",
        "long_term_zh": "長期需配合現金流與債務到期；模型不是違約的定論。",
        "long_term_en": "Long-run analysis needs cash flow and maturities; the model is not a definitive default prediction."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Ohlson O-Score",
          "label_zh": "Ohlson O-Score",
          "label_en": "Ohlson O-Score",
          "definition_zh": "Ohlson O-Score 以九個財務變數的 logistic 回歸（以 logit 表示）估算破產風險，與 Altman Z-Score 形成互補。",
          "definition_en": "Ohlson O-Score estimates bankruptcy risk with a nine-variable logit model, complementing Altman Z-Score."
        }
      ]
    },
    {
      "id": "general-operating-cashflow",
      "slug": "operating-cashflow",
      "name_zh": "經營活動現金流 · Operating cash flow",
      "name_en": "Operating cash flow",
      "abbr": "CFO",
      "title_zh": "經營活動現金流 · Operating cash flow",
      "title_en": "Operating cash flow",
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
      "status": "active",
      "interpretation": {
        "standard_zh": "沒有單一高低標準；負值、長期低於淨利潤或波動過大都需要進一步檢查。",
        "standard_en": "There is no single threshold; negative values, a persistent gap below net income, or high volatility all deserve a closer look.",
        "short_term_zh": "經營現金流轉弱短期可能限制投資與股利；轉強則提高現金彈性。",
        "short_term_en": "Weaker operating cash flow can quickly constrain investment and dividends; stronger cash flow adds flexibility.",
        "long_term_zh": "長期經營現金流應與淨利潤及營運資金變化匹配；會計利潤不等於現金。",
        "long_term_en": "Long-run operating cash flow should match net income and working-capital changes; accounting profit is not cash."
      },
      "key_terms": [
        {
          "term": "CFO",
          "label_zh": "經營活動現金流",
          "label_en": "Cash flow from operations",
          "definition_zh": "企業日常經營產生的現金流。",
          "definition_en": "Cash generated by a company daily operations."
        }
      ]
    },
    {
      "id": "general-operating-cycle",
      "slug": "operating-cycle",
      "name_zh": "營業周期 · Operating cycle",
      "name_en": "Operating cycle",
      "abbr": "Operating cycle",
      "title_zh": "營業周期 · Operating cycle",
      "title_en": "Operating cycle",
      "subtitle_zh": "季度 · 存貨與應收合計天數",
      "subtitle_en": "Quarterly · inventory plus receivables days",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "operation"
      ],
      "frequency": "quarterly",
      "definition_zh": "營業周期以存貨周轉天數加應收周轉天數，衡量從存貨到收回現金的天數。",
      "definition_en": "The operating cycle adds days inventory and days sales outstanding to measure the time from inventory to cash collection.",
      "inputs": [
        {
          "key": "inventory_days",
          "label_zh": "存貨周轉天數",
          "label_en": "Days inventory",
          "unit": "number",
          "placeholder_zh": "例如 60",
          "placeholder_en": "e.g. 60",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "receivables_days",
          "label_zh": "應收周轉天數",
          "label_en": "Days sales outstanding",
          "unit": "number",
          "placeholder_zh": "例如 40",
          "placeholder_en": "e.g. 40",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "inventory_days + receivables_days",
        "latex": "inventory\\_days + receivables\\_days",
        "logic_desc_zh": "以存貨周轉天數加應收周轉天數。",
        "logic_desc_en": "Add days inventory and days sales outstanding.",
        "edge_cases_zh": "兩項需使用同一期間與同一營業收入基礎。",
        "edge_cases_en": "Both must use the same period and revenue basis."
      },
      "output": {
        "unit": "number",
        "precision": 1,
        "suffix_zh": "天",
        "suffix_en": "days"
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "營業周期",
          "營運資本"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-days-inventory",
          "general-days-sales-outstanding",
          "general-net-operating-cycle"
        ]
      },
      "interpretation": {
        "standard_zh": "越短代表營運資本效率越好；行業差異大。",
        "standard_en": "Shorter is more efficient; industry differences are large.",
        "short_term_zh": "周期延長短期佔用現金；縮短則改善。",
        "short_term_en": "A longer cycle ties up cash short term; a shorter one improves it.",
        "long_term_zh": "長期需看應付與成長；周期延長可能反映需求或信用惡化。",
        "long_term_en": "Long-run analysis needs payables and growth; a longer cycle may reflect weaker demand or payment terms."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Operating cycle",
          "label_zh": "營業周期",
          "label_en": "Operating cycle",
          "definition_zh": "營業周期以存貨周轉天數加應收周轉天數，衡量從存貨到收回現金的天數。",
          "definition_en": "The operating cycle adds days inventory and days sales outstanding to measure the time from inventory to cash collection."
        }
      ]
    },
    {
      "id": "general-operating-profit-growth",
      "slug": "operating-profit-growth",
      "name_zh": "營業利潤增速 · Operating profit growth",
      "name_en": "Operating profit growth",
      "abbr": "Operating profit growth",
      "title_zh": "營業利潤增速 · Operating profit growth",
      "title_en": "Operating profit growth",
      "subtitle_zh": "季度 · 核心經營成長",
      "subtitle_en": "Quarterly · core operating growth",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "growth"
      ],
      "frequency": "quarterly",
      "definition_zh": "營業利潤增速衡量核心經營利潤的同比變化，剔除投資收益與營業外收支。",
      "definition_en": "Operating profit growth measures the year-over-year change in core operating profit, excluding investment income and non-operating items.",
      "inputs": [
        {
          "key": "operating_profit_current",
          "label_zh": "本期營業利潤",
          "label_en": "Current operating profit",
          "unit": "currency",
          "placeholder_zh": "例如 120",
          "placeholder_en": "e.g. 120",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "operating_profit_prior",
          "label_zh": "上期營業利潤",
          "label_en": "Prior operating profit",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(operating_profit_current / operating_profit_prior - 1) * 100",
        "latex": "(operating\\_profit\\_current  \\div  operating\\_profit\\_prior - 1)  \\times  100",
        "logic_desc_zh": "以本期營業利潤除以上期，減一後乘以 100。",
        "logic_desc_en": "Divide current by prior operating profit, subtract one, and multiply by 100.",
        "edge_cases_zh": "上期營業利潤不可為零；負值基期會使增速方向失真。",
        "edge_cases_en": "Prior operating profit must not be zero; a negative base distorts growth."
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
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "營業利潤",
          "成長"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-net-profit-growth",
          "general-revenue-growth"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一標準；與營收增速與利潤率一起看，高於營收增速代表經營槓桿改善。",
        "standard_en": "No universal threshold; compare with revenue growth and margins; growth above revenue indicates improving operating leverage.",
        "short_term_zh": "增速加快短期可能支持盈利預期；放緩則相反。",
        "short_term_en": "Accelerating growth can support earnings expectations; slowing works in reverse.",
        "long_term_zh": "長期需看可持續性與再投資；高增速可能來自低基期。",
        "long_term_en": "Long-run analysis needs durability and reinvestment; high growth can come from a low base."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Operating profit growth",
          "label_zh": "營業利潤增速",
          "label_en": "Operating profit growth",
          "definition_zh": "營業利潤增速衡量核心經營利潤的同比變化，剔除投資收益與營業外收支。",
          "definition_en": "Operating profit growth measures the year-over-year change in core operating profit, excluding investment income and non-operating items."
        }
      ]
    },
    {
      "id": "general-piotroski-f-score",
      "slug": "piotroski-f-score",
      "name_zh": "Piotroski F-Score · 財務品質評分",
      "name_en": "Piotroski F-Score · Financial quality score",
      "abbr": "F-Score",
      "title_zh": "Piotroski F-Score · 財務品質評分",
      "title_en": "Piotroski F-Score · Financial quality score",
      "subtitle_zh": "季度 · 九項基本面訊號",
      "subtitle_en": "Quarterly · nine fundamental signals",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "quality"
      ],
      "frequency": "quarterly",
      "definition_zh": "Piotroski F-Score 以盈利、槓桿、流動性與營運效率的九項二元訊號加總，將財務品質壓縮為 0 到 9 分。",
      "definition_en": "The Piotroski F-Score sums nine binary signals across profitability, leverage, liquidity, and operating efficiency into a score from 0 to 9.",
      "inputs": [
        {
          "key": "roa_current",
          "label_zh": "本期 ROA",
          "label_en": "Current ROA",
          "unit": "percent",
          "placeholder_zh": "例如 5",
          "placeholder_en": "e.g. 5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "roa_prior",
          "label_zh": "上期 ROA",
          "label_en": "Prior ROA",
          "unit": "percent",
          "placeholder_zh": "例如 4",
          "placeholder_en": "e.g. 4",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "cfo_current",
          "label_zh": "本期經營現金流",
          "label_en": "Current operating cash flow",
          "unit": "currency",
          "placeholder_zh": "例如 120,000,000",
          "placeholder_en": "e.g. 120,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "net_income_current",
          "label_zh": "本期淨利潤",
          "label_en": "Current net income",
          "unit": "currency",
          "placeholder_zh": "例如 100,000,000",
          "placeholder_en": "e.g. 100,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "leverage_current",
          "label_zh": "本期資產負債率",
          "label_en": "Current debt-to-assets ratio",
          "unit": "percent",
          "placeholder_zh": "例如 45",
          "placeholder_en": "e.g. 45",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "leverage_prior",
          "label_zh": "上期資產負債率",
          "label_en": "Prior debt-to-assets ratio",
          "unit": "percent",
          "placeholder_zh": "例如 50",
          "placeholder_en": "e.g. 50",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "current_ratio_current",
          "label_zh": "本期流動比率",
          "label_en": "Current current ratio",
          "unit": "times",
          "placeholder_zh": "例如 1.5",
          "placeholder_en": "e.g. 1.5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "current_ratio_prior",
          "label_zh": "上期流動比率",
          "label_en": "Prior current ratio",
          "unit": "times",
          "placeholder_zh": "例如 1.3",
          "placeholder_en": "e.g. 1.3",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "shares_current",
          "label_zh": "本期流通股數",
          "label_en": "Current shares outstanding",
          "unit": "number",
          "placeholder_zh": "例如 100,000,000",
          "placeholder_en": "e.g. 100,000,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "shares_prior",
          "label_zh": "上期流通股數",
          "label_en": "Prior shares outstanding",
          "unit": "number",
          "placeholder_zh": "例如 100,000,000",
          "placeholder_en": "e.g. 100,000,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "gross_margin_current",
          "label_zh": "本期毛利率",
          "label_en": "Current gross margin",
          "unit": "percent",
          "placeholder_zh": "例如 30",
          "placeholder_en": "e.g. 30",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "gross_margin_prior",
          "label_zh": "上期毛利率",
          "label_en": "Prior gross margin",
          "unit": "percent",
          "placeholder_zh": "例如 28",
          "placeholder_en": "e.g. 28",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "asset_turnover_current",
          "label_zh": "本期總資產周轉率",
          "label_en": "Current asset turnover",
          "unit": "times",
          "placeholder_zh": "例如 0.8",
          "placeholder_en": "e.g. 0.8",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "asset_turnover_prior",
          "label_zh": "上期總資產周轉率",
          "label_en": "Prior asset turnover",
          "unit": "times",
          "placeholder_zh": "例如 0.75",
          "placeholder_en": "e.g. 0.75",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "gt(roa_current, 0) + gt(cfo_current, 0) + gt(roa_current, roa_prior) + gt(cfo_current, net_income_current) + lt(leverage_current, leverage_prior) + gt(current_ratio_current, current_ratio_prior) + lte(shares_current, shares_prior) + gt(gross_margin_current, gross_margin_prior) + gt(asset_turnover_current, asset_turnover_prior)",
        "latex": "gt(roa\\_current, 0) + gt(cfo\\_current, 0) + gt(roa\\_current, roa\\_prior) + gt(cfo\\_current, net\\_income\\_current) + lt(leverage\\_current, leverage\\_prior) + gt(current\\_ratio\\_current, current\\_ratio\\_prior) + lte(shares\\_current, shares\\_prior) + gt(gross\\_margin\\_current, gross\\_margin\\_prior) + gt(asset\\_turnover\\_current, asset\\_turnover\\_prior)",
        "logic_desc_zh": "逐項判斷九個條件是否成立並相加：ROA 為正、CFO 為正、ROA 上升、CFO 高於淨利、槓桿下降、流動比率上升、股數未增加、毛利率上升、資產周轉上升。",
        "logic_desc_en": "Check nine conditions and sum them: positive ROA, positive CFO, higher ROA, CFO above net income, lower leverage, higher current ratio, no share increase, higher gross margin, and higher asset turnover.",
        "edge_cases_zh": "需使用同一會計期間與合併範圍；金融業的資產負債結構不同，分數不宜與一般企業直接比較。",
        "edge_cases_en": "Use the same period and consolidation boundary; financial companies have different balance-sheet structures and scores are not directly comparable."
      },
      "output": {
        "unit": "number",
        "precision": 0,
        "suffix_zh": "分",
        "suffix_en": "pts"
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用與資產負債分類可能不同；比較不同公司前需統一會計口徑。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "季度",
          "品質",
          "財務評分"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-roa",
          "general-current-ratio",
          "general-debt-to-asset"
        ]
      },
      "interpretation": {
        "standard_zh": "一般以 8–9 分為財務訊號較強、4–7 分為中性、0–3 分為較弱；分數是歷史財務品質的粗略指標，不是未來回報保證。",
        "standard_en": "A score of 8–9 is often read as strong, 4–7 as mixed, and 0–3 as weak; it is a rough indicator of historical quality, not a guarantee of future returns.",
        "short_term_zh": "低分短期可能引發風險疑慮；高分則可能支持資金關注。",
        "short_term_en": "A low score can quickly raise risk concerns; a high score may attract attention from capital.",
        "long_term_zh": "長期高分組常與較穩定的盈利與資產負債表相關，但需留意會計政策與一次性項目。",
        "long_term_en": "High-score companies are often associated with steadier earnings and balance sheets over time, but accounting policy and one-off items matter."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "F-Score",
          "label_zh": "Piotroski F-Score",
          "label_en": "Piotroski F-Score",
          "definition_zh": "九項財務訊號的 0 到 9 分品質評分。",
          "definition_en": "A 0-to-9 quality score built from nine financial signals."
        }
      ]
    },
    {
      "id": "general-quick-ratio",
      "slug": "quick-ratio",
      "name_zh": "速動比率 · Quick ratio",
      "name_en": "Quick ratio",
      "abbr": "Quick ratio",
      "title_zh": "速動比率 · Quick ratio",
      "title_en": "Quick ratio",
      "subtitle_zh": "季度 · 剔除存貨的短期償債",
      "subtitle_en": "Quarterly · short-term liquidity excluding inventory",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "solvency"
      ],
      "frequency": "quarterly",
      "definition_zh": "速動比率以流動資產扣除存貨與預付款後除以流動負債，比流動比率更嚴格。",
      "definition_en": "The quick ratio divides current assets less inventory and prepayments by current liabilities, a stricter measure than the current ratio.",
      "inputs": [
        {
          "key": "current_assets",
          "label_zh": "流動資產",
          "label_en": "Current assets",
          "unit": "currency",
          "placeholder_zh": "例如 200",
          "placeholder_en": "e.g. 200",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "inventory",
          "label_zh": "存貨",
          "label_en": "Inventory",
          "unit": "currency",
          "placeholder_zh": "例如 50",
          "placeholder_en": "e.g. 50",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "prepayments",
          "label_zh": "預付款",
          "label_en": "Prepayments",
          "unit": "currency",
          "placeholder_zh": "例如 10",
          "placeholder_en": "e.g. 10",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "current_liabilities",
          "label_zh": "流動負債",
          "label_en": "Current liabilities",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(current_assets - inventory - prepayments) / current_liabilities",
        "latex": "(current\\_assets - inventory - prepayments)  \\div  current\\_liabilities",
        "logic_desc_zh": "以流動資產減存貨與預付款，再除以流動負債。",
        "logic_desc_en": "Subtract inventory and prepayments from current assets, then divide by current liabilities.",
        "edge_cases_zh": "流動負債不可為零；不同會計準則對預付款分類可能不同。",
        "edge_cases_en": "Current liabilities must not be zero; prepayment classification can differ by accounting standard."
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
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "ring",
        "tags": [
          "速動比率",
          "流動性"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-current-ratio",
          "general-cash-ratio"
        ]
      },
      "interpretation": {
        "standard_zh": "一般以 1 以上為較充足、0.5–1 為有限緩衝、低於 0.5 為壓力較高；行業差異大。",
        "standard_en": "Above 1 is generally comfortable, 0.5–1 limited buffer, and below 0.5 higher pressure; industry differences are large.",
        "short_term_zh": "速動比率下降短期可能增加再融資壓力；上升則改善。",
        "short_term_en": "A falling quick ratio can quickly increase refinancing pressure; a rise improves it.",
        "long_term_zh": "長期需看現金流與債務到期；高比率也可能是現金使用效率低。",
        "long_term_en": "Long-run analysis needs cash flow and debt maturities; a high ratio can also mean inefficient cash use."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Quick ratio",
          "label_zh": "速動比率",
          "label_en": "Quick ratio",
          "definition_zh": "速動比率以流動資產扣除存貨與預付款後除以流動負債，比流動比率更嚴格。",
          "definition_en": "The quick ratio divides current assets less inventory and prepayments by current liabilities, a stricter measure than the current ratio."
        }
      ]
    },
    {
      "id": "general-receivables-turnover",
      "slug": "receivables-turnover",
      "name_zh": "應收賬款周轉率 · Receivables turnover",
      "name_en": "Receivables turnover",
      "abbr": "Receivables turnover",
      "title_zh": "應收賬款周轉率 · Receivables turnover",
      "title_en": "Receivables turnover",
      "subtitle_zh": "季度 · 賒銷回款效率",
      "subtitle_en": "Quarterly · receivables collection efficiency",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "operation"
      ],
      "frequency": "quarterly",
      "definition_zh": "應收賬款周轉率以營業收入除以平均應收賬款，衡量賒銷回款效率。",
      "definition_en": "Receivables turnover divides revenue by average receivables to measure collection efficiency.",
      "inputs": [
        {
          "key": "revenue",
          "label_zh": "營業收入",
          "label_en": "Revenue",
          "unit": "currency",
          "placeholder_zh": "例如 1,000",
          "placeholder_en": "e.g. 1,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "average_receivables",
          "label_zh": "平均應收賬款",
          "label_en": "Average receivables",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "revenue / average_receivables",
        "latex": "revenue  \\div  average\\_receivables",
        "logic_desc_zh": "以營業收入除以平均應收賬款。",
        "logic_desc_en": "Divide revenue by average receivables.",
        "edge_cases_zh": "平均應收賬款不可為零；需使用同一期間。",
        "edge_cases_en": "Average receivables must not be zero; use the same period."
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
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "應收周轉",
          "營運效率"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-days-sales-outstanding",
          "general-revenue-growth"
        ]
      },
      "interpretation": {
        "standard_zh": "周轉率越高代表回款越快；行業差異大，需與信用政策比較。",
        "standard_en": "A higher turnover means faster collection; industry differences are large and payment terms matter.",
        "short_term_zh": "周轉率下降短期可能佔用現金；上升則改善。",
        "short_term_en": "A falling turnover can tie up cash short term; a rise improves it.",
        "long_term_zh": "長期需看賬齡與壞賬計提；高周轉可能來自放寬信用。",
        "long_term_en": "Long-run analysis needs ageing and provisions; high turnover can come from looser payment terms."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Receivables turnover",
          "label_zh": "應收賬款周轉率",
          "label_en": "Receivables turnover",
          "definition_zh": "應收賬款周轉率以營業收入除以平均應收賬款，衡量賒銷回款效率。",
          "definition_en": "Receivables turnover divides revenue by average receivables to measure collection efficiency."
        }
      ]
    },
    {
      "id": "general-receivables-turnover-change",
      "slug": "receivables-turnover-change",
      "name_zh": "應收周轉率變動 · RATD",
      "name_en": "RATD · Receivables turnover change",
      "abbr": "RATD",
      "title_zh": "應收周轉率變動 · RATD",
      "title_en": "RATD · Receivables turnover change",
      "subtitle_zh": "季度 · 回款效率邊際變化",
      "subtitle_en": "Quarterly · marginal collection efficiency change",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "operation"
      ],
      "frequency": "quarterly",
      "definition_zh": "RATD 以本期應收周轉率減上期值，觀察回款效率的邊際變化。",
      "definition_en": "RATD subtracts prior receivables turnover from the current value to observe marginal collection efficiency change.",
      "inputs": [
        {
          "key": "receivables_turnover_current",
          "label_zh": "本期應收周轉率",
          "label_en": "Current receivables turnover",
          "unit": "times",
          "placeholder_zh": "例如 8",
          "placeholder_en": "e.g. 8",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "receivables_turnover_prior",
          "label_zh": "上期應收周轉率",
          "label_en": "Prior receivables turnover",
          "unit": "times",
          "placeholder_zh": "例如 7.5",
          "placeholder_en": "e.g. 7.5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "receivables_turnover_current - receivables_turnover_prior",
        "latex": "receivables\\_turnover\\_current - receivables\\_turnover\\_prior",
        "logic_desc_zh": "以本期應收周轉率減上期值。",
        "logic_desc_en": "Subtract prior receivables turnover from the current value.",
        "edge_cases_zh": "兩期口徑需一致；正值代表改善。",
        "edge_cases_en": "Both periods must use the same basis; positive means improvement."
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
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "RATD",
          "應收周轉"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-receivables-turnover",
          "general-days-sales-outstanding"
        ]
      },
      "interpretation": {
        "standard_zh": "正值代表回款改善，負值代表惡化。",
        "standard_en": "Positive means improving collection; negative means deterioration.",
        "short_term_zh": "改善短期可能釋放現金；惡化可能增加壞賬風險。",
        "short_term_en": "Improvement can release cash; deterioration can raise bad-debt risk.",
        "long_term_zh": "長期需看客戶結構與信用政策；周轉改善可能來自收緊信用。",
        "long_term_en": "Long-run analysis needs customer mix and payment terms; improvement can come from tighter terms."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "RATD",
          "label_zh": "應收周轉率變動",
          "label_en": "Receivables turnover change",
          "definition_zh": "RATD 以本期應收周轉率減上期值，觀察回款效率的邊際變化。",
          "definition_en": "RATD subtracts prior receivables turnover from the current value to observe marginal collection efficiency change."
        }
      ]
    },
    {
      "id": "general-revenue-growth",
      "slug": "revenue-growth",
      "name_zh": "營業收入增長率 · Revenue growth",
      "name_en": "Revenue growth",
      "abbr": "Revenue growth",
      "title_zh": "營業收入增長率 · Revenue growth",
      "title_en": "Revenue growth",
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
      "status": "active",
      "interpretation": {
        "standard_zh": "一般以 0% 以下為收縮、0%–10% 為中等、10% 以上為較高成長；成熟與成長型企業不可直接比較。",
        "standard_en": "A rough guide is below 0% contraction, 0%–10% moderate growth, and above 10% high growth; mature and growth companies are not directly comparable.",
        "short_term_zh": "收入增長加速短期改善訂單與盈利預期；放緩可能壓抑估值。",
        "short_term_en": "Accelerating revenue growth can quickly improve order and earnings expectations; a slowdown can weigh on valuation.",
        "long_term_zh": "長期收入增長需看可持續性、併購與匯率影響；單季高增長未必代表長期趨勢。",
        "long_term_en": "Long-run revenue growth depends on durability, acquisitions, and currency effects; one strong quarter does not define a trend."
      }
    },
    {
      "id": "general-revenue-per-share",
      "slug": "revenue-per-share",
      "name_zh": "每股營業收入 · Revenue per share",
      "name_en": "Revenue per share",
      "abbr": "Revenue/share",
      "title_zh": "每股營業收入 · Revenue per share",
      "title_en": "Revenue per share",
      "subtitle_zh": "季度 · PS 估值基礎",
      "subtitle_en": "Quarterly · basis for P/S",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "per_share"
      ],
      "frequency": "quarterly",
      "definition_zh": "每股營業收入以營業收入除以總股數，是市銷率估值的基礎。",
      "definition_en": "Revenue per share divides revenue by total shares and is the basis of P/S valuation.",
      "inputs": [
        {
          "key": "revenue",
          "label_zh": "營業收入",
          "label_en": "Revenue",
          "unit": "currency",
          "placeholder_zh": "例如 800,000,000",
          "placeholder_en": "e.g. 800,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "total_shares",
          "label_zh": "總股數",
          "label_en": "Total shares",
          "unit": "number",
          "placeholder_zh": "例如 100,000,000",
          "placeholder_en": "e.g. 100,000,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "revenue / total_shares",
        "latex": "revenue  \\div  total\\_shares",
        "logic_desc_zh": "以營業收入除以總股數。",
        "logic_desc_en": "Divide revenue by total shares.",
        "edge_cases_zh": "總股數不可為零。",
        "edge_cases_en": "Total shares must not be zero."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "每股營收",
          "收入"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "valuation-sp",
          "valuation-ps"
        ]
      },
      "interpretation": {
        "standard_zh": "需與利潤率和市值比較；高收入不一定創造價值。",
        "standard_en": "Compare with margins and market value; high revenue need not create value.",
        "short_term_zh": "每股收入增長短期可能支持收入型估值；下降則相反。",
        "short_term_en": "Rising revenue per share can support revenue-based valuation; a decline works in reverse.",
        "long_term_zh": "長期需看收入質量與利潤率；收入增長可能被股本稀釋。",
        "long_term_en": "Long-run analysis needs revenue quality and margins; growth can be diluted by share count."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Revenue/share",
          "label_zh": "每股營業收入",
          "label_en": "Revenue per share",
          "definition_zh": "每股營業收入以營業收入除以總股數，是市銷率估值的基礎。",
          "definition_en": "Revenue per share divides revenue by total shares and is the basis of P/S valuation."
        }
      ]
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
      "status": "active",
      "interpretation": {
        "standard_zh": "一般以 2% 以下偏低、2%–8% 中等、8% 以上較高作粗略參考；資本密集型與輕資產行業不宜直接比較。",
        "standard_en": "A rough guide is below 2% low, 2%–8% moderate, and above 8% high; capital-intensive and asset-light industries are not directly comparable.",
        "short_term_zh": "ROA 上升短期反映資產效率或盈利改善；下降可能來自利潤率或資產規模變化。",
        "short_term_en": "Rising ROA can quickly reflect better asset efficiency or earnings; a decline may come from margins or a larger asset base.",
        "long_term_zh": "長期高 ROA 需要持續的資產運用能力；大量新增資產可能短暫拉低比率。",
        "long_term_en": "Long-run high ROA requires sustained asset productivity; large additions to assets can temporarily dilute the ratio."
      },
      "key_terms": [
        {
          "term": "ROA",
          "label_zh": "總資產收益率",
          "label_en": "Return on assets",
          "definition_zh": "淨利潤相對平均總資產的比率。",
          "definition_en": "Net income divided by average total assets."
        }
      ]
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
      "status": "active",
      "interpretation": {
        "standard_zh": "一般以 5% 以下偏低、5%–15% 中等、15% 以上較高作粗略參考；行業與資本結構會顯著影響。",
        "standard_en": "A rough guide is below 5% low, 5%–15% moderate, and above 15% high; industry and capital structure matter significantly.",
        "short_term_zh": "ROE 上升短期改善盈利預期與估值；下降則可能反映利潤率或槓桿變化。",
        "short_term_en": "Rising ROE can quickly improve earnings expectations and valuation; falling ROE may reflect margin or leverage changes.",
        "long_term_zh": "長期高 ROE 需配合再投資機會；高槓桿造成的 ROE 可能增加財務風險。",
        "long_term_en": "Long-run high ROE needs reinvestment opportunities; ROE driven by high leverage can add financial risk."
      },
      "key_terms": [
        {
          "term": "ROE",
          "label_zh": "淨資產收益率",
          "label_en": "Return on equity",
          "definition_zh": "淨利潤相對平均股東權益的比率。",
          "definition_en": "Net income divided by average shareholders equity."
        }
      ],
      "industry_thresholds": [
        {
          "industry_zh": "銀行業",
          "industry_en": "Banking",
          "range_zh": "8%–15%",
          "range_en": "8%–15%",
          "note_zh": "受資本充足率與槓桿影響。",
          "note_en": "Capital adequacy and leverage matter."
        },
        {
          "industry_zh": "能源與公用事業",
          "industry_en": "Energy & utilities",
          "range_zh": "8%–12%",
          "range_en": "8%–12%",
          "note_zh": "受監管回報與資本開支影響。",
          "note_en": "Regulated returns and capital spending matter."
        },
        {
          "industry_zh": "房地產",
          "industry_en": "Real estate",
          "range_zh": "8%–15%",
          "range_en": "8%–15%",
          "note_zh": "項目周期與槓桿會放大波動。",
          "note_en": "Project cycles and leverage amplify volatility."
        },
        {
          "industry_zh": "製造業",
          "industry_en": "Manufacturing",
          "range_zh": "10%–18%",
          "range_en": "10%–18%",
          "note_zh": "規模與自動化會影響。",
          "note_en": "Scale and automation matter."
        },
        {
          "industry_zh": "消費零售",
          "industry_en": "Consumer & retail",
          "range_zh": "12%–20%",
          "range_en": "12%–20%",
          "note_zh": "高周轉與品牌力可支撐較高 ROE。",
          "note_en": "High turnover and brand power can support higher ROE."
        },
        {
          "industry_zh": "科技與 SaaS",
          "industry_en": "Technology & SaaS",
          "range_zh": "5%–20%+",
          "range_en": "5%–20%+",
          "note_zh": "早期可能為負；成熟後取決於訂閱經濟。",
          "note_en": "Early-stage companies can be negative; mature returns depend on subscription economics."
        }
      ]
    },
    {
      "id": "general-roe-growth",
      "slug": "roe-growth",
      "name_zh": "ROE 增速 · ROE growth",
      "name_en": "ROE growth",
      "abbr": "ROE growth",
      "title_zh": "ROE 增速 · ROE growth",
      "title_en": "ROE growth",
      "subtitle_zh": "季度 · 資本回報改善",
      "subtitle_en": "Quarterly · improving return on equity",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "growth"
      ],
      "frequency": "quarterly",
      "definition_zh": "ROE 增速衡量資本回報效率的同比變化，是質量成長的核心變量。",
      "definition_en": "ROE growth measures the year-over-year change in return on equity, a core quality-growth variable.",
      "inputs": [
        {
          "key": "roe_current",
          "label_zh": "本期 ROE",
          "label_en": "Current ROE",
          "unit": "percent",
          "placeholder_zh": "例如 15",
          "placeholder_en": "e.g. 15",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "roe_prior",
          "label_zh": "上期 ROE",
          "label_en": "Prior ROE",
          "unit": "percent",
          "placeholder_zh": "例如 12",
          "placeholder_en": "e.g. 12",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(roe_current / roe_prior - 1) * 100",
        "latex": "(roe\\_current  \\div  roe\\_prior - 1)  \\times  100",
        "logic_desc_zh": "以本期 ROE 除以上期 ROE，減一後乘以 100。",
        "logic_desc_en": "Divide current by prior ROE, subtract one, and multiply by 100.",
        "edge_cases_zh": "上期 ROE 不可為零或負值；負值基期會使增速失真。",
        "edge_cases_en": "Prior ROE must not be zero or negative; a negative base distorts growth."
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
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "ROE 增速",
          "質量成長"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-roe",
          "general-dupond-analysis"
        ]
      },
      "interpretation": {
        "standard_zh": "正增長代表資本效率改善；負增長代表惡化。",
        "standard_en": "Positive growth means improving capital efficiency; negative means deterioration.",
        "short_term_zh": "ROE 增速轉正短期可能支持質量溢價；轉負則壓力上升。",
        "short_term_en": "ROE growth turning positive can support a quality premium; turning negative raises pressure.",
        "long_term_zh": "長期需看 ROE 可持續性與再投資；高增速可能來自槓桿上升。",
        "long_term_en": "Long-run analysis needs ROE durability and reinvestment; high growth can come from higher leverage."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "ROE growth",
          "label_zh": "ROE 增速",
          "label_en": "ROE growth",
          "definition_zh": "ROE 增速衡量資本回報效率的同比變化，是質量成長的核心變量。",
          "definition_en": "ROE growth measures the year-over-year change in return on equity, a core quality-growth variable."
        }
      ]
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
      "status": "active",
      "interpretation": {
        "standard_zh": "一般以 8% 以下偏低、8%–15% 中等、15% 以上較高；更嚴謹的做法是與企業的資本報酬要求比較。",
        "standard_en": "A rough guide is below 8% low, 8%–15% moderate, and above 15% high; a more rigorous test compares the ratio with the required return on capital.",
        "short_term_zh": "ROIC 上升短期提升企業價值預期；下降則可能反映投入資本回報轉弱。",
        "short_term_en": "Rising ROIC can quickly improve expectations for business value; falling ROIC may reflect weaker returns on invested capital.",
        "long_term_zh": "長期 ROIC 高於資本報酬要求才創造經濟價值；收購與資本開支會改變投入資本。",
        "long_term_en": "Long-run economic value creation requires ROIC above the required return on capital; acquisitions and capital spending change invested capital."
      },
      "key_terms": [
        {
          "term": "ROIC",
          "label_zh": "投入資本回報率",
          "label_en": "Return on invested capital",
          "definition_zh": "稅後經營利潤相對投入資本的比率。",
          "definition_en": "After-tax operating profit divided by invested capital."
        }
      ],
      "industry_thresholds": [
        {
          "industry_zh": "銀行業",
          "industry_en": "Banking",
          "range_zh": "不適用",
          "range_en": "Not meaningful",
          "note_zh": "銀行更常看 ROTE 或 ROE；資本定義不同。",
          "note_en": "Banks usually report ROTE or ROE; capital definitions differ."
        },
        {
          "industry_zh": "能源與公用事業",
          "industry_en": "Energy & utilities",
          "range_zh": "6%–10%",
          "range_en": "6%–10%",
          "note_zh": "受監管回報與資本開支影響。",
          "note_en": "Regulated returns and capital spending matter."
        },
        {
          "industry_zh": "房地產",
          "industry_en": "Real estate",
          "range_zh": "7%–12%",
          "range_en": "7%–12%",
          "note_zh": "項目周期與土地儲備會影響。",
          "note_en": "Project cycles and land reserves matter."
        },
        {
          "industry_zh": "製造業",
          "industry_en": "Manufacturing",
          "range_zh": "10%–15%",
          "range_en": "10%–15%",
          "note_zh": "資本密集度與產能利用率會影響。",
          "note_en": "Capital intensity and utilisation matter."
        },
        {
          "industry_zh": "消費零售",
          "industry_en": "Consumer & retail",
          "range_zh": "12%–20%",
          "range_en": "12%–20%",
          "note_zh": "高周轉可支撐較高回報。",
          "note_en": "High turnover can support higher returns."
        },
        {
          "industry_zh": "科技與 SaaS",
          "industry_en": "Technology & SaaS",
          "range_zh": "15%–30%+",
          "range_en": "15%–30%+",
          "note_zh": "輕資產、高毛利，但增長投入會壓低短期回報。",
          "note_en": "Asset-light and high-margin, though growth spending can depress near-term returns."
        }
      ]
    },
    {
      "id": "general-single-quarter-revenue-growth",
      "slug": "single-quarter-revenue-growth",
      "name_zh": "單季營收增速 · Single-quarter revenue growth",
      "name_en": "Single-quarter revenue growth",
      "abbr": "Single-quarter revenue growth",
      "title_zh": "單季營收增速 · Single-quarter revenue growth",
      "title_en": "Single-quarter revenue growth",
      "subtitle_zh": "季度 · 最新經營拐點",
      "subtitle_en": "Quarterly · latest operating turning point",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "growth"
      ],
      "frequency": "quarterly",
      "definition_zh": "單季營收增速以本期單季營收除以去年同季，較 TTM 更靈敏地反映最新拐點。",
      "definition_en": "Single-quarter revenue growth divides current-quarter revenue by the prior-year same quarter, more sensitive than TTM to the latest turning point.",
      "inputs": [
        {
          "key": "revenue_current_quarter",
          "label_zh": "本期單季營收",
          "label_en": "Current quarter revenue",
          "unit": "currency",
          "placeholder_zh": "例如 300",
          "placeholder_en": "e.g. 300",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "revenue_prior_year_quarter",
          "label_zh": "去年同季營收",
          "label_en": "Prior-year same-quarter revenue",
          "unit": "currency",
          "placeholder_zh": "例如 250",
          "placeholder_en": "e.g. 250",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(revenue_current_quarter / revenue_prior_year_quarter - 1) * 100",
        "latex": "(revenue\\_current\\_quarter  \\div  revenue\\_prior\\_year\\_quarter - 1)  \\times  100",
        "logic_desc_zh": "以本期單季營收除以去年同季，減一後乘以 100。",
        "logic_desc_en": "Divide current-quarter by prior-year same-quarter revenue, subtract one, and multiply by 100.",
        "edge_cases_zh": "去年同季營收不可為零；需注意季節性。",
        "edge_cases_en": "Prior-year same-quarter revenue must not be zero; watch seasonality."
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
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "單季營收",
          "成長"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-revenue-growth",
          "general-growth-acceleration"
        ]
      },
      "interpretation": {
        "standard_zh": "沒有統一標準；與 TTM 增速比較可判斷拐點。",
        "standard_en": "No universal threshold; compare with TTM growth to identify turning points.",
        "short_term_zh": "單季增速改善短期可能領先盈利預期；惡化則相反。",
        "short_term_en": "Improving single-quarter growth can lead earnings expectations; worsening works in reverse.",
        "long_term_zh": "長期需看季節性與可持續性；單季波動不應過度外推。",
        "long_term_en": "Long-run analysis needs seasonality and durability; one quarter should not be overextrapolated."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Single-quarter revenue growth",
          "label_zh": "單季營收增速",
          "label_en": "Single-quarter revenue growth",
          "definition_zh": "單季營收增速以本期單季營收除以去年同季，較 TTM 更靈敏地反映最新拐點。",
          "definition_en": "Single-quarter revenue growth divides current-quarter revenue by the prior-year same quarter, more sensitive than TTM to the latest turning point."
        }
      ]
    },
    {
      "id": "general-sustainable-growth",
      "slug": "sustainable-growth",
      "name_zh": "永續增長率 · Sustainable growth rate",
      "name_en": "Sustainable growth rate",
      "abbr": "SGR",
      "title_zh": "永續增長率 · Sustainable growth rate",
      "title_en": "Sustainable growth rate",
      "subtitle_zh": "季度 · 不靠外部股權的內生增長",
      "subtitle_en": "Quarterly · internally funded growth",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "growth"
      ],
      "frequency": "quarterly",
      "definition_zh": "永續增長率假設 ROE 與留存比率不變，估算企業不發行新股時可支持的內生增長速度。",
      "definition_en": "The sustainable growth rate assumes constant ROE and retention to estimate how fast a company can grow without issuing new equity.",
      "inputs": [
        {
          "key": "roe",
          "label_zh": "股東權益回報率",
          "label_en": "Return on equity",
          "unit": "percent",
          "placeholder_zh": "例如 15",
          "placeholder_en": "e.g. 15",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "retention_ratio",
          "label_zh": "利潤留存比率",
          "label_en": "Retention ratio",
          "unit": "percent",
          "placeholder_zh": "例如 60",
          "placeholder_en": "e.g. 60",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "roe * retention_ratio / 100",
        "latex": "roe  \\times  retention\\_ratio  \\div  100",
        "logic_desc_zh": "以 ROE 乘以留存比率；留存比率以百分點輸入時需除以 100。",
        "logic_desc_en": "Multiply ROE by the retention ratio; divide the percentage input by 100.",
        "edge_cases_zh": "ROE 與留存比率需使用同一期間；留存比率為負或高於 100% 時需另行解讀。",
        "edge_cases_en": "Use the same period for ROE and retention; a negative retention ratio or one above 100% needs separate interpretation."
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
        "adjustment_zh": "不同會計準則對收入、費用與資產負債分類可能不同；比較不同公司前需統一會計口徑。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "季度",
          "增長",
          "留存"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-roe",
          "general-free-cashflow"
        ]
      },
      "interpretation": {
        "standard_zh": "永續增長率高於收入增長通常代表內部資金充足；低於收入增長則可能需要外部融資。",
        "standard_en": "Sustainable growth above revenue growth suggests internal funding is sufficient; below revenue growth may imply external financing needs.",
        "short_term_zh": "增長假設上調短期可能支撐估值；下調則壓抑增長預期。",
        "short_term_en": "A higher growth assumption can quickly support valuation; a lower one weighs on growth expectations.",
        "long_term_zh": "長期需看 ROE 的可持续性與再投資回報；高留存但低 ROE 不一定創造價值。",
        "long_term_en": "Long-run analysis needs ROE durability and reinvestment returns; high retention with low ROE does not necessarily create value."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "SGR",
          "label_zh": "永續增長率",
          "label_en": "Sustainable growth rate",
          "definition_zh": "在不發行新股、維持 ROE 與留存比率下可支持的增長率。",
          "definition_en": "Growth supported without new equity, holding ROE and retention constant."
        },
        {
          "term": "Retention ratio",
          "label_zh": "利潤留存比率",
          "label_en": "Retention ratio",
          "definition_zh": "淨利潤中保留在企業內的比例。",
          "definition_en": "The share of net income retained in the business."
        }
      ]
    },
    {
      "id": "general-total-assets-growth",
      "slug": "total-assets-growth",
      "name_zh": "總資產增速 · Total assets growth",
      "name_en": "Total assets growth",
      "abbr": "Total assets growth",
      "title_zh": "總資產增速 · Total assets growth",
      "title_en": "Total assets growth",
      "subtitle_zh": "季度 · 資產擴張速度",
      "subtitle_en": "Quarterly · asset expansion",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "growth"
      ],
      "frequency": "quarterly",
      "definition_zh": "總資產增速衡量資產規模的同比擴張，用於判斷增長是否依賴資產擴張。",
      "definition_en": "Total assets growth measures year-over-year asset expansion to judge whether growth relies on capital deployment.",
      "inputs": [
        {
          "key": "total_assets_current",
          "label_zh": "本期總資產",
          "label_en": "Current total assets",
          "unit": "currency",
          "placeholder_zh": "例如 1,200",
          "placeholder_en": "e.g. 1,200",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "total_assets_prior",
          "label_zh": "上期總資產",
          "label_en": "Prior total assets",
          "unit": "currency",
          "placeholder_zh": "例如 1,000",
          "placeholder_en": "e.g. 1,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(total_assets_current / total_assets_prior - 1) * 100",
        "latex": "(total\\_assets\\_current  \\div  total\\_assets\\_prior - 1)  \\times  100",
        "logic_desc_zh": "以本期總資產除以上期，減一後乘以 100。",
        "logic_desc_en": "Divide current by prior total assets, subtract one, and multiply by 100.",
        "edge_cases_zh": "上期總資產不可為零。",
        "edge_cases_en": "Prior total assets must not be zero."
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
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "總資產增速",
          "擴張"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-asset-turnover",
          "general-roe-growth"
        ]
      },
      "interpretation": {
        "standard_zh": "適度擴張支持增長，但高於營收增速可能代表 ROIC 被稀釋；需配合回報率。",
        "standard_en": "Moderate expansion supports growth, but growth above revenue can dilute ROIC; pair with returns.",
        "short_term_zh": "資產擴張加速短期可能推高折舊與融資需求；放緩則減輕。",
        "short_term_en": "Faster asset expansion can raise depreciation and financing needs short term; slowing eases them.",
        "long_term_zh": "長期需看新增資產的回報；高資產增速不等於高價值。",
        "long_term_en": "Long-run analysis needs returns on new assets; high asset growth does not equal value creation."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Total assets growth",
          "label_zh": "總資產增速",
          "label_en": "Total assets growth",
          "definition_zh": "總資產增速衡量資產規模的同比擴張，用於判斷增長是否依賴資產擴張。",
          "definition_en": "Total assets growth measures year-over-year asset expansion to judge whether growth relies on capital deployment."
        }
      ]
    },
    {
      "id": "general-total-debt-ebitda",
      "slug": "total-debt-ebitda",
      "name_zh": "總負債／EBITDA · Debt/EBITDA",
      "name_en": "Total debt / EBITDA",
      "abbr": "Debt/EBITDA",
      "title_zh": "總負債／EBITDA · Debt/EBITDA",
      "title_en": "Total debt / EBITDA",
      "subtitle_zh": "季度 · 債務相對經營盈利",
      "subtitle_en": "Quarterly · debt relative to operating earnings",
      "category": "general",
      "sector_tags": [],
      "indicator_types": [
        "solvency"
      ],
      "frequency": "quarterly",
      "definition_zh": "總債務／EBITDA 衡量以經營盈利覆蓋債務所需的年數，是槓桿的現金流量口徑。",
      "definition_en": "Total debt to EBITDA measures how many years of operating earnings are needed to cover debt, a cash-flow view of leverage.",
      "inputs": [
        {
          "key": "total_debt",
          "label_zh": "總債務",
          "label_en": "Total debt",
          "unit": "currency",
          "placeholder_zh": "例如 300",
          "placeholder_en": "e.g. 300",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "ebitda",
          "label_zh": "EBITDA",
          "label_en": "EBITDA",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "total_debt / ebitda",
        "latex": "total\\_debt  \\div  ebitda",
        "logic_desc_zh": "以總債務除以 EBITDA。",
        "logic_desc_en": "Divide total debt by EBITDA.",
        "edge_cases_zh": "EBITDA 不可為零或負值；高負債與負 EBITDA 時不適用。",
        "edge_cases_en": "EBITDA must not be zero or negative; not suitable with high debt and negative EBITDA."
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
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "Debt/EBITDA",
          "EBITDA",
          "槓桿"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-debt-to-asset",
          "general-interest-coverage"
        ]
      },
      "interpretation": {
        "standard_zh": "一般以 3 倍以下為較保守、3–5 倍為中等、5 倍以上為較高；行業差異大。",
        "standard_en": "Below 3× is generally conservative, 3–5× moderate, and above 5× higher; industry differences are large.",
        "short_term_zh": "倍數上升短期增加償債壓力；下降則改善。",
        "short_term_en": "A rising multiple increases short-term debt pressure; a decline improves it.",
        "long_term_zh": "長期需看 EBITDA 穩定性與債務到期；周期性行業的高倍數風險更大。",
        "long_term_en": "Long-run analysis needs EBITDA stability and debt maturities; high multiples are riskier in cyclical industries."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Debt/EBITDA",
          "label_zh": "總負債／EBITDA",
          "label_en": "Total debt to EBITDA",
          "definition_zh": "總債務／EBITDA 衡量以經營盈利覆蓋債務所需的年數，是槓桿的現金流量口徑。",
          "definition_en": "Total debt to EBITDA measures how many years of operating earnings are needed to cover debt, a cash-flow view of leverage."
        }
      ]
    },
    {
      "id": "sector-banking-capital-adequacy",
      "slug": "capital-adequacy",
      "name_zh": "資本充足率 · Capital adequacy ratio",
      "name_en": "Capital adequacy ratio",
      "abbr": "Capital adequacy",
      "title_zh": "資本充足率 · Capital adequacy ratio",
      "title_en": "Capital adequacy ratio",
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
      "status": "active",
      "interpretation": {
        "standard_zh": "一般以 10.5% 以下偏緊、10.5%–13% 為中等、13% 以上較充裕；監管要求與資本層級會影響判斷。",
        "standard_en": "A rough guide is below 10.5% tight, 10.5%–13% adequate, and above 13% strong; regulatory requirements and the capital measure matter.",
        "short_term_zh": "資本充足率下降短期可能限制信貸擴張或股利；上升則提高吸收損失的能力。",
        "short_term_en": "Lower capital adequacy can quickly restrict lending expansion or dividends; higher capital improves loss absorption.",
        "long_term_zh": "長期資本水平需配合風險加權資產與資本回報；過高資本可能拖累回報。",
        "long_term_en": "Long-run capital should be read with risk-weighted assets and returns; excess capital can dilute returns."
      },
      "key_terms": [
        {
          "term": "風險加權資產",
          "label_zh": "風險加權資產",
          "label_en": "Risk-weighted assets",
          "definition_zh": "按風險權重調整後的資產規模。",
          "definition_en": "Assets adjusted for risk weights."
        }
      ]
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
      "status": "active",
      "interpretation": {
        "standard_zh": "一般以 1.5% 以下偏低、1.5%–2.5% 為中等、2.5% 以上較高；需與同業與利率周期比較。",
        "standard_en": "A rough guide is below 1.5% low, 1.5%–2.5% moderate, and above 2.5% high; compare with peers and the rate cycle.",
        "short_term_zh": "NIM 擴張短期推升銀行利息收入；收窄則壓抑盈利。",
        "short_term_en": "A widening NIM can quickly lift bank interest income; a narrowing NIM weighs on earnings.",
        "long_term_zh": "長期 NIM 取決於資產定價、存款結構與風險偏好；高息差可能伴隨更高風險。",
        "long_term_en": "Long-run NIM depends on asset pricing, deposit mix, and risk appetite; a wide margin may come with higher risk."
      },
      "key_terms": [
        {
          "term": "NIM",
          "label_zh": "淨息差",
          "label_en": "Net interest margin",
          "definition_zh": "銀行淨利息收入相對平均生息資產的比率。",
          "definition_en": "Net interest income relative to average earning assets."
        }
      ]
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
      "status": "active",
      "interpretation": {
        "standard_zh": "一般以 1% 以下偏低、1%–2% 為中等、2% 以上偏高；分類標準與經濟周期會影響水平。",
        "standard_en": "A rough guide is below 1% low, 1%–2% moderate, and above 2% high; classification rules and the cycle affect the level.",
        "short_term_zh": "不良率上升短期增加撥備壓力與盈利波動；下降則改善資產質量預期。",
        "short_term_en": "A rising NPL ratio can quickly raise provisioning pressure and earnings volatility; a decline improves asset-quality expectations.",
        "long_term_zh": "長期不良率需與撥備覆蓋和核銷政策一起看；低不良率不一定代表低風險。",
        "long_term_en": "Long-run NPLs should be read with provision coverage and write-off policy; a low ratio does not always mean low risk."
      },
      "key_terms": [
        {
          "term": "NPL",
          "label_zh": "不良貸款",
          "label_en": "Non-performing loan",
          "definition_zh": "逾期、可疑或損失類的貸款。",
          "definition_en": "Loans classified as overdue, doubtful, or loss-making."
        }
      ]
    },
    {
      "id": "sector-banking-provision-coverage",
      "slug": "provision-coverage",
      "name_zh": "撥備覆蓋率 · Provision coverage",
      "name_en": "Provision coverage",
      "abbr": "Provision coverage",
      "title_zh": "撥備覆蓋率 · Provision coverage",
      "title_en": "Provision coverage",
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
      "status": "active",
      "interpretation": {
        "standard_zh": "一般以 100% 以下偏低、100%–150% 為中等、150% 以上較充裕作粗略參考。",
        "standard_en": "A rough guide is below 100% low, 100%–150% adequate, and above 150% strong.",
        "short_term_zh": "撥備覆蓋下降短期提高盈利對壞帳的敏感度；上升則增加風險緩衝。",
        "short_term_en": "Falling coverage can quickly increase earnings sensitivity to bad loans; rising coverage adds a risk buffer.",
        "long_term_zh": "長期高覆蓋率需與撥備質量一起看；過高可能壓抑當期利潤。",
        "long_term_en": "Long-run high coverage should be read with provision quality; very high coverage can weigh on current profit."
      },
      "key_terms": [
        {
          "term": "NPL",
          "label_zh": "不良貸款",
          "label_en": "Non-performing loan",
          "definition_zh": "逾期、可疑或損失類的貸款。",
          "definition_en": "Loans classified as overdue, doubtful, or loss-making."
        }
      ]
    },
    {
      "id": "sector-consumer-retail-inventory-days",
      "slug": "inventory-days",
      "name_zh": "存貨周轉天數 · Inventory days",
      "name_en": "Inventory days",
      "abbr": "Inventory days",
      "title_zh": "存貨周轉天數 · Inventory days",
      "title_en": "Inventory days",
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
      "status": "active",
      "interpretation": {
        "standard_zh": "一般以 30 天以下為快、30–90 天為正常、90 天以上為偏慢，實際標準視零售品類而定。",
        "standard_en": "A rough guide is below 30 days fast, 30–90 days normal, and above 90 days slow; retail categories differ.",
        "short_term_zh": "存貨天數上升短期佔用現金並增加折價風險；下降則改善去化。",
        "short_term_en": "Rising inventory days can quickly tie up cash and raise markdown risk; lower days improve clearing.",
        "long_term_zh": "長期需看存貨結構與季節性；過低可能代表缺貨風險。",
        "long_term_en": "Long-run inventory days should be read with mix and seasonality; very low days can signal stock-out risk."
      }
    },
    {
      "id": "sector-consumer-retail-sales-per-area",
      "slug": "sales-per-area",
      "name_zh": "坪效 · Sales per unit of area",
      "name_en": "Sales per area",
      "abbr": "Sales/area",
      "title_zh": "坪效 · Sales per unit of area",
      "title_en": "Sales per area",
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
      "status": "active",
      "interpretation": {
        "standard_zh": "沒有通用閾值；應與同業、同店與歷史比較，並留意建築面積與可售面積的差異。",
        "standard_en": "There is no universal threshold; compare with peers, same-store metrics, and history, and distinguish gross floor area from selling area.",
        "short_term_zh": "坪效上升短期反映空間效率改善；下降可能來自客流或定價壓力。",
        "short_term_en": "Higher sales per area can quickly reflect better space productivity; a decline may come from traffic or pricing pressure.",
        "long_term_zh": "長期坪效需配合租金、毛利與門店密度；過度擴張可能拉低平均水平。",
        "long_term_en": "Long-run sales per area should be read with rent, margin, and store density; over-expansion can dilute the average."
      }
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
      "status": "active",
      "interpretation": {
        "standard_zh": "一般以 0% 以下為衰退、0%–3% 為低增長、3%–8% 為健康、8% 以上為強勁；需先確認同店定義。",
        "standard_en": "A rough guide is below 0% decline, 0%–3% low growth, 3%–8% healthy, and above 8% strong; check the same-store definition first.",
        "short_term_zh": "同店銷售加速短期提振收入與門店效率預期；放緩則壓抑估值。",
        "short_term_en": "Faster same-store sales can quickly lift revenue and store-efficiency expectations; a slowdown weighs on valuation.",
        "long_term_zh": "長期同店增長需看客流、客單價與門店更新；新店擴張不能代替同店質量。",
        "long_term_en": "Long-run same-store growth needs traffic, basket size, and store refresh; new-store expansion does not replace same-store quality."
      },
      "key_terms": [
        {
          "term": "SSSG",
          "label_zh": "同店銷售增長率",
          "label_en": "Same-store sales growth",
          "definition_zh": "可比門店銷售額的增長率。",
          "definition_en": "Growth in sales at comparable stores."
        }
      ]
    },
    {
      "id": "sector-energy-utilities-carbon-intensity",
      "slug": "carbon-intensity",
      "name_zh": "碳強度 · Carbon intensity",
      "name_en": "Carbon intensity",
      "abbr": "Carbon intensity",
      "title_zh": "碳強度 · Carbon intensity",
      "title_en": "Carbon intensity",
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
      "status": "active",
      "interpretation": {
        "standard_zh": "一般以 200 以下為低、200–500 為中等、500 以上為高（kg/MWh）；不同電源與排放範圍差異大。",
        "standard_en": "A rough guide is below 200 low, 200–500 moderate, and above 500 high (kg/MWh); generation types and emissions scopes differ widely.",
        "short_term_zh": "碳強度上升短期增加轉型與合規壓力；下降則改善風險。",
        "short_term_en": "Higher carbon intensity can quickly increase transition and compliance pressure; lower intensity improves risk.",
        "long_term_zh": "長期受燃料結構、電網與政策影響；需確認排放範圍與因子。",
        "long_term_en": "Long-run intensity depends on fuel mix, the grid, and policy; confirm the emissions scope and factors."
      }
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
      "status": "active",
      "interpretation": {
        "standard_zh": "沒有單一高低標準；應與替代電源、電價、補貼與同業比較。",
        "standard_en": "There is no single threshold; compare with alternative generation, power prices, subsidies, and peers.",
        "short_term_zh": "LCOE 上升短期壓縮發電項目回報；下降則提高競爭力。",
        "short_term_en": "A higher LCOE can quickly compress project returns; a lower LCOE improves competitiveness.",
        "long_term_zh": "長期 LCOE 受資本開支、燃料、利用小時與折現率影響；需看全生命周期。",
        "long_term_en": "Long-run LCOE depends on capital spending, fuel, utilisation, and discount rates; assess the full project life."
      },
      "key_terms": [
        {
          "term": "LCOE",
          "label_zh": "平準化能源開支",
          "label_en": "Levelised energy expense",
          "definition_zh": "每單位電量的生命周期平均開支。",
          "definition_en": "Average lifecycle expense per unit of electricity."
        }
      ]
    },
    {
      "id": "sector-energy-utilities-utilization-hours",
      "slug": "utilization-hours",
      "name_zh": "利用小時 · Utilisation hours",
      "name_en": "Utilisation hours",
      "abbr": "Util. hours",
      "title_zh": "利用小時 · Utilisation hours",
      "title_en": "Utilisation hours",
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
      "status": "active",
      "interpretation": {
        "standard_zh": "一般以 2,000 小時以下偏低、2,000–4,000 小時為中等、4,000 小時以上較高；不同電源差異大。",
        "standard_en": "A rough guide is below 2,000 hours low, 2,000–4,000 hours moderate, and above 4,000 hours high; generation types differ widely.",
        "short_term_zh": "利用小時上升短期提高單位資產收入；下降則壓低回報。",
        "short_term_en": "Higher utilisation hours can quickly increase revenue per unit of asset; lower hours reduce returns.",
        "long_term_zh": "長期利用率受需求、電網與檢修影響；高利用率可能加速設備損耗。",
        "long_term_en": "Long-run utilisation depends on demand, grid connection, and maintenance; high hours can accelerate wear."
      }
    },
    {
      "id": "sector-manufacturing-capacity-utilization",
      "slug": "capacity-utilization",
      "name_zh": "產能利用率 · Capacity utilisation",
      "name_en": "Capacity utilisation",
      "abbr": "Capacity use",
      "title_zh": "產能利用率 · Capacity utilisation",
      "title_en": "Capacity utilisation",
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
      "status": "active",
      "interpretation": {
        "standard_zh": "一般以 70% 以下偏低、70%–85% 為正常、85% 以上偏緊作粗略參考。",
        "standard_en": "A rough guide is below 70% low, 70%–85% normal, and above 85% tight.",
        "short_term_zh": "產能利用率上升短期改善固定成本吸收與毛利率；下降則壓抑盈利。",
        "short_term_en": "Higher capacity use can quickly improve fixed-expense absorption and margins; lower use weighs on earnings.",
        "long_term_zh": "長期需配合新增產能與需求；長期低利用率可能反映過度投資。",
        "long_term_en": "Long-run capacity should be read with new capacity and demand; persistently low use may reflect overinvestment."
      }
    },
    {
      "id": "sector-manufacturing-raw-material-sensitivity",
      "slug": "raw-material-sensitivity",
      "name_zh": "原材料價格敏感度 · Input price sensitivity",
      "name_en": "Input price sensitivity",
      "abbr": "Input sensitivity",
      "title_zh": "原材料價格敏感度 · Input price sensitivity",
      "title_en": "Input price sensitivity",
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
      "status": "active",
      "interpretation": {
        "standard_zh": "一般以低於 5% 為低敏感、5%–10% 為中等、10% 以上為高敏感；以收入和價格變動幅度為前提。",
        "standard_en": "A rough guide is below 5% low sensitivity, 5%–10% moderate, and above 10% high sensitivity; it depends on the revenue base and price move.",
        "short_term_zh": "原材料價格上升短期壓縮毛利率；若可轉嫁價格，影響會減少。",
        "short_term_en": "A rise in input prices can quickly compress margins; the effect is smaller if prices can be passed through.",
        "long_term_zh": "長期敏感度取決於採購集中度、對沖與產品定價能力。",
        "long_term_en": "Long-run sensitivity depends on procurement concentration, hedging, and pricing power."
      }
    },
    {
      "id": "sector-real-estate-contract-liabilities",
      "slug": "contract-liabilities",
      "name_zh": "合同負債佔比 · Contract liabilities ratio",
      "name_en": "Contract liabilities ratio",
      "abbr": "Contract liabilities",
      "title_zh": "合同負債佔比 · Contract liabilities ratio",
      "title_en": "Contract liabilities ratio",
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
      "status": "active",
      "interpretation": {
        "standard_zh": "一般以 10% 以下偏低、10%–30% 為中等、30% 以上偏高；需與預售制度和交付安排一起看。",
        "standard_en": "A rough guide is below 10% low, 10%–30% moderate, and above 30% high; read it with presale rules and delivery schedules.",
        "short_term_zh": "合同負債比例上升短期改善預售回款；過高則增加交付義務。",
        "short_term_en": "A higher contract-liability ratio can quickly improve presale cash collection; an excessive level increases delivery obligations.",
        "long_term_zh": "長期比例受項目周期與融資結構影響；交付延遲會改變負債與現金流。",
        "long_term_en": "The long-run ratio depends on project cycles and financing structure; delivery delays change liabilities and cash flow."
      }
    },
    {
      "id": "sector-real-estate-sales-cycle",
      "slug": "sales-cycle",
      "name_zh": "銷售周期 · Sales cycle",
      "name_en": "Sales cycle",
      "abbr": "Sales cycle",
      "title_zh": "銷售周期 · Sales cycle",
      "title_en": "Sales cycle",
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
      "status": "active",
      "interpretation": {
        "standard_zh": "一般以 90 天以下為快、90–180 天為正常、180 天以上為偏慢；預售模式會改變周期長度。",
        "standard_en": "A rough guide is below 90 days fast, 90–180 days normal, and above 180 days slow; presale models change the cycle length.",
        "short_term_zh": "銷售周期拉長短期佔用現金；縮短則改善周轉。",
        "short_term_en": "A longer sales cycle can quickly tie up cash; a shorter cycle improves turnover.",
        "long_term_zh": "長期需配合項目開發節奏、預售政策與融資成本；周期長短並非單一好壞。",
        "long_term_en": "Long-run cycles should be read with development pace, presale policy, and financing expenses; shorter is not automatically better."
      }
    },
    {
      "id": "sector-real-estate-three-red-lines",
      "slug": "three-red-lines",
      "name_zh": "三道紅線 · 平均安全墊",
      "name_en": "Three red lines",
      "abbr": "Three red lines",
      "title_zh": "三道紅線 · 平均安全墊",
      "title_en": "Three red lines",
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
      "status": "active",
      "interpretation": {
        "standard_zh": "安全墊低於 0 表示平均已越線，0–10 為有限緩衝，10 以上較舒適；但單一紅線觸發仍可能帶來限制。",
        "standard_en": "A margin below 0 means the average has breached the thresholds, 0–10 is limited buffer, and above 10 is comfortable; a single breached line can still trigger constraints.",
        "short_term_zh": "越線風險上升短期可能限制融資與拿地；改善則降低再融資壓力。",
        "short_term_en": "Higher breach risk can quickly restrict financing and land acquisition; improvement reduces refinancing pressure.",
        "long_term_zh": "長期需看現金流與項目交付；平均安全墊不能替代逐條檢查。",
        "long_term_en": "Long-run resilience depends on cash flow and project delivery; an average buffer does not replace line-by-line checks."
      }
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
      "status": "active",
      "interpretation": {
        "standard_zh": "絕對值大小取決於公司規模與階段；應與期初 ARR、預算及成長率比較，並觀察流失與擴張。",
        "standard_en": "The absolute level depends on company scale and stage; compare with opening ARR, budget, and growth rate, and track churn and expansion.",
        "short_term_zh": "ARR 增長加速短期提升收入可見度；放緩則壓抑估值。",
        "short_term_en": "Faster ARR growth can quickly improve revenue visibility; a slowdown weighs on valuation.",
        "long_term_zh": "長期 ARR 質量需看留存率、客戶集中度與合約期限；高增長可能伴隨高流失。",
        "long_term_en": "Long-run ARR quality depends on retention, customer concentration, and contract duration; high growth can come with high churn."
      },
      "key_terms": [
        {
          "term": "ARR",
          "label_zh": "年度經常性收入",
          "label_en": "Annual recurring revenue",
          "definition_zh": "訂閱合約的經常性金額年化。",
          "definition_en": "Recurring subscription amounts annualised."
        }
      ]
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
      "status": "active",
      "interpretation": {
        "standard_zh": "沒有單一高低標準；應與 LTV、回收期及新增 ARR 比較，並區分新客戶與擴張。",
        "standard_en": "There is no single threshold; compare with LTV, payback period, and new ARR, and separate new customers from expansion.",
        "short_term_zh": "CAC 上升短期壓抑現金流與獲客回報；下降則提高效率。",
        "short_term_en": "Rising CAC can quickly pressure cash flow and acquisition returns; lower CAC improves efficiency.",
        "long_term_zh": "長期 CAC 需與 LTV 和留存一起看；高成長可能掩蓋高昂獲客開支。",
        "long_term_en": "Long-run CAC should be read with LTV and retention; high growth can mask expensive acquisition."
      },
      "key_terms": [
        {
          "term": "CAC",
          "label_zh": "客戶獲取支出",
          "label_en": "Customer acquisition expense",
          "definition_zh": "取得一位新客戶所需的銷售與市場支出。",
          "definition_en": "Sales and marketing expense required to win a new customer."
        }
      ]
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
      "status": "active",
      "interpretation": {
        "standard_zh": "沒有單一高低標準；應與 CAC 比較，並留意毛利率與流失率假設。",
        "standard_en": "There is no single threshold; compare with CAC and watch the gross-margin and churn assumptions.",
        "short_term_zh": "LTV 上升短期提高客戶價值預期；下降可能反映流失或定價變化。",
        "short_term_en": "Rising LTV can quickly raise customer-value expectations; a decline may reflect churn or pricing changes.",
        "long_term_zh": "長期 LTV 假設需定期更新；高流失或低毛利會快速侵蝕價值。",
        "long_term_en": "Long-run LTV assumptions must be refreshed; high churn or low gross margin can erode value quickly."
      },
      "key_terms": [
        {
          "term": "LTV",
          "label_zh": "客戶終身價值",
          "label_en": "Customer lifetime value",
          "definition_zh": "客戶在生命周期內貢獻的價值估計。",
          "definition_en": "Estimated value contributed by a customer over the relationship."
        }
      ]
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
      "status": "active",
      "interpretation": {
        "standard_zh": "一般以 90% 以下為收縮、90%–100% 為留存、100%–120% 為擴張、120% 以上為強勁擴張。",
        "standard_en": "A rough guide is below 90% contraction, 90%–100% retention, 100%–120% expansion, and above 120% strong expansion.",
        "short_term_zh": "NDR 上升短期反映客戶擴張或流失改善；下降可能預示收入壓力。",
        "short_term_en": "Rising NDR can quickly reflect customer expansion or lower churn; a decline may signal revenue pressure.",
        "long_term_zh": "長期高 NDR 需有產品黏性與客戶成功能力；新客戶不應混入留存計算。",
        "long_term_en": "Long-run high NDR needs product stickiness and customer-success execution; new customers should not be included."
      },
      "key_terms": [
        {
          "term": "NDR",
          "label_zh": "淨收入留存率",
          "label_en": "Net dollar retention",
          "definition_zh": "同一批客戶期末 ARR 相對期初的比率。",
          "definition_en": "Closing ARR from the same customer cohort relative to opening ARR."
        }
      ]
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
      "status": "active",
      "interpretation": {
        "standard_zh": "一般以 20% 以下偏弱、20%–40% 為可接受、40% 以上為較強。",
        "standard_en": "A rough guide is below 20% weak, 20%–40% acceptable, and above 40% strong.",
        "short_term_zh": "高於 40 短期可能支持估值；低於 20 可能引起盈利或增長疑慮。",
        "short_term_en": "A reading above 40 can quickly support valuation; below 20 may raise concerns about growth or profitability.",
        "long_term_zh": "長期需看增長與現金流的可持續性；不同階段的企業標準不同。",
        "long_term_en": "Long-run sustainability of growth and cash flow matters; companies at different stages need different benchmarks."
      }
    },
    {
      "id": "valuation-beta",
      "slug": "beta",
      "name_zh": "貝塔係數 · Beta",
      "name_en": "Beta",
      "abbr": "Beta",
      "title_zh": "貝塔係數 · Beta",
      "title_en": "Beta",
      "subtitle_zh": "月度 · 相對市場的系統風險",
      "subtitle_en": "Monthly · systematic risk relative to the market",
      "category": "valuation",
      "sector_tags": [],
      "indicator_types": [
        "risk"
      ],
      "frequency": "monthly",
      "definition_zh": "貝塔係數衡量資產收益率對市場收益率的敏感度，是資本資產定價模型與 WACC 的重要輸入。",
      "definition_en": "Beta measures the sensitivity of an asset return to the market return and is a key input to the capital asset pricing model and WACC.",
      "inputs": [
        {
          "key": "asset_market_covariance",
          "label_zh": "資產與市場收益率協方差",
          "label_en": "Covariance of asset and market returns",
          "unit": "number",
          "placeholder_zh": "例如 0.012",
          "placeholder_en": "e.g. 0.012",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "market_variance",
          "label_zh": "市場收益率方差",
          "label_en": "Variance of market returns",
          "unit": "number",
          "placeholder_zh": "例如 0.010",
          "placeholder_en": "e.g. 0.010",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "asset_market_covariance / market_variance",
        "latex": "asset\\_market\\_covariance  \\div  market\\_variance",
        "logic_desc_zh": "以資產與市場收益率的協方差除以市場收益率的方差。",
        "logic_desc_en": "Divide the covariance of asset and market returns by the variance of market returns.",
        "edge_cases_zh": "市場方差不可為零；協方差與方差需使用同一期間、同一頻率與同一市場指數。",
        "edge_cases_en": "Market variance must not be zero; covariance and variance must use the same period, frequency, and market index."
      },
      "output": {
        "unit": "number",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "估值與市場數據需使用同一時點、同一幣種與同一股數基礎；跨市場比較時另需注意匯率與交易時段。",
        "adjustment_en": "Keep valuation and market inputs on the same date, currency, and share base; cross-market comparisons also need care for currency and trading sessions."
      },
      "ui": {
        "thumbnail_type": "flow",
        "tags": [
          "貝塔",
          "系統風險",
          "波動"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "valuation-wacc",
          "technical-volatility"
        ]
      },
      "interpretation": {
        "standard_zh": "一般以 0.5 以下為低貝塔、0.5–1.5 為接近市場、1.5 以上為高貝塔；負貝塔表示與市場反向。",
        "standard_en": "A rough guide is below 0.5 low beta, 0.5–1.5 near the market, and above 1.5 high beta; a negative beta moves opposite to the market.",
        "short_term_zh": "高貝塔資產短期波動通常更大，低貝塔較防禦。",
        "short_term_en": "High-beta assets usually have larger short-term swings, while low-beta assets are more defensive.",
        "long_term_zh": "長期需看行業、槓桿與市場指數選擇；貝塔會隨時間與市場環境變化。",
        "long_term_en": "Long-run beta depends on the industry, leverage, and market index; beta changes over time and with the market environment."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Beta",
          "label_zh": "貝塔係數",
          "label_en": "Beta",
          "definition_zh": "資產對市場收益的系統性敏感度。",
          "definition_en": "Systematic sensitivity of an asset return to the market return."
        }
      ]
    },
    {
      "id": "valuation-bp",
      "slug": "bp",
      "name_zh": "BP · 市淨率倒數",
      "name_en": "BP · Book-to-price",
      "abbr": "BP",
      "title_zh": "BP · 市淨率倒數",
      "title_en": "BP · Book-to-price",
      "subtitle_zh": "季度 · 淨資產相對市值",
      "subtitle_en": "Quarterly · book value relative to market cap",
      "category": "valuation",
      "sector_tags": [],
      "indicator_types": [
        "valuation"
      ],
      "frequency": "quarterly",
      "definition_zh": "BP 以淨資產除以市值，是市淨率的倒數，屬經典價值因子。",
      "definition_en": "BP divides book value by market capitalisation; it is the inverse of P/B and a classic value factor.",
      "inputs": [
        {
          "key": "book_value",
          "label_zh": "淨資產",
          "label_en": "Book value",
          "unit": "currency",
          "placeholder_zh": "例如 500,000,000",
          "placeholder_en": "e.g. 500,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "market_cap",
          "label_zh": "總市值",
          "label_en": "Market capitalisation",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000,000",
          "placeholder_en": "e.g. 1,000,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "book_value / market_cap * 100",
        "latex": "book\\_value  \\div  market\\_cap  \\times  100",
        "logic_desc_zh": "以淨資產除以總市值，再乘以 100。",
        "logic_desc_en": "Divide book value by market capitalisation and multiply by 100.",
        "edge_cases_zh": "市值不可為零；淨資產可為負，需與正淨資產公司分開排序。",
        "edge_cases_en": "Market capitalisation must not be zero; book value can be negative and should be ranked separately."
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
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "BP",
          "估值",
          "價值因子"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "valuation-pb",
          "valuation-ep"
        ]
      },
      "interpretation": {
        "standard_zh": "BP 越高代表帳面價值相對市值越便宜；需與 ROE、資產質量與行業比較。",
        "standard_en": "A higher BP means book value is cheaper relative to price; compare with ROE, asset quality, and industry.",
        "short_term_zh": "BP 上升短期可能吸引價值資金；下降代表估值變貴或淨資產下降。",
        "short_term_en": "A rising BP can attract value capital; a decline means richer valuation or lower book value.",
        "long_term_zh": "長期 BP 需看資產是否真正可變現；高 BP 可能隱含資產減值風險。",
        "long_term_en": "Long-run BP requires checking asset recoverability; high BP can hide impairment risk."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "BP",
          "label_zh": "市淨率倒數",
          "label_en": "Book-to-price",
          "definition_zh": "BP 以淨資產除以市值，是市淨率的倒數，屬經典價值因子。",
          "definition_en": "BP divides book value by market capitalisation; it is the inverse of P/B and a classic value factor."
        }
      ],
      "valuation_group": "yield"
    },
    {
      "id": "valuation-dcf",
      "slug": "dcf",
      "name_zh": "DCF · 企業價值（FCFF）",
      "name_en": "DCF · Enterprise value (FCFF)",
      "abbr": "DCF",
      "title_zh": "DCF · 企業價值（FCFF）",
      "title_en": "DCF · Enterprise value (FCFF)",
      "subtitle_zh": "季度 · FCFF 與 WACC 的企業價值",
      "subtitle_en": "Quarterly · enterprise value from FCFF and WACC",
      "category": "valuation",
      "sector_tags": [],
      "indicator_types": [
        "valuation"
      ],
      "frequency": "quarterly",
      "definition_zh": "此 DCF 以企業自由現金流（FCFF）與加權平均資本成本（WACC）折現，估算企業價值；企業價值需再加現金、減債務，才得到股權價值。",
      "definition_en": "This DCF discounts free cash flow to firm (FCFF) at the weighted average required return on capital (WACC) to estimate enterprise value; add cash and subtract debt to bridge to equity value.",
      "inputs": [
        {
          "key": "fcf_year1",
          "label_zh": "第 1 年企業自由現金流（FCFF）",
          "label_en": "Year 1 free cash flow to firm (FCFF)",
          "unit": "currency",
          "placeholder_zh": "例如 100,000,000",
          "placeholder_en": "e.g. 100,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "fcf_year2",
          "label_zh": "第 2 年企業自由現金流（FCFF）",
          "label_en": "Year 2 free cash flow to firm (FCFF)",
          "unit": "currency",
          "placeholder_zh": "例如 110,000,000",
          "placeholder_en": "e.g. 110,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "fcf_year3",
          "label_zh": "第 3 年企業自由現金流（FCFF）",
          "label_en": "Year 3 free cash flow to firm (FCFF)",
          "unit": "currency",
          "placeholder_zh": "例如 121,000,000",
          "placeholder_en": "e.g. 121,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "fcf_year4",
          "label_zh": "第 4 年企業自由現金流（FCFF）",
          "label_en": "Year 4 free cash flow to firm (FCFF)",
          "unit": "currency",
          "placeholder_zh": "例如 133,100,000",
          "placeholder_en": "e.g. 133,100,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "fcf_year5",
          "label_zh": "第 5 年企業自由現金流（FCFF）",
          "label_en": "Year 5 free cash flow to firm (FCFF)",
          "unit": "currency",
          "placeholder_zh": "例如 146,410,000",
          "placeholder_en": "e.g. 146,410,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "discount_rate",
          "label_zh": "折現率（WACC）",
          "label_en": "Discount rate (WACC)",
          "unit": "percent",
          "placeholder_zh": "例如 10",
          "placeholder_en": "e.g. 10",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "terminal_growth",
          "label_zh": "永續增長率",
          "label_en": "Terminal growth rate",
          "unit": "percent",
          "placeholder_zh": "例如 2",
          "placeholder_en": "e.g. 2",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "fcf_year1 / pow(1 + discount_rate / 100, 1) + fcf_year2 / pow(1 + discount_rate / 100, 2) + fcf_year3 / pow(1 + discount_rate / 100, 3) + fcf_year4 / pow(1 + discount_rate / 100, 4) + fcf_year5 / pow(1 + discount_rate / 100, 5) + (fcf_year5 * (1 + terminal_growth / 100) / ((discount_rate - terminal_growth) / 100)) / pow(1 + discount_rate / 100, 5)",
        "latex": "fcf\\_year1  \\div  pow(1 + discount\\_rate  \\div  100, 1) + fcf\\_year2  \\div  pow(1 + discount\\_rate  \\div  100, 2) + fcf\\_year3  \\div  pow(1 + discount\\_rate  \\div  100, 3) + fcf\\_year4  \\div  pow(1 + discount\\_rate  \\div  100, 4) + fcf\\_year5  \\div  pow(1 + discount\\_rate  \\div  100, 5) + (fcf\\_year5  \\times  (1 + terminal\\_growth  \\div  100)  \\div  ((discount\\_rate - terminal\\_growth)  \\div  100))  \\div  pow(1 + discount\\_rate  \\div  100, 5)",
        "logic_desc_zh": "先以 WACC 逐年折現 FCFF，再加入永續終值；此結果是企業價值，尚未加現金或減債務。股權價值與每股價值請使用 DCF 股權價值與 DCF 每股價值指標。",
        "logic_desc_en": "Discount FCFF at WACC each year and add the discounted terminal value. The result is enterprise value, before adding cash or subtracting debt. Use the DCF equity and DCF per-share indicators for the bridge.",
        "edge_cases_zh": "折現率必須高於永續增長率（r > g）；計算器會檢查此條件。FCFF 必須與 WACC 口徑一致，終值假設會高度影響結果。此結果是企業價值，不宜直接與股價比較。",
        "edge_cases_en": "The discount rate must be above terminal growth (r > g); the calculator enforces this condition. FCFF must be consistent with WACC, and terminal-value assumptions heavily affect the result. This is enterprise value, not a share price."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "估值與市場數據需使用同一時點、同一幣種與同一股數基礎；跨市場比較時另需注意匯率與交易時段。",
        "adjustment_en": "Keep valuation and market inputs on the same date, currency, and share base; cross-market comparisons also need care for currency and trading sessions."
      },
      "ui": {
        "thumbnail_type": "flow",
        "tags": [
          "DCF",
          "FCFF",
          "企業價值",
          "內在價值"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "valuation-fcff",
          "valuation-wacc",
          "valuation-dcf-equity",
          "valuation-dcf-per-share",
          "valuation-safety-margin"
        ]
      },
      "interpretation": {
        "standard_zh": "DCF 本身沒有高低標準；應先與企業價值比較，再透過加現金、減債務橋接到股權價值，除以流通股數後才與股價比較。折現率上升 1 個百分點或永續增長下降，都可能大幅降低估值。",
        "standard_en": "DCF has no absolute high or low. First compare with enterprise value, then add cash, subtract debt, and divide by shares before comparing with the share price. A one-point rise in the discount rate or a lower terminal growth can sharply reduce value.",
        "short_term_zh": "DCF 假設變動短期可能迅速改變估值；市場對利率與增長預期敏感。",
        "short_term_en": "Changes in DCF assumptions can quickly move valuation; markets are sensitive to rates and growth expectations.",
        "long_term_zh": "長期 DCF 價值取決於現金流持續性、再投資與折現率；模型輸出不是精確價格。",
        "long_term_en": "Long-run DCF value depends on cash-flow durability, reinvestment, and the discount rate; model output is not an exact price."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "DCF",
          "label_zh": "現金流折現",
          "label_en": "Discounted cash flow",
          "definition_zh": "將未來現金流折算為現值的估值方法。",
          "definition_en": "A valuation method that discounts future cash flows to present value."
        },
        {
          "term": "WACC",
          "label_zh": "加權平均資本成本",
          "label_en": "Weighted average required return on capital",
          "definition_zh": "股權與債務要求回報的市值加權平均。",
          "definition_en": "Market-value weighted average of required equity and debt returns."
        },
        {
          "term": "FCFF",
          "label_zh": "企業自由現金流",
          "label_en": "Free cash flow to firm",
          "definition_zh": "企業整體可用的自由現金流，尚未支付債務。",
          "definition_en": "Free cash flow available to the whole firm before debt payments."
        }
      ],
      "validation": [
        {
          "type": "greater_than",
          "left": "discount_rate",
          "right": "terminal_growth",
          "message_zh": "折現率（r）必須高於永續增長率（g）。",
          "message_en": "The discount rate (r) must be above terminal growth (g)."
        }
      ]
    },
    {
      "id": "valuation-dcf-equity",
      "slug": "dcf-equity",
      "name_zh": "DCF · 股權價值",
      "name_en": "DCF · Equity value",
      "abbr": "DCF equity",
      "title_zh": "DCF · 股權價值",
      "title_en": "DCF · Equity value",
      "subtitle_zh": "季度 · 企業價值加現金減債務",
      "subtitle_en": "Quarterly · enterprise value plus cash less debt",
      "category": "valuation",
      "sector_tags": [],
      "indicator_types": [
        "valuation"
      ],
      "frequency": "quarterly",
      "definition_zh": "DCF 股權價值是企業價值加上現金、減去總債務的橋接結果；亦可理解為企業價值減去淨債務。",
      "definition_en": "DCF equity value bridges enterprise value to equity value by adding cash and subtracting total debt, or by subtracting net debt.",
      "inputs": [
        {
          "key": "dcf_enterprise_value",
          "label_zh": "DCF 企業價值",
          "label_en": "DCF enterprise value",
          "unit": "currency",
          "placeholder_zh": "例如 1,200,000,000",
          "placeholder_en": "e.g. 1,200,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "cash",
          "label_zh": "現金及等價物",
          "label_en": "Cash and equivalents",
          "unit": "currency",
          "placeholder_zh": "例如 100,000,000",
          "placeholder_en": "e.g. 100,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "total_debt",
          "label_zh": "總債務",
          "label_en": "Total debt",
          "unit": "currency",
          "placeholder_zh": "例如 300,000,000",
          "placeholder_en": "e.g. 300,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "dcf_enterprise_value + cash - total_debt",
        "latex": "dcf\\_enterprise\\_value + cash - total\\_debt",
        "logic_desc_zh": "以 DCF 企業價值加上現金，再減去總債務。",
        "logic_desc_en": "Add cash to DCF enterprise value, then subtract total debt.",
        "edge_cases_zh": "現金與債務需與企業價值使用同一時點；需確認債務是否包含租賃負債與少數股東權益。",
        "edge_cases_en": "Cash and debt must use the same date as enterprise value; check whether debt includes lease liabilities and minority interests."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用與資產負債分類可能不同；比較不同公司前需統一會計口徑。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "DCF",
          "股權價值",
          "橋接"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "valuation-dcf",
          "valuation-dcf-per-share",
          "valuation-enterprise-value",
          "valuation-fcff"
        ]
      },
      "interpretation": {
        "standard_zh": "若企業價值已扣除現金，DCF 股權價值可直接相加減；若未扣除，須避免重複計算。結果可為負值，代表債務超過企業價值。",
        "standard_en": "If enterprise value already nets cash, avoid double-counting when adding it back; the result can be negative when debt exceeds enterprise value.",
        "short_term_zh": "股權價值上升短期支持每股價值；下降則相反。",
        "short_term_en": "Higher equity value can quickly support per-share value; lower equity value works in reverse.",
        "long_term_zh": "長期需看現金與債務的可持續性；高債務會放大股權價值波動。",
        "long_term_en": "Long-run analysis needs cash and debt sustainability; high debt amplifies equity-value volatility."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "EV",
          "label_zh": "企業價值",
          "label_en": "Enterprise value",
          "definition_zh": "市值加債務再減現金。",
          "definition_en": "Market capitalisation plus debt less cash."
        },
        {
          "term": "Net debt",
          "label_zh": "淨債務",
          "label_en": "Net debt",
          "definition_zh": "總債務減去現金及等價物。",
          "definition_en": "Total debt less cash and equivalents."
        }
      ]
    },
    {
      "id": "valuation-dcf-per-share",
      "slug": "dcf-per-share",
      "name_zh": "DCF · 每股價值",
      "name_en": "DCF · Value per share",
      "abbr": "DCF/share",
      "title_zh": "DCF · 每股價值",
      "title_en": "DCF · Value per share",
      "subtitle_zh": "季度 · 股權價值除以股數",
      "subtitle_en": "Quarterly · equity value per share",
      "category": "valuation",
      "sector_tags": [],
      "indicator_types": [
        "valuation"
      ],
      "frequency": "quarterly",
      "definition_zh": "DCF 每股價值是股權價值除以流通股數，便於與市場價格比較。",
      "definition_en": "DCF value per share divides equity value by shares outstanding for comparison with the market price.",
      "inputs": [
        {
          "key": "dcf_equity_value",
          "label_zh": "DCF 股權價值",
          "label_en": "DCF equity value",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000,000",
          "placeholder_en": "e.g. 1,000,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "shares_outstanding",
          "label_zh": "流通股數",
          "label_en": "Shares outstanding",
          "unit": "number",
          "placeholder_zh": "例如 100,000,000",
          "placeholder_en": "e.g. 100,000,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "dcf_equity_value / shares_outstanding",
        "latex": "dcf\\_equity\\_value  \\div  shares\\_outstanding",
        "logic_desc_zh": "以 DCF 股權價值除以流通股數。",
        "logic_desc_en": "Divide DCF equity value by shares outstanding.",
        "edge_cases_zh": "流通股數必須大於零；股權價值可為負值，此時每股價值失去一般比較意義。",
        "edge_cases_en": "Shares outstanding must be greater than zero; a negative equity value makes the per-share figure hard to compare."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用與資產負債分類可能不同；比較不同公司前需統一會計口徑。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "DCF",
          "每股價值",
          "內在價值"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "valuation-dcf",
          "valuation-dcf-equity",
          "valuation-safety-margin"
        ]
      },
      "interpretation": {
        "standard_zh": "每股價值高於市場價格代表潛在折價；低於則為溢價。DCF 是模型估計，需對折現率與終值假設做敏感度分析。",
        "standard_en": "A value per share above the market price implies a potential discount; below it, a premium. DCF is a model estimate and needs sensitivity analysis for discount-rate and terminal-value assumptions.",
        "short_term_zh": "每股價值上升短期可能支持估值；下降則相反。",
        "short_term_en": "A higher value per share can quickly support valuation; a lower one works in reverse.",
        "long_term_zh": "長期需看假設的可持續性；DCF 對終值與折現率高度敏感。",
        "long_term_en": "Long-run analysis needs durable assumptions; DCF is highly sensitive to terminal value and discount rate."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "DCF",
          "label_zh": "現金流折現",
          "label_en": "Discounted cash flow",
          "definition_zh": "將未來現金流折算為現值的估值方法。",
          "definition_en": "A valuation method that discounts future cash flows to present value."
        }
      ]
    },
    {
      "id": "valuation-dividend-yield",
      "slug": "dividend-yield",
      "name_zh": "股息率 · Dividend yield",
      "name_en": "Dividend yield",
      "abbr": "Dividend yield",
      "title_zh": "股息率 · Dividend yield",
      "title_en": "Dividend yield",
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
          "現金回報",
          "DP",
          "Dividend yield"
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
      "status": "active",
      "interpretation": {
        "standard_zh": "一般以 1% 以下偏低、1%–3% 為中等、5% 以上偏高；高股息可能反映高派息或高風險。",
        "standard_en": "A rough guide is below 1% low, 1%–3% moderate, and above 5% high; a high yield can reflect high payouts or high risk.",
        "short_term_zh": "股息率上升短期可能吸引收益型資金；但下降可能因價格上升或派息減少。",
        "short_term_en": "A higher yield can quickly attract income-focused capital; a lower yield may come from a price rise or a dividend cut.",
        "long_term_zh": "長期需看派息可持續性、盈利與現金流；高股息不代表總回報高。",
        "long_term_en": "Long-run sustainability depends on payout, earnings, and cash flow; a high yield does not guarantee total return."
      },
      "industry_thresholds": [
        {
          "industry_zh": "銀行業",
          "industry_en": "Banking",
          "range_zh": "4%–7%",
          "range_en": "4%–7%",
          "note_zh": "受盈利、資本充足率與派息政策影響。",
          "note_en": "Earnings, capital adequacy, and payout policy matter."
        },
        {
          "industry_zh": "能源與公用事業",
          "industry_en": "Energy & utilities",
          "range_zh": "3%–6%",
          "range_en": "3%–6%",
          "note_zh": "穩定現金流支持較高派息。",
          "note_en": "Stable cash flow supports higher payouts."
        },
        {
          "industry_zh": "房地產",
          "industry_en": "Real estate",
          "range_zh": "3%–8%",
          "range_en": "3%–8%",
          "note_zh": "受項目結轉與負債水平影響。",
          "note_en": "Project recognition and leverage matter."
        },
        {
          "industry_zh": "製造業",
          "industry_en": "Manufacturing",
          "range_zh": "1%–3%",
          "range_en": "1%–3%",
          "note_zh": "周期與資本開支會影響。",
          "note_en": "Cycles and capital spending matter."
        },
        {
          "industry_zh": "消費零售",
          "industry_en": "Consumer & retail",
          "range_zh": "1%–4%",
          "range_en": "1%–4%",
          "note_zh": "增長與派息政策會影響。",
          "note_en": "Growth and payout policy matter."
        },
        {
          "industry_zh": "科技與 SaaS",
          "industry_en": "Technology & SaaS",
          "range_zh": "0%–1%",
          "range_en": "0%–1%",
          "note_zh": "多數增長型公司保留現金再投資。",
          "note_en": "Most growth companies retain cash for reinvestment."
        }
      ]
    },
    {
      "id": "valuation-earnings-yield",
      "slug": "earnings-yield",
      "name_zh": "Earnings Yield (Joel Greenblatt) % · 盈利收益率",
      "name_en": "Earnings Yield (Joel Greenblatt) %",
      "abbr": "Earnings yield",
      "title_zh": "Earnings Yield (Joel Greenblatt) % · 盈利收益率",
      "title_en": "Earnings Yield (Joel Greenblatt) %",
      "subtitle_zh": "每日 · EBIT 相對企業價值",
      "subtitle_en": "Daily · EBIT relative to enterprise value",
      "category": "valuation",
      "sector_tags": [],
      "indicator_types": [
        "valuation"
      ],
      "frequency": "daily",
      "definition_zh": "Greenblatt 盈利收益率以 EBIT 除以企業價值，衡量市場為每一元企業價值支付的經營盈利。",
      "definition_en": "Greenblatt earnings yield divides EBIT by enterprise value to measure operating earnings per unit of enterprise value.",
      "inputs": [
        {
          "key": "ebit",
          "label_zh": "息稅前利潤",
          "label_en": "EBIT",
          "unit": "currency",
          "placeholder_zh": "例如 100,000,000",
          "placeholder_en": "e.g. 100,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "enterprise_value",
          "label_zh": "企業價值",
          "label_en": "Enterprise value",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000,000",
          "placeholder_en": "e.g. 1,000,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "ebit / enterprise_value * 100",
        "latex": "ebit  \\div  enterprise\\_value  \\times  100",
        "logic_desc_zh": "以 EBIT 除以企業價值，再乘以 100。",
        "logic_desc_en": "Divide EBIT by enterprise value and multiply by 100.",
        "edge_cases_zh": "企業價值需為正數；EBIT 與企業價值需使用同一時點與同一口徑。",
        "edge_cases_en": "Enterprise value must be positive; EBIT and enterprise value must use the same date and basis."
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
        "adjustment_zh": "不同會計準則對收入、費用與資產負債分類可能不同；比較不同公司前需統一會計口徑。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "收益率",
          "企業價值",
          "篩選"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "valuation-ev-ebitda",
          "valuation-enterprise-value",
          "valuation-greenblatt-roc"
        ]
      },
      "interpretation": {
        "standard_zh": "收益率越高，代表相對於企業價值而言盈利越便宜；可與同業、歷史與無風險利率比較，但行業差異大。",
        "standard_en": "A higher yield means earnings are cheaper relative to enterprise value; compare with peers, history, and the risk-free rate, but industries differ.",
        "short_term_zh": "收益率上升短期可能吸引價值篩選資金；下降則相反。",
        "short_term_en": "A rising yield can quickly attract value-screen capital; a falling yield works in reverse.",
        "long_term_zh": "長期需要看 EBIT 的可持續性與資本開支需求；高收益率可能反映周期性高點。",
        "long_term_en": "Long-run analysis needs EBIT durability and capital-spending needs; a high yield can reflect a cyclical peak."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Earnings yield",
          "label_zh": "盈利收益率",
          "label_en": "Earnings yield",
          "definition_zh": "EBIT 相對企業價值的比率。",
          "definition_en": "EBIT relative to enterprise value."
        },
        {
          "term": "EBIT",
          "label_zh": "息稅前利潤",
          "label_en": "Earnings before interest and taxes",
          "definition_zh": "扣除利息與稅項前的經營利潤。",
          "definition_en": "Operating profit before interest and taxes."
        },
        {
          "term": "EV",
          "label_zh": "企業價值",
          "label_en": "Enterprise value",
          "definition_zh": "市值加債務再減現金。",
          "definition_en": "Market capitalisation plus debt less cash."
        }
      ]
    },
    {
      "id": "valuation-enterprise-value",
      "slug": "enterprise-value",
      "name_zh": "企業價值 · Enterprise value",
      "name_en": "Enterprise value",
      "abbr": "EV",
      "title_zh": "企業價值 · Enterprise value",
      "title_en": "Enterprise value",
      "subtitle_zh": "每日 · 股權與債務的整體價值",
      "subtitle_en": "Daily · value of equity and debt together",
      "category": "valuation",
      "sector_tags": [],
      "indicator_types": [
        "valuation"
      ],
      "frequency": "daily",
      "definition_zh": "企業價值是股權市值加上債務、再減去現金，衡量整個企業的總價值。",
      "definition_en": "Enterprise value adds debt to market capitalisation and subtracts cash to measure the value of the whole business.",
      "inputs": [
        {
          "key": "market_cap",
          "label_zh": "市值",
          "label_en": "Market capitalisation",
          "unit": "currency",
          "placeholder_zh": "例如 500,000,000",
          "placeholder_en": "e.g. 500,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "total_debt",
          "label_zh": "總負債",
          "label_en": "Total debt",
          "unit": "currency",
          "placeholder_zh": "例如 200,000,000",
          "placeholder_en": "e.g. 200,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "cash",
          "label_zh": "現金",
          "label_en": "Cash",
          "unit": "currency",
          "placeholder_zh": "例如 50,000,000",
          "placeholder_en": "e.g. 50,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "market_cap + total_debt - cash",
        "latex": "market\\_cap + total\\_debt - cash",
        "logic_desc_zh": "以市值加上總負債，再減去現金。",
        "logic_desc_en": "Add total debt to market capitalisation, then subtract cash.",
        "edge_cases_zh": "市值、債務與現金需使用同一時點與同一幣種；不同資本結構的公司不宜只看市值。",
        "edge_cases_en": "Market capitalisation, debt, and cash must use the same date and currency; comparing market values alone can mislead across capital structures."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "估值與市場數據需使用同一時點、同一幣種與同一股數基礎；跨市場比較時另需注意匯率與交易時段。",
        "adjustment_en": "Keep valuation and market inputs on the same date, currency, and share base; cross-market comparisons also need care for currency and trading sessions."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "企業價值",
          "資本結構",
          "併購"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "valuation-ev-ebitda",
          "valuation-wacc",
          "valuation-dcf"
        ]
      },
      "interpretation": {
        "standard_zh": "企業價值本身沒有高低標準；應與 EBITDA、收入、資產或同業比較。EV/EBITDA 常見以 5–10 倍為中等參考，但行業差異大。",
        "standard_en": "Enterprise value has no absolute high or low; compare with EBITDA, revenue, assets, or peers. An EV/EBITDA of 5×–10× is a rough mid-range reference, but industries differ.",
        "short_term_zh": "企業價值上升短期提高收購與估值門檻；下降可能反映股價或債務變化。",
        "short_term_en": "A rising enterprise value can quickly raise acquisition and valuation hurdles; a decline may reflect equity or debt changes.",
        "long_term_zh": "長期企業價值需與現金流與資本回報匹配；高負債會放大企業價值波動。",
        "long_term_en": "Long-run enterprise value should be matched with cash flow and capital returns; high debt amplifies its volatility."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "EV",
          "label_zh": "企業價值",
          "label_en": "Enterprise value",
          "definition_zh": "市值加債務再減現金。",
          "definition_en": "Market capitalisation plus debt less cash."
        }
      ]
    },
    {
      "id": "valuation-ep",
      "slug": "ep",
      "name_zh": "EP · 市盈率倒數",
      "name_en": "EP · Earnings yield (inverse P/E)",
      "abbr": "EP",
      "title_zh": "EP · 市盈率倒數",
      "title_en": "EP · Earnings yield (inverse P/E)",
      "subtitle_zh": "季度 · 淨利潤相對市值",
      "subtitle_en": "Quarterly · net income relative to market cap",
      "category": "valuation",
      "sector_tags": [],
      "indicator_types": [
        "valuation"
      ],
      "frequency": "quarterly",
      "definition_zh": "EP 以淨利潤（TTM）除以總市值，是市盈率的倒數；數值越高代表相對盈利越便宜。",
      "definition_en": "EP divides net income (TTM) by market capitalisation; it is the inverse of P/E, with higher values indicating cheaper earnings.",
      "inputs": [
        {
          "key": "net_income_ttm",
          "label_zh": "淨利潤（TTM）",
          "label_en": "Net income (TTM)",
          "unit": "currency",
          "placeholder_zh": "例如 100,000,000",
          "placeholder_en": "e.g. 100,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "market_cap",
          "label_zh": "總市值",
          "label_en": "Market capitalisation",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000,000",
          "placeholder_en": "e.g. 1,000,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "net_income_ttm / market_cap * 100",
        "latex": "net\\_income\\_ttm  \\div  market\\_cap  \\times  100",
        "logic_desc_zh": "以淨利潤（TTM）除以總市值，再乘以 100。",
        "logic_desc_en": "Divide net income (TTM) by market capitalisation and multiply by 100.",
        "edge_cases_zh": "市值不可為零；虧損公司 EP 為負，需與正盈利公司分開排序。",
        "edge_cases_en": "Market capitalisation must not be zero; loss-making companies have negative EP and should be ranked separately."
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
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "EP",
          "估值",
          "盈利收益率"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "valuation-pe",
          "valuation-earnings-yield"
        ]
      },
      "interpretation": {
        "standard_zh": "EP 越高越便宜，但沒有統一行業門檻；與自身歷史、同業及利率比較。",
        "standard_en": "A higher EP is cheaper, but there is no universal industry threshold; compare with history, peers, and rates.",
        "short_term_zh": "EP 上升短期可能吸引價值排序資金；下降代表估值變貴或盈利下修。",
        "short_term_en": "A rising EP can attract value-screening capital; a decline means richer valuation or lower earnings.",
        "long_term_zh": "長期 EP 需與盈利質量及再投資回報一起看；高 EP 可能是價值陷阱。",
        "long_term_en": "Long-run EP needs earnings quality and reinvestment returns; high EP can be a value trap."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "EP",
          "label_zh": "市盈率倒數",
          "label_en": "Earnings yield (inverse P/E)",
          "definition_zh": "EP 以淨利潤（TTM）除以總市值，是市盈率的倒數；數值越高代表相對盈利越便宜。",
          "definition_en": "EP divides net income (TTM) by market capitalisation; it is the inverse of P/E, with higher values indicating cheaper earnings."
        }
      ],
      "valuation_group": "yield"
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
          "倍數",
          "EV/EBITDA"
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
      "status": "active",
      "interpretation": {
        "standard_zh": "一般以 5 倍以下偏低、5–10 倍為中等、10–15 倍偏高、15 倍以上很高；資本密集度與增長會影響。",
        "standard_en": "A rough guide is below 5× low, 5×–10× moderate, 10×–15× high, and above 15× very high; capital intensity and growth matter.",
        "short_term_zh": "倍數上升短期反映市場對整體企業價值的定價；下降則相反。",
        "short_term_en": "A rising multiple can quickly reflect how the market values the whole business; a falling multiple works in reverse.",
        "long_term_zh": "長期需看 EBITDA 質量、資本開支與增長；純粹比較倍數可能忽略資本需求。",
        "long_term_en": "Long-run analysis needs EBITDA quality, capital spending, and growth; comparing multiples alone can ignore capital needs."
      },
      "key_terms": [
        {
          "term": "EV",
          "label_zh": "企業價值",
          "label_en": "Enterprise value",
          "definition_zh": "市值加債務再減現金。",
          "definition_en": "Market capitalisation plus debt less cash."
        },
        {
          "term": "EBITDA",
          "label_zh": "息稅折舊攤銷前利潤",
          "label_en": "Earnings before interest, taxes, depreciation, and amortisation",
          "definition_zh": "扣除利息、稅項、折舊與攤銷前的盈利。",
          "definition_en": "Earnings before interest, taxes, depreciation, and amortisation."
        }
      ],
      "industry_thresholds": [
        {
          "industry_zh": "銀行業",
          "industry_en": "Banking",
          "range_zh": "不適用",
          "range_en": "Not meaningful",
          "note_zh": "銀行沒有一般 EBITDA 概念。",
          "note_en": "The ordinary EBITDA concept does not apply to banks."
        },
        {
          "industry_zh": "能源與公用事業",
          "industry_en": "Energy & utilities",
          "range_zh": "8–12×",
          "range_en": "8–12×",
          "note_zh": "穩定現金流與監管回報支撐。",
          "note_en": "Stable cash flow and regulated returns support this range."
        },
        {
          "industry_zh": "房地產",
          "industry_en": "Real estate",
          "range_zh": "8–12×",
          "range_en": "8–12×",
          "note_zh": "槓桿與項目周期會影響。",
          "note_en": "Leverage and project cycles matter."
        },
        {
          "industry_zh": "製造業",
          "industry_en": "Manufacturing",
          "range_zh": "6–10×",
          "range_en": "6–10×",
          "note_zh": "周期與資本開支會影響。",
          "note_en": "Cycles and capital spending matter."
        },
        {
          "industry_zh": "消費零售",
          "industry_en": "Consumer & retail",
          "range_zh": "6–10×",
          "range_en": "6–10×",
          "note_zh": "租賃負債與增長會影響。",
          "note_en": "Lease liabilities and growth matter."
        },
        {
          "industry_zh": "科技與 SaaS",
          "industry_en": "Technology & SaaS",
          "range_zh": "15–30×",
          "range_en": "15–30×",
          "note_zh": "高增長、高毛利可支撐較高倍數。",
          "note_en": "High growth and high gross margin support higher multiples."
        }
      ]
    },
    {
      "id": "valuation-fcfe",
      "slug": "fcfe",
      "name_zh": "FCFE · 股權自由現金流",
      "name_en": "FCFE · Free cash flow to equity",
      "abbr": "FCFE",
      "title_zh": "FCFE · 股權自由現金流",
      "title_en": "FCFE · Free cash flow to equity",
      "subtitle_zh": "季度 · 股東可支配現金流",
      "subtitle_en": "Quarterly · cash flow available to shareholders",
      "category": "valuation",
      "sector_tags": [],
      "indicator_types": [
        "cashflow"
      ],
      "frequency": "quarterly",
      "definition_zh": "FCFE 是股東在考慮債務利息與淨借款後可獲得的自由現金流，常與股權要求回報率搭配使用。",
      "definition_en": "FCFE is free cash flow available to shareholders after debt interest and net borrowing; it is paired with the required return on equity.",
      "inputs": [
        {
          "key": "fcff",
          "label_zh": "企業自由現金流",
          "label_en": "Free cash flow to firm",
          "unit": "currency",
          "placeholder_zh": "例如 70,000,000",
          "placeholder_en": "e.g. 70,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "interest_expense",
          "label_zh": "利息費用",
          "label_en": "Interest expense",
          "unit": "currency",
          "placeholder_zh": "例如 15,000,000",
          "placeholder_en": "e.g. 15,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "tax_rate",
          "label_zh": "企業稅率",
          "label_en": "Corporate tax rate",
          "unit": "percent",
          "placeholder_zh": "例如 25",
          "placeholder_en": "e.g. 25",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "net_borrowing",
          "label_zh": "淨借款",
          "label_en": "Net borrowing",
          "unit": "currency",
          "placeholder_zh": "例如 5,000,000",
          "placeholder_en": "e.g. 5,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "fcff - interest_expense * (1 - tax_rate / 100) + net_borrowing",
        "latex": "fcff - interest\\_expense  \\times  (1 - tax\\_rate  \\div  100) + net\\_borrowing",
        "logic_desc_zh": "以 FCFF 減去稅後利息費用，再加上淨借款。",
        "logic_desc_en": "Subtract after-tax interest expense from FCFF, then add net borrowing.",
        "edge_cases_zh": "淨借款可為負值（淨還債）；FCFF 與利息資料需同一期間與同一債務口徑。",
        "edge_cases_en": "Net borrowing can be negative; FCFF and interest data must use the same period and debt basis."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用與資產負債分類可能不同；比較不同公司前需統一會計口徑。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "FCFE",
          "股權現金流",
          "股東"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "valuation-fcff",
          "valuation-dcf-equity",
          "general-free-cashflow"
        ]
      },
      "interpretation": {
        "standard_zh": "FCFE 越高且越穩定，股東可分配現金越多；但高槓桿下的 FCFE 波動更大。",
        "standard_en": "Higher and steadier FCFE means more distributable cash to shareholders; FCFE is more volatile under high leverage.",
        "short_term_zh": "FCFE 上升短期可能支持股利與回購；下降則相反。",
        "short_term_en": "Higher FCFE can quickly support dividends and buybacks; lower FCFE works in reverse.",
        "long_term_zh": "長期需看資本結構、債務到期與再投資；高負債可能壓縮股東現金流。",
        "long_term_en": "Long-run analysis needs capital structure, debt maturities, and reinvestment; high debt can squeeze shareholder cash flow."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "FCFE",
          "label_zh": "股權自由現金流",
          "label_en": "Free cash flow to equity",
          "definition_zh": "股東在債務利息與淨借款後可獲得的現金流。",
          "definition_en": "Cash flow available to shareholders after interest and net borrowing."
        },
        {
          "term": "FCFF",
          "label_zh": "企業自由現金流",
          "label_en": "Free cash flow to firm",
          "definition_zh": "企業整體可用的自由現金流，尚未支付債務。",
          "definition_en": "Free cash flow available to the whole firm before debt payments."
        }
      ]
    },
    {
      "id": "valuation-fcff",
      "slug": "fcff",
      "name_zh": "FCFF · 企業自由現金流",
      "name_en": "FCFF · Free cash flow to firm",
      "abbr": "FCFF",
      "title_zh": "FCFF · 企業自由現金流",
      "title_en": "FCFF · Free cash flow to firm",
      "subtitle_zh": "季度 · 企業整體現金流",
      "subtitle_en": "Quarterly · cash flow to the whole firm",
      "category": "valuation",
      "sector_tags": [],
      "indicator_types": [
        "cashflow"
      ],
      "frequency": "quarterly",
      "definition_zh": "FCFF 是企業在滿足營運與資本開支後、尚未支付債務利息前的自由現金流，是 DCF 使用 WACC 折現的常見現金流口徑。",
      "definition_en": "FCFF is free cash flow available to the whole firm before debt payments, after operating needs and capital spending; it is the cash-flow basis normally discounted at WACC in DCF.",
      "inputs": [
        {
          "key": "ebit",
          "label_zh": "息稅前利潤",
          "label_en": "EBIT",
          "unit": "currency",
          "placeholder_zh": "例如 100,000,000",
          "placeholder_en": "e.g. 100,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "tax_rate",
          "label_zh": "企業稅率",
          "label_en": "Corporate tax rate",
          "unit": "percent",
          "placeholder_zh": "例如 25",
          "placeholder_en": "e.g. 25",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "depreciation_amortization",
          "label_zh": "折舊與攤銷",
          "label_en": "Depreciation and amortisation",
          "unit": "currency",
          "placeholder_zh": "例如 20,000,000",
          "placeholder_en": "e.g. 20,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "capital_expenditure",
          "label_zh": "資本開支",
          "label_en": "Capital expenditure",
          "unit": "currency",
          "placeholder_zh": "例如 40,000,000",
          "placeholder_en": "e.g. 40,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "increase_working_capital",
          "label_zh": "營運資金增加額",
          "label_en": "Increase in working capital",
          "unit": "currency",
          "placeholder_zh": "例如 10,000,000",
          "placeholder_en": "e.g. 10,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "ebit * (1 - tax_rate / 100) + depreciation_amortization - capital_expenditure - increase_working_capital",
        "latex": "ebit  \\times  (1 - tax\\_rate  \\div  100) + depreciation\\_amortization - capital\\_expenditure - increase\\_working\\_capital",
        "logic_desc_zh": "以 EBIT 乘以（1 − 稅率），加回折舊與攤銷，再減去資本開支與營運資金增加額。",
        "logic_desc_en": "Multiply EBIT by (1 - tax rate), add back depreciation and amortisation, then subtract capital expenditure and the increase in working capital.",
        "edge_cases_zh": "營運資金增加額可為負值；FCFF 可為負，需與資本開支與投資周期一起看。",
        "edge_cases_en": "The increase in working capital can be negative; FCFF can be negative and should be read with capital spending and the investment cycle."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用與資產負債分類可能不同；比較不同公司前需統一會計口徑。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "FCFF",
          "現金流",
          "企業價值"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "valuation-dcf",
          "valuation-wacc",
          "general-operating-cashflow"
        ]
      },
      "interpretation": {
        "standard_zh": "FCFF 越高且越穩定，越能支持企業價值；與 EBITDA 不同，FCFF 已扣除資本開支與營運資金變化。",
        "standard_en": "A higher and more stable FCFF supports enterprise value; unlike EBITDA, FCFF deducts capital spending and working-capital changes.",
        "short_term_zh": "FCFF 上升短期可能改善估值與償債能力；下降則增加融資壓力。",
        "short_term_en": "Higher FCFF can quickly improve valuation and debt capacity; lower FCFF increases financing pressure.",
        "long_term_zh": "長期需看現金流可持續性、資本開支回報與再投資；高增長也可能消耗現金。",
        "long_term_en": "Long-run analysis needs cash-flow durability, capital-spending returns, and reinvestment; high growth can consume cash."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "FCFF",
          "label_zh": "企業自由現金流",
          "label_en": "Free cash flow to firm",
          "definition_zh": "企業整體可用的自由現金流，尚未支付債務。",
          "definition_en": "Free cash flow available to the whole firm before debt payments."
        },
        {
          "term": "EBIT",
          "label_zh": "息稅前利潤",
          "label_en": "Earnings before interest and taxes",
          "definition_zh": "扣除利息與稅項前的經營利潤。",
          "definition_en": "Operating profit before interest and taxes."
        }
      ]
    },
    {
      "id": "valuation-forward-rate-of-return",
      "slug": "forward-rate-of-return",
      "name_zh": "Forward Rate of Return (Yacktman) %",
      "name_en": "Forward Rate of Return (Yacktman) %",
      "abbr": "Forward rate",
      "title_zh": "Forward Rate of Return (Yacktman) %",
      "title_en": "Forward Rate of Return (Yacktman) %",
      "subtitle_zh": "每日 · 正常化現金流回報",
      "subtitle_en": "Daily · normalised cash-flow return",
      "category": "valuation",
      "sector_tags": [],
      "indicator_types": [
        "valuation"
      ],
      "frequency": "daily",
      "definition_zh": "Yacktman 的 Forward Rate of Return 以正常化自由現金流除以企業價值，估算投資者可能獲得的現金流回報。",
      "definition_en": "The Yacktman forward rate of return divides normalised free cash flow by enterprise value to estimate the cash-flow return available to investors.",
      "inputs": [
        {
          "key": "normalized_fcf",
          "label_zh": "正常化自由現金流",
          "label_en": "Normalised free cash flow",
          "unit": "currency",
          "placeholder_zh": "例如 80,000,000",
          "placeholder_en": "e.g. 80,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "enterprise_value",
          "label_zh": "企業價值",
          "label_en": "Enterprise value",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000,000",
          "placeholder_en": "e.g. 1,000,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "normalized_fcf / enterprise_value * 100",
        "latex": "normalized\\_fcf  \\div  enterprise\\_value  \\times  100",
        "logic_desc_zh": "以正常化自由現金流除以企業價值，再乘以 100。",
        "logic_desc_en": "Divide normalised free cash flow by enterprise value and multiply by 100.",
        "edge_cases_zh": "企業價值需為正數；正常化現金流需使用同一期間與同一資本開支口徑。",
        "edge_cases_en": "Enterprise value must be positive; normalised cash flow must use the same period and capital-expenditure basis."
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
        "adjustment_zh": "不同會計準則對收入、費用與資產負債分類可能不同；比較不同公司前需統一會計口徑。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "收益率",
          "現金流",
          "篩選"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "valuation-fcff",
          "valuation-enterprise-value",
          "valuation-earnings-yield"
        ]
      },
      "interpretation": {
        "standard_zh": "回報率越高，潛在現金流收益越高；應與利率、通脹與同業比較，而非設定統一門檻。",
        "standard_en": "A higher return implies a higher potential cash-flow yield; compare it with rates, inflation, and peers rather than one fixed threshold.",
        "short_term_zh": "回報率上升短期可能吸引收益型資金；下降則相反。",
        "short_term_en": "A rising return can quickly attract income-focused capital; a falling one works in reverse.",
        "long_term_zh": "長期需看現金流的可持續性與再投資；正常化假設可能過度樂觀。",
        "long_term_en": "Long-run analysis needs cash-flow durability and reinvestment; normalisation assumptions can be too optimistic."
      },
      "version": "1.0",
      "status": "active",
      "valuation_group": "yield",
      "key_terms": [
        {
          "term": "Forward rate of return",
          "label_zh": "前瞻現金流回報率",
          "label_en": "Forward rate of return",
          "definition_zh": "正常化自由現金流相對企業價值的比率。",
          "definition_en": "Normalised free cash flow relative to enterprise value."
        },
        {
          "term": "Normalized FCF",
          "label_zh": "正常化自由現金流",
          "label_en": "Normalised free cash flow",
          "definition_zh": "經調整一次性項目後、代表常態經營的自由現金流。",
          "definition_en": "Free cash flow adjusted for one-off items to represent normal operations."
        },
        {
          "term": "EV",
          "label_zh": "企業價值",
          "label_en": "Enterprise value",
          "definition_zh": "市值加債務再減現金。",
          "definition_en": "Market capitalisation plus debt less cash."
        }
      ]
    },
    {
      "id": "valuation-graham-value",
      "slug": "graham-value",
      "name_zh": "格雷厄姆估值 · Graham number",
      "name_en": "Graham number",
      "abbr": "Graham number",
      "title_zh": "格雷厄姆估值 · Graham number",
      "title_en": "Graham number",
      "subtitle_zh": "季度 · 保守的每股價值上限",
      "subtitle_en": "Quarterly · conservative per-share value benchmark",
      "category": "valuation",
      "sector_tags": [],
      "indicator_types": [
        "valuation"
      ],
      "frequency": "quarterly",
      "definition_zh": "格雷厄姆數以每股盈利與每股淨資產的平方根，結合 15 倍市盈率與 1.5 倍市淨率的保守上限。",
      "definition_en": "The Graham number combines earnings per share and book value per share using a conservative 15× earnings and 1.5× book ceiling.",
      "inputs": [
        {
          "key": "eps",
          "label_zh": "每股盈利",
          "label_en": "Earnings per share",
          "unit": "currency",
          "placeholder_zh": "例如 2",
          "placeholder_en": "e.g. 2",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "book_value_per_share",
          "label_zh": "每股淨資產",
          "label_en": "Book value per share",
          "unit": "currency",
          "placeholder_zh": "例如 10",
          "placeholder_en": "e.g. 10",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "sqrt(22.5 * eps * book_value_per_share)",
        "latex": "sqrt(22.5  \\times  eps  \\times  book\\_value\\_per\\_share)",
        "logic_desc_zh": "先以 22.5 乘上每股盈利與每股淨資產，再取其平方根。",
        "logic_desc_en": "Multiply 22.5 by earnings per share and book value per share, then take the square root.",
        "edge_cases_zh": "每股盈利與每股淨資產需同為正數；負值或零會令公式沒有有意義的實數結果。",
        "edge_cases_en": "Earnings per share and book value per share must both be positive; zero or negative values make the square root of no meaningful use."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "估值與市場數據需使用同一時點、同一幣種與同一股數基礎；跨市場比較時另需注意匯率與交易時段。",
        "adjustment_en": "Keep valuation and market inputs on the same date, currency, and share base; cross-market comparisons also need care for currency and trading sessions."
      },
      "ui": {
        "thumbnail_type": "ring",
        "tags": [
          "格雷厄姆",
          "內在價值",
          "安全邊際"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "valuation-pe",
          "valuation-pb",
          "valuation-safety-margin"
        ]
      },
      "interpretation": {
        "standard_zh": "價格低於格雷厄姆數通常被視為保守價值區，高於則為溢價；它是粗略上限，不是完整內在價值。",
        "standard_en": "A price below the Graham number is often read as a conservative value zone and above it as a premium; it is a rough ceiling, not a full intrinsic value.",
        "short_term_zh": "價格遠低於格雷厄姆數短期可能吸引價值資金；高於則可能反映增長預期。",
        "short_term_en": "A price well below the Graham number can quickly attract value-oriented capital; a price above it may reflect growth expectations.",
        "long_term_zh": "長期需配合盈利質量、資產負債表與增長；格雷厄姆數忽略無形資產與成長。",
        "long_term_en": "Long-run use requires earnings quality, the balance sheet, and growth; the Graham number ignores intangibles and growth."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "EPS",
          "label_zh": "每股盈利",
          "label_en": "Earnings per share",
          "definition_zh": "公司淨利潤除以流通股數。",
          "definition_en": "Net income divided by shares outstanding."
        },
        {
          "term": "BVPS",
          "label_zh": "每股淨資產",
          "label_en": "Book value per share",
          "definition_zh": "股東權益除以流通股數。",
          "definition_en": "Shareholders equity divided by shares outstanding."
        },
        {
          "term": "Graham number",
          "label_zh": "格雷厄姆數",
          "label_en": "Graham number",
          "definition_zh": "以每股盈利與每股淨資產估算的保守價值上限。",
          "definition_en": "A conservative value ceiling estimated from EPS and book value per share."
        }
      ]
    },
    {
      "id": "valuation-greenblatt-roc",
      "slug": "greenblatt-roc",
      "name_zh": "ROC (Joel Greenblatt) % · 資本回報率",
      "name_en": "ROC (Joel Greenblatt) %",
      "abbr": "ROC",
      "title_zh": "ROC (Joel Greenblatt) % · 資本回報率",
      "title_en": "ROC (Joel Greenblatt) %",
      "subtitle_zh": "季度 · EBIT 相對投入資本",
      "subtitle_en": "Quarterly · EBIT relative to capital employed",
      "category": "valuation",
      "sector_tags": [],
      "indicator_types": [
        "valuation"
      ],
      "frequency": "quarterly",
      "definition_zh": "Greenblatt 的 ROC 以 EBIT 除以淨營運資金與淨固定資產之和，衡量企業使用投入資本創造經營利潤的效率。",
      "definition_en": "Greenblatt return on capital divides EBIT by net working capital plus net fixed assets to measure operating profit generated from capital employed.",
      "inputs": [
        {
          "key": "ebit",
          "label_zh": "息稅前利潤",
          "label_en": "EBIT",
          "unit": "currency",
          "placeholder_zh": "例如 100,000,000",
          "placeholder_en": "e.g. 100,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "net_working_capital",
          "label_zh": "淨營運資金",
          "label_en": "Net working capital",
          "unit": "currency",
          "placeholder_zh": "例如 150,000,000",
          "placeholder_en": "e.g. 150,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "net_fixed_assets",
          "label_zh": "淨固定資產",
          "label_en": "Net fixed assets",
          "unit": "currency",
          "placeholder_zh": "例如 350,000,000",
          "placeholder_en": "e.g. 350,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "ebit / (net_working_capital + net_fixed_assets) * 100",
        "latex": "ebit  \\div  (net\\_working\\_capital + net\\_fixed\\_assets)  \\times  100",
        "logic_desc_zh": "先把淨營運資金與淨固定資產相加，再以 EBIT 除以該總額並乘以 100。",
        "logic_desc_en": "Add net working capital and net fixed assets, divide EBIT by the total, and multiply by 100.",
        "edge_cases_zh": "投入資本總額不可為零；淨營運資金可為負值，需檢查其商業含義。",
        "edge_cases_en": "The capital base must not be zero; net working capital can be negative, so check its business meaning."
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
        "adjustment_zh": "不同會計準則對收入、費用與資產負債分類可能不同；比較不同公司前需統一會計口徑。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "資本回報",
          "企業價值",
          "篩選"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-roic",
          "valuation-wacc",
          "valuation-earnings-yield"
        ]
      },
      "interpretation": {
        "standard_zh": "一般以 15% 以上為較好、10%–15% 為中等、10% 以下為較弱作粗略參考；不同行業與資本結構差異大。",
        "standard_en": "A rough guide is above 15% good, 10%–15% moderate, and below 10% weak; industries and capital structures differ.",
        "short_term_zh": "ROC 上升短期支持盈利與估值預期；下降則相反。",
        "short_term_en": "A rising ROC can quickly support earnings and valuation expectations; a falling one works in reverse.",
        "long_term_zh": "長期需看再投資機會與資本紀律；高 ROC 可能吸引競爭。",
        "long_term_en": "Long-run analysis needs reinvestment opportunities and capital discipline; high ROC can attract competition."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "ROC",
          "label_zh": "投入資本回報率",
          "label_en": "Return on capital",
          "definition_zh": "EBIT 相對淨營運資金與淨固定資產的比率。",
          "definition_en": "EBIT relative to net working capital plus net fixed assets."
        },
        {
          "term": "EBIT",
          "label_zh": "息稅前利潤",
          "label_en": "Earnings before interest and taxes",
          "definition_zh": "扣除利息與稅項前的經營利潤。",
          "definition_en": "Operating profit before interest and taxes."
        },
        {
          "term": "Net working capital",
          "label_zh": "淨營運資金",
          "label_en": "Net working capital",
          "definition_zh": "流動資產減去流動負債。",
          "definition_en": "Current assets less current liabilities."
        }
      ]
    },
    {
      "id": "valuation-median-ps-value",
      "slug": "median-ps-value",
      "name_zh": "Median PS Value · 中位市銷率估值",
      "name_en": "Median PS Value",
      "abbr": "Median PS",
      "title_zh": "Median PS Value · 中位市銷率估值",
      "title_en": "Median PS Value",
      "subtitle_zh": "季度 · 歷史中位 P/S",
      "subtitle_en": "Quarterly · historical median P/S",
      "category": "valuation",
      "sector_tags": [],
      "indicator_types": [
        "valuation"
      ],
      "frequency": "quarterly",
      "definition_zh": "Median PS Value 以歷史中位市銷率乘以每股收入，估算股票回到自身中位市銷率時的每股價值。",
      "definition_en": "Median PS Value multiplies the historical median price-to-sales ratio by revenue per share to estimate per-share value at the company own median multiple.",
      "inputs": [
        {
          "key": "median_ps_ratio",
          "label_zh": "歷史中位市銷率",
          "label_en": "Median price-to-sales ratio",
          "unit": "times",
          "placeholder_zh": "例如 2.5",
          "placeholder_en": "e.g. 2.5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "revenue_per_share",
          "label_zh": "每股收入",
          "label_en": "Revenue per share",
          "unit": "currency",
          "placeholder_zh": "例如 30",
          "placeholder_en": "e.g. 30",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "median_ps_ratio * revenue_per_share",
        "latex": "median\\_ps\\_ratio  \\times  revenue\\_per\\_share",
        "logic_desc_zh": "以歷史中位市銷率乘以每股收入。",
        "logic_desc_en": "Multiply the historical median price-to-sales ratio by revenue per share.",
        "edge_cases_zh": "每股收入需為正；中位市銷率需使用足夠長的歷史期間與一致的收入口徑。",
        "edge_cases_en": "Revenue per share should be positive; use a long enough history and a consistent revenue basis for the median multiple."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用與資產負債分類可能不同；比較不同公司前需統一會計口徑。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "市銷率",
          "合理價",
          "歷史中位"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "valuation-pe",
          "valuation-peter-lynch-fair-value"
        ]
      },
      "interpretation": {
        "standard_zh": "價格低於中位市銷率估值代表相對自身歷史折價；高於則為溢價。低利潤率或高增長公司可能需要不同框架。",
        "standard_en": "A price below the median PS value indicates a discount to its own history; above it, a premium. Low-margin or high-growth companies may need a different framework.",
        "short_term_zh": "估值低於歷史中位短期可能吸引均值回歸資金；高於則相反。",
        "short_term_en": "A valuation below the historical median can quickly attract mean-reversion capital; above it works in reverse.",
        "long_term_zh": "長期需看收入質量與利潤率；歷史中位不一定代表合理水平。",
        "long_term_en": "Long-run analysis needs revenue quality and margins; the historical median is not necessarily fair value."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Median PS value",
          "label_zh": "中位市銷率估值",
          "label_en": "Median PS value",
          "definition_zh": "歷史中位市銷率乘以每股收入。",
          "definition_en": "Historical median price-to-sales ratio multiplied by revenue per share."
        },
        {
          "term": "P/S",
          "label_zh": "市銷率",
          "label_en": "Price-to-sales",
          "definition_zh": "股價相對每股收入的倍數。",
          "definition_en": "Share price relative to revenue per share."
        },
        {
          "term": "Revenue per share",
          "label_zh": "每股收入",
          "label_en": "Revenue per share",
          "definition_zh": "營業收入除以流通股數。",
          "definition_en": "Revenue divided by shares outstanding."
        }
      ]
    },
    {
      "id": "valuation-ncav",
      "slug": "ncav",
      "name_zh": "NCAV · 每股淨流動資產價值",
      "name_en": "NCAV · Net current asset value per share",
      "abbr": "NCAV",
      "title_zh": "NCAV · 每股淨流動資產價值",
      "title_en": "NCAV · Net current asset value per share",
      "subtitle_zh": "季度 · 格雷厄姆淨淨流動資產",
      "subtitle_en": "Quarterly · Graham net current asset value",
      "category": "valuation",
      "sector_tags": [],
      "indicator_types": [
        "valuation"
      ],
      "frequency": "quarterly",
      "definition_zh": "NCAV 以流動資產減去總負債，再除以流通股數，衡量每股淨流動資產價值。",
      "definition_en": "NCAV subtracts total liabilities from current assets and divides by shares outstanding to measure net current asset value per share.",
      "inputs": [
        {
          "key": "current_assets",
          "label_zh": "流動資產",
          "label_en": "Current assets",
          "unit": "currency",
          "placeholder_zh": "例如 1,400",
          "placeholder_en": "e.g. 1,400",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "total_liabilities",
          "label_zh": "總負債",
          "label_en": "Total liabilities",
          "unit": "currency",
          "placeholder_zh": "例如 700",
          "placeholder_en": "e.g. 700",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "shares_outstanding",
          "label_zh": "流通股數",
          "label_en": "Shares outstanding",
          "unit": "number",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(current_assets - total_liabilities) / shares_outstanding",
        "latex": "(current\\_assets - total\\_liabilities)  \\div  shares\\_outstanding",
        "logic_desc_zh": "以流動資產減去總負債，再除以流通股數。",
        "logic_desc_en": "Subtract total liabilities from current assets, then divide by shares outstanding.",
        "edge_cases_zh": "流通股數必須大於零；流動資產小於總負債時結果為負。",
        "edge_cases_en": "Shares outstanding must be greater than zero; the result is negative when current assets are below total liabilities."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "估值與市場數據需使用同一時點、同一幣種與同一股數基礎；跨市場比較時另需注意匯率與交易時段。",
        "adjustment_en": "Keep valuation and market inputs on the same date, currency, and share base; cross-market comparisons also need care for currency and trading sessions."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "NCAV",
          "淨流動資產",
          "深度價值"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "valuation-nnwc",
          "valuation-graham-value",
          "valuation-safety-margin"
        ]
      },
      "interpretation": {
        "standard_zh": "格雷厄姆傳統上以股價低於 NCAV 的 2/3 作為淨-net 篩選；NCAV 高於股價代表資產折價保護，但不是即時清算價值。",
        "standard_en": "Graham traditionally looked for prices below two-thirds of NCAV as a net-net screen; NCAV above the share price offers asset-based protection but is not immediate liquidation value.",
        "short_term_zh": "NCAV 上升短期提高資產安全邊際；下降則可能反映負債或資產減少。",
        "short_term_en": "A higher NCAV can quickly increase asset-based margin of safety; a lower NCAV may reflect higher liabilities or fewer current assets.",
        "long_term_zh": "長期需看流動資產質量與變現折價；商譽、無形資產與非流動資產不計入 NCAV。",
        "long_term_en": "Long-run analysis needs current-asset quality and liquidation discounts; goodwill, intangibles, and non-current assets are excluded from NCAV."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "NCAV",
          "label_zh": "每股淨流動資產價值",
          "label_en": "Net current asset value per share",
          "definition_zh": "流動資產減總負債，再除以股數。",
          "definition_en": "Current assets less total liabilities, divided by shares."
        }
      ]
    },
    {
      "id": "valuation-ncfp",
      "slug": "ncfp",
      "name_zh": "NCFP · 淨現金流／市值",
      "name_en": "NCFP · Net cash flow to market cap",
      "abbr": "NCFP",
      "title_zh": "NCFP · 淨現金流／市值",
      "title_en": "NCFP · Net cash flow to market cap",
      "subtitle_zh": "季度 · 全部現金流估值口徑",
      "subtitle_en": "Quarterly · total cash-flow valuation basis",
      "category": "valuation",
      "sector_tags": [],
      "indicator_types": [
        "valuation"
      ],
      "frequency": "quarterly",
      "definition_zh": "NCFP 以淨現金流除以市值，覆蓋經營、投資與融資活動後的現金流估值視角。",
      "definition_en": "NCFP divides net cash flow by market capitalisation, providing a valuation view across operating, investing, and financing cash flows.",
      "inputs": [
        {
          "key": "net_cash_flow",
          "label_zh": "淨現金流",
          "label_en": "Net cash flow",
          "unit": "currency",
          "placeholder_zh": "例如 80,000,000",
          "placeholder_en": "e.g. 80,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "market_cap",
          "label_zh": "總市值",
          "label_en": "Market capitalisation",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000,000",
          "placeholder_en": "e.g. 1,000,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "net_cash_flow / market_cap * 100",
        "latex": "net\\_cash\\_flow  \\div  market\\_cap  \\times  100",
        "logic_desc_zh": "以淨現金流除以總市值，再乘以 100。",
        "logic_desc_en": "Divide net cash flow by market capitalisation and multiply by 100.",
        "edge_cases_zh": "市值不可為零；淨現金流可為負，且融資現金流會放大波動。",
        "edge_cases_en": "Market capitalisation must not be zero; net cash flow can be negative and financing flows amplify volatility."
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
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "NCFP",
          "估值",
          "現金流"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-operating-cashflow",
          "valuation-fcff"
        ]
      },
      "interpretation": {
        "standard_zh": "NCFP 越高代表現金流越充裕；需注意投資與融資活動的影響。",
        "standard_en": "A higher NCFP means more cash flow; consider the effects of investing and financing activities.",
        "short_term_zh": "NCFP 上升短期可能支持現金流估值；下降可能反映投資或融資支出增加。",
        "short_term_en": "A rising NCFP can support cash-flow valuation; a decline can reflect higher investing or financing outflows.",
        "long_term_zh": "長期 NCFP 不宜單獨使用，需與 OCFP、FCF 及資本結構一起看。",
        "long_term_en": "Long-run NCFP should not be used alone; combine with OCFP, FCF, and capital structure."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "NCFP",
          "label_zh": "淨現金流／市值",
          "label_en": "Net cash flow to market cap",
          "definition_zh": "NCFP 以淨現金流除以市值，覆蓋經營、投資與融資活動後的現金流估值視角。",
          "definition_en": "NCFP divides net cash flow by market capitalisation, providing a valuation view across operating, investing, and financing cash flows."
        }
      ],
      "valuation_group": "yield"
    },
    {
      "id": "valuation-nnwc",
      "slug": "nnwc",
      "name_zh": "NNWC · 每股淨淨流動資產",
      "name_en": "NNWC · Net net working capital per share",
      "abbr": "NNWC",
      "title_zh": "NNWC · 每股淨淨流動資產",
      "title_en": "NNWC · Net net working capital per share",
      "subtitle_zh": "季度 · 保守的清算式價值",
      "subtitle_en": "Quarterly · conservative liquidation-style value",
      "category": "valuation",
      "sector_tags": [],
      "indicator_types": [
        "valuation"
      ],
      "frequency": "quarterly",
      "definition_zh": "NNWC 以最接近現金的流動資產減去總負債，再除以流通股數，得到每股淨淨流動資產。",
      "definition_en": "NNWC subtracts total liabilities from the most liquid current assets and divides by shares outstanding to obtain net net working capital per share.",
      "inputs": [
        {
          "key": "cash_and_equivalents",
          "label_zh": "現金及等價物",
          "label_en": "Cash and equivalents",
          "unit": "currency",
          "placeholder_zh": "例如 500",
          "placeholder_en": "e.g. 500",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "short_term_investments",
          "label_zh": "短期投資",
          "label_en": "Short-term investments",
          "unit": "currency",
          "placeholder_zh": "例如 200",
          "placeholder_en": "e.g. 200",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "accounts_receivable",
          "label_zh": "應收帳款",
          "label_en": "Accounts receivable",
          "unit": "currency",
          "placeholder_zh": "例如 300",
          "placeholder_en": "e.g. 300",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "inventory",
          "label_zh": "存貨",
          "label_en": "Inventory",
          "unit": "currency",
          "placeholder_zh": "例如 400",
          "placeholder_en": "e.g. 400",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "total_liabilities",
          "label_zh": "總負債",
          "label_en": "Total liabilities",
          "unit": "currency",
          "placeholder_zh": "例如 700",
          "placeholder_en": "e.g. 700",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "shares_outstanding",
          "label_zh": "流通股數",
          "label_en": "Shares outstanding",
          "unit": "number",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(cash_and_equivalents + short_term_investments + accounts_receivable + inventory - total_liabilities) / shares_outstanding",
        "latex": "(cash\\_and\\_equivalents + short\\_term\\_investments + accounts\\_receivable + inventory - total\\_liabilities)  \\div  shares\\_outstanding",
        "logic_desc_zh": "把現金、短期投資、應收帳款與存貨相加，減去總負債，再除以流通股數。",
        "logic_desc_en": "Add cash, short-term investments, receivables, and inventory; subtract total liabilities; divide by shares outstanding.",
        "edge_cases_zh": "流通股數必須大於零；結果可為負值，代表流動資產不足以覆蓋總負債。",
        "edge_cases_en": "Shares outstanding must be greater than zero; the result can be negative when liquid assets do not cover total liabilities."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "估值與市場數據需使用同一時點、同一幣種與同一股數基礎；跨市場比較時另需注意匯率與交易時段。",
        "adjustment_en": "Keep valuation and market inputs on the same date, currency, and share base; cross-market comparisons also need care for currency and trading sessions."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "NNWC",
          "淨流動資產",
          "深度價值"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "valuation-ncav",
          "valuation-safety-margin"
        ]
      },
      "interpretation": {
        "standard_zh": "格雷厄姆式淨-net 投資常以股價低於 NNWC 的 2/3 作為深度價值觀察；這是非常保守的清算式框架。",
        "standard_en": "Graham-style net-net investing often looks for a price below two-thirds of NNWC per share; this is a very conservative liquidation-style framework.",
        "short_term_zh": "NNWC 上升短期提高資產折價保護；下降則可能反映負債或流動資產惡化。",
        "short_term_en": "A higher NNWC can quickly improve asset-based downside protection; a lower NNWC may reflect deteriorating liabilities or liquid assets.",
        "long_term_zh": "長期需看資產質量與負債期限；存貨與應收帳款的折價會影響真實清算價值。",
        "long_term_en": "Long-run analysis needs asset quality and liability maturities; inventory and receivable discounts affect true liquidation value."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "NNWC",
          "label_zh": "每股淨淨流動資產",
          "label_en": "Net net working capital per share",
          "definition_zh": "現金、短期投資、應收與存貨減總負債，再除以股數。",
          "definition_en": "Cash, short-term investments, receivables, and inventory less liabilities, divided by shares."
        }
      ]
    },
    {
      "id": "valuation-ocfp",
      "slug": "ocfp",
      "name_zh": "OCFP · 經營現金流／市值",
      "name_en": "OCFP · Operating cash flow to market cap",
      "abbr": "OCFP",
      "title_zh": "OCFP · 經營現金流／市值",
      "title_en": "OCFP · Operating cash flow to market cap",
      "subtitle_zh": "季度 · 現金流估值口徑",
      "subtitle_en": "Quarterly · cash-flow valuation basis",
      "category": "valuation",
      "sector_tags": [],
      "indicator_types": [
        "valuation"
      ],
      "frequency": "quarterly",
      "definition_zh": "OCFP 以經營現金流除以市值，衡量以現金流為錨的估值水平，較盈利難被會計政策扭曲。",
      "definition_en": "OCFP divides operating cash flow by market capitalisation to measure cash-flow-based valuation, which is harder to distort through accounting policy than earnings.",
      "inputs": [
        {
          "key": "operating_cash_flow",
          "label_zh": "經營現金流",
          "label_en": "Operating cash flow",
          "unit": "currency",
          "placeholder_zh": "例如 120,000,000",
          "placeholder_en": "e.g. 120,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "market_cap",
          "label_zh": "總市值",
          "label_en": "Market capitalisation",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000,000",
          "placeholder_en": "e.g. 1,000,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "operating_cash_flow / market_cap * 100",
        "latex": "operating\\_cash\\_flow  \\div  market\\_cap  \\times  100",
        "logic_desc_zh": "以經營現金流除以總市值，再乘以 100。",
        "logic_desc_en": "Divide operating cash flow by market capitalisation and multiply by 100.",
        "edge_cases_zh": "市值不可為零；經營現金流可為負。",
        "edge_cases_en": "Market capitalisation must not be zero; operating cash flow can be negative."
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
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "OCFP",
          "估值",
          "現金流"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "general-operating-cashflow",
          "general-ocf-to-net-income"
        ]
      },
      "interpretation": {
        "standard_zh": "OCFP 越高代表現金流回報越高；需與資本開支與現金流穩定性一起看。",
        "standard_en": "A higher OCFP means a higher cash-flow return; consider capital spending and cash-flow stability.",
        "short_term_zh": "OCFP 上升短期可能吸引現金流型資金；下降可能反映估值變貴或現金流轉弱。",
        "short_term_en": "A rising OCFP can attract cash-flow-focused capital; a decline can reflect richer valuation or weaker cash flow.",
        "long_term_zh": "長期 OCFP 需結合 FCF 與資本開支；高經營現金流但高資本開支可能不可持續。",
        "long_term_en": "Long-run OCFP should combine FCF and capital spending; high operating cash flow with high capital spending may not be sustainable."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "OCFP",
          "label_zh": "經營現金流／市值",
          "label_en": "Operating cash flow to market cap",
          "definition_zh": "OCFP 以經營現金流除以市值，衡量以現金流為錨的估值水平，較盈利難被會計政策扭曲。",
          "definition_en": "OCFP divides operating cash flow by market capitalisation to measure cash-flow-based valuation, which is harder to distort through accounting policy than earnings."
        }
      ],
      "valuation_group": "yield"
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
      "status": "active",
      "interpretation": {
        "standard_zh": "一般以 1 倍以下低於賬面、1–3 倍為中等、3 倍以上偏高；輕資產行業的賬面價值可能失真。",
        "standard_en": "A rough guide is below 1× under book, 1×–3× moderate, and above 3× high; book value can be misleading for asset-light businesses.",
        "short_term_zh": "市淨率上升短期反映市場對資產回報或風險的定價；下降則相反。",
        "short_term_en": "A rising P/B can quickly reflect how the market prices asset returns or risk; a falling P/B works in reverse.",
        "long_term_zh": "長期需看淨資產回報與資產質量；商譽與減值會影響賬面價值。",
        "long_term_en": "Long-run valuation needs net asset returns and asset quality; goodwill and impairments affect book value."
      },
      "key_terms": [
        {
          "term": "PB",
          "label_zh": "市淨率",
          "label_en": "Price-to-book",
          "definition_zh": "股價相對每股淨資產的倍數。",
          "definition_en": "Price per share relative to book value per share."
        }
      ],
      "industry_thresholds": [
        {
          "industry_zh": "銀行業",
          "industry_en": "Banking",
          "range_zh": "0.5–1.5×",
          "range_en": "0.5–1.5×",
          "note_zh": "與 ROE、資本充足率和資產質量相關。",
          "note_en": "Related to ROE, capital adequacy, and asset quality."
        },
        {
          "industry_zh": "能源與公用事業",
          "industry_en": "Energy & utilities",
          "range_zh": "1–2×",
          "range_en": "1–2×",
          "note_zh": "穩定資產與監管回報支撐。",
          "note_en": "Stable assets and regulated returns support this range."
        },
        {
          "industry_zh": "房地產",
          "industry_en": "Real estate",
          "range_zh": "0.5–1.5×",
          "range_en": "0.5–1.5×",
          "note_zh": "土地儲備與負債結構會影響。",
          "note_en": "Land reserves and leverage matter."
        },
        {
          "industry_zh": "製造業",
          "industry_en": "Manufacturing",
          "range_zh": "1–3×",
          "range_en": "1–3×",
          "note_zh": "資本回報與資產更新需求會影響。",
          "note_en": "Returns and asset-renewal needs matter."
        },
        {
          "industry_zh": "消費零售",
          "industry_en": "Consumer & retail",
          "range_zh": "1–3×",
          "range_en": "1–3×",
          "note_zh": "品牌與周轉會影響。",
          "note_en": "Brand and turnover matter."
        },
        {
          "industry_zh": "科技與 SaaS",
          "industry_en": "Technology & SaaS",
          "range_zh": "5–15×",
          "range_en": "5–15×",
          "note_zh": "輕資產、高 ROE 可支撐較高倍數。",
          "note_en": "Asset-light, high-ROE models can support higher multiples."
        }
      ]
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
      "status": "active",
      "interpretation": {
        "standard_zh": "一般以 10 倍以下偏低、10–20 倍為中等、20–40 倍偏高、40 倍以上很高；虧損企業不適用。",
        "standard_en": "A rough guide is below 10× low, 10×–20× moderate, 20×–40× high, and above 40× very high; loss-making companies need a different approach.",
        "short_term_zh": "估值倍數上升短期反映市場風險偏好或盈利預期；下降則相反。",
        "short_term_en": "A rising multiple can quickly reflect risk appetite or earnings expectations; a falling multiple works in reverse.",
        "long_term_zh": "長期需看盈利增長與資本回報；週期高點的低倍數可能是陷阱。",
        "long_term_en": "Long-run valuation needs earnings growth and capital returns; a low multiple at a cycle peak can be a value trap."
      },
      "key_terms": [
        {
          "term": "PE",
          "label_zh": "市盈率",
          "label_en": "Price-to-earnings",
          "definition_zh": "股價相對每股盈利的倍數。",
          "definition_en": "Price per share relative to earnings per share."
        }
      ],
      "industry_thresholds": [
        {
          "industry_zh": "銀行業",
          "industry_en": "Banking",
          "range_zh": "5–12×",
          "range_en": "5–12×",
          "note_zh": "受資本回報、資產質量與利率周期影響。",
          "note_en": "Returns, asset quality, and the rate cycle matter."
        },
        {
          "industry_zh": "能源與公用事業",
          "industry_en": "Energy & utilities",
          "range_zh": "10–18×",
          "range_en": "10–18×",
          "note_zh": "穩定現金流與監管回報支持較高倍數。",
          "note_en": "Stable cash flow and regulated returns support higher multiples."
        },
        {
          "industry_zh": "房地產",
          "industry_en": "Real estate",
          "range_zh": "5–12×",
          "range_en": "5–12×",
          "note_zh": "槓桿、利率與土地儲備會影響。",
          "note_en": "Leverage, rates, and land reserves matter."
        },
        {
          "industry_zh": "製造業",
          "industry_en": "Manufacturing",
          "range_zh": "10–20×",
          "range_en": "10–20×",
          "note_zh": "周期與資本回報會影響。",
          "note_en": "Cycles and returns on capital matter."
        },
        {
          "industry_zh": "消費零售",
          "industry_en": "Consumer & retail",
          "range_zh": "10–20×",
          "range_en": "10–20×",
          "note_zh": "品牌、增長與利潤率會影響。",
          "note_en": "Brand, growth, and margins matter."
        },
        {
          "industry_zh": "科技與 SaaS",
          "industry_en": "Technology & SaaS",
          "range_zh": "25–50×+",
          "range_en": "25–50×+",
          "note_zh": "高增長與訂閱收入可支撐較高倍數，增長放緩時會快速壓縮。",
          "note_en": "High growth and subscription revenue support higher multiples; slowing growth can compress them quickly."
        }
      ]
    },
    {
      "id": "valuation-peter-lynch-fair-value",
      "slug": "peter-lynch-fair-value",
      "name_zh": "Peter Lynch Fair Value · 彼得林奇合理價",
      "name_en": "Peter Lynch Fair Value",
      "abbr": "Lynch value",
      "title_zh": "Peter Lynch Fair Value · 彼得林奇合理價",
      "title_en": "Peter Lynch Fair Value",
      "subtitle_zh": "季度 · EPS 與增長率",
      "subtitle_en": "Quarterly · EPS and growth",
      "category": "valuation",
      "sector_tags": [],
      "indicator_types": [
        "valuation"
      ],
      "frequency": "quarterly",
      "definition_zh": "彼得林奇合理價以每股盈利乘以盈利增長率，並以 20% 為增長率上限，隱含 PEG 等於 1。",
      "definition_en": "Peter Lynch fair value multiplies earnings per share by the earnings growth rate, capped at 20%, implying a PEG of 1.",
      "inputs": [
        {
          "key": "eps",
          "label_zh": "每股盈利",
          "label_en": "Earnings per share",
          "unit": "currency",
          "placeholder_zh": "例如 2",
          "placeholder_en": "e.g. 2",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "earnings_growth_rate",
          "label_zh": "5 年盈利增長率",
          "label_en": "Five-year earnings growth rate",
          "unit": "percent",
          "placeholder_zh": "例如 15",
          "placeholder_en": "e.g. 15",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "eps * min(earnings_growth_rate, 20)",
        "latex": "eps  \\times  min(earnings\\_growth\\_rate, 20)",
        "logic_desc_zh": "以每股盈利乘以盈利增長率；增長率以百分點輸入，超過 20% 時以 20% 計。",
        "logic_desc_en": "Multiply earnings per share by the growth rate; enter the rate in percentage points and cap it at 20%.",
        "edge_cases_zh": "每股盈利需為正；增長率為負時合理價可能為負，應避免直接使用。",
        "edge_cases_en": "Earnings per share should be positive; a negative growth rate can produce a negative fair value and needs care."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "CAS",
          "IFRS",
          "US GAAP"
        ],
        "adjustment_zh": "不同會計準則對收入、費用與資產負債分類可能不同；比較不同公司前需統一會計口徑。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "彼得林奇",
          "合理價",
          "PEG"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "valuation-pe",
          "valuation-median-ps-value"
        ]
      },
      "interpretation": {
        "standard_zh": "價格低於彼得林奇合理價通常被視為 PEG 低於 1；高於則為溢價。它是簡化規則，對高增長企業可能過於寬鬆。",
        "standard_en": "A price below the Peter Lynch fair value is often read as a PEG below 1; above it as a premium. It is a simplified rule and can be too generous for high-growth companies.",
        "short_term_zh": "合理價上升短期可能支持估值；下降則相反。",
        "short_term_en": "A higher fair value can quickly support valuation; a lower one works in reverse.",
        "long_term_zh": "長期需看增長的可持續性與盈利質量；高增長假設會放大合理價。",
        "long_term_en": "Long-run analysis needs growth durability and earnings quality; high growth assumptions amplify fair value."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Peter Lynch fair value",
          "label_zh": "彼得林奇合理價",
          "label_en": "Peter Lynch fair value",
          "definition_zh": "以 EPS 與盈利增長率估算的合理價，隱含 PEG = 1。",
          "definition_en": "A fair value estimated from EPS and earnings growth, implying PEG = 1."
        },
        {
          "term": "PEG",
          "label_zh": "市盈率相對增長率",
          "label_en": "Price-to-earnings growth",
          "definition_zh": "市盈率除以盈利增長率。",
          "definition_en": "Price-to-earnings ratio divided by earnings growth."
        }
      ]
    },
    {
      "id": "valuation-safety-margin",
      "slug": "safety-margin",
      "name_zh": "安全邊際 · Margin of safety",
      "name_en": "Margin of safety",
      "abbr": "Safety margin",
      "title_zh": "安全邊際 · Margin of safety",
      "title_en": "Margin of safety",
      "subtitle_zh": "每日 · 內在價值相對價格的折價",
      "subtitle_en": "Daily · discount of price to intrinsic value",
      "category": "valuation",
      "sector_tags": [],
      "indicator_types": [
        "valuation"
      ],
      "frequency": "daily",
      "definition_zh": "安全邊際衡量內在價值與市場價格之間的差距，正值代表價格低於內在價值。",
      "definition_en": "The margin of safety measures the gap between intrinsic value and market price; a positive value means the price is below intrinsic value.",
      "inputs": [
        {
          "key": "intrinsic_value",
          "label_zh": "內在價值",
          "label_en": "Intrinsic value",
          "unit": "currency",
          "placeholder_zh": "例如 120",
          "placeholder_en": "e.g. 120",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "price",
          "label_zh": "市場價格",
          "label_en": "Market price",
          "unit": "currency",
          "placeholder_zh": "例如 90",
          "placeholder_en": "e.g. 90",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(intrinsic_value - price) / intrinsic_value * 100",
        "latex": "(intrinsic\\_value - price)  \\div  intrinsic\\_value  \\times  100",
        "logic_desc_zh": "以內在價值減去市場價格，除以內在價值，再乘以 100。",
        "logic_desc_en": "Subtract the market price from intrinsic value, divide by intrinsic value, and multiply by 100.",
        "edge_cases_zh": "內在價值需為正數；若為負或零，安全邊際失去一般比較意義。",
        "edge_cases_en": "Intrinsic value must be positive; zero or negative intrinsic value makes the margin difficult to interpret."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "估值與市場數據需使用同一時點、同一幣種與同一股數基礎；跨市場比較時另需注意匯率與交易時段。",
        "adjustment_en": "Keep valuation and market inputs on the same date, currency, and share base; cross-market comparisons also need care for currency and trading sessions."
      },
      "ui": {
        "thumbnail_type": "ring",
        "tags": [
          "安全邊際",
          "內在價值",
          "折價"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "valuation-dcf",
          "valuation-graham-value"
        ]
      },
      "interpretation": {
        "standard_zh": "常見以 20%–30% 以上為較大的安全邊際，0%–20% 為有限緩衝，負值表示價格高於估計的內在價值；內在價值本身是估計值。",
        "standard_en": "A margin above 20%–30% is often considered substantial, 0%–20% is limited buffer, and a negative value means price is above estimated intrinsic value; intrinsic value itself is an estimate.",
        "short_term_zh": "安全邊際收窄短期可能壓抑風險回報；擴大則提高潛在折價。",
        "short_term_en": "A narrowing margin can quickly reduce risk-adjusted return; a wider margin increases the potential discount.",
        "long_term_zh": "長期安全邊際需與估值假設、增長與護城河一起看；高安全邊際可能是價值陷阱。",
        "long_term_en": "Long-run safety margin needs to be read with assumptions, growth, and competitive advantage; a wide margin can still be a value trap."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "安全邊際",
          "label_zh": "安全邊際",
          "label_en": "Margin of safety",
          "definition_zh": "內在價值相對價格的折價空間。",
          "definition_en": "The discount of price to estimated intrinsic value."
        },
        {
          "term": "內在價值",
          "label_zh": "內在價值",
          "label_en": "Intrinsic value",
          "definition_zh": "根據現金流、資產或盈利估算的合理價值。",
          "definition_en": "Estimated fair value based on cash flows, assets, or earnings."
        }
      ]
    },
    {
      "id": "valuation-sp",
      "slug": "sp",
      "name_zh": "SP · 市銷率倒數",
      "name_en": "SP · Sales-to-price",
      "abbr": "SP",
      "title_zh": "SP · 市銷率倒數",
      "title_en": "SP · Sales-to-price",
      "subtitle_zh": "季度 · 收入相對市值",
      "subtitle_en": "Quarterly · revenue relative to market cap",
      "category": "valuation",
      "sector_tags": [],
      "indicator_types": [
        "valuation"
      ],
      "frequency": "quarterly",
      "definition_zh": "SP 以營業收入（TTM）除以市值，是市銷率的倒數，對虧損或微利企業仍可使用。",
      "definition_en": "SP divides revenue (TTM) by market capitalisation; it is the inverse of P/S and remains usable for loss-making or low-margin companies.",
      "inputs": [
        {
          "key": "revenue_ttm",
          "label_zh": "營業收入（TTM）",
          "label_en": "Revenue (TTM)",
          "unit": "currency",
          "placeholder_zh": "例如 800,000,000",
          "placeholder_en": "e.g. 800,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "market_cap",
          "label_zh": "總市值",
          "label_en": "Market capitalisation",
          "unit": "currency",
          "placeholder_zh": "例如 1,000,000,000",
          "placeholder_en": "e.g. 1,000,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "revenue_ttm / market_cap * 100",
        "latex": "revenue\\_ttm  \\div  market\\_cap  \\times  100",
        "logic_desc_zh": "以營業收入除以總市值，再乘以 100。",
        "logic_desc_en": "Divide revenue by market capitalisation and multiply by 100.",
        "edge_cases_zh": "市值不可為零；收入為負或零的企業不適用。",
        "edge_cases_en": "Market capitalisation must not be zero; companies with negative or zero revenue are not suitable."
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
        "adjustment_zh": "不同會計準則對收入、費用、資產與負債分類可能不同；跨公司比較前需統一會計口徑與期間。",
        "adjustment_en": "Accounting standards classify revenue, expenses, assets, and liabilities differently; normalise the basis and period before comparing companies."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "SP",
          "估值",
          "收入因子"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "valuation-ps",
          "valuation-pe"
        ]
      },
      "interpretation": {
        "standard_zh": "SP 越高代表每一元市值的收入越多；需配合利潤率，否則高收入未必有價值。",
        "standard_en": "A higher SP means more revenue per unit of market value; pair with margins, since high revenue alone need not create value.",
        "short_term_zh": "SP 上升短期可能帶動收入型估值；下降代表估值變貴或收入下修。",
        "short_term_en": "A rising SP can support revenue-based valuation; a decline means richer valuation or lower revenue.",
        "long_term_zh": "長期 SP 需配合利潤率與現金流；低收入利潤的公司可能高 SP 但低價值。",
        "long_term_en": "Long-run SP needs margins and cash flow; low-margin companies can have high SP without much value."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "SP",
          "label_zh": "市銷率倒數",
          "label_en": "Sales-to-price",
          "definition_zh": "SP 以營業收入（TTM）除以市值，是市銷率的倒數，對虧損或微利企業仍可使用。",
          "definition_en": "SP divides revenue (TTM) by market capitalisation; it is the inverse of P/S and remains usable for loss-making or low-margin companies."
        }
      ],
      "valuation_group": "yield"
    },
    {
      "id": "valuation-wacc",
      "slug": "wacc",
      "name_zh": "WACC · 加權平均資本成本",
      "name_en": "WACC · Weighted average required return on capital",
      "abbr": "WACC",
      "title_zh": "WACC · 加權平均資本成本",
      "title_en": "WACC · Weighted average required return on capital",
      "subtitle_zh": "季度 · 企業的整體折現率",
      "subtitle_en": "Quarterly · overall required return on capital",
      "category": "valuation",
      "sector_tags": [],
      "indicator_types": [
        "valuation"
      ],
      "frequency": "quarterly",
      "definition_zh": "加權平均資本成本按股權與債務的市值權重，結合股東要求回報、稅前債務回報與稅盾，得到企業整體的資本報酬要求。",
      "definition_en": "The weighted average required return on capital combines the market-value weights of equity and debt with the required equity return, pre-tax debt return, and tax shield.",
      "inputs": [
        {
          "key": "equity_value",
          "label_zh": "股權市值",
          "label_en": "Equity market value",
          "unit": "currency",
          "placeholder_zh": "例如 800,000,000",
          "placeholder_en": "e.g. 800,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "debt_value",
          "label_zh": "債務市值",
          "label_en": "Debt market value",
          "unit": "currency",
          "placeholder_zh": "例如 200,000,000",
          "placeholder_en": "e.g. 200,000,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "equity_return",
          "label_zh": "股權要求回報率",
          "label_en": "Required return on equity",
          "unit": "percent",
          "placeholder_zh": "例如 10",
          "placeholder_en": "e.g. 10",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "debt_return",
          "label_zh": "債務稅前要求回報率",
          "label_en": "Pre-tax required return on debt",
          "unit": "percent",
          "placeholder_zh": "例如 5",
          "placeholder_en": "e.g. 5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "tax_rate",
          "label_zh": "企業稅率",
          "label_en": "Corporate tax rate",
          "unit": "percent",
          "placeholder_zh": "例如 25",
          "placeholder_en": "e.g. 25",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(equity_value / (equity_value + debt_value)) * equity_return + (debt_value / (equity_value + debt_value)) * debt_return * (1 - tax_rate / 100)",
        "latex": "(equity\\_value  \\div  (equity\\_value + debt\\_value))  \\times  equity\\_return + (debt\\_value  \\div  (equity\\_value + debt\\_value))  \\times  debt\\_return  \\times  (1 - tax\\_rate  \\div  100)",
        "logic_desc_zh": "先以股權市值與債務市值計算權重，再以股權要求回報率與稅後債務要求回報率加權平均。",
        "logic_desc_en": "Weight equity and debt by their market values, then average the required equity return and the after-tax required debt return.",
        "edge_cases_zh": "股權市值與債務市值不可同時為零；稅率通常以 0% 至 100% 表示。",
        "edge_cases_en": "Equity and debt values cannot both be zero; the tax rate is normally between 0% and 100%."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "估值與市場數據需使用同一時點、同一幣種與同一股數基礎；跨市場比較時另需注意匯率與交易時段。",
        "adjustment_en": "Keep valuation and market inputs on the same date, currency, and share base; cross-market comparisons also need care for currency and trading sessions."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "WACC",
          "資本結構",
          "折現率"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "valuation-dcf",
          "general-roic"
        ]
      },
      "interpretation": {
        "standard_zh": "需與投入資本回報率比較：ROIC 高於 WACC 表示創造經濟價值，低於 WACC 表示資本回報不足。沒有單一高低標準，應與資本結構與行業風險比較。",
        "standard_en": "Compare with return on invested capital: ROIC above WACC creates economic value, while ROIC below WACC indicates insufficient returns. There is no single threshold; compare with capital structure and industry risk.",
        "short_term_zh": "WACC 上升短期提高折現率並壓抑估值；下降則相反。",
        "short_term_en": "A higher WACC can quickly raise discount rates and weigh on valuation; a lower WACC works in reverse.",
        "long_term_zh": "長期需觀察資本結構、利率與股東要求回報的變化；高槓桿可能推高股權要求回報。",
        "long_term_en": "Long-run WACC depends on capital structure, interest rates, and required equity returns; higher leverage can raise the required equity return."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "WACC",
          "label_zh": "加權平均資本成本",
          "label_en": "Weighted average required return on capital",
          "definition_zh": "股權與債務要求回報的市值加權平均。",
          "definition_en": "Market-value weighted average of required equity and debt returns."
        }
      ]
    },
    {
      "id": "technical-adl",
      "slug": "adl",
      "name_zh": "ADL · 騰落指標",
      "name_en": "ADL · Advance-Decline Line",
      "abbr": "ADL",
      "title_zh": "ADL · 騰落指標",
      "title_en": "ADL · Advance-Decline Line",
      "subtitle_zh": "日線 · 成交量與資金流",
      "subtitle_en": "Daily · volume and money flow",
      "category": "technical",
      "technical_group": "volume",
      "sector_tags": [],
      "indicator_types": [
        "volume"
      ],
      "frequency": "daily",
      "definition_zh": "ADL 累積上漲與下跌家數的差距，衡量市場寬度；常與成交量搭配。",
      "definition_en": "ADL accumulates the difference between advancing and declining issues to measure market breadth, often with volume.",
      "inputs": [
        {
          "key": "previous_adl",
          "label_zh": "前期 ADL",
          "label_en": "Previous ADL",
          "unit": "number",
          "placeholder_zh": "例如 5,000",
          "placeholder_en": "e.g. 5,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "advancing_issues",
          "label_zh": "上漲家數",
          "label_en": "Advancing issues",
          "unit": "number",
          "placeholder_zh": "例如 1,500",
          "placeholder_en": "e.g. 1,500",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "declining_issues",
          "label_zh": "下跌家數",
          "label_en": "Declining issues",
          "unit": "number",
          "placeholder_zh": "例如 1,000",
          "placeholder_en": "e.g. 1,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "previous_adl + (advancing_issues - declining_issues)",
        "latex": "previous\\_adl + (advancing\\_issues - declining\\_issues)",
        "logic_desc_zh": "以前期 ADL 加上上漲家數減下跌家數。",
        "logic_desc_en": "Add advancing minus declining issues to the previous ADL.",
        "edge_cases_zh": "家數需使用同一市場與同一時段；不同市場不可直接比較。",
        "edge_cases_en": "Issues must use the same market and period; different markets are not directly comparable."
      },
      "output": {
        "unit": "number",
        "precision": 0
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "日線",
          "成交量與資金流",
          "ADL",
          "市場寬度",
          "騰落"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-obv",
          "technical-vpt"
        ]
      },
      "interpretation": {
        "standard_zh": "ADL 上升代表市場寬度改善；與指數背離需留意。",
        "standard_en": "Rising ADL means improving breadth; divergence from the index needs attention.",
        "short_term_zh": "ADL 快速上升短期可能支持風險偏好；下降代表寬度轉弱。",
        "short_term_en": "A rapidly rising ADL can support short-term risk appetite; a decline means weakening breadth.",
        "long_term_zh": "長期 ADL 與指數同向代表健康的多頭；背離可能預警。",
        "long_term_en": "A long-run ADL aligned with the index is a healthier bull market; divergence can warn."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "ADL",
          "label_zh": "騰落指標",
          "label_en": "Advance-Decline Line",
          "definition_zh": "ADL 累積上漲與下跌家數的差距，衡量市場寬度；常與成交量搭配。",
          "definition_en": "ADL accumulates the difference between advancing and declining issues to measure market breadth, often with volume."
        }
      ],
      "signal_guide": [
        {
          "title_zh": "市場寬度",
          "title_en": "Market breadth",
          "points": [
            {
              "point_zh": "ADL 與指數同步確認上漲內部結構；指數創新高但 ADL 未確認，為寬度背離。",
              "point_en": "ADL confirming the index shows healthy internal structure; a new index high without ADL confirmation is breadth divergence."
            },
            {
              "point_zh": "漲跌家數達極端值常為情緒過熱或恐慌的逆向訊號。",
              "point_en": "Extreme advance-decline readings can be contrarian signals of overheated or panicked sentiment."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-adx-dmi",
      "slug": "adx-dmi",
      "name_zh": "ADX / DMI · 平均趨向指數／動向指標",
      "name_en": "ADX / DMI · Average Directional Index / Directional Movement Index",
      "abbr": "ADX / DMI",
      "title_zh": "ADX / DMI · 平均趨向指數／動向指標",
      "title_en": "ADX / DMI · Average Directional Index / Directional Movement Index",
      "subtitle_zh": "日線 · 趨勢與均線",
      "subtitle_en": "Daily · trend and moving averages",
      "category": "technical",
      "technical_group": "trend",
      "sector_tags": [],
      "indicator_types": [
        "trend"
      ],
      "frequency": "daily",
      "definition_zh": "ADX 衡量趨勢強度，DMI 的 +DI 與 −DI 衡量上升與下跌方向；此公式以 +DI、−DI 與前期 ADX 計算最新 ADX。",
      "definition_en": "ADX measures trend strength, while DMI +DI and −DI measure upward and downward direction; this formula updates ADX from +DI, −DI, and the prior ADX.",
      "inputs": [
        {
          "key": "plus_di",
          "label_zh": "+DI",
          "label_en": "+DI",
          "unit": "number",
          "placeholder_zh": "例如 28",
          "placeholder_en": "e.g. 28",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "minus_di",
          "label_zh": "−DI",
          "label_en": "-DI",
          "unit": "number",
          "placeholder_zh": "例如 18",
          "placeholder_en": "e.g. 18",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "previous_adx",
          "label_zh": "前期 ADX",
          "label_en": "Previous ADX",
          "unit": "number",
          "placeholder_zh": "例如 24",
          "placeholder_en": "e.g. 24",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "period",
          "label_zh": "平滑期間",
          "label_en": "Smoothing period",
          "unit": "number",
          "placeholder_zh": "例如 14",
          "placeholder_en": "e.g. 14",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "((period - 1) * previous_adx + 100 * abs(plus_di - minus_di) / (plus_di + minus_di)) / period",
        "latex": "((period - 1)  \\times  previous\\_adx + 100  \\times  abs(plus\\_di - minus\\_di)  \\div  (plus\\_di + minus\\_di))  \\div  period",
        "logic_desc_zh": "先以 +DI、−DI 算出方向指標 DX，再用 Wilder 平滑與前期 ADX 更新。",
        "logic_desc_en": "Compute the directional index DX from +DI and −DI, then update ADX with Wilder smoothing and the prior ADX.",
        "edge_cases_zh": "+DI 加 −DI 必須大於零；平滑期間必須大於零。",
        "edge_cases_en": "+DI plus −DI must be greater than zero; the smoothing period must be greater than zero."
      },
      "output": {
        "unit": "number",
        "precision": 1,
        "suffix_zh": "點",
        "suffix_en": "pts"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "日線",
          "趨勢與均線",
          "ADX",
          "DMI",
          "趨勢強度"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-sma",
          "technical-supertrend"
        ]
      },
      "interpretation": {
        "standard_zh": "一般以 ADX 高於 25 為強趨勢、低於 20 為弱趨勢；+DI 高於 −DI 表示上升方向較強。",
        "standard_en": "ADX above 25 is often read as a strong trend and below 20 as weak; +DI above −DI indicates stronger upward direction.",
        "short_term_zh": "ADX 快速上升且 +DI 高於 −DI 時，短期趨勢訊號較強；低 ADX 則容易反覆。",
        "short_term_en": "A rapidly rising ADX with +DI above −DI strengthens short-term trend signals; low ADX tends to mean choppy moves.",
        "long_term_zh": "長期高 ADX 代表持續趨勢；ADX 轉向下降可能代表趨勢成熟或轉入區間。",
        "long_term_en": "A high ADX over time signals a persistent trend; a falling ADX may mean the trend is maturing or entering a range."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "ADX / DMI",
          "label_zh": "平均趨向指數／動向指標",
          "label_en": "Average Directional Index / Directional Movement Index",
          "definition_zh": "ADX 衡量趨勢強度，DMI 的 +DI 與 −DI 衡量上升與下跌方向；此公式以 +DI、−DI 與前期 ADX 計算最新 ADX。",
          "definition_en": "ADX measures trend strength, while DMI +DI and −DI measure upward and downward direction; this formula updates ADX from +DI, −DI, and the prior ADX."
        }
      ],
      "signal_guide": [
        {
          "title_zh": "趨勢強度",
          "title_en": "Trend strength",
          "points": [
            {
              "point_zh": "ADX > 25 表示趨勢明確；> 40～50 為強趨勢；ADX 自高位回落代表趨勢減弱。",
              "point_en": "ADX above 25 means a clear trend; above 40–50 a strong trend; falling from high levels means weakening trend."
            }
          ]
        },
        {
          "title_zh": "方向交叉",
          "title_en": "Directional crossover",
          "points": [
            {
              "point_zh": "+DI 上穿 -DI 偏多；-DI 上穿 +DI 偏空。",
              "point_en": "+DI crossing above -DI is bullish; -DI crossing above +DI is bearish."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-aroon",
      "slug": "aroon",
      "name_zh": "Aroon · 阿隆指標",
      "name_en": "Aroon",
      "abbr": "Aroon",
      "title_zh": "Aroon · 阿隆指標",
      "title_en": "Aroon",
      "subtitle_zh": "日線 · 趨勢與均線",
      "subtitle_en": "Daily · trend and moving averages",
      "category": "technical",
      "technical_group": "trend",
      "sector_tags": [],
      "indicator_types": [
        "trend"
      ],
      "frequency": "daily",
      "definition_zh": "Aroon 衡量價格創新高或新低距今的期數，用來判斷趨勢新鮮度；此卡計算 Aroon Up。",
      "definition_en": "Aroon measures how recently price made a high or low; this card calculates Aroon Up.",
      "inputs": [
        {
          "key": "period",
          "label_zh": "計算期間",
          "label_en": "Lookback period",
          "unit": "number",
          "placeholder_zh": "例如 25",
          "placeholder_en": "e.g. 25",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "periods_since_high",
          "label_zh": "距上次新高期數",
          "label_en": "Periods since high",
          "unit": "number",
          "placeholder_zh": "例如 2",
          "placeholder_en": "e.g. 2",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "((period - periods_since_high) / period) * 100",
        "latex": "((period - periods\\_since\\_high)  \\div  period)  \\times  100",
        "logic_desc_zh": "以期間減去距新高期數，再除以期間並乘以 100。",
        "logic_desc_en": "Subtract periods since the high from the lookback, divide by the lookback, and multiply by 100.",
        "edge_cases_zh": "期間必須大於零；距新高期數不可超過期間。",
        "edge_cases_en": "The lookback must be greater than zero; periods since the high cannot exceed the lookback."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "日線",
          "趨勢與均線",
          "Aroon",
          "趨勢新鮮度"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-adx-dmi",
          "technical-donchian"
        ]
      },
      "interpretation": {
        "standard_zh": "一般以 Aroon 高於 70 為強趨勢、低於 30 為弱趨勢；Aroon Up 接近 100 表示近期創新高。",
        "standard_en": "Aroon above 70 is often a strong trend and below 30 weak; Aroon Up near 100 means a recent new high.",
        "short_term_zh": "Aroon Up 快速上升且維持高位，短期可能延續升勢；快速下降代表趨勢新鮮度減弱。",
        "short_term_en": "A rapidly rising Aroon Up at high levels can support further strength; a sharp decline means the trend is aging.",
        "long_term_zh": "長期高 Aroon 代表持續創新高；高低交錯則偏向區間。",
        "long_term_en": "Sustained high Aroon indicates persistent new highs; alternating readings suggest a range."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Aroon",
          "label_zh": "阿隆指標",
          "label_en": "Aroon",
          "definition_zh": "Aroon 衡量價格創新高或新低距今的期數，用來判斷趨勢新鮮度；此卡計算 Aroon Up。",
          "definition_en": "Aroon measures how recently price made a high or low; this card calculates Aroon Up."
        }
      ]
    },
    {
      "id": "technical-atr",
      "slug": "atr",
      "name_zh": "ATR · 平均真實波幅",
      "name_en": "ATR · Average true range",
      "abbr": "ATR",
      "title_zh": "ATR · 平均真實波幅",
      "title_en": "ATR · Average true range",
      "subtitle_zh": "日線 · 價格波動幅度",
      "subtitle_en": "Daily · price volatility range",
      "category": "technical",
      "sector_tags": [],
      "indicator_types": [
        "volatility"
      ],
      "frequency": "daily",
      "definition_zh": "平均真實波幅以平滑方式追蹤每日真實波幅，衡量價格波動的大小而非方向。",
      "definition_en": "Average true range smooths daily true ranges and measures the size of price movement rather than its direction.",
      "inputs": [
        {
          "key": "previous_atr",
          "label_zh": "前期 ATR",
          "label_en": "Previous ATR",
          "unit": "currency",
          "placeholder_zh": "例如 2.5",
          "placeholder_en": "e.g. 2.5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "true_range",
          "label_zh": "當期真實波幅",
          "label_en": "True range",
          "unit": "currency",
          "placeholder_zh": "例如 3",
          "placeholder_en": "e.g. 3",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "period",
          "label_zh": "期間數",
          "label_en": "Period",
          "unit": "number",
          "placeholder_zh": "例如 14",
          "placeholder_en": "e.g. 14",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(previous_atr * (period - 1) + true_range) / period",
        "latex": "(previous\\_atr  \\times  (period - 1) + true\\_range)  \\div  period",
        "logic_desc_zh": "以平滑公式將前期 ATR 與當期真實波幅加權平均。",
        "logic_desc_en": "Use the smoothing formula to combine the previous ATR with the current true range.",
        "edge_cases_zh": "期間數必須大於零；真實波幅需包含跳空與前收盤價因素。",
        "edge_cases_en": "The period must be greater than zero; true range should account for gaps and the prior close."
      },
      "output": {
        "unit": "currency",
        "precision": 4,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "flow",
        "tags": [
          "日線",
          "波動率",
          "ATR"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-volatility",
          "technical-bollinger-width"
        ]
      },
      "version": "1.0",
      "status": "active",
      "interpretation": {
        "standard_zh": "沒有絕對高低：ATR 越高波動越大；可與價格、自身歷史或同類資產比較。",
        "standard_en": "There is no absolute threshold: a higher ATR means greater volatility; compare with price, its own history, or peers.",
        "short_term_zh": "ATR 上升短期代表波動擴大，可能需要更寬的風險緩衝；下降代表波動收縮。",
        "short_term_en": "A rising ATR means wider short-term swings and may require a wider risk buffer; falling ATR means volatility is contracting.",
        "long_term_zh": "長期 ATR 趨勢可用於調整倉位與風險預算，但不含方向資訊。",
        "long_term_en": "Long-run ATR trends help size positions and risk budgets, but ATR carries no direction."
      },
      "key_terms": [
        {
          "term": "ATR",
          "label_zh": "平均真實波幅",
          "label_en": "Average true range",
          "definition_zh": "平滑後的平均每日真實波幅。",
          "definition_en": "A smoothed average of daily true ranges."
        }
      ],
      "technical_group": "volatility",
      "signal_guide": [
        {
          "title_zh": "波動狀態",
          "title_en": "Volatility state",
          "points": [
            {
              "point_zh": "ATR 跳升代表波動放大、止損需放寬；ATR 持續萎縮代表觀望或醞釀突破。",
              "point_en": "A jump in ATR means larger volatility and wider stops; persistently falling ATR means caution or a coiled move."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-awesome-oscillator",
      "slug": "awesome-oscillator",
      "name_zh": "Awesome Oscillator · AO 動量震盪指標",
      "name_en": "Awesome Oscillator",
      "abbr": "AO",
      "title_zh": "Awesome Oscillator · AO 動量震盪指標",
      "title_en": "Awesome Oscillator",
      "subtitle_zh": "日線 · 動量與震盪",
      "subtitle_en": "Daily · momentum and oscillators",
      "category": "technical",
      "technical_group": "momentum",
      "sector_tags": [],
      "indicator_types": [
        "momentum"
      ],
      "frequency": "daily",
      "definition_zh": "Awesome Oscillator 以 5 期與 34 期中位價均線的差值確認趨勢或預測反轉。",
      "definition_en": "The Awesome Oscillator uses the difference between 5-period and 34-period median-price SMAs to confirm trend or anticipate reversals.",
      "inputs": [
        {
          "key": "sma5_median",
          "label_zh": "5 期中位價均線",
          "label_en": "5-period median SMA",
          "unit": "currency",
          "placeholder_zh": "例如 101",
          "placeholder_en": "e.g. 101",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "sma34_median",
          "label_zh": "34 期中位價均線",
          "label_en": "34-period median SMA",
          "unit": "currency",
          "placeholder_zh": "例如 99",
          "placeholder_en": "e.g. 99",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "sma5_median - sma34_median",
        "latex": "sma5\\_median - sma34\\_median",
        "logic_desc_zh": "以 5 期中位價均線減去 34 期中位價均線。",
        "logic_desc_en": "Subtract the 34-period median SMA from the 5-period median SMA.",
        "edge_cases_zh": "兩個均線需使用同一中位價序列；期間需一致。",
        "edge_cases_en": "Both averages must use the same median-price series; periods must be consistent."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "flow",
        "tags": [
          "日線",
          "動量與震盪",
          "AO",
          "5/34",
          "動量"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-sma",
          "technical-macd"
        ]
      },
      "interpretation": {
        "standard_zh": "AO 高於零偏多、低於零偏空；由負轉正可作短期反轉參考。",
        "standard_en": "AO above zero is bullish and below zero bearish; a turn from negative to positive can signal a short-term reversal.",
        "short_term_zh": "AO 快速上升表示短期動能改善；與價格背離需留意。",
        "short_term_en": "A rapidly rising AO shows improving short-term momentum; watch for price divergence.",
        "long_term_zh": "長期 AO 與趨勢一致時較可靠；震盪市容易反覆。",
        "long_term_en": "A long-run AO aligned with the trend is more reliable; ranges produce repeated signals."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "AO",
          "label_zh": "AO 動量震盪指標",
          "label_en": "Awesome Oscillator",
          "definition_zh": "Awesome Oscillator 以 5 期與 34 期中位價均線的差值確認趨勢或預測反轉。",
          "definition_en": "The Awesome Oscillator uses the difference between 5-period and 34-period median-price SMAs to confirm trend or anticipate reversals."
        }
      ]
    },
    {
      "id": "technical-bbibol",
      "slug": "bbibol",
      "name_zh": "BBIBOLL · 多空布林帶",
      "name_en": "BBIBOLL · BBI Bollinger Bands",
      "abbr": "BBIBOLL",
      "title_zh": "BBIBOLL · 多空布林帶",
      "title_en": "BBIBOLL · BBI Bollinger Bands",
      "subtitle_zh": "日線 · 綜合與其他",
      "subtitle_en": "Daily · composite and miscellaneous",
      "category": "technical",
      "technical_group": "composite",
      "sector_tags": [],
      "indicator_types": [
        "composite"
      ],
      "frequency": "daily",
      "definition_zh": "BBIBOLL 以 3、6、12、24 期均線的平均作中軌，再加減標準差形成多空布林帶；此卡計算 BBI 中軌。",
      "definition_en": "BBIBOLL uses the average of 3-, 6-, 12-, and 24-period SMAs as the midline, with standard-deviation bands; this card calculates the BBI midline.",
      "inputs": [
        {
          "key": "sma_3",
          "label_zh": "3 期 SMA",
          "label_en": "3-period SMA",
          "unit": "currency",
          "placeholder_zh": "例如 101",
          "placeholder_en": "e.g. 101",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "sma_6",
          "label_zh": "6 期 SMA",
          "label_en": "6-period SMA",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "sma_12",
          "label_zh": "12 期 SMA",
          "label_en": "12-period SMA",
          "unit": "currency",
          "placeholder_zh": "例如 98",
          "placeholder_en": "e.g. 98",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "sma_24",
          "label_zh": "24 期 SMA",
          "label_en": "24-period SMA",
          "unit": "currency",
          "placeholder_zh": "例如 95",
          "placeholder_en": "e.g. 95",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(sma_3 + sma_6 + sma_12 + sma_24) / 4",
        "latex": "(sma\\_3 + sma\\_6 + sma\\_12 + sma\\_24)  \\div  4",
        "logic_desc_zh": "以四個均線加總後除以 4。",
        "logic_desc_en": "Sum the four SMAs and divide by 4.",
        "edge_cases_zh": "四個均線需使用同一價格序列；BBI 不包含標準差。",
        "edge_cases_en": "All four SMAs must use the same series; BBI does not include the standard deviation."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "grid",
        "tags": [
          "日線",
          "綜合與其他",
          "BBIBOLL",
          "BBI",
          "布林帶"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-bollinger-width",
          "technical-sma"
        ]
      },
      "interpretation": {
        "standard_zh": "價格在 BBI 上方偏多、下方偏空；上下軌由 BBI 加減標準差形成。",
        "standard_en": "Price above BBI is bullish and below it bearish; the bands are BBI plus or minus standard deviations.",
        "short_term_zh": "價格穿越 BBI 短期可能代表多空切換；帶寬變化需配合 BBI。",
        "short_term_en": "A BBI cross can signal a short-term long-short shift; band width changes need BBI context.",
        "long_term_zh": "長期需配合帶寬與趨勢；BBI 本身只是四均線平均。",
        "long_term_en": "Long-run use needs band width and trend; BBI itself is only a four-SMA average."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "BBIBOLL",
          "label_zh": "多空布林帶",
          "label_en": "BBI Bollinger Bands",
          "definition_zh": "BBIBOLL 以 3、6、12、24 期均線的平均作中軌，再加減標準差形成多空布林帶；此卡計算 BBI 中軌。",
          "definition_en": "BBIBOLL uses the average of 3-, 6-, 12-, and 24-period SMAs as the midline, with standard-deviation bands; this card calculates the BBI midline."
        }
      ]
    },
    {
      "id": "technical-bollinger-percent-b",
      "slug": "bollinger-percent-b",
      "name_zh": "Bollinger %B · 布林帶位置",
      "name_en": "Bollinger %B",
      "abbr": "%B",
      "title_zh": "Bollinger %B · 布林帶位置",
      "title_en": "Bollinger %B",
      "subtitle_zh": "每日 · 價格在布林帶中的位置",
      "subtitle_en": "Daily · price position within Bollinger bands",
      "category": "technical",
      "technical_group": "volatility",
      "sector_tags": [],
      "indicator_types": [
        "volatility"
      ],
      "frequency": "daily",
      "definition_zh": "Bollinger %B 以價格相對布林帶上下軌的位置，衡量價格在通道中的相對強弱。",
      "definition_en": "Bollinger %B measures price relative to the upper and lower bands within the channel.",
      "inputs": [
        {
          "key": "price",
          "label_zh": "價格",
          "label_en": "Price",
          "unit": "currency",
          "placeholder_zh": "例如 105",
          "placeholder_en": "e.g. 105",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "lower_band",
          "label_zh": "下軌",
          "label_en": "Lower band",
          "unit": "currency",
          "placeholder_zh": "例如 95",
          "placeholder_en": "e.g. 95",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "upper_band",
          "label_zh": "上軌",
          "label_en": "Upper band",
          "unit": "currency",
          "placeholder_zh": "例如 110",
          "placeholder_en": "e.g. 110",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(price - lower_band) / (upper_band - lower_band)",
        "latex": "(price - lower\\_band)  \\div  (upper\\_band - lower\\_band)",
        "logic_desc_zh": "以價格減下軌，除以上軌減下軌。",
        "logic_desc_en": "Subtract the lower band from price and divide by the upper-minus-lower range.",
        "edge_cases_zh": "上下軌差距不可為零；需使用同一期間與同一價格序列。",
        "edge_cases_en": "The band range must not be zero; use the same period and price series."
      },
      "output": {
        "unit": "number",
        "precision": 3
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格序列為基礎；不同資料源的復權與交易時段處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price series; adjusted prices and trading sessions can change the result."
      },
      "ui": {
        "thumbnail_type": "flow",
        "tags": [
          "%B",
          "布林帶",
          "通道"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-bollinger-width",
          "technical-keltner"
        ]
      },
      "interpretation": {
        "standard_zh": "%B 大於 1 代表突破或觸及上軌，低於 0 代表跌破或觸及下軌；0.5 為中軌附近。",
        "standard_en": "%B above 1 means price is at or above the upper band and below 0 at or below the lower band; 0.5 is near the middle.",
        "short_term_zh": "由軌外回到帶內短期可能代表均值回歸；持續在軌外代表趨勢強。",
        "short_term_en": "Re-entry from outside the band can mean mean reversion; staying outside can indicate trend strength.",
        "long_term_zh": "長期需配合帶寬與趨勢；極端 %B 不代表立即反轉。",
        "long_term_en": "Long-run use needs band width and trend; extreme %B does not imply immediate reversal."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "%B",
          "label_zh": "布林帶位置",
          "label_en": "Bollinger %B",
          "definition_zh": "Bollinger %B 以價格相對布林帶上下軌的位置，衡量價格在通道中的相對強弱。",
          "definition_en": "Bollinger %B measures price relative to the upper and lower bands within the channel."
        }
      ],
      "signal_guide": [
        {
          "title_zh": "通道位置",
          "title_en": "Channel position",
          "points": [
            {
              "point_zh": "%B > 1 表示價格突破或觸及上軌（偏超買）；%B < 0 表示跌破或觸及下軌（偏超賣）；0.5 為中軌附近。",
              "point_en": "%B above 1 means price is at or above the upper band (overbought); below 0 at or below the lower band (oversold); 0.5 is near the middle."
            },
            {
              "point_zh": "價格由軌外回到帶內，常為均值回歸訊號；持續在軌外代表趨勢強。",
              "point_en": "Re-entry from outside the band is often mean reversion; remaining outside signals trend strength."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-bollinger-width",
      "slug": "bollinger-width",
      "name_zh": "布林帶寬度 · Bollinger band width",
      "name_en": "Bollinger band width",
      "abbr": "BB width",
      "title_zh": "布林帶寬度 · Bollinger band width",
      "title_en": "Bollinger band width",
      "subtitle_zh": "日線 · 波動擴張或收縮",
      "subtitle_en": "Daily · volatility expansion or contraction",
      "category": "technical",
      "sector_tags": [],
      "indicator_types": [
        "volatility"
      ],
      "frequency": "daily",
      "definition_zh": "布林帶寬度衡量上下軌距離相對中軌的比例，用於觀察波動率擴張或收縮。",
      "definition_en": "Bollinger band width measures the distance between the upper and lower bands relative to the middle band, showing volatility expansion or contraction.",
      "inputs": [
        {
          "key": "upper_band",
          "label_zh": "上軌",
          "label_en": "Upper band",
          "unit": "currency",
          "placeholder_zh": "例如 110",
          "placeholder_en": "e.g. 110",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "lower_band",
          "label_zh": "下軌",
          "label_en": "Lower band",
          "unit": "currency",
          "placeholder_zh": "例如 95",
          "placeholder_en": "e.g. 95",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "middle_band",
          "label_zh": "中軌",
          "label_en": "Middle band",
          "unit": "currency",
          "placeholder_zh": "例如 102",
          "placeholder_en": "e.g. 102",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(upper_band - lower_band) / middle_band * 100",
        "latex": "(upper\\_band - lower\\_band)  \\div  middle\\_band  \\times  100",
        "logic_desc_zh": "以上軌減去下軌，除以中軌，再乘以 100。",
        "logic_desc_en": "Subtract the lower band from the upper band, divide by the middle band, and multiply by 100.",
        "edge_cases_zh": "中軌不可為零；上下軌需與中軌使用同一期間與價格基礎。",
        "edge_cases_en": "The middle band must not be zero; all bands must use the same period and price basis."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "flow",
        "tags": [
          "日線",
          "波動率",
          "布林帶"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-atr",
          "technical-ma-deviation"
        ]
      },
      "version": "1.0",
      "status": "active",
      "interpretation": {
        "standard_zh": "沒有統一閾值；寬度上升代表波動擴張，下降代表收縮。5% 與 15% 可作粗略參考，但需看資產。",
        "standard_en": "There is no universal threshold; a rising width means volatility expansion and a falling width means contraction. 5% and 15% are only rough references.",
        "short_term_zh": "寬度急速擴張短期可能伴隨突破；收縮則可能醞釀突破。",
        "short_term_en": "A rapid expansion can quickly accompany a breakout; contraction can set up a later breakout.",
        "long_term_zh": "長期寬度與波動率周期相關；低位不代表突破必然發生。",
        "long_term_en": "Long-run width relates to volatility cycles; a low level does not guarantee a breakout."
      },
      "key_terms": [
        {
          "term": "Bollinger bands",
          "label_zh": "布林帶",
          "label_en": "Bollinger bands",
          "definition_zh": "以移動平均加減標準差形成的價格通道。",
          "definition_en": "Price bands formed by a moving average plus and minus standard deviations."
        }
      ],
      "technical_group": "volatility",
      "signal_guide": [
        {
          "title_zh": "擠壓與擴張",
          "title_en": "Squeeze and expansion",
          "points": [
            {
              "point_zh": "帶寬收窄（Squeeze）代表波動壓縮，預示變盤；帶寬擴張代表趨勢加速。",
              "point_en": "Narrowing band width (squeeze) means compressed volatility and a potential move; expansion means trend acceleration."
            },
            {
              "point_zh": "價格突破上軌偏強勢但易過熱；跌破下軌偏弱勢但易超賣；由軌外回到帶內常為均值回歸。",
              "point_en": "A break above the upper band is strong but can be overbought; below the lower band is weak but can be oversold; re-entry can mean mean reversion."
            }
          ]
        },
        {
          "title_zh": "TTM Squeeze",
          "title_en": "TTM Squeeze",
          "points": [
            {
              "point_zh": "布林帶收口並落入肯特納通道內，後續突破方向常伴隨波動擴張。",
              "point_en": "When Bollinger bands contract inside Keltner channels, a subsequent breakout often brings volatility expansion."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-cci",
      "slug": "cci",
      "name_zh": "CCI · 商品通道指數",
      "name_en": "CCI · Commodity Channel Index",
      "abbr": "CCI",
      "title_zh": "CCI · 商品通道指數",
      "title_en": "CCI · Commodity Channel Index",
      "subtitle_zh": "日線 · 動量與震盪",
      "subtitle_en": "Daily · momentum and oscillators",
      "category": "technical",
      "technical_group": "momentum",
      "sector_tags": [],
      "indicator_types": [
        "momentum"
      ],
      "frequency": "daily",
      "definition_zh": "CCI 衡量典型價格相對其移動平均與平均偏差的位置，用於識別趨勢強度與極端區間。",
      "definition_en": "CCI measures typical price relative to its moving average and mean deviation to identify trend strength and extremes.",
      "inputs": [
        {
          "key": "typical_price",
          "label_zh": "典型價格",
          "label_en": "Typical price",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "sma_typical",
          "label_zh": "典型價格均線",
          "label_en": "SMA of typical price",
          "unit": "currency",
          "placeholder_zh": "例如 98",
          "placeholder_en": "e.g. 98",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "mean_deviation",
          "label_zh": "平均偏差",
          "label_en": "Mean deviation",
          "unit": "currency",
          "placeholder_zh": "例如 2",
          "placeholder_en": "e.g. 2",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(typical_price - sma_typical) / (0.015 * mean_deviation)",
        "latex": "(typical\\_price - sma\\_typical)  \\div  (0.015  \\times  mean\\_deviation)",
        "logic_desc_zh": "以典型價格減去均線，再除以 0.015 倍平均偏差。",
        "logic_desc_en": "Subtract the average from typical price and divide by 0.015 times mean deviation.",
        "edge_cases_zh": "平均偏差不可為零；典型價格通常取高、低、收盤的平均。",
        "edge_cases_en": "Mean deviation must not be zero; typical price is usually the average of high, low, and close."
      },
      "output": {
        "unit": "number",
        "precision": 2,
        "suffix_zh": "點",
        "suffix_en": "pts"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "flow",
        "tags": [
          "日線",
          "動量與震盪",
          "CCI",
          "超買超賣"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-rsi",
          "technical-mfi"
        ]
      },
      "interpretation": {
        "standard_zh": "高於 +100 視為超買，低於 −100 視為超賣；越過零軸可作趨勢參考。",
        "standard_en": "Above +100 is overbought and below -100 oversold; a zero crossing can indicate a trend shift.",
        "short_term_zh": "CCI 從極端區間回落，短期可能出現均值回歸；突破 ±100 也可能代表趨勢啟動。",
        "short_term_en": "A pullback from an extreme can precede mean reversion; a break through ±100 can also mark a new trend.",
        "long_term_zh": "長期 CCI 極端讀數不宜單獨解讀，需配合價格結構與趨勢。",
        "long_term_en": "Long-run extreme CCI readings should be read with price structure and trend."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "CCI",
          "label_zh": "商品通道指數",
          "label_en": "Commodity Channel Index",
          "definition_zh": "CCI 衡量典型價格相對其移動平均與平均偏差的位置，用於識別趨勢強度與極端區間。",
          "definition_en": "CCI measures typical price relative to its moving average and mean deviation to identify trend strength and extremes."
        }
      ],
      "signal_guide": [
        {
          "title_zh": "超買／超賣",
          "title_en": "Overbought / oversold",
          "points": [
            {
              "point_zh": "CCI > +100 進入強勢／超買區，< -100 進入弱勢／超賣區；> +200 或 < -200 為極端區。",
              "point_en": "CCI above +100 is strong/overbought and below -100 weak/oversold; above +200 or below -200 is extreme."
            },
            {
              "point_zh": "CCI 由極端區回落可能代表均值回歸；突破 ±100 也可能代表趨勢啟動。",
              "point_en": "A pullback from an extreme can signal mean reversion; a break through ±100 can also mark a trend start."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-chaikin-volatility",
      "slug": "chaikin-volatility",
      "name_zh": "Chaikin Volatility · 蔡金波動率",
      "name_en": "Chaikin Volatility",
      "abbr": "Chaikin Volatility",
      "title_zh": "Chaikin Volatility · 蔡金波動率",
      "title_en": "Chaikin Volatility",
      "subtitle_zh": "日線 · 波動率與通道",
      "subtitle_en": "Daily · volatility and channels",
      "category": "technical",
      "technical_group": "volatility",
      "sector_tags": [],
      "indicator_types": [
        "volatility"
      ],
      "frequency": "daily",
      "definition_zh": "Chaikin Volatility 衡量高低價差的擴張或收縮，用於判斷波動率趨勢。",
      "definition_en": "Chaikin Volatility measures expansion or contraction in the high-low range to gauge volatility trends.",
      "inputs": [
        {
          "key": "ema_range_current",
          "label_zh": "本期 EMA 高低價差",
          "label_en": "Current EMA high-low range",
          "unit": "currency",
          "placeholder_zh": "例如 12",
          "placeholder_en": "e.g. 12",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "ema_range_previous",
          "label_zh": "前期 EMA 高低價差",
          "label_en": "Previous EMA high-low range",
          "unit": "currency",
          "placeholder_zh": "例如 10",
          "placeholder_en": "e.g. 10",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(ema_range_current - ema_range_previous) / ema_range_previous * 100",
        "latex": "(ema\\_range\\_current - ema\\_range\\_previous)  \\div  ema\\_range\\_previous  \\times  100",
        "logic_desc_zh": "以本期與前期 EMA 高低價差的變化率計算。",
        "logic_desc_en": "Calculate the percentage change in the EMA high-low range versus the prior period.",
        "edge_cases_zh": "前期高低價差不可為零；需使用同一期間與 EMA 長度。",
        "edge_cases_en": "The prior range must not be zero; use the same period and EMA length."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "日線",
          "波動率與通道",
          "Chaikin",
          "波動率",
          "高低價差"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-atr",
          "technical-natr"
        ]
      },
      "interpretation": {
        "standard_zh": "數值上升代表波動擴張，下降代表收縮；沒有單一高低標準。",
        "standard_en": "A rising value means volatility expansion and a falling value contraction; there is no single threshold.",
        "short_term_zh": "快速上升短期可能伴隨突破或風險擴大；下降代表區間收縮。",
        "short_term_en": "A rapid rise can accompany breakouts or rising risk; a decline means range contraction.",
        "long_term_zh": "長期波動擴張後常伴隨回歸；需配合價格方向。",
        "long_term_en": "Long-run volatility expansion often mean-reverts; combine with price direction."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Chaikin Volatility",
          "label_zh": "蔡金波動率",
          "label_en": "Chaikin Volatility",
          "definition_zh": "Chaikin Volatility 衡量高低價差的擴張或收縮，用於判斷波動率趨勢。",
          "definition_en": "Chaikin Volatility measures expansion or contraction in the high-low range to gauge volatility trends."
        }
      ]
    },
    {
      "id": "technical-chop",
      "slug": "chop",
      "name_zh": "CHOP · 波動指數",
      "name_en": "CHOP · Choppiness Index",
      "abbr": "CHOP",
      "title_zh": "CHOP · 波動指數",
      "title_en": "CHOP · Choppiness Index",
      "subtitle_zh": "日線 · 波動率與通道",
      "subtitle_en": "Daily · volatility and channels",
      "category": "technical",
      "technical_group": "volatility",
      "sector_tags": [],
      "indicator_types": [
        "volatility"
      ],
      "frequency": "daily",
      "definition_zh": "CHOP 以 ATR 累加相對高低區間的比例，判斷市場處於趨勢或區間震盪。",
      "definition_en": "CHOP uses the ratio of summed ATR to the high-low range to judge whether the market is trending or choppy.",
      "inputs": [
        {
          "key": "lowest_low",
          "label_zh": "N 期最低價",
          "label_en": "N-period lowest low",
          "unit": "currency",
          "placeholder_zh": "例如 90",
          "placeholder_en": "e.g. 90",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "highest_high",
          "label_zh": "N 期最高價",
          "label_en": "N-period highest high",
          "unit": "currency",
          "placeholder_zh": "例如 110",
          "placeholder_en": "e.g. 110",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "period",
          "label_zh": "計算期間",
          "label_en": "Lookback period",
          "unit": "number",
          "placeholder_zh": "例如 14",
          "placeholder_en": "e.g. 14",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "sum_atr",
          "label_zh": "ATR 累加",
          "label_en": "ATR sum",
          "unit": "currency",
          "placeholder_zh": "例如 20",
          "placeholder_en": "e.g. 20",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "100 * log10(sum_atr / abs(highest_high - lowest_low)) / log10(period)",
        "latex": "100 \\times log10(sum\\_atr \\div abs(highest\\_high - lowest\\_low)) \\div log10(period)",
        "logic_desc_zh": "以 ATR 累加除以高低區間，取對數後除以期間對數，再乘以 100。",
        "logic_desc_en": "Divide summed ATR by the high-low range, take log10, divide by log10(period), and multiply by 100.",
        "edge_cases_zh": "高低區間與期間對數不可為零；期間必須大於 1。",
        "edge_cases_en": "The range and log10(period) must not be zero; the period must exceed 1."
      },
      "output": {
        "unit": "number",
        "precision": 2,
        "suffix_zh": "",
        "suffix_en": ""
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "日線",
          "波動率與通道",
          "CHOP",
          "趨勢",
          "區間"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-adx-dmi",
          "technical-atr"
        ]
      },
      "interpretation": {
        "standard_zh": "高於 61.8 通常視為區間震盪，低於 38.2 視為趨勢較強；中間為過渡。",
        "standard_en": "Above 61.8 is generally choppy and below 38.2 trending; the middle is transitional.",
        "short_term_zh": "CHOP 快速下降短期可能代表趨勢啟動；快速上升代表轉入區間。",
        "short_term_en": "A rapid CHOP decline can mark a new trend; a rapid rise means a move into a range.",
        "long_term_zh": "長期 CHOP 高位代表缺乏方向；低位代表持續趨勢。",
        "long_term_en": "High CHOP over time indicates a lack of direction; low readings indicate persistent trend."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "CHOP",
          "label_zh": "波動指數",
          "label_en": "Choppiness Index",
          "definition_zh": "CHOP 以 ATR 累加相對高低區間的比例，判斷市場處於趨勢或區間震盪。",
          "definition_en": "CHOP uses the ratio of summed ATR to the high-low range to judge whether the market is trending or choppy."
        }
      ],
      "signal_guide": [
        {
          "title_zh": "趨勢／區間",
          "title_en": "Trend / range",
          "points": [
            {
              "point_zh": "CHOP > 61.8 偏區間震盪，適合均值回歸；< 38.2 偏趨勢行情，適合順勢。",
              "point_en": "CHOP above 61.8 is choppy and suits mean reversion; below 38.2 is trending and suits trend-following."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-cmf",
      "slug": "cmf",
      "name_zh": "CMF · 蔡金資金流量",
      "name_en": "CMF · Chaikin Money Flow",
      "abbr": "CMF",
      "title_zh": "CMF · 蔡金資金流量",
      "title_en": "CMF · Chaikin Money Flow",
      "subtitle_zh": "日線 · 成交量與資金流",
      "subtitle_en": "Daily · volume and money flow",
      "category": "technical",
      "technical_group": "volume",
      "sector_tags": [],
      "indicator_types": [
        "volume"
      ],
      "frequency": "daily",
      "definition_zh": "CMF 以資金流量成交量累加除以成交量，衡量期間內的買賣壓力。",
      "definition_en": "CMF divides accumulated money-flow volume by volume to measure buying and selling pressure over a period.",
      "inputs": [
        {
          "key": "money_flow_volume_sum",
          "label_zh": "資金流量×成交量總和",
          "label_en": "Money flow volume sum",
          "unit": "number",
          "placeholder_zh": "例如 500,000",
          "placeholder_en": "e.g. 500,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "volume_sum",
          "label_zh": "成交量總和",
          "label_en": "Volume sum",
          "unit": "number",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "money_flow_volume_sum / volume_sum",
        "latex": "money\\_flow\\_volume\\_sum  \\div  volume\\_sum",
        "logic_desc_zh": "以資金流量成交量的累加除以成交量累加。",
        "logic_desc_en": "Divide accumulated money-flow volume by accumulated volume.",
        "edge_cases_zh": "成交量總和不可為零；需使用同一期間。",
        "edge_cases_en": "Volume sum must not be zero; use the same period."
      },
      "output": {
        "unit": "number",
        "precision": 3
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "日線",
          "成交量與資金流",
          "CMF",
          "資金流",
          "量價"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-mfi",
          "technical-obv"
        ]
      },
      "interpretation": {
        "standard_zh": "大於零代表買方壓力，小於零代表賣方壓力；接近 ±0.1 可作參考。",
        "standard_en": "Above zero indicates buying pressure and below zero selling pressure; ±0.1 is a rough reference.",
        "short_term_zh": "CMF 由負轉正短期可能代表買盤改善；由正轉負相反。",
        "short_term_en": "CMF turning from negative to positive can indicate improving buying; the reverse for selling.",
        "long_term_zh": "長期 CMF 持續為正代表累積；持續為負代表派發。",
        "long_term_en": "A persistently positive CMF indicates accumulation; negative indicates distribution."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "CMF",
          "label_zh": "蔡金資金流量",
          "label_en": "Chaikin Money Flow",
          "definition_zh": "CMF 以資金流量成交量累加除以成交量，衡量期間內的買賣壓力。",
          "definition_en": "CMF divides accumulated money-flow volume by volume to measure buying and selling pressure over a period."
        }
      ],
      "signal_guide": [
        {
          "title_zh": "資金流向",
          "title_en": "Money flow",
          "points": [
            {
              "point_zh": "CMF > 0 偏買壓、< 0 偏賣壓；由負轉正或由正轉負為資金流向轉折。",
              "point_en": "CMF above 0 indicates buying pressure and below 0 selling pressure; crossing zero marks a money-flow turn."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-cmo",
      "slug": "cmo",
      "name_zh": "CMO · 錢德動量振盪器",
      "name_en": "CMO · Chande Momentum Oscillator",
      "abbr": "CMO",
      "title_zh": "CMO · 錢德動量振盪器",
      "title_en": "CMO · Chande Momentum Oscillator",
      "subtitle_zh": "日線 · 動量與震盪",
      "subtitle_en": "Daily · momentum and oscillators",
      "category": "technical",
      "technical_group": "momentum",
      "sector_tags": [],
      "indicator_types": [
        "momentum"
      ],
      "frequency": "daily",
      "definition_zh": "CMO 以期間上漲與下跌動能的比例衡量動量，範圍約 −100 到 +100。",
      "definition_en": "CMO measures momentum from the ratio of gains and losses over a period, broadly between -100 and +100.",
      "inputs": [
        {
          "key": "sum_gains",
          "label_zh": "期間上漲總和",
          "label_en": "Sum of gains",
          "unit": "currency",
          "placeholder_zh": "例如 60",
          "placeholder_en": "e.g. 60",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "sum_losses",
          "label_zh": "期間下跌總和",
          "label_en": "Sum of losses",
          "unit": "currency",
          "placeholder_zh": "例如 40",
          "placeholder_en": "e.g. 40",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(sum_gains - sum_losses) / (sum_gains + sum_losses) * 100",
        "latex": "(sum\\_gains - sum\\_losses)  \\div  (sum\\_gains + sum\\_losses)  \\times  100",
        "logic_desc_zh": "以上漲減下跌，除以上漲加下跌，再乘以 100。",
        "logic_desc_en": "Subtract losses from gains, divide by gains plus losses, and multiply by 100.",
        "edge_cases_zh": "上漲與下跌總和不可同時為零；需使用同一期間。",
        "edge_cases_en": "Gains and losses cannot both be zero; use the same period."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "flow",
        "tags": [
          "日線",
          "動量與震盪",
          "CMO",
          "動量",
          "超買超賣"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-rsi",
          "technical-mom"
        ]
      },
      "interpretation": {
        "standard_zh": "高於 +50 視為超買，低於 −50 視為超賣。",
        "standard_en": "Above +50 is overbought and below -50 oversold.",
        "short_term_zh": "CMO 快速回落短期可能代表上漲動能減弱；快速上升則相反。",
        "short_term_en": "A rapid CMO decline can mean fading upward momentum; a rapid rise works the opposite way.",
        "long_term_zh": "長期 CMO 維持正值代表多頭動能；反覆穿越零軸代表動能搖擺。",
        "long_term_en": "A persistently positive CMO indicates bullish momentum; repeated zero crossings show swinging momentum."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "CMO",
          "label_zh": "錢德動量振盪器",
          "label_en": "Chande Momentum Oscillator",
          "definition_zh": "CMO 以期間上漲與下跌動能的比例衡量動量，範圍約 −100 到 +100。",
          "definition_en": "CMO measures momentum from the ratio of gains and losses over a period, broadly between -100 and +100."
        }
      ],
      "signal_guide": [
        {
          "title_zh": "超買／超賣",
          "title_en": "Overbought / oversold",
          "points": [
            {
              "point_zh": "CMO > +50 為超買，< -50 為超賣；> +70 或 < -70 為極端。",
              "point_en": "CMO above +50 is overbought and below -50 oversold; above +70 or below -70 is extreme."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-donchian",
      "slug": "donchian",
      "name_zh": "Donchian · 唐奇安通道",
      "name_en": "Donchian Channels",
      "abbr": "Donchian",
      "title_zh": "Donchian · 唐奇安通道",
      "title_en": "Donchian Channels",
      "subtitle_zh": "日線 · 趨勢與均線",
      "subtitle_en": "Daily · trend and moving averages",
      "category": "technical",
      "technical_group": "trend",
      "sector_tags": [],
      "indicator_types": [
        "trend"
      ],
      "frequency": "daily",
      "definition_zh": "唐奇安通道以 N 期最高與最低價建立上下軌；此卡計算通道寬度，突破上軌或跌破下軌常用於趨勢。",
      "definition_en": "Donchian channels use the N-period highest high and lowest low; this card calculates channel width. Breaks above the upper or below the lower band are commonly used for trend entries.",
      "inputs": [
        {
          "key": "highest_high",
          "label_zh": "N 期最高價",
          "label_en": "N-period highest high",
          "unit": "currency",
          "placeholder_zh": "例如 110",
          "placeholder_en": "e.g. 110",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "lowest_low",
          "label_zh": "N 期最低價",
          "label_en": "N-period lowest low",
          "unit": "currency",
          "placeholder_zh": "例如 90",
          "placeholder_en": "e.g. 90",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "highest_high - lowest_low",
        "latex": "highest\\_high - lowest\\_low",
        "logic_desc_zh": "以 N 期最高價減去 N 期最低價。",
        "logic_desc_en": "Subtract the N-period lowest low from the N-period highest high.",
        "edge_cases_zh": "上下軌需使用同一期間；突破需要收盤確認，避免盤中假突破。",
        "edge_cases_en": "Both bands must use the same period; confirm breakouts with closing prices to reduce intraday false breaks."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "日線",
          "趨勢與均線",
          "Donchian",
          "通道",
          "突破"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-bollinger-width",
          "technical-keltner"
        ]
      },
      "interpretation": {
        "standard_zh": "通道寬度擴大代表波動與趨勢增強；價格突破上軌或下軌可用作突破訊號。",
        "standard_en": "Expanding width means stronger range and trend; breaks above the upper or below the lower band can act as breakout signals.",
        "short_term_zh": "寬度快速擴張時突破更值得留意；收窄代表盤整，突破后可能加速。",
        "short_term_en": "A rapid expansion makes breakouts more meaningful; contraction means consolidation and can precede an acceleration.",
        "long_term_zh": "長期寬度上升代表大趨勢；持續盤整則寬度偏低。",
        "long_term_en": "A rising width over time indicates a major trend; prolonged consolidation keeps width low."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Donchian",
          "label_zh": "唐奇安通道",
          "label_en": "Donchian Channels",
          "definition_zh": "唐奇安通道以 N 期最高與最低價建立上下軌；此卡計算通道寬度，突破上軌或跌破下軌常用於趨勢。",
          "definition_en": "Donchian channels use the N-period highest high and lowest low; this card calculates channel width. Breaks above the upper or below the lower band are commonly used for trend entries."
        }
      ],
      "signal_guide": [
        {
          "title_zh": "突破與假突破",
          "title_en": "Breakout and false breakout",
          "points": [
            {
              "point_zh": "突破 N 期高點為突破做多訊號，跌破 N 期低點為做空／止損訊號。",
              "point_en": "A break above the N-period high is a long breakout and below the N-period low a short or stop signal."
            },
            {
              "point_zh": "突破後迅速收回區間內為假突破，常反向成為止損或反轉訊號。",
              "point_en": "A quick return inside the range after a breakout is a false breakout and can become a stop or reversal signal."
            }
          ]
        },
        {
          "title_zh": "支撐／阻力回測",
          "title_en": "Support/resistance retest",
          "points": [
            {
              "point_zh": "突破後回測不破為確認；跌破後反彈不過為壓力確認。",
              "point_en": "A retest of a breakout that holds confirms it; a failed rebound after a breakdown confirms resistance."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-dpo",
      "slug": "dpo",
      "name_zh": "DPO · 區間震盪線",
      "name_en": "DPO · Detrended Price Oscillator",
      "abbr": "DPO",
      "title_zh": "DPO · 區間震盪線",
      "title_en": "DPO · Detrended Price Oscillator",
      "subtitle_zh": "日線 · 動量與震盪",
      "subtitle_en": "Daily · momentum and oscillators",
      "category": "technical",
      "technical_group": "momentum",
      "sector_tags": [],
      "indicator_types": [
        "momentum"
      ],
      "frequency": "daily",
      "definition_zh": "DPO 以價格減去位移後的移動平均，去除趨勢以觀察周期波動。",
      "definition_en": "DPO subtracts a displaced moving average from price to remove trend and reveal cyclical fluctuations.",
      "inputs": [
        {
          "key": "price",
          "label_zh": "本期價格",
          "label_en": "Current price",
          "unit": "currency",
          "placeholder_zh": "例如 105",
          "placeholder_en": "e.g. 105",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "displaced_sma",
          "label_zh": "位移均線",
          "label_en": "Displaced SMA",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "price - displaced_sma",
        "latex": "price - displaced\\_sma",
        "logic_desc_zh": "以本期價格減去位移均線。",
        "logic_desc_en": "Subtract the displaced moving average from current price.",
        "edge_cases_zh": "均線位移需按週期設定；價格與均線需同一序列。",
        "edge_cases_en": "The SMA displacement depends on the period; price and average need the same series."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "flow",
        "tags": [
          "日線",
          "動量與震盪",
          "DPO",
          "去趨勢"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-sma",
          "technical-roc"
        ]
      },
      "interpretation": {
        "standard_zh": "DPO 高於零代表價格高於位移均線；低於零代表低於均線。",
        "standard_en": "DPO above zero means price is above the displaced average; below zero means below it.",
        "short_term_zh": "DPO 穿越零軸短期可能代表周期轉折。",
        "short_term_en": "A DPO zero-line cross can indicate a short-term cycle turn.",
        "long_term_zh": "長期 DPO 適合觀察周期，不宜單獨用於趨勢判斷。",
        "long_term_en": "Long-run DPO is better for cycles than standalone trend judgement."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "DPO",
          "label_zh": "區間震盪線",
          "label_en": "Detrended Price Oscillator",
          "definition_zh": "DPO 以價格減去位移後的移動平均，去除趨勢以觀察周期波動。",
          "definition_en": "DPO subtracts a displaced moving average from price to remove trend and reveal cyclical fluctuations."
        }
      ]
    },
    {
      "id": "technical-ema",
      "slug": "ema",
      "name_zh": "EMA · 指數移動平均",
      "name_en": "EMA · Exponential moving average",
      "abbr": "EMA",
      "title_zh": "EMA · 指數移動平均",
      "title_en": "EMA · Exponential moving average",
      "subtitle_zh": "日線 · 近期價格加權的趨勢線",
      "subtitle_en": "Daily · trend line weighted toward recent prices",
      "category": "technical",
      "sector_tags": [],
      "indicator_types": [
        "trend"
      ],
      "frequency": "daily",
      "definition_zh": "指數移動平均以平滑係數給予近期價格更高權重，比簡單移動平均更貼近最新價格。",
      "definition_en": "An exponential moving average gives more weight to recent prices through a smoothing factor, making it more responsive than a simple moving average.",
      "inputs": [
        {
          "key": "current_price",
          "label_zh": "當期價格",
          "label_en": "Current price",
          "unit": "currency",
          "placeholder_zh": "例如 105",
          "placeholder_en": "e.g. 105",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "previous_ema",
          "label_zh": "前期 EMA",
          "label_en": "Previous EMA",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "period",
          "label_zh": "期間數",
          "label_en": "Period",
          "unit": "number",
          "placeholder_zh": "例如 20",
          "placeholder_en": "e.g. 20",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "current_price * (2 / (period + 1)) + previous_ema * (1 - 2 / (period + 1))",
        "latex": "current\\_price  \\times  (2  \\div  (period + 1)) + previous\\_ema  \\times  (1 - 2  \\div  (period + 1))",
        "logic_desc_zh": "先計算平滑係數 2 ÷（期間數 + 1），再以當期價格與前期 EMA 加權平均。",
        "logic_desc_en": "Calculate the smoothing factor 2 ÷ (period + 1), then weight the current price and the previous EMA.",
        "edge_cases_zh": "期間數必須大於零；前期 EMA 需與當期價格使用相同復權與時間頻率。",
        "edge_cases_en": "The period must be greater than zero; the previous EMA must use the same adjustment and time frequency as the current price."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "日線",
          "均線",
          "趨勢"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-sma",
          "technical-macd"
        ]
      },
      "version": "1.0",
      "status": "active",
      "interpretation": {
        "standard_zh": "與 SMA 類似，但對近期價格更敏感；價格在上方為偏多，下方為偏空。",
        "standard_en": "Similar to the SMA but more sensitive to recent prices; price above is read as bullish and below as bearish.",
        "short_term_zh": "EMA 轉折較快，適合短線，但假訊號亦較多。",
        "short_term_en": "EMA turns faster and suits short horizons, but false signals are more common.",
        "long_term_zh": "長期 EMA 方向可觀察趨勢，但需配合其他指標確認。",
        "long_term_en": "The long-run EMA direction can indicate trend, but confirmation from other tools is useful."
      },
      "key_terms": [
        {
          "term": "EMA",
          "label_zh": "指數移動平均",
          "label_en": "Exponential moving average",
          "definition_zh": "近期價格權重較高的移動平均。",
          "definition_en": "A moving average that weights recent prices more heavily."
        }
      ],
      "technical_group": "trend",
      "signal_guide": [
        {
          "title_zh": "交叉",
          "title_en": "Crossover",
          "points": [
            {
              "point_zh": "短期 EMA 上穿長期 EMA 為金叉，下穿為死叉；EMA 對轉折較敏感。",
              "point_en": "A shorter EMA crossing above a longer EMA is a golden cross and a downside cross a death cross; EMA is more responsive."
            },
            {
              "point_zh": "短期壓在長期之上為多頭排列，反之為空頭排列。",
              "point_en": "Short EMAs above long EMAs form a bullish alignment; the reverse is bearish."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-envelopes",
      "slug": "envelopes",
      "name_zh": "Envelopes · 包絡線",
      "name_en": "Envelopes",
      "abbr": "Envelopes",
      "title_zh": "Envelopes · 包絡線",
      "title_en": "Envelopes",
      "subtitle_zh": "日線 · 綜合與其他",
      "subtitle_en": "Daily · composite and miscellaneous",
      "category": "technical",
      "technical_group": "composite",
      "sector_tags": [],
      "indicator_types": [
        "composite"
      ],
      "frequency": "daily",
      "definition_zh": "包絡線以移動平均為中心，上下加減固定百分比；此卡計算通道寬度。",
      "definition_en": "Envelopes add and subtract a fixed percentage around a moving average; this card calculates the channel width.",
      "inputs": [
        {
          "key": "upper_band",
          "label_zh": "上軌",
          "label_en": "Upper band",
          "unit": "currency",
          "placeholder_zh": "例如 110",
          "placeholder_en": "e.g. 110",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "lower_band",
          "label_zh": "下軌",
          "label_en": "Lower band",
          "unit": "currency",
          "placeholder_zh": "例如 90",
          "placeholder_en": "e.g. 90",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "upper_band - lower_band",
        "latex": "upper\\_band - lower\\_band",
        "logic_desc_zh": "以上軌減去下軌。",
        "logic_desc_en": "Subtract the lower band from the upper band.",
        "edge_cases_zh": "上下軌需使用同一均線與百分比；不同參數不可直接比較。",
        "edge_cases_en": "Both bands must use the same moving average and percentage; different settings are not directly comparable."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "grid",
        "tags": [
          "日線",
          "綜合與其他",
          "Envelopes",
          "均線",
          "通道"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-bollinger-width",
          "technical-keltner"
        ]
      },
      "interpretation": {
        "standard_zh": "寬度擴大代表波動增加；價格觸及或突破上下軌可能代表超買超賣或趨勢。",
        "standard_en": "Expanding width indicates higher volatility; touches or breaks of the bands can indicate overbought, oversold, or trend.",
        "short_term_zh": "價格突破上軌短期可能偏強，但在盤整市易假突破。",
        "short_term_en": "A break above the upper band can be strong short term, but ranges produce false breaks.",
        "long_term_zh": "長期需配合均線方向；固定百分比通道在低波動時可能過寬。",
        "long_term_en": "Long-run use needs the moving-average direction; fixed-percentage bands can be too wide in low volatility."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Envelopes",
          "label_zh": "包絡線",
          "label_en": "Envelopes",
          "definition_zh": "包絡線以移動平均為中心，上下加減固定百分比；此卡計算通道寬度。",
          "definition_en": "Envelopes add and subtract a fixed percentage around a moving average; this card calculates the channel width."
        }
      ]
    },
    {
      "id": "technical-fibonacci-retracement",
      "slug": "fibonacci-retracement",
      "name_zh": "Fibonacci Retracement · 斐波那契回撤",
      "name_en": "Fibonacci Retracement",
      "abbr": "Fibonacci",
      "title_zh": "Fibonacci Retracement · 斐波那契回撤",
      "title_en": "Fibonacci Retracement",
      "subtitle_zh": "日線 · 綜合與其他",
      "subtitle_en": "Daily · composite and miscellaneous",
      "category": "technical",
      "technical_group": "composite",
      "sector_tags": [],
      "indicator_types": [
        "composite"
      ],
      "frequency": "daily",
      "definition_zh": "斐波那契回撤以黃金分割比例計算潛在支撐與阻力；此卡計算指定比例的水平。",
      "definition_en": "Fibonacci retracement uses golden-ratio ratios to calculate potential support and resistance; this card calculates a selected level.",
      "inputs": [
        {
          "key": "swing_high",
          "label_zh": "波段高點",
          "label_en": "Swing high",
          "unit": "currency",
          "placeholder_zh": "例如 120",
          "placeholder_en": "e.g. 120",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "swing_low",
          "label_zh": "波段低點",
          "label_en": "Swing low",
          "unit": "currency",
          "placeholder_zh": "例如 80",
          "placeholder_en": "e.g. 80",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "fibonacci_ratio",
          "label_zh": "回撤比例",
          "label_en": "Retracement ratio",
          "unit": "number",
          "placeholder_zh": "例如 0.618",
          "placeholder_en": "e.g. 0.618",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "swing_high - (swing_high - swing_low) * fibonacci_ratio",
        "latex": "swing\\_high - (swing\\_high - swing\\_low)  \\times  fibonacci\\_ratio",
        "logic_desc_zh": "以波段高點減去高低差乘回撤比例。",
        "logic_desc_en": "Subtract the swing range times the retracement ratio from the swing high.",
        "edge_cases_zh": "波段高低需來自同一段走勢；常用比例為 0.382、0.5、0.618。",
        "edge_cases_en": "The swing high and low must come from the same move; common ratios are 0.382, 0.5, and 0.618."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "grid",
        "tags": [
          "日線",
          "綜合與其他",
          "Fibonacci",
          "回撤",
          "支撐阻力"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-pivot-points",
          "technical-donchian"
        ]
      },
      "interpretation": {
        "standard_zh": "價格在 38.2%、50%、61.8% 水平附近可能出現支撐或阻力；需配合趨勢。",
        "standard_en": "Price may find support or resistance near 38.2%, 50%, and 61.8%; confirm with trend.",
        "short_term_zh": "回撤至關鍵比例短期可能出現反彈；跌破 61.8% 可能代表趨勢轉弱。",
        "short_term_en": "A pullback to a key ratio can produce a short-term bounce; a break below 61.8% may weaken the trend.",
        "long_term_zh": "長期需配合大級別趨勢與成交量；比例本身不保證反轉。",
        "long_term_en": "Long-run use needs major trend and volume; ratios alone do not guarantee reversal."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Fibonacci",
          "label_zh": "斐波那契回撤",
          "label_en": "Fibonacci Retracement",
          "definition_zh": "斐波那契回撤以黃金分割比例計算潛在支撐與阻力；此卡計算指定比例的水平。",
          "definition_en": "Fibonacci retracement uses golden-ratio ratios to calculate potential support and resistance; this card calculates a selected level."
        }
      ],
      "signal_guide": [
        {
          "title_zh": "回撤支撐阻力",
          "title_en": "Retracement support/resistance",
          "points": [
            {
              "point_zh": "38.2%、50%、61.8% 為常見回撤支撐／阻力；跌破 61.8% 常削弱原趨勢。",
              "point_en": "38.2%, 50%, and 61.8% are common retracement support/resistance levels; a break below 61.8% often weakens the trend."
            }
          ]
        },
        {
          "title_zh": "支撐／阻力回測",
          "title_en": "Support/resistance retest",
          "points": [
            {
              "point_zh": "回撤位附近出現反彈可作支撐確認；跌破後反彈不過該位可作壓力確認。",
              "point_en": "A bounce near a retracement level confirms support; a failed rebound after a break confirms resistance."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-fve",
      "slug": "fve",
      "name_zh": "FVE · 有限成交量元素",
      "name_en": "FVE · Finite Volume Element",
      "abbr": "FVE",
      "title_zh": "FVE · 有限成交量元素",
      "title_en": "FVE · Finite Volume Element",
      "subtitle_zh": "日線 · 成交量與資金流",
      "subtitle_en": "Daily · volume and money flow",
      "category": "technical",
      "technical_group": "volume",
      "sector_tags": [],
      "indicator_types": [
        "volume"
      ],
      "frequency": "daily",
      "definition_zh": "FVE 以典型價格變化乘成交量，再以平均成交量與價格波動標準化，衡量買賣壓力。",
      "definition_en": "FVE multiplies typical-price change by volume and normalises by average volume and price volatility to measure pressure.",
      "inputs": [
        {
          "key": "typical_price_current",
          "label_zh": "本期典型價格",
          "label_en": "Current typical price",
          "unit": "currency",
          "placeholder_zh": "例如 102",
          "placeholder_en": "e.g. 102",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "typical_price_previous",
          "label_zh": "前期典型價格",
          "label_en": "Previous typical price",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "volume",
          "label_zh": "成交量",
          "label_en": "Volume",
          "unit": "number",
          "placeholder_zh": "例如 200,000",
          "placeholder_en": "e.g. 200,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "average_volume",
          "label_zh": "平均成交量",
          "label_en": "Average volume",
          "unit": "number",
          "placeholder_zh": "例如 150,000",
          "placeholder_en": "e.g. 150,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "price_volatility",
          "label_zh": "價格波動率",
          "label_en": "Price volatility",
          "unit": "number",
          "placeholder_zh": "例如 2",
          "placeholder_en": "e.g. 2",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "((typical_price_current - typical_price_previous) * volume) / (average_volume * price_volatility)",
        "latex": "((typical\\_price\\_current - typical\\_price\\_previous)  \\times  volume)  \\div  (average\\_volume  \\times  price\\_volatility)",
        "logic_desc_zh": "以本期與前期典型價格差乘成交量，再除以平均成交量與價格波動率。",
        "logic_desc_en": "Multiply the change in typical price by volume, then divide by average volume and price volatility.",
        "edge_cases_zh": "平均成交量與價格波動率不可為零；需使用同一期間。",
        "edge_cases_en": "Average volume and price volatility must not be zero; use the same period."
      },
      "output": {
        "unit": "number",
        "precision": 3
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "日線",
          "成交量與資金流",
          "FVE",
          "量價",
          "波動"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-obv",
          "technical-mfi"
        ]
      },
      "interpretation": {
        "standard_zh": "正值代表買方主導，負值代表賣方主導；絕對值大小與波動環境有關。",
        "standard_en": "Positive values indicate buyer dominance and negative values seller dominance; magnitude depends on volatility.",
        "short_term_zh": "FVE 由負轉正短期可能代表買盤改善；由正轉負相反。",
        "short_term_en": "FVE turning positive can indicate improving buying; turning negative the opposite.",
        "long_term_zh": "長期 FVE 需配合趨勢與波動；單一讀數不足以判斷。",
        "long_term_en": "Long-run FVE needs trend and volatility context; one reading is not enough."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "FVE",
          "label_zh": "有限成交量元素",
          "label_en": "Finite Volume Element",
          "definition_zh": "FVE 以典型價格變化乘成交量，再以平均成交量與價格波動標準化，衡量買賣壓力。",
          "definition_en": "FVE multiplies typical-price change by volume and normalises by average volume and price volatility to measure pressure."
        }
      ],
      "signal_guide": [
        {
          "title_zh": "買賣壓力",
          "title_en": "Buying/selling pressure",
          "points": [
            {
              "point_zh": "FVE 正值代表買方主導，負值代表賣方主導；由負轉正或由正轉負為壓力轉折。",
              "point_en": "Positive FVE indicates buyer dominance and negative seller dominance; a zero cross marks a pressure turn."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-hma",
      "slug": "hma",
      "name_zh": "HMA · 赫爾移動平均",
      "name_en": "HMA · Hull Moving Average",
      "abbr": "HMA",
      "title_zh": "HMA · 赫爾移動平均",
      "title_en": "HMA · Hull Moving Average",
      "subtitle_zh": "日線 · 趨勢與均線",
      "subtitle_en": "Daily · trend and moving averages",
      "category": "technical",
      "technical_group": "trend",
      "sector_tags": [],
      "indicator_types": [
        "trend"
      ],
      "frequency": "daily",
      "definition_zh": "HMA 以半週期與全週期 WMA 的差值減少均線延遲，再對該差值做 sqrt(n) 週期 WMA；此卡計算平滑前基礎線。",
      "definition_en": "HMA reduces lag by subtracting a full-period WMA from twice a half-period WMA, then smoothing the result with a sqrt(n) WMA; this card calculates the pre-smoothing line.",
      "inputs": [
        {
          "key": "wma_half",
          "label_zh": "半週期 WMA",
          "label_en": "Half-period WMA",
          "unit": "currency",
          "placeholder_zh": "例如 101",
          "placeholder_en": "e.g. 101",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "wma_full",
          "label_zh": "全週期 WMA",
          "label_en": "Full-period WMA",
          "unit": "currency",
          "placeholder_zh": "例如 103",
          "placeholder_en": "e.g. 103",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "2 * wma_half - wma_full",
        "latex": "2  \\times  wma\\_half - wma\\_full",
        "logic_desc_zh": "以 2 倍半週期 WMA 減去全週期 WMA。",
        "logic_desc_en": "Subtract the full-period WMA from twice the half-period WMA.",
        "edge_cases_zh": "兩個 WMA 需使用同一價格序列與一致期間；最終 HMA 還需再做 sqrt(n) WMA。",
        "edge_cases_en": "Both WMAs must use the same series and consistent periods; the final HMA still needs the sqrt(n) WMA."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "日線",
          "趨勢與均線",
          "HMA",
          "赫爾",
          "均線"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-wma",
          "technical-sma"
        ]
      },
      "interpretation": {
        "standard_zh": "價格在 HMA 上方且 HMA 上升偏多；下方偏空。HMA 比 SMA 更敏感。",
        "standard_en": "Price above a rising HMA is bullish; below it is bearish. HMA is more responsive than SMA.",
        "short_term_zh": "HMA 轉向可能較早反映短期趨勢；噪音較多時需確認。",
        "short_term_en": "HMA turns can reflect short-term trend changes earlier; confirm in noisy conditions.",
        "long_term_zh": "長期 HMA 上升代表中期趨勢向上；反覆纏繞代表區間。",
        "long_term_en": "A rising HMA over time indicates an upward medium-term trend; repeated crossings indicate a range."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "HMA",
          "label_zh": "赫爾移動平均",
          "label_en": "Hull Moving Average",
          "definition_zh": "HMA 以半週期與全週期 WMA 的差值減少均線延遲，再對該差值做 sqrt(n) 週期 WMA；此卡計算平滑前基礎線。",
          "definition_en": "HMA reduces lag by subtracting a full-period WMA from twice a half-period WMA, then smoothing the result with a sqrt(n) WMA; this card calculates the pre-smoothing line."
        }
      ]
    },
    {
      "id": "technical-hvr",
      "slug": "hvr",
      "name_zh": "HVR · 歷史波動率比率",
      "name_en": "HVR · Historical Volatility Ratio",
      "abbr": "HVR",
      "title_zh": "HVR · 歷史波動率比率",
      "title_en": "HVR · Historical Volatility Ratio",
      "subtitle_zh": "日線 · 波動率與通道",
      "subtitle_en": "Daily · volatility and channels",
      "category": "technical",
      "technical_group": "volatility",
      "sector_tags": [],
      "indicator_types": [
        "volatility"
      ],
      "frequency": "daily",
      "definition_zh": "HVR 以短期歷史波動率除以長期歷史波動率，衡量目前波動相對歷史水平的位置。",
      "definition_en": "HVR divides short-term historical volatility by long-term historical volatility to show current volatility relative to history.",
      "inputs": [
        {
          "key": "short_term_volatility",
          "label_zh": "短期波動率",
          "label_en": "Short-term volatility",
          "unit": "percent",
          "placeholder_zh": "例如 20",
          "placeholder_en": "e.g. 20",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "long_term_volatility",
          "label_zh": "長期波動率",
          "label_en": "Long-term volatility",
          "unit": "percent",
          "placeholder_zh": "例如 15",
          "placeholder_en": "e.g. 15",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "short_term_volatility / long_term_volatility",
        "latex": "short\\_term\\_volatility  \\div  long\\_term\\_volatility",
        "logic_desc_zh": "以短期波動率除以長期波動率。",
        "logic_desc_en": "Divide short-term volatility by long-term volatility.",
        "edge_cases_zh": "長期波動率不可為零；兩者需使用同一收益率口徑。",
        "edge_cases_en": "Long-term volatility must not be zero; both must use the same return basis."
      },
      "output": {
        "unit": "number",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "日線",
          "波動率與通道",
          "HVR",
          "波動率比率"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-volatility",
          "technical-natr"
        ]
      },
      "interpretation": {
        "standard_zh": "大於 1 代表短期波動高於長期；小於 1 代表低於長期。",
        "standard_en": "Above 1 means short-term volatility exceeds long-term; below 1 means it is lower.",
        "short_term_zh": "HVR 上升短期代表波動升溫；下降代表降溫。",
        "short_term_en": "A rising HVR means short-term volatility is heating up; a decline means cooling.",
        "long_term_zh": "長期高 HVR 可能代表不穩定；低 HVR 代表平靜，但也可能醞釀變化。",
        "long_term_en": "Persistently high HVR suggests instability; low HVR suggests calm but can precede change."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "HVR",
          "label_zh": "歷史波動率比率",
          "label_en": "Historical Volatility Ratio",
          "definition_zh": "HVR 以短期歷史波動率除以長期歷史波動率，衡量目前波動相對歷史水平的位置。",
          "definition_en": "HVR divides short-term historical volatility by long-term historical volatility to show current volatility relative to history."
        }
      ]
    },
    {
      "id": "technical-ichimoku",
      "slug": "ichimoku",
      "name_zh": "Ichimoku · 一目均衡表",
      "name_en": "Ichimoku · Ichimoku Kinko Hyo",
      "abbr": "Ichimoku",
      "title_zh": "Ichimoku · 一目均衡表",
      "title_en": "Ichimoku · Ichimoku Kinko Hyo",
      "subtitle_zh": "日線 · 趨勢與均線",
      "subtitle_en": "Daily · trend and moving averages",
      "category": "technical",
      "technical_group": "trend",
      "sector_tags": [],
      "indicator_types": [
        "trend"
      ],
      "frequency": "daily",
      "definition_zh": "一目均衡表由轉換線、基準線、先行帶 A、先行帶 B 與遲行線五條線構成；此卡計算轉換線與基準線的差距。",
      "definition_en": "Ichimoku consists of the Tenkan-sen, Kijun-sen, Senkou Span A, Senkou Span B, and Chikou Span; this card calculates the Tenkan minus Kijun spread.",
      "inputs": [
        {
          "key": "tenkan_sen",
          "label_zh": "轉換線",
          "label_en": "Tenkan-sen",
          "unit": "currency",
          "placeholder_zh": "例如 105",
          "placeholder_en": "e.g. 105",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "kijun_sen",
          "label_zh": "基準線",
          "label_en": "Kijun-sen",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "tenkan_sen - kijun_sen",
        "latex": "tenkan\\_sen - kijun\\_sen",
        "logic_desc_zh": "以轉換線減去基準線；正值代表短期線在基準線上方。",
        "logic_desc_en": "Subtract Kijun-sen from Tenkan-sen; a positive spread means the shorter line is above the base line.",
        "edge_cases_zh": "五條線需使用同一價格序列與期間；先行帶需平移到未來。",
        "edge_cases_en": "All five lines must use the same price series and periods; the cloud is shifted forward."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "日線",
          "趨勢與均線",
          "Ichimoku",
          "一目",
          "支撐阻力"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-sar",
          "technical-donchian"
        ]
      },
      "interpretation": {
        "standard_zh": "轉換線高於基準線為偏多；低於基準線為偏空。價格與雲帶的相對位置亦用於判斷支撐阻力。",
        "standard_en": "Tenkan above Kijun is bullish; below it is bearish. Price relative to the cloud also indicates support and resistance.",
        "short_term_zh": "TK 差由負轉正或由正轉負，短期可能代表買賣訊號；需配合價格與雲帶。",
        "short_term_en": "A TK spread crossing above or below zero can be a short-term signal; confirm with price and the cloud.",
        "long_term_zh": "長期趨勢方向需看價格在雲帶上方或下方，以及先行帶的形態。",
        "long_term_en": "Long-run direction depends on whether price is above or below the cloud and on the shape of the forward spans."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Ichimoku",
          "label_zh": "一目均衡表",
          "label_en": "Ichimoku Kinko Hyo",
          "definition_zh": "一目均衡表由轉換線、基準線、先行帶 A、先行帶 B 與遲行線五條線構成；此卡計算轉換線與基準線的差距。",
          "definition_en": "Ichimoku consists of the Tenkan-sen, Kijun-sen, Senkou Span A, Senkou Span B, and Chikou Span; this card calculates the Tenkan minus Kijun spread."
        }
      ],
      "signal_guide": [
        {
          "title_zh": "趨勢確認",
          "title_en": "Trend confirmation",
          "points": [
            {
              "point_zh": "價格突破雲層、轉換線／基準線交叉、遲行線穿越價格，均為趨勢確認訊號。",
              "point_en": "A break through the cloud, a Tenkan/Kijun cross, and a Chikou cross of price are trend-confirmation signals."
            },
            {
              "point_zh": "價格在雲帶上方偏多，下方偏空；雲帶厚度可作支撐阻力。",
              "point_en": "Price above the cloud is bullish and below it bearish; cloud thickness offers support and resistance."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-kdj",
      "slug": "kdj",
      "name_zh": "KDJ · 隨機指標",
      "name_en": "KDJ",
      "abbr": "KDJ",
      "title_zh": "KDJ · 隨機指標",
      "title_en": "KDJ",
      "subtitle_zh": "日線 · 動量與震盪",
      "subtitle_en": "Daily · momentum and oscillators",
      "category": "technical",
      "technical_group": "momentum",
      "sector_tags": [],
      "indicator_types": [
        "momentum"
      ],
      "frequency": "daily",
      "definition_zh": "KDJ 是隨機指標變體，K 與 D 為平滑後的隨機值，J 等於 3K − 2D，對轉折更敏感。",
      "definition_en": "KDJ is a stochastic variant: K and D are smoothed stochastic values and J equals 3K - 2D, making it more sensitive to turns.",
      "inputs": [
        {
          "key": "k_value",
          "label_zh": "K 值",
          "label_en": "K value",
          "unit": "number",
          "placeholder_zh": "例如 80",
          "placeholder_en": "e.g. 80",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "d_value",
          "label_zh": "D 值",
          "label_en": "D value",
          "unit": "number",
          "placeholder_zh": "例如 70",
          "placeholder_en": "e.g. 70",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "3 * k_value - 2 * d_value",
        "latex": "3  \\times  k\\_value - 2  \\times  d\\_value",
        "logic_desc_zh": "以 J = 3K − 2D 計算 J 線。",
        "logic_desc_en": "Calculate the J line as 3K - 2D.",
        "edge_cases_zh": "K、D 通常介於 0 到 100；J 可超出此範圍。",
        "edge_cases_en": "K and D are normally between 0 and 100; J can move outside that range."
      },
      "output": {
        "unit": "number",
        "precision": 1,
        "suffix_zh": "點",
        "suffix_en": "pts"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "flow",
        "tags": [
          "日線",
          "動量與震盪",
          "KDJ",
          "K",
          "D",
          "J"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-stochastic-k",
          "technical-rsi"
        ]
      },
      "interpretation": {
        "standard_zh": "K／D 高於 80 視為超買、低於 20 視為超賣；J 更敏感。",
        "standard_en": "K or D above 80 is overbought and below 20 oversold; J is more sensitive.",
        "short_term_zh": "K／D 在高位轉向下時，短期可能出現回落；低位轉向上則可能反彈。",
        "short_term_en": "K or D turning down from high levels can precede short-term pullbacks; turning up from low levels can precede rebounds.",
        "long_term_zh": "長期需配合趨勢與成交量；頻繁交叉在盤整市容易產生假訊號。",
        "long_term_en": "Long-run use should combine trend and volume; frequent crosses in a range produce false signals."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "KDJ",
          "label_zh": "隨機指標",
          "label_en": "KDJ",
          "definition_zh": "KDJ 是隨機指標變體，K 與 D 為平滑後的隨機值，J 等於 3K − 2D，對轉折更敏感。",
          "definition_en": "KDJ is a stochastic variant: K and D are smoothed stochastic values and J equals 3K - 2D, making it more sensitive to turns."
        }
      ],
      "signal_guide": [
        {
          "title_zh": "超買／超賣",
          "title_en": "Overbought / oversold",
          "points": [
            {
              "point_zh": "K、D > 80 為超買，< 20 為超賣；J > 100 或 < 0 為極端區。",
              "point_en": "K or D above 80 is overbought and below 20 oversold; J above 100 or below 0 is an extreme."
            }
          ]
        },
        {
          "title_zh": "交叉",
          "title_en": "Crossover",
          "points": [
            {
              "point_zh": "K 上穿 D 為金叉，下穿為死叉；J 線更敏感，但假訊號也更多。",
              "point_en": "K crossing above D is a golden cross and below D a death cross; J is more sensitive but produces more false signals."
            }
          ]
        },
        {
          "title_zh": "背離",
          "title_en": "Divergence",
          "points": [
            {
              "point_zh": "價格創新高／低而 KDJ 未確認，代表動能背離。",
              "point_en": "A new price high or low not confirmed by KDJ is a momentum divergence."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-keltner",
      "slug": "keltner",
      "name_zh": "Keltner · 肯特納通道",
      "name_en": "Keltner Channels",
      "abbr": "Keltner",
      "title_zh": "Keltner · 肯特納通道",
      "title_en": "Keltner Channels",
      "subtitle_zh": "日線 · 波動率與通道",
      "subtitle_en": "Daily · volatility and channels",
      "category": "technical",
      "technical_group": "volatility",
      "sector_tags": [],
      "indicator_types": [
        "volatility"
      ],
      "frequency": "daily",
      "definition_zh": "肯特納通道以 EMA 為中軌，加減 ATR 倍數形成上下軌；此卡計算通道寬度。",
      "definition_en": "Keltner Channels use an EMA as the midline with ATR-based upper and lower bands; this card calculates channel width.",
      "inputs": [
        {
          "key": "multiplier",
          "label_zh": "ATR 倍數",
          "label_en": "ATR multiplier",
          "unit": "number",
          "placeholder_zh": "例如 2",
          "placeholder_en": "e.g. 2",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "atr",
          "label_zh": "ATR",
          "label_en": "ATR",
          "unit": "currency",
          "placeholder_zh": "例如 2",
          "placeholder_en": "e.g. 2",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "2 * multiplier * atr",
        "latex": "2  \\times  multiplier  \\times  atr",
        "logic_desc_zh": "以 2 倍 ATR 倍數乘 ATR，得到上下軌距離。",
        "logic_desc_en": "Multiply 2 by the ATR multiplier and ATR to get the distance between the bands.",
        "edge_cases_zh": "ATR 需與通道期間一致；倍數通常大於零。",
        "edge_cases_en": "ATR should match the channel period; the multiplier is normally positive."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "日線",
          "波動率與通道",
          "Keltner",
          "ATR",
          "通道"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-bollinger-width",
          "technical-atr"
        ]
      },
      "interpretation": {
        "standard_zh": "寬度擴張代表波動增加；價格突破上軌或下軌可作趨勢參考。",
        "standard_en": "Expanding width indicates higher volatility; a break above the upper or below the lower band can indicate trend.",
        "short_term_zh": "寬度擴張且價格沿上軌上行，短期趨勢較強；收窄代表波動回落。",
        "short_term_en": "Expanding width with price riding the upper band is a stronger short-term trend; contraction means lower volatility.",
        "long_term_zh": "長期通道寬度與波動率相關；與布林帶相比，Keltner 較不受極端價格影響。",
        "long_term_en": "Long-run width tracks volatility; unlike Bollinger, Keltner is less driven by extreme prices."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Keltner Channels",
          "label_zh": "肯特納通道",
          "label_en": "Keltner Channels",
          "definition_zh": "肯特納通道以 EMA 為中軌，加減 ATR 倍數形成上下軌；此卡計算通道寬度。",
          "definition_en": "Keltner Channels use an EMA as the midline with ATR-based upper and lower bands; this card calculates channel width."
        }
      ],
      "signal_guide": [
        {
          "title_zh": "通道突破",
          "title_en": "Channel breakout",
          "points": [
            {
              "point_zh": "價格突破上軌／下軌為趨勢突破訊號；回踩中軌為趨勢延續觀察點。",
              "point_en": "A break above or below the channel is a trend breakout; a pullback to the midline is a trend-continuation observation."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-kst",
      "slug": "kst",
      "name_zh": "KST · 確立指標",
      "name_en": "KST · Know Sure Thing",
      "abbr": "KST",
      "title_zh": "KST · 確立指標",
      "title_en": "KST · Know Sure Thing",
      "subtitle_zh": "日線 · 趨勢與均線",
      "subtitle_en": "Daily · trend and moving averages",
      "category": "technical",
      "technical_group": "trend",
      "sector_tags": [],
      "indicator_types": [
        "trend"
      ],
      "frequency": "daily",
      "definition_zh": "KST 以四個不同期間的 ROC 按 1、2、3、4 加權，確認趨勢周期與動能。",
      "definition_en": "KST weights four ROC periods by 1, 2, 3, and 4 to confirm trend cycles and momentum.",
      "inputs": [
        {
          "key": "roc_1",
          "label_zh": "ROC 1",
          "label_en": "ROC 1",
          "unit": "percent",
          "placeholder_zh": "例如 5",
          "placeholder_en": "e.g. 5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "roc_2",
          "label_zh": "ROC 2",
          "label_en": "ROC 2",
          "unit": "percent",
          "placeholder_zh": "例如 4",
          "placeholder_en": "e.g. 4",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "roc_3",
          "label_zh": "ROC 3",
          "label_en": "ROC 3",
          "unit": "percent",
          "placeholder_zh": "例如 3",
          "placeholder_en": "e.g. 3",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "roc_4",
          "label_zh": "ROC 4",
          "label_en": "ROC 4",
          "unit": "percent",
          "placeholder_zh": "例如 2",
          "placeholder_en": "e.g. 2",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "roc_1 + 2 * roc_2 + 3 * roc_3 + 4 * roc_4",
        "latex": "roc\\_1 + 2  \\times  roc\\_2 + 3  \\times  roc\\_3 + 4  \\times  roc\\_4",
        "logic_desc_zh": "將四個 ROC 按固定權重加總。",
        "logic_desc_en": "Sum the four ROCs using fixed weights.",
        "edge_cases_zh": "四個 ROC 需使用同一價格序列與一致期間；權重為標準 1/2/3/4。",
        "edge_cases_en": "The four ROCs need the same series and consistent periods; weights are the standard 1/2/3/4."
      },
      "output": {
        "unit": "number",
        "precision": 2,
        "suffix_zh": "點",
        "suffix_en": "pts"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "日線",
          "趨勢與均線",
          "KST",
          "ROC",
          "趨勢確認"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-roc",
          "technical-macd"
        ]
      },
      "interpretation": {
        "standard_zh": "KST 高於零且上升代表趨勢偏多；低於零且下降偏空。與自身訊號線比較可作確認。",
        "standard_en": "KST above zero and rising is bullish; below zero and falling is bearish. Comparing with its signal line adds confirmation.",
        "short_term_zh": "KST 快速上升短期可能支持趨勢；高位鈍化代表動能減弱。",
        "short_term_en": "A rapidly rising KST can support the trend short term; flattening at highs means fading momentum.",
        "long_term_zh": "長期 KST 上升代表多周期動能一致；反覆穿越零軸代表周期不穩。",
        "long_term_en": "A rising KST over time shows multi-period momentum alignment; repeated zero crosses indicate unstable cycles."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "KST",
          "label_zh": "確立指標",
          "label_en": "Know Sure Thing",
          "definition_zh": "KST 以四個不同期間的 ROC 按 1、2、3、4 加權，確認趨勢周期與動能。",
          "definition_en": "KST weights four ROC periods by 1, 2, 3, and 4 to confirm trend cycles and momentum."
        }
      ],
      "signal_guide": [
        {
          "title_zh": "趨勢確認",
          "title_en": "Trend confirmation",
          "points": [
            {
              "point_zh": "KST 上穿零軸偏多、下穿偏空；與自身訊號線交叉可作確認。",
              "point_en": "KST crossing above zero is bullish and below zero bearish; crosses of its signal line add confirmation."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-ma-deviation",
      "slug": "ma-deviation",
      "name_zh": "均線乖離率 · MA deviation",
      "name_en": "MA deviation · Deviation from moving average",
      "abbr": "MA deviation",
      "title_zh": "均線乖離率 · MA deviation",
      "title_en": "MA deviation · Deviation from moving average",
      "subtitle_zh": "日線 · 價格偏離均線的程度",
      "subtitle_en": "Daily · distance from the moving average",
      "category": "technical",
      "sector_tags": [],
      "indicator_types": [
        "trend"
      ],
      "frequency": "daily",
      "definition_zh": "價格相對移動平均的百分比差距，正值表示價格高於均線，負值表示低於均線；又稱 BIAS。",
      "definition_en": "The percentage gap between price and its moving average; positive means above the average and negative means below; also known as BIAS.",
      "inputs": [
        {
          "key": "price",
          "label_zh": "價格",
          "label_en": "Price",
          "unit": "currency",
          "placeholder_zh": "例如 105",
          "placeholder_en": "e.g. 105",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "moving_average",
          "label_zh": "移動平均",
          "label_en": "Moving average",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(price - moving_average) / moving_average * 100",
        "latex": "(price - moving\\_average)  \\div  moving\\_average  \\times  100",
        "logic_desc_zh": "以價格減去移動平均，除以移動平均，再乘以 100。",
        "logic_desc_en": "Subtract the moving average from the price, divide by the moving average, and multiply by 100.",
        "edge_cases_zh": "移動平均不可為零；乖離過大可能代表趨勢強勁，也可能代表短線過度延伸。",
        "edge_cases_en": "The moving average must not be zero; a large deviation can indicate a strong trend or a short-term extension."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "日線",
          "乖離率",
          "均值回歸",
          "BIAS"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-sma",
          "technical-bollinger-width"
        ]
      },
      "version": "1.0",
      "status": "active",
      "interpretation": {
        "standard_zh": "以偏離均線的幅度判讀：一般以 ±5% 內為常見，±10% 以上可能過度延伸；不同資產與波動率差異大。",
        "standard_en": "Read the distance from the average: within ±5% is common, while beyond ±10% may be overextended; differences across assets and volatility are large.",
        "short_term_zh": "正乖離過大短期容易回調；負乖離過大可能技術反彈，但趨勢仍可延續。",
        "short_term_en": "A large positive deviation can quickly invite a pullback; a large negative one may produce a technical rebound, but the trend can persist.",
        "long_term_zh": "長期高乖離可能反映趨勢強勁；均值回歸不是必然。",
        "long_term_en": "Long-run high deviation can reflect a strong trend; mean reversion is not guaranteed."
      },
      "key_terms": [
        {
          "term": "MA",
          "label_zh": "移動平均",
          "label_en": "Moving average",
          "definition_zh": "價格在一段期間的平均值。",
          "definition_en": "Average price over a period."
        }
      ],
      "technical_group": "momentum",
      "signal_guide": [
        {
          "title_zh": "超買／超賣（BIAS）",
          "title_en": "Overbought / oversold (BIAS)",
          "points": [
            {
              "point_zh": "價格偏離均線過大即為超買／超賣；短線常見 +8%～+10% 超買、-8%～-10% 超賣，需依波動與週期調整。",
              "point_en": "A large deviation from the moving average can be overbought or oversold; +8% to +10% and -8% to -10% are common short-term references, adjusted for volatility and period."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-macd",
      "slug": "macd",
      "name_zh": "MACD · 指數平滑異同移動平均",
      "name_en": "MACD · Moving average convergence divergence",
      "abbr": "MACD",
      "title_zh": "MACD · 指數平滑異同移動平均",
      "title_en": "MACD · Moving average convergence divergence",
      "subtitle_zh": "日線 · 快慢均線的差值",
      "subtitle_en": "Daily · difference between fast and slow averages",
      "category": "technical",
      "sector_tags": [],
      "indicator_types": [
        "trend"
      ],
      "frequency": "daily",
      "definition_zh": "MACD 線是快線 EMA 減去慢線 EMA，用來觀察短期趨勢相對長期趨勢的變化。",
      "definition_en": "The MACD line is the fast EMA minus the slow EMA, tracking how the short-term trend changes relative to the long-term trend.",
      "inputs": [
        {
          "key": "fast_ema",
          "label_zh": "快線 EMA",
          "label_en": "Fast EMA",
          "unit": "currency",
          "placeholder_zh": "例如 102",
          "placeholder_en": "e.g. 102",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "slow_ema",
          "label_zh": "慢線 EMA",
          "label_en": "Slow EMA",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "fast_ema - slow_ema",
        "latex": "fast\\_ema - slow\\_ema",
        "logic_desc_zh": "以快線 EMA 減去慢線 EMA，得到 MACD 線。",
        "logic_desc_en": "Subtract the slow EMA from the fast EMA to obtain the MACD line.",
        "edge_cases_zh": "快線與慢線需使用相同價格與復權方式；期間通常以 12 與 26 日為例，亦可自行調整。",
        "edge_cases_en": "Use the same price and adjustment basis for both EMAs; 12 and 26 periods are common defaults, but the periods can be changed."
      },
      "output": {
        "unit": "currency",
        "precision": 4,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "日線",
          "MACD",
          "趨勢"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-ema",
          "technical-macd-histogram"
        ]
      },
      "version": "1.0",
      "status": "active",
      "interpretation": {
        "standard_zh": "MACD 線高於 0 表示快線高於慢線，偏多；低於 0 偏空。差值越遠動能越強，但需看訊號線。",
        "standard_en": "A MACD line above 0 means the fast EMA is above the slow EMA and is read as bullish; below 0 it is bearish. A larger gap signals stronger momentum, but the signal line matters.",
        "short_term_zh": "翻正或翻負短期可能預示動能轉折；震盪市假訊號常見。",
        "short_term_en": "A turn positive or negative can quickly signal a momentum shift; false signals are common in range-bound markets.",
        "long_term_zh": "長期 MACD 與價格背離可能提示趨勢減弱，需搭配趨勢工具。",
        "long_term_en": "A long-run divergence between MACD and price can hint at weakening trend; pair it with trend tools."
      },
      "key_terms": [
        {
          "term": "MACD",
          "label_zh": "指數平滑異同移動平均",
          "label_en": "Moving average convergence divergence",
          "definition_zh": "快慢 EMA 的差值。",
          "definition_en": "The difference between a fast and slow EMA."
        },
        {
          "term": "EMA",
          "label_zh": "指數移動平均",
          "label_en": "Exponential moving average",
          "definition_zh": "近期價格權重較高的移動平均。",
          "definition_en": "A moving average that weights recent prices more heavily."
        }
      ],
      "technical_group": "momentum",
      "signal_guide": [
        {
          "title_zh": "交叉與零軸",
          "title_en": "Crossover and zero",
          "points": [
            {
              "point_zh": "DIF 上穿 DEA 為金叉、下穿為死叉；DIF／DEA 在零軸上方偏多、下方偏空。",
              "point_en": "DIF crossing above DEA is a golden cross and below DEA a death cross; DIF/DEA above zero is more bullish and below zero more bearish."
            },
            {
              "point_zh": "MACD 柱狀圖由綠翻紅或由紅翻綠，代表短線動能轉折。",
              "point_en": "The histogram flipping from green to red or red to green signals a short-term momentum turn."
            }
          ]
        },
        {
          "title_zh": "背離",
          "title_en": "Divergence",
          "points": [
            {
              "point_zh": "價格創新高但 MACD 未創新高為頂背離；價格創新低但 MACD 未創新低為底背離。",
              "point_en": "A new price high without a new MACD high is bearish divergence; a new price low without a new MACD low is bullish divergence."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-macd-histogram",
      "slug": "macd-histogram",
      "name_zh": "MACD 柱狀圖 · MACD histogram",
      "name_en": "MACD histogram",
      "abbr": "MACD hist.",
      "title_zh": "MACD 柱狀圖 · MACD histogram",
      "title_en": "MACD histogram",
      "subtitle_zh": "日線 · 快線與訊號線的距離",
      "subtitle_en": "Daily · distance between MACD and its signal line",
      "category": "technical",
      "sector_tags": [],
      "indicator_types": [
        "momentum"
      ],
      "frequency": "daily",
      "definition_zh": "MACD 柱狀圖是 MACD 線減去訊號線，正值代表短期動能較強，負值代表動能轉弱。",
      "definition_en": "The MACD histogram is the MACD line minus its signal line; positive values show stronger short-term momentum and negative values show weakening momentum.",
      "inputs": [
        {
          "key": "macd_line",
          "label_zh": "MACD 線",
          "label_en": "MACD line",
          "unit": "currency",
          "placeholder_zh": "例如 2",
          "placeholder_en": "e.g. 2",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "signal_line",
          "label_zh": "訊號線",
          "label_en": "Signal line",
          "unit": "currency",
          "placeholder_zh": "例如 1.5",
          "placeholder_en": "e.g. 1.5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "macd_line - signal_line",
        "latex": "macd\\_line - signal\\_line",
        "logic_desc_zh": "以 MACD 線減去訊號線，得到柱狀圖數值。",
        "logic_desc_en": "Subtract the signal line from the MACD line to obtain the histogram.",
        "edge_cases_zh": "MACD 線與訊號線需使用同一價格與期間設定；柱狀圖的正負變化通常比單一水平更受關注。",
        "edge_cases_en": "Use the same price and period settings for the MACD and signal lines; the change in sign is often more informative than an absolute level."
      },
      "output": {
        "unit": "currency",
        "precision": 4,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "日線",
          "MACD",
          "動量"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-macd",
          "technical-rsi"
        ]
      },
      "version": "1.0",
      "status": "active",
      "interpretation": {
        "standard_zh": "柱狀圖高於 0 表示 MACD 高於訊號線，短期動能偏強；低於 0 偏弱。",
        "standard_en": "A histogram above 0 means the MACD line is above its signal line, showing stronger short-term momentum; below 0 it is weaker.",
        "short_term_zh": "柱狀圖由負轉正短期常視為動能改善；由正轉負則相反。",
        "short_term_en": "A histogram turning from negative to positive is often read as improving momentum; the reverse applies on a positive-to-negative turn.",
        "long_term_zh": "長期柱狀圖背離可提示動能變化，但不宜單獨作長期判斷。",
        "long_term_en": "Long-run histogram divergence can hint at momentum change, but it should not stand alone."
      },
      "key_terms": [
        {
          "term": "MACD",
          "label_zh": "指數平滑異同移動平均",
          "label_en": "Moving average convergence divergence",
          "definition_zh": "快慢 EMA 的差值。",
          "definition_en": "The difference between a fast and slow EMA."
        }
      ],
      "technical_group": "momentum",
      "signal_guide": [
        {
          "title_zh": "動能轉折",
          "title_en": "Momentum turn",
          "points": [
            {
              "point_zh": "柱狀圖由負轉正代表短線動能轉強；由正轉負代表轉弱。",
              "point_en": "The histogram turning positive signals strengthening short-term momentum; turning negative signals weakening."
            },
            {
              "point_zh": "柱狀圖與價格背離時，提示動能可能衰竭。",
              "point_en": "Divergence between histogram and price can signal fading momentum."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-market-facilitation-index",
      "slug": "market-facilitation-index",
      "name_zh": "Market Facilitation Index · 市場促進指數",
      "name_en": "Market Facilitation Index",
      "abbr": "MFI",
      "title_zh": "Market Facilitation Index · 市場促進指數",
      "title_en": "Market Facilitation Index",
      "subtitle_zh": "日線 · 綜合與其他",
      "subtitle_en": "Daily · composite and miscellaneous",
      "category": "technical",
      "technical_group": "composite",
      "sector_tags": [],
      "indicator_types": [
        "composite"
      ],
      "frequency": "daily",
      "definition_zh": "市場促進指數以高低價差除以成交量，衡量市場對成交量的反應效率。",
      "definition_en": "The Market Facilitation Index divides the high-low range by volume to measure how efficiently the market absorbs volume.",
      "inputs": [
        {
          "key": "high",
          "label_zh": "最高價",
          "label_en": "High",
          "unit": "currency",
          "placeholder_zh": "例如 110",
          "placeholder_en": "e.g. 110",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "low",
          "label_zh": "最低價",
          "label_en": "Low",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "volume",
          "label_zh": "成交量",
          "label_en": "Volume",
          "unit": "number",
          "placeholder_zh": "例如 200,000",
          "placeholder_en": "e.g. 200,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(high - low) / volume",
        "latex": "(high - low)  \\div  volume",
        "logic_desc_zh": "以最高價減最低價，再除以成交量。",
        "logic_desc_en": "Subtract low from high and divide by volume.",
        "edge_cases_zh": "成交量不可為零；絕對值不宜單獨解讀，應看變化。",
        "edge_cases_en": "Volume must not be zero; the absolute value should not be read alone, focus on changes."
      },
      "output": {
        "unit": "number",
        "precision": 6
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "grid",
        "tags": [
          "日線",
          "綜合與其他",
          "MFI",
          "成交量",
          "價格區間"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-volume-ratio",
          "technical-fve"
        ]
      },
      "interpretation": {
        "standard_zh": "指標上升且成交量放大代表市場效率提高；下降代表效率降低。",
        "standard_en": "Rising index with higher volume suggests rising efficiency; falling suggests lower efficiency.",
        "short_term_zh": "MFI 快速上升短期可能伴隨波動擴張；下降代表市場接受度降低。",
        "short_term_en": "A rapid MFI rise can accompany volatility expansion; a decline means lower market acceptance.",
        "long_term_zh": "長期需與成交量及價格方向配合；不同價格水平不可直接比較。",
        "long_term_en": "Long-run use should combine volume and price direction; different price levels are not directly comparable."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Market Facilitation Index",
          "label_zh": "市場促進指數",
          "label_en": "Market Facilitation Index",
          "definition_zh": "市場促進指數以高低價差除以成交量，衡量市場對成交量的反應效率。",
          "definition_en": "The Market Facilitation Index divides the high-low range by volume to measure how efficiently the market absorbs volume."
        }
      ]
    },
    {
      "id": "technical-mass-index",
      "slug": "mass-index",
      "name_zh": "Mass Index · 質量指數",
      "name_en": "Mass Index",
      "abbr": "Mass Index",
      "title_zh": "Mass Index · 質量指數",
      "title_en": "Mass Index",
      "subtitle_zh": "日線 · 波動率與通道",
      "subtitle_en": "Daily · volatility and channels",
      "category": "technical",
      "technical_group": "volatility",
      "sector_tags": [],
      "indicator_types": [
        "volatility"
      ],
      "frequency": "daily",
      "definition_zh": "Mass Index 以高低區間的 EMA 與其再平滑的比率累加，觀察區間擴張後的反轉警訊。",
      "definition_en": "Mass Index sums the ratio of an EMA of the high-low range to a further EMA, watching for reversal warnings after range expansion.",
      "inputs": [
        {
          "key": "average_range_ratio",
          "label_zh": "EMA 區間比率的平均值",
          "label_en": "Average EMA range ratio",
          "unit": "number",
          "placeholder_zh": "例如 1.1",
          "placeholder_en": "e.g. 1.1",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "period",
          "label_zh": "累積期間",
          "label_en": "Summation period",
          "unit": "number",
          "placeholder_zh": "例如 25",
          "placeholder_en": "e.g. 25",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "average_range_ratio * period",
        "latex": "average\\_range\\_ratio  \\times  period",
        "logic_desc_zh": "以平均區間比率乘以累積期間。",
        "logic_desc_en": "Multiply the average range ratio by the summation period.",
        "edge_cases_zh": "此卡以平均比率近似加總；實際計算需逐期比率；期間通常為 25。",
        "edge_cases_en": "This card uses the average ratio to approximate the sum; the actual calculation sums period-by-period ratios; the default period is 25."
      },
      "output": {
        "unit": "number",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "日線",
          "波動率與通道",
          "Mass Index",
          "反轉",
          "區間"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-atr",
          "technical-bollinger-width"
        ]
      },
      "interpretation": {
        "standard_zh": "高於 27 出現隆起，之後回落至 26.5 以下常被視為反轉警訊。",
        "standard_en": "A bulge above 27 followed by a drop below 26.5 is often read as a reversal warning.",
        "short_term_zh": "隆起後快速回落短期可能伴隨反轉；需配合價格確認。",
        "short_term_en": "A fast drop after a bulge can accompany a short-term reversal; confirm with price.",
        "long_term_zh": "長期需配合其他波動指標；單一讀數不足以判斷反轉。",
        "long_term_en": "Long-run use needs other volatility indicators; one reading is not enough to call a reversal."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Mass Index",
          "label_zh": "質量指數",
          "label_en": "Mass Index",
          "definition_zh": "Mass Index 以高低區間的 EMA 與其再平滑的比率累加，觀察區間擴張後的反轉警訊。",
          "definition_en": "Mass Index sums the ratio of an EMA of the high-low range to a further EMA, watching for reversal warnings after range expansion."
        }
      ],
      "signal_guide": [
        {
          "title_zh": "反轉警訊",
          "title_en": "Reversal warning",
          "points": [
            {
              "point_zh": "Mass Index > 27 後回落常作為趨勢反轉警訊；需配合價格確認。",
              "point_en": "Mass Index above 27 followed by a drop is often a reversal warning; confirm with price."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-mfi",
      "slug": "mfi",
      "name_zh": "MFI · 資金流量指數",
      "name_en": "MFI · Money Flow Index",
      "abbr": "MFI",
      "title_zh": "MFI · 資金流量指數",
      "title_en": "MFI · Money Flow Index",
      "subtitle_zh": "日線 · 動量與震盪",
      "subtitle_en": "Daily · momentum and oscillators",
      "category": "technical",
      "technical_group": "momentum",
      "sector_tags": [],
      "indicator_types": [
        "momentum"
      ],
      "frequency": "daily",
      "definition_zh": "MFI 以正負資金流計算價量結合的動能，用於判斷買賣壓力。",
      "definition_en": "MFI combines price and volume into a money-flow oscillator to gauge buying and selling pressure.",
      "inputs": [
        {
          "key": "positive_money_flow",
          "label_zh": "正資金流",
          "label_en": "Positive money flow",
          "unit": "currency",
          "placeholder_zh": "例如 200",
          "placeholder_en": "e.g. 200",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "negative_money_flow",
          "label_zh": "負資金流",
          "label_en": "Negative money flow",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "100 - 100 / (1 + positive_money_flow / negative_money_flow)",
        "latex": "100 - 100  \\div  (1 + positive\\_money\\_flow  \\div  negative\\_money\\_flow)",
        "logic_desc_zh": "以正資金流除以負資金流，代入 100 − 100/(1 + 比值)。",
        "logic_desc_en": "Divide positive by negative money flow, then use 100 - 100 / (1 + ratio).",
        "edge_cases_zh": "負資金流不可為零；資金流需使用同一期間。",
        "edge_cases_en": "Negative money flow must not be zero; money flows must use the same period."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "flow",
        "tags": [
          "日線",
          "動量與震盪",
          "MFI",
          "量價",
          "超買超賣"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-rsi",
          "technical-obv"
        ]
      },
      "interpretation": {
        "standard_zh": "高於 80 視為超買，低於 20 視為超賣；亦可用於觀察背離。",
        "standard_en": "Above 80 is overbought and below 20 oversold; divergences can also be watched.",
        "short_term_zh": "MFI 在高位回落且價格仍創高，短期可能出現買盤減弱。",
        "short_term_en": "MFI falling from high levels while price makes new highs can signal weakening buying pressure.",
        "long_term_zh": "長期 MFI 與價格同步較健康；反覆背離需留意趨勢反轉。",
        "long_term_en": "A long-run MFI aligned with price is healthier; repeated divergences need attention for trend reversal."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "MFI",
          "label_zh": "資金流量指數",
          "label_en": "Money Flow Index",
          "definition_zh": "MFI 以正負資金流計算價量結合的動能，用於判斷買賣壓力。",
          "definition_en": "MFI combines price and volume into a money-flow oscillator to gauge buying and selling pressure."
        }
      ],
      "signal_guide": [
        {
          "title_zh": "超買／超賣",
          "title_en": "Overbought / oversold",
          "points": [
            {
              "point_zh": "MFI > 80 為超買，< 20 為超賣；價量結合，比單一價格指標更嚴格。",
              "point_en": "MFI above 80 is overbought and below 20 oversold; combining price and volume makes it stricter than a price-only oscillator."
            }
          ]
        },
        {
          "title_zh": "背離",
          "title_en": "Divergence",
          "points": [
            {
              "point_zh": "MFI 與價格背離代表資金動能衰竭；高位回落尤其值得留意。",
              "point_en": "MFI divergence from price signals fading money-flow momentum; a pullback from high levels deserves attention."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-mom",
      "slug": "mom",
      "name_zh": "MOM · 動量指標",
      "name_en": "MOM · Momentum",
      "abbr": "MOM",
      "title_zh": "MOM · 動量指標",
      "title_en": "MOM · Momentum",
      "subtitle_zh": "日線 · 動量與震盪",
      "subtitle_en": "Daily · momentum and oscillators",
      "category": "technical",
      "technical_group": "momentum",
      "sector_tags": [],
      "indicator_types": [
        "momentum"
      ],
      "frequency": "daily",
      "definition_zh": "MOM 是本期價格與 N 期前價格的差值，衡量價格變化的速度。",
      "definition_en": "MOM is the difference between the current price and the price N periods ago, measuring the speed of price change.",
      "inputs": [
        {
          "key": "price",
          "label_zh": "本期價格",
          "label_en": "Current price",
          "unit": "currency",
          "placeholder_zh": "例如 105",
          "placeholder_en": "e.g. 105",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "price_n",
          "label_zh": "N 期前價格",
          "label_en": "Price N periods ago",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "price - price_n",
        "latex": "price - price\\_n",
        "logic_desc_zh": "以本期價格減去 N 期前價格。",
        "logic_desc_en": "Subtract the price N periods ago from the current price.",
        "edge_cases_zh": "N 期前價格需使用同一價格序列；時間間隔需一致。",
        "edge_cases_en": "The price N periods ago must use the same series; the interval must be consistent."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "flow",
        "tags": [
          "日線",
          "動量與震盪",
          "MOM",
          "價格動量"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-roc",
          "technical-cmo"
        ]
      },
      "interpretation": {
        "standard_zh": "MOM 高於零代表價格高於 N 期前；上升代表動量改善；低於零則相反。",
        "standard_en": "MOM above zero means price is above its level N periods ago; a rise shows improving momentum; below zero is the opposite.",
        "short_term_zh": "MOM 穿越零軸短期可能提供動能轉換訊號。",
        "short_term_en": "A MOM zero-line cross can signal a short-term momentum shift.",
        "long_term_zh": "長期 MOM 上升代表價格趨勢加速；與價格背離需留意。",
        "long_term_en": "A rising MOM over time shows accelerating price trend; watch for divergence with price."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "MOM",
          "label_zh": "動量指標",
          "label_en": "Momentum",
          "definition_zh": "MOM 是本期價格與 N 期前價格的差值，衡量價格變化的速度。",
          "definition_en": "MOM is the difference between the current price and the price N periods ago, measuring the speed of price change."
        }
      ]
    },
    {
      "id": "technical-natr",
      "slug": "natr",
      "name_zh": "NATR · 標準化 ATR",
      "name_en": "NATR · Normalized ATR",
      "abbr": "NATR",
      "title_zh": "NATR · 標準化 ATR",
      "title_en": "NATR · Normalized ATR",
      "subtitle_zh": "日線 · 波動率與通道",
      "subtitle_en": "Daily · volatility and channels",
      "category": "technical",
      "technical_group": "volatility",
      "sector_tags": [],
      "indicator_types": [
        "volatility"
      ],
      "frequency": "daily",
      "definition_zh": "NATR 以 ATR 除以價格，將波動標準化，便於比較不同價格的標的。",
      "definition_en": "NATR divides ATR by price to normalise volatility across instruments with different price levels.",
      "inputs": [
        {
          "key": "atr",
          "label_zh": "ATR",
          "label_en": "ATR",
          "unit": "currency",
          "placeholder_zh": "例如 2",
          "placeholder_en": "e.g. 2",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "close",
          "label_zh": "收盤價",
          "label_en": "Close",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "atr / close * 100",
        "latex": "atr  \\div  close  \\times  100",
        "logic_desc_zh": "以 ATR 除以收盤價，再乘以 100。",
        "logic_desc_en": "Divide ATR by the close and multiply by 100.",
        "edge_cases_zh": "收盤價不可為零；ATR 需與收盤價同一期間。",
        "edge_cases_en": "Close must not be zero; ATR and close must use the same period."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "日線",
          "波動率與通道",
          "NATR",
          "ATR",
          "跨標的"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-atr",
          "technical-volatility"
        ]
      },
      "interpretation": {
        "standard_zh": "NATR 越高代表相對波動越大；可用於跨資產比較，沒有統一的低高閾值。",
        "standard_en": "A higher NATR means higher relative volatility; it supports cross-asset comparison without a universal threshold.",
        "short_term_zh": "NATR 上升短期代表波動增加；下降代表波動收斂。",
        "short_term_en": "A rising NATR means higher short-term volatility; a decline means contraction.",
        "long_term_zh": "長期 NATR 有助於倉位大小控制；需留意趨勢與市場狀態。",
        "long_term_en": "Long-run NATR helps position sizing; consider trend and market regime."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "NATR",
          "label_zh": "標準化 ATR",
          "label_en": "Normalized ATR",
          "definition_zh": "NATR 以 ATR 除以價格，將波動標準化，便於比較不同價格的標的。",
          "definition_en": "NATR divides ATR by price to normalise volatility across instruments with different price levels."
        }
      ]
    },
    {
      "id": "technical-obv",
      "slug": "obv",
      "name_zh": "OBV · 能量潮",
      "name_en": "OBV · On-Balance Volume",
      "abbr": "OBV",
      "title_zh": "OBV · 能量潮",
      "title_en": "OBV · On-Balance Volume",
      "subtitle_zh": "日線 · 成交量與資金流",
      "subtitle_en": "Daily · volume and money flow",
      "category": "technical",
      "technical_group": "volume",
      "sector_tags": [],
      "indicator_types": [
        "volume"
      ],
      "frequency": "daily",
      "definition_zh": "OBV 依價格方向累積成交量，用於觀察量能是否支持價格趨勢。",
      "definition_en": "OBV accumulates volume by price direction to see whether volume supports the price trend.",
      "inputs": [
        {
          "key": "previous_obv",
          "label_zh": "前期 OBV",
          "label_en": "Previous OBV",
          "unit": "number",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "volume",
          "label_zh": "本期成交量",
          "label_en": "Current volume",
          "unit": "number",
          "placeholder_zh": "例如 200,000",
          "placeholder_en": "e.g. 200,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "price_direction",
          "label_zh": "價格方向（+1／−1）",
          "label_en": "Price direction (+1/-1)",
          "unit": "number",
          "placeholder_zh": "例如 1",
          "placeholder_en": "e.g. 1",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "previous_obv + price_direction * volume",
        "latex": "previous\\_obv + price\\_direction  \\times  volume",
        "logic_desc_zh": "以此前期 OBV 加上價格方向乘成交量。",
        "logic_desc_en": "Add price direction times volume to the previous OBV.",
        "edge_cases_zh": "價格方向通常為 +1、−1 或 0；成交量需使用同一期間。",
        "edge_cases_en": "Price direction is usually +1, -1, or 0; volume must use the same period."
      },
      "output": {
        "unit": "number",
        "precision": 0
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "日線",
          "成交量與資金流",
          "OBV",
          "量能",
          "背離"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-volume-ratio",
          "technical-adl"
        ]
      },
      "interpretation": {
        "standard_zh": "OBV 與價格同向上升為健康；價格創新高但 OBV 未創新高即為背離警訊。",
        "standard_en": "OBV rising with price is healthy; price new highs without OBV new highs is a bearish divergence warning.",
        "short_term_zh": "OBV 突破短期可能確認量能；背離需配合價格確認。",
        "short_term_en": "An OBV breakout can confirm short-term volume; confirm divergences with price.",
        "long_term_zh": "長期 OBV 上升代表累積量能；停滯或下降需留意。",
        "long_term_en": "A rising OBV over time indicates accumulation; stagnation or decline needs attention."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "OBV",
          "label_zh": "能量潮",
          "label_en": "On-Balance Volume",
          "definition_zh": "OBV 依價格方向累積成交量，用於觀察量能是否支持價格趨勢。",
          "definition_en": "OBV accumulates volume by price direction to see whether volume supports the price trend."
        }
      ],
      "signal_guide": [
        {
          "title_zh": "量價確認與背離",
          "title_en": "Volume-price confirmation and divergence",
          "points": [
            {
              "point_zh": "OBV 與價格同步創新高為量價確認；未同步為背離訊號。",
              "point_en": "OBV making new highs with price confirms volume; failure to confirm is divergence."
            },
            {
              "point_zh": "價格上漲但 OBV 未同步放大或走低，代表上漲缺乏資金確認。",
              "point_en": "Price rising while OBV fails to rise or falls means the advance lacks money-flow confirmation."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-pivot-points",
      "slug": "pivot-points",
      "name_zh": "Pivot Points · 樞軸點",
      "name_en": "Pivot Points",
      "abbr": "Pivot",
      "title_zh": "Pivot Points · 樞軸點",
      "title_en": "Pivot Points",
      "subtitle_zh": "日線 · 綜合與其他",
      "subtitle_en": "Daily · composite and miscellaneous",
      "category": "technical",
      "technical_group": "composite",
      "sector_tags": [],
      "indicator_types": [
        "composite"
      ],
      "frequency": "daily",
      "definition_zh": "Pivot Points 以前一日高、低、收盤計算樞軸點，再衍生支撐與阻力位，常用於日內交易。",
      "definition_en": "Pivot Points use the prior high, low, and close to calculate a pivot and derived support and resistance levels, often for intraday trading.",
      "inputs": [
        {
          "key": "high",
          "label_zh": "前高",
          "label_en": "Previous high",
          "unit": "currency",
          "placeholder_zh": "例如 110",
          "placeholder_en": "e.g. 110",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "low",
          "label_zh": "前低",
          "label_en": "Previous low",
          "unit": "currency",
          "placeholder_zh": "例如 90",
          "placeholder_en": "e.g. 90",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "close",
          "label_zh": "前收",
          "label_en": "Previous close",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(high + low + close) / 3",
        "latex": "(high + low + close)  \\div  3",
        "logic_desc_zh": "以高、低、收盤的算術平均計算樞軸點。",
        "logic_desc_en": "Average the high, low, and close to calculate the pivot.",
        "edge_cases_zh": "不適用於缺前一日資料的標的；不同時段需重新計算。",
        "edge_cases_en": "Not applicable without prior-session data; recalculate for each session."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "grid",
        "tags": [
          "日線",
          "綜合與其他",
          "Pivot",
          "支撐阻力",
          "日內"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-fibonacci-retracement",
          "technical-donchian"
        ]
      },
      "interpretation": {
        "standard_zh": "價格在樞軸上方偏多、下方偏空；R1／S1 可作日內支撐阻力參考。",
        "standard_en": "Price above pivot is bullish and below it bearish; R1 and S1 can serve as intraday references.",
        "short_term_zh": "價格穿越樞軸短期可能改變日內方向；觸及支撐阻力需留意反應。",
        "short_term_en": "A pivot cross can shift short-term direction; watch reactions at support and resistance.",
        "long_term_zh": "長期需配合其他工具；日內水平每日重算。",
        "long_term_en": "Long-run use should combine other tools; intraday levels reset daily."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Pivot Points",
          "label_zh": "樞軸點",
          "label_en": "Pivot Points",
          "definition_zh": "Pivot Points 以前一日高、低、收盤計算樞軸點，再衍生支撐與阻力位，常用於日內交易。",
          "definition_en": "Pivot Points use the prior high, low, and close to calculate a pivot and derived support and resistance levels, often for intraday trading."
        }
      ],
      "signal_guide": [
        {
          "title_zh": "樞軸與支撐阻力",
          "title_en": "Pivot and support/resistance",
          "points": [
            {
              "point_zh": "價格在樞軸線上方偏多、下方偏空；觸及 R1／S1、R2／S2 為支撐阻力反應點。",
              "point_en": "Price above pivot is bullish and below it bearish; R1/S1 and R2/S2 are support/resistance reaction levels."
            }
          ]
        },
        {
          "title_zh": "突破與缺口",
          "title_en": "Breakout and gaps",
          "points": [
            {
              "point_zh": "突破頸線、箱體上緣或前高為多頭突破；跌破支撐為空頭確認。",
              "point_en": "A break of a neckline, box top, or prior high is a bullish breakout; a break below support is bearish confirmation."
            },
            {
              "point_zh": "跳空突破且不回補偏強；缺口快速回補常為動能不足；假突破後迅速收回區間常成反向訊號。",
              "point_en": "A gap breakout that holds is strong; a quick gap fill suggests weak momentum; a false breakout that returns into the range can be a reversal signal."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-psychological-line",
      "slug": "psychological-line",
      "name_zh": "Psychological Line · 心理線",
      "name_en": "Psychological Line",
      "abbr": "PSL",
      "title_zh": "Psychological Line · 心理線",
      "title_en": "Psychological Line",
      "subtitle_zh": "日線 · 綜合與其他",
      "subtitle_en": "Daily · composite and miscellaneous",
      "category": "technical",
      "technical_group": "composite",
      "sector_tags": [],
      "indicator_types": [
        "composite"
      ],
      "frequency": "daily",
      "definition_zh": "心理線以上漲天數佔總天數的比例衡量市場情緒。",
      "definition_en": "The Psychological Line measures market sentiment as the share of advancing days.",
      "inputs": [
        {
          "key": "advancing_days",
          "label_zh": "上漲天數",
          "label_en": "Advancing days",
          "unit": "number",
          "placeholder_zh": "例如 8",
          "placeholder_en": "e.g. 8",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "total_days",
          "label_zh": "總交易天數",
          "label_en": "Total trading days",
          "unit": "number",
          "placeholder_zh": "例如 12",
          "placeholder_en": "e.g. 12",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "advancing_days / total_days * 100",
        "latex": "advancing\\_days  \\div  total\\_days  \\times  100",
        "logic_desc_zh": "以上漲天數除總天數，再乘以 100。",
        "logic_desc_en": "Divide advancing days by total days and multiply by 100.",
        "edge_cases_zh": "總天數不可為零；需使用同一期間。",
        "edge_cases_en": "Total days must not be zero; use the same period."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "grid",
        "tags": [
          "日線",
          "綜合與其他",
          "Psychological",
          "情緒",
          "上漲天數"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-rsi",
          "technical-mfi"
        ]
      },
      "interpretation": {
        "standard_zh": "高於 75 代表情緒偏熱，低於 25 代表偏冷；常用 75／25 或 80／20。",
        "standard_en": "Above 75 is overheated and below 25 cold; 75/25 or 80/20 are common bands.",
        "short_term_zh": "快速升至高位短期可能過熱；跌至低位可能過冷。",
        "short_term_en": "A rapid rise to high levels can mean overheating; a drop to lows can mean excessive pessimism.",
        "long_term_zh": "長期心理線可觀察情緒周期；不宜單獨作為買賣訊號。",
        "long_term_en": "Long-run use can track sentiment cycles; not a standalone signal."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Psychological Line",
          "label_zh": "心理線",
          "label_en": "Psychological Line",
          "definition_zh": "心理線以上漲天數佔總天數的比例衡量市場情緒。",
          "definition_en": "The Psychological Line measures market sentiment as the share of advancing days."
        }
      ]
    },
    {
      "id": "technical-roc",
      "slug": "roc",
      "name_zh": "ROC · 價格變化率",
      "name_en": "ROC · Price rate of change",
      "abbr": "ROC",
      "title_zh": "ROC · 價格變化率",
      "title_en": "ROC · Price rate of change",
      "subtitle_zh": "日線 · 期間價格變動百分比",
      "subtitle_en": "Daily · percentage price change over a period",
      "category": "technical",
      "sector_tags": [],
      "indicator_types": [
        "momentum"
      ],
      "frequency": "daily",
      "definition_zh": "價格變化率計算當期價格相對前期價格的百分比變動，是簡潔的動量指標。",
      "definition_en": "Price rate of change measures the percentage change from a prior price and is a simple momentum gauge.",
      "inputs": [
        {
          "key": "current_price",
          "label_zh": "當期價格",
          "label_en": "Current price",
          "unit": "currency",
          "placeholder_zh": "例如 105",
          "placeholder_en": "e.g. 105",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "prior_price",
          "label_zh": "前期價格",
          "label_en": "Prior price",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(current_price - prior_price) / prior_price * 100",
        "latex": "(current\\_price - prior\\_price)  \\div  prior\\_price  \\times  100",
        "logic_desc_zh": "以當期價格減去前期價格，除以前期價格，再乘以 100。",
        "logic_desc_en": "Subtract the prior price from the current price, divide by the prior price, and multiply by 100.",
        "edge_cases_zh": "前期價格不可為零；前後價格需使用同一復權方式與期間設定。",
        "edge_cases_en": "The prior price must not be zero; both prices must use the same adjustment method and period setting."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "日線",
          "動量",
          "變化率"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-rsi",
          "technical-volume-ratio"
        ]
      },
      "version": "1.0",
      "status": "active",
      "interpretation": {
        "standard_zh": "以 0 為正負分界：正 ROC 表示價格上升，負值表示下跌；幅度需與自身歷史比較。",
        "standard_en": "The sign matters: positive ROC means price rose and negative ROC means it fell; compare the magnitude with its own history.",
        "short_term_zh": "正負切換短期可作動量轉折觀察；高 ROC 也可能代表過度延伸。",
        "short_term_en": "A sign change can quickly flag a momentum shift; a high ROC can also mean the move is overextended.",
        "long_term_zh": "長期 ROC 可觀察趨勢強度，但需注意基期效應。",
        "long_term_en": "Long-run ROC can be read for trend strength, but base effects matter."
      },
      "key_terms": [
        {
          "term": "ROC",
          "label_zh": "價格變化率",
          "label_en": "Rate of change",
          "definition_zh": "價格相對前期的百分比變動。",
          "definition_en": "Percentage price change versus a prior period."
        }
      ],
      "technical_group": "momentum"
    },
    {
      "id": "technical-rsi",
      "slug": "rsi",
      "name_zh": "RSI · 相對強弱指數",
      "name_en": "RSI · Relative strength index",
      "abbr": "RSI",
      "title_zh": "RSI · 相對強弱指數",
      "title_en": "RSI · Relative strength index",
      "subtitle_zh": "日線 · 漲跌動能相對強度",
      "subtitle_en": "Daily · relative strength of gains and losses",
      "category": "technical",
      "sector_tags": [],
      "indicator_types": [
        "momentum"
      ],
      "frequency": "daily",
      "definition_zh": "相對強弱指數把一段期間的平均上漲幅度與平均下跌幅度相比，衡量買賣動能。",
      "definition_en": "The relative strength index compares average gains with average losses over a period to measure momentum.",
      "inputs": [
        {
          "key": "average_gain",
          "label_zh": "平均上漲幅度",
          "label_en": "Average gain",
          "unit": "currency",
          "placeholder_zh": "例如 2.5",
          "placeholder_en": "e.g. 2.5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "average_loss",
          "label_zh": "平均下跌幅度",
          "label_en": "Average loss",
          "unit": "currency",
          "placeholder_zh": "例如 1.5",
          "placeholder_en": "e.g. 1.5",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "100 * average_gain / (average_gain + average_loss)",
        "latex": "100  \\times  average\\_gain  \\div  (average\\_gain + average\\_loss)",
        "logic_desc_zh": "以平均上漲幅度除以平均上漲與平均下跌幅度之和，再乘以 100。",
        "logic_desc_en": "Divide average gain by the sum of average gain and average loss, then multiply by 100.",
        "edge_cases_zh": "平均上漲與平均下跌幅度不可同時為零；常用期間為 14 日，需使用同一價格與頻率。",
        "edge_cases_en": "Average gain and average loss cannot both be zero; 14 periods is a common default, and both inputs must use the same price and frequency."
      },
      "output": {
        "unit": "number",
        "precision": 1,
        "suffix_zh": "點",
        "suffix_en": "pts"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "日線",
          "動量",
          "超買超賣"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-stochastic-k",
          "technical-macd-histogram"
        ]
      },
      "version": "1.0",
      "status": "active",
      "interpretation": {
        "standard_zh": "常用 30/70：低於 30 超賣、30–70 中性、高於 70 超買；強趨勢中可長時間停留極端區。",
        "standard_en": "Common bands are 30/70: below 30 oversold, 30–70 neutral, and above 70 overbought; strong trends can stay at extremes for a long time.",
        "short_term_zh": "超賣反彈與超買回調可能出現，但不是必然；需看趨勢與成交量。",
        "short_term_en": "Oversold bounces and overbought pullbacks can occur but are not guaranteed; read them with trend and volume.",
        "long_term_zh": "長期 RSI 與價格背離可提示趨勢疲勞；50 中線附近的變化也有參考價值。",
        "long_term_en": "Long-run divergence between RSI and price can hint at trend fatigue; moves around the 50 midline also matter."
      },
      "key_terms": [
        {
          "term": "RSI",
          "label_zh": "相對強弱指數",
          "label_en": "Relative strength index",
          "definition_zh": "平均上漲動能與平均下跌動能的相對強度。",
          "definition_en": "Relative strength of average gains and losses."
        }
      ],
      "technical_group": "momentum",
      "signal_guide": [
        {
          "title_zh": "超買／超賣",
          "title_en": "Overbought / oversold",
          "points": [
            {
              "point_zh": "RSI > 70 為超買，> 80 為嚴重超買；< 30 為超賣，< 20 為嚴重超賣。",
              "point_en": "RSI above 70 is overbought and above 80 severely overbought; below 30 is oversold and below 20 severely oversold."
            },
            {
              "point_zh": "RSI = 50 為多空分界；50 上方偏多，下方偏空。",
              "point_en": "RSI 50 is the long-short divide; above 50 is more bullish and below 50 more bearish."
            }
          ]
        },
        {
          "title_zh": "背離",
          "title_en": "Divergence",
          "points": [
            {
              "point_zh": "價格創新高但 RSI 未創新高，為頂背離；價格創新低但 RSI 未創新低，為底背離。",
              "point_en": "Price making a new high while RSI fails to do so is bearish divergence; price making a new low while RSI fails to do so is bullish divergence."
            },
            {
              "point_zh": "上升趨勢中價格回調低點抬高、RSI 低點降低，為隱藏背離，屬趨勢延續觀察。",
              "point_en": "In an uptrend, higher price lows with lower RSI lows form hidden divergence, a trend-continuation observation."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-rvi",
      "slug": "rvi",
      "name_zh": "RVI · 相對波動率指數",
      "name_en": "RVI · Relative Volatility Index",
      "abbr": "RVI",
      "title_zh": "RVI · 相對波動率指數",
      "title_en": "RVI · Relative Volatility Index",
      "subtitle_zh": "日線 · 波動率與通道",
      "subtitle_en": "Daily · volatility and channels",
      "category": "technical",
      "technical_group": "volatility",
      "sector_tags": [],
      "indicator_types": [
        "volatility"
      ],
      "frequency": "daily",
      "definition_zh": "RVI 是區分上漲與下跌波動的 RSI 變體，衡量波動方向。",
      "definition_en": "RVI is an RSI variant that separates upward and downward volatility to measure volatility direction.",
      "inputs": [
        {
          "key": "up_volatility",
          "label_zh": "上漲波動率",
          "label_en": "Upward volatility",
          "unit": "percent",
          "placeholder_zh": "例如 18",
          "placeholder_en": "e.g. 18",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "down_volatility",
          "label_zh": "下跌波動率",
          "label_en": "Downward volatility",
          "unit": "percent",
          "placeholder_zh": "例如 12",
          "placeholder_en": "e.g. 12",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "100 * up_volatility / (up_volatility + down_volatility)",
        "latex": "100  \\times  up\\_volatility  \\div  (up\\_volatility + down\\_volatility)",
        "logic_desc_zh": "以上漲波動率除以兩者之和，再乘以 100。",
        "logic_desc_en": "Divide upward volatility by the sum of both and multiply by 100.",
        "edge_cases_zh": "上漲與下跌波動率不可同時為零；需使用同一期間。",
        "edge_cases_en": "Upward and downward volatility cannot both be zero; use the same period."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "日線",
          "波動率與通道",
          "RVI",
          "波動率",
          "RSI 變體"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-rsi",
          "technical-atr"
        ]
      },
      "interpretation": {
        "standard_zh": "高於 70 視為偏高的上漲波動，低於 30 視為偏高的下跌波動。",
        "standard_en": "Above 70 indicates high upward volatility; below 30 indicates high downward volatility.",
        "short_term_zh": "RVI 由低位上升短期可能支持反彈；由高位下降可能轉弱。",
        "short_term_en": "RVI rising from low levels can support a rebound; falling from high levels can weaken.",
        "long_term_zh": "長期 RVI 有助於判斷波動偏向，但不宜單獨作為趨勢訊號。",
        "long_term_en": "Long-run RVI helps identify volatility bias but is not a standalone trend signal."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "RVI",
          "label_zh": "相對波動率指數",
          "label_en": "Relative Volatility Index",
          "definition_zh": "RVI 是區分上漲與下跌波動的 RSI 變體，衡量波動方向。",
          "definition_en": "RVI is an RSI variant that separates upward and downward volatility to measure volatility direction."
        }
      ]
    },
    {
      "id": "technical-sar",
      "slug": "sar",
      "name_zh": "SAR · 拋物轉向系統",
      "name_en": "SAR · Parabolic SAR",
      "abbr": "SAR",
      "title_zh": "SAR · 拋物轉向系統",
      "title_en": "SAR · Parabolic SAR",
      "subtitle_zh": "日線 · 趨勢與均線",
      "subtitle_en": "Daily · trend and moving averages",
      "category": "technical",
      "technical_group": "trend",
      "sector_tags": [],
      "indicator_types": [
        "trend"
      ],
      "frequency": "daily",
      "definition_zh": "Parabolic SAR 以加速因子與極值點逐步移動止損位，提供趨勢方向與反轉價位。",
      "definition_en": "Parabolic SAR steps a stop level using an acceleration factor and the extreme point to show trend direction and reversal levels.",
      "inputs": [
        {
          "key": "previous_sar",
          "label_zh": "前期 SAR",
          "label_en": "Previous SAR",
          "unit": "currency",
          "placeholder_zh": "例如 98",
          "placeholder_en": "e.g. 98",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "extreme_point",
          "label_zh": "極值點",
          "label_en": "Extreme point",
          "unit": "currency",
          "placeholder_zh": "例如 110",
          "placeholder_en": "e.g. 110",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "acceleration_factor",
          "label_zh": "加速因子",
          "label_en": "Acceleration factor",
          "unit": "number",
          "placeholder_zh": "例如 0.02",
          "placeholder_en": "e.g. 0.02",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "previous_sar + acceleration_factor * (extreme_point - previous_sar)",
        "latex": "previous\\_sar + acceleration\\_factor  \\times  (extreme\\_point - previous\\_sar)",
        "logic_desc_zh": "以前期 SAR 為起點，將極值點與前期 SAR 的差距乘以加速因子後加回。",
        "logic_desc_en": "Start from the previous SAR and add the gap between the extreme point and the previous SAR multiplied by the acceleration factor.",
        "edge_cases_zh": "加速因子通常小於 1；極值點需隨趨勢更新。",
        "edge_cases_en": "The acceleration factor is typically below 1; the extreme point must be updated as the trend extends."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "日線",
          "趨勢與均線",
          "SAR",
          "止損",
          "趨勢"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-supertrend",
          "technical-atr"
        ]
      },
      "interpretation": {
        "standard_zh": "價格在 SAR 上方通常視為上升趨勢，跌破 SAR 可能反轉；SAR 亦用作追蹤止損。",
        "standard_en": "Price above SAR is usually read as uptrend; a break below SAR may reverse. SAR is also used as a trailing stop.",
        "short_term_zh": "價格穿越 SAR 短期可能觸發反轉或止損；加速因子越高，SAR 越貼近價格。",
        "short_term_en": "A price cross through SAR can quickly trigger a reversal or stop; a higher acceleration factor keeps SAR closer to price.",
        "long_term_zh": "SAR 不宜單獨使用，需配合趨勢與波動；反覆穿越會產生假訊號。",
        "long_term_en": "SAR should not be used alone; combine it with trend and volatility, as repeated crosses can create false signals."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "SAR",
          "label_zh": "拋物轉向系統",
          "label_en": "Parabolic SAR",
          "definition_zh": "Parabolic SAR 以加速因子與極值點逐步移動止損位，提供趨勢方向與反轉價位。",
          "definition_en": "Parabolic SAR steps a stop level using an acceleration factor and the extreme point to show trend direction and reversal levels."
        }
      ],
      "signal_guide": [
        {
          "title_zh": "反轉",
          "title_en": "Reversal",
          "points": [
            {
              "point_zh": "價格由下向上穿越 SAR 點為翻多；由上向下穿越為翻空；SAR 亦作追蹤止損。",
              "point_en": "Price crossing above SAR flips bullish and crossing below flips bearish; SAR also serves as a trailing stop."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-sma",
      "slug": "sma",
      "name_zh": "SMA · 簡單移動平均",
      "name_en": "SMA · Simple moving average",
      "abbr": "SMA",
      "title_zh": "SMA · 簡單移動平均",
      "title_en": "SMA · Simple moving average",
      "subtitle_zh": "日線 · 價格趨勢的平滑基準",
      "subtitle_en": "Daily · smoothed price trend",
      "category": "technical",
      "sector_tags": [],
      "indicator_types": [
        "trend"
      ],
      "frequency": "daily",
      "definition_zh": "簡單移動平均把一段期間內的收盤價加總後除以期間數，是最常用的趨勢平滑工具。",
      "definition_en": "A simple moving average sums closing prices over a period and divides by the number of observations; it is a common trend smoother.",
      "inputs": [
        {
          "key": "sum_of_closes",
          "label_zh": "期間收盤價總和",
          "label_en": "Sum of closing prices",
          "unit": "currency",
          "placeholder_zh": "例如 1,500,000",
          "placeholder_en": "e.g. 1,500,000",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "period",
          "label_zh": "期間數",
          "label_en": "Period",
          "unit": "number",
          "placeholder_zh": "例如 20",
          "placeholder_en": "e.g. 20",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "sum_of_closes / period",
        "latex": "sum\\_of\\_closes  \\div  period",
        "logic_desc_zh": "把期間收盤價加總後除以期間數，得到該期間的簡單移動平均。",
        "logic_desc_en": "Sum the closing prices in the period and divide by the number of observations.",
        "edge_cases_zh": "期間數必須大於零；股價除權除息、復權方式與停牌日會影響平均值。",
        "edge_cases_en": "The period must be greater than zero; splits, dividends, price-adjustment methods, and suspension days affect the average."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "日線",
          "均線",
          "趨勢"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-ema",
          "technical-ma-deviation"
        ]
      },
      "version": "1.0",
      "status": "active",
      "interpretation": {
        "standard_zh": "價格高於 SMA 視為趨勢偏多，低於則偏空；SMA 斜率與價格距離比單一價位更重要。",
        "standard_en": "Price above the SMA is read as a bullish trend and below it as bearish; the slope and distance from the SMA matter more than a single level.",
        "short_term_zh": "跌破 SMA 短期可能觸發趨勢跟隨賣壓；站上則相反。",
        "short_term_en": "A break below the SMA can quickly trigger trend-following selling; a move above works in reverse.",
        "long_term_zh": "長期 SMA 方向可用來辨識大趨勢；橫盤時訊號容易反覆。",
        "long_term_en": "The long-run SMA direction helps identify the primary trend; signals whipsaw in sideways markets."
      },
      "key_terms": [
        {
          "term": "SMA",
          "label_zh": "簡單移動平均",
          "label_en": "Simple moving average",
          "definition_zh": "一段期間收盤價的算術平均。",
          "definition_en": "Arithmetic average of closing prices over a period."
        }
      ],
      "technical_group": "trend",
      "signal_guide": [
        {
          "title_zh": "交叉",
          "title_en": "Crossover",
          "points": [
            {
              "point_zh": "短期均線上穿長期均線（如 5/20、50/200）為金叉；下穿為死叉。",
              "point_en": "A shorter moving average crossing above a longer one (e.g. 5/20, 50/200) is a golden cross; a downside cross is a death cross."
            },
            {
              "point_zh": "短期均線在長期均線之上且依序排列為多頭排列；反之為空頭排列。",
              "point_en": "Short averages above long averages in sequence form a bullish alignment; the reverse is bearish."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-stochastic-k",
      "slug": "stochastic-k",
      "name_zh": "隨機指標 %K · Stochastic %K",
      "name_en": "Stochastic %K",
      "abbr": "%K",
      "title_zh": "隨機指標 %K · Stochastic %K",
      "title_en": "Stochastic %K",
      "subtitle_zh": "日線 · 收盤價在期間區間的位置",
      "subtitle_en": "Daily · position of the close within the period range",
      "category": "technical",
      "sector_tags": [],
      "indicator_types": [
        "momentum"
      ],
      "frequency": "daily",
      "definition_zh": "隨機指標 %K 衡量收盤價在最近區間中的相對位置，反映短期買賣壓力。",
      "definition_en": "Stochastic %K measures where the close sits within the recent range, reflecting short-term buying and selling pressure.",
      "inputs": [
        {
          "key": "close",
          "label_zh": "收盤價",
          "label_en": "Close",
          "unit": "currency",
          "placeholder_zh": "例如 105",
          "placeholder_en": "e.g. 105",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "lowest_low",
          "label_zh": "期間最低價",
          "label_en": "Lowest low",
          "unit": "currency",
          "placeholder_zh": "例如 95",
          "placeholder_en": "e.g. 95",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "highest_high",
          "label_zh": "期間最高價",
          "label_en": "Highest high",
          "unit": "currency",
          "placeholder_zh": "例如 110",
          "placeholder_en": "e.g. 110",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(close - lowest_low) / (highest_high - lowest_low) * 100",
        "latex": "(close - lowest\\_low)  \\div  (highest\\_high - lowest\\_low)  \\times  100",
        "logic_desc_zh": "以收盤價減去期間最低價，除以期間最高價與最低價之差，再乘以 100。",
        "logic_desc_en": "Subtract the period low from the close, divide by the high-low range, and multiply by 100.",
        "edge_cases_zh": "期間最高價與最低價不可相同；需使用同一期間與同一價格序列。",
        "edge_cases_en": "The period high and low must not be the same; use the same period and price series."
      },
      "output": {
        "unit": "number",
        "precision": 1,
        "suffix_zh": "點",
        "suffix_en": "pts"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "日線",
          "動量",
          "隨機指標"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-rsi",
          "technical-macd"
        ]
      },
      "version": "1.0",
      "status": "active",
      "interpretation": {
        "standard_zh": "常用 20/80：低於 20 超賣、20–80 中性、高於 80 超買。",
        "standard_en": "Common bands are 20/80: below 20 oversold, 20–80 neutral, and above 80 overbought.",
        "short_term_zh": "超賣或超買切換可作短線反轉觀察；震盪市較有效。",
        "short_term_en": "Shifts between oversold and overbought can be watched for short-term reversals; they work better in range-bound markets.",
        "long_term_zh": "長期區間與背離可提示動能，但強趨勢下容易鈍化。",
        "long_term_en": "Long-run ranges and divergences can hint at momentum, but the measure can become dull in strong trends."
      },
      "key_terms": [
        {
          "term": "%K",
          "label_zh": "隨機指標 %K",
          "label_en": "Stochastic %K",
          "definition_zh": "收盤價在期間高低區間中的位置。",
          "definition_en": "Position of the close within the period high-low range."
        }
      ],
      "technical_group": "momentum",
      "signal_guide": [
        {
          "title_zh": "超買／超賣",
          "title_en": "Overbought / oversold",
          "points": [
            {
              "point_zh": "%K 或 %D > 80 為超買區，< 20 為超賣區。",
              "point_en": "%K or %D above 80 is overbought and below 20 oversold."
            },
            {
              "point_zh": "%K 上穿 %D 可視為短期轉強，下穿為轉弱；需配合趨勢。",
              "point_en": "%K crossing above %D can be read as short-term strengthening and a downside cross as weakening; confirm with trend."
            }
          ]
        },
        {
          "title_zh": "背離",
          "title_en": "Divergence",
          "points": [
            {
              "point_zh": "價格創新高但 %K 未創新高，或價格創新低但 %K 未創新低，代表動能背離。",
              "point_en": "A new price high without a new %K high, or a new price low without a new %K low, is a momentum divergence."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-stochastic-rsi",
      "slug": "stochastic-rsi",
      "name_zh": "Stochastic RSI · 隨機相對強弱",
      "name_en": "Stochastic RSI",
      "abbr": "Stoch RSI",
      "title_zh": "Stochastic RSI · 隨機相對強弱",
      "title_en": "Stochastic RSI",
      "subtitle_zh": "每日 · RSI 的隨機化",
      "subtitle_en": "Daily · RSI normalised to its range",
      "category": "technical",
      "technical_group": "momentum",
      "sector_tags": [],
      "indicator_types": [
        "momentum"
      ],
      "frequency": "daily",
      "definition_zh": "Stochastic RSI 以目前 RSI 在期間高低區間中的位置，將 RSI 標準化到 0 至 1。",
      "definition_en": "Stochastic RSI normalises the current RSI to its period range between 0 and 1.",
      "inputs": [
        {
          "key": "rsi_current",
          "label_zh": "目前 RSI",
          "label_en": "Current RSI",
          "unit": "number",
          "placeholder_zh": "例如 65",
          "placeholder_en": "e.g. 65",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "rsi_low",
          "label_zh": "期間最低 RSI",
          "label_en": "Lowest RSI in period",
          "unit": "number",
          "placeholder_zh": "例如 30",
          "placeholder_en": "e.g. 30",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "rsi_high",
          "label_zh": "期間最高 RSI",
          "label_en": "Highest RSI in period",
          "unit": "number",
          "placeholder_zh": "例如 80",
          "placeholder_en": "e.g. 80",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(rsi_current - rsi_low) / (rsi_high - rsi_low)",
        "latex": "\\frac{rsi\\_current - rsi\\_low}{rsi\\_high - rsi\\_low}",
        "logic_desc_zh": "以目前 RSI 減期間最低 RSI，除以最高與最低之差。",
        "logic_desc_en": "Subtract the period low from current RSI and divide by the high-low range.",
        "edge_cases_zh": "RSI 高低差不可為零；期間需一致。",
        "edge_cases_en": "The RSI high-low range must not be zero; the period must match."
      },
      "output": {
        "unit": "number",
        "precision": 3
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格序列為基礎；不同資料源的復權與交易時段處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price series; adjusted prices and trading sessions can change the result."
      },
      "ui": {
        "thumbnail_type": "flow",
        "tags": [
          "StochRSI",
          "RSI",
          "隨機"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-rsi",
          "technical-stochastic-k"
        ]
      },
      "interpretation": {
        "standard_zh": "大於 0.8 為超買、低於 0.2 為超賣；對短期轉折更敏感。",
        "standard_en": "Above 0.8 is overbought and below 0.2 oversold; it is more sensitive to short-term turns.",
        "short_term_zh": "由高位回落短期可能代表動能減弱；由低位回升則可能轉強。",
        "short_term_en": "Falling from a high reading can mean fading momentum; rising from a low can mean strengthening.",
        "long_term_zh": "長期需配合 RSI 與趨勢；頻繁極端讀數在震盪市更常見。",
        "long_term_en": "Long-run use should combine RSI and trend; repeated extremes are more common in ranges."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Stoch RSI",
          "label_zh": "隨機相對強弱",
          "label_en": "Stochastic RSI",
          "definition_zh": "Stochastic RSI 以目前 RSI 在期間高低區間中的位置，將 RSI 標準化到 0 至 1。",
          "definition_en": "Stochastic RSI normalises the current RSI to its period range between 0 and 1."
        }
      ],
      "signal_guide": [
        {
          "title_zh": "超買／超賣",
          "title_en": "Overbought / oversold",
          "points": [
            {
              "point_zh": "取值 0～1；> 0.8 為超買，< 0.2 為超賣；對短期轉折更敏感。",
              "point_en": "Range 0–1; above 0.8 is overbought and below 0.2 oversold; it is more sensitive to short-term turns."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-supertrend",
      "slug": "supertrend",
      "name_zh": "SuperTrend · 超級趨勢",
      "name_en": "SuperTrend",
      "abbr": "SuperTrend",
      "title_zh": "SuperTrend · 超級趨勢",
      "title_en": "SuperTrend",
      "subtitle_zh": "日線 · 趨勢與均線",
      "subtitle_en": "Daily · trend and moving averages",
      "category": "technical",
      "technical_group": "trend",
      "sector_tags": [],
      "indicator_types": [
        "trend"
      ],
      "frequency": "daily",
      "definition_zh": "SuperTrend 以中間價加減 ATR 倍數建立趨勢止損線，價格在線上方看多、下方看空。",
      "definition_en": "SuperTrend builds a trailing trend line from the midpoint plus or minus an ATR multiple; price above it is bullish and below it is bearish.",
      "inputs": [
        {
          "key": "midpoint",
          "label_zh": "中間價",
          "label_en": "Midpoint",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "atr",
          "label_zh": "ATR",
          "label_en": "ATR",
          "unit": "currency",
          "placeholder_zh": "例如 2",
          "placeholder_en": "e.g. 2",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "multiplier",
          "label_zh": "ATR 倍數",
          "label_en": "ATR multiplier",
          "unit": "number",
          "placeholder_zh": "例如 3",
          "placeholder_en": "e.g. 3",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "midpoint - multiplier * atr",
        "latex": "midpoint - multiplier  \\times  atr",
        "logic_desc_zh": "此卡計算上升趨勢的下方止損線：中間價減去 ATR 倍數。",
        "logic_desc_en": "This card calculates the lower trailing line in an uptrend: midpoint minus the ATR multiple.",
        "edge_cases_zh": "ATR 與中間價需使用同一期間；ATR 為零時線會失去區分能力。",
        "edge_cases_en": "ATR and the midpoint must use the same period; a zero ATR removes the line distinction."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "日線",
          "趨勢與均線",
          "SuperTrend",
          "ATR",
          "止損"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-atr",
          "technical-sar"
        ]
      },
      "interpretation": {
        "standard_zh": "價格在 SuperTrend 上方為多頭，跌破則轉空；線的斜率可用於確認趨勢。",
        "standard_en": "Price above SuperTrend is bullish and a break below flips bearish; the slope of the line helps confirm the trend.",
        "short_term_zh": "價格穿越 SuperTrend 短期可能觸發反轉；ATR 倍數越低，訊號越敏感。",
        "short_term_en": "A price cross of SuperTrend can quickly trigger a reversal; a lower ATR multiple makes signals more sensitive.",
        "long_term_zh": "長期跟隨止損可減少小波動干擾，但震盪市會出現反覆訊號。",
        "long_term_en": "Long-run trailing stops reduce noise, but choppy markets produce repeated signals."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "SuperTrend",
          "label_zh": "超級趨勢",
          "label_en": "SuperTrend",
          "definition_zh": "SuperTrend 以中間價加減 ATR 倍數建立趨勢止損線，價格在線上方看多、下方看空。",
          "definition_en": "SuperTrend builds a trailing trend line from the midpoint plus or minus an ATR multiple; price above it is bullish and below it is bearish."
        }
      ],
      "signal_guide": [
        {
          "title_zh": "趨勢翻轉",
          "title_en": "Trend flip",
          "points": [
            {
              "point_zh": "價格突破 SuperTrend 線的方向翻轉，同時給出多空與移動止損。",
              "point_en": "A break of the SuperTrend line flips direction and provides both a long/short signal and a trailing stop."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-trix",
      "slug": "trix",
      "name_zh": "TRIX · 三重指數平滑移動平均",
      "name_en": "TRIX",
      "abbr": "TRIX",
      "title_zh": "TRIX · 三重指數平滑移動平均",
      "title_en": "TRIX",
      "subtitle_zh": "日線 · 趨勢與均線",
      "subtitle_en": "Daily · trend and moving averages",
      "category": "technical",
      "technical_group": "trend",
      "sector_tags": [],
      "indicator_types": [
        "trend"
      ],
      "frequency": "daily",
      "definition_zh": "TRIX 對價格做三次 EMA 平滑，再計算本期與前期的變化率，用以捕捉中長期趨勢。",
      "definition_en": "TRIX applies three EMA smoothings and then calculates the percentage change versus the prior period to capture medium- to long-term trends.",
      "inputs": [
        {
          "key": "triple_ema_current",
          "label_zh": "本期三重 EMA",
          "label_en": "Current triple EMA",
          "unit": "currency",
          "placeholder_zh": "例如 110",
          "placeholder_en": "e.g. 110",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "triple_ema_previous",
          "label_zh": "前期三重 EMA",
          "label_en": "Previous triple EMA",
          "unit": "currency",
          "placeholder_zh": "例如 108",
          "placeholder_en": "e.g. 108",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(triple_ema_current / triple_ema_previous - 1) * 100",
        "latex": "(triple\\_ema\\_current  \\div  triple\\_ema\\_previous - 1)  \\times  100",
        "logic_desc_zh": "以本期三重 EMA 除以前期三重 EMA，減一後乘以 100。",
        "logic_desc_en": "Divide current triple EMA by the previous triple EMA, subtract one, and multiply by 100.",
        "edge_cases_zh": "前期三重 EMA 不可為零；平滑期間需一致。",
        "edge_cases_en": "The previous triple EMA must not be zero; smoothing periods must be consistent."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "日線",
          "趨勢與均線",
          "TRIX",
          "三重 EMA"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-ema",
          "technical-macd"
        ]
      },
      "interpretation": {
        "standard_zh": "TRIX 高於零且上升代表上升趨勢；低於零代表下降趨勢。沒有統一的超買超賣閾值。",
        "standard_en": "TRIX above zero and rising indicates an uptrend; below zero indicates a downtrend. There is no universal overbought or oversold threshold.",
        "short_term_zh": "TRIX 穿越零軸短期可能提供趨勢轉換訊號；變化率過快時需留意過度延伸。",
        "short_term_en": "A TRIX zero-line cross can signal a trend change; rapid changes need caution for overextension.",
        "long_term_zh": "三重平滑可過濾短期噪音，適合中期趨勢，但訊號較慢。",
        "long_term_en": "Triple smoothing filters short-term noise and suits medium-term trends, at the expense of slower signals."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "TRIX",
          "label_zh": "三重指數平滑移動平均",
          "label_en": "TRIX",
          "definition_zh": "TRIX 對價格做三次 EMA 平滑，再計算本期與前期的變化率，用以捕捉中長期趨勢。",
          "definition_en": "TRIX applies three EMA smoothings and then calculates the percentage change versus the prior period to capture medium- to long-term trends."
        }
      ],
      "signal_guide": [
        {
          "title_zh": "零軸",
          "title_en": "Zero line",
          "points": [
            {
              "point_zh": "TRIX 上穿零軸偏多、下穿偏空；TRIX 與價格背離可用於觀察動能衰竭。",
              "point_en": "TRIX crossing above zero is bullish and below zero bearish; divergence from price can signal fading momentum."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-ultimate-oscillator",
      "slug": "ultimate-oscillator",
      "name_zh": "Ultimate Oscillator · 終極震盪器",
      "name_en": "Ultimate Oscillator",
      "abbr": "Ultimate",
      "title_zh": "Ultimate Oscillator · 終極震盪器",
      "title_en": "Ultimate Oscillator",
      "subtitle_zh": "日線 · 動量與震盪",
      "subtitle_en": "Daily · momentum and oscillators",
      "category": "technical",
      "technical_group": "momentum",
      "sector_tags": [],
      "indicator_types": [
        "momentum"
      ],
      "frequency": "daily",
      "definition_zh": "終極震盪器以 7、14、28 期買壓比率加權，減少單一週期誤判。",
      "definition_en": "The Ultimate Oscillator weights 7-, 14-, and 28-period buying-pressure ratios to reduce single-period false signals.",
      "inputs": [
        {
          "key": "avg_7",
          "label_zh": "7 期平均值",
          "label_en": "7-period average",
          "unit": "percent",
          "placeholder_zh": "例如 55",
          "placeholder_en": "e.g. 55",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "avg_14",
          "label_zh": "14 期平均值",
          "label_en": "14-period average",
          "unit": "percent",
          "placeholder_zh": "例如 50",
          "placeholder_en": "e.g. 50",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "avg_28",
          "label_zh": "28 期平均值",
          "label_en": "28-period average",
          "unit": "percent",
          "placeholder_zh": "例如 45",
          "placeholder_en": "e.g. 45",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "100 * (4 * avg_7 + 2 * avg_14 + avg_28) / 7",
        "latex": "100  \\times  (4  \\times  avg\\_7 + 2  \\times  avg\\_14 + avg\\_28)  \\div  7",
        "logic_desc_zh": "以 4:2:1 權重加總三個平均並乘以 100／7。",
        "logic_desc_en": "Weight the three averages 4:2:1 and multiply by 100/7.",
        "edge_cases_zh": "三個平均需使用同一價格序列；權重為標準 4/2/1。",
        "edge_cases_en": "The three averages need the same series; weights are the standard 4/2/1."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "flow",
        "tags": [
          "日線",
          "動量與震盪",
          "Ultimate",
          "多週期",
          "震盪"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-rsi",
          "technical-mfi"
        ]
      },
      "interpretation": {
        "standard_zh": "高於 70 視為超買、低於 30 視為超賣；亦可用於觀察背離。",
        "standard_en": "Above 70 is overbought and below 30 oversold; divergences can also be watched.",
        "short_term_zh": "多週期同時轉弱時，短期反轉風險較高。",
        "short_term_en": "When all periods weaken together, short-term reversal risk is higher.",
        "long_term_zh": "長期需配合趨勢與價格結構；極端讀數不代表立即反轉。",
        "long_term_en": "Long-run use needs trend and price structure; extremes do not imply immediate reversal."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Ultimate Oscillator",
          "label_zh": "終極震盪器",
          "label_en": "Ultimate Oscillator",
          "definition_zh": "終極震盪器以 7、14、28 期買壓比率加權，減少單一週期誤判。",
          "definition_en": "The Ultimate Oscillator weights 7-, 14-, and 28-period buying-pressure ratios to reduce single-period false signals."
        }
      ],
      "signal_guide": [
        {
          "title_zh": "超買／超賣",
          "title_en": "Overbought / oversold",
          "points": [
            {
              "point_zh": "> 70 為超買，< 30 為超賣；多週期加權降低單一週期誤判。",
              "point_en": "Above 70 is overbought and below 30 oversold; multi-period weighting reduces single-period false signals."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-vma",
      "slug": "vma",
      "name_zh": "VMA · 變異移動平均",
      "name_en": "VMA · Variable Moving Average",
      "abbr": "VMA",
      "title_zh": "VMA · 變異移動平均",
      "title_en": "VMA · Variable Moving Average",
      "subtitle_zh": "日線 · 趨勢與均線",
      "subtitle_en": "Daily · trend and moving averages",
      "category": "technical",
      "technical_group": "trend",
      "sector_tags": [],
      "indicator_types": [
        "trend"
      ],
      "frequency": "daily",
      "definition_zh": "VMA 的平滑因子會隨波動調整，高波動時提高反應速度；此卡以指定的平滑因子計算更新。",
      "definition_en": "VMA adjusts its smoothing factor with volatility, becoming more responsive in volatile markets; this card updates using a supplied smoothing factor.",
      "inputs": [
        {
          "key": "price",
          "label_zh": "本期價格",
          "label_en": "Current price",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "smoothing_factor",
          "label_zh": "平滑因子",
          "label_en": "Smoothing factor",
          "unit": "percent",
          "placeholder_zh": "例如 20",
          "placeholder_en": "e.g. 20",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "previous_vma",
          "label_zh": "前期 VMA",
          "label_en": "Previous VMA",
          "unit": "currency",
          "placeholder_zh": "例如 98",
          "placeholder_en": "e.g. 98",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "price * smoothing_factor / 100 + previous_vma * (1 - smoothing_factor / 100)",
        "latex": "price  \\times  smoothing\\_factor  \\div  100 + previous\\_vma  \\times  (1 - smoothing\\_factor  \\div  100)",
        "logic_desc_zh": "以本期價格與前期 VMA 按平滑因子加權平均。",
        "logic_desc_en": "Weight the current price and previous VMA by the smoothing factor.",
        "edge_cases_zh": "平滑因子通常介於 0 與 100；需使用正確的變動平滑因子。",
        "edge_cases_en": "The smoothing factor is normally between 0 and 100; use the correct adaptive factor."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "日線",
          "趨勢與均線",
          "VMA",
          "變異均線"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-ema",
          "technical-hma"
        ]
      },
      "interpretation": {
        "standard_zh": "價格在 VMA 上方偏多、下方偏空； VMA 的斜率代表趨勢方向。",
        "standard_en": "Price above VMA is bullish and below it bearish; the slope shows trend direction.",
        "short_term_zh": "平滑因子提高會令 VMA 更快跟隨價格，但短期噪音增加。",
        "short_term_en": "A higher smoothing factor makes VMA follow price faster but adds short-term noise.",
        "long_term_zh": "長期 VMA 可減少滯後，但在極端波動時可能過度反應。",
        "long_term_en": "Long-run VMA can reduce lag but may overreact in extreme volatility."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "VMA",
          "label_zh": "變異移動平均",
          "label_en": "Variable Moving Average",
          "definition_zh": "VMA 的平滑因子會隨波動調整，高波動時提高反應速度；此卡以指定的平滑因子計算更新。",
          "definition_en": "VMA adjusts its smoothing factor with volatility, becoming more responsive in volatile markets; this card updates using a supplied smoothing factor."
        }
      ]
    },
    {
      "id": "technical-volatility",
      "slug": "volatility",
      "name_zh": "年化波動率 · Annualised volatility",
      "name_en": "Annualised volatility",
      "abbr": "Volatility",
      "title_zh": "年化波動率 · Annualised volatility",
      "title_en": "Annualised volatility",
      "subtitle_zh": "日線 · 日收益率波動年化",
      "subtitle_en": "Daily · annualised daily-return volatility",
      "category": "technical",
      "sector_tags": [],
      "indicator_types": [
        "volatility"
      ],
      "frequency": "daily",
      "definition_zh": "以日收益率標準差乘以每年交易日數的平方根，估算年化波動率；亦稱 Historical Volatility / HV。",
      "definition_en": "Annualised volatility estimates the yearly volatility by multiplying daily return standard deviation by the square root of trading days; also known as Historical Volatility / HV.",
      "inputs": [
        {
          "key": "daily_stddev",
          "label_zh": "日收益率標準差",
          "label_en": "Daily return standard deviation",
          "unit": "percent",
          "placeholder_zh": "例如 1.2",
          "placeholder_en": "e.g. 1.2",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "trading_days",
          "label_zh": "每年交易日數",
          "label_en": "Trading days per year",
          "unit": "number",
          "placeholder_zh": "例如 252",
          "placeholder_en": "e.g. 252",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "daily_stddev * sqrt(trading_days)",
        "latex": "daily\\_stddev  \\times  sqrt(trading\\_days)",
        "logic_desc_zh": "以日收益率標準差乘以交易日數的平方根。日收益率通常以百分點輸入。",
        "logic_desc_en": "Multiply the daily return standard deviation by the square root of trading days; daily returns are normally entered in percentage points.",
        "edge_cases_zh": "日收益率標準差與交易日數需為同一標的與期間；不同市場的交易日數可能不同。",
        "edge_cases_en": "Use the same instrument and period for the standard deviation and trading days; trading-day counts vary by market."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "flow",
        "tags": [
          "日線",
          "波動率",
          "年化",
          "HV",
          "Historical Volatility",
          "歷史波動率"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-atr",
          "technical-bollinger-width"
        ]
      },
      "version": "1.0",
      "status": "active",
      "interpretation": {
        "standard_zh": "常見粗略分級：15% 以下為低、15%–30% 為中等、30% 以上為高；不同資產與市場差異大。",
        "standard_en": "A rough guide is below 15% low, 15%–30% moderate, and above 30% high; assets and markets differ widely.",
        "short_term_zh": "波動率上升短期常伴隨風險偏好下降或事件衝擊；下降代表市場較平靜。",
        "short_term_en": "Rising volatility often comes with lower risk appetite or event shocks in the short term; falling volatility means markets are calmer.",
        "long_term_zh": "長期波動率與風險溢價、估值折現有關；需注意肥尾與波動聚集。",
        "long_term_en": "Long-run volatility links to risk premia and valuation discounting; watch fat tails and volatility clustering."
      },
      "key_terms": [
        {
          "term": "年化波動率",
          "label_zh": "年化波動率",
          "label_en": "Annualised volatility",
          "definition_zh": "日收益率標準差按交易日數年化。",
          "definition_en": "Daily return standard deviation annualised by trading days."
        }
      ],
      "technical_group": "volatility"
    },
    {
      "id": "technical-volume-oscillator",
      "slug": "volume-oscillator",
      "name_zh": "VO · 成交量震盪指標",
      "name_en": "VO · Volume Oscillator",
      "abbr": "VO",
      "title_zh": "VO · 成交量震盪指標",
      "title_en": "VO · Volume Oscillator",
      "subtitle_zh": "日線 · 成交量與資金流",
      "subtitle_en": "Daily · volume and money flow",
      "category": "technical",
      "technical_group": "volume",
      "sector_tags": [],
      "indicator_types": [
        "volume"
      ],
      "frequency": "daily",
      "definition_zh": "VO 衡量短期與長期成交量均線的差距，用於確認量能擴張或收縮。",
      "definition_en": "The Volume Oscillator measures the gap between short- and long-term volume averages to confirm volume expansion or contraction.",
      "inputs": [
        {
          "key": "short_volume_ma",
          "label_zh": "短期成交量均線",
          "label_en": "Short-term volume MA",
          "unit": "number",
          "placeholder_zh": "例如 120,000",
          "placeholder_en": "e.g. 120,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "long_volume_ma",
          "label_zh": "長期成交量均線",
          "label_en": "Long-term volume MA",
          "unit": "number",
          "placeholder_zh": "例如 100,000",
          "placeholder_en": "e.g. 100,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(short_volume_ma - long_volume_ma) / long_volume_ma * 100",
        "latex": "(short\\_volume\\_ma - long\\_volume\\_ma)  \\div  long\\_volume\\_ma  \\times  100",
        "logic_desc_zh": "以短期均量減長期均量，除以長期均量，再乘以 100。",
        "logic_desc_en": "Subtract long-term from short-term average volume, divide by long-term average volume, and multiply by 100.",
        "edge_cases_zh": "長期均量不可為零；均線期間需一致。",
        "edge_cases_en": "Long-term average volume must not be zero; periods must be consistent."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "日線",
          "成交量與資金流",
          "VO",
          "成交量",
          "短長期"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-volume-ratio",
          "technical-vpt"
        ]
      },
      "interpretation": {
        "standard_zh": "大於零代表短期量能高於長期；小於零代表收縮。",
        "standard_en": "Above zero means short-term volume exceeds long-term; below zero means contraction.",
        "short_term_zh": "VO 由負轉正短期可能代表量能擴張；由正轉負代表量能收縮。",
        "short_term_en": "VO turning positive can indicate short-term volume expansion; turning negative indicates contraction.",
        "long_term_zh": "長期 VO 與價格同向可確認趨勢；背離需留意。",
        "long_term_en": "A long-run VO aligned with price confirms trend; divergences need attention."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "VO",
          "label_zh": "成交量震盪指標",
          "label_en": "Volume Oscillator",
          "definition_zh": "VO 衡量短期與長期成交量均線的差距，用於確認量能擴張或收縮。",
          "definition_en": "The Volume Oscillator measures the gap between short- and long-term volume averages to confirm volume expansion or contraction."
        }
      ]
    },
    {
      "id": "technical-volume-profile",
      "slug": "volume-profile",
      "name_zh": "Volume Profile · 成交量分佈",
      "name_en": "Volume Profile",
      "abbr": "VP",
      "title_zh": "Volume Profile · 成交量分佈",
      "title_en": "Volume Profile",
      "subtitle_zh": "日線 · 成交量與資金流",
      "subtitle_en": "Daily · volume and money flow",
      "category": "technical",
      "technical_group": "volume",
      "sector_tags": [],
      "indicator_types": [
        "volume"
      ],
      "frequency": "daily",
      "definition_zh": "Volume Profile 按價格水平統計成交量，POC 是成交量最高的價格；此卡計算現價相對 POC 的距離。",
      "definition_en": "Volume Profile shows volume by price level; POC is the highest-volume price. This card calculates the distance of current price from POC.",
      "inputs": [
        {
          "key": "current_price",
          "label_zh": "現價",
          "label_en": "Current price",
          "unit": "currency",
          "placeholder_zh": "例如 105",
          "placeholder_en": "e.g. 105",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "poc_price",
          "label_zh": "高成交量節點價格",
          "label_en": "POC price",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(current_price - poc_price) / poc_price * 100",
        "latex": "(current\\_price - poc\\_price)  \\div  poc\\_price  \\times  100",
        "logic_desc_zh": "以現價減 POC 價格，除以 POC 價格，再乘以 100。",
        "logic_desc_en": "Subtract POC price from current price, divide by POC price, and multiply by 100.",
        "edge_cases_zh": "POC 價格不可為零；需使用同一交易時段與價格範圍。",
        "edge_cases_en": "POC price must not be zero; use the same session and price range."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "日線",
          "成交量與資金流",
          "Volume Profile",
          "POC",
          "支撐阻力"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-vwap",
          "technical-vwma"
        ]
      },
      "interpretation": {
        "standard_zh": "正數代表現價高於 POC，負數代表低於 POC；POC 常被視為支撐或阻力。",
        "standard_en": "Positive means price is above POC and negative means below; POC is often used as support or resistance.",
        "short_term_zh": "價格遠離 POC 短期可能出現回歸；突破 POC 可作方向參考。",
        "short_term_en": "A large distance from POC can mean short-term mean reversion; a POC breakout can indicate direction.",
        "long_term_zh": "長期需看價值區與成交量分佈的變化；POC 不是保證支撐。",
        "long_term_en": "Long-run analysis needs the value area and changing distribution; POC is not guaranteed support."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Volume Profile",
          "label_zh": "成交量分佈",
          "label_en": "Volume Profile",
          "definition_zh": "Volume Profile 按價格水平統計成交量，POC 是成交量最高的價格；此卡計算現價相對 POC 的距離。",
          "definition_en": "Volume Profile shows volume by price level; POC is the highest-volume price. This card calculates the distance of current price from POC."
        }
      ]
    },
    {
      "id": "technical-volume-ratio",
      "slug": "volume-ratio",
      "name_zh": "量比 · Volume ratio",
      "name_en": "Volume ratio",
      "abbr": "Volume ratio",
      "title_zh": "量比 · Volume ratio",
      "title_en": "Volume ratio",
      "subtitle_zh": "日線 · 成交量相對平均量",
      "subtitle_en": "Daily · volume relative to its average",
      "category": "technical",
      "sector_tags": [],
      "indicator_types": [
        "volume"
      ],
      "frequency": "daily",
      "definition_zh": "量比把當期成交量除以平均成交量，衡量交易活躍程度；亦稱 RVOL。",
      "definition_en": "Volume ratio divides current volume by average volume to measure trading activity relative to normal; also known as RVOL.",
      "inputs": [
        {
          "key": "current_volume",
          "label_zh": "當期成交量",
          "label_en": "Current volume",
          "unit": "number",
          "placeholder_zh": "例如 2,000,000",
          "placeholder_en": "e.g. 2,000,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "average_volume",
          "label_zh": "平均成交量",
          "label_en": "Average volume",
          "unit": "number",
          "placeholder_zh": "例如 1,000,000",
          "placeholder_en": "e.g. 1,000,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "current_volume / average_volume",
        "latex": "current\\_volume  \\div  average\\_volume",
        "logic_desc_zh": "以當期成交量除以平均成交量。",
        "logic_desc_en": "Divide current volume by average volume.",
        "edge_cases_zh": "平均成交量不可為零；成交量口徑需區分股數與手數，且需同一交易時段。",
        "edge_cases_en": "Average volume must not be zero; confirm the unit of volume and use the same trading session."
      },
      "output": {
        "unit": "times",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "日線",
          "成交量",
          "量比",
          "RVOL",
          "Relative Volume",
          "相對成交量"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-roc",
          "technical-sma"
        ]
      },
      "version": "1.0",
      "status": "active",
      "interpretation": {
        "standard_zh": "以 1 為平均基準：低於 1 成交較淡，1–1.5 為正常，1.5 以上放大，2 以上常視為顯著放量。",
        "standard_en": "A ratio near 1 is average: below 1 is quiet, 1–1.5 is normal, above 1.5 is elevated, and above 2 is often considered a significant volume surge.",
        "short_term_zh": "放量上漲短期可能確認突破；放量下跌可能表示拋售；縮量則代表觀望。",
        "short_term_en": "A high-volume rise can quickly confirm a breakout; a high-volume fall can signal selling; light volume suggests caution.",
        "long_term_zh": "長期量能趨勢可輔助判斷資金參與度，但需配合價格結構。",
        "long_term_en": "Long-run volume trends can help gauge participation, but need price structure for context."
      },
      "technical_group": "volume",
      "signal_guide": [
        {
          "title_zh": "量能門檻",
          "title_en": "Volume thresholds",
          "points": [
            {
              "point_zh": "量比 > 1.5～2 為放量，< 0.5～0.8 為縮量；放量突破偏有效，放量滯漲偏警訊。",
              "point_en": "A volume ratio above 1.5–2 is expansion and below 0.5–0.8 contraction; expansion on a breakout is constructive, expansion with stalling price is a warning."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-vortex",
      "slug": "vortex",
      "name_zh": "Vortex · 渦流指標",
      "name_en": "Vortex",
      "abbr": "Vortex",
      "title_zh": "Vortex · 渦流指標",
      "title_en": "Vortex",
      "subtitle_zh": "日線 · 趨勢與均線",
      "subtitle_en": "Daily · trend and moving averages",
      "category": "technical",
      "technical_group": "trend",
      "sector_tags": [],
      "indicator_types": [
        "trend"
      ],
      "frequency": "daily",
      "definition_zh": "Vortex 以正負方向移動與真實波幅計算 VI+ 與 VI−，判斷趨勢方向與反轉。",
      "definition_en": "Vortex uses positive and negative directional movement with true range to calculate VI+ and VI− for trend direction and reversals.",
      "inputs": [
        {
          "key": "plus_vm",
          "label_zh": "+VM 累加",
          "label_en": "Positive VM sum",
          "unit": "currency",
          "placeholder_zh": "例如 120",
          "placeholder_en": "e.g. 120",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "minus_vm",
          "label_zh": "−VM 累加",
          "label_en": "Negative VM sum",
          "unit": "currency",
          "placeholder_zh": "例如 80",
          "placeholder_en": "e.g. 80",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "true_range",
          "label_zh": "真實波幅累加",
          "label_en": "True range sum",
          "unit": "currency",
          "placeholder_zh": "例如 200",
          "placeholder_en": "e.g. 200",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(plus_vm - minus_vm) / true_range",
        "latex": "(plus\\_vm - minus\\_vm)  \\div  true\\_range",
        "logic_desc_zh": "以正、負 VM 累加的差，除以真實波幅累加。",
        "logic_desc_en": "Divide the difference between positive and negative VM sums by the true range sum.",
        "edge_cases_zh": "真實波幅累加不可為零；正負 VM 需使用同一期間。",
        "edge_cases_en": "The true range sum must not be zero; positive and negative VM must use the same period."
      },
      "output": {
        "unit": "number",
        "precision": 3
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "日線",
          "趨勢與均線",
          "Vortex",
          "VI+",
          "VI−"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-adx-dmi",
          "technical-sar"
        ]
      },
      "interpretation": {
        "standard_zh": "差值為正且上升代表上升趨勢較強；轉負或由高位回落可能代表反轉。",
        "standard_en": "A positive and rising spread suggests an uptrend; turning negative or falling from a high may indicate a reversal.",
        "short_term_zh": "差值穿越零軸短期可能提供方向轉換訊號；波動放大時需降低敏感度。",
        "short_term_en": "A zero-line cross can provide a short-term direction change; reduce sensitivity when volatility expands.",
        "long_term_zh": "長期 V I 差值持續為正代表買方主導；長期為負代表賣方主導。",
        "long_term_en": "A persistently positive spread indicates buyer dominance; a negative one indicates seller dominance."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Vortex",
          "label_zh": "渦流指標",
          "label_en": "Vortex",
          "definition_zh": "Vortex 以正負方向移動與真實波幅計算 VI+ 與 VI−，判斷趨勢方向與反轉。",
          "definition_en": "Vortex uses positive and negative directional movement with true range to calculate VI+ and VI− for trend direction and reversals."
        }
      ],
      "signal_guide": [
        {
          "title_zh": "趨勢交叉",
          "title_en": "Trend crossover",
          "points": [
            {
              "point_zh": "Vortex 兩線交叉確認趨勢方向與反轉；差值由負轉正偏多。",
              "point_en": "A Vortex line crossover confirms trend direction and reversal; a spread turning positive is bullish."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-vpt",
      "slug": "vpt",
      "name_zh": "VPT · 價量趨勢",
      "name_en": "VPT · Volume Price Trend",
      "abbr": "VPT",
      "title_zh": "VPT · 價量趨勢",
      "title_en": "VPT · Volume Price Trend",
      "subtitle_zh": "日線 · 成交量與資金流",
      "subtitle_en": "Daily · volume and money flow",
      "category": "technical",
      "technical_group": "volume",
      "sector_tags": [],
      "indicator_types": [
        "volume"
      ],
      "frequency": "daily",
      "definition_zh": "VPT 以成交量乘以價格變化率累加，衡量量價動能。",
      "definition_en": "VPT accumulates volume multiplied by price-change percentage to measure volume-price momentum.",
      "inputs": [
        {
          "key": "previous_vpt",
          "label_zh": "前期 VPT",
          "label_en": "Previous VPT",
          "unit": "number",
          "placeholder_zh": "例如 1,000",
          "placeholder_en": "e.g. 1,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "volume",
          "label_zh": "本期成交量",
          "label_en": "Current volume",
          "unit": "number",
          "placeholder_zh": "例如 200,000",
          "placeholder_en": "e.g. 200,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "price_change_pct",
          "label_zh": "價格變化率",
          "label_en": "Price change percentage",
          "unit": "percent",
          "placeholder_zh": "例如 2",
          "placeholder_en": "e.g. 2",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "previous_vpt + volume * price_change_pct / 100",
        "latex": "previous\\_vpt + volume  \\times  price\\_change\\_pct  \\div  100",
        "logic_desc_zh": "以前期 VPT 加上成交量乘價格變化率（以小數計）。",
        "logic_desc_en": "Add volume times the price-change percentage (as a decimal) to the previous VPT.",
        "edge_cases_zh": "成交量與價格變化需同一期間；價格變化率以百分點輸入。",
        "edge_cases_en": "Volume and price change must use the same period; the percentage is entered in percentage points."
      },
      "output": {
        "unit": "number",
        "precision": 0
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "日線",
          "成交量與資金流",
          "VPT",
          "量價",
          "累積"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-obv",
          "technical-mfi"
        ]
      },
      "interpretation": {
        "standard_zh": "VPT 上升代表量價動能改善；與價格背離需留意。",
        "standard_en": "Rising VPT indicates improving volume-price momentum; watch for divergence with price.",
        "short_term_zh": "VPT 快速上升短期可能確認趨勢；下降代表量價動能減弱。",
        "short_term_en": "A rapid VPT rise can confirm a short-term trend; a decline means fading momentum.",
        "long_term_zh": "長期 VPT 與價格同向較健康；背離可能預警反轉。",
        "long_term_en": "A long-run VPT aligned with price is healthier; divergence can warn of reversal."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "VPT",
          "label_zh": "價量趨勢",
          "label_en": "Volume Price Trend",
          "definition_zh": "VPT 以成交量乘以價格變化率累加，衡量量價動能。",
          "definition_en": "VPT accumulates volume multiplied by price-change percentage to measure volume-price momentum."
        }
      ],
      "signal_guide": [
        {
          "title_zh": "量價趨勢",
          "title_en": "Volume-price trend",
          "points": [
            {
              "point_zh": "VPT 與價格同向確認量價趨勢；與價格背離時提示內部動能轉弱。",
              "point_en": "VPT moving with price confirms volume-price trend; divergence from price signals weakening internal momentum."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-vwap",
      "slug": "vwap",
      "name_zh": "VWAP · 成交量加權平均價",
      "name_en": "VWAP · Volume Weighted Average Price",
      "abbr": "VWAP",
      "title_zh": "VWAP · 成交量加權平均價",
      "title_en": "VWAP · Volume Weighted Average Price",
      "subtitle_zh": "日線 · 成交量與資金流",
      "subtitle_en": "Daily · volume and money flow",
      "category": "technical",
      "technical_group": "volume",
      "sector_tags": [],
      "indicator_types": [
        "volume"
      ],
      "frequency": "daily",
      "definition_zh": "VWAP 以成交量加權計算平均價格，常作為日內交易的參考基準。",
      "definition_en": "VWAP weights average price by volume and is commonly used as an intraday reference.",
      "inputs": [
        {
          "key": "price_volume_sum",
          "label_zh": "價格×成交量總和",
          "label_en": "Price-volume sum",
          "unit": "number",
          "placeholder_zh": "例如 10,000,000",
          "placeholder_en": "e.g. 10,000,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "volume_sum",
          "label_zh": "成交量總和",
          "label_en": "Volume sum",
          "unit": "number",
          "placeholder_zh": "例如 100,000",
          "placeholder_en": "e.g. 100,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "price_volume_sum / volume_sum",
        "latex": "price\\_volume\\_sum  \\div  volume\\_sum",
        "logic_desc_zh": "以價格乘成交量的總和除以成交量總和。",
        "logic_desc_en": "Divide the sum of price times volume by total volume.",
        "edge_cases_zh": "成交量總和不可為零；價格與成交量需使用同一時段。",
        "edge_cases_en": "Volume sum must not be zero; price and volume must use the same session."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "日線",
          "成交量與資金流",
          "VWAP",
          "成交量",
          "均價"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-vwma",
          "technical-sma"
        ]
      },
      "interpretation": {
        "standard_zh": "價格在 VWAP 上方代表買方平均成本較低；下方代表賣方壓力。",
        "standard_en": "Price above VWAP suggests buyers average below current price; below VWAP suggests selling pressure.",
        "short_term_zh": "價格穿越 VWAP 短期可能代表日內強弱轉換。",
        "short_term_en": "A VWAP cross can indicate a short-term intraday strength shift.",
        "long_term_zh": "長期 VWAP 需按時段重置；不同窗口需使用不同數據。",
        "long_term_en": "Long-run VWAP resets by session; different windows need different data."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "VWAP",
          "label_zh": "成交量加權平均價",
          "label_en": "Volume Weighted Average Price",
          "definition_zh": "VWAP 以成交量加權計算平均價格，常作為日內交易的參考基準。",
          "definition_en": "VWAP weights average price by volume and is commonly used as an intraday reference."
        }
      ],
      "signal_guide": [
        {
          "title_zh": "日內強弱",
          "title_en": "Intraday strength",
          "points": [
            {
              "point_zh": "價格站上 VWAP 偏多方控盤，跌破偏空方控盤；日內回踩 VWAP 不破為支撐確認。",
              "point_en": "Price above VWAP is bullish control and below it bearish; an intraday retest of VWAP that holds confirms support."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-vwma",
      "slug": "vwma",
      "name_zh": "VWMA · 成交量加權移動平均",
      "name_en": "VWMA · Volume Weighted Moving Average",
      "abbr": "VWMA",
      "title_zh": "VWMA · 成交量加權移動平均",
      "title_en": "VWMA · Volume Weighted Moving Average",
      "subtitle_zh": "日線 · 成交量與資金流",
      "subtitle_en": "Daily · volume and money flow",
      "category": "technical",
      "technical_group": "volume",
      "sector_tags": [],
      "indicator_types": [
        "volume"
      ],
      "frequency": "daily",
      "definition_zh": "VWMA 是移動視窗版本的成交量加權平均價，用於確認趨勢。",
      "definition_en": "VWMA is the rolling-window version of volume-weighted average price and is used to confirm trends.",
      "inputs": [
        {
          "key": "price_volume_sum",
          "label_zh": "視窗內價格×成交量總和",
          "label_en": "Window price-volume sum",
          "unit": "number",
          "placeholder_zh": "例如 10,000,000",
          "placeholder_en": "e.g. 10,000,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "volume_sum",
          "label_zh": "視窗內成交量總和",
          "label_en": "Window volume sum",
          "unit": "number",
          "placeholder_zh": "例如 100,000",
          "placeholder_en": "e.g. 100,000",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "price_volume_sum / volume_sum",
        "latex": "price\\_volume\\_sum  \\div  volume\\_sum",
        "logic_desc_zh": "以視窗內的價格乘成交量總和除以成交量總和。",
        "logic_desc_en": "Divide the window sum of price times volume by window volume.",
        "edge_cases_zh": "成交量總和不可為零；視窗需一致。",
        "edge_cases_en": "Volume sum must not be zero; the window must be consistent."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "bars",
        "tags": [
          "日線",
          "成交量與資金流",
          "VWMA",
          "成交量",
          "均線"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-vwap",
          "technical-sma"
        ]
      },
      "interpretation": {
        "standard_zh": "價格在 VWMA 上方代表量價平均支撐；下方代表壓力。",
        "standard_en": "Price above VWMA suggests volume-weighted support; below VWMA suggests resistance.",
        "short_term_zh": "VWMA 轉向短期可能確認量能趨勢。",
        "short_term_en": "A VWMA turn can confirm short-term volume-weighted trend.",
        "long_term_zh": "長期 VWMA 與價格同向代表趨勢健康；背離需留意。",
        "long_term_en": "A long-run VWMA aligned with price is healthier; divergences need attention."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "VWMA",
          "label_zh": "成交量加權移動平均",
          "label_en": "Volume Weighted Moving Average",
          "definition_zh": "VWMA 是移動視窗版本的成交量加權平均價，用於確認趨勢。",
          "definition_en": "VWMA is the rolling-window version of volume-weighted average price and is used to confirm trends."
        }
      ]
    },
    {
      "id": "technical-williams-r",
      "slug": "williams-r",
      "name_zh": "Williams %R · 威廉指標",
      "name_en": "Williams %R",
      "abbr": "Williams %R",
      "title_zh": "Williams %R · 威廉指標",
      "title_en": "Williams %R",
      "subtitle_zh": "日線 · 動量與震盪",
      "subtitle_en": "Daily · momentum and oscillators",
      "category": "technical",
      "technical_group": "momentum",
      "sector_tags": [],
      "indicator_types": [
        "momentum"
      ],
      "frequency": "daily",
      "definition_zh": "Williams %R 衡量收盤價相對期間高低區間的位置，方向與隨機指標相反。",
      "definition_en": "Williams %R measures the close within the period high-low range and moves inversely to the stochastic oscillator.",
      "inputs": [
        {
          "key": "highest_high",
          "label_zh": "期間最高價",
          "label_en": "Highest high",
          "unit": "currency",
          "placeholder_zh": "例如 110",
          "placeholder_en": "e.g. 110",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "lowest_low",
          "label_zh": "期間最低價",
          "label_en": "Lowest low",
          "unit": "currency",
          "placeholder_zh": "例如 90",
          "placeholder_en": "e.g. 90",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "close",
          "label_zh": "收盤價",
          "label_en": "Close",
          "unit": "currency",
          "placeholder_zh": "例如 95",
          "placeholder_en": "e.g. 95",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(highest_high - close) / (highest_high - lowest_low) * -100",
        "latex": "(highest\\_high - close)  \\div  (highest\\_high - lowest\\_low)  \\times  -100",
        "logic_desc_zh": "以最高價減收盤，除以高低區間，再乘以 −100。",
        "logic_desc_en": "Subtract the close from the highest high, divide by the high-low range, and multiply by -100.",
        "edge_cases_zh": "最高價必須高於最低價；期間需一致。",
        "edge_cases_en": "The highest high must exceed the lowest low; periods must be consistent."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "flow",
        "tags": [
          "日線",
          "動量與震盪",
          "Williams %R",
          "超買超賣"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-stochastic-k",
          "technical-rsi"
        ]
      },
      "interpretation": {
        "standard_zh": "高於 −20 視為超買，低於 −80 視為超賣。",
        "standard_en": "Above -20 is overbought and below -80 oversold.",
        "short_term_zh": "由超買區回落短期可能轉弱；由超賣區回升可能轉強。",
        "short_term_en": "Turning down from overbought can weaken short term; turning up from oversold can strengthen.",
        "long_term_zh": "長期極端讀數需配合趨勢；強趨勢中可能長時間停留在極端區。",
        "long_term_en": "Long-run extremes need trend context; strong trends can stay extreme for extended periods."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "Williams %R",
          "label_zh": "威廉指標",
          "label_en": "Williams %R",
          "definition_zh": "Williams %R 衡量收盤價相對期間高低區間的位置，方向與隨機指標相反。",
          "definition_en": "Williams %R measures the close within the period high-low range and moves inversely to the stochastic oscillator."
        }
      ],
      "signal_guide": [
        {
          "title_zh": "超買／超賣",
          "title_en": "Overbought / oversold",
          "points": [
            {
              "point_zh": "高於 -20 為超買，低於 -80 為超賣；方向與隨機指標相反。",
              "point_en": "Above -20 is overbought and below -80 oversold; it moves inversely to the stochastic oscillator."
            }
          ]
        }
      ]
    },
    {
      "id": "technical-wma",
      "slug": "wma",
      "name_zh": "WMA · 加權移動平均",
      "name_en": "WMA · Weighted Moving Average",
      "abbr": "WMA",
      "title_zh": "WMA · 加權移動平均",
      "title_en": "WMA · Weighted Moving Average",
      "subtitle_zh": "日線 · 趨勢與均線",
      "subtitle_en": "Daily · trend and moving averages",
      "category": "technical",
      "technical_group": "trend",
      "sector_tags": [],
      "indicator_types": [
        "trend"
      ],
      "frequency": "daily",
      "definition_zh": "WMA 對各期價格給予線性遞增權重，近期價格權重較高，較 SMA 更敏感。",
      "definition_en": "WMA applies linearly increasing weights to prices, giving recent prices more weight and making it more responsive than SMA.",
      "inputs": [
        {
          "key": "weighted_price_sum",
          "label_zh": "價格×權重總和",
          "label_en": "Weighted price sum",
          "unit": "number",
          "placeholder_zh": "例如 1,050",
          "placeholder_en": "e.g. 1,050",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        },
        {
          "key": "weight_sum",
          "label_zh": "權重總和",
          "label_en": "Weight sum",
          "unit": "number",
          "placeholder_zh": "例如 10",
          "placeholder_en": "e.g. 10",
          "required": true,
          "step": "any",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "weighted_price_sum / weight_sum",
        "latex": "weighted\\_price\\_sum  \\div  weight\\_sum",
        "logic_desc_zh": "以價格乘權重的總和，除以權重總和。",
        "logic_desc_en": "Divide the sum of price times weight by the total weight.",
        "edge_cases_zh": "權重總和不可為零；權重與價格需使用同一期間。",
        "edge_cases_en": "The weight sum must not be zero; weights and prices must use the same period."
      },
      "output": {
        "unit": "currency",
        "precision": 2,
        "currency": "USD"
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "trend",
        "tags": [
          "日線",
          "趨勢與均線",
          "WMA",
          "加權均線"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-sma",
          "technical-hma"
        ]
      },
      "interpretation": {
        "standard_zh": "價格在 WMA 上方代表短期平均成本向上；下方代表向下。",
        "standard_en": "Price above WMA suggests the short-term average is rising; below it suggests the opposite.",
        "short_term_zh": "WMA 轉向通常比 SMA 更早，但假訊號也更多。",
        "short_term_en": "WMA turns earlier than SMA, but can produce more false signals.",
        "long_term_zh": "長期 WMA 與價格方向一致時趨勢較可信；均線交叉可作參考。",
        "long_term_en": "A long-run WMA aligned with price makes the trend more reliable; crosses can be used as reference."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "WMA",
          "label_zh": "加權移動平均",
          "label_en": "Weighted Moving Average",
          "definition_zh": "WMA 對各期價格給予線性遞增權重，近期價格權重較高，較 SMA 更敏感。",
          "definition_en": "WMA applies linearly increasing weights to prices, giving recent prices more weight and making it more responsive than SMA."
        }
      ]
    },
    {
      "id": "technical-zigzag",
      "slug": "zigzag",
      "name_zh": "ZigZag · 之字轉向",
      "name_en": "ZigZag",
      "abbr": "ZigZag",
      "title_zh": "ZigZag · 之字轉向",
      "title_en": "ZigZag",
      "subtitle_zh": "日線 · 綜合與其他",
      "subtitle_en": "Daily · composite and miscellaneous",
      "category": "technical",
      "technical_group": "composite",
      "sector_tags": [],
      "indicator_types": [
        "composite"
      ],
      "frequency": "daily",
      "definition_zh": "ZigZag 過濾小波動，只保留超過設定閾值的轉折點；此卡計算兩個轉折點之間的幅度。",
      "definition_en": "ZigZag filters small moves and keeps only turns above a threshold; this card calculates the move between two pivots.",
      "inputs": [
        {
          "key": "current_pivot",
          "label_zh": "本期轉折價",
          "label_en": "Current pivot",
          "unit": "currency",
          "placeholder_zh": "例如 110",
          "placeholder_en": "e.g. 110",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        },
        {
          "key": "previous_pivot",
          "label_zh": "前期轉折價",
          "label_en": "Previous pivot",
          "unit": "currency",
          "placeholder_zh": "例如 100",
          "placeholder_en": "e.g. 100",
          "required": true,
          "step": "0.01",
          "input_mode": "decimal"
        }
      ],
      "formula": {
        "expression": "(current_pivot - previous_pivot) / previous_pivot * 100",
        "latex": "(current\\_pivot - previous\\_pivot)  \\div  previous\\_pivot  \\times  100",
        "logic_desc_zh": "以本期轉折價減前期轉折價，除以前期轉折價，再乘以 100。",
        "logic_desc_en": "Subtract previous from current pivot, divide by previous pivot, and multiply by 100.",
        "edge_cases_zh": "前期轉折價不可為零；轉折需按設定百分比確認。",
        "edge_cases_en": "Previous pivot must not be zero; turns must be confirmed by the chosen percentage threshold."
      },
      "output": {
        "unit": "percent",
        "precision": 2
      },
      "accounting_notes": {
        "standards": [
          "市場數據口徑"
        ],
        "adjustment_zh": "技術指標以價格與成交量序列為基礎；不同資料源的復權、交易時段與停牌處理會影響結果。",
        "adjustment_en": "Technical indicators depend on the price and volume series; adjusted prices, trading sessions, and suspensions can change the result."
      },
      "ui": {
        "thumbnail_type": "grid",
        "tags": [
          "日線",
          "綜合與其他",
          "ZigZag",
          "轉折",
          "趨勢結構"
        ]
      },
      "relations": {
        "macro_factors": [],
        "related_indicators": [
          "technical-fibonacci-retracement",
          "technical-donchian"
        ]
      },
      "interpretation": {
        "standard_zh": "正數代表上行轉折，負數代表下行轉折；閾值過低會增加假轉折。",
        "standard_en": "Positive means an upward swing and negative a downward swing; too low a threshold creates more false turns.",
        "short_term_zh": "新轉折確認短期可能代表波段的開始；需等閾值達成才確認。",
        "short_term_en": "A confirmed new turn can mark the start of a short-term swing; wait for the threshold.",
        "long_term_zh": "長期用於識別大級別趨勢結構；不應用於精確預測。",
        "long_term_en": "Long-run use identifies major trend structure; it is not for precise forecasting."
      },
      "version": "1.0",
      "status": "active",
      "key_terms": [
        {
          "term": "ZigZag",
          "label_zh": "之字轉向",
          "label_en": "ZigZag",
          "definition_zh": "ZigZag 過濾小波動，只保留超過設定閾值的轉折點；此卡計算兩個轉折點之間的幅度。",
          "definition_en": "ZigZag filters small moves and keeps only turns above a threshold; this card calculates the move between two pivots."
        }
      ],
      "signal_guide": [
        {
          "title_zh": "趨勢結構",
          "title_en": "Trend structure",
          "points": [
            {
              "point_zh": "ZigZag 用於確認大級別轉折點與趨勢結構，過濾小波動；閾值過低會增加假轉折。",
              "point_en": "ZigZag confirms major turns and trend structure while filtering noise; too low a threshold adds false turns."
            },
            {
              "point_zh": "價格創新高但量能或寬度未確認時，需留意假突破與結構轉弱。",
              "point_en": "A new high without volume or breadth confirmation needs watching for false breakouts and weakening structure."
            }
          ]
        }
      ]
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
  ],
  "data_sources": [
    {
      "id": "cn-nbs",
      "region_zh": "中國",
      "region_en": "China",
      "name_zh": "國家統計局",
      "name_en": "National Bureau of Statistics of China",
      "url": "https://www.stats.gov.cn/",
      "note_zh": "CPI、PPI、PMI、GDP 等官方統計",
      "note_en": "Official CPI, PPI, PMI, and GDP statistics",
      "categories": [
        "macro"
      ]
    },
    {
      "id": "cn-pboc",
      "region_zh": "中國",
      "region_en": "China",
      "name_zh": "中國人民銀行",
      "name_en": "People's Bank of China",
      "url": "https://www.pbc.gov.cn/",
      "note_zh": "M1、M2、政策利率與外匯儲備",
      "note_en": "M1, M2, policy rates, and foreign reserves",
      "categories": [
        "macro",
        "sector"
      ]
    },
    {
      "id": "cn-mof",
      "region_zh": "中國",
      "region_en": "China",
      "name_zh": "財政部",
      "name_en": "Ministry of Finance of China",
      "url": "https://www.mof.gov.cn/",
      "note_zh": "國債收益率、財政收支與政府債務",
      "note_en": "Treasury yields, fiscal accounts, and government debt",
      "categories": [
        "macro",
        "valuation"
      ]
    },
    {
      "id": "cn-nfra",
      "region_zh": "中國",
      "region_en": "China",
      "name_zh": "國家金融監督管理總局",
      "name_en": "National Financial Regulatory Administration",
      "url": "https://www.nfra.gov.cn/",
      "note_zh": "銀行業監管與行業風險資料",
      "note_en": "Banking regulation and sector risk data",
      "categories": [
        "sector"
      ]
    },
    {
      "id": "cn-sse",
      "region_zh": "中國",
      "region_en": "China",
      "name_zh": "上海證券交易所",
      "name_en": "Shanghai Stock Exchange",
      "url": "https://www.sse.com.cn/",
      "note_zh": "上市公司公告、財務與市場資料",
      "note_en": "Listed-company disclosures, financials, and market data",
      "categories": [
        "general",
        "valuation",
        "sector",
        "technical"
      ]
    },
    {
      "id": "cn-szse",
      "region_zh": "中國",
      "region_en": "China",
      "name_zh": "深圳證券交易所",
      "name_en": "Shenzhen Stock Exchange",
      "url": "https://www.szse.cn/",
      "note_zh": "上市公司公告、財務與市場資料",
      "note_en": "Listed-company disclosures, financials, and market data",
      "categories": [
        "general",
        "valuation",
        "sector",
        "technical"
      ]
    },
    {
      "id": "cninfo",
      "region_zh": "中國",
      "region_en": "China",
      "name_zh": "巨潮資訊網",
      "name_en": "CNINFO",
      "url": "http://www.cninfo.com.cn/",
      "note_zh": "上市公司定期報告與公告",
      "note_en": "Listed-company periodic reports and announcements",
      "categories": [
        "general",
        "valuation",
        "sector"
      ]
    },
    {
      "id": "hk-hkex",
      "region_zh": "香港",
      "region_en": "Hong Kong",
      "name_zh": "香港交易所",
      "name_en": "Hong Kong Exchanges and Clearing",
      "url": "https://www.hkex.com.hk/",
      "note_zh": "上市公司公告、財務與市場資料",
      "note_en": "Listed-company disclosures, financials, and market data",
      "categories": [
        "general",
        "valuation",
        "sector",
        "technical"
      ]
    },
    {
      "id": "us-sec",
      "region_zh": "美國",
      "region_en": "United States",
      "name_zh": "美國證券交易委員會 EDGAR",
      "name_en": "U.S. SEC EDGAR",
      "url": "https://www.sec.gov/edgar/search/",
      "note_zh": "美國上市公司年報、季報與申報文件",
      "note_en": "U.S. listed-company annual and quarterly filings",
      "categories": [
        "general",
        "valuation",
        "sector"
      ]
    },
    {
      "id": "us-bls",
      "region_zh": "美國",
      "region_en": "United States",
      "name_zh": "美國勞工統計局",
      "name_en": "U.S. Bureau of Labor Statistics",
      "url": "https://www.bls.gov/",
      "note_zh": "CPI、PPI、就業與薪資數據",
      "note_en": "CPI, PPI, employment, and wage data",
      "categories": [
        "macro"
      ]
    },
    {
      "id": "us-bea",
      "region_zh": "美國",
      "region_en": "United States",
      "name_zh": "美國經濟分析局",
      "name_en": "U.S. Bureau of Economic Analysis",
      "url": "https://www.bea.gov/",
      "note_zh": "GDP、國民收入與消費數據",
      "note_en": "GDP, national income, and consumption data",
      "categories": [
        "macro"
      ]
    },
    {
      "id": "us-fed",
      "region_zh": "美國",
      "region_en": "United States",
      "name_zh": "美國聯邦儲備局資料",
      "name_en": "Federal Reserve Board data",
      "url": "https://www.federalreserve.gov/data.htm",
      "note_zh": "M1、M2、利率、收益率曲線與金融帳戶；FRED 亦提供相同系列",
      "note_en": "M1, M2, rates, yield curves, and financial accounts; FRED also carries the same series",
      "categories": [
        "macro",
        "sector",
        "valuation"
      ]
    },
    {
      "id": "eu-eurostat",
      "region_zh": "歐盟",
      "region_en": "European Union",
      "name_zh": "歐盟統計局",
      "name_en": "Eurostat",
      "url": "https://ec.europa.eu/eurostat",
      "note_zh": "歐元區通脹、GDP 與勞動市場",
      "note_en": "Euro-area inflation, GDP, and labour-market data",
      "categories": [
        "macro"
      ]
    },
    {
      "id": "eu-ecb",
      "region_zh": "歐盟",
      "region_en": "European Union",
      "name_zh": "歐洲中央銀行",
      "name_en": "European Central Bank",
      "url": "https://www.ecb.europa.eu/",
      "note_zh": "歐元區貨幣總量、政策利率與金融穩定",
      "note_en": "Euro-area monetary aggregates, policy rates, and financial stability",
      "categories": [
        "macro",
        "sector",
        "valuation"
      ]
    },
    {
      "id": "eu-eba",
      "region_zh": "歐盟",
      "region_en": "European Union",
      "name_zh": "歐洲銀行管理局",
      "name_en": "European Banking Authority",
      "url": "https://www.eba.europa.eu/",
      "note_zh": "歐洲銀行資本、流動性與風險資料",
      "note_en": "European bank capital, liquidity, and risk data",
      "categories": [
        "sector"
      ]
    },
    {
      "id": "jp-stats",
      "region_zh": "日本",
      "region_en": "Japan",
      "name_zh": "日本總務省統計局",
      "name_en": "Statistics Bureau of Japan",
      "url": "https://www.stat.go.jp/english/",
      "note_zh": "CPI、人口與家庭調查",
      "note_en": "CPI, population, and household surveys",
      "categories": [
        "macro"
      ]
    },
    {
      "id": "jp-boj",
      "region_zh": "日本",
      "region_en": "Japan",
      "name_zh": "日本銀行",
      "name_en": "Bank of Japan",
      "url": "https://www.boj.or.jp/en/",
      "note_zh": "貨幣總量、政策利率與金融市場",
      "note_en": "Monetary aggregates, policy rates, and financial markets",
      "categories": [
        "macro",
        "sector",
        "valuation"
      ]
    },
    {
      "id": "jp-fsa",
      "region_zh": "日本",
      "region_en": "Japan",
      "name_zh": "日本金融廳",
      "name_en": "Japan Financial Services Agency",
      "url": "https://www.fsa.go.jp/en/",
      "note_zh": "日本金融機構監管與披露",
      "note_en": "Japanese financial-institution regulation and disclosure",
      "categories": [
        "sector"
      ]
    },
    {
      "id": "intl-imf",
      "region_zh": "國際",
      "region_en": "International",
      "name_zh": "國際貨幣基金組織 IFS",
      "name_en": "IMF International Financial Statistics",
      "url": "https://data.imf.org/",
      "note_zh": "跨國貨幣、利率、匯率與宏觀數據",
      "note_en": "Cross-country monetary, rate, exchange-rate, and macro data",
      "categories": [
        "macro",
        "valuation"
      ]
    },
    {
      "id": "intl-worldbank",
      "region_zh": "國際",
      "region_en": "International",
      "name_zh": "世界銀行",
      "name_en": "World Bank",
      "url": "https://data.worldbank.org/",
      "note_zh": "跨國發展、人口與經濟指標",
      "note_en": "Cross-country development, population, and economic indicators",
      "categories": [
        "macro"
      ]
    },
    {
      "id": "intl-oecd",
      "region_zh": "國際",
      "region_en": "International",
      "name_zh": "經濟合作暨發展組織",
      "name_en": "OECD",
      "url": "https://data.oecd.org/",
      "note_zh": "成員國宏觀、貿易與金融指標",
      "note_en": "Member-country macro, trade, and financial indicators",
      "categories": [
        "macro"
      ]
    },
    {
      "id": "intl-bis",
      "region_zh": "國際",
      "region_en": "International",
      "name_zh": "國際清算銀行",
      "name_en": "Bank for International Settlements",
      "url": "https://www.bis.org/statistics/",
      "note_zh": "銀行業、跨境信貸、利率與金融穩定",
      "note_en": "Banking, cross-border lending, rates, and financial stability",
      "categories": [
        "macro",
        "sector"
      ]
    },
    {
      "id": "yahoo-finance",
      "region_zh": "市場數據",
      "region_en": "Market data",
      "name_zh": "Yahoo Finance",
      "name_en": "Yahoo Finance",
      "url": "https://finance.yahoo.com/",
      "note_zh": "上市價格、成交量與估值倍數",
      "note_en": "Listed prices, volume, and valuation multiples",
      "categories": [
        "valuation",
        "technical"
      ]
    },
    {
      "id": "stooq",
      "region_zh": "市場數據",
      "region_en": "Market data",
      "name_zh": "Stooq",
      "name_en": "Stooq",
      "url": "https://stooq.com/",
      "note_zh": "跨市場歷史價格與成交量",
      "note_en": "Cross-market historical prices and volume",
      "categories": [
        "valuation",
        "technical"
      ]
    },
    {
      "id": "alpha-vantage",
      "region_zh": "市場數據",
      "region_en": "Market data",
      "name_zh": "Alpha Vantage",
      "name_en": "Alpha Vantage",
      "url": "https://www.alphavantage.co/",
      "note_zh": "OHLCV、技術指標與市場數據 API",
      "note_en": "OHLCV, technical indicators, and market-data API",
      "categories": [
        "technical"
      ]
    },
    {
      "id": "uk-companies-house",
      "region_zh": "英國",
      "region_en": "United Kingdom",
      "name_zh": "英國公司註冊處",
      "name_en": "UK Companies House",
      "url": "https://find-and-update.company-information.service.gov.uk/",
      "note_zh": "英國公司財報與股權文件",
      "note_en": "UK company accounts and ownership filings",
      "categories": [
        "general",
        "sector",
        "valuation"
      ]
    }
  ]
};
})(window);
