import { useState } from 'react';

interface FormState {
  projectName: string;
  ownerEmail: string;
  category: string;
  constraintRule: string;
  maxBundleKb: string;
}

const STEPS = ['Project Identity', 'Constraint Setup', 'Review & Confirm'];

export default function Day09_MultiStepStepper() {
  const [step, setStep] = useState<number>(0);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [form, setForm] = useState<FormState>({
    projectName: '',
    ownerEmail: '',
    category: 'UI & Layout',
    constraintRule: '',
    maxBundleKb: '12',
  });

  const validateStep0 = () => {
    const errors: Partial<Record<keyof FormState, string>> = {};
    if (form.projectName.trim().length < 3) {
      errors.projectName = 'Project name must be at least 3 characters.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.ownerEmail.trim())) {
      errors.ownerEmail = 'Enter a valid email address.';
    }
    return errors;
  };

  const validateStep1 = () => {
    const errors: Partial<Record<keyof FormState, string>> = {};
    if (form.constraintRule.trim().length < 10) {
      errors.constraintRule = 'Describe the measurable constraint (min 10 characters).';
    }
    const kb = Number(form.maxBundleKb);
    if (!Number.isFinite(kb) || kb <= 0 || kb > 250) {
      errors.maxBundleKb = 'Bundle budget must be between 1 and 250 KB.';
    }
    return errors;
  };

  const step0Errors = validateStep0();
  const step1Errors = validateStep1();
  const isStep0Valid = Object.keys(step0Errors).length === 0;
  const isStep1Valid = Object.keys(step1Errors).length === 0;

  const handleNext = () => {
    if (step === 0) {
      setTouched((prev) => ({ ...prev, projectName: true, ownerEmail: true }));
      if (!isStep0Valid) return;
      setStep(1);
    } else if (step === 1) {
      setTouched((prev) => ({ ...prev, constraintRule: true, maxBundleKb: true }));
      if (!isStep1Valid) return;
      setStep(2);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setStep(0);
    setTouched({});
    setForm({
      projectName: '',
      ownerEmail: '',
      category: 'UI & Layout',
      constraintRule: '',
      maxBundleKb: '12',
    });
  };

  return (
    <div className="exp-stack">
      {/* Stepper Header */}
      <div className="exp-grid-3">
        {STEPS.map((label, idx) => {
          const isCompleted = idx < step || submitted;
          const isActive = idx === step && !submitted;
          return (
            <div
              key={label}
              className="exp-card"
              style={{
                padding: '12px 14px',
                border: isActive ? '1.5px solid var(--accent-primary)' : 'var(--border-subtle)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}
            >
              <span
                className="exp-mono"
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: '50%',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: 600,
                  background: isCompleted
                    ? 'var(--status-live-bg)'
                    : isActive
                      ? 'var(--accent-primary)'
                      : 'var(--bg-surface-subtle)',
                  color: isCompleted
                    ? 'var(--status-live-text)'
                    : isActive
                      ? '#FFFFFF'
                      : 'var(--text-muted)',
                  border: isCompleted ? '1px solid var(--status-live-border)' : 'none',
                }}
              >
                {isCompleted ? '✓' : idx + 1}
              </span>
              <div>
                <div className="exp-mono exp-muted" style={{ fontSize: '10.5px' }}>
                  STEP 0{idx + 1}
                </div>
                <div style={{ fontWeight: 600, fontSize: '13px' }}>{label}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Step Body */}
      <div className="exp-panel exp-stack">
        {submitted ? (
          <div className="exp-stack" style={{ alignItems: 'flex-start' }}>
            <span className="exp-badge exp-badge-pass">CONFIRMED</span>
            <h3 style={{ margin: 0, fontSize: '18px' }}>
              Experiment Specification Registered: {form.projectName}
            </h3>
            <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--text-secondary)' }}>
              All required steps passed validation before submission.
            </p>
            <button type="button" className="exp-btn exp-btn-primary" onClick={handleReset}>
              Start New Specification
            </button>
          </div>
        ) : step === 0 ? (
          <div className="exp-stack">
            <h3 className="exp-section-title" style={{ margin: 0 }}>
              1. Project Identity
            </h3>
            <div className="exp-grid-2">
              <div>
                <label htmlFor="d09-name" className="exp-label">
                  Experiment Name *
                </label>
                <input
                  id="d09-name"
                  className="exp-input"
                  value={form.projectName}
                  placeholder="e.g. Zero-CLS Data Table"
                  onChange={(e) => setForm({ ...form, projectName: e.target.value })}
                  onBlur={() => setTouched((p) => ({ ...p, projectName: true }))}
                />
                {touched.projectName && step0Errors.projectName && (
                  <div style={{ color: 'var(--danger-text)', fontSize: '12px', marginTop: 4 }}>
                    {step0Errors.projectName}
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="d09-email" className="exp-label">
                  Maintainer Email *
                </label>
                <input
                  id="d09-email"
                  type="email"
                  className="exp-input"
                  value={form.ownerEmail}
                  placeholder="engineer@studio.dev"
                  onChange={(e) => setForm({ ...form, ownerEmail: e.target.value })}
                  onBlur={() => setTouched((p) => ({ ...p, ownerEmail: true }))}
                />
                {touched.ownerEmail && step0Errors.ownerEmail && (
                  <div style={{ color: 'var(--danger-text)', fontSize: '12px', marginTop: 4 }}>
                    {step0Errors.ownerEmail}
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : step === 1 ? (
          <div className="exp-stack">
            <h3 className="exp-section-title" style={{ margin: 0 }}>
              2. Constraint Setup
            </h3>
            <div className="exp-grid-2">
              <div>
                <label htmlFor="d09-category" className="exp-label">
                  Category
                </label>
                <select
                  id="d09-category"
                  className="exp-select"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  <option value="UI & Layout">UI &amp; Layout</option>
                  <option value="Logic & Tools">Logic &amp; Tools</option>
                  <option value="Motion & A11y">Motion &amp; A11y</option>
                </select>
              </div>

              <div>
                <label htmlFor="d09-kb" className="exp-label">
                  Max Bundle Budget (KB) *
                </label>
                <input
                  id="d09-kb"
                  type="number"
                  className="exp-input exp-mono"
                  value={form.maxBundleKb}
                  onChange={(e) => setForm({ ...form, maxBundleKb: e.target.value })}
                  onBlur={() => setTouched((p) => ({ ...p, maxBundleKb: true }))}
                />
                {touched.maxBundleKb && step1Errors.maxBundleKb && (
                  <div style={{ color: 'var(--danger-text)', fontSize: '12px', marginTop: 4 }}>
                    {step1Errors.maxBundleKb}
                  </div>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="d09-rule" className="exp-label">
                Measurable Constraint Rule *
              </label>
              <textarea
                id="d09-rule"
                className="exp-textarea"
                rows={2}
                value={form.constraintRule}
                placeholder="e.g. Must compute all sorting immutably without external dependencies."
                onChange={(e) => setForm({ ...form, constraintRule: e.target.value })}
                onBlur={() => setTouched((p) => ({ ...p, constraintRule: true }))}
              />
              {touched.constraintRule && step1Errors.constraintRule && (
                <div style={{ color: 'var(--danger-text)', fontSize: '12px', marginTop: 4 }}>
                  {step1Errors.constraintRule}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="exp-stack">
            <h3 className="exp-section-title" style={{ margin: 0 }}>
              3. Review &amp; Confirm
            </h3>
            <div className="exp-card exp-stack" style={{ gap: '8px' }}>
              <div className="exp-row-between">
                <span className="exp-muted">Project Name</span>
                <strong>{form.projectName}</strong>
              </div>
              <div className="exp-row-between">
                <span className="exp-muted">Maintainer Email</span>
                <span className="exp-mono">{form.ownerEmail}</span>
              </div>
              <div className="exp-row-between">
                <span className="exp-muted">Category &amp; Budget</span>
                <span className="exp-mono">
                  {form.category} · {form.maxBundleKb} KB
                </span>
              </div>
              <div>
                <div className="exp-muted">Constraint Rule</div>
                <div style={{ marginTop: 4, fontSize: '13.5px' }}>{form.constraintRule}</div>
              </div>
            </div>
          </div>
        )}

        {!submitted && (
          <div className="exp-row-between" style={{ paddingTop: '8px', borderTop: 'var(--border-subtle)' }}>
            <button
              type="button"
              className="exp-btn"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
            >
              ← Back
            </button>

            {step < 2 ? (
              <button type="button" className="exp-btn exp-btn-primary" onClick={handleNext}>
                Next Step →
              </button>
            ) : (
              <button
                type="button"
                className="exp-btn exp-btn-primary"
                onClick={() => setSubmitted(true)}
              >
                Confirm &amp; Register
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
