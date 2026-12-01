import { useMemo, useState, type FormEvent } from 'react';
import Shell from '../components/Shell';
import { Drawer, Empty, ErrorNote, Field, Loading, StatusPill, intlPhone } from '../components/ui';
import { db } from '../lib/api';
import { addDays, dayOf, daysBetween, fmt, fmtTime, relative, today } from '../lib/dates';
import { useTable } from '../lib/useData';
import { LEAD_STATUS, SERVICES, SOURCE_LABEL, type Activity, type ActivityKind, type Lead, type LeadSource, type LeadStatus } from '../lib/types';

const statusLabel = (s: LeadStatus) => LEAD_STATUS.find((x) => x.id === s)?.label ?? s;
const OPEN: LeadStatus[] = ['new', 'contacted', 'site_visit', 'quoted'];

/** Follow-up date chip: red when overdue, amber when today. */
export function FollowUp({ date, status }: { date: string | null; status: LeadStatus }) {
  if (!date || !OPEN.includes(status)) return <span className="faint">—</span>;
  const t = today();
  const tone = date < t ? 'overdue' : date === t ? 'due' : '';
  return (
    <span className={`fu ${tone}`}>
      {fmt(date)} <small>{date < t ? `${daysBetween(date, t)} ${daysBetween(date, t) === 1 ? 'day' : 'days'} late` : relative(date)}</small>
    </span>
  );
}

type Filter = 'all' | 'due' | LeadStatus;

