"""Application configuration, read from FIN_METRIC_ environment variables."""

from __future__ import annotations

import os
from dataclasses import dataclass
from functools import lru_cache
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


def _load_dotenv(path: Path) -> None:
    """Load a small KEY=VALUE .env file without adding a dependency."""
    if not path.is_file():
        return
    for raw_line in path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        key = key.strip()
        value = value.strip()
        if len(value) >= 2 and value[0] == value[-1] and value[0] in ("'", '"'):
            value = value[1:-1]
        if key:
            os.environ.setdefault(key, value)


@dataclass(frozen=True)
class Settings:
    env: str
    api_prefix: str
    content_dir: Path
    feedback_file: Path
    cors_origins: tuple[str, ...]
    port: int


def _resolve_path(value: str, default: str) -> Path:
    path = Path(value or default)
    if not path.is_absolute():
        path = ROOT / path
    return path


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    _load_dotenv(ROOT / ".env")
    api_prefix = os.getenv("FIN_METRIC_API_PREFIX", "/api/v1").rstrip("/") or "/api/v1"
    if not api_prefix.startswith("/"):
        api_prefix = "/" + api_prefix
    origins = tuple(
        origin.strip()
        for origin in os.getenv(
            "FIN_METRIC_CORS_ORIGINS",
            "http://localhost:8000,http://127.0.0.1:8000",
        ).split(",")
        if origin.strip()
    )
    try:
        port = int(os.getenv("FIN_METRIC_PORT", "8000"))
    except ValueError:
        port = 8000
    return Settings(
        env=os.getenv("FIN_METRIC_ENV", "development"),
        api_prefix=api_prefix,
        content_dir=_resolve_path(os.getenv("FIN_METRIC_CONTENT_DIR", ""), "content"),
        feedback_file=_resolve_path(os.getenv("FIN_METRIC_FEEDBACK_FILE", ""), "data/feedback.jsonl"),
        cors_origins=origins,
        port=port,
    )


def reload_settings() -> Settings:
    """Clear the settings cache (useful for tests and local scripts)."""
    get_settings.cache_clear()
    return get_settings()
