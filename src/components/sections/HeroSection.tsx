"use client";
import React from "react";
import Image from "next/image";
import FadeIn from "../shared/FadeIn";
import Magnet from "../shared/Magnet";
import ContactButton from "../shared/ContactButton";
import { person } from "@/lib/data";

export default function HeroSection() {
  return (
    <section className="relative h-screen min-h-[640px] max-h-[1080px] flex flex-col justify-between overflow-x-clip bg-[#0C0C0C]">
      {/* 1. Navbar */}
      <FadeIn y={-20} duration={0.6} className="z-20">
        <nav className="w-full flex items-center justify-between px-6 sm:px-8 md:px-12 pt-6 md:pt-8 text-[#D7E2EA] font-medium uppercase tracking-wider text-xs sm:text-base md:text-lg lg:text-[1.35rem]">
          <a href="#about" className="hover:opacity-70 transition-opacity duration-200">
            About
          </a>
          <a href="#experience" className="hover:opacity-70 transition-opacity duration-200">
            Experience
          </a>
          <a href="#projects" className="hover:opacity-70 transition-opacity duration-200">
            Projects
          </a>
          <a href="#services" className="hover:opacity-70 transition-opacity duration-200">
            Domains
          </a>
          <a href="#contact" className="hover:opacity-70 transition-opacity duration-200">
            Contact
          </a>
        </nav>
      </FadeIn>

      {/* 2. Hero Heading */}
      <div className="w-full overflow-hidden text-center select-none pointer-events-none mt-4 sm:mt-2 md:-mt-4">
        <FadeIn delay={0.15} y={40} duration={0.8}>
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-[13.5vw] sm:text-[14.5vw] md:text-[15.5vw] lg:text-[17vw]">
            Hi, i&apos;m sowri
          </h1>
        </FadeIn>
      </div>

      {/* 3. Centered Magnetic Hero Portrait Cutout */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 w-[260px] sm:w-[340px] md:w-[420px] lg:w-[460px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 pointer-events-auto">
        <FadeIn delay={0.6} y={30} duration={0.9}>
          <Magnet padding={150} strength={3}>
            <div className="relative w-full aspect-[2/3] max-h-[75vh] flex items-end justify-center">
              <Image
                src="/sowri-portrait.png"
                alt={person.name}
                width={700}
                height={1000}
                priority
                className="w-full h-auto object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.9)] select-none pointer-events-none"
              />
            </div>
          </Magnet>
        </FadeIn>
      </div>

      {/* 4. Bottom Bar */}
      <div className="relative z-20 flex justify-between items-end px-6 sm:px-8 md:px-12 pb-7 sm:pb-8 md:pb-10">
        <FadeIn delay={0.35} y={20} duration={0.7}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[280px]"
            style={{ fontSize: "clamp(0.75rem, 1.25vw, 1.35rem)" }}
          >
            A software developer driven by crafting striking and high-performance systems
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20} duration={0.7}>
          <ContactButton label="Contact Me" href={`mailto:${person.email}`} />
        </FadeIn>
      </div>
    </section>
  );
}
