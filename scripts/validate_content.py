#!/usr/bin/env python3
"""Validate the shared indicator and case content.

Run from the repository root:

    python3 scripts/validate_content.py
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"
INDICATORS = CONTENT / "indicators"
CASES = CONTENT / "cases"

CATEGORIES = {"macro", "general", "sector", "valuation", "technical"}
UNITS = {"number", "currency", "percent", "times", "ratio"}
FREQUENCIES = {"daily", "weekly", "monthly", "quarterly", "yearly"}
FUNCTIONS = {"sqrt", "abs", "min", "max", "pow", "round", "floor", "ceil", "gt", "gte", "lt", "lte", "eq", "neq", "log10"}
IDENTIFIER = re.compile(r"[A-Za-z_][A-Za-z0-9_]*")
ALLOWED_FORMULA = re.compile(r"^[0-9A-Za-z_+\-*/().,\s]+$")
FORBIDDEN_PATTERNS = [
    re.compile(pattern, re.IGNORECASE)
    for pattern in [
        r"\baccess\b",
        r"\bcost\b",
        r"\btier\b",
        r"\bcredits?\b",
        r"積分",
        r"付費",
        r"免費",
        r"PolyCoin",
        r"◈",
        r"badge--free",
        r"badge--pro",
        r"card-credit",
        r"routes_access",
        r"access_service",
    ]
]


def fail(errors: list[str], message: str) -> None:
    errors.append(message)


def variables_in(expression: str) -> list[str]:
    tokens = IDENTIFIER.findall(expression)
    result: list[str] = []
    for index, token in enumerate(tokens):
        if token in FUNCTIONS:
            continue
        if token not in result:
            result.append(token)
    return result


def validate_indicator(path: Path, seen_ids: dict[str, Path], errors: list[str]) -> None:
    rel = path.relative_to(ROOT)
    try:
        item = yaml.safe_load(path.read_text(encoding="utf-8"))
    except Exception as exc:
        fail(errors, f"{rel}: YAML parse error: {exc}")
        return
    if not isinstance(item, dict):
        fail(errors, f"{rel}: root must be a mapping")
        return

    required = [
        "id", "slug", "name_zh", "name_en", "abbr", "title_zh", "title_en",
        "subtitle_zh", "subtitle_en", "category", "sector_tags", "indicator_types",
        "frequency", "definition_zh", "definition_en", "inputs", "formula", "output",
        "accounting_notes", "interpretation", "ui", "relations", "version", "status",
    ]
    for field in required:
        if field not in item:
            fail(errors, f"{rel}: missing field {field}")

    ident = item.get("id")
    if not ident:
        fail(errors, f"{rel}: missing id")
    elif ident in seen_ids:
        fail(errors, f"{rel}: duplicate id {ident} (also in {seen_ids[ident]})")
    else:
        seen_ids[ident] = path

    if item.get("category") not in CATEGORIES:
        fail(errors, f"{rel}: unsupported category {item.get('category')!r}")
    if item.get("frequency") not in FREQUENCIES:
        fail(errors, f"{rel}: unsupported frequency {item.get('frequency')!r}")

    if item.get("category") == "sector" and not item.get("sector_tags"):
        fail(errors, f"{rel}: sector indicators need sector_tags")
    if item.get("category") != "sector" and item.get("sector_tags"):
        fail(errors, f"{rel}: only sector indicators should carry sector_tags")

    inputs = item.get("inputs") or []
    input_keys: list[str] = []
    if not isinstance(inputs, list) or not inputs:
        fail(errors, f"{rel}: inputs must be a non-empty list")
    else:
        for index, input_item in enumerate(inputs):
            if not isinstance(input_item, dict):
                fail(errors, f"{rel}: input #{index} must be a mapping")
                continue
            key = input_item.get("key")
            if not key:
                fail(errors, f"{rel}: input #{index} missing key")
                continue
            if key in input_keys:
                fail(errors, f"{rel}: duplicate input key {key}")
            input_keys.append(key)
            for field in ("label_zh", "label_en", "unit", "required", "input_mode"):
                if field not in input_item:
                    fail(errors, f"{rel}: input {key} missing {field}")
            if input_item.get("unit") not in UNITS:
                fail(errors, f"{rel}: input {key} has unknown unit {input_item.get('unit')!r}")

    formula = item.get("formula") or {}
    expression = formula.get("expression")
    if not expression:
        fail(errors, f"{rel}: missing formula.expression")
    else:
        if not ALLOWED_FORMULA.match(expression):
            fail(errors, f"{rel}: formula uses characters outside the whitelist")
        for name in variables_in(expression):
            if name not in input_keys:
                fail(errors, f"{rel}: formula variable {name} has no input declaration")
        for key in ("latex", "logic_desc_zh", "logic_desc_en", "edge_cases_zh", "edge_cases_en"):
            if not formula.get(key):
                fail(errors, f"{rel}: missing formula.{key}")

    output = item.get("output") or {}
    if output.get("unit") not in UNITS:
        fail(errors, f"{rel}: unknown output unit {output.get('unit')!r}")
    if not isinstance(output.get("precision"), int):
        fail(errors, f"{rel}: output.precision must be an integer")

    notes = item.get("accounting_notes") or {}
    if not notes.get("standards"):
        fail(errors, f"{rel}: missing accounting_notes.standards")
    for key in ("adjustment_zh", "adjustment_en"):
        if not notes.get(key):
            fail(errors, f"{rel}: missing accounting_notes.{key}")

    ui = item.get("ui") or {}
    if not ui.get("thumbnail_type"):
        fail(errors, f"{rel}: missing ui.thumbnail_type")
    if not isinstance(ui.get("tags"), list):
        fail(errors, f"{rel}: ui.tags must be a list")

    relations = item.get("relations") or {}
    if "related_indicators" not in relations:
        fail(errors, f"{rel}: missing relations.related_indicators")

    for field in ("name_en", "title_en"):
        english_title = str(item.get(field) or "")
        title_parts = [part.strip() for part in english_title.split("·")]
        if len(title_parts) > 1 and title_parts[0] and title_parts[0].casefold() == title_parts[-1].casefold():
            fail(errors, f"{rel}: {field} repeats its first and last phrase")

    if item.get("category") == "technical":
        group = item.get("technical_group")
        if group not in {"trend", "momentum", "volatility", "volume", "composite"}:
            fail(errors, f"{rel}: technical indicator needs a valid technical_group")

    if item.get("category") == "macro":
        group = item.get("macro_group")
        if group not in {"growth", "prices", "money", "fiscal", "labor", "trade", "property", "markets"}:
            fail(errors, f"{rel}: macro indicator needs a valid macro_group")

    for key_term in item.get("key_terms") or []:
        if not isinstance(key_term, dict):
            fail(errors, f"{rel}: each key_terms entry must be a mapping")
            continue
        for field in ("term", "label_zh", "label_en", "definition_zh", "definition_en"):
            if not key_term.get(field):
                fail(errors, f"{rel}: key term missing {field}")

    for section in item.get("signal_guide") or []:
        if not isinstance(section, dict):
            fail(errors, f"{rel}: each signal section must be a mapping")
            continue
        for field in ("title_zh", "title_en", "points"):
            if not section.get(field):
                fail(errors, f"{rel}: signal section missing {field}")
        for point in section.get("points") or []:
            if not isinstance(point, dict):
                fail(errors, f"{rel}: each signal point must be a mapping")
                continue
            for field in ("point_zh", "point_en"):
                if not point.get(field):
                    fail(errors, f"{rel}: signal point missing {field}")

    for threshold in item.get("industry_thresholds") or []:
        if not isinstance(threshold, dict):
            fail(errors, f"{rel}: each industry threshold must be a mapping")
            continue
        for field in ("industry_zh", "industry_en", "range_zh", "range_en", "note_zh", "note_en"):
            if not threshold.get(field):
                fail(errors, f"{rel}: industry threshold missing {field}")

    for rule in item.get("validation") or []:
        if not isinstance(rule, dict):
            fail(errors, f"{rel}: each validation entry must be a mapping")
            continue
        if rule.get("type") != "greater_than":
            fail(errors, f"{rel}: unsupported validation type {rule.get('type')!r}")
        for field in ("left", "right", "message_zh", "message_en"):
            if rule.get(field) in (None, ""):
                fail(errors, f"{rel}: validation rule missing {field}")

    interpretation = item.get("interpretation") or {}
    for key in (
        "standard_zh",
        "standard_en",
        "short_term_zh",
        "short_term_en",
        "long_term_zh",
        "long_term_en",
    ):
        if not interpretation.get(key):
            fail(errors, f"{rel}: missing interpretation.{key}")

    text = path.read_text(encoding="utf-8")
    for pattern in FORBIDDEN_PATTERNS:
        if pattern.search(text):
            fail(errors, f"{rel}: contains a forbidden term: {pattern.pattern}")


def locale_keys(value, prefix: str = "") -> set[str]:
    if not isinstance(value, dict):
        return {prefix}
    keys: set[str] = set()
    for key, child in value.items():
        path = f"{prefix}.{key}" if prefix else str(key)
        keys |= locale_keys(child, path)
    return keys


def validate_locales(errors: list[str]) -> None:
    locale_dir = ROOT / "frontend" / "public" / "locales"
    documents: dict[str, dict] = {}
    for language in ("zh", "en"):
        path = locale_dir / f"{language}.json"
        try:
            documents[language] = json.loads(path.read_text(encoding="utf-8"))
        except FileNotFoundError:
            fail(errors, f"missing locale file: {path.relative_to(ROOT)}")
        except json.JSONDecodeError as exc:
            fail(errors, f"{path.relative_to(ROOT)}: invalid JSON: {exc}")
        if language in documents:
            for pattern in FORBIDDEN_PATTERNS:
                if pattern.search(path.read_text(encoding="utf-8")):
                    fail(errors, f"{path.relative_to(ROOT)}: contains a forbidden term: {pattern.pattern}")
    if "zh" in documents and "en" in documents:
        zh_keys = locale_keys(documents["zh"])
        en_keys = locale_keys(documents["en"])
        if zh_keys != en_keys:
            fail(
                errors,
                "locale key mismatch: " + ", ".join(sorted(zh_keys ^ en_keys)),
            )


def validate_cases(errors: list[str]) -> int:
    count = 0
    for path in sorted(CASES.glob("*.md")):
        count += 1
        raw = path.read_text(encoding="utf-8")
        parts = raw.split("---", 2)
        if len(parts) != 3:
            fail(errors, f"{path.relative_to(ROOT)}: missing YAML front matter")
            continue
        try:
            meta = yaml.safe_load(parts[1]) or {}
        except yaml.YAMLError as exc:
            fail(errors, f"{path.relative_to(ROOT)}: YAML parse error: {exc}")
            continue
        for field in ("id", "type", "title_zh", "title_en", "summary_zh", "summary_en"):
            if not meta.get(field):
                fail(errors, f"{path.relative_to(ROOT)}: missing front matter field {field}")
        if "## 中文" not in parts[2] or "## English" not in parts[2]:
            fail(errors, f"{path.relative_to(ROOT)}: body needs Chinese and English sections")
        for pattern in FORBIDDEN_PATTERNS:
            if pattern.search(raw):
                fail(errors, f"{path.relative_to(ROOT)}: contains a forbidden term: {pattern.pattern}")
    return count


def validate_data_sources(errors: list[str]) -> int:
    path = CONTENT / "data-sources.yaml"
    try:
        payload = yaml.safe_load(path.read_text(encoding="utf-8")) or {}
    except FileNotFoundError:
        fail(errors, "missing content/data-sources.yaml")
        return 0
    except yaml.YAMLError as exc:
        fail(errors, f"content/data-sources.yaml: YAML parse error: {exc}")
        return 0
    sources = payload.get("sources")
    if not isinstance(sources, list) or not sources:
        fail(errors, "content/data-sources.yaml: sources must be a non-empty list")
        return 0
    seen: set[str] = set()
    categories = {"macro", "general", "sector", "valuation", "technical"}
    for index, source in enumerate(sources):
        if not isinstance(source, dict):
            fail(errors, f"data source #{index} must be a mapping")
            continue
        ident = source.get("id")
        if not ident:
            fail(errors, f"data source #{index} missing id")
        elif ident in seen:
            fail(errors, f"duplicate data source id {ident}")
        else:
            seen.add(ident)
        for field in (
            "region_zh", "region_en", "name_zh", "name_en", "url",
            "note_zh", "note_en", "categories",
        ):
            if not source.get(field):
                fail(errors, f"data source {ident or index} missing {field}")
        url = str(source.get("url") or "")
        if url and not url.startswith(("http://", "https://")):
            fail(errors, f"data source {ident or index} has a non-http URL")
        source_categories = set(source.get("categories") or [])
        if not source_categories:
            fail(errors, f"data source {ident or index} has no categories")
        if source_categories - categories:
            fail(errors, f"data source {ident or index} has unknown category {source_categories - categories}")
    return len(sources)


def main() -> int:
    errors: list[str] = []
    seen_ids: dict[str, Path] = {}
    indicator_paths = sorted(INDICATORS.rglob("*.yaml"))
    if not indicator_paths:
        fail(errors, "no indicator YAML files found")
    for path in indicator_paths:
        validate_indicator(path, seen_ids, errors)
    case_count = validate_cases(errors)
    source_count = validate_data_sources(errors)
    validate_locales(errors)
    if case_count != 3:
        fail(errors, f"expected 3 case files, found {case_count}")

    if errors:
        print("Content validation failed:", file=sys.stderr)
        for error in errors:
            print(f"  - {error}", file=sys.stderr)
        print(f"\n{len(errors)} error(s)", file=sys.stderr)
        return 1
    print(f"Content validation passed: {len(indicator_paths)} indicators, {case_count} cases, {source_count} sources")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
