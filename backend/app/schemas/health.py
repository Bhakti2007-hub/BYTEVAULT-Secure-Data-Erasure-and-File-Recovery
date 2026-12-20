"""Schemas for health, readiness, and backend-derived system overview metrics."""

from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field


class ModuleReadiness(BaseModel):
    code: str
    name: str
    route: str
    planned_phase: int
    status: Literal["active", "scaffolded", "planned"]
    summary: str


class StorageDirectoryStatus(BaseModel):
    name: str
    ready: bool
    writable: bool


class HealthResponse(BaseModel):
    status: Literal["ok", "degraded"]
    app_name: str
    app_title: str
    version: str
    environment: str
    current_phase: int
    timestamp_utc: datetime
    database_connected: bool
    database_dialect: str
    storage_directories: list[StorageDirectoryStatus]
    disclaimer: str


class OverviewCounts(BaseModel):
    storage_objects: int = Field(ge=0)
    inspection_jobs: int = Field(ge=0)
    binary_analysis_results: int = Field(ge=0)
    file_signatures: int = Field(ge=0)
    recovery_jobs: int = Field(ge=0)
    recovery_candidates: int = Field(ge=0)
    filesystem_analyses: int = Field(ge=0)
    erasure_jobs: int = Field(ge=0)
    evidence_records: int = Field(ge=0)
    report_records: int = Field(ge=0)
    processing_logs: int = Field(ge=0)


class RecentLogEntry(BaseModel):
    id: str
    module_name: str
    operation: str
    level: str
    message: str
    created_at: datetime


class SystemOverviewResponse(BaseModel):
    app_name: str
    app_title: str
    version: str
    current_phase: int
    database_connected: bool
    database_dialect: str
    counts: OverviewCounts
    modules: list[ModuleReadiness]
    recent_logs: list[RecentLogEntry]
    generated_at_utc: datetime
    disclaimer: str
