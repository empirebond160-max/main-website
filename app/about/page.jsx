import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import Link from "next/link";
import { StockPhoto } from "@/components/stock-photo";

export const metadata = { title: "About us" };
export default function AboutPage() {
  return (
    <>
      <SiteHeader active="/about" />
      <main id="content" className="about-page">
        {/* HERO */}
        <section
          className="wrap"
          style={{ paddingTop: "var(--medium-space)", paddingBottom: "var(--medium-space)" }}
        >
          <div className="split" style={{ display: "flex", gap: 56, alignItems: "center" }}>
            <div
              style={{
                flex: "1 1 620px",
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                gap: 28,
              }}
            >
              <p className="mono in" style={{ margin: 0, fontSize: 13, color: "var(--muted)" }}>
                About us · Vishal Graphics
              </p>
              <h1
                className="serif big in"
                style={{ margin: 0, letterSpacing: "-.025em", animationDelay: ".08s" }}
              >
                Ink on our hands <em style={{ color: "var(--accent)" }}>for every run.</em>
              </h1>
              <p
                className="in"
                style={{
                  margin: 0,
                  fontSize: 20,
                  lineHeight: 1.6,
                  color: "var(--body-copy)",
                  maxWidth: 540,
                  animationDelay: ".16s",
                }}
              >
                Vishal Graphics is a print and packaging press. We make cartons for pharma brands, boxes
                and menus for restaurants, and patient files for hospitals.
              </p>
            </div>
            <div
              className="collage"
              style={{ flex: "0 0 460px", height: 520, position: "relative" }}
              aria-hidden="true"
            >
              <div
                className="photo par"
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: 280,
                  height: 340,
                  background: "#D7EEF8",
                }}
              >
                <StockPhoto name="printing-press" alt="Paper moving through a printing press" gallery />
              </div>
              <div
                className="photo"
                style={{
                  position: "absolute",
                  right: 0,
                  top: 120,
                  width: 220,
                  height: 260,
                  background: "#FBD9EA",
                }}
              >
                <StockPhoto name="colour-swatches" alt="A fan deck of coloured paper swatches" gallery />
              </div>
              <div
                className="photo par"
                style={{
                  position: "absolute",
                  left: 80,
                  bottom: 0,
                  width: 240,
                  height: 170,
                  background: "#FFF1B3",
                }}
              >
                <StockPhoto
                  name="finished-packaging"
                  alt="A finished carton with a printed label"
                  gallery
                />
              </div>
            </div>
          </div>
        </section>

        {/* STORY */}
        <section
          style={{
            background: "var(--navy-deep)",
            color: "var(--paper)",
            padding: "var(--section-space) 0",
          }}
        >
          <div className="wrap split" style={{ display: "flex", gap: 64 }}>
            <p
              className="mono"
              style={{ flex: "0 0 200px", margin: 0, fontSize: 13, color: "var(--on-dark-accent)" }}
            >
              Our story
            </p>
            <div
              style={{
                flex: "1 1 760px",
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                gap: 28,
              }}
            >
              <p
                className="serif rv"
                style={{ margin: 0, fontSize: "clamp(32px, 3.6vw, 52px)", lineHeight: 1.15 }}
              >
                We learned early that the first order is easy.{" "}
                <em style={{ color: "var(--on-dark-accent)" }}>
                  The reorder is where a press proves itself.
                </em>
              </p>
              <p
                className="rv"
                style={{
                  margin: 0,
                  fontSize: 18,
                  lineHeight: 1.7,
                  color: "var(--on-dark-muted)",
                  maxWidth: 680,
                }}
              >
                A carton needs the same colour each time it goes to press. A restaurant menu needs to
                hold up through service. We work with you on the stock, proof and finish that fit the
                job.
              </p>
              <p
                className="rv"
                style={{
                  margin: 0,
                  fontSize: 18,
                  lineHeight: 1.7,
                  color: "var(--on-dark-muted)",
                  maxWidth: 680,
                }}
              >
                Before the run begins, you see and approve the proof. We use that approved proof as the
                reference for your print run and reorders.
              </p>
            </div>
          </div>
        </section>

        {/* VALUES */}
        <section
          className="wrap"
          style={{ paddingTop: "var(--section-space)", paddingBottom: "var(--section-space)" }}
        >
          <h2
            className="serif rv"
            style={{
              margin: "0 0 56px",
              fontSize: "clamp(44px, 5.5vw, 76px)",
              lineHeight: 1,
              maxWidth: 760,
            }}
          >
            Three promises on every job.
          </h2>
          <div
            className="g3"
            style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 40 }}
          >
            <div className="val rv" style={{ borderColor: "#00A3E0" }}>
              <span className="mono" style={{ fontSize: 13 }}>
                01
              </span>
              <h3 className="serif" style={{ margin: 0, fontSize: 36 }}>
                Proof first
              </h3>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: "var(--body-copy)" }}>
                You see exactly what will print. No surprises when the boxes arrive.
              </p>
            </div>
            <div className="val rv" style={{ borderColor: "#E6007E" }}>
              <span className="mono" style={{ fontSize: 13 }}>
                02
              </span>
              <h3 className="serif" style={{ margin: 0, fontSize: 36 }}>
                Colour that matches
              </h3>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: "var(--body-copy)" }}>
                Your brand colour checked against the proof, on the first run and every reorder.
              </p>
            </div>
            <div className="val rv" style={{ borderColor: "#FFD400" }}>
              <span className="mono" style={{ fontSize: 13 }}>
                03
              </span>
              <h3 className="serif" style={{ margin: 0, fontSize: 36 }}>
                On the date we gave
              </h3>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: "var(--body-copy)" }}>
                We quote a date we can keep, and we keep it.
              </p>
            </div>
          </div>
        </section>

        {/* NUMBERS */}
        <section style={{ borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
          <div
            className="wrap g3 about-stats"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
              gap: 24,
              paddingTop: 80,
              paddingBottom: 80,
            }}
          >
            <div className="rv">
              <p className="serif" style={{ margin: 0, fontSize: 72, lineHeight: 1 }}>
                Proof
              </p>
              <p style={{ margin: "8px 0 0", color: "var(--muted)" }}>Artwork approved</p>
            </div>
            <div className="rv">
              <p className="serif" style={{ margin: 0, fontSize: 72, lineHeight: 1 }}>
                Print
              </p>
              <p style={{ margin: "8px 0 0", color: "var(--muted)" }}>Colours checked</p>
            </div>
            <div className="rv">
              <p className="serif" style={{ margin: 0, fontSize: 72, lineHeight: 1 }}>
                Finish
              </p>
              <p style={{ margin: "8px 0 0", color: "var(--muted)" }}>Cut, folded and packed</p>
            </div>
            <div className="rv">
              <p className="serif" style={{ margin: 0, fontSize: 72, lineHeight: 1 }}>
                Deliver
              </p>
              <p style={{ margin: "8px 0 0", color: "var(--muted)" }}>Ready to dispatch</p>
            </div>
          </div>
        </section>

        {/* WHO WE PRINT FOR */}
        <section
          className="wrap"
          style={{ paddingTop: "var(--section-space)", paddingBottom: "var(--medium-space)" }}
        >
          <h2
            className="serif rv"
            style={{ margin: "0 0 40px", fontSize: "clamp(44px, 5.5vw, 76px)", lineHeight: 1 }}
          >
            Who we print for
          </h2>
          <Link className="ind rv" href="/services#pack" style={{ textDecoration: "none" }}>
            <span className="serif" style={{ fontSize: "clamp(32px, 4vw, 56px)" }}>
              Pharma companies
            </span>
            <span className="mono" style={{ fontSize: 13 }}>
              Cartons · Inserts · Labels →
            </span>
          </Link>
          <Link className="ind rv" href="/services#serve" style={{ textDecoration: "none" }}>
            <span className="serif" style={{ fontSize: "clamp(32px, 4vw, 56px)" }}>
              Restaurants &amp; bakeries
            </span>
            <span className="mono" style={{ fontSize: 13 }}>
              Menus · Boxes · Tags →
            </span>
          </Link>
          <Link className="ind rv" href="/services#care" style={{ textDecoration: "none" }}>
            <span className="serif" style={{ fontSize: "clamp(32px, 4vw, 56px)" }}>
              Hospitals &amp; clinics
            </span>
            <span className="mono" style={{ fontSize: 13 }}>
              Patient files · Rx pads →
            </span>
          </Link>
          <Link
            className="ind rv"
            href="/services#brand"
            style={{ textDecoration: "none", borderBottom: "1px solid var(--line)" }}
          >
            <span className="serif" style={{ fontSize: "clamp(32px, 4vw, 56px)" }}>
              Brands &amp; businesses
            </span>
            <span className="mono" style={{ fontSize: 13 }}>
              Stationery · Catalogs →
            </span>
          </Link>
        </section>

        {/* FLOOR */}
        <section className="wrap" style={{ paddingBottom: "var(--section-space)" }}>
          <div
            className="g3"
            style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 20 }}
          >
            <div className="photo rv" style={{ height: 360, background: "#E2DDD1" }}>
              <StockPhoto name="paper-cutting" alt="A machine cutting a sheet of paper" gallery />
            </div>
            <div className="photo rv" style={{ height: 360, background: "#D7EEF8" }}>
              <StockPhoto name="business-cards" alt="A stack of business cards on a table" gallery />
            </div>
            <div className="photo rv" style={{ height: 360, background: "#FBD9EA" }}>
              <StockPhoto name="brochures" alt="A stack of folded brochures and pamphlets" gallery />
            </div>
          </div>
          <p className="photo-note">Stock photography illustrates the printing process.</p>
        </section>

        {/* CTA */}
        <section
          style={{
            background: "var(--navy-deep)",
            color: "var(--paper)",
            padding: "var(--section-space) 0",
            textAlign: "center",
          }}
        >
          <div
            className="wrap"
            style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28 }}
          >
            <h2
              className="serif rv"
              style={{ margin: 0, fontSize: "clamp(48px, 7vw, 104px)", lineHeight: 0.95 }}
            >
              Come see the press.
            </h2>
            <p
              style={{
                margin: 0,
                fontSize: 19,
                color: "var(--on-dark-muted)",
                maxWidth: 520,
                lineHeight: 1.6,
              }}
            >
              Visit the shop, bring your samples, and talk to the people who'll print your job.
            </p>
            <Link className="btn btn-light" href="/contact">
              Get in touch
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
