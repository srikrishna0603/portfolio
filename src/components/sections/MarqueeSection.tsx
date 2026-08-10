"use client";
import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";

const row1Images = [
  "https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif",
  "https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif",
  "https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif",
  "https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif",
  "https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif",
  "https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif",
  "https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif",
  "https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif",
  "https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif",
  "https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif",
  "https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif",
];

const row2Images = [
  "https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif",
  "https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif",
  "https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif",
  "https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif",
  "https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif",
  "https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif",
  "https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif",
  "https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif",
  "https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif",
  "https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif",
];

// Triple arrays for infinite seamless translation
const tripledRow1 = [...row1Images, ...row1Images, ...row1Images];
const tripledRow2 = [...row2Images, ...row2Images, ...row2Images];

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.35;
      setScrollOffset(offset);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#0C0C0C] pt-20 sm:pt-28 md:pt-36 pb-12 overflow-hidden select-none"
    >
      <div className="flex flex-col gap-3.5">
        {/* Row 1 - Moves Right on Scroll */}
        <div
          className="flex gap-3.5 whitespace-nowrap"
          style={{
            transform: `translateX(${scrollOffset - 350}px)`,
            willChange: "transform",
          }}
        >
          {tripledRow1.map((src, i) => (
            <div
              key={`r1-${i}`}
              className="relative flex-shrink-0 w-[280px] sm:w-[340px] md:w-[420px] h-[180px] sm:h-[220px] md:h-[270px] rounded-2xl overflow-hidden bg-[#141414] border border-white/10 shadow-2xl"
            >
              <Image
                src={src}
                alt="Creative engineering preview"
                fill
                sizes="(max-width: 768px) 340px, 420px"
                className="object-cover transition-transform duration-500 hover:scale-105"
                unoptimized
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {/* Row 2 - Moves Left on Scroll */}
        <div
          className="flex gap-3.5 whitespace-nowrap"
          style={{
            transform: `translateX(-${scrollOffset - 250}px)`,
            willChange: "transform",
          }}
        >
          {tripledRow2.map((src, i) => (
            <div
              key={`r2-${i}`}
              className="relative flex-shrink-0 w-[280px] sm:w-[340px] md:w-[420px] h-[180px] sm:h-[220px] md:h-[270px] rounded-2xl overflow-hidden bg-[#141414] border border-white/10 shadow-2xl"
            >
              <Image
                src={src}
                alt="Motion system showcase"
                fill
                sizes="(max-width: 768px) 340px, 420px"
                className="object-cover transition-transform duration-500 hover:scale-105"
                unoptimized
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
