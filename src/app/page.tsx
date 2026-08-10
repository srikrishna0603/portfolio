import React from "react";
import HeroSection from "@/components/sections/HeroSection";
import MarqueeSection from "@/components/sections/MarqueeSection";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import FooterSection from "@/components/sections/FooterSection";

export default function Home() {
  return (
    <main className="w-full bg-[#0C0C0C] min-h-screen text-[#D7E2EA] overflow-x-clip selection:bg-cyan-500 selection:text-black">
      {/* 1. HERO SECTION */}
      <HeroSection />

      {/* 2. MARQUEE SECTION */}
      <MarqueeSection />

      {/* 3. ABOUT SECTION */}
      <AboutSection />

      {/* 4. SERVICES / DOMAINS SECTION */}
      <ServicesSection />

      {/* 5. PROJECTS SECTION (STICKY STACKING CARDS) */}
      <ProjectsSection />

      {/* 6. FOOTER & CONTACT SECTION */}
      <FooterSection />
    </main>
  );
}
