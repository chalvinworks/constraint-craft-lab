import { useEffect, useRef, useState } from 'react';

type ToastVariant = 'info' | 'confirmed' | 'warning';

interface ToastItem {
  id: number;
  variant: ToastVariant;
  title: string;
  message: string;
  duration: number;
  remaining: number;
  paused: boolean;
}

const MAX_TOASTS = 3;
const TOAST_DURATION_MS = 4500;

const VARIANT_META: Record<
  ToastVariant,
  { label: string; title: string; message: string; borderColor: string; barColor: string; badgeClass: string }
> = {
  info: {
    label: 'Neutral Info',
    title: 'Registry Synced',
    message: '31 experiment definitions verified against local metadata.',
    borderColor: '#CBD5E1',
    barColor: '#2563EB',
    badgeClass: 'exp-badge-accent',
  },
  confirmed: {
    label: 'Action Confirmed',
    title: 'Changes Saved',
    message: 'Your inspection state has been written to local storage.',
    borderColor: '#A7F3D0',
    barColor: '#065F46',
    badgeClass: 'exp-badge-pass',
  },
  warning: {
    label: 'Validation Warning',
    title: 'Constraint Alert',
    message: 'Input exceeds recommended threshold; review before exporting.',
    borderColor: 'rgba(185, 28, 28, 0.35)',
    barColor: '#B91C1C',
    badgeClass: 'exp-badge-fail',
  },
};

export default function Day04_MinimalToastStack() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const nextIdRef = useRef(1);
  const lastTickRef = useRef<number>(performance.now());

  const triggerToast = (variant: ToastVariant) => {
    const meta = VARIANT_META[variant];
    const id = nextIdRef.current++;
    const newToast: ToastItem = {
      id,
      variant,
      title: `${meta.title} #${id}`,
      message: meta.message,
      duration: TOAST_DURATION_MS,
      remaining: TOAST_DURATION_MS,
      paused: false,
    };

    setToasts((prev) => {
      const next = [...prev, newToast];
      // Strict constraint: max 3 active; 4th automatically drops oldest
      return next.length > MAX_TOASTS ? next.slice(next.length - MAX_TOASTS) : next;
    });
  };

  const dismissToast = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const setToastPaused = (id: number, paused: boolean) => {
    setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, paused } : t)));
  };

  useEffect(() => {
    lastTickRef.current = performance.now();
    const interval = window.setInterval(() => {
      const now = performance.now();
      const delta = now - lastTickRef.current;
      lastTickRef.current = now;

      setToasts((prev) => {
        if (prev.length === 0) return prev;
        return prev
          .map((t) => (t.paused ? t : { ...t, remaining: Math.max(0, t.remaining - delta) }))
          .filter((t) => t.remaining > 0);
      });
    }, 50);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="exp-stack">
      <div className="exp-row-between">
        <div className="exp-row">
          <button type="button" className="exp-btn exp-btn-primary" onClick={() => triggerToast('info')}>
            + Neutral Info
          </button>
          <button type="button" className="exp-btn" onClick={() => triggerToast('confirmed')}>
            + Action Confirmed
          </button>
          <button type="button" className="exp-btn exp-btn-danger" onClick={() => triggerToast('warning')}>
            + Validation Warning
          </button>
        </div>

        <div className="exp-row">
          <span className="exp-badge exp-badge-neutral">
            Active: {toasts.length} / {MAX_TOASTS}
          </span>
          <button
            type="button"
            className="exp-btn exp-btn-sm"
            disabled={toasts.length === 0}
            onClick={() => setToasts([])}
          >
            Clear All
          </button>
        </div>
      </div>

      <div
        className="exp-panel"
        style={{
          minHeight: '260px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: toasts.length === 0 ? 'center' : 'flex-start',
          gap: '12px',
        }}
        aria-live="polite"
      >
        {toasts.length === 0 ? (
          <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
            <div style={{ fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 4 }}>
              No active notifications
            </div>
            <div style={{ fontSize: '13px' }}>
              Trigger 4 toasts rapidly to observe the oldest toast evict automatically, or hover a
              toast to pause its countdown.
            </div>
          </div>
        ) : (
          toasts.map((toast) => {
            const meta = VARIANT_META[toast.variant];
            const pct = Math.max(0, (toast.remaining / toast.duration) * 100);
            return (
              <div
                key={toast.id}
                role="status"
                onMouseEnter={() => setToastPaused(toast.id, true)}
                onMouseLeave={() => setToastPaused(toast.id, false)}
                style={{
                  background: 'var(--bg-surface)',
                  border: `1px solid ${meta.borderColor}`,
                  borderRadius: '10px',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <div
                  style={{
                    padding: '12px 14px',
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: '12px',
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                    <div className="exp-row">
                      <span style={{ fontWeight: 600, fontSize: '13.5px' }}>{toast.title}</span>
                      <span className={`exp-badge ${meta.badgeClass}`}>
                        {toast.paused ? 'PAUSED' : `${(toast.remaining / 1000).toFixed(1)}s`}
                      </span>
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                      {toast.message}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="exp-btn exp-btn-sm"
                    aria-label={`Dismiss ${toast.title}`}
                    onClick={() => dismissToast(toast.id)}
                  >
                    ×
                  </button>
                </div>

                <div style={{ height: '3px', background: 'var(--bg-surface-subtle)', width: '100%' }}>
                  <div
                    style={{
                      height: '100%',
                      width: `${pct}%`,
                      background: meta.barColor,
                      transition: 'width 50ms linear',
                    }}
                  />
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
