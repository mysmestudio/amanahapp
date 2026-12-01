// @ts-nocheck
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useInView, useReducedMotion, animate } from "framer-motion";
import { PlantIcon, STAGE_TONE } from "./Row";
import { STAGES } from "./content";
import { result, load } from "./store";
import { Ic, rise, naira, SiteNav, SiteFooter, ListingModal } from "./site";
import { Logo } from "./ui";
import { HeroScene, IlloPicture, IlloTogether, IlloGrow } from "./art";

function CountUp({ to, fmt = x => Math.round(x), dur = 1.4, start }) {
  const [v, setV] = useState(0);
  useEffect(() => { if (!start) return; const c = animate(0, to, { duration: dur, ease: [.16, 1, .3, 1], onUpdate: setV }); return () => c.stop(); }, [start, to]);
  return <>{fmt(v)}</>;
}
const Label = ({ n, children, light }) => <span className={"zl" + (light ? " light" : "")}><b>{n}</b><i />{children}</span>;

/* ---------- seed to harvest: pinned scroll story ---------- */
const STORY = [
  { feels: "Money runs out before the month does.", next: "Make a small gap between money in and money out." },
  { feels: "Steadier now, but one shock could set you back.", next: "Build a three-month cushion and tame debt." },
  { feels: "Money stays, and some of it is working.", next: "Put more to work: halal, and checked first." },
  { feels: "Your wealth works, is written down and is ready to pass on.", next: "Protect it, give from it, and hand it on well." }
];
const GROW = [
  { label: "Seed", paths: [], ellipses: [[12, 15, 4.2, 5.2, 0]], extra: ["M12 9.8c0-2 1.1-3.5 2.8-4.2"] },
  { label: "Sprout", paths: ["M12 21V11.5", "M12 14c-4 0-6-2.5-6-6 3.5 0 6 2 6 6z", "M12 12c0-3.5 2.5-6 6-6 0 3.5-2.5 6-6 6z"], ellipses: [], extra: [] },
  { label: "Stalk", paths: ["M12 22V4", "M12 9c-3 0-5-2-5-5 3 0 5 2 5 5z", "M12 13c3 0 5-2 5-5-3 0-5 2-5 5z", "M12 18c-3 0-5-2-5-5 3 0 5 2 5 5z"], ellipses: [], extra: [] },
  { label: "Harvest", paths: ["M12 22V7"], ellipses: [[12, 4.5, 1.6, 2.5, 0], [9.3, 9, 1.8, 3, -28], [14.7, 9, 1.8, 3, 28], [9.3, 14, 1.8, 3, -28], [14.7, 14, 1.8, 3, 28]], extra: [] }
];
function HeroSeed() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(reduce ? 3 : 0);
  useEffect(() => { if (reduce) return; const t = setInterval(() => setI(n => (n + 1) % 4), 2800); return () => clearInterval(t); }, []);
  const g = GROW[i];
  const draw = k => ({ initial: { pathLength: 0, opacity: 0 }, animate: { pathLength: 1, opacity: 1 }, transition: { pathLength: { duration: 1.3, delay: .15 + k * .22, ease: [.45, 0, .2, 1] }, opacity: { duration: .2, delay: .15 + k * .22 } } });
  return (
    <div className="hs" aria-label={`A seed growing: now at the ${g.label} stage`} role="img">
      <div className="hs-rings" aria-hidden="true"><i /><i /><i /></div>
      <motion.div className="hs-disc" animate={{ scale: [1, 1.025, 1] }} transition={{ duration: 5.6, repeat: Infinity, ease: "easeInOut" }}>
        <AnimatePresence mode="wait">
          <motion.svg key={i} viewBox="0 0 24 24" className="hs-plant" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
            exit={{ opacity: 0, scale: .92, transition: { duration: .35 } }}>
            {g.ellipses.map((e, k) => <motion.ellipse key={"e" + k} fill={i === 0 || i === 3 ? "currentColor" : "none"} cx={e[0]} cy={e[1]} rx={e[2]} ry={e[3]} transform={e[4] ? `rotate(${e[4]} ${e[0]} ${e[1]})` : undefined} {...draw(g.paths.length + k)} />)}
            {[...g.paths, ...g.extra].map((d, k) => <motion.path key={k} d={d} {...draw(k)} />)}
          </motion.svg>
        </AnimatePresence>
        <span className="hs-soil" aria-hidden="true" />
      </motion.div>
      <ol className="hs-steps" aria-hidden="true">{GROW.map((s, k) => <li key={s.label} className={k === i ? "on" : k < i ? "past" : ""}><i />{s.label}</li>)}</ol>
    </div>
  );
}

