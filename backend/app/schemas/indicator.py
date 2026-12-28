"""Indicator catalogue models.

Extra fields are allowed so that the YAML content can carry presentation
metadata without forcing a schema migration for every new label.
"""

from __future__ import annotations

from typing import Any

from pydantic import BaseModel, ConfigDict, Field


class IndicatorInput(BaseModel):
    model_config = ConfigDict(extra="allow")

    key: str
    label_zh: str = ""
    label_en: str = ""
    unit: str = "number"
    placeholder_zh: str = ""
    placeholder_en: str = ""
    required: bool = True
    step: str = "any"
    input_mode: str = "decimal"


class FormulaSpec(BaseModel):
    model_config = ConfigDict(extra="allow")

    expression: str
    latex: str = ""
    logic_desc_zh: str = ""
    logic_desc_en: str = ""
    edge_cases_zh: str = ""
    edge_cases_en: str = ""


class OutputSpec(BaseModel):
    model_config = ConfigDict(extra="allow")

    unit: str = "number"
    precision: int = 2
    currency: str = ""
    suffix_zh: str = ""
    suffix_en: str = ""


class AccountingNotes(BaseModel):
    model_config = ConfigDict(extra="allow")

    standards: list[str] = Field(default_factory=list)
    adjustment_zh: str = ""
    adjustment_en: str = ""


class UISpec(BaseModel):
    model_config = ConfigDict(extra="allow")

    thumbnail_type: str = "formula"
    thumbnail_asset: str | None = None
    tags: list[str] = Field(default_factory=list)


class Relations(BaseModel):
    model_config = ConfigDict(extra="allow")

    macro_factors: list[str] = Field(default_factory=list)
    related_indicators: list[str] = Field(default_factory=list)


class SignalPoint(BaseModel):
    model_config = ConfigDict(extra="allow")

    point_zh: str = ""
    point_en: str = ""


class SignalSection(BaseModel):
    model_config = ConfigDict(extra="allow")

    title_zh: str = ""
    title_en: str = ""
    visual: str = "trend"
    points: list[SignalPoint] = Field(default_factory=list)


class IndustryThreshold(BaseModel):
    model_config = ConfigDict(extra="allow")

    industry_zh: str = ""
    industry_en: str = ""
    range_zh: str = ""
    range_en: str = ""
    note_zh: str = ""
    note_en: str = ""


class ValidationRule(BaseModel):
    model_config = ConfigDict(extra="allow")

    type: str = ""
    left: str = ""
    right: str | int | float = ""
    message_zh: str = ""
    message_en: str = ""


class KeyTerm(BaseModel):
    model_config = ConfigDict(extra="allow")

    term: str = ""
    label_zh: str = ""
    label_en: str = ""
    definition_zh: str = ""
    definition_en: str = ""


class InterpretationSpec(BaseModel):
    model_config = ConfigDict(extra="allow")

    standard_zh: str = ""
    standard_en: str = ""
    short_term_zh: str = ""
    short_term_en: str = ""
    long_term_zh: str = ""
    long_term_en: str = ""
    data_zh: str = ""
    data_en: str = ""


class Indicator(BaseModel):
    model_config = ConfigDict(extra="allow")

    id: str
    slug: str
    name_zh: str
    name_en: str
    abbr: str = ""
    title_zh: str
    title_en: str
    subtitle_zh: str = ""
    subtitle_en: str = ""
    category: str
    sector_tags: list[str] = Field(default_factory=list)
    indicator_types: list[str] = Field(default_factory=list)
    frequency: str
    definition_zh: str = ""
    definition_en: str = ""
    inputs: list[IndicatorInput] = Field(default_factory=list)
    formula: FormulaSpec
    output: OutputSpec
    accounting_notes: AccountingNotes
    key_terms: list[KeyTerm] = Field(default_factory=list)
    validation: list[ValidationRule] = Field(default_factory=list)
    industry_thresholds: list[IndustryThreshold] = Field(default_factory=list)
    signal_guide: list[SignalSection] = Field(default_factory=list)
    interpretation: InterpretationSpec = Field(default_factory=InterpretationSpec)
    ui: UISpec
    relations: Relations
    version: str = "1.0"
    status: str = "active"


class IndicatorListResponse(BaseModel):
    items: list[Indicator]
    total: int


class IndicatorDetailResponse(BaseModel):
    item: Indicator
