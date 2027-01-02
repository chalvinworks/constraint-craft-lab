import React from 'react';
import type { ExperimentCategory, RegisteredExperiment } from '../types/experiment';
import type { FilterValue } from './ShellHeader';

interface DayGridProps {
  experiments: RegisteredExperiment[];
  bookmarkedIds: Set<string>;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  activeFilter: FilterValue;
  onFilterChange: (filter: FilterValue) => void;
  counts: Record<FilterValue, number>;
  onToggleBookmark: (id: string) => void;
  onSelectExperiment: (id: string) => void;
  onResetFilters: () => void;
}

const FILTER_OPTIONS: FilterValue[] = [
  'All',
  'UI & Layout',
  'Logic & Tools',
  'Motion & A11y',
  'Bookmarked',
];

function CategoryIcon({ category }: { category: ExperimentCategory }) {
  if (category === 'UI & Layout') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    );
  }
  if (category === 'Logic & Tools') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="4 17 10 11 4 5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="12" y1="19" x2="20" y2="19" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M2 12c2.5-5 6.5-5 9 0s6.5 5 11 0" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}

export const DayGrid: React.FC<DayGridProps> = ({
  experiments,
  bookmarkedIds,
  searchQuery,
  onSearchChange,
  activeFilter,
  onFilterChange,
  counts,
  onToggleBookmark,
  onSelectExperiment,
  onResetFilters,
}) => {
  return (
    <div id="catalog-section">
      <div className="catalog-section-header">
        <div className="catalog-section-top">
          <div>
            <div className="catalog-eyebrow">Interactive Directory</div>
            <h2 className="catalog-heading">31-Day Experiment Catalog</h2>
            <p className="catalog-subheading">
              Select any module to inspect its live canvas, measurable constraint, and local notes.
            </p>
          </div>
          <span className="exp-badge exp-badge-accent">
            Showing {experiments.length} / {counts.All}
          </span>
        </div>

        <div className="catalog-toolbar">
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
      </div>

      {experiments.length === 0 ? (
        <div className="catalog-empty">
          <h3>No matching experiments found</h3>
          <p>Try adjusting your search query or switching back to all categories.</p>
          <button type="button" className="exp-btn exp-btn-primary" onClick={onResetFilters}>
            Reset Filters
          </button>
        </div>
      ) : (
        <section className="catalog-grid" aria-label="31-Day Experiments Catalog">
          {experiments.map((exp) => {
            const dayLabel = `DAY ${String(exp.day).padStart(2, '0')}`;
            const isBookmarked = bookmarkedIds.has(exp.id);

            return (
              <article
                key={exp.id}
                className="day-card"
                role="button"
                tabIndex={0}
                onClick={() => onSelectExperiment(exp.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectExperiment(exp.id);
                  }
                }}
                aria-label={`${dayLabel}: ${exp.title} (${exp.isLive ? 'Live' : 'Scheduled'})`}
              >
                <div className="day-card-top">
                  <div className="day-card-icon-wrap">
                    <span className="day-card-icon" aria-hidden="true">
                      <CategoryIcon category={exp.category} />
                    </span>
                    <span className="day-card-number">{dayLabel}</span>
                  </div>

                  <div className="day-card-top-right">
                    <button
                      type="button"
                      className={`bookmark-btn ${isBookmarked ? 'is-bookmarked' : ''}`}
                      aria-label={isBookmarked ? `Remove bookmark for ${exp.title}` : `Bookmark ${exp.title}`}
                      aria-pressed={isBookmarked}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleBookmark(exp.id);
                      }}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill={isBookmarked ? 'currentColor' : 'none'}
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                      </svg>
                    </button>
                    <span
                      className={`status-pill ${exp.isLive ? 'status-pill-live' : 'status-pill-scheduled'}`}
                    >
                      <span className="status-dot" aria-hidden="true" />
                      {exp.isLive ? 'Live' : 'Scheduled'}
                    </span>
                  </div>
                </div>

                <h3 className="day-card-title">{exp.title}</h3>

                <div className="day-card-constraint">
                  <span className="day-card-constraint-label">Constraint</span>
                  {exp.constraintRule}
                </div>

                <div className="day-card-footer">
                  <span className="day-card-category">{exp.category}</span>
                  <span className={`day-card-action ${exp.isLive ? '' : 'is-scheduled'}`}>
                    {exp.isLive ? 'Open Lab →' : 'Queued for Release'}
                  </span>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
};
