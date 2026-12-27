# 命名慣例

## 指標 ID

- 全域唯一。
- 使用小寫英文字母、數字與連字號。
- 建議加上類別前綴：
  - 宏觀：`macro-cpi`
  - 通用財務：`general-roe`
  - 行業：`sector-banking-nim`
  - 估值：`valuation-pe`
- 技術分析若加入，使用 `technical-` 前綴。

## Slug 與檔名

- Slug 使用短名稱，例如 `cpi`、`roe`、`nim`、`pe`。
- 檔案路徑與內容分類一致：
  - `content/indicators/macro/cpi.yaml`
  - `content/indicators/general-finance/profitability/roe.yaml`
  - `content/indicators/sectors/banking/nim.yaml`
  - `content/indicators/valuation/pe.yaml`
- 行業指標檔名使用該行業內的短名稱，例如 `nim.yaml`。

## 顯示名稱

- `name_zh` / `title_zh`：`縮寫 · 中文名稱`，例如 `NIM · 淨息差`。
- `name_en` / `title_en`：`Abbreviation · English name`。
- `subtitle_zh` / `subtitle_en`：以頻率開頭，接一句用途說明，例如 `季度 · 銀行生息資產收益`。
- 縮寫使用市場通用寫法，例如 CPI、PPI、ROE、NIM、ARR、NDR、CAC、LTV、EV/EBITDA。

## 輸入與變量

- 輸入 key 使用小寫 snake_case。
- 公式中的變量必須與 `inputs[].key` 完全一致。
- 不應使用未聲明的變量，也不應使用空白鍵或符號作 key。

## 標籤

- 標籤使用讀者熟悉的短詞，避免重複分類徽章用語。
- 分類重複詞以 `frontend/js/components/indicator-card.js` 的 `CATEGORY_DUPLICATES` 為準。
- 標籤可包含具體行業名稱；行業頁會自動剔除目前選擇的行業名稱與別名。
- 同一指標的標籤不重複。

## 關聯指標

- `relations.related_indicators` 使用其他指標的 id。
- 只連結能幫助解讀當前指標的關聯，不建立單向的無意義關聯。
- 宏觀因子關聯在 P2 使用 `relations.macro_factors`，目前保持空陣列。

## 版本

- `version` 為字串，初始為 `"1.0"`。
- 修改公式、口徑或輸入定義時遞增版本，並在提交訊息說明原因。
- `status` 使用 `active`；尚未啟用的指標應使用其他明確狀態。
