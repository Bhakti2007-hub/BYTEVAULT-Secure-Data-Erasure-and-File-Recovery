"""FastAPI application entrypoint for BYTEVAULT."""

from contextlib import asynccontextmanager
from collections.abc import AsyncIterator

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes.health import router as health_router
from app.config import get_settings
from app.core.exceptions import register_exception_handlers
from app.core.logging import configure_logging, get_logger
from app.database.init_db import init_db


@asynccontextmanager
async def lifespan(_app: FastAPI) -> AsyncIterator[None]:
    """Initialize storage directories, logging, and database tables on startup."""
    settings = get_settings()
    settings.ensure_storage_directories()
    configure_logging(logs_dir=settings.logs_dir, debug=settings.debug)
    logger = get_logger("startup")
    init_db()
    logger.info(
        "%s (%s) v%s started [phase=%d, env=%s]",
        settings.app_name,
        settings.app_title,
        settings.app_version,
        settings.current_phase,
        settings.env,
    )
    yield
    logger.info("%s shutting down.", settings.app_name)


def create_app() -> FastAPI:
    """Create and configure the FastAPI application instance."""
    settings = get_settings()

    app = FastAPI(
        title=f"{settings.app_name} — {settings.app_title}",
        description=(
            "Backend API for BYTEVAULT: Computing-Based Secure Data Erasure and File Recovery. "
            "Independent implementation inspired by published problem statement SIH26149. "
            "Not an official NTRO product or endorsed SIH solution."
        ),
        version=settings.app_version,
        docs_url="/docs",
        redoc_url="/redoc",
        lifespan=lifespan,
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origin_list,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    register_exception_handlers(app)
    app.include_router(health_router, prefix=settings.api_prefix)

    return app


app = create_app()