/* ---------- income is not wealth ---------- */

function Story() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [k, setK] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", p => setK(Math.min(5, Math.max(0, Math.floor(p * 6.0001)))));
  const idea = k === 0, end = k === 5, i = Math.min(3, Math.max(0, k - 1)), st = STAGES[i];
  const bg = idea ? "#2A4FA8" : end ? "#5B3B9E" : STAGE_TONE[i], dark = idea || end || i !== 3;
  const range = `${st.min}–${STAGES[i + 1] ? STAGES[i + 1].min - 1 : 100}`;
  const RAIL = ["The idea", ...STAGES.map(s => s.plant), "You"];
  return (
    <section className="lp-story" ref={ref} aria-label="The big idea, then the four stages from seed to harvest">
      <motion.div className="lp-story-pin" animate={{ backgroundColor: bg, color: dark ? "#FFFFFF" : "#231800" }} transition={{ duration: .35, ease: "easeInOut" }}>
        <div className="lp-wrap lp-story-in">
          <div className="lp-story-top">
            <span className="lp-eyebrow" style={{ color: "inherit", opacity: .8 }}>{idea ? "The big idea" : end ? "Your turn" : "From seed to harvest · every family is somewhere on the line"}</span>
            <ol className="lp-story-rail">{RAIL.map((s, n) => <li key={s} className={n <= k ? "on" : ""}><i /><span>{s}</span></li>)}</ol>
          </div>
          <div className="lp-story-main">
            <AnimatePresence mode="wait">
              <motion.div key={k} className="lp-story-plant" initial={{ opacity: 0, scale: .7, rotate: -10 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: .85, rotate: 6 }} transition={{ duration: .3, ease: [.16, 1, .3, 1] }}>
                {idea ? <span className="lp-story-x">3<em>×</em></span> : end ? <span className="lp-story-q">?</span> : <PlantIcon stage={i} size={150} color={STAGE_TONE[i]} />}
              </motion.div>
            </AnimatePresence>
            <div className="lp-story-copy">
              <AnimatePresence mode="wait">
                <motion.div key={k} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: .3, ease: [.16, 1, .3, 1] }}>
                  {end ? <>
                    <span className="lp-story-range">Seed, sprout, stalk or harvest?</span>
                    <h2 className="lp-story-name idea end">Where does your family stand <span>today?</span></h2>
                    <p className="lp-story-end">About six minutes. No exact figures. A clear next step.</p>
                    <Link to="/start" className="btn gold hx-btn">Take the Family Check<Ic n="arrow" s={20} /></Link>
                  </> : idea ? <>
                    <span className="lp-story-range">Why your income isn't in your score</span>
                    <h2 className="lp-story-name idea">Income is <span>not</span> wealth.</h2>
                    <div className="lp-story-lines">
                      <p><small>Home A</small>Earns ₦1m, spends ₦950k. Keeps ₦50k a month.</p>
                      <p><small>Home B</small>Earns ₦700k, spends ₦550k. Keeps ₦150k: three times more.</p>
                    </div>
                  </> : <>
                    <span className="lp-story-range tnum">Score {range}</span>
                    <h2 className="lp-story-name">{st.plant}<em> · {st.name}</em></h2>
                    <div className="lp-story-lines">
                      <p><small>What it feels like</small>{STORY[i].feels}</p>
                      <p><small>Your next move</small>{STORY[i].next}</p>
                    </div>
                  </>}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <div className="lp-story-foot">
            {!end ? <Link to="/start" className={"btn " + (dark ? "light" : "")}>Take the Family Check · 6 min<Ic n="arrow" s={18} /></Link> : <span />}
            <span className="lp-story-hint">{end ? "Free for families · No sign-up" : "Keep scrolling"}</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* ---------- the three things a family office does ---------- */
