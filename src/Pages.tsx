// @ts-nocheck
// Copy-deck pages, using the existing site shell.
import { Link } from "react-router-dom";
import { Ic, Acc, SiteNav, SiteFooter } from "./site";

function Page({ eyebrow, title, lede, children, close, closeText }) {
  return (
    <div className="lp">
      <SiteNav />
      <section className="lp-phero"><div className="lp-wrap lp-phero-in"><span className="lp-eyebrow gold">{eyebrow}</span><h1>{title}</h1><p className="lp-lede">{lede}</p></div></section>
      {children}
      <section className="lp-close lp-close-blue"><div className="lp-wrap lp-close-in">
        <div><h2>{close}</h2><p>{closeText}</p></div>
        <Link to="/start" className="btn gold hx-btn">Start your Financial Health Check<Ic n="arrow" s={20} /></Link>
      </div></section>
      <SiteFooter />
    </div>
  );
}
const List = ({ items, alt }) => (
  <section className={"lp-sec" + (alt ? " alt" : "")}><div className="lp-wrap"><div className="ab-beliefs">
    {items.map(([t, d]) => <div className="ab-belief" key={t}><b>{t}</b><small>{d}</small></div>)}
  </div></div></section>
);

export function Services() {
  return (
    <Page eyebrow="Our services" title="Everything starts with understanding your money." lede="Bring your finances together, make informed decisions and develop a plan for the future." close="Your financial journey is personal. Your plan should be too." closeText="Let's start with your family's financial picture.">
      <section className="lp-sec"><div className="lp-wrap">
        <div className="lp-head"><span className="lp-eyebrow">Paid · one-off</span><h2>The Family Wealth Plan.</h2>
          <p className="lp-lede">A written plan for your family: cash flow, cushion, protection gaps, goals, zakat and Islamic inheritance. ₦75,000, one-off.</p>
          <p className="lp-lede">Start with the free Financial Health Check. It shows where you stand before you pay for anything.</p>
          <Link to="/book" className="btn gold">Book your plan · ₦75,000</Link></div>
      </div></section>
      <List alt items={[
        ["Financial Health Assessment", "Know where you stand before deciding where to go: cash flow, spending, savings, debts and what needs attention."],
        ["Financial Planning", "Give your money a direction: budgeting, emergency fund, education, home and retirement goals."],
        ["Building Wealth", "Understand the kinds of Shariah-compliant options that exist, such as money market funds and sukuk. Investment advice and products come only from licensed institutions."],
        ["Family Financial Planning", "Make decisions with the whole family in mind: shared goals, school fees, big purchases and emergencies."],
        ["Legacy and Wealth Preservation", "Build something worth passing on: organise assets, understand zakat, plan giving and inheritance, and know when you need a lawyer or scholar."]
      ]} />
    </Page>
  );
}

export function Principles() {
  return (
    <Page eyebrow="Our principles" title="Wealth with purpose. Growth with principles." lede="Financial progress should never come at the expense of the values that matter to you." close="Every harvest starts with a seed." closeText="Plant yours today.">
      <List items={[
        ["Amanah", "Wealth is a responsibility, to be earned, managed and used with care."],
        ["Barakah", "It's about more than money: how wealth is earned, used and the good it does."],
        ["Shariah compliance", "We focus on solutions designed to follow Islamic principles, and seek appropriate verification of their Shariah status."],
        ["Transparency", "You should know what you get, what it costs and how SeedLine earns."],
        ["Responsibility", "Your needs, obligations and capacity for risk come first."],
        ["Privacy", "Your financial information is personal. We are committed to handling it responsibly."]
      ]} />
    </Page>
  );
}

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
export function Faq() {
  return (
    <Page eyebrow="FAQs" title="Questions families ask." lede="Plain answers, before you start." close="Take the first step." closeText="You don't have to have everything figured out.">
      <section className="lp-sec"><div className="lp-wrap"><div className="lp-faq-list">{FAQ.map(([q, a]) => <Acc key={q} q={q}><p>{a}</p></Acc>)}</div></div></section>
    </Page>
  );
}

export function HowItWorks() {
  return (
    <Page eyebrow="How it works" title="Take control of your finances, one decision at a time." lede="You don't need to be a financial expert to make better financial decisions." close="Your financial future deserves more than guesswork." closeText="Start with a clearer view of where you stand.">
      <List items={[
        ["01 · Understand your position", "Income, expenses, savings, debts and family commitments, brought into one picture."],
        ["02 · Find your surplus", "What you can reasonably set aside after bills, emergencies and obligations."],
        ["03 · Name your goals", "Emergency fund, home, school fees, business, retirement, Hajj, family wealth: short, medium and long term."],
        ["04 · Build your plan", "How much goes to each goal, when you'll need it, and your capacity for risk. Personal investment advice must come from authorised providers."],
        ["05 · Monitor and improve", "Income rises, families grow, priorities change. Your plan should keep up."]
      ]} />
    </Page>
  );
}
