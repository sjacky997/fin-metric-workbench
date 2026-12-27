"""Application-level errors with a stable JSON shape."""

from __future__ import annotations


class AppError(Exception):
    """An expected error that should be returned to the client as JSON."""

    def __init__(self, message: str, status_code: int = 400, code: str = "bad_request"):
        super().__init__(message)
        self.message = message
        self.status_code = status_code
        self.code = code


class IndicatorNotFound(AppError):
    def __init__(self, indicator_id: str):
        super().__init__(
            message=f"找不到指標：{indicator_id}",
            status_code=404,
            code="indicator_not_found",
        )


class CalculationError(AppError):
    def __init__(self, message: str):
        super().__init__(message=message, status_code=422, code="calculation_error")


class InputValidationError(AppError):
    def __init__(self, message: str):
        super().__init__(message=message, status_code=422, code="invalid_input")


class CaseNotFound(AppError):
    def __init__(self, case_id: str):
        super().__init__(message=f"找不到案例：{case_id}", status_code=404, code="case_not_found")
