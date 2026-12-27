"""Metric calculation route."""

from __future__ import annotations

from fastapi import APIRouter

from app.schemas.calculation import CalculationRequest, CalculationResponse
from app.services.calculation_service import CalculationService
from app.services.indicator_service import get_indicator_service

router = APIRouter(tags=["calculation"])


@router.post("/calculate", response_model=CalculationResponse)
def calculate(payload: CalculationRequest) -> CalculationResponse:
    service = CalculationService(get_indicator_service())
    result = service.calculate(
        payload.indicator_id,
        payload.inputs,
        payload.language,
    )
    return CalculationResponse(**result)
