import { useState } from 'react';
import { Link } from '../router';
import { SOFTWARE, type SoftwareProduct } from '../content';
import { Check } from './Blocks';

/** Software we have built: one showcase per product (laptop screens with tabs, phone view, features, demo links). */
export default function SoftwareShowcase() {
  return (
    <section className="wrap sw" id="our-software">
      <p className="eyebrow">OUR SOFTWARE</p>
      <h2 style={{ marginTop: 10 }}>Platforms we have built</h2>
      {SOFTWARE.map((p) => (
        <Product key={p.name} p={p} />
      ))}
    </section>
  );
}

function Product({ p }: { p: SoftwareProduct }) {
  const [i, setI] = useState(0);
  return (
    <article className="sw-product">
      <div className="sw-top">
        <div className="sw-text">
          <h3 className="sw-name">{p.name}</h3>
          <p className="sw-tag">{p.tagline}</p>
          <p className="muted" style={{ marginTop: 14 }}>{p.intro}</p>
          <ul className="sw-chips">
            {p.chips.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <div className="btns" style={{ marginTop: 22 }}>
            {p.demo && (
              <a className="btn btn-primary" href={p.demo} target="_blank" rel="noopener">
                Try the live demo ↗
              </a>
            )}
            <Link className={p.demo ? 'btn btn-soft' : 'btn btn-primary'} to="/contact/">
              {p.demo ? 'Request a walkthrough' : 'Request a demo'}
            </Link>
          </div>
          {p.note && <p className="sw-note">{p.note}</p>}
        </div>

        <div className="sw-devices">
          <div className="sw-laptop">
            <div className="sw-screen">
              {p.screens.map((s, n) => (
                <img key={s.src} src={s.src} alt={`${p.name}: ${s.label}`} width={1280} height={800} loading={n === 0 ? 'eager' : 'lazy'} className={n === i ? 'on' : ''} />
              ))}
            </div>
            <div className="sw-base" />
          </div>
          {p.phone && (
            <div className="sw-phone">
              <img src={p.phone} alt={`${p.name} on a phone`} width={390} height={844} loading="lazy" />
            </div>
          )}
        </div>
      </div>

      <div className="sw-tabs" role="tablist" aria-label={`${p.name} screens`}>
        {p.screens.map((s, n) => (
          <button key={s.src} role="tab" aria-selected={n === i} className={n === i ? 'on' : ''} onClick={() => setI(n)}>
            {s.label}
          </button>
        ))}
      </div>

      <div className="cards sw-features">
        {p.features.map((f) => (
          <div className="feature" key={f.title}>
            <div className="ic">
              <Check />
            </div>
            <h3>{f.title}</h3>
            <p>{f.body}</p>
          </div>
        ))}
      </div>
    </article>
  );
}
