"""Security helpers for safe filenames and controlled storage boundaries."""

import re
from pathlib import Path

from app.core.exceptions import SandboxViolationError

_SAFE_NAME_RE = re.compile(r"[^A-Za-z0-9._-]+")


def sanitize_filename(filename: str, fallback: str = "unnamed.bin") -> str:
    """Strip path components and unsafe characters from a user-supplied filename."""
    base = Path(filename).name.strip()
    if not base or base in {".", ".."}:
        return fallback
    cleaned = _SAFE_NAME_RE.sub("_", base).strip("._")
    return cleaned[:180] if cleaned else fallback


def resolve_within_directory(base_dir: Path, candidate: Path) -> Path:
    """Ensure a resolved path stays strictly inside the controlled base directory."""
    resolved_base = base_dir.resolve()
    resolved_candidate = candidate.resolve()
    try:
        resolved_candidate.relative_to(resolved_base)
    except ValueError as exc:
        raise SandboxViolationError(
            "Target path resolves outside the allowed BYTEVAULT storage boundary."
        ) from exc
    if resolved_candidate == resolved_base:
        raise SandboxViolationError("Operation cannot target the storage root directory itself.")
    return resolved_candidate
