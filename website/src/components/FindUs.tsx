import { COMPANY } from '../content';

/** Live Google map of the office. Loads lazily, so it costs nothing until it scrolls into view. */
export function MapFrame({ height = 380 }: { height?: number }) {
  return (
    <div className="map-frame" style={{ height }}>
      <iframe
        title="Map: Vivanet Solutions, Madonna House, Westlands Road, Nairobi"
        src={COMPANY.map.embed}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      {/* Our own label over the map's top-left corner (where Google shows its listing card). */}
      <div className="map-card">
        <strong>{COMPANY.name}</strong>
        <span>
          {COMPANY.address[0]}, {COMPANY.address[1]}
        </span>
        <a href={COMPANY.map.directions} target="_blank" rel="noopener noreferrer">
          Directions →
        </a>
      </div>
      <a className="map-open" href={COMPANY.map.open} target="_blank" rel="noopener noreferrer">
        Open in Google Maps ↗
      </a>
    </div>
  );
}

/** Homepage "Find us" section: address, hours and directions beside the map. */
export default function FindUs() {
  return (
    <section className="wrap block find-us" id="find-us" aria-labelledby="find-us-h">
      <div className="find-card">
        <p className="eyebrow">FIND US</p>
        <h2 id="find-us-h" style={{ marginTop: 10 }}>
          Visit our office in Westlands.
        </h2>
        <dl>
          <div>
            <dt>Address</dt>
            <dd>
              {COMPANY.address[0]}
              <br />
              {COMPANY.address[1]}
            </dd>
          </div>
          <div>
            <dt>Open</dt>
            <dd>{COMPANY.hours}</dd>
          </div>
          <div>
            <dt>Call or WhatsApp</dt>
            <dd>
              <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
            </dd>
          </div>
        </dl>
        <div className="btns" style={{ marginTop: 26 }}>
          <a className="btn btn-primary" href={COMPANY.map.directions} target="_blank" rel="noopener noreferrer">
            Get directions
          </a>
          <a className="btn btn-soft" href={COMPANY.phoneHref}>
            Call us
          </a>
        </div>
      </div>
      <MapFrame height={420} />
    </section>
  );
}
