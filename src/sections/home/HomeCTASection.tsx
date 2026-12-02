
import React, { type CSSProperties } from "react";

export default function HomeCTASection() {
  return (
    <section className="cta dk" aria-label="Start a creative project">
      <span className="eb rv">
        YOUR NEXT CHAPTER STARTS HERE
      </span>

      <h2 className="rv" style={{ "--d": "0.1s" } as CSSProperties}>
        Ready to make
        <em> something matter?</em>
      </h2>

      <a
        className="btn rv"
        data-s="contact"
        href="#contact"
        style={{ "--d": "0.2s" } as CSSProperties}
        aria-label="Start a conversation with Cultre Boat"
      >
        Let&rsquo;s talk
        <svg
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          viewBox="0 0 24 24"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </a>

      <a
        className="btn o rv"
        href="#about"
        style={{ "--d": "0.3s" } as CSSProperties}
      >
        Meet the crew
      </a>
    </section>
  );
}
