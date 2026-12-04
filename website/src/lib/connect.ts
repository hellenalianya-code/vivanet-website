/**
 * Sends website leads and anonymous visit counts to the Vivanet admin (Supabase).
 *
 * Uses the public "anon" key, which the database only allows to ADD a new lead or event,
 * never to read anything. With no keys set (VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY),
 * nothing is sent and the contact form falls back to opening the visitor's email app.
 *
 * Privacy: events carry no names, no IP addresses and no cookies. The "session" is a random
 * id kept in sessionStorage for one browser tab. Visitors with Do Not Track on, bots and local
 * testing (localhost) are not counted.
 */
const URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.replace(/\/$/, '');
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
export const connected = !!(URL && KEY);

function post(table: string, row: object, keepalive = false) {
  return fetch(`${URL}/rest/v1/${table}`, {
    method: 'POST',
    keepalive,
    headers: {
      apikey: KEY!,
      Authorization: `Bearer ${KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify(row),
  });
}

function session() {
  try {
    let id = sessionStorage.getItem('vv-s');
    if (!id) {
      id = Math.random().toString(36).slice(2, 12) + Date.now().toString(36);
      sessionStorage.setItem('vv-s', id);
    }
    return id;
  } catch {
    return null;
  }
}

const device = () => {
  const w = window.innerWidth;
  return w < 768 ? 'mobile' : w < 1100 ? 'tablet' : 'desktop';
};

/** Where the visitor came from, only for the first page of a visit and only if it was another site. */
function referrer() {
  try {
    if (sessionStorage.getItem('vv-r')) return null;
    sessionStorage.setItem('vv-r', '1');
    const r = document.referrer && new window.URL(document.referrer);
    return r && r.host !== location.host ? r.host.replace(/^www\./, '').slice(0, 200) : null;
  } catch {
    return null;
  }
}

/** Not counted: Do Not Track, bots, and your own testing on this computer (localhost). */
const optedOut = () =>
  navigator.doNotTrack === '1' || /bot|crawl|spider|lighthouse/i.test(navigator.userAgent) || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);

export function trackPage(path: string) {
  if (!connected || optedOut()) return;
  post('events', { type: 'pageview', path: path.slice(0, 200), referrer: referrer(), session: session(), device: device() }, true).catch(() => {});
}

export function trackClick(label: string) {
  if (!connected || optedOut()) return;
  post('events', { type: 'click', path: location.pathname.slice(0, 200), label, session: session(), device: device() }, true).catch(() => {});
}

/** Counts taps on Call / WhatsApp / Directions / Email links and site-survey buttons anywhere on the site. */
export function watchClicks() {
  if (!connected) return;
  document.addEventListener(
    'click',
    (e) => {
      const a = (e.target as Element | null)?.closest?.('a');
      const href = a?.getAttribute('href') ?? '';
      const label = href.startsWith('tel:')
        ? 'call'
        : href.includes('wa.me/')
          ? 'whatsapp'
          : href.includes('google.com/maps')
            ? 'directions'
            : href.startsWith('mailto:')
              ? 'email'
              : href === '/contact' || href.startsWith('/contact#')
                ? 'survey'
                : null;
      if (label) trackClick(label);
    },
    { capture: true },
  );
}

export interface LeadInput {
  name: string;
  organisation?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
}

/** Saves a site-survey request as a new lead in the admin. Throws if it could not be saved. */
export async function submitLead(lead: LeadInput) {
  const clip = (s: string | undefined, n: number) => (s?.trim() ? s.trim().slice(0, n) : null);
  const res = await post('leads', {
    name: clip(lead.name, 120),
    organisation: clip(lead.organisation, 160),
    email: clip(lead.email, 160),
    phone: clip(lead.phone, 40),
    service: clip(lead.service, 80),
    message: clip(lead.message, 4000),
    source: 'form',
    page: location.pathname.slice(0, 200),
  });
  if (!res.ok) throw new Error(`Could not save (${res.status})`);
}

/**
 * Email alert for a new request, sent to the company inbox through FormSubmit (free, no keys).
 * The first alert sends FormSubmit's one-time "activate" email to that inbox; after it is
 * clicked, every request arrives as an email. Failures are ignored: the request is already
 * saved in the admin.
 */
export async function emailAlert(to: string, lead: LeadInput) {
  try {
    await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(to)}`, {
      method: 'POST',
      keepalive: true,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        _subject: `New website request: ${lead.service || 'site survey'} (${lead.name})`,
        _template: 'table',
        _captcha: 'false',
        _replyto: lead.email,
        Name: lead.name,
        Organisation: lead.organisation || '-',
        Email: lead.email,
        Phone: lead.phone || '-',
        Service: lead.service || '-',
        Message: lead.message || '-',
        'Also saved in': 'Admin dashboard > Leads (vivanetsolutions.co.ke/admin/)',
      }),
    });
  } catch {
    /* ignore */
  }
}
