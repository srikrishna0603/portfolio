"use client";
import React from "react";
import { Github, Linkedin, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import FadeIn from "../shared/FadeIn";
import ContactButton from "../shared/ContactButton";
import { person } from "@/lib/data";

export default function FooterSection() {
  return (
    <footer
      id="contact"
      className="relative bg-[#070707] text-[#D7E2EA] border-t border-white/10 px-6 sm:px-10 md:px-16 pt-20 pb-12 z-30"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-16">
        {/* Top CTA Row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 pb-12 border-b border-white/10">
          <FadeIn delay={0} y={30} duration={0.7}>
            <span className="text-xs uppercase tracking-widest text-cyan-400 font-mono block mb-2">
              Available For Opportunities
            </span>
            <h2
              className="hero-heading font-black uppercase tracking-tight leading-none"
              style={{ fontSize: "clamp(2.5rem, 7vw, 90px)" }}
            >
              Let&apos;s Build Together
            </h2>
          </FadeIn>

          <FadeIn delay={0.2} y={30} duration={0.7}>
            <ContactButton label="Start Conversation" href={`mailto:${person.email}`} />
          </FadeIn>
        </div>

        {/* Middle Info Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          {/* Contact Direct */}
          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-medium">Direct Contact</span>
            <a
              href={`mailto:${person.email}`}
              className="flex items-center gap-2 text-white hover:text-cyan-400 transition-colors"
            >
              <Mail size={15} /> {person.email}
            </a>
            <a
              href={`tel:${person.phoneHref}`}
              className="flex items-center gap-2 text-white hover:text-cyan-400 transition-colors"
            >
              <Phone size={15} /> {person.phone}
            </a>
            <div className="flex items-center gap-2 text-[#D7E2EA]/70">
              <MapPin size={15} /> {person.location}
            </div>
          </div>

          {/* Core Repos & Live Demos */}
          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-medium">Featured Deployments</span>
            <a
              href="https://shield-graph.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-between text-white hover:text-cyan-400 transition-colors"
            >
              <span>ShieldGraph 3D</span>
              <ArrowUpRight size={14} />
            </a>
            <a
              href="https://blockproof-frontend.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-between text-white hover:text-cyan-400 transition-colors"
            >
              <span>BlockProof Ledger</span>
              <ArrowUpRight size={14} />
            </a>
            <a
              href="https://www.loom.com/share/5afe4be86c164796bbec29df1a6ff330"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-between text-white hover:text-cyan-400 transition-colors"
            >
              <span>Loom Video Walkthrough</span>
              <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Social Profiles */}
          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-medium">Social & Code</span>
            <a
              href={person.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-white hover:text-cyan-400 transition-colors"
            >
              <Github size={15} /> GitHub (@srikrishna0603)
            </a>
            <a
              href={person.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-white hover:text-cyan-400 transition-colors"
            >
              <Linkedin size={15} /> LinkedIn Profile
            </a>
          </div>

          {/* Background */}
          <div className="flex flex-col gap-2">
            <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-medium">Background</span>
            <p className="text-xs text-[#D7E2EA]/70 leading-relaxed">
              B.E. Electronics & Communication Engineering at CBIT Hyderabad (2023–2027) · Software Development Intern at CES Neosilica.
            </p>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 border-t border-white/10 text-xs text-[#D7E2EA]/40">
          <div>© {new Date().getFullYear()} N. Sri Krishna Sowri. All rights reserved.</div>
          <div>Crafted with React, TypeScript, Next.js, Framer Motion & Tailwind CSS.</div>
        </div>
      </div>
    </footer>
  );
}
