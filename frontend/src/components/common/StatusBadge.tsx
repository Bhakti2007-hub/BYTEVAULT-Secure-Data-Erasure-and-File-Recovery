import React from 'react';

export type BadgeTone = 'active' | 'scaffolded' | 'planned' | 'online' | 'offline' | 'neutral';

interface StatusBadgeProps {
  tone: BadgeTone;
  children: React.ReactNode;
  className?: string;
}

const TONE_STYLES: Record<BadgeTone, string> = {
  active: 'bg-[#E2EFEA] text-[#2D6A5B] border-[#B6D4C9]',
  online: 'bg-[#E2EFEA] text-[#2D6A5B] border-[#B6D4C9]',
  scaffolded: 'bg-[#E8F0F2] text-[#244454] border-[#B8C9C5]',
  planned: 'bg-[#F4F7F5] text-[#718087] border-[#D8E2DF]',
  offline: 'bg-[#F6E5E5] text-[#8F3434] border-[#E0B8B8]',
  neutral: 'bg-[#F4F7F5] text-[#202B32] border-[#D8E2DF]',
};

const DOT_STYLES: Record<BadgeTone, string> = {
  active: 'bg-[#2D6A5B]',
  online: 'bg-[#2D6A5B]',
  scaffolded: 'bg-[#5C8992]',
  planned: 'bg-[#94A5AA]',
  offline: 'bg-[#8F3434]',
  neutral: 'bg-[#5C8992]',
};

export function StatusBadge({ tone, children, className = '' }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[2px] border px-2 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.04em] ${TONE_STYLES[tone]} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${DOT_STYLES[tone]}`} aria-hidden="true" />
      {children}
    </span>
  );
}
