"""ORM models for file recovery, carving candidates, and file-system analysis."""

from typing import Optional
from uuid import uuid4

from sqlalchemy import (
    BigInteger,
    Float,
    ForeignKey,
    Integer,
    JSON,
    String,
    Text,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.base import Base, TimestampMixin


def _new_id() -> str:
    return str(uuid4())


class RecoveryJob(Base, TimestampMixin):
    """Chunk-based file-carving job run against an uploaded storage image."""

    __tablename__ = "recovery_jobs"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_new_id)
    storage_object_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("storage_objects.id", ondelete="RESTRICT"), nullable=False, index=True
    )
    status: Mapped[str] = mapped_column(String(32), default="pending", nullable=False, index=True)
    chunk_size_bytes: Mapped[int] = mapped_column(Integer, nullable=False)
    bytes_scanned: Mapped[int] = mapped_column(BigInteger, default=0, nullable=False)
    target_formats: Mapped[list] = mapped_column(JSON, default=list, nullable=False)
    candidate_count: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    warnings: Mapped[list] = mapped_column(JSON, default=list, nullable=False)
    duration_ms: Mapped[Optional[float]] = mapped_column(Float, nullable=True)

    candidates: Mapped[list["RecoveryCandidate"]] = relationship(
        back_populates="recovery_job", cascade="all, delete-orphan"
    )


class RecoveryCandidate(Base, TimestampMixin):
    """A candidate carved file identified inside a storage image."""

    __tablename__ = "recovery_candidates"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_new_id)
    recovery_job_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("recovery_jobs.id", ondelete="CASCADE"), nullable=False, index=True
    )
    detected_format: Mapped[str] = mapped_column(String(64), nullable=False, index=True)
    start_offset: Mapped[int] = mapped_column(BigInteger, nullable=False)
    end_offset: Mapped[Optional[int]] = mapped_column(BigInteger, nullable=True)
    extracted_size_bytes: Mapped[Optional[int]] = mapped_column(BigInteger, nullable=True)
    extracted_relative_path: Mapped[Optional[str]] = mapped_column(String(512), nullable=True)
    sha256_hash: Mapped[Optional[str]] = mapped_column(String(64), nullable=True, index=True)
    validation_status: Mapped[str] = mapped_column(
        String(32), default="uncertain", nullable=False, index=True
    )
    confidence_explanation: Mapped[str] = mapped_column(Text, default="", nullable=False)
    warnings: Mapped[list] = mapped_column(JSON, default=list, nullable=False)

    recovery_job: Mapped["RecoveryJob"] = relationship(back_populates="candidates")


class FileSystemAnalysis(Base, TimestampMixin):
    """Read-only file-system inspection record for a supported image."""

    __tablename__ = "filesystem_analyses"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_new_id)
    storage_object_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("storage_objects.id", ondelete="RESTRICT"), nullable=False, index=True
    )
    filesystem_type: Mapped[str] = mapped_column(String(32), nullable=False, index=True)
    status: Mapped[str] = mapped_column(String(32), default="pending", nullable=False, index=True)
    partition_info: Mapped[dict] = mapped_column(JSON, default=dict, nullable=False)
    boot_sector_metadata: Mapped[dict] = mapped_column(JSON, default=dict, nullable=False)
    directory_entries: Mapped[list] = mapped_column(JSON, default=list, nullable=False)
    allocation_summary: Mapped[dict] = mapped_column(JSON, default=dict, nullable=False)
    limitations: Mapped[list] = mapped_column(JSON, default=list, nullable=False)
    duration_ms: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
