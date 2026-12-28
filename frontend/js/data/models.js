(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};
  var models = [
  {
    "id": "model-morningstar-quantitative-economic-moat",
    "slug": "morningstar-quantitative-economic-moat",
    "order": 1,
    "name_zh": "Morningstar 量化經濟護城河評級",
    "name_en": "Morningstar Quantitative Economic Moat Rating",
    "provider_zh": "Morningstar",
    "provider_en": "Morningstar",
    "category_zh": "經濟護城河",
    "category_en": "Economic moat",
    "output_zh": "Wide／Narrow／None",
    "output_en": "Wide / Narrow / None",
    "summary_zh": "以量化演算法估計 Morningstar 分析師會給予的經濟護城河評級，輸出 Wide、Narrow 或 None，用於把護城河概念轉成可排序的分類。",
    "summary_en": "A quantitative algorithm estimates the economic moat rating a Morningstar analyst would assign and outputs Wide, Narrow, or None.",
    "methodology_zh": "以可觀察的財務與市場特徵估計企業被分析師評為 Wide Moat 的機率。官方文件把 Narrow 定義為 Wide 機率大於 70% 且小於 99%；Wide 為高於 99%；None 為低於 70%。實際門檻以最新方法論文件為準。",
    "methodology_en": "Observables are used to estimate the probability that an analyst would assign a Wide Moat rating. The published summary defines Narrow as a Wide probability above 70% and below 99%, Wide above 99%, and None below 70%; use the latest methodology for exact cut-offs.",
    "dimensions": [
      {
        "name_zh": "競爭優勢持續性",
        "name_en": "Durability of competitive advantage",
        "detail_zh": "觀察盈利能力、資本回報與市場地位能否跨周期維持。",
        "detail_en": "Whether profitability, capital returns, and market position persist across cycles."
      },
      {
        "name_zh": "資本回報",
        "name_en": "Capital returns",
        "detail_zh": "以 ROIC、ROE 與現金流轉換等指標衡量超額回報。",
        "detail_en": "ROIC, ROE, and cash conversion gauge excess returns."
      },
      {
        "name_zh": "市場份額",
        "name_en": "Market share",
        "detail_zh": "市場份額的規模與穩定度，以及定價能力。",
        "detail_en": "The level and stability of market share, plus pricing power."
      },
      {
        "name_zh": "規模與網絡效應",
        "name_en": "Scale and network effects",
        "detail_zh": "規模、品牌、分銷與網絡效應是否形成持續優勢。",
        "detail_en": "Whether scale, brand, distribution, or network effects create persistent advantage."
      }
    ],
    "rating_zh": "這是量化預測，不是分析師本人評級；Wide、Narrow、None 的分類會隨模型、資料與產業調整。",
    "rating_en": "This is a quantitative prediction, not the analyst rating itself; Wide, Narrow, and None can change with the model, data, and industry.",
    "usage_zh": "適合做同業比較、護城河因子、長期持有候選池，以及與 ROIC、毛利率與市佔率交叉檢查。",
    "usage_en": "Useful for peer comparison, moat factors, long-term candidate pools, and cross-checks with ROIC, gross margin, and market share.",
    "limitations_zh": "演算法細節與特徵權重不透明；產業與會計口徑差異大；分類不是未來回報保證，也不等於完整基本面研究。",
    "limitations_en": "Algorithm details and feature weights are not transparent; industry and accounting differences are large; the rating is not a guarantee of future returns or a substitute for fundamental research.",
    "training_label_zh": "若用於自建模型，需先固定 Wide／Narrow／None 標籤與資料時點，避免使用未來分析師評級或未來股價。",
    "training_label_en": "If used to build a model, fix Wide/Narrow/None labels and data timing first; do not use future analyst ratings or future prices.",
    "related_indicators": [
      "general-roic",
      "general-gross-margin",
      "general-asset-turnover"
    ],
    "tags": [
      "護城河",
      "Morningstar",
      "量化評級"
    ],
    "references": [
      {
        "label_zh": "Morningstar Quantitative Economic Moat 文件",
        "label_en": "Morningstar Quantitative Economic Moat document",
        "url": "https://www.bolsasymercados.es/dam/descargas/analisis/morningstar/472-es0105066007.pdf"
      },
      {
        "label_zh": "GitHub · Microsoft Qlib（AI 量化投資平台）",
        "label_en": "GitHub · Microsoft Qlib (AI quantitative platform)",
        "url": "https://github.com/microsoft/qlib"
      },
      {
        "label_zh": "GitHub · Alphalens-reloaded（因子績效分析）",
        "label_en": "GitHub · Alphalens-reloaded (factor performance analysis)",
        "url": "https://github.com/stefan-jansen/alphalens-reloaded"
      },
      {
        "label_zh": "GitHub · OpenBB（開源金融資料與研究平台）",
        "label_en": "GitHub · OpenBB (open financial data and research platform)",
        "url": "https://github.com/OpenBB-finance/OpenBB"
      },
      {
        "label_zh": "GitHub · analysis_v2（因子、訊號與回測框架）",
        "label_en": "GitHub · analysis_v2 (factor, signal, and backtest framework)",
        "url": "https://github.com/yuping322/analysis_v2"
      }
    ],
    "algorithm_zh": "# 示意性演算法；實際特徵、係數與門檻以 Morningstar 最新方法論為準\nfeatures = [profitability, capital_return, scale, market_share, ...]\nscore = b0\nfor f in features:\n    score += beta[f] * zscore(f)\np_wide = sigmoid(score)\nif p_wide >= 0.99:\n    rating = \"Wide\"\nelif p_wide >= 0.70:\n    rating = \"Narrow\"\nelse:\n    rating = \"None\"",
    "algorithm_en": "# Illustrative algorithm; use Morningstar's latest methodology for exact features, weights, and cut-offs\nfeatures = [profitability, capital_return, scale, market_share, ...]\nscore = b0\nfor f in features:\n    score += beta[f] * zscore(f)\np_wide = sigmoid(score)\nif p_wide >= 0.99:\n    rating = \"Wide\"\nelif p_wide >= 0.70:\n    rating = \"Narrow\"\nelse:\n    rating = \"None\""
  },
  {
    "id": "model-sp-economic-moat-index",
    "slug": "sp-economic-moat-index",
    "order": 2,
    "name_zh": "S&P 經濟護城河指數",
    "name_en": "S&P Economic Moat Index",
    "provider_zh": "S&P Dow Jones Indices",
    "provider_en": "S&P Dow Jones Indices",
    "category_zh": "經濟護城河指數",
    "category_en": "Economic moat index",
    "output_zh": "50 檔等權重成分股",
    "output_en": "50 equal-weighted constituents",
    "summary_zh": "S&P 500 Economic Moat Index 從 S&P 500 中選出 50 檔具可持續競爭優勢的公司，等權重配置；方法以持續高毛利率、持續 ROIC 與市場份額分數為核心。",
    "summary_en": "The S&P 500 Economic Moat Index selects 50 companies from the S&P 500 with sustainable competitive advantages and equal-weights them, using sustained high gross margin, sustained ROIC, and market-share scores.",
    "methodology_zh": "從 S&P 500 中排除 Real Estate 後，以多個互補的量化指標篩選：持續高毛利率、持續投入資本回報率、市場份額分數等；選出目標 50 檔並等權重。這是純量化選股指數，不是分析師個股評級。",
    "methodology_en": "Starting from the S&P 500 excluding Real Estate, the index screens with complementary quantitative measures such as sustained high gross margin, sustained return on invested capital, and market-share scores; it selects a target of 50 stocks and equal-weights them. It is a purely quantitative index, not analyst stock ratings.",
    "dimensions": [
      {
        "name_zh": "持續高毛利率",
        "name_en": "Sustained high gross margin",
        "detail_zh": "毛利率在多年期間維持較高水準，反映定價力與競爭優勢。",
        "detail_en": "Gross margin remains high over multiple years, reflecting pricing power and competitive advantage."
      },
      {
        "name_zh": "持續 ROIC",
        "name_en": "Sustained ROIC",
        "detail_zh": "投入資本回報率在多年期間維持高於同業，反映資本效率。",
        "detail_en": "Return on invested capital remains above peers over multiple years, reflecting capital efficiency."
      },
      {
        "name_zh": "市場份額分數",
        "name_en": "Market-share score",
        "detail_zh": "以市場份額的規模與穩定度衡量產業地位。",
        "detail_en": "Market-share level and stability gauge industry position."
      },
      {
        "name_zh": "產業排除",
        "name_en": "Sector exclusion",
        "detail_zh": "指數方法排除 Real Estate 產業，避免地產循環主導選股。",
        "detail_en": "The methodology excludes Real Estate to avoid property-cycle dominance."
      }
    ],
    "rating_zh": "這是策略指數，不是個股評分；成分與權重依指數方法定期調整，不能直接當成公司護城河評級。",
    "rating_en": "This is a strategy index, not a stock score; constituents and weights are rebalanced under index rules and are not a direct company moat rating.",
    "usage_zh": "可用於觀察護城河風格、作為長期質量因子基準，或與主動護城河選股比較。",
    "usage_en": "Useful for monitoring the moat style, as a long-term quality benchmark, or to compare with active moat strategies.",
    "limitations_zh": "僅覆蓋 S&P 500 且排除地產；50 檔等權重會有規模與產業暴露；指數表現不等於個別公司護城河。",
    "limitations_en": "Covers only the S&P 500 and excludes Real Estate; 50 equal-weighted names create size and sector exposures; index performance is not an individual moat rating.",
    "training_label_zh": "若用來建立特徵或基準，需固定回溯期、財報口徑與成分股生效日，避免用未來成分或未來財報。",
    "training_label_en": "If used for features or benchmarks, fix lookback windows, accounting basis, and constituent effective dates; avoid future constituents or future financials.",
    "related_indicators": [
      "general-roic",
      "general-gross-margin",
      "valuation-pe"
    ],
    "tags": [
      "護城河",
      "S&P",
      "量化指數"
    ],
    "references": [
      {
        "label_zh": "S&P 500 Economic Moat Indices 方法論",
        "label_en": "S&P 500 Economic Moat Indices methodology",
        "url": "https://www.spglobal.com/spdji/en/documents/methodologies/methodology-sp-500-econ-moat-indices.pdf"
      },
      {
        "label_zh": "S&P DJI 經濟護城河量化研究",
        "label_en": "S&P DJI research on identifying economic moats",
        "url": "https://www.spglobal.com/spdji/en/documents/research/research-a-systematic-approach-for-identifying-companies-with-economic-moats.pdf"
      },
      {
        "label_zh": "GitHub · Microsoft Qlib（AI 量化投資平台）",
        "label_en": "GitHub · Microsoft Qlib (AI quantitative platform)",
        "url": "https://github.com/microsoft/qlib"
      },
      {
        "label_zh": "GitHub · Alphalens-reloaded（因子績效分析）",
        "label_en": "GitHub · Alphalens-reloaded (factor performance analysis)",
        "url": "https://github.com/stefan-jansen/alphalens-reloaded"
      },
      {
        "label_zh": "GitHub · OpenBB（開源金融資料與研究平台）",
        "label_en": "GitHub · OpenBB (open financial data and research platform)",
        "url": "https://github.com/OpenBB-finance/OpenBB"
      },
      {
        "label_zh": "GitHub · analysis_v2（因子、訊號與回測框架）",
        "label_en": "GitHub · analysis_v2 (factor, signal, and backtest framework)",
        "url": "https://github.com/yuping322/analysis_v2"
      }
    ],
    "algorithm_zh": "# 示意性選股流程；實際指標與權重以 S&P 方法論為準\nuniverse = SP500 - RealEstate\nfor stock in universe:\n    gm_score = persistent_score(gross_margin, years)\n    roic_score = persistent_score(ROIC, years)\n    share_score = market_share_score(stock)\n    moat_score = weighted_avg(gm_score, roic_score, share_score)\nselected = top_n(universe, 50, key=moat_score)\nweights = equal_weight(selected)",
    "algorithm_en": "# Illustrative selection flow; use the S&P methodology for exact metrics and weights\nuniverse = SP500 - RealEstate\nfor stock in universe:\n    gm_score = persistent_score(gross_margin, years)\n    roic_score = persistent_score(ROIC, years)\n    share_score = market_share_score(stock)\n    moat_score = weighted_avg(gm_score, roic_score, share_score)\nselected = top_n(universe, 50, key=moat_score)\nweights = equal_weight(selected)"
  },
  {
    "id": "model-guolian-competitive-barrier-framework",
    "slug": "guolian-competitive-barrier-framework",
    "order": 3,
    "name_zh": "國聯民生「競爭壁壘分析框架」",
    "name_en": "Guolian Minsheng Competitive Barrier Framework",
    "provider_zh": "國聯民生金工",
    "provider_en": "Guolian Minsheng Financial Engineering",
    "category_zh": "競爭壁壘",
    "category_en": "Competitive barriers",
    "output_zh": "壁壘護盾型／高效運營型分類與選股組合",
    "output_en": "Barrier-shield / efficient-operator classification and portfolio",
    "summary_zh": "將企業競爭環境與戰略因素納入選股：先區分「壁壘護盾型」與非護盾行業，再找能長期維持領導地位的「唯一主導」企業，或靠管理與成本控制取勝的「高效運營」企業。",
    "summary_en": "A framework that incorporates competitive environment and strategy: separate barrier-shield industries from the rest, then find sole-dominant leaders or efficient operators that win through management and expense control.",
    "methodology_zh": "在「壁壘護盾型」行業，聚焦能長期維持市場領導地位的唯一主導企業；在非護盾行業，聚焦管理效率、費用控制與運營表現優異的高效運營企業。框架把競爭環境與戰略因素納入價值量化選股。",
    "methodology_en": "In barrier-shield industries it focuses on sole-dominant firms that can sustain leadership; elsewhere it focuses on efficient operators with strong management, expense control, and operating performance. The framework brings competitive environment and strategy into value-oriented stock selection.",
    "dimensions": [
      {
        "name_zh": "競爭環境",
        "name_en": "Competitive environment",
        "detail_zh": "先判斷行業是否由進入壁壘、政策或牌照形成護盾。",
        "detail_en": "First assess whether entry barriers, regulation, or licences shield the industry."
      },
      {
        "name_zh": "管理優勢",
        "name_en": "Management advantage",
        "detail_zh": "管理層能否把競爭優勢轉成持續回報。",
        "detail_en": "Whether management can turn competitive advantage into persistent returns."
      },
      {
        "name_zh": "成本控制",
        "name_en": "Expense control",
        "detail_zh": "費用率、供應鏈與成本曲線是否優於同業。",
        "detail_en": "Whether expense ratios, supply chain, and expense curves are better than peers."
      },
      {
        "name_zh": "運營效率",
        "name_en": "Operating efficiency",
        "detail_zh": "周轉、產能利用與資本效率是否支持長期回報。",
        "detail_en": "Whether turnover, utilisation, and capital efficiency support long-term returns."
      }
    ],
    "rating_zh": "券商框架通常不是單一公開分數；本頁整理其分類邏輯，不提供官方評分或回測績效。",
    "rating_en": "Brokerage frameworks usually do not publish a single score; this page summarises the classification logic rather than an official score or backtest.",
    "usage_zh": "用於建立行業壁壘分類、候選池與管理效率因子；可與 ROIC、費用率、市佔率與周轉指標交叉使用。",
    "usage_en": "Use it to build industry-barrier classifications, candidate pools, and management-efficiency factors, cross-checked with ROIC, expense ratios, market share, and turnover.",
    "limitations_zh": "這是研究框架摘要，原生研究可能有未公開的產業分類、權重與調整規則；成本與管理優勢可能隨周期反轉。",
    "limitations_en": "This is a summary of a research framework; the original may use undisclosed industry classifications, weights, and adjustments; expense and management advantages can reverse with the cycle.",
    "training_label_zh": "若用來訓練，先固定行業分類、壁壘標籤與管理效率標籤，避免用未來的選股結果反推。",
    "training_label_en": "If used for training, fix industry classification, barrier labels, and management-efficiency labels first; do not back-fill from future selection outcomes.",
    "related_indicators": [
      "general-roic",
      "general-asset-turnover",
      "general-gross-margin"
    ],
    "tags": [
      "競爭壁壘",
      "國聯民生",
      "選股框架"
    ],
    "references": [
      {
        "label_zh": "國聯民生金工競爭壁壘框架報導",
        "label_en": "Guolian Minsheng financial-engineering framework article",
        "url": "https://www.sohu.com/a/999307579_122014422"
      },
      {
        "label_zh": "GitHub · Microsoft Qlib（AI 量化投資平台）",
        "label_en": "GitHub · Microsoft Qlib (AI quantitative platform)",
        "url": "https://github.com/microsoft/qlib"
      },
      {
        "label_zh": "GitHub · Alphalens-reloaded（因子績效分析）",
        "label_en": "GitHub · Alphalens-reloaded (factor performance analysis)",
        "url": "https://github.com/stefan-jansen/alphalens-reloaded"
      },
      {
        "label_zh": "GitHub · OpenBB（開源金融資料與研究平台）",
        "label_en": "GitHub · OpenBB (open financial data and research platform)",
        "url": "https://github.com/OpenBB-finance/OpenBB"
      },
      {
        "label_zh": "GitHub · analysis_v2（因子、訊號與回測框架）",
        "label_en": "GitHub · analysis_v2 (factor, signal, and backtest framework)",
        "url": "https://github.com/yuping322/analysis_v2"
      }
    ],
    "algorithm_zh": "# 示意性框架；原始研究的行業分類與權重可能未公開\nfor industry in industries:\n    regime = classify_industry(industry)   # barrier_shield / non_shield\n    if regime == \"barrier_shield\":\n        candidates = firms_with_persistent_leadership(industry)\n        score = leadership_score(firm)\n    else:\n        candidates = firms_with_better_efficiency(industry)\n        score = weighted_avg(management_score, expense_control_score, operating_score)\nselected = select_top(candidates, score)",
    "algorithm_en": "# Illustrative framework; the original study may not publish all industry rules and weights\nfor industry in industries:\n    regime = classify_industry(industry)   # barrier_shield / non_shield\n    if regime == \"barrier_shield\":\n        candidates = firms_with_persistent_leadership(industry)\n        score = leadership_score(firm)\n    else:\n        candidates = firms_with_better_efficiency(industry)\n        score = weighted_avg(management_score, expense_control_score, operating_score)\nselected = select_top(candidates, score)"
  },
  {
    "id": "model-porter-five-forces-quantitative",
    "slug": "porter-five-forces-quantitative",
    "order": 4,
    "name_zh": "波特五力量化",
    "name_en": "Quantitative Porter's Five Forces",
    "provider_zh": "學術量化框架",
    "provider_en": "Academic quantitative framework",
    "category_zh": "產業競爭結構",
    "category_en": "Industry competition",
    "output_zh": "五力分數與綜合競爭力",
    "output_en": "Five-force scores and composite competitiveness",
    "summary_zh": "把波特五力的五個維度各自拆成數個可量化指標，用財務與市場數據衡量企業競爭力，減少純文字分析的任意性。",
    "summary_en": "Splits each Porter's Five Forces dimension into measurable indicators and uses financial and market data to quantify competitiveness, reducing arbitrary narrative analysis.",
    "methodology_zh": "五個維度為供應商議價力、買方議價力、新進入者威脅、替代品威脅與現有競爭者對抗；每個維度設計多個可量化指標，標準化後加權，輸出各力強度與綜合競爭力。權重與指標選擇需依研究設定。",
    "methodology_en": "The five dimensions are supplier power, buyer power, threat of new entrants, threat of substitutes, and rivalry; each is represented by multiple objective indicators, normalised and weighted to produce force scores and a composite. Indicator and weight choices depend on the research design.",
    "dimensions": [
      {
        "name_zh": "供應商議價力",
        "name_en": "Supplier power",
        "detail_zh": "供應集中度、轉換難度、原料差異化等。",
        "detail_en": "Supplier concentration, switching burden, and input differentiation."
      },
      {
        "name_zh": "買方議價力",
        "name_en": "Buyer power",
        "detail_zh": "客戶集中度、客戶轉換成本、價格敏感度等。",
        "detail_en": "Customer concentration, switching expense, and price sensitivity."
      },
      {
        "name_zh": "新進入者威脅",
        "name_en": "Threat of new entrants",
        "detail_zh": "資本門檻、牌照、規模經濟與分銷渠道。",
        "detail_en": "Capital barriers, licences, scale economies, and distribution."
      },
      {
        "name_zh": "替代品威脅",
        "name_en": "Threat of substitutes",
        "detail_zh": "替代品價格、性能與客戶採用難度。",
        "detail_en": "Substitute pricing, performance, and adoption difficulty."
      },
      {
        "name_zh": "現有競爭者對抗",
        "name_en": "Rivalry among existing competitors",
        "detail_zh": "產業集中度、產能、價格戰與退出壁壘。",
        "detail_en": "Industry concentration, capacity, price competition, and exit barriers."
      }
    ],
    "rating_zh": "目前文獻多為研究型框架，沒有單一官方分數；本頁不指定固定權重，避免把產業差異強行合併。",
    "rating_en": "Most work is research-framework based with no single official score; this page does not impose fixed weights, avoiding forced comparability across industries.",
    "usage_zh": "用於產業對比、競爭結構標籤與護城河模型的特徵工程；適合先按行業分組，再標準化。",
    "usage_en": "Use for industry comparison, competitive-structure labels, and moat feature engineering; group by industry first, then normalise.",
    "limitations_zh": "指標選擇與權重含主觀判斷；公開財報未必能捕捉供應商或客戶議價力；產業分類變化會影響結果。",
    "limitations_en": "Indicator and weight choices involve judgement; public financials may not capture supplier or buyer power; industry classifications can change.",
    "training_label_zh": "若用於訓練，先固定五力指標、標準化方式與權重；標籤應在訓練期可得，不可用未來產業結構結果。",
    "training_label_en": "If used for training, fix force indicators, normalisation, and weights first; labels must be available at training time, not future industry outcomes.",
    "related_indicators": [
      "general-gross-margin",
      "general-roic",
      "general-asset-turnover"
    ],
    "tags": [
      "波特五力",
      "競爭結構",
      "量化框架"
    ],
    "references": [
      {
        "label_zh": "Overall Competitiveness Efficiency: A Quantitative Approach to the Five Forces Model",
        "label_en": "Overall Competitiveness Efficiency: A Quantitative Approach to the Five Forces Model",
        "url": "https://scholar.google.nl/citations?view_op=view_citation&hl=en&user=gGSTeCUAAAAJ&citation_for_view=gGSTeCUAAAAJ:fPk4N6BV_jEC"
      },
      {
        "label_zh": "GitHub · Microsoft Qlib（AI 量化投資平台）",
        "label_en": "GitHub · Microsoft Qlib (AI quantitative platform)",
        "url": "https://github.com/microsoft/qlib"
      },
      {
        "label_zh": "GitHub · Alphalens-reloaded（因子績效分析）",
        "label_en": "GitHub · Alphalens-reloaded (factor performance analysis)",
        "url": "https://github.com/stefan-jansen/alphalens-reloaded"
      },
      {
        "label_zh": "GitHub · OpenBB（開源金融資料與研究平台）",
        "label_en": "GitHub · OpenBB (open financial data and research platform)",
        "url": "https://github.com/OpenBB-finance/OpenBB"
      },
      {
        "label_zh": "GitHub · analysis_v2（因子、訊號與回測框架）",
        "label_en": "GitHub · analysis_v2 (factor, signal, and backtest framework)",
        "url": "https://github.com/yuping322/analysis_v2"
      }
    ],
    "algorithm_zh": "# 五力分數；指標與權重需由研究者事先固定\nforces = [supplier_power, buyer_power, new_entrants, substitutes, rivalry]\nfor force in forces:\n    features = select_features(force)\n    force_score[force] = weighted_avg(normalize(features), weights[force])\ncompetitiveness = weighted_avg(force_score, force_weights)",
    "algorithm_en": "# Five-force scores; indicators and weights must be fixed in advance\nforces = [supplier_power, buyer_power, new_entrants, substitutes, rivalry]\nfor force in forces:\n    features = select_features(force)\n    force_score[force] = weighted_avg(normalize(features), weights[force])\ncompetitiveness = weighted_avg(force_score, force_weights)"
  },
  {
    "id": "model-moat-long-term-quality-label",
    "slug": "moat-long-term-quality-label",
    "order": 5,
    "name_zh": "護城河／長期質量標籤模型",
    "name_en": "Moat / Long-term Quality Label Model",
    "provider_zh": "本專案方法論整理",
    "provider_en": "Workbench methodology",
    "category_zh": "護城河標籤",
    "category_en": "Moat labels",
    "output_zh": "護城河類別＋長期質量分數",
    "output_en": "Moat class plus long-term quality score",
    "summary_zh": "只有在訓練時已定義護城河與長期質量標籤，才把該標籤用於護城河模型；事後用結果貼標不算護城河模型。",
    "summary_en": "A moat model only qualifies when moat and long-term quality labels are defined at training time; retrospective labels do not count.",
    "methodology_zh": "先以 ROIC 高於 WACC、毛利率與市佔穩定、現金流轉換、資產負債與盈利持續性建立標籤；再在訓練集上固定標籤與特徵，做樣本外驗證。標籤定義需在模型訓練前完成。",
    "methodology_en": "Define labels from ROIC above WACC, gross-margin and market-share stability, cash conversion, balance-sheet strength, and earnings persistence; fix labels and features on the training set, then validate out of sample. Label definitions must be completed before model training.",
    "dimensions": [
      {
        "name_zh": "護城河標籤",
        "name_en": "Moat label",
        "detail_zh": "Wide／Narrow／None，依超額資本回報與競爭優勢持續性定義。",
        "detail_en": "Wide/Narrow/None based on excess capital returns and durability of advantage."
      },
      {
        "name_zh": "長期質量標籤",
        "name_en": "Long-term quality label",
        "detail_zh": "以現金流轉換、資產負債、盈利穩定度與資本效率區分高／中／低。",
        "detail_en": "High/medium/low from cash conversion, balance sheet, earnings stability, and capital efficiency."
      },
      {
        "name_zh": "訓練期資料邊界",
        "name_en": "Training-period data boundary",
        "detail_zh": "特徵與標籤都只能用訓練時已可得的資料。",
        "detail_en": "Both features and labels must use information available at training time."
      }
    ],
    "rating_zh": "這是模型治理規則，不是投資評級；標籤定義與特徵供應鏈會決定模型是否有效。",
    "rating_en": "This is a model-governance rule, not an investment rating; label definitions and the feature pipeline determine whether the model works.",
    "usage_zh": "用於建立可訓練的護城河分類器、長期質量分數與樣本外驗證；與 Morningstar、S&P 或券商框架比較時，需先對齊標籤口徑。",
    "usage_en": "Use it to build trainable moat classifiers, long-term quality scores, and out-of-sample validation; align label definitions before comparing with Morningstar, S&P, or brokerage frameworks.",
    "limitations_zh": "標籤定義易受研究者主觀影響；若用未來股價或未來評級貼標，會產生前視偏差；不同資料源的財務口徑可能不一致。",
    "limitations_en": "Label definitions can be subjective; future prices or future ratings create look-ahead bias; financial definitions can differ across data sources.",
    "training_label_zh": "護城河與長期質量標籤必須在訓練時就已定義；不可用未來股價、未來評級或事後結果貼標。",
    "training_label_en": "Moat and long-term quality labels must be defined at training time; do not use future prices, future ratings, or retrospective outcomes.",
    "related_indicators": [
      "general-roic",
      "valuation-wacc",
      "general-operating-cashflow",
      "general-piotroski-f-score"
    ],
    "tags": [
      "護城河",
      "長期質量",
      "模型治理"
    ],
    "references": [
      {
        "label_zh": "ROIC 與 WACC 指標",
        "label_en": "ROIC and WACC indicators",
        "url": "indicator.html?id=general-roic"
      },
      {
        "label_zh": "GitHub · Microsoft Qlib（AI 量化投資平台）",
        "label_en": "GitHub · Microsoft Qlib (AI quantitative platform)",
        "url": "https://github.com/microsoft/qlib"
      },
      {
        "label_zh": "GitHub · Alphalens-reloaded（因子績效分析）",
        "label_en": "GitHub · Alphalens-reloaded (factor performance analysis)",
        "url": "https://github.com/stefan-jansen/alphalens-reloaded"
      },
      {
        "label_zh": "GitHub · OpenBB（開源金融資料與研究平台）",
        "label_en": "GitHub · OpenBB (open financial data and research platform)",
        "url": "https://github.com/OpenBB-finance/OpenBB"
      },
      {
        "label_zh": "GitHub · analysis_v2（因子、訊號與回測框架）",
        "label_en": "GitHub · analysis_v2 (factor, signal, and backtest framework)",
        "url": "https://github.com/yuping322/analysis_v2"
      }
    ],
    "algorithm_zh": "# 標籤必須在訓練時可得；避免使用未來股價、未來評級或事後結果\nlabel = build_label(\n    roic > wacc,\n    persistent(gross_margin),\n    stable(market_share),\n    cash_conversion,\n    balance_sheet,\n    earnings_persistence\n)\ntrain = observations where label is available at training time\nfeatures = only information available at training time\nmodel = fit(train, features)\nvalidate(model, out_of_sample)",
    "algorithm_en": "# Labels must be available at training time; do not use future prices, future ratings, or retrospective outcomes\nlabel = build_label(\n    roic > wacc,\n    persistent(gross_margin),\n    stable(market_share),\n    cash_conversion,\n    balance_sheet,\n    earnings_persistence\n)\ntrain = observations where label is available at training time\nfeatures = only information available at training time\nmodel = fit(train, features)\nvalidate(model, out_of_sample)"
  },
  {
    "id": "model-valuation-pb-roe-residual",
    "slug": "valuation-pb-roe-residual",
    "order": 6,
    "name_zh": "PB-ROE 體系與殘差因子",
    "name_en": "PB-ROE Framework and Residual Factor",
    "provider_zh": "中金公司",
    "provider_en": "CICC",
    "category_zh": "估值與安全邊際",
    "category_en": "Valuation & margin of safety",
    "output_zh": "PB-ROE 回歸殘差；負殘差越大越便宜",
    "output_en": "PB-ROE regression residual; more negative means cheaper relative to ROE",
    "summary_zh": "以 PB 為因變數、ROE 為自變數做截面回歸，殘差衡量同等盈利能力下市場給予的折價或溢價。",
    "summary_en": "Runs a cross-sectional regression of PB on ROE; the residual measures the discount or premium after accounting for profitability.",
    "methodology_zh": "每個截面期以 PB 對 ROE 回歸，取殘差；殘差為負且幅度大，代表在同等 ROE 下 PB 系統性偏低。中金港股價值策略以 PB-ROE 篩選安全性資產；A 股實證顯示 PB 對 ROE 的線性解釋力可能只有約 1.3%，因此宜作篩選框架而非精確定價。",
    "methodology_en": "Each cross-section regresses PB on ROE and records the residual. A large negative residual means PB is systematically low for the same ROE. CICC used PB-ROE in Hong Kong value strategies; A-share evidence shows the linear fit can be only about 1.3%, so use it as a screen rather than exact pricing.",
    "algorithm_zh": "# 示意性截面回歸；實際窗口、行業中性化與權重需自行設定\nfor date in cross_sections:\n    model = regress(PB, ROE, sample=date)\n    residual = PB - predicted_PB(model)\n    rank = sort(residual)\nselect = lowest_residual_bucket",
    "algorithm_en": "# Illustrative cross-sectional regression; set the window, industry neutrality, and weights yourself\nfor date in cross_sections:\n    model = regress(PB, ROE, sample=date)\n    residual = PB - predicted_PB(model)\n    rank = sort(residual)\nselect = lowest_residual_bucket",
    "dimensions": [
      {
        "name_zh": "截面比較",
        "name_en": "Cross-sectional comparison",
        "detail_zh": "同一時點、同一行業或全市場比較。",
        "detail_en": "Compare at the same time within an industry or the full market."
      },
      {
        "name_zh": "殘差方向",
        "name_en": "Residual direction",
        "detail_zh": "負殘差代表相對 ROE 便宜；正殘差代表偏貴。",
        "detail_en": "Negative residuals mean cheap relative to ROE; positive residuals mean expensive."
      },
      {
        "name_zh": "解釋力",
        "name_en": "Explanatory power",
        "detail_zh": "PB 對 ROE 的解釋力有限，需配合質量與風險條件。",
        "detail_en": "PB-ROE explanatory power is limited; combine with quality and risk filters."
      }
    ],
    "rating_zh": "這是篩選因子，不是精確定價；低殘差可能來自風險或會計扭曲。",
    "rating_en": "This is a screening factor, not exact pricing; low residuals can reflect risk or accounting distortion.",
    "usage_zh": "用於行業中性價值篩選、PB-ROE 散點圖與質量條件交叉檢查。",
    "usage_en": "Use for industry-neutral value screens, PB-ROE scatter plots, and quality cross-checks.",
    "limitations_zh": "A 股 PB 對 ROE 的線性解釋力可能很低；金融與周期行業的 PB 評價差異大；殘差未解釋風險。",
    "limitations_en": "Linear PB-ROE fit can be weak in A-shares; financial and cyclical sectors differ; residuals omit risk.",
    "training_label_zh": "若用於訓練，殘差因子需按截面期與行業中性化；標籤只能用當時可得的 ROE 與 PB。",
    "training_label_en": "If used for training, neutralise residuals by period and industry; labels must use information available at the time.",
    "related_indicators": [
      "valuation-pb",
      "general-roe",
      "valuation-pe"
    ],
    "tags": [
      "估值",
      "PB-ROE",
      "CICC"
    ],
    "references": [
      {
        "label_zh": "GitHub · Microsoft Qlib（AI 量化投資平台）",
        "label_en": "GitHub · Microsoft Qlib (AI quantitative platform)",
        "url": "https://github.com/microsoft/qlib"
      },
      {
        "label_zh": "GitHub · Alphalens-reloaded（因子績效分析）",
        "label_en": "GitHub · Alphalens-reloaded (factor performance analysis)",
        "url": "https://github.com/stefan-jansen/alphalens-reloaded"
      },
      {
        "label_zh": "GitHub · OpenBB（開源金融資料與研究平台）",
        "label_en": "GitHub · OpenBB (open financial data and research platform)",
        "url": "https://github.com/OpenBB-finance/OpenBB"
      },
      {
        "label_zh": "GitHub · analysis_v2（因子、訊號與回測框架）",
        "label_en": "GitHub · analysis_v2 (factor, signal, and backtest framework)",
        "url": "https://github.com/yuping322/analysis_v2"
      }
    ]
  },
  {
    "id": "model-valuation-historical-percentile",
    "slug": "valuation-historical-percentile",
    "order": 7,
    "name_zh": "歷史時序分位模型",
    "name_en": "Historical Time-Series Percentile Model",
    "provider_zh": "華泰金工／廣發基金田文舟",
    "provider_en": "Huatai Financial Engineering / GF Fund Tian Wenzhou",
    "category_zh": "估值與安全邊際",
    "category_en": "Valuation & margin of safety",
    "output_zh": "PE、PB 的 3–5 年歷史分位",
    "output_en": "3–5 year historical percentile of PE and PB",
    "summary_zh": "不依賴橫向截面，而是計算個股 PE、PB 在過去 3–5 年 rolling 窗口中的時序分位。",
    "summary_en": "Instead of cross-sectional comparison, computes each stock’s PE and PB percentile within rolling 3–5 year windows.",
    "methodology_zh": "對每檔股票取過去 3–5 年的 PE/PB 序列，計算當前值位於歷史分布的百分位。華泰金工在港股框架中強調，定價異質的市場用時序分位更能識別估值洼地；廣發基金田文舟也把歷史 PE/PB 分位作為規避周期高點的必要步驟。",
    "methodology_en": "Compute the percentile of the current PE/PB within its own trailing 3–5 year history. Huatai emphasised time-series percentiles for heterogeneous markets; Tian Wenzhou also uses historical PE/PB percentiles to avoid cycle peaks.",
    "algorithm_zh": "# 示意性時序分位\nfor stock in universe:\n    for metric in [PE, PB]:\n        window = trailing_3_to_5_years(stock, metric)\n        percentile = rank(current(metric), window) / len(window)\n    score = average(percentiles)\nselect = lowest score",
    "algorithm_en": "# Illustrative time-series percentile\nfor stock in universe:\n    for metric in [PE, PB]:\n        window = trailing_3_to_5_years(stock, metric)\n        percentile = rank(current(metric), window) / len(window)\n    score = average(percentiles)\nselect = lowest score",
    "dimensions": [
      {
        "name_zh": "歷史窗口",
        "name_en": "Historical window",
        "detail_zh": "3–5 年是常見選擇，需固定並避免視窗偷看。",
        "detail_en": "3–5 years is common; fix the window and avoid look-ahead."
      },
      {
        "name_zh": "時序分位",
        "name_en": "Time-series percentile",
        "detail_zh": "當前值在自身歷史中的位置，越低代表越便宜。",
        "detail_en": "Position of the current value in its own history; lower is cheaper."
      },
      {
        "name_zh": "周期調整",
        "name_en": "Cycle adjustment",
        "detail_zh": "需看盈利周期與行業景氣，不能只看低位。",
        "detail_en": "Read the earnings cycle and industry conditions, not the percentile alone."
      }
    ],
    "rating_zh": "低分位可能反映基本面惡化；必須與質量、現金流與盈利趨勢結合。",
    "rating_en": "A low percentile can reflect deteriorating fundamentals; combine with quality, cash flow, and earnings trend.",
    "usage_zh": "用於個股歷史估值區間、週期高點警戒與跨股票排序。",
    "usage_en": "Use for historical valuation bands, cycle-peak warnings, and cross-stock ranking.",
    "limitations_zh": "短歷史、重組與商業模式改變會使分位失效；不同會計期間的 PE/PB 口徑需一致。",
    "limitations_en": "Short histories, restructurings, and business-model changes break the percentile; keep PE/PB definitions consistent.",
    "training_label_zh": "訓練時只能用當時可得的 rolling 窗口；不可把未來歷史分位回填到過去。",
    "training_label_en": "At training time, use only the rolling window available then; do not backfill future percentiles.",
    "related_indicators": [
      "valuation-pe",
      "valuation-pb",
      "general-roe"
    ],
    "tags": [
      "估值",
      "歷史分位",
      "價值"
    ],
    "references": [
      {
        "label_zh": "GitHub · Microsoft Qlib（AI 量化投資平台）",
        "label_en": "GitHub · Microsoft Qlib (AI quantitative platform)",
        "url": "https://github.com/microsoft/qlib"
      },
      {
        "label_zh": "GitHub · Alphalens-reloaded（因子績效分析）",
        "label_en": "GitHub · Alphalens-reloaded (factor performance analysis)",
        "url": "https://github.com/stefan-jansen/alphalens-reloaded"
      },
      {
        "label_zh": "GitHub · OpenBB（開源金融資料與研究平台）",
        "label_en": "GitHub · OpenBB (open financial data and research platform)",
        "url": "https://github.com/OpenBB-finance/OpenBB"
      },
      {
        "label_zh": "GitHub · analysis_v2（因子、訊號與回測框架）",
        "label_en": "GitHub · analysis_v2 (factor, signal, and backtest framework)",
        "url": "https://github.com/yuping322/analysis_v2"
      }
    ]
  },
  {
    "id": "model-valuation-fcf-ev-payback",
    "slug": "valuation-fcf-ev-payback",
    "order": 8,
    "name_zh": "自由現金流估值模型（FCF/EV 與十年回本）",
    "name_en": "FCF/EV and Ten-Year Payback Model",
    "provider_zh": "廣發基金田文舟",
    "provider_en": "GF Fund Tian Wenzhou",
    "category_zh": "估值與安全邊際",
    "category_en": "Valuation & margin of safety",
    "output_zh": "FCF/EV、FCF 率、EV/FCF 回本年數",
    "output_en": "FCF/EV, FCF yield, and EV/FCF payback years",
    "summary_zh": "以企業價值除以自由現金流，或以自由現金流率衡量；要求即使股價橫盤，十年累積自由現金流可覆蓋市值。",
    "summary_en": "Uses EV/FCF or FCF yield; requires that ten years of cumulative FCF cover market value even if the share price stays flat.",
    "methodology_zh": "計算 FCF/EV 與 EV/FCF 回本年數。田文舟的框架把估值低於 10 倍 FCF 列為第一類，10–15 倍但現金流有改善潛力列為第二類，並以十年回本作為安全邊際硬約束。",
    "methodology_en": "Calculate FCF/EV and EV/FCF payback. Tian Wenzhou treats below 10x FCF as the first bucket and 10–15x with improving cash flow as the second, using ten-year payback as a hard margin-of-safety test.",
    "algorithm_zh": "fcf_yield = fcf / ev\npayback_years = ev / fcf\nbucket = 1 if payback_years <= 10 else 2 if payback_years <= 15 else 3",
    "algorithm_en": "fcf_yield = fcf / ev\npayback_years = ev / fcf\nbucket = 1 if payback_years <= 10 else 2 if payback_years <= 15 else 3",
    "dimensions": [
      {
        "name_zh": "現金流",
        "name_en": "Cash flow",
        "detail_zh": "FCF 需扣除維持性資本開支，避免會計利潤扭曲。",
        "detail_en": "FCF should deduct maintenance capital spending to avoid accounting distortion."
      },
      {
        "name_zh": "企業價值",
        "name_en": "Enterprise value",
        "detail_zh": "EV 包含有息負債並扣除現金，需與 FCF 口徑一致。",
        "detail_en": "EV includes debt and excludes cash; align it with FCF."
      },
      {
        "name_zh": "十年回本",
        "name_en": "Ten-year payback",
        "detail_zh": "以累積 FCF 覆蓋市值作安全邊際硬約束。",
        "detail_en": "Cumulative FCF covering market value is the hard safety-margin test."
      }
    ],
    "rating_zh": "10 倍 FCF 並非保證；周期高點 FCF 可能不可持續。",
    "rating_en": "10x FCF is not a guarantee; FCF at a cycle peak may not persist.",
    "usage_zh": "用於自由現金流估值、回本年數排序與安全邊際篩選。",
    "usage_en": "Use for FCF valuation, payback ranking, and margin-of-safety screens.",
    "limitations_zh": "資本開支與營運資本波動會使 FCF 失真；金融企業的 FCF 口徑特殊。",
    "limitations_en": "Capital spending and working-capital swings distort FCF; financials have special FCF definitions.",
    "training_label_zh": "FCF 與 EV 只能用當時可得的財報與市值；不可用未來現金流回填。",
    "training_label_en": "Use only FCF and EV available at the time; do not backfill future cash flows.",
    "related_indicators": [
      "general-free-cashflow",
      "valuation-fcff",
      "valuation-ev-ebitda"
    ],
    "tags": [
      "估值",
      "FCF",
      "安全邊際"
    ],
    "references": [
      {
        "label_zh": "GitHub · Microsoft Qlib（AI 量化投資平台）",
        "label_en": "GitHub · Microsoft Qlib (AI quantitative platform)",
        "url": "https://github.com/microsoft/qlib"
      },
      {
        "label_zh": "GitHub · Alphalens-reloaded（因子績效分析）",
        "label_en": "GitHub · Alphalens-reloaded (factor performance analysis)",
        "url": "https://github.com/stefan-jansen/alphalens-reloaded"
      },
      {
        "label_zh": "GitHub · OpenBB（開源金融資料與研究平台）",
        "label_en": "GitHub · OpenBB (open financial data and research platform)",
        "url": "https://github.com/OpenBB-finance/OpenBB"
      },
      {
        "label_zh": "GitHub · analysis_v2（因子、訊號與回測框架）",
        "label_en": "GitHub · analysis_v2 (factor, signal, and backtest framework)",
        "url": "https://github.com/yuping322/analysis_v2"
      }
    ]
  },
  {
    "id": "model-valuation-liquidation-tangible-assets",
    "slug": "valuation-liquidation-tangible-assets",
    "order": 9,
    "name_zh": "清算價值與有形資產估值比率",
    "name_en": "Liquidation Value and Tangible Asset Ratios",
    "provider_zh": "格雷厄姆式深度價值",
    "provider_en": "Graham-style deep value",
    "category_zh": "估值與安全邊際",
    "category_en": "Valuation & margin of safety",
    "output_zh": "清算價值比率、有形資產估值比率",
    "output_en": "Liquidation ratio and tangible asset valuation ratio",
    "summary_zh": "清算價值比率=（流動資產−總負債）/市值；大於 1 代表清算後仍可能收回成本。有形資產估值比率=市值/（歸母淨資產−無形資產−商譽），用於識別硬資產被低估。",
    "summary_en": "Liquidation ratio = (current assets − total liabilities) / market value; above 1 implies recovery after liquidation. Tangible asset ratio = market value / (equity − intangibles − goodwill), identifying undervalued hard assets.",
    "methodology_zh": "先計算流動資產減總負債再除以市值；另以歸母淨資產扣除無形資產與商譽後作為分母，計算市值相對有形資產的倍數。兩者都是格雷厄姆式深度價值與下行保護的量化核心。",
    "methodology_en": "Compute current assets less total liabilities divided by market value; and market value over equity less intangibles and goodwill. Both are core Graham-style deep-value and downside-protection measures.",
    "algorithm_zh": "liquidation_ratio = (current_assets - total_liabilities) / market_value\ntangible_ratio = market_value / (equity - intangibles - goodwill)",
    "algorithm_en": "liquidation_ratio = (current_assets - total_liabilities) / market_value\ntangible_ratio = market_value / (equity - intangibles - goodwill)",
    "dimensions": [
      {
        "name_zh": "清算價值比率",
        "name_en": "Liquidation ratio",
        "detail_zh": "大於 1 代表清算價值高於市值；需注意資產變現折價。",
        "detail_en": "Above 1 means liquidation value exceeds market value; apply asset haircuts."
      },
      {
        "name_zh": "有形資產",
        "name_en": "Tangible assets",
        "detail_zh": "剔除無形資產與商譽，聚焦可觸及資產。",
        "detail_en": "Exclude intangibles and goodwill to focus on tangible assets."
      },
      {
        "name_zh": "資產質量",
        "name_en": "Asset quality",
        "detail_zh": "應收款、存貨與關聯方資產的變現能力需另行檢查。",
        "detail_en": "Check receivables, inventory, and related-party assets for recoverability."
      }
    ],
    "rating_zh": "清算價值是保守估計，實務變現可能低於帳面；清算比率大於 1 不是無風險。",
    "rating_en": "Liquidation value is a conservative estimate and realisable proceeds can be lower; a ratio above 1 is not risk-free.",
    "usage_zh": "用於深度價值、資產折價與下行保護篩選。",
    "usage_en": "Use for deep value, asset discounts, and downside-protection screens.",
    "limitations_zh": "無形資產與商譽的會計處理差異大；服務業與輕資產公司不適用清算框架。",
    "limitations_en": "Intangible and goodwill treatment varies; asset-light and service companies are poor fits.",
    "training_label_zh": "使用當時財報的資產負債表與市值；不可用未來出售價格或回填資產減值。",
    "training_label_en": "Use the balance sheet and market value available at the time; do not use future sale prices or backfilled impairments.",
    "related_indicators": [
      "valuation-pb",
      "general-free-cashflow",
      "valuation-graham-value"
    ],
    "tags": [
      "估值",
      "清算價值",
      "格雷厄姆"
    ],
    "references": [
      {
        "label_zh": "GitHub · Microsoft Qlib（AI 量化投資平台）",
        "label_en": "GitHub · Microsoft Qlib (AI quantitative platform)",
        "url": "https://github.com/microsoft/qlib"
      },
      {
        "label_zh": "GitHub · Alphalens-reloaded（因子績效分析）",
        "label_en": "GitHub · Alphalens-reloaded (factor performance analysis)",
        "url": "https://github.com/stefan-jansen/alphalens-reloaded"
      },
      {
        "label_zh": "GitHub · OpenBB（開源金融資料與研究平台）",
        "label_en": "GitHub · OpenBB (open financial data and research platform)",
        "url": "https://github.com/OpenBB-finance/OpenBB"
      },
      {
        "label_zh": "GitHub · analysis_v2（因子、訊號與回測框架）",
        "label_en": "GitHub · analysis_v2 (factor, signal, and backtest framework)",
        "url": "https://github.com/yuping322/analysis_v2"
      }
    ]
  },
  {
    "id": "model-valuation-earnings-power-value",
    "slug": "valuation-earnings-power-value",
    "order": 10,
    "name_zh": "盈利能力價值（EPV）",
    "name_en": "Earnings Power Value (EPV)",
    "provider_zh": "國聯民生",
    "provider_en": "Guolian Minsheng",
    "category_zh": "估值與安全邊際",
    "category_en": "Valuation & margin of safety",
    "output_zh": "EPV、安全邊際",
    "output_en": "EPV and margin of safety",
    "summary_zh": "在不考慮增長的假設下，以正常化盈利能力除以資本成本，估算零增長價值。",
    "summary_en": "Estimates zero-growth value by dividing normalised earnings power by the required return, without growth.",
    "methodology_zh": "先以多年平均或正常化營業利潤建立可持續盈利能力，再以資本成本資本化。國聯民生安全邊際組合以 EPV 作為內在價值估計，並選擇安全邊際最大的標的；若零增長下仍便宜，增長可視為期權。",
    "methodology_en": "Normalise sustainable earnings from multi-year averages and capitalise them at the required return. Guolian Minsheng uses EPV as an intrinsic-value estimate and selects the largest margin of safety; if it is cheap with zero growth, growth is an option.",
    "algorithm_zh": "normalized_earnings = average(normalized_operating_income)\nepv = normalized_earnings / required_return\nmargin_of_safety = 1 - market_value / epv",
    "algorithm_en": "normalized_earnings = average(normalized_operating_income)\nepv = normalized_earnings / required_return\nmargin_of_safety = 1 - market_value / epv",
    "dimensions": [
      {
        "name_zh": "正常化盈利",
        "name_en": "Normalised earnings",
        "detail_zh": "需剔除周期高點、一次性項目與會計扭曲。",
        "detail_en": "Remove cycle peaks, one-offs, and accounting distortions."
      },
      {
        "name_zh": "資本成本",
        "name_en": "Required return",
        "detail_zh": "使用長期股權或資本成本假設。",
        "detail_en": "Use a long-run equity or capital return assumption."
      },
      {
        "name_zh": "安全邊際",
        "name_en": "Margin of safety",
        "detail_zh": "市值相對 EPV 的折價。",
        "detail_en": "Discount of market value to EPV."
      }
    ],
    "rating_zh": "高安全邊際可能反映衰退；資本成本與正常化盈利需自行定義。",
    "rating_en": "A high margin of safety may reflect decline; define required return and normalised earnings yourself.",
    "usage_zh": "用於零增長內在價值、深度價值與安全邊際排序。",
    "usage_en": "Use for zero-growth intrinsic value, deep value, and margin-of-safety ranking.",
    "limitations_zh": "沒有統一正常化方法；高成長公司可能被低估；資本成本假設改變結論。",
    "limitations_en": "No standard normalisation; high-growth companies can be undervalued; the required return changes the conclusion.",
    "training_label_zh": "正常化盈利只能使用當時可得的歷史數據；不可用未來盈利或未來股價。",
    "training_label_en": "Normalised earnings must use historical data available then; do not use future earnings or prices.",
    "related_indicators": [
      "valuation-fcff",
      "general-roic",
      "general-operating-cashflow"
    ],
    "tags": [
      "估值",
      "EPV",
      "安全邊際"
    ],
    "references": [
      {
        "label_zh": "GitHub · Microsoft Qlib（AI 量化投資平台）",
        "label_en": "GitHub · Microsoft Qlib (AI quantitative platform)",
        "url": "https://github.com/microsoft/qlib"
      },
      {
        "label_zh": "GitHub · Alphalens-reloaded（因子績效分析）",
        "label_en": "GitHub · Alphalens-reloaded (factor performance analysis)",
        "url": "https://github.com/stefan-jansen/alphalens-reloaded"
      },
      {
        "label_zh": "GitHub · OpenBB（開源金融資料與研究平台）",
        "label_en": "GitHub · OpenBB (open financial data and research platform)",
        "url": "https://github.com/OpenBB-finance/OpenBB"
      },
      {
        "label_zh": "GitHub · analysis_v2（因子、訊號與回測框架）",
        "label_en": "GitHub · analysis_v2 (factor, signal, and backtest framework)",
        "url": "https://github.com/yuping322/analysis_v2"
      }
    ]
  },
  {
    "id": "model-valuation-operating-pe-ev-ebitda",
    "slug": "valuation-operating-pe-ev-ebitda",
    "order": 11,
    "name_zh": "經營活動市盈率與 EV/EBITDA",
    "name_en": "Operating P/E and EV/EBITDA",
    "provider_zh": "學術與實務",
    "provider_en": "Academic and practical",
    "category_zh": "估值與安全邊際",
    "category_en": "Valuation & margin of safety",
    "output_zh": "經營 PE、EV/EBITDA",
    "output_en": "Operating P/E and EV/EBITDA",
    "summary_zh": "以經營利潤對經營性資產市值，以及企業價值對 EBITDA，剔除金融活動與資本結構的扭曲。",
    "summary_en": "Uses operating profit over operating asset value and enterprise value over EBITDA to remove financial-activity and capital-structure distortions.",
    "methodology_zh": "經營活動市盈率以經營利潤除以經營性淨資產市值；EV/EBITDA 以（市值＋有息負債−現金）/EBITDA 計算。兩者都嘗試把金融資產、投資收益與資本結構影響降到較低。",
    "methodology_en": "Operating P/E divides operating profit by operating net asset value; EV/EBITDA uses (market value + debt − cash) / EBITDA. Both reduce distortions from financial assets, investment income, and capital structure.",
    "algorithm_zh": "operating_pe = operating_market_value / operating_profit\nev_ebitda = (market_value + interest_bearing_debt - cash) / ebitda",
    "algorithm_en": "operating_pe = operating_market_value / operating_profit\nev_ebitda = (market_value + interest_bearing_debt - cash) / ebitda",
    "dimensions": [
      {
        "name_zh": "經營口徑",
        "name_en": "Operating scope",
        "detail_zh": "需剔除金融資產、投資收益與非經常項。",
        "detail_en": "Exclude financial assets, investment income, and non-recurring items."
      },
      {
        "name_zh": "資本結構",
        "name_en": "Capital structure",
        "detail_zh": "EV/EBITDA 加入負債、扣除現金。",
        "detail_en": "EV/EBITDA adds debt and removes cash."
      },
      {
        "name_zh": "折舊",
        "name_en": "Depreciation",
        "detail_zh": "EBITDA 未扣折舊，重資產公司需另行比較。",
        "detail_en": "EBITDA excludes depreciation; compare asset-heavy companies separately."
      }
    ],
    "rating_zh": "沒有統一門檻；重資產、租賃與金融子公司會影響口徑。",
    "rating_en": "No universal threshold; asset-heavy, leasing, and financial subsidiaries affect the basis.",
    "usage_zh": "用於跨資本結構比較、企業價值倍數與經營估值。",
    "usage_en": "Use for cross-capital-structure comparison, EV multiples, and operating valuation.",
    "limitations_zh": "營運資產價值與經營利潤的定義不一致時，比率失真；EBITDA 不是現金流。",
    "limitations_en": "Inconsistent operating asset and profit definitions distort the ratio; EBITDA is not cash flow.",
    "training_label_zh": "使用當時的營運資產、負債、現金與 EBITDA；不可用未來重組或剝離調整。",
    "training_label_en": "Use operating assets, debt, cash, and EBITDA available then; do not use future restructuring or disposals.",
    "related_indicators": [
      "valuation-ev-ebitda",
      "valuation-pe",
      "general-operating-cashflow"
    ],
    "tags": [
      "估值",
      "EV/EBITDA",
      "經營倍數"
    ],
    "references": [
      {
        "label_zh": "GitHub · Microsoft Qlib（AI 量化投資平台）",
        "label_en": "GitHub · Microsoft Qlib (AI quantitative platform)",
        "url": "https://github.com/microsoft/qlib"
      },
      {
        "label_zh": "GitHub · Alphalens-reloaded（因子績效分析）",
        "label_en": "GitHub · Alphalens-reloaded (factor performance analysis)",
        "url": "https://github.com/stefan-jansen/alphalens-reloaded"
      },
      {
        "label_zh": "GitHub · OpenBB（開源金融資料與研究平台）",
        "label_en": "GitHub · OpenBB (open financial data and research platform)",
        "url": "https://github.com/OpenBB-finance/OpenBB"
      },
      {
        "label_zh": "GitHub · analysis_v2（因子、訊號與回測框架）",
        "label_en": "GitHub · analysis_v2 (factor, signal, and backtest framework)",
        "url": "https://github.com/yuping322/analysis_v2"
      }
    ]
  },
  {
    "id": "model-quality-piotroski-f-score",
    "slug": "quality-piotroski-f-score",
    "order": 12,
    "name_zh": "Piotroski F-Score（九信號財務品質評分）",
    "name_en": "Piotroski F-Score (Nine-Signal Financial Quality Score)",
    "provider_zh": "Piotroski",
    "provider_en": "Piotroski",
    "category_zh": "財務質量與排雷",
    "category_en": "Financial quality & risk screening",
    "output_zh": "F-Score 0–9",
    "output_en": "F-Score 0–9",
    "summary_zh": "以 9 個二元信號加總，覆蓋盈利能力、槓桿流動性與運營效率；原始設計從高 BP 股票池區分財務強健與困境公司。",
    "summary_en": "Sums nine binary signals covering profitability, leverage and liquidity, and operating efficiency; designed to separate financially strong from distressed high-BP stocks.",
    "methodology_zh": "盈利信號包括 ROA>0、CFO>0、ROA 改善、CFO>ROA；槓桿與流動性包括負債下降、流動比率改善、沒有增發；運營效率包括毛利率改善、資產周轉改善。得分 0–9。",
    "methodology_en": "Profitability signals are ROA>0, CFO>0, improving ROA, and CFO>ROA; leverage and liquidity cover lower debt, higher current ratio, and no equity issuance; efficiency covers higher gross margin and asset turnover. Score 0–9.",
    "algorithm_zh": "signals = [roa > 0, cfo > 0, delta_roa > 0, cfo > roa,\n           delta_leverage < 0, delta_current_ratio > 0,\n           no_equity_issue, delta_gross_margin > 0,\n           delta_asset_turnover > 0]\nscore = sum(signals)",
    "algorithm_en": "signals = [roa > 0, cfo > 0, delta_roa > 0, cfo > roa,\n           delta_leverage < 0, delta_current_ratio > 0,\n           no_equity_issue, delta_gross_margin > 0,\n           delta_asset_turnover > 0]\nscore = sum(signals)",
    "dimensions": [
      {
        "name_zh": "盈利能力",
        "name_en": "Profitability",
        "detail_zh": "ROA、CFO、ROA 變化與應計品質。",
        "detail_en": "ROA, CFO, ROA change, and accrual quality."
      },
      {
        "name_zh": "槓桿流動性",
        "name_en": "Leverage and liquidity",
        "detail_zh": "負債、流動比率與是否增發。",
        "detail_en": "Leverage, current ratio, and equity issuance."
      },
      {
        "name_zh": "運營效率",
        "name_en": "Operating efficiency",
        "detail_zh": "毛利率與資產周轉的改善。",
        "detail_en": "Improvement in gross margin and asset turnover."
      }
    ],
    "rating_zh": "高分不等於好投資；需與估值與商業模式一起看。",
    "rating_en": "A high score does not mean a good investment; read it with valuation and business model.",
    "usage_zh": "用於價值池中的財務品質排序、價值陷阱過濾與同業比較。",
    "usage_en": "Use for ranking financial quality in value pools, value-trap filtering, and peer comparison.",
    "limitations_zh": "二元信號損失資訊；會計政策與併購會扭曲；高分不保證未來回報。",
    "limitations_en": "Binary signals lose information; accounting policy and M&A distort; a high score does not guarantee returns.",
    "training_label_zh": "每個信號只能用當時已公布的財報；不可用未來財報或重述數據。",
    "training_label_en": "Each signal must use only financial reports available at the time; do not use future reports or restatements.",
    "related_indicators": [
      "general-piotroski-f-score",
      "general-accruals-ratio",
      "valuation-pb"
    ],
    "tags": [
      "質量",
      "F-Score",
      "價值陷阱"
    ],
    "references": [
      {
        "label_zh": "GitHub · Microsoft Qlib（AI 量化投資平台）",
        "label_en": "GitHub · Microsoft Qlib (AI quantitative platform)",
        "url": "https://github.com/microsoft/qlib"
      },
      {
        "label_zh": "GitHub · Alphalens-reloaded（因子績效分析）",
        "label_en": "GitHub · Alphalens-reloaded (factor performance analysis)",
        "url": "https://github.com/stefan-jansen/alphalens-reloaded"
      },
      {
        "label_zh": "GitHub · OpenBB（開源金融資料與研究平台）",
        "label_en": "GitHub · OpenBB (open financial data and research platform)",
        "url": "https://github.com/OpenBB-finance/OpenBB"
      },
      {
        "label_zh": "GitHub · analysis_v2（因子、訊號與回測框架）",
        "label_en": "GitHub · analysis_v2 (factor, signal, and backtest framework)",
        "url": "https://github.com/yuping322/analysis_v2"
      }
    ]
  },
  {
    "id": "model-quality-accruals-ratio",
    "slug": "quality-accruals-ratio",
    "order": 13,
    "name_zh": "應計利潤比率（Accruals）",
    "name_en": "Accruals Ratio",
    "provider_zh": "Sloan／Piotroski",
    "provider_en": "Sloan / Piotroski",
    "category_zh": "財務質量與排雷",
    "category_en": "Financial quality & risk screening",
    "output_zh": "應計比率",
    "output_en": "Accruals ratio",
    "summary_zh": "（淨利潤−經營現金流）/總資產；應計部分越高，利潤越依賴會計估計而非現金實現。",
    "summary_en": "(Net income − operating cash flow) / total assets; higher accruals mean profit depends more on estimates than cash.",
    "methodology_zh": "以淨利潤減經營現金流，再除以總資產；Piotroski F-Score 中「低應計」即為一分。可與 F-Score、現金流轉換與盈利品質一起看。",
    "methodology_en": "Subtract operating cash flow from net income and divide by total assets; the low-accrual signal is one point in Piotroski F-Score. Use with cash conversion and earnings quality.",
    "algorithm_zh": "accruals_ratio = (net_income - operating_cash_flow) / total_assets",
    "algorithm_en": "accruals_ratio = (net_income - operating_cash_flow) / total_assets",
    "dimensions": [
      {
        "name_zh": "應計項目",
        "name_en": "Accruals",
        "detail_zh": "非現金利潤項目，越高代表越依賴估計。",
        "detail_en": "Non-cash profit items; higher means more reliance on estimates."
      },
      {
        "name_zh": "現金流",
        "name_en": "Cash flow",
        "detail_zh": "經營現金流是現金實現的對照。",
        "detail_en": "Operating cash flow is the cash-realisation check."
      },
      {
        "name_zh": "總資產",
        "name_en": "Total assets",
        "detail_zh": "用總資產標準化，便於跨公司比較。",
        "detail_en": "Scale by total assets for cross-company comparison."
      }
    ],
    "rating_zh": "高應計不必然是造假；成長型公司應計也可能高。",
    "rating_en": "High accruals are not necessarily fraud; fast-growing companies can also have high accruals.",
    "usage_zh": "用於盈餘品質、價值陷阱與 F-Score 交叉檢查。",
    "usage_en": "Use for earnings quality, value-trap screening, and F-Score cross-checks.",
    "limitations_zh": "會計準則、併購與營運資本變化會扭曲；不同行業應計水準不同。",
    "limitations_en": "Accounting rules, M&A, and working-capital changes distort; accrual levels differ by industry.",
    "training_label_zh": "使用當時淨利潤、經營現金流與總資產；不可用未來現金流回填。",
    "training_label_en": "Use net income, operating cash flow, and total assets available then; do not backfill future cash flow.",
    "related_indicators": [
      "general-accruals-ratio",
      "general-piotroski-f-score",
      "general-ocf-to-net-income"
    ],
    "tags": [
      "質量",
      "應計",
      "盈餘品質"
    ],
    "references": [
      {
        "label_zh": "GitHub · Microsoft Qlib（AI 量化投資平台）",
        "label_en": "GitHub · Microsoft Qlib (AI quantitative platform)",
        "url": "https://github.com/microsoft/qlib"
      },
      {
        "label_zh": "GitHub · Alphalens-reloaded（因子績效分析）",
        "label_en": "GitHub · Alphalens-reloaded (factor performance analysis)",
        "url": "https://github.com/stefan-jansen/alphalens-reloaded"
      },
      {
        "label_zh": "GitHub · OpenBB（開源金融資料與研究平台）",
        "label_en": "GitHub · OpenBB (open financial data and research platform)",
        "url": "https://github.com/OpenBB-finance/OpenBB"
      },
      {
        "label_zh": "GitHub · analysis_v2（因子、訊號與回測框架）",
        "label_en": "GitHub · analysis_v2 (factor, signal, and backtest framework)",
        "url": "https://github.com/yuping322/analysis_v2"
      }
    ]
  },
  {
    "id": "model-quality-graham-g-score",
    "slug": "quality-graham-g-score",
    "order": 14,
    "name_zh": "Graham G-Score（防禦型質量評分）",
    "name_en": "Graham G-Score (Defensive Quality Score)",
    "provider_zh": "Graham",
    "provider_en": "Graham",
    "category_zh": "財務質量與排雷",
    "category_en": "Financial quality & risk screening",
    "output_zh": "G-Score 0–5",
    "output_en": "G-Score 0–5",
    "summary_zh": "五個二元信號：流動比率≥2、淨流動資產覆蓋長期負債、連續三年分紅、連續三年無盈利赤字、EPS 三年增長≥10%。",
    "summary_en": "Five binary signals: current ratio ≥2, net current assets cover long-term debt, three years of dividends, three years without earnings deficits, and three-year EPS growth ≥10%.",
    "methodology_zh": "把格雷厄姆防禦型投資者的財務底線轉成 0–5 分；與 F-Score 互補，前者偏防禦與股息，後者偏財務改善信號。",
    "methodology_en": "Converts Graham’s defensive-investor balance-sheet floor into a 0–5 score; complements Piotroski F-Score, which focuses more on improvement signals.",
    "algorithm_zh": "signals = [current_ratio >= 2,\n           net_current_assets > long_term_debt,\n           dividends_paid_3y,\n           no_earnings_deficit_3y,\n           eps_growth_3y >= 10]\nscore = sum(signals)",
    "algorithm_en": "signals = [current_ratio >= 2,\n           net_current_assets > long_term_debt,\n           dividends_paid_3y,\n           no_earnings_deficit_3y,\n           eps_growth_3y >= 10]\nscore = sum(signals)",
    "dimensions": [
      {
        "name_zh": "流動性",
        "name_en": "Liquidity",
        "detail_zh": "流動比率與淨流動資產覆蓋長期負債。",
        "detail_en": "Current ratio and net current assets covering long-term debt."
      },
      {
        "name_zh": "盈利穩定",
        "name_en": "Earnings stability",
        "detail_zh": "連續三年無赤字與 EPS 增長。",
        "detail_en": "No deficits for three years and EPS growth."
      },
      {
        "name_zh": "股息記錄",
        "name_en": "Dividend record",
        "detail_zh": "連續三年派息。",
        "detail_en": "Dividends paid for three consecutive years."
      }
    ],
    "rating_zh": "高分偏向防禦型資產；對高成長或無股息公司不友好。",
    "rating_en": "A high score favours defensive assets; it is unfriendly to high-growth or no-dividend companies.",
    "usage_zh": "用於防禦型價值、股息與資產負債表質量篩選。",
    "usage_en": "Use for defensive value, dividend, and balance-sheet quality screens.",
    "limitations_zh": "行業差異、會計期間與股息政策會影響；5 分只是底線，不是回報保證。",
    "limitations_en": "Industry, period, and dividend policy matter; 5 points is a floor, not a return guarantee.",
    "training_label_zh": "所有信號只能用當時已公布的三年歷史；不可用未來盈利或股息。",
    "training_label_en": "All signals must use the three-year history available then; do not use future earnings or dividends.",
    "related_indicators": [
      "general-graham-g-score",
      "general-current-ratio",
      "general-dividend-per-share"
    ],
    "tags": [
      "質量",
      "G-Score",
      "防禦型"
    ],
    "references": [
      {
        "label_zh": "GitHub · Microsoft Qlib（AI 量化投資平台）",
        "label_en": "GitHub · Microsoft Qlib (AI quantitative platform)",
        "url": "https://github.com/microsoft/qlib"
      },
      {
        "label_zh": "GitHub · Alphalens-reloaded（因子績效分析）",
        "label_en": "GitHub · Alphalens-reloaded (factor performance analysis)",
        "url": "https://github.com/stefan-jansen/alphalens-reloaded"
      },
      {
        "label_zh": "GitHub · OpenBB（開源金融資料與研究平台）",
        "label_en": "GitHub · OpenBB (open financial data and research platform)",
        "url": "https://github.com/OpenBB-finance/OpenBB"
      },
      {
        "label_zh": "GitHub · analysis_v2（因子、訊號與回測框架）",
        "label_en": "GitHub · analysis_v2 (factor, signal, and backtest framework)",
        "url": "https://github.com/yuping322/analysis_v2"
      }
    ]
  },
  {
    "id": "model-quality-cash-cow-cfor",
    "slug": "quality-cash-cow-cfor",
    "order": 15,
    "name_zh": "現金牛／CFOR 分析體系",
    "name_en": "Cash Cow / CFOR Framework",
    "provider_zh": "國聯民生",
    "provider_en": "Guolian Minsheng",
    "category_zh": "財務質量與排雷",
    "category_en": "Financial quality & risk screening",
    "output_zh": "CFOR、自由現金流轉化率",
    "output_en": "CFOR and free-cash-flow conversion",
    "summary_zh": "以 CFOR 框架評估盈利能力與資產的現金生成效率，核心是自由現金流轉化率。",
    "summary_en": "Uses the CFOR framework to assess profitability and cash generation from assets, centred on free-cash-flow conversion.",
    "methodology_zh": "把自由現金流與營運資產、利潤與現金流轉化連結，形成現金牛組合的質量刻度；國聯民生「中證 800 現金牛組合」以 CFOR 作為核心。",
    "methodology_en": "Links free cash flow to operating assets and profit, measuring cash conversion for a cash-cow portfolio; Guolian Minsheng’s CSI 800 cash-cow portfolio uses CFOR as a core measure.",
    "algorithm_zh": "cfor = free_cash_flow / operating_assets\nfcf_conversion = free_cash_flow / net_income\nrank = sort(cfor, descending)",
    "algorithm_en": "cfor = free_cash_flow / operating_assets\nfcf_conversion = free_cash_flow / net_income\nrank = sort(cfor, descending)",
    "dimensions": [
      {
        "name_zh": "現金生成",
        "name_en": "Cash generation",
        "detail_zh": "自由現金流相對營運資產。",
        "detail_en": "Free cash flow relative to operating assets."
      },
      {
        "name_zh": "轉化率",
        "name_en": "Conversion",
        "detail_zh": "FCF 相對淨利潤，衡量利潤含金量。",
        "detail_en": "FCF relative to net income, measuring earnings cash conversion."
      },
      {
        "name_zh": "營運資產",
        "name_en": "Operating assets",
        "detail_zh": "需剔除金融資產與非經營資產。",
        "detail_en": "Exclude financial and non-operating assets."
      }
    ],
    "rating_zh": "高 CFOR 可能來自資本開支不足；需看成長與再投資。",
    "rating_en": "High CFOR may reflect underinvestment; read with growth and reinvestment.",
    "usage_zh": "用於現金牛組合、質量排序與現金流轉化比較。",
    "usage_en": "Use for cash-cow portfolios, quality ranking, and cash-conversion comparison.",
    "limitations_zh": "營運資產定義與資本開支口徑會影響結果；不同行業差異大。",
    "limitations_en": "Operating-asset definitions and capital spending affect results; industries differ.",
    "training_label_zh": "使用當時的營運資產與自由現金流；不可用未來資本開支或現金流。",
    "training_label_en": "Use operating assets and free cash flow available then; do not use future capital spending or cash flow.",
    "related_indicators": [
      "general-free-cashflow",
      "general-ocf-to-net-income",
      "general-asset-turnover"
    ],
    "tags": [
      "質量",
      "CFOR",
      "現金牛"
    ],
    "references": [
      {
        "label_zh": "GitHub · Microsoft Qlib（AI 量化投資平台）",
        "label_en": "GitHub · Microsoft Qlib (AI quantitative platform)",
        "url": "https://github.com/microsoft/qlib"
      },
      {
        "label_zh": "GitHub · Alphalens-reloaded（因子績效分析）",
        "label_en": "GitHub · Alphalens-reloaded (factor performance analysis)",
        "url": "https://github.com/stefan-jansen/alphalens-reloaded"
      },
      {
        "label_zh": "GitHub · OpenBB（開源金融資料與研究平台）",
        "label_en": "GitHub · OpenBB (open financial data and research platform)",
        "url": "https://github.com/OpenBB-finance/OpenBB"
      },
      {
        "label_zh": "GitHub · analysis_v2（因子、訊號與回測框架）",
        "label_en": "GitHub · analysis_v2 (factor, signal, and backtest framework)",
        "url": "https://github.com/yuping322/analysis_v2"
      }
    ]
  },
  {
    "id": "model-quality-gross-profit-assets",
    "slug": "quality-gross-profit-assets",
    "order": 16,
    "name_zh": "毛利資產比（GP/Assets）",
    "name_en": "Gross Profit to Assets (GP/Assets)",
    "provider_zh": "Novy-Marx",
    "provider_en": "Novy-Marx",
    "category_zh": "財務質量與排雷",
    "category_en": "Financial quality & risk screening",
    "output_zh": "GP/Assets",
    "output_en": "GP/Assets",
    "summary_zh": "以（營收−COGS）/總資產衡量單位資產創造的毛利，是品質因子代理。",
    "summary_en": "Measures gross profit per unit of assets, (revenue − COGS) / total assets, as a quality proxy.",
    "methodology_zh": "Novy-Marx 提出的品質代理；毛利比淨利潤更難被費用操縱，對大盤股的預測力相對穩健。常與 F-Score、應計比率一起作 QARP 組件。",
    "methodology_en": "A quality proxy from Novy-Marx; gross profit is harder to manipulate through expenses than net income and has been relatively robust in large caps. Commonly combined with F-Score and accruals in QARP.",
    "algorithm_zh": "gp_assets = (revenue - cogs) / total_assets",
    "algorithm_en": "gp_assets = (revenue - cogs) / total_assets",
    "dimensions": [
      {
        "name_zh": "毛利",
        "name_en": "Gross profit",
        "detail_zh": "營收減銷貨成本，排除費用操縱。",
        "detail_en": "Revenue less COGS, reducing expense manipulation."
      },
      {
        "name_zh": "資產效率",
        "name_en": "Asset efficiency",
        "detail_zh": "以總資產標準化，衡量單位資產毛利。",
        "detail_en": "Scale by total assets to measure gross profit per unit of assets."
      },
      {
        "name_zh": "行業調整",
        "name_en": "Industry adjustment",
        "detail_zh": "需在同業與商業模式內比較。",
        "detail_en": "Compare within industry and business model."
      }
    ],
    "rating_zh": "高分不代表一定便宜；需與估值、增長與風險一起看。",
    "rating_en": "A high score is not necessarily cheap; read with valuation, growth, and risk.",
    "usage_zh": "用於質量因子、QARP 與價值池品質分層。",
    "usage_en": "Use for quality factors, QARP, and quality stratification of value pools.",
    "limitations_zh": "重資產與輕資產行業不可直接比較；毛利未扣營運費用。",
    "limitations_en": "Asset-heavy and asset-light models are not directly comparable; gross profit excludes operating expenses.",
    "training_label_zh": "使用當時的營收、COGS 與總資產；不可用未來重述。",
    "training_label_en": "Use revenue, COGS, and assets available then; do not use future restatements.",
    "related_indicators": [
      "general-gross-margin",
      "general-asset-turnover",
      "general-piotroski-f-score"
    ],
    "tags": [
      "質量",
      "GP/Assets",
      "Novy-Marx"
    ],
    "references": [
      {
        "label_zh": "GitHub · Microsoft Qlib（AI 量化投資平台）",
        "label_en": "GitHub · Microsoft Qlib (AI quantitative platform)",
        "url": "https://github.com/microsoft/qlib"
      },
      {
        "label_zh": "GitHub · Alphalens-reloaded（因子績效分析）",
        "label_en": "GitHub · Alphalens-reloaded (factor performance analysis)",
        "url": "https://github.com/stefan-jansen/alphalens-reloaded"
      },
      {
        "label_zh": "GitHub · OpenBB（開源金融資料與研究平台）",
        "label_en": "GitHub · OpenBB (open financial data and research platform)",
        "url": "https://github.com/OpenBB-finance/OpenBB"
      },
      {
        "label_zh": "GitHub · analysis_v2（因子、訊號與回測框架）",
        "label_en": "GitHub · analysis_v2 (factor, signal, and backtest framework)",
        "url": "https://github.com/yuping322/analysis_v2"
      }
    ]
  },
  {
    "id": "model-value-trap-qarp",
    "slug": "value-trap-qarp",
    "order": 17,
    "name_zh": "QARP（Quality-at-a-Reasonable-Price）",
    "name_en": "Quality-at-a-Reasonable-Price (QARP)",
    "provider_zh": "QARP 框架",
    "provider_en": "QARP framework",
    "category_zh": "價值陷阱規避",
    "category_en": "Value-trap avoidance",
    "output_zh": "QARP 分數／合格池",
    "output_en": "QARP score / eligible pool",
    "summary_zh": "在低估值池中疊加盈利能力、應計品質與資本結構稳健性，把暫時折價與結構性價值陷阱分開。",
    "summary_en": "Adds profitability, accrual quality, and balance-sheet strength to a low-valuation pool to separate temporary discounts from structural value traps.",
    "methodology_zh": "先以 PE、PB 或 FCF/EV 篩出低估值池，再加入 ROIC、毛利率、應計比率與負債條件；常用 F-Score、GP/Assets、應計利潤作為元件。",
    "methodology_en": "Screen a low-valuation pool with PE, PB, or FCF/EV, then add ROIC, gross margin, accruals, and leverage conditions; F-Score, GP/Assets, and accruals are common components.",
    "algorithm_zh": "universe = low_valuation_pool\nqualified = [stock for stock in universe if quality_score(stock) >= threshold]\nrank = sort(qualified, by=value_and_quality)",
    "algorithm_en": "universe = low_valuation_pool\nqualified = [stock for stock in universe if quality_score(stock) >= threshold]\nrank = sort(qualified, by=value_and_quality)",
    "dimensions": [
      {
        "name_zh": "估值",
        "name_en": "Valuation",
        "detail_zh": "先進入便宜池，再做品質過濾。",
        "detail_en": "Enter a cheap pool first, then filter for quality."
      },
      {
        "name_zh": "盈利能力",
        "name_en": "Profitability",
        "detail_zh": "ROIC、毛利率與現金流轉化。",
        "detail_en": "ROIC, gross margin, and cash conversion."
      },
      {
        "name_zh": "排雷",
        "name_en": "Risk screen",
        "detail_zh": "應計品質、財務槓桿與流動性。",
        "detail_en": "Accrual quality, leverage, and liquidity."
      }
    ],
    "rating_zh": "QARP 是流程而非單一公式；參數選擇會改變結果。",
    "rating_en": "QARP is a process, not a single formula; parameter choices change results.",
    "usage_zh": "用於價值陷阱過濾、低估值池品質分層與組合建構。",
    "usage_en": "Use for value-trap filtering, low-valuation quality tiers, and portfolio construction.",
    "limitations_zh": "品質因子與估值因子可能同時失效；需避免過度擬合與前視偏差。",
    "limitations_en": "Quality and value factors can fail together; avoid overfitting and look-ahead bias.",
    "training_label_zh": "所有質量信號只能用當時已公布資料；不可用未來股價或未來財務。",
    "training_label_en": "All quality signals must use information available then; do not use future prices or financials.",
    "related_indicators": [
      "general-piotroski-f-score",
      "general-accruals-ratio",
      "general-roic"
    ],
    "tags": [
      "價值陷阱",
      "QARP",
      "質量"
    ],
    "references": [
      {
        "label_zh": "GitHub · Microsoft Qlib（AI 量化投資平台）",
        "label_en": "GitHub · Microsoft Qlib (AI quantitative platform)",
        "url": "https://github.com/microsoft/qlib"
      },
      {
        "label_zh": "GitHub · Alphalens-reloaded（因子績效分析）",
        "label_en": "GitHub · Alphalens-reloaded (factor performance analysis)",
        "url": "https://github.com/stefan-jansen/alphalens-reloaded"
      },
      {
        "label_zh": "GitHub · OpenBB（開源金融資料與研究平台）",
        "label_en": "GitHub · OpenBB (open financial data and research platform)",
        "url": "https://github.com/OpenBB-finance/OpenBB"
      },
      {
        "label_zh": "GitHub · analysis_v2（因子、訊號與回測框架）",
        "label_en": "GitHub · analysis_v2 (factor, signal, and backtest framework)",
        "url": "https://github.com/yuping322/analysis_v2"
      }
    ]
  },
  {
    "id": "model-value-trap-idiosyncratic-factor",
    "slug": "value-trap-idiosyncratic-factor",
    "order": 18,
    "name_zh": "特異度因子（Idiosyncratic Factor）",
    "name_en": "Idiosyncratic Factor",
    "provider_zh": "南華基金黃志鋼",
    "provider_en": "Nanhua Fund Huang Zhigang",
    "category_zh": "價值陷阱規避",
    "category_en": "Value-trap avoidance",
    "output_zh": "特異度／殘差排序",
    "output_en": "Idiosyncratic residual ranking",
    "summary_zh": "透過市場模型剝離共同波動，捕捉個股層面的異常定價與基本面背離。",
    "summary_en": "Removes common market variation through a market model to capture stock-specific mispricing and fundamentals divergence.",
    "methodology_zh": "以個股報酬對市場報酬回歸，取殘差或特異度；南華基金黃志鋼在價值陷阱篩除中使用個股診斷與價量指標，並指出特異度因子可提高篩除有效性。",
    "methodology_en": "Regress stock returns on market returns and use residuals or idiosyncratic variation; Nanhua Fund’s Huang Zhigang uses stock diagnostics and price-volume indicators in value-trap screening and notes improved efficacy from idiosyncratic factors.",
    "algorithm_zh": "for stock in universe:\n    model = regress(stock_return, market_return)\n    residual = stock_return - predicted(model)\n    idiosyncratic = volatility(residual)\nrank = sort(idiosyncratic)",
    "algorithm_en": "for stock in universe:\n    model = regress(stock_return, market_return)\n    residual = stock_return - predicted(model)\n    idiosyncratic = volatility(residual)\nrank = sort(idiosyncratic)",
    "dimensions": [
      {
        "name_zh": "市場模型",
        "name_en": "Market model",
        "detail_zh": "剝離市場 beta，留下個股特異部分。",
        "detail_en": "Remove market beta to isolate stock-specific variation."
      },
      {
        "name_zh": "定價偏離",
        "name_en": "Mispricing",
        "detail_zh": "殘差與基本面背離可作風險或機會。",
        "detail_en": "Residual divergence from fundamentals can signal risk or opportunity."
      },
      {
        "name_zh": "價量診斷",
        "name_en": "Price-volume diagnostics",
        "detail_zh": "結合個股診斷與價量，避免單一信號。",
        "detail_en": "Combine stock diagnostics and price-volume signals."
      }
    ],
    "rating_zh": "特異度不是方向信號；高特異度可能代表風險，不是必然超額報酬。",
    "rating_en": "Idiosyncratic variation is not directional; high idiosyncrasy can mean risk, not automatic excess return.",
    "usage_zh": "用於價值陷阱篩除、風險預算與個股異常監控。",
    "usage_en": "Use for value-trap screening, risk budgeting, and stock anomaly monitoring.",
    "limitations_zh": "市場模型與窗口選擇會影響；流動性與極端事件會扭曲。",
    "limitations_en": "Market model and window choices matter; liquidity and extreme events distort.",
    "training_label_zh": "訓練時只能用當時可得的報酬與市場資料；不可用未來殘差。",
    "training_label_en": "Use only returns and market data available then; do not use future residuals.",
    "related_indicators": [
      "valuation-pb",
      "general-accruals-ratio",
      "general-beneish-m-score"
    ],
    "tags": [
      "價值陷阱",
      "特異度",
      "南華基金"
    ],
    "references": [
      {
        "label_zh": "GitHub · Microsoft Qlib（AI 量化投資平台）",
        "label_en": "GitHub · Microsoft Qlib (AI quantitative platform)",
        "url": "https://github.com/microsoft/qlib"
      },
      {
        "label_zh": "GitHub · Alphalens-reloaded（因子績效分析）",
        "label_en": "GitHub · Alphalens-reloaded (factor performance analysis)",
        "url": "https://github.com/stefan-jansen/alphalens-reloaded"
      },
      {
        "label_zh": "GitHub · OpenBB（開源金融資料與研究平台）",
        "label_en": "GitHub · OpenBB (open financial data and research platform)",
        "url": "https://github.com/OpenBB-finance/OpenBB"
      },
      {
        "label_zh": "GitHub · analysis_v2（因子、訊號與回測框架）",
        "label_en": "GitHub · analysis_v2 (factor, signal, and backtest framework)",
        "url": "https://github.com/yuping322/analysis_v2"
      }
    ]
  },
  {
    "id": "model-value-trap-intangible-adjusted-bp",
    "slug": "value-trap-intangible-adjusted-bp",
    "order": 19,
    "name_zh": "無形資產調整的帳面市值比",
    "name_en": "Intangible-Adjusted Book-to-Price",
    "provider_zh": "學術研究",
    "provider_en": "Academic research",
    "category_zh": "價值陷阱規避",
    "category_en": "Value-trap avoidance",
    "output_zh": "調整後 BP",
    "output_en": "Adjusted book-to-price",
    "summary_zh": "傳統 BP 會系統性低估無形資產密集企業；調整後 BP 可避免誤殺高質量公司，也減少過度暴露於硬資產衰退。",
    "summary_en": "Traditional BP systematically understates intangible-heavy companies; an adjusted BP avoids rejecting high-quality firms and over-exposure to declining hard-asset businesses.",
    "methodology_zh": "把研發、品牌、軟體等無形投入資本化後加回帳面價值，或在帳面價值中調整無形資產；再除以市值。屬於價值陷阱規避中的會計口徑修正。",
    "methodology_en": "Capitalise R&D, brand, and software intangibles into book value, or adjust book value for intangibles, then divide by market value. This is an accounting-basis correction within value-trap avoidance.",
    "algorithm_zh": "adjusted_book = book_equity + capitalised_intangibles\nadjusted_bp = adjusted_book / market_value",
    "algorithm_en": "adjusted_book = book_equity + capitalised_intangibles\nadjusted_bp = adjusted_book / market_value",
    "dimensions": [
      {
        "name_zh": "無形投入",
        "name_en": "Intangible investment",
        "detail_zh": "研發、品牌、軟體與組織資本。",
        "detail_en": "R&D, brand, software, and organisational capital."
      },
      {
        "name_zh": "會計調整",
        "name_en": "Accounting adjustment",
        "detail_zh": "資本化與攤銷年限需一致。",
        "detail_en": "Capitalisation and amortisation periods must be consistent."
      },
      {
        "name_zh": "價值陷阱",
        "name_en": "Value trap",
        "detail_zh": "避免把會計低估當成便宜。",
        "detail_en": "Avoid mistaking accounting understatement for cheapness."
      }
    ],
    "rating_zh": "調整後的 BP 更複雜，參數與行業差異大；不是單一正確答案。",
    "rating_en": "Adjusted BP is more complex with large parameter and industry differences; there is no single right answer.",
    "usage_zh": "用於無形資產密集行業、QARP 與價值陷阱會計修正。",
    "usage_en": "Use for intangible-heavy industries, QARP, and accounting corrections in value-trap analysis.",
    "limitations_zh": "無形資產資本化缺乏統一標準；研發效率與攤銷假設會驅動結果。",
    "limitations_en": "Intangible capitalisation lacks a single standard; R&D efficiency and amortisation assumptions drive results.",
    "training_label_zh": "使用當時的研發、無形資產與帳面價值；不可用未來資本化或未來市值。",
    "training_label_en": "Use R&D, intangibles, and book value available then; do not use future capitalisation or market value.",
    "related_indicators": [
      "valuation-bp",
      "valuation-pb",
      "general-accruals-ratio"
    ],
    "tags": [
      "價值陷阱",
      "無形資產",
      "BP"
    ],
    "references": [
      {
        "label_zh": "GitHub · Microsoft Qlib（AI 量化投資平台）",
        "label_en": "GitHub · Microsoft Qlib (AI quantitative platform)",
        "url": "https://github.com/microsoft/qlib"
      },
      {
        "label_zh": "GitHub · Alphalens-reloaded（因子績效分析）",
        "label_en": "GitHub · Alphalens-reloaded (factor performance analysis)",
        "url": "https://github.com/stefan-jansen/alphalens-reloaded"
      },
      {
        "label_zh": "GitHub · OpenBB（開源金融資料與研究平台）",
        "label_en": "GitHub · OpenBB (open financial data and research platform)",
        "url": "https://github.com/OpenBB-finance/OpenBB"
      },
      {
        "label_zh": "GitHub · analysis_v2（因子、訊號與回測框架）",
        "label_en": "GitHub · analysis_v2 (factor, signal, and backtest framework)",
        "url": "https://github.com/yuping322/analysis_v2"
      }
    ]
  },
  {
    "id": "model-dividend-quality-model",
    "slug": "dividend-quality-model",
    "order": 20,
    "name_zh": "紅利質量模型（紅利＋質量）",
    "name_en": "Dividend Quality Model (Dividend + Quality)",
    "provider_zh": "上證紅利質量指數",
    "provider_en": "SSE Dividend Quality Index",
    "category_zh": "紅利與股東回報",
    "category_en": "Dividend & shareholder return",
    "output_zh": "紅利質量分數／合格池",
    "output_en": "Dividend quality score / eligible pool",
    "summary_zh": "不單純追逐靜態高股息，而是在高股息池中疊加盈利持續性、分紅穩定性、ROE 波動與現金流質量。",
    "summary_en": "Does not chase static high yield; adds earnings persistence, dividend stability, ROE volatility, and cash-flow quality to a high-dividend pool.",
    "methodology_zh": "先篩高股息，再用盈利持續性、分紅穩定性、ROE 波動率與現金流質量過濾；上證紅利質量指數即以股利支付率、股息率、ROE 波動率等綜合篩選。",
    "methodology_en": "Screen high yield first, then filter by earnings persistence, dividend stability, ROE volatility, and cash-flow quality; the SSE Dividend Quality Index uses payout, yield, and ROE volatility among its criteria.",
    "algorithm_zh": "universe = high_dividend_pool\nqualified = [stock for stock in universe if stable_dividends(stock) and earnings_quality(stock) and low_roe_volatility(stock)]\nrank = sort(qualified, by=quality_and_yield)",
    "algorithm_en": "universe = high_dividend_pool\nqualified = [stock for stock in universe if stable_dividends(stock) and earnings_quality(stock) and low_roe_volatility(stock)]\nrank = sort(qualified, by=quality_and_yield)",
    "dimensions": [
      {
        "name_zh": "股息",
        "name_en": "Dividend",
        "detail_zh": "股息率與支付率。",
        "detail_en": "Dividend yield and payout ratio."
      },
      {
        "name_zh": "盈利穩定",
        "name_en": "Earnings stability",
        "detail_zh": "盈利與 ROE 波動。",
        "detail_en": "Earnings and ROE volatility."
      },
      {
        "name_zh": "現金流",
        "name_en": "Cash flow",
        "detail_zh": "現金流覆蓋與質量。",
        "detail_en": "Cash-flow coverage and quality."
      }
    ],
    "rating_zh": "靜態高股息可能是股價下跌的結果；可持續現金流才是真實回報。",
    "rating_en": "A high static yield can be the result of a falling price; sustainable cash flow is the real return.",
    "usage_zh": "用於紅利質量、股息組合與股東回報篩選。",
    "usage_en": "Use for dividend quality, dividend portfolios, and shareholder-return screens.",
    "limitations_zh": "高股息行業集中、利率敏感與 REITs 差異；需看一次性收益。",
    "limitations_en": "High-yield sectors are concentrated, rate-sensitive, and differ for REITs; watch one-off income.",
    "training_label_zh": "股息與盈利只能用當時已宣佈與已公布資料；不可用未來派息。",
    "training_label_en": "Dividends and earnings must use information announced or reported then; do not use future payouts.",
    "related_indicators": [
      "valuation-dividend-yield",
      "general-dividend-payout-ratio",
      "general-dividend-coverage"
    ],
    "tags": [
      "紅利",
      "質量",
      "股東回報"
    ],
    "references": [
      {
        "label_zh": "GitHub · Microsoft Qlib（AI 量化投資平台）",
        "label_en": "GitHub · Microsoft Qlib (AI quantitative platform)",
        "url": "https://github.com/microsoft/qlib"
      },
      {
        "label_zh": "GitHub · Alphalens-reloaded（因子績效分析）",
        "label_en": "GitHub · Alphalens-reloaded (factor performance analysis)",
        "url": "https://github.com/stefan-jansen/alphalens-reloaded"
      },
      {
        "label_zh": "GitHub · OpenBB（開源金融資料與研究平台）",
        "label_en": "GitHub · OpenBB (open financial data and research platform)",
        "url": "https://github.com/OpenBB-finance/OpenBB"
      },
      {
        "label_zh": "GitHub · analysis_v2（因子、訊號與回測框架）",
        "label_en": "GitHub · analysis_v2 (factor, signal, and backtest framework)",
        "url": "https://github.com/yuping322/analysis_v2"
      }
    ]
  },
  {
    "id": "model-dividend-plus-buyback-return",
    "slug": "dividend-plus-buyback-return",
    "order": 21,
    "name_zh": "分紅＋回購綜合回報率",
    "name_en": "Dividend + Buyback Shareholder Return",
    "provider_zh": "廣發基金田文舟",
    "provider_en": "GF Fund Tian Wenzhou",
    "category_zh": "紅利與股東回報",
    "category_en": "Dividend & shareholder return",
    "output_zh": "股東總回報率",
    "output_en": "Total shareholder return",
    "summary_zh": "把現金分紅與股份回購加總，再除以市值；田文舟把「分紅率＋回購 > 40%」作為硬性指標。",
    "summary_en": "Adds cash dividends and buybacks and divides by market value; Tian Wenzhou uses “payout + buyback > 40%” as a hard test.",
    "methodology_zh": "以（現金分紅＋股份回購）/市值衡量股東總回報；田文舟以此檢驗企業回報股東的意願與能力。回購在低估時更具每股增厚效應。",
    "methodology_en": "Calculate (cash dividends + buybacks) / market value. Tian Wenzhou uses it to test willingness and ability to return cash; buybacks are more accretive per share when the stock is undervalued.",
    "algorithm_zh": "shareholder_return = (dividends + buybacks) / market_value",
    "algorithm_en": "shareholder_return = (dividends + buybacks) / market_value",
    "dimensions": [
      {
        "name_zh": "現金分紅",
        "name_en": "Cash dividends",
        "detail_zh": "常規與特別股息需區分。",
        "detail_en": "Separate regular and special dividends."
      },
      {
        "name_zh": "股份回購",
        "name_en": "Buybacks",
        "detail_zh": "需看是否真正註銷或抵消稀釋。",
        "detail_en": "Check whether buybacks retire shares or offset dilution."
      },
      {
        "name_zh": "回報率",
        "name_en": "Return rate",
        "detail_zh": "相對市值的股東回報。",
        "detail_en": "Shareholder return relative to market value."
      }
    ],
    "rating_zh": "高回報率可能來自股價下跌或一次性特別股息；需看可持續性。",
    "rating_en": "A high return rate may come from a falling price or a special dividend; check sustainability.",
    "usage_zh": "用於股東回報、資本配置與紅利組合篩選。",
    "usage_en": "Use for shareholder return, capital allocation, and dividend portfolio screens.",
    "limitations_zh": "回購可能只是一次性；舉債回購與高股息不可持續。",
    "limitations_en": "Buybacks can be one-off; debt-funded buybacks and high dividends are not sustainable.",
    "training_label_zh": "只使用當時已公告的股息與回購；不可用未來回購計劃。",
    "training_label_en": "Use only announced dividends and buybacks; do not use future buyback plans.",
    "related_indicators": [
      "general-dividend-payout-ratio",
      "general-dividend-per-share",
      "general-free-cashflow"
    ],
    "tags": [
      "紅利",
      "回購",
      "股東回報"
    ],
    "references": [
      {
        "label_zh": "GitHub · Microsoft Qlib（AI 量化投資平台）",
        "label_en": "GitHub · Microsoft Qlib (AI quantitative platform)",
        "url": "https://github.com/microsoft/qlib"
      },
      {
        "label_zh": "GitHub · Alphalens-reloaded（因子績效分析）",
        "label_en": "GitHub · Alphalens-reloaded (factor performance analysis)",
        "url": "https://github.com/stefan-jansen/alphalens-reloaded"
      },
      {
        "label_zh": "GitHub · OpenBB（開源金融資料與研究平台）",
        "label_en": "GitHub · OpenBB (open financial data and research platform)",
        "url": "https://github.com/OpenBB-finance/OpenBB"
      },
      {
        "label_zh": "GitHub · analysis_v2（因子、訊號與回測框架）",
        "label_en": "GitHub · analysis_v2 (factor, signal, and backtest framework)",
        "url": "https://github.com/yuping322/analysis_v2"
      }
    ]
  },
  {
    "id": "model-dividend-coverage-cash-flow",
    "slug": "dividend-coverage-cash-flow",
    "order": 22,
    "name_zh": "股息保障倍數與現金流覆蓋",
    "name_en": "Dividend Coverage and Cash-Flow Coverage",
    "provider_zh": "學術與實務",
    "provider_en": "Academic and practical",
    "category_zh": "紅利與股東回報",
    "category_en": "Dividend & shareholder return",
    "output_zh": "FCF/股息、經營現金流/股息",
    "output_en": "FCF/dividends and operating cash flow/dividends",
    "summary_zh": "以自由現金流或經營現金流覆蓋分紅支出的倍數，篩除借錢派息或耗盡資本開支的偽高股息。",
    "summary_en": "Uses free cash flow or operating cash flow to cover dividends, screening out debt-funded or underinvesting high-yield names.",
    "methodology_zh": "以 FCF 或 CFO 除以現金股利；倍數越高代表股息越安全。需與資本開支、負債與派息政策一起看。",
    "methodology_en": "Divide FCF or CFO by cash dividends; higher means safer dividends. Read with capital spending, debt, and payout policy.",
    "algorithm_zh": "fcf_coverage = free_cash_flow / dividends\ncfo_coverage = operating_cash_flow / dividends",
    "algorithm_en": "fcf_coverage = free_cash_flow / dividends\ncfo_coverage = operating_cash_flow / dividends",
    "dimensions": [
      {
        "name_zh": "現金流",
        "name_en": "Cash flow",
        "detail_zh": "FCF 與 CFO 都可作分子，但含義不同。",
        "detail_en": "Both FCF and CFO can be numerators with different meanings."
      },
      {
        "name_zh": "股息",
        "name_en": "Dividends",
        "detail_zh": "現金股利總額需與股數一致。",
        "detail_en": "Total cash dividends must match the share base."
      },
      {
        "name_zh": "資本開支",
        "name_en": "Capital spending",
        "detail_zh": "FCF 覆蓋不足可能是資本開支過高。",
        "detail_en": "Low FCF coverage can reflect high capital spending."
      }
    ],
    "rating_zh": "高倍數代表安全邊際，但也可能是低派息或資本開支不足。",
    "rating_en": "A high multiple means a safety buffer but can reflect low payout or underinvestment.",
    "usage_zh": "用於股息安全、紅利質量與價值陷阱篩選。",
    "usage_en": "Use for dividend safety, dividend quality, and value-trap screens.",
    "limitations_zh": "不同行業派息政策與資本開支需求差異大；一次性現金流會扭曲。",
    "limitations_en": "Payout policy and capital needs differ by industry; one-off cash flow distorts.",
    "training_label_zh": "使用當時的 FCF、CFO 與已宣派股息；不可用未來現金流。",
    "training_label_en": "Use FCF, CFO, and declared dividends available then; do not use future cash flow.",
    "related_indicators": [
      "general-dividend-coverage",
      "general-free-cashflow",
      "general-operating-cashflow"
    ],
    "tags": [
      "紅利",
      "股息保障",
      "現金流"
    ],
    "references": [
      {
        "label_zh": "GitHub · Microsoft Qlib（AI 量化投資平台）",
        "label_en": "GitHub · Microsoft Qlib (AI quantitative platform)",
        "url": "https://github.com/microsoft/qlib"
      },
      {
        "label_zh": "GitHub · Alphalens-reloaded（因子績效分析）",
        "label_en": "GitHub · Alphalens-reloaded (factor performance analysis)",
        "url": "https://github.com/stefan-jansen/alphalens-reloaded"
      },
      {
        "label_zh": "GitHub · OpenBB（開源金融資料與研究平台）",
        "label_en": "GitHub · OpenBB (open financial data and research platform)",
        "url": "https://github.com/OpenBB-finance/OpenBB"
      },
      {
        "label_zh": "GitHub · analysis_v2（因子、訊號與回測框架）",
        "label_en": "GitHub · analysis_v2 (factor, signal, and backtest framework)",
        "url": "https://github.com/yuping322/analysis_v2"
      }
    ]
  },
  {
    "id": "model-residual-income-model",
    "slug": "residual-income-model",
    "order": 23,
    "name_zh": "剩餘收益模型（RIM）",
    "name_en": "Residual Income Model (RIM)",
    "provider_zh": "Ohlson",
    "provider_en": "Ohlson",
    "category_zh": "剩餘收益與超額收益",
    "category_en": "Residual income & excess return",
    "output_zh": "RIM 內在價值",
    "output_en": "RIM intrinsic value",
    "summary_zh": "內在價值等於當前帳面價值加上未來超額收益（ROE−股權成本）的現值。",
    "summary_en": "Intrinsic value equals current book value plus the present value of future residual income (ROE − equity discount rate).",
    "methodology_zh": "V = BV + Σ[(NI − equity_discount_rate × prior_BV) / (1+equity_discount_rate)^t]。與護城河邏輯天然銜接：只有 ROE 持續高於資本成本，剩餘收益才為正。",
    "methodology_en": "V = BV + Σ[(NI − equity_discount_rate × prior_BV) / (1+equity_discount_rate)^t]. It links naturally to moats: residual income is positive only when ROE persists above the required return.",
    "algorithm_zh": "value = book_value_t\nfor i in horizon:\n    residual = net_income - equity_discount_rate * prior_book\n    value += residual / (1 + equity_discount_rate) ** i\n    book = prior_book + net_income - dividends",
    "algorithm_en": "value = book_value_t\nfor i in horizon:\n    residual = net_income - equity_discount_rate * prior_book\n    value += residual / (1 + equity_discount_rate) ** i\n    book = prior_book + net_income - dividends",
    "dimensions": [
      {
        "name_zh": "帳面價值",
        "name_en": "Book value",
        "detail_zh": "當前股東權益是估值錨。",
        "detail_en": "Current equity is the valuation anchor."
      },
      {
        "name_zh": "剩餘收益",
        "name_en": "Residual income",
        "detail_zh": "盈利超過股權成本的部分。",
        "detail_en": "Earnings above the equity discount rate."
      },
      {
        "name_zh": "股權成本",
        "name_en": "Equity discount rate",
        "detail_zh": "需與風險及資本結構匹配。",
        "detail_en": "Must match risk and capital structure."
      }
    ],
    "rating_zh": "RIM 對帳面價值與會計政策敏感；無形資產與成長公司需調整。",
    "rating_en": "RIM is sensitive to book value and accounting policy; adjust for intangibles and growth companies.",
    "usage_zh": "用於內在價值、ROE 持續性與護城河定價。",
    "usage_en": "Use for intrinsic value, ROE persistence, and moat pricing.",
    "limitations_zh": "帳面價值受會計政策影響；超額收益預測與股權成本假設主觀。",
    "limitations_en": "Book value is accounting-sensitive; residual-income forecasts and equity discount rates are subjective.",
    "training_label_zh": "所有未來盈利與股權成本假設需在當時可得；不可用未來財報或未來股價。",
    "training_label_en": "Future earnings and equity discount rate assumptions must be available at the time; do not use future financials or prices.",
    "related_indicators": [
      "general-roe",
      "valuation-wacc",
      "general-sustainable-growth"
    ],
    "tags": [
      "剩餘收益",
      "RIM",
      "Ohlson"
    ],
    "references": [
      {
        "label_zh": "GitHub · Microsoft Qlib（AI 量化投資平台）",
        "label_en": "GitHub · Microsoft Qlib (AI quantitative platform)",
        "url": "https://github.com/microsoft/qlib"
      },
      {
        "label_zh": "GitHub · Alphalens-reloaded（因子績效分析）",
        "label_en": "GitHub · Alphalens-reloaded (factor performance analysis)",
        "url": "https://github.com/stefan-jansen/alphalens-reloaded"
      },
      {
        "label_zh": "GitHub · OpenBB（開源金融資料與研究平台）",
        "label_en": "GitHub · OpenBB (open financial data and research platform)",
        "url": "https://github.com/OpenBB-finance/OpenBB"
      },
      {
        "label_zh": "GitHub · analysis_v2（因子、訊號與回測框架）",
        "label_en": "GitHub · analysis_v2 (factor, signal, and backtest framework)",
        "url": "https://github.com/yuping322/analysis_v2"
      }
    ]
  },
  {
    "id": "model-abnormal-earnings-growth-model",
    "slug": "abnormal-earnings-growth-model",
    "order": 24,
    "name_zh": "超額收益增長模型（AEG）",
    "name_en": "Abnormal Earnings Growth Model (AEG)",
    "provider_zh": "國聯民生",
    "provider_en": "Guolian Minsheng",
    "category_zh": "剩餘收益與超額收益",
    "category_en": "Residual income & excess return",
    "output_zh": "AEG／AEG-EP 排序",
    "output_en": "AEG / AEG-EP ranking",
    "summary_zh": "以帶息收益增長超過機會成本的部分作為價值來源；國聯民生 AEG 估值潛力組合以 AEG/EP 選 TOP100，再疊加股利再投資選 TOP50。",
    "summary_en": "Treats earnings growth above the opportunity return as the value source; Guolian Minsheng’s AEG portfolio selects TOP100 by AEG/EP and then TOP50 by dividend reinvestment.",
    "methodology_zh": "AEG 是盈利增長超過股權機會成本的部分；用 AEG/EP 作排序，再以股利再投資比率作第二層篩選。國聯民生報告稱該組合自 2014 年以來年化約 29.22%、夏普 1.16（報告結果，非本頁保證）。",
    "methodology_en": "AEG is earnings growth above the equity opportunity return; rank by AEG/EP and then by dividend reinvestment. Guolian Minsheng reported about 29.22% annualised return and a 1.16 Sharpe since 2014 (report figure, not a guarantee here).",
    "algorithm_zh": "aeg = earnings_t - equity_discount_rate * prior_earnings\nrank = sort(aeg / price_or_ep)\nsecond = sort(ranked, by=dividend_reinvestment_ratio)",
    "algorithm_en": "aeg = earnings_t - equity_discount_rate * prior_earnings\nrank = sort(aeg / price_or_ep)\nsecond = sort(ranked, by=dividend_reinvestment_ratio)",
    "dimensions": [
      {
        "name_zh": "超額增長",
        "name_en": "Abnormal growth",
        "detail_zh": "盈利增長高於機會成本的部分。",
        "detail_en": "Earnings growth above the opportunity return."
      },
      {
        "name_zh": "AEG/EP",
        "name_en": "AEG/EP",
        "detail_zh": "以每股指標標準化後排序。",
        "detail_en": "Rank after normalising by per-share or earnings metrics."
      },
      {
        "name_zh": "股利再投資",
        "name_en": "Dividend reinvestment",
        "detail_zh": "第二層篩選，衡量資本再配置。",
        "detail_en": "Second-stage filter for capital redeployment."
      }
    ],
    "rating_zh": "AEG 是模型排序，不是回報保證；報告績效可能來自特定樣本與期間。",
    "rating_en": "AEG is a ranking model, not a return guarantee; reported performance reflects a particular sample and period.",
    "usage_zh": "用於 AEG 估值、增長是否創造價值與股利再投資篩選。",
    "usage_en": "Use for AEG valuation, whether growth creates value, and dividend-reinvestment screens.",
    "limitations_zh": "AEG 依賴盈利預測與股權成本；高增長可能不可持續；報告績效有樣本偏差。",
    "limitations_en": "AEG depends on earnings forecasts and equity discount rates; high growth may not persist; reported performance has sample bias.",
    "training_label_zh": "盈利與股價只能用當時可得資料；不可用未來盈利或未來報告績效。",
    "training_label_en": "Use earnings and prices available then; do not use future earnings or future reported performance.",
    "related_indicators": [
      "general-roe",
      "valuation-wacc",
      "general-dividend-payout-ratio"
    ],
    "tags": [
      "剩餘收益",
      "AEG",
      "增長"
    ],
    "references": [
      {
        "label_zh": "GitHub · Microsoft Qlib（AI 量化投資平台）",
        "label_en": "GitHub · Microsoft Qlib (AI quantitative platform)",
        "url": "https://github.com/microsoft/qlib"
      },
      {
        "label_zh": "GitHub · Alphalens-reloaded（因子績效分析）",
        "label_en": "GitHub · Alphalens-reloaded (factor performance analysis)",
        "url": "https://github.com/stefan-jansen/alphalens-reloaded"
      },
      {
        "label_zh": "GitHub · OpenBB（開源金融資料與研究平台）",
        "label_en": "GitHub · OpenBB (open financial data and research platform)",
        "url": "https://github.com/OpenBB-finance/OpenBB"
      },
      {
        "label_zh": "GitHub · analysis_v2（因子、訊號與回測框架）",
        "label_en": "GitHub · analysis_v2 (factor, signal, and backtest framework)",
        "url": "https://github.com/yuping322/analysis_v2"
      }
    ]
  }
];

  FM.data = FM.data || {};
  FM.data.models = models;
  global.FM_MODELS = models;
})(window);
