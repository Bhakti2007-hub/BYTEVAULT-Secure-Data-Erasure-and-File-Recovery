import { FileSpreadsheet, Download } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { ModulePhaseBanner } from '../components/common/ModulePhaseBanner';
import { EmptyStatePanel } from '../components/common/EmptyStatePanel';

const REPORT_TYPES = [
  { type: 'Inspection Report', formats: 'JSON · CSV', contents: 'File metadata, detected format, hex header, SHA-256 hash, warnings.' },
  { type: 'Recovery Report', formats: 'JSON · CSV', contents: 'Scanned image details, candidate offsets, validation rationale, limitations.' },
  { type: 'Erasure Verification Report', formats: 'JSON · CSV', contents: 'Sandbox target ID, pre/post SHA-256 hashes, overwrite passes, caveats.' },
];

export function TechnicalReports() {
  return (
    <div>
      <PageHeader
        moduleCode="MOD-H"
        title="Technical Reports"
        description="Structured downloadable engineering reports summarizing inspection findings, recovery candidates, file-system metadata, cryptographic hashes, erasure checks, and known limitations."
        statusLabel="Planned · Phase 7"
        statusTone="planned"
      />

      <ModulePhaseBanner
        phase={7}
        moduleName="Technical Reporting Engine"
        message="Downloadable JSON and CSV technical report exports and backend-derived analytical summaries will be implemented in Phase 7."
      />

      <div className="mb-6 grid grid-cols-1 gap-3 md:grid-cols-3">
        {REPORT_TYPES.map((rep) => (
          <div key={rep.type} className="rounded-[3px] border border-border-lab bg-pure-white p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-sm font-semibold text-ink-primary">{rep.type}</span>
              <Download className="h-4 w-4 text-ink-muted" />
            </div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.06em] text-mineral-teal">
              {rep.formats}
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-ink-muted">{rep.contents}</p>
          </div>
        ))}
      </div>

      <section className="rounded-[3px] border border-border-lab bg-pure-white p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-sm font-semibold text-ink-primary">
            Generated Report Archive
          </h2>
          <span className="font-mono text-[11px] text-ink-muted">GET /api/reports/{'{report_id}'}</span>
        </div>
        <EmptyStatePanel
          icon={FileSpreadsheet}
          title="No reports generated yet"
          description="Once inspection, recovery, or erasure jobs produce persisted records, Phase 7 will export signed/hashed JSON and CSV technical reports from this archive."
          codeHint="INITIAL EXPORTS: JSON & CSV"
        />
      </section>
    </div>
  );
}
