# 目前實作狀態

最後更新：2026-12-28

## 已完成

- 347 個指標 YAML：宏觀 75、通用財務 58、行業 130、估值 26、技術分析 58。
- 3 個 Markdown 案例與 26 個多國資料來源；References 連結已做 HTTP 檢查（21/26 直接成功，5 個官方站限制自動請求）。
- 13 個前端頁面：首頁、詳情、宏觀、通用財務、行業、估值、技術分析、模型、模型詳情、搜尋、案例、反饋、設定。
- 宏觀、通用財務、行業、估值、技術分析的分類與篩選。
- 行業專業／通用分區、標籤去重與行業提示。
- 每個指標的 `interpretation`：判斷標準、短期影響、長期影響，顯示於指標百科。
- 主要指標的 `key_terms`：關鍵詞與解釋，顯示於功能卡與指標百科。
- 指標百科的 References：按分類列出中國、美國、歐盟、日本、英國與國際機構的資料來源。
- 58 個技術指標的詳情頁圖解；12 個專屬圖解、其他為分類示意；布林帶寬度圖標示上／中／下軌與帶寬。
- 14 個行業敏感指標的「行業閾值」表。
- 公式顯示包含輸出符號與等號；英文標題已移除重複片段，GDP 中文名稱為「國內生產總值」。
- 公式區塊新增「公式因子說明」表；沒有統一門檻的指標加入歷史數據參考，70 城新房／二手房加入具體歷史數據。
- 行業頁與計數文案統一為「共 N 個指標」，計數位置與其他頁面一致。
- WACC、安全邊際、企業價值、格雷厄姆數、Beta、DCF、NNWC、NCAV；ROIC 沿用 `general-roic`。
- 永續增長率、Piotroski F-Score、Beneish M-Score、Altman Z-Score、Greenblatt Earnings Yield、Yacktman Forward Rate、Greenblatt ROC、Days Inventory、Peter Lynch Fair Value、Median PS Value、FCFF、FCFE。
- 新增 44 個基本面因子：EP／BP／SP／OCFP／NCFP、速動／現金／現金流償債比率、應收與固定資產周轉、現金流質量、成長、每股指標、Ohlson O-Score、Graham G-Score、治理因子與股利保障倍數。
- 新增 67 個宏觀指標、110 個行業指標與 38 個技術指標的訊號解讀（含圖示與歷史案例）。
- 新增量化投資模型庫與模型詳情頁：Morningstar、S&P、國聯民生、波特五力與護城河／長期質量標籤模型；模型資料由 YAML 產生，模型卡可點擊進入詳情，詳情頁包含演算法偽代碼與 GitHub 量化模型參考。
- DCF 更名為企業價值（FCFF）計算，新增 DCF 股權價值與每股價值橋接；計算器強制 `r > g`。
- `quality` 指標類型與比較函數 `gt`/`gte`/`lt`/`lte`/`eq`/`neq`。
- 技術分析獨立模組，包含趨勢、動量、波動率與成交量指標。
- 白名單公式求值：前端 JavaScript 與後端 Python 各一份。
- FastAPI API、CORS、案例與回饋端點。
- 後端同時提供 API 與靜態前端，預設同源 `/api/v1`。
- 前端 39 項測試、後端 29 項測試、模型資料驗證與內容驗證。
- Apache License 2.0（Copyright 2026 sjacky997）。
- 本地測試預設埠：`8001`。

## 導航設計

- 頂部導航是站點級功能：首頁、技術分析、模型、搜尋、案例庫、意見反饋。
- 分類膠囊是頂部的第二行導航，所有頁面都會保留：全部、宏觀市場、通用財務、行業板塊、估值與市場。
- 分類膠囊是前往對應專頁的連結，不再另外做一次首頁分類篩選，也不與第一行功能導航重複；切換頁面後仍可繼續切換分類。
- 技術分析是獨立的頂部分析模組，入口為 `technical.html`。
- 首頁的「全部」仍會列出技術分析指標；搜尋頁可同時篩選全部五個分類。
- 功能導航與分類導航是兩個常駐列，形成明確的兩行導航。
- 舊的 `index.html?category=...` 連結會自動轉到對應分類頁。

## 技術分析

- 目前 58 個技術指標，分為趨勢與均線 14、動量與震盪 16、波動率與通道 11、成交量與資金流 10、綜合與其他 7；主要指標附訊號解讀。
- 技術指標採用每日頻率，接受手動輸入的價格、成交量、期間與均線等數值；新增的技術指標以手動輸入的價量或衍生值計算。
- 尚未接入即時行情或 OHLCV 資料庫；技術面插件與自動計算仍在後續階段。
- `featureFlags.technical` 預設 `true`；可用 URL 參數關閉入口。首頁「全部」與搜尋仍以內容資料為準。

## 指標百科的判斷標準

每個指標新增：

```yaml
interpretation:
  standard_zh: "如何判斷高、低與常見閾值"
  standard_en: "..."
  short_term_zh: "短期影響"
  short_term_en: "..."
  long_term_zh: "長期影響"
  long_term_en: "..."
```

指標百科視圖會顯示「判斷標準」「短期影響」「長期影響」，並提示這是一般觀察而非投資建議。

## 關鍵詞與 References

- 主要指標與技術指標新增 `key_terms`，功能卡顯示簡短提示，指標百科顯示完整定義。
- `content/data-sources.yaml` 集中管理 26 個資料來源，按分類與國家／地區分組。
- References 只列出與指標分類相關的來源，例如 M1–M2 會列出中國人民銀行、聯儲局、歐洲央行、日本銀行、IMF 等。

## 計算來源說明

- 結果面板的「API 計算」表示由 FastAPI 後端使用與本地相同的公式、輸入驗證與精度計算。
- 「本地示例計算」表示後端未連線，瀏覽器使用內置公式降級計算。
- 兩者都會顯示公式版本與計算步驟。

## 實作決策

- P1 的指標與案例直接由 `content/` 讀入記憶體；目前沒有使用資料庫。
- 意見反饋寫入 `data/feedback.jsonl`，本機檔案不入版控。
- 前端離線資料由 `scripts/build_fallback_data.py` 生成，`content/` 是單一來源。
- 後端啟動時可同時掛載 `frontend/` 靜態檔案，方便同源整合。
- `standard` 篩選在原先 API 規格之外加入，前端與後端都支援。
- 後端使用自訂白名單公式解析器，不直接 `eval`。
- 專案採用 Apache License 2.0，著作權人為 sjacky997。

## 尚未完成或可再強化

- `frontend/public/locales/*.json` 已建立對稱的文案清單；目前元件仍使用配對式雙語字串，尚未在執行時載入 JSON。後續可改成 i18n 字典。
- 尚未建立資料庫模型與 seed 流程；P1 以 YAML 掃描為主。
- 宏觀關聯、情景試算、公式沙盒與技術面插件尚在規劃。
- 尚未接入真實市場數據源；技術指標目前以手動輸入計算。
- References 的 5 個官方站會限制自動化 HTTP 請求；已提供 `scripts/check_reference_links.py` 與 README 說明。
- 前端案例詳情面板未實作完整焦點限制，目前提供關閉按鈕與 Escape 關閉。

## 驗證指令

```bash
cd frontend && npm test && npm run check:json
cd backend && python -m pytest
python3 scripts/validate_content.py
```

測試時預設使用：

```bash
cd backend && python run.py
```

開啟 <http://localhost:8001/>。
