import type { LucideIcon } from 'lucide-react';

interface EmptyStatePanelProps {
  icon: LucideIcon;
  title: string;
  description: string;
  codeHint?: string;
}

export function EmptyStatePanel({
  icon: Icon,
  title,
  description,
  codeHint,
}: EmptyStatePanelProps) {
  return (
    <div className="lab-grid-surface flex flex-col items-center justify-center rounded-[3px] border border-dashed border-frost-grey px-6 py-12 text-center">
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-[3px] border border-border-lab bg-pure-white text-steel-blue">
        <Icon className="h-5 w-5" strokeWidth={1.75} />
      </div>
      <h3 className="font-display text-sm font-semibold text-ink-primary">{title}</h3>
      <p className="mt-1.5 max-w-md text-xs leading-relaxed text-ink-muted">{description}</p>
      {codeHint && (
        <div className="mt-4 rounded-[2px] border border-border-lab bg-pure-white px-3 py-1 font-mono text-[11px] text-steel-blue">
          {codeHint}
        </div>
      )}
    </div>
  );
}
