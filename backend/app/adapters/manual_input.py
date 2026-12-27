"""Normalise manually entered calculation inputs."""

from __future__ import annotations

from typing import Any

from app.core.exceptions import InputValidationError
from app.core.validators import parse_number


def prepare_inputs(
    indicator: dict[str, Any],
    inputs: dict[str, Any] | None,
    language: str = "zh",
) -> dict[str, float]:
    values = inputs or {}
    prepared: dict[str, float] = {}
    for field in indicator.get("inputs") or []:
        key = field.get("key")
        if not key:
            continue
        raw = values.get(key)
        if raw is None or raw == "":
            if field.get("required"):
                label = field.get("label_en") if language == "en" else field.get("label_zh")
                raise InputValidationError(f"請填寫必填欄位：{label or key}")
            continue
        label = field.get("label_en") if language == "en" else field.get("label_zh")
        prepared[key] = parse_number(raw, label or key)
    return prepared
