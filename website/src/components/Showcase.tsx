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
    // Video scenes (AV meeting, UC laptop): people take turns to speak. Real <video> elements sit on
    // their own layer BEHIND the drawing and show through cut-out windows (marked by .av-vslot), so
    // every browser (incl. iPhone Safari) places them exactly. Only the speaker's video plays; the
    // others keep a still of themselves with the mouth closed (the drawing's poster image).
    const host = stage.current;
    if (!host) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let layer: HTMLDivElement | null = null;
    const vids = new Map<Element, HTMLVideoElement>();
    const tilesNow = () => {
      const svg = host.querySelector('svg');
      const t = svg ? (Array.from(svg.querySelectorAll('[data-turn]')) as SVGGElement[]) : [];
      return t.sort((x, y) => Number(x.dataset.turn) - Number(y.dataset.turn));
    };
    const build = () => {
      const tiles = tilesNow();
      if (!tiles.length) return false;
      layer?.remove();
      vids.clear();
      layer = document.createElement('div');
      layer.className = 'sc-vlayer';
      layer.setAttribute('aria-hidden', 'true');
      host.prepend(layer);
      tiles.forEach((t) => {
        const slot = t.querySelector('.av-vslot') as SVGRectElement | null;
        if (!slot?.dataset.src) return;
        const v = document.createElement('video');
        v.src = `${slot.dataset.src}.mp4`;
        v.poster = `${slot.dataset.src}.jpg`;
        v.muted = true;
        v.loop = true;
        v.playsInline = true;
        v.preload = 'auto';
        v.setAttribute('muted', '');
        v.setAttribute('playsinline', '');
        layer!.appendChild(v);
        vids.set(t, v);
      });
      place();
      return true;
    };
    const place = () => {
      if (!layer) return;
      const base = host.getBoundingClientRect();
      vids.forEach((v, t) => {
        const slot = t.querySelector('.av-vslot') as SVGRectElement | null;
        if (!slot) return;
        const r = slot.getBoundingClientRect();
        const svg = slot.ownerSVGElement;
        const k = svg ? svg.getBoundingClientRect().width / (svg.viewBox.baseVal.width || 560) : 1;
        Object.assign(v.style, {
          left: `${r.left - base.left}px`,
          top: `${r.top - base.top}px`,
          width: `${r.width}px`,
          height: `${r.height}px`,
          borderRadius: `${Number(slot.dataset.r || 0) * k}px`,
        });
      });
    };
    let turn = 0;
    const speak = (i: number) =>
      tilesNow().forEach((t, j) => {
        t.classList.toggle('is-spk', j === i);
        const v = vids.get(t);
        if (!v) return;
        if (j === i && !reduce) void v.play().catch(() => undefined);
        else v.pause();
      });
    if (!build()) return;
    host.classList.remove('sc-vready');
    speak(0);
    // tiles pop in with a short scale animation: measure again once it has settled, then reveal
    const settle = window.setTimeout(() => {
      place();
      host.classList.add('sc-vready');
    }, 750);
    const settle2 = window.setTimeout(place, 1400);
    const onAnimEnd = () => place();
    host.addEventListener('animationend', onAnimEnd);
    const id = reduce
      ? 0
      : window.setInterval(() => {
          turn = (turn + 1) % Math.max(1, tilesNow().length);
          speak(turn);
        }, 2700);
    const ro = new ResizeObserver(() => place());
    ro.observe(host);
    // React may redraw the scene markup (e.g. after Pause): rebuild the layer for the new tiles
    const mo = new MutationObserver(() => {
      if (tilesNow().some((t) => !vids.has(t))) {
        build();
        speak(turn);
      }
    });
    mo.observe(host, { childList: true, subtree: true });
    return () => {
      window.clearTimeout(settle);
      window.clearTimeout(settle2);
      host.removeEventListener('animationend', onAnimEnd);
      if (id) window.clearInterval(id);
      ro.disconnect();
      mo.disconnect();
      vids.forEach((v) => v.pause());
      layer?.remove();
      host.classList.remove('sc-vready');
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
          <Link to={`/${scene.slug}/`}>Explore {scene.title} →</Link>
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
