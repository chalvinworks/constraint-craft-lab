import React, { useEffect, useMemo, useState } from 'react';
import { REGISTERED_EXPERIMENTS, getLiveExperimentsCount } from './data/experimentsRegistry';
import { ShellHeader, type FilterValue } from './components/ShellHeader';
import { DayGrid } from './components/DayGrid';
import { ExperimentStage } from './components/ExperimentStage';

const BOOKMARKS_KEY = 'ccl31:bookmarks';

function loadBookmarks(): Set<string> {
  try {
    const raw = window.localStorage.getItem(BOOKMARKS_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter((item): item is string => typeof item === 'string'));
    }
  } catch {
    // Ignore malformed localStorage
  }
  return new Set();
}

function getInitialSelectedId(): string | null {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash && REGISTERED_EXPERIMENTS.some((exp) => exp.id === hash)) {
    return hash;
  }
  return null;
}

export const App: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string | null>(getInitialSelectedId);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<FilterValue>('All');
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(loadBookmarks);

  const liveCount = useMemo(() => getLiveExperimentsCount(), []);
  const totalCount = REGISTERED_EXPERIMENTS.length;

  const featuredExperiment = useMemo(
    () => REGISTERED_EXPERIMENTS.find((e) => e.isLive) ?? REGISTERED_EXPERIMENTS[0],
    [],
  );

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (hash && REGISTERED_EXPERIMENTS.some((exp) => exp.id === hash)) {
        setSelectedId(hash);
      } else {
        setSelectedId(null);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectExperiment = (id: string | null) => {
    setSelectedId(id);
    if (id) {
      window.history.replaceState(null, '', `#${id}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  const handleScrollToCatalog = () => {
    window.requestAnimationFrame(() => {
      const el = document.getElementById('catalog-section');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleToggleBookmark = (id: string) => {
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      try {
        window.localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(Array.from(next)));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  const filterCounts = useMemo<Record<FilterValue, number>>(
    () => ({
      All: REGISTERED_EXPERIMENTS.length,
      'UI & Layout': REGISTERED_EXPERIMENTS.filter((e) => e.category === 'UI & Layout').length,
      'Logic & Tools': REGISTERED_EXPERIMENTS.filter((e) => e.category === 'Logic & Tools').length,
      'Motion & A11y': REGISTERED_EXPERIMENTS.filter((e) => e.category === 'Motion & A11y').length,
      Bookmarked: bookmarkedIds.size,
    }),
    [bookmarkedIds],
  );

  const filteredExperiments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return REGISTERED_EXPERIMENTS.filter((exp) => {
      if (activeFilter === 'Bookmarked' && !bookmarkedIds.has(exp.id)) {
        return false;
      }
      if (
        activeFilter !== 'All' &&
        activeFilter !== 'Bookmarked' &&
        exp.category !== activeFilter
      ) {
        return false;
      }
      if (!q) return true;
      const dayStr = String(exp.day);
      const dayPadded = dayStr.padStart(2, '0');
      return (
        exp.title.toLowerCase().includes(q) ||
        exp.constraintRule.toLowerCase().includes(q) ||
        exp.category.toLowerCase().includes(q) ||
        dayStr === q ||
        dayPadded === q ||
        `day ${dayPadded}`.includes(q) ||
        `day ${dayStr}`.includes(q)
      );
    });
  }, [searchQuery, activeFilter, bookmarkedIds]);

  const selectedIndex = useMemo(
    () => (selectedId ? REGISTERED_EXPERIMENTS.findIndex((e) => e.id === selectedId) : -1),
    [selectedId],
  );

  const selectedExperiment = selectedIndex >= 0 ? REGISTERED_EXPERIMENTS[selectedIndex] : undefined;
  const prevExperiment = selectedIndex > 0 ? REGISTERED_EXPERIMENTS[selectedIndex - 1] : undefined;
  const nextExperiment =
    selectedIndex >= 0 && selectedIndex < REGISTERED_EXPERIMENTS.length - 1
      ? REGISTERED_EXPERIMENTS[selectedIndex + 1]
      : undefined;

  return (
    <div className="app-shell">
      <ShellHeader
        liveCount={liveCount}
        totalCount={totalCount}
        bookmarkedCount={bookmarkedIds.size}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        showHero={!selectedExperiment}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onBrandClick={() => handleSelectExperiment(null)}
        onOpenFeatured={() => handleSelectExperiment(featuredExperiment.id)}
        onScrollToCatalog={handleScrollToCatalog}
        featuredTitle={featuredExperiment.title}
        featuredDay={featuredExperiment.day}
      />

      <main className="shell-main">
        {selectedExperiment ? (
          <ExperimentStage
            experiment={selectedExperiment}
            prevExperiment={prevExperiment}
            nextExperiment={nextExperiment}
            isBookmarked={bookmarkedIds.has(selectedExperiment.id)}
            onToggleBookmark={handleToggleBookmark}
            onBack={() => handleSelectExperiment(null)}
            onNavigate={(id) => handleSelectExperiment(id)}
          />
        ) : (
          <DayGrid
            experiments={filteredExperiments}
            bookmarkedIds={bookmarkedIds}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            counts={filterCounts}
            onToggleBookmark={handleToggleBookmark}
            onSelectExperiment={(id) => handleSelectExperiment(id)}
            onResetFilters={() => {
              setSearchQuery('');
              setActiveFilter('All');
            }}
          />
        )}
      </main>

      <footer className="shell-footer">
        31-Day Constraint &amp; Craft Lab — Pure React + TypeScript + CSS Custom Properties
      </footer>
    </div>
  );
};

export default App;
