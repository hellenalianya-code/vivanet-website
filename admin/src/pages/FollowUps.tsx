import { useMemo, useState, type FormEvent } from 'react';
import Shell from '../components/Shell';
import { Badge, Empty, ErrorNote, Loading } from '../components/ui';
import { db } from '../lib/api';
import { addDays, dayOf, fmt, fmtDow, relative, today, weekStart } from '../lib/dates';
import { useTable } from '../lib/useData';
import { LEAD_STATUS, TENDER_STATUS, type Lead, type Tender } from '../lib/types';

const OPEN_LEAD = ['new', 'contacted', 'site_visit', 'quoted'];
const ACTIVE_TENDER = ['reviewing', 'applying'];
const DONE_TENDER = ['won', 'lost', 'skipped'];

/** One row on the follow-up list: a lead's next step, a tender's next step, or a tender deadline. */
interface Item {
  key: string;
  type: 'lead' | 'tender' | 'deadline';
  id: string;
  who: string;
  what: string;
  step: string | null;
  date: string | null;
  badge: string;
  href: string;
}

type View = 'this' | 'last' | 'next' | 'all';
const VIEWS: { id: View; label: string }[] = [
  { id: 'this', label: 'This week' },
  { id: 'last', label: 'Last week' },
  { id: 'next', label: 'Next week' },
  { id: 'all', label: 'Everything open' },
];

export function buildItems(leads: Lead[], tenders: Tender[]): Item[] {
  const t = today();
  const items: Item[] = [];
  for (const l of leads) {
    if (!OPEN_LEAD.includes(l.status) || (!l.next_step && !l.next_follow_up)) continue;
    items.push({
      key: `l-${l.id}`, type: 'lead', id: l.id, who: l.name, what: l.organisation || l.service || '', step: l.next_step,
      date: l.next_follow_up, badge: LEAD_STATUS.find((s) => s.id === l.status)?.label ?? l.status, href: `#/leads/${l.id}`,
    });
  }
  for (const x of tenders) {
    const closed = !!x.closes_on && x.closes_on < t;
    if (closed || DONE_TENDER.includes(x.status)) continue;
    if (x.next_step || x.next_step_on) {
      items.push({
        key: `t-${x.id}`, type: 'tender', id: x.id, who: x.buyer, what: x.title, step: x.next_step, date: x.next_step_on,
        badge: TENDER_STATUS.find((s) => s.id === x.status)?.label ?? x.status, href: `#/tenders/${x.id}?tab=open`,
      });
    }
    if (ACTIVE_TENDER.includes(x.status) && x.closes_on) {
      items.push({
        key: `d-${x.id}`, type: 'deadline', id: x.id, who: x.buyer, what: x.title, step: `Deadline: ${x.closes ?? fmt(x.closes_on)}`,
        date: x.closes_on, badge: 'Tender closes', href: `#/tenders/${x.id}?tab=open`,
      });
    }
  }
  return items.sort((a, b) => (a.date ?? '9999').localeCompare(b.date ?? '9999'));
}

