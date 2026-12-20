import { FileSearch, Hash, ShieldCheck, Upload } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { ModulePhaseBanner } from '../components/common/ModulePhaseBanner';
import { EmptyStatePanel } from '../components/common/EmptyStatePanel';

const INSPECTION_FIELDS = [
  { key: 'file_id', label: 'File Identifier', note: 'UUID assigned on controlled ingest' },
  { key: 'original_filename', label: 'Original Filename', note: 'Sanitized and preserved as metadata' },
  { key: 'detected_format', label: 'Detected Format', note: 'Derived from magic bytes, not extension' },
  { key: 'size_bytes', label: 'Actual File Size', note: 'Verified byte count on disk' },
  { key: 'header_signature', label: 'Header Signature', note: 'Leading bytes in hexadecimal' },
  { key: 'sha256_hash', label: 'SHA-256 Digest', note: 'Chunked streaming hash computation' },
  { key: 'entropy', label: 'Entropy Diagnostic', note: 'Optional Shannon entropy (bits/byte)' },
  { key: 'validation_status', label: 'Validation & Warnings', note: 'Mismatch or structural errors' },
];

export function StorageInspection() {
  return (
    <div>
      <PageHeader
        moduleCode="MOD-A"
        title="Storage Inspection"
        description="Inspect uploaded files and supported storage-image formats without trusting file extensions. Extracts binary metadata, detects signatures, computes SHA-256 digests, and records inspection history."
        statusLabel="Scaffolded · Phase 2"
        statusTone="scaffolded"
      />

      <ModulePhaseBanner
        phase={2}
        moduleName="Storage Inspection Engine"
        message="Upload validation, streaming SHA-256 hashing, metadata extraction, and signature checks will be implemented in Phase 2 after approval."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Upload target frame */}
        <section className="rounded-[3px] border border-border-lab bg-pure-white p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-sm font-semibold text-ink-primary">
              Controlled File Intake
            </h2>
            <span className="font-mono text-[11px] text-ink-muted">POST /api/inspection/analyze</span>
          </div>

          <EmptyStatePanel
            icon={Upload}
            title="Inspection upload endpoint scheduled for Phase 2"
            description="When enabled, files uploaded here are stored read-only in storage/uploads/, hashed in bounded chunks, and checked against the BYTEVAULT signature registry before returning structured findings."
            codeHint="MAX_UPLOAD: 250 MB · CHUNK_SIZE: 1 MiB"
          />

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { icon: FileSearch, title: 'Extension Check', text: 'Compares declared extension against magic bytes.' },
              { icon: Hash, title: 'SHA-256 Digest', text: 'Computed over the untouched original file.' },
              { icon: ShieldCheck, title: 'Read-Only Handling', text: 'Uploaded evidence is never modified in place.' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[2px] border border-border-lab bg-surface-secondary p-3.5"
                >
                  <Icon className="h-4 w-4 text-steel-blue" strokeWidth={1.75} />
                  <div className="mt-2 text-xs font-semibold text-ink-primary">{item.title}</div>
                  <p className="mt-1 text-[11px] leading-relaxed text-ink-muted">{item.text}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Result schema contract */}
        <section className="rounded-[3px] border border-border-lab bg-pure-white">
          <div className="border-b border-border-lab px-5 py-3.5">
            <h2 className="font-display text-sm font-semibold text-ink-primary">
              Inspection Result Schema
            </h2>
            <p className="mt-0.5 text-[11px] text-ink-muted">
              Planned fields persisted to <code className="font-mono">inspection_jobs</code>
            </p>
          </div>
          <dl className="divide-y divide-border-lab">
            {INSPECTION_FIELDS.map((field) => (
              <div key={field.key} className="px-5 py-2.5">
                <dt className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-ink-primary">{field.label}</span>
                  <code className="font-mono text-[10px] text-steel-blue">{field.key}</code>
                </dt>
                <dd className="mt-0.5 text-[11px] text-ink-muted">{field.note}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}
