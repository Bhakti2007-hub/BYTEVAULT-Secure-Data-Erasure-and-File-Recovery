"""Application configuration loaded from environment variables."""

from functools import lru_cache
from pathlib import Path
from typing import List

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


BACKEND_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_STORAGE_ROOT = BACKEND_ROOT / "storage"


class Settings(BaseSettings):
    """Runtime settings for BYTEVAULT."""

    model_config = SettingsConfigDict(
        env_prefix="BYTEVAULT_",
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    app_name: str = "BYTEVAULT"
    app_title: str = "Computing-Based Secure Data Erasure and File Recovery"
    app_version: str = "0.1.0"
    current_phase: int = 1
    env: str = "development"
    debug: bool = True

    api_prefix: str = "/api"
    cors_origins: str = "http://localhost:5173,http://127.0.0.1:5173"

    storage_root: Path = Field(default=DEFAULT_STORAGE_ROOT)
    database_url: str = Field(
        default=f"sqlite:///{(DEFAULT_STORAGE_ROOT / 'bytevault.db').as_posix()}"
    )

    max_upload_size_mb: int = 250
    chunk_size_bytes: int = 1024 * 1024  # 1 MiB bounded chunks

    @property
    def cors_origin_list(self) -> List[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]

    @property
    def uploads_dir(self) -> Path:
        return self.storage_root / "uploads"

    @property
    def recovery_dir(self) -> Path:
        return self.storage_root / "recovery"

    @property
    def sandbox_dir(self) -> Path:
        return self.storage_root / "sandbox"

    @property
    def reports_dir(self) -> Path:
        return self.storage_root / "reports"

    @property
    def logs_dir(self) -> Path:
        return self.storage_root / "logs"

    def ensure_storage_directories(self) -> None:
        """Create controlled storage directories if they do not exist."""
        for directory in (
            self.storage_root,
            self.uploads_dir,
            self.recovery_dir,
            self.sandbox_dir,
            self.reports_dir,
            self.logs_dir,
        ):
            directory.mkdir(parents=True, exist_ok=True)


@lru_cache
def get_settings() -> Settings:
    """Return cached application settings."""
    return Settings()
