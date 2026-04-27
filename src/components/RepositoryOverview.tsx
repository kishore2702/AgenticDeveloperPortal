import { Repository, AgentTaskType } from '../types';
import { agentTasks } from '../data/mockData';

export default function RepositoryOverview({
  repo,
  onRunTask,
  running,
}: {
  repo: Repository;
  onRunTask: (task: AgentTaskType) => void;
  running: boolean;
}) {
  return (
    <div className="repo-overview">
      <div className="overview-header">
        <h2>{repo.name}</h2>
        <span className={`visibility-badge ${repo.visibility}`}>{repo.visibility}</span>
      </div>
      <p className="repo-desc">{repo.description}</p>

      <div className="insights-grid">
        <div className="insight-card">
          <span className="insight-label">Language</span>
          <span className="insight-value">{repo.language}</span>
        </div>
        <div className="insight-card">
          <span className="insight-label">Branch</span>
          <span className="insight-value">{repo.branch}</span>
        </div>
        <div className="insight-card">
          <span className="insight-label">Stars</span>
          <span className="insight-value">{repo.stars}</span>
        </div>
        <div className="insight-card">
          <span className="insight-label">Open Issues</span>
          <span className="insight-value">{repo.openIssues}</span>
        </div>
        <div className="insight-card">
          <span className="insight-label">Last Updated</span>
          <span className="insight-value">{repo.lastUpdated}</span>
        </div>
      </div>

      <h3>Run Agent Task</h3>
      <div className="task-grid">
        {agentTasks.map((t) => (
          <button
            key={t.type}
            className="task-btn"
            disabled={running}
            onClick={() => onRunTask(t.type)}
          >
            <span className="task-icon">{t.icon}</span>
            <span>{t.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
