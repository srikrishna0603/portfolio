"use client";
import { Medal, Zap, Trophy, Globe, Users, Activity, Shield } from "lucide-react";
import Reveal from "./Reveal";
import { achievements } from "@/lib/data";

const icons = { medal: Medal, zap: Zap, trophy: Trophy, globe: Globe, users: Users, activity: Activity, shield: Shield };

export default function Achievements() {
  return (
    <section id="achievements">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow"><span className="hx">0x05</span> Awards &amp; Leadership</span>
          <h2 className="h-sec">Beyond the code.</h2>
        </Reveal>
        <div className="ach-grid">
          {achievements.map((a, i) => {
            const Icon = icons[a.icon as keyof typeof icons] || Medal;
            return (
              <Reveal key={a.title} delay={i * 0.04}>
                <div className={`ach ${a.gold ? "gold" : ""}`}>
                  <div className="ic"><Icon size={20} /></div>
                  <h4>{a.title}</h4>
                  <p>{a.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
      <style jsx>{`
        .ach-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin-top: 44px; }
        .ach { border: 1px solid var(--border); background: var(--surface); border-radius: 16px; padding: 24px; transition: 0.35s var(--ease); height: 100%; }
        .ach:hover { transform: translateY(-4px); border-color: var(--border-strong); box-shadow: var(--shadow); }
        .ic { width: 44px; height: 44px; border-radius: 12px; display: grid; place-items: center; margin-bottom: 16px; background: linear-gradient(135deg, rgba(91,140,255,.2), rgba(63,217,198,.15)); border: 1px solid var(--border); color: var(--teal); }
        .gold .ic { background: linear-gradient(135deg, rgba(255,194,75,.25), rgba(255,122,90,.18)); color: var(--amber); }
        h4 { font-family: var(--font-display); font-size: 16px; margin-bottom: 5px; }
        p { font-size: 13.5px; color: var(--muted); }
        @media (max-width: 820px) { .ach-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 520px) { .ach-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}
