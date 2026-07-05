"use client";
import { Github, Linkedin, Boxes, Code2, ChefHat, Braces } from "lucide-react";
import Reveal from "./Reveal";
import { profiles } from "@/lib/data";

const icons: Record<string, typeof Github> = {
  GitHub: Github, LinkedIn: Linkedin, BlockProof: Boxes, LeetCode: Code2, CodeChef: ChefHat, GeeksforGeeks: Braces,
};

export default function Profiles() {
  return (
    <section id="profiles">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow"><span className="hx">0x07</span> Profiles</span>
          <h2 className="h-sec">Find me online.</h2>
          <p className="lead">Live stats can be wired in later — the cards are built to hold them.</p>
        </Reveal>
        <div className="prof-grid">
          {profiles.map((p, i) => {
            const Icon = icons[p.name] ?? Code2;
            return (
              <Reveal key={p.name} delay={i * 0.04}>
                <a
                  className={`prof ${p.live ? "" : "soon"}`}
                  href={p.href}
                  target={p.live ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  onClick={(e) => { if (!p.live) e.preventDefault(); }}
                  data-cursor
                >
                  <div className="pic"><Icon size={22} /></div>
                  <div><h4>{p.name}</h4><p>{p.handle}</p></div>
                  <span className="arrow">→</span>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
      <style jsx>{`
        .prof-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin-top: 44px; }
        .prof { border: 1px solid var(--border); background: var(--surface); border-radius: 16px; padding: 24px; display: flex; gap: 16px; align-items: center; transition: 0.35s var(--ease); }
        .prof:hover { transform: translateY(-3px); border-color: var(--border-strong); background: var(--surface-2); }
        .pic { width: 46px; height: 46px; border-radius: 12px; border: 1px solid var(--border); display: grid; place-items: center; flex-shrink: 0; background: var(--bg-3); color: var(--text); }
        h4 { font-family: var(--font-display); font-size: 15px; }
        p { font-size: 12.5px; color: var(--muted); font-family: var(--font-mono); }
        .arrow { margin-left: auto; color: var(--muted); transition: 0.3s; }
        .prof:hover .arrow { color: var(--teal); transform: translateX(3px); }
        .prof.soon { opacity: 0.7; }
        .prof.soon p { color: var(--amber); }
        @media (max-width: 760px) { .prof-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}
