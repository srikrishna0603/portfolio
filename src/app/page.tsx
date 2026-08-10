import React from "react";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ServicesSection from "@/components/sections/ServicesSection";
import ToolkitSection from "@/components/sections/ToolkitSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import FooterSection from "@/components/sections/FooterSection";

export default function Home() {
  return (
    <main className="w-full bg-[#0C0C0C] min-h-screen text-[#D7E2EA] overflow-x-clip selection:bg-cyan-500 selection:text-black">
      {/* 1. HERO SECTION */}
      <HeroSection />

      {/* 2. ABOUT SECTION */}
      <AboutSection />

      {/* 3. EXPERIENCE SECTION */}
      <ExperienceSection />

      {/* 4. SERVICES / DOMAINS SECTION (WHITE CONTRAST) */}
      <ServicesSection />

      {/* 5. TOOLKIT & SKILLS */}
      <ToolkitSection />

      {/* 6. PROJECTS SECTION (STICKY STACKING CARDS) */}
      <ProjectsSection />

      {/* 7. FOOTER & CONTACT */}
      <FooterSection />
    </main>
  );
}
