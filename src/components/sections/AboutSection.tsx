"use client";
import React from "react";
import Image from "next/image";
import FadeIn from "../shared/FadeIn";
import AnimatedText from "../shared/AnimatedText";
import ContactButton from "../shared/ContactButton";
import { person } from "@/lib/data";

export default function AboutSection() {
  const bioText =
    "I'm N. Sri Krishna Sowri, an ECE undergraduate at CBIT and Software Development Intern at CES Neosilica. I architect scalable backend systems with Python & FastAPI, model cybersecurity networks with CognoDB graph databases, and engineer industrial computer vision pipelines with YOLO. Let's build something incredible together!";

  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col justify-center items-center px-5 sm:px-8 md:px-12 py-24 sm:py-32 bg-[#0C0C0C] overflow-hidden text-center select-none"
    >
      {/* Decorative 3D Floating Assets in 4 Corners */}
      {/* 1. Top Left - Moon */}
      <div className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[110px] sm:w-[150px] md:w-[200px] pointer-events-none z-10">
        <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
          <Image
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
            alt="3D Moon icon"
            width={300}
            height={300}
            className="w-full h-auto object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)]"
            unoptimized
          />
        </FadeIn>
      </div>

      {/* 2. Bottom Left - 3D Cube Object */}
      <div className="absolute bottom-[6%] left-[3%] sm:left-[5%] md:left-[8%] w-[90px] sm:w-[130px] md:w-[170px] pointer-events-none z-10">
        <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
          <Image
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
            alt="3D object"
            width={300}
            height={300}
            className="w-full h-auto object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)]"
            unoptimized
          />
        </FadeIn>
      </div>

      {/* 3. Top Right - Lego Icon */}
      <div className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[110px] sm:w-[150px] md:w-[200px] pointer-events-none z-10">
        <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
          <Image
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
            alt="3D Lego icon"
            width={300}
            height={300}
            className="w-full h-auto object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)]"
            unoptimized
          />
        </FadeIn>
      </div>

      {/* 4. Bottom Right - 3D Group */}
      <div className="absolute bottom-[6%] right-[3%] sm:right-[5%] md:right-[8%] w-[120px] sm:w-[160px] md:w-[210px] pointer-events-none z-10">
        <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
          <Image
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
            alt="3D Group object"
            width={300}
            height={300}
            className="w-full h-auto object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)]"
            unoptimized
          />
        </FadeIn>
      </div>

      {/* Center Content Container */}
      <div className="relative z-20 max-w-4xl flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
        <FadeIn delay={0} y={40} duration={0.8}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: "clamp(3rem, 11vw, 150px)" }}
          >
            About Me
          </h2>
        </FadeIn>

        {/* Character-by-Character Scroll-Revealed Bio */}
        <div className="max-w-[620px] px-4">
          <AnimatedText
            text={bioText}
            className="text-[#D7E2EA] font-medium leading-relaxed"
          />
        </div>

        {/* Stats Row */}
        <FadeIn delay={0.3} y={20} duration={0.7} className="w-full">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto pt-4 border-t border-white/10">
            <div className="p-3">
              <div className="text-2xl sm:text-3xl font-black text-white">7.2</div>
              <div className="text-xs uppercase tracking-wider text-slate-400 mt-1">CGPA / 10</div>
            </div>
            <div className="p-3">
              <div className="text-2xl sm:text-3xl font-black text-cyan-400">2</div>
              <div className="text-xs uppercase tracking-wider text-slate-400 mt-1">Live Systems</div>
            </div>
            <div className="p-3">
              <div className="text-2xl sm:text-3xl font-black text-purple-400">2</div>
              <div className="text-xs uppercase tracking-wider text-slate-400 mt-1">YOLO CV Models</div>
            </div>
            <div className="p-3">
              <div className="text-2xl sm:text-3xl font-black text-amber-400">2027</div>
              <div className="text-xs uppercase tracking-wider text-slate-400 mt-1">Graduation</div>
            </div>
          </div>
        </FadeIn>

        {/* Contact CTA */}
        <FadeIn delay={0.4} y={20} duration={0.7}>
          <ContactButton label="Let's Connect" href={`mailto:${person.email}`} />
        </FadeIn>
      </div>
    </section>
  );
}
