"use client";
import Reveal from "./Reveal";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow"><span className="hx">0x02</span> Experience</span>
          <h2 className="h-sec">Where I&apos;m building.</h2>
        </Reveal>
        <div className="tl">
          {experience.map((e) => (
            <Reveal key={e.org}>
              <div className="tl-item">
                <div className="tl-when">{e.when}</div>
                <h3>{e.org}</h3>
                <div className="tl-role">{e.role}</div>
                <div className="tl-tech">{e.tech.map((t) => <span key={t}>{t}</span>)}</div>
                <ul className="tl-points">
                  {e.points.map((p, i) => <li key={i}>{p}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <style jsx>{`
        .tl { margin-top: 44px; position: relative; padding-left: 34px; }
        .tl::before { content: ""; position: absolute; left: 9px; top: 6px; bottom: 6px; width: 2px; background: linear-gradient(var(--cool), var(--teal), var(--hot) 90%); opacity: 0.45; }
        .tl-item { position: relative; padding-bottom: 40px; }
        .tl-item::before { content: ""; position: absolute; left: -33px; top: 5px; width: 16px; height: 16px; border-radius: 50%; background: var(--bg); border: 2px solid var(--teal); box-shadow: 0 0 0 4px rgba(63,217,198,.12); }
        .tl-when { font-family: var(--font-mono); font-size: 12.5px; color: var(--teal); letter-spacing: 0.02em; }
        h3 { font-family: var(--font-display); font-size: 20px; margin: 6px 0 3px; }
        .tl-role { color: var(--text-2); font-size: 14.5px; margin-bottom: 14px; }
        .tl-tech { display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: 16px; }
        .tl-tech span { font-size: 11.5px; font-family: var(--font-mono); padding: 5px 10px; border-radius: 7px; border: 1px solid var(--border); color: var(--text-2); background: var(--surface); }
        .tl-points { list-style: none; display: flex; flex-direction: column; gap: 11px; padding: 0; }
        .tl-points li { position: relative; padding-left: 22px; color: var(--text-2); font-size: 15px; }
        .tl-points li::before { content: "▸"; position: absolute; left: 0; top: 0; color: var(--hot); }
      `}</style>
    </section>
  );
}
