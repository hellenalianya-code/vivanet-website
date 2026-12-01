import { Link } from '../router';
import { COMPANY, serviceBySlug, type Service } from '../content';
import { Check, CtaBand, Photo, Steps } from '../components/Blocks';

export default function ServicePage({ service: s }: { service: Service }) {
  return (
    <>
      <section className="wrap svc-hero">
        <div>
          <p className="crumb">
            <Link to="/">Home</Link> / Services
          </p>
          <p className="chip" style={{ marginTop: 18 }}>
            {s.name}
          </p>
          <h1 style={{ marginTop: 18, fontSize: 'clamp(2.2rem,4.4vw,3.75rem)' }}>{s.headline}</h1>
          <p className="lede" style={{ marginTop: 22 }}>
            {s.intro}
          </p>
          <div className="btns" style={{ marginTop: 32 }}>
            <Link className="btn btn-primary" to="/contact">
              {s.cta.button}
            </Link>
            <a className="btn btn-soft" href={COMPANY.phoneHref}>
              Call {COMPANY.phone}
            </a>
          </div>
        </div>
        <Photo label={s.photo} style={{ minHeight: 440 }} />
      </section>

      <section className="wrap" style={{ paddingTop: 56, paddingBottom: 96 }}>
        <h2>What we install and support</h2>
        <p className="muted" style={{ marginTop: 12 }}>
          {s.note}
        </p>
        <div className="cards">
          {s.items.map((it) => (
            <div className="feature" key={it.title}>
              <div className="ic">
                <Check />
              </div>
              <h3>{it.title}</h3>
              <p>{it.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="wrap" style={{ paddingTop: 88, paddingBottom: 88 }}>
          <h2>How a project runs</h2>
          <Steps />
          <div className="two">
            <Photo label={`recent ${s.name.toLowerCase()} project`} />
            <Photo label="second project" />
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 88, paddingBottom: 64 }}>
        <h2 style={{ fontSize: '1.75rem' }}>Related services</h2>
        <div className="related">
          {s.related.map((slug) => {
            const r = serviceBySlug(slug)!;
            return (
              <Link key={slug} to={`/${slug}`}>
                {r.name}
                <span aria-hidden="true">→</span>
              </Link>
            );
          })}
        </div>
      </section>

      <CtaBand title={s.cta.title} body={s.cta.body} button={s.cta.button} />
    </>
  );
}
