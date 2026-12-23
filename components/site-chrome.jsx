import Link from "next/link";
import { business } from "@/lib/business";
import { BrandLogo } from "@/components/brand-logo";

const links = [
  ["/", "Home"],
  ["/services", "Services"],
  ["/about", "About us"],
  ["/contact", "Contact"],
];

function NavigationLinks({ active }) {
  return links.map(([href, label]) => (
    <Link key={href} href={href} aria-current={href === active ? "page" : undefined}>
      {label}
    </Link>
  ));
}

export function SiteHeader({ active }) {
  const quoteHref = active === "/contact" ? "#form" : "/contact#form";
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="brand" aria-label="Vishal Graphics home">
          <BrandLogo className="header-logo" alt="" sizes="(max-width: 560px) 118px, 142px" />
        </Link>
        <nav className="navlinks" aria-label="Main">
          <NavigationLinks active={active} />
        </nav>
        <div className="header-actions">
          <Link href={quoteHref} className="btn btn-ink header-quote">
            Get a quote
          </Link>
          <details className="mobile-menu">
            <summary aria-label="Menu">
              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </summary>
            <nav aria-label="Mobile">
              <NavigationLinks active={active} />
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter({ home = false }) {
  const copyright = `© ${new Date().getFullYear()} Vishal Graphics`;
  const contact = (
    <>
      <a href={business.phoneHref}>{business.phone}</a>
      <a href={business.whatsappHref}>WhatsApp</a>
      <a href={business.emailHref}>{business.email}</a>
    </>
  );

  if (!home) {
    return (
      <footer className="site-footer">
        <div className="wrap footer-row">
          <div>
            <Link className="serif footer-brand" href="/">
              Vishal Graphics
            </Link>
            <p className="footer-division">{business.division}</p>
          </div>
          <div className="footer-contact">{contact}</div>
          <span>{copyright}</span>
        </div>
      </footer>
    );
  }

  return (
    <footer className="site-footer home-footer">
      <div className="wrap">
        <p className="serif footer-wordmark">Vishal Graphics</p>
        <p className="footer-division">{business.division}</p>
        <div className="footer-columns">
          <div>
            <p className="mono">Visit</p>
            <address className="business-address">
              <Link href="/contact#visit">{business.address}</Link>
            </address>
          </div>
          <div>
            <p className="mono">Talk</p>
            <p className="footer-person">{business.contactPerson}</p>
            <div className="footer-contact">{contact}</div>
          </div>
          <div>
            <p className="mono">Print</p>
            <Link href="/services">
              Pharma · Food · Healthcare
              <br />
              Stationery · Catalogs
            </Link>
          </div>
        </div>
        <div className="footer-row footer-credit">
          <span>{copyright}</span>
          <span>Site by MirageDevo</span>
        </div>
      </div>
    </footer>
  );
}
