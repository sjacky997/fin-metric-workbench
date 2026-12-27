# 行業調整與專業／通用分區規則

## 行業清單

- `banking` — 銀行業
- `technology-saas` — 科技與 SaaS
- `manufacturing` — 製造業
- `consumer-retail` — 消費零售
- `real-estate` — 房地產
- `energy-utilities` — 能源與公用事業

行業名稱、描述、別名與適用性提示集中在 `frontend/js/config/sectors.js`。

## 專業指標與通用指標

- 專業指標：`category: sector`，且 `sector_tags` 包含目前選擇的行業。
- 通用指標：`category: general`。
- 行業頁會把通用財務指標放在「通用指標」區塊，並在選定具體行業時顯示該行業的適用性提示。
- 尚未選定具體行業時，通用指標仍可列出，但不顯示行業提示。

## 徽章

- 選定具體行業時，行業頁的專業指標徽章顯示「專業」，通用指標徽章顯示「通用」。
- 未選定行業或一般頁面顯示分類徽章，例如「行業板塊」「通用財務」。

## 標籤去重

1. 移除與卡片分類徽章重複的詞，例如「行業板塊」「行業」「sector」。
2. 行業頁額外移除「專業」「通用」「professional」「general」。
3. 選定行業時，移除目前選定行業的 id、名稱與別名，例如銀行頁移除「銀行」「銀行業」「banking」。
4. 最後移除標籤本身的重複項。
5. 若去重後沒有標籤，不輸出 `.card-tags`。

## 行業適用性提示

- 提示文字由 `sectorNotes[sectorId]` 提供，中英文各一份。
- 只有當 `currentSector !== "all"` 且該行業有提示時才顯示。
- 提示只出現在通用指標卡片，不應出現在專業指標卡片。
- 可用功能開關 `sectorNotes` 關閉提示；URL 例如 `?ff=!sectorNotes`。

## 新增行業

1. 在 `sectors.js` 新增 id、名稱、描述、別名與提示。
2. 先建立至少一個專業指標 YAML，或允許專業指標區塊為空並顯示空狀態。
3. 更新前端篩選選項與測試。
4. 若新增圖標，放入 `frontend/public/icons/` 並使用中性圖案。
5. 更新內容覆蓋檢查表。
