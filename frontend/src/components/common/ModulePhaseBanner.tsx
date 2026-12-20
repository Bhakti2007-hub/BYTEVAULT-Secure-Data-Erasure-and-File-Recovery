import React from 'react';
import { Info } from 'lucide-react';

interface ModulePhaseBannerProps {
  phase: number;
  moduleName: string;
  message: string;
  children?: React.ReactNode;
}

export function ModulePhaseBanner({
  phase,
  moduleName,
  message,
  children,
}: ModulePhaseBannerProps) {
  return (
    <div className="mb-6 flex flex-col gap-3 rounded-[3px] border border-mineral-teal/40 bg-surface-secondary px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-[2px] bg-steel-blue text-pure-white">
          <Info className="h-3.5 w-3.5" strokeWidth={2} />
        </div>
        <div className="text-sm leading-relaxed text-ink-primary">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.04em] text-steel-blue">
            Scheduled for Phase {phase}
          </span>
          <span className="mx-2 text-frost-grey">|</span>
          <span className="font-medium">{moduleName}:</span>{' '}
          <span className="text-ink-muted">{message}</span>
        </div>
      </div>
      {children && <div className="shrink-0 pl-9 sm:pl-0">{children}</div>}
    </div>
  );
}
