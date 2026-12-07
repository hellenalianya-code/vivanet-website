import { useEffect, useRef } from 'react';
import { Link, useNavigate } from '../router';
import { SERVICES, type Service } from '../content';

/**
 * Sticky bar on every service page: "All services" plus the six services, current one highlighted.
 * The highlight carries a view-transition-name, so it glides to the next tab when the page changes.
 * Left/right arrow keys step to the previous/next service.
 */
export default function ServiceSwitcher({ current }: { current: Service }) {
  const row = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const i = SERVICES.findIndex((s) => s.slug === current.slug);

  // keep the current tab in view when the row scrolls sideways (phones)
  useEffect(() => {
    const r = row.current;
    const el = r?.querySelector<HTMLElement>('a.on');
    if (r && el && r.scrollWidth > r.clientWidth) r.scrollTo({ left: el.offsetLeft - r.offsetLeft - r.clientWidth / 2 + el.offsetWidth / 2 });
  }, [current.slug]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      const t = e.target as HTMLElement;
      if (t.closest('input, textarea, select, [contenteditable], [role=tablist]')) return;
      const next = SERVICES[(i + (e.key === 'ArrowRight' ? 1 : -1) + SERVICES.length) % SERVICES.length];
      navigate(`/${next.slug}`);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [i, navigate]);

  return (
    <nav className="svc-switch" aria-label="Services">
      <div className="wrap svc-switch-in">
        <Link className="back" to="/#services">
          <span aria-hidden="true">←</span> All services
        </Link>
        <div className="row" ref={row}>
          {SERVICES.map((s, n) => (
            <Link key={s.slug} to={`/${s.slug}/`} className={s.slug === current.slug ? 'on' : undefined}>
              {s.slug === current.slug && <span className="ind" aria-hidden="true" />}
              <span className="n">0{n + 1}</span>
              {s.nav}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

/** Previous / next service cards at the bottom of a service page. */
export function ServicePager({ current }: { current: Service }) {
  const i = SERVICES.findIndex((s) => s.slug === current.slug);
  const prev = SERVICES[(i - 1 + SERVICES.length) % SERVICES.length];
  const next = SERVICES[(i + 1) % SERVICES.length];
  return (
    <nav className="wrap svc-pager" aria-label="More services">
      <Link className="prev" to={`/${prev.slug}/`}>
        <small>← Previous service</small>
        <strong>{prev.name}</strong>
      </Link>
      <Link className="next" to={`/${next.slug}/`}>
        <small>Next service →</small>
        <strong>{next.name}</strong>
      </Link>
    </nav>
  );
}
