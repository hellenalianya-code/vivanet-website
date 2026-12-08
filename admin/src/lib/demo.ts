/**
 * Demo mode: sample data kept in this browser (localStorage), used when Supabase isn't
 * configured yet. Tenders come from a real weekly report snapshot; leads, tasks and website
 * visits are made up (fictional organisations) and dated relative to today.
 */
import type { Activity, Lead, SiteEvent, TableMap, TableName, Task, Tender } from './types';
import type { ListOptions } from './api';
import { addDays, iso, today } from './dates';
import report from './demo-tenders.json';

type Store = { [K in TableName]: TableMap[K][] };
const KEY = 'vivanet-admin-demo-v4';

const ts = (day: string, h = 10, m = 0) => new Date(`${day}T${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:00`).toISOString();
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36));

/** small deterministic random, so the demo charts look the same on every load */
function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

function seed(): Store {
  const t = today();
  const lead = (d: number, h: number, l: Partial<Lead>): Lead => {
    const created = ts(addDays(t, d), h, 15);
    return {
      id: uid(), created_at: created, updated_at: created, organisation: null, email: null, phone: null,
      service: null, message: null, source: 'form', page: '/contact', status: 'new', value_kes: null,
      next_follow_up: null, next_step: null, notes: null, name: '', ...l,
    };
  };
  const leads: Lead[] = [
    lead(0, 9, { name: 'Grace Wanjiru', organisation: 'Acacia Health Clinics', email: 'grace@example.com', phone: '0712 000 111', service: 'CCTV & surveillance', message: 'We need cameras at 3 clinic branches, about 8 per site, with remote viewing on phones.', source: 'form', page: '/cctv-surveillance' }),
    lead(-1, 15, { name: 'Brian Otieno', organisation: 'Lakeview Sacco', phone: '0722 000 222', service: 'AV & video conferencing', message: 'Boardroom for 14 people, Teams Rooms. Budget around KES 1.5M.', source: 'whatsapp', page: '/av-video-conferencing', status: 'contacted', next_follow_up: addDays(t, 1), next_step: 'Send boardroom options and prices', value_kes: 1500000 }),
    lead(-2, 11, { name: 'Amina Hassan', organisation: 'Coastline Events Ltd', email: 'amina@example.com', service: 'Event AV & rental', message: 'Conference for 300 guests on 20 Dec at KICC. Need screens, sound and live streaming.', source: 'form', status: 'quoted', value_kes: 680000, next_follow_up: addDays(t, -1), next_step: 'Call about the KICC quote' }),
    lead(-4, 10, { name: 'Peter Kamau', organisation: 'Highlands Law Advocates', phone: '0733 000 333', service: 'Unified communications', source: 'call', page: '/', status: 'site_visit', next_follow_up: t, next_step: 'Site visit at their office, 11am', value_kes: 900000 }),
    lead(-6, 14, { name: 'Lucy Njeri', organisation: 'Mto Kiwi Primary School', email: 'lucy@example.com', service: 'AV & video conferencing', message: 'Smart boards for 6 classrooms.', source: 'form', status: 'contacted', next_follow_up: addDays(t, 3), next_step: 'Share smart-board demo video' }),
    lead(-9, 16, { name: 'Daniel Mwangi', organisation: 'Savanna Logistics', phone: '0745 000 444', service: 'CCTV & surveillance', source: 'whatsapp', status: 'won', value_kes: 1250000 }),
    lead(-12, 12, { name: 'Faith Achieng', organisation: 'Riverside Hotel', email: 'faith@example.com', service: 'Vivanet Care', message: 'Support contract for our conference rooms.', source: 'form', status: 'quoted', value_kes: 360000, next_follow_up: addDays(t, 5), next_step: 'Check if the Care contract was approved' }),
    lead(-15, 9, { name: 'Samuel Kiprop', organisation: 'Rift Agro Co-op', service: 'Software & digital', source: 'referral', page: null, status: 'lost', notes: 'Went with an in-house developer.' }),
    lead(-18, 13, { name: 'Esther Mutua', organisation: 'Bluegate Insurance', email: 'esther@example.com', service: 'AV & video conferencing', source: 'form', status: 'won', value_kes: 2100000 }),
  ];
  const activity: Activity[] = [
    { id: uid(), lead_id: leads[1].id, created_at: ts(addDays(t, -1), 16, 2), kind: 'whatsapp', body: 'Replied on WhatsApp, asked for room size and photos.' },
    { id: uid(), lead_id: leads[2].id, created_at: ts(addDays(t, -2), 15), kind: 'email', body: 'Sent quote Q-2026-114 for KES 680,000.' },
    { id: uid(), lead_id: leads[3].id, created_at: ts(addDays(t, -3), 11), kind: 'call', body: 'Called back. Site visit booked.' },
    { id: uid(), lead_id: leads[5].id, created_at: ts(addDays(t, -6), 16), kind: 'done', body: 'Send final invoice: paid in full' },
    { id: uid(), lead_id: leads[2].id, created_at: ts(addDays(t, -4), 12), kind: 'done', body: 'Send KICC quote: sent KES 680,000' },
    { id: uid(), lead_id: leads[8].id, created_at: ts(addDays(t, -8), 10), kind: 'done', body: 'Handover and training: signed off' },
  ];
  const tenders: Tender[] = (report.items as Partial<Tender>[]).map((it, i) => ({
    status: 'deciding', notes: null, next_step: null, next_step_on: null, proposal_path: null, proposal_summary: null, first_seen: i % 3 === 0 ? addDays(t, -8) : addDays(t, -1),
    // a few items only appeared in last week's report (still open): shows the "Last week" tab
    updated_at: ts(t), ...it, last_seen: addDays(t, -1),
  })) as Tender[];
  tenders.filter((x, i) => i % 7 === 3 && x.closes_on && x.closes_on > t).forEach((x) => Object.assign(x, { first_seen: addDays(t, -8), last_seen: addDays(t, -8) }));
  const setStatus = (q: string, status: Tender['status'], notes?: string) => {
    const x = tenders.find((y) => y.buyer.includes(q) || y.title.includes(q));
    if (x) Object.assign(x, { status, notes: notes ?? x.notes });
  };
  setStatus('Jhpiego', 'interested', 'Submitted for NAI-A13 and NAI-A8.');
  setStatus('Diamond Trust', 'interested', 'Prequalification documents being gathered.');
  const dtbRow = tenders.find((x) => x.buyer.includes('Diamond Trust'));
  if (dtbRow) Object.assign(dtbRow, { next_step: 'Pay KES 2,000 per category and upload documents on TenderSure', next_step_on: addDays(t, 3) });
  setStatus('Smart Academy', 'interested');

  const tasks: Task[] = [];

  // ~30 days of anonymous website traffic
  const r = rng(42);
  const pages = ['/', '/', '/', '/av-video-conferencing', '/cctv-surveillance', '/event-av-rental', '/contact', '/unified-communications', '/software-digital', '/vivanet-care'];
  const refs = [null, null, 'google.com', 'google.com', 'instagram.com', 'linkedin.com', 'facebook.com'];
  const events: SiteEvent[] = [];
  let id = 1;
  for (let d = -29; d <= 0; d++) {
    const day = addDays(t, d);
    const dow = new Date(`${day}T12:00:00`).getDay();
    const sessions = Math.round((dow === 0 || dow === 6 ? 9 : 22) * (0.7 + r() * 0.6) * (1 + (d + 29) / 60));
    for (let s = 0; s < sessions; s++) {
      const sess = Math.floor(r() * 1e9).toString(36);
      const device = r() < 0.64 ? 'mobile' : r() < 0.9 ? 'desktop' : 'tablet';
      const ref = refs[Math.floor(r() * refs.length)];
      const views = 1 + Math.floor(r() * 3);
      const hour = 7 + Math.floor(r() * 13);
      for (let v = 0; v < views; v++) {
        const path = pages[Math.floor(r() * pages.length)];
        events.push({ id: id++, created_at: ts(day, hour, Math.floor(r() * 59)), type: 'pageview', path, label: null, referrer: v === 0 ? ref : null, session: sess, device });
        const c = r();
        const label = c < 0.07 ? 'whatsapp' : c < 0.11 ? 'call' : c < 0.13 ? 'directions' : c < 0.16 ? 'survey' : null;
        if (label) events.push({ id: id++, created_at: ts(day, hour, 59), type: 'click', path, label, referrer: null, session: sess, device });
      }
    }
  }
  const software_projects: TableMap['software_projects'][] = [
    { id: uid(), slug: 'sample-portal', name: 'Sample portal', tagline: 'A made-up project for demo mode', status: 'in_progress', summary: 'Real projects and their screenshots are only shown with the real database.', features: [{ title: 'Example feature', body: 'What it does, in one line.' }], live_url: null, repo_url: null, notes: null, sort: 1, created_at: ts(t), updated_at: ts(t) },
  ];
  return { leads, lead_activity: activity, tenders, tasks, events, software_projects };
}

