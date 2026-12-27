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
