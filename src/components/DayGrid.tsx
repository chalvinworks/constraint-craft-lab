import React from 'react';
import type { RegisteredExperiment } from '../types/experiment';

interface DayGridProps {
  experiments: RegisteredExperiment[];
  bookmarkedIds: Set<string>;
  onToggleBookmark: (id: string) => void;
  onSelectExperiment: (id: string) => void;
  onResetFilters: () => void;
}

export const DayGrid: React.FC<DayGridProps> = ({
  experiments,
  bookmarkedIds,
  onToggleBookmark,
  onSelectExperiment,
  onResetFilters,
}) => {
  if (experiments.length === 0) {
    return (
      <div className="catalog-empty">
        <h3>No matching experiments found</h3>
        <p>Try adjusting your search query or switching back to all categories.</p>
        <button type="button" className="exp-btn exp-btn-primary" onClick={onResetFilters}>
          Reset Filters
        </button>
      </div>
    );
  }

  return (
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
              <span className="day-card-number">{dayLabel}</span>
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

            <h2 className="day-card-title">{exp.title}</h2>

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
  );
};
