import { useCallback, useEffect, useMemo, useRef, useState, type TouchEvent } from 'react';
import { WORK, WORK_GROUPS } from '../content';

const STEP = 5000;

/** Our work: one featured photo at a time, filters by room type, thumbnails, auto-advance, swipe, full-screen view. */
export default function WorkGallery() {
  const [group, setGroup] = useState<string>('All');
  const list = useMemo(() => (group === 'All' ? WORK : WORK.filter((w) => w.group === group)), [group]);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [full, setFull] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const thumbs = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const item = list[Math.min(i, list.length - 1)];

  const go = useCallback((d: number) => setI((n) => (n + d + list.length) % list.length), [list.length]);
  const pick = (n: number) => { setI(n); setPaused(true); };

  // only auto-advance while the section is on screen
  useEffect(() => {
    const el = root.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = inView && !paused && !full && !reduce && list.length > 1;
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => go(1), STEP);
    return () => clearTimeout(t);
  }, [running, i, go]);

  // keep the active thumbnail in view (scroll the strip only, never the page)
  useEffect(() => {
    const strip = thumbs.current;
    const t = strip?.children[i] as HTMLElement | undefined;
    if (strip && t) strip.scrollTo({ left: t.offsetLeft - strip.clientWidth / 2 + t.clientWidth / 2, behavior: 'smooth' });
  }, [i, group]);

  // preload the next photo
  useEffect(() => {
    const next = list[(i + 1) % list.length];
    if (next) new Image().src = next.src;
  }, [i, list]);

  useEffect(() => {
    if (!full) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFull(false);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [full, go]);

  const swipe = {
    onTouchStart: (e: TouchEvent) => (touchX.current = e.touches[0].clientX),
    onTouchEnd: (e: TouchEvent) => {
      if (touchX.current === null) return;
      const dx = e.changedTouches[0].clientX - touchX.current;
      if (Math.abs(dx) > 45) { go(dx < 0 ? 1 : -1); setPaused(true); }
      touchX.current = null;
    },
  };

  return (
    <div className="ws" ref={root} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="ws-filters" role="tablist" aria-label="Filter by room type">
        {['All', ...WORK_GROUPS].map((g) => {
          const n = g === 'All' ? WORK.length : WORK.filter((w) => w.group === g).length;
          return (
            <button key={g} role="tab" aria-selected={group === g} className={group === g ? 'on' : ''} onClick={() => { setGroup(g); setI(0); }}>
              {g} <span>{n}</span>
            </button>
          );
        })}
      </div>

      <div className="ws-main">
        <div className="ws-stage" {...swipe}>
          {list.map((w, n) => (
            <div key={w.src} className={'ws-slide' + (n === i ? ' on' : '')} aria-hidden={n !== i}>
              <img className="ws-bg" src={w.src} alt="" aria-hidden="true" loading={n === 0 ? 'eager' : 'lazy'} />
              <img className="ws-photo" src={w.src} width={w.w} height={w.h} alt={`${w.title}: ${w.line}`} loading={n === 0 ? 'eager' : 'lazy'} decoding="async" />
            </div>
          ))}
          <button className="ws-expand" onClick={() => setFull(true)} aria-label="View full size">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></svg>
          </button>
          <button className="ws-arrow ws-l" onClick={() => { go(-1); setPaused(true); }} aria-label="Previous photo">‹</button>
          <button className="ws-arrow ws-r" onClick={() => { go(1); setPaused(true); }} aria-label="Next photo">›</button>
        </div>

        <div className="ws-info" aria-live="polite">
          <span className="ws-count">{String(i + 1).padStart(2, '0')}<em> / {String(list.length).padStart(2, '0')}</em></span>
          <span className="wk-tag">{item.tag}</span>
          <h3 key={item.src}>{item.title}</h3>
          <p className="muted">{item.line}</p>
          <div className="ws-progress" aria-hidden="true">
            <i key={`${item.src}-${running}`} className={running ? 'run' : ''} style={{ animationDuration: `${STEP}ms` }} />
          </div>
          <div className="ws-ctrl">
            <button onClick={() => { go(-1); setPaused(true); }} aria-label="Previous photo">‹</button>
            <button onClick={() => { go(1); setPaused(true); }} aria-label="Next photo">›</button>
            <button className="ws-view" onClick={() => setFull(true)}>View full size</button>
          </div>
        </div>
      </div>

      <div className="ws-thumbs" ref={thumbs}>
        {list.map((w, n) => (
          <button key={w.src} className={n === i ? 'on' : ''} onClick={() => pick(n)} aria-label={`Show ${w.title}`} aria-current={n === i}>
            <img src={w.src} alt="" loading="lazy" />
          </button>
        ))}
      </div>

      {full && (
        <div className="wk-box" role="dialog" aria-modal="true" aria-label={item.title} onClick={(e) => e.target === e.currentTarget && setFull(false)} {...swipe}>
          <button className="wk-close" onClick={() => setFull(false)} aria-label="Close" autoFocus>✕</button>
          <button className="wk-nav wk-prev" onClick={() => go(-1)} aria-label="Previous photo">‹</button>
          <figure className="wk-full">
            <img src={item.src} width={item.w} height={item.h} alt={`${item.title}: ${item.line}`} />
            <figcaption>
              <span className="wk-tag">{item.tag}</span> <strong>{item.title}</strong> · {item.line}
              <span className="wk-count">{i + 1} / {list.length}</span>
            </figcaption>
          </figure>
          <button className="wk-nav wk-next" onClick={() => go(1)} aria-label="Next photo">›</button>
        </div>
      )}
    </div>
  );
}
