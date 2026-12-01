import { useEffect, useMemo, useState } from 'react';
import Shell from '../components/Shell';
import BarChart from '../components/BarChart';
import { Empty, ErrorNote, Loading, Stat } from '../components/ui';
import { db } from '../lib/api';
import { addDays, dayOf, fmt, fmtDow, today } from '../lib/dates';
import type { Lead, SiteEvent } from '../lib/types';

const PAGE_NAMES: Record<string, string> = {
  '/': 'Homepage',
  '/av-video-conferencing': 'AV & video conferencing',
  '/unified-communications': 'Unified communications',
  '/cctv-surveillance': 'CCTV & surveillance',
  '/event-av-rental': 'Event AV & rental',
  '/software-digital': 'Software & digital',
  '/vivanet-care': 'Vivanet Care',
  '/contact': 'Contact / site survey',
};
const CLICKS: { id: string; label: string }[] = [
  { id: 'whatsapp', label: 'WhatsApp taps' },
  { id: 'call', label: 'Call taps' },
  { id: 'survey', label: 'Site survey button' },
  { id: 'directions', label: 'Get directions' },
];

const pct = (a: number, b: number) => (b ? `${Math.round((a / b) * 100)}%` : '—');

/** "+12% vs previous 7 days" */
function Delta({ now, before, days }: { now: number; before: number; days: number }) {
  if (!before) return <>previous {days} days: —</>;
  const d = Math.round(((now - before) / before) * 100);
  return (
    <span className={d > 0 ? 'up' : d < 0 ? 'down' : undefined}>
      {d > 0 ? '▲' : d < 0 ? '▼' : '•'} {Math.abs(d)}% vs previous {days} days
    </span>
  );
}

function summarise(ev: SiteEvent[]) {
  const sessions = new Set<string>();
  const views = ev.filter((e) => e.type === 'pageview');
  views.forEach((e) => sessions.add(e.session ?? String(e.id)));
  const clicks: Record<string, number> = {};
  ev.filter((e) => e.type === 'click').forEach((e) => (clicks[e.label ?? '?'] = (clicks[e.label ?? '?'] ?? 0) + 1));
  return { visits: sessions.size, views: views.length, clicks };
}

