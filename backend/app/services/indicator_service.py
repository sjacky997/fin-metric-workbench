"""Load the YAML indicator catalogue into memory."""

from __future__ import annotations

from functools import lru_cache
from pathlib import Path
from typing import Any

import yaml

from app.config import get_settings
from app.core.exceptions import IndicatorNotFound
from app.services.search_service import filter_indicators

CATEGORY_ORDER = {"macro": 0, "general": 1, "sector": 2, "valuation": 3, "technical": 4}


class IndicatorService:
    def __init__(self, content_dir: Path | str):
        self.content_dir = Path(content_dir)
        self._items: list[dict[str, Any]] = []
        self._by_id: dict[str, dict[str, Any]] = {}
        self.reload()

    def reload(self) -> None:
        items: list[dict[str, Any]] = []
        directory = self.content_dir / "indicators"
        for path in sorted(directory.rglob("*.yaml")):
            with path.open("r", encoding="utf-8") as handle:
                item = yaml.safe_load(handle)
            if not isinstance(item, dict) or not item.get("id"):
                raise ValueError(f"Invalid indicator file: {path}")
            items.append(item)
        items.sort(
            key=lambda item: (
                CATEGORY_ORDER.get(str(item.get("category")), 99),
                str(item.get("id")),
            )
        )
        by_id: dict[str, dict[str, Any]] = {}
        for item in items:
            identifier = str(item["id"])
            if identifier in by_id:
                raise ValueError(f"Duplicate indicator id: {identifier}")
            by_id[identifier] = item
        self._items = items
        self._by_id = by_id

    @property
    def items(self) -> list[dict[str, Any]]:
        return list(self._items)

    def list_indicators(
        self,
        *,
        category: str | None = None,
        sector: str | None = None,
        indicator_type: str | None = None,
        frequency: str | None = None,
        query: str | None = None,
        group: str | None = None,
        standard: str | None = None,
        limit: int | None = None,
    ) -> list[dict[str, Any]]:
        return filter_indicators(
            self._items,
            category=category,
            sector=sector,
            indicator_type=indicator_type,
            frequency=frequency,
            query=query,
            group=group,
            standard=standard,
            limit=limit,
        )

    def get_indicator(self, indicator_id: str) -> dict[str, Any]:
        item = self._by_id.get(indicator_id)
        if item is None:
            raise IndicatorNotFound(indicator_id)
        return item


@lru_cache(maxsize=1)
def get_indicator_service() -> IndicatorService:
    return IndicatorService(get_settings().content_dir)
