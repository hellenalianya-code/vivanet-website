/**
 * Talks to Supabase over its REST API (Auth + PostgREST), with no SDK dependency.
 * When the two VITE_SUPABASE_* values are missing, everything runs on sample data in this
 * browser instead (demo mode), through the same functions.
 */
import type { TableMap, TableName } from './types';
import { demoStore } from './demo';

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.replace(/\/$/, '');
const ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
export const DEMO = !SUPABASE_URL || !ANON_KEY;

// ── Session ────────────────────────────────────────────────────────────────
interface Session {
  access_token: string;
  refresh_token: string;
  expires_at: number; // seconds since epoch
  email: string;
}
const SESSION_KEY = 'vivanet-admin-session';
let session: Session | null = null;
const listeners = new Set<() => void>();

try {
  session = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
} catch {
  session = null;
}

function setSession(s: Session | null) {
  session = s;
  try {
    if (s) localStorage.setItem(SESSION_KEY, JSON.stringify(s));
    else localStorage.removeItem(SESSION_KEY);
  } catch {
    /* storage blocked: session lasts for this tab only */
  }
  listeners.forEach((fn) => fn());
}

export class ApiError extends Error {
  constructor(message: string, public status = 0) {
    super(message);
  }
}

async function authCall(grant: 'password' | 'refresh_token', body: object) {
  const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=${grant}`, {
    method: 'POST',
    headers: { apikey: ANON_KEY!, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(data.error_description || data.msg || data.message || 'Sign-in failed', res.status);
  setSession({
    access_token: data.access_token,
    refresh_token: data.refresh_token,
    expires_at: data.expires_at ?? Math.floor(Date.now() / 1000) + (data.expires_in ?? 3600),
    email: data.user?.email ?? (body as { email?: string }).email ?? session?.email ?? '',
  });
}

let refreshing: Promise<void> | null = null;
async function freshToken(): Promise<string> {
  if (!session) throw new ApiError('Signed out', 401);
  if (session.expires_at - 60 > Date.now() / 1000) return session.access_token;
  refreshing ??= authCall('refresh_token', { refresh_token: session.refresh_token }).finally(() => (refreshing = null));
  try {
    await refreshing;
  } catch (e) {
    setSession(null);
    throw e;
  }
  return session!.access_token;
}

export const auth = {
  get email() {
    return DEMO ? 'demo@vivanet' : session?.email ?? null;
  },
  signedIn: () => DEMO || !!session,
  async signIn(email: string, password: string) {
    if (DEMO) return;
    await authCall('password', { email, password });
  },
  async signOut() {
    if (!DEMO && session) {
      fetch(`${SUPABASE_URL}/auth/v1/logout`, {
        method: 'POST',
        headers: { apikey: ANON_KEY!, Authorization: `Bearer ${session.access_token}` },
      }).catch(() => {});
    }
    setSession(null);
  },
  async resetPassword(email: string) {
    if (DEMO) return;
    const res = await fetch(`${SUPABASE_URL}/auth/v1/recover`, {
      method: 'POST',
      headers: { apikey: ANON_KEY!, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    if (!res.ok) throw new ApiError('Could not send the reset email', res.status);
  },
  /** True if the signed-in email is listed in the admins table (the database decides). */
  async isAdmin(): Promise<boolean> {
    if (DEMO) return true;
    const rows = (await rest('admins?select=email&limit=1')) as { email: string }[];
    return rows.length > 0;
  },
  subscribe(fn: () => void) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
};

// ── Data ──────────────────────────────────────────────────────────────────
/** PostgREST filters, e.g. { created_at: 'gte.2026-11-01' } or { lead_id: 'eq.<id>' }. */
export type Filter = Record<string, string>;
export interface ListOptions {
  filter?: Filter;
  order?: string; // e.g. 'created_at.desc'
  limit?: number;
  offset?: number;
}

async function rest(path: string, init: RequestInit & { prefer?: string } = {}) {
  const token = await freshToken();
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: ANON_KEY!,
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      ...(init.prefer ? { Prefer: init.prefer } : {}),
    },
  });
  if (res.status === 401) {
    setSession(null);
    throw new ApiError('Your session has ended. Please sign in again.', 401);
  }
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new ApiError(body.message || `Request failed (${res.status})`, res.status);
  }
  const text = res.status === 204 ? '' : await res.text();
  return text ? JSON.parse(text) : null;
}

const qs = (o: ListOptions = {}) => {
  const p = new URLSearchParams({ select: '*' });
  Object.entries(o.filter ?? {}).forEach(([k, v]) => p.append(k, v));
  if (o.order) p.set('order', o.order);
  if (o.limit) p.set('limit', String(o.limit));
  if (o.offset) p.set('offset', String(o.offset));
  return p.toString();
};

/** Download a private file (e.g. a tailored proposal) from Supabase Storage. */
export async function downloadFile(bucket: string, path: string): Promise<Blob> {
  if (DEMO) throw new ApiError('Tailored drafts are only available with the real database.', 0);
  const token = await freshToken();
  const res = await fetch(`${SUPABASE_URL}/storage/v1/object/${bucket}/${path.split('/').map(encodeURIComponent).join('/')}`, {
    headers: { apikey: ANON_KEY!, Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new ApiError(res.status === 400 || res.status === 404 ? 'File not found' : `Download failed (${res.status})`, res.status);
  return res.blob();
}

/**
 * "Not interested": delete the tender for good. It is remembered in dismissed_tenders so the weekly
 * sync never adds it back, and its tailored Word draft (if any) is removed from storage.
 */
export async function dismissTender(t: { id: string; proposal_path: string | null }): Promise<void> {
  if (DEMO) return demoStore.remove('tenders', t.id);
  if (t.proposal_path) {
    const token = await freshToken();
    await fetch(`${SUPABASE_URL}/storage/v1/object/proposals/${t.proposal_path.split('/').map(encodeURIComponent).join('/')}`, {
      method: 'DELETE',
      headers: { apikey: ANON_KEY!, Authorization: `Bearer ${token}` },
    }).catch(() => undefined); // the file is private anyway; never block the decision on it
  }
  await rest('rpc/dismiss_tender', { method: 'POST', body: JSON.stringify({ tid: t.id }) });
}

const objPath = (path: string) => path.split('/').map(encodeURIComponent).join('/');

/** Private file storage (admins only): list, upload and delete files in a bucket folder. */
export const files = {
  async list(bucket: string, folder: string): Promise<{ name: string; path: string; size: number; created_at: string }[]> {
    if (DEMO) return [];
    const token = await freshToken();
    const res = await fetch(`${SUPABASE_URL}/storage/v1/object/list/${bucket}`, {
      method: 'POST',
      headers: { apikey: ANON_KEY!, Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ prefix: folder.replace(/\/?$/, '/'), limit: 200, sortBy: { column: 'name', order: 'asc' } }),
    });
    if (!res.ok) throw new ApiError(`Could not list files (${res.status})`, res.status);
    const rows: { name: string; id: string | null; created_at: string; metadata: { size?: number } | null }[] = await res.json();
    return rows
      .filter((r) => r.id && r.name !== '.emptyFolderPlaceholder')
      .map((r) => ({ name: r.name, path: `${folder.replace(/\/$/, '')}/${r.name}`, size: r.metadata?.size ?? 0, created_at: r.created_at }));
  },
  async upload(bucket: string, path: string, file: Blob): Promise<void> {
    if (DEMO) throw new ApiError('Uploads need the real database.', 0);
    const token = await freshToken();
    const res = await fetch(`${SUPABASE_URL}/storage/v1/object/${bucket}/${objPath(path)}`, {
      method: 'POST',
      headers: { apikey: ANON_KEY!, Authorization: `Bearer ${token}`, 'Content-Type': file.type || 'application/octet-stream', 'x-upsert': 'true' },
      body: file,
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new ApiError(body.message || `Upload failed (${res.status})`, res.status);
    }
  },
  async remove(bucket: string, path: string): Promise<void> {
    if (DEMO) return;
    const token = await freshToken();
    const res = await fetch(`${SUPABASE_URL}/storage/v1/object/${bucket}/${objPath(path)}`, {
      method: 'DELETE',
      headers: { apikey: ANON_KEY!, Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new ApiError(`Could not delete (${res.status})`, res.status);
  },
};

export const db = {
  async list<T extends TableName>(table: T, opts?: ListOptions): Promise<TableMap[T][]> {
    if (DEMO) return demoStore.list(table, opts);
    return rest(`${table}?${qs(opts)}`);
  },
  /** Every matching row, fetched 1,000 at a time (Supabase returns at most 1,000 per request). */
  async listAll<T extends TableName>(table: T, opts: ListOptions = {}): Promise<TableMap[T][]> {
    const out: TableMap[T][] = [];
    for (let offset = 0; ; offset += 1000) {
      const page = await this.list(table, { ...opts, limit: 1000, offset });
      out.push(...page);
      if (page.length < 1000) return out;
    }
  },
  async insert<T extends TableName>(table: T, row: Partial<TableMap[T]>): Promise<TableMap[T]> {
    if (DEMO) return demoStore.insert(table, row);
    const out = await rest(table, { method: 'POST', body: JSON.stringify(row), prefer: 'return=representation' });
    return out[0];
  },
  async update<T extends TableName>(table: T, id: string | number, patch: Partial<TableMap[T]>): Promise<TableMap[T]> {
    if (DEMO) return demoStore.update(table, id, patch);
    const out = await rest(`${table}?id=eq.${encodeURIComponent(String(id))}`, {
      method: 'PATCH',
      body: JSON.stringify(patch),
      prefer: 'return=representation',
    });
    return out[0];
  },
  async remove(table: TableName, id: string | number): Promise<void> {
    if (DEMO) return demoStore.remove(table, id);
    await rest(`${table}?id=eq.${encodeURIComponent(String(id))}`, { method: 'DELETE' });
  },
};
