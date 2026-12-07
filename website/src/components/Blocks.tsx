import type { CSSProperties } from 'react';
import { Link } from '../router';
import { COMPANY, STEPS } from '../content';

/** Grey box standing in for a real photo until Vivanet's own pictures are added. */
export function Photo({ label, className = 'photo', style }: { label: string; className?: string; style?: CSSProperties }) {
  return (
    <div className={className} role="img" aria-label={`Photo placeholder: ${label}`} style={style}>
      [Photo: {label}]
    </div>
  );
}

/** A real photo shown whole (never cropped) on a soft blurred copy of itself, with a caption chip. */
export function ShowPhoto({ src, w, h, caption, eager = false, style }: { src: string; w: number; h: number; caption: string; eager?: boolean; style?: CSSProperties }) {
  return (
    <figure className="sp" style={style}>
      <img className="sp-bg" src={src} alt="" aria-hidden="true" loading={eager ? 'eager' : 'lazy'} />
      <img className="sp-img" src={src} width={w} height={h} alt={caption} loading={eager ? 'eager' : 'lazy'} decoding="async" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function CtaBand({ title, body, button = 'Book a free site survey', id }: { title: string; body: string; button?: string; id?: string }) {
  return (
    <section className="wrap" id={id} style={{ paddingBottom: 96 }}>
      <div className="cta">
        <div style={{ flex: '1 1 460px' }}>
          <h2>{title}</h2>
          <p>{body}</p>
        </div>
        <div className="btns">
          <Link className="btn btn-primary" to="/contact/">
            {button}
          </Link>
          <a className="btn btn-panel" href={COMPANY.phoneHref}>
            Call {COMPANY.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

export function Steps() {
  return (
    <ol className="steps">
      {STEPS.map((s, i) => (
        <li key={s.title}>
          <div className="k">STEP {i + 1}</div>
          <h3>{s.title}</h3>
          <p>{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function Check() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--accent)' }}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
