"""Indicator, search, and case API tests."""

from __future__ import annotations

from fastapi.testclient import TestClient

from app.main import app


def client() -> TestClient:
    return TestClient(app)


def test_catalogue_count() -> None:
    response = client().get("/api/v1/indicators")
    assert response.status_code == 200
    payload = response.json()
    assert payload["total"] == 347
    assert len(payload["items"]) == 347
    assert any(item["id"] == "macro-cpi" for item in payload["items"])


def test_category_filter() -> None:
    response = client().get("/api/v1/indicators", params={"category": "macro"})
    assert response.status_code == 200
    assert response.json()["total"] == 75


def test_technical_and_type_filters() -> None:
    technical = client().get("/api/v1/indicators", params={"category": "technical"})
    assert technical.status_code == 200
    assert technical.json()["total"] == 58

    valuation = client().get("/api/v1/indicators", params={"category": "valuation"})
    assert valuation.status_code == 200
    assert valuation.json()["total"] == 26

    general = client().get("/api/v1/indicators", params={"category": "general"})
    assert general.status_code == 200
    assert general.json()["total"] == 58

    quality = client().get("/api/v1/indicators", params={"type": "quality"})
    assert quality.status_code == 200
    assert quality.json()["total"] == 3

    m1m2 = client().get("/api/v1/indicators/macro-m1-m2-scissors").json()["item"]
    assert [term["term"] for term in m1m2["key_terms"]] == ["M1", "M2"]

    trend = client().get("/api/v1/indicators", params={"type": "trend"})
    assert trend.status_code == 200
    assert trend.json()["total"] == 16

    momentum = client().get("/api/v1/indicators", params={"type": "momentum"})
    assert momentum.status_code == 200
    assert momentum.json()["total"] == 14

    rsi = client().get("/api/v1/indicators/technical-rsi").json()["item"]
    assert rsi["signal_guide"] and rsi["signal_guide"][0]["points"]

    composite = client().get("/api/v1/indicators", params={"type": "composite"})
    assert composite.status_code == 200
    assert composite.json()["total"] == 7

    per_share = client().get("/api/v1/indicators", params={"type": "per_share"})
    assert per_share.status_code == 200
    assert per_share.json()["total"] == 8

    governance = client().get("/api/v1/indicators", params={"type": "governance"})
    assert governance.status_code == 200
    assert governance.json()["total"] == 1


def test_sector_and_valuation_filters() -> None:
    sector_response = client().get(
        "/api/v1/indicators",
        params={"category": "sector", "sector": "banking"},
    )
    assert sector_response.status_code == 200
    assert sector_response.json()["total"] == 13

    insurance = client().get("/api/v1/indicators", params={"category": "sector", "sector": "insurance"})
    assert insurance.status_code == 200
    assert insurance.json()["total"] == 13

    semiconductor = client().get("/api/v1/indicators", params={"category": "sector", "sector": "semiconductor"})
    assert semiconductor.status_code == 200
    assert semiconductor.json()["total"] == 8

    sector_total = client().get("/api/v1/indicators", params={"category": "sector"})
    assert sector_total.status_code == 200
    assert sector_total.json()["total"] == 130

    group_response = client().get(
        "/api/v1/indicators",
        params={"category": "valuation", "group": "pe"},
    )
    assert group_response.status_code == 200
    assert [item["id"] for item in group_response.json()["items"]] == ["valuation-pe"]


def test_search_and_type_filters() -> None:
    search_response = client().get("/api/v1/indicators", params={"q": "ROE"})
    assert search_response.status_code == 200
    assert any(item["id"] == "general-roe" for item in search_response.json()["items"])

    type_response = client().get("/api/v1/indicators", params={"type": "profitability"})
    assert type_response.status_code == 200
    assert type_response.json()["total"] == 40


def test_standard_filter() -> None:
    response = client().get("/api/v1/indicators", params={"standard": "official"})
    assert response.status_code == 200
    assert response.json()["total"] == 75


def test_detail_and_missing_detail() -> None:
    response = client().get("/api/v1/indicators/macro-cpi")
    assert response.status_code == 200
    item = response.json()["item"]
    assert item["id"] == "macro-cpi"
    assert item["formula"]["expression"].startswith("((current_index")

    gdp = client().get("/api/v1/indicators/macro-gdp").json()["item"]
    assert gdp["title_zh"] == "GDP · 國內生產總值"
    policy = client().get("/api/v1/indicators/macro-policy-rate").json()["item"]
    assert policy["title_en"] == "Real policy rate"
    assert policy["formula"]["lhs_zh"] == "Real policy rate"
    exchange = client().get("/api/v1/indicators/macro-exchange-rate").json()["item"]
    assert exchange["formula"]["expression"] == "currency1 / currency2"
    assert exchange["formula"]["lhs_zh"] == "Exchange_rate"
    assert exchange["title_zh"] == "即期匯率 · Spot exchange rate"
    assert exchange["abbr"] == "FX"
    debt = client().get("/api/v1/indicators/general-debt-to-asset").json()["item"]
    assert len(debt["industry_thresholds"]) == 6
    assert any(row["industry_en"] == "Banking" for row in debt["industry_thresholds"])

    missing = client().get("/api/v1/indicators/does-not-exist")
    assert missing.status_code == 404
    assert missing.json()["code"] == "indicator_not_found"


def test_cases_and_case_filter() -> None:
    response = client().get("/api/v1/cases")
    assert response.status_code == 200
    assert response.json()["total"] == 3
    assert all(item.get("body_zh") for item in response.json()["items"])

    filtered = client().get("/api/v1/cases", params={"type": "dupont"})
    assert filtered.status_code == 200
    assert filtered.json()["total"] == 1
    assert filtered.json()["items"][0]["id"] == "dupont-analysis"


def test_backend_serves_the_frontend() -> None:
    response = client().get("/")
    assert response.status_code == 200
    assert "text/html" in response.headers["content-type"]
    assert "金融指標計算服務" in response.text
    assert client().get("/css/base.css").status_code == 200
    assert client().get("/js/data/fallback.js").status_code == 200


def test_interpretation_is_exposed_for_all_indicators() -> None:
    items = client().get("/api/v1/indicators").json()["items"]
    for item in items:
        interpretation = item.get("interpretation") or {}
        for field in (
            "standard_zh",
            "standard_en",
            "short_term_zh",
            "short_term_en",
            "long_term_zh",
            "long_term_en",
        ):
            assert interpretation.get(field), item["id"] + " missing interpretation." + field
