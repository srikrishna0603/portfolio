"use client";
import React from "react";
import FadeIn from "../shared/FadeIn";

const items = [
  {
    num: "01",
    name: "Backend & Systems Engineering",
    desc: "Architecting RESTful APIs and backend services with Python and FastAPI — focused on clean data pipelines, connection handling, and reliable, maintainable systems.",
  },
  {
    num: "02",
    name: "Computer Vision & Applied AI",
    desc: "Building end-to-end object detection and inspection pipelines with YOLOv8 & YOLOv11 — from dataset annotation and training to edge deployment — as a technical differentiator on top of core engineering work.",
  },
  {
    num: "03",
    name: "ShieldGraph — Vulnerability Blast Radius Analyzer",
    desc: "Models microservices, dependencies, and CVEs as a property graph (Neo4j/Cypher) to trace multi-hop vulnerability exposure and compute remediation paths. Backend in FastAPI, frontend in React.",
  },
  {
    num: "04",
    name: "3D Web",
    desc: "Built with Next.js, TypeScript, Tailwind, and React Three Fiber for an interactive 3D hero scene.",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative bg-white text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-12 py-20 sm:py-24 md:py-32 z-10"
    >
      <div className="max-w-5xl mx-auto">
        <FadeIn delay={0} y={40} duration={0.8} className="text-center mb-16 sm:mb-20 md:mb-28">
          <h2
            className="font-black uppercase tracking-tight leading-none text-[#0C0C0C]"
            style={{ fontSize: "clamp(2.8rem, 11vw, 150px)" }}
          >
            What I Build
          </h2>
        </FadeIn>

        <div className="flex flex-col">
          {items.map((item, idx) => (
            <FadeIn key={item.num} delay={idx * 0.08} y={30} duration={0.7}>
              <div className="flex flex-col md:flex-row md:items-center justify-between py-8 sm:py-10 md:py-12 border-b border-[#0C0C0C]/15 gap-4 md:gap-8 group transition-colors duration-300 hover:bg-black/[0.02] px-2 sm:px-4 rounded-xl">
                {/* Number */}
                <div
                  className="font-black text-[#0C0C0C] leading-none select-none flex-shrink-0"
                  style={{ fontSize: "clamp(2.8rem, 8vw, 110px)" }}
                >
                  {item.num}
                </div>

                {/* Content */}
                <div className="flex flex-col gap-2 max-w-2xl">
                  <h3
                    className="font-semibold uppercase tracking-tight text-[#0C0C0C]"
                    style={{ fontSize: "clamp(1.15rem, 2.2vw, 1.85rem)" }}
                  >
                    {item.name}
                  </h3>
                  <p
                    className="font-normal text-[#0C0C0C]/65 leading-relaxed"
                    style={{ fontSize: "clamp(0.85rem, 1.4vw, 1.15rem)" }}
                  >
                    {item.desc}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
