import React, { useMemo, useRef, useState } from 'react';

interface CommandItem {
  id: string;
  name: string;
  category: 'Navigation' | 'Workspace' | 'Developer' | 'Export';
  shortcut: string;
}

const COMMANDS: CommandItem[] = [
  { id: 'cmd-1', name: 'Jump to Day 01 Metric Card', category: 'Navigation', shortcut: 'G 1' },
  { id: 'cmd-2', name: 'Filter UI & Layout Modules', category: 'Navigation', shortcut: 'F U' },
  { id: 'cmd-3', name: 'Filter Logic & Tools Modules', category: 'Navigation', shortcut: 'F L' },
  { id: 'cmd-4', name: 'Toggle Bookmark on Active Day', category: 'Workspace', shortcut: 'B' },
  { id: 'cmd-5', name: 'Open Inspection Notes Drawer', category: 'Workspace', shortcut: 'N' },
  { id: 'cmd-6', name: 'Clear Local Lab Cache', category: 'Workspace', shortcut: 'C L' },
  { id: 'cmd-7', name: 'Run WCAG Contrast Audit', category: 'Developer', shortcut: 'A C' },
  { id: 'cmd-8', name: 'Inspect CSS Custom Properties', category: 'Developer', shortcut: 'I T' },
  { id: 'cmd-9', name: 'Verify Strict TypeScript Build', category: 'Developer', shortcut: 'T B' },
  { id: 'cmd-10', name: 'Export Lab Summary as JSON', category: 'Export', shortcut: 'E J' },
  { id: 'cmd-11', name: 'Export Lab Summary as Markdown', category: 'Export', shortcut: 'E M' },
  { id: 'cmd-12', name: 'Copy Repository Clone URL', category: 'Export', shortcut: 'C R' },
];

interface ExecutionLog {
  id: number;
  command: CommandItem;
  timestamp: string;
}

export default function Day07_KeyboardCommandPalette() {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [logs, setLogs] = useState<ExecutionLog[]>([]);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const logIdRef = useRef(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COMMANDS;
    return COMMANDS.filter(
      (cmd) => cmd.name.toLowerCase().includes(q) || cmd.category.toLowerCase().includes(q),
    );
  }, [query]);

  const safeIndex = filtered.length === 0 ? -1 : Math.min(activeIndex, filtered.length - 1);

  const executeCommand = (cmd: CommandItem) => {
    const now = new Date();
    const timestamp = now.toTimeString().slice(0, 8);
    setLogs((prev) => [{ id: logIdRef.current++, command: cmd, timestamp }, ...prev].slice(0, 5));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filtered.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (safeIndex >= 0 && filtered[safeIndex]) {
        executeCommand(filtered[safeIndex]);
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      setQuery('');
      setActiveIndex(0);
    }
  };

  return (
    <div className="exp-stack">
      <div
        style={{
          border: 'var(--border-strong)',
          borderRadius: '12px',
          background: 'var(--bg-surface)',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div
          style={{
            padding: '12px 14px',
            borderBottom: 'var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <span className="exp-mono exp-muted">&gt;_</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Type a command or category (e.g. Export, Developer)..."
            aria-label="Search commands"
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              fontSize: '14px',
              background: 'transparent',
            }}
          />
          <span className="exp-badge exp-badge-neutral">{filtered.length} / 12</span>
        </div>

        <div
          role="listbox"
          aria-label="Available commands"
          style={{ maxHeight: '270px', overflowY: 'auto', padding: '6px' }}
        >
          {filtered.length === 0 ? (
            <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)' }}>
              No commands match &ldquo;{query}&rdquo;. Press <span className="exp-kbd">Esc</span> to
              clear.
            </div>
          ) : (
            filtered.map((cmd, idx) => {
              const isActive = idx === safeIndex;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    executeCommand(cmd);
                    inputRef.current?.focus();
                  }}
                  style={{
                    width: '100%',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '9px 12px',
                    background: isActive ? 'var(--accent-primary-soft)' : 'transparent',
                    color: isActive ? 'var(--accent-primary)' : 'var(--text-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                    textAlign: 'left',
                  }}
                >
                  <div className="exp-row">
                    <span style={{ fontWeight: isActive ? 600 : 500, fontSize: '13.5px' }}>
                      {cmd.name}
                    </span>
                    <span className="exp-badge exp-badge-neutral">{cmd.category}</span>
                  </div>
                  <span className="exp-kbd">{cmd.shortcut}</span>
                </button>
              );
            })
          )}
        </div>

        <div
          style={{
            padding: '8px 14px',
            borderTop: 'var(--border-subtle)',
            background: 'var(--bg-canvas)',
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            flexWrap: 'wrap',
            fontSize: '12px',
            color: 'var(--text-muted)',
          }}
        >
          <span>
            <span className="exp-kbd">↑</span> <span className="exp-kbd">↓</span> Navigate
          </span>
          <span>
            <span className="exp-kbd">Enter</span> Execute
          </span>
          <span>
            <span className="exp-kbd">Esc</span> Clear Query
          </span>
        </div>
      </div>

      <div className="exp-panel exp-stack">
        <div className="exp-row-between">
          <h3 className="exp-section-title" style={{ margin: 0 }}>
            Last Executed Actions
          </h3>
          {logs.length > 0 && (
            <button type="button" className="exp-btn exp-btn-sm" onClick={() => setLogs([])}>
              Clear Log
            </button>
          )}
        </div>
        {logs.length === 0 ? (
          <div className="exp-muted">
            Select a command using keyboard arrows and press Enter to record an action.
          </div>
        ) : (
          <div className="exp-stack" style={{ gap: '8px' }}>
            {logs.map((entry) => (
              <div key={entry.id} className="exp-card exp-row-between" style={{ padding: '10px 14px' }}>
                <div className="exp-row">
                  <span className="exp-badge exp-badge-pass">EXECUTED</span>
                  <span style={{ fontWeight: 500, fontSize: '13.5px' }}>{entry.command.name}</span>
                  <span className="exp-muted">({entry.command.category})</span>
                </div>
                <span className="exp-mono exp-muted">{entry.timestamp}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
