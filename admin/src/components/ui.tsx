import { useEffect, useRef, type ReactNode } from 'react';

export function Badge({ tone = 'neutral', children }: { tone?: string; children: ReactNode }) {
  return <span className={`badge b-${tone}`}>{children}</span>;
}

/** Status pill with a tone per status (text always present; colour is a second cue). */
const TONE: Record<string, string> = {
  new: 'blue', contacted: 'violet', site_visit: 'amber', quoted: 'teal', won: 'green', lost: 'grey',
  reviewing: 'violet', applying: 'amber', submitted: 'teal', skipped: 'grey',
};
export function StatusPill({ status, label }: { status: string; label: string }) {
  return (
    <span className={`badge b-${TONE[status] ?? 'neutral'}`}>
      <i className="dot" aria-hidden="true" />
      {label}
    </span>
  );
}

export function Stat({ label, value, sub, tone, onClick }: { label: string; value: ReactNode; sub?: ReactNode; tone?: 'alert' | 'good'; onClick?: () => void }) {
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag className={`stat${tone ? ` s-${tone}` : ''}${onClick ? ' clickable' : ''}`} onClick={onClick}>
      <span className="stat-label">{label}</span>
      <strong className="stat-value">{value}</strong>
      {sub && <span className="stat-sub">{sub}</span>}
    </Tag>
  );
}

export function Empty({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="empty">
      <strong>{title}</strong>
      {children && <p>{children}</p>}
    </div>
  );
}

export function Loading() {
  return <div className="loading" role="status">Loading…</div>;
}

export function ErrorNote({ error, onRetry }: { error: string | null; onRetry?: () => void }) {
  if (!error) return null;
  return (
    <div className="error-note" role="alert">
      {error}
      {onRetry && (
        <button className="link" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}

/** Slide-in panel from the right (full screen on phones). Esc or the backdrop closes it. */
export function Drawer({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      prev?.focus();
    };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="drawer-wrap">
      <div className="backdrop" onClick={onClose} />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} ref={ref}>
        <header className="drawer-head">
          <h2>{title}</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </header>
        <div className="drawer-body">{children}</div>
      </aside>
    </div>
  );
}

export function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
      {hint && <small>{hint}</small>}
    </label>
  );
}

/** KES 3.44M / KES 680K / KES 9,500 for tiles. */
export const kesShort = (n: number) =>
  n >= 1e6 ? `KES ${(n / 1e6).toFixed(n >= 1e7 ? 1 : 2).replace(/\.?0+$/, '')}M` : n >= 1e4 ? `KES ${Math.round(n / 1e3)}K` : `KES ${n.toLocaleString('en-KE')}`;
export const kes = (n: number | null | undefined) => (n == null ? '—' : `KES ${Math.round(n).toLocaleString('en-KE')}`);

/** International number for wa.me / tel: links (Kenyan 07xx / 01xx → 2547xx / 2541xx). */
export function intlPhone(p: string | null) {
  if (!p) return null;
  const d = p.replace(/\D/g, '');
  if (d.startsWith('254')) return d;
  if (d.startsWith('0') && d.length === 10) return `254${d.slice(1)}`;
  return d.length >= 9 ? d : null;
}
