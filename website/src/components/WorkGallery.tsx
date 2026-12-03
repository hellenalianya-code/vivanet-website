import { useCallback, useEffect, useRef, useState } from 'react';
import { WORK } from '../content';

/** Installation photos in a masonry grid; tap one to see it full-screen (arrows, Esc, swipe). */
export default function WorkGallery() {
  const [open, setOpen] = useState<number | null>(null);
  const grid = useRef<HTMLDivElement>(null);

  // fade the photos up as they scroll into view (content stays visible without JavaScript)
  useEffect(() => {
    const el = grid.current;
    if (!el || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    el.classList.add('wk-ready');
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
      { threshold: 0.15 },
    );
    Array.from(el.children).forEach((c, i) => {
      (c as HTMLElement).style.transitionDelay = `${(i % 3) * 90}ms`;
      io.observe(c);
    });
    return () => io.disconnect();
  }, []);

  const go = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + WORK.length) % WORK.length)), []);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, go]);

  const touchX = useRef<number | null>(null);
  const item = open === null ? null : WORK[open];

  return (
    <>
      <div className="wk-grid" ref={grid}>
        {WORK.map((w, i) => (
          <figure className="wk-card" key={w.src}>
            <button className="wk-img" onClick={() => setOpen(i)} aria-label={`View photo: ${w.title}`}>
              <img src={w.src} width={w.w} height={w.h} alt={`${w.title}: ${w.line}`} loading="lazy" decoding="async" />
              <span className="wk-zoom" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></svg>
              </span>
            </button>
            <figcaption>
              <span className="wk-tag">{w.tag}</span>
              <strong>{w.title}</strong>
              <span>{w.line}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      {item && (
        <div
          className="wk-box"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          onClick={(e) => e.target === e.currentTarget && setOpen(null)}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <button className="wk-close" onClick={() => setOpen(null)} aria-label="Close" autoFocus>
            ✕
          </button>
          <button className="wk-nav wk-prev" onClick={() => go(-1)} aria-label="Previous photo">
            ‹
          </button>
          <figure className="wk-full">
            <img src={item.src} width={item.w} height={item.h} alt={`${item.title}: ${item.line}`} />
            <figcaption>
              <span className="wk-tag">{item.tag}</span> <strong>{item.title}</strong> · {item.line}
              <span className="wk-count">
                {open! + 1} / {WORK.length}
              </span>
            </figcaption>
          </figure>
          <button className="wk-nav wk-next" onClick={() => go(1)} aria-label="Next photo">
            ›
          </button>
        </div>
      )}
    </>
  );
}
