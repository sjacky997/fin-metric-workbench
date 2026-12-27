"""Case library routes."""

from __future__ import annotations

from fastapi import APIRouter, Query

from app.services.case_service import get_case_service

router = APIRouter(prefix="/cases", tags=["cases"])


@router.get("")
def list_cases(case_type: str | None = Query(default=None, alias="type")) -> dict:
    items = get_case_service().list_cases(case_type)
    return {"items": items, "total": len(items)}
