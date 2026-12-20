"""ORM models for secure erasure, evidence records, integrity checks, logs, and reports."""

from typing import Optional
from uuid import uuid4

from sqlalchemy import (
    Boolean,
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


class ErasureJob(Base, TimestampMixin):
    """Sandbox-restricted secure data-erasure operation."""

    __tablename__ = "erasure_jobs"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_new_id)
    storage_object_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("storage_objects.id", ondelete="RESTRICT"), nullable=False, index=True
    )
    method: Mapped[str] = mapped_column(String(64), nullable=False)
    passes: Mapped[int] = mapped_column(Integer, default=1, nullable=False)
    status: Mapped[str] = mapped_column(String(32), default="previewed", nullable=False, index=True)
    pre_erasure_sha256: Mapped[Optional[str]] = mapped_column(String(64), nullable=True)
    confirmed_by_user: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    limitations: Mapped[list] = mapped_column(JSON, default=list, nullable=False)
    duration_ms: Mapped[Optional[float]] = mapped_column(Float, nullable=True)

    verifications: Mapped[list["ErasureVerification"]] = relationship(
        back_populates="erasure_job", cascade="all, delete-orphan"
    )


class ErasureVerification(Base, TimestampMixin):
    """Post-erasure verification check against the sandbox target."""

    __tablename__ = "erasure_verifications"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_new_id)
    erasure_job_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("erasure_jobs.id", ondelete="CASCADE"), nullable=False, index=True
    )
    verification_status: Mapped[str] = mapped_column(String(32), nullable=False)
    post_erasure_sha256: Mapped[Optional[str]] = mapped_column(String(64), nullable=True)
    original_pattern_residual_detected: Mapped[bool] = mapped_column(
        Boolean, default=False, nullable=False
    )
    notes: Mapped[str] = mapped_column(Text, default="", nullable=False)
    limitations_report: Mapped[list] = mapped_column(JSON, default=list, nullable=False)

    erasure_job: Mapped["ErasureJob"] = relationship(back_populates="verifications")


class EvidenceRecord(Base, TimestampMixin):
    """Tracked evidence manifest entry referencing an original or extracted object."""

    __tablename__ = "evidence_records"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_new_id)
    storage_object_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("storage_objects.id", ondelete="RESTRICT"), nullable=False, index=True
    )
    source_operation: Mapped[str] = mapped_column(String(64), nullable=False, index=True)
    source_job_id: Mapped[Optional[str]] = mapped_column(String(36), nullable=True, index=True)
    recorded_sha256: Mapped[str] = mapped_column(String(64), nullable=False, index=True)
    integrity_status: Mapped[str] = mapped_column(
        String(32), default="unverified", nullable=False, index=True
    )
    evidence_metadata: Mapped[dict] = mapped_column(JSON, default=dict, nullable=False)

    integrity_checks: Mapped[list["IntegrityRecord"]] = relationship(
        back_populates="evidence_record", cascade="all, delete-orphan"
    )


class IntegrityRecord(Base, TimestampMixin):
    """Individual SHA-256 verification check executed on an evidence record."""

    __tablename__ = "integrity_records"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_new_id)
    evidence_record_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("evidence_records.id", ondelete="CASCADE"), nullable=False, index=True
    )
    expected_sha256: Mapped[str] = mapped_column(String(64), nullable=False)
    computed_sha256: Mapped[str] = mapped_column(String(64), nullable=False)
    matches: Mapped[bool] = mapped_column(Boolean, nullable=False)
    warning_message: Mapped[Optional[str]] = mapped_column(Text, nullable=True)

    evidence_record: Mapped["EvidenceRecord"] = relationship(back_populates="integrity_checks")


class ProcessingLog(Base, TimestampMixin):
    """Structured audit/execution log entry persisted for operations."""

    __tablename__ = "processing_logs"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_new_id)
    module_name: Mapped[str] = mapped_column(String(64), nullable=False, index=True)
    operation: Mapped[str] = mapped_column(String(64), nullable=False)
    level: Mapped[str] = mapped_column(String(16), default="INFO", nullable=False, index=True)
    job_id: Mapped[Optional[str]] = mapped_column(String(36), nullable=True, index=True)
    message: Mapped[str] = mapped_column(Text, nullable=False)
    context: Mapped[dict] = mapped_column(JSON, default=dict, nullable=False)


class ReportRecord(Base, TimestampMixin):
    """Generated technical report metadata referencing stored export artifacts."""

    __tablename__ = "report_records"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_new_id)
    report_type: Mapped[str] = mapped_column(String(64), nullable=False, index=True)
    source_job_id: Mapped[str] = mapped_column(String(36), nullable=False, index=True)
    export_format: Mapped[str] = mapped_column(String(16), nullable=False)
    relative_path: Mapped[Optional[str]] = mapped_column(String(512), nullable=True)
    sha256_hash: Mapped[Optional[str]] = mapped_column(String(64), nullable=True)
    summary: Mapped[dict] = mapped_column(JSON, default=dict, nullable=False)
