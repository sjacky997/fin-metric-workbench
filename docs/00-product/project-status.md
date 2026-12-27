# 目前實作狀態

最後更新：2026-12-28

## 已完成

- 58 個指標 YAML：宏觀 8、通用財務 14、行業 20、估值 4、技術分析 12。
- 3 個 Markdown 案例。
- 10 個前端頁面：首頁、詳情、宏觀、通用財務、行業、估值、技術分析、搜尋、案例、反饋。
- 宏觀、通用財務、行業、估值、技術分析的分類與篩選。
- 行業專業／通用分區、標籤去重與行業提示。
- 每個指標的 `interpretation`：判斷標準、短期影響、長期影響，顯示於指標百科。
- 技術分析獨立模組，包含趨勢、動量、波動率與成交量指標。
- 白名單公式求值：前端 JavaScript 與後端 Python 各一份。
- FastAPI API、CORS、案例與回饋端點。
- 後端同時提供 API 與靜態前端，預設同源 `/api/v1`。
- 前端卡片與計算器測試、後端 API 與公式測試、內容驗證。
- Apache License 2.0（Copyright 2026 sjacky997）。
- 本地測試預設埠：`8001`。

## 導航設計

- 頂部導航是站點級功能：首頁、技術分析、搜尋、案例庫、意見反饋。
- 首頁中間的分類膠囊是基本面分類入口：全部、宏觀市場、通用財務、行業板塊、估值與市場。
- 分類膠囊是前往對應專頁的連結，不再另外做一次首頁分類篩選，也不與頂部導航重複。
- 技術分析是獨立的頂部分析模組，入口為 `technical.html`。
- 首頁的「全部」仍會列出技術分析指標；搜尋頁可同時篩選全部五個分類。
- 舊的 `index.html?category=...` 連結會自動轉到對應分類頁。

## 技術分析

- 目前 12 個技術指標：SMA、EMA、均線乖離率、MACD、MACD 柱狀圖、RSI、隨機指標 %K、ATR、布林帶寬度、ROC、量比、年化波動率。
- 技術指標採用每日頻率，接受手動輸入的價格、成交量、期間與均線等數值。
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
