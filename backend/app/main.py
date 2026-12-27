"""FastAPI application entry point."""

from __future__ import annotations

from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles

from app.api import routes_calculation, routes_cases, routes_feedback, routes_indicators
from app.config import ROOT, get_settings
from app.core.exceptions import AppError
from app.schemas.common import HealthResponse
from app.services.case_service import get_case_service
from app.services.indicator_service import get_indicator_service

SERVICE_VERSION = "0.1.0"


@asynccontextmanager
async def lifespan(_: FastAPI):
    # Load the content at startup so a broken YAML file fails fast.
    get_indicator_service()
    get_case_service()
    yield


def create_app() -> FastAPI:
    settings = get_settings()
    application = FastAPI(
        title="Financial Indicator Workbench API",
        description="基本面指標字典、計算器、案例與意見反饋 API。",
        version=SERVICE_VERSION,
        lifespan=lifespan,
    )

    application.add_middleware(
        CORSMiddleware,
        allow_origins=list(settings.cors_origins),
        allow_credentials=False,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @application.exception_handler(AppError)
    async def handle_app_error(_: Request, exc: AppError) -> JSONResponse:
        return JSONResponse(
            status_code=exc.status_code,
            content={"detail": exc.message, "code": exc.code, "message": exc.message},
        )

    @application.exception_handler(RequestValidationError)
    async def handle_validation_error(_: Request, exc: RequestValidationError) -> JSONResponse:
        messages = []
        for error in exc.errors():
            location = ".".join(str(part) for part in error.get("loc", []) if part != "body")
            message = error.get("msg", "invalid value")
            messages.append(f"{location}: {message}" if location else message)
        message = "；".join(messages) if messages else "請求格式不正確"
        return JSONResponse(
            status_code=422,
            content={"detail": message, "code": "request_validation_error", "message": message},
        )

    application.include_router(routes_indicators.router, prefix=settings.api_prefix)
    application.include_router(routes_calculation.router, prefix=settings.api_prefix)
    application.include_router(routes_cases.router, prefix=settings.api_prefix)
    application.include_router(routes_feedback.router, prefix=settings.api_prefix)

    frontend_dir = ROOT / "frontend"

    @application.get("/", include_in_schema=False)
    def root():
        if frontend_dir.is_dir():
            return FileResponse(frontend_dir / "index.html")
        return HealthResponse(
            status="ok",
            service="fin-metric-api",
            version=SERVICE_VERSION,
        )

    @application.get("/health", response_model=HealthResponse)
    def health() -> HealthResponse:
        return HealthResponse(
            status="ok",
            service="fin-metric-api",
            version=SERVICE_VERSION,
        )

    if frontend_dir.is_dir():
        application.mount("/", StaticFiles(directory=str(frontend_dir), html=True), name="frontend")

    return application


app = create_app()
