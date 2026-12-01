import { useEffect, useMemo, useState } from 'react';
import Shell from '../components/Shell';
import { Badge, Drawer, Empty, ErrorNote, Field, Loading, StatusPill } from '../components/ui';
import NextStep from '../components/NextStep';
import { DecisionButtons, DismissDialog } from '../components/TenderDecision';
import DocPreview from '../components/DocPreview';
import { getProposalFile } from '../lib/proposalFile';
import { saveBlob } from '../lib/saveBlob';
import { addDays, daysBetween, fmt, today } from '../lib/dates';
import { useTable } from '../lib/useData';
import { CATEGORIES, categoryOf, type Category } from '../lib/category';
import { TENDER_STATUS, type Tender, type TenderStatus } from '../lib/types';

const statusLabel = (s: TenderStatus) => TENDER_STATUS.find((x) => x.id === s)?.label ?? s;
const KIND_LABEL = { tender: 'Tender', funding: 'Funding', prequalification: 'Supplier list' } as const;

export type TenderTab = 'report' | 'new' | 'closing' | 'last' | 'open' | 'closed';
const TABS: { id: TenderTab; label: string; hint: string }[] = [
  { id: 'report', label: "This week's report", hint: 'Open items in the latest weekly report.' },
  { id: 'new', label: 'New this week', hint: 'Open items that first appeared in the latest report.' },
  { id: 'closing', label: 'Closing soon', hint: 'Open, not decided yet, closing within 14 days.' },
  { id: 'last', label: 'Last week', hint: "Still open, but dropped out of this week's report. Check if they are still worth chasing." },
  { id: 'open', label: 'All open', hint: 'Every opportunity that has not closed yet.' },
  { id: 'closed', label: 'Closed', hint: 'Closing date has passed. Kept for your records and follow-ups (award notices, next round).' },
];

/** Closed = closing date before today. Items without a date count as open. */
export const isClosed = (r: Tender) => !!r.closes_on && r.closes_on < today();

/** "5 days left" badge; red at 7 days or less. */
export function DaysLeft({ t }: { t: Tender }) {
  if (!t.closes_on) return <span className="days none">No date</span>;
  const n = daysBetween(today(), t.closes_on);
  if (n < 0) return <span className="days closed">Closed</span>;
  return (
    <span className={`days${n <= 7 ? ' soon' : ''}`}>
      <strong>{n === 0 ? 'Today' : n}</strong>
      {n > 0 && <small>{n === 1 ? 'day left' : 'days left'}</small>}
    </span>
  );
}

export function filterTenders(rows: Tender[], tab: TenderTab) {
  const latest = rows.reduce((m, r) => (r.last_seen > m ? r.last_seen : m), '');
  const t = today();
  const open = rows.filter((r) => !isClosed(r));
  switch (tab) {
    case 'report':
      return open.filter((r) => r.last_seen === latest);
    case 'new':
      return open.filter((r) => r.first_seen === latest);
    case 'closing':
      return open.filter((r) => r.closes_on && r.closes_on <= addDays(t, 14));
    case 'last':
      return open.filter((r) => r.last_seen < (latest || t) && r.last_seen >= addDays(latest || t, -13));
    case 'closed':
      return rows.filter(isClosed);
    default:
      return open;
  }
}

