"""Calculation endpoint tests."""

from __future__ import annotations

from fastapi.testclient import TestClient

from app.main import app


def client() -> TestClient:
    return TestClient(app)


def test_roe_calculation() -> None:
    response = client().post(
        "/api/v1/calculate",
        json={
            "indicator_id": "general-roe",
            "inputs": {"net_income": "100", "average_equity": "500"},
            "language": "zh",
        },
    )
    assert response.status_code == 200
    payload = response.json()
    assert payload["result"] == 20.0
    assert payload["unit"] == "percent"
    assert payload["formula_version"] == "1.0"
    assert len(payload["steps"]) == 2
    assert payload["steps"][0]["label"] == "公式"


def test_english_step_labels() -> None:
    response = client().post(
        "/api/v1/calculate",
        json={
            "indicator_id": "general-roe",
            "inputs": {"net_income": 100, "average_equity": 500},
            "language": "en",
        },
    )
    assert response.status_code == 200
    assert response.json()["steps"][0]["label"] == "Formula"


def test_missing_input_is_rejected() -> None:
    response = client().post(
        "/api/v1/calculate",
        json={"indicator_id": "general-roe", "inputs": {"net_income": 100}},
    )
    assert response.status_code == 422
    assert response.json()["code"] == "invalid_input"


def test_division_by_zero_is_rejected() -> None:
    response = client().post(
        "/api/v1/calculate",
        json={
            "indicator_id": "general-roa",
            "inputs": {"net_income": 100, "average_total_assets": 0},
        },
    )
    assert response.status_code == 422
    assert response.json()["code"] == "calculation_error"
    assert "除數" in response.json()["message"]


def test_unknown_indicator_is_not_found() -> None:
    response = client().post(
        "/api/v1/calculate",
        json={"indicator_id": "missing-indicator", "inputs": {}},
    )
    assert response.status_code == 404
    assert response.json()["code"] == "indicator_not_found"


def test_invalid_numeric_input_is_rejected() -> None:
    response = client().post(
        "/api/v1/calculate",
        json={
            "indicator_id": "general-roe",
            "inputs": {"net_income": "abc", "average_equity": 500},
        },
    )
    assert response.status_code == 422
    assert response.json()["code"] == "invalid_input"


def test_technical_indicator_calculation() -> None:
    response = client().post(
        "/api/v1/calculate",
        json={
            "indicator_id": "technical-rsi",
            "inputs": {"average_gain": 2.5, "average_loss": 1.5},
            "language": "zh",
        },
    )
    assert response.status_code == 200
    payload = response.json()
    assert payload["result"] == 62.5
    assert payload["unit"] == "number"
    assert payload["suffix_zh"] == "點"


def test_new_valuation_indicators() -> None:
    cases = [
        (
            "valuation-wacc",
            {
                "equity_value": 800_000_000,
                "debt_value": 200_000_000,
                "equity_return": 10,
                "debt_return": 5,
                "tax_rate": 25,
            },
            8.75,
        ),
        ("valuation-safety-margin", {"intrinsic_value": 120, "price": 90}, 25.0),
        (
            "valuation-enterprise-value",
            {"market_cap": 500_000_000, "total_debt": 200_000_000, "cash": 50_000_000},
            650_000_000.0,
        ),
        ("valuation-graham-value", {"eps": 2, "book_value_per_share": 10}, 21.21),
        (
            "valuation-beta",
            {"asset_market_covariance": 0.012, "market_variance": 0.010},
            1.2,
        ),
        (
            "valuation-nnwc",
            {
                "cash_and_equivalents": 500,
                "short_term_investments": 200,
                "accounts_receivable": 300,
                "inventory": 400,
                "total_liabilities": 700,
                "shares_outstanding": 100,
            },
            7.0,
        ),
        (
            "valuation-ncav",
            {"current_assets": 1400, "total_liabilities": 700, "shares_outstanding": 100},
            7.0,
        ),
        (
            "valuation-dcf",
            {
                "fcf_year1": 100,
                "fcf_year2": 110,
                "fcf_year3": 121,
                "fcf_year4": 133.1,
                "fcf_year5": 146.41,
                "discount_rate": 10,
                "terminal_growth": 2,
            },
            1613.64,
        ),
    ]
    for indicator_id, inputs, expected in cases:
        response = client().post(
            "/api/v1/calculate",
            json={"indicator_id": indicator_id, "inputs": inputs},
        )
        assert response.status_code == 200, (indicator_id, response.text)
        assert response.json()["result"] == expected, indicator_id


