import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { QuoteForm } from "@/components/quote-form";
import { ContactWays, VisitDetails, VisitMap } from "@/components/contact-details";
import { business } from "@/lib/business";

export const metadata = { title: "Contact" };
export default async function ContactPage({ searchParams }) {
  const { service: initialService } = await searchParams;
  return (
    <>
      <SiteHeader active="/contact" />
      <main id="content" className="contact-page">
        {/* HERO */}
        <section
          className="wrap"
          style={{
            paddingTop: "var(--medium-space)",
            paddingBottom: 64,
            display: "flex",
            flexDirection: "column",
            gap: 28,
          }}
        >
          <p className="mono in" style={{ margin: 0, fontSize: 13, color: "var(--muted)" }}>
            Contact · {business.division}
          </p>
          <h1
            className="serif in"
            style={{
              margin: 0,
              fontSize: "clamp(72px, 9vw, 140px)",
              lineHeight: 0.85,
              letterSpacing: "-.025em",
              animationDelay: ".08s",
            }}
          >
            Let's talk <em style={{ color: "var(--accent)" }}>print.</em>
          </h1>
          <p
            className="in"
            style={{
              margin: 0,
              fontSize: 20,
              lineHeight: 1.6,
              color: "var(--body-copy)",
              maxWidth: 560,
              animationDelay: ".16s",
            }}
          >
            Tell us what you need printed. Share your artwork or a sample, and we’ll help you choose the
            right stock and finish.
          </p>
        </section>

        {/* WAYS */}
        <section className="wrap" style={{ paddingBottom: 80 }}>
          <div
            className="g4 in"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
              gap: 16,
              animationDelay: ".24s",
            }}
          >
            <ContactWays />
          </div>
        </section>

        {/* FORM */}
        <section id="form" style={{ background: "var(--tint)", padding: "var(--section-space) 0" }}>
          <div className="wrap split" style={{ display: "flex", gap: 64, alignItems: "flex-start" }}>
            <div
              style={{
                flex: "1 1 360px",
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                gap: 22,
                position: "sticky",
                top: 110,
              }}
            >
              <h2
                className="serif"
                style={{ margin: 0, fontSize: "clamp(44px, 5vw, 68px)", lineHeight: 1 }}
              >
                Request a quote
              </h2>
              <p style={{ margin: 0, fontSize: 17, lineHeight: 1.65, color: "var(--body-copy)" }}>
                The more you tell us, the sharper the price. Don't know a detail? Skip it and we'll ask.
              </p>
              <ol
                style={{
                  margin: 0,
                  padding: 0,
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                  fontSize: 15,
                }}
              >
                <li style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <span
                    className="mono"
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      background: "#00A3E0",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 12,
                    }}
                  >
                    1
                  </span>
                  You send the details
                </li>
                <li style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <span
                    className="mono"
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      background: "var(--accent)",
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 12,
                    }}
                  >
                    2
                  </span>
                  We reply with a price
                </li>
                <li style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <span
                    className="mono"
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      background: "#FFD400",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 12,
                    }}
                  >
                    3
                  </span>
                  You approve the proof, we print
                </li>
              </ol>
            </div>
            <QuoteForm initialService={initialService} />
          </div>
        </section>

        {/* VISIT */}
        <section
          id="visit"
          className="wrap"
          style={{ paddingTop: "var(--section-space)", paddingBottom: "var(--section-space)" }}
        >
          <div className="split" style={{ display: "flex", gap: 48, alignItems: "stretch" }}>
            <div
              style={{
                flex: "1 1 400px",
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                gap: 24,
              }}
            >
              <h2
                className="serif"
                style={{ margin: 0, fontSize: "clamp(44px, 5vw, 68px)", lineHeight: 1 }}
              >
                Visit the press
              </h2>
              <VisitDetails />
            </div>
            <VisitMap />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
