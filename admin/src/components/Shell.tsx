import { useEffect, useState, type ReactNode } from 'react';
import { auth, DEMO } from '../lib/api';
import { demoStore } from '../lib/demo';

export type PageId = 'overview' | 'followups' | 'proposals' | 'leads' | 'tenders' | 'software' | 'visitors';
export const PAGES: { id: PageId; label: string; icon: ReactNode }[] = [
  { id: 'overview', label: 'Overview', icon: <path d="M3 13h8V3H3v10Zm0 8h8v-6H3v6Zm10 0h8V11h-8v10Zm0-18v6h8V3h-8Z" /> },
  { id: 'followups', label: 'Follow-ups', icon: <path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2Z" /> },
  { id: 'proposals', label: 'Proposals', icon: <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h7.2l-1.6-1.6.4-2.4 7.5-7.5L20 9.6V8l-6-6Zm-1 7V3.5L18.5 9H13Zm9.7 2.7-1.4-1.4a1 1 0 0 0-1.4 0l-6.6 6.6-.5 2.8 2.8-.5 6.6-6.6a1 1 0 0 0 .5-.9Z" /> },
  { id: 'leads', label: 'Leads', icon: <path d="M16 11a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm-8 0a3 3 0 1 0-3-3 3 3 0 0 0 3 3Zm0 2c-2.7 0-8 1.3-8 4v3h7v-3c0-1 .4-2.2 1.9-3.3A12 12 0 0 0 8 13Zm8 0c-2.7 0-8 1.3-8 4v3h16v-3c0-2.7-5.3-4-8-4Z" /> },
  { id: 'tenders', label: 'Tenders', icon: <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Zm-1 7V3.5L18.5 9H13ZM8 13h8v2H8v-2Zm0 4h8v2H8v-2Z" /> },
  { id: 'software', label: 'Software', icon: <path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-6v2h3v2H7v-2h3v-2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm0 2v10h16V6H4Zm5.6 2.6L11 10l-2 2 2 2-1.4 1.4L6.2 12l3.4-3.4Zm4.8 0L17.8 12l-3.4 3.4L13 14l2-2-2-2 1.4-1.4Z" /> },
  { id: 'visitors', label: 'Visitors', icon: <path d="M5 20V10h3v10H5Zm5.5 0V4h3v16h-3ZM16 20v-7h3v7h-3Z" /> },
];

function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('vivanet-admin-theme', theme);
    } catch {
      /* ignore */
    }
  }, [theme]);
  return [theme, setTheme] as const;
}

export default function Shell({ page, title, actions, children }: { page: PageId; title: string; actions?: ReactNode; children: ReactNode }) {
  const [theme, setTheme] = useTheme();
  return (
    <div className="shell">
      <aside className="side">
        <a className="brand" href="#/overview">
          Vivanet Solutions<span>.</span> <small>admin</small>
        </a>
        <nav aria-label="Admin">
          {PAGES.map((p) => (
            <a key={p.id} href={`#/${p.id}`} aria-current={p.id === page ? 'page' : undefined}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                {p.icon}
              </svg>
              <span>{p.label}</span>
            </a>
          ))}
        </nav>
        <div className="side-foot">
          {DEMO && (
            <button className="link small" onClick={() => { demoStore.reset(); location.reload(); }}>
              Reset sample data
            </button>
          )}
          <span className="who" title={auth.email ?? ''}>{auth.email}</span>
          {!DEMO && (
            <button className="link small" onClick={() => auth.signOut()}>
              Sign out
            </button>
          )}
        </div>
      </aside>
      <div className="main">
        {DEMO && (
          <div className="demo-bar" role="note">
            <strong>Demo mode:</strong> sample data saved only in this browser. Add your Supabase keys to use real data.
          </div>
        )}
        <header className="top">
          <h1>{title}</h1>
          <div className="top-actions">
            {actions}
            <div className="theme" role="group" aria-label="Colour theme">
              <button aria-pressed={theme === 'light'} onClick={() => setTheme('light')}>Light</button>
              <button aria-pressed={theme === 'dark'} onClick={() => setTheme('dark')}>Dark</button>
            </div>
          </div>
        </header>
        <main className="content">{children}</main>
      </div>
    </div>
  );
}
