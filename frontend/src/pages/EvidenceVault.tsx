import { LockKeyhole } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { ModulePhaseBanner } from '../components/common/ModulePhaseBanner';
import { EmptyStatePanel } from '../components/common/EmptyStatePanel';
import { MetricTile } from '../components/common/MetricTile';
import type { SystemStatusState } from '../hooks/useSystemStatus';

interface EvidenceVaultProps {
  status: SystemStatusState;
}

export function EvidenceVault({ status }: EvidenceVaultProps) {
  const counts = status.overview?.counts;

  return (
    <div>
      <PageHeader
        moduleCode="MOD-F"
        title="Evidence Vault"
        description="Structured evidence manifest records stored in the relational database with SHA-256 digests, timestamps, processing history, and integrity mismatch checks."
        statusLabel="Planned · Phase 6"
        statusTone="planned"
      />

      <ModulePhaseBanner
        phase={6}
        moduleName="Cryptographic Integrity & Evidence Management"
        message="Evidence manifest generation, hash re-verification endpoints, and tampering mismatch alerts will be activated in Phase 6."
      />

      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <MetricTile
          label="Evidence Records"
          value={counts ? counts.evidence_records : '—'}
          subtext="Persisted in evidence_records"
          icon={LockKeyhole}
        />
        <MetricTile
          label="Storage Objects"
          value={counts ? counts.storage_objects : '—'}
          subtext="Tracked object references"
          icon={LockKeyhole}
        />
        <MetricTile
          label="Processing Logs"
          value={counts ? counts.processing_logs : '—'}
          subtext="Persisted operation audit entries"
          icon={LockKeyhole}
        />
      </div>

      <section className="rounded-[3px] border border-border-lab bg-pure-white p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-sm font-semibold text-ink-primary">
            Evidence Manifest Ledger
          </h2>
          <span className="font-mono text-[11px] text-ink-muted">
            GET /api/evidence · POST /api/evidence/{'{evidence_id}'}/verify
          </span>
        </div>
        <EmptyStatePanel
          icon={LockKeyhole}
          title="No evidence manifests recorded"
          description="The database schema for evidence_records and integrity_records is initialized and verified. Actual evidence records will populate automatically as inspection and recovery operations run."
          codeHint="0 RECORDS IN DATABASE"
        />
      </section>
    </div>
  );
}