export default function Visitors() {
  const [range, setRange] = useState<7 | 30>(7);
  const [events, setEvents] = useState<SiteEvent[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [asTable, setAsTable] = useState(false);
  const t = today();
  const from = addDays(t, -(range - 1));
  const prevFrom = addDays(from, -range);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const since = new Date(`${prevFrom}T00:00:00`).toISOString();
      const [ev, ld] = await Promise.all([
        db.listAll('events', { filter: { created_at: `gte.${since}` }, order: 'id.asc' }),
        db.list('leads', { filter: { created_at: `gte.${since}` } }),
      ]);
      setEvents(ev);
      setLeads(ld);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    load();
  }, [range]); // eslint-disable-line react-hooks/exhaustive-deps

  const d = useMemo(() => {
    const cur = events.filter((e) => dayOf(e.created_at) >= from);
    const prev = events.filter((e) => dayOf(e.created_at) < from && dayOf(e.created_at) >= prevFrom);
    const now = summarise(cur);
    const before = summarise(prev);

    const days = Array.from({ length: range }, (_, i) => addDays(from, i));
    const perDay = days.map((day) => {
      const s = new Set(cur.filter((e) => e.type === 'pageview' && dayOf(e.created_at) === day).map((e) => e.session ?? String(e.id)));
      return { key: day, label: fmt(day), long: fmtDow(day), value: s.size };
    });

    const count = (key: (e: SiteEvent) => string | null, rows: SiteEvent[]) => {
      const m = new Map<string, number>();
      rows.forEach((e) => {
        const k = key(e);
        if (k) m.set(k, (m.get(k) ?? 0) + 1);
      });
      return [...m.entries()].sort((a, b) => b[1] - a[1]);
    };
    const views = cur.filter((e) => e.type === 'pageview');
    const firstViews = new Map<string, SiteEvent>();
    views.forEach((e) => !firstViews.has(e.session ?? String(e.id)) && firstViews.set(e.session ?? String(e.id), e));
    const pages = count((e) => e.path, views);
    const refs = count((e) => (e.referrer ? e.referrer.replace(/^www\./, '') : 'Direct / typed in'), [...firstViews.values()]);
    const devices = count((e) => e.device, [...firstViews.values()]);
    const formLeads = leads.filter((l) => l.source === 'form' && dayOf(l.created_at) >= from).length;
    const formLeadsBefore = leads.filter((l) => l.source === 'form' && dayOf(l.created_at) < from).length;
    return { now, before, perDay, pages, refs, devices, formLeads, formLeadsBefore };
  }, [events, leads, from, prevFrom, range]);

  const maxPage = d.pages[0]?.[1] ?? 1;
  const contactTaps = (d.now.clicks.whatsapp ?? 0) + (d.now.clicks.call ?? 0);

  return (
    <Shell
      page="visitors"
      title="Website visitors"
      actions={
        <div className="seg" role="group" aria-label="Time range">
          <button aria-pressed={range === 7} onClick={() => setRange(7)}>
            7 days
          </button>
          <button aria-pressed={range === 30} onClick={() => setRange(30)}>
            30 days
          </button>
        </div>
      }
    >
      <p className="hint">Anonymous counts: no names or IP addresses are stored. A visit is one browser session; it may view several pages.</p>
      <ErrorNote error={error} onRetry={load} />
      {loading && !events.length ? (
        <Loading />
      ) : !events.length ? (
        <Empty title="No visits recorded yet">Visits appear here once the website is live and connected.</Empty>
      ) : (
        <>
          <div className="stats">
            <Stat label="Visits" value={d.now.visits.toLocaleString()} sub={<Delta now={d.now.visits} before={d.before.visits} days={range} />} />
            <Stat label="Pages viewed" value={d.now.views.toLocaleString()} sub={`${(d.now.views / Math.max(d.now.visits, 1)).toFixed(1)} per visit`} />
            <Stat label="Call + WhatsApp taps" value={contactTaps} sub={`${pct(contactTaps, d.now.visits)} of visits`} />
            <Stat label="Survey forms sent" value={d.formLeads} sub={<Delta now={d.formLeads} before={d.formLeadsBefore} days={range} />} />
          </div>

          <section className="panel">
            <div className="panel-head">
              <h2>Visits per day</h2>
              <button className="link small" onClick={() => setAsTable((v) => !v)}>
                {asTable ? 'Show chart' : 'Show as table'}
              </button>
            </div>
            {asTable ? (
              <table className="list compact">
                <thead>
                  <tr>
                    <th>Day</th>
                    <th className="num">Visits</th>
                  </tr>
                </thead>
                <tbody>
                  {d.perDay.map((x) => (
                    <tr key={x.key}>
                      <td>{x.long}</td>
                      <td className="num">{x.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <BarChart data={d.perDay} unit="visits" />
            )}
          </section>

          <div className="two-col">
            <section className="panel">
              <h2>Most viewed pages</h2>
              <ul className="ranked">
                {d.pages.slice(0, 8).map(([path, n]) => (
                  <li key={path}>
                    <span className="r-label">{PAGE_NAMES[path] ?? path}</span>
                    <span className="r-bar" aria-hidden="true">
                      <i style={{ width: `${(n / maxPage) * 100}%` }} />
                    </span>
                    <span className="r-val">{n}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section className="panel">
              <h2>Buttons tapped</h2>
              <ul className="ranked">
                {CLICKS.map((c) => (
                  <li key={c.id}>
                    <span className="r-label">{c.label}</span>
                    <span className="r-val">{d.now.clicks[c.id] ?? 0}</span>
                    <span className="r-sub">{pct(d.now.clicks[c.id] ?? 0, d.now.visits)} of visits</span>
                  </li>
                ))}
              </ul>
            </section>
            <section className="panel">
              <h2>Where visitors came from</h2>
              <ul className="ranked">
                {d.refs.slice(0, 6).map(([r, n]) => (
                  <li key={r}>
                    <span className="r-label">{r}</span>
                    <span className="r-val">{n}</span>
                    <span className="r-sub">{pct(n, d.now.visits)}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section className="panel">
              <h2>Devices</h2>
              <ul className="ranked">
                {d.devices.map(([dev, n]) => (
                  <li key={dev}>
                    <span className="r-label">{dev[0].toUpperCase() + dev.slice(1)}</span>
                    <span className="r-val">{pct(n, d.now.visits)}</span>
                    <span className="r-sub">{n} visits</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </>
      )}
    </Shell>
  );
}
