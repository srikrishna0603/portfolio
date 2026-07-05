"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Search, CornerDownLeft, ArrowUpDown } from "lucide-react";
import { person } from "@/lib/data";

type Item = { t: string; s: string; k: "section" | "link" | "file" | "action" };

const items: Item[] = [
  { t: "Home", s: "#home", k: "section" },
  { t: "About", s: "#about", k: "section" },
  { t: "Experience", s: "#experience", k: "section" },
  { t: "Projects", s: "#projects", k: "section" },
  { t: "Skills", s: "#skills", k: "section" },
  { t: "Awards", s: "#achievements", k: "section" },
  { t: "Education", s: "#education", k: "section" },
  { t: "Profiles", s: "#profiles", k: "section" },
  { t: "Contact", s: "#contact", k: "section" },
  { t: "Download Résumé", s: person.resume, k: "file" },
  { t: "GitHub", s: person.links.github, k: "link" },
  { t: "LinkedIn", s: person.links.linkedin, k: "link" },
  { t: "BlockProof (live)", s: person.links.blockproof, k: "link" },
  { t: "Email me", s: `mailto:${person.email}`, k: "link" },
  { t: "Toggle theme", s: "__theme", k: "action" },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(
    () => items.filter((i) => i.t.toLowerCase().includes(q.toLowerCase())),
    [q]
  );

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); }
      else if (e.key === "Escape") setOpen(false);
    };
    const openEvt = () => setOpen(true);
    addEventListener("keydown", key);
    addEventListener("open-palette", openEvt);
    return () => { removeEventListener("keydown", key); removeEventListener("open-palette", openEvt); };
  }, []);

  useEffect(() => {
    if (open) { setQ(""); setSel(0); setTimeout(() => inputRef.current?.focus(), 40); }
  }, [open]);

  const run = (it?: Item) => {
    setOpen(false);
    if (!it) return;
    if (it.s === "__theme") { dispatchEvent(new Event("toggle-theme")); return; }
    if (it.k === "link" || it.k === "file") { window.open(it.s, "_blank"); return; }
    document.querySelector(it.s)?.scrollIntoView({ behavior: "smooth" });
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => (s + 1) % filtered.length); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => (s - 1 + filtered.length) % filtered.length); }
    else if (e.key === "Enter") { e.preventDefault(); run(filtered[sel]); }
  };

  if (!open) return null;
  return (
    <div className="pal-overlay" onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
      <div className="pal-box">
        <div className="pal-search">
          <Search size={18} color="var(--muted)" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => { setQ(e.target.value); setSel(0); }}
            onKeyDown={onKey}
            placeholder="Jump to section or open a link…"
          />
        </div>
        <div className="pal-list">
          {filtered.length === 0 && <div className="pal-empty">No matches</div>}
          {filtered.map((it, i) => (
            <div
              key={it.t}
              className={`pal-item ${i === sel ? "sel" : ""}`}
              onMouseEnter={() => setSel(i)}
              onClick={() => run(it)}
            >
              <span className="pal-ic">{it.k === "link" || it.k === "file" ? "↗" : it.k === "action" ? "◐" : "#"}</span>
              {it.t}
              <span className="pal-sub">{it.k}</span>
            </div>
          ))}
        </div>
        <div className="pal-foot">
          <span><ArrowUpDown size={11} /> navigate</span>
          <span><CornerDownLeft size={11} /> select</span>
          <span>esc close</span>
        </div>
      </div>
      <style jsx>{`
        .pal-overlay { position: fixed; inset: 0; z-index: 1100; display: flex; align-items: flex-start; justify-content: center; padding-top: 14vh; background: rgba(4,5,9,.55); backdrop-filter: blur(6px); }
        .pal-box { width: min(560px, 92vw); background: var(--bg-2); border: 1px solid var(--border-strong); border-radius: 16px; box-shadow: var(--shadow); overflow: hidden; animation: palIn .3s var(--ease); }
        @keyframes palIn { from { opacity: 0; transform: translateY(-14px) scale(.98); } }
        .pal-search { display: flex; align-items: center; gap: 12px; padding: 16px 18px; border-bottom: 1px solid var(--border); }
        .pal-search input { flex: 1; background: none; border: none; color: var(--text); font-size: 15.5px; outline: none; }
        .pal-list { max-height: 340px; overflow-y: auto; padding: 8px; }
        .pal-empty { padding: 12px 14px; color: var(--muted); }
        .pal-item { display: flex; align-items: center; gap: 13px; padding: 12px 14px; border-radius: 10px; cursor: pointer; color: var(--text-2); font-size: 14.5px; }
        .pal-item.sel { background: var(--surface-2); color: var(--text); }
        .pal-ic { width: 30px; height: 30px; border-radius: 8px; border: 1px solid var(--border); display: grid; place-items: center; color: var(--teal); flex-shrink: 0; font-family: var(--font-mono); }
        .pal-sub { margin-left: auto; font-family: var(--font-mono); font-size: 11px; color: var(--muted); }
        .pal-foot { padding: 10px 16px; border-top: 1px solid var(--border); font-family: var(--font-mono); font-size: 11px; color: var(--muted); display: flex; gap: 16px; }
        .pal-foot span { display: inline-flex; align-items: center; gap: 6px; }
      `}</style>
    </div>
  );
}