let store: Store | null = null;
function load(): Store {
  if (store) return store;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved && saved.day === today()) return (store = saved.data);
  } catch {
    /* ignore */
  }
  store = seed();
  save();
  return store;
}
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify({ day: today(), data: store }));
  } catch {
    /* demo data then lasts for this tab only */
  }
}

/** Applies the subset of PostgREST filters the admin uses: eq, neq, gte, lte, lt, gt, is.null */
function matches(row: Record<string, unknown>, filter: Record<string, string> = {}) {
  return Object.entries(filter).every(([col, expr]) => {
    const [op, ...rest] = expr.split('.');
    const val = rest.join('.');
    const cell = row[col] as string | number | boolean | null | undefined;
    const c = cell === null || cell === undefined ? null : String(cell);
    switch (op) {
      case 'eq': return c === val;
      case 'neq': return c !== val;
      case 'gte': return c !== null && c >= val;
      case 'gt': return c !== null && c > val;
      case 'lte': return c !== null && c <= val;
      case 'lt': return c !== null && c < val;
      case 'is': return val === 'null' ? c === null : c === val;
      default: return true;
    }
  });
}

const delay = <T,>(v: T) => new Promise<T>((res) => setTimeout(() => res(v), 120));

export const demoStore = {
  list<T extends TableName>(table: T, opts: ListOptions = {}): Promise<TableMap[T][]> {
    let rows = (load()[table] as TableMap[T][]).filter((r) => matches(r as unknown as Record<string, unknown>, opts.filter));
    if (opts.order) {
      const [col, dir] = opts.order.split(',')[0].split('.');
      rows = [...rows].sort((a, b) => {
        const x = (a as unknown as Record<string, string>)[col] ?? '';
        const y = (b as unknown as Record<string, string>)[col] ?? '';
        return (x < y ? -1 : x > y ? 1 : 0) * (dir === 'desc' ? -1 : 1);
      });
    }
    if (opts.offset || opts.limit) rows = rows.slice(opts.offset ?? 0, opts.limit ? (opts.offset ?? 0) + opts.limit : undefined);
    return delay(structuredClone(rows));
  },
  insert<T extends TableName>(table: T, row: Partial<TableMap[T]>): Promise<TableMap[T]> {
    const now = new Date().toISOString();
    const base: Record<string, unknown> = { id: uid(), created_at: now };
    if (table === 'leads') Object.assign(base, { updated_at: now, status: 'new', source: 'manual' });
    if (table === 'tasks') Object.assign(base, { done: false, done_at: null, priority: 'normal', lead_id: null, tender_id: null, due: null });
    if (table === 'lead_activity') Object.assign(base, { kind: 'note' });
    const full = { ...base, ...row } as unknown as TableMap[T];
    (load()[table] as TableMap[T][]).unshift(full);
    save();
    return delay(structuredClone(full));
  },
  update<T extends TableName>(table: T, id: string | number, patch: Partial<TableMap[T]>): Promise<TableMap[T]> {
    const rows = load()[table] as TableMap[T][];
    const row = rows.find((r) => String((r as unknown as { id: unknown }).id) === String(id));
    if (!row) return Promise.reject(new Error('Not found'));
    Object.assign(row as object, patch, 'updated_at' in (row as object) ? { updated_at: new Date().toISOString() } : {});
    save();
    return delay(structuredClone(row));
  },
  remove(table: TableName, id: string | number): Promise<void> {
    const s = load();
    (s[table] as unknown[]) = (s[table] as { id: unknown }[]).filter((r) => String(r.id) !== String(id));
    save();
    return delay(undefined);
  },
  reset() {
    store = seed();
    save();
  },
};

export { iso };
