"""Search and filtering for the in-memory indicator catalogue."""

from __future__ import annotations

from typing import Any, Iterable

STANDARD_ALIASES = {
    "官方統計口徑": "official",
    "行業披露口徑": "sector",
    "市場數據口徑": "market",
}


def matches_text(item: dict[str, Any], query: str) -> bool:
    needle = str(query or "").strip().lower()
    if not needle:
        return True
    ui = item.get("ui") or {}
    tags = ui.get("tags") if isinstance(ui.get("tags"), list) else []
    haystack = " ".join(
        str(part or "")
        for part in [
            item.get("id"),
            item.get("slug"),
            item.get("abbr"),
            item.get("name_zh"),
            item.get("name_en"),
            item.get("title_zh"),
            item.get("title_en"),
            item.get("subtitle_zh"),
            item.get("subtitle_en"),
            item.get("definition_zh"),
            item.get("definition_en"),
            " ".join(str(tag) for tag in tags),
        ]
    ).lower()
    return needle in haystack


def derive_valuation_group(item: dict[str, Any]) -> str:
    explicit = item.get("valuation_group")
    if explicit:
        return str(explicit)
    identifier = str(item.get("id") or item.get("slug") or "").lower()
    if identifier == "pe" or identifier.endswith("-pe"):
        return "pe"
    if identifier == "pb" or identifier.endswith("-pb"):
        return "pb"
    if "ev-ebitda" in identifier or "enterprise" in identifier:
        return "ev"
    if "dividend" in identifier or "yield" in identifier:
        return "yield"
    return "other"


def standard_matches(item: dict[str, Any], standard: str) -> bool:
    notes = item.get("accounting_notes") or {}
    standards = notes.get("standards") if isinstance(notes.get("standards"), list) else []
    if standard in standards:
        return True
    return any(STANDARD_ALIASES.get(value) == standard for value in standards)


def filter_indicators(
    items: Iterable[dict[str, Any]],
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
    filtered: list[dict[str, Any]] = []
    for item in items:
        if category and category != "all" and item.get("category") != category:
            continue
        if sector and sector != "all":
            if sector not in (item.get("sector_tags") or []):
                continue
        if indicator_type and indicator_type != "all":
            if indicator_type not in (item.get("indicator_types") or []):
                continue
        if frequency and frequency != "all" and item.get("frequency") != frequency:
            continue
        if group and group != "all" and derive_valuation_group(item) != group:
            continue
        if standard and standard != "all" and not standard_matches(item, standard):
            continue
        if query and not matches_text(item, query):
            continue
        filtered.append(item)
    if limit is not None:
        filtered = filtered[: max(0, limit)]
    return filtered
