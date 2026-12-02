// @ts-nocheck
// Copy-deck pages, styled like the homepage.
import { useState } from "react";
import { Link } from "react-router-dom";
import { Shell } from "./Shell";

const TONES = ["var(--seed)", "var(--sprout)", "var(--navy)", "var(--harvest)", "var(--stalk)", "var(--deep)"];
function Bands({ items }) {
  const [on, setOn] = useState(0);
  const [t, d] = items[on];
  return (
    <section className="in-light white"><div className="h2-wrap in-step">
      <div className="in-tabs">{items.map(([name], i) => <button key={name} aria-pressed={on === i} onClick={() => setOn(i)}><b>0{i + 1}</b>{name}</button>)}</div>
      <div key={on} className={"in-feature h2-up" + (on % 6 === 3 ? " dark" : "")} style={{ background: TONES[on % 6] }} aria-live="polite">
        <b aria-hidden="true">0{on + 1}</b><h2>{t}</h2><p>{d}</p>
        <button onClick={() => setOn((on + 1) % items.length)}>{on + 1 === items.length ? "Start again" : "Next"} →</button>
      </div>
    </div></section>
  );
}
const HOW = [
["Understand your position", "Income, expenses, savings, debts and family commitments, brought into one picture."],
        ["Find your surplus", "What you can reasonably set aside after bills, emergencies and obligations."],
        ["Name your goals", "Emergency fund, home, school fees, business, retirement, Hajj, family wealth: short, medium and long term."],
        ["Build your plan", "How much goes to each goal, when you'll need it, and your capacity for risk. Personal investment advice must come from authorised providers."],
        ["Monitor and improve", "Income rises, families grow, priorities change. Your plan should keep up."]
];
const SERVICES = [
["Financial Health Assessment", "Know where you stand before deciding where to go: cash flow, spending, savings, debts and what needs attention."],
        ["Financial Planning", "Give your money a direction: budgeting, emergency fund, education, home and retirement goals."],
        ["Building Wealth", "Understand the kinds of Shariah-compliant options that exist, such as money market funds and sukuk. Investment advice and products come only from licensed institutions."],
        ["Family Financial Planning", "Make decisions with the whole family in mind: shared goals, school fees, big purchases and emergencies."],
        ["Legacy and Wealth Preservation", "Build something worth passing on: organise assets, understand zakat, plan giving and inheritance, and know when you need a lawyer or scholar."]
];
const PRINCIPLES = [
["Amanah", "Wealth is a responsibility, to be earned, managed and used with care."],
        ["Barakah", "It's about more than money: how wealth is earned, used and the good it does."],
        ["Shariah compliance", "We focus on solutions designed to follow Islamic principles, and seek appropriate verification of their Shariah status."],
        ["Transparency", "You should know what you get, what it costs and how SeedLine earns."],
        ["Responsibility", "Your needs, obligations and capacity for risk come first."],
        ["Privacy", "Your financial information is personal. We are committed to handling it responsibly."]
];
const FAQ = [
  ["What exactly is SeedLine?", "A digital-first family financial planning service. We help you understand your finances, organise your goals and build a written plan."],
  ["Is SeedLine an investment platform?", "No. We start with your whole financial picture and a plan. Where you want to invest, that happens with licensed providers."],
  ["Do I need to be wealthy?", "No. Thoughtful planning should be open to more families, not only the wealthy."],
  ["What is free and what is paid?", "The Financial Health Check is free. The Family Wealth Plan is a one-off ₦75,000."],
  ["Does SeedLine manage my money?", "No. SeedLine does not hold or manage customer funds."],
  ["Are the opportunities Shariah-compliant?", "Our focus is Shariah-compliant solutions. Check each product's Shariah status with its provider; we aim to make that information available."],
  ["Will someone help me with my plan?", "SeedLine is being designed with technology and access to human guidance where appropriate."],
  ["How does SeedLine make money?", "From planning fees, and later membership. We will be open about any commercial relationship."],
  ["Can I use SeedLine outside Nigeria?", "We hope to serve families across borders. What is available depends on the country and its rules."],
  ["Is my information safe?", "Your check answers stay on your device; only anonymous totals are collected."],
  ["Are investment returns guaranteed?", "Never. Values can rise or fall. Understand the risks before committing money."]
];

export function HowItWorks() {
  return (
    <Shell words="Five steps" title="Take control of your finances," mark="one decision at a time." lede="You don't need to be a financial expert to make better financial decisions."
      photos={[["cushion", "Start here", "var(--seed)"], ["home", "Get here", "var(--navy)"]]} close={["Your financial future deserves more than", "guesswork."]}>
      <Bands items={HOW} />
    </Shell>
  );
}
export function Services() {
  return (
    <Shell words="Plan · Protect · Pass on" title="Everything starts with" mark="understanding your money." lede="Bring your finances together, make informed decisions and develop a plan for the future."
      photos={[["school", "School fees", "var(--sprout)"], ["trips", "Hajj & holidays", "var(--gold)"]]} close={["Your journey is personal.", "Your plan should be too."]}>
      <section className="in-light"><div className="h2-wrap"><div className="in-ticket">
        <div><h2>The Family Wealth Plan.</h2><p>A written plan for your family, covering:</p>
          <ul>{["Cash flow", "Cushion", "Protection gaps", "Goals", "Zakat", "Islamic inheritance"].map(x => <li key={x}>{x}</li>)}</ul></div>
        <div className="in-price"><span>One-off</span><strong>₦75,000</strong><Link to="/book" className="h2-btn gold">Book your plan</Link><Link to="/start" style={{ color: "#fff" }}>Or start with the free check</Link></div>
      </div></div></section>
      <Bands items={SERVICES} />
    </Shell>
  );
}
export function Principles() {
  return (
    <Shell words="Amanah · Barakah" title="Wealth with purpose." mark="Growth with principles." lede="Financial progress should never come at the expense of the values that matter to you."
      photos={[["plant", "Plant", "var(--seed)"], ["harvest", "Harvest", "var(--navy)"]]} close={["Every harvest starts with", "a seed."]}>
      <Bands items={PRINCIPLES} />
    </Shell>
  );
}
export function Faq() {
  return (
    <Shell words="Ask us" title="Questions families" mark="ask." lede="Plain answers, before you start." close={["Take the", "first step."]}>
      <section className="in-light"><div className="h2-wrap in-faq">{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
    </Shell>
  );
}
