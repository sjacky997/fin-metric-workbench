# 計算 API 規格

## 1. 端點

```http
POST /api/v1/calculate
Content-Type: application/json
```

## 2. 請求

```json
{
  "indicator_id": "general-roe",
  "inputs": {
    "net_income": 100,
    "average_equity": 500
  },
  "language": "zh"
}
```

| 欄位 | 類型 | 必填 | 說明 |
|---|---|---:|---|
| `indicator_id` | string | 是 | 指標 id |
| `inputs` | object | 是 | 輸入 key 與數值 |
| `language` | `zh` 或 `en` | 否 | 預設 `zh`；控制步驟語言 |

## 3. 成功回應

```json
{
  "indicator_id": "general-roe",
  "result": 20.0,
  "raw_result": 20.0,
  "unit": "percent",
  "currency": "",
  "suffix_zh": "",
  "suffix_en": "",
  "precision": 2,
  "steps": [
    { "label": "公式", "text": "net_income ÷ average_equity × 100" },
    { "label": "代入", "text": "100.00 ÷ 500.00 × 100" }
  ],
  "formula_version": "1.0"
}
```

## 4. 錯誤回應

錯誤回應統一包含：

```json
{
  "detail": "除數不可為零",
  "code": "calculation_error",
  "message": "除數不可為零"
}
```

| HTTP | code | 情境 |
|---:|---|---|
| 404 | `indicator_not_found` | 指標不存在 |
| 422 | `invalid_input` | 缺少必填輸入、非數值或非有限值 |
| 422 | `calculation_error` | 公式求值失敗、除數為零 |
| 422 | `request_validation_error` | 請求結構錯誤 |

## 5. 前端降級

- 前端先呼叫 API。
- 若 API 不可用，使用本地示例資料與 JavaScript 白名單求值。
- 結果面板顯示「本地示例計算」，並保留公式版本。
- API 可用時，結果面板標示「API 計算」。

## 6. 其他端點

| 方法 | 路徑 | 說明 |
|---|---|---|
| GET | `/api/v1/indicators` | 列表與篩選 |
| GET | `/api/v1/indicators/{id}` | 指標詳情 |
| GET | `/api/v1/cases` | 案例列表 |
| POST | `/api/v1/feedback` | 提交意見 |

### 指標篩選

查詢參數：

- `category`
- `sector`
- `type`
- `frequency`
- `q`
- `group`
- `standard`
- `limit`

`standard` 的值可使用 `official`、`sector`、`market`、`CAS`、`IFRS`、`US GAAP`。

### 回饋

```json
{
  "type": "general",
  "indicator": "macro-cpi",
  "content": "請核對 CPI 基期說明。",
  "contact": "",
  "language": "zh"
}
```

後端將記錄附加到 `data/feedback.jsonl`，並回傳：

```json
{ "ok": true }
```
