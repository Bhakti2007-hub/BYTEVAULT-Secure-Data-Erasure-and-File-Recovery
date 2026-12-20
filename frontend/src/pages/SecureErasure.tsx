import { ShieldX, ShieldAlert } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { ModulePhaseBanner } from '../components/common/ModulePhaseBanner';
import { EmptyStatePanel } from '../components/common/EmptyStatePanel';

const ERASURE_COMPARISON = [
  {
    method: 'Logical Deletion',
    mechanism: 'Removes directory entry / marks allocation table free.',
    dataState: 'Original bytes typically remain until overwritten.',
    verification: 'Easily recoverable via file carving until reused.',
  },
  {
    method: 'Controlled File Overwriting',
    mechanism: 'Writes fixed/random byte patterns over a file stream.',
    dataState: 'Effective only on directly addressed, in-place sandbox targets.',
    verification: 'Limited on SSDs, wear-leveling, CoW file systems, and backups.',
  },
  {
    method: 'Cryptographic Erasure',
    mechanism: 'Destroys the encryption key protecting ciphertext data.',
    dataState: 'Renders ciphertext inaccessible without rewriting media blocks.',
    verification: 'Depends on strong key management and no surviving key copies.',
  },
  {
    method: 'Device-Level Sanitization',
    mechanism: 'Controller commands (ATA Secure Erase, NVMe Format/Sanitize).',
    dataState: 'Operates at firmware/hardware level across physical blocks.',
    verification: 'Out of scope for browser/user-space sandbox file tools.',
  },
];

export function SecureErasure() {
  return (
    <div>
      <PageHeader
        moduleCode="MOD-E"
        title="Secure Data Erasure"
        description="Controlled, sandbox-restricted erasure environment demonstrating pre-erasure SHA-256 hashing, explicit confirmation, overwrite passes on eligible files only, and post-operation verification."
        statusLabel="Planned · Phase 5"
        statusTone="planned"
      />

      <ModulePhaseBanner
        phase={5}
        moduleName="Secure Data Erasure Engine"
        message="Sandbox-only target validation, erasure preview, controlled overwrite execution, and post-erasure verification will be implemented in Phase 5."
      />

      <div className="mb-6 rounded-[3px] border border-steel-blue bg-deep-fjord p-4 text-xs text-frost-grey">
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-mineral-teal" />
          <div>
            <div className="font-display text-sm font-semibold text-pure-white">
              Strict Safety Boundary — Sandbox Only
            </div>
            <p className="mt-1 leading-relaxed text-frost-grey/90">
              BYTEVAULT never implements full-disk wiping, arbitrary drive formatting, hidden
              destructive operations, or writes against the user&apos;s original storage devices.
              All overwrite demonstrations are strictly confined to{' '}
              <code className="font-mono text-pure-white">backend/storage/sandbox/</code> and
              require explicit user confirmation after preview.
            </p>
          </div>
        </div>
      </div>

      <section className="mb-6 rounded-[3px] border border-border-lab bg-pure-white p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-sm font-semibold text-ink-primary">
            Sandbox Target Selector
          </h2>
          <span className="font-mono text-[11px] text-ink-muted">
            POST /api/erasure/preview · POST /api/erasure/execute
          </span>
        </div>
        <EmptyStatePanel
          icon={ShieldX}
          title="Erasure console not yet active"
          description="Phase 5 enables selecting synthetic files placed explicitly inside backend/storage/sandbox/, previewing pre-erasure SHA-256 digests, confirming overwrite passes, and inspecting verification logs."
          codeHint="SANDBOX BOUNDARY: storage/sandbox/ ONLY"
        />
      </section>

      <section className="rounded-[3px] border border-border-lab bg-pure-white">
        <div className="border-b border-border-lab px-5 py-3.5">
          <h2 className="font-display text-sm font-semibold text-ink-primary">
            Erasure Concepts &amp; Physical Limitations
          </h2>
          <p className="mt-0.5 text-[11px] text-ink-muted">
            Why file overwriting cannot guarantee physical sanitization on modern storage stacks.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-border-lab bg-surface-secondary font-mono text-[10px] uppercase tracking-[0.06em] text-ink-muted">
                <th className="px-4 py-2.5 font-medium">Technique</th>
                <th className="px-4 py-2.5 font-medium">Mechanism</th>
                <th className="px-4 py-2.5 font-medium">Data State</th>
                <th className="px-4 py-2.5 font-medium">Verification / Caveats</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-lab">
              {ERASURE_COMPARISON.map((row) => (
                <tr key={row.method}>
                  <td className="px-4 py-3 font-medium text-deep-fjord">{row.method}</td>
                  <td className="px-4 py-3 text-ink-primary">{row.mechanism}</td>
                  <td className="px-4 py-3 text-ink-muted">{row.dataState}</td>
                  <td className="px-4 py-3 text-ink-muted">{row.verification}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
