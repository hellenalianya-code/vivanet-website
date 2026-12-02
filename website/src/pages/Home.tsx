import { Link } from '../router';
import { SERVICES } from '../content';
import Showcase from '../components/Showcase';
import { CtaBand, Photo } from '../components/Blocks';
import FindUs from '../components/FindUs';
import { useReveal } from '../components/useReveal';

const PROJECT_TAGS = ['AV & video conferencing', 'CCTV & surveillance', 'Event AV'];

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
            <Link className="btn btn-primary" to="/contact">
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
            <Link key={s.slug} to={`/${s.slug}`}>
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
          <h2>Recent installations</h2>
          <div className="cards">
            {PROJECT_TAGS.map((tag) => (
              <div className="card" key={tag}>
                <Photo label="project photo" />
                <div className="body">
                  <div className="tag">{tag}</div>
                  <h3 style={{ marginTop: 8 }}>[Client name]</h3>
                  <p className="muted" style={{ fontSize: 15, marginTop: 6 }}>
                    [What we installed, in one line]
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap block" id="care">
        <div className="care">
          <div>
            <p className="eyebrow">VIVANET CARE</p>
            <h2 style={{ marginTop: 10 }}>Your AV department, without hiring one.</h2>
            <p className="muted" style={{ marginTop: 16 }}>
              After installation, our engineers keep your rooms, cameras and systems working.
            </p>
            <p style={{ marginTop: 24 }}>
              <Link to="/vivanet-care" style={{ color: 'var(--accent)', fontWeight: 600, textDecoration: 'none' }}>
                How Vivanet Care works →
              </Link>
            </p>
          </div>
          <Photo label="a Vivanet engineer at work" style={{ minHeight: 340 }} />
        </div>
      </section>

      <CtaBand id="get-in-touch" title="Planning a room, a system or an event?" body="Book a free site survey or call us. We reply Mon–Fri, 8am–5pm." />
      <FindUs />
    </>
  );
}
