import { useEffect, useRef, useState } from 'react';

type ViewState = 'loaded' | 'empty' | 'loading' | 'error';

const SAMPLE_RECORDS = [
  { id: 'MOD-01', title: 'Editorial Metric Card', size: '3.4 KB', latency: '4 ms' },
  { id: 'MOD-02', title: 'WCAG Contrast Engine', size: '4.1 KB', latency: '2 ms' },
  { id: 'MOD-03', title: 'Segmented Pill Switch', size: '3.8 KB', latency: '6 ms' },
];

export default function Day10_StateGallerySwitcher() {
  const [viewState, setViewState] = useState<ViewState>('loaded');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleRetry = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setViewState('loading');
    timerRef.current = window.setTimeout(() => {
      setViewState('loaded');
      timerRef.current = null;
    }, 900);
  };

  return (
    <div className="exp-stack">
      <div className="exp-row-between">
        <div className="exp-row">
          {(
            [
              ['loaded', 'Loaded Data'],
              ['empty', 'Empty State'],
              ['loading', 'Loading Skeleton'],
              ['error', 'Network Error'],
            ] as [ViewState, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={`exp-btn exp-btn-sm ${viewState === key ? 'exp-btn-primary' : ''}`}
              onClick={() => {
                if (timerRef.current !== null) {
                  window.clearTimeout(timerRef.current);
                  timerRef.current = null;
                }
                setViewState(key);
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <span className="exp-badge exp-badge-neutral">Fixed Frame: min-height 280px</span>
      </div>

      {/* Consistent container height across all 4 states prevents layout jump */}
      <div
        className="exp-panel"
        style={{
          minHeight: '280px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: viewState === 'loaded' || viewState === 'loading' ? 'flex-start' : 'center',
          alignItems: viewState === 'loaded' || viewState === 'loading' ? 'stretch' : 'center',
        }}
      >
        {viewState === 'loaded' && (
          <div className="exp-stack" style={{ gap: '10px' }}>
            <div className="exp-row-between">
              <strong style={{ fontSize: '14px' }}>Published Modules</strong>
              <span className="exp-badge exp-badge-pass">3 Records Loaded</span>
            </div>
            {SAMPLE_RECORDS.map((row) => (
              <div
                key={row.id}
                className="exp-card exp-row-between"
                style={{ padding: '14px 16px' }}
              >
                <div>
                  <div className="exp-mono exp-muted" style={{ fontSize: '11px' }}>
                    {row.id}
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '14px' }}>{row.title}</div>
                </div>
                <div className="exp-row">
                  <span className="exp-badge exp-badge-neutral">{row.size}</span>
                  <span className="exp-badge exp-badge-accent">{row.latency}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {viewState === 'loading' && (
          <div className="exp-stack" style={{ gap: '10px' }} aria-busy="true" aria-label="Loading modules">
            <div className="exp-row-between">
              <div className="exp-shimmer" style={{ width: 140, height: 18, borderRadius: 6 }} />
              <div className="exp-shimmer" style={{ width: 96, height: 22, borderRadius: 999 }} />
            </div>
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="exp-card exp-row-between"
                style={{ padding: '14px 16px' }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <div className="exp-shimmer" style={{ width: 64, height: 12, borderRadius: 4 }} />
                  <div className="exp-shimmer" style={{ width: 180, height: 16, borderRadius: 4 }} />
                </div>
                <div className="exp-row">
                  <div className="exp-shimmer" style={{ width: 56, height: 22, borderRadius: 999 }} />
                  <div className="exp-shimmer" style={{ width: 48, height: 22, borderRadius: 999 }} />
                </div>
              </div>
            ))}
          </div>
        )}

        {viewState === 'empty' && (
          <div style={{ textAlign: 'center', maxWidth: 380 }}>
            <span className="exp-badge exp-badge-neutral">EMPTY COLLECTION</span>
            <h3 style={{ margin: '10px 0 6px', fontSize: '16px' }}>No modules published yet</h3>
            <p style={{ margin: '0 0 14px', fontSize: '13.5px', color: 'var(--text-secondary)' }}>
              Add your first experiment file under <code>src/experiments/</code> to populate this
              catalog view.
            </p>
            <button
              type="button"
              className="exp-btn exp-btn-primary"
              onClick={() => setViewState('loaded')}
            >
              Load Sample Records
            </button>
          </div>
        )}

        {viewState === 'error' && (
          <div style={{ textAlign: 'center', maxWidth: 400 }}>
            <span className="exp-badge exp-badge-fail">HTTP 503 · NETWORK ERROR</span>
            <h3 style={{ margin: '10px 0 6px', fontSize: '16px' }}>
              Unable to reach registry endpoint
            </h3>
            <p style={{ margin: '0 0 14px', fontSize: '13.5px', color: 'var(--text-secondary)' }}>
              The connection timed out while fetching module telemetry. Retry to simulate recovery.
            </p>
            <button type="button" className="exp-btn exp-btn-primary" onClick={handleRetry}>
              Retry Connection
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
