import { useEffect, useState } from 'react';

/**
 * Scroll-spy: returns the id of the section the reader is in, or '' above the first one.
 *
 * Sections are looked up by id on every scroll (not held onto), so this keeps working
 * when React re-renders or hot-reloads the page and replaces the section elements.
 */
export default function useActiveSection(ids: string[]) {
  const [active, setActive] = useState('');
  const key = ids.join('|');

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4; // a section is "current" once its top passes 40% down the screen
      let current = '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= line) current = id;
      }
      // scrolled to the very bottom: the last section wins even if it is short
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) {
        const last = [...ids].reverse().find((id) => document.getElementById(id));
        if (last) current = last;
      }
      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return active;
}
