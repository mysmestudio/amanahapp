// Public inner pages. Copy follows the SeedLine website brief of 3 December 2026.
import { useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Shell, Hero, Head, Eyebrow, Stepper, Reveal, Close, Photo, Arrow, usePage, CONTACT_EMAIL } from "./Web";

export const DIMENSIONS: [string, number, string][] = [
  ["Income & Cash Flow", 20, "What comes in, how dependable it is, and what is left after the month's spending."],
  ["Savings & Reserves", 15, "The money you set aside, and how well it could carry you through a surprise."],
  ["Debt & Obligations", 20, "What you owe, what you have promised, and whether it all stays manageable."],
  ["Assets & Investments", 15, "What you own, and whether it is working towards the future you want."],
  ["Financial Protection", 15, "How ready your household is for illness, loss of income or other shocks."],
  ["Family Planning & Legacy", 15, "Your shared goals, your records and what happens for the people who come after you."]
];
export const GROWTH = [
  { name: "Seed", text: "Establishing financial foundations, awareness and healthy habits.", bg: "var(--seed)" },
  { name: "Sprout", text: "Developing financial stability and resilience.", bg: "var(--sprout)" },
  { name: "Stalk", text: "Growing and multiplying wealth, creating productive assets and strengthening protection.", bg: "var(--stalk)" },
  { name: "Harvest", text: "Preserving prosperity, preparing for continuity, impact and legacy.", bg: "var(--harvest)" }
];

function SixDimensions() {
  return (
    <div className="w-six">
      {DIMENSIONS.map(([name, weight, text], i) => (
        <article key={name}>
          <span>{String(i + 1).padStart(2, "0")}</span>
          <h3>{name}</h3>
          <p>{text}</p>
          <div className="w-bar" aria-hidden="true"><i style={{ width: weight * 5 + "%" }} /></div>
          <small>{weight}% of the overall picture</small>
        </article>
      ))}
    </div>
  );
}

export function HowItWorks() {
  usePage("How SeedLine works · SeedLine", "How SeedLine helps you understand your financial health: six dimensions, four growth stages and one next step at a time.");
  return (
    <Shell>
      <Hero eyebrow="How it works" title="Better money decisions, one step at a time." lede="You don't need to be a financial expert. You need a clear view of where you are and a sensible next move." photo="plant" alt="A young couple lifting their laughing toddler" tone="var(--seed)" />
      <section className="w-sec"><div className="w-wrap">
        <Head eyebrow="The journey" title="Five steps. Tap through." text="This is the journey SeedLine is being built around. The new Financial Health Check and the tools that follow it are still in development." />
        <Stepper label="Steps" items={[
          { tab: "See clearly", title: "Understand your financial health", text: "Look at your money as a whole, not one account or one bill at a time.", chips: DIMENSIONS.map(d => d[0]), get: "A fuller picture of where you stand." },
          { tab: "Find the gaps", title: "Spot what could set you back", text: "A good income can still be fragile. Seeing weak points early gives you room to act calmly.", chips: ["Thin reserves", "Heavy obligations", "Missing protection", "Unwritten wishes"], get: "A short list of what deserves attention first." },
          { tab: "Decide", title: "Choose your priorities", text: "Weigh your goals against your obligations and decide what comes first for your household.", get: "A next step that fits your life, not someone else's." },
          { tab: "Act", title: "Build, protect, prepare", text: "Turn the priority into habits and actions. Where a regulated product or professional is needed, that service comes from an appropriately licensed provider.", get: "Progress you can actually see." },
          { tab: "Review", title: "Come back as life changes", text: "A new job, a new child, a new home. Your picture changes, so your priorities should too.", get: "A financial journey, not a one-off score." }
        ]} />
      </div></section>
      <section className="w-sec alt"><div className="w-wrap">
        <Head eyebrow="Financial health" title="Six dimensions. One honest picture." text="Prosperity is more than what you earn or own. It is also how well you manage, meet obligations, build reserves, protect what matters and prepare." />
        <SixDimensions />
      </div></section>
      <section className="w-sec w-dark"><div className="w-wrap">
        <Head eyebrow="Four growth stages" title="Seed, Sprout, Stalk, Harvest." text="Your stage reflects your wider financial health. It is not decided by income or net worth alone." />
        <div className="w-stages">{GROWTH.map(g => <article key={g.name} style={{ background: g.bg }}><b>{g.name}</b><p>{g.text}</p></article>)}</div>
      </div></section>
      <Close />
    </Shell>
  );
}

