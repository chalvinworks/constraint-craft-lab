import { useEffect, useRef, useState } from 'react';

type DialogMode = null | 'modal' | 'drawer';

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function Day05_AccessibleModalDrawer() {
  const [mode, setMode] = useState<DialogMode>(null);
  const [lastClosedInfo, setLastClosedInfo] = useState<string>('No dialog opened yet.');
  const [noteInput, setNoteInput] = useState('Keyboard focus trap verified');

  const modalTriggerRef = useRef<HTMLButtonElement | null>(null);
  const drawerTriggerRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  const openDialog = (nextMode: 'modal' | 'drawer', triggerEl: HTMLButtonElement | null) => {
    lastTriggerRef.current = triggerEl;
    setMode(nextMode);
  };

  const closeDialog = (reason: string) => {
    const prevMode = mode;
    setMode(null);
    setLastClosedInfo(
      `Closed ${prevMode === 'modal' ? 'Center Modal' : 'Side Drawer'} via ${reason}. Focus restored to trigger.`,
    );
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!mode) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const container = dialogRef.current;
    const focusables = container
      ? Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
      : [];
    focusables[0]?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        closeDialog('Escape key');
        return;
      }

      if (e.key === 'Tab' && container) {
        const elements = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
        if (elements.length === 0) return;

        const first = elements[0];
        const last = elements[elements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !container.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last || !container.contains(document.activeElement)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown, true);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [mode]);

  return (
    <div className="exp-stack">
      <div className="exp-row">
        <button
          ref={modalTriggerRef}
          type="button"
          className="exp-btn exp-btn-primary"
          onClick={() => openDialog('modal', modalTriggerRef.current)}
        >
          Open Center Modal
        </button>
        <button
          ref={drawerTriggerRef}
          type="button"
          className="exp-btn"
          onClick={() => openDialog('drawer', drawerTriggerRef.current)}
        >
          Open Side Drawer
        </button>
      </div>

      <div className="exp-panel exp-stack">
        <div className="exp-row-between">
          <span className="exp-section-title" style={{ margin: 0 }}>
            Focus Trap &amp; Scroll Lock Telemetry
          </span>
          <span className={`exp-badge ${mode ? 'exp-badge-accent' : 'exp-badge-neutral'}`}>
            {mode ? `OPEN (${mode.toUpperCase()})` : 'CLOSED'}
          </span>
        </div>
        <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--text-secondary)' }}>
          {lastClosedInfo}
        </p>
        <div className="exp-muted">
          Tip: Open either dialog, press <span className="exp-kbd">Tab</span> or{' '}
          <span className="exp-kbd">Shift</span> + <span className="exp-kbd">Tab</span> repeatedly to
          verify focus stays trapped inside, then press <span className="exp-kbd">Esc</span> to
          return focus directly to the trigger button.
        </div>
      </div>

      {mode && (
        <div
          onClick={() => closeDialog('backdrop click')}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            background: 'rgba(15, 23, 42, 0.45)',
            backdropFilter: 'blur(3px)',
            display: 'flex',
            alignItems: mode === 'modal' ? 'center' : 'stretch',
            justifyContent: mode === 'modal' ? 'center' : 'flex-end',
            padding: mode === 'modal' ? '20px' : '0',
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="d05-dialog-title"
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'var(--bg-surface)',
              width: mode === 'modal' ? 'min(480px, 100%)' : 'min(420px, 100%)',
              borderRadius: mode === 'modal' ? '16px' : '16px 0 0 16px',
              padding: '24px',
              boxShadow: 'var(--shadow-stage)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '20px',
            }}
          >
            <div className="exp-stack">
              <div className="exp-row-between">
                <h3 id="d05-dialog-title" style={{ margin: 0, fontSize: '18px', fontWeight: 600 }}>
                  {mode === 'modal' ? 'Accessible Center Modal' : 'Accessible Side Drawer'}
                </h3>
                <button
                  type="button"
                  className="exp-btn exp-btn-sm"
                  aria-label="Close dialog"
                  onClick={() => closeDialog('close button')}
                >
                  ×
                </button>
              </div>

              <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--text-secondary)' }}>
                Background scrolling is locked and keyboard focus cycles strictly inside this dialog.
              </p>

              <div>
                <label htmlFor="d05-input" className="exp-label">
                  Focusable Test Field
                </label>
                <input
                  id="d05-input"
                  className="exp-input"
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                />
              </div>
            </div>

            <div className="exp-row" style={{ justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="exp-btn"
                onClick={() => closeDialog('Cancel button')}
              >
                Cancel
              </button>
              <button
                type="button"
                className="exp-btn exp-btn-primary"
                onClick={() => closeDialog('Confirm button')}
              >
                Confirm &amp; Restore Focus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
