// @ts-nocheck
// Inner-page shell in the homepage's "Living Type" style.
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { SiteFooter } from "./site";
import "./home2.css";
import "./inner.css";

const IMG = "https://hepkqzdpmntrzsmbxxxj.supabase.co/storage/v1/object/public/site-images/v2/";
export function Pic({ name, alt = "" }) {
  const [ok, setOk] = useState(true);
  return ok ? <img src={IMG + name + ".jpg"} alt={alt} onError={() => setOk(false)} /> : null;
}
const NAV = [["/how-it-works", "How it works"], ["/services", "Services"], ["/about", "About"], ["/principles", "Principles"], ["/faq", "FAQs"]];

export function Shell({ title, mark, words, photos, lede, children, close }) {
  useEffect(() => { document.title = "SeedLine · " + words; }, [words]);
  return (
    <div className="h2">
      <section className="in-hero">
        <div className="h2-bg" aria-hidden="true">
          {["fill", "ghost"].map((c, i) => <div key={c} className={"h2-mq " + (i ? "r " : "l ") + c}><span>{(words + " · ").repeat(3)}</span><span>{(words + " · ").repeat(3)}</span></div>)}
        </div>
        <div className="h2-wrap">
          <header className="h2-nav">
            <Link to="/" className="h2-brand"><svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><rect width="34" height="34" rx="9" fill="#13306B" /><path d="M17 26V15M17 18c0-4 3-6 7-6 0 4-3 6-7 6zM17 21c0-3-2.5-5-6-5 0 3 2.5 5 6 5z" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" /><circle cx="25" cy="25" r="2.4" fill="#D9A93A" /></svg>SeedLine</Link>
            <nav className="in-links" aria-label="Site">{NAV.map(([to, t]) => <NavLink key={to} to={to}>{t}</NavLink>)}</nav>
            <Link to="/start" className="h2-btn gold sm">Free Health Check</Link>
          </header>
          <div className={"in-head" + (photos ? "" : " solo")}>
            <div className="h2-up"><h1>{title} <span>{mark}</span></h1><p>{lede}</p></div>
            {photos && <div className="in-photos">{photos.map(([n, label, bg]) => <figure key={n} className="h2-card" style={{ background: bg }}><Pic name={n} /><figcaption className="h2-chip">{label}</figcaption></figure>)}</div>}
          </div>
        </div>
      </section>
      {children}
      {close && <section className="h2-close"><div className="h2-wrap"><h2>{close[0]} <span>{close[1]}</span></h2><Link to="/start" className="h2-btn gold" style={{ marginTop: 36 }}>Start your Financial Health Check</Link></div></section>}
      <SiteFooter />
    </div>
  );
}
