"use client";
import React from "react";
import FadeIn from "../shared/FadeIn";

const services = [
  {
    num: "01",
    name: "Backend & Systems Engineering",
    desc: "Architecting high-concurrency RESTful microservices and data pipelines with Python and FastAPI, focusing on low latency, connection pooling, and robust fault-tolerance.",
  },
  {
    num: "02",
    name: "Graph Databases & openCypher",
    desc: "Modeling complex interconnected property graphs in CognoDB Cloud and Neo4j via the Bolt 5.0 protocol to execute variable-depth multi-hop path and blast-radius traversals.",
  },
  {
    num: "03",
    name: "Computer Vision & Deep Learning",
    desc: "Developing end-to-end industrial object detection and anomaly inspection workflows with YOLOv8 & YOLOv11 — from precision dataset annotation to edge model inference.",
  },
  {
    num: "04",
    name: "Cybersecurity & AppSec",
    desc: "Engineering automated Software Supply Chain & SBOM blast radius analyzers and SHA-256 cryptographic verification systems to identify and patch critical zero-day CVE vulnerabilities.",
  },
  {
    num: "05",
    name: "3D Web & Interactive Frontend",
    desc: "Building immersive WebGL graph visualizers and responsive interfaces with React, Next.js, Three.js, and Tailwind CSS to make deep technical data intuitive and interactive.",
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
            Services
          </h2>
        </FadeIn>

        <div className="flex flex-col">
          {services.map((item, idx) => (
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
