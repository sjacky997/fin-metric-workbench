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
    assert payload["total"] == 46
    assert len(payload["items"]) == 46
    assert payload["items"][0]["id"] == "macro-cpi"


def test_category_filter() -> None:
    response = client().get("/api/v1/indicators", params={"category": "macro"})
    assert response.status_code == 200
    assert response.json()["total"] == 8


def test_sector_and_valuation_filters() -> None:
    sector_response = client().get(
        "/api/v1/indicators",
        params={"category": "sector", "sector": "banking"},
    )
    assert sector_response.status_code == 200
    assert sector_response.json()["total"] == 4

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
    assert type_response.json()["total"] == 9


def test_standard_filter() -> None:
    response = client().get("/api/v1/indicators", params={"standard": "official"})
    assert response.status_code == 200
    assert response.json()["total"] == 8


def test_detail_and_missing_detail() -> None:
    response = client().get("/api/v1/indicators/macro-cpi")
    assert response.status_code == 200
    item = response.json()["item"]
    assert item["id"] == "macro-cpi"
    assert item["formula"]["expression"].startswith("((current_index")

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
