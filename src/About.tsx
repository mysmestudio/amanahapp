// @ts-nocheck
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Ic, rise, SiteNav, SiteFooter } from "./site";

const DO = [
  ["pulse", "See the whole picture", "Know where your family stands today, in plain words, without sharing exact figures."],
  ["family", "Plan together", "One plan for husband and wife, with a clear next step for every month."],
  ["trend", "Grow with purpose", "Build savings, put money to work with care, and give with confidence."],
  ["heart", "Pass it on", "Plan how your wealth passes on, in line with Islamic inheritance, so what you build reaches the people you love."]
];
const BELIEFS = [
  ["Amanah", "What we hold is a trust, to be looked after well."],
  ["Barakah", "Wealth grows best when it is earned well and used with purpose."],
  ["Every family", "deserves a plan. Not only the wealthy."],
  ["A family affair", "Wealth is built, and taught to children, together."]
];
const HOW = [
  ["coins", "Your money stays yours", "It's held by you, or by a licensed institution you choose. SeedLine never holds your money."],
  ["scale", "Honest guidance", "Shaped by your family's needs and Shariah principles, and nothing else. No institution pays to be recommended."],
  ["doc", "Clear about cost", "You'll always know what our services cost and how SeedLine earns."],
  ["lock", "Private by default", "Your family's information is kept secure and shared only when you say so."]
];

export default function About() {
  return (
    <div className="lp">
      <SiteNav />
      <section className="lp-phero"><div className="lp-wrap lp-phero-in">
        <span className="lp-eyebrow gold">About SeedLine</span>
        <h1>Helping families make more of what they have.</h1>
        <p className="lp-lede">Every family deserves the chance to build a secure financial future, whatever it earns today.</p>
        <div className="lp-ctas"><Link to="/start" className="btn gold">Start your Financial Health Check<Ic n="arrow" s={18} /></Link></div>
      </div></section>

      <section className="lp-sec"><div className="lp-wrap">
        <motion.div className="lp-head" {...rise}><span className="lp-eyebrow">What SeedLine helps your family do</span><h2>Four things, done well.</h2></motion.div>
        <motion.div className="ab-do" {...rise}>
          {DO.map(([n, t, d]) => <div key={t}><span className="lp-sq gold"><Ic n={n} /></span><span><b>{t}</b><small>{d}</small></span></div>)}
        </motion.div>
      </div></section>

      <section className="lp-sec alt"><div className="lp-wrap">
        <motion.div className="lp-head" {...rise}><span className="lp-eyebrow">What we believe</span><h2>Wealth with purpose.</h2></motion.div>
        <motion.div className="ab-beliefs" {...rise}>
          {BELIEFS.map(([t, d]) => <div className="ab-belief" key={t}><b>{t}</b><small>{d}</small></div>)}
        </motion.div>
      </div></section>

      <section className="lp-sec"><div className="lp-wrap">
        <motion.div className="lp-head" {...rise}><span className="lp-eyebrow">How we work</span><h2>Four promises<br />to every family.</h2></motion.div>
        <div className="lp-promises">
          {HOW.map(([n, t, d], i) => (
            <motion.div key={t} className="lp-promise" {...rise} transition={{ duration: .6, delay: i * .08, ease: [.16, 1, .3, 1] }}>
              <span className="lp-sq gold"><Ic n={n} /></span><b>{t}</b><small>{d}</small>
            </motion.div>
          ))}
        </div>
      </div></section>

      <section className="lp-sec alt"><div className="lp-wrap">
        <motion.div className="lp-head" {...rise}><span className="lp-eyebrow">Where we started</span><h2>It started with<br />a simple question.</h2>
          <p className="lp-lede">Are families intentional about their finances? At the MSMMI Marriage Workshop in Lagos in November 2026, couples looked at their income, spending, obligations and hopes together. Many families have dreams and work hard, but not everyone has the structure to turn those dreams into a plan. SeedLine was born to change that.</p>
        </motion.div>
        <motion.div className="ab-who" {...rise}>
          <span className="ab-who-av">E</span>
          <p><b>Who's behind it.</b> SeedLine is built by Eb'rahim Durosimi, who has spent his career building digital products in finance and fintech. Every lesson is reviewed before it goes live.</p>
        </motion.div>
      </div></section>

      <section className="lp-close lp-close-blue"><div className="lp-wrap lp-close-in">
        <div><h2>Every harvest starts with a seed. <span className="lp-gold-t">Plant yours today.</span></h2><p>About six minutes. No exact figures. A clear next step for your family.</p></div>
        <Link to="/start" className="btn gold hx-btn">Start your Financial Health Check<Ic n="arrow" s={20} /></Link>
      </div>
      <div className="lp-close-field" aria-hidden="true">{Array.from({ length: 34 }, (_, k) => <i key={k} style={{ "--h": `${34 + ((k * 37) % 62)}px`, "--k": k }} />)}</div>
      </section>
      <SiteFooter />
    </div>
  );
}
