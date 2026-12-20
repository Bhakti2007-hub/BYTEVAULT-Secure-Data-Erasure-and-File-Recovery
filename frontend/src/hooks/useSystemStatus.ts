import { useCallback, useEffect, useState } from 'react';
import { fetchHealth, fetchSystemOverview } from '../services/api';
import type {
  ConnectionState,
  HealthResponse,
  SystemOverviewResponse,
} from '../types/system';

export interface SystemStatusState {
  connection: ConnectionState;
  health: HealthResponse | null;
  overview: SystemOverviewResponse | null;
  latencyMs: number | null;
  error: string | null;
  lastCheckedAt: string | null;
  refresh: () => void;
}

export function useSystemStatus(): SystemStatusState {
  const [connection, setConnection] = useState<ConnectionState>('checking');
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [overview, setOverview] = useState<SystemOverviewResponse | null>(null);
  const [latencyMs, setLatencyMs] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [lastCheckedAt, setLastCheckedAt] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  const refresh = useCallback(() => {
    setTick((n) => n + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    async function load() {
      setConnection('checking');
      setError(null);
      try {
        const [healthRes, overviewRes] = await Promise.all([
          fetchHealth(controller.signal),
          fetchSystemOverview(controller.signal),
        ]);
        if (!active) return;
        setHealth(healthRes.data);
        setOverview(overviewRes.data);
        setLatencyMs(healthRes.latencyMs);
        setConnection('online');
        setLastCheckedAt(new Date().toISOString());
      } catch (err) {
        if (!active || (err instanceof DOMException && err.name === 'AbortError')) return;
        setHealth(null);
        setOverview(null);
        setLatencyMs(null);
        setConnection('offline');
        setError(err instanceof Error ? err.message : 'Unable to reach BYTEVAULT backend API.');
        setLastCheckedAt(new Date().toISOString());
      }
    }

    load();
    return () => {
      active = false;
      controller.abort();
    };
  }, [tick]);

  return { connection, health, overview, latencyMs, error, lastCheckedAt, refresh };
}