export function Services() {
  usePage("What SeedLine helps you do · SeedLine", "Understand your financial health, strengthen your foundations, build productive assets, protect what matters and plan for those who come after you.");
  return (
    <Shell>
      <Hero eyebrow="What we help with" title="Everything starts with understanding your money." lede="SeedLine is a household financial wellbeing and wealth journey platform. More than a budget, a debt calculator or a net-worth tracker." />
      <section className="w-sec"><div className="w-wrap">
        <Head eyebrow="What SeedLine helps you do" title="Pick what matters to you." text="These describe what SeedLine is being built to support. Not all of it is available yet." />
        <Stepper label="Areas of help" getLabel="The aim" items={[
          { tab: "Know where you stand", title: "See your whole financial position", text: "Bring income, savings, obligations, assets, protection and plans into one view.", get: "Clarity before any decision.", note: "In development: the new Financial Health Check." },
          { tab: "Steady the month", title: "Make more of what comes in", text: "Understand your cash flow, keep more on purpose and stay ahead of what you owe.", get: "Less pressure, more choice.", tone: "var(--seed)", note: "In development." },
          { tab: "Withstand shocks", title: "Build reserves and protection", text: "Prepare for the school-fee month, the hospital bill or the gap between incomes.", get: "A household that can absorb a surprise.", tone: "var(--sprout)", note: "In development." },
          { tab: "Grow", title: "Develop productive assets", text: "Learn how to weigh opportunities against your goals, risk, access to cash and principles. SeedLine does not recommend or sell investments.", get: "Better questions before your money moves.", tone: "var(--stalk)", note: "In development." },
          { tab: "Pass it on", title: "Plan for family and legacy", text: "Organise records, talk about wishes and prepare for continuity. Wills, inheritance and similar matters need a qualified professional's review.", get: "Fewer unanswered questions for the people you love.", note: "In development." }
        ]} />
      </div></section>
      <section className="w-sec alt"><div className="w-wrap w-split">
        <div className="w-head"><Eyebrow>Household first</Eyebrow><h2>Plan alone, or plan together.</h2>
          <p>SeedLine is for individuals, couples and families. A shared view helps when money decisions are shared.</p>
          <p>You don't need a spouse to use it, and nobody should have to reveal every private detail. What is shared is a matter of consent and personal choice.</p>
          <p className="w-aside">Shared household accounts are not available yet.</p></div>
        <figure className="w-split-photo"><Photo name="grow" alt="Graduates throwing their caps in the air" /></figure>
      </div></section>
      <Close title="Start with where you are." />
    </Shell>
  );
}

export function About() {
  usePage("About SeedLine · SeedLine", "SeedLine helps households make more of what they earn and build a purposeful financial future.");
  const [tab, setTab] = useState<"vision" | "mission">("vision");
  return (
    <Shell>
      <Hero eyebrow="About SeedLine" title="Helping households make more of what they have." lede="A secure, purposeful financial future should not be reserved for the wealthy." photo="harvest" alt="A grandmother laughing with her grandchildren at a picnic" tone="var(--navy)" />
      <section className="w-sec"><div className="w-wrap w-split">
        <div className="w-head"><Eyebrow>Our story</Eyebrow><h2>It started with a simple question.</h2>
          <p>Are we intentional about our money? In November 2026, at the MSMMI Marriage Workshop in Lagos, couples sat down to look at their shared financial future. Many had dreams, but not yet the structure to plan for them.</p>
          <p className="w-quote">That conversation belongs in every household.</p></div>
        <figure className="w-split-photo"><Photo name="home" alt="A small white house with a gold key" /></figure>
      </div></section>
      <section className="w-sec w-navy"><div className="w-wrap">
        <div className="w-toggle">{(["vision", "mission"] as const).map(t => <button key={t} aria-pressed={tab === t} onClick={() => setTab(t)}>Our {t}</button>)}</div>
        <h2 className="w-statement" aria-live="polite">{tab === "vision" ? "Every household able to build, manage and pass on prosperity with purpose." : "To help people understand their finances, make better decisions and keep moving forward."}</h2>
      </div></section>
      <section className="w-sec"><div className="w-wrap">
        <Head eyebrow="What we believe" title="Income is only part of the story." />
        <Reveal items={[
          ["Prosperity is more than income.", "A high-earning household can still be financially vulnerable. A modest-income household can show excellent discipline, resilience and progress."],
          ["Every household deserves a plan.", "Good financial thinking should be within reach whether you are starting out or preparing to hand something on."],
          ["Wealth is a trust.", "What we are given deserves care, responsibility and purpose. Islamic principles, including this idea of amanah, shape how we build."],
          ["Your choices stay yours.", "We aim to inform your decisions, not to make them for you. Privacy and consent matter, even inside a family."]
        ]} />
      </div></section>
      <section className="w-sec alt"><div className="w-wrap">
        <Head eyebrow="Who is behind SeedLine" title="Ebrahim Durosimi, founder." text="A digital financial services and product innovation professional with experience in Islamic finance and investment services." />
        <Link to="/principles" className="w-btn navy">Read our principles <Arrow /></Link>
      </div></section>
      <Close />
    </Shell>
  );
}