export default function Leads({ openId }: { openId: string | null }) {
  const leads = useTable('leads', { order: 'created_at.desc' });
  const [filter, setFilter] = useState<Filter>('all');
  const [q, setQ] = useState('');
  const [creating, setCreating] = useState(false);
  const t = today();

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: leads.rows.length, due: 0 };
    for (const l of leads.rows) {
      c[l.status] = (c[l.status] ?? 0) + 1;
      if (l.next_follow_up && l.next_follow_up <= t && OPEN.includes(l.status)) c.due++;
    }
    return c;
  }, [leads.rows, t]);

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return leads.rows.filter((l) => {
      if (filter === 'due' && !(l.next_follow_up && l.next_follow_up <= t && OPEN.includes(l.status))) return false;
      if (filter !== 'all' && filter !== 'due' && l.status !== filter) return false;
      if (!needle) return true;
      return [l.name, l.organisation, l.email, l.phone, l.service, l.message].some((v) => v?.toLowerCase().includes(needle));
    });
  }, [leads.rows, filter, q, t]);

  const open = leads.rows.find((l) => l.id === openId) ?? null;
  const close = () => (location.hash = '#/leads');

  return (
    <Shell
      page="leads"
      title="Leads"
      actions={
        <button className="btn btn-primary btn-sm" onClick={() => setCreating(true)}>
          + New lead
        </button>
      }
    >
      <div className="toolbar">
        <div className="tabs" role="tablist" aria-label="Filter leads">
          {([['all', 'All'], ['due', 'Follow-up due'], ...LEAD_STATUS.map((s) => [s.id, s.label])] as [Filter, string][]).map(([id, label]) => (
            <button key={id} role="tab" aria-selected={filter === id} className={id === 'due' && counts.due ? 'has-alert' : undefined} onClick={() => setFilter(id)}>
              {label} <span className="count">{counts[id] ?? 0}</span>
            </button>
          ))}
        </div>
        <input className="search" type="search" placeholder="Search name, company, phone…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search leads" />
      </div>

      <ErrorNote error={leads.error} onRetry={leads.reload} />
      {leads.loading && !leads.rows.length ? (
        <Loading />
      ) : !shown.length ? (
        <Empty title={leads.rows.length ? 'No leads match this filter' : 'No leads yet'}>
          {leads.rows.length ? 'Try another filter or clear the search.' : 'Website form submissions will appear here. You can also add a lead by hand.'}
        </Empty>
      ) : (
        <div className="table-wrap">
          <table className="list">
            <thead>
              <tr>
                <th>Name</th>
                <th>Service</th>
                <th>Source</th>
                <th>Status</th>
                <th>Follow-up</th>
                <th>Received</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((l) => (
                <tr key={l.id} onClick={() => (location.hash = `#/leads/${l.id}`)} className={l.status === 'new' ? 'unread' : undefined}>
                  <td data-label="Name">
                    <a href={`#/leads/${l.id}`} className="row-link" onClick={(e) => e.stopPropagation()}>
                      {l.name}
                    </a>
                    <div className="sub">{l.organisation || l.phone || l.email}</div>
                  </td>
                  <td data-label="Service">{l.service ?? '—'}</td>
                  <td data-label="Source">{SOURCE_LABEL[l.source]}</td>
                  <td data-label="Status">
                    <StatusPill status={l.status} label={statusLabel(l.status)} />
                  </td>
                  <td data-label="Follow-up">
                    <FollowUp date={l.next_follow_up} status={l.status} />
                  </td>
                  <td data-label="Received" className="faint">
                    {fmtTime(l.created_at)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Drawer open={!!open} onClose={close} title={open ? open.name : ''}>
        {open && (
          <LeadDetail
            key={open.id}
            lead={open}
            patch={(c) => leads.patch(open.id, c)}
            onDelete={async () => {
              if (!confirm(`Delete ${open.name}? This removes their notes and history too and can't be undone.`)) return;
              await leads.remove(open.id);
              close();
            }}
          />
        )}
      </Drawer>

      <Drawer open={creating} onClose={() => setCreating(false)} title="New lead">
        <NewLead
          onSave={async (row) => {
            const saved = await leads.add(row);
            setCreating(false);
            location.hash = `#/leads/${saved.id}`;
          }}
        />
      </Drawer>
    </Shell>
  );
}

function LeadDetail({ lead, patch, onDelete }: { lead: Lead; patch: (c: Partial<Lead>) => Promise<void>; onDelete: () => void }) {
  const activity = useTable('lead_activity', { filter: { lead_id: `eq.${lead.id}` }, order: 'created_at.desc' });
  const [notes, setNotes] = useState(lead.notes ?? '');
  const [value, setValue] = useState(lead.value_kes?.toString() ?? '');
  const [kind, setKind] = useState<ActivityKind>('note');
  const [entry, setEntry] = useState('');
  const [task, setTask] = useState('');
  const [taskDue, setTaskDue] = useState(addDays(today(), 1));
  const [taskMsg, setTaskMsg] = useState<string | null>(null);
  const phone = intlPhone(lead.phone);
  const t = today();

  const log = (k: ActivityKind, body: string) => activity.add({ lead_id: lead.id, kind: k, body } as Partial<Activity>);

  const setStatus = async (s: LeadStatus) => {
    if (s === lead.status) return;
    await patch({ status: s });
    log('status', `Status: ${statusLabel(lead.status)} → ${statusLabel(s)}`);
  };

  const addEntry = async (e: FormEvent) => {
    e.preventDefault();
    if (!entry.trim()) return;
    await log(kind, entry.trim());
    setEntry('');
    if (lead.status === 'new' && kind !== 'note') setStatus('contacted');
  };

  const addTask = async (e: FormEvent) => {
    e.preventDefault();
    if (!task.trim()) return;
    await db.insert('tasks', { title: task.trim(), due: taskDue || null, lead_id: lead.id });
    setTask('');
    setTaskMsg('Task added. It is on the Tasks page.');
  };

  return (
    <div className="detail">
      <div className="detail-meta">
        <div>{lead.organisation && <strong>{lead.organisation}</strong>}</div>
        <div className="faint">
          {SOURCE_LABEL[lead.source]}
          {lead.page && ` · ${lead.page}`} · {fmtTime(lead.created_at)}
        </div>
      </div>

      <div className="contact-btns">
        {lead.phone && (
          <a className="btn btn-soft btn-sm" href={`tel:+${phone ?? ''}`}>
            Call {lead.phone}
          </a>
        )}
        {phone && (
          <a className="btn btn-wa btn-sm" href={`https://wa.me/${phone}?text=${encodeURIComponent(`Hello ${lead.name.split(' ')[0]}, this is Vivanet Solutions following up on your enquiry`)}`} target="_blank" rel="noopener noreferrer" onClick={() => log('whatsapp', 'Opened WhatsApp chat')}>
            WhatsApp
          </a>
        )}
        {lead.email && (
          <a className="btn btn-soft btn-sm" href={`mailto:${lead.email}?subject=${encodeURIComponent(`Your enquiry: ${lead.service ?? 'Vivanet Solutions'}`)}`}>
            Email
          </a>
        )}
      </div>

      {(lead.service || lead.message) && (
        <div className="message">
          {lead.service && <div className="faint small">Interested in: {lead.service}</div>}
          {lead.message && <p>{lead.message}</p>}
        </div>
      )}

      <div className="grid-2">
        <Field label="Status">
          <select value={lead.status} onChange={(e) => setStatus(e.target.value as LeadStatus)}>
            {LEAD_STATUS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Estimated value (KES)">
          <input inputMode="numeric" value={value} onChange={(e) => setValue(e.target.value.replace(/[^\d]/g, ''))} onBlur={() => patch({ value_kes: value ? Number(value) : null })} placeholder="e.g. 450000" />
        </Field>
      </div>

      <Field label="Next follow-up">
        <div className="fu-row">
          <input type="date" value={lead.next_follow_up ?? ''} onChange={(e) => patch({ next_follow_up: e.target.value || null })} />
          {[['Tomorrow', 1], ['In 3 days', 3], ['Next week', 7]].map(([l, n]) => (
            <button type="button" key={l} className="chip-btn" onClick={() => patch({ next_follow_up: addDays(t, n as number) })}>
              {l}
            </button>
          ))}
          {lead.next_follow_up && (
            <button type="button" className="link small" onClick={() => patch({ next_follow_up: null })}>
              Clear
            </button>
          )}
        </div>
      </Field>

      <Field label="Notes">
        <textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} onBlur={() => notes !== (lead.notes ?? '') && patch({ notes: notes || null })} placeholder="Anything to remember: decision maker, budget, rooms…" />
      </Field>

      <section className="sub-section">
        <h3>Add a task</h3>
        <form className="inline-form" onSubmit={addTask}>
          <input value={task} onChange={(e) => setTask(e.target.value)} placeholder={`e.g. Send quote to ${lead.name.split(' ')[0]}`} aria-label="Task" />
          <input type="date" value={taskDue} onChange={(e) => setTaskDue(e.target.value)} aria-label="Due date" />
          <button className="btn btn-soft btn-sm">Add</button>
        </form>
        {taskMsg && <p className="ok-note small">{taskMsg}</p>}
      </section>

      <section className="sub-section">
        <h3>History</h3>
        <form className="inline-form" onSubmit={addEntry}>
          <select value={kind} onChange={(e) => setKind(e.target.value as ActivityKind)} aria-label="Type">
            <option value="note">Note</option>
            <option value="call">Call</option>
            <option value="whatsapp">WhatsApp</option>
            <option value="email">Email</option>
            <option value="meeting">Meeting</option>
          </select>
          <input value={entry} onChange={(e) => setEntry(e.target.value)} placeholder="What happened?" aria-label="Details" />
          <button className="btn btn-soft btn-sm">Log</button>
        </form>
        <ul className="timeline">
          {activity.rows.map((a) => (
            <li key={a.id}>
              <span className={`tl-kind k-${a.kind}`}>{a.kind}</span>
              <div>
                <p>{a.body}</p>
                <small className="faint">{fmtTime(a.created_at)}</small>
              </div>
            </li>
          ))}
          <li>
            <span className="tl-kind k-status">in</span>
            <div>
              <p>Lead received via {SOURCE_LABEL[lead.source].toLowerCase()}</p>
              <small className="faint">{fmtTime(lead.created_at)}</small>
            </div>
          </li>
        </ul>
      </section>

      <div className="danger-zone">
        <span className="faint small">Last changed {dayOf(lead.updated_at) === t ? 'today' : fmt(dayOf(lead.updated_at))}</span>
        <button className="link small danger" onClick={onDelete}>
          Delete lead
        </button>
      </div>
    </div>
  );
}

function NewLead({ onSave }: { onSave: (row: Partial<Lead>) => Promise<void> }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => (String(f.get(k) ?? '').trim() || null);
    setBusy(true);
    try {
      await onSave({
        name: v('name')!,
        organisation: v('organisation'),
        phone: v('phone'),
        email: v('email'),
        service: v('service'),
        source: (v('source') ?? 'manual') as LeadSource,
        message: v('message'),
        value_kes: v('value') ? Number(v('value')) : null,
        next_follow_up: v('follow'),
        status: 'new',
      });
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  };
  return (
    <form className="detail" onSubmit={submit}>
      <Field label="Name *">
        <input name="name" required autoFocus />
      </Field>
      <Field label="Organisation">
        <input name="organisation" />
      </Field>
      <div className="grid-2">
        <Field label="Phone">
          <input name="phone" inputMode="tel" placeholder="07xx xxx xxx" />
        </Field>
        <Field label="Email">
          <input name="email" type="email" />
        </Field>
      </div>
      <div className="grid-2">
        <Field label="Service">
          <select name="service" defaultValue="">
            <option value="">—</option>
            {SERVICES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
        <Field label="How did they reach us?">
          <select name="source" defaultValue="call">
            {(['call', 'whatsapp', 'email', 'referral', 'tender', 'manual'] as LeadSource[]).map((s) => (
              <option key={s} value={s}>
                {SOURCE_LABEL[s]}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="What do they need?">
        <textarea name="message" rows={3} />
      </Field>
      <div className="grid-2">
        <Field label="Estimated value (KES)">
          <input name="value" inputMode="numeric" />
        </Field>
        <Field label="Follow up on">
          <input name="follow" type="date" defaultValue={addDays(today(), 1)} />
        </Field>
      </div>
      {error && <p className="error-note">{error}</p>}
      <button className="btn btn-primary" disabled={busy}>
        {busy ? 'Saving…' : 'Save lead'}
      </button>
    </form>
  );
}
