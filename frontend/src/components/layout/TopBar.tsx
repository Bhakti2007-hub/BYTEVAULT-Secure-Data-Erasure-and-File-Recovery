import { Menu, RefreshCw, ExternalLink } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { NAV_ITEMS } from './navigation';
import { StatusBadge } from '../common/StatusBadge';
import { SWAGGER_DOCS_URL } from '../../services/api';
import type { ConnectionState } from '../../types/system';

interface TopBarProps {
  onOpenMenu: () => void;
  connection: ConnectionState;
  latencyMs: number | null;
  dbConnected: boolean;
  onRefresh: () => void;
}

export function TopBar({
  onOpenMenu,
  connection,
  latencyMs,
  dbConnected,
  onRefresh,
}: TopBarProps) {
  const { pathname } = useLocation();
  const activeItem =
    NAV_ITEMS.find((item) =>
      item.to === '/' ? pathname === '/' : pathname.startsWith(item.to),
    ) ?? NAV_ITEMS[0];

  const badgeTone =
    connection === 'online' ? 'online' : connection === 'offline' ? 'offline' : 'neutral';
  const badgeText =
    connection === 'online'
      ? `API Online${latencyMs !== null ? ` · ${latencyMs} ms` : ''}`
      : connection === 'offline'
        ? 'API Offline'
        : 'Checking API';

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-border-lab bg-pure-white px-4 sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMenu}
          className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-border-lab text-ink-primary hover:bg-surface-secondary lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-4 w-4" />
        </button>

        <div className="flex min-w-0 items-center gap-2 font-mono text-xs">
          <span className="hidden font-semibold tracking-[0.06em] text-steel-blue sm:inline">
            BYTEVAULT
          </span>
          <span className="hidden text-frost-grey sm:inline">/</span>
          <span className="truncate font-sans text-sm font-medium text-ink-primary">
            {activeItem.label}
          </span>
          <span className="hidden rounded-[2px] border border-border-lab bg-surface-secondary px-1.5 py-0.5 text-[10px] text-ink-muted md:inline">
            {activeItem.code}
          </span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <StatusBadge tone={badgeTone}>{badgeText}</StatusBadge>

        {connection === 'online' && (
          <span className="hidden items-center rounded-[2px] border border-border-lab bg-surface-secondary px-2 py-0.5 font-mono text-[11px] text-ink-muted md:inline-flex">
            DB: {dbConnected ? 'READY' : 'ERROR'}
          </span>
        )}

        <button
          type="button"
          onClick={onRefresh}
          disabled={connection === 'checking'}
          className="inline-flex h-8 items-center gap-1.5 rounded-[2px] border border-border-lab bg-pure-white px-2.5 font-mono text-[11px] font-medium text-ink-primary transition-colors hover:border-mineral-teal hover:text-steel-blue disabled:opacity-50"
          title="Refresh backend health status"
        >
          <RefreshCw
            className={`h-3.5 w-3.5 ${connection === 'checking' ? 'animate-spin' : ''}`}
          />
          <span className="hidden sm:inline">Sync</span>
        </button>

        <a
          href={SWAGGER_DOCS_URL}
          target="_blank"
          rel="noreferrer"
          className="hidden h-8 items-center gap-1.5 rounded-[2px] border border-steel-blue bg-deep-fjord px-2.5 font-mono text-[11px] font-medium text-pure-white transition-colors hover:bg-steel-blue sm:inline-flex"
        >
          <span>/docs</span>
          <ExternalLink className="h-3 w-3 text-frost-grey" />
        </a>
      </div>
    </header>
  );
}
