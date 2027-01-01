import React, { useEffect, useState } from 'react';
import type { RegisteredExperiment } from '../types/experiment';
import { ScheduledPlaceholder } from './ScheduledPlaceholder';

interface ExperimentStageProps {
  experiment: RegisteredExperiment;
  prevExperiment?: RegisteredExperiment;
  nextExperiment?: RegisteredExperiment;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
  onBack: () => void;
  onNavigate: (id: string) => void;
}

function getNotesKey(day: number): string {
  return `ccl31:notes:day-${String(day).padStart(2, '0')}`;
}

export const ExperimentStage: React.FC<ExperimentStageProps> = ({
  experiment,
  prevExperiment,
  nextExperiment,
  isBookmarked,
  onToggleBookmark,
  onBack,
  onNavigate,
}) => {
  const [notes, setNotes] = useState<string>('');
  const [saveStatus, setSaveStatus] = useState<'Saved' | 'Idle'>('Idle');

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(getNotesKey(experiment.day));
      setNotes(stored ?? '');
      setSaveStatus(stored ? 'Saved' : 'Idle');
    } catch {
      setNotes('');
    }
  }, [experiment.day]);

  const handleNotesChange = (value: string) => {
    setNotes(value);
    try {
      if (value.trim() === '') {
        window.localStorage.removeItem(getNotesKey(experiment.day));
        setSaveStatus('Idle');
      } else {
        window.localStorage.setItem(getNotesKey(experiment.day), value);
        setSaveStatus('Saved');
      }
    } catch {
      // Ignore storage quota errors gracefully
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented) return;

      const target = e.target as HTMLElement | null;
      const tagName = target?.tagName?.toLowerCase();
      const isEditable =
        tagName === 'input' ||
        tagName === 'textarea' ||
        tagName === 'select' ||
        target?.isContentEditable;

      if (e.key === 'Escape') {
        // Do not close stage if an inner dialog is open (e.g. Day 05)
        if (document.querySelector('[role="dialog"]')) return;
        onBack();
        return;
      }

      if (isEditable) return;

      // Avoid hijacking arrow keys when user is interacting inside the experiment canvas
      if (target?.closest('.stage-canvas')) return;

      if (e.key === 'ArrowLeft' && prevExperiment) {
        e.preventDefault();
        onNavigate(prevExperiment.id);
      } else if (e.key === 'ArrowRight' && nextExperiment) {
        e.preventDefault();
        onNavigate(nextExperiment.id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onBack, onNavigate, prevExperiment, nextExperiment]);

  const dayLabel = `DAY ${String(experiment.day).padStart(2, '0')}`;
  const ActiveComponent = experiment.Component;

  return (
    <div className="stage-view">
      <div className="stage-topbar">
        <button type="button" className="stage-back-btn" onClick={onBack}>
          ← Back to All Days
        </button>
        <div className="stage-kbd-hint" aria-hidden="true">
          <span className="exp-kbd">←</span>
          <span className="exp-kbd">→</span>
          <span>Navigate days</span>
          <span className="exp-kbd">Esc</span>
          <span>Catalog</span>
        </div>
      </div>

      <article className="stage-card">
        <header className="stage-brief">
          <div className="stage-brief-header">
            <div>
              <div className="stage-brief-meta">
                <span className="stage-day-badge">{dayLabel}</span>
                <span className="stage-category-tag">{experiment.category}</span>
                <span
                  className={`status-pill ${
                    experiment.isLive ? 'status-pill-live' : 'status-pill-scheduled'
                  }`}
                >
                  <span className="status-dot" aria-hidden="true" />
                  {experiment.isLive ? 'Live' : 'Scheduled'}
                </span>
              </div>
              <h2 className="stage-title">{experiment.title}</h2>
              <p className="stage-summary">{experiment.summary}</p>
            </div>

            <button
              type="button"
              className={`exp-btn ${isBookmarked ? 'exp-btn-primary' : ''}`}
              onClick={() => onToggleBookmark(experiment.id)}
              aria-pressed={isBookmarked}
            >
              {isBookmarked ? 'Bookmarked' : 'Bookmark Day'}
            </button>
          </div>

          <div className="stage-constraint-box">
            <div className="stage-constraint-label">Constraint Rule</div>
            <p className="stage-constraint-text">{experiment.constraintRule}</p>
          </div>
        </header>

        <section className="stage-canvas" aria-label={`Interactive stage for ${experiment.title}`}>
          <div className="stage-canvas-inner">
            {ActiveComponent ? (
              <ActiveComponent key={experiment.id} />
            ) : (
              <ScheduledPlaceholder experiment={experiment} />
            )}
          </div>
        </section>

        <section className="stage-notes-section" aria-label="Inspection Notes">
          <div className="stage-notes-header">
            <label htmlFor={`notes-${experiment.id}`} className="stage-notes-label">
              Inspection Notes ({dayLabel})
            </label>
            <span className="stage-notes-saved">
              {saveStatus === 'Saved' ? 'Saved locally (localStorage)' : 'Auto-saves locally'}
            </span>
          </div>
          <textarea
            id={`notes-${experiment.id}`}
            className="stage-notes-textarea"
            value={notes}
            onChange={(e) => handleNotesChange(e.target.value)}
            placeholder="Write engineering observations, edge cases, or review notes for this module..."
          />
        </section>
      </article>

      <nav className="stage-footer-nav" aria-label="Day navigation">
        <button
          type="button"
          className="stage-nav-btn"
          disabled={!prevExperiment}
          onClick={() => prevExperiment && onNavigate(prevExperiment.id)}
        >
          ←{' '}
          {prevExperiment
            ? `Previous: Day ${String(prevExperiment.day).padStart(2, '0')} — ${prevExperiment.title}`
            : 'Previous Day'}
        </button>

        <button
          type="button"
          className="stage-nav-btn"
          disabled={!nextExperiment}
          onClick={() => nextExperiment && onNavigate(nextExperiment.id)}
        >
          {nextExperiment
            ? `Next: Day ${String(nextExperiment.day).padStart(2, '0')} — ${nextExperiment.title}`
            : 'Next Day'}{' '}
          →
        </button>
      </nav>
    </div>
  );
};
