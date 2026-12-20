"""Health check and Phase 1 backend-derived system overview routes."""

import os
from datetime import datetime, timezone

from fastapi import APIRouter, Depends
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.config import Settings, get_settings
from app.database.session import check_database_connection, get_db
from app.models import (
    BinaryAnalysisResult,
    ErasureJob,
    EvidenceRecord,
    FileSignature,
    FileSystemAnalysis,
    InspectionJob,
    ProcessingLog,
    RecoveryCandidate,
    RecoveryJob,
    ReportRecord,
    StorageObject,
)
from app.schemas.health import (
    HealthResponse,
    ModuleReadiness,
    OverviewCounts,
    RecentLogEntry,
    StorageDirectoryStatus,
    SystemOverviewResponse,
)

router = APIRouter(tags=["System & Health"])

DISCLAIMER = (
    "Independent engineering implementation inspired by published problem statement SIH26149. "
    "BYTEVAULT is not an official NTRO product, official SIH solution, or endorsed implementation."
)

MODULE_REGISTRY: list[ModuleReadiness] = [
    ModuleReadiness(
        code="MOD-A",
        name="Storage Inspection Engine",
        route="/inspection",
        planned_phase=2,
        status="scaffolded",
        summary="File metadata, signature checks, header preview, and SHA-256 hashing.",
    ),
    ModuleReadiness(
        code="MOD-B",
        name="Binary Analysis & Signature Engine",
        route="/binary",
        planned_phase=2,
        status="scaffolded",
        summary="Hex/ASCII inspection, modular magic-byte registry, and format validation.",
    ),
    ModuleReadiness(
        code="MOD-C",
        name="File Recovery & Carving Engine",
        route="/recovery",
        planned_phase=3,
        status="planned",
        summary="Chunk-based disk-image scanning, signature carving, and candidate validation.",
    ),
    ModuleReadiness(
        code="MOD-D",
        name="File-System Analysis",
        route="/filesystem",
        planned_phase=4,
        status="planned",
        summary="Read-only inspection of supported file-system structures and directories.",
    ),
    ModuleReadiness(
        code="MOD-E",
        name="Secure Data Erasure Engine",
        route="/erasure",
        planned_phase=5,
        status="planned",
        summary="Sandbox-restricted overwrite demonstrations with pre/post SHA-256 verification.",
    ),
    ModuleReadiness(
        code="MOD-F",
        name="Cryptographic Integrity & Evidence",
        route="/evidence",
        planned_phase=6,
        status="planned",
        summary="Evidence manifests, hash verification history, and mismatch detection.",
    ),
    ModuleReadiness(
        code="MOD-G",
        name="Processing & Analysis Engine",
        route="/",
        planned_phase=1,
        status="active",
        summary="Configuration, database schema, health checks, and API coordination foundation.",
    ),
    ModuleReadiness(
        code="MOD-H",
        name="Technical Reporting Engine",
        route="/reports",
        planned_phase=7,
        status="planned",
        summary="Downloadable JSON and CSV technical reports with timestamps and limitations.",
    ),
]


def _check_storage_directories(settings: Settings) -> list[StorageDirectoryStatus]:
    directories = {
        "uploads": settings.uploads_dir,
        "recovery": settings.recovery_dir,
        "sandbox": settings.sandbox_dir,
        "reports": settings.reports_dir,
        "logs": settings.logs_dir,
    }
    statuses: list[StorageDirectoryStatus] = []
    for name, path in directories.items():
        exists = path.exists() and path.is_dir()
        writable = exists and os.access(path, os.W_OK)
        statuses.append(StorageDirectoryStatus(name=name, ready=exists, writable=writable))
    return statuses


def _count_rows(db: Session, model: type) -> int:
    value = db.execute(select(func.count()).select_from(model)).scalar_one()
    return int(value)


@router.get("/health", response_model=HealthResponse, summary="Check backend health and readiness")
def get_health(
    db: Session = Depends(get_db),
    settings: Settings = Depends(get_settings),
) -> HealthResponse:
    """Return live backend status, database connectivity, and storage directory readiness."""
    db_ok, dialect = check_database_connection(db)
    storage_statuses = _check_storage_directories(settings)
    all_storage_ready = all(item.ready and item.writable for item in storage_statuses)
    overall_status = "ok" if (db_ok and all_storage_ready) else "degraded"

    return HealthResponse(
        status=overall_status,
        app_name=settings.app_name,
        app_title=settings.app_title,
        version=settings.app_version,
        environment=settings.env,
        current_phase=settings.current_phase,
        timestamp_utc=datetime.now(timezone.utc),
        database_connected=db_ok,
        database_dialect=dialect,
        storage_directories=storage_statuses,
        disclaimer=DISCLAIMER,
    )


@router.get(
    "/system/overview",
    response_model=SystemOverviewResponse,
    summary="Fetch real backend-derived table counts and module status",
)
def get_system_overview(
    db: Session = Depends(get_db),
    settings: Settings = Depends(get_settings),
) -> SystemOverviewResponse:
    """Return genuine database record counts, recent processing logs, and module readiness."""
    db_ok, dialect = check_database_connection(db)

    counts = OverviewCounts(
        storage_objects=_count_rows(db, StorageObject),
        inspection_jobs=_count_rows(db, InspectionJob),
        binary_analysis_results=_count_rows(db, BinaryAnalysisResult),
        file_signatures=_count_rows(db, FileSignature),
        recovery_jobs=_count_rows(db, RecoveryJob),
        recovery_candidates=_count_rows(db, RecoveryCandidate),
        filesystem_analyses=_count_rows(db, FileSystemAnalysis),
        erasure_jobs=_count_rows(db, ErasureJob),
        evidence_records=_count_rows(db, EvidenceRecord),
        report_records=_count_rows(db, ReportRecord),
        processing_logs=_count_rows(db, ProcessingLog),
    )

    logs = (
        db.execute(select(ProcessingLog).order_by(ProcessingLog.created_at.desc()).limit(10))
        .scalars()
        .all()
    )
    recent_logs = [
        RecentLogEntry(
            id=entry.id,
            module_name=entry.module_name,
            operation=entry.operation,
            level=entry.level,
            message=entry.message,
            created_at=entry.created_at,
        )
        for entry in logs
    ]

    return SystemOverviewResponse(
        app_name=settings.app_name,
        app_title=settings.app_title,
        version=settings.app_version,
        current_phase=settings.current_phase,
        database_connected=db_ok,
        database_dialect=dialect,
        counts=counts,
        modules=MODULE_REGISTRY,
        recent_logs=recent_logs,
        generated_at_utc=datetime.now(timezone.utc),
        disclaimer=DISCLAIMER,
    )
