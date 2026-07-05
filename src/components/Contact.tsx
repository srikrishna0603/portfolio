"use client";
import { useState } from "react";
import { Mail, Phone, MapPin, Send, Github, Linkedin } from "lucide-react";
import Reveal from "./Reveal";
import { person } from "@/lib/data";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact — ${name}`);
    const body = encodeURIComponent(`${msg}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${person.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow"><span className="hx">0x08</span> Contact</span>
          <h2 className="h-sec">Let&apos;s build something.</h2>
          <div className="avail"><span className="dot-live" /> Open to Software Developer roles &amp; internships</div>
        </Reveal>
        <div className="contact-grid">
          <Reveal>
            <div className="contact-info">
              <a className="ci" href={`mailto:${person.email}`} data-cursor>
                <div className="ic"><Mail size={19} /></div>
                <div><div className="lab">Email</div><div className="val">{person.email}</div></div>
              </a>
              <a className="ci" href={`tel:${person.phoneHref}`} data-cursor>
                <div className="ic"><Phone size={19} /></div>
                <div><div className="lab">Phone</div><div className="val">{person.phone}</div></div>
              </a>
              <div className="ci" data-cursor>
                <div className="ic"><MapPin size={19} /></div>
                <div><div className="lab">Location</div><div className="val">{person.location}</div></div>
              </div>
              <div className="socials">
                <a className="sbtn" href={person.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" data-cursor><Github size={17} /></a>
                <a className="sbtn" href={person.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" data-cursor><Linkedin size={17} /></a>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <form className="form" onSubmit={submit}>
              <div className="field">
                <label htmlFor="cn">Name</label>
                <input id="cn" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" data-cursor />
              </div>
              <div className="field">
                <label htmlFor="ce">Email</label>
                <input id="ce" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" data-cursor />
              </div>
              <div className="field">
                <label htmlFor="cm">Message</label>
                <textarea id="cm" rows={5} required value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="What would you like to build together?" data-cursor />
              </div>
              <button type="submit" className="btn primary" data-cursor style={{ justifyContent: "center" }}>
                <Send size={16} /> Send Message
              </button>
            </form>
          </Reveal>
        </div>
      </div>
      <style jsx>{`
        .avail { display: inline-flex; align-items: center; gap: 9px; font-size: 13.5px; color: var(--text-2); padding: 9px 15px; border: 1px solid var(--border); border-radius: 999px; background: var(--surface); margin-top: 4px; }
        .dot-live { width: 7px; height: 7px; border-radius: 50%; background: var(--teal); box-shadow: 0 0 0 0 rgba(63,217,198,.6); animation: pulse 2s infinite; }
        @keyframes pulse { 70% { box-shadow: 0 0 0 8px rgba(63,217,198,0); } 100% { box-shadow: 0 0 0 0 rgba(63,217,198,0); } }
        .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; margin-top: 44px; }
        .contact-info { display: flex; flex-direction: column; gap: 16px; }
        .ci { display: flex; gap: 14px; align-items: center; padding: 16px; border: 1px solid var(--border); border-radius: 14px; background: var(--surface); transition: 0.3s; }
        .ci:hover { border-color: var(--border-strong); background: var(--surface-2); }
        .ic { width: 42px; height: 42px; border-radius: 11px; display: grid; place-items: center; border: 1px solid var(--border); color: var(--teal); flex-shrink: 0; }
        .lab { font-size: 11.5px; font-family: var(--font-mono); color: var(--muted); text-transform: uppercase; letter-spacing: 0.05em; }
        .val { font-size: 14.5px; color: var(--text); word-break: break-all; }
        .socials { display: flex; gap: 10px; margin-top: 2px; }
        .sbtn { width: 40px; height: 40px; border-radius: 11px; border: 1px solid var(--border); background: var(--surface); display: grid; place-items: center; color: var(--text-2); transition: 0.25s; }
        .sbtn:hover { color: var(--text); border-color: var(--border-strong); background: var(--surface-2); transform: translateY(-2px); }
        .form { display: flex; flex-direction: column; gap: 14px; }
        label { display: block; font-size: 12.5px; font-family: var(--font-mono); color: var(--muted); margin-bottom: 7px; text-transform: uppercase; letter-spacing: 0.04em; }
        input, textarea { width: 100%; padding: 13px 15px; border-radius: 12px; border: 1px solid var(--border); background: var(--surface); color: var(--text); font-size: 14.5px; transition: 0.25s; resize: vertical; }
        input:focus, textarea:focus { outline: none; border-color: var(--cool); background: var(--surface-2); box-shadow: 0 0 0 4px rgba(91,140,255,.12); }
        @media (max-width: 820px) { .contact-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}
