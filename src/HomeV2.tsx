// @ts-nocheck
// SeedLine homepage v2 ("Living Type"): white hero with moving words and photo cards,
// three generations, how it works, the four stages, closing call to action.
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { WebFooter, WebNav, usePage } from "./Web";
import { GROWTH } from "./Pages";
import "./home2.css";

// Photos live in the public "site-images" bucket of the SeedLine Supabase project.
const IMG = "https://hepkqzdpmntrzsmbxxxj.supabase.co/storage/v1/object/public/site-images/v2/";

function Photo({ name, alt }) {
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  return <img src={IMG + name + ".jpg"} alt={alt} loading="lazy" decoding="async" onError={() => setOk(false)} />;
}

const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 9h12M10 4l5 5-5 5" /></svg>
);

const ICON = {
  cushion: "M8 5h8M9 5V3h6v2M7 7c-2 2-2 11 1 13h8c3-2 3-11 1-13z",
  school: "M2 9l10-4 10 4-10 4zM6 11v5c0 2 12 2 12 0v-5",
  home: "M3 11l9-7 9 7M5 9v11h14V9M10 20v-5h4v5",
  trips: "M2 16l20-8-6 12-3-5zM13 15l3-7",
  will: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h4"
};

const CARDS = [
  { key: "cushion", label: "A cushion we keep", bg: "var(--seed)", h: 300, alt: "A jar of naira notes with a green sprout growing from it" },
  { key: "school", label: "School fees, sorted", bg: "var(--sprout)", h: 370, alt: "Three schoolchildren jumping for joy" },
  { key: "home", label: "Our first home", bg: "var(--navy)", h: 440, big: true, alt: "A small white house with a gold key" },
  { key: "trips", label: "Hajj & holidays", bg: "var(--gold)", h: 370, alt: "A passport, boarding passes and sunglasses laid out for a trip" },
  { key: "will", label: "Our wishes, written", bg: "var(--stalk)", h: 300, alt: "A sealed envelope and fountain pen among floating shapes" }
];

const GENS = [
  { key: "plant", year: "2026", tone: "#B4472A", title: "You plant.", text: "Healthy money habits, and a reserve that holds.", alt: "A young couple lifting their laughing toddler",
    plant: "M12 21v-5M12 17c-2-.5-3-2-3-3.5 1.8.3 2.8 1.5 3 3M12 16.5c2-.5 3-2 3-3.5-1.8.3-2.8 1.5-3 3" },
  { key: "grow", year: "2046", tone: "#1E7A4E", title: "They grow.", text: "A next generation that learns about money and starts stronger.", alt: "Graduates throwing their caps in the air",
    plant: "M12 21V9M12 17c-3-.7-4.5-2.7-4.5-5 2.6.4 4.1 2.2 4.5 4.3M12 13c3-.7 4.5-2.7 4.5-5-2.6.4-4.1 2.2-4.5 4.3" },
  { key: "harvest", year: "2066", tone: "#9A7318", title: "They harvest.", text: "Assets passed on clearly, in line with your values, and generosity that keeps giving.", alt: "A grandmother laughing with her grandchildren at a picnic",
    plant: "M12 22V8M12 18c-3-.7-4.5-2.7-4.5-5 2.6.4 4.1 2.2 4.5 4.3M12 14c3-.7 4.5-2.7 4.5-5-2.6.4-4.1 2.2-4.5 4.3", grain: true }
];

function useSeen() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: "-80px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}

const Words = ({ text, cls, dir }) => (
  <div className={`h2-mq ${dir} ${cls}`}><span>{text}&nbsp;</span><span>{text}&nbsp;</span></div>
);

