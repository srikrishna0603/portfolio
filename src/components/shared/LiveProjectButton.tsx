"use client";
import React from "react";
import { ExternalLink } from "lucide-react";

interface LiveProjectButtonProps {
  label?: string;
  href: string;
  className?: string;
}

export default function LiveProjectButton({
  label = "Live Project",
  href,
  className = "",
}: LiveProjectButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`ghost-btn inline-flex items-center gap-2 rounded-full px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base font-medium uppercase tracking-widest ${className}`}
    >
      <span>{label}</span>
      <ExternalLink size={16} />
    </a>
  );
}
