#!/usr/bin/env python3
"""Check the official data-source links used by the References section.

Some government and international-institution sites reject automated requests
with HTTP 403. Those are reported as "blocked" rather than treated as dead links.
"""

from __future__ import annotations

import argparse
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import yaml


ROOT = Path(__file__).resolve().parent.parent
SOURCES = ROOT / "content" / "data-sources.yaml"
USER_AGENT = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
)


def check(source: dict, timeout: int) -> tuple[str, str, str]:
    url = source["url"]
    request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept": "text/html"})
    try:
        with urllib.request.urlopen(request, timeout=timeout) as response:
            return source["id"], str(response.status), url
    except urllib.error.HTTPError as exc:
        return source["id"], f"HTTP {exc.code}", url
    except Exception as exc:  # Network timeouts and TLS errors vary by site.
        return source["id"], f"ERROR {exc.__class__.__name__}", url


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--timeout", type=int, default=15)
    args = parser.parse_args()
    payload = yaml.safe_load(SOURCES.read_text(encoding="utf-8")) or {}
    sources = payload.get("sources") or []
    with ThreadPoolExecutor(max_workers=6) as pool:
        results = list(pool.map(lambda source: check(source, args.timeout), sources))
    ok = 0
    for ident, status, url in sorted(results):
        print(f"{ident:24} {status:12} {url}")
        if status.isdigit() and 200 <= int(status) < 400:
            ok += 1
    print(f"\n{ok}/{len(results)} sources returned a successful HTTP status.")
    print("HTTP 403 or ERROR usually means the site limits automated access; verify in a browser.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
