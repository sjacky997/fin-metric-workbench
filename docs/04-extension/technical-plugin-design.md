# 技術面插件設計（P3）

## 1. 定位

技術面是 P1 之後的擴展，不是 MVP 的一部分。所有技術面內容由功能開關控制，預設不出現在一級分類與導航中。

## 2. 功能開關

- `technicalPlugin`：啟用技術面插件與內容。
- `technical`：顯示技術分析分類。
- `technicalFusion`：允許基本面與技術面在同一視圖融合。

## 3. 插件介面（草案）

```text
plugin id
├── metadata: id, name, category, frequency, description
├── required data: open, high, low, close, volume, timestamp
├── indicators: sma, ema, rsi, macd, atr, ...
├── calculate(inputs): result, steps, unit
└── render(context): chart or table view
```

## 4. 建議插件

- 趨勢：簡單移動平均、指數移動平均、MACD。
- 動量：相對強弱指數、隨機指標。
- 波動率：標準差、ATR、布林通道。
- 量價：成交量均線、成交量比率。

## 5. 資料與頻率

- 初始只處理日線 OHLCV。
- 資料來源由市場數據適配器提供，插件不直接發送網絡請求。
- 所有指標需標明價格調整方式（前復權、後復權或不調整）。
- 時間戳需使用統一時區；不同市場的交易日曆要明確。

## 6. 與基本面的關係

- `technicalFusion` 開啟時，可在詳情頁顯示「基本面 × 技術面」并列觀察。
- 融合視圖只能新增視覺區塊，不得改變既有基本面指標的計算結果。
- 所有融合指標需標明資料時點與使用假設。

## 7. 驗收條件

- 關閉 `technicalPlugin` 時，不載入技術面內容、不顯示相關分類與卡片。
- 開啟後有獨立的技術分析分類與至少三個可用插件。
- 插件計算使用白名單或明確的技術指標模組，不接受任意腳本。
- 資料缺失或有停牌日時，需顯示清楚的降級或錯誤提示。

## 8. 非目標

- 自動交易、下單或投資建議。
- 在 P3 前接入實時行情。
- 改變 P1 的四個核心分類與現有指標口徑。
