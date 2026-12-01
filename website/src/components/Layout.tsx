import type { ReactNode } from 'react';
import { Link } from '../router';
import { COMPANY, SERVICES } from '../content';
import ThemeSwitch from './ThemeSwitch';

export function Logo() {
  return (
    <>
      vivanet<span>.</span>
    </>
  );
}

function Header() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Link className="logo" to="/" aria-label="Vivanet Solutions home">
          <Logo />
        </Link>
        <nav className="nav" aria-label="Main">
          {SERVICES.map((s) => (
            <Link key={s.slug} to={`/${s.slug}`}>
              {s.nav}
            </Link>
          ))}
        </nav>
        <div className="actions">
          <ThemeSwitch />
          <Link className="btn btn-primary btn-sm" to="/contact">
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
            <span className="logo">
              <Logo />
            </span>
            <p style={{ marginTop: 8 }}>Audiovisual supply, installation and integration in Nairobi since {COMPANY.since}.</p>
          </div>
          <div>
            <strong>Services</strong>
            {SERVICES.map((s) => (
              <Link key={s.slug} to={`/${s.slug}`}>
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
            <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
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
