import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

interface TabItem {
  id: string;
  label: string;
  headline: string;
  description: string;
  metrics: { label: string; value: string }[];
}

const TABS: TabItem[] = [
  {
    id: 'overview',
    label: 'Overview',
    headline: 'System Health & Workspace Overview',
    description:
      'High-level operational snapshot tracking build stability, bundle footprint, and deployment readiness.',
    metrics: [
      { label: 'Build Status', value: 'Passing' },
      { label: 'Active Modules', value: '31 / 31' },
      { label: 'Zero-Dep Score', value: '100%' },
    ],
  },
  {
    id: 'analytics',
    label: 'Analytics',
    headline: 'Interaction Latency & Rendering Telemetry',
    description:
      'Measured paint timings and frame budgets across desktop, tablet, and mobile viewports.',
    metrics: [
      { label: 'Median INP', value: '18 ms' },
      { label: 'CLS Score', value: '0.000' },
      { label: 'Frame Rate', value: '60 fps' },
    ],
  },
  {
    id: 'releases',
    label: 'Releases',
    headline: 'Daily Incremental Release Cadence',
    description:
      'Each day ships a single isolated experiment module without touching the core shell registry.',
    metrics: [
      { label: 'Release Branch', value: 'main' },
      { label: 'Registry Mode', value: 'import.meta.glob' },
      { label: 'Latest Tag', value: 'v1.31.0' },
    ],
  },
  {
    id: 'settings',
    label: 'Settings',
    headline: 'Component Configuration & Density',
    description:
      'Adjust padding scale and inspect live DOM measurements driving the pill indicator transform.',
    metrics: [
      { label: 'Keyboard Nav', value: 'ArrowLeft / Right' },
      { label: 'Transition', value: '220ms cubic-bezier' },
      { label: 'ARIA Pattern', value: 'tablist / tab' },
    ],
  },
];

export default function Day03_SegmentedPillSwitch() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [density, setDensity] = useState<'compact' | 'comfortable'>('comfortable');
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const measureActiveTab = useCallback(() => {
    const activeEl = tabRefs.current[activeIndex];
    if (activeEl) {
      setIndicator({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
      });
    }
  }, [activeIndex]);

  useLayoutEffect(() => {
    measureActiveTab();
  }, [measureActiveTab, density]);

  useEffect(() => {
    window.addEventListener('resize', measureActiveTab);
    return () => window.removeEventListener('resize', measureActiveTab);
  }, [measureActiveTab]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (activeIndex + 1) % TABS.length;
      setActiveIndex(next);
      tabRefs.current[next]?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (activeIndex - 1 + TABS.length) % TABS.length;
      setActiveIndex(prev);
      tabRefs.current[prev]?.focus();
    }
  };

  const activeTab = TABS[activeIndex];

  return (
    <div className="exp-stack">
      <div className="exp-row-between">
        <div
          role="tablist"
          aria-label="Workspace sections"
          onKeyDown={handleKeyDown}
          style={{
            position: 'relative',
            display: 'inline-flex',
            alignItems: 'center',
            background: 'var(--bg-surface-subtle)',
            padding: density === 'compact' ? '4px' : '5px',
            borderRadius: '12px',
            border: 'var(--border-subtle)',
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: density === 'compact' ? '4px' : '5px',
              bottom: density === 'compact' ? '4px' : '5px',
              left: 0,
              width: `${indicator.width}px`,
              transform: `translateX(${indicator.left}px)`,
              transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), width 220ms cubic-bezier(0.22, 1, 0.36, 1)',
              background: 'var(--bg-surface)',
              borderRadius: '9px',
              boxShadow: '0 1px 3px rgba(15, 23, 42, 0.08)',
              pointerEvents: 'none',
            }}
          />

          {TABS.map((tab, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`d03-tab-${tab.id}`}
                aria-selected={isSelected}
                aria-controls={`d03-panel-${tab.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                style={{
                  position: 'relative',
                  zIndex: 1,
                  border: 'none',
                  background: 'transparent',
                  padding: density === 'compact' ? '6px 14px' : '9px 18px',
                  fontSize: density === 'compact' ? '12.5px' : '13.5px',
                  fontWeight: isSelected ? 600 : 500,
                  color: isSelected ? 'var(--accent-primary)' : 'var(--text-secondary)',
                  borderRadius: '9px',
                  transition: 'color 150ms ease',
                  whiteSpace: 'nowrap',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="exp-row">
          <span className="exp-muted">Size:</span>
          <button
            type="button"
            className={`exp-btn exp-btn-sm ${density === 'compact' ? 'exp-btn-primary' : ''}`}
            onClick={() => setDensity('compact')}
          >
            Compact
          </button>
          <button
            type="button"
            className={`exp-btn exp-btn-sm ${density === 'comfortable' ? 'exp-btn-primary' : ''}`}
            onClick={() => setDensity('comfortable')}
          >
            Comfortable
          </button>
        </div>
      </div>

      <div
        role="tabpanel"
        id={`d03-panel-${activeTab.id}`}
        aria-labelledby={`d03-tab-${activeTab.id}`}
        className="exp-panel exp-stack"
      >
        <div className="exp-row-between">
          <div>
            <h3 style={{ margin: '0 0 4px', fontSize: '16px', fontWeight: 600 }}>
              {activeTab.headline}
            </h3>
            <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--text-secondary)' }}>
              {activeTab.description}
            </p>
          </div>
          <span className="exp-badge exp-badge-accent">
            translateX({Math.round(indicator.left)}px) · {Math.round(indicator.width)}px
          </span>
        </div>

        <div className="exp-grid-3">
          {activeTab.metrics.map((m) => (
            <div key={m.label} className="exp-card">
              <div className="exp-muted">{m.label}</div>
              <div className="exp-mono" style={{ fontSize: '18px', fontWeight: 600, marginTop: 4 }}>
                {m.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
