"use client";
import React from "react";
import { person } from "@/lib/data";

interface ContactButtonProps {
  label?: string;
  href?: string;
  className?: string;
}

export default function ContactButton({
  label = "Contact Me",
  href = `mailto:${person.email}`,
  className = "",
}: ContactButtonProps) {
  return (
    <a
      href={href}
      className={`glow-pill inline-flex items-center justify-center rounded-full text-white font-medium uppercase tracking-widest transition-transform duration-300 hover:scale-105 active:scale-95 px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base ${className}`}
    >
      {label}
    </a>
  );
}
