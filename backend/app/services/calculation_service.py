"""Safe metric calculation on top of the indicator catalogue."""

from __future__ import annotations

from typing import Any

from app.adapters.manual_input import prepare_inputs
from app.core.exceptions import CalculationError
from app.core.formula_registry import (
    FormulaError,
    build_steps,
    evaluate_expression,
    validate_expression,
)
from app.services.indicator_service import IndicatorService


class CalculationService:
    def __init__(self, indicator_service: IndicatorService):
        self.indicator_service = indicator_service


    @staticmethod
    def _validate_rules(indicator: dict[str, Any], prepared: dict[str, Any], language: str) -> None:
        for rule in indicator.get("validation") or []:
            if not isinstance(rule, dict) or rule.get("type") != "greater_than":
                continue
            left_key = rule.get("left")
            right = rule.get("right")
            left = prepared.get(left_key)
            if isinstance(right, str):
                right = prepared.get(right)
            if left is None or right is None:
                continue
            if not left > right:
                message = rule.get("message_en") if language == "en" else rule.get("message_zh")
                raise CalculationError(message or "輸入不符合指標條件")

    def calculate(
        self,
        indicator_id: str,
        inputs: dict[str, Any],
        language: str = "zh",
    ) -> dict[str, Any]:
        indicator = self.indicator_service.get_indicator(indicator_id)
        formula = indicator.get("formula") or {}
        expression = formula.get("expression")
        if not expression:
            raise CalculationError("此指標尚未提供公式")

        validation = validate_expression(expression)
        if not validation["valid"]:
            raise CalculationError(validation["message"])

        prepared = prepare_inputs(indicator, inputs, language)
        self._validate_rules(indicator, prepared, language)
        try:
            raw_result = evaluate_expression(expression, prepared)
        except FormulaError as exc:
            raise CalculationError(str(exc)) from exc

        output = indicator.get("output") or {}
        precision = output.get("precision", 2)
        if not isinstance(precision, int) or precision < 0:
            precision = 2
        precision = min(precision, 10)
        rounded = float(f"{raw_result:.{precision}f}")

        return {
            "indicator_id": indicator_id,
            "result": rounded,
            "raw_result": raw_result,
            "unit": output.get("unit", "number"),
            "currency": output.get("currency") or "",
            "suffix_zh": output.get("suffix_zh") or "",
            "suffix_en": output.get("suffix_en") or "",
            "precision": precision,
            "steps": build_steps(expression, prepared, language),
            "formula_version": indicator.get("version", "1.0"),
        }
