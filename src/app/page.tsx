import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Achievements from "@/components/Achievements";
import Education from "@/components/Education";
import Profiles from "@/components/Profiles";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CommandPalette from "@/components/CommandPalette";
import { CustomCursor, ScrollProgress, BackToTop } from "@/components/Chrome";
import WarpBackgroundLoader from "@/components/WarpBackgroundLoader";

export default function Home() {
  return (
    <>
      {/* atmosphere */}
      <div className="backdrop" />
      <div className="aurora a1" />
      <div className="aurora a2" />
      <WarpBackgroundLoader />
      <div className="grid-overlay" />

      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <CommandPalette />

      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
        <Education />
        <Profiles />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
