
import React, { type CSSProperties } from "react";
import type { SiteImage } from "../../data/siteImages";

type HeroSectionProps = {
  images: SiteImage[];
};

export default function HeroSection({ images }: HeroSectionProps) {
  return (
    <section
      aria-label="Cultre Boat highlights"
      aria-roledescription="carousel"
      className="hero"
      id="hero"
      style={{ padding: "0" } as CSSProperties}
    >
      {images.map((image, index) => (
        <div key={image.src} className={`sl ${index === 0 ? "on" : ""}`}>
          <div
            className={`bgi I${index + 1}`}
            role="img"
            aria-label={image.alt}
            style={{
              backgroundImage: `url("${image.src}")`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        </div>
      ))}

      <div className="wrap hc">
        <div className="st on">
          <span className="kk">01 · Brand strategy</span>
          <h1>
            We build
            <em>stories</em>
            brands live in.
          </h1>
          <p>
            A creative studio shaping brands into stories people remember.
          </p>
        </div>

        <div className="st">
          <span className="kk">02 · Partnership</span>
          <h1>
            Close to every
            <em>client.</em>
          </h1>
          <p>
            We work side by side to shape meaningful digital experiences.
          </p>
        </div>

        <div className="st">
          <span className="kk">03 · Design · PR · Social</span>
          <h1>
            One crew.
            <em>Every</em>
            screen.
          </h1>
          <p>
            Marketers, writers, thinkers and designers in one conversation.
          </p>
        </div>
      </div>

      <div className="hb">
        <div className="wrap">
          <div className="bt">
            <a className="btn" data-s="contact" href="#contact">
              Start a project
              <svg fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a className="btn o" data-s="services" href="#home">
              Our services
            </a>
          </div>

          <div className="ctl">
            <span className="cnt">
              <b id="ci">01</b> / 03
            </span>

            <div className="ths">
              {images.map((image, index) => (
                <button
                  key={image.src}
                  aria-label={`Slide ${index + 1}`}
                  className={`th ${index === 0 ? "on" : ""}`}
                  type="button"
                >
                  <i />
                </button>
              ))}
            </div>

            <button aria-label="Previous slide" className="ar" id="hp" type="button">
              &larr;
            </button>
            <button aria-label="Next slide" className="ar" id="hn" type="button">
              &rarr;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
