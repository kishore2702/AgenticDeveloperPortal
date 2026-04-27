import { useState, useEffect, useRef } from 'react';
import { AgentExecution, AgentLogEntry, AgentStatus } from '../types';
import { getLogsForTask, agentTasks } from '../data/mockData';

export default function AgentExecutionPanel({
  execution,
  onStatusChange,
  onRetry,
}: {
  execution: AgentExecution;
  onStatusChange: (id: string, status: AgentStatus, logs: AgentLogEntry[]) => void;
  onRetry: () => void;
}) {
  const [showDetails, setShowDetails] = useState(false);
  const logEndRef = useRef<HTMLDivElement>(null);

  const taskLabel = agentTasks.find((t) => t.type === execution.task)?.label ?? execution.task;

  useEffect(() => {
    const lines = getLogsForTask(execution.task);
    let i = 0;
    const logs: AgentLogEntry[] = [];

    onStatusChange(execution.id, 'running', []);

    const interval = setInterval(() => {
      if (i < lines.length) {
        logs.push({ timestamp: new Date().toISOString(), message: lines[i] });
        onStatusChange(execution.id, 'running', [...logs]);
        i++;
      } else {
        clearInterval(interval);
        const fail = execution.task === 'security-scan';
        onStatusChange(execution.id, fail ? 'failure' : 'success', logs);
      }
    }, 800);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [execution.id]);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [execution.logs]);

  const statusClass = `status-${execution.status}`;

  return (
    <div className="agent-panel">
      <div className="agent-header">
        <h3>Agent: {taskLabel}</h3>
        <span className={`status-badge ${statusClass}`}>{execution.status}</span>
      </div>

      <div className="log-stream" role="log" aria-live="polite">
        {execution.logs.map((l, i) => (
          <div key={i} className="log-line">
            <span className="log-ts">{new Date(l.timestamp).toLocaleTimeString()}</span>
            <span className="log-msg">{l.message}</span>
          </div>
        ))}
        {execution.status === 'running' && <div className="log-line typing">⏳ Processing...</div>}
        <div ref={logEndRef} />
      </div>

      <div className="agent-actions">
        {(execution.status === 'failure' || execution.status === 'success') && (
          <button className="retry-btn" onClick={onRetry}>🔄 Retry</button>
        )}
        <button className="details-btn" onClick={() => setShowDetails(true)}>📋 Details</button>
      </div>

      {showDetails && (
        <div className="modal-overlay" onClick={() => setShowDetails(false)} role="dialog" aria-modal="true" aria-label="Execution details">
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Execution Details</h3>
              <button className="close-btn" onClick={() => setShowDetails(false)} aria-label="Close">✕</button>
            </div>
            <div className="modal-body">
              <p><strong>Task:</strong> {taskLabel}</p>
              <p><strong>Status:</strong> {execution.status}</p>
              <p><strong>Started:</strong> {new Date(execution.startedAt).toLocaleString()}</p>
              <p><strong>Log entries:</strong> {execution.logs.length}</p>
              <div className="modal-logs">
                {execution.logs.map((l, i) => (
                  <div key={i} className="log-line">
                    <span className="log-ts">{new Date(l.timestamp).toLocaleTimeString()}</span>
                    <span className="log-msg">{l.message}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
