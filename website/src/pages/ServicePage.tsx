import { Link } from '../router';
import { COMPANY, SERVICE_PHOTOS, type Service } from '../content';
import { Check, CtaBand, Photo, ShowPhoto, Steps } from '../components/Blocks';
import ServiceSwitcher, { ServicePager } from '../components/ServiceSwitcher';
import SoftwareShowcase from '../components/SoftwareShowcase';

export default function ServicePage({ service: s }: { service: Service }) {
  const ph = SERVICE_PHOTOS[s.slug];
  return (
    <>
      <ServiceSwitcher current={s} />
      <div className="svc-page">
      <section className="wrap svc-hero">
        <div>
          <p className="crumb">
            <Link to="/">Home</Link> / <Link to="/#services">Services</Link> / {s.name}
          </p>
          <p className="chip" style={{ marginTop: 18 }}>
            {s.name}
          </p>
          <h1 style={{ marginTop: 18, fontSize: 'clamp(2.2rem,4.4vw,3.75rem)' }}>{s.headline}</h1>
          <p className="lede" style={{ marginTop: 22 }}>
            {s.intro}
          </p>
          <div className="btns" style={{ marginTop: 32 }}>
            <Link className="btn btn-primary" to="/contact/">
              {s.cta.button}
            </Link>
            <a className="btn btn-soft" href={COMPANY.phoneHref}>
              Call {COMPANY.phone}
            </a>
          </div>
        </div>
        {ph ? <ShowPhoto {...ph.hero} eager style={{ minHeight: 440 }} /> : <Photo label={s.photo} style={{ minHeight: 440 }} />}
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

      {s.slug === 'software-digital' && <SoftwareShowcase />}

      <section className="band">
        <div className="wrap" style={{ paddingTop: 88, paddingBottom: 88 }}>
          <h2>How a project runs</h2>
          <Steps />
          {!(ph?.projects && ph.projects.length === 0) && (
          <div className="two">
            {(ph?.projects ?? []).slice(0, 2).map((p) => (
              <ShowPhoto key={p.src} {...p} />
            ))}
            {(ph?.projects?.length ?? 0) < 1 && <Photo label={`recent ${s.name.toLowerCase()} project`} />}
            {(ph?.projects?.length ?? 0) < 2 && <Photo label="second project" />}
          </div>
          )}
        </div>
      </section>

      <ServicePager current={s} />

      <CtaBand title={s.cta.title} body={s.cta.body} button={s.cta.button} />
      </div>
    </>
  );
}
