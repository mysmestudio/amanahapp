// @ts-nocheck
// SeedLine homepage v2 ("Living Type"): white hero with moving words and photo cards,
// three generations, how it works, the four stages, closing call to action.
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { SiteFooter } from "./site";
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

const Mark = () => (
  <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
    <rect width="34" height="34" rx="9" fill="#13306B" />
    <path d="M17 26V15M17 18c0-4 3-6 7-6 0 4-3 6-7 6zM17 21c0-3-2.5-5-6-5 0 3 2.5 5 6 5z" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="25" cy="25" r="2.4" fill="#D9A93A" />
  </svg>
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
  { key: "plant", year: "2026", tone: "#B4472A", title: "You plant.", text: "A plan for this month's money, and a cushion that holds.", alt: "A young couple lifting their laughing toddler",
    plant: "M12 21v-5M12 17c-2-.5-3-2-3-3.5 1.8.3 2.8 1.5 3 3M12 16.5c2-.5 3-2 3-3.5-1.8.3-2.8 1.5-3 3" },
  { key: "grow", year: "2046", tone: "#1E7A4E", title: "They grow.", text: "Children who finish school without family debt, and understand money.", alt: "Graduates throwing their caps in the air",
    plant: "M12 21V9M12 17c-3-.7-4.5-2.7-4.5-5 2.6.4 4.1 2.2 4.5 4.3M12 13c3-.7 4.5-2.7 4.5-5-2.6.4-4.1 2.2-4.5 4.3" },
  { key: "harvest", year: "2066", tone: "#9A7318", title: "They harvest.", text: "Assets passed on clearly, shares settled under Islamic law, and a waqf that keeps giving.", alt: "A grandmother laughing with her grandchildren at a picnic",
    plant: "M12 22V8M12 18c-3-.7-4.5-2.7-4.5-5 2.6.4 4.1 2.2 4.5 4.3M12 14c3-.7 4.5-2.7 4.5-5-2.6.4-4.1 2.2-4.5 4.3", grain: true }
];

