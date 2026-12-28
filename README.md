# fin-metric-workbench

**金融指標計算服務 / Financial Indicator Workbench**

一個以基本面分析為核心、同時包含技術分析模組的金融指標查詢與計算工作台：查公式、看定義、理解判斷標準、輸入數值、即時計算，並透過案例與短長期影響說明來讀懂指標。前端為零依賴的純 HTML、CSS、Vanilla JavaScript，後端使用 FastAPI。

目前完成方案一（MVP）的擴充版本：

- 345 個指標：宏觀市場 75、通用財務 56、行業板塊 130、估值與市場 26、技術分析 58。
- 3 個案例、雙語介面、計算器、判斷標準、關鍵詞說明、References、搜尋、反饋與後端 API。
- WACC、安全邊際、企業價值、格雷厄姆數、Beta、DCF、NNWC、NCAV 等估值工具；ROIC 沿用既有的 `general-roic`，並與 WACC 建立關聯。
- 永續增長率、Piotroski F-Score、Beneish M-Score、Altman Z-Score、Greenblatt Earnings Yield、Yacktman Forward Rate of Return、Greenblatt ROC、Peter Lynch Fair Value、Median PS Value、FCFF、FCFE 等進階篩選工具。
- DCF 明確標示為企業價值（FCFF）計算，另設 DCF 股權價值與 DCF 每股價值作為橋接；Interest Coverage 沿用既有的 `general-interest-coverage`，Days Inventory 新增一般財務版 `general-days-inventory`。
- 宏觀市場擴充至 75 個，依經濟增長、價格通脹、貨幣信貸、財政、就業、貿易、房地產與金融市場八組分類。
- 技術分析擴充至 58 個，分為趨勢與均線、動量與震盪、波動率與通道、成交量與資金流、綜合與其他五組；38 個主要技術指標附「訊號解讀」、圖示與歷史市場案例。
- 新增 44 個基本面因子：EP／BP／SP／OCFP／NCFP、速動／現金／現金流償債比率、應收與固定資產周轉、現金流質量、成長、每股指標、Ohlson O-Score、Graham G-Score、治理因子與股利保障倍數。DP 與 EV/EBITDA 沿用既有指標。
- 指標列表可在卡片與精簡列表之間切換；設定頁可調整語言、預設顯示方式與功能開關。
- 26 個涵蓋中國、美國、歐盟、日本、英國與國際機構的資料來源。
- 58 個技術指標均附圖解（原 12 個為專屬圖解，其餘為分類示意）；公式顯示包含輸出符號與等號（例如 `SGR = roe × retention_ratio ÷ 100`）。
- 14 個行業敏感指標附「行業閾值」表，按銀行、SaaS、製造、零售、房地產與公用事業說明常見範圍。
- 英文標題已清理重複字樣；GDP 中文名稱統一為「國內生產總值」。
- Apache License 2.0。

## 快速開始（完整前後端）

