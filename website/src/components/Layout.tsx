import { useEffect, useRef, type ReactNode } from 'react';
import { Link, usePath } from '../router';
import { COMPANY, SERVICES } from '../content';
import ThemeSwitch from './ThemeSwitch';
import useActiveSection from './useActiveSection';

/** Homepage sections shown in the header; the one on screen is highlighted while scrolling. */
export const HOME_SECTIONS = [
  { id: 'what-we-do', label: 'What we do' },
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Our work' },
  { id: 'care', label: 'Vivanet Care' },
  { id: 'get-in-touch', label: 'Get in touch' },
];

function SectionNav() {
  const active = useActiveSection(HOME_SECTIONS.map((s) => s.id));
  const nav = useRef<HTMLElement>(null);
  // keep the highlighted link visible when the nav scrolls sideways on phones
  useEffect(() => {
    const el = nav.current?.querySelector<HTMLElement>('a.active');
    const n = nav.current;
    if (el && n && n.scrollWidth > n.clientWidth) n.scrollTo({ left: el.offsetLeft - 20, behavior: 'smooth' });
  }, [active]);
  return (
    <nav className="nav" aria-label="On this page" ref={nav}>
      {HOME_SECTIONS.map((s) => (
        <Link key={s.id} to={`#${s.id}`} className={active === s.id ? 'active' : undefined} aria-current={active === s.id ? 'location' : undefined}>
          {s.label}
        </Link>
      ))}
    </nav>
  );
}

/** Vivanet Solutions logo (mark + name; the footer adds the tagline). Light/dark versions of the name swap with the theme. */
export function Logo({ tagline = false }: { tagline?: boolean }) {
  return (
    <span className={'brand' + (tagline ? ' brand-full' : '')}>
      <img className="brand-mark" src="/brand/mark.webp" width={119} height={141} alt="" />
      <span className="brand-words">
        <img className="brand-name on-light" src="/brand/name.webp" width={398} height={38} alt="Vivanet Solutions" />
        <img className="brand-name on-dark" src="/brand/name-dark.webp" width={398} height={38} alt="" aria-hidden="true" />
        {tagline && (
          <>
            <img className="brand-tag on-light" src="/brand/tag.webp" width={269} height={18} alt="Delivering global solutions locally" />
            <img className="brand-tag on-dark" src="/brand/tag-dark.webp" width={269} height={18} alt="" aria-hidden="true" />
          </>
        )}
      </span>
    </span>
  );
}

function Header() {
  const path = usePath();
  const ref = useRef<HTMLElement>(null);
  // publish the header's height so bars below it (the service switcher) can stick right under it
  useEffect(() => {
    const el = ref.current;
    if (!el || !('ResizeObserver' in window)) return;
    const ro = new ResizeObserver(() => document.documentElement.style.setProperty('--hdr', `${el.offsetHeight}px`));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <header className="site-header" ref={ref}>
      <div className="wrap">
        <Link className="logo" to="/" aria-label="Vivanet Solutions home">
          <Logo />
        </Link>
        {path === '/' ? (
          <SectionNav />
        ) : (
          <nav className="nav" aria-label="Main">
            {HOME_SECTIONS.map((s) => (
              <Link key={s.id} to={`/#${s.id}`}>
                {s.label}
              </Link>
            ))}
          </nav>
        )}
        <div className="actions">
          <ThemeSwitch />
          <Link className="btn btn-primary btn-sm" to="/contact/">
            Book a site survey
          </Link>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="grid">
          <div>
            <Logo tagline />
            <p style={{ marginTop: 14 }}>Audiovisual supply, installation and integration in Nairobi since {COMPANY.since}.</p>
          </div>
          <div>
            <strong>Services</strong>
            {SERVICES.map((s) => (
              <Link key={s.slug} to={`/${s.slug}/`}>
                {s.name}
              </Link>
            ))}
          </div>
          <div>
            <strong>Visit</strong>
            {COMPANY.address[0]}
            <br />
            {COMPANY.address[1]}
            <br />
            {COMPANY.hours}
          </div>
          <div>
            <strong>Talk to us</strong>
            <a href={COMPANY.phoneHref}>Call {COMPANY.phone}</a>
            <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp us
            </a>
            <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            <a href={COMPANY.instagram}>Instagram @vivanetsolutions</a>
          </div>
        </div>
        <p className="copy">© {new Date().getFullYear()} {COMPANY.name}</p>
      </div>
    </footer>
  );
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
