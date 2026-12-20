import type { HealthResponse, SystemOverviewResponse } from '../types/system';

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') ?? '';

export const SWAGGER_DOCS_URL = API_BASE ? `${API_BASE}/docs` : 'http://127.0.0.1:8000/docs';

async function requestJson<T>(path: string, signal?: AbortSignal): Promise<{ data: T; latencyMs: number }> {
  const started = performance.now();
  const response = await fetch(`${API_BASE}${path}`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });
  const latencyMs = Math.round((performance.now() - started) * 10) / 10;

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} while requesting ${path}`);
  }

  const data = (await response.json()) as T;
  return { data, latencyMs };
}

export async function fetchHealth(signal?: AbortSignal) {
  return requestJson<HealthResponse>('/api/health', signal);
}

export async function fetchSystemOverview(signal?: AbortSignal) {
  return requestJson<SystemOverviewResponse>('/api/system/overview', signal);
}
