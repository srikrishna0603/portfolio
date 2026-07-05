"use client";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { nav, person } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 30);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("toggle-theme", toggleTheme);

    const obs = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("section[id], header[id]").forEach((s) => obs.observe(s));
    return () => { removeEventListener("scroll", onScroll); removeEventListener("toggle-theme", toggleTheme); obs.disconnect(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme]);

  return (
    <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-inner">
        <a href="#home" className="brand" data-cursor>
          <span className="mk">{person.monogram}</span>
          <span className="brand-name">Sri&nbsp;Krishna&nbsp;Sowri</span>
        </a>
        <div className="nav-links">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className={active === n.href.slice(1) ? "active" : ""}>
              {n.label}
            </a>
          ))}
        </div>
        <div className="nav-cta">
          <button className="kbd" data-cursor onClick={() => dispatchEvent(new Event("open-palette"))}>
            ⌘ K
          </button>
          <button className="icon-btn" data-cursor aria-label="Toggle theme" onClick={toggleTheme}>
            {theme === "dark" ? <Moon size={17} /> : <Sun size={17} />}
          </button>
        </div>
      </div>

      <style jsx>{`
        .nav { position: fixed; top: 0; left: 0; right: 0; z-index: 900; display: flex; justify-content: center; padding: 14px 24px; }
        .nav-inner { width: 100%; max-width: 1180px; display: flex; align-items: center; justify-content: space-between; padding: 10px 14px 10px 18px; border-radius: 16px; border: 1px solid transparent; transition: 0.4s var(--ease); }
        .scrolled .nav-inner { background: var(--surface); backdrop-filter: blur(18px) saturate(1.4); border-color: var(--border); box-shadow: var(--shadow); }
        .brand { display: flex; align-items: center; gap: 10px; font-family: var(--font-display); font-weight: 600; letter-spacing: -0.01em; color: var(--text); }
        .mk { width: 30px; height: 30px; border-radius: 9px; display: grid; place-items: center; font-size: 12px; color: #000000; background: linear-gradient(135deg, var(--cool), var(--teal) 55%, var(--amber)); font-family: var(--font-mono); font-weight: 600; }
        .nav-links { display: flex; gap: 4px; }
        .nav-links a { font-size: 13.5px; color: var(--text-2); padding: 8px 12px; border-radius: 9px; transition: 0.25s; position: relative; }
        .nav-links a:hover { color: var(--text); background: var(--surface-2); }
        .nav-links a.active { color: var(--text); }
        .nav-links a.active::after { content: ""; position: absolute; left: 12px; right: 12px; bottom: 3px; height: 2px; border-radius: 2px; background: linear-gradient(90deg, var(--cool), var(--teal)); }
        .nav-cta { display: flex; gap: 8px; align-items: center; }
        .icon-btn { width: 38px; height: 38px; border-radius: 10px; border: 1px solid var(--border); background: var(--surface); display: grid; place-items: center; color: var(--text-2); transition: 0.25s; cursor: pointer; }
        .icon-btn:hover { color: var(--text); border-color: var(--border-strong); background: var(--surface-2); transform: translateY(-1px); }
        .kbd { font-family: var(--font-mono); font-size: 11px; color: var(--muted); border: 1px solid var(--border); border-radius: 7px; padding: 6px 9px; background: var(--surface); cursor: pointer; transition: 0.25s; }
        .kbd:hover { color: var(--text-2); border-color: var(--border-strong); }
        @media (max-width: 860px) { .nav-links, .kbd { display: none; } }
      `}</style>
    </nav>
  );
}
