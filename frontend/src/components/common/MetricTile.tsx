import type { LucideIcon } from 'lucide-react';

interface MetricTileProps {
  label: string;
  value: string | number;
  subtext?: string;
  icon: LucideIcon;
  tone?: 'default' | 'dark';
}

export function MetricTile({
  label,
  value,
  subtext,
  icon: Icon,
  tone = 'default',
}: MetricTileProps) {
  const isDark = tone === 'dark';

  return (
    <div
      className={`rounded-[3px] border p-4 transition-colors ${
        isDark
          ? 'border-steel-blue bg-deep-fjord text-pure-white'
          : 'border-border-lab bg-pure-white text-ink-primary hover:border-frost-grey'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={`font-mono text-[11px] font-medium uppercase tracking-[0.06em] ${
            isDark ? 'text-frost-grey' : 'text-ink-muted'
          }`}
        >
          {label}
        </span>
        <Icon
          className={`h-4 w-4 shrink-0 ${isDark ? 'text-mineral-teal' : 'text-steel-blue'}`}
          strokeWidth={1.75}
        />
      </div>
      <div
        className={`mt-2.5 font-mono text-2xl font-semibold tracking-tight ${
          isDark ? 'text-pure-white' : 'text-deep-fjord'
        }`}
      >
        {value}
      </div>
      {subtext && (
        <div className={`mt-1 text-xs ${isDark ? 'text-frost-grey/80' : 'text-ink-muted'}`}>
          {subtext}
        </div>
      )}
    </div>
  );
}
