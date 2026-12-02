// @ts-nocheck
import { Shell } from "./Shell";

const BANDS = [
  ["var(--navy)", "Why", "It started with a simple question.", "Are families intentional about their finances? At the MSMMI Marriage Workshop in Lagos in November 2026, couples looked at their income, spending, obligations and hopes together. Many families have dreams and work hard, but not everyone has the structure to turn those dreams into a plan. SeedLine was born to change that."],
  ["var(--sprout)", "See", "Our vision", "A world where every family has the knowledge, tools and support to build, manage and preserve wealth with purpose."],
  ["var(--seed)", "Do", "Our mission", "To make family financial planning more accessible through technology, trusted guidance and a Shariah-compliant approach."],
  ["var(--harvest)", "How", "Our approach", "Your goals come first. Faith informs what we do. Technology makes it accessible, and human guidance makes it personal."],
  ["var(--stalk)", "Who", "Who's behind it", "SeedLine was founded by Eb'rahim Durosimi, a digital financial services and product innovation professional with experience in Islamic finance and investment services. His belief: families shouldn't have to be wealthy to benefit from thoughtful planning."]
];

export default function About() {
  return (
    <Shell words="Every family" title="Helping families make" mark="more of what they have." lede="Every family deserves the chance to build a secure financial future, whatever it earns today."
      photos={[["grow", "They grow", "var(--sprout)"], ["harvest", "They harvest", "var(--navy)"]]} close={["Every harvest starts with", "a seed."]}>
      {BANDS.map(([bg, w, t, d]) => <section key={w} className={"in-band" + (w === "How" ? " dark" : "")} style={{ background: bg }}><div className="h2-wrap"><b aria-hidden="true">{w}</b><h2>{t}</h2><p>{d}</p></div></section>)}
    </Shell>
  );
}
