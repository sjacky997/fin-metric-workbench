"""Shared API response models."""

from __future__ import annotations

from pydantic import BaseModel


class ErrorResponse(BaseModel):
    detail: str
    code: str
    message: str


class HealthResponse(BaseModel):
    status: str
    service: str
    version: str
