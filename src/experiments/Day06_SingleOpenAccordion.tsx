import { useState } from 'react';

interface AccordionTopic {
  id: string;
  title: string;
  tag: string;
  body: string;
}

const TOPICS: AccordionTopic[] = [
  {
    id: 'tokens',
    title: 'Design Token Architecture with CSS Custom Properties',
    tag: 'Styling',
    body: 'Centralizing surfaces, text hierarchy, semantic status colors, and radii in a single :root token layer lets every component stay consistent without runtime CSS-in-JS overhead.',
  },
  {
    id: 'glob-registry',
    title: 'Zero-Coupling Module Discovery via import.meta.glob',
    tag: 'Architecture',
    body: 'Vite static glob imports map files on disk to metadata entries at build time. Missing modules gracefully resolve to scheduled placeholders instead of breaking TypeScript compilation.',
  },
  {
    id: 'state-isolation',
    title: 'Self-Contained State & Effect Cleanup Boundaries',
    tag: 'React',
    body: 'Each interactive lab module owns its own timers, listeners, and namespaced localStorage keys, ensuring switching between days leaves zero leaked intervals or stale event handlers.',
  },
  {
    id: 'a11y-semantics',
    title: 'Semantic ARIA Contracts & Keyboard First Design',
    tag: 'Accessibility',
    body: 'Pairing native <button> triggers with aria-expanded, aria-controls, and region roles guarantees screen readers announce state transitions accurately without custom hacks.',
  },
  {
    id: 'layout-stability',
    title: 'Smooth Height Transitions Without Layout Jumps',
    tag: 'Motion',
    body: 'Animating CSS Grid rows between 0fr and 1fr provides hardware-friendly disclosure transitions without hard-coding fragile max-height pixel ceilings.',
  },
];

export default function Day06_SingleOpenAccordion() {
  const [openId, setOpenId] = useState<string | null>(TOPICS[0].id);
  const [allowCollapseAll, setAllowCollapseAll] = useState<boolean>(true);

  const handleToggle = (id: string) => {
    if (openId === id) {
      if (allowCollapseAll) {
        setOpenId(null);
      }
    } else {
      setOpenId(id);
    }
  };

  const handleToggleAllowCollapse = () => {
    setAllowCollapseAll((prev) => {
      const next = !prev;
      if (!next && openId === null) {
        setOpenId(TOPICS[0].id);
      }
      return next;
    });
  };

  return (
    <div className="exp-stack">
      <div className="exp-row-between">
        <span className="exp-muted">
          Open item:{' '}
          <strong className="exp-mono" style={{ color: 'var(--text-primary)' }}>
            {openId ?? 'none'}
          </strong>
        </span>

        <label
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '13px',
            fontWeight: 500,
            cursor: 'pointer',
          }}
        >
          <input
            type="checkbox"
            checked={allowCollapseAll}
            onChange={handleToggleAllowCollapse}
          />
          Allow Collapse All
        </label>
      </div>

      <div
        style={{
          border: 'var(--border-subtle)',
          borderRadius: '12px',
          overflow: 'hidden',
          background: 'var(--bg-surface)',
        }}
      >
        {TOPICS.map((topic, index) => {
          const isOpen = openId === topic.id;
          const buttonId = `d06-trigger-${topic.id}`;
          const panelId = `d06-panel-${topic.id}`;

          return (
            <div
              key={topic.id}
              style={{
                borderBottom: index < TOPICS.length - 1 ? 'var(--border-subtle)' : 'none',
              }}
            >
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => handleToggle(topic.id)}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '15px 18px',
                  border: 'none',
                  background: isOpen ? 'var(--bg-canvas)' : 'var(--bg-surface)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  transition: 'background-color 150ms ease',
                }}
              >
                <div className="exp-row">
                  <span className="exp-badge exp-badge-neutral">{topic.tag}</span>
                  <span style={{ fontWeight: 600, fontSize: '14px', color: 'var(--text-primary)' }}>
                    {topic.title}
                  </span>
                </div>
                <span
                  className="exp-mono"
                  aria-hidden="true"
                  style={{
                    fontSize: '16px',
                    color: isOpen ? 'var(--accent-primary)' : 'var(--text-muted)',
                    transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                    transition: 'transform 180ms ease',
                    display: 'inline-block',
                  }}
                >
                  +
                </span>
              </button>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                style={{
                  display: 'grid',
                  gridTemplateRows: isOpen ? '1fr' : '0fr',
                  transition: 'grid-template-rows 220ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <div style={{ overflow: 'hidden' }}>
                  <p
                    style={{
                      margin: 0,
                      padding: '0 18px 16px',
                      fontSize: '13.5px',
                      lineHeight: 1.6,
                      color: 'var(--text-secondary)',
                      background: isOpen ? 'var(--bg-canvas)' : 'var(--bg-surface)',
                    }}
                  >
                    {topic.body}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
