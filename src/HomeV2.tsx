// @ts-nocheck
// SeedLine homepage v2 ("Living Type"): white hero with moving words and photo cards,
// three generations, how it works, the four stages, closing call to action.
import { useState } from "react";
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

const Words = ({ text, cls, dir }) => (
  <div className={`h2-mq ${dir} ${cls}`}><span>{text}&nbsp;</span><span>{text}&nbsp;</span></div>
);

const HOUSE = [
  { id: "A", income: "₦2.5m a month", share: 100, facts: [[0, "Spends almost everything"], [0, "Three loans running"], [0, "No reserve if income stops"]], health: [45, 10, 20, 40, 15, 10] },
  { id: "B", income: "₦450k a month", share: 18, facts: [[1, "Saves every month"], [1, "No consumer debt"], [1, "Three months' reserve"]], health: [70, 75, 85, 35, 55, 70] }
];
const SHORT = ["Cash flow", "Reserves", "Debt", "Assets", "Protection", "Legacy"];

function TwoHouseholds() {
  const [lens, setLens] = useState("income");
  return (
    <section className="h2-two" aria-labelledby="h2-two-t">
      <div className="h2-wrap">
        <div className="h2-eyebrow h2-mono" style={{ color: "#B4472A" }}>INCOME IS NOT THE WHOLE STORY</div>
        <h2 id="h2-two-t">Which household is better off?</h2>
        <div className="h2-lens" role="group" aria-label="Compare the two households">
          <button aria-pressed={lens === "income"} onClick={() => setLens("income")}>Compare by income</button>
          <button aria-pressed={lens === "health"} onClick={() => setLens("health")}>Compare by financial health</button>
        </div>
        <div className="h2-two-grid">
          {HOUSE.map(h => (
            <article key={h.id} className={"h2-house" + (lens === "health" && h.id === "B" ? " win" : "") + (lens === "income" && h.id === "A" ? " win" : "")}>
              <span className="h2-mono h2-house-id">HOUSEHOLD {h.id}</span>
              <b className="h2-house-inc">{h.income}</b>
              {lens === "income" ? (
                <div className="h2-house-bar" aria-hidden="true"><i style={{ width: h.share + "%" }} /></div>
              ) : (
                <div className="h2-house-six" aria-label={"Financial health across six dimensions for household " + h.id}>
                  {h.health.map((v, k) => <div key={k}><span>{SHORT[k]}</span><i><em style={{ width: v + "%" }} /></i></div>)}
                </div>
              )}
              <ul>{h.facts.map(([good, t]) => <li key={t} className={good ? "good" : "bad"}>{t}</li>)}</ul>
            </article>
          ))}
        </div>
        <p className="h2-two-verdict" aria-live="polite">{lens === "income"
          ? "By income, it isn't close. Now tap \u201cCompare by financial health\u201d."
          : "Household B is further along. Not because it earns less, but because of what it makes of what it earns."}</p>
        <p className="h2-note" style={{ textAlign: "left" }}>Illustrative households, simplified.</p>
      </div>
    </section>
  );
}

export default function HomeV2() {
  usePage("SeedLine · Make more of what your household earns", "Financial health is more than income. SeedLine helps individuals and families understand their financial health, make better decisions with their money and build a purposeful financial future.");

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
            <p className="h2-lede h2-up d2">SeedLine helps individuals and families understand their financial health, make better decisions with their money and build a purposeful financial future.</p>
            <div className="h2-ctas h2-up d3">
              <Link to="/health-check" className="h2-btn gold">Understand your financial health <Arrow /></Link>
              <Link to="/how-it-works" className="h2-btn ghost">See how it works</Link>
            </div>
            <div className="h2-dots h2-up d3">
              <span><i />More than income</span><span><i />Built for whole households</span><span><i />New Health Check in development</span>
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

      <TwoHouseholds />

      <section className="h2-stages h2-journey" aria-labelledby="h2-journey-t">
        <div className="h2-wrap h2-stages-head">
          <div>
            <div className="h2-eyebrow h2-mono" style={{ color: "#D9A93A" }}>YOUR JOURNEY</div>
            <h2 id="h2-journey-t">Every household is somewhere on the line.</h2>
          </div>
          <p>Seed, Sprout, Stalk, Harvest. A journey, not a ranking. Your stage reflects how your finances are growing, not how much you earn.</p>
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
        <div className="h2-close">
          <div className="h2-wrap">
            <h2>Where is <span>your</span> household today?</h2>
            <p>Find out, then take the next step towards a future with purpose.</p>
            <div className="h2-ctas">
              <Link to="/health-check" className="h2-btn gold" style={{ minHeight: 60, padding: "0 32px", fontSize: 18 }}>Understand your financial health <Arrow /></Link>
              <Link to="/how-it-works" className="h2-btn line">How SeedLine works</Link>
            </div>
          </div>
          <div className="h2-close-mq h2-mono" aria-hidden="true">
            <Words dir="s" cls="" text="SEED · SPROUT · STALK · HARVEST · SEED · SPROUT · STALK · HARVEST · SEED · SPROUT · STALK · HARVEST ·" />
          </div>
        </div>
      </section>

      <WebFooter />
    </div>
  );
}
