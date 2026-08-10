"use client";
import React from "react";
import FadeIn from "../shared/FadeIn";
import { experience } from "@/lib/data";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative bg-[#0C0C0C] text-[#D7E2EA] px-5 sm:px-8 md:px-12 py-20 sm:py-28 z-20 border-t border-white/10"
    >
      <div className="max-w-5xl mx-auto">
        <FadeIn delay={0} y={30} duration={0.7} className="mb-12 sm:mb-16">
          <span className="text-xs uppercase tracking-widest text-cyan-400 font-mono block mb-2">
            0x02 · Experience
          </span>
          <h2
            className="hero-heading font-black uppercase tracking-tight leading-none"
            style={{ fontSize: "clamp(2.5rem, 8vw, 110px)" }}
          >
            Where I&apos;m building.
          </h2>
        </FadeIn>

        {experience.map((exp, idx) => (
          <FadeIn key={exp.org} delay={0.15 * (idx + 1)} y={30} duration={0.8}>
            <div className="relative pl-6 sm:pl-8 border-l-2 border-cyan-500/40 py-2">
              {/* Glowing Pulse Dot */}
              <div className="absolute -left-[9px] top-3 w-4 h-4 rounded-full bg-cyan-500 shadow-[0_0_12px_#38bdf8] border-2 border-[#0C0C0C]" />

              {/* Tagline */}
              <span className="text-xs uppercase tracking-widest font-mono text-cyan-400 block mb-2 font-medium">
                {exp.when}
              </span>

              {/* Org & Role */}
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white uppercase tracking-tight mb-1">
                {exp.org}
              </h3>
              <h4 className="text-sm sm:text-base font-mono text-[#D7E2EA]/70 mb-6">
                {exp.role}
              </h4>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-2 mb-8">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono px-3 py-1 rounded-md bg-white/5 border border-white/10 text-cyan-300"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Bullet Points */}
              <ul className="space-y-4 text-sm sm:text-base text-[#D7E2EA]/85 leading-relaxed max-w-4xl">
                {exp.points.map((pt, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-3">
                    <span className="text-cyan-400 font-mono mt-1 font-bold">›</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
