import { useEffect, useState } from 'react';

/**
 * Scroll-spy: returns the id of the section currently in the middle band of the screen,
 * or '' when none is (e.g. at the very top, above the first tracked section).
 */
export default function useActiveSection(ids: string[]) {
  const [active, setActive] = useState('');
  const key = ids.join('|');

  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (!els.length || !('IntersectionObserver' in window)) return;
    const visible = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.id, e.isIntersecting));
        // first tracked section (in page order) that crosses the middle band wins
        setActive(ids.find((id) => visible.get(id)) ?? '');
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return active;
}
