"use client";
import React from "react";
import FadeIn from "../shared/FadeIn";
import { toolkit } from "@/lib/data";

export default function ToolkitSection() {
  return (
    <section
      id="skills"
      className="relative bg-[#0C0C0C] text-[#D7E2EA] px-5 sm:px-8 md:px-12 py-20 sm:py-28 z-20 border-t border-white/10"
    >
      <div className="max-w-5xl mx-auto">
        <FadeIn delay={0} y={30} duration={0.7} className="mb-12 sm:mb-16">
          <span className="text-xs uppercase tracking-widest text-cyan-400 font-mono block mb-2">
            0x04 · Skills
          </span>
          <h2
            className="hero-heading font-black uppercase tracking-tight leading-none"
            style={{ fontSize: "clamp(2.5rem, 8vw, 110px)" }}
          >
            The toolkit.
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-14">
          {toolkit.map((cat, idx) => (
            <FadeIn key={cat.category} delay={idx * 0.1} y={30} duration={0.7}>
              <div className="flex flex-col gap-4">
                <span className="text-xs sm:text-sm font-mono text-cyan-400 tracking-wider font-semibold">
                  {cat.category}
                </span>

                <div className="flex flex-col divide-y divide-white/10 border-y border-white/10">
                  {cat.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex justify-between items-center py-3.5 group hover:bg-white/[0.02] px-2 rounded transition-colors"
                    >
                      <span className="text-base sm:text-lg font-medium text-white group-hover:text-cyan-300 transition-colors">
                        {item.name}
                      </span>
                      <span className="text-xs sm:text-sm font-mono text-[#D7E2EA]/60 uppercase tracking-wider">
                        {item.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
