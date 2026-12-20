import { ExternalLink, ShieldAlert } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { StatusBadge } from '../components/common/StatusBadge';
import { SWAGGER_DOCS_URL } from '../services/api';

const ARCHITECTURE_LAYERS = [
  { layer: '01', name: 'API Layer', note: 'FastAPI REST routes, Pydantic validation, Swagger /docs.' },
  { layer: '02', name: 'Input Validation & Security', note: 'Filename sanitization, size bounds, sandbox boundary enforcement.' },
  { layer: '03', name: 'Storage Inspection Engine', note: 'Metadata extraction, extension cross-check, SHA-256 hashing (Phase 2).' },
  { layer: '04', name: 'Binary Analysis & Signature Registry', note: 'Hex/ASCII viewer and modular parser interface (Phase 2).' },
  { layer: '05', name: 'File Recovery Engine', note: 'Chunk-based scanning and signature carving (Phase 3).' },
  { layer: '06', name: 'File-System Analysis Engine', note: 'Read-only inspection of supported file systems (Phase 4).' },
  { layer: '07', name: 'Secure Erasure Engine', note: 'Sandbox-only controlled overwrites and verification (Phase 5).' },
  { layer: '08', name: 'Cryptographic Integrity & Evidence', note: 'Manifest tracking and SHA-256 mismatch checks (Phase 6).' },
  { layer: '09', name: 'Reporting & Persistence Layer', note: 'JSON/CSV reports, SQLAlchemy ORM (SQLite / PostgreSQL-compatible).' },
];

const ROADMAP = [
  { phase: 1, title: 'Foundation and Product Interface', state: 'active' as const },
  { phase: 2, title: 'Storage Inspection and Binary Analysis', state: 'planned' as const },
  { phase: 3, title: 'File Recovery Engine', state: 'planned' as const },
  { phase: 4, title: 'File-System Analysis', state: 'planned' as const },
  { phase: 5, title: 'Secure Data Erasure', state: 'planned' as const },
  { phase: 6, title: 'Evidence and Integrity', state: 'planned' as const },
  { phase: 7, title: 'Reporting and Analytics', state: 'planned' as const },
  { phase: 8, title: 'Integration and Testing', state: 'planned' as const },
  { phase: 9, title: 'Documentation and Finalization', state: 'planned' as const },
];

const PALETTE = [
  { name: 'Deep Fjord', hex: '#101F2A', role: 'Primary dark surfaces & navigation' },
  { name: 'Steel Blue', hex: '#244454', role: 'Secondary surfaces & panels' },
  { name: 'Mineral Teal', hex: '#5C8992', role: 'Active states & selected elements' },
  { name: 'Frost Grey', hex: '#B8C9C5', role: 'Secondary highlights & accents' },
  { name: 'Arctic White', hex: '#EAF0EC', role: 'Main light work surfaces' },
];

export function Documentation() {
  return (
    <div>
      <PageHeader
        moduleCode="DOC-01"
        title="System Documentation"
        description="Architecture specification, development roadmap, visual design system, and safety limitations for BYTEVAULT — Computing-Based Secure Data Erasure and File Recovery."
        statusLabel="Phase 1 Baseline"
        statusTone="active"
        actions={
          <a
            href={SWAGGER_DOCS_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-[2px] border border-steel-blue bg-deep-fjord px-3.5 py-2 font-mono text-xs font-medium text-pure-white transition-colors hover:bg-steel-blue"
          >
            Open FastAPI /docs
            <ExternalLink className="h-3.5 w-3.5 text-frost-grey" />
          </a>
        }
      />

      {/* Disclaimer */}
      <div className="mb-6 flex items-start gap-3 rounded-[3px] border border-mineral-teal/50 bg-surface-secondary p-4 text-xs leading-relaxed text-ink-primary">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-steel-blue" />
        <div>
          <strong>Independent Project Disclaimer:</strong> BYTEVAULT is an independent software
          engineering implementation inspired by published problem statement{' '}
          <code className="font-mono font-medium">SIH26149</code> (Integrated Secure Data Erasure
          &amp; Advanced File Recovery), associated with the National Technical Research Organisation
          (NTRO). BYTEVAULT is <strong>not</strong> an official NTRO product, an official SIH
          solution, or an endorsed implementation.
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Architecture layers */}
        <section className="rounded-[3px] border border-border-lab bg-pure-white xl:col-span-2">
          <div className="border-b border-border-lab px-5 py-3.5">
            <h2 className="font-display text-sm font-semibold text-ink-primary">
              Modular Architecture Layers
            </h2>
          </div>
          <ol className="divide-y divide-border-lab">
            {ARCHITECTURE_LAYERS.map((item) => (
              <li key={item.layer} className="flex items-start gap-4 px-5 py-3 text-xs">
                <span className="font-mono font-semibold text-mineral-teal">{item.layer}</span>
                <div>
                  <div className="font-semibold text-ink-primary">{item.name}</div>
                  <div className="mt-0.5 text-ink-muted">{item.note}</div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Roadmap */}
        <section className="rounded-[3px] border border-border-lab bg-pure-white">
          <div className="border-b border-border-lab px-5 py-3.5">
            <h2 className="font-display text-sm font-semibold text-ink-primary">
              Nine-Phase Roadmap
            </h2>
          </div>
          <ul className="divide-y divide-border-lab">
            {ROADMAP.map((step) => (
              <li
                key={step.phase}
                className="flex items-center justify-between gap-2 px-5 py-2.5 text-xs"
              >
                <div className="min-w-0">
                  <span className="mr-2 font-mono text-steel-blue">P{step.phase}</span>
                  <span className="text-ink-primary">{step.title}</span>
                </div>
                <StatusBadge tone={step.state}>
                  {step.state === 'active' ? 'Active' : 'Pending'}
                </StatusBadge>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Arctic Data Lab Palette */}
      <section className="mt-6 rounded-[3px] border border-border-lab bg-pure-white">
        <div className="border-b border-border-lab px-5 py-3.5">
          <h2 className="font-display text-sm font-semibold text-ink-primary">
            Visual Identity — Arctic Data Lab
          </h2>
          <p className="mt-0.5 text-[11px] text-ink-muted">
            Typography: Space Grotesk (headings), IBM Plex Sans (interface), IBM Plex Mono (hex,
            hashes, offsets, identifiers).
          </p>
        </div>
        <div className="grid grid-cols-1 divide-y divide-border-lab sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5">
          {PALETTE.map((swatch) => (
            <div key={swatch.hex} className="p-4">
              <div
                className="mb-2.5 h-10 w-full rounded-[2px] border border-border-lab"
                style={{ backgroundColor: swatch.hex }}
              />
              <div className="text-xs font-semibold text-ink-primary">{swatch.name}</div>
              <div className="font-mono text-[11px] text-steel-blue">{swatch.hex}</div>
              <div className="mt-1 text-[11px] text-ink-muted">{swatch.role}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
