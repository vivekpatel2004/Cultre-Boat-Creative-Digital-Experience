
import React from "react";
import HeroSection from "./sections/home/HeroSection";
import StatsStrip from "./sections/home/StatsStrip";
import ServicesMarquee from "./sections/home/ServicesMarquee";
import ServicesSection from "./sections/home/ServicesSection";
import WorkSection from "./sections/home/WorkSection";
import ProcessSection from "./sections/home/ProcessSection";
import HomeCTASection from "./sections/home/HomeCTASection";

import siteImages from "./data/siteImages";


export default function HomePage() {
  return (
    <main id="home" className="page">
      <HeroSection images={siteImages.hero} />
      <StatsStrip />
      <ServicesMarquee />
      <ServicesSection />
      <WorkSection projects={siteImages.work} />
      <ProcessSection />
      <HomeCTASection />
    </main>
  );
}
