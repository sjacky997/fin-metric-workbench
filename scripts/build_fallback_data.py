#!/usr/bin/env python3
"""Build the frontend fallback data from the shared content folder.

The frontend is intentionally static. When the API is unavailable, pages use
this generated file instead of waiting for a server request. The YAML and
Markdown files in ``content/`` remain the single source of truth.
"""

from __future__ import annotations

import json
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"
TARGET = ROOT / "frontend" / "js" / "data" / "fallback.js"

CATEGORY_ORDER = {"macro": 0, "general": 1, "sector": 2, "valuation": 3}


def load_indicators() -> list[dict]:
    indicators: list[dict] = []
    for path in sorted((CONTENT / "indicators").rglob("*.yaml")):
        with path.open("r", encoding="utf-8") as handle:
            item = yaml.safe_load(handle)
        if not isinstance(item, dict) or not item.get("id"):
            raise ValueError(f"Invalid indicator file: {path}")
        item["_source_path"] = str(path.relative_to(ROOT))
        indicators.append(item)
    indicators.sort(
        key=lambda item: (
            CATEGORY_ORDER.get(item.get("category"), 99),
            item.get("id", ""),
        )
    )
    return indicators


def split_case_body(body: str) -> tuple[str, str]:
    marker = "## English"
    if marker not in body:
        return body.strip(), ""
    zh, en = body.split(marker, 1)
    zh = zh.replace("## 中文", "", 1).strip()
    return zh, en.strip()


def load_cases() -> list[dict]:
    cases: list[dict] = []
    for path in sorted((CONTENT / "cases").glob("*.md")):
        raw = path.read_text(encoding="utf-8")
        parts = raw.split("---", 2)
        if len(parts) != 3:
            raise ValueError(f"Case file needs YAML front matter: {path}")
        meta = yaml.safe_load(parts[1]) or {}
        body_zh, body_en = split_case_body(parts[2].strip())
        meta["body_zh"] = body_zh
        meta["body_en"] = body_en
        meta["_source_path"] = str(path.relative_to(ROOT))
        cases.append(meta)
    return cases


def load_data_sources() -> list[dict]:
    path = CONTENT / "data-sources.yaml"
    with path.open("r", encoding="utf-8") as handle:
        payload = yaml.safe_load(handle) or {}
    sources = payload.get("sources") or []
    if not isinstance(sources, list):
        raise ValueError("content/data-sources.yaml must contain a sources list")
    return sources


def main() -> None:
    indicators = load_indicators()
    cases = load_cases()
    data_sources = load_data_sources()
    for item in indicators:
        item.pop("_source_path", None)
    for item in cases:
        item.pop("_source_path", None)

    payload = {
        "meta": {
            "indicator_count": len(indicators),
            "case_count": len(cases),
        },
        "indicators": indicators,
        "cases": cases,
        "data_sources": data_sources,
    }
    TARGET.parent.mkdir(parents=True, exist_ok=True)
    text = json.dumps(payload, ensure_ascii=False, indent=2)
    text = text.replace("</", "<\\/")
    TARGET.write_text(
        "(function (global) {\n"
        "  'use strict';\n"
        "  global.FM_FALLBACK_DATA = " + text + ";\n"
        "})(window);\n",
        encoding="utf-8",
    )
    print(f"Wrote {TARGET.relative_to(ROOT)}: {len(indicators)} indicators, {len(cases)} cases, {len(data_sources)} sources")


if __name__ == "__main__":
    main()
