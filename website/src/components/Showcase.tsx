import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from '../router';
import { COMPANY, SCENES } from '../content';

const DURATION = 5500; // ms each scene stays on screen

/** Animated "What we do" showcase: six illustrated scenes that cycle with transitions. */
export default function Showcase() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // Respect "reduce motion": start paused.
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) setPaused(true);
  }, []);

  // Advance to the next scene. Re-armed whenever the scene changes or play state changes.
  useEffect(() => {
    if (paused || hover) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % SCENES.length), (SCENES[index].seconds ?? DURATION / 1000) * 1000);
    return () => window.clearTimeout(id);
  }, [index, paused, hover]);

  const go = (i: number) => setIndex((i + SCENES.length) % SCENES.length);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = (i + (e.key === 'ArrowRight' ? 1 : -1) + SCENES.length) % SCENES.length;
    go(next);
    tabs.current[next]?.focus();
  };

  // Video-meeting scene: people take turns to speak. Only the speaker's video plays; everyone else
  // holds a frame with their mouth closed, as listeners do in a real call.
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Look the tiles up fresh each turn: React may redraw the scene's markup (e.g. after Pause).
    const tilesNow = () => {
      const svg = stage.current?.querySelector('svg');
      const t = svg ? (Array.from(svg.querySelectorAll('[data-turn]')) as SVGGElement[]) : [];
      return t.sort((a, b) => Number(a.dataset.turn) - Number(b.dataset.turn));
    };
    if (!tilesNow().length) return;
    const speak = (i: number) =>
      tilesNow().forEach((t, j) => {
        t.classList.toggle('is-spk', j === i);
        const v = t.querySelector('video');
        if (!v) return;
        if (j === i) {
          v.muted = true;
          void v.play().catch(() => undefined);
        } else v.pause(); // listeners: a still of them with their mouth closed shows instead (CSS)
      });
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      tilesNow().forEach((t, j) => {
        t.classList.toggle('is-spk', j === 0);
        t.querySelector('video')?.pause();
      });
      return;
    }
    let turn = 0;
    speak(0);
    const id = window.setInterval(() => {
      turn = (turn + 1) % tilesNow().length;
      speak(turn);
    }, 2700);
    // a redraw (e.g. Pause) puts fresh paused videos in place: re-apply the current speaker straight away
    const obs = new MutationObserver(() => speak(turn));
    if (stage.current) obs.observe(stage.current, { childList: true, subtree: false });
    const svgEl = stage.current?.querySelector('svg');
    if (svgEl) obs.observe(svgEl, { childList: true });
    return () => {
      window.clearInterval(id);
      obs.disconnect();
      tilesNow().forEach((t) => t.querySelector('video')?.pause());
    };
  }, [index]);

  const scene = SCENES[index];
  const still = paused || hover;

  return (
    <section
      id="what-we-do"
      className={`wrap showcase${still ? ' sc-paused' : ''}`}
      aria-labelledby="sc-h"
      style={{ ['--sc-dur' as string]: `${(SCENES[index].seconds ?? DURATION / 1000) * 1000}ms` }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <h2 id="sc-h" className="sr-only">
        What Vivanet does
      </h2>
      {/* key={index} remounts the scene so its entrance animation plays on every change */}
      <div className={`sc-box${scene.photo ? ' sc-full' : ''}`} key={index}>
        <div className="sc-copy" aria-live="polite">
          <p className="k">
            0{index + 1} / 0{SCENES.length} · WHAT WE DO
          </p>
          <h2>{scene.title}</h2>
          <p>{scene.line}</p>
          <Link to={`/${scene.slug}`}>Explore {scene.title} →</Link>
        </div>
        {scene.photo ? (
          <div className="sc-photo">
            <img src={scene.photo} alt={scene.label} />
            <span className="sc-beam" aria-hidden="true" />
            <span className="sc-beam b2" aria-hidden="true" />
            <span className="sc-live" aria-hidden="true">
              <i /> LIVE · streaming
            </span>
          </div>
        ) : (
          <div className="sc-stage" ref={stage}>
            <svg viewBox="0 0 560 400" role="img" aria-label={scene.label} dangerouslySetInnerHTML={{ __html: scene.svg }} />
          </div>
        )}
      </div>
      <ul className="sc-tabs" role="tablist" aria-label="Services">
        {SCENES.map((s, i) => (
          <li key={s.slug}>
            <button
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              aria-selected={i === index}
              tabIndex={i === index ? 0 : -1}
              onClick={() => go(i)}
              onKeyDown={(e) => onKey(e, i)}
            >
              <span className="fill" aria-hidden="true" key={i === index ? `on-${index}` : 'off'} />
              {s.title}
            </button>
          </li>
        ))}
      </ul>
      <div className="sc-foot">
        <span>Works with {COMPANY.platforms}</span>
        <button type="button" className="sc-pause" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
          {paused ? 'Play' : 'Pause'}
        </button>
      </div>
    </section>
  );
}
