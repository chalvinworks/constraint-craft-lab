import { useState } from 'react';

interface PlanTier {
  id: 'starter' | 'pro' | 'team';
  name: string;
  baseMonthlyUsd: number;
  tagline: string;
  features: string[];
}

const ANNUAL_DISCOUNT_RATE = 0.2;

// Single source of truth for all pricing calculations
const PLAN_TIERS: PlanTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    baseMonthlyUsd: 15,
    tagline: 'For solo builders shipping focused prototypes.',
    features: ['Up to 5 active workspaces', 'Standard CSS token exports', 'Community support'],
  },
  {
    id: 'pro',
    name: 'Pro Studio',
    baseMonthlyUsd: 39,
    tagline: 'For senior frontend engineers & independent studios.',
    features: [
      'Unlimited interactive sandboxes',
      'Automated WCAG & CLS audits',
      'Priority release channel',
    ],
  },
  {
    id: 'team',
    name: 'Team',
    baseMonthlyUsd: 89,
    tagline: 'For product engineering squads standardizing UI craft.',
    features: [
      'Up to 15 team seats included',
      'Shared token registry & CI gates',
      'Dedicated design systems review',
    ],
  },
];

export default function Day08_SmartPricingToggle() {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('annual');
  const [selectedPlanId, setSelectedPlanId] = useState<PlanTier['id']>('pro');

  const isAnnual = billing === 'annual';
  const selectedPlan = PLAN_TIERS.find((p) => p.id === selectedPlanId) ?? PLAN_TIERS[1];

  const computePricing = (baseMonthly: number) => {
    const monthlyRate = isAnnual ? baseMonthly * (1 - ANNUAL_DISCOUNT_RATE) : baseMonthly;
    const annualTotal = monthlyRate * 12;
    const fullAnnualTotal = baseMonthly * 12;
    const annualSavings = fullAnnualTotal - annualTotal;
    return { monthlyRate, annualTotal, annualSavings };
  };

  const selectedCalc = computePricing(selectedPlan.baseMonthlyUsd);

  return (
    <div className="exp-stack">
      <div className="exp-row-between">
        <div>
          <h3 className="exp-section-title" style={{ margin: 0 }}>
            Billing Cadence
          </h3>
          <span className="exp-muted">
            All monthly, annual, and savings totals derive from one base rate array.
          </span>
        </div>

        <div
          role="group"
          aria-label="Billing interval"
          style={{
            display: 'inline-flex',
            background: 'var(--bg-surface-subtle)',
            padding: '4px',
            borderRadius: '10px',
            border: 'var(--border-subtle)',
            gap: '4px',
          }}
        >
          <button
            type="button"
            className={`exp-btn exp-btn-sm ${!isAnnual ? 'exp-btn-primary' : ''}`}
            style={{ border: 'none' }}
            onClick={() => setBilling('monthly')}
          >
            Monthly
          </button>
          <button
            type="button"
            className={`exp-btn exp-btn-sm ${isAnnual ? 'exp-btn-primary' : ''}`}
            style={{ border: 'none' }}
            onClick={() => setBilling('annual')}
          >
            Annual (Save 20%)
          </button>
        </div>
      </div>

      <div className="exp-grid-3">
        {PLAN_TIERS.map((plan) => {
          const { monthlyRate, annualTotal, annualSavings } = computePricing(plan.baseMonthlyUsd);
          const isSelected = plan.id === selectedPlanId;

          return (
            <div
              key={plan.id}
              className="exp-card"
              style={{
                border: isSelected ? '2px solid var(--accent-primary)' : 'var(--border-subtle)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '16px',
              }}
            >
              <div className="exp-stack" style={{ gap: '10px' }}>
                <div className="exp-row-between">
                  <span style={{ fontSize: '16px', fontWeight: 600 }}>{plan.name}</span>
                  {isAnnual && (
                    <span className="exp-badge exp-badge-pass">
                      Save ${annualSavings.toFixed(0)}/yr
                    </span>
                  )}
                </div>

                <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-secondary)' }}>
                  {plan.tagline}
                </p>

                <div>
                  <span className="exp-mono" style={{ fontSize: '30px', fontWeight: 600 }}>
                    ${monthlyRate.toFixed(2)}
                  </span>
                  <span className="exp-muted"> / month</span>
                  <div className="exp-mono exp-muted" style={{ marginTop: 2 }}>
                    {isAnnual
                      ? `Billed $${annualTotal.toFixed(2)} annually`
                      : `$${(plan.baseMonthlyUsd * 12).toFixed(2)}/yr without annual discount`}
                  </div>
                </div>

                <ul
                  style={{
                    margin: '6px 0 0',
                    paddingLeft: '18px',
                    fontSize: '13px',
                    color: 'var(--text-secondary)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '5px',
                  }}
                >
                  {plan.features.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                className={`exp-btn ${isSelected ? 'exp-btn-primary' : ''}`}
                style={{ width: '100%' }}
                onClick={() => setSelectedPlanId(plan.id)}
              >
                {isSelected ? 'Selected Plan' : `Select ${plan.name}`}
              </button>
            </div>
          );
        })}
      </div>

      <div className="exp-panel exp-row-between">
        <div>
          <div style={{ fontWeight: 600, fontSize: '14px' }}>
            Active Selection: {selectedPlan.name} ({isAnnual ? 'Annual' : 'Monthly'})
          </div>
          <div className="exp-muted">
            Base rate: ${selectedPlan.baseMonthlyUsd}/mo · Effective: $
            {selectedCalc.monthlyRate.toFixed(2)}/mo · Annual total: $
            {selectedCalc.annualTotal.toFixed(2)}
          </div>
        </div>
        <span className={`exp-badge ${isAnnual ? 'exp-badge-pass' : 'exp-badge-neutral'}`}>
          {isAnnual ? `Saving $${selectedCalc.annualSavings.toFixed(2)} / year` : 'No annual discount'}
        </span>
      </div>
    </div>
  );
}
