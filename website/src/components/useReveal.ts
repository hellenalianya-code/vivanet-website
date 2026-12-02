import { useEffect, useRef } from 'react';

/**
 * Slide-in on scroll: each child of the returned ref's element slides in when it scrolls into view,
 * odd ones from the left, even ones from the right. Content stays visible without JavaScript
 * (the hidden starting state only applies once this runs), and nothing moves for people who
 * prefer reduced motion.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = Array.from(el.children) as HTMLElement[];
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return;
    el.classList.add('reveal-ready');
    items.forEach((it, i) => (it.style.transitionDelay = `${(i % 3) * 110}ms`));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).classList.add('in');
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px -8% 0px' },
    );
    items.forEach((it) => io.observe(it));
    return () => io.disconnect();
  }, []);
  return ref;
}
