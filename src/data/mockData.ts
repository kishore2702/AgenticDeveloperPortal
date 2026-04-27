import { Repository, AgentTaskType } from '../types';

export const repositories: Repository[] = [
  { id: '1', name: 'frontend-app', description: 'React dashboard for analytics', language: 'TypeScript', stars: 142, openIssues: 8, lastUpdated: '2026-04-25', branch: 'main', visibility: 'public' },
  { id: '2', name: 'auth-service', description: 'OAuth2 authentication microservice', language: 'Go', stars: 89, openIssues: 3, lastUpdated: '2026-04-26', branch: 'main', visibility: 'private' },
  { id: '3', name: 'data-pipeline', description: 'ETL pipeline for event processing', language: 'Python', stars: 56, openIssues: 12, lastUpdated: '2026-04-20', branch: 'develop', visibility: 'public' },
  { id: '4', name: 'mobile-sdk', description: 'Cross-platform mobile SDK', language: 'Kotlin', stars: 203, openIssues: 5, lastUpdated: '2026-04-24', branch: 'main', visibility: 'public' },
  { id: '5', name: 'infra-terraform', description: 'Infrastructure as code modules', language: 'HCL', stars: 34, openIssues: 1, lastUpdated: '2026-04-22', branch: 'main', visibility: 'private' },
  { id: '6', name: 'ml-models', description: 'Machine learning model training', language: 'Python', stars: 178, openIssues: 7, lastUpdated: '2026-04-23', branch: 'main', visibility: 'public' },
];

export const agentTasks: { type: AgentTaskType; label: string; icon: string }[] = [
  { type: 'create-pr', label: 'Create PR', icon: '🔀' },
  { type: 'refactor', label: 'Refactor Code', icon: '🔧' },
  { type: 'upgrade-deps', label: 'Upgrade Deps', icon: '⬆️' },
  { type: 'run-tests', label: 'Run Tests', icon: '🧪' },
  { type: 'security-scan', label: 'Security Scan', icon: '🛡️' },
  { type: 'view-deps', label: 'View Deps', icon: '📦' },
];

const logTemplates: Record<AgentTaskType, string[]> = {
  'create-pr': ['Analyzing repository...', 'Detecting changes on branch...', 'Generating PR title and description...', 'Creating pull request #42...', 'PR created successfully.'],
  'refactor': ['Scanning codebase for patterns...', 'Identifying refactor candidates...', 'Applying extract-method refactoring...', 'Running linter on modified files...', 'Refactoring complete. 3 files updated.'],
  'upgrade-deps': ['Reading package manifest...', 'Checking for outdated dependencies...', 'Found 5 upgradable packages.', 'Upgrading react 18.2→18.3...', 'All dependencies upgraded.'],
  'run-tests': ['Installing test dependencies...', 'Running unit tests (47 suites)...', 'Suite 12/47: auth.test.ts passed', 'Suite 33/47: api.test.ts passed', '47/47 suites passed. 0 failures.'],
  'security-scan': ['Initializing security scanner...', 'Scanning dependencies for CVEs...', 'Checking for secrets in codebase...', 'Found 1 medium vulnerability in lodash@4.17.20', 'Scan complete. 1 issue found.'],
  'view-deps': ['Parsing dependency tree...', 'Resolving transitive dependencies...', 'Building dependency graph...', 'Found 142 direct, 891 transitive deps.', 'Dependency analysis complete.'],
};

export function getLogsForTask(task: AgentTaskType): string[] {
  return logTemplates[task];
}
