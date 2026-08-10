"use client";
import React from "react";
import Image from "next/image";
import { GraduationCap, Briefcase, Target, Award } from "lucide-react";
import FadeIn from "../shared/FadeIn";
import AnimatedText from "../shared/AnimatedText";
import ContactButton from "../shared/ContactButton";
import { person, stats, aboutFacts, strengths } from "@/lib/data";

const factIcons = {
  graduation: GraduationCap,
  briefcase: Briefcase,
  target: Target,
  award: Award,
};

export default function AboutSection() {
  const bioText =
    "I'm N. Sri Krishna Sowri, a Software Engineer and final-year Electronics & Communication Engineering undergraduate at CBIT, Hyderabad. I'm currently a paid Software Development Intern at CES Neosilica, where I build backend systems and APIs with Python & FastAPI. I also engineer computer vision pipelines with YOLOv8 & YOLOv11 — from dataset annotation to edge deployment — as a technical differentiator alongside core backend work. Let's build something incredible together!";

  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col justify-center items-center px-5 sm:px-8 md:px-12 py-24 sm:py-32 bg-[#0C0C0C] overflow-hidden text-center select-none"
    >
      {/* 4 Floating 3D Assets */}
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

      {/* Main Content */}
      <div className="relative z-20 max-w-5xl flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
        <FadeIn delay={0} y={40} duration={0.8}>
          <span className="text-xs uppercase tracking-widest text-cyan-400 font-mono block mb-2">
            0x01 · About
          </span>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: "clamp(3rem, 11vw, 150px)" }}
          >
            About Me
          </h2>
        </FadeIn>

        {/* Larger Font Bio Reveal */}
        <div className="max-w-[760px] px-4">
          <AnimatedText
            text={bioText}
            className="text-[#D7E2EA] text-lg sm:text-xl md:text-2xl font-light leading-relaxed"
          />
        </div>

        {/* Stats Row with CGPA 7.5 */}
        <FadeIn delay={0.2} y={20} duration={0.7} className="w-full">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto pt-6 border-t border-white/10">
            {stats.map((s) => (
              <div key={s.label} className="p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                <div className="text-3xl sm:text-4xl font-black text-white">{s.value}</div>
                <div className="text-xs uppercase tracking-wider text-cyan-400 font-medium mt-1">{s.label}</div>
                <div className="text-[11px] text-[#D7E2EA]/50">{s.sub}</div>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Facts & Recognition Grid */}
        <FadeIn delay={0.3} y={20} duration={0.7} className="w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto text-left">
            {aboutFacts.map((fact) => {
              const Icon = factIcons[fact.icon as keyof typeof factIcons] || Award;
              return (
                <div
                  key={fact.title}
                  className="flex items-start gap-4 p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-cyan-500/40 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center flex-shrink-0">
                    <Icon size={18} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white uppercase tracking-wider">{fact.title}</h4>
                    <p className="text-xs sm:text-sm text-[#D7E2EA]/75 mt-1 leading-relaxed">{fact.body}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </FadeIn>

        {/* Strengths Pills */}
        <FadeIn delay={0.35} y={20} duration={0.7}>
          <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
            {strengths.map((st) => (
              <span
                key={st}
                className="text-xs font-mono px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#D7E2EA]/90"
              >
                {st}
              </span>
            ))}
          </div>
        </FadeIn>

        {/* CTA */}
        <FadeIn delay={0.4} y={20} duration={0.7}>
          <ContactButton label="Let's Connect" href={`mailto:${person.email}`} />
        </FadeIn>
      </div>
    </section>
  );
}
