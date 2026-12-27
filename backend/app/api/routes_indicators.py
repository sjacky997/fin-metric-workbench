"""Indicator catalogue routes."""

from __future__ import annotations

from fastapi import APIRouter, Query

from app.schemas.indicator import IndicatorDetailResponse, IndicatorListResponse
from app.services.indicator_service import get_indicator_service

router = APIRouter(prefix="/indicators", tags=["indicators"])


@router.get("", response_model=IndicatorListResponse)
def list_indicators(
    category: str | None = Query(default=None),
    sector: str | None = Query(default=None),
    indicator_type: str | None = Query(default=None, alias="type"),
    frequency: str | None = Query(default=None),
    q: str | None = Query(default=None),
    group: str | None = Query(default=None),
    standard: str | None = Query(default=None),
    limit: int | None = Query(default=None, ge=1, le=500),
) -> IndicatorListResponse:
    service = get_indicator_service()
    items = service.list_indicators(
        category=category,
        sector=sector,
        indicator_type=indicator_type,
        frequency=frequency,
        query=q,
        group=group,
        standard=standard,
        limit=limit,
    )
    return IndicatorListResponse(items=items, total=len(items))  # type: ignore[arg-type]


@router.get("/{indicator_id}", response_model=IndicatorDetailResponse)
def get_indicator(indicator_id: str) -> IndicatorDetailResponse:
    item = get_indicator_service().get_indicator(indicator_id)
    return IndicatorDetailResponse(item=item)  # type: ignore[arg-type]
