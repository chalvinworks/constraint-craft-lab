import type React from 'react';

export type ExperimentCategory = 'UI & Layout' | 'Logic & Tools' | 'Motion & A11y';

export interface ExperimentMeta {
  day: number; // 1..31
  id: string; // 'day-01'..'day-31'
  fileName: string; // 'Day01_EditorialMetricCard'
  title: string;
  category: ExperimentCategory;
  constraintRule: string;
  summary: string;
  acceptanceCriteria: string[];
}

export interface RegisteredExperiment extends ExperimentMeta {
  isLive: boolean;
  Component?: React.ComponentType;
}
