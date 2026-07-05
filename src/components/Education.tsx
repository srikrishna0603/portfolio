"use client";
import Reveal from "./Reveal";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <section id="education">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow"><span className="hx">0x06</span> Education</span>
          <h2 className="h-sec">Academic path.</h2>
        </Reveal>
        <div className="tl">
          {education.map((e, i) => (
            <Reveal key={e.org} delay={i * 0.05}>
              <div className="tl-item">
                <div className="tl-when">{e.when}</div>
                <h3>{e.org}</h3>
                <div className="tl-role">{e.detail}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <style jsx>{`
        .tl { margin-top: 44px; position: relative; padding-left: 34px; }
        .tl::before { content: ""; position: absolute; left: 9px; top: 6px; bottom: 6px; width: 2px; background: linear-gradient(var(--cool), var(--teal), var(--hot) 90%); opacity: 0.45; }
        .tl-item { position: relative; padding-bottom: 34px; }
        .tl-item:last-child { padding-bottom: 0; }
        .tl-item::before { content: ""; position: absolute; left: -33px; top: 5px; width: 16px; height: 16px; border-radius: 50%; background: var(--bg); border: 2px solid var(--teal); box-shadow: 0 0 0 4px rgba(63,217,198,.12); }
        .tl-when { font-family: var(--font-mono); font-size: 12.5px; color: var(--teal); }
        h3 { font-family: var(--font-display); font-size: 20px; margin: 6px 0 3px; }
        .tl-role { color: var(--text-2); font-size: 14.5px; }
      `}</style>
    </section>
  );
}
