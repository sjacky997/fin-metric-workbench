"""Whitelisted arithmetic parser for metric formulas.

Formulas are content, not Python code. Only numbers, identifiers, parentheses,
comma, the four basic operators, and a small function whitelist are accepted.
"""

from __future__ import annotations

import math
import re
from typing import Any, Callable

ALLOWED_CHARACTERS = re.compile(r"^[0-9A-Za-z_+\-*/().,\s]+$")
TOKEN = re.compile(r"\s*(\d+(?:\.\d+)?|\.\d+|[A-Za-z_][A-Za-z0-9_]*|[()+\-*/,])\s*")


class FormulaError(ValueError):
    """Raised when a formula is malformed or cannot be evaluated."""


def _round(value: float, digits: float = 0.0) -> float:
    precision = int(digits)
    factor = 10 ** precision
    return math.floor(value * factor + 0.5) / factor if value >= 0 else math.ceil(value * factor - 0.5) / factor


FUNCTIONS: dict[str, tuple[int, int | None, Callable[..., float]]] = {
    "sqrt": (1, 1, math.sqrt),
    "abs": (1, 1, abs),
    "min": (1, None, min),
    "max": (1, None, max),
    "pow": (2, 2, math.pow),
    "round": (1, 2, _round),
    "floor": (1, 1, math.floor),
    "ceil": (1, 1, math.ceil),
    "log10": (1, 1, math.log10),
    "gt": (2, 2, lambda left, right: 1 if left > right else 0),
    "gte": (2, 2, lambda left, right: 1 if left >= right else 0),
    "lt": (2, 2, lambda left, right: 1 if left < right else 0),
    "lte": (2, 2, lambda left, right: 1 if left <= right else 0),
    "eq": (2, 2, lambda left, right: 1 if left == right else 0),
    "neq": (2, 2, lambda left, right: 1 if left != right else 0),
}


def tokenize(expression: str) -> list[dict[str, Any]]:
    text = str(expression or "")
    tokens: list[dict[str, Any]] = []
    position = 0
    while position < len(text):
        match = TOKEN.match(text, position)
        if not match:
            raise FormulaError("公式包含未支援的字元或格式")
        raw = match.group(1)
        position = match.end()
        if raw[0].isdigit() or (raw[0] == "." and len(raw) > 1):
            try:
                value = float(raw)
            except ValueError as exc:
                raise FormulaError("數字格式不正確") from exc
            tokens.append({"type": "number", "value": value, "raw": raw})
        elif raw[0].isalpha() or raw[0] == "_":
            tokens.append({"type": "identifier", "value": raw, "raw": raw})
        else:
            tokens.append({"type": "operator", "value": raw, "raw": raw})
    return tokens


class Parser:
    def __init__(self, tokens: list[dict[str, Any]], values: dict[str, Any]):
        self.tokens = tokens
        self.values = values
        self.index = 0

    def peek(self) -> dict[str, Any] | None:
        return self.tokens[self.index] if self.index < len(self.tokens) else None

    def next(self) -> dict[str, Any] | None:
        token = self.peek()
        if token is not None:
            self.index += 1
        return token

    def match(self, value: str) -> bool:
        token = self.peek()
        if token is not None and token["value"] == value:
            self.index += 1
            return True
        return False

    def expect(self, value: str, message: str | None = None) -> None:
        if not self.match(value):
            raise FormulaError(message or f"缺少符號：{value}")

    def read_value(self, name: str) -> float:
        if name not in self.values:
            raise FormulaError(f"缺少變量：{name}")
        raw = self.values[name]
        if raw is None or raw == "" or isinstance(raw, bool):
            raise FormulaError(f"缺少變量：{name}")
        try:
            number = float(raw)
        except (TypeError, ValueError) as exc:
            raise FormulaError(f"變量不是有效數值：{name}") from exc
        if not math.isfinite(number):
            raise FormulaError(f"變量不是有效數值：{name}")
        return number

    def parse_expression(self) -> float:
        value = self.parse_term()
        while True:
            if self.match("+"):
                value += self.parse_term()
            elif self.match("-"):
                value -= self.parse_term()
            else:
                break
        return value

    def parse_term(self) -> float:
        value = self.parse_unary()
        while True:
            if self.match("*"):
                value *= self.parse_unary()
            elif self.match("/"):
                divisor = self.parse_unary()
                if divisor == 0:
                    raise FormulaError("除數不可為零")
                value /= divisor
            else:
                break
        return value

    def parse_unary(self) -> float:
        if self.match("+"):
            return self.parse_unary()
        if self.match("-"):
            return -self.parse_unary()
        return self.parse_primary()

    def parse_primary(self) -> float:
        token = self.next()
        if token is None:
            raise FormulaError("公式不完整")
        if token["type"] == "number":
            return float(token["value"])
        if token["type"] == "identifier":
            following = self.peek()
            if following is not None and following["value"] == "(":
                name = token["value"]
                if name not in FUNCTIONS:
                    raise FormulaError(f"不支援的函數：{name}")
                self.index += 1
                args: list[float] = []
                if not self.match(")"):
                    while True:
                        args.append(self.parse_expression())
                        if self.match(","):
                            continue
                        self.expect(")", f"函數 {name} 缺少右括號")
                        break
                minimum, maximum, function = FUNCTIONS[name]
                if len(args) < minimum or (maximum is not None and len(args) > maximum):
                    raise FormulaError(f"函數 {name} 的參數數量不正確")
                try:
                    result = float(function(*args))
                except (TypeError, ValueError, OverflowError) as exc:
                    raise FormulaError(f"函數 {name} 無法計算") from exc
                if not math.isfinite(result):
                    raise FormulaError("計算結果不是有效數值")
                return result
            return self.read_value(token["value"])
        if token["value"] == "(":
            result = self.parse_expression()
            self.expect(")", "缺少右括號")
            return result
        raise FormulaError("公式格式不正確")


