"""Phase 1 tests for health endpoint, DB initialization, overview counts, and security helpers."""

from pathlib import Path

import pytest
from fastapi.testclient import TestClient

from app.core.exceptions import SandboxViolationError
from app.core.security import resolve_within_directory, sanitize_filename
from app.database.base import Base
from app.main import app


EXPECTED_TABLES = {
    "storage_objects",
    "file_signatures",
    "inspection_jobs",
    "binary_analysis_results",
    "recovery_jobs",
    "recovery_candidates",
    "filesystem_analyses",
    "erasure_jobs",
    "erasure_verifications",
    "evidence_records",
    "integrity_records",
    "processing_logs",
    "report_records",
}


def test_health_endpoint_reports_ok_and_db_connected() -> None:
    with TestClient(app) as client:
        response = client.get("/api/health")

    assert response.status_code == 200
    payload = response.json()
    assert payload["status"] == "ok"
    assert payload["app_name"] == "BYTEVAULT"
    assert payload["app_title"] == "Computing-Based Secure Data Erasure and File Recovery"
    assert payload["current_phase"] == 1
    assert payload["database_connected"] is True
    assert payload["database_dialect"] == "sqlite"
    assert len(payload["storage_directories"]) == 5
    assert all(d["ready"] and d["writable"] for d in payload["storage_directories"])
    assert "SIH26149" in payload["disclaimer"]


def test_system_overview_returns_real_zero_baseline_counts() -> None:
    with TestClient(app) as client:
        response = client.get("/api/system/overview")

    assert response.status_code == 200
    payload = response.json()
    assert payload["database_connected"] is True
    assert payload["current_phase"] == 1
    assert EXPECTED_TABLES.issubset(set(Base.metadata.tables.keys()))
    assert isinstance(payload["modules"], list)
    assert len(payload["modules"]) == 8
    counts = payload["counts"]
    assert all(isinstance(v, int) and v >= 0 for v in counts.values())


def test_sanitize_filename_removes_traversal() -> None:
    assert sanitize_filename("../../etc/passwd") == "passwd"
    assert sanitize_filename("disk image (1).dd") == "disk_image_1_.dd"
    assert sanitize_filename("...") == "unnamed.bin"


def test_resolve_within_directory_blocks_escape(tmp_path: Path) -> None:
    sandbox = tmp_path / "sandbox"
    sandbox.mkdir()
    safe_target = sandbox / "sample.bin"
    assert resolve_within_directory(sandbox, safe_target) == safe_target.resolve()

    with pytest.raises(SandboxViolationError):
        resolve_within_directory(sandbox, sandbox / ".." / "outside.bin")

    with pytest.raises(SandboxViolationError):
        resolve_within_directory(sandbox, sandbox)
