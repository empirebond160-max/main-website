import { business } from "@/lib/business";

const icons = {
  call: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
  whatsapp: "M4 20l1.4-4A8 8 0 1 1 8 18.6z",
  email: "M3 6h18v12H3zM3 7l9 6 9-6",
  visit: "M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12zM14 9a2 2 0 1 1-4 0 2 2 0 0 1 4 0",
};

function ContactIcon({ kind, size = 26 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d={icons[kind]} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArtworkLink() {
  return (
    <a className="btn btn-whatsapp" href={business.whatsappHref}>
      <ContactIcon kind="whatsapp" size={20} /> Chat on WhatsApp
    </a>
  );
}

export function ContactWays() {
  const ways = [
    ["call", "Call", business.phone, business.phoneHref],
    ["whatsapp", "WhatsApp", business.whatsappNumber, business.whatsappHref],
    ["email", "Email", business.email, business.emailHref],
    ["visit", "Visit", business.city, "#visit"],
  ];

  return ways.map(([kind, label, description, href]) => (
    <a className={`way way-${kind}`} href={href} key={kind}>
      <ContactIcon kind={kind} />
      <span className="mono">{label}</span>
      <span className="way-value serif">{description}</span>
      {kind === "call" && <span className="way-detail">{business.contactPerson}</span>}
    </a>
  ));
}

export function VisitDetails() {
  return (
    <div className="visit-meta">
      <div>
        <p className="mono">Address</p>
        <address className="business-address">{business.address}</address>
      </div>
      {business.hours && (
        <div>
          <p className="mono">Hours</p>
          <p>{business.hours}</p>
        </div>
      )}
      <a className="btn btn-ink" href={business.directions}>
        Get directions
      </a>
    </div>
  );
}

export function VisitMap() {
  return (
    <div className="visit-map" aria-hidden="true">
      <div className="map-pin">
        <ContactIcon kind="visit" />
      </div>
      <span className="mono">{business.city}</span>
    </div>
  );
}
