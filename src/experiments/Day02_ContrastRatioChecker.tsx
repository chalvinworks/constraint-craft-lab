import { useMemo, useState } from 'react';

function normalizeHex(input: string): string | null {
  const cleaned = input.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    return (
      '#' +
      cleaned
        .split('')
        .map((c) => c + c)
        .join('')
        .toUpperCase()
    );
  }
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return '#' + cleaned.toUpperCase();
  }
  return null;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return [r, g, b];
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((channel) => {
    const sRGB = channel / 255;
    return sRGB <= 0.03928 ? sRGB / 12.92 : Math.pow((sRGB + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function computeContrastRatio(fgHex: string, bgHex: string): number {
  const l1 = relativeLuminance(fgHex);
  const l2 = relativeLuminance(bgHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export default function Day02_ContrastRatioChecker() {
  const [fgHex, setFgHex] = useState('#0F172A');
  const [bgHex, setBgHex] = useState('#FFFFFF');
  const [fgDraft, setFgDraft] = useState('#0F172A');
  const [bgDraft, setBgDraft] = useState('#FFFFFF');

  const fgValid = normalizeHex(fgDraft) !== null;
  const bgValid = normalizeHex(bgDraft) !== null;

  const ratio = useMemo(() => computeContrastRatio(fgHex, bgHex), [fgHex, bgHex]);

  const checks = useMemo(
    () => [
      { label: 'AA Normal Text', threshold: '4.5 : 1', pass: ratio >= 4.5 },
      { label: 'AA Large Text', threshold: '3.0 : 1', pass: ratio >= 3.0 },
      { label: 'AAA Normal Text', threshold: '7.0 : 1', pass: ratio >= 7.0 },
      { label: 'AAA Large Text', threshold: '4.5 : 1', pass: ratio >= 4.5 },
    ],
    [ratio],
  );

  const handleFgInput = (val: string) => {
    setFgDraft(val);
    const norm = normalizeHex(val);
    if (norm) setFgHex(norm);
  };

  const handleBgInput = (val: string) => {
    setBgDraft(val);
    const norm = normalizeHex(val);
    if (norm) setBgHex(norm);
  };

  const handleSwap = () => {
    setFgHex(bgHex);
    setBgHex(fgHex);
    setFgDraft(bgHex);
    setBgDraft(fgHex);
  };

  return (
    <div className="exp-stack">
      <div className="exp-grid-2">
        <div className="exp-panel exp-stack">
          <div className="exp-row-between">
            <h3 className="exp-section-title" style={{ margin: 0 }}>
              Color Pair Input
            </h3>
            <button type="button" className="exp-btn exp-btn-sm" onClick={handleSwap}>
              ⇄ Swap Colors
            </button>
          </div>

          <div className="exp-grid-2">
            <div>
              <label htmlFor="d02-fg-text" className="exp-label">
                Foreground (Text)
              </label>
              <div className="exp-row">
                <input
                  type="color"
                  aria-label="Foreground color picker"
                  value={fgHex}
                  onChange={(e) => {
                    const upper = e.target.value.toUpperCase();
                    setFgHex(upper);
                    setFgDraft(upper);
                  }}
                  style={{ width: 42, height: 36, border: 'none', background: 'none', padding: 0 }}
                />
                <input
                  id="d02-fg-text"
                  className="exp-input exp-mono"
                  value={fgDraft}
                  onChange={(e) => handleFgInput(e.target.value)}
                  style={{ flex: 1 }}
                />
              </div>
              {!fgValid && (
                <span style={{ fontSize: '11.5px', color: 'var(--danger-text)' }}>
                  Enter valid 3 or 6-digit HEX
                </span>
              )}
            </div>

            <div>
              <label htmlFor="d02-bg-text" className="exp-label">
                Background (Surface)
              </label>
              <div className="exp-row">
                <input
                  type="color"
                  aria-label="Background color picker"
                  value={bgHex}
                  onChange={(e) => {
                    const upper = e.target.value.toUpperCase();
                    setBgHex(upper);
                    setBgDraft(upper);
                  }}
                  style={{ width: 42, height: 36, border: 'none', background: 'none', padding: 0 }}
                />
                <input
                  id="d02-bg-text"
                  className="exp-input exp-mono"
                  value={bgDraft}
                  onChange={(e) => handleBgInput(e.target.value)}
                  style={{ flex: 1 }}
                />
              </div>
              {!bgValid && (
                <span style={{ fontSize: '11.5px', color: 'var(--danger-text)' }}>
                  Enter valid 3 or 6-digit HEX
                </span>
              )}
            </div>
          </div>

          <div
            className="exp-card"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
            }}
          >
            <div>
              <div className="exp-muted">WCAG 2.1 Contrast Ratio</div>
              <div className="exp-mono" style={{ fontSize: '30px', fontWeight: 600 }}>
                {ratio.toFixed(2)} : 1
              </div>
            </div>
            <span className={`exp-badge ${ratio >= 4.5 ? 'exp-badge-pass' : 'exp-badge-fail'}`}>
              {ratio >= 7 ? 'AAA Ready' : ratio >= 4.5 ? 'AA Ready' : 'Low Contrast'}
            </span>
          </div>

          <div className="exp-grid-2">
            {checks.map((item) => (
              <div
                key={item.label}
                className="exp-card"
                style={{
                  padding: '12px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                }}
              >
                <div>
                  <div style={{ fontSize: '12.5px', fontWeight: 600 }}>{item.label}</div>
                  <div className="exp-mono exp-muted">{item.threshold}</div>
                </div>
                <span className={`exp-badge ${item.pass ? 'exp-badge-pass' : 'exp-badge-fail'}`}>
                  {item.pass ? 'PASS' : 'FAIL'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Live Preview */}
        <div
          style={{
            backgroundColor: bgHex,
            color: fgHex,
            borderRadius: '14px',
            border: 'var(--border-strong)',
            padding: '28px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '20px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span className="exp-mono" style={{ fontSize: '11.5px', opacity: 0.8 }}>
              LIVE TYPOGRAPHY PREVIEW · {fgHex} ON {bgHex}
            </span>
            <h3 style={{ margin: 0, fontSize: '22px', fontWeight: 700, lineHeight: 1.3 }}>
              Accessible contrast guarantees legibility across displays.
            </h3>
            <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.65 }}>
              Body copy at 14px requires at least a 4.5:1 ratio to satisfy WCAG 2.1 Level AA.
              Computing relative luminance directly in TypeScript removes external library overhead
              and ensures exact compliance.
            </p>
          </div>

          <div className="exp-row">
            <button
              type="button"
              style={{
                backgroundColor: fgHex,
                color: bgHex,
                border: `1px solid ${fgHex}`,
                borderRadius: '8px',
                padding: '9px 16px',
                fontWeight: 600,
                fontSize: '13px',
              }}
            >
              Primary Action
            </button>
            <button
              type="button"
              style={{
                backgroundColor: 'transparent',
                color: fgHex,
                border: `1.5px solid ${fgHex}`,
                borderRadius: '8px',
                padding: '9px 16px',
                fontWeight: 600,
                fontSize: '13px',
              }}
            >
              Secondary Outline
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
