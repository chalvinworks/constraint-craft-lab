import React from 'react';
import type { RegisteredExperiment } from '../types/experiment';

interface ScheduledPlaceholderProps {
  experiment: RegisteredExperiment;
}

export const ScheduledPlaceholder: React.FC<ScheduledPlaceholderProps> = ({ experiment }) => {
  const dayLabel = `Day ${String(experiment.day).padStart(2, '0')}`;

  return (
    <div className="scheduled-placeholder">
      <div className="scheduled-placeholder-head">
        <span className="status-pill status-pill-scheduled">
          <span className="status-dot" aria-hidden="true" />
          Scheduled Module
        </span>
        <span className="exp-mono exp-muted">src/experiments/{experiment.fileName}.tsx</span>
      </div>

      <h3>
        {dayLabel} — {experiment.title} is queued for daily release
      </h3>
      <p>
        This module is registered in the 31-day catalog metadata, and the application remains fully
        operational while waiting for <code>{experiment.fileName}.tsx</code> to be added.
      </p>

      <div className="exp-panel">
        <h4 className="exp-section-title">Planned Acceptance Criteria</h4>
        <ul className="scheduled-criteria-list">
          {experiment.acceptanceCriteria.map((criterion, idx) => (
            <li key={idx}>{criterion}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};
