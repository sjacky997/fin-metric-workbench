# 指標覆蓋檢查表

最後更新：2026-12-28

## 內容數量

| 類別 | 數量 | 狀態 |
|---|---:|---|
| 宏觀市場 | 75（8 個子類） | 完成 |
| 通用財務 | 58 | 完成 |
| 行業板塊 | 130（21 個行業） | 完成 |
| 估值與市場 | 26 | 完成 |
| 技術分析 | 58 | 完成 |
| 合計 | 347 | 完成 |

## 宏觀市場

- [x] `macro-cpi` — CPI
- [x] `macro-ppi` — PPI
- [x] `macro-pmi` — PMI
- [x] `macro-gdp` — GDP
- [x] `macro-m1-m2-scissors` — M1-M2 剪刀差
- [x] `macro-policy-rate` — 實際政策利率
- [x] `macro-treasury-yield` — 10Y-1Y 期限利差
- [x] `macro-exchange-rate` — 即期匯率（通用貨幣對）

宏觀市場八個子類（2026-12-28 擴充）：
- 經濟增長與實體活動：工業增加值、FAI、社零、人均可支配收入、產能利用率、企業庫存、GDP 平減指數
- 價格與通脹：核心 CPI、核心 PPI、PPI-CPI 剪刀差、CPI 分項、進口價格、盈虧平衡通脹、通脹預期
- 貨幣信貸與流動性：社融、M0／M1／M2、信貸結構、DR007、R007、LPR、NCD、超額準備金、OMO
- 財政政策：赤字率、政府債務/GDP、財政收入、財政支出、支出結構、專項債、政府債淨融資
- 就業與勞動市場：調查失業率、非農、JOLTS、平均時薪、初請、勞動參與率、城鎮新增就業
- 對外貿易與國際收支：貿易差額、出口／進口增速、經常帳/GDP、外匯儲備、資本帳、DXY、中美利差
- 房地產與資產價格：70 城新房／二手房價、銷售面積／金額、開發投資、新開工／施工／竣工、庫存、房貸利率
- 金融市場與風險偏好：信用利差、10Y-2Y、10Y-3M、實際利率、ERP、VIX、中國波指、房價收入比、租金回報率

## 通用財務

- [x] `general-roe`
- [x] `general-roa`
- [x] `general-roic`
- [x] `general-gross-margin`
- [x] `general-net-margin`
- [x] `general-revenue-growth`
- [x] `general-net-profit-growth`
- [x] `general-debt-to-asset`
- [x] `general-current-ratio`
- [x] `general-interest-coverage`
- [x] `general-inventory-turnover`
- [x] `general-asset-turnover`
- [x] `general-operating-cashflow`
- [x] `general-free-cashflow`
- [x] `general-sustainable-growth`
- [x] `general-piotroski-f-score`
- [x] `general-beneish-m-score`
- [x] `general-altman-z-score`
- [x] `general-days-inventory`

新增基本面因子（2026-12-28）：
- [x] 估值因子：`valuation-ep`、`valuation-bp`、`valuation-sp`、`valuation-ocfp`、`valuation-ncfp`
- [x] 償債與流動性：`quick-ratio`、`cash-ratio`、`cash-flow-current-liabilities`、`debt-to-equity`、`total-debt-ebitda`、`cash-flow-total-debt`、`interest-bearing-debt-ratio`
- [x] 營運效率：`receivables-turnover`、`days-sales-outstanding`、`current-assets-turnover`、`fixed-assets-turnover`、`asset-turnover-change`、`inventory-turnover-change`、`receivables-turnover-change`、`operating-cycle`、`net-operating-cycle`
- [x] 現金流質量：`ocf-to-net-income`、`ocf-to-revenue`、`fcf-to-net-income`、`capex-to-depreciation`、`cash-flow-volatility`、`accruals-ratio`
- [x] 成長：`operating-profit-growth`、`roe-growth`、`total-assets-growth`、`growth-acceleration`、`single-quarter-revenue-growth`
- [x] 每股：`basic-eps`、`diluted-eps`、`adjusted-eps`、`book-value-per-share`、`ocf-per-share`、`revenue-per-share`、`dividend-per-share`、`dividend-payout-ratio`
- [x] 綜合／治理：`ohlson-o-score`、`graham-g-score`、`governance-factor`、`dividend-coverage`

行業板塊擴充（2026-12-28）：
- 銀行：新增關注類貸款率、不良生成率、撥貸比、存款成本率、活期存款佔比、零售／對公貸款增速、RWA 增速與 NIM 領先指標
- 新增行業：保險（13）、券商（9）、半導體（8）、新能源車與鋰電（7）、互聯網平台（6）、醫藥與生物科技（8）、傳統汽車（8）、農業與養殖（6）、化工（4）、鋼鐵（8）、消費電子（8）、電信運營商（8）、物流（2）、航運（2）、餐飲（4）
- 技術訊號區塊加入 SVG 圖示與歷史市場案例；圖示涵蓋超買超賣、背離、交叉、趨勢、區間、反轉、突破、支撐、通道、波動、動能、成交量與市場寬度

## 行業板塊

