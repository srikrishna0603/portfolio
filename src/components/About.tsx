"use client";
import type { ReactNode } from "react";
import { GraduationCap, Briefcase, Target, Award } from "lucide-react";
import Reveal from "./Reveal";
import { aboutParas, strengths, aboutFacts } from "@/lib/data";

const icons = { graduation: GraduationCap, briefcase: Briefcase, target: Target, award: Award };

// bold key phrases sourced from the resume
function rich(text: string): ReactNode[] {
  const terms = ["N. Sri Krishna Sowri", "CBIT, Hyderabad", "paid Software Development Intern at CES Neosilica", "Python and FastAPI", "YOLOv8 and YOLOv11", "object detection", "BlockProof"];
  let out: ReactNode[] = [text];
  terms.forEach((term, ti) => {
    out = out.flatMap((chunk, ci) => {
      if (typeof chunk !== "string") return [chunk];
      const parts = chunk.split(term);
      const res: ReactNode[] = [];
      parts.forEach((p, i) => {
        res.push(p);
        if (i < parts.length - 1) res.push(<strong key={`${ti}-${ci}-${i}`}>{term}</strong>);
      });
      return res;
    });
  });
  return out;
}

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow"><span className="hx">0x01</span> About</span>
          <h2 className="h-sec">Engineer at the intersection of<br />vision, backend, and systems.</h2>
        </Reveal>
        <div className="about-grid">
          <Reveal>
            <div>
              {aboutParas.map((p, i) => (
                <p key={i} className="about-p">{rich(p)}</p>
              ))}
              <div className="chips">
                {strengths.map((s) => <span key={s} className="chip">{s}</span>)}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="side-list">
              {aboutFacts.map((f) => {
                const Icon = icons[f.icon as keyof typeof icons];
                return (
                  <div className="side-item" key={f.title}>
                    <div className="ic"><Icon size={18} /></div>
                    <div><h4>{f.title}</h4><p>{f.body}</p></div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
      <style jsx>{`
        .about-grid { display: grid; grid-template-columns: 1.3fr 0.9fr; gap: 26px; margin-top: 44px; }
        .about-p { color: var(--text-2); margin-bottom: 16px; }
        .about-p :global(strong) { color: var(--text); font-weight: 600; }
        .chips { display: flex; flex-wrap: wrap; gap: 9px; margin-top: 22px; }
        .chip { font-size: 12.5px; font-family: var(--font-mono); padding: 7px 12px; border-radius: 9px; border: 1px solid var(--border); background: var(--surface); color: var(--text-2); }
        .side-list { display: flex; flex-direction: column; gap: 14px; }
        .side-item { display: flex; gap: 13px; align-items: flex-start; }
        .ic { width: 38px; height: 38px; flex-shrink: 0; border-radius: 10px; display: grid; place-items: center; border: 1px solid var(--border); background: var(--surface); color: var(--teal); }
        h4 { font-family: var(--font-display); font-size: 15px; margin-bottom: 2px; }
        .side-item p { font-size: 13.5px; color: var(--muted); }
        @media (max-width: 820px) { .about-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}
