import { COMPANY } from '../content';

/** WhatsApp logo (simple glyph, inherits text colour). */
function WaIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.2-.2-.5-.3Z" />
    </svg>
  );
}

/** The phone number plus two clear choices: call it, or chat on WhatsApp. */
export default function PhoneActions() {
  return (
    <div className="phone-actions">
      <a className="num" href={COMPANY.phoneHref}>
        {COMPANY.phone}
      </a>
      <span className="pa-btns">
        <a className="pa pa-call" href={COMPANY.phoneHref} aria-label={`Call ${COMPANY.phone}`}>
          <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="currentColor">
            <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1Z" />
          </svg>
          Call
        </a>
        <a className="pa pa-wa" href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={`Chat on WhatsApp with ${COMPANY.phone}`}>
          <WaIcon />
          WhatsApp
        </a>
      </span>
    </div>
  );
}

export { WaIcon };
