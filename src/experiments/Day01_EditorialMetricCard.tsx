import { useState } from 'react';

type TrendMode = 'auto' | 'positive' | 'negative';

export default function Day01_EditorialMetricCard() {
  const [title, setTitle] = useState('Monthly Active Developers');
  const [periodLabel, setPeriodLabel] = useState('Q4 2026 · Last 30 Days');
  const [currentValue, setCurrentValue] = useState<number>(48290);
  const [previousValue, setPreviousValue] = useState<number>(41620);
  const [unitPrefix, setUnitPrefix] = useState('');
  const [trendMode, setTrendMode] = useState<TrendMode>('auto');
  const [contextNote, setContextNote] = useState(
    'Organic adoption accelerated following the zero-dependency SDK release and documentation overhaul.',
  );

  const rawDiff = currentValue - previousValue;
  const rawPct =
    previousValue === 0 ? (currentValue === 0 ? 0 : 100) : (rawDiff / Math.abs(previousValue)) * 100;

  const isPositive =
    trendMode === 'auto' ? rawDiff >= 0 : trendMode === 'positive';

  const absPct = Math.abs(rawPct).toFixed(1);
  const formattedCurrent = `${unitPrefix}${currentValue.toLocaleString('en-US')}`;
  const formattedPrevious = `${unitPrefix}${previousValue.toLocaleString('en-US')}`;

  return (
    <div className="exp-grid-2">
      {/* Editorial Card — Strictly 2 neutrals (#FFFFFF / #0F172A) + 1 accent (#2563EB), zero decorative icons/charts */}
      <div
        style={{
          background: '#FFFFFF',
          border: '1px solid rgba(15, 23, 42, 0.14)',
          borderRadius: '14px',
          padding: '28px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '24px',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              gap: '12px',
              flexWrap: 'wrap',
            }}
          >
            <span
              style={{
                fontSize: '12px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: '#0F172A',
              }}
            >
              {title || 'Untitled Metric'}
            </span>
            <span
              className="exp-mono"
              style={{ fontSize: '11.5px', color: 'rgba(15, 23, 42, 0.6)' }}
            >
              {periodLabel || 'Current Period'}
            </span>
          </div>

          <div
            className="exp-mono"
            style={{
              fontSize: 'clamp(34px, 5vw, 48px)',
              fontWeight: 600,
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              color: '#0F172A',
              marginTop: '6px',
            }}
          >
            {formattedCurrent}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              flexWrap: 'wrap',
              marginTop: '4px',
            }}
          >
            <span
              className="exp-mono"
              style={{
                fontSize: '13px',
                fontWeight: 600,
                padding: '3px 10px',
                borderRadius: '9999px',
                background: isPositive ? '#2563EB' : '#0F172A',
                color: '#FFFFFF',
              }}
            >
              {isPositive ? `+${absPct}%` : `-${absPct}%`}
            </span>
            <span
              className="exp-mono"
              style={{ fontSize: '12.5px', color: 'rgba(15, 23, 42, 0.65)' }}
            >
              vs. {formattedPrevious} prior period
            </span>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(15, 23, 42, 0.12)',
            paddingTop: '16px',
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: '13.5px',
              lineHeight: 1.6,
              color: 'rgba(15, 23, 42, 0.78)',
            }}
          >
            {contextNote}
          </p>
        </div>
      </div>

      {/* Live Controls */}
      <div className="exp-panel exp-stack">
        <h3 className="exp-section-title">Editorial Card Controls</h3>

        <div>
          <label htmlFor="d01-title" className="exp-label">
            Metric Title
          </label>
          <input
            id="d01-title"
            className="exp-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="exp-grid-2">
          <div>
            <label htmlFor="d01-period" className="exp-label">
              Period Label
            </label>
            <input
              id="d01-period"
              className="exp-input"
              value={periodLabel}
              onChange={(e) => setPeriodLabel(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="d01-prefix" className="exp-label">
              Unit Prefix (Optional)
            </label>
            <input
              id="d01-prefix"
              className="exp-input exp-mono"
              value={unitPrefix}
              placeholder="e.g. $"
              onChange={(e) => setUnitPrefix(e.target.value)}
            />
          </div>
        </div>

        <div className="exp-grid-2">
          <div>
            <label htmlFor="d01-current" className="exp-label">
              Current Value
            </label>
            <input
              id="d01-current"
              type="number"
              className="exp-input exp-mono"
              value={currentValue}
              onChange={(e) => setCurrentValue(Number(e.target.value) || 0)}
            />
          </div>
          <div>
            <label htmlFor="d01-prev" className="exp-label">
              Previous Period Value
            </label>
            <input
              id="d01-prev"
              type="number"
              className="exp-input exp-mono"
              value={previousValue}
              onChange={(e) => setPreviousValue(Number(e.target.value) || 0)}
            />
          </div>
        </div>

        <div>
          <span className="exp-label">Trend Direction</span>
          <div className="exp-row">
            {(['auto', 'positive', 'negative'] as TrendMode[]).map((mode) => (
              <button
                key={mode}
                type="button"
                className={`exp-btn exp-btn-sm ${trendMode === mode ? 'exp-btn-primary' : ''}`}
                onClick={() => setTrendMode(mode)}
              >
                {mode === 'auto' ? 'Auto' : mode === 'positive' ? 'Force Positive' : 'Force Negative'}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="d01-note" className="exp-label">
            Context Note
          </label>
          <textarea
            id="d01-note"
            className="exp-textarea"
            rows={2}
            value={contextNote}
            onChange={(e) => setContextNote(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
