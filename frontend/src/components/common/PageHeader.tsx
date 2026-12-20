import React from 'react';
import { StatusBadge, type BadgeTone } from './StatusBadge';

interface PageHeaderProps {
  moduleCode: string;
  title: string;
  description: string;
  statusLabel: string;
  statusTone: BadgeTone;
  actions?: React.ReactNode;
}

export function PageHeader({
  moduleCode,
  title,
  description,
  statusLabel,
  statusTone,
  actions,
}: PageHeaderProps) {
  return (
    <div className="mb-6 flex flex-col gap-4 border-b border-border-lab pb-5 lg:flex-row lg:items-end lg:justify-between">
      <div className="min-w-0">
        <div className="mb-2 flex flex-wrap items-center gap-2.5">
          <span className="inline-block rounded-[2px] bg-deep-fjord px-2 py-0.5 font-mono text-[11px] font-medium tracking-[0.08em] text-frost-grey">
            {moduleCode}
          </span>
          <StatusBadge tone={statusTone}>{statusLabel}</StatusBadge>
        </div>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-ink-primary sm:text-[26px]">
          {title}
        </h1>
        <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-ink-muted">{description}</p>
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}
