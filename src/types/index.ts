export interface Repository {
  id: string;
  name: string;
  description: string;
  language: string;
  stars: number;
  openIssues: number;
  lastUpdated: string;
  branch: string;
  visibility: 'public' | 'private';
}

export type AgentTaskType =
  | 'create-pr'
  | 'refactor'
  | 'upgrade-deps'
  | 'run-tests'
  | 'security-scan'
  | 'view-deps';

export type AgentStatus = 'pending' | 'running' | 'success' | 'failure';

export interface AgentLogEntry {
  timestamp: string;
  message: string;
}

export interface AgentExecution {
  id: string;
  repoId: string;
  task: AgentTaskType;
  status: AgentStatus;
  logs: AgentLogEntry[];
  startedAt: string;
}
