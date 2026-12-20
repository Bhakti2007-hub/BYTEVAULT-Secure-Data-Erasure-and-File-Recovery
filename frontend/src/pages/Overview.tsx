import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Database,
  FileSearch,
  HardDrive,
  LockKeyhole,
  RefreshCw,
  ShieldAlert,
  ShieldX,
  Server,
} from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { MetricTile } from '../components/common/MetricTile';
import { StatusBadge } from '../components/common/StatusBadge';
import type { SystemStatusState } from '../hooks/useSystemStatus';

interface OverviewProps {
  status: SystemStatusState;
}

export function Overview({ status }: OverviewProps) {
  const { connection, health, overview, latencyMs, error, refresh } = status;
  const counts = overview?.counts;

  const isOnline = connection === 'online';
  const isChecking = connection === 'checking';

  return (
    <div>
      <PageHeader
        moduleCode="SYS-01"
        title="BYTEVAULT Engineering Overview"
        description="Computing-Based Secure Data Erasure and File Recovery. Live Phase 1 workstation diagnostics, relational database baseline metrics, and module readiness status derived directly from the FastAPI backend."
        statusLabel={
          isChecking ? 'Checking Backend' : isOnline ? 'Phase 1 Active' : 'Backend Unreachable'
        }
        statusTone={isChecking ? 'neutral' : isOnline ? 'active' : 'offline'}
        actions={
          <button
            type="button"
            onClick={refresh}
            disabled={isChecking}
            className="inline-flex items-center gap-2 rounded-[2px] border border-steel-blue bg-deep-fjord px-3.5 py-2 font-mono text-xs font-medium text-pure-white transition-colors hover:bg-steel-blue disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isChecking ? 'animate-spin' : ''}`} />
            Refresh Diagnostics
          </button>
        }
      />

      {/* Offline error state */}
      {connection === 'offline' && (
        <div className="mb-6 rounded-[3px] border border-[#E0B8B8] bg-[#F6E5E5] p-4">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#8F3434]" />
            <div className="min-w-0 text-sm">
              <div className="font-semibold text-[#8F3434]">Backend API connection failed</div>
              <p className="mt-1 text-xs leading-relaxed text-[#6E2828]">
                {error ?? 'Could not reach /api/health or /api/system/overview.'} Start the FastAPI
                backend on <code className="font-mono">http://127.0.0.1:8000</code> and click
                Refresh Diagnostics. No mock metrics are displayed while offline.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Real backend-derived metrics only */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricTile
          label="Inspection Jobs"
          value={counts ? counts.inspection_jobs : '—'}
          subtext={
            counts
              ? `${counts.storage_objects} stored object(s) registered`
              : 'Awaiting live backend response'
          }
          icon={FileSearch}
          tone="dark"
        />
        <MetricTile
          label="Recovery Jobs"
          value={counts ? counts.recovery_jobs : '—'}
          subtext={
            counts
              ? `${counts.recovery_candidates} candidate(s) extracted`
              : 'Awaiting live backend response'
          }
          icon={HardDrive}
        />
        <MetricTile
          label="Evidence Records"
          value={counts ? counts.evidence_records : '—'}
          subtext={
            counts
              ? `${counts.report_records} technical report(s) stored`
              : 'Awaiting live backend response'
          }
          icon={LockKeyhole}
        />
        <MetricTile
          label="Erasure Operations"
          value={counts ? counts.erasure_jobs : '—'}
          subtext="Sandbox-restricted only (Phase 5)"
          icon={ShieldX}
        />
      </div>

      {/* Diagnostics + Storage readiness */}
      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
        <section className="rounded-[3px] border border-border-lab bg-pure-white xl:col-span-2">
          <div className="flex items-center justify-between border-b border-border-lab px-5 py-3.5">
            <div className="flex items-center gap-2">
              <Server className="h-4 w-4 text-steel-blue" strokeWidth={1.75} />
              <h2 className="font-display text-sm font-semibold text-ink-primary">
                Computing Module Readiness Matrix
              </h2>
            </div>
            <span className="font-mono text-[11px] text-ink-muted">
              PHASE {health?.current_phase ?? 1} OF 9
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-border-lab bg-surface-secondary font-mono text-[10px] uppercase tracking-[0.06em] text-ink-muted">
                  <th className="px-4 py-2.5 font-medium">Code</th>
                  <th className="px-4 py-2.5 font-medium">Module</th>
                  <th className="px-4 py-2.5 font-medium">Phase</th>
                  <th className="px-4 py-2.5 font-medium">Status</th>
                  <th className="px-4 py-2.5 text-right font-medium">View</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-lab">
                {overview ? (
                  overview.modules.map((mod) => (
                    <tr key={mod.code} className="transition-colors hover:bg-surface-secondary/70">
                      <td className="px-4 py-3 font-mono font-medium text-deep-fjord">
                        {mod.code}
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-medium text-ink-primary">{mod.name}</div>
                        <div className="mt-0.5 text-[11px] text-ink-muted">{mod.summary}</div>
                      </td>
                      <td className="px-4 py-3 font-mono text-ink-muted">P{mod.planned_phase}</td>
                      <td className="px-4 py-3">
                        <StatusBadge tone={mod.status}>
                          {mod.status === 'active'
                            ? 'Active'
                            : mod.status === 'scaffolded'
                              ? 'Scaffolded'
                              : 'Planned'}
                        </StatusBadge>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Link
                          to={mod.route}
                          className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-steel-blue hover:text-mineral-teal"
                        >
                          Open
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center font-mono text-xs text-ink-muted">
                      {isChecking
                        ? 'Loading module registry from /api/system/overview...'
                        : 'Backend unavailable — module registry could not be loaded.'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* System Health & Storage */}
        <div className="flex flex-col gap-6">
          <section className="rounded-[3px] border border-border-lab bg-pure-white">
            <div className="flex items-center justify-between border-b border-border-lab px-5 py-3.5">
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-steel-blue" strokeWidth={1.75} />
                <h2 className="font-display text-sm font-semibold text-ink-primary">
                  Backend Health Check
                </h2>
              </div>
              <StatusBadge tone={isOnline ? 'online' : isChecking ? 'neutral' : 'offline'}>
                {isOnline ? health?.status.toUpperCase() : isChecking ? 'SYNC' : 'DOWN'}
              </StatusBadge>
            </div>
            <dl className="divide-y divide-border-lab text-xs">
              <div className="flex items-center justify-between px-5 py-2.5">
                <dt className="text-ink-muted">Endpoint</dt>
                <dd className="font-mono text-ink-primary">GET /api/health</dd>
              </div>
              <div className="flex items-center justify-between px-5 py-2.5">
                <dt className="text-ink-muted">Response Latency</dt>
                <dd className="font-mono text-ink-primary">
                  {latencyMs !== null ? `${latencyMs} ms` : '—'}
                </dd>
              </div>
              <div className="flex items-center justify-between px-5 py-2.5">
                <dt className="text-ink-muted">Environment</dt>
                <dd className="font-mono text-ink-primary">{health?.environment ?? '—'}</dd>
              </div>
              <div className="flex items-center justify-between px-5 py-2.5">
                <dt className="text-ink-muted">API Version</dt>
                <dd className="font-mono text-ink-primary">{health?.version ?? '—'}</dd>
              </div>
              <div className="flex items-center justify-between px-5 py-2.5">
                <dt className="text-ink-muted">Database Dialect</dt>
                <dd className="font-mono uppercase text-ink-primary">
                  {health?.database_dialect ?? '—'}
                </dd>
              </div>
              <div className="flex items-center justify-between px-5 py-2.5">
                <dt className="text-ink-muted">DB Connection</dt>
                <dd className="font-mono text-ink-primary">
                  {health ? (health.database_connected ? 'CONNECTED' : 'DISCONNECTED') : '—'}
                </dd>
              </div>
            </dl>
          </section>

          <section className="rounded-[3px] border border-border-lab bg-pure-white">
            <div className="flex items-center justify-between border-b border-border-lab px-5 py-3.5">
              <div className="flex items-center gap-2">
                <Database className="h-4 w-4 text-steel-blue" strokeWidth={1.75} />
                <h2 className="font-display text-sm font-semibold text-ink-primary">
                  Controlled Storage Layout
                </h2>
              </div>
              <span className="font-mono text-[10px] text-ink-muted">LOCAL</span>
            </div>
            <div className="divide-y divide-border-lab">
              {health ? (
                health.storage_directories.map((dir) => (
                  <div
                    key={dir.name}
                    className="flex items-center justify-between px-5 py-2.5 text-xs"
                  >
                    <span className="font-mono text-ink-primary">storage/{dir.name}/</span>
                    <StatusBadge tone={dir.ready && dir.writable ? 'online' : 'offline'}>
                      {dir.ready && dir.writable ? 'Ready' : 'Check'}
                    </StatusBadge>
                  </div>
                ))
              ) : (
                <div className="px-5 py-6 text-center font-mono text-xs text-ink-muted">
                  Waiting for backend storage check.
                </div>
              )}
            </div>
          </section>
        </div>
      </div>

      {/* Recent Processing History (real DB records only) */}
      <section className="mt-6 rounded-[3px] border border-border-lab bg-pure-white">
        <div className="flex items-center justify-between border-b border-border-lab px-5 py-3.5">
          <h2 className="font-display text-sm font-semibold text-ink-primary">
            Recent Processing Activity
          </h2>
          <span className="font-mono text-[11px] text-ink-muted">
            {counts ? `${counts.processing_logs} log record(s)` : '—'}
          </span>
        </div>
        {overview && overview.recent_logs.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-border-lab bg-surface-secondary font-mono text-[10px] uppercase tracking-[0.06em] text-ink-muted">
                  <th className="px-4 py-2.5 font-medium">Timestamp</th>
                  <th className="px-4 py-2.5 font-medium">Module</th>
                  <th className="px-4 py-2.5 font-medium">Operation</th>
                  <th className="px-4 py-2.5 font-medium">Message</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-lab">
                {overview.recent_logs.map((entry) => (
                  <tr key={entry.id}>
                    <td className="whitespace-nowrap px-4 py-2.5 font-mono text-ink-muted">
                      {entry.created_at}
                    </td>
                    <td className="px-4 py-2.5 font-mono text-deep-fjord">{entry.module_name}</td>
                    <td className="px-4 py-2.5 font-mono text-steel-blue">{entry.operation}</td>
                    <td className="px-4 py-2.5 text-ink-primary">{entry.message}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-5 py-8 text-center">
            <p className="font-mono text-xs text-ink-muted">
              No processing jobs have been executed yet. Database baseline is clean (0 records).
            </p>
            <p className="mt-1 text-[11px] text-ink-muted">
              Inspection, carving, erasure, and evidence verification workflows activate progressively
              starting in Phase 2.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
