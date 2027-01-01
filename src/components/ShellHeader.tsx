import React from 'react';
import type { ExperimentCategory } from '../types/experiment';

export type FilterValue = 'All' | ExperimentCategory | 'Bookmarked';

interface ShellHeaderProps {
  liveCount: number;
  totalCount: number;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  activeFilter: FilterValue;
  onFilterChange: (filter: FilterValue) => void;
  counts: Record<FilterValue, number>;
  showControls: boolean;
  onBrandClick: () => void;
}

const FILTER_OPTIONS: FilterValue[] = [
  'All',
  'UI & Layout',
  'Logic & Tools',
  'Motion & A11y',
  'Bookmarked',
];

export const ShellHeader: React.FC<ShellHeaderProps> = ({
  liveCount,
  totalCount,
  searchQuery,
  onSearchChange,
  activeFilter,
  onFilterChange,
  counts,
  showControls,
  onBrandClick,
}) => {
  const progressPct = totalCount > 0 ? Math.round((liveCount / totalCount) * 100) : 0;

  return (
    <header className="shell-header">
      <div className="shell-header-inner">
        <div className="shell-header-top">
          <div
            className="shell-brand"
            role="button"
            tabIndex={0}
            onClick={onBrandClick}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onBrandClick();
              }
            }}
            style={{ cursor: 'pointer' }}
          >
            <h1 className="shell-title">31-Day Constraint &amp; Craft Lab</h1>
            <p className="shell-subtitle">
              31 interactive frontend experiments built under strict, measurable engineering constraints.
            </p>
          </div>

          <div className="shell-progress-box" aria-label={`Progress: ${liveCount} of ${totalCount} live`}>
            <div className="shell-progress-meta">
              <span>
                {liveCount} / {totalCount} Live
              </span>
              <span className="shell-progress-pct">{progressPct}%</span>
            </div>
            <div
              className="shell-progress-track"
              role="progressbar"
              aria-valuenow={liveCount}
              aria-valuemin={0}
              aria-valuemax={totalCount}
            >
              <div className="shell-progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
          </div>
        </div>

        {showControls && (
          <div className="shell-controls">
            <div className="shell-search-wrap">
              <span className="shell-search-icon" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
                </svg>
              </span>
              <input
                type="text"
                className="shell-search-input"
                placeholder="Search by day (e.g. 07), title, or constraint..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                aria-label="Search experiments"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="shell-search-clear"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>

            <div className="shell-filter-pills" role="tablist" aria-label="Filter experiments by category">
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`filter-pill ${isActive ? 'is-active' : ''}`}
                    onClick={() => onFilterChange(option)}
                  >
                    <span>{option}</span>
                    <span className="filter-pill-count">{counts[option]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
