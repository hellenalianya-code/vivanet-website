import { useState, type FormEvent } from 'react';
import { COMPANY, SERVICES } from '../content';
import { MapFrame } from '../components/FindUs';
import PhoneActions from '../components/PhoneActions';
import { connected, emailAlert, submitLead } from '../lib/connect';

/**
 * Site-survey request form. When the admin is connected (Supabase keys set), a request is saved
 * straight into the admin's Leads inbox and an email alert goes to the company inbox. Otherwise, or if saving fails, it opens the visitor's
 * email app with the details filled in, so no request is ever lost.
 */
export default function Contact() {
  const [state, setState] = useState<'idle' | 'sending' | 'saved' | 'emailed'>('idle');

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const v = (k: string) => String(d.get(k) ?? '');
    if (v('website')) return setState('saved'); // honeypot: only bots fill the hidden field

    const email = () => {
      const body = `Name: ${v('name')}\nOrganisation: ${v('org')}\nEmail: ${v('email')}\nPhone: ${v('phone')}\nService: ${v('service')}\n\n${v('message')}`;
      window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(`Site survey request: ${v('service')}`)}&body=${encodeURIComponent(body)}`;
      setState('emailed');
    };
    if (!connected) return email();

    setState('sending');
    try {
      const lead = { name: v('name'), organisation: v('org'), email: v('email'), phone: v('phone'), service: v('service'), message: v('message') };
      await submitLead(lead);
      void emailAlert(COMPANY.email, lead);
      form.reset();
      setState('saved');
    } catch {
      email();
    }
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
          <PhoneActions />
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
        {/* honeypot: hidden from people, bots fill it in */}
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />
        <button className="btn btn-primary full" type="submit" disabled={state === 'sending'}>
          {state === 'sending' ? 'Sending…' : 'Send request'}
        </button>
        {!connected && <p className="note full">Sending opens your email app with the details filled in.</p>}
        {state === 'saved' && (
          <p className="full" role="status" style={{ color: 'var(--accent)', fontWeight: 600 }}>
            Thank you. We have your request and an engineer will get back to you, {COMPANY.hours}. For anything urgent, call or WhatsApp {COMPANY.phone}.
          </p>
        )}
        {state === 'emailed' && (
          <p className="full" role="status" style={{ color: 'var(--accent)', fontWeight: 600 }}>
            Thanks. Your email app should now be open with your request.
          </p>
        )}
      </form>
    </div>
  );
}