const STAGES = [
  { n: "01", name: "Seed", range: "0–34", feel: "Money runs out before the month does.", goal: "A little left over each month, and kept.", bg: "var(--seed)" },
  { n: "02", name: "Sprout", range: "35–59", feel: "Surprises hurt, but you get through them.", goal: "A real cushion and no new debt.", bg: "var(--sprout)" },
  { n: "03", name: "Stalk", range: "60–79", feel: "Steady at home. Now make your money work.", goal: "Savings growing in places you have checked.", bg: "var(--stalk)" },
  { n: "04", name: "Harvest", range: "80–100", feel: "You are building something that outlives you.", goal: "A written will, and children who understand money.", bg: "var(--harvest)", cls: "harvest" }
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

const QUESTIONS = [
  "How much of your income can you comfortably set aside?",
  "Where does your money go every month?",
  "Are you making enough progress towards your goals?",
  "Are your savings and investments working towards the right things?",
  "Is your family financially prepared for the unexpected?"
];
const WHO = [
  ["Young professionals", "You're earning, building your career and thinking about what comes next. Make sure your money is moving in the right direction."],
  ["Growing families", "From raising children to buying a home, your responsibilities are increasing. Bring your family's goals into one clear plan."],
  ["Business owners", "Your business may be growing, but are your personal finances growing with it? Build a more deliberate approach to managing and preserving your wealth."],
  ["Established professionals", "You've worked hard to build what you have. Now think about protecting it, growing it and preparing for the next generation."],
  ["In the diaspora", "Managing money across countries can be complicated. Bring structure and clarity to your goals, wherever life takes you."]
];

function Problem() {
  const [i, setI] = useState(0);
  return (
    <section className="h2-q">
      <div className="h2-wrap">
        <h2>Your money should have a plan. <span>Your future deserves one.</span></h2>
        <p className="h2-q-sub">You earn. You spend. You save when you can. But do you really know:</p>
        <button className="h2-q-card" onClick={() => setI((i + 1) % QUESTIONS.length)} aria-live="polite">
          <b className="h2-mono">{i + 1} / {QUESTIONS.length}</b><span key={i} className="h2-up">{QUESTIONS[i]}</span><em>Next question <Arrow /></em>
        </button>
        <p className="h2-q-sub">The problem isn't always how much you earn. Sometimes it's not having a clear plan for what you have. <strong>That's where SeedLine comes in.</strong></p>
      </div>
    </section>
  );
}

function WhoAndOffice() {
  const [w, setW] = useState(1);
  return (
    <>
      <section className="h2-q alt">
        <div className="h2-wrap">
          <h2>Wherever you are in life, there's a future worth planning for.</h2>
          <div className="h2-who">{WHO.map(([t], k) => <button key={t} aria-pressed={w === k} onClick={() => setW(k)}>{t}</button>)}</div>
          <p key={w} className="h2-who-text h2-up">{WHO[w][1]}</p>
        </div>
      </section>
      <section className="h2-office">
        <div className="h2-wrap">
          <h2>What if you had the support <span>wealthy families have always had?</span></h2>
          <p>Wealthy families often have dedicated people helping them organise their finances, protect their assets and plan for future generations. It's called a family office. SeedLine brings that way of planning within reach of more families.</p>
          <Link to="/services" className="h2-btn gold">Discover SeedLine <Arrow /></Link>
        </div>
      </section>
    </>
  );
}

export default function HomeV2() {
  const [genRef, genSeen] = useSeen();
  useEffect(() => { document.title = "SeedLine · Every naira, working for the people you love"; }, []);

  return (
    <div className="h2">
      <section className="h2-hero">
        <div className="h2-bg" aria-hidden="true">
          <Words dir="l" cls="fill" text="SeedLine · Seed · Sprout · Stalk · Harvest ·" />
          <Words dir="r" cls="ghost" text="Plant today · Feed generations ·" />
          <Words dir="l" cls="fill" text="Harvest · Stalk · Sprout · Seed · SeedLine ·" />
          <Words dir="r" cls="ghost" text="Every naira · Every generation ·" />
        </div>

        <div className="h2-wrap">
          <header className="h2-nav">
            <Link to="/" className="h2-brand"><Mark />SeedLine</Link>
            <nav className="h2-links" aria-label="Site">
              <Link to="/how-it-works">How it works</Link>
              <Link to="/services">Services</Link>
              <Link to="/about">About</Link>
              <Link to="/principles">Principles</Link>
              <Link to="/faq">FAQs</Link>
            </nav>
            <Link to="/start" className="h2-btn gold sm">Free Financial Health Check</Link>
          </header>

          <div className="h2-hero-text">
            <div className="h2-pill h2-mono h2-up">FOR FAMILIES WHO PLAN TOGETHER</div>
            <h1 className="h2-up d1">Every naira, working for <span>the people you love.</span></h1>
            <p className="h2-lede h2-up d2">Understand where you stand, discover what you can put towards your future, and build a practical plan for your family's goals.</p>
            <div className="h2-ctas h2-up d3">
              <Link to="/start" className="h2-btn gold">Start your free Financial Health Check <Arrow /></Link>
              <Link to="/how-it-works" className="h2-btn ghost">See how it works</Link>
            </div>
            <div className="h2-dots h2-up d3">
              <span><i />Free</span><span><i />A few minutes</span><span><i />Answers stay on your phone</span>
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

      <Problem />

      <section className="h2-gen" ref={genRef}>
        <div className="h2-wrap">
          <div className="h2-eyebrow h2-mono" style={{ color: "#B4472A" }}>THREE GENERATIONS · ONE LINE</div>
          <h2>The decisions you make this year are your grandchildren's inheritance.</h2>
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
          <div className="h2-step"><b className="h2-mono">01</b><h3>Check your financial health</h3><p>Six parts of your family's money, scored in a few minutes.</p></div>
          <div className="h2-step"><b className="h2-mono">02</b><h3>Get your Family Wealth Plan</h3><p>A paid, one-off written plan: cash flow, cushion, protection, goals, zakat and inheritance. <Link to="/services" style={{color:"var(--gold)"}}>See the plan</Link></p></div>
          <div className="h2-step"><b className="h2-mono">03</b><h3>Act and stay on track</h3><p>Review your plan as life changes, with licensed providers when you need them.</p></div>
        </div>
      </section>

      <WhoAndOffice />

      <section className="h2-stages">
        <div className="h2-wrap h2-stages-head">
          <div>
            <div className="h2-eyebrow h2-mono" style={{ color: "#D9A93A" }}>THE FOUR STAGES</div>
            <h2>Every family is somewhere on the line.</h2>
          </div>
          <p>No judgement. Just where you are today, and the next step up.</p>
        </div>
        <div className="h2-panels">
          {STAGES.map(s => (
            <div key={s.n} className={"h2-panel " + (s.cls || "")} style={{ background: s.bg }}>
              <div className="n">{s.n}</div>
              <div className="nm">{s.name}</div>
              <div className="sc h2-mono">SCORE {s.range}</div>
              <p className="feel">{s.feel}</p>
              <div className="goal"><span className="h2-mono">NEXT GOAL</span>{s.goal}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="h2-close">
        <div className="h2-wrap">
          <h2>What will your <span>grandchildren</span> harvest?</h2>
          <p>Every harvest starts with a seed. It begins with knowing where you stand today.</p>
          <Link to="/start" className="h2-btn gold" style={{ marginTop: 36, minHeight: 60, padding: "0 32px", fontSize: 18 }}>Start your free Financial Health Check <Arrow /></Link>
        </div>
        <div className="h2-close-mq h2-mono" aria-hidden="true">
          <Words dir="s" cls="" text="SEED · SPROUT · STALK · HARVEST · SEED · SPROUT · STALK · HARVEST · SEED · SPROUT · STALK · HARVEST ·" />
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
