/** Date helpers. Days are local (Nairobi) calendar days as yyyy-mm-dd; weeks start on Monday. */

export const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export const parse = (s: string) => {
  const [y, m, d] = s.slice(0, 10).split('-').map(Number);
  return new Date(y, m - 1, d);
};

export const today = () => iso(new Date());

export const addDays = (s: string, n: number) => {
  const d = parse(s);
  d.setDate(d.getDate() + n);
  return iso(d);
};

/** Monday of the week containing `s`. */
export const weekStart = (s: string) => {
  const d = parse(s);
  const shift = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - shift);
  return iso(d);
};

export const daysBetween = (a: string, b: string) => Math.round((parse(b).getTime() - parse(a).getTime()) / 86400000);

/** The calendar day of a timestamp, in local time. */
export const dayOf = (ts: string) => iso(new Date(ts));

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/** "1 Dec" (adds the year when it isn't this year). */
export const fmt = (s: string | null | undefined) => {
  if (!s) return '—';
  const d = parse(s);
  const y = d.getFullYear() !== new Date().getFullYear() ? ` ${d.getFullYear()}` : '';
  return `${d.getDate()} ${MON[d.getMonth()]}${y}`;
};
export const fmtDow = (s: string) => `${DOW[parse(s).getDay()]} ${fmt(s)}`;

/** "today", "tomorrow", "in 3 days", "2 days ago". */
export const relative = (s: string | null | undefined) => {
  if (!s) return '';
  const n = daysBetween(today(), s.slice(0, 10));
  if (n === 0) return 'today';
  if (n === 1) return 'tomorrow';
  if (n === -1) return 'yesterday';
  return n > 0 ? `in ${n} days` : `${-n} days ago`;
};

/** "14:05" or "3 Dec, 14:05". */
export const fmtTime = (ts: string) => {
  const d = new Date(ts);
  const t = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  return iso(d) === today() ? t : `${fmt(iso(d))}, ${t}`;
};
