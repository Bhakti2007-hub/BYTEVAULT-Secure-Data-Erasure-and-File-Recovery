import { FolderTree, Shield } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { ModulePhaseBanner } from '../components/common/ModulePhaseBanner';
import { EmptyStatePanel } from '../components/common/EmptyStatePanel';

const FS_SCOPE = [
  { area: 'Partition Table', detail: 'MBR / boot-sector inspection where present in uploaded image.' },
  { area: 'Boot Sector & BPB', detail: 'Sector size, cluster geometry, reserved sectors, and volume label.' },
  { area: 'Directory Structures', detail: 'Read-only traversal of root and subdirectory entries.' },
  { area: 'Allocation Metadata', detail: 'FAT chain or allocation summary within supported subset.' },
];

export function FileSystemExplorer() {
  return (
    <div>
      <PageHeader
        moduleCode="MOD-D"
        title="File-System Explorer"
        description="Read-only inspection layer for supported file-system images (starting with FAT32 or a documented NTFS subset). Extracts boot-sector fields, directory metadata, and allocation state without mounting host devices."
        statusLabel="Planned · Phase 4"
        statusTone="planned"
      />

      <ModulePhaseBanner
        phase={4}
        moduleName="File-System Analysis"
        message="Modular read-only file-system parsing (starting with FAT32) and directory/allocation views will be implemented in Phase 4."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section className="rounded-[3px] border border-border-lab bg-pure-white p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-sm font-semibold text-ink-primary">
              Image Structure Inspector
            </h2>
            <span className="font-mono text-[11px] text-ink-muted">POST /api/filesystem/analyze</span>
          </div>
          <EmptyStatePanel
            icon={FolderTree}
            title="No file-system image analyzed"
            description="Upload a supported synthetic disk image in Phase 4 to inspect partition headers, boot-sector metadata, directory entries, and allocation tables strictly in read-only mode."
            codeHint="READ-ONLY ACCESS · HOST DEVICES NEVER MOUNTED"
          />
        </section>

        <section className="rounded-[3px] border border-border-lab bg-pure-white">
          <div className="border-b border-border-lab px-5 py-3.5">
            <h2 className="font-display text-sm font-semibold text-ink-primary">
              Planned Parser Scope
            </h2>
          </div>
          <ul className="divide-y divide-border-lab">
            {FS_SCOPE.map((item) => (
              <li key={item.area} className="px-5 py-3">
                <div className="text-xs font-semibold text-ink-primary">{item.area}</div>
                <p className="mt-0.5 text-[11px] leading-relaxed text-ink-muted">{item.detail}</p>
              </li>
            ))}
          </ul>
          <div className="border-t border-border-lab bg-surface-secondary px-5 py-3 text-[11px] text-ink-muted">
            <div className="flex items-start gap-2">
              <Shield className="mt-0.5 h-3.5 w-3.5 shrink-0 text-steel-blue" />
              <span>
                Unsupported file-system extensions and structures will be reported explicitly rather
                than silently skipped.
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
