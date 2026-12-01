import { useEffect, useState } from 'react';
import { dismissTender } from '../lib/api';
import type { Tender, TenderStatus } from '../lib/types';

/** Deciding / Interested / Not interested. "Not interested" asks first (see DismissDialog). */
export function DecisionButtons({ status, onChange, onNotInterested, label }: {
  status: TenderStatus;
  onChange: (s: TenderStatus) => void;
  onNotInterested: () => void;
  label: string;
}) {
  return (
    <div className="decision" role="group" aria-label={label}>
      <button aria-pressed={status === 'deciding'} onClick={() => onChange('deciding')}>Deciding</button>
      <button aria-pressed={status === 'interested'} className="yes" onClick={() => onChange('interested')}>✓ Interested</button>
      <button className="no" onClick={onNotInterested}>✕ Not interested</button>
    </div>
  );
}

/** Confirms, then deletes the tender for good (and keeps it from coming back in later reports). */
export function DismissDialog({ tender, onCancel, onDone }: { tender: Tender; onCancel: () => void; onDone: (id: string) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && !busy && onCancel();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [busy, onCancel]);

  const confirm = async () => {
    setBusy(true);
    setError(null);
    try {
      await dismissTender(tender);
      onDone(tender.id);
    } catch (e) {
      setError((e as Error).message);
      setBusy(false);
    }
  };

  return (
    <div className="preview-backdrop confirm-backdrop" onMouseDown={(e) => e.target === e.currentTarget && !busy && onCancel()}>
      <div className="confirm" role="alertdialog" aria-modal="true" aria-labelledby="dismiss-h" aria-describedby="dismiss-d">
        <h2 id="dismiss-h">Not interested: delete this tender?</h2>
        <p className="confirm-what">
          <strong>{tender.buyer}</strong>
          <span>{tender.title}</span>
        </p>
        <p id="dismiss-d" className="small">
          It will be <strong>deleted from the system</strong>, together with its notes, next step{tender.proposal_path ? ' and tailored Word draft' : ''}. It won't come back in
          later weekly reports. This can't be undone.
        </p>
        {error && <p className="error-note">{error}</p>}
        <div className="confirm-actions">
          <button className="btn btn-soft" onClick={onCancel} disabled={busy} autoFocus>
            Keep it
          </button>
          <button className="btn btn-danger" onClick={confirm} disabled={busy}>
            {busy ? 'Deleting…' : 'Yes, delete it'}
          </button>
        </div>
      </div>
    </div>
  );
}
