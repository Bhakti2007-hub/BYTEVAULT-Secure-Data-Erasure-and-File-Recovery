# BYTEVAULT — Computing-Based Secure Data Erasure and File Recovery

> **Phase 1 Status:** Foundation, database schema, backend health/overview API, Arctic Data Lab design system, and responsive workstation shell are complete. Computing engines (Phases 2–7) will be implemented sequentially upon approval.

## Reference & Disclaimer

BYTEVAULT is an independent software engineering project inspired by published problem statement **SIH26149 — Integrated Secure Data Erasure & Advanced File Recovery** (associated with the National Technical Research Organisation, NTRO).

BYTEVAULT is **not** an official NTRO product, an official SIH solution, or an endorsed implementation.

## Current Phase 1 Capabilities

- **Backend (`backend/`)**: FastAPI 3.12+ modular foundation, Pydantic settings, SQLAlchemy 2.0 PostgreSQL-compatible ORM schema (13 tables initialized on SQLite locally), structured logging, security boundary helpers, `GET /api/health`, `GET /api/system/overview`, Swagger UI (`/docs`), and pytest verification suite.
- **Frontend (`frontend/`)**: React + TypeScript + Vite + Tailwind CSS v4 implementing the **Arctic Data Lab** visual identity, responsive collapsible navigation rail, live backend connectivity indicator, and all 9 workstation views backed honestly by live backend state (zero fabricated data).

## Local Development (Windows PowerShell)

### 1. Start the Backend API

```powershell
cd backend
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

- API base: `http://127.0.0.1:8000`
- Swagger docs: `http://127.0.0.1:8000/docs`
- Health check: `http://127.0.0.1:8000/api/health`

### 2. Start the Frontend Workstation

```powershell
cd frontend
npm run dev
```

- Workstation UI: `http://127.0.0.1:5173`

### 3. Run Phase 1 Verification

```powershell
cd backend
.\.venv\Scripts\pytest.exe -v

cd ..\frontend
npm run build
```

Full documentation (architecture details, supported formats, recovery/erasure limitations, testing guides, and screenshots) will be finalized in Phase 9.
