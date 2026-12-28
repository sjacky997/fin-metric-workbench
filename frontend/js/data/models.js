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
  }
];

  FM.data = FM.data || {};
  FM.data.models = models;
  global.FM_MODELS = models;
})(window);
