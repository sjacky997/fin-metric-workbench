金融指標計算服務（fin-metric-workbench）· AI 工作交接文檔

版本：方案一（MVP · 無品牌 · 無積分付費版）
最後更新：2026-12-28
文檔用途：供其他 AI 工具或開發者繼承專案，確保上下文、架構、規範、已完成代碼與待辦事項一致。

> **2026-12-28 更新（優先於下方舊敘述）**
>
> - 指標總數更新為 347：宏觀 75、通用財務 58、行業 130、估值 26、技術分析 58。
> - 技術分析已成為獨立頂部導航模組，內含 58 個指標與五個技術子類；宏觀頁另有八個宏觀子類；`featureFlags.technical` 目前預設 `true`，可用 `?ff_technical=0` 或 `?ff=!technical` 隱藏入口。
> - 所有技術指標詳情頁加入概念圖解；公式顯示包含左側輸出符號與等號；14 個行業敏感指標有行業閾值表。
> - 英文標題已移除重複英文片段；GDP 中文名稱統一為「國內生產總值」。
> - 導航現為兩行：第一行為首頁、技術分析、搜尋、案例庫、意見反饋；第二行為全部、宏觀市場、通用財務、行業板塊、估值與市場，所有頁面都保留，分別前往 `index.html` / `macro.html` / `general.html` / `sector.html` / `valuation.html`。
> - 指標 YAML 新增 `interpretation`（判斷標準、短期影響、長期影響）、`key_terms`（關鍵詞說明）、`validation`（例如 DCF 的 `r > g`），並在指標百科視圖顯示；百科另有 References 多國資料來源。
> - 指標列表可在卡片與精簡列表之間切換；設定頁位於 `settings.html`，可調整語言、版面與功能開關。
> - 本地測試埠改為 8001；專案採用 Apache License 2.0。
> - 與下方舊條款衝突時，以本節與 `docs/00-product/project-status.md` 為準。

1. 專案定位與命名

項目	內容
根目錄／工作名	fin-metric-workbench
中文顯示名	金融指標計算服務
英文顯示名	Financial Indicator Workbench
前端包名	@fin-metric/web
後端服務名	@fin-metric/api
API 前綴	/api/v1
環境變量前綴	FIN_METRIC_
當前階段	方案一（基本面指標字典 + 輕量計算器）
1.1 核心定位

涵蓋宏觀市場指標、通用財務指標、行業板塊專業指標、估值與市場指標的公式查詢與計算。
目前以基本面分析為主；後期擴展技術分析。
零依賴、零打包工具：純 HTML + CSS + Vanilla JS（ES5 + IIFE），後端規劃 FastAPI（Python）。
2. 必須遵守的鐵律（AI 繼承時不可違反）

無品牌預設

不可引入參考圖中的 PolySci、香港理工大學、中國移動 Logo／機構認證。
頂部導航只保留中性網站標題（可選）與功能連結。
無積分／無付費／無權限制度

全站不可出現：免費、積分、PolyCoin、◈、cost、tier、credits、access、badge--free、badge--credit、badge--pro、card-credit、access_service、routes_access、access-rules。
所有指標公開免費，無需登入。
無品牌資源

public/icons/ 與 public/thumbnails/ 只放通用圖標與中性示意圖，不放 Logo。
標籤去重

卡片右上角已有分類徽章（宏觀市場／通用財務／行業板塊／估值與市場），下方 .card-tags 自動剔除重複詞：

宏觀：宏觀、宏觀市場、宏觀經濟、macro
通用：通用財務、通用、財務通用、general
行業：行業板塊、行業、行業專業、板塊、sector、industry、professional
估值：估值與市場、估值、市場、valuation、market
行業頁：若卡片徽章為「專業／通用」，額外剔除對應詞；選定具體行業時，剔除與當前行業名或其別名重複的標籤（如銀行頁剔除「銀行」「銀行業」）。
案例頁：剔除與案例類型徽章重複的「杜邦分析」「行業對標」「基礎計算」「杜邦」「對標」「基礎」「案例」。
技術分析開關（2026-12-28 更新）

featureFlags.technical 預設 true；技術分析為獨立頂部導航模組。
第二行分類導航為全部／宏觀市場／通用財務／行業板塊／估值與市場，所有頁面都保留；技術分析由第一行頂部導航單獨進入。
可透過 FM_CONFIG.featureFlags.technical 或 URL ?ff_technical=0 / ?ff=!technical 隱藏入口。
語言與文案