def evaluate_expression(expression: str, values: dict[str, Any]) -> float:
    tokens = tokenize(expression)
    if not tokens:
        raise FormulaError("公式為空")
    parser = Parser(tokens, values)
    result = parser.parse_expression()
    if parser.index != len(tokens):
        raise FormulaError("公式包含多餘內容")
    if not math.isfinite(result):
        raise FormulaError("計算結果不是有效數值")
    return result


def _is_function_token(tokens: list[dict[str, Any]], index: int) -> bool:
    token = tokens[index]
    if token["type"] != "identifier" or token["value"] not in FUNCTIONS:
        return False
    return index + 1 < len(tokens) and tokens[index + 1]["value"] == "("


def extract_variables(expression: str) -> list[str]:
    tokens = tokenize(expression)
    output: list[str] = []
    for index, token in enumerate(tokens):
        if token["type"] != "identifier" or _is_function_token(tokens, index):
            continue
        if token["value"] not in output:
            output.append(token["value"])
    return output


def validate_expression(expression: str) -> dict[str, Any]:
    text = str(expression or "").strip()
    if not text:
        return {"valid": False, "message": "公式為空"}
    if not ALLOWED_CHARACTERS.match(text):
        return {"valid": False, "message": "公式包含未支援的字元"}
    try:
        names = extract_variables(text)
        sample = {name: index + 1 for index, name in enumerate(names)}
        evaluate_expression(text, sample)
    except FormulaError as exc:
        return {"valid": False, "message": str(exc)}
    return {"valid": True, "message": ""}


def prettify_expression(expression: str) -> str:
    text = str(expression or "")
    return (
        text.replace("*", " × ")
        .replace("/", " ÷ ")
        .replace("+", " + ")
        .replace("-", " − ")
        .replace("(", "( ")
        .replace(")", " )")
    ).strip()


def _format_value(value: Any) -> str:
    try:
        number = float(value)
    except (TypeError, ValueError):
        return str(value)
    if not math.isfinite(number):
        return str(value)
    return f"{number:,.2f}"


def substitute(expression: str, values: dict[str, Any]) -> str:
    tokens = tokenize(expression)
    parts: list[str] = []
    for index, token in enumerate(tokens):
        if token["type"] == "identifier":
            if _is_function_token(tokens, index):
                parts.append(token["raw"])
            elif token["value"] in values:
                parts.append(_format_value(values[token["value"]]))
            else:
                parts.append(token["raw"])
        else:
            parts.append(token["raw"])
    return prettify_expression(" ".join(parts))


def build_steps(expression: str, values: dict[str, Any], language: str = "zh") -> list[dict[str, str]]:
    if language == "en":
        first, second = "Formula", "Substitution"
    else:
        first, second = "公式", "代入"
    return [
        {"label": first, "text": prettify_expression(expression)},
        {"label": second, "text": substitute(expression, values)},
    ]
