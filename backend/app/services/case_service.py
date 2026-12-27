"""Read the Markdown case library with YAML front matter."""

from __future__ import annotations

from functools import lru_cache
from pathlib import Path
from typing import Any

import yaml

from app.config import get_settings
from app.core.exceptions import CaseNotFound


def _split_body(body: str) -> tuple[str, str]:
    marker = "## English"
    if marker not in body:
        return body.strip(), ""
    chinese, english = body.split(marker, 1)
    chinese = chinese.replace("## 中文", "", 1).strip()
    return chinese, english.strip()


class CaseService:
    def __init__(self, content_dir: Path | str):
        self.content_dir = Path(content_dir)
        self._items: list[dict[str, Any]] = []
        self._by_id: dict[str, dict[str, Any]] = {}
        self.reload()

    def reload(self) -> None:
        items: list[dict[str, Any]] = []
        directory = self.content_dir / "cases"
        for path in sorted(directory.glob("*.md")):
            raw = path.read_text(encoding="utf-8")
            parts = raw.split("---", 2)
            if len(parts) != 3:
                raise ValueError(f"Case file needs YAML front matter: {path}")
            meta = yaml.safe_load(parts[1]) or {}
            body_zh, body_en = _split_body(parts[2].strip())
            meta["body_zh"] = body_zh
            meta["body_en"] = body_en
            items.append(meta)
        self._items = items
        self._by_id = {str(item.get("id")): item for item in items if item.get("id")}

    def list_cases(self, case_type: str | None = None) -> list[dict[str, Any]]:
        if not case_type or case_type == "all":
            return list(self._items)
        return [item for item in self._items if item.get("type") == case_type]

    def get_case(self, case_id: str) -> dict[str, Any]:
        item = self._by_id.get(case_id)
        if item is None:
            raise CaseNotFound(case_id)
        return item


@lru_cache(maxsize=1)
def get_case_service() -> CaseService:
    return CaseService(get_settings().content_dir)
