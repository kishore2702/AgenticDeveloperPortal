import { useState } from 'react';
import { Repository } from '../types';

const languages = ['All', 'TypeScript', 'Go', 'Python', 'Kotlin', 'HCL'];

export default function RepositoryList({
  repos,
  selectedId,
  onSelect,
}: {
  repos: Repository[];
  selectedId: string | null;
  onSelect: (repo: Repository) => void;
}) {
  const [search, setSearch] = useState('');
  const [langFilter, setLangFilter] = useState('All');

  const filtered = repos.filter(
    (r) =>
      (langFilter === 'All' || r.language === langFilter) &&
      (r.name.toLowerCase().includes(search.toLowerCase()) ||
        r.description.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="repo-list">
      <h2>Repositories</h2>
      <input
        className="search-input"
        placeholder="Search repos..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        aria-label="Search repositories"
      />
      <div className="filter-row">
        {languages.map((l) => (
          <button
            key={l}
            className={`filter-btn${langFilter === l ? ' active' : ''}`}
            onClick={() => setLangFilter(l)}
          >
            {l}
          </button>
        ))}
      </div>
      <ul className="repo-items" role="listbox" aria-label="Repository list">
        {filtered.map((r) => (
          <li
            key={r.id}
            role="option"
            aria-selected={r.id === selectedId}
            className={`repo-item${r.id === selectedId ? ' selected' : ''}`}
            onClick={() => onSelect(r)}
            onKeyDown={(e) => e.key === 'Enter' && onSelect(r)}
            tabIndex={0}
          >
            <div className="repo-item-header">
              <span className="repo-name">{r.name}</span>
              <span className={`visibility-badge ${r.visibility}`}>{r.visibility}</span>
            </div>
            <p className="repo-desc">{r.description}</p>
            <div className="repo-meta">
              <span className="lang-tag">{r.language}</span>
              <span>⭐ {r.stars}</span>
              <span>🐛 {r.openIssues}</span>
            </div>
          </li>
        ))}
        {filtered.length === 0 && <li className="empty">No repositories found.</li>}
      </ul>
    </div>
  );
}
