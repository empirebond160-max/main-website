import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import Link from "next/link";
import { QuoteForm } from "@/components/quote-form";
import { business } from "@/lib/business";
import { ArtworkLink } from "@/components/contact-details";
import { Marquee } from "@/components/marquee";
import { HeroProof, PrintScale } from "@/components/hero-proof";

export default function HomePage() {
  return (
    <>
      <SiteHeader active="/" />
      <main id="content" className="home-page">
        {/* HERO */}
        <section id="top" style={{ position: "relative" }}>
          <div className="halftone" aria-hidden="true"></div>
          <div className="wrap" style={{ position: "relative", paddingTop: 88, paddingBottom: 72 }}>
            <div
              className="split hero-split"
              style={{ display: "flex", gap: 40, alignItems: "center", justifyContent: "space-between" }}
            >
              <div
                style={{
                  flex: "1 1 620px",
                  minWidth: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: 30,
                }}
              >
                <p
                  className="mono"
                  style={{
                    margin: 0,
                    fontSize: 13,
                    color: "var(--body-copy)",
                    display: "inline-flex",
                    alignSelf: "flex-start",
                    alignItems: "center",
                    gap: 10,
                    border: "1px solid var(--ink)",
                    borderRadius: 999,
                    padding: "8px 16px",
                  }}
                >
                  <span
                    style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--accent)" }}
                  ></span>
                  Print &amp; packaging · {business.city}
                </p>
                <h1
                  className="serif hero-title"
                  aria-label="We print what your brand touches."
                  style={{
                    margin: 0,
                    fontSize: "clamp(60px, 8.4vw, 128px)",
                    lineHeight: 0.92,
                    letterSpacing: "-.025em",
                  }}
                >
                  We print what your brand{" "}
                  <span className="swap" aria-hidden="true" style={{ color: "var(--accent)" }}>
                    <span>
                      <em>touches.</em>
                      <em>serves.</em>
                      <em>ships.</em>
                      <em>hands out.</em>
                      <em>touches.</em>
                    </span>
                  </span>
                </h1>
                <p
                  style={{
                    margin: 0,
                    fontSize: 20,
                    lineHeight: 1.55,
                    maxWidth: 540,
                    color: "var(--body-copy)",
                  }}
                >
                  Pharma cartons, food boxes, menus, patient files and stationery. Proofed before print,
                  colour-matched on every run, and delivered when we said it would be.
                </p>
                <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                  <Link className="btn btn-ink" href="/contact#form">
                    Get a free quote
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6"></path>
                    </svg>
                  </Link>
                  <Link className="btn btn-line" href="/services">
                    See what we print
                  </Link>
                </div>
                <div className="trust">
                  <span>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#00A3E0"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="M5 12l4 4 10-10"></path>
                    </svg>
                    Free proof before every print
                  </span>
                  <span>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#E6007E"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="M5 12l4 4 10-10"></path>
                    </svg>
                    Bulk &amp; repeat orders
                  </span>
                  <span>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#B89A00"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="M5 12l4 4 10-10"></path>
                    </svg>
                    Dispatched to your door
                  </span>
                </div>
              </div>
              <HeroProof />
            </div>
            <PrintScale />
          </div>
        </section>

        <Marquee />

        {/* CATEGORIES */}
        <section
          id="work"
          className="wrap"
          style={{ paddingTop: "var(--section-space)", paddingBottom: "var(--section-space)" }}
        >
          <div
            className="rv split"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 32,
              marginBottom: 56,
            }}
          >
            <h2
              className="serif"
              style={{ margin: 0, fontSize: "clamp(44px, 5.5vw, 76px)", lineHeight: 1, maxWidth: 720 }}
            >
              Five kinds of print. One press that gets them right.
            </h2>
            <p
              style={{
                margin: 0,
                maxWidth: 360,
                fontSize: 17,
                lineHeight: 1.6,
                color: "var(--body-copy)",
              }}
            >
              From a 10-strip tablet carton to a 500-page catalog, every job gets the same proof-first,
              colour-checked process.
            </p>
          </div>
          <div className="cards">
            <article className="card rv span3">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="mono" style={{ fontSize: 13 }}>
                  01 / Pack
                </span>
                <span className="chip" style={{ background: "#00A3E0" }}></span>
              </div>
              <svg
                width="56"
                height="56"
                viewBox="0 0 56 56"
                fill="none"
                stroke="var(--ink)"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M10 18l18-9 18 9v22l-18 9-18-9z"></path>
                <path d="M10 18l18 9 18-9M28 27v22"></path>
              </svg>
              <h3 className="serif" style={{ margin: 0, fontSize: 40, lineHeight: 1 }}>
                <Link className="category-link" href="/services#pack">
                  Pharma Packaging
                </Link>
              </h3>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: "var(--body-copy)" }}>
                Built to your dieline, consistent from batch to batch, and tough enough for the supply
                chain.
              </p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: "auto" }}>
                <span className="tag">Mono cartons</span>
                <span className="tag">Outer cartons</span>
                <span className="tag">Inserts</span>
                <span className="tag">Labels</span>
              </div>
            </article>
            <article className="card rv span3">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="mono" style={{ fontSize: 13 }}>
                  02 / Serve
                </span>
                <span className="chip" style={{ background: "#E6007E" }}></span>
              </div>
              <svg
                width="56"
                height="56"
                viewBox="0 0 56 56"
                fill="none"
                stroke="var(--ink)"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <rect x="8" y="22" width="40" height="24" rx="2"></rect>
                <path d="M8 22l6-10h28l6 10M22 30h12"></path>
              </svg>
              <h3 className="serif" style={{ margin: 0, fontSize: 40, lineHeight: 1 }}>
                <Link className="category-link" href="/services#serve">
                  Food &amp; Hospitality
                </Link>
              </h3>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: "var(--body-copy)" }}>
                Boxes that turn unboxing into part of the meal, and menus that sell a dish before it
                reaches the table.
              </p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: "auto" }}>
                <span className="tag">Menus</span>
                <span className="tag">Pizza boxes</span>
                <span className="tag">Cake boxes</span>
                <span className="tag">Cookie boxes</span>
                <span className="tag">Valet tags</span>
              </div>
            </article>
            <article className="card rv span2">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="mono" style={{ fontSize: 13 }}>
                  03 / Care
                </span>
                <span className="chip" style={{ background: "#FFD400" }}></span>
              </div>
              <svg
                width="56"
                height="56"
                viewBox="0 0 56 56"
                fill="none"
                stroke="var(--ink)"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M12 10h22l10 10v28H12z"></path>
                <path d="M34 10v10h10M22 32h12M28 26v12"></path>
              </svg>
              <h3 className="serif" style={{ margin: 0, fontSize: 36, lineHeight: 1 }}>
                <Link className="category-link" href="/services#care">
                  Healthcare Print
                </Link>
              </h3>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: "var(--body-copy)" }}>
                Patient files and Rx pads that keep a clinic organised and look as professional as the
                care.
              </p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: "auto" }}>
                <span className="tag">Patient files</span>
                <span className="tag">Rx pads</span>
              </div>
            </article>
            <article className="card rv span2">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="mono" style={{ fontSize: 13 }}>
                  04 / Brand
                </span>
                <span className="chip" style={{ background: "var(--ink)" }}></span>
              </div>
              <svg
                width="56"
                height="56"
                viewBox="0 0 56 56"
                fill="none"
                stroke="var(--ink)"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <rect x="6" y="16" width="44" height="26" rx="2"></rect>
                <path d="M12 26h14M12 32h20"></path>
              </svg>
              <h3 className="serif" style={{ margin: 0, fontSize: 36, lineHeight: 1 }}>
                <Link className="category-link" href="/services#brand">
                  Brand Stationery
                </Link>
              </h3>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: "var(--body-copy)" }}>
                Your first handshake on paper. Cards, letterheads and envelopes that still match on every
                reorder.
              </p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: "auto" }}>
                <span className="tag">Business cards</span>
                <span className="tag">Letterheads</span>
                <span className="tag">Envelopes</span>
                <span className="tag">Pads</span>
              </div>
            </article>
            <article className="card rv span2">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="mono" style={{ fontSize: 13 }}>
                  05 / Tell
                </span>
                <span className="chip" style={{ background: "#00A3E0" }}></span>
              </div>
              <svg
                width="56"
                height="56"
                viewBox="0 0 56 56"
                fill="none"
                stroke="var(--ink)"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M28 14c-6-4-14-4-20-2v32c6-2 14-2 20 2 6-4 14-4 20-2V12c-6-2-14-2-20 2zM28 14v32"></path>
              </svg>
              <h3 className="serif" style={{ margin: 0, fontSize: 36, lineHeight: 1 }}>
                <Link className="category-link" href="/services#tell">
                  Catalogs &amp; Brochures
                </Link>
              </h3>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: "var(--body-copy)" }}>
                Your whole range in a buyer's hands, selling for you when you're not in the room.
              </p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: "auto" }}>
                <span className="tag">Catalogs</span>
                <span className="tag">Brochures</span>
              </div>
            </article>
          </div>
        </section>

        {/* PHARMA SPOTLIGHT */}
        <section
          id="pharma"
          style={{
            background: "var(--navy-deep)",
            color: "var(--paper)",
            padding: "var(--section-space) 0",
          }}
        >
          <div className="wrap split" style={{ display: "flex", gap: 64, alignItems: "center" }}>
            <div
              className="rv"
              style={{
                flex: "1 1 520px",
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                gap: 24,
              }}
            >
              <p className="mono" style={{ margin: 0, fontSize: 13, color: "var(--on-dark-accent)" }}>
                Spotlight · Pharma
              </p>
              <h2
                className="serif"
                style={{ margin: 0, fontSize: "clamp(44px, 5.5vw, 76px)", lineHeight: 1 }}
              >
                From flat dieline to finished carton.
              </h2>
              <p style={{ margin: 0, fontSize: 18, lineHeight: 1.65, color: "var(--on-dark-muted)" }}>
                Send us your artwork and specs. We proof, print, die-cut, fold and pack mono cartons,
                outer cartons, inserts and labels, with colour held steady across every batch and every
                reorder.
              </p>
              <ul
                style={{
                  margin: 0,
                  padding: 0,
                  listStyle: "none",
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  gap: 14,
                  fontSize: 16,
                }}
              >
                <li style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <span
                    style={{ width: 8, height: 8, background: "#00A3E0", borderRadius: "50%" }}
                  ></span>
                  Dieline-accurate cutting
                </li>
                <li style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <span
                    style={{ width: 8, height: 8, background: "#E6007E", borderRadius: "50%" }}
                  ></span>
                  Batch-consistent colour
                </li>
                <li style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <span
                    style={{ width: 8, height: 8, background: "#FFD400", borderRadius: "50%" }}
                  ></span>
                  Inserts folded to fit
                </li>
                <li style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <span
                    style={{ width: 8, height: 8, background: "var(--paper)", borderRadius: "50%" }}
                  ></span>
                  Bulk &amp; repeat runs
                </li>
              </ul>
              <Link
                className="btn btn-light"
                href="/contact?service=pack#form"
                style={{ alignSelf: "flex-start" }}
              >
                Quote a pharma job
              </Link>
            </div>
            <div
              className="rv"
              style={{
                flex: "1 1 560px",
                minWidth: 0,
                display: "flex",
                gap: 40,
                alignItems: "center",
                justifyContent: "center",
                flexWrap: "wrap",
              }}
              aria-hidden="true"
            >
              <figure
                style={{
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                  alignItems: "center",
                }}
              >
                <svg
                  className="dl"
                  width="240"
                  height="300"
                  viewBox="0 0 240 300"
                  fill="none"
                  stroke="var(--paper)"
                  strokeWidth="1.5"
                >
                  <rect x="70" y="60" width="100" height="140" pathLength="1" />
                  <rect x="20" y="60" width="50" height="140" pathLength="1" />
                  <rect x="170" y="60" width="50" height="140" pathLength="1" />
                  <path d="M70 60 L80 15 L160 15 L170 60" pathLength="1" />
                  <path d="M70 200 L80 245 L160 245 L170 200" pathLength="1" />
                  <path d="M220 70 L236 76 L236 184 L220 190" strokeDasharray="4 4"></path>
                </svg>
                <figcaption className="mono" style={{ fontSize: 12, color: "var(--on-dark-muted)" }}>
                  Dieline
                </figcaption>
              </figure>
              <figure
                style={{
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    width: 240,
                    height: 300,
                    perspective: 900,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div className="cube">
                    <div className="face f-front">
                      <span className="mono" style={{ fontSize: 10, color: "var(--ink)" }}>
                        Rx · 10 × 10 tablets
                      </span>
                      <span
                        className="serif"
                        style={{ fontSize: 30, lineHeight: 1, color: "var(--ink)" }}
                      >
                        Your
                        <br />
                        Brand
                      </span>
                      <span
                        style={{
                          height: 6,
                          background:
                            "linear-gradient(90deg, #00A3E0 33%, #E6007E 33% 66%, #FFD400 66%)",
                        }}
                      ></span>
                    </div>
                    <div className="face f-back"></div>
                    <div className="face f-side f-left"></div>
                    <div className="face f-side f-right"></div>
                    <div className="face f-top"></div>
                    <div className="face f-bot"></div>
                  </div>
                </div>
                <figcaption className="mono" style={{ fontSize: 12, color: "var(--on-dark-muted)" }}>
                  Folded carton
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section
          id="process"
          style={{
            background: "var(--navy-raised)",
            color: "var(--paper)",
            padding: "var(--section-space) 0",
          }}
        >
          <div className="wrap">
            <h2
              className="serif rv"
              style={{
                margin: "0 0 64px",
                fontSize: "clamp(44px, 5.5vw, 76px)",
                lineHeight: 1,
                maxWidth: 760,
              }}
            >
              Nothing prints until you say yes.
            </h2>
            <ol className="steps" style={{ margin: 0, padding: 0, listStyle: "none" }}>
              <li className="rail" aria-hidden="true">
                <i />
              </li>
              <li
                className="rv"
                style={{ display: "flex", flexDirection: "column", gap: 14, position: "relative" }}
              >
                <span
                  className="mono"
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    background: "var(--paper)",
                    color: "var(--ink)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 15,
                  }}
                >
                  01
                </span>
                <h3 className="serif" style={{ margin: 0, fontSize: 32 }}>
                  Share
                </h3>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "var(--on-dark-muted)" }}>
                  Send your artwork, size and quantity. No artwork yet? Send the idea.
                </p>
              </li>
              <li
                className="rv"
                style={{ display: "flex", flexDirection: "column", gap: 14, position: "relative" }}
              >
                <span
                  className="mono"
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    background: "#00A3E0",
                    color: "var(--ink)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 15,
                  }}
                >
                  02
                </span>
                <h3 className="serif" style={{ margin: 0, fontSize: 32 }}>
                  Proof
                </h3>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "var(--on-dark-muted)" }}>
                  You get a proof to check. We change it until it's right.
                </p>
              </li>
              <li
                className="rv"
                style={{ display: "flex", flexDirection: "column", gap: 14, position: "relative" }}
              >
                <span
                  className="mono"
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    background: "#E6007E",
                    color: "var(--ink)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 15,
                  }}
                >
                  03
                </span>
                <h3 className="serif" style={{ margin: 0, fontSize: 32 }}>
                  Print
                </h3>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "var(--on-dark-muted)" }}>
                  On the press, with colour checked against your approved proof.
                </p>
              </li>
              <li
                className="rv"
                style={{ display: "flex", flexDirection: "column", gap: 14, position: "relative" }}
              >
                <span
                  className="mono"
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    background: "#FFD400",
                    color: "var(--ink)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 15,
                  }}
                >
                  04
                </span>
                <h3 className="serif" style={{ margin: 0, fontSize: 32 }}>
                  Finish
                </h3>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "var(--on-dark-muted)" }}>
                  Cutting, folding, lamination, foil or UV, whatever the job needs.
                </p>
              </li>
              <li
                className="rv"
                style={{ display: "flex", flexDirection: "column", gap: 14, position: "relative" }}
              >
                <span
                  className="mono"
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    background: "var(--paper)",
                    color: "var(--ink)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 15,
                  }}
                >
                  05
                </span>
                <h3 className="serif" style={{ margin: 0, fontSize: 32 }}>
                  Deliver
                </h3>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "var(--on-dark-muted)" }}>
                  Counted, packed and dispatched to your door.
                </p>
              </li>
            </ol>
          </div>
        </section>

        {/* FINISHES */}
        <section
          id="finishes"
          className="wrap"
          style={{ paddingTop: "var(--section-space)", paddingBottom: "var(--section-space)" }}
        >
          <div
            className="rv split"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 32,
              marginBottom: 48,
            }}
          >
            <h2
              className="serif"
              style={{ margin: 0, fontSize: "clamp(44px, 5.5vw, 76px)", lineHeight: 1 }}
            >
              The finish is what people feel.
            </h2>
            <p
              style={{
                margin: 0,
                maxWidth: 340,
                fontSize: 17,
                lineHeight: 1.6,
                color: "var(--body-copy)",
              }}
            >
              Add the detail that makes someone run a thumb over the box twice.
            </p>
          </div>
          <div className="fins">
            <div className="fin foil rv">
              <h3 className="serif" style={{ margin: 0, fontSize: 34, color: "#2A1F06" }}>
                Foil stamping
              </h3>
              <p style={{ margin: "6px 0 0", fontSize: 15, color: "#2A1F06" }}>
                Gold, silver or rose foil that catches the light.
              </p>
            </div>
            <div className="fin uv rv">
              <div className="dots"></div>
              <h3
                className="serif"
                style={{ margin: 0, fontSize: 34, color: "var(--paper)", position: "relative" }}
              >
                Spot UV
              </h3>
              <p
                style={{
                  margin: "6px 0 0",
                  fontSize: 15,
                  color: "var(--on-dark-muted)",
                  position: "relative",
                }}
              >
                Gloss on matte. Shine exactly where you want it.
              </p>
            </div>
            <div className="fin emb rv">
              <h3
                className="serif"
                style={{
                  margin: 0,
                  fontSize: 34,
                  color: "var(--ink)",
                  textShadow: "1px 1px 0 #fff, -1px -1px 0 rgba(0,0,0,.18)",
                }}
              >
                Embossing
              </h3>
              <p style={{ margin: "6px 0 0", fontSize: 15, color: "var(--body-copy)" }}>
                Raised logos and type you can feel.
              </p>
            </div>
            <div className="fin lam rv">
              <h3 className="serif" style={{ margin: 0, fontSize: 34, color: "#0B2A36" }}>
                Lamination
              </h3>
              <p style={{ margin: "6px 0 0", fontSize: 15, color: "#0B2A36" }}>
                Matte or gloss, for boxes and menus that see a lot of hands.
              </p>
            </div>
          </div>
        </section>

        {/* ABOUT / NUMBERS */}
        <section
          id="about"
          style={{ borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}
        >
          <div
            className="wrap split"
            style={{
              display: "flex",
              gap: 48,
              paddingTop: "var(--medium-space)",
              paddingBottom: "var(--medium-space)",
              alignItems: "flex-start",
            }}
          >
            <div
              className="rv"
              style={{
                flex: "1 1 480px",
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              <p className="mono" style={{ margin: 0, fontSize: 13, color: "var(--muted)" }}>
                About Vishal Graphics
              </p>
              <p
                className="serif"
                style={{ margin: 0, fontSize: "clamp(30px, 3.4vw, 44px)", lineHeight: 1.15 }}
              >
                A print and packaging press for pharma brands, restaurants and clinics that need the
                reorder to look just like the first order.
              </p>
            </div>
            <div
              className="rv"
              style={{
                flex: "1 1 480px",
                minWidth: 0,
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: "32px 24px",
              }}
            >
              <div>
                <p className="serif" style={{ margin: 0, fontSize: 64, lineHeight: 1 }}>
                  Proof
                </p>
                <p style={{ margin: "6px 0 0", color: "var(--muted)" }}>See the proof before printing</p>
              </div>
              <div>
                <p className="serif" style={{ margin: 0, fontSize: 64, lineHeight: 1 }}>
                  Colour
                </p>
                <p style={{ margin: "6px 0 0", color: "var(--muted)" }}>Checked on every run</p>
              </div>
              <div>
                <p className="serif" style={{ margin: 0, fontSize: 64, lineHeight: 1 }}>
                  Bulk
                </p>
                <p style={{ margin: "6px 0 0", color: "var(--muted)" }}>Built for repeat orders</p>
              </div>
              <div>
                <p className="serif" style={{ margin: 0, fontSize: 64, lineHeight: 1 }}>
                  Finish
                </p>
                <p style={{ margin: "6px 0 0", color: "var(--muted)" }}>
                  Foil, UV, embossing &amp; more
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* QUOTE */}
        <section
          id="quote"
          className="wrap"
          style={{ paddingTop: "var(--section-space)", paddingBottom: "var(--section-space)" }}
        >
          <div
            className="rv split"
            style={{
              display: "flex",
              gap: 56,
              background: "var(--navy-deep)",
              color: "var(--paper)",
              borderRadius: 28,
              padding: "clamp(32px, 5vw, 72px)",
            }}
          >
            <div
              style={{
                flex: "1 1 420px",
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                gap: 22,
              }}
            >
              <h2
                className="serif"
                style={{ margin: 0, fontSize: "clamp(44px, 5.5vw, 76px)", lineHeight: 1 }}
              >
                Got artwork? Let's put it on paper.
              </h2>
              <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6, color: "var(--on-dark-muted)" }}>
                Tell us what you need and we’ll follow up with pricing and the next steps for your proof.
              </p>
              <ArtworkLink />
            </div>
            <QuoteForm compact />
          </div>
        </section>
      </main>
      <SiteFooter home />
    </>
  );
}
