import { useState, useCallback } from 'react';
import { Repository, AgentExecution, AgentLogEntry, AgentStatus, AgentTaskType } from './types';
import { repositories } from './data/mockData';
import RepositoryList from './components/RepositoryList';
import RepositoryOverview from './components/RepositoryOverview';
import AgentExecutionPanel from './components/AgentExecutionPanel';
import './App.css';

export default function App() {
  const [selectedRepo, setSelectedRepo] = useState<Repository | null>(null);
  const [execution, setExecution] = useState<AgentExecution | null>(null);

  const handleRunTask = (task: AgentTaskType) => {
    if (!selectedRepo) return;
    setExecution({
      id: crypto.randomUUID(),
      repoId: selectedRepo.id,
      task,
      status: 'pending',
      logs: [],
      startedAt: new Date().toISOString(),
    });
  };

  const handleStatusChange = useCallback(
    (id: string, status: AgentStatus, logs: AgentLogEntry[]) => {
      setExecution((prev) => (prev?.id === id ? { ...prev, status, logs } : prev));
    },
    []
  );

  const handleRetry = () => {
    if (!execution || !selectedRepo) return;
    setExecution({
      id: crypto.randomUUID(),
      repoId: selectedRepo.id,
      task: execution.task,
      status: 'pending',
      logs: [],
      startedAt: new Date().toISOString(),
    });
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🤖 Agentic Developer Portal</h1>
      </header>
      <main className="app-main">
        <aside className="sidebar">
          <RepositoryList
            repos={repositories}
            selectedId={selectedRepo?.id ?? null}
            onSelect={setSelectedRepo}
          />
        </aside>
        <section className="content">
          {selectedRepo ? (
            <>
              <RepositoryOverview
                repo={selectedRepo}
                onRunTask={handleRunTask}
                running={execution?.status === 'running'}
              />
              {execution && execution.repoId === selectedRepo.id && (
                <AgentExecutionPanel
                  key={execution.id}
                  execution={execution}
                  onStatusChange={handleStatusChange}
                  onRetry={handleRetry}
                />
              )}
            </>
          ) : (
            <div className="empty-state">
              <p>← Select a repository to get started</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
