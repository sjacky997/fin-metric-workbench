#!/usr/bin/env python3
"""Run the API and bundled frontend with the configured port."""

from __future__ import annotations

import uvicorn

from app.config import get_settings


def main() -> None:
    settings = get_settings()
    uvicorn.run(
        "app.main:app",
        host="127.0.0.1",
        port=settings.port,
        reload=settings.env == "development",
    )


if __name__ == "__main__":
    main()
