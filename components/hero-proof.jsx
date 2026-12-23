import { BrandLogo } from "@/components/brand-logo";

const inks = ["#00a3e0", "#e6007e", "#ffd400", "#111820"];

export function PrintScale() {
  return (
    <div className="print-scale" aria-hidden="true">
      {inks.map((colour) => (
        <span key={colour} style={{ backgroundColor: colour }} />
      ))}
    </div>
  );
}

export function HeroProof() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="hero-art-canvas">
        <div className="sheet">
          <span className="crop crop-tl" />
          <span className="crop crop-tr" />
          <span className="crop crop-bl" />
          <span className="crop crop-br" />
          <span className="mono proof-heading">Vishal Graphics · Press proof</span>
          <div className="proof-grid">
            <BrandLogo className="proof-logo" alt="" sizes="(max-width: 560px) 320px, 420px" />
          </div>
          <div className="proof-colours">
            {inks.map((colour) => (
              <span key={colour} style={{ backgroundColor: colour }} />
            ))}
          </div>
          <span className="mono proof-caption">Sheet 01 · 4/0 CMYK · Approved</span>
        </div>
        <div className="float proof-card">
          <span className="serif">Vishal Graphics</span>
          <span className="mono">Business card · Gold foil</span>
        </div>
        <div className="float proof-kraft">
          <span className="serif">Pizza</span>
          <span className="mono">Pizza box · Kraft</span>
        </div>
        <div className="float mono proof-label">Label · 50 × 25 mm</div>
        <div className="badge">
          <svg className="ring" viewBox="0 0 132 132">
            <defs>
              <path id="vpc" d="M66 66m-50 0a50 50 0 1 1 100 0a50 50 0 1 1-100 0" />
            </defs>
            <text
              fontFamily="JetBrains Mono Variable, monospace"
              fontSize="10.5"
              letterSpacing="2.6"
              fill="white"
            >
              <textPath href="#vpc">PROOF FIRST • PRINT RIGHT • ON TIME •</textPath>
            </text>
          </svg>
          <svg
            width="34"
            height="34"
            viewBox="0 0 28 28"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <circle cx="14" cy="14" r="8" />
            <path d="M14 0v28M0 14h28" />
          </svg>
        </div>
      </div>
    </div>
  );
}
