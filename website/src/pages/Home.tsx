import { Link } from '../router';
import { SERVICES, PARTNERS } from '../content';
import Showcase from '../components/Showcase';
import { CtaBand } from '../components/Blocks';
import FindUs from '../components/FindUs';
import WorkGallery from '../components/WorkGallery';
import { useReveal } from '../components/useReveal';


export default function Home() {
  const svcRef = useReveal<HTMLDivElement>();
  return (
    <>
      <section className="wrap hero">
        <p className="chip">Audiovisual integrators in Nairobi since 2013</p>
        <h1 style={{ marginTop: 24, maxWidth: 980 }}>Meetings that just work. Premises that stay safe.</h1>
        <div className="row">
          <p className="lede" style={{ flex: '1 1 480px' }}>
            Video conferencing, unified communications, CCTV and event AV, designed, installed and supported by one Kenyan team.
          </p>
          <div className="btns">
            <Link className="btn btn-primary" to="/contact/">
              Book a free site survey
            </Link>
            <Link className="btn btn-soft" to="#work">
              See our work
            </Link>
          </div>
        </div>
      </section>

      <Showcase />

      <section className="wrap block" id="services">
        <div className="split-head">
          <h2 style={{ maxWidth: 640 }}>Everything your rooms and premises need.</h2>
          <p className="muted" style={{ maxWidth: 400 }}>
            Six services, one accountable partner, from the first survey to years of support.
          </p>
        </div>
        <div className="svc-list" ref={svcRef}>
          {SERVICES.map((s, i) => (
            <Link key={s.slug} to={`/${s.slug}/`}>
              <span className="n">0{i + 1}</span>
              <span className="t">{s.name}</span>
              <span className="d">{s.headline}</span>
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="band" id="work">
        <div className="wrap block">
          <div className="wk-head">
            <div>
              <p className="eyebrow">OUR WORK</p>
              <h2 style={{ marginTop: 10 }}>Recent installations</h2>
            </div>
            <p className="muted">Boardrooms, Teams Rooms, training rooms and video walls we have installed. Filter by room type, or swipe through them.</p>
          </div>
          <WorkGallery />
        </div>
      </section>

      <section className="wrap block" id="partners">
        <div className="pt-head">
          <p className="eyebrow">OUR PARTNERS</p>
          <h2 style={{ marginTop: 10 }}>Brands we supply, install and support</h2>
          <p className="muted">We work with leading manufacturers, so you get genuine equipment, proper warranties and support after installation.</p>
        </div>
        <ul className="pt-grid">
          {PARTNERS.map((p) => (
            <li key={p.name} className="pt-card">
              <span className="pt-logo">
                {p.logo ? <img src={p.logo} alt={`${p.name} logo`} width={p.w} height={p.h} style={{ width: p.w, maxWidth: "100%", height: "auto" }} loading="lazy" /> : <span className="pt-name">{p.name}</span>}
              </span>
              {p.logo && <span className="pt-label">{p.name}</span>}
            </li>
          ))}
        </ul>
      </section>

      <section className="care-hero" id="care">
        <div className="care-hero-img" style={{ backgroundImage: 'url(/care-engineer.webp)' }} role="img" aria-label="A Vivanet engineer checking a room's systems on a monitoring screen" />
        <div className="wrap care-hero-body">
          <div className="care-hero-text">
            <p className="eyebrow">VIVANET CARE</p>
            <h2 style={{ marginTop: 10 }}>Your AV department, without hiring one.</h2>
            <p className="muted" style={{ marginTop: 16 }}>
              After installation, our engineers keep your rooms, cameras and systems working.
            </p>
            <p style={{ marginTop: 24 }}>
              <Link to="/vivanet-care/" style={{ color: 'var(--accent)', fontWeight: 600, textDecoration: 'none' }}>
                How Vivanet Care works →
              </Link>
            </p>
          </div>
        </div>
      </section>

      <CtaBand id="get-in-touch" title="Planning a room, a system or an event?" body="Book a free site survey or call us. We reply Mon–Fri, 8am–5pm." />
      <FindUs />
    </>
  );
}
