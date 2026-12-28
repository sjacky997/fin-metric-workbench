# P1 → P2 → P3 路線圖

## P1（已實作）

**方案一：基本面指標字典 + 輕量計算器**

- 345 個跨類別指標，包括 75 個宏觀指標、130 個行業指標、26 個估值指標與 58 個技術分析指標。
- 公式查詢、動態輸入、安全求值、結果與步驟。
- 搜尋與多條件篩選。
- 3 個案例。
- 中英文雙語、離線降級、意見反饋。
- 指標百科的判斷標準、短期影響與長期影響。
- 技術分析獨立頁面與功能開關。
- FastAPI 後端與靜態前端整合。
- 技術分析入口預設顯示；可用功能開關隱藏。

主要開關：`featureFlags.technical = true`（可關閉技術分析入口）。

## P2（規劃）

**方案二：基本面穿透工作台**

- 行業頁通用／專業分區深化。
- 宏觀因子靜態關聯標籤。
- 宏觀情景手動試算。
- 指標關係與情境對照視圖。

對應開關：`macroLinkage`、`macroScenario`。

### P2 建議交付

1. 在 YAML 中補齊 `relations.macro_factors`。
2. 新增宏觀情景輸入與試算結果。
3. 讓行業頁可以切換「關聯因子」與「情景」區塊。
4. 補上相應的驗收案例。

## P3（規劃）

**方案三：模塊化公式引擎 + 技術面插件**

- 公式沙盒與自訂合成因子。
- 批次計算與 API。
- 宏觀即時聯算。
- OHLCV、均線、動量、波動率與技術面插件。
- 基本面與技術面融合。

對應開關：`formulaSandbox`、`batchCalculation`、`macroRealtime`、`technicalPlugin`、`technicalFusion`。

### P3 前置條件

- 明確定義公式語法的擴展版本。
- 為市場數據來源定義適配器。
- 建立批次作業與快取策略。
- 擴充技術分析插件、資料源與測試。

## 功能開關對照

| 開關 | 預設 | 用途 |
|---|---|---|
| `technical` | true | 顯示技術分析入口 |
| `macroLinkage` | false | 宏觀因子關聯 |
| `macroScenario` | false | 宏觀情景試算 |
| `formulaSandbox` | false | 自訂公式沙盒 |
| `batchCalculation` | false | 批次計算 |
| `macroRealtime` | false | 宏觀即時聯算 |
| `technicalPlugin` | false | 技術面插件 |
| `technicalFusion` | false | 基本面與技術面融合 |
| `sectorNotes` | true | 行業通用指標提示 |
