"""Feedback submission route."""

from __future__ import annotations

from fastapi import APIRouter

from app.schemas.feedback import FeedbackCreate
from app.services.feedback_service import get_feedback_service

router = APIRouter(tags=["feedback"])


@router.post("/feedback")
def submit_feedback(payload: FeedbackCreate) -> dict:
    return get_feedback_service().store(payload.model_dump())