- [x] 銀行業：`nim`、`npl-ratio`、`provision-coverage`、`capital-adequacy`
- [x] 科技與 SaaS：`arr`、`ndr`、`cac`、`ltv`、`rule-of-40`
- [x] 製造業：`capacity-utilization`、`raw-material-sensitivity`
- [x] 消費零售：`sssg`、`sales-per-area`、`inventory-days`
- [x] 房地產：`contract-liabilities`、`three-red-lines`、`sales-cycle`
- [x] 能源與公用事業：`utilization-hours`、`lcoe`、`carbon-intensity`

## 技術分析

- [x] `technical-sma`
- [x] `technical-ema`
- [x] `technical-ma-deviation`
- [x] `technical-macd`
- [x] `technical-macd-histogram`
- [x] `technical-rsi`
- [x] `technical-stochastic-k`
- [x] `technical-atr`
- [x] `technical-bollinger-width`
- [x] `technical-roc`
- [x] `technical-volume-ratio`
- [x] `technical-volatility`

技術分析五個子類：
- [x] 趨勢與均線：`adx-dmi`、`sar`、`ichimoku`、`supertrend`、`donchian`、`aroon`、`vortex`、`trix`、`kst`、`hma`、`wma`、`vma`
- [x] 動量與震盪：`kdj`、`cci`、`williams-r`、`mfi`、`cmo`、`mom`、`dpo`、`ultimate-oscillator`、`awesome-oscillator`
- [x] 波動率與通道：`keltner`、`chaikin-volatility`、`natr`、`chop`、`hvr`、`mass-index`、`rvi`
- [x] 成交量與資金流：`obv`、`vwap`、`vwma`、`cmf`、`volume-profile`、`vpt`、`adl`、`fve`、`volume-oscillator`
- [x] 綜合與其他：`pivot-points`、`fibonacci-retracement`、`zigzag`、`envelopes`、`psychological-line`、`market-facilitation-index`、`bbibol`

## 估值與市場

- [x] `valuation-pe`
- [x] `valuation-pb`
- [x] `valuation-ev-ebitda`
- [x] `valuation-dividend-yield`
- [x] `valuation-wacc`
- [x] `valuation-safety-margin`
- [x] `valuation-enterprise-value`
- [x] `valuation-graham-value`
- [x] `valuation-beta`
- [x] `valuation-dcf`
- [x] `valuation-nnwc`
- [x] `valuation-ncav`
- [x] `valuation-earnings-yield`
- [x] `valuation-forward-rate-of-return`
- [x] `valuation-greenblatt-roc`
- [x] `valuation-peter-lynch-fair-value`
- [x] `valuation-median-ps-value`
- [x] `valuation-fcff`
- [x] `valuation-fcfe`
- [x] `valuation-dcf-equity`
- [x] `valuation-dcf-per-share`

## 案例

- [x] `dupont-analysis` — 杜邦分析
- [x] `sector-benchmark` — 行業對標
- [x] `basic-calculation` — 基礎計算

## 頁面與功能

- [x] 首頁：視圖 tabs、搜尋、卡片
- [x] 全站第二行基本面分類導航
- [x] 詳情：公式、輸入表單、計算、結果、百科、關聯指標
- [x] 行業頁：專業／通用分區、行業提示、標籤去重
- [x] 宏觀、通用財務、估值、技術分析頁
- [x] 搜尋頁包含技術分析分類與新類型
- [x] 第一行功能導航與第二行分類導航分工；分類導航全站常駐，切換頁面後仍可前往其他分類
- [x] 案例頁：類型篩選、詳情面板
- [x] 反饋頁：驗證、字數、防重複提交、本地降級
- [x] 中英文切換與語言持久化
- [x] 列表／卡片模式切換與持久化
- [x] 設定頁、設定齒輪與功能偏好持久化
- [x] 英文標題無重複片段；GDP 中文名稱為「國內生產總值」
- [x] 公式顯示包含左側輸出符號與等號
- [x] 58 個技術指標有圖解（12 個專屬、46 個分類示意）
- [x] 技術分析頁有五個子類膠囊
- [x] 14 個行業敏感指標有行業閾值表
- [x] 技術分析模組、58 個技術指標與五個子類
- [x] 每個指標都有判斷標準、短期影響與長期影響
- [x] 38 個主要技術指標有 signal_guide 訊號解讀
- [x] 主要指標有 key_terms，功能卡與百科顯示
- [x] 指標百科有 References 多國資料來源
- [x] References 26 條連結已檢查；21/26 直接成功，5 個官方站限制自動請求
- [x] DCF 強制 r > g，並提供股權價值與每股價值橋接
- [x] 公式引擎支援 gt/gte/lt/lte/eq/neq 與 log10
- [x] API 失敗本地降級

## 約束

- [x] 頂部導航沒有品牌標誌與機構認證
- [x] 沒有積分、付費或會員等級欄位
- [x] 專案包含 Apache License 2.0
- [x] 內容 JSON 合法
- [x] 指標與案例通過 `scripts/validate_content.py`
- [x] 前端與後端測試通過
- [x] 結果面板清楚區分 API 計算與本地示例計算

## 驗證

```bash
npm --prefix frontend test
npm --prefix frontend run check:json
python3 scripts/validate_content.py
cd backend && .venv/bin/python -m pytest
```
