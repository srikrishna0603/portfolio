"use client";
import { ExternalLink, Github, Check, Video } from "lucide-react";
import Reveal from "./Reveal";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow"><span className="hx">0x03</span> Projects</span>
          <h2 className="h-sec">Shipped, not sketched.</h2>
          <p className="lead">Live full-stack production systems I conceived, architected, and deployed independently — front to back.</p>
        </Reveal>
        <div style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
          {projects.map((p, idx) => (
            <Reveal key={p.name} delay={0.05 * (idx + 1)}>
              <div className="proj-card bracket">
                <div className="proj-visual">
                  <span className="proj-badge"><span className="dot-live" /> LIVE · vercel.app</span>
                  <pre className="hash-viz">
                    <span className="v">{p.visualCode.cmd}</span>{"\n"}
                    {p.visualCode.line1}{"\n"}
                    {p.visualCode.line2}{"\n"}
                    <span className="ok">{p.visualCode.status}</span>
                  </pre>
                </div>
                <div className="proj-body">
                  <h3>{p.name}</h3>
                  <div className="proj-sub">{p.sub}</div>
                  <p className="proj-blurb">{p.blurb}</p>
                  <div className="feat">
                    {p.features.map((f) => <div key={f}><Check size={14} /> {f}</div>)}
                  </div>
                  <div className="stack">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
                  <div className="proj-links">
                    <a className="btn primary" href={p.live} target="_blank" rel="noopener noreferrer" data-cursor><ExternalLink size={16} /> Live Demo</a>
                    <a className="btn" href={p.source} target="_blank" rel="noopener noreferrer" data-cursor><Github size={16} /> Source</a>
                    {"video" in p && p.video && (
                      <a className="btn" href={p.video} target="_blank" rel="noopener noreferrer" data-cursor><Video size={16} /> Video</a>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <style jsx>{`
        .proj-card { margin-top: 24px; display: grid; grid-template-columns: 1.05fr 1fr; border: 1px solid var(--border); border-radius: 22px; overflow: hidden; background: var(--surface); transition: 0.4s var(--ease); }
        .proj-card:hover { border-color: var(--border-strong); box-shadow: var(--shadow); }
        .proj-visual { position: relative; min-height: 340px; padding: 30px; display: flex; flex-direction: column; justify-content: space-between; border-right: 1px solid var(--border); background: radial-gradient(500px 300px at 30% 20%, rgba(91,140,255,.22), transparent 60%), radial-gradient(400px 300px at 90% 90%, rgba(255,122,90,.18), transparent 60%), var(--bg-3); }
        .proj-badge { align-self: flex-start; font-family: var(--font-mono); font-size: 11.5px; padding: 6px 11px; border-radius: 8px; border: 1px solid var(--border-strong); background: rgba(0,0,0,.25); color: var(--teal); display: inline-flex; gap: 7px; align-items: center; }
        .dot-live { width: 7px; height: 7px; border-radius: 50%; background: var(--teal); box-shadow: 0 0 0 0 rgba(63,217,198,.6); animation: pulse 2s infinite; }
        @keyframes pulse { 70% { box-shadow: 0 0 0 8px rgba(63,217,198,0); } 100% { box-shadow: 0 0 0 0 rgba(63,217,198,0); } }
        .hash-viz { font-family: var(--font-mono); font-size: 12px; color: var(--muted); line-height: 1.9; padding: 16px; border-radius: 12px; border: 1px solid var(--border); background: rgba(0,0,0,.25); white-space: pre-wrap; word-break: break-all; margin: 0; }
        .hash-viz .v { color: var(--amber); }
        .hash-viz .ok { color: var(--teal); }
        .proj-body { padding: 32px; }
        h3 { font-family: var(--font-display); font-size: 26px; margin-bottom: 6px; }
        .proj-sub { font-family: var(--font-mono); font-size: 12.5px; color: var(--muted); margin-bottom: 18px; }
        .proj-blurb { color: var(--text-2); margin-bottom: 20px; font-size: 15px; }
        .feat { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 22px; }
        .feat div { font-size: 13.5px; color: var(--text-2); display: flex; align-items: center; gap: 8px; }
        .feat :global(svg) { color: var(--teal); flex-shrink: 0; }
        .stack { display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: 22px; }
        .stack span { font-size: 11.5px; font-family: var(--font-mono); padding: 5px 10px; border-radius: 7px; border: 1px solid var(--border); color: var(--text-2); background: var(--surface); }
        .proj-links { display: flex; gap: 10px; flex-wrap: wrap; }
        @media (max-width: 820px) {
          .proj-card { grid-template-columns: 1fr; }
          .proj-visual { border-right: none; border-bottom: 1px solid var(--border); min-height: 260px; }
          .feat { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
