import React from 'react';
import type { ExperimentCategory } from '../types/experiment';

export type FilterValue = 'All' | ExperimentCategory | 'Bookmarked';

interface ShellHeaderProps {
  liveCount: number;
  totalCount: number;
  bookmarkedCount: number;
  activeFilter: FilterValue;
  onFilterChange: (filter: FilterValue) => void;
  showHero: boolean;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onBrandClick: () => void;
  onOpenFeatured: () => void;
  onScrollToCatalog: () => void;
  featuredTitle: string;
  featuredDay: number;
}

const NAV_ITEMS: { label: string; filter: FilterValue }[] = [
  { label: 'All Labs', filter: 'All' },
  { label: 'UI & Layout', filter: 'UI & Layout' },
  { label: 'Logic & Tools', filter: 'Logic & Tools' },
  { label: 'Motion & A11y', filter: 'Motion & A11y' },
];

export const ShellHeader: React.FC<ShellHeaderProps> = ({
  liveCount,
  totalCount,
  bookmarkedCount,
  activeFilter,
  onFilterChange,
  showHero,
  searchQuery,
  onSearchChange,
  onBrandClick,
  onOpenFeatured,
  onScrollToCatalog,
  featuredTitle,
  featuredDay,
}) => {
  const progressPct = totalCount > 0 ? Math.round((liveCount / totalCount) * 100) : 0;

  return (
    <>
      <header className="top-nav">
        <div className="top-nav-inner">
          {/* Left: Minimalist Logo */}
          <button type="button" className="top-nav-brand" onClick={onBrandClick}>
            <span className="brand-mark" aria-hidden="true">
              31
            </span>
            <span className="brand-text-wrap">
              <span className="brand-name">Constraint &amp; Craft Lab</span>
              <span className="brand-sub">{liveCount}/{totalCount} LIVE</span>
            </span>
          </button>

          {/* Center: Main Navigation */}
          <nav className="top-nav-links" aria-label="Primary categories">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.filter}
                type="button"
                className={`top-nav-link ${showHero && activeFilter === item.filter ? 'is-active' : ''}`}
                onClick={() => {
                  onBrandClick();
                  onFilterChange(item.filter);
                  onScrollToCatalog();
                }}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right: Bookmarks & Primary Pill CTA */}
          <div className="top-nav-actions">
            <button
              type="button"
              className="nav-ghost-btn"
              onClick={() => {
                onBrandClick();
                onFilterChange('Bookmarked');
                onScrollToCatalog();
              }}
            >
              <span>Saved</span>
              <span className="exp-mono" style={{ opacity: 0.85 }}>
                ({bookmarkedCount})
              </span>
            </button>
            <button type="button" className="nav-cta-pill" onClick={onOpenFeatured}>
              <span>Launch Lab</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </header>

      {showHero && (
        <section className="hero-section" aria-label="Lab overview">
          <div className="hero-inner">
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-dot" aria-hidden="true" />
              <span>31-Day Frontend Engineering Lab · Strict Constraints</span>
            </div>

            <h1 className="hero-headline">
              Craft Better Interfaces Under Measurable Constraints.
            </h1>

            <p className="hero-description">
              Explore 31 self-contained React and TypeScript experiments covering layout systems,
              pure logic tools, motion choreography, and keyboard accessibility—built with zero UI
              framework bloat.
            </p>

            <div className="hero-cta-row">
              <button type="button" className="hero-cta-primary" onClick={onOpenFeatured}>
                <span>Start with Day {String(featuredDay).padStart(2, '0')}</span>
                <span aria-hidden="true">→</span>
              </button>
              <button type="button" className="hero-cta-secondary" onClick={onScrollToCatalog}>
                Browse All 31 Experiments
              </button>
            </div>

            {/* Structured Glassmorphic Showcase Panel */}
            <div className="hero-showcase-grid">
              {/* Card 1: Live Progress Metric */}
              <div className="glass-card">
                <div>
                  <div className="glass-label">Release Progress</div>
                  <div className="glass-metric" style={{ marginTop: 6 }}>
                    {liveCount} / {totalCount}
                  </div>
                </div>
                <div className="exp-stack" style={{ gap: '8px' }}>
                  <div
                    className="glass-progress-track"
                    role="progressbar"
                    aria-valuenow={liveCount}
                    aria-valuemin={0}
                    aria-valuemax={totalCount}
                    aria-label="Live modules progress"
                  >
                    <div className="glass-progress-fill" style={{ width: `${progressPct}%` }} />
                  </div>
                  <p className="glass-subtext">
                    <strong className="exp-mono" style={{ color: '#FFFFFF' }}>
                      {progressPct}%
                    </strong>{' '}
                    live via dynamic <code className="exp-mono">import.meta.glob</code> registry.
                  </p>
                </div>
              </div>

              {/* Card 2: Instant Search & Filter Status */}
              <div className="glass-card">
                <div>
                  <div className="glass-label">Quick Discovery</div>
                  <p className="glass-subtext" style={{ marginTop: 6 }}>
                    Filter by day number, component title, or engineering constraint in real time.
                  </p>
                </div>
                <input
                  type="text"
                  className="glass-search-input"
                  placeholder="Try &quot;contrast&quot;, &quot;07&quot;, or &quot;bezier&quot;..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  aria-label="Quick search experiments"
                />
              </div>

              {/* Card 3: Featured Highlight Card */}
              <div className="glass-card glass-card-featured">
                <div>
                  <div className="glass-label">Featured Experiment</div>
                  <div
                    style={{
                      fontSize: '18px',
                      fontWeight: 600,
                      color: '#FFFFFF',
                      marginTop: 6,
                      lineHeight: 1.3,
                    }}
                  >
                    Day {String(featuredDay).padStart(2, '0')} · {featuredTitle}
                  </div>
                  <p className="glass-subtext" style={{ marginTop: 6 }}>
                    Interactive canvas with live controls, constraint brief, and local inspection
                    notes.
                  </p>
                </div>
                <button type="button" className="glass-action-link" onClick={onOpenFeatured}>
                  Open Interactive Stage →
                </button>
              </div>
            </div>
          </div>

          {/* Smooth Subtle Curved Transition into Light Content Section */}
          <svg
            className="hero-curve-divider"
            viewBox="0 0 1440 54"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0,18 Q720,64 1440,18 L1440,54 L0,54 Z" fill="#F4F5F8" />
          </svg>
        </section>
      )}
    </>
  );
};
