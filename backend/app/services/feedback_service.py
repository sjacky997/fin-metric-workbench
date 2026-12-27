"""Append feedback records to a local JSON Lines file."""

from __future__ import annotations

import json
import threading
from datetime import datetime, timezone
from functools import lru_cache
from pathlib import Path
from typing import Any

from app.config import get_settings


class FeedbackService:
    def __init__(self, path: Path | str):
        self.path = Path(path)
        self._lock = threading.Lock()

    def store(self, payload: dict[str, Any]) -> dict[str, Any]:
        record = {
            "type": payload.get("type", ""),
            "indicator": payload.get("indicator", "") or "",
            "content": payload.get("content", ""),
            "contact": payload.get("contact", "") or "",
            "language": payload.get("language", "zh") or "zh",
            "created_at": payload.get("created_at") or datetime.now(timezone.utc).isoformat(),
            "received_at": datetime.now(timezone.utc).isoformat(),
        }
        self.path.parent.mkdir(parents=True, exist_ok=True)
        with self._lock:
            with self.path.open("a", encoding="utf-8") as handle:
                handle.write(json.dumps(record, ensure_ascii=False) + "\n")
        return {"ok": True}


@lru_cache(maxsize=1)
def get_feedback_service() -> FeedbackService:
    return FeedbackService(get_settings().feedback_file)
