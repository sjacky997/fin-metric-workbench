"""Safe formula parser tests and content-wide formula checks."""

from __future__ import annotations

import math

import pytest

from app.core.formula_registry import (
    FormulaError,
    build_steps,
    evaluate_expression,
    extract_variables,
    validate_expression,
)
from app.services.indicator_service import IndicatorService
from app.config import get_settings


def test_arithmetic_and_precedence() -> None:
    result = evaluate_expression("((current_index / base_index) - 1) * 100", {
        "current_index": 103.5,
        "base_index": 100,
    })
    assert math.isclose(result, 3.5, abs_tol=1e-9)


def test_functions_and_unary_minus() -> None:
    assert evaluate_expression("max(0, sqrt(9) + pow(2, 2) - -1)", {}) == 8
    assert evaluate_expression("round(1.2345, 2)", {}) == 1.23
    assert evaluate_expression("min(4, 2, 8)", {}) == 2


def test_comparison_functions_return_binary_signals() -> None:
    assert evaluate_expression("gt(2, 1) + gte(2, 2) + lt(1, 2) + lte(2, 2) + eq(2, 2) + neq(2, 3)", {}) == 6
    assert evaluate_expression("gt(1, 2) + lt(2, 1)", {}) == 0


def test_rejects_division_by_zero_and_unknown_functions() -> None:
    with pytest.raises(FormulaError):
        evaluate_expression("a / 0", {"a": 1})
    with pytest.raises(FormulaError):
        evaluate_expression("danger(a)", {"a": 1})
    assert validate_expression("sqrt()")["valid"] is False
    assert validate_expression("a +")["valid"] is False


def test_extract_variables() -> None:
    assert extract_variables("max(0, revenue - cogs) / revenue * 100") == ["revenue", "cogs"]


def test_steps() -> None:
    steps = build_steps("(a / b) * 100", {"a": 3, "b": 4}, "en")
    assert [step["label"] for step in steps] == ["Formula", "Substitution"]
    assert "3.00" in steps[1]["text"]


def test_every_content_formula_is_valid() -> None:
    service = IndicatorService(get_settings().content_dir)
    for indicator in service.items:
        expression = indicator["formula"]["expression"]
        validation = validate_expression(expression)
        assert validation["valid"], f"{indicator['id']}: {validation['message']}"
        declared = {field["key"] for field in indicator.get("inputs", [])}
        variables = set(extract_variables(expression))
        assert variables <= declared, f"{indicator['id']}: undeclared inputs {variables - declared}"
        sample = {field["key"]: index + 1 for index, field in enumerate(indicator.get("inputs", []))}
        assert math.isfinite(evaluate_expression(expression, sample)), indicator["id"]
