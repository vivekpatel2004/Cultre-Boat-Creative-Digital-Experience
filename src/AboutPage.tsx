import React, { type CSSProperties } from "react";
import AboutHeroSection from "./sections/about/AboutHeroSection";
import CrewSection from "./sections/about/CrewSection";
import ValuesSection from "./sections/about/ValuesSection";
import FAQSection from "./sections/about/FAQSection";
import AboutCTASection from "./sections/about/AboutCTASection";

export default function AboutPage() {
  return (
    <main id="about" className="page">
      <AboutHeroSection />
      <CrewSection />
      <ValuesSection />
      <FAQSection />
      <AboutCTASection />
    </main>
  );
}
