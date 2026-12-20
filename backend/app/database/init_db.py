"""Database schema creation entrypoint."""

from app.config import get_settings
from app.core.logging import get_logger
from app.database.base import Base
from app.database.session import engine

# Import all models so SQLAlchemy metadata discovers every table before create_all.
from app import models as _models  # noqa: F401

logger = get_logger("database")


def init_db() -> None:
    """Ensure storage directories exist and create database tables if absent."""
    settings = get_settings()
    settings.ensure_storage_directories()
    Base.metadata.create_all(bind=engine)
    logger.info("Database schema verified (%s dialect).", engine.dialect.name)
