"""Feedback schema and persistence tests."""

from __future__ import annotations

import json

import pytest
from pydantic import ValidationError

from app.schemas.feedback import FeedbackCreate
from app.services.feedback_service import FeedbackService


def test_feedback_schema_validation() -> None:
    payload = FeedbackCreate(
        type="general",
        content="這是一條有效的反饋內容。",
        language="zh",
    )
    assert payload.type == "general"
    assert payload.content.startswith("這是一條")

    with pytest.raises(ValidationError):
        FeedbackCreate(type="general", content="短")
    with pytest.raises(ValidationError):
        FeedbackCreate(type="", content="這是一條有效的反饋內容。")


def test_feedback_is_appended_to_jsonl(tmp_path) -> None:
    path = tmp_path / "feedback.jsonl"
    service = FeedbackService(path)
    assert service.store({
        "type": "data",
        "indicator": "macro-cpi",
        "content": "請核對 CPI 的基期說明。",
        "contact": "",
        "language": "zh",
    }) == {"ok": True}
    lines = path.read_text(encoding="utf-8").strip().splitlines()
    assert len(lines) == 1
    record = json.loads(lines[0])
    assert record["indicator"] == "macro-cpi"
    assert record["received_at"]
