# BYTEVAULT
### Computing-Based Secure Data Erasure and File Recovery

BYTEVAULT is a digital forensics and storage-computing project focused on understanding how data is stored, examined, recovered, and securely erased.

The project brings together storage inspection, binary analysis, file-signature detection, file recovery, file-system examination, and evidence integrity verification within one computing environment.

Rather than treating deleted files as simply unavailable, BYTEVAULT explores the underlying storage structures and binary patterns that can help identify and recover supported file types.

---

## Project Overview

Data does not always disappear from a storage device in the way users expect. Deleted files, damaged file structures, and incomplete storage operations can leave behind information that requires detailed examination.

BYTEVAULT is designed to provide a structured environment for studying these situations through computing-based techniques.

The platform is organized into independent modules so that storage analysis, recovery operations, and evidence verification can be developed and tested separately.

## Core Modules

### 1. Storage Inspection
- Examine supported storage inputs.
- Display storage-related information.
- Organize inspection results for further analysis.

### 2. Binary Analysis Laboratory
- Inspect binary data.
- Display hexadecimal and ASCII representations.
- Examine byte patterns and file structures.

### 3. File Signature Detection
- Identify supported file formats using file signatures.
- Compare file headers with known format patterns.
- Support format identification beyond file extensions.

### 4. File Recovery Workbench
- Explore file carving techniques.
- Identify recoverable file structures in supported disk-image inputs.
- Organize recovery results for examination.

### 5. File-System Explorer
- Study supported file-system structures.
- Examine directory and allocation information.
- Provide a foundation for file-system-level analysis.

### 6. Secure Data Erasure
- Develop controlled data-erasure workflows.
- Restrict destructive operations to a dedicated test environment.
- Document the limitations of erasure on SSDs and other storage technologies.

### 7. Evidence Integrity
- Use SHA-256 hashing to support evidence integrity verification.
- Maintain identifiable records for examined inputs.
- Support traceability of analysis operations.

### 8. Technical Reports
- Organize storage inspection and recovery findings.
- Present relevant technical information in structured reports.
- Provide a foundation for reproducible analysis.

---

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| Backend | Python, FastAPI |
| API Communication | REST APIs |
| Data Analysis | Binary inspection, file signatures, hashing |
| Integrity Verification | SHA-256 |
| Testing | Pytest |
| Development Tools | VS Code, Git, GitHub |

## Repository Structure

```text
BYTEVAULT/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── database/
│   │   ├── engines/
│   │   │   ├── binary_analysis/
│   │   │   ├── file_recovery/
│   │   │   ├── filesystem_analysis/
│   │   │   ├── integrity/
│   │   │   ├── secure_erasure/
│   │   │   ├── signature_detection/
│   │   │   └── storage_inspection/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── main.py
│   ├── storage/
│   ├── tests/
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   ├── package.json
│   └── vite.config.ts
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Python 3.10 or later
- Node.js and npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Bhakti2007-hub/BYTEVAULT-Secure-Data-Erasure-and-File-Recovery.git
cd BYTEVAULT-Secure-Data-Erasure-and-File-Recovery
```

### 2. Set up the backend

```bash
cd backend
python -m venv venv
```

Activate the environment on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the backend:

```bash
uvicorn app.main:app --reload
```

### 3. Set up the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Use the local development URL displayed by Vite.

## Development Status

BYTEVAULT is being developed in stages.

The current repository establishes the application structure, frontend pages, backend foundation, API health endpoint, and independent module organization.

Further development will focus on implementing and testing the underlying storage-analysis, recovery, binary-inspection, and secure-erasure workflows.

The presence of a module in the interface does not necessarily mean its complete processing engine is implemented.

## Engineering and Safety Principles

- Preserve original evidence during examination.
- Use controlled test inputs and dedicated sandbox storage.
- Avoid destructive operations on arbitrary user drives.
- Distinguish file-signature identification from guaranteed recovery.
- Do not treat anomaly detection as proof of tampering.
- Document technical limitations, especially for SSD data erasure.
- Keep analysis operations modular and testable.

## Project Inspiration

This project is independently developed and inspired by the problem space of **SIH26149 – Integrated Secure Data Erasure & Advanced File Recovery**, associated with the National Technical Research Organisation (NTRO).

BYTEVAULT is not an official NTRO product and is not affiliated with or endorsed by NTRO.

## Author

**Bhakti Shinde**

B.Tech – Information Technology

GitHub: https://github.com/Bhakti2007-hub

---

*BYTEVAULT — Examining data at the level where computing actually happens: bits, bytes, structures, and storage.*