"use client";
import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import FadeIn from "../shared/FadeIn";
import LiveProjectButton from "../shared/LiveProjectButton";

interface ProjectItem {
  num: string;
  category: string;
  name: string;
  desc: string;
  live: string;
  source?: string;
  video?: string;
  stack: string[];
  col1Img1: string;
  col1Img2: string;
  col2Img: string;
}

const projectsList: ProjectItem[] = [
  {
    num: "01",
    category: "Cybersecurity & Graph Intelligence",
    name: "ShieldGraph",
    desc: "Full-stack software supply chain & vulnerability blast-radius analyzer powered by CognoDB Cloud (openCypher/Bolt) and React 3D WebGL.",
    live: "https://shield-graph.vercel.app",
    source: "https://github.com/srikrishna0603/shield-graph",
    video: "https://www.loom.com/share/5afe4be86c164796bbec29df1a6ff330",
    stack: ["Python", "FastAPI", "CognoDB Cloud", "openCypher", "Three.js 3D", "React", "Vercel"],
    col1Img1:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85",
    col1Img2:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85",
    col2Img:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85",
  },
  {
    num: "02",
    category: "Blockchain & Security",
    name: "BlockProof",
    desc: "Full-stack blockchain document verification system utilizing SHA-256 cryptographic hashing and an immutable tamper-proof ledger.",
    live: "https://blockproof-frontend.vercel.app",
    source: "https://github.com/srikrishna0603/blockproof-project",
    stack: ["Node.js", "Express.js", "JavaScript", "SHA-256", "REST APIs", "Vercel", "Render"],
    col1Img1:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85",
    col1Img2:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85",
    col2Img:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85",
  },
  {
    num: "03",
    category: "Computer Vision & AI",
    name: "SolarVision & MeterVision",
    desc: "Industrial thermal anomaly inspection and meter-dial detection pipelines built with YOLOv8 and YOLOv11 for automated infrastructure monitoring.",
    live: "https://github.com/srikrishna0603",
    source: "https://github.com/srikrishna0603",
    stack: ["Python", "YOLOv8", "YOLOv11", "OpenCV", "Object Detection", "Thermal Imaging"],
    col1Img1:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85",
    col1Img2:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85",
    col2Img:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85",
  },
];

function Card({
  project,
  index,
  total,
  range,
  targetScale,
  progress,
}: {
  project: ProjectItem;
  index: number;
  total: number;
  range: [number, number];
  targetScale: number;
  progress: any;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div
      ref={containerRef}
      className="sticky top-20 sm:top-28 md:top-32 flex items-center justify-center mb-12 sm:mb-16"
      style={{
        top: `calc(5rem + ${index * 24}px)`,
      }}
    >
      <motion.div
        style={{ scale }}
        className="w-full max-w-5xl rounded-[32px] sm:rounded-[44px] md:rounded-[56px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-5 sm:p-7 md:p-10 shadow-[0_25px_60px_rgba(0,0,0,0.9)] transition-all duration-300"
      >
        {/* Top Row Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/15 mb-6">
          <div className="flex items-baseline gap-4">
            <span
              className="font-black text-[#D7E2EA] leading-none"
              style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
            >
              {project.num}
            </span>
            <div>
              <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/60 font-medium block">
                {project.category}
              </span>
              <h3
                className="font-bold text-white uppercase tracking-tight"
                style={{ fontSize: "clamp(1.25rem, 2.5vw, 2.2rem)" }}
              >
                {project.name}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {project.video && (
              <a
                href={project.video}
                target="_blank"
                rel="noopener noreferrer"
                className="ghost-btn inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs sm:text-sm font-medium uppercase tracking-widest"
              >
                🎥 Walkthrough
              </a>
            )}
            <LiveProjectButton href={project.live} label="Live Project" />
          </div>
        </div>

        {/* Bottom Row - 2-Column Image Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Left Column - 40% Width (2 Stacked Images) */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="relative w-full h-[150px] sm:h-[180px] md:h-[200px] rounded-[24px] sm:rounded-[32px] overflow-hidden bg-[#181818] border border-white/10">
              <Image
                src={project.col1Img1}
                alt={`${project.name} interface 1`}
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover transition-transform duration-500 hover:scale-105"
                unoptimized
              />
            </div>
            <div className="relative w-full h-[180px] sm:h-[220px] md:h-[260px] rounded-[24px] sm:rounded-[32px] overflow-hidden bg-[#181818] border border-white/10">
              <Image
                src={project.col1Img2}
                alt={`${project.name} interface 2`}
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover transition-transform duration-500 hover:scale-105"
                unoptimized
              />
            </div>
          </div>

          {/* Right Column - 60% Width (1 Tall Main Image) */}
          <div className="md:col-span-7 relative w-full min-h-[260px] md:min-h-[476px] rounded-[24px] sm:rounded-[32px] overflow-hidden bg-[#181818] border border-white/10">
            <Image
              src={project.col2Img}
              alt={`${project.name} main feature`}
              fill
              sizes="(max-width: 768px) 100vw, 60vw"
              className="object-cover transition-transform duration-500 hover:scale-105"
              unoptimized
            />
          </div>
        </div>

        {/* Stack Tags */}
        <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-white/10">
          {project.stack.map((s) => (
            <span
              key={s}
              className="text-xs font-mono px-3 py-1 rounded-md bg-white/5 text-[#D7E2EA]/80 border border-white/10"
            >
              {s}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative bg-[#0C0C0C] text-[#D7E2EA] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-12 pt-20 sm:pt-28 pb-32 z-20"
    >
      <div className="max-w-5xl mx-auto mb-16 sm:mb-20 md:mb-24 text-center">
        <FadeIn delay={0} y={40} duration={0.8}>
          <h2
            className="hero-heading font-black uppercase tracking-tight leading-none"
            style={{ fontSize: "clamp(3rem, 11vw, 150px)" }}
          >
            Project
          </h2>
        </FadeIn>
      </div>

      <div className="relative">
        {projectsList.map((project, index) => {
          const targetScale = 1 - (projectsList.length - 1 - index) * 0.035;
          return (
            <Card
              key={project.num}
              project={project}
              index={index}
              total={projectsList.length}
              range={[index * 0.33, 1]}
              targetScale={targetScale}
              progress={scrollYProgress}
            />
          );
        })}
      </div>
    </section>
  );
}
