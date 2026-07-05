"use client";
import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { skills } from "@/lib/data";

function Bar({ name, level, w, warm }: { name: string; level: string; w: number; warm: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver((es) => {
      if (es[0].isIntersecting) { setWidth(w); obs.disconnect(); }
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [w]);
  return (
    <div className="bar" ref={ref}>
      <div className="bar-top"><span>{name}</span><span className="lv">{level}</span></div>
      <div className="bar-track">
        <div className={`bar-fill ${warm ? "warm" : ""}`} style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow"><span className="hx">0x04</span> Skills</span>
          <h2 className="h-sec">The toolkit.</h2>
        </Reveal>
        <div className="skill-grid">
          {skills.map((cat, i) => (
            <Reveal key={cat.cat} delay={i * 0.05}>
              <div className="skill-cat">
                <h4>{`// ${cat.cat}`}</h4>
                {cat.items.map((it) => <Bar key={it.name} {...it} warm={cat.warm} />)}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <style jsx>{`
        .skill-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 22px; margin-top: 44px; }
        h4 { font-family: var(--font-mono); font-size: 14px; color: var(--teal); letter-spacing: 0.04em; margin-bottom: 16px; text-transform: uppercase; }
        .bar { margin-bottom: 15px; }
        .bar-top { display: flex; justify-content: space-between; font-size: 13.5px; margin-bottom: 7px; }
        .bar-top .lv { font-family: var(--font-mono); font-size: 12px; color: var(--muted); }
        .bar-track { height: 7px; border-radius: 5px; background: var(--surface-2); overflow: hidden; }
        .bar-fill { height: 100%; border-radius: 5px; transition: width 1.3s var(--ease); background: linear-gradient(90deg, var(--cool), var(--teal)); }
        .bar-fill.warm { background: linear-gradient(90deg, var(--amber), var(--hot)); }
        @media (max-width: 760px) { .skill-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}