export default function HomeV2() {
  const [genRef, genSeen] = useSeen();
  usePage("SeedLine · Make more of what your household earns", "SeedLine helps households understand their finances, make better decisions with their money and build a purposeful financial future.");

  return (
    <div className="h2">
      <section className="h2-hero">
        <div className="h2-bg" aria-hidden="true">
          <Words dir="l" cls="fill" text="SeedLine · Seed · Sprout · Stalk · Harvest ·" />
          <Words dir="r" cls="ghost" text="Plant today · Feed generations ·" />
          <Words dir="l" cls="fill" text="Harvest · Stalk · Sprout · Seed · SeedLine ·" />
          <Words dir="r" cls="ghost" text="Every naira · Every generation ·" />
        </div>

        <div className="w h2-navhost"><WebNav /></div>
        <div className="h2-wrap">
          <div className="h2-hero-text">
            <div className="h2-pill h2-mono h2-up">FOR INDIVIDUALS, COUPLES AND FAMILIES</div>
            <h1 className="h2-up d1">Make more of what your <span>household earns.</span></h1>
            <p className="h2-lede h2-up d2">Understand where your money stands, make better decisions with it and build a financial future with purpose.</p>
            <div className="h2-ctas h2-up d3">
              <Link to="/health-check" className="h2-btn gold">Understand your financial health <Arrow /></Link>
              <Link to="/how-it-works" className="h2-btn ghost">See how it works</Link>
            </div>
            <div className="h2-dots h2-up d3">
              <span><i />Six dimensions</span><span><i />Four growth stages</span><span><i />New Health Check in development</span>
            </div>
          </div>

          <div className="h2-cards">
            {CARDS.map(c => (
              <figure key={c.key} className={"h2-card" + (c.big ? " big" : "")} style={{ height: c.h, background: c.bg, margin: 0 }}>
                <Photo name={c.key} alt={c.alt} />
                <span className="h2-badge" style={{ background: c.bg }} aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={c.key === "trips" ? "#0A1A3F" : "#fff"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={ICON[c.key]} /></svg>
                </span>
                <figcaption className="h2-chip">{c.label}</figcaption>
              </figure>
            ))}
          </div>
          <p className="h2-note">Photos are illustrative.</p>
        </div>
      </section>

      <section className="h2-gen" ref={genRef}>
        <div className="h2-wrap">
          <div className="h2-eyebrow h2-mono" style={{ color: "#B4472A" }}>THREE GENERATIONS · ONE LINE</div>
          <h2>The decisions you make this year can shape generations.</h2>
          <div className="h2-gen-row">
            {GENS.map(g => (
              <article key={g.key} className={"h2-gen-col" + (genSeen ? " on" : "")}>
                <div className="h2-gen-photo">
                  <Photo name={g.key} alt={g.alt} />
                  <span className="h2-plant" aria-hidden="true">
                    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#13306B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d={g.plant} />
                      {g.grain && <><ellipse cx="10.6" cy="6" rx="1.3" ry="2.2" fill="#D9A93A" stroke="none" /><ellipse cx="13.4" cy="6" rx="1.3" ry="2.2" fill="#D9A93A" stroke="none" /><ellipse cx="12" cy="3" rx="1.3" ry="2.2" fill="#D9A93A" stroke="none" /></>}
                    </svg>
                  </span>
                </div>
                <div className="h2-gen-year h2-mono" style={{ color: g.tone }}>{g.year}</div>
                <h3>{g.title}</h3>
                <p>{g.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="h2-steps" aria-label="How it works">
        <div className="h2-wrap">
          <div className="h2-step"><b className="h2-mono">01</b><h3>Understand your position</h3><p>Look at income, savings, debts, assets, protection and plans together.</p></div>
          <div className="h2-step"><b className="h2-mono">02</b><h3>Decide what comes first</h3><p>See what could set you back, and choose a next step that fits your household.</p></div>
          <div className="h2-step"><b className="h2-mono">03</b><h3>Build and keep going</h3><p>Strengthen, grow and protect, and review as life changes. <Link to="/how-it-works" style={{ color: "#D9A93A" }}>How it works</Link></p></div>
        </div>
      </section>

      <section className="h2-stages">
        <div className="h2-wrap h2-stages-head">
          <div>
            <div className="h2-eyebrow h2-mono" style={{ color: "#D9A93A" }}>THE FOUR STAGES</div>
            <h2>Every household is somewhere on the line.</h2>
          </div>
          <p>No judgement. Your stage reflects your wider financial health, not your income or net worth alone.</p>
        </div>
        <div className="h2-panels">
          {GROWTH.map((g, i) => (
            <div key={g.name} className={"h2-panel " + (g.name === "Harvest" ? "harvest" : "")} style={{ background: g.bg }}>
              <div className="n">{"0" + (i + 1)}</div>
              <div className="nm">{g.name}</div>
              <p className="feel">{g.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="h2-close">
        <div className="h2-wrap">
          <h2>What will your <span>grandchildren</span> harvest?</h2>
          <p>It starts with knowing where you stand today.</p>
          <Link to="/health-check" className="h2-btn gold" style={{ marginTop: 36, minHeight: 60, padding: "0 32px", fontSize: 18 }}>Understand your financial health <Arrow /></Link>
        </div>
        <div className="h2-close-mq h2-mono" aria-hidden="true">
          <Words dir="s" cls="" text="SEED · SPROUT · STALK · HARVEST · SEED · SPROUT · STALK · HARVEST · SEED · SPROUT · STALK · HARVEST ·" />
        </div>
      </section>

      <WebFooter />
    </div>
  );
}