全站支援中英文切換，持久化於 localStorage 的 fm_lang（zh | en）。
文案集中於 frontend/public/locales/zh.json 與 en.json（命名空間結構）。
降級策略

所有 fetch /api/v1/* 失敗（後端未啟動、file:// 開啟）時，自動降級為頁面內置 FALLBACK_* 示例資料，不可報錯中斷。
意見反饋提交失敗時，暫存至 localStorage 的 fin_metric_feedback_local（最近 20 筆）。
防重複綁定

各組件／頁面腳本以 dataset.fm*Bound = "1" 標記，避免與其他腳本重複綁定事件。
自動啟動隔離

各頁面控制器（pages/*.js）僅在對應頁面自動初始化（依 location.pathname、nav-*[aria-current="page"] 或專屬 DOM ID 判斷），避免跨頁誤啟動。
3. 演進路線圖（P1 → P2 → P3）

階段	核心交付	關鍵能力	技術開關
P1（當前）	方案一：指標字典 + 輕量計算器	宏觀／通用／行業／估值／技術分析全量指標卡片、公式查詢、判斷標準、基礎計算器、搜尋、案例、反饋	technical=true（可關閉）
P2	方案二：基本面穿透工作台	行業頁「通用／專業分區」深化、宏觀因子靜態關聯標籤、宏觀情景手動試算	macroLinkage=true、macroScenario=true
P3	方案三：模塊化公式引擎 + 技術面插件	公式沙盒、自定義合成因子、批量計算/API、宏觀即時聯算、技術面插件（OHLCV/均線/動量/波動率）與基本面融合	formulaSandbox=true、batchCalculation=true、macroRealtime=true、technicalPlugin=true、technicalFusion=true
4. 完整檔案架構（Monorepo）

text
fin-metric-workbench/
├── frontend/
│   ├── index.html                     # 首頁 / 指標總覽
│   ├── indicator.html                 # 指標詳情與計算器
│   ├── sector.html                    # 行業板塊
│   ├── macro.html                     # 宏觀市場
│   ├── valuation.html                 # 估值與市場
│   ├── search.html                    # 搜尋與篩選
│   ├── cases.html                     # 案例庫
│   ├── feedback.html                  # 意見反饋
│   ├── css/
│   │   ├── base.css                   # 設計變量、重置、字體、表單基礎、焦點
│   │   ├── layout.css                 # 頂部導航、頁面容器、膠囊、tabs、工具列、篩選面板、面板、按鈕
│   │   ├── cards.css                  # 卡片網格、縮略圖插槽、分類徽章、標籤、案例卡片、詳情面板
│   │   └── calculator.css             # 詳情頁頭部、公式區、輸入表單、結果面板、狀態提示、百科視圖
│   ├── js/
│   │   ├── main.js                    # （早期首頁自包含入口，已由 pages/home.js + state.js + api.js 取代）
│   │   ├── api.js                     # 統一 fetch 封裝（/api/v1/indicators, /calculate, /cases, /feedback）
│   │   ├── state.js                   # 全站共用前端狀態（語言、分類、視圖、搜尋、篩選、行業、估值子類、案例類型）
│   │   ├── utils/
│   │   │   ├── format.js              # 數字、百分比、倍數、比率、金額、日期、文字格式化
│   │   │   └── formula.js             # 公式檢查、變量提取、美化、LaTeX、代入、安全求值、步驟生成
│   │   ├── components/
│   │   │   ├── header.js              # 通用頂部導航（無品牌）
│   │   │   ├── view-tabs.js           # 二級視圖切換（計算服務 / 指標百科）
│   │   │   ├── indicator-card.js      # 指標卡片渲染（縮略圖、分類徽章、標籤去重、行業提示）
│   │   │   ├── formula-view.js        # 公式與口徑展示、複製公式
│   │   │   ├── variable-form.js       # 動態變量輸入表單、校驗、值保留
│   │   │   ├── result-panel.js        # 計算結果、單位、元信息、步驟、狀態提示
│   │   │   └── filters.js             # 搜尋與多條件篩選面板、客戶端篩選、URL 同步
│   │   ├── pages/
│   │   │   ├── home.js                # index.html 控制器
│   │   │   ├── indicator-detail.js    # indicator.html 控制器
│   │   │   ├── sector.js              # sector.html 控制器
│   │   │   ├── macro.js               # macro.html 控制器
│   │   │   ├── valuation.js           # valuation.html 控制器
│   │   │   ├── search.js              # search.html 控制器
│   │   │   ├── cases.js               # cases.html 控制器
│   │   │   └── feedback.js            # feedback.html 控制器
│   │   └── config/
│   │       ├── navigation.js          # 主導航、一級分類、二級視圖、估值子類、案例類型、頁面 URL
│   │       ├── indicator-types.js     # 指標類型、頻率、行業、會計準則、縮略圖、推斷工具
│   │       ├── sectors.js             # 行業深度配置：名稱、描述、別名、通用指標行業適用性說明、標籤去重、推斷
│   │       └── feature-flags.js       # 功能開關定義、URL 覆蓋、事件通知、階段預設
│   ├── public/
│   │   ├── icons/                     # 通用功能圖標（空目錄，可放 .gitkeep）
│   │   ├── thumbnails/                # 卡片縮略圖（可選，目前用內聯 SVG）
│   │   └── locales/
│   │       ├── zh.json                # 中文集中文案（命名空間分組）
│   │       └── en.json                # 英文集中文案（與 zh 完全對稱）
│   ├── tests/
│   │   ├── card.test.js               # indicator-card.js 單元測試（零依賴 runner，相容 Jest/Vitest）
│   │   └── calculator.test.js         # （待補：計算器與公式工具測試）
│   └── package.json                   # @fin-metric/web（零依賴，scripts 用 python3 / node）
│
├── backend/
│   ├── app/
│   │   ├── main.py                    # FastAPI 入口
│   │   ├── config.py
│   │   ├── api/
│   │   │   ├── __init__.py
│   │   │   ├── routes_indicators.py
│   │   │   ├── routes_calculation.py
│   │   │   ├── routes_cases.py
│   │   │   └── routes_feedback.py     # 注意：已無 routes_access.py
│   │   ├── services/
│   │   │   ├── __init__.py
│   │   │   ├── indicator_service.py
│   │   │   ├── calculation_service.py
│   │   │   └── search_service.py      # 注意：已無 access_service.py
│   │   ├── core/
│   │   │   ├── __init__.py
│   │   │   ├── formula_registry.py
│   │   │   ├── validators.py
│   │   │   └── exceptions.py
│   │   ├── adapters/
│   │   │   ├── __init__.py
│   │   │   ├── manual_input.py
│   │   │   └── market_data.py
│   │   ├── db/
│   │   │   ├── __init__.py
│   │   │   ├── models.py
│   │   │   ├── session.py
│   │   │   └── seed.py
│   │   └── schemas/
│   │       ├── indicator.py
│   │       ├── calculation.py
│   │       └── common.py
│   ├── tests/
│   │   ├── test_indicators.py
│   │   ├── test_calculation.py
│   │   └── test_formulas.py
│   ├── requirements.txt               # fastapi, uvicorn, pyyaml, pydantic, pytest
│   └── pyproject.toml
│
├── content/                           # 前後端共用單一數據源
│   ├── indicators/
│   │   ├── macro/                     # 75 個宏觀指標
│   │   ├── general-finance/            # 58 個通用財務指標
│   │   │   ├── profitability/          # 盈利能力
│   │   │   ├── growth/                 # 成長
│   │   │   ├── solvency/               # 償債與流動性
│   │   │   ├── operation/              # 營運效率
│   │   │   ├── cashflow/               # 現金流質量
│   │   │   ├── per-share/              # 每股指標
│   │   │   └── composite/              # 綜合、評分與治理
│   │   ├── sectors/                 # 21 個行業、130 個專業指標
│   │   │   ├── banking/               # nim, npl-ratio, provision-coverage, capital-adequacy
│   │   │   ├── technology-saas/       # arr, ndr, cac, ltv, rule-of-40
│   │   │   ├── manufacturing/         # capacity-utilization, raw-material-sensitivity
│   │   │   ├── consumer-retail/       # sssg, sales-per-area, inventory-days
│   │   │   ├── real-estate/           # contract-liabilities, three-red-lines, sales-cycle
│   │   │   └── energy-utilities/      # utilization-hours, lcoe, carbon-intensity
│   │   │   # 另含 insurance, brokers, semiconductor, new-energy-vehicle, internet-platforms,
│   │   │   # pharma-biotech, automotive, agriculture, chemicals, steel, consumer-electronics,
│   │   │   # telecom, logistics, shipping, restaurants
│   │   ├── valuation/                 # 26 個估值指標
│   │   └── technical/                 # 58 個技術分析指標
│   └── cases/                         # dupont-analysis.md, sector-benchmark.md, basic-calculation.md
│
├── scripts/
│   ├── validate_content.py            # 校驗 YAML 字段與公式完整性
│   └── sync_seed.py                   # 同步 content 到後端 seed
│
├── docs/
│   ├── 00-product/
│   │   ├── prd-mvp.md
│   │   ├── ui-layout-reference.md
│   │   ├── roadmap-p1-p2-p3.md
│   │   └── ai-handoff.md              # 本文檔
│   ├── 01-indicator-governance/
│   │   ├── indicator-template.yaml
│   │   ├── naming-convention.md
│   │   ├── accounting-standards.md
│   │   └── sector-adjustment-rules.md
│   ├── 02-calculation/
│   │   ├── formula-spec.md
│   │   └── calculation-api-spec.md
│   ├── 04-extension/
│   │   ├── macro-linkage-design.md
│   │   └── technical-plugin-design.md
│   └── 05-acceptance/
│       ├── indicator-coverage-checklist.md
│       └── formula-test-cases.md
│
├── .env.example
└── README.md
已移除的檔案／模組（不可再創建）：frontend/js/config/access-rules.js、frontend/js/components/card-footer.js（積分邏輯）、backend/app/services/access_service.py、backend/app/api/routes_access.py、docs/03-access-control/credits-and-tiers.md。
5. 前端規範與約定

5.1 全域命名空間

所有模組掛載於 window.FM，並保留別名供直接調用：

路徑	別名	說明
FM.config.navigation	FMNavigation	導航與分類配置
FM.config.indicatorTypes	FMIndicatorTypes	類型、頻率、行業、準則、縮略圖
FM.config.sectors	FMSectors	行業深度配置與適用性說明
FM.config.featureFlags	FMFeatureFlags	功能開關
FM.state	FMState	前端狀態與訂閱
FM.api	FMApi	API 請求封裝
FM.utils.format	FMFormat	格式化工具
FM.utils.formula	FMFormula	公式工具
FM.components.header	FMHeader	頂部導航組件
FM.components.viewTabs	FMViewTabs	二級視圖切換
FM.components.indicatorCard	FMIndicatorCard	指標卡片
FM.components.formulaView	FMFormulaView	公式／口徑視圖
FM.components.variableForm	FMVariableForm	變量輸入表單
FM.components.resultPanel	FMResultPanel	結果面板
FM.components.filters	FMFilters	篩選面板
FM.pages.home	FMHome	首頁控制器
FM.pages.indicatorDetail	FMIndicatorDetail	詳情頁控制器
FM.pages.sector	FMSector	行業頁控制器
FM.pages.macro	FMMacro	宏觀頁控制器
FM.pages.valuation	FMValuation	估值頁控制器
FM.pages.search	FMSearch	搜尋頁控制器
FM.pages.cases	FMCases	案例頁控制器
FM.pages.feedback	FMFeedback	反饋頁控制器
5.2 自定義事件（document 派發）

fm:language-change：{ detail: { lang: "zh" | "en" } }
fm:view-change：{ detail: { view: "calculator" | "encyclopedia", source } }
fm:feature-flags-change：{ detail: { name, value, snapshot, source } }
5.3 localStorage 鍵

fm_lang：語言（zh | en）
fin_metric_feedback_local：本地降級反饋（JSON 陣列，最多 20 筆）
5.4 URL 參數

通用：?lang=zh|en
首頁：?category=all|macro|general|sector|valuation&view=calculator|encyclopedia&q=
詳情頁：?id=general-roe&view=calculator|encyclopedia
行業頁：?sector=banking|technology-saas|...&view=&q=
宏觀頁：?q=
估值頁：?group=pe|pb|ev|yield|other|all&view=&q=
搜尋頁：?q=&category=&type=&frequency=&view=
案例頁：?type=dupont|benchmark|basic|all
功能開關覆蓋：?ff_technical=1、?ff=technical,macroLinkage、?ff=!sectorNotes、?ff_reset=1
5.5 一級分類與二級視圖

一級膠囊（categories）：all（全部）、macro（宏觀市場）、general（通用財務）、sector（行業板塊）、valuation（估值與市場）；technical（技術分析）預設隱藏。
二級視圖（views）：calculator（計算服務）、encyclopedia（指標百科）。
估值子類（valuationGroups）：all、pe（市盈率類）、pb（市淨率類）、ev（企業價值類）、yield（收益率類）、other（其他市場指標）。
案例類型（caseTypes）：all、dupont（杜邦分析）、benchmark（行業對標）、basic（基礎計算）。
5.6 卡片視覺與插槽

縮略圖類型：trend、bars、ring、grid、flow、formula（內聯 SVG）。
右上角徽章：badge badge--cat 顯示分類（宏觀市場／通用財務／行業板塊／估值與市場）；行業頁為「專業」或「通用」。
下方標籤：.card-tags → .tag，經過去重；若去重後為空，不輸出 .card-tags。
行業通用指標提示：.card-note（黃底），僅當 currentSector !== "all" 且 sectorNotes[currentSector] 存在時輸出。
底部：.card-footer 只保留單一 .card-link（「打開服務 →」或「查看百科 →」）。
6. 指標元數據 YAML 規範

每個指標一個 .yaml，存放於 content/indicators/ 對應子目錄。標準字段：

yaml
id: macro-cpi                     # 全域唯一，與前端 FALLBACK 一致
slug: cpi
name_zh: "CPI · 居民消費價格指數"
name_en: "CPI · Consumer Price Index"
abbr: "CPI"
title_zh: "CPI · 居民消費價格指數"
title_en: "CPI · Consumer Price Index"
subtitle_zh: "同比 / 環比 · 衡量通脹水平"
subtitle_en: "YoY / MoM · measures inflation"

category: macro                   # macro | general | sector | valuation（technical 預留）
sector_tags: []                   # 通用指標為空；行業指標填 ["banking"] 等
indicator_types: [macro]          # profitability | growth | solvency | operation | cashflow | valuation | risk | macro | quality | per_share | governance | trend | momentum | volatility | volume | composite
frequency: monthly                # daily | monthly | quarterly | yearly

definition_zh: |
  ...
definition_en: |
  ...

inputs:
  - key: current_index
    label_zh: "當期指數"
    label_en: "Current index"
    unit: number                  # number | currency | percent | times | ratio
    placeholder_zh: "例如 103.5"
    placeholder_en: "e.g. 103.5"
    required: true
    step: any
    input_mode: decimal

formula:
  expression: "((current_index / base_index) - 1) * 100"
  latex: "\\text{CPI} = \\left( \\frac{\\text{Current Index}}{\\text{Base Index}} - 1 \\right) \\times 100"
  logic_desc_zh: "..."
  logic_desc_en: "..."
  edge_cases_zh: "..."
  edge_cases_en: "..."

output:
  unit: percent                   # number | currency | percent | times | ratio
  precision: 2

accounting_notes:
  standards: ["官方統計口徑"]      # 可選 ["CAS", "IFRS", "US GAAP"]
  adjustment_zh: "..."
  adjustment_en: "..."

ui:
  thumbnail_type: trend           # trend | bars | ring | grid | flow | formula
  thumbnail_asset: /thumbnails/macro-cpi.svg   # 可選
  tags: ["月度", "通脹"]           # 已去重，不可含分類重複詞（如「宏觀」）

relations:
  macro_factors: []               # 方案二預留
  related_indicators: ["macro-ppi", "macro-policy-rate"]

version: "1.0"
status: active
不可包含：access、cost、tier、credits、任何積分/付費字段。

6.1 已完成範例

content/indicators/macro/cpi.yaml（已提供完整內容）
其餘 YAML 應與各頁 FALLBACK_* 示例數據保持一致（id、標題、副標題、輸入 key、公式表達式、輸出單位與精度、關聯指標）。
7. 後端 API 契約（規劃）

方法	路徑	說明	輸入	輸出（概念）
GET	/api/v1/indicators	指標列表／篩選	category, sector, type, frequency, q, limit	{ items: [...], total } 或 { data: [...] }
GET	/api/v1/indicators/:id	指標詳情	路徑參數 id	{ item: {...} } 或 { data: {...} }
POST	/api/v1/calculate	統一計算入口	{ indicator_id, inputs: {...}, language }	{ result, unit, steps, formula_version }
GET	/api/v1/cases	案例列表	type（可選）	{ items: [...], total }
POST	/api/v1/feedback	提交反饋	{ type, indicator, content, contact, language, created_at }	{ ok: true }
計算接口原則：

輸入校驗（必填、數值、除零）→ 公式求值 → 返回結果、單位、中間步驟、公式版本、口徑說明。
不包含 credit_cost、tier、扣減標識。
後端失敗時，前端本地安全求值並顯示「本地示例計算」。
8. 已完成的前端代碼清單

以下文件均已有完整代碼（已在本對話提供，需直接沿用或從對話複製）：

檔案	狀態	關鍵職責
frontend/css/base.css	✅ 完成	設計變量、重置、表單基礎、焦點、響應式
frontend/css/layout.css	✅ 完成（無積分版）	頂部導航、頁面、膠囊、tabs、工具列、篩選面板、面板、按鈕、狀態
frontend/css/cards.css	✅ 完成（無積分版、標籤去重配套）	卡片網格、縮略圖、分類徽章、標籤、案例卡片、詳情面板
frontend/css/calculator.css	✅ 完成（無積分版）	詳情頭部、公式區、表單、結果面板、狀態、百科視圖
frontend/index.html	✅ 完成（無積分版，外部 CSS + main.js）	首頁骨架
frontend/indicator.html	✅ 完成（無積分版、去重版）	詳情與計算器骨架
frontend/macro.html	✅ 完成（無積分版、去重版）	宏觀頁骨架
frontend/sector.html	✅ 完成（無積分版、去重版）	行業頁骨架
frontend/valuation.html	✅ 完成（無積分版、去重版）	估值頁骨架
frontend/search.html	✅ 完成（無積分版、去重版）	搜尋頁骨架
frontend/cases.html	✅ 完成（無積分版、去重版）	案例頁骨架
frontend/feedback.html	✅ 完成（無積分版）	反饋頁骨架
frontend/js/main.js	✅ 完成（無積分版、去重版）	早期首頁入口；現可作為引導或由 pages/home.js 取代
frontend/js/state.js	✅ 完成	共用狀態、訂閱、URL 初始化、語言持久化
frontend/js/api.js	✅ 完成	fetch 封裝、超時、錯誤結構化、端點方法
frontend/js/utils/format.js	✅ 完成	數字/百分比/倍數/金額/日期/文字格式化
frontend/js/utils/formula.js	✅ 完成	公式驗證、提取、美化、LaTeX、代入、安全求值、步驟
frontend/js/components/header.js	✅ 完成	頂部導航、語言切換、aria-current、動態 mount
frontend/models.html	✅ 完成	量化投資模型庫（24 個可點擊模型卡與列表模式）
frontend/model.html	✅ 完成	模型詳情頁
frontend/js/data/models.js	✅ 完成	由 content/models 產生
frontend/js/pages/model-detail.js	✅ 完成	模型詳情渲染
frontend/js/components/view-tabs.js	✅ 完成	二級視圖 tabs、鍵盤導航、面板聯動、狀態同步
frontend/js/components/indicator-card.js	✅ 完成	卡片渲染、標籤去重、行業徽章/提示、縮略圖 SVG
frontend/js/components/formula-view.js	✅ 完成	公式/口徑/邊界展示、複製、百科區塊
frontend/js/components/variable-form.js	✅ 完成	動態輸入、校驗、值保留、重置、提交回調
frontend/js/components/result-panel.js	✅ 完成	結果值/單位/元信息/步驟/狀態提示
frontend/js/components/filters.js	✅ 完成	搜尋+分類/類型/頻率/行業/準則篩選、URL 同步、客戶端篩選
frontend/js/pages/home.js	✅ 完成	首頁控制器
frontend/js/pages/indicator-detail.js	✅ 完成	詳情與計算器控制器
frontend/js/pages/macro.js	✅ 完成	宏觀頁控制器
frontend/js/pages/sector.js	✅ 完成	行業頁控制器
frontend/js/pages/valuation.js	✅ 完成	估值頁控制器
frontend/js/pages/search.js	✅ 完成	搜尋頁控制器
frontend/js/pages/cases.js	✅ 完成	案例頁控制器
frontend/js/pages/feedback.js	✅ 完成	反饋頁控制器
frontend/js/config/navigation.js	✅ 完成	導航與分類配置
frontend/js/config/indicator-types.js	✅ 完成	類型/頻率/行業/準則/縮略圖配置與推斷
frontend/js/config/sectors.js	✅ 完成	行業深度配置與適用性說明
frontend/js/config/feature-flags.js	✅ 完成	功能開關
frontend/public/locales/zh.json	✅ 完成	中文文案集中源
frontend/public/locales/en.json	✅ 完成	英文文案集中源
frontend/tests/card.test.js	✅ 完成	卡片組件測試（零依賴 runner）
frontend/package.json	✅ 完成	前端包配置（零依賴）
content/indicators/macro/cpi.yaml	✅ 完成	CPI 指標元數據範例
注意：HTML 頁面早期版本曾把 CSS/JS 內聯；最終修正版已改為引入外部 css/*.css。腳本引入建議統一為：
html
<!-- 全部頁面 -->
<link rel="stylesheet" href="css/base.css" />
<link rel="stylesheet" href="css/layout.css" />
<link rel="stylesheet" href="css/cards.css" />
<!-- indicator.html 額外 -->
<link rel="stylesheet" href="css/calculator.css" />

<!-- 建議腳本載入順序 -->
<script src="js/config/feature-flags.js"></script>
<script src="js/config/navigation.js"></script>
<script src="js/config/indicator-types.js"></script>
<script src="js/config/sectors.js"></script>
<script src="js/state.js"></script>
<script src="js/api.js"></script>
<script src="js/utils/format.js"></script>
<script src="js/utils/formula.js"></script>
<script src="js/components/header.js"></script>
<script src="js/components/view-tabs.js"></script>
<script src="js/components/indicator-card.js"></script>
<script src="js/components/filters.js"></script>
<!-- indicator.html 額外 -->
<script src="js/components/formula-view.js"></script>
<script src="js/components/variable-form.js"></script>
<script src="js/components/result-panel.js"></script>
<!-- 各頁控制器（只載入對應的一個，或全部載入因有 isXxxPage() 自動判斷） -->
<script src="js/pages/home.js"></script>
<!-- 或 indicator-detail.js / sector.js / macro.js / valuation.js / search.js / cases.js / feedback.js -->
9. 目前已完成的功能行為摘要

首頁 (index.html)：一級膠囊切換、二級視圖切換、搜尋防抖、卡片網格、URL 同步、語言切換。
詳情頁 (indicator.html)：

讀 ?id= 與 ?view=；找不到顯示提示。
計算服務視圖：公式表達式、LaTeX、複製公式、邏輯說明、邊界條件、口徑說明、動態輸入表單、校驗、提交計算、API 失敗本地安全求值並顯示代入步驟、結果面板。
指標百科視圖：定義、公式、邊界條件、會計口徑、基本資訊（分類、頻率、行業、版本、狀態，無使用權限列）、關聯指標（可點擊跳轉）。
宏觀頁 (macro.html)：只載入 category=macro，8 個示例，標籤去重。
行業頁 (sector.html)：行業膠囊、行業說明、專業指標區與通用指標區、通用指標本行業 .card-note、標籤去重（含當前行業名）。
估值頁 (valuation.html)：估值子類膠囊（pe/pb/ev/yield/other）、子類推斷、標籤去重。
搜尋頁 (search.html)：關鍵詞 + 分類 + 類型 + 頻率篩選、結果摘要「找到 N 個指標」、URL 同步、重置。
案例頁 (cases.html)：類型篩選、卡片網格、點擊查看詳情面板、關閉詳情、詳情語言同步。
反饋頁 (feedback.html)：類型必選、內容 5–1000 字校驗、字數統計、提交防重複、API 失敗寫入 localStorage。
10. 待辦事項（Next Steps for Other AI）

10.1 內容補齊（P1 優先）

依 cpi.yaml 範例補齊其餘 content/indicators/ YAML：

macro/：ppi.yaml、pmi.yaml、gdp.yaml、m1-m2-scissors.yaml、policy-rate.yaml、treasury-yield.yaml、exchange-rate.yaml
general-finance/：profitability/（roe, roa, roic, gross-margin, net-margin）、growth/（revenue-growth, net-profit-growth）、solvency/（debt-to-asset, current-ratio, interest-coverage）、operation/（inventory-turnover, asset-turnover）、cashflow/（operating-cashflow, free-cashflow）
sectors/：banking/（nim, npl-ratio, provision-coverage, capital-adequacy）、technology-saas/（arr, ndr, cac, ltv, rule-of-40）、manufacturing/（capacity-utilization, raw-material-sensitivity）、consumer-retail/（sssg, sales-per-area, inventory-days）、real-estate/（contract-liabilities, three-red-lines, sales-cycle）、energy-utilities/（utilization-hours, lcoe, carbon-intensity）
valuation/：pe.yaml、pb.yaml、ev-ebitda.yaml、dividend-yield.yaml
補齊 content/cases/：dupont-analysis.md、sector-benchmark.md、basic-calculation.md。
YAML 內容必須與前端 FALLBACK_* 示例一致（id、公式、輸入 key、輸出單位與精度）。
10.2 前端剩餘工作

確認所有 HTML 頁面已改用外部 CSS 並移除殘留內聯 <style>；腳本引入順序與模組對齊。
補 frontend/tests/calculator.test.js（測試 evaluateExpression、formatNumber、表單驗證、結果面板狀態）。
檢查各頁面在同時載入 header.js 與頁面控制器時，語言切換按鈕不會觸發兩次（目前以 FM.state.setLanguage 值相同短路與 dataset.fm*Bound 處理；需人工或測試確認）。
確認 indicator.html 移除原內聯腳本，改用 pages/indicator-detail.js；其餘 7 頁同理。
補 frontend/public/icons/.gitkeep、frontend/public/thumbnails/.gitkeep。
可選：補 frontend/js/components/category-pills.js（若想把一級膠囊從 home.js 抽出，但目前 home.js 已自帶渲染）。
可選：補 frontend/tests/run-tests.js、run-card-test.js、run-calculator-test.js 配合 package.json 的 npm test。
檢查 result-panel.js 與 calculator.css 的 .status-message.is-info/is-error/is-success 樣式一致。
10.3 後端（FastAPI）實作

backend/app/main.py：初始化 FastAPI、CORS、掛載 /api/v1。
indicator_service.py：啟動掃描 content/indicators/**/*.yaml，記憶體索引或寫入 DB；提供列表/詳情/篩選。
calculation_service.py：讀取指標 formula.expression，校驗輸入，安全求值（不可直接 eval 任意字串；使用白名單算子與 ast），返回 { result, unit, steps, formula_version }；不含積分扣減。
routes_*.py：indicators、calculation、cases、feedback；無 routes_access.py。
schemas/*.py：Pydantic 模型，無 cost/tier 字段。
db/seed.py：由 content/ 初始化（若使用 DB）。
scripts/validate_content.py、sync_seed.py。
後端測試：test_indicators.py、test_calculation.py、test_formulas.py。
10.4 文檔

補 docs/00-product/prd-mvp.md、ui-layout-reference.md、roadmap-p1-p2-p3.md、indicator-template.yaml、formula-spec.md、calculation-api-spec.md 等。

11. 快速啟動與驗證

11.1 啟動前端（無需後端）

bash
cd fin-metric-workbench/frontend
python3 -m http.server 8001
打開：

http://localhost:8001/index.html
http://localhost:8001/indicator.html?id=macro-cpi
http://localhost:8001/sector.html?sector=banking
http://localhost:8001/macro.html
http://localhost:8001/valuation.html?group=pe
http://localhost:8001/search.html?q=ROE
http://localhost:8001/cases.html
http://localhost:8001/feedback.html
所有 API 請求失敗時自動降級為內置示例。

11.2 執行前端測試

bash
cd fin-metric-workbench/frontend
node tests/card.test.js
或在瀏覽器打開 frontend/tests/card-test.html（引入 ../js/components/indicator-card.js 與 ./card.test.js）。

11.3 檢查 locale JSON

bash
cd fin-metric-workbench/frontend
npm run check:json
11.4 啟用技術分析預留分類（測試用）

text
index.html?ff_technical=1
12. 常見陷阱與注意事項

不要重新加入積分／付費字段：包括 YAML 的 access、前端徽章 badge--free/credit/pro、card-credit、◈、formatAccess。
不要引入品牌：頂部導航只有網站標題（「金融指標計算服務」／「Financial Indicator Workbench」）與 6 個功能連結（首頁、技術分析、模型、搜尋、案例庫、意見反饋）＋語言切換。
標籤去重：任何新卡片渲染都應使用 FM.components.indicatorCard.renderCard 或等效 filterTags，避免「宏觀市場」徽章下再出現「宏觀」標籤。
不要重複綁定語言切換：若同時載入 header.js 與頁面控制器，請依賴 FM.state 或事件機制，避免同一次點擊切換兩次。
自動啟動隔離：pages/*.js 有 isXxxPage() 判斷；若新增頁面，需補對應判斷或明確呼叫 FM.pages.xxx.init({ force: true })。
公式表達式白名單：僅允許 0-9 a-zA-Z _ + - * / ( ) . , 空白 與數學函數（sqrt/abs/min/max/pow/round/floor/ceil）；前端本地求值不可使用任意 eval。
HTML 內聯與外部腳本：若保留原內聯腳本又載入 pages/*.js，會重複渲染與綁定；必須二選一（建議外部模組）。
JSON 無註釋：zh.json、en.json 必須為合法 JSON，無尾逗號。
YAML 雙語字段：logic_desc_zh/en、edge_cases_zh/en、adjustment_zh/en 需同時提供，否則切換語言時該區塊為空。
後端失敗降級：前端 fetch 失敗必須落到 FALLBACK_*，不可讓頁面停在 loading 或空白。