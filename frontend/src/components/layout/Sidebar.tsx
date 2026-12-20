import { NavLink } from 'react-router-dom';
import { X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { NAV_GROUPS, NAV_ITEMS } from './navigation';
import type { ConnectionState } from '../../types/system';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  connection: ConnectionState;
  currentPhase: number;
  version: string;
}

export function Sidebar({
  isOpen,
  onClose,
  connection,
  currentPhase,
  version,
}: SidebarProps) {
  const statusDot =
    connection === 'online'
      ? 'bg-[#66B09A]'
      : connection === 'offline'
        ? 'bg-[#C96B6B]'
        : 'bg-[#B8C9C5]';

  const statusText =
    connection === 'online'
      ? 'API Connected'
      : connection === 'offline'
        ? 'API Offline'
        : 'Checking API';

  const content = (
    <div className="flex h-full flex-col bg-deep-fjord text-pure-white">
      {/* Brand header */}
      <div className="flex items-start justify-between gap-2 border-b border-steel-blue/70 px-4 py-4">
        <NavLink to="/" onClick={onClose} className="flex items-center gap-3">
          <BrandMark className="h-8 w-8 shrink-0" />
          <div className="min-w-0">
            <div className="font-display text-base font-bold tracking-[0.06em] text-pure-white">
              BYTEVAULT
            </div>
            <div className="truncate font-mono text-[10px] tracking-[0.03em] text-frost-grey/80">
              ARCTIC DATA LAB
            </div>
          </div>
        </NavLink>
        <button
          type="button"
          onClick={onClose}
          className="rounded-[2px] p-1 text-frost-grey hover:bg-steel-blue hover:text-pure-white lg:hidden"
          aria-label="Close navigation menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Exact official title */}
      <div className="border-b border-steel-blue/50 bg-[#0D1A23] px-4 py-2.5">
        <p className="text-[11px] leading-snug text-frost-grey/90">
          Computing-Based Secure Data Erasure and File Recovery
        </p>
      </div>

      {/* Navigation groups */}
      <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Primary navigation">
        {NAV_GROUPS.map((group) => {
          const items = NAV_ITEMS.filter((item) => item.group === group.id);
          return (
            <div key={group.id} className="mb-5 last:mb-0">
              <div className="mb-2 px-2 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-frost-grey/60">
                {group.label}
              </div>
              <ul className="space-y-0.5">
                {items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        end={item.to === '/'}
                        onClick={onClose}
                        className={({ isActive }) =>
                          `group flex items-center justify-between gap-2 rounded-[2px] border-l-2 px-2.5 py-2 text-[13px] transition-colors ${
                            isActive
                              ? 'border-mineral-teal bg-steel-blue/80 font-medium text-pure-white'
                              : 'border-transparent text-frost-grey/90 hover:bg-steel-blue/35 hover:text-pure-white'
                          }`
                        }
                      >
                        {({ isActive }) => (
                          <>
                            <span className="flex min-w-0 items-center gap-2.5">
                              <Icon
                                className={`h-4 w-4 shrink-0 ${
                                  isActive
                                    ? 'text-mineral-teal'
                                    : 'text-frost-grey/70 group-hover:text-frost-grey'
                                }`}
                                strokeWidth={1.75}
                              />
                              <span className="truncate">{item.label}</span>
                            </span>
                            <span
                              className={`shrink-0 font-mono text-[10px] tracking-[0.04em] ${
                                isActive ? 'text-frost-grey' : 'text-frost-grey/50'
                              }`}
                            >
                              {item.code}
                            </span>
                          </>
                        )}
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>

      {/* Footer status */}
      <div className="border-t border-steel-blue/70 bg-[#0D1A23] px-4 py-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className={`h-2 w-2 rounded-full ${statusDot}`} aria-hidden="true" />
            <span className="font-mono text-[11px] text-frost-grey">{statusText}</span>
          </div>
          <span className="rounded-[2px] border border-steel-blue px-1.5 py-0.5 font-mono text-[10px] text-frost-grey/80">
            P{currentPhase}
          </span>
        </div>
        <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-frost-grey/60">
          <span>REF: SIH26149</span>
          <span>v{version}</span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent rail */}
      <aside className="hidden h-screen w-[264px] shrink-0 border-r border-steel-blue lg:sticky lg:top-0 lg:block">
        {content}
      </aside>

      {/* Mobile / tablet drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-deep-fjord/60"
            onClick={onClose}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full w-[264px] max-w-[82vw] border-r border-steel-blue">
            {content}
          </aside>
        </div>
      )}
    </>
  );
}
