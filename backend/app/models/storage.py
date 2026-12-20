"""ORM models for storage objects, inspection jobs, binary analysis, and signatures."""

from typing import Optional
from uuid import uuid4

from sqlalchemy import (
    BigInteger,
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


class StorageObject(Base, TimestampMixin):
    """Metadata reference for an uploaded file, disk image, or sandbox target."""

    __tablename__ = "storage_objects"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_new_id)
    original_filename: Mapped[str] = mapped_column(String(255), nullable=False)
    stored_filename: Mapped[str] = mapped_column(String(255), nullable=False, unique=True)
    storage_area: Mapped[str] = mapped_column(String(32), nullable=False, index=True)
    relative_path: Mapped[str] = mapped_column(String(512), nullable=False)
    size_bytes: Mapped[int] = mapped_column(BigInteger, nullable=False)
    declared_extension: Mapped[Optional[str]] = mapped_column(String(32), nullable=True)
    sha256_hash: Mapped[Optional[str]] = mapped_column(String(64), nullable=True, index=True)
    is_read_only: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)

    inspection_jobs: Mapped[list["InspectionJob"]] = relationship(back_populates="storage_object")


class FileSignature(Base, TimestampMixin):
    """Registry entry for a supported binary file signature (magic bytes)."""

    __tablename__ = "file_signatures"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_new_id)
    format_name: Mapped[str] = mapped_column(String(64), nullable=False, unique=True, index=True)
    extension: Mapped[str] = mapped_column(String(16), nullable=False, index=True)
    mime_type: Mapped[str] = mapped_column(String(128), nullable=False)
    magic_hex: Mapped[str] = mapped_column(String(128), nullable=False)
    offset_bytes: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    footer_hex: Mapped[Optional[str]] = mapped_column(String(128), nullable=True)
    parser_version: Mapped[str] = mapped_column(String(32), default="0.1.0", nullable=False)
    supports_boundary_detection: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    description: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)


class InspectionJob(Base, TimestampMixin):
    """Storage inspection job coordinating metadata, signature, and hash checks."""

    __tablename__ = "inspection_jobs"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_new_id)
    storage_object_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("storage_objects.id", ondelete="RESTRICT"), nullable=False, index=True
    )
    status: Mapped[str] = mapped_column(String(32), default="pending", nullable=False, index=True)
    detected_format: Mapped[Optional[str]] = mapped_column(String(64), nullable=True)
    header_signature_hex: Mapped[Optional[str]] = mapped_column(String(128), nullable=True)
    sha256_hash: Mapped[Optional[str]] = mapped_column(String(64), nullable=True, index=True)
    entropy_bits_per_byte: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    extension_mismatch: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    warnings: Mapped[list] = mapped_column(JSON, default=list, nullable=False)
    errors: Mapped[list] = mapped_column(JSON, default=list, nullable=False)
    duration_ms: Mapped[Optional[float]] = mapped_column(Float, nullable=True)

    storage_object: Mapped["StorageObject"] = relationship(back_populates="inspection_jobs")
    binary_result: Mapped[Optional["BinaryAnalysisResult"]] = relationship(
        back_populates="inspection_job", uselist=False
    )


class BinaryAnalysisResult(Base, TimestampMixin):
    """Detailed binary analysis findings linked to an inspection job."""

    __tablename__ = "binary_analysis_results"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_new_id)
    inspection_job_id: Mapped[Optional[str]] = mapped_column(
        String(36), ForeignKey("inspection_jobs.id", ondelete="CASCADE"), nullable=True, index=True
    )
    storage_object_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("storage_objects.id", ondelete="RESTRICT"), nullable=False, index=True
    )
    detected_format: Mapped[str] = mapped_column(String(64), default="unknown", nullable=False)
    parser_name: Mapped[Optional[str]] = mapped_column(String(64), nullable=True)
    parser_version: Mapped[Optional[str]] = mapped_column(String(32), nullable=True)
    header_hex_preview: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    signature_matches: Mapped[list] = mapped_column(JSON, default=list, nullable=False)
    structural_markers: Mapped[list] = mapped_column(JSON, default=list, nullable=False)
    is_valid_structure: Mapped[Optional[bool]] = mapped_column(Boolean, nullable=True)
    warnings: Mapped[list] = mapped_column(JSON, default=list, nullable=False)

    inspection_job: Mapped[Optional["InspectionJob"]] = relationship(back_populates="binary_result")
