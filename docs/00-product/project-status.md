# 目前實作狀態

最後更新：2026-12-27

## 已完成

- 前端 8 個主要頁面與零依賴 ES5 模組。
- 46 個指標 YAML、3 個 Markdown 案例。
- 宏觀、通用財務、行業、估值的分類與篩選。
- 行業專業／通用分區、標籤去重與行業提示。
- 白名單公式求值：前端 JavaScript 與後端 Python 各一份。
- FastAPI API、CORS、案例與回饋端點。
- 後端同時提供 API 與靜態前端，預設同源 `/api/v1`。
- 前端卡片與計算器測試、後端 API 與公式測試、內容驗證。
- 技術分析與 P2/P3 功能開關的預設值。

## 實作決策

- P1 的指標與案例直接由 `content/` 讀入記憶體；目前沒有使用資料庫。
- 意見反饋寫入 `data/feedback.jsonl`，本機檔案不入版控。
- 前端離線資料由 `scripts/build_fallback_data.py` 生成，`content/` 是單一來源。
- 後端啟動時可同時掛載 `frontend/` 靜態檔案，方便同源整合。
- `standard` 篩選在原先 API 規格之外加入，前端與後端都支援。
- 後端使用自訂白名單公式解析器，不直接 `eval`。

## 尚未完成或可再強化

- `frontend/public/locales/*.json` 已建立對稱的文案清單；目前元件仍使用配對式雙語字串，尚未在執行時載入 JSON。這是零建置模式下的刻意取捨，後續可改成 i18n 字典。
- 尚未建立資料庫模型與 seed 流程；P1 以 YAML 掃描為主。
- 宏觀關聯、情景試算、公式沙盒與技術面插件尚在規劃。
- 尚未接入真實市場數據源。
- 前端案例詳情面板未實作完整焦點限制，目前提供關閉按鈕與 Escape 關閉。

## 驗證指令

```bash
cd frontend && npm test && npm run check:json
cd backend && python -m pytest
python3 scripts/validate_content.py
```
