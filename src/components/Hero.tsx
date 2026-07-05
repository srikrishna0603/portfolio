"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Download, Mail, Github, Linkedin } from "lucide-react";
import { person, stats } from "@/lib/data";

function Typing() {
  const [txt, setTxt] = useState("");
  useEffect(() => {
    const roles = person.roles;
    let ri = 0, ci = 0, del = false, timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const w = roles[ri];
      setTxt(del ? w.slice(0, --ci) : w.slice(0, ++ci));
      let t = del ? 45 : 80;
      if (!del && ci === w.length) { t = 1600; del = true; }
      else if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; t = 350; }
      timer = setTimeout(tick, t);
    };
    tick();
    return () => clearTimeout(timer);
  }, []);
  return (
    <div className="role-line font-mono">
      <span>{txt}</span>
      <span className="caret">▋</span>
    </div>
  );
}

function Counter({ value, decimals, isYear }: { value: number; decimals: number; isYear?: boolean }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver((es) => {
      if (!es[0].isIntersecting) return;
      let i = 0; const steps = 48;
      const t = setInterval(() => {
        i++; const cur = value * (i / steps);
        setN(i >= steps ? value : cur);
        if (i >= steps) clearInterval(t);
      }, 16);
      obs.disconnect();
    }, { threshold: 0.6 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);
  return <div className="n" ref={ref}>{isYear ? Math.round(n) : n.toFixed(decimals)}</div>;
}

export default function Hero() {
  const reduce = useReducedMotion();
  const bloom = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const [imgOk, setImgOk] = useState(true);

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -80]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -40]);
  const visualScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  const onMove = (e: React.MouseEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    if (bloom.current) {
      bloom.current.style.left = `${e.clientX - r.left}px`;
      bloom.current.style.top = `${e.clientY - r.top}px`;
      bloom.current.style.opacity = "0.5";
    }
  };

  const fade = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const } };

  return (
    <header id="home" className="hero" ref={heroRef} onMouseMove={onMove}>
      <div className="bloom" ref={bloom} />
      <div className="wrap hero-grid">
        <motion.div className="hero-copy" style={{ y: copyY, opacity: copyOpacity }}>
          <motion.div className="hero-pill" {...fade(0)}>
            <span className="dot-live" /> Available for Software Developer roles · Class of 2027
          </motion.div>
          <motion.h1 {...fade(0.08)}>
            {person.first}
            <br />
            <span className="grad">{person.last}</span>
          </motion.h1>
          <motion.div {...fade(0.16)}><Typing /></motion.div>
          <motion.p className="hero-intro" {...fade(0.24)}>{person.tagline}</motion.p>
          <motion.div className="hero-cta" {...fade(0.32)}>
            <a className="btn primary" href={person.resume} download data-cursor><Download size={17} /> Download Resume</a>
            <a className="btn" href="#contact" data-cursor><Mail size={17} /> Contact Me</a>
            <a className="btn" href={person.links.github} target="_blank" rel="noopener noreferrer" data-cursor><Github size={17} /> GitHub</a>
            <a className="btn" href={person.links.linkedin} target="_blank" rel="noopener noreferrer" data-cursor><Linkedin size={17} /> LinkedIn</a>
          </motion.div>
          <motion.div className="hero-stats" {...fade(0.4)}>
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <Counter value={s.value} decimals={s.decimals} isYear={"isYear" in s ? s.isYear : false} />
                <div className="l">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div className="hero-visual" {...fade(0.2)}>
          <motion.div className="hero-visual-parallax" style={{ y: visualY, scale: visualScale }}>
            <div className="figure-glow" />
            {imgOk ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="figure" src={person.photo} alt={person.name} onError={() => setImgOk(false)} />
            ) : (
              <div className="mono-fallback"><span>{person.monogram}</span></div>
            )}
          </motion.div>
        </motion.div>
      </div>

      <style jsx>{`
        .hero { min-height: 100vh; display: flex; align-items: center; padding: 130px 0 80px; position: relative; }
        .bloom { position: absolute; width: 340px; height: 340px; border-radius: 50%; pointer-events: none; filter: blur(30px); opacity: 0.28; transform: translate(-50%, -50%); transition: opacity 0.4s; z-index: 0; background: radial-gradient(circle, rgba(255,45,60,.55), rgba(138,15,26,.25) 40%, transparent 68%); }
        .hero-grid { position: relative; z-index: 1; display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 40px; align-items: center; }
        .hero-pill { display: inline-flex; align-items: center; gap: 10px; padding: 7px 14px; border-radius: 999px; border: 1px solid var(--border); background: var(--surface); font-size: 13px; color: var(--text-2); margin-bottom: 30px; }
        .dot-live { width: 7px; height: 7px; border-radius: 50%; background: var(--teal); box-shadow: 0 0 0 0 rgba(255,82,82,.6); animation: pulse 2s infinite; }
        @keyframes pulse { 70% { box-shadow: 0 0 0 8px rgba(255,82,82,0); } 100% { box-shadow: 0 0 0 0 rgba(255,82,82,0); } }
        h1 { font-family: var(--font-display); font-weight: 800; font-size: clamp(44px, 7vw, 92px); letter-spacing: -0.045em; line-height: 0.98; }
        .grad { background: linear-gradient(100deg, var(--cool), var(--teal) 38%, var(--amber) 70%, var(--hot)); -webkit-background-clip: text; background-clip: text; color: transparent; filter: drop-shadow(0 0 40px rgba(255, 45, 60, 0.35)); }
        .hero-intro { margin-top: 26px; max-width: 560px; color: var(--text-2); font-size: 17px; }
        .hero-cta { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 34px; }
        .hero-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-top: 52px; max-width: 640px; }
        .hero-copy { position: relative; z-index: 2; }
        .hero-visual { position: relative; display: flex; align-items: flex-end; justify-content: center; height: clamp(420px, 78vh, 780px); z-index: 1; overflow: visible; }
        .hero-visual-parallax { position: relative; display: flex; align-items: flex-end; justify-content: center; height: 100%; width: 100%; }
        .figure-glow { position: absolute; bottom: -10%; left: 50%; width: 480px; height: 480px; transform: translateX(-50%); border-radius: 50%; z-index: 0; pointer-events: none; filter: blur(70px); opacity: 0.5; background: radial-gradient(circle, rgba(255,45,60,.4), rgba(138,15,26,.2) 45%, transparent 72%); }
        .figure { position: relative; z-index: 1; height: 118%; max-height: 780px; width: auto; max-width: none; object-fit: contain; object-position: bottom center; -webkit-mask-image: radial-gradient(ellipse 62% 88% at 50% 42%, #000 55%, transparent 100%); mask-image: radial-gradient(ellipse 62% 88% at 50% 42%, #000 55%, transparent 100%); filter: drop-shadow(0 30px 50px rgba(0,0,0,.5)); }
        .mono-fallback { position: relative; z-index: 1; width: 260px; height: 260px; border-radius: 50%; display: grid; place-items: center; background: radial-gradient(circle at 30% 20%, rgba(255,45,60,.3), transparent 60%), radial-gradient(circle at 80% 90%, rgba(138,15,26,.25), transparent 60%), var(--bg-3); }
        .mono-fallback span { font-family: var(--font-display); font-weight: 700; font-size: 64px; letter-spacing: -0.03em; background: linear-gradient(120deg, var(--cool), var(--teal), var(--amber)); -webkit-background-clip: text; background-clip: text; color: transparent; }
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr; }
          .hero-visual { order: -1; height: 380px; }
          .figure { height: 100%; max-height: 420px; }
          .hero-stats { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
      <style jsx global>{`
        .role-line { font-family: var(--font-mono); font-size: clamp(15px, 2.4vw, 22px); color: var(--text-2); margin-top: 22px; min-height: 1.4em; }
        .role-line .caret { color: var(--teal); animation: blink 1s steps(1) infinite; }
        @keyframes blink { 50% { opacity: 0; } }
        .stat { border: 1px solid var(--border); background: var(--surface); border-radius: 14px; padding: 18px 16px; position: relative; overflow: hidden; }
        .stat .n { font-family: var(--font-display); font-size: 30px; font-weight: 700; letter-spacing: -0.02em; background: linear-gradient(120deg, var(--text), var(--text-2)); -webkit-background-clip: text; background-clip: text; color: transparent; }
        .stat .l { font-size: 11.5px; color: var(--muted); font-family: var(--font-mono); letter-spacing: 0.03em; margin-top: 6px; text-transform: uppercase; }
        .stat::after { content: ""; position: absolute; top: 0; left: 0; width: 100%; height: 2px; background: linear-gradient(90deg, var(--cool), var(--teal), transparent); opacity: 0.7; }
      `}</style>
    </header>
  );
}