export default function FollowUps() {
  const leads = useTable('leads', { order: 'created_at.desc' });
  const tenders = useTable('tenders', { order: 'closes_on.asc' });
  const since = new Date(`${addDays(weekStart(today()), -7)}T00:00:00`).toISOString();
  const done = useTable('lead_activity', { filter: { kind: 'eq.done', created_at: `gte.${since}` }, order: 'created_at.desc' });
  const [view, setView] = useState<View>('this');
  const [openDone, setOpenDone] = useState<string | null>(null);
  const t = today();
  const mon = weekStart(t);
  const start = view === 'last' ? addDays(mon, -7) : view === 'next' ? addDays(mon, 7) : mon;
  const days = Array.from({ length: 7 }, (_, i) => addDays(start, i));
  const end = days[6];

  const items = useMemo(() => buildItems(leads.rows, tenders.rows), [leads.rows, tenders.rows]);
  const leadName = (id: string) => leads.rows.find((l) => l.id === id)?.name ?? 'Lead';
  const doneIn = (from: string, to: string) => done.rows.filter((a) => dayOf(a.created_at) >= from && dayOf(a.created_at) <= to);

  const overdue = items.filter((i) => i.date && i.date < t && i.type !== 'deadline');
  const dueThisWeek = items.filter((i) => i.date && i.date >= mon && i.date <= addDays(mon, 6));
  const doneThisWeek = doneIn(mon, addDays(mon, 6)).length;

  /** Mark a lead or tender step done: log it, then set the following step (or none). */
  const complete = async (it: Item, outcome: string, nextStep: string | null, nextDate: string | null) => {
    if (it.type === 'lead') {
      const lead = leads.rows.find((l) => l.id === it.id)!;
      await db.insert('lead_activity', { lead_id: it.id, kind: 'done', body: outcome ? `${it.step || 'Follow-up'}: ${outcome}` : it.step || 'Follow-up' });
      await leads.patch(it.id, { next_step: nextStep, next_follow_up: nextDate, ...(lead.status === 'new' ? { status: 'contacted' as const } : {}) });
      done.reload();
    } else {
      const x = tenders.rows.find((r) => r.id === it.id)!;
      const line = `✓ ${fmt(t)}: ${x.next_step || 'Step done'}${outcome ? `: ${outcome}` : ''}`;
      await tenders.patch(it.id, { notes: [x.notes?.trim(), line].filter(Boolean).join('\n'), next_step: nextStep, next_step_on: nextDate });
    }
    setOpenDone(null);
  };

  const row = (it: Item, showDate = false) => (
    <li key={it.key} className={`fu-item t-${it.type}`}>
      <div className="fu-main">
        <a href={it.href} className="fu-who">
          {it.who}
        </a>
        <span className="fu-what">{it.step || <em className="faint">No next step written</em>}</span>
        <span className="fu-meta">
          <Badge tone={it.type === 'lead' ? 'blue' : it.type === 'deadline' ? 'amber' : 'violet'}>{it.type === 'lead' ? 'Lead' : it.type === 'deadline' ? 'Deadline' : 'Tender'}</Badge>
          <span className="faint small">{it.badge}</span>
          {it.what && <span className="faint small clamp1">{it.what}</span>}
          {showDate && it.date && <span className={`fu small${it.date < t ? ' overdue' : it.date === t ? ' due' : ''}`}>{fmt(it.date)} · {relative(it.date)}</span>}
        </span>
      </div>
      {it.type !== 'deadline' && openDone !== it.key && (
        <button className="btn btn-soft btn-sm" onClick={() => setOpenDone(it.key)} aria-label={`Mark done: ${it.who}`}>
          ✓ Done
        </button>
      )}
      {openDone === it.key && <DoneForm onCancel={() => setOpenDone(null)} onSave={(o, s, d) => complete(it, o, s, d)} />}
    </li>
  );

  const loading = (leads.loading || tenders.loading) && !leads.rows.length && !tenders.rows.length;
  const noDate = items.filter((i) => !i.date);

  return (
    <Shell
      page="followups"
      title="Follow-ups"
      actions={
        <a className="btn btn-primary btn-sm" href="#/leads?new=1">
          + New lead
        </a>
      }
    >
      <p className="hint">Every lead and tender carries one next step and a date. Do the follow-up by phone, WhatsApp or email, then tick it done here and set the next one.</p>
      <div className="toolbar">
        <div className="tabs" role="tablist" aria-label="Which week">
          {VIEWS.map((v) => (
            <button key={v.id} role="tab" aria-selected={view === v.id} onClick={() => setView(v.id)}>
              {v.label}
            </button>
          ))}
        </div>
        <p className="week-sum">
          {view === 'all' ? (
            `${items.length} open follow-ups`
          ) : view === 'last' ? (
            <>
              {fmt(start)} – {fmt(end)} · <strong>{doneIn(start, end).length}</strong> done
            </>
          ) : (
            <>
              {fmt(start)} – {fmt(end)} · {view === 'this' ? <><strong>{doneThisWeek}</strong> done · {dueThisWeek.length} still due</> : `${items.filter((i) => i.date && i.date >= start && i.date <= end).length} planned`}
              {view === 'this' && overdue.length > 0 && <span className="fu overdue"> · {overdue.length} overdue</span>}
            </>
          )}
        </p>
      </div>

      <ErrorNote error={leads.error || tenders.error} onRetry={() => { leads.reload(); tenders.reload(); }} />
      {loading ? (
        <Loading />
      ) : view === 'all' ? (
        !items.length ? (
          <Empty title="No open follow-ups">Give a lead or tender a next step and it appears here.</Empty>
        ) : (
          <ul className="fu-list panel">{items.map((it) => row(it, true))}</ul>
        )
      ) : (
        <div className="task-groups">
          {view === 'this' && overdue.filter((i) => i.date! < mon).length > 0 && (
            <section className="task-group is-overdue">
              <h3>Overdue from before this week</h3>
              <ul className="fu-list">{overdue.filter((i) => i.date! < mon).map((it) => row(it, true))}</ul>
            </section>
          )}
          {days.map((d) => {
            const due = items.filter((i) => i.date === d);
            const finished = view !== 'next' ? doneIn(d, d) : [];
            return (
              <section key={d} className={`task-group${d === t ? ' is-today' : ''}`}>
                <h3>
                  {fmtDow(d)}
                  {d === t && <Badge tone="blue">Today</Badge>}
                </h3>
                {!due.length && !finished.length && <p className="faint small nothing">Nothing planned</p>}
                {!!due.length && <ul className="fu-list">{due.map((it) => row(it))}</ul>}
                {!!finished.length && (
                  <ul className="done-list">
                    {finished.map((a) => (
                      <li key={a.id}>
                        <span className="tick">✓</span>
                        <span>
                          <a href={`#/leads/${a.lead_id}`}>{leadName(a.lead_id)}</a>: {a.body}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            );
          })}
          {view === 'this' && noDate.length > 0 && (
            <section className="task-group">
              <h3>Next step without a date</h3>
              <ul className="fu-list">{noDate.map((it) => row(it))}</ul>
            </section>
          )}
        </div>
      )}
    </Shell>
  );
}

function DoneForm({ onSave, onCancel }: { onSave: (outcome: string, step: string | null, date: string | null) => Promise<void>; onCancel: () => void }) {
  const [outcome, setOutcome] = useState('');
  const [step, setStep] = useState('');
  const [date, setDate] = useState(addDays(today(), 3));
  const [busy, setBusy] = useState(false);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    await onSave(outcome.trim(), step.trim() || null, step.trim() ? date || null : null);
    setBusy(false);
  };
  return (
    <form className="done-form inline" onSubmit={submit}>
      <input value={outcome} onChange={(e) => setOutcome(e.target.value)} placeholder="What happened? (optional)" aria-label="What happened" autoFocus />
      <input value={step} onChange={(e) => setStep(e.target.value)} placeholder="Next step (empty = nothing more)" aria-label="Next step" />
      {step.trim() && <input type="date" value={date} onChange={(e) => setDate(e.target.value)} aria-label="Next step date" />}
      <button className="btn btn-primary btn-sm" disabled={busy}>
        {busy ? 'Saving…' : 'Save'}
      </button>
      <button type="button" className="link small" onClick={onCancel}>
        Cancel
      </button>
    </form>
  );
}
