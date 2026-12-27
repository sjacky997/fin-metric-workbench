"""Small validation helpers shared by the API services."""

from __future__ import annotations

import math
from typing import Any

from app.core.exceptions import InputValidationError


def parse_number(value: Any, label: str) -> float:
    if value is None or value == "" or isinstance(value, bool):
        raise InputValidationError(f"請填寫必填欄位：{label}")
    try:
        number = float(value)
    except (TypeError, ValueError):
        raise InputValidationError(f"輸入不是有效數值：{label}") from None
    if not math.isfinite(number):
        raise InputValidationError(f"輸入不是有效數值：{label}")
    return number


def require_text(value: Any, label: str, min_length: int = 1, max_length: int | None = None) -> str:
    text = "" if value is None else str(value).strip()
    if len(text) < min_length:
        if min_length == 1:
            raise InputValidationError(f"請填寫：{label}")
        raise InputValidationError(f"{label}至少需要 {min_length} 個字元")
    if max_length is not None and len(text) > max_length:
        raise InputValidationError(f"{label}不可超過 {max_length} 個字元")
    return text
