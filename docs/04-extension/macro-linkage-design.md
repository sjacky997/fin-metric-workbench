# 宏觀因子關聯設計（P2）

## 1. 目的

P2 要讓使用者從一個指標理解它受哪些宏觀因子影響，並可以在同一頁調整宏觀情景，觀察估值或財務指標的變化。

## 2. 資料模型

在每個指標 YAML 的 `relations.macro_factors` 存放關聯：

```yaml
relations:
  macro_factors:
    - macro-cpi
    - macro-policy-rate
    - macro-treasury-yield
```

每個關聯可擴充為物件：

```yaml
relations:
  macro_factors:
    - id: macro-policy-rate
      role: discount_rate
      direction: negative
      note_zh: "政策利率上升通常提高折現率。"
      note_en: "A higher policy rate usually raises the discount rate."
```

第一階段可先使用字串 id；需要解釋方向時再升級為物件。

## 3. 前端呈現

- 詳情頁百科視圖新增「宏觀關聯」區塊。
- 以標籤顯示因子，點擊可跳轉到因子詳情。
- 具 `macroScenario` 開關時，顯示可調整的情景欄位。
- 情景試算結果需標明「情景」與假設，不可與實際計算混淆。

## 4. 功能開關

- `macroLinkage`：顯示宏觀關聯標籤。
- `macroScenario`：顯示手動情景與試算區塊。

## 5. 驗收條件

- 關聯指標 id 必須存在，並由內容驗證腳本檢查。
- 沒有關聯資料時，不顯示空區塊。
- 關聯標籤不重複。
- 情景計算沿用同一公式引擎與輸出精度。
- 關聯與情景不會改變原始指標的 `version`；情景假設需另行記錄。

## 6. 非目標

- 不建立自動因果推論。
- 不自動更新宏觀數據。
- 不在 P2 加入技術分析聯算。
