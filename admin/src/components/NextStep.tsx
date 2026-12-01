import { useEffect, useState, type FormEvent } from 'react';
import { Field } from './ui';
import { addDays, today } from '../lib/dates';

const QUICK: [string, number][] = [
  ['Today', 0],
  ['Tomorrow', 1],
  ['In 3 days', 3],
  ['Next week', 7],
];

/**
 * "What's next and when": the single follow-up for a lead or tender.
 * Mark done → note what happened (optional) and set the following step in one go.
 */
export default function NextStep({
  step,
  date,
  placeholder,
  onSave,
  onDone,
}: {
  step: string | null;
  date: string | null;
  placeholder: string;
  onSave: (change: { step?: string | null; date?: string | null }) => void;
  onDone: (done: { outcome: string; nextStep: string | null; nextDate: string | null }) => Promise<void>;
}) {
  const [text, setText] = useState(step ?? '');
  const [finishing, setFinishing] = useState(false);
  const [outcome, setOutcome] = useState('');
  const [nextStep, setNextStep] = useState('');
  const [nextDate, setNextDate] = useState(addDays(today(), 3));
  const [busy, setBusy] = useState(false);
  const t = today();
  useEffect(() => setText(step ?? ''), [step]);

  const finish = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    await onDone({ outcome: outcome.trim(), nextStep: nextStep.trim() || null, nextDate: nextStep.trim() ? nextDate || null : null });
    setBusy(false);
    setFinishing(false);
    setOutcome('');
    setNextStep('');
  };

  return (
    <section className={`next-step${date && date < t ? ' overdue' : date === t ? ' due' : ''}`}>
      <Field label="Next step">
        <input value={text} onChange={(e) => setText(e.target.value)} onBlur={() => text !== (step ?? '') && onSave({ step: text.trim() || null })} placeholder={placeholder} />
      </Field>
      <div className="fu-row">
        <input type="date" value={date ?? ''} onChange={(e) => onSave({ date: e.target.value || null })} aria-label="Date of next step" />
        {QUICK.map(([l, n]) => (
          <button type="button" key={l} className="chip-btn" onClick={() => onSave({ date: addDays(t, n) })}>
            {l}
          </button>
        ))}
        {(date || step) && (
          <button type="button" className="link small" onClick={() => onSave({ step: null, date: null })}>
            Clear
          </button>
        )}
      </div>
      {(step || date) && !finishing && (
        <button type="button" className="btn btn-soft btn-sm done-btn" onClick={() => setFinishing(true)}>
          ✓ Mark done
        </button>
      )}
      {finishing && (
        <form className="done-form" onSubmit={finish}>
          <Field label="What happened? (optional)">
            <input value={outcome} onChange={(e) => setOutcome(e.target.value)} placeholder="e.g. Sent quote of KES 450,000; they'll decide Friday" autoFocus />
          </Field>
          <Field label="Next step (leave empty if nothing more to do)">
            <input value={nextStep} onChange={(e) => setNextStep(e.target.value)} placeholder="e.g. Call to check on the quote" />
          </Field>
          {nextStep.trim() && (
            <div className="fu-row">
              <input type="date" value={nextDate} onChange={(e) => setNextDate(e.target.value)} aria-label="Date of the following step" />
              {QUICK.slice(1).map(([l, n]) => (
                <button type="button" key={l} className="chip-btn" onClick={() => setNextDate(addDays(t, n))}>
                  {l}
                </button>
              ))}
            </div>
          )}
          <div className="fu-row">
            <button className="btn btn-primary btn-sm" disabled={busy}>
              {busy ? 'Saving…' : 'Save'}
            </button>
            <button type="button" className="link small" onClick={() => setFinishing(false)}>
              Cancel
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
