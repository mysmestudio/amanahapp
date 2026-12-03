// Public website shell: navigation, footer and the shared building blocks of the inner pages.
import { useEffect, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import "./web.css";

export const CONTACT_EMAIL = "Ebrahimdurosimi@outlook.com";
export const CTA = { to: "/health-check", label: "Understand your financial health" };
const IMG = "https://hepkqzdpmntrzsmbxxxj.supabase.co/storage/v1/object/public/site-images/v2/";

export const NAV: [string, string][] = [["/how-it-works", "How it works"], ["/services", "What we help with"], ["/about", "About"], ["/principles", "Principles"], ["/faqs", "FAQs"], ["/contact", "Contact"]];

export function usePage(title: string, description: string) {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [title, description]);
}

export const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 9h12M10 4l5 5-5 5" /></svg>
);

const Mark = () => (
  <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
    <rect width="34" height="34" rx="9" fill="#13306B" />
    <path d="M17 26V15M17 18c0-4 3-6 7-6 0 4-3 6-7 6zM17 21c0-3-2.5-5-6-5 0 3 2.5 5 6 5z" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="25" cy="25" r="2.4" fill="#D9A93A" />
  </svg>
);

export function WebNav() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  return (
    <header className={"w-nav" + (open ? " open" : "")}>
      <Link to="/" className="w-brand"><Mark />SeedLine</Link>
      <button className="w-menu" aria-expanded={open} aria-controls="w-links" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      <nav id="w-links" className="w-links" aria-label="Site">
        {NAV.map(([to, t]) => <NavLink key={to} to={to}>{t}</NavLink>)}
      </nav>
      <Link to={CTA.to} className="w-btn gold sm w-nav-cta">Health Check</Link>
    </header>
  );
}

export function WebFooter() {
  return (
    <footer className="w-foot">
      <div className="w-wrap w-foot-top">
        <div className="w-foot-lead">
          <Link to="/" className="w-brand light"><Mark />SeedLine</Link>
          <p>Your household's wealth, growing with purpose.</p>
          <span className="w-stageline" aria-hidden="true"><i /><i /><i /><i /></span>
        </div>
        <nav aria-label="Explore"><b>Explore</b>{NAV.slice(0, 4).map(([to, t]) => <Link key={to} to={to}>{t}</Link>)}</nav>
        <nav aria-label="Get started"><b>Get started</b><Link to="/health-check">Financial Health Check</Link><Link to="/faqs">FAQs</Link><Link to="/contact">Contact us</Link><Link to="/contact?topic=partnership">Partnerships</Link></nav>
      </div>
      <div className="w-mark" aria-hidden="true">Seed<em>Line</em></div>
      <div className="w-wrap w-foot-bottom">
        <span>© 2026 SeedLine · A product of the MSMMI Workshop</span>
        <p>SeedLine provides financial education and planning support. It is not investment, legal, tax or Shariah advice, does not hold money and does not guarantee any financial outcome. For personal decisions, speak to an appropriately licensed or qualified professional.</p>
      </div>
    </footer>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  return <div className="w"><a className="w-skip" href="#main">Skip to content</a><WebNav /><main id="main">{children}</main><WebFooter /></div>;
}

export function Photo({ name, alt }: { name: string; alt: string }) {
  const [ok, setOk] = useState(true);
  return ok ? <img src={IMG + name + ".jpg"} alt={alt} decoding="async" onError={() => setOk(false)} /> : null;
}

export function Eyebrow({ children }: { children: ReactNode }) { return <span className="w-eyebrow">{children}</span>; }

export function Hero({ eyebrow, title, lede, photo, alt, tone = "var(--stalk)", children }: { eyebrow: string; title: ReactNode; lede: string; photo?: string; alt?: string; tone?: string; children?: ReactNode }) {
  return (
    <section className={"w-hero" + (photo ? " has-photo" : "")}>
      <div className="w-wrap w-hero-in">
        <div className="w-hero-text">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1>{title}</h1>
          <p>{lede}</p>
          {children}
        </div>
        {photo && <figure className="w-hero-photo" style={{ background: tone }}><Photo name={photo} alt={alt || ""} /><figcaption>Illustrative image</figcaption></figure>}
      </div>
    </section>
  );
}

export function Head({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return <div className="w-head"><Eyebrow>{eyebrow}</Eyebrow><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

export type Step = { tab: string; title: string; text: string; chips?: string[]; get?: string; tone?: string; note?: string };
// Numbered list on the left, one panel at a time on the right.
export function Stepper({ items, label, getLabel = "You get" }: { items: Step[]; label: string; getLabel?: string }) {
  const [i, setI] = useState(0);
  const s = items[i];
  const num = (n: number) => String(n + 1).padStart(2, "0");
  return (
    <div className="w-step">
      <div className="w-step-tabs" role="group" aria-label={label}>
        {items.map((x, n) => <button key={x.tab} aria-pressed={n === i} onClick={() => setI(n)}><span>{num(n)}</span>{x.tab}</button>)}
      </div>
      <div className="w-step-panel" aria-live="polite" key={i}>
        <b className="w-step-n" style={{ color: s.tone }}>{num(i)}</b>
        <h3>{s.title}</h3>
        <p>{s.text}</p>
        {s.chips && <ul className="w-chips">{s.chips.map(c => <li key={c}>{c}</li>)}</ul>}
        {s.get && <div className="w-get"><small>{getLabel}</small>{s.get}</div>}
        {s.note && <p className="w-note">{s.note}</p>}
        <div className="w-step-nav">
          <span>{i + 1} / {items.length}</span>
          <button aria-label="Previous" disabled={i === 0} onClick={() => setI(i - 1)}><span className="flip"><Arrow /></span></button>
          <button aria-label="Next" disabled={i === items.length - 1} onClick={() => setI(i + 1)}><Arrow /></button>
        </div>
      </div>
    </div>
  );
}

// Two-column cards that open on tap.
export function Reveal({ items, accent = "navy" }: { items: [string, string][]; accent?: "navy" | "gold" }) {
  const [open, setOpen] = useState(0);
  return (
    <div className={"w-reveal " + accent}>
      {items.map(([t, d], n) => (
        <div key={t} className={"w-rcard" + (open === n ? " on" : "")}>
          <button aria-expanded={open === n} onClick={() => setOpen(open === n ? -1 : n)}><span>{t}</span><i aria-hidden="true">+</i></button>
          {open === n && <p>{d}</p>}
        </div>
      ))}
    </div>
  );
}

export function Close({ title, text, to = CTA.to, label = CTA.label }: { title: string; text: string; to?: string; label?: string }) {
  return (
    <section className="w-close"><div className="w-wrap">
      <h2>{title}</h2>
      <p>{text}</p>
      <Link to={to} className="w-btn gold">{label} <Arrow /></Link>
    </div></section>
  );
}

export type Status = "now" | "dev" | "planned";
const STATUS_TEXT: Record<Status, string> = { now: "Available now", dev: "In development", planned: "Planned" };
export function StatusPill({ s }: { s: Status }) { return <span className={"w-status " + s}>{STATUS_TEXT[s]}</span>; }
