import { useMemo, useRef, useState } from 'react';

interface Participant {
  id: number;
  name: string;
  customAmount: number;
}

export default function Day11_FairSplitBill() {
  const [subtotal, setSubtotal] = useState<number>(100);
  const [taxServicePct, setTaxServicePct] = useState<number>(15);
  const [mode, setMode] = useState<'equal' | 'custom'>('equal');
  const [newName, setNewName] = useState('');
  const nextIdRef = useRef(4);

  const [participants, setParticipants] = useState<Participant[]>([
    { id: 1, name: 'Alya', customAmount: 40 },
    { id: 2, name: 'Bima', customAmount: 40 },
    { id: 3, name: 'Citra', customAmount: 35 },
  ]);

  const finalTotalCents = useMemo(() => {
    const raw = Math.max(0, subtotal) * (1 + Math.max(0, taxServicePct) / 100);
    return Math.round(raw * 100);
  }, [subtotal, taxServicePct]);

  const finalTotal = finalTotalCents / 100;

  // Exact integer-cent distribution so sum(shares) === finalTotalCents ALWAYS
  const equalBreakdown = useMemo(() => {
    const count = participants.length;
    if (count === 0) return [];
    const baseCents = Math.floor(finalTotalCents / count);
    const remainderCents = finalTotalCents - baseCents * count;
    return participants.map((p, idx) => {
      const extraCent = idx < remainderCents ? 1 : 0;
      return {
        id: p.id,
        name: p.name,
        cents: baseCents + extraCent,
        hasRemainder: extraCent === 1,
      };
    });
  }, [participants, finalTotalCents]);

  const customSumCents = useMemo(
    () => participants.reduce((acc, p) => acc + Math.round(Math.max(0, p.customAmount) * 100), 0),
    [participants],
  );

  const customDiffCents = finalTotalCents - customSumCents;

  const addParticipant = () => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    setParticipants((prev) => [
      ...prev,
      { id: nextIdRef.current++, name: trimmed, customAmount: 0 },
    ]);
    setNewName('');
  };

  const removeParticipant = (id: number) => {
    if (participants.length <= 1) return;
    setParticipants((prev) => prev.filter((p) => p.id !== id));
  };

  const updateCustomAmount = (id: number, value: number) => {
    setParticipants((prev) =>
      prev.map((p) => (p.id === id ? { ...p, customAmount: Math.max(0, value) } : p)),
    );
  };

  const equalSumCents = equalBreakdown.reduce((acc, item) => acc + item.cents, 0);

  return (
    <div className="exp-stack">
      <div className="exp-grid-3">
        <div>
          <label htmlFor="d11-subtotal" className="exp-label">
            Base Bill Amount ($)
          </label>
          <input
            id="d11-subtotal"
            type="number"
            min={0}
            step="0.01"
            className="exp-input exp-mono"
            value={subtotal}
            onChange={(e) => setSubtotal(Number(e.target.value) || 0)}
          />
        </div>

        <div>
          <label htmlFor="d11-tax" className="exp-label">
            Tax &amp; Service (%)
          </label>
          <input
            id="d11-tax"
            type="number"
            min={0}
            max={100}
            step="0.5"
            className="exp-input exp-mono"
            value={taxServicePct}
            onChange={(e) => setTaxServicePct(Number(e.target.value) || 0)}
          />
        </div>

        <div className="exp-panel" style={{ padding: '10px 14px' }}>
          <div className="exp-muted">Final Bill Total</div>
          <div className="exp-mono" style={{ fontSize: '22px', fontWeight: 600 }}>
            ${finalTotal.toFixed(2)}
          </div>
        </div>
      </div>

      <div className="exp-row-between">
        <div className="exp-row">
          <button
            type="button"
            className={`exp-btn exp-btn-sm ${mode === 'equal' ? 'exp-btn-primary' : ''}`}
            onClick={() => setMode('equal')}
          >
            Equal Split (Exact Cents)
          </button>
          <button
            type="button"
            className={`exp-btn exp-btn-sm ${mode === 'custom' ? 'exp-btn-primary' : ''}`}
            onClick={() => setMode('custom')}
          >
            Custom Amount
          </button>
        </div>

        <form
          className="exp-row"
          onSubmit={(e) => {
            e.preventDefault();
            addParticipant();
          }}
        >
          <input
            className="exp-input"
            style={{ width: 170 }}
            placeholder="Add participant..."
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            aria-label="New participant name"
          />
          <button type="submit" className="exp-btn exp-btn-sm">
            + Add
          </button>
        </form>
      </div>

      <div className="exp-table-wrap">
        <table className="exp-table">
          <thead>
            <tr>
              <th>Participant</th>
              <th>Share</th>
              <th>Rounding / Status</th>
              <th style={{ textAlign: 'right' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {mode === 'equal'
              ? equalBreakdown.map((item) => (
                  <tr key={item.id}>
                    <td style={{ fontWeight: 500 }}>{item.name}</td>
                    <td className="exp-mono" style={{ fontWeight: 600 }}>
                      ${(item.cents / 100).toFixed(2)}
                    </td>
                    <td>
                      {item.hasRemainder ? (
                        <span className="exp-badge exp-badge-accent">+$0.01 remainder</span>
                      ) : (
                        <span className="exp-badge exp-badge-neutral">Exact base</span>
                      )}
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button
                        type="button"
                        className="exp-btn exp-btn-sm"
                        disabled={participants.length <= 1}
                        onClick={() => removeParticipant(item.id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))
              : participants.map((p) => (
                  <tr key={p.id}>
                    <td style={{ fontWeight: 500 }}>{p.name}</td>
                    <td>
                      <input
                        type="number"
                        min={0}
                        step="0.01"
                        className="exp-input exp-mono"
                        style={{ width: 120 }}
                        value={p.customAmount}
                        aria-label={`Custom amount for ${p.name}`}
                        onChange={(e) => updateCustomAmount(p.id, Number(e.target.value) || 0)}
                      />
                    </td>
                    <td className="exp-mono exp-muted">
                      {finalTotal > 0 ? `${((p.customAmount / finalTotal) * 100).toFixed(1)}%` : '0.0%'}
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button
                        type="button"
                        className="exp-btn exp-btn-sm"
                        disabled={participants.length <= 1}
                        onClick={() => removeParticipant(p.id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
          </tbody>
        </table>
      </div>

      <div className="exp-panel exp-row-between">
        {mode === 'equal' ? (
          <>
            <span className="exp-mono" style={{ fontSize: '13px' }}>
              Sum of Shares: ${(equalSumCents / 100).toFixed(2)} / Final Total: $
              {finalTotal.toFixed(2)}
            </span>
            <span className="exp-badge exp-badge-pass">EXACT MATCH ($0.00 DRIFT)</span>
          </>
        ) : (
          <>
            <span className="exp-mono" style={{ fontSize: '13px' }}>
              Allocated: ${(customSumCents / 100).toFixed(2)} / Target: ${finalTotal.toFixed(2)}
            </span>
            <span
              className={`exp-badge ${customDiffCents === 0 ? 'exp-badge-pass' : 'exp-badge-fail'}`}
            >
              {customDiffCents === 0
                ? 'BALANCED'
                : customDiffCents > 0
                  ? `UNALLOCATED: $${(customDiffCents / 100).toFixed(2)}`
                  : `OVER BY: $${(Math.abs(customDiffCents) / 100).toFixed(2)}`}
            </span>
          </>
        )}
      </div>
    </div>
  );
}
