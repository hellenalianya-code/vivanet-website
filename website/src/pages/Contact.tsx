import { useState, type FormEvent } from 'react';
import { COMPANY, SERVICES } from '../content';
import { MapFrame } from '../components/FindUs';

/**
 * Site-survey request form. With no backend yet, sending opens the visitor's email app
 * with the details filled in. To receive submissions directly, point the form at a form
 * service (e.g. Formspree or Netlify Forms) in `send`.
 */
export default function Contact() {
  const [sent, setSent] = useState(false);

  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const v = (k: string) => String(d.get(k) ?? '');
    const body = `Name: ${v('name')}\nOrganisation: ${v('org')}\nEmail: ${v('email')}\nPhone: ${v('phone')}\nService: ${v('service')}\n\n${v('message')}`;
    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(`Site survey request: ${v('service')}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <div className="wrap contact">
      <div className="info">
        <h1 style={{ fontSize: 'clamp(2.2rem,4.4vw,3.75rem)' }}>Book a free site survey.</h1>
        <p className="lede" style={{ marginTop: 20 }}>
          Tell us about your rooms, site or event. An engineer will get back to you, {COMPANY.hours}.
        </p>
        <div className="item">
          <strong>Visit</strong>
          <div className="muted">{COMPANY.address.join(', ')}</div>
        </div>
        <div className="item">
          <strong>Call or WhatsApp</strong>
          <div>
            <a className="muted" href={COMPANY.phoneHref} style={{ textDecoration: 'none' }}>
              {COMPANY.phone}
            </a>
          </div>
        </div>
        <div className="item">
          <strong>Email</strong>
          <div>
            <a className="muted" href={`mailto:${COMPANY.email}`} style={{ textDecoration: 'none' }}>
              {COMPANY.email}
            </a>
          </div>
        </div>
        <div style={{ marginTop: 14 }}>
          <MapFrame height={260} />
          <a className="map-dir" href={COMPANY.map.directions} target="_blank" rel="noopener noreferrer">
            Get directions →
          </a>
        </div>
      </div>

      <form className="form" aria-label="Site survey request" onSubmit={send}>
        <label>
          Your name
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          Organisation
          <input name="org" autoComplete="organization" />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          Phone
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
        <label className="full">
          What do you need?
          <select name="service">
            {SERVICES.map((s) => (
              <option key={s.slug}>{s.name}</option>
            ))}
          </select>
        </label>
        <label className="full">
          Tell us about the project
          <textarea name="message" rows={5} />
        </label>
        <button className="btn btn-primary full" type="submit">
          Send request
        </button>
        <p className="note full">Sending opens your email app with the details filled in.</p>
        {sent && (
          <p className="full" role="status" style={{ color: 'var(--accent)', fontWeight: 600 }}>
            Thanks. Your email app should now be open with your request.
          </p>
        )}
      </form>
    </div>
  );
}
