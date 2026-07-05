export default function Footer() {
  return (
    <footer>
      <div className="wrap foot-inner">
        <p>© 2026 N. Sri Krishna Sowri · Built with intent.</p>
        <p>Hyderabad, IN · <span className="hl">Available for opportunities</span></p>
      </div>
      <style>{`
        footer { border-top: 1px solid var(--border); padding: 44px 0 40px; margin-top: 40px; }
        .foot-inner { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 18px; }
        .foot-inner p { font-size: 13px; color: var(--muted); font-family: var(--font-mono); }
        .foot-inner .hl { color: var(--teal); }
      `}</style>
    </footer>
  );
}
