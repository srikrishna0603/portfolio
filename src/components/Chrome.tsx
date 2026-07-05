"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";

/* ---------- Custom cursor ---------- */
export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(pointer:coarse)").matches || window.innerWidth < 1024) return;
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, raf = 0;
    const move = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY;
      if (dot.current) dot.current.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
    };
    const loop = () => {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop);
    };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const hov = t.closest("a,button,input,textarea,[data-cursor]");
      ring.current?.classList.toggle("cursor-hover", !!hov);
    };
    addEventListener("mousemove", move);
    addEventListener("mouseover", over);
    loop();
    return () => { removeEventListener("mousemove", move); removeEventListener("mouseover", over); cancelAnimationFrame(raf); };
  }, []);
  return (
    <>
      <div ref={dot} className="cur-dot" />
      <div ref={ring} className="cur-ring" />
      <style jsx global>{`
        .cur-dot, .cur-ring { position: fixed; top: 0; left: 0; z-index: 9999; pointer-events: none; border-radius: 50%; mix-blend-mode: difference; }
        .cur-dot { width: 6px; height: 6px; background: #fff; }
        .cur-ring { width: 34px; height: 34px; border: 1px solid rgba(255,255,255,.6); transition: width .25s, height .25s, background .25s, border-color .25s; }
        .cur-ring.cursor-hover { width: 58px; height: 58px; background: rgba(255,255,255,.08); border-color: transparent; }
        @media (max-width: 1023px), (pointer: coarse) { .cur-dot, .cur-ring { display: none; } }
      `}</style>
    </>
  );
}

/* ---------- Scroll progress bar ---------- */
export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.width = `${(scrollY / h) * 100}%`;
    };
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <div
      ref={bar}
      style={{
        position: "fixed", top: 0, left: 0, height: 2, width: 0, zIndex: 1000,
        background: "linear-gradient(90deg,var(--cool),var(--teal),var(--amber),var(--hot))",
      }}
    />
  );
}

/* ---------- Back to top ---------- */
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(scrollY > 600);
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <button
      aria-label="Back to top"
      data-cursor
      onClick={() => scrollTo({ top: 0, behavior: "smooth" })}
      style={{
        position: "fixed", bottom: 26, right: 26, zIndex: 800, width: 46, height: 46, borderRadius: 13,
        border: "1px solid var(--border)", background: "var(--surface)", backdropFilter: "blur(12px)",
        display: "grid", placeItems: "center", color: "var(--text-2)",
        opacity: show ? 1 : 0, transform: show ? "none" : "translateY(14px)",
        pointerEvents: show ? "auto" : "none", transition: "0.35s var(--ease)",
      }}
    >
      <ArrowUp size={18} />
    </button>
  );
}

/* ---------- Theme toggle (exported for navbar) ---------- */
export function useTheme() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
  };
  return { theme, toggle };
}