後端會同時提供 API 與前端靜態檔案，這是最省事的本地啟動方式。預設測試埠為 **8001**：

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8001
```

若 `.env` 設定了 `FIN_METRIC_PORT`，也可以使用 `python run.py`。

開啟 <http://localhost:8001/>。API 文件位於 <http://localhost:8001/docs>。

常用頁面：

- `index.html` — 指標總覽
- `indicator.html?id=macro-cpi` — 指標詳情與計算器
- `macro.html` — 宏觀市場
- `general.html` — 通用財務
- `sector.html?sector=banking` — 行業板塊
- `valuation.html?group=pe` — 估值與市場
- `technical.html` — 技術分析
- `models.html` — 量化投資模型庫
- `model.html?id=model-morningstar-quantitative-economic-moat` — 模型詳情
- `search.html?q=ROE` — 搜尋與篩選
- `cases.html` — 案例庫
- `feedback.html` — 意見反饋
- `settings.html` — 語言、版面與功能設定

## 只啟動前端

前端不需要建置工具，也不需要後端即可開啟：

```bash
cd frontend
python3 -m http.server 8001
```

打開 <http://localhost:8001/index.html>。所有 `/api/v1/*` 請求失敗時，頁面會自動使用本地示例資料，仍可查詢與計算。

> 若要同時使用前端靜態伺服器與後端 API，請把兩者放在不同埠，並在 `frontend/js/config/runtime.js` 設定 `FM_CONFIG.apiBase` 指向後端位址。預設值是同源的 `/api/v1`。

## 導航與功能定位

為避免重複導航，介面採以下分工：

- **頂部導航**：站點級功能：首頁、技術分析、模型、搜尋、案例庫、意見反饋。
- **第二行分類導航**：基本面分類專頁入口：全部、宏觀市場、通用財務、行業板塊、估值與市場；所有頁面都會保留這一行，切換到任何分類後仍可繼續前往其他分類。
- **技術分析**：獨立頂部模組，入口為 `technical.html`。
- **首頁「全部」**：列出全部 345 個指標，包括技術分析指標；搜尋頁可篩選五個分類。
- 舊的 `index.html?category=macro` 等連結會自動轉到對應分類頁。

技術分析入口目前預設顯示；可用 `?ff_technical=0` 或 `?ff=!technical` 隱藏，`featureFlags.technical` 的預設值為 `true`。

## 指標百科的判斷標準

每個指標的 YAML 都有：

```yaml
interpretation:
  standard_zh: "如何判斷高低與常見閾值"
  standard_en: "..."
  short_term_zh: "短期影響"
  short_term_en: "..."
  long_term_zh: "長期影響"
  long_term_en: "..."
```

在指標詳情頁切到「指標百科」後，會顯示：

- 定義
- 關鍵詞說明（例如 M1、M2 的含義；功能卡上也會顯示簡短提示）
- 判斷標準（例如 CPI 的通縮／溫和／偏高／高通脹區間）
- 短期影響與長期影響
- 公式、口徑、基本資訊與關聯指標
- **References**：本分類在中國、美國、歐盟、日本、英國與國際機構的常用資料來源

內容是一般觀察，不是投資建議；實際閾值會因經濟體、行業與週期而異。

## 內容與資料

`content/` 是單一數據來源：

```text
content/
├── indicators/       345 個指標 YAML
│   ├── macro/        75 個宏觀指標
│   ├── general-finance/  58 個通用財務指標
│   ├── sectors/      21 個行業、130 個專業指標
│   ├── valuation/    26 個估值指標
│   └── technical/    58 個技術分析指標
├── data-sources.yaml 26 個多國資料來源
└── cases/            3 個 Markdown 案例
```

前端靜態離線資料由內容生成：

```bash
python3 scripts/build_fallback_data.py
```

修改任何 YAML 或案例後，請重新執行上述指令並提交。內容驗證：

```bash
python3 scripts/validate_content.py
```

市場數據適配器目前只有介面預留。P1 的計算路徑接受手動輸入，不依賴資料庫；指標在後端啟動時直接由 YAML 讀入記憶體。

## API

前綴為 `/api/v1`：

| 方法 | 路徑 | 說明 |
|---|---|---|
| GET | `/api/v1/indicators` | 指標列表與篩選 |
| GET | `/api/v1/indicators/{id}` | 指標詳情 |
| POST | `/api/v1/calculate` | 統一計算入口 |
| GET | `/api/v1/cases` | 案例列表 |
| POST | `/api/v1/feedback` | 提交反饋 |

篩選參數：`category`、`sector`、`type`、`frequency`、`q`、`group`、`standard`、`limit`。技術分析分類為 `technical`；技術子類為 `trend`、`momentum`、`volatility`、`volume`、`composite`；基本面另有 `per_share`（每股）與 `governance`（治理）類型。

環境變數見 [`.env.example`](.env.example)。回饋記錄寫入 `data/feedback.jsonl`（已加入 `.gitignore`）。

### 計算來源說明

- **API 計算**：計算由 FastAPI 後端執行，後端使用與本地計算器相同的公式、輸入驗證與輸出精度，結果會回傳公式版本與計算步驟。
- **本地示例計算**：後端未連線時，瀏覽器使用內置公式降級計算；結果標示為本地示例，不會寫入後端。

結果面板會以狀態標籤與說明文字區分兩者。

## 列表模式與設定

- 首頁與各分類／搜尋頁的工具列在「計算服務／指標百科」左側新增圖示按鈕，可在卡片與精簡列表間切換；列表模式會保留分類、頻率與類型。
- 版面選擇儲存在 `fm_layout`，重新載入後仍保留。
- 頂部導航「意見反饋」右側新增齒輪圖示，前往 `settings.html`。
- 設定頁新增資料工具：匯出所有指標與模型公式／演算法的 Markdown、匯出 JSON 備份、匯入 JSON 還原、清除本機資料紀錄。
- 設定頁可調整介面語言、預設顯示方式（卡片／列表）、技術分析與行業提示開關；所有偏好只儲存在目前瀏覽器。
- 技術分析頁新增五個子類膠囊，與使用者列出的趨勢、動量、波動率、成交量、綜合分類一致。
- Policy rate 已更名為「實際政策利率 / Real policy rate」，公式顯示為 `Real policy rate = policy_rate - inflation_rate`。
- 匯率指標改為通用「即期匯率 · Spot exchange rate」，公式為 `Exchange_rate = currency1 / currency2`；使用時指定貨幣對，不再把 CNY/USD 寫死在標題。
- 精簡列表模式使用固定縮寫欄與不換行顯示，讓所有列保持一致對齊；過長縮寫以省略號截斷。

## 宏觀分類與技術訊號

- 宏觀市場頁新增八個子類膠囊：經濟增長與實體活動、價格與通脹、貨幣信貸與流動性、財政政策、就業與勞動市場、對外貿易與國際收支、房地產與資產價格、金融市場與風險偏好。
- 新增 67 個宏觀指標，涵蓋工業增加值、FAI、社零、核心 CPI／PPI、社融、M0／M1／M2、LPR、財政收支、就業、貿易、房地產與風險偏好。
- 技術分析新增 Stochastic RSI 與 Bollinger %B，現有 58 個技術指標；38 個主要指標的指標百科加入「訊號解讀」，涵蓋超買超賣、背離、趨勢交叉、波動率通道、成交量與價格結構；每個訊號另附大型判讀示意圖與 S&P 500／Nasdaq 歷史數據圖。
- 技術卡片會顯示「訊號圖示」標記；技術詳情頁的「計算服務」分頁另有前往「指標百科」訊號區塊的按鈕。
- 大型訊號示意圖說明金叉、死叉、超買超賣、背離、突破、通道等判讀方式；下方歷史數據圖以 S&P 500／Nasdaq 真實歷史數據標示實際訊號位置。

## 行業板塊擴充

- 行業由 6 個增至 21 個，專業指標由 20 個增至 130 個。
- 新增行業：保險、券商、半導體、新能源車與鋰電、互聯網平台、醫藥與生物科技、傳統汽車、農業與養殖、化工、鋼鐵、消費電子、電信運營商、物流、航運、餐飲。
- 銀行新增關注類貸款率、不良生成率、撥貸比、存款成本率、活期存款佔比、零售／對公貸款增速、RWA 增速與 NIM 領先指標。
- 保險新增 NBV／NBV Margin、EV／EV 增速、續期率、代理人數與產能、綜合成本率、償付能力、投資收益率與業務集中度。
- 券商、半導體、新能源車、互聯網、醫藥、汽車、農業、化工、鋼鐵、消費電子、電信、物流、航運與餐飲均按用戶提供的核心營運指標建立可計算卡片。

## 訊號圖示與歷史案例

- 技術訊號區塊加入 13 類 SVG 圖示（超買超賣、背離、交叉、趨勢、區間、反轉、突破、支撐、通道、波動、動能、成交量、市場寬度）。
- 每個圖示類型附歷史市場觀察，例如 2000 年互聯網泡沫、2008 年金融危機、2015 年 A 股去槓桿、2020 年 COVID 衝擊與 2022 年加息周期；僅供理解，不保證重現。

## 量化模型

- 新增 `models.html` 與頂部導航「模型」入口，位置在「搜尋」左邊；`models.html` 收納不同類型的量化投資模型，涵蓋護城河、估值與安全邊際、財務質量、價值陷阱、紅利與剩餘收益。
- 每個模型卡可點擊進入 `model.html?id=...` 詳情頁，查看方法論、演算法偽代碼、維度、限制、訓練標籤要求、相關指標與參考資料；偽代碼提供複製按鈕。
- 模型頁新增列表模式切換圖示，與指標頁的卡片／列表切換一致；列表模式顯示類別、模型、輸出與查看連結，英文長類別名稱會自動換行，不再覆蓋模型名稱；列出模式中的類別改為純文字，不再顯示氣泡。
- 模型庫包含 23 個模型：護城河 5 個、估值與安全邊際 6 個、財務質量與排雷 4 個、價值陷阱 3 個、紅利與股東回報 3 個、剩餘收益與超額收益 2 個。
- 第五個模型特別區分：護城河／長期質量標籤必須在訓練時就已定義；事後用股價或結果貼標，不計入護城河模型。
- 模型內容來源為 `content/models/*.yaml`，由 `scripts/build_model_data.py` 產生 `frontend/js/data/models.js`；`scripts/validate_models.py` 驗證 23 個模型、雙語欄位、演算法、維度、參考資料與相關指標連結。
- 模型詳情頁的 References 加入 GitHub 量化模型參考：Microsoft Qlib、Alphalens-reloaded、OpenBB、analysis_v2。

## References 連結核驗

2026-12-28 已對 26 條資料來源做 HTTP 檢查：21 條直接回傳成功；IMF、OECD、World Bank、BLS 與 SEC 對自動化請求回傳 403，但它們都是官方機構網站，瀏覽器通常可正常開啟。原 FRED 連結在本次網絡環境逾時，已改用聯邦儲備局官方資料頁（FRED 亦提供相同系列）。References 仍保留這些來源，並建議點擊前先確認原始機構公告。可用 `python3 scripts/check_reference_links.py` 重跑檢查。

## DCF 與股權橋接

- `valuation-dcf` 使用五年 FCFF 與 WACC 折現，結果是**企業價值**，不是股權價值。
- 計算器會檢查 `r > g`（折現率必須高於永續增長率）；不成立時顯示驗證錯誤。
- `valuation-dcf-equity`：企業價值 + 現金 − 總債務，得到股權價值。
- `valuation-dcf-per-share`：股權價值 ÷ 流通股數，得到每股價值。
- 使用時需確保 FCFF 與 WACC 口徑一致；終值假設會高度影響結果。

## 進階分數與口徑

- 品質評分：Piotroski F-Score 與 Graham G-Score 歸入模型庫；通用財務保留 Beneish M-Score、Altman Z-Score 等指標。
- 公式引擎支援比較函數 `gt`、`gte`、`lt`、`lte`、`eq`、`neq`，Piotroski F-Score 因此可由原始財務輸入直接計算九項訊號。
- Days Inventory 有一般財務版與消費零售行業版；Interest Coverage 與 ROIC 則沿用既有指標，不重複建立。

## 圖解與行業閾值

- 技術分析詳情頁（計算服務與指標百科）提供 58 個技術指標的圖解；原 12 個有專屬圖解，其他為分類示意。布林帶寬度圖會標示上軌、中軌、下軌與帶寬。
- 行業閾值以表格列於指標百科，說明不同行業的常見範圍；例如資產負債率會區分銀行、公用事業、房地產、製造、零售與 SaaS。
- 表格是一般比較參考，會因商業模式、生命周期與監管而異，不是硬性標準。
- 所有英文標題已移除重複的英文片段；GDP 的中文名稱統一為「國內生產總值」。

## 測試

```bash
# 前端（零依賴 runner）
cd frontend
npm test
npm run check:json

# 後端
cd backend
python -m pytest

# 內容與 locale 對稱性
python3 scripts/validate_content.py
```

目前覆蓋：前端 40 項測試、後端 29 項測試、345 個指標、3 個案例與 26 個資料來源的內容驗證，以及瀏覽器中的 API 整合測試。

## 專案原則

- 無品牌：導航只保留中性的站點名稱與功能連結。
- 無積分、無付費、無登入等級：所有指標公開。
- 標籤自動去重：卡片徽章已有的分類詞，不會在下方標籤重複出現。
- 中英文雙語，語言偏好存於 `localStorage` 的 `fm_lang`。
- 所有資料請求失敗都要平順降級到本地示例，不讓頁面停留在空白。
- 公式求值只允許白名單運算，不使用任意 `eval`。
- 技術分析預設顯示；可透過功能開關隱藏。
- 判斷標準、短期與長期影響均只作一般觀察，不構成投資建議。

詳細規格見 [`docs/00-product/ai-handoff.md`](docs/00-product/ai-handoff.md)，目前實作與已知差異見 [`docs/00-product/project-status.md`](docs/00-product/project-status.md)。

## 專案結構

```text
frontend/          靜態前端（HTML / CSS / ES5 JavaScript）
backend/           FastAPI 服務與測試
content/           指標 YAML 與案例 Markdown
scripts/           內容驗證與前端示例資料生成
docs/              產品、指標治理、計算與驗收文件
LICENSE            Apache License 2.0
```

## 授權

本專案採用 [Apache License 2.0](LICENSE)，Copyright 2026 sjacky997。

## 開發與版本控制

靜態 CSS／JavaScript 使用 `?v=20261228-26` 版本參數，避免瀏覽器沿用舊快取；更新前端資源時請同步遞增版本參數。

每次完成一個可驗證的小變更，就提交並推送：

```bash
git add -A
git commit -m "type: 簡短描述"
git push
```

建議提交類型：`feat`、`fix`、`docs`、`refactor`、`test`、`chore`。