const ROWS = [
  { n: "01", Art: IlloPicture, t: "See the whole picture", d: "Know exactly where your family stands today: what you keep, what you owe and what is already working. No exact figures needed.", tag: "SeedLine Family Check", bg: "#F6E7BE" },
  { n: "02", Art: IlloTogether, t: "Plan it together", d: "Husband and wife, one plan. A clear next step for the month ahead, chosen for your family and not copied from anyone else's.", tag: "Your 30-day plan", bg: "#DCE5F7" },
  { n: "03", Art: IlloGrow, t: "Grow it, protect it, pass it on", d: "Build savings, put money to work with care, protect your family, and learn how wealth reaches the people you love, in line with Islamic inheritance.", tag: "Lessons, tools and trusted institutions", bg: "#D5EBDD" }
];
const PROMISES = [
  ["Your money stays yours", "It's held by you, or by a licensed institution you choose. SeedLine never holds your money."],
  ["Honest guidance", "Shaped by your family's needs and Shariah principles, and nothing else. No institution pays to be recommended."],
  ["Clear about cost", "You'll always know what our services cost and how SeedLine earns."],
  ["Private by default", "Your family's information is kept secure and shared only when you say so."]
];

/* a real-looking result screen, so people can see what they get */
function PhoneMock() {
  const ref = useRef(null);
  const on = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  const R = 58, Cc = 2 * Math.PI * R;
  const float = d => reduce ? {} : { animate: { y: [0, -8, 0] }, transition: { duration: 5 + d, repeat: Infinity, ease: "easeInOut", delay: d } };
  return (
    <div className="ph-wrap" ref={ref}>
      <div className="ph-blob" aria-hidden="true" />
      <motion.div className="ph" initial={{ y: 50, opacity: 0, rotate: 4 }} animate={on ? { y: 0, opacity: 1, rotate: -2 } : {}} transition={{ duration: 1, ease: [.16, 1, .3, 1] }}>
        <div className="ph-bar" />
        <div className="ph-top"><span className="ph-logo"><Logo /></span><b>SeedLine</b></div>
        <div className="ph-hero">
          <div className="ph-ring">
            <svg viewBox="0 0 140 140" aria-hidden="true"><circle cx="70" cy="70" r={R} fill="none" stroke="rgba(255,255,255,.14)" strokeWidth="12" /><motion.circle cx="70" cy="70" r={R} fill="none" stroke="#D9A93A" strokeWidth="12" strokeLinecap="round" transform="rotate(-90 70 70)" strokeDasharray={Cc} initial={{ strokeDashoffset: Cc }} animate={on ? { strokeDashoffset: Cc * (1 - .54) } : {}} transition={{ duration: 1.6, delay: .5, ease: [.16, 1, .3, 1] }} /></svg>
            <span><b className="tnum"><CountUp to={54} start={on} dur={1.6} /></b><small>of 100</small></span>
          </div>
          <div className="ph-stage"><span><PlantIcon stage={1} size={22} tile /></span><div><b>Sprout</b><small>Stabilising</small></div></div>
        </div>
        <div className="ph-line">{["Seed", "Sprout", "Stalk", "Harvest"].map((s, i) => <span key={s} className={i === 1 ? "on" : ""} style={{ "--t": STAGE_TONE[i] }}><i />{s}</span>)}</div>
        <div className="ph-card"><small>Pattern we noticed</small><b>Generous heart, exposed home</b><p>You support family faithfully. A fixed monthly amount keeps your own safety net strong.</p></div>
        <div className="ph-good"><small>Already protecting you</small><span><i><Ic n="check" s={11} w={3.4} /></i>You pay yourself first</span><span><i><Ic n="check" s={11} w={3.4} /></i>Your family has health cover</span></div>
        <div className="ph-two"><div><small>Next goal</small><b>1 month of cushion</b></div><div><small>Points to Stalk</small><b>6</b></div></div>
      </motion.div>
      <motion.span className="ph-chip c1" {...float(0)}><Ic n="badge" s={16} />Certificate ready</motion.span>
      <motion.span className="ph-chip c2" {...float(1)}><Ic n="plan" s={16} />30-day plan</motion.span>
      <motion.span className="ph-chip c3" {...float(2)}><Ic n="lock" s={16} />Stays on your phone</motion.span>
    </div>
  );
}

