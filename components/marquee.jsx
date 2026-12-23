"use client";

import { Fragment, useState } from "react";

const products = [
  "Mono cartons",
  "Pizza boxes",
  "Letterheads",
  "Inserts",
  "Menus",
  "Cake boxes",
  "Labels",
  "Patient files",
  "Catalogs",
];
const colours = ["#ffd400", "#00a3e0", "#e6007e"];

export function Marquee() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="marquee">
      <div className="marq serif" aria-hidden="true">
        {[...products, ...products].map((product, index) => (
          <Fragment key={index}>
            <span>{product}</span>
            <span style={{ color: colours[index % colours.length] }}>✦</span>
          </Fragment>
        ))}
      </div>
      <button
        className="motion-toggle"
        type="button"
        aria-label="Pause page animations"
        aria-pressed={paused}
        onClick={() => setPaused(!paused)}
      >
        <svg
          width="17"
          height="17"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d={paused ? "M7 4l9 6-9 6z" : "M7 5v10m6-10v10"} />
        </svg>
      </button>
    </div>
  );
}
