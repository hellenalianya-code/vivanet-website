import { useMemo, useState, type FormEvent } from 'react';
import Shell from '../components/Shell';
import { Badge, Empty, ErrorNote, Loading } from '../components/ui';
import { addDays, fmt, fmtDow, relative, today, weekStart } from '../lib/dates';
import { useTable } from '../lib/useData';
import type { Task } from '../lib/types';

type View = 'this' | 'last' | 'next' | 'all';
const VIEWS: { id: View; label: string }[] = [
  { id: 'this', label: 'This week' },
  { id: 'last', label: 'Last week' },
  { id: 'next', label: 'Next week' },
  { id: 'all', label: 'All open' },
];

export default function Tasks() {
  const tasks = useTable('tasks', { order: 'due.asc' });
  const leads = useTable('leads', { order: 'created_at.desc' });
  const tenders = useTable('tenders', { order: 'closes_on.asc' });
  const [view, setView] = useState<View>('this');
  const t = today();
  const mon = weekStart(t);
  const start = view === 'last' ? addDays(mon, -7) : view === 'next' ? addDays(mon, 7) : mon;
  const days = Array.from({ length: 7 }, (_, i) => addDays(start, i));
  const end = days[6];

  const leadName = (id: string | null) => leads.rows.find((l) => l.id === id)?.name;
  const tenderName = (id: string | null) => tenders.rows.find((x) => x.id === id)?.buyer;

  const groups = useMemo(() => {
    const rows = tasks.rows;
    if (view === 'all') {
      const open = rows.filter((x) => !x.done).sort((a, b) => (a.due ?? '9999').localeCompare(b.due ?? '9999'));
      return [{ key: 'open', title: 'Open tasks', items: open }];
    }
    const g: { key: string; title: string; items: Task[]; today?: boolean }[] = [];
    if (view === 'this') {
      g.push({ key: 'overdue', title: 'Overdue from before this week', items: rows.filter((x) => !x.done && x.due && x.due < start) });
    }
    for (const d of days) {
      g.push({ key: d, title: fmtDow(d), today: d === t, items: rows.filter((x) => x.due === d) });
    }
    if (view === 'this') g.push({ key: 'nodate', title: 'No due date', items: rows.filter((x) => !x.done && !x.due) });
    return g;
  }, [tasks.rows, view, start, t]); // eslint-disable-line react-hooks/exhaustive-deps

  const inWeek = tasks.rows.filter((x) => x.due && x.due >= start && x.due <= end);
  const doneInWeek = inWeek.filter((x) => x.done).length;
  const overdue = tasks.rows.filter((x) => !x.done && x.due && x.due < t).length;

  const toggle = (x: Task) => tasks.patch(x.id, { done: !x.done, done_at: x.done ? null : new Date().toISOString() });

  return (
    <Shell page="tasks" title="Tasks">
      <AddTask leads={leads.rows.filter((l) => !['won', 'lost'].includes(l.status)).map((l) => ({ id: l.id, name: l.name }))} onAdd={(row) => tasks.add(row)} defaultDue={t} />

      <div className="toolbar">
        <div className="tabs" role="tablist" aria-label="Which week">
          {VIEWS.map((v) => (
            <button key={v.id} role="tab" aria-selected={view === v.id} onClick={() => setView(v.id)}>
              {v.label}
            </button>
          ))}
        </div>
        {view !== 'all' && (
          <p className="week-sum">
            {fmt(start)} – {fmt(end)} · <strong>{doneInWeek}</strong> of {inWeek.length} done
            {view === 'this' && overdue > 0 && <span className="fu overdue"> · {overdue} overdue</span>}
          </p>
        )}
      </div>

      <ErrorNote error={tasks.error} onRetry={tasks.reload} />
      {tasks.loading && !tasks.rows.length ? (
        <Loading />
      ) : !tasks.rows.length ? (
        <Empty title="No tasks yet">Add one above, or from a lead or tender.</Empty>
      ) : (
        <div className="task-groups">
          {groups
            .filter((g) => g.items.length || g.today || (view !== 'all' && /^\d/.test(g.key)))
            .map((g) => (
              <section key={g.key} className={`task-group${g.today ? ' is-today' : ''}${g.key === 'overdue' ? ' is-overdue' : ''}`}>
                <h3>
                  {g.title}
                  {g.today && <Badge tone="blue">Today</Badge>}
                </h3>
                {!g.items.length ? (
                  <p className="faint small nothing">Nothing due</p>
                ) : (
                  <ul className="task-list">
                    {g.items.map((x) => (
                      <li key={x.id} className={x.done ? 'done' : undefined}>
                        <label className="check">
                          <input type="checkbox" checked={x.done} onChange={() => toggle(x)} />
                          <span>{x.title}</span>
                        </label>
                        <span className="task-tags">
                          {x.priority === 'high' && <Badge tone="amber">High</Badge>}
                          {x.lead_id && leadName(x.lead_id) && (
                            <a className="tag-link" href={`#/leads/${x.lead_id}`}>
                              {leadName(x.lead_id)}
                            </a>
                          )}
                          {x.tender_id && tenderName(x.tender_id) && (
                            <a className="tag-link" href={`#/tenders/${x.tender_id}`}>
                              {tenderName(x.tender_id)}
                            </a>
                          )}
                          {(view === 'all' || g.key === 'overdue') && x.due && <span className={`fu${x.due < t ? ' overdue' : ''}`}>{fmt(x.due)} · {relative(x.due)}</span>}
                          <button className="icon-btn small" aria-label={`Delete task: ${x.title}`} onClick={() => confirm('Delete this task?') && tasks.remove(x.id)}>
                            ✕
                          </button>
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
        </div>
      )}
    </Shell>
  );
}

function AddTask({ leads, onAdd, defaultDue }: { leads: { id: string; name: string }[]; onAdd: (row: Partial<Task>) => Promise<unknown>; defaultDue: string }) {
  const [title, setTitle] = useState('');
  const [due, setDue] = useState(defaultDue);
  const [high, setHigh] = useState(false);
  const [lead, setLead] = useState('');
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    await onAdd({ title: title.trim(), due: due || null, priority: high ? 'high' : 'normal', lead_id: lead || null });
    setTitle('');
    setHigh(false);
    setLead('');
  };
  return (
    <form className="add-task" onSubmit={submit}>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Add a task, e.g. Call Lakeview Sacco about the boardroom" aria-label="New task" />
      <input type="date" value={due} onChange={(e) => setDue(e.target.value)} aria-label="Due date" />
      <select value={lead} onChange={(e) => setLead(e.target.value)} aria-label="Link to a lead">
        <option value="">No lead</option>
        {leads.map((l) => (
          <option key={l.id} value={l.id}>
            {l.name}
          </option>
        ))}
      </select>
      <label className="check small">
        <input type="checkbox" checked={high} onChange={(e) => setHigh(e.target.checked)} /> High priority
      </label>
      <button className="btn btn-primary btn-sm">Add task</button>
    </form>
  );
}