export function Principles() {
  usePage("Our principles · SeedLine", "The principles behind SeedLine: stewardship, honesty, Islamic financial principles with qualified review, transparency, responsibility and privacy.");
  return (
    <Shell>
      <Hero eyebrow="Our principles" title="Wealth with purpose. Growth with principles." lede="Islamic financial principles are part of SeedLine's identity and governance. SeedLine is open to every household." />
      <section className="w-sec"><div className="w-wrap">
        <Head eyebrow="Six commitments" title="Tap to open." />
        <Reveal items={[
          ["Stewardship", "Money is a responsibility (amanah). We encourage earning, using and passing it on with care."],
          ["Purpose", "Prosperity includes the good it does: for your household, your community and those who come after (what we call barakah)."],
          ["Islamic financial principles", "They guide our approach and governance. We do not declare any product, insurance arrangement, investment or estate structure Sharia-compliant without appropriate qualified review, and automated results are not religious rulings."],
          ["Transparency", "You should know what a service does, what it costs and how SeedLine earns, including relevant commercial relationships and conflicts of interest."],
          ["Responsibility", "No exaggerated promises and no fear. Your circumstances, obligations, need for ready cash and capacity for risk all matter."],
          ["Privacy and consent", "Your financial life is personal. Sharing within a household should be a choice, never a condition of looking after your own finances."]
        ]} />
      </div></section>
      <section className="w-sec w-dark"><div className="w-wrap">
        <Head eyebrow="Your information" title="What happens to your data today." />
        <Reveal accent="gold" items={[
          ["This website", "The contact form does not store anything on our servers. It prepares an email in your own email app, and you choose whether to send it."],
          ["The earlier prototype", "Answers are saved in your browser on your device. An anonymous result (score, stage, country and strongest and weakest areas) is sent to our database for overall totals. If you asked for reminders, the email address or device token you gave is stored."],
          ["What we don't do", "SeedLine does not hold your money, and does not ask for account numbers or your BVN."],
          ["Before full launch", "A formal privacy notice and terms of use are still being prepared. Ask us anything in the meantime."]
        ]} />
      </div></section>
      <Close />
    </Shell>
  );
}

const FAQS: [string, [string, string][]][] = [
  ["About SeedLine", [
    ["What is SeedLine?", "A household financial wellbeing and wealth journey platform. It aims to help you understand your financial health, see vulnerabilities, make better decisions and work towards lasting, purposeful prosperity."],
    ["Is it a budgeting or investment app?", "Neither on its own. Budgeting, debt, savings and assets are parts of a wider picture that also includes protection, planning and legacy."],
    ["Do I need to be wealthy or high-earning?", "No. Financial health is not the same as income. Disciplined progress counts at every level."],
    ["Is it only for married couples or families?", "No. Individuals, couples and families are all welcome."],
    ["Is SeedLine only for Muslims?", "No. SeedLine is for all households. Islamic financial principles are an important part of our identity and governance."]
  ]],
  ["Your financial health", [
    ["Can I take the Financial Health Check now?", "Not yet. We are rebuilding it around six dimensions of financial health, and some thresholds and stage rules are still being validated."],
    ["What are the four stages?", "Seed, Sprout, Stalk and Harvest. They describe where your financial journey is, and are not decided by income or net worth alone."],
    ["What about the earlier SeedLine check?", "It was a workshop-stage prototype using a different framework. Its results should not be read as a SeedLine assessment today."]
  ]],
  ["Money, advice and privacy", [
    ["Does SeedLine hold or manage my money?", "No. SeedLine does not take deposits or hold money."],
    ["Is this financial advice?", "No. It is education and planning support. For personal investment, legal, tax or religious questions, speak to an appropriately licensed or qualified person."],
    ["Are the products you mention Sharia-compliant?", "We do not make that claim without appropriate qualified review. Please verify any product with its provider and a qualified scholar."],
    ["What does it cost?", "Our services, packaging and pricing have not been finalised. Nothing is on sale on this website."],
    ["Must my family share everything?", "No. A household view should respect privacy, consent and individual choice."]
  ]]
];

