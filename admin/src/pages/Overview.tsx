import { useEffect, useMemo, useState } from 'react';
import Shell from '../components/Shell';
import { Empty, ErrorNote, Loading, Stat, StatusPill, kesShort } from '../components/ui';
import { db } from '../lib/api';
import { addDays, dayOf, fmt, fmtTime, today, weekStart } from '../lib/dates';
import { useTable } from '../lib/useData';
import { LEAD_STATUS, SOURCE_LABEL, type SiteEvent } from '../lib/types';
import { FollowUp } from './Leads';
import { DaysLeft, filterTenders } from './Tenders';

const OPEN = ['new', 'contacted', 'site_visit', 'quoted'];

export default function Overview() {
  const leads = useTable('leads', { order: 'created_at.desc' });
  const tenders = useTable('tenders', { order: 'closes_on.asc' });
  const tasks = useTable('tasks', { order: 'due.asc' });
  const [visits, setVisits] = useState<{ now: number; before: number } | null>(null);
  const t = today();
  const mon = weekStart(t);
  const lastMon = addDays(mon, -7);

  useEffect(() => {
    const since = new Date(`${lastMon}T00:00:00`).toISOString();
    db.listAll('events', { filter: { created_at: `gte.${since}`, type: 'eq.pageview' }, order: 'id.asc' })
      .then((ev: SiteEvent[]) => {
        const s = (rows: SiteEvent[]) => new Set(rows.map((e) => e.session ?? e.id)).size;
        // compare with the same days of last week (Mon → today's weekday)
        const sameDayLastWeek = addDays(t, -7);
        setVisits({
          now: s(ev.filter((e) => dayOf(e.created_at) >= mon)),
          before: s(ev.filter((e) => dayOf(e.created_at) < mon && dayOf(e.created_at) <= sameDayLastWeek)),
        });
      })
      .catch(() => setVisits(null));
  }, [mon, lastMon, t]);

  const s = useMemo(() => {
    const L = leads.rows;
    const newThis = L.filter((l) => dayOf(l.created_at) >= mon).length;
    const newLast = L.filter((l) => dayOf(l.created_at) >= lastMon && dayOf(l.created_at) < mon).length;
    const due = L.filter((l) => OPEN.includes(l.status) && l.next_follow_up && l.next_follow_up <= t).sort((a, b) => a.next_follow_up!.localeCompare(b.next_follow_up!));
    const overdue = due.filter((l) => l.next_follow_up! < t).length;
    const pipeline = L.filter((l) => OPEN.includes(l.status)).reduce((sum, l) => sum + (l.value_kes ?? 0), 0);
    const wonThisMonth = L.filter((l) => l.status === 'won' && l.updated_at.slice(0, 7) === t.slice(0, 7)).reduce((sum, l) => sum + (l.value_kes ?? 0), 0);
    const closing = filterTenders(tenders.rows, 'closing');
    const weekTasks = tasks.rows.filter((x) => x.due && x.due >= mon && x.due <= addDays(mon, 6));
    const todayTasks = tasks.rows.filter((x) => !x.done && x.due && x.due <= t);
    return { newThis, newLast, due, overdue, pipeline, wonThisMonth, closing, weekTasks, todayTasks };
  }, [leads.rows, tenders.rows, tasks.rows, mon, lastMon, t]);

  const loading = leads.loading || tenders.loading || tasks.loading;
  const statusLabel = (st: string) => LEAD_STATUS.find((x) => x.id === st)?.label ?? st;
  const hour = new Date().getHours();

  return (
    <Shell page="overview" title={`Good ${hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening'}`}>
      <p className="hint">
        Week of {fmt(mon)} – {fmt(addDays(mon, 6))}
      </p>
      <ErrorNote error={leads.error || tenders.error || tasks.error} onRetry={() => { leads.reload(); tenders.reload(); tasks.reload(); }} />
      {loading && !leads.rows.length && !tenders.rows.length ? (
        <Loading />
      ) : (
        <>
          <div className="stats">
            <Stat label="New leads this week" value={s.newThis} sub={`${s.newLast} in all of last week`} onClick={() => (location.hash = '#/leads')} />
            <Stat label="Follow-ups due" value={s.due.length} sub={s.overdue ? `${s.overdue} overdue` : 'all on time'} tone={s.overdue ? 'alert' : undefined} onClick={() => (location.hash = '#/leads')} />
            <Stat label="Open pipeline" value={kesShort(s.pipeline)} sub={s.wonThisMonth ? `${kesShort(s.wonThisMonth)} won this month` : 'estimated value of open leads'} />
            <Stat label="Tenders closing in 14 days" value={s.closing.length} sub="not yet decided" tone={s.closing.some((x) => x.closes_on! <= addDays(t, 7)) ? 'alert' : undefined} onClick={() => (location.hash = '#/tenders?tab=closing')} />
            <Stat label="Tasks this week" value={`${s.weekTasks.filter((x) => x.done).length} / ${s.weekTasks.length}`} sub="done" onClick={() => (location.hash = '#/tasks')} />
            <Stat label="Website visits this week" value={visits ? visits.now : '—'} sub={visits ? `${visits.before} by this day last week` : ''} onClick={() => (location.hash = '#/visitors')} />
          </div>

          <div className="two-col">
            <section className="panel">
              <div className="panel-head">
                <h2>Follow up today</h2>
                <a className="link small" href="#/leads">All leads →</a>
              </div>
              {!s.due.length ? (
                <Empty title="No follow-ups due">You're up to date.</Empty>
              ) : (
                <ul className="mini">
                  {s.due.slice(0, 6).map((l) => (
                    <li key={l.id}>
                      <a href={`#/leads/${l.id}`}>
                        <strong>{l.name}</strong>
                        <span className="faint">{l.organisation ?? l.service}</span>
                      </a>
                      <FollowUp date={l.next_follow_up} status={l.status} />
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="panel">
              <div className="panel-head">
                <h2>Tenders closing soon</h2>
                <a className="link small" href="#/tenders?tab=closing">All →</a>
              </div>
              {!s.closing.length ? (
                <Empty title="Nothing closing in the next 14 days" />
              ) : (
                <ul className="mini">
                  {s.closing.slice(0, 6).map((x) => (
                    <li key={x.id}>
                      <a href={`#/tenders/${x.id}?tab=closing`}>
                        <strong>{x.buyer}</strong>
                        <span className="faint clamp">{x.title}</span>
                      </a>
                      <DaysLeft t={x} />
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="panel">
              <div className="panel-head">
                <h2>Tasks due</h2>
                <a className="link small" href="#/tasks">This week →</a>
              </div>
              {!s.todayTasks.length ? (
                <Empty title="Nothing due today" />
              ) : (
                <ul className="task-list">
                  {s.todayTasks.slice(0, 7).map((x) => (
                    <li key={x.id}>
                      <label className="check">
                        <input type="checkbox" checked={x.done} onChange={() => tasks.patch(x.id, { done: true, done_at: new Date().toISOString() })} />
                        <span>{x.title}</span>
                      </label>
                      <span className={`fu${x.due! < t ? ' overdue' : ' due'}`}>{x.due! < t ? `due ${fmt(x.due)}` : 'today'}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="panel">
              <div className="panel-head">
                <h2>Newest leads</h2>
                <a className="link small" href="#/leads">All →</a>
              </div>
              {!leads.rows.length ? (
                <Empty title="No leads yet" />
              ) : (
                <ul className="mini">
                  {leads.rows.slice(0, 5).map((l) => (
                    <li key={l.id}>
                      <a href={`#/leads/${l.id}`}>
                        <strong>{l.name}</strong>
                        <span className="faint">
                          {SOURCE_LABEL[l.source]} · {fmtTime(l.created_at)}
                        </span>
                      </a>
                      <StatusPill status={l.status} label={statusLabel(l.status)} />
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </>
      )}
    </Shell>
  );
}
