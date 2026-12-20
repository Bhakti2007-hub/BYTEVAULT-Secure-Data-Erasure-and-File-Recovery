import { Binary } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { ModulePhaseBanner } from '../components/common/ModulePhaseBanner';
import { EmptyStatePanel } from '../components/common/EmptyStatePanel';

const PARSER_METHODS = [
  { signature: 'detect(header: bytes) -> bool', purpose: 'Matches magic bytes against signature rules.' },
  { signature: 'validate(stream) -> ValidationResult', purpose: 'Checks structural markers and integrity boundaries.' },
  { signature: 'extract_metadata(stream) -> dict', purpose: 'Reads supported header fields safely.' },
  { signature: 'get_format() -> str', purpose: 'Returns canonical format identifier.' },
  { signature: 'get_version() -> str', purpose: 'Reports parser implementation version.' },
];

const PLANNED_FORMATS = [
  { name: 'PNG', ext: '.png', magic: '89 50 4E 47 0D 0A 1A 0A', scope: 'Header + IEND structural check' },
  { name: 'JPEG', ext: '.jpg', magic: 'FF D8 FF', scope: 'SOI/EOI marker detection' },
  { name: 'PDF', ext: '.pdf', magic: '25 50 44 46 2D', scope: 'Header & %%EOF marker scan' },
  { name: 'ZIP', ext: '.zip', magic: '50 4B 03 04', scope: 'Local header / EOCD record' },
  { name: 'MP4', ext: '.mp4', magic: '66 74 79 70 (offset 4)', scope: 'ISO BMFF ftyp box inspection' },
  { name: 'Office XML', ext: '.docx / .xlsx', magic: '50 4B 03 04', scope: 'Container inspection subset' },
];

export function BinaryLaboratory() {
  return (
    <div>
      <PageHeader
        moduleCode="MOD-B"
        title="Binary Laboratory"
        description="Safe binary reader with synchronized hexadecimal and ASCII views, modular file-signature registry matching, structural marker inspection, and extension mismatch warnings."
        statusLabel="Scaffolded · Phase 2"
        statusTone="scaffolded"
      />

      <ModulePhaseBanner
        phase={2}
        moduleName="Binary Analysis & Signature Engine"
        message="The modular parser interface, hex/ASCII viewer endpoint, and initial signature registry will be built and unit-tested in Phase 2."
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Hex viewer frame */}
        <section className="rounded-[3px] border border-border-lab bg-pure-white xl:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-steel-blue bg-deep-fjord px-4 py-2.5 text-frost-grey">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.06em]">
              Hex / ASCII Inspection Frame
            </span>
            <span className="font-mono text-[10px] text-frost-grey/75">
              OFFSET · 00 01 02 03 04 05 06 07 08 09 0A 0B 0C 0D 0E 0F · ASCII
            </span>
          </div>
          <div className="p-5">
            <EmptyStatePanel
              icon={Binary}
              title="No binary buffer loaded"
              description="Phase 2 connects this workstation pane to POST /api/binary/analyze so real uploaded bytes render in bounded offset windows alongside matched header signatures and ASCII previews."
              codeHint="GET /api/binary/signatures · POST /api/binary/analyze"
            />
          </div>
        </section>

        {/* Parser interface */}
        <section className="rounded-[3px] border border-border-lab bg-pure-white">
          <div className="border-b border-border-lab px-5 py-3.5">
            <h2 className="font-display text-sm font-semibold text-ink-primary">
              Modular Parser Contract
            </h2>
            <p className="mt-0.5 text-[11px] text-ink-muted">
              New formats plug in without modifying the engine core.
            </p>
          </div>
          <ul className="divide-y divide-border-lab">
            {PARSER_METHODS.map((m) => (
              <li key={m.signature} className="px-5 py-3">
                <code className="block break-all font-mono text-[11px] font-medium text-deep-fjord">
                  {m.signature}
                </code>
                <span className="mt-1 block text-[11px] text-ink-muted">{m.purpose}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Planned signature registry */}
      <section className="mt-6 rounded-[3px] border border-border-lab bg-pure-white">
        <div className="flex items-center justify-between border-b border-border-lab px-5 py-3.5">
          <h2 className="font-display text-sm font-semibold text-ink-primary">
            Planned Initial Format Registry
          </h2>
          <span className="font-mono text-[10px] text-ink-muted">
            NOT UNIVERSAL — EXPLICIT SCOPE
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-border-lab bg-surface-secondary font-mono text-[10px] uppercase tracking-[0.06em] text-ink-muted">
                <th className="px-4 py-2.5 font-medium">Format</th>
                <th className="px-4 py-2.5 font-medium">Extension</th>
                <th className="px-4 py-2.5 font-medium">Magic Bytes (Reference)</th>
                <th className="px-4 py-2.5 font-medium">Planned Validation Scope</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-lab">
              {PLANNED_FORMATS.map((fmt) => (
                <tr key={fmt.name}>
                  <td className="px-4 py-2.5 font-medium text-ink-primary">{fmt.name}</td>
                  <td className="px-4 py-2.5 font-mono text-ink-muted">{fmt.ext}</td>
                  <td className="px-4 py-2.5 font-mono text-deep-fjord">{fmt.magic}</td>
                  <td className="px-4 py-2.5 text-ink-muted">{fmt.scope}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