export function Faqs() {
  usePage("Frequently asked questions · SeedLine", "Answers about what SeedLine is, who it is for, the Financial Health Check, advice, cost and privacy.");
  return (
    <Shell>
      <section className="w-page-top" style={{ background: "#fff" }}><div className="w-wrap w-faq">
        <div><Eyebrow>FAQs</Eyebrow><h1>Good questions.</h1><p className="w-lede">Still wondering about something?</p><p style={{ marginTop: 18 }}><Link to="/contact" className="w-btn navy sm">Contact us <Arrow /></Link></p></div>
        <div>{FAQS.map(([group, items]) => <div className="w-group" key={group}><h2>{group}</h2>{items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>)}</div>
      </div></section>
      <Close />
    </Shell>
  );
}

const TOPICS: Record<string, string> = { general: "General enquiry", updates: "Tell me when the Health Check opens", partnership: "Partnership", support: "Support" };

export function Contact() {
  usePage("Contact · SeedLine", "Ask a question about SeedLine, request an update on the Financial Health Check or talk to us about partnership.");
  const [params] = useSearchParams();
  const wanted = params.get("topic") || "general";
  const [topic, setTopic] = useState(TOPICS[wanted] ? wanted : "general");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  function submit(e: FormEvent) {
    e.preventDefault();
    const body = `${message.trim()}\n\nFrom: ${name.trim()}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("SeedLine: " + TOPICS[topic])}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }
  return (
    <Shell>
      <section className="w-page-top"><div className="w-wrap w-contact">
        <div>
          <Eyebrow>Contact us</Eyebrow>
          <h1>Let's talk about your financial future.</h1>
          <p className="w-lede">Questions, ideas or partnership. We'd love to hear from you.</p>
          <ul className="w-routes">
            <li><b>General enquiries</b>What SeedLine is and where it is going.</li>
            <li><b>Partnerships</b>Financial institutions, employers, associations and professionals.</li>
            <li><b>Email</b><a href={"mailto:" + CONTACT_EMAIL}>{CONTACT_EMAIL}</a></li>
          </ul>
        </div>
        <form className="w-form" onSubmit={submit}>
          <label>Your name<input required value={name} onChange={e => setName(e.target.value)} autoComplete="name" /></label>
          <label>What would you like to discuss?<select value={topic} onChange={e => setTopic(e.target.value)}>{Object.entries(TOPICS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
          <label>Your message<textarea required rows={5} value={message} onChange={e => setMessage(e.target.value)} /></label>
          <button className="w-btn navy" type="submit">Open in my email app <Arrow /></button>
          <small>This opens a ready-written email for you to send. Please don't include account numbers or other sensitive details.</small>
          {sent && <p role="status">Your email app should now be open. If nothing happened, write to {CONTACT_EMAIL}.</p>}
        </form>
      </div></section>
    </Shell>
  );
}

export function HealthCheck() {
  usePage("Financial Health Check · SeedLine", "SeedLine's new Financial Health Check is in development. See the six dimensions it is built around.");
  return (
    <Shell>
      <Hero eyebrow="Financial Health Check · In development" title="A better check is on the way." lede="We are rebuilding it around six dimensions of financial health. It is not open yet, and we would rather get it right than give you a score we can't stand behind.">
        <div className="w-ctas"><Link to="/contact?topic=updates" className="w-btn gold">Tell me when it opens <Arrow /></Link><Link to="/how-it-works" className="w-btn line">See how it works</Link></div>
      </Hero>
      <section className="w-sec"><div className="w-wrap">
        <Head eyebrow="While you wait" title="Six things worth asking yourself." text="These are the areas the new check will explore. No scoring here, just a place to start thinking." />
        <SixDimensions />
      </div></section>
    </Shell>
  );
}