/* inflation, made visible */
function Shrink() {
  const ref = useRef(null);
  const on = useInView(ref, { once: true, margin: "-120px" });
  return (
    <div className="sh" ref={ref}>
      <div className="sh-row"><small>Today</small><div className="sh-bar"><motion.i initial={{ width: 0 }} animate={on ? { width: "100%" } : {}} transition={{ duration: 1.1, ease: [.16, 1, .3, 1] }} /></div><b className="tnum">₦1,000,000</b></div>
      <div className="sh-row dim"><small>In a year</small><div className="sh-bar"><motion.i initial={{ width: 0 }} animate={on ? { width: "87.7%" } : {}} transition={{ duration: 1.4, delay: .9, ease: [.16, 1, .3, 1] }} /><motion.span className="sh-loss" initial={{ opacity: 0 }} animate={on ? { opacity: 1 } : {}} transition={{ delay: 2.1 }}>−₦123,000</motion.span></div><b className="tnum"><CountUp to={877} start={on} dur={1.8} fmt={x => "₦" + Math.round(x) + ",000"} /></b></div>
    </div>
  );
}

/* ---------- page ---------- */

export default function Landing() {
  const r = result();
  const [listing, setListing] = useState(false);
  const named = !!load("onboarded");
  const checkTo = "/start";
  const checkLabel = r ? `Open my SeedLine · ${r.score}` : named ? "Open my SeedLine" : "Take the free Family Check";
  return (
    <div className="lp lz">
      <SiteNav dark />

      {/* hero: hope first, one action */}
      <section className="hx"><div className="lp-wrap hx-in">
        <motion.div className="hx-copy" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, ease: [.16, 1, .3, 1] }}>
          <span className="hx-eyebrow">Your family office, online</span>
          <h1>Your family's wealth, <span>planned together.</span></h1>
          <p>SeedLine brings the benefits of a family office within reach of your family.</p>
          <div className="hx-cta">
            <Link to={checkTo} className="btn gold hx-btn">{checkLabel}<Ic n="arrow" s={20} /></Link>
            <span className="hx-note">Free for families · No sign-up · About 6 minutes</span>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: .2, ease: [.16, 1, .3, 1] }}>
          <HeroSeed />
        </motion.div>
      </div></section>


      {/* 01 what a family office does */}
      <section className="zs"><div className="lp-wrap">
        <motion.div className="zs-head" {...rise}>
          <Label n="01">What a family office does</Label>
          <h2>Now within reach of <span>your family.</span></h2>
          <p>Wealthy families have always had a team that looks at the whole picture, plans ahead and keeps the family on course. SeedLine gives your family the same three things.</p>
        </motion.div>
        <div className="zr">
          {ROWS.map(({ n, Art, t, d, tag, bg }, i) => (
            <motion.article key={n} className="zr-row" {...rise} transition={{ duration: .7, delay: .05, ease: [.16, 1, .3, 1] }}>
              <b className="zr-n tnum">{n}</b>
              <div className="zr-art" style={{ background: bg }}><Art /></div>
              <div className="zr-txt"><h3>{t}</h3><p>{d}</p><span className="zr-tag"><i />{tag}</span></div>
            </motion.article>
          ))}
        </div>
      </div></section>

      {/* 02 what you get */}
      <section className="zp"><div className="lp-wrap zp-in">
        <motion.div className="zp-copy" {...rise}>
          <Label n="02" light>Your result</Label>
          <h2>See where your family stands, <span>in six minutes.</span></h2>
          <p>Answer fifteen simple questions, in ranges, on your phone. You get a score, a stage and a plan, and a report that reads like it was written for your home.</p>
          <ul className="zp-list">{["Your score and stage, from Seed to Harvest", "What is already protecting you, and your best next moves", "A certificate you can share, with no private details", "A 30-day plan chosen from your own answers"].map((t, i) => <motion.li key={t} initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * .1 }}><i><Ic n="check" s={14} w={3} /></i>{t}</motion.li>)}</ul>
          <Link to={checkTo} className="btn gold hz-btn">{checkLabel}<span className="hz-arrow"><Ic n="arrow" s={18} w={2.4} /></span></Link>
        </motion.div>
        <PhoneMock />
      </div></section>

      {/* 03 why it matters */}
      <section className="zg"><div className="lp-wrap zg-in">
        <motion.div {...rise}>
          <Label n="03">Why it matters</Label>
          <h2>Idle money <span>shrinks.</span><br />Money at work <span>holds.</span></h2>
        </motion.div>
        <motion.div className="zg-r" {...rise}>
          <Shrink />
          <p>At 14.06% inflation, ₦1 million left idle in cash buys about ₦123,000 less after a year. SeedLine helps your family keep its savings working, carefully and in line with your values.</p>
          <small>Illustration based on Nigeria's headline inflation of 14.06% in October 2026. Source: National Bureau of Statistics.</small>
        </motion.div>
      </div></section>

      {/* pinned story */}
      <Story />

      {/* 04 how we work */}
      <section className="zl-sec"><div className="lp-wrap">
        <motion.div className="zs-head" {...rise}>
          <Label n="04">How we work</Label>
          <h2>Four promises <span>to every family.</span></h2>
        </motion.div>
        <div className="zk">
          {PROMISES.map(([t, d], i) => (
            <motion.div key={t} className="zk-row" {...rise} transition={{ duration: .6, ease: [.16, 1, .3, 1] }}>
              <b className="zk-n tnum">{String(i + 1).padStart(2, "0")}</b>
              <h3>{t}</h3>
              <p>{d}</p>
            </motion.div>
          ))}
        </div>
        <motion.div className="lp-props-foot" {...rise}><Link to="/trust" className="lp-textlink">How we protect your family's information<Ic n="arrow" s={16} /></Link></motion.div>
      </div></section>

      {/* about */}
      <section className="za"><div className="lp-wrap za-in">
        <motion.div {...rise}>
          <Label n="05" light>About SeedLine</Label>
          <h2>Every family deserves <span>a family office.</span></h2>
        </motion.div>
        <motion.div className="za-r" {...rise}>
          <p>SeedLine began in November 2026 at the MSMMI Marriage Workshop in Lagos, where couples sat down to look at their family's money together. That conversation is what we want to start in every home.</p>
          <Link to="/about" className="btn light hz-btn">Read our story<span className="hz-arrow dark"><Ic n="arrow" s={18} w={2.4} /></span></Link>
        </motion.div>
      </div></section>

      {/* closing band */}
      <section className="lp-close lp-close-blue"><div className="lp-wrap lp-close-in">
        <div>
          <h2>Every harvest starts with a seed. <span className="lp-gold-t">Plant yours today.</span></h2>
          <p>About six minutes. No exact figures. A clear next step for your family.</p>
        </div>
        <Link to={checkTo} className="btn gold hz-btn">{checkLabel}<span className="hz-arrow"><Ic n="arrow" s={18} w={2.4} /></span></Link>
      </div>
      <div className="lp-close-field" aria-hidden="true">{Array.from({ length: 34 }, (_, k) => <i key={k} style={{ "--h": `${34 + ((k * 37) % 62)}px`, "--k": k }} />)}</div>
      </section>

      <SiteFooter onList={() => setListing(true)} />
      <ListingModal open={listing} onClose={() => setListing(false)} />
    </div>
  );
}