export default function Tenders({ openId, tab: tabParam }: { openId: string | null; tab: string | null }) {
  const tenders = useTable('tenders', { order: 'closes_on.asc' });
  const tab: TenderTab = (TABS.find((x) => x.id === tabParam)?.id ?? 'report') as TenderTab;
  const [status, setStatus] = useState<TenderStatus | 'any'>('any');
  const [q, setQ] = useState('');
  const [dismissing, setDismissing] = useState<Tender | null>(null);
  const [cat, setCatState] = useState<Category | 'all'>(() => {
    try {
      return (sessionStorage.getItem('tenders-cat') as Category | 'all') || 'all';
    } catch {
      return 'all';
    }
  });
  const setCat = (c: Category | 'all') => {
    setCatState(c);
    try {
      sessionStorage.setItem('tenders-cat', c);
    } catch {
      /* private mode */
    }
  };

  const tabRows = useMemo(() => filterTenders(tenders.rows, tab), [tenders.rows, tab]);
  const catCounts = useMemo(() => {
    const c: Record<string, number> = {};
    tabRows.forEach((r) => (c[categoryOf(r)] = (c[categoryOf(r)] ?? 0) + 1));
    return c;
  }, [tabRows]);
  const inTab = useMemo(() => (cat === 'all' ? tabRows : tabRows.filter((r) => categoryOf(r) === cat)), [tabRows, cat]);
  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return inTab
      .filter((r) => status === 'any' || r.status === status)
      .filter((r) => !needle || [r.buyer, r.title, r.reference, r.fit].some((v) => v?.toLowerCase().includes(needle)))
      .sort((a, b) => (a.closes_on ?? '9999') < (b.closes_on ?? '9999') ? -1 : 1);
  }, [inTab, status, q]);
  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    inTab.forEach((r) => (c[r.status] = (c[r.status] ?? 0) + 1));
    return c;
  }, [inTab]);
  const latest = tenders.rows.reduce((m, r) => (r.last_seen > m ? r.last_seen : m), '');
  const open = tenders.rows.find((r) => r.id === openId) ?? null;
  const setTab = (id: TenderTab) => (location.hash = `#/tenders?tab=${id}`);

  return (
    <Shell page="tenders" title="Tenders & funding">
      <div className="toolbar">
        <div className="tabs" role="tablist" aria-label="Which tenders">
          {TABS.map((x) => (
            <button key={x.id} role="tab" aria-selected={tab === x.id} onClick={() => setTab(x.id)} title={x.hint}>
              {x.label} <span className="count">{filterTenders(tenders.rows, x.id).length}</span>
            </button>
          ))}
        </div>
        <input className="search" type="search" placeholder="Search buyer, tender, reference…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search tenders" />
      </div>
      <div className="cat-tabs" role="group" aria-label="Filter by type of work">
        <button aria-pressed={cat === 'all'} onClick={() => setCat('all')}>
          All <b>{tabRows.length}</b>
        </button>
        {CATEGORIES.map((c) => (
          <button key={c.id} aria-pressed={cat === c.id} onClick={() => setCat(c.id)} title={c.hint} className={`cat-${c.id}`}>
            <span aria-hidden="true">{c.icon}</span> {c.label} <b>{catCounts[c.id] ?? 0}</b>
          </button>
        ))}
      </div>
      <p className="hint">
        {TABS.find((x) => x.id === tab)?.hint}
        {latest && ` Latest report: ${fmt(latest)}.`}
      </p>
      <div className="pipeline" aria-label="Filter by status">
        <button aria-pressed={status === 'any'} onClick={() => setStatus('any')}>
          Any status <b>{inTab.length}</b>
        </button>
        {TENDER_STATUS.map((s) => (
          <button key={s.id} aria-pressed={status === s.id} onClick={() => setStatus(s.id)} disabled={!counts[s.id]}>
            {s.label} <b>{counts[s.id] ?? 0}</b>
          </button>
        ))}
      </div>

      <ErrorNote error={tenders.error} onRetry={tenders.reload} />
      {tenders.loading && !tenders.rows.length ? (
        <Loading />
      ) : !shown.length ? (
        <Empty title={tenders.rows.length ? 'Nothing here' : 'No tenders yet'}>
          {tenders.rows.length ? 'Try another tab, type or status.' : 'Tenders arrive every week from the report job.'}
        </Empty>
      ) : (
        <ul className="tender-list">
          {shown.map((r) => (
            <li key={r.id} className={`tender${r.status === 'interested' ? ' interested' : ''}`}>
              <DaysLeft t={r} />
              <a className="tender-main" href={`#/tenders/${r.id}?tab=${tab}`}>
                <span className="tender-buyer">
                  {r.buyer}
                  <span className={`cat-badge cat-${categoryOf(r)}`}>{CATEGORIES.find((c) => c.id === categoryOf(r))!.label}</span>
                  {r.kind !== 'funding' && <Badge tone={r.kind === 'prequalification' ? 'violet' : 'neutral'}>{KIND_LABEL[r.kind]}</Badge>}
                  {r.first_seen === latest && !isClosed(r) && <Badge tone="blue">New</Badge>}
                </span>
                <span className="tender-title">{r.title}</span>
                <span className="tender-meta">
                  {r.reference && <code>{r.reference}</code>}
                  Closes: {r.closes ?? 'not stated'}
                  {r.posted && r.posted !== 'not confirmed' && ` · posted ${r.posted}`}
                </span>
                {r.fit && <span className="tender-fit">{r.fit}</span>}
              </a>
              <div className="tender-side">
                <select
                  value={r.status}
                  onChange={(e) => (e.target.value === 'not_interested' ? setDismissing(r) : tenders.patch(r.id, { status: e.target.value as TenderStatus }))}
                  aria-label={`Status for ${r.buyer}`}
                  className={`status-select s-${r.status}`}
                >
                  {TENDER_STATUS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                  <option value="not_interested">Not interested (delete)</option>
                </select>
                {r.next_step && (
                  <span className={`small fu-step${r.next_step_on && r.next_step_on < today() ? ' overdue-text' : ''}`}>
                    Next: {r.next_step}
                    {r.next_step_on && ` · ${fmt(r.next_step_on)}`}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      <Drawer open={!!open} onClose={() => (location.hash = `#/tenders?tab=${tab}`)} title={open?.buyer ?? ''}>
        {open && <TenderDetail key={open.id} t={open} patch={(c) => tenders.patch(open.id, c)} onNotInterested={() => setDismissing(open)} />}
      </Drawer>
      {dismissing && (
        <DismissDialog
          tender={dismissing}
          onCancel={() => setDismissing(null)}
          onDone={(id) => {
            tenders.setRows((rs) => rs.filter((x) => x.id !== id));
            setDismissing(null);
            if (openId === id) location.hash = `#/tenders?tab=${tab}`;
          }}
        />
      )}
    </Shell>
  );
}

function TenderDetail({ t, patch, onNotInterested }: { t: Tender; patch: (c: Partial<Tender>) => Promise<void>; onNotInterested: () => void }) {
  const [notes, setNotes] = useState(t.notes ?? '');
  const [drafting, setDrafting] = useState(false);
  const [draftError, setDraftError] = useState<string | null>(null);
  const [previewing, setPreviewing] = useState(false);
  useEffect(() => setNotes(t.notes ?? ''), [t.notes]);

  // Word proposal draft, built in the browser (the generator only loads when first used)
  const draft = async () => {
    setDrafting(true);
    setDraftError(null);
    try {
      const f = await getProposalFile(t, true);
      saveBlob(f.blob, f.name);
      if (!t.proposal_path) {
        const line = `Proposal draft created ${fmt(today())}`;
        if (!(t.notes ?? '').includes(line)) await patch({ notes: [t.notes?.trim(), line].filter(Boolean).join('\n') });
      }
    } catch (e) {
      setDraftError(`Could not create the draft: ${(e as Error).message}`);
    } finally {
      setDrafting(false);
    }
  };

  // finishing a step adds a dated line to the notes, then sets the following step
  const finish = async ({ outcome, nextStep, nextDate }: { outcome: string; nextStep: string | null; nextDate: string | null }) => {
    const line = `✓ ${fmt(today())}: ${t.next_step || 'Step done'}${outcome ? `: ${outcome}` : ''}`;
    const merged = [t.notes?.trim(), line].filter(Boolean).join('\n');
    await patch({ notes: merged, next_step: nextStep, next_step_on: nextDate });
  };

  return (
    <div className="detail">
      <p className="tender-title big">{t.title}</p>
      <div className="facts">
        <div>
          <span>Closes</span>
          <strong>{t.closes ?? 'Not stated'}</strong>
        </div>
        <div>
          <span>Posted</span>
          <strong>{t.posted ?? '—'}</strong>
        </div>
        {t.reference && (
          <div>
            <span>Reference</span>
            <strong>
              <code>{t.reference}</code>
            </strong>
          </div>
        )}
        <div>
          <span>Type</span>
          <strong>{KIND_LABEL[t.kind]}</strong>
        </div>
        <div>
          <span>In reports</span>
          <strong>
            {fmt(t.first_seen)} – {fmt(t.last_seen)}
          </strong>
        </div>
        <div>
          <span>Status</span>
          <StatusPill status={t.status} label={statusLabel(t.status)} />
        </div>
      </div>
      {(t.proposal_summary || t.fit) && (
        <div className="message">
          <div className="faint small">{t.proposal_summary ? 'Why bid (from the research)' : 'Fit for Vivanet'}</div>
          <p>{t.proposal_summary || t.fit}</p>
        </div>
      )}
      {t.section && <p className="faint small">Report section: {t.section}</p>}
      <div className="contact-btns">
        <button className="btn btn-primary btn-sm" onClick={() => setPreviewing(true)}>
          👁 {t.proposal_path ? 'Preview tailored proposal' : 'Preview draft proposal'}
        </button>
        <button className="btn btn-soft btn-sm" onClick={draft} disabled={drafting}>
          {drafting ? 'Preparing…' : '📄 Download Word'}
        </button>
        {t.link && (
          <a className="btn btn-soft btn-sm" href={t.link} target="_blank" rel="noopener noreferrer">
            Open the tender page ↗
          </a>
        )}
      </div>
      {draftError && <p className="error-note">{draftError}</p>}

      <div className="field">
        <span>Decision</span>
        <DecisionButtons status={t.status} onChange={(s) => patch({ status: s })} onNotInterested={onNotInterested} label={`Decision for ${t.buyer}`} />
      </div>
      <NextStep
        step={t.next_step}
        date={t.next_step_on}
        placeholder="e.g. Pay fee and upload documents on TenderSure"
        onSave={({ step, date }) => patch({ ...(step !== undefined ? { next_step: step } : {}), ...(date !== undefined ? { next_step_on: date } : {}) })}
        onDone={finish}
      />
      <Field label="Notes">
        <textarea rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} onBlur={() => notes !== (t.notes ?? '') && patch({ notes: notes || null })} placeholder="Documents needed, contact person, bid bond, decision…" />
      </Field>

      {previewing && (
        <DocPreview title={t.buyer} load={() => getProposalFile(t, true)} onClose={() => setPreviewing(false)} />
      )}
    </div>
  );
}
