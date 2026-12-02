
import React, { type CSSProperties } from "react";

export default function AboutCTASection() {
  return (
    <section className="cta dk">
      <h2 className="rv">
        Let's
        <em> build </em>
        something meaningful.
      </h2>

      <a
        className="btn rv"
        data-s="contact"
        href="#contact"
        style={{ "--d": "0.15s" } as CSSProperties}
      >
        Start a project

        <svg
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          viewBox="0 0 24 24"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </a>
    </section>
  );
}
