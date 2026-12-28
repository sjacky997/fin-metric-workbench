#!/usr/bin/env python3
"""Validate the quantitative model library."""
from __future__ import annotations

import re
import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
MODELS = ROOT / "content" / "models"
INDICATORS = ROOT / "content" / "indicators"

REQUIRED = [
    "id", "slug", "order", "name_zh", "name_en", "provider_zh", "provider_en",
    "category_zh", "category_en", "output_zh", "output_en", "summary_zh", "summary_en",
    "methodology_zh", "methodology_en", "algorithm_zh", "algorithm_en", "dimensions", "rating_zh", "rating_en",
    "usage_zh", "usage_en", "limitations_zh", "limitations_en",
    "training_label_zh", "training_label_en", "related_indicators", "tags", "references",
]
FORBIDDEN = [re.compile(p, re.I) for p in [r"\baccess\b", r"\bcost\b", r"\btier\b", r"\bcredits?\b", r"積分", r"付費", r"免費", r"PolyCoin"]]


def main() -> int:
    errors: list[str] = []
    indicator_ids = set()
    for path in INDICATORS.rglob("*.yaml"):
        try:
            item = yaml.safe_load(path.read_text(encoding="utf-8"))
        except Exception:
            continue
        if isinstance(item, dict) and item.get("id"):
            indicator_ids.add(item["id"])
    seen: set[str] = set()
    paths = sorted(MODELS.glob("*.yaml"))
    if len(paths) != 23:
        errors.append(f"expected 23 models, found {len(paths)}")
    for path in paths:
        rel = path.relative_to(ROOT)
        try:
            item = yaml.safe_load(path.read_text(encoding="utf-8"))
        except Exception as exc:
            errors.append(f"{rel}: YAML parse error: {exc}")
            continue
        if not isinstance(item, dict):
            errors.append(f"{rel}: root must be a mapping")
            continue
        for field in REQUIRED:
            if not item.get(field):
                errors.append(f"{rel}: missing {field}")
        ident = item.get("id")
        if ident in seen:
            errors.append(f"{rel}: duplicate id {ident}")
        seen.add(ident)
        if item.get("slug") and path.stem != item.get("slug"):
            errors.append(f"{rel}: slug must match filename")
        dims = item.get("dimensions") or []
        if not isinstance(dims, list) or len(dims) < 3:
            errors.append(f"{rel}: needs at least 3 dimensions")
        for dim in dims:
            if not isinstance(dim, dict):
                errors.append(f"{rel}: dimension must be a mapping")
                continue
            for field in ("name_zh", "name_en", "detail_zh", "detail_en"):
                if not dim.get(field):
                    errors.append(f"{rel}: dimension missing {field}")
        refs = item.get("references") or []
        if not isinstance(refs, list) or not refs:
            errors.append(f"{rel}: needs references")
        for ref in refs:
            if not isinstance(ref, dict):
                errors.append(f"{rel}: reference must be a mapping")
                continue
            for field in ("label_zh", "label_en", "url"):
                if not ref.get(field):
                    errors.append(f"{rel}: reference missing {field}")
            url = str(ref.get("url") or "")
            if not (url.startswith(("http://", "https://")) or url.startswith("indicator.html?id=")):
                errors.append(f"{rel}: reference URL must be http(s) or an indicator link")
        for indicator in item.get("related_indicators") or []:
            if indicator not in indicator_ids:
                errors.append(f"{rel}: unknown related indicator {indicator}")
        raw = path.read_text(encoding="utf-8")
        for pattern in FORBIDDEN:
            if pattern.search(raw):
                errors.append(f"{rel}: contains a forbidden term: {pattern.pattern}")
    if errors:
        print("Model validation failed:", file=sys.stderr)
        for error in errors:
            print(f"  - {error}", file=sys.stderr)
        print(f"\n{len(errors)} error(s)", file=sys.stderr)
        return 1
    print(f"Model validation passed: {len(paths)} models")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
