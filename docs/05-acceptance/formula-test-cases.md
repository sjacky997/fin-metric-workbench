# 公式測試案例

以下數值用來驗收前端本地求值、後端 API 與內容公式的一致性。若小數位數依輸出精度四捨五入。

| 指標 | 輸入 | 公式 | 預期結果 |
|---|---|---|---|
| `macro-cpi` | current_index=103.5, base_index=100 | `((current_index / base_index) - 1) * 100` | 3.50% |
| `macro-pmi` | 五個分項皆為 50 | 加權平均 | 50.0 |
| `macro-gdp` | 消費 60、資本形成 30、淨出口 10 | 加總 | 100.00（貨幣） |
| `macro-m1-m2-scissors` | M1=8.5、M2=10.2 | 相減 | -1.70% |
| `general-roe` | net_income=100, average_equity=500 | 比率 × 100 | 20.00% |
| `general-roic` | EBIT=100, 稅率=25%, 投入資本=400 | EBIT(1−稅率)/資本×100 | 18.75% |
| `general-current-ratio` | 流動資產=200, 流動負債=100 | 相除 | 2.00× |
| `general-sustainable-growth` | ROE=15%, 留存=60% | ROE×留存 | 9.00% |
| `general-piotroski-f-score` | 九項訊號皆成立 | 九項 0/1 相加 | 9 分 |
| `general-beneish-m-score` | 八個指數皆為 1 | 原始八變數模型 | 2.20 |
| `general-altman-z-score` | 營運資金 100、留存 200、EBIT 80、總資產 800、市值 600、負債 300、銷售 700 | 五比率加權 | 2.91 |
| `general-days-inventory` | 平均存貨=100, COGS=300, 天數=90 | 存貨/COGS×天數 | 30.0 天 |
| `sector-banking-nim` | 利息收入=500, 利息支出=200, 平均生息資產=10000 | 淨利息收入/生息資產×100 | 3.00% |
| `sector-technology-saas-ltv` | 每月收入=100, 毛利率=80, 月流失率=2% | 收入×毛利率/流失率 | 4,000.00（貨幣） |
| `sector-technology-saas-rule-of-40` | 收入增長=25%, FCF margin=10% | 相加 | 35.00% |
| `sector-real-estate-three-red-lines` | 資產負債率=75, 淨負債率=110, 現金短債比=1.1 | 三者距門檻的平均 | -1.67 個百分點 |
| `sector-energy-utilities-lcoe` | 資本開支=100, 營運=30, 燃料=20, 發電量=100 | 開支總和/發電量 | 1.50 USD/MWh |
| `valuation-pe` | price=50, eps=2 | 相除 | 25.00× |
| `valuation-wacc` | E=800M, D=200M, re=10%, rd=5%, tax=25% | 市值加權 | 8.75% |
| `valuation-safety-margin` | intrinsic=120, price=90 | 折價/內在價值 | 25.00% |
| `valuation-enterprise-value` | market cap=500M, debt=200M, cash=50M | 相加減 | 650,000,000 |
| `valuation-graham-value` | eps=2, BVPS=10 | sqrt(22.5×EPS×BVPS) | 21.21 |
| `valuation-beta` | covariance=0.012, variance=0.010 | 相除 | 1.20 |
| `valuation-dcf` | FCFF 100–146.41, WACC=10%, g=2% | 五年折現＋終值（企業價值） | 1,613.64 |
| `valuation-earnings-yield` | EBIT=100, EV=1000 | EBIT/EV×100 | 10.00% |
| `valuation-forward-rate-of-return` | 正常化 FCF=80, EV=1000 | FCF/EV×100 | 8.00% |
| `valuation-greenblatt-roc` | EBIT=100, 淨營運資金=150, 淨固定資產=350 | EBIT/投入資本×100 | 20.00% |
| `valuation-peter-lynch-fair-value` | EPS=2, 增長率=15% | EPS×min(增長,20) | 30.00 |
| `valuation-median-ps-value` | 中位 P/S=2.5, 每股收入=30 | 相乘 | 75.00 |
| `valuation-fcff` | EBIT=100, 稅=25%, D&A=20, Capex=40, 營運資金增加=10 | 企業現金流 | 45.00 |
| `valuation-fcfe` | FCFF=70, 利息=15, 稅=25%, 淨借款=5 | 股權現金流 | 63.75 |
| `valuation-dcf-equity` | 企業價值=1200, 現金=100, 負債=300 | 加現金減債務 | 1,000.00 |
| `valuation-dcf-per-share` | 股權價值=1000, 股數=100 | 相除 | 10.00 |
| `valuation-nnwc` | 流動項目 1,400, 總負債 700, 股數 100 | 相除 | 7.00 |
| `valuation-ncav` | 流動資產 1,400, 總負債 700, 股數 100 | 相除 | 7.00 |
| `technical-sma` | sum_of_closes=2000, period=20 | 相除 | 100.00（貨幣） |
| `technical-rsi` | average_gain=2.5, average_loss=1.5 | 上漲/(上漲+下跌)×100 | 62.5 點 |
| `technical-stochastic-k` | close=105, lowest_low=95, highest_high=110 | (收盤−最低)/(最高−最低)×100 | 66.7 點 |
| `technical-atr` | previous_atr=2.5, true_range=3, period=14 | 平滑平均 | 2.5357（貨幣） |
| `technical-volatility` | daily_stddev=1.2, trading_days=252 | 日標準差×√交易日 | 19.05% |
| `technical-adx-dmi` | +DI=28, −DI=18, prev ADX=24, period=14 | Wilder 更新 ADX | 23.84 點 |
| `technical-chop` | low=90, high=110, period=14, sum ATR=80 | 對數比率 | 52.53 |
| `technical-vwap` | 價格×量總和=10,000,000, 量總和=100,000 | 相除 | 100.00 |
| `technical-bbibol` | SMA 3/6/12/24 = 101/100/98/95 | 四均線平均 | 98.50 |

## 錯誤案例

| 情境 | 預期 |
|---|---|
| CPI 的 base_index=0 | 422；除數不可為零 |
| ROE 缺少 average_equity | 422；缺少必填輸入 |
| 傳入 `net_income=abc` | 422；輸入不是有效數值 |
| 未知 `indicator_id` | 404；找不到指標 |
| 公式包含 `danger(a)` | 公式驗證失敗，不執行 |
| DCF 的 discount_rate ≤ terminal_growth | 422；折現率必須高於永續增長率 |

## 自動化覆蓋

- `frontend/tests/calculator.test.js`：檢查所有 347 個公式皆可驗證、變量已聲明、以樣本值求值得到有限結果。
- `backend/tests/test_formulas.py`：同一組檢查的 Python 版本。
- `backend/tests/test_calculation.py`：API 成功、缺輸入、除零、未知指標與英文步驟標籤。
- `scripts/validate_content.py`：檢查公式字元白名單、變量與輸入宣告的一致性。
