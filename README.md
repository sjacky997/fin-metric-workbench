# fin-metric-workbench

**金融指標計算服務 / Financial Indicator Workbench**

一個以基本面分析為核心的金融指標查詢與計算工作台：查公式、看定義、輸入數值、即時計算，並透過案例理解指標如何被使用。前端為零依賴的純 HTML、CSS、Vanilla JavaScript（ES5 + IIFE），後端使用 FastAPI。

目前完成 **方案一（MVP）**：宏觀市場、通用財務、行業板塊、估值與市場四類共 46 個指標，連同 3 個案例、雙語介面、計算器、搜尋、反饋與後端 API。

## 快速開始（完整前後端）

後端會同時提供 API 與前端靜態檔案，這是最省事的本地啟動方式：

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

若 `.env` 設定了 `FIN_METRIC_PORT`，也可以使用 `python run.py`。開啟 <http://localhost:8000/>。API 文件位於 <http://localhost:8000/docs>。

常用頁面：

- `index.html` — 指標總覽
- `indicator.html?id=macro-cpi` — 指標詳情與計算器
- `sector.html?sector=banking` — 行業板塊
- `macro.html` — 宏觀市場
- `valuation.html?group=pe` — 估值與市場
- `search.html?q=ROE` — 搜尋與篩選
- `cases.html` — 案例庫
- `feedback.html` — 意見反饋

## 只啟動前端

前端不需要建置工具，也不需要後端即可開啟：

```bash
cd frontend
python3 -m http.server 8000
```

打開 <http://localhost:8000/index.html>。所有 `/api/v1/*` 請求失敗時，頁面會自動使用本地示例資料，仍可查詢與計算。

> 若要同時使用前端靜態伺服器與後端 API，請把兩者放在不同埠，並在 `frontend/js/config/runtime.js` 設定 `FM_CONFIG.apiBase` 指向後端位址。預設值是同源的 `/api/v1`。

## 內容與資料

`content/` 是單一數據來源：

```text
content/
├── indicators/       46 個指標 YAML
│   ├── macro/        8 個宏觀指標
│   ├── general-finance/
│   ├── sectors/      6 個行業、20 個專業指標
│   └── valuation/    4 個估值指標
└── cases/            3 個 Markdown 案例
```

前端靜態離線資料由內容生成：

```bash
python3 scripts/build_fallback_data.py
```

修改任何 YAML 或案例後，請重新執行上述指令，並更新提交。內容驗證：

```bash
python3 scripts/validate_content.py
```

市場數據適配器目前只有介面預留。P1 的計算路徑接受手動輸入，不依賴資料庫；指標在後端啟動時直接由 YAML 讀入記憶體。

## API

前綴為 `/api/v1`：

| 方法 | 路徑 | 說明 |
|---|---|---|
| GET | `/api/v1/indicators` | 指標列表與篩選 |
| GET | `/api/v1/indicators/{id}` | 指標詳情 |
| POST | `/api/v1/calculate` | 統一計算入口 |
| GET | `/api/v1/cases` | 案例列表 |
| POST | `/api/v1/feedback` | 提交反饋 |

篩選參數：`category`、`sector`、`type`、`frequency`、`q`、`group`、`standard`、`limit`。

環境變數見 [`.env.example`](.env.example)。回饋記錄寫入 `data/feedback.jsonl`（已加入 `.gitignore`）。

## 測試

```bash
# 前端（零依賴 runner）
cd frontend
npm test

# 後端
cd backend
python -m pytest

# 內容
python3 scripts/validate_content.py
```

## 專案原則

- 無品牌：導航只保留中性的站點名稱與功能連結。
- 無積分、無付費、無登入等級：所有指標公開。
- 標籤自動去重：卡片徽章已有的分類詞，不會在下方標籤重複出現。
- 技術分析預設關閉，透過功能開關啟用。
- 中英文雙語，語言偏好存於 `localStorage` 的 `fm_lang`。
- 所有資料請求失敗都要平順降級到本地示例，不讓頁面停留在空白。
- 公式求值只允許白名單運算，不使用任意 `eval`。

詳細規格見 [`docs/00-product/ai-handoff.md`](docs/00-product/ai-handoff.md)，目前實作與已知差異見 [`docs/00-product/project-status.md`](docs/00-product/project-status.md)。

## 專案結構

```text
frontend/          靜態前端（HTML / CSS / ES5 JavaScript）
backend/           FastAPI 服務與測試
content/           指標 YAML 與案例 Markdown
scripts/           內容驗證與前端示例資料生成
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
