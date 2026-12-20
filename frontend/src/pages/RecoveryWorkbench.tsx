import { HardDriveDownload, AlertTriangle } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { ModulePhaseBanner } from '../components/common/ModulePhaseBanner';
import { EmptyStatePanel } from '../components/common/EmptyStatePanel';

const PIPELINE_STEPS = [
  { step: '01', label: 'Image Validation', detail: 'Read-only intake of supported synthetic/uploaded disk images.' },
  { step: '02', label: 'Chunked Scanning', detail: 'Bounded 1 MiB reads with overlap margin to avoid splitting magic bytes.' },
  { step: '03', label: 'Boundary Detection', detail: 'Header/footer or structural markers where the format supports them.' },
  { step: '04', label: 'Candidate Verification', detail: 'Flags uncertain/partial extractions honestly with rationale.' },
];

export function RecoveryWorkbench() {
  return (
    <div>
      <PageHeader
        moduleCode="MOD-C"
        title="Recovery Workbench"
        description="Chunk-based file-carving workbench for supported disk-image inputs. Searches known signatures, tracks byte offsets, validates extracted candidates, and records recovery reports."
        statusLabel="Planned · Phase 3"
        statusTone="planned"
      />

      <ModulePhaseBanner
        phase={3}
        moduleName="File Recovery & Carving Engine"
        message="Signature-based carving, bounded chunk scanning, synthetic disk-image fixtures, and candidate validation will be implemented in Phase 3."
      />

      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {PIPELINE_STEPS.map((item) => (
          <div
            key={item.step}
            className="rounded-[3px] border border-border-lab bg-pure-white p-4"
          >
            <div className="font-mono text-[11px] font-semibold text-mineral-teal">
              STAGE {item.step}
            </div>
            <div className="mt-1 font-display text-sm font-semibold text-ink-primary">
              {item.label}
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-ink-muted">{item.detail}</p>
          </div>
        ))}
      </div>

      <section className="rounded-[3px] border border-border-lab bg-pure-white p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-sm font-semibold text-ink-primary">
            Recovery Candidate Queue
          </h2>
          <span className="font-mono text-[11px] text-ink-muted">
            POST /api/recovery/start · GET /api/recovery/{'{job_id}'}/candidates
          </span>
        </div>

        <EmptyStatePanel
          icon={HardDriveDownload}
          title="No recovery jobs executed"
          description="Recovered candidates will list candidate ID, detected type, start/end offset, extracted size, SHA-256 hash, validation status, and explicit confidence rationale — never fabricated percentages."
          codeHint="Awaiting Phase 3 carving engine"
        />
      </section>

      <div className="mt-6 flex items-start gap-3 rounded-[3px] border border-[#E5D3B0] bg-[#F6EFE2] p-4 text-xs text-[#6B4B16]">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#8A611C]" />
        <div>
          <strong className="font-semibold">Honest recovery limitation:</strong> Deleted file
          recovery depends on whether underlying storage clusters remain intact and have not been
          overwritten or trimmed. Fragmented files and formats without reliable footers are marked
          as partial or uncertain. BYTEVAULT never claims guaranteed recovery of every deleted file.
        </div>
      </div>
    </div>
  );
}
