// @ts-nocheck
// SeedLine homepage v2 ("Living Type"): white hero with moving words and photo cards,
// three generations, how it works, the four stages, closing call to action.
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { WebFooter, WebNav, usePage } from "./Web";
import { GROWTH, DIMENSIONS } from "./Pages";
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

const HOUSE = [
  { id: "A", income: "₦2.5m a month", share: 100, facts: [[0, "Spends almost everything, every month"], [0, "Three loans running"], [0, "No reserve if income stops"], [0, "Nothing written down for the family"]], health: [45, 10, 20, 40, 15, 10] },
  { id: "B", income: "₦450k a month", share: 18, facts: [[1, "Saves a set amount every month"], [1, "No consumer debt"], [1, "Three months' reserve put aside"], [1, "Wishes written down and shared"]], health: [70, 75, 85, 35, 55, 70] }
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
          ? "By income alone, it isn't close. Now compare them by financial health."
          : "Household B is further along. Not because it earns less, but because of what it makes of what it earns."}</p>
        <p className="h2-note" style={{ textAlign: "left" }}>Illustrative households, simplified.</p>
      </div>
    </section>
  );
}

export default function HomeV2() {
  const [genRef, genSeen] = useSeen();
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

      <TwoHouseholds />

      <section className="h2-dims">
        <div className="h2-wrap">
          <div className="h2-dims-head">
            <div>
              <div className="h2-eyebrow h2-mono" style={{ color: "#1E7A4E" }}>THE WHOLE PICTURE</div>
              <h2>Six dimensions of financial health.</h2>
            </div>
            <p>SeedLine looks at all six together, because strength in one area can hide weakness in another. <Link to="/how-it-works">How the assessment works</Link></p>
          </div>
          <ol className="h2-dims-grid">
            {DIMENSIONS.map(([name, w, text], i) => (
              <li key={name}>
                <span className="h2-mono">{String(i + 1).padStart(2, "0")}</span>
                <b>{name}</b>
                <p>{text}</p>
                <em className="h2-mono">{w}%</em>
              </li>
            ))}
          </ol>
          <p className="h2-dims-note">Each figure is that dimension's share of the overall Financial Health Score.</p>
        </div>
      </section>

      <section className="h2-steps" aria-labelledby="h2-steps-t">
        <div className="h2-wrap">
          <div className="h2-steps-head">
            <div className="h2-eyebrow h2-mono" style={{ color: "#D9A93A" }}>FROM CLARITY TO ACTION</div>
            <h2 id="h2-steps-t">A score is where SeedLine starts, not where it ends.</h2>
          </div>
          <div className="h2-steps-grid">
            {[["Understand", "See your household's full financial position."], ["Recognise", "Know your strengths, and where you are exposed."], ["Prioritise", "Find what needs attention first."], ["Decide", "Make informed, practical choices."], ["Track", "See real improvement over time."], ["Build", "Grow a more resilient, purposeful future."]].map(([t, d], i) => (
              <div className="h2-step" key={t}><b className="h2-mono">{String(i + 1).padStart(2, "0")}</b><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
          <Link to="/how-it-works" className="h2-btn white sm" style={{ marginTop: 40 }}>See the full journey <Arrow /></Link>
        </div>
      </section>

      <section className="h2-stages">
        <div className="h2-wrap h2-stages-head">
          <div>
            <div className="h2-eyebrow h2-mono" style={{ color: "#D9A93A" }}>THE FOUR GROWTH STAGES</div>
            <h2>A journey, not a ranking.</h2>
          </div>
          <p>Your stage describes how your household's finances are developing: resilience, preparedness and capacity for steady progress. It is never a measure of income, net worth or your worth as a family.</p>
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

      <section className="h2-gen" ref={genRef}>
        <div className="h2-wrap">
          <div className="h2-eyebrow h2-mono" style={{ color: "#B4472A" }}>PROSPERITY WITH PURPOSE · THREE GENERATIONS</div>
          <h2>Wealth is not the goal. What it makes possible is.</h2>
          <p className="h2-sub">Protecting the people who depend on you, preparing for what is ahead, and leaving something good behind. The decisions you make this year can shape generations.</p>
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
