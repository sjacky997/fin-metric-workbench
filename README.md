# fin-metric-workbench

**金融指標計算服務 / Financial Indicator Workbench**

一個以基本面分析為核心的金融指標查詢與計算工作台：查公式、看定義、輸入數值、即時計算，並透過案例理解指標如何被使用。前端為零依賴的純 HTML、CSS、Vanilla JavaScript（ES5 + IIFE），後端規劃使用 FastAPI。

目前階段為 **方案一（MVP）**：宏觀市場、通用財務、行業板塊、估值與市場四類指標的字典與輕量計算器。

## 目前狀態

本儲存庫依照 [`docs/00-product/ai-handoff.md`](docs/00-product/ai-handoff.md) 的交接規格重建與延續。交接文件記錄了產品定位、架構、規範、已完成模組與後續工作；實際程式碼會在這個儲存庫中逐步落地，每次變更都會以 Git 提交並推送到 GitHub。

- 前端入口：`frontend/`
- 共用指標資料：`content/indicators/`
- 後端服務：`backend/`
- 文件與交接：`docs/`
- 維護腳本：`scripts/`

## 快速開始（前端）

前端不需要建置工具，也不需要後端即可開啟：

```bash
cd frontend
python3 -m http.server 8000
```

開啟 <http://localhost:8000/index.html>。

常用頁面：

- `index.html` — 指標總覽
- `indicator.html?id=macro-cpi` — 指標詳情與計算器
- `sector.html?sector=banking` — 行業板塊
- `macro.html` — 宏觀市場
- `valuation.html?group=pe` — 估值與市場
- `search.html?q=ROE` — 搜尋與篩選
- `cases.html` — 案例庫
- `feedback.html` — 意見反饋

所有 `/api/v1/*` 請求失敗時，頁面會自動使用內置示例資料，仍可查詢與計算。

## 快速開始（後端，規劃中）

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

API 前綴為 `/api/v1`，主要端點：

- `GET /api/v1/indicators`
- `GET /api/v1/indicators/{id}`
- `POST /api/v1/calculate`
- `GET /api/v1/cases`
- `POST /api/v1/feedback`

## 專案原則

- 無品牌：導航只保留中性的站點名稱與功能連結。
- 無積分、無付費、無登入等級：所有指標公開。
- 標籤自動去重：卡片徽章已有的分類詞，不會在下方標籤重複出現。
- 技術分析預設關閉，透過功能開關啟用。
- 中英文雙語，語言偏好存於 `localStorage` 的 `fm_lang`。
- 所有資料請求失敗都要平順降級到本地示例，不讓頁面停留在空白。
- 公式求值只允許白名單運算，不使用任意 `eval`。

詳細規範見 [`docs/00-product/ai-handoff.md`](docs/00-product/ai-handoff.md)。

## 目錄

```text
frontend/          靜態前端（HTML / CSS / ES5 JavaScript）
backend/           FastAPI 服務
content/           指標 YAML 與案例 Markdown（前後端共用）
scripts/           內容驗證、同步與前端示例資料生成
docs/              產品、指標治理、計算與驗收文件
```

## 開發與版本控制

每次完成一個可驗證的小變更，就提交並推送：

```bash
git add -A
git commit -m "type: 簡短描述"
git push
```

建議提交類型：`feat`、`fix`、`docs`、`refactor`、`test`、`chore`。
