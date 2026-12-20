export interface StorageDirectoryStatus {
  name: string;
  ready: boolean;
  writable: boolean;
}

export interface HealthResponse {
  status: 'ok' | 'degraded';
  app_name: string;
  app_title: string;
  version: string;
  environment: string;
  current_phase: number;
  timestamp_utc: string;
  database_connected: boolean;
  database_dialect: string;
  storage_directories: StorageDirectoryStatus[];
  disclaimer: string;
}

export interface ModuleReadiness {
  code: string;
  name: string;
  route: string;
  planned_phase: number;
  status: 'active' | 'scaffolded' | 'planned';
  summary: string;
}

export interface OverviewCounts {
  storage_objects: number;
  inspection_jobs: number;
  binary_analysis_results: number;
  file_signatures: number;
  recovery_jobs: number;
  recovery_candidates: number;
  filesystem_analyses: number;
  erasure_jobs: number;
  evidence_records: number;
  report_records: number;
  processing_logs: number;
}

export interface RecentLogEntry {
  id: string;
  module_name: string;
  operation: string;
  level: string;
  message: string;
  created_at: string;
}

export interface SystemOverviewResponse {
  app_name: string;
  app_title: string;
  version: string;
  current_phase: number;
  database_connected: boolean;
  database_dialect: string;
  counts: OverviewCounts;
  modules: ModuleReadiness[];
  recent_logs: RecentLogEntry[];
  generated_at_utc: string;
  disclaimer: string;
}

export type ConnectionState = 'checking' | 'online' | 'offline';