def test_new_screener_and_cashflow_indicators() -> None:
    cases = [
        ("general-sustainable-growth", {"roe": 15, "retention_ratio": 60}, 9.0),
        (
            "general-piotroski-f-score",
            {
                "roa_current": 10,
                "roa_prior": 8,
                "cfo_current": 100,
                "net_income_current": 80,
                "leverage_current": 40,
                "leverage_prior": 50,
                "current_ratio_current": 2,
                "current_ratio_prior": 1.5,
                "shares_current": 100,
                "shares_prior": 100,
                "gross_margin_current": 35,
                "gross_margin_prior": 30,
                "asset_turnover_current": 1.2,
                "asset_turnover_prior": 1.0,
            },
            9.0,
        ),
        (
            "general-beneish-m-score",
            {
                "dsri": 1,
                "gmi": 1,
                "aqi": 1,
                "sgi": 1,
                "depi": 1,
                "sgai": 1,
                "tata": 1,
                "lvgi": 1,
            },
            2.2,
        ),
        (
            "general-altman-z-score",
            {
                "working_capital": 100,
                "retained_earnings": 200,
                "ebit": 80,
                "total_assets": 800,
                "market_cap": 600,
                "total_liabilities": 300,
                "sales": 700,
            },
            2.91,
        ),
        (
            "general-days-inventory",
            {"average_inventory": 100, "cogs": 300, "period_days": 90},
            30.0,
        ),
        ("valuation-earnings-yield", {"ebit": 100, "enterprise_value": 1000}, 10.0),
        (
            "valuation-forward-rate-of-return",
            {"normalized_fcf": 80, "enterprise_value": 1000},
            8.0,
        ),
        (
            "valuation-greenblatt-roc",
            {"ebit": 100, "net_working_capital": 150, "net_fixed_assets": 350},
            20.0,
        ),
        (
            "valuation-peter-lynch-fair-value",
            {"eps": 2, "earnings_growth_rate": 15},
            30.0,
        ),
        (
            "valuation-median-ps-value",
            {"median_ps_ratio": 2.5, "revenue_per_share": 30},
            75.0,
        ),
        (
            "valuation-fcff",
            {
                "ebit": 100,
                "tax_rate": 25,
                "depreciation_amortization": 20,
                "capital_expenditure": 40,
                "increase_working_capital": 10,
            },
            45.0,
        ),
        (
            "valuation-fcfe",
            {
                "fcff": 70,
                "interest_expense": 15,
                "tax_rate": 25,
                "net_borrowing": 5,
            },
            63.75,
        ),
        (
            "valuation-dcf-equity",
            {"dcf_enterprise_value": 1200, "cash": 100, "total_debt": 300},
            1000.0,
        ),
        (
            "valuation-dcf-per-share",
            {"dcf_equity_value": 1000, "shares_outstanding": 100},
            10.0,
        ),
    ]
    for indicator_id, inputs, expected in cases:
        response = client().post(
            "/api/v1/calculate",
            json={"indicator_id": indicator_id, "inputs": inputs},
        )
        assert response.status_code == 200, (indicator_id, response.text)
        assert response.json()["result"] == expected, indicator_id


def test_dcf_enforces_discount_rate_above_terminal_growth() -> None:
    response = client().post(
        "/api/v1/calculate",
        json={
            "indicator_id": "valuation-dcf",
            "inputs": {
                "fcf_year1": 100,
                "fcf_year2": 110,
                "fcf_year3": 121,
                "fcf_year4": 133.1,
                "fcf_year5": 146.41,
                "discount_rate": 5,
                "terminal_growth": 5,
            },
            "language": "en",
        },
    )
    assert response.status_code == 422
    assert "discount rate" in response.json()["message"].lower()
