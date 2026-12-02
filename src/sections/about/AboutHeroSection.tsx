
import React from "react";

export default function AboutHeroSection() {
  return (
    <section className="ah dk about-hero">
      <div className="ah-atmosphere" aria-hidden="true">
        <span className="ah-orbit ah-orbit-one" />
        <span className="ah-orbit ah-orbit-two" />
        <span className="ah-glow ah-glow-one" />
        <span className="ah-glow ah-glow-two" />
        <span className="ah-particle ah-particle-one" />
        <span className="ah-particle ah-particle-two" />
        <span className="ah-particle ah-particle-three" />
      </div>

      <div className="wrap ag about-hero-content">
        <div className="about-hero-copy">
          <span className="eb about-eyebrow">Who are we</span>

          <p className="words about-headline" id="wd">
            <span>Everybody</span>{" "}
            <span>loves</span>{" "}
            <span>a</span>{" "}
            <span>good</span>{" "}
            <span>story,</span>{" "}
            <span>and</span>{" "}
            <span>we</span>{" "}
            <span>love</span>{" "}
            <span>to</span>{" "}
            <span className="hl">build</span>{" "}
            <span className="hl">them.</span>
          </p>

          <p className="lead about-description">
            We're a creative studio specializing in brand strategy and digital
            creation, building close working relationships with our clients
            and creating meaningful digital experiences.
          </p>

          <div className="about-hero-note">
            <span className="about-note-line" />
            <span>Independent thinking. Meaningful creation.</span>
          </div>
        </div>

        <div className="about-visual">
          <div className="about-image-orbit" aria-hidden="true" />

          <img
           src="/public/assets/about-studio-3.png"
           alt="Creative studio workspace"
           className="about-hero-image"
          />

          <span className="about-image-index">01 / CREATIVE STUDIO</span>
          <span className="about-image-star" aria-hidden="true">✳</span>
        </div>
      </div>
    </section>
  );
}
