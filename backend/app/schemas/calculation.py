"""Calculation request and response models."""

from __future__ import annotations

from typing import Any, Literal

from pydantic import BaseModel, ConfigDict, Field


class CalculationRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")

    indicator_id: str = Field(min_length=1)
    inputs: dict[str, Any] = Field(default_factory=dict)
    language: Literal["zh", "en"] = "zh"


class CalculationStep(BaseModel):
    label: str
    text: str


class CalculationResponse(BaseModel):
    model_config = ConfigDict(extra="allow")

    indicator_id: str
    result: float
    raw_result: float
    unit: str
    currency: str = ""
    suffix_zh: str = ""
    suffix_en: str = ""
    precision: int = 2
    steps: list[CalculationStep] = Field(default_factory=list)
    formula_version: str = "1.0"
