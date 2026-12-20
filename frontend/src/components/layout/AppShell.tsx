import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import type { SystemStatusState } from '../../hooks/useSystemStatus';

interface AppShellProps {
  status: SystemStatusState;
  children: React.ReactNode;
}

export function AppShell({ status, children }: AppShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-screen bg-arctic-white text-ink-primary">
      <Sidebar
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        connection={status.connection}
        currentPhase={status.health?.current_phase ?? 1}
        version={status.health?.version ?? '0.1.0'}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          onOpenMenu={() => setMenuOpen(true)}
          connection={status.connection}
          latencyMs={status.latencyMs}
          dbConnected={status.health?.database_connected ?? false}
          onRefresh={status.refresh}
        />

        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
          >
            {children}
          </motion.div>
        </main>

        <footer className="border-t border-border-lab bg-surface-secondary px-4 py-3 text-[11px] text-ink-muted sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <span>
              <strong className="font-medium text-ink-primary">BYTEVAULT</strong> — Computing-Based
              Secure Data Erasure and File Recovery
            </span>
            <span className="font-mono text-[10px]">
              Independent implementation inspired by SIH26149 · Not an official NTRO product
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
