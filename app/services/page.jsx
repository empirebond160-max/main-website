import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import Link from "next/link";
import { StockPhoto } from "@/components/stock-photo";

export const metadata = { title: "Services" };
export default function ServicesPage() {
  return (
    <>
      <SiteHeader active="/services" />
      <main id="content" className="services-page">
        {/* HERO */}
        <section
          className="wrap"
          style={{
            paddingTop: "var(--medium-space)",
            paddingBottom: 72,
            display: "flex",
            flexDirection: "column",
            gap: 40,
          }}
        >
          <p className="mono in" style={{ margin: 0, fontSize: 13, color: "var(--muted)" }}>
            Services · 5 categories · 20 products
          </p>
          <h1
            className="serif big in"
            style={{ margin: 0, letterSpacing: "-.025em", animationDelay: ".08s" }}
          >
            Everything we print,
            <br />
            <em style={{ color: "var(--accent)" }}>in one place.</em>
          </h1>
          <div
            className="split in"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 32,
              animationDelay: ".16s",
            }}
          >
            <p
              style={{
                margin: 0,
                maxWidth: 520,
                fontSize: 19,
                lineHeight: 1.6,
                color: "var(--body-copy)",
              }}
            >
              Pick a category to jump straight to it. Every product goes through the same process: proof
              first, colour checked, then printed and finished.
            </p>
            <nav className="idx" aria-label="Categories">
              <a href="#pack">
                <span
                  style={{ width: 10, height: 10, borderRadius: "50%", background: "#00A3E0" }}
                ></span>
                Pharma
              </a>
              <a href="#serve">
                <span
                  style={{ width: 10, height: 10, borderRadius: "50%", background: "#E6007E" }}
                ></span>
                Food
              </a>
              <a href="#care">
                <span
                  style={{ width: 10, height: 10, borderRadius: "50%", background: "#FFD400" }}
                ></span>
                Healthcare
              </a>
              <a href="#brand">
                <span
                  style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--ink)" }}
                ></span>
                Stationery
              </a>
              <a href="#tell">
                <span
                  style={{ width: 10, height: 10, borderRadius: "50%", background: "#00A3E0" }}
                ></span>
                Catalogs
              </a>
            </nav>
          </div>
        </section>

        <div className="wrap">
          {/* 01 */}
          <section id="pack" className="svc">
            <div className="svc-head rv">
              <span className="mono" style={{ fontSize: 13, color: "var(--brand-blue)" }}>
                01 / Pack
              </span>
              <h2
                className="serif"
                style={{ margin: 0, fontSize: "clamp(44px, 5vw, 68px)", lineHeight: 1 }}
              >
                Pharma Packaging
              </h2>
              <p style={{ margin: 0, fontSize: 17, lineHeight: 1.65, color: "var(--body-copy)" }}>
                Made to your dieline with batch-consistent colour. Built for bulk runs and repeat orders,
                so the tenth reorder matches the first.
              </p>
              <Link
                className="btn btn-ink"
                href="/contact?service=pack#form"
                style={{ alignSelf: "flex-start" }}
              >
                Quote pharma packaging
              </Link>
            </div>
            <div className="svc-list">
              <article className="item rv">
                <StockPhoto name="mono-cartons" alt="A small white folding carton on a white surface" />
                <h3 className="serif" style={{ margin: 0, fontSize: 28 }}>
                  Mono cartons
                </h3>
                <p style={{ margin: 0, color: "var(--body-copy)", lineHeight: 1.55 }}>
                  Single-unit cartons for strips, bottles and tubes, cut and creased to spec.
                </p>
              </article>
              <article className="item rv">
                <StockPhoto
                  name="outer-cartons"
                  alt="Stacked cardboard shipping cartons with a fragile label"
                />
                <h3 className="serif" style={{ margin: 0, fontSize: 28 }}>
                  Outer cartons
                </h3>
                <p style={{ margin: 0, color: "var(--body-copy)", lineHeight: 1.55 }}>
                  Shipper and bundle cartons that protect stock in transit and stay legible on the shelf.
                </p>
              </article>
              <article className="item rv">
                <StockPhoto name="inserts" alt="Printed documents beside medicine blister packs" />
                <h3 className="serif" style={{ margin: 0, fontSize: 28 }}>
                  Inserts &amp; leaflets
                </h3>
                <p style={{ margin: 0, color: "var(--body-copy)", lineHeight: 1.55 }}>
                  Fine-print inserts folded to fit your carton exactly, readable down to the last line.
                </p>
              </article>
              <article className="item rv">
                <StockPhoto name="labels" alt="Small medicine vials with printed labels" />
                <h3 className="serif" style={{ margin: 0, fontSize: 28 }}>
                  Labels
                </h3>
                <p style={{ margin: 0, color: "var(--body-copy)", lineHeight: 1.55 }}>
                  Bottle, vial and carton labels with crisp text and room for batch details.
                </p>
              </article>
            </div>
          </section>

          {/* 02 */}
          <section id="serve" className="svc">
            <div className="svc-head rv">
              <span className="mono" style={{ fontSize: 13, color: "var(--accent)" }}>
                02 / Serve
              </span>
              <h2
                className="serif"
                style={{ margin: 0, fontSize: "clamp(44px, 5vw, 68px)", lineHeight: 1 }}
              >
                Food &amp; Hospitality
              </h2>
              <p style={{ margin: 0, fontSize: 17, lineHeight: 1.65, color: "var(--body-copy)" }}>
                Packaging and print for restaurants, bakeries, cafés and hotels. The box is the first
                bite people see.
              </p>
              <Link
                className="btn btn-ink"
                href="/contact?service=serve#form"
                style={{ alignSelf: "flex-start" }}
              >
                Quote food packaging
              </Link>
            </div>
            <div className="svc-list">
              <article className="item rv">
                <StockPhoto name="menus" alt="Printed restaurant menus on clipboards" />
                <h3 className="serif" style={{ margin: 0, fontSize: 28 }}>
                  Menus
                </h3>
                <p style={{ margin: 0, color: "var(--body-copy)", lineHeight: 1.55 }}>
                  Table menus, takeaway menus and menu cards, laminated for kitchens that get busy.
                </p>
              </article>
              <article className="item rv">
                <StockPhoto name="pizza-boxes" alt="Two pizzas served on cardboard boxes" />
                <h3 className="serif" style={{ margin: 0, fontSize: 28 }}>
                  Pizza boxes
                </h3>
                <p style={{ margin: 0, color: "var(--body-copy)", lineHeight: 1.55 }}>
                  Sturdy, branded boxes that hold heat and arrive looking like your shop.
                </p>
              </article>
              <article className="item rv">
                <StockPhoto name="cake-boxes" alt="A decorated cake in a bakery box" />
                <h3 className="serif" style={{ margin: 0, fontSize: 28 }}>
                  Cake boxes
                </h3>
                <p style={{ margin: 0, color: "var(--body-copy)", lineHeight: 1.55 }}>
                  Tall, clean boxes with windows or without, so the cake gets there in one piece.
                </p>
              </article>
              <article className="item rv">
                <StockPhoto name="cookie-boxes" alt="Cookies arranged in a cardboard box" />
                <h3 className="serif" style={{ margin: 0, fontSize: 28 }}>
                  Cookie boxes
                </h3>
                <p style={{ margin: 0, color: "var(--body-copy)", lineHeight: 1.55 }}>
                  Gift-ready boxes for festive orders, corporate hampers and everyday sweets.
                </p>
              </article>
              <article className="item rv">
                <StockPhoto name="valet-tags" alt="Close-up of printed paper tags" />
                <h3 className="serif" style={{ margin: 0, fontSize: 28 }}>
                  Valet parking tags
                </h3>
                <p style={{ margin: 0, color: "var(--body-copy)", lineHeight: 1.55 }}>
                  Numbered, tear-off tags that make the drop-off feel as polished as dinner.
                </p>
              </article>
            </div>
          </section>

          {/* 03 */}
          <section id="care" className="svc">
            <div className="svc-head rv">
              <span className="mono" style={{ fontSize: 13, color: "#8A7300" }}>
                03 / Care
              </span>
              <h2
                className="serif"
                style={{ margin: 0, fontSize: "clamp(44px, 5vw, 68px)", lineHeight: 1 }}
              >
                Healthcare Print
              </h2>
              <p style={{ margin: 0, fontSize: 17, lineHeight: 1.65, color: "var(--body-copy)" }}>
                For hospitals, clinics and diagnostic centres. Print that keeps records in order and
                looks as professional as the care.
              </p>
              <Link
                className="btn btn-ink"
                href="/contact?service=care#form"
                style={{ alignSelf: "flex-start" }}
              >
                Quote healthcare print
              </Link>
            </div>
            <div className="svc-list">
              <article className="item rv">
                <StockPhoto name="patient-files" alt="A blue file folder beside a tablet" />
                <h3 className="serif" style={{ margin: 0, fontSize: 28 }}>
                  Patient files
                </h3>
                <p style={{ margin: 0, color: "var(--body-copy)", lineHeight: 1.55 }}>
                  Durable folders with your hospital branding, ready for years of handling.
                </p>
              </article>
              <article className="item rv">
                <StockPhoto name="prescription-pads" alt="A clinician writing on a printed form" />
                <h3 className="serif" style={{ margin: 0, fontSize: 28 }}>
                  Prescription pads
                </h3>
                <p style={{ margin: 0, color: "var(--body-copy)", lineHeight: 1.55 }}>
                  Rx pads with the doctor's details laid out clearly and bound to tear cleanly.
                </p>
              </article>
            </div>
          </section>

          {/* 04 */}
          <section id="brand" className="svc">
            <div className="svc-head rv">
              <span className="mono" style={{ fontSize: 13 }}>
                04 / Brand
              </span>
              <h2
                className="serif"
                style={{ margin: 0, fontSize: "clamp(44px, 5vw, 68px)", lineHeight: 1 }}
              >
                Brand Stationery
              </h2>
              <p style={{ margin: 0, fontSize: 17, lineHeight: 1.65, color: "var(--body-copy)" }}>
                The everyday paper your business runs on. Make it look as good as the business.
              </p>
              <Link
                className="btn btn-ink"
                href="/contact?service=brand#form"
                style={{ alignSelf: "flex-start" }}
              >
                Quote stationery
              </Link>
            </div>
            <div className="svc-list">
              <article className="item rv">
                <StockPhoto name="business-cards" alt="A stack of business cards on a table" />
                <h3 className="serif" style={{ margin: 0, fontSize: 28 }}>
                  Business cards
                </h3>
                <p style={{ margin: 0, color: "var(--body-copy)", lineHeight: 1.55 }}>
                  Thick stock, sharp type, with foil, spot UV or embossing if you want people to remember
                  it.
                </p>
              </article>
              <article className="item rv">
                <StockPhoto
                  name="letterheads"
                  alt="Two sheets of stationery laid out on a light surface"
                />
                <h3 className="serif" style={{ margin: 0, fontSize: 28 }}>
                  Letterheads
                </h3>
                <p style={{ margin: 0, color: "var(--body-copy)", lineHeight: 1.55 }}>
                  Printer-friendly letterheads for quotes, invoices and official letters.
                </p>
              </article>
              <article className="item rv">
                <StockPhoto name="envelopes" alt="Coloured envelopes and a pencil on a white surface" />
                <h3 className="serif" style={{ margin: 0, fontSize: 28 }}>
                  Envelopes
                </h3>
                <p style={{ margin: 0, color: "var(--body-copy)", lineHeight: 1.55 }}>
                  Branded envelopes in standard and custom sizes that match your letterhead.
                </p>
              </article>
              <article className="item rv">
                <StockPhoto name="pads" alt="A notepad and pencil beside a calculator" />
                <h3 className="serif" style={{ margin: 0, fontSize: 28 }}>
                  Pads
                </h3>
                <p style={{ margin: 0, color: "var(--body-copy)", lineHeight: 1.55 }}>
                  Notepads, bill books and order pads, glued or numbered as you need.
                </p>
              </article>
            </div>
          </section>

          {/* 05 */}
          <section id="tell" className="svc">
            <div className="svc-head rv">
              <span className="mono" style={{ fontSize: 13, color: "var(--brand-blue)" }}>
                05 / Tell
              </span>
              <h2
                className="serif"
                style={{ margin: 0, fontSize: "clamp(44px, 5vw, 68px)", lineHeight: 1 }}
              >
                Catalogs &amp; Brochures
              </h2>
              <p style={{ margin: 0, fontSize: 17, lineHeight: 1.65, color: "var(--body-copy)" }}>
                For product ranges, trade fairs and sales teams. Print that keeps selling after the
                meeting ends.
              </p>
              <Link
                className="btn btn-ink"
                href="/contact?service=tell#form"
                style={{ alignSelf: "flex-start" }}
              >
                Quote a catalog
              </Link>
            </div>
            <div className="svc-list">
              <article className="item rv">
                <StockPhoto name="catalogs" alt="An open product catalog beside sandals and earrings" />
                <h3 className="serif" style={{ margin: 0, fontSize: 28 }}>
                  Catalogs
                </h3>
                <p style={{ margin: 0, color: "var(--body-copy)", lineHeight: 1.55 }}>
                  Multi-page product catalogs, stitched or perfect-bound, with colour that matches the
                  real product.
                </p>
              </article>
              <article className="item rv">
                <StockPhoto name="brochures" alt="A stack of folded brochures and pamphlets" />
                <h3 className="serif" style={{ margin: 0, fontSize: 28 }}>
                  Brochures
                </h3>
                <p style={{ margin: 0, color: "var(--body-copy)", lineHeight: 1.55 }}>
                  Bi-fold and tri-fold brochures for launches, events and the reception desk.
                </p>
              </article>
            </div>
          </section>
        </div>

        {/* FAQ */}
        <section
          style={{
            background: "var(--navy-deep)",
            color: "var(--paper)",
            padding: "var(--section-space) 0",
          }}
        >
          <div className="wrap split" style={{ display: "flex", gap: 64 }}>
            <div style={{ flex: "1 1 380px", minWidth: 0 }}>
              <h2
                className="serif rv"
                style={{ margin: 0, fontSize: "clamp(44px, 5vw, 68px)", lineHeight: 1 }}
              >
                Before you order
              </h2>
              <p
                style={{
                  margin: "20px 0 0",
                  fontSize: 17,
                  lineHeight: 1.6,
                  color: "var(--on-dark-muted)",
                }}
              >
                The questions people ask us most.
              </p>
            </div>
            <div style={{ flex: "1 1 620px", minWidth: 0 }}>
              <details open>
                <summary>
                  What's the minimum order quantity?<span aria-hidden="true">+</span>
                </summary>
                <p style={{ margin: "14px 0 0", color: "var(--on-dark-muted)", lineHeight: 1.6 }}>
                  It depends on the product. Share your product and quantity and we’ll confirm the
                  minimum for that job.
                </p>
              </details>
              <details>
                <summary>
                  How long does a job take?<span aria-hidden="true">+</span>
                </summary>
                <p style={{ margin: "14px 0 0", color: "var(--on-dark-muted)", lineHeight: 1.6 }}>
                  Timing depends on the quantity, stock and finish. We’ll confirm the schedule with your
                  quote. Ask us about rush orders.
                </p>
              </details>
              <details>
                <summary>
                  What file should I send?<span aria-hidden="true">+</span>
                </summary>
                <p style={{ margin: "14px 0 0", color: "var(--on-dark-muted)", lineHeight: 1.6 }}>
                  Print-ready PDF or AI/CDR with fonts outlined and 3 mm bleed. Don't have one? Send what
                  you have and we'll guide you.
                </p>
              </details>
              <details>
                <summary>
                  Will I see a proof first?<span aria-hidden="true">+</span>
                </summary>
                <p style={{ margin: "14px 0 0", color: "var(--on-dark-muted)", lineHeight: 1.6 }}>
                  Always. Nothing goes on the press until you approve it.
                </p>
              </details>
              <details style={{ borderBottom: "1px solid var(--dark-line)" }}>
                <summary>
                  Can you deliver to my area?<span aria-hidden="true">+</span>
                </summary>
                <p style={{ margin: "14px 0 0", color: "var(--on-dark-muted)", lineHeight: 1.6 }}>
                  Share your delivery PIN code so we can confirm dispatch options for your order.
                </p>
              </details>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section
          className="wrap"
          style={{
            paddingTop: "var(--section-space)",
            paddingBottom: "var(--section-space)",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
          }}
        >
          <h2
            className="serif rv"
            style={{ margin: 0, fontSize: "clamp(48px, 7vw, 104px)", lineHeight: 0.95 }}
          >
            Not sure what you need?
          </h2>
          <p
            style={{
              margin: 0,
              fontSize: 19,
              color: "var(--body-copy)",
              maxWidth: 520,
              lineHeight: 1.6,
            }}
          >
            Tell us what it's for and we'll suggest the size, board and finish.
          </p>
          <Link className="btn btn-ink" href="/contact">
            Talk to us
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
