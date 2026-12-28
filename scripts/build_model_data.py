#!/usr/bin/env python3
"""Build frontend/js/data/models.js from content/models/*.yaml."""
from __future__ import annotations

import json
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
MODELS = ROOT / "content" / "models"
OUT = ROOT / "frontend" / "js" / "data" / "models.js"


def main() -> int:
    items = []
    for path in sorted(MODELS.glob("*.yaml")):
        item = yaml.safe_load(path.read_text(encoding="utf-8"))
        if isinstance(item, dict):
            items.append(item)
    items.sort(key=lambda item: (item.get("order", 999), item.get("name_zh", "")))
    payload = json.dumps(items, ensure_ascii=False, indent=2)
    text = """(function (global) {
  'use strict';

  var FM = global.FM = global.FM || {};
  var models = %s;

  FM.data = FM.data || {};
  FM.data.models = models;
  global.FM_MODELS = models;
})(window);
""" % payload
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(text, encoding="utf-8")
    print(f"Wrote {OUT.relative_to(ROOT)}: {len(items)} models")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
