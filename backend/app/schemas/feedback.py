"""Feedback submission model."""

from __future__ import annotations

from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, field_validator


class FeedbackCreate(BaseModel):
    model_config = ConfigDict(extra="ignore", str_strip_whitespace=True)

    type: str = Field(min_length=1, max_length=40)
    indicator: str = Field(default="", max_length=100)
    content: str = Field(min_length=5, max_length=1000)
    contact: str = Field(default="", max_length=200)
    language: Literal["zh", "en"] = "zh"
    created_at: str | None = None

    @field_validator("type")
    @classmethod
    def validate_type(cls, value: str) -> str:
        if not value:
            raise ValueError("type is required")
        return value

    @field_validator("content")
    @classmethod
    def validate_content(cls, value: str) -> str:
        if len(value.strip()) < 5:
            raise ValueError("content must contain at least 5 characters")
        return value
