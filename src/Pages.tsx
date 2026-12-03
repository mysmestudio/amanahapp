// Public inner pages. Copy follows the SeedLine brand philosophy brief of 3 December 2026.
// Each page has one job: About = why SeedLine exists; How it works = the journey; Services = what you can do
// (and what exists yet); Principles = what we believe; FAQs = honest answers; Contact = talk to us.
import { useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Shell, Hero, Head, Eyebrow, Stepper, Reveal, Close, Photo, Arrow, StatusPill, usePage, CONTACT_EMAIL, type Status } from "./Web";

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

/* ============================== HOW IT WORKS ============================== */
export function HowItWorks() {
  usePage("How SeedLine works · SeedLine", "The SeedLine journey: understand your household's position, assess six dimensions of financial health, see your strengths and vulnerabilities, find your growth stage, act on priorities and track progress.");
  return (
    <Shell>
      <Hero eyebrow="How it works" title="From a clear picture to a better next step." lede="SeedLine is being built to take your household from understanding to action, and to keep you moving as life changes." photo="plant" alt="A young couple lifting their laughing toddler" tone="var(--seed)">
        <p className="w-banner"><b>In development.</b> The new Financial Health Assessment isn't open yet. This page describes the journey it is being built around.</p>
      </Hero>

      <section className="w-sec"><div className="w-wrap">
        <Head eyebrow="The journey" title="Six steps. Tap through." />
        <Stepper label="Journey steps" items={[
          { tab: "Your position", title: "Understand your household's financial position", text: "Start with the whole picture: what comes in, what goes out, what you hold, what you owe and what you have promised to others. Do it for yourself, or alongside the people you share money decisions with, if they agree.", chips: ["Income", "Spending", "Savings", "Debts and commitments", "Assets", "Cover", "Plans"], get: "A complete starting point, not a snapshot of one account." },
          { tab: "Six dimensions", title: "Assess six dimensions of financial health", text: "Each dimension is looked at on its own, so strength in one area can't hide weakness in another. A large salary doesn't make up for having no reserve.", chips: DIMENSIONS.map(d => d[0]), get: "A balanced view of how your household is really doing." },
          { tab: "Your picture", title: "See your strengths and your vulnerabilities", text: "You receive a Financial Health Score and a plain-language picture of what is working well, and where your household is exposed: the obligations, gaps or dependencies that could set you back.", get: "Honest insight, without judgement." },
          { tab: "Your stage", title: "Find where you are on the journey", text: "Your Growth Stage places you as Seed, Sprout, Stalk or Harvest. It describes how your household's finances are developing, not what you earn or own.", get: "A sense of where you are, and what the next stage asks of you." },
          { tab: "Your priorities", title: "Know what to do first", text: "Not everything needs fixing at once. Actions are put in order, starting with what protects your household most, so your effort goes where it matters.", get: "A short list of practical, prioritised actions." },
          { tab: "Your progress", title: "Reassess and track what changes", text: "Come back after a few months, or after a big change: a new job, a new child, a move. Progress is measured against where you started, not against anyone else.", get: "Progress that means something to your household." }
        ]} />
      </div></section>

      <section className="w-sec alt"><div className="w-wrap">
        <Head eyebrow="Two different measures" title="Your score and your stage are not the same thing." />
        <div className="w-duo">
          <article>
            <small>Financial Health Score</small>
            <h3>A snapshot of today.</h3>
            <p>How your household is doing right now across the six dimensions, with each one weighted by how much it contributes. It can rise or fall as your circumstances change.</p>
            <q>How healthy are our finances right now?</q>
          </article>
          <article className="dark">
            <small>Growth Stage</small>
            <h3>A place on a longer journey.</h3>
            <p>Where your household is in its financial development. Moving on depends on having the right foundations in place, not only on a higher score. You can improve your score and still have work to do before the next stage.</p>
            <q>What are we building, and what comes next?</q>
          </article>
        </div>
        <p className="w-aside">The detailed rules for each stage are being validated as part of the new assessment.</p>
      </div></section>

      <section className="w-sec"><div className="w-wrap">
        <Head eyebrow="What the assessment looks at" title="Six dimensions, each with a weight." text="Every dimension contributes to your score. Income & Cash Flow and Debt & Obligations carry the most weight, but no single dimension decides the result." />
        <SixDimensions />
      </div></section>

      <section className="w-sec w-dark"><div className="w-wrap">
        <Head eyebrow="The four growth stages" title="Seed, Sprout, Stalk, Harvest." text="A journey of development, not a ranking. A modest-income household can be well along it; a high-earning one can still be near the start." />
        <div className="w-stages">{GROWTH.map(g => <article key={g.name} style={{ background: g.bg }}><b>{g.name}</b><p>{g.text}</p></article>)}</div>
      </div></section>

      <Close title="Ready when it is." text="The new assessment isn't open yet. Ask us to tell you when it is." to="/contact?topic=updates" label="Tell me when it opens" />
    </Shell>
  );
}

function SixDimensions() {
  return (
    <div className="w-six">
      {DIMENSIONS.map(([name, weight, text], i) => (
        <article key={name}>
          <span>{String(i + 1).padStart(2, "0")}</span>
          <h3>{name}</h3>
          <p>{text}</p>
          <div className="w-bar" aria-hidden="true"><i style={{ width: weight * 5 + "%" }} /></div>
          <small>{weight}% of the Financial Health Score</small>
        </article>
      ))}
    </div>
  );
}

/* ============================== WHAT WE HELP WITH ============================== */
const CAPS: [string, Status, string][] = [
  ["The SeedLine framework", "now", "The six dimensions and four growth stages are explained on this website, so you can start thinking about your own household today."],
  ["Conversations with us", "now", "Questions, feedback and partnership enquiries are welcome now, by email or through the contact page."],
  ["Financial Health Assessment", "dev", "Find out where your household stands across all six dimensions, with questions written in everyday language."],
  ["Your financial health picture", "dev", "Your Financial Health Score, your strengths and the vulnerabilities worth your attention, explained plainly."],
  ["Your growth journey", "dev", "Understand your stage, Seed, Sprout, Stalk or Harvest, and what the next one asks of you."],
  ["Prioritised actions", "dev", "A short, ordered set of practical steps, starting with what protects your household most."],
  ["Progress tracking", "dev", "Reassess over time and see what has genuinely improved, measured against your own starting point."],
  ["Learning support", "dev", "Short, practical explanations of the ideas behind each dimension, so the advice makes sense, not just the numbers."],
  ["Household view", "planned", "With everyone's agreement, a shared position for people who make money decisions together. Each person chooses what they share."]
];

export function Services() {
  usePage("What SeedLine helps you do · SeedLine", "What SeedLine will help households do, from a financial health assessment to prioritised actions and progress tracking, with what is available now and what is still in development.");
  return (
    <Shell>
      <Hero eyebrow="What SeedLine helps you do" title="Clarity that turns into progress." lede="Not another budgeting app, debt calculator or net-worth tracker. SeedLine brings your whole financial life into one picture, then helps you act on it." />

      <section className="w-sec"><div className="w-wrap">
        <div className="w-head">
          <Eyebrow>Capabilities</Eyebrow>
          <h2>What you'll be able to do.</h2>
          <p>We'd rather be clear than impressive. Here is what exists today and what is still being built.</p>
          <div className="w-legend"><StatusPill s="now" /><StatusPill s="dev" /><StatusPill s="planned" /></div>
        </div>
        <div className="w-caps">
          {CAPS.map(([t, st, d]) => <article key={t}><StatusPill s={st} /><h3>{t}</h3><p>{d}</p></article>)}
        </div>
      </div></section>

      <section className="w-sec w-dark"><div className="w-wrap">
        <Head eyebrow="What SeedLine is not" title="Knowing the limits matters too." />
        <div className="w-trio">
          <article><h3>Not a bank or a lender.</h3><p>SeedLine doesn't hold your money, take deposits or lend.</p></article>
          <article><h3>Not a product shop.</h3><p>Our job is to help you understand and decide. Where a regulated product or professional is needed, that comes from an appropriately licensed provider.</p></article>
          <article><h3>Not a verdict on you.</h3><p>Your score and stage describe your household's finances at a point in time. They say nothing about your worth.</p></article>
        </div>
      </div></section>

      <section className="w-sec alt"><div className="w-wrap w-split">
        <div className="w-head"><Eyebrow>Household first</Eyebrow><h2>Plan alone, or plan together.</h2>
          <p>Money decisions rarely affect only one person. A shared view helps when spending, saving and obligations are shared.</p>
          <p>But SeedLine works just as well for one person, and you don't need a spouse to use it. Inside a household, what each person shares is their own choice.</p>
          <p className="w-aside">Shared household accounts are planned, not yet available.</p></div>
        <figure className="w-split-photo"><Photo name="grow" alt="Graduates throwing their caps in the air" /></figure>
      </div></section>

      <Close title="See where you stand first." text="Everything SeedLine does starts from an honest picture of your household's finances." />
    </Shell>
  );
}

/* ============================== ABOUT ============================== */
export function About() {
  usePage("About SeedLine · SeedLine", "Why SeedLine exists: a different way to measure financial progress, beyond income and net worth, towards financial health, resilience and purposeful prosperity.");
  const [tab, setTab] = useState<"vision" | "mission">("vision");
  return (
    <Shell>
      <Hero eyebrow="About SeedLine" title="A different way to measure financial progress." lede="The real question isn't how much a household earns. It's what that household makes of it." photo="harvest" alt="A grandmother laughing with her grandchildren at a picnic" tone="var(--navy)" />

      <section className="w-sec"><div className="w-wrap w-split">
        <div className="w-head"><Eyebrow>The gap we saw</Eyebrow><h2>Income tells you very little on its own.</h2>
          <p>We tend to measure financial success by salary, possessions or how much someone has built up. Those numbers matter, but they leave out the questions that decide whether a household is actually secure.</p>
          <p>Could you absorb a shock without borrowing? Are your obligations under control? Would your family be protected if something happened to you? Is anything written down?</p>
          <p>Most financial tools answer one piece of this: a budget here, a balance there. Very few help a household see the whole, then decide what to do first.</p>
          <p className="w-quote">That is the gap SeedLine sets out to close.</p></div>
        <figure className="w-split-photo"><Photo name="cushion" alt="A jar of naira notes with a green sprout growing from it" /></figure>
      </div></section>

      <section className="w-sec w-navy"><div className="w-wrap">
        <Head eyebrow="What we mean by prosperity" title="Prosperity is how well a household…" />
        <ol className="w-prosper">
          {["Earns and manages its resources", "Meets its responsibilities and obligations", "Builds savings and reserves", "Manages debt and financial exposure", "Protects its family and assets", "Develops productive assets sustainably", "Plans for continuity and legacy", "Gives purpose to what it has"].map(t => <li key={t}>{t}</li>)}
        </ol>
        <p className="w-kicker">By this measure, a modest-income household can be doing very well, and a high-earning one can be more fragile than it looks. That is the idea SeedLine is built on.</p>
      </div></section>

      <section className="w-sec"><div className="w-wrap w-split">
        <figure className="w-split-photo"><Photo name="home" alt="A small white house with a gold key" /></figure>
        <div className="w-head"><Eyebrow>Where it began</Eyebrow><h2>It started in a room full of couples.</h2>
          <p>In November 2026, at the MSMMI Marriage Workshop in Lagos, couples sat down to look at their shared financial future. Many had clear hopes: a home, their children's education, a secure old age. What they lacked was a simple way to see where they stood and what to do first.</p>
          <p>SeedLine grew from that conversation, and from the belief that it belongs in every household.</p></div>
      </div></section>

      <section className="w-sec w-dark"><div className="w-wrap">
        <div className="w-toggle">{(["vision", "mission"] as const).map(t => <button key={t} aria-pressed={tab === t} onClick={() => setTab(t)}>Our {t}</button>)}</div>
        <h2 className="w-statement" aria-live="polite">{tab === "vision" ? "Households everywhere able to build, protect and pass on prosperity with purpose." : "To help individuals and families understand their financial health, make better decisions and keep making progress."}</h2>
        <div className="w-trio" style={{ marginTop: 64 }}>
          <article><h3>Steady under pressure.</h3><p>Households that can absorb a shock without falling back into borrowing.</p></article>
          <article><h3>Decisions made with clarity.</h3><p>Choices made from a full picture, not from pressure, habit or guesswork.</p></article>
          <article><h3>Prosperity that lasts.</h3><p>Wealth that outlives one generation and does good beyond the household.</p></article>
        </div>
      </div></section>

      <section className="w-sec alt"><div className="w-wrap">
        <Head eyebrow="Who is behind SeedLine" title="Founded by Ebrahim Durosimi." text="A digital financial services and product innovation professional with experience in Islamic finance and investment services." />
        <Link to="/principles" className="w-btn navy">Read what we believe <Arrow /></Link>
      </div></section>

      <Close title="Every harvest starts with a seed." text="Ours started with one honest question. Yours can start with knowing where you stand." />
    </Shell>
  );
}

/* ============================== PRINCIPLES ============================== */
const PRINCIPLES: [string, string, string][] = [
  ["Financial health is more than income.", "What a household earns is a starting point, not a verdict. Two families on the same salary can be in very different places, depending on what they keep, what they owe and what they have prepared for.", "Income is one of six dimensions, and it never decides your result on its own."],
  ["Progress is measured in context.", "A young professional, a growing family and a couple nearing retirement face very different demands. Comparing them on one number tells you nothing useful. Progress means moving forward from where you actually are.", "Your progress is measured against your own starting point, not against other households."],
  ["Clarity comes before decisions.", "Many money mistakes are made in a hurry, under pressure or with half the picture. Seeing the whole position first makes every later decision calmer and better.", "SeedLine starts with understanding, and only then suggests what to do."],
  ["Resilience matters as much as growth.", "Growth built on weak foundations is fragile. A reserve, manageable obligations and the right protection are what allow growth to last.", "Reserves and protection carry real weight in your picture, and are often among the first priorities."],
  ["Obligations and vulnerabilities must be faced.", "Debts, promises to family and gaps in protection are easy to overlook when income is good. Overlooking them doesn't make them smaller.", "Your picture names vulnerabilities plainly and kindly, so you can deal with them early."],
  ["Wealth should be built responsibly.", "Lasting wealth comes from productive assets, sensible risk and honest dealing, not shortcuts or promises of guaranteed returns.", "We encourage you to understand what you put money into, and we never promise returns."],
  ["Togetherness needs privacy and consent.", "Money decisions affect a whole household, and planning together is powerful. But sharing must be a choice. No one should have to disclose everything to take part, and no one needs a spouse to use SeedLine.", "Each person decides what they share. Planning alone is always an option."],
  ["Prosperity should have purpose.", "Wealth is a means, not an end: to protect the people who depend on you, prepare for what is ahead, support others and leave something good behind.", "The Harvest stage is about preservation, continuity, impact and legacy, not simply having more."]
];

export function Principles() {
  usePage("Our principles · SeedLine", "The eight principles behind SeedLine, from financial health being more than income to prosperity with purpose, and how Islamic principles shape our governance.");
  return (
    <Shell>
      <Hero eyebrow="Our principles" title="What we believe about money." lede="Principles only matter if they change what you do. Here are the eight behind SeedLine, and what each one means in practice." />

      <section className="w-sec"><div className="w-wrap">
        <ol className="w-prin">
          {PRINCIPLES.map(([t, body, practice], i) => (
            <li key={t}>
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{t}</h3>
              <div><p>{body}</p><p className="practice"><b>In practice</b>{practice}</p></div>
            </li>
          ))}
        </ol>
      </div></section>

      <section className="w-sec w-navy"><div className="w-wrap w-split">
        <div className="w-head"><Eyebrow>Islamic principles</Eyebrow><h2>Rooted in faith. Open to everyone.</h2>
          <p>Islamic financial principles are part of SeedLine's identity and governance. They shape how we think about money: as a trust (amanah) to be managed with care, earned and used fairly, protected for those who depend on us, and directed towards good that lasts.</p>
          <p>These ideas speak to people of every background, and SeedLine is for every household.</p></div>
        <div className="w-trio" style={{ gridTemplateColumns: "1fr" }}>
          <article><h3>Qualified review, not automated rulings.</h3><p>We don't describe any product, investment, insurance arrangement or estate structure as Sharia-compliant without appropriate qualified review. Nothing SeedLine's software produces is a religious ruling.</p></article>
          <article><h3>Your scholars, your advisers.</h3><p>For personal religious questions, including inheritance and zakat, please consult a qualified scholar.</p></article>
        </div>
      </div></section>

      <section className="w-sec w-dark"><div className="w-wrap">
        <Head eyebrow="Your information" title="What happens to your data today." />
        <Reveal accent="gold" items={[
          ["This website", "The contact form doesn't store anything on our servers. It prepares an email in your own email app, and you decide whether to send it."],
          ["The earlier prototype", "Answers are saved in your browser on your device. An anonymous result (score, stage, country and strongest and weakest areas) is sent to our database for overall totals. If you asked for reminders, the email address or device token you gave is stored."],
          ["What we don't do", "SeedLine doesn't hold your money, and doesn't ask for account numbers or your BVN."],
          ["Before full launch", "A formal privacy notice and terms of use are still being prepared. Ask us anything in the meantime."]
        ]} />
      </div></section>

      <Close title="Principles you can hold us to." text="If anything we do falls short of them, we want to hear about it." to="/contact" label="Talk to us" />
    </Shell>
  );
}

/* ============================== FAQS ============================== */
const FAQS: [string, [string, string][]][] = [
  ["Financial health", [
    ["Is financial health determined by how much I earn?", "No. Income matters, but it is one of six dimensions. What decides your financial health is how well your household manages what it earns: what you keep, what you owe, how prepared and protected you are, and what you are building."],
    ["Can a modest-income household achieve a strong financial position?", "Yes. A household that lives within its means, keeps a reserve, keeps obligations manageable and plans ahead can be in a strong position on a modest income, and sometimes a stronger one than a higher-earning household that doesn't."],
    ["Can a household have significant assets and still be financially vulnerable?", "Yes. Land or investments that can't be turned into cash quickly won't pay for an emergency. Heavy debt, missing protection or nothing written down can leave a wealthy-looking household exposed."],
    ["Why does SeedLine assess six dimensions?", "Because each one can fail on its own. Looking at cash flow, reserves, obligations, assets, protection and planning separately stops strength in one area from hiding weakness in another."],
    ["Is the Financial Health Score the same as the growth stage?", "No. The score is a snapshot of how your finances are doing now. The growth stage describes where your household is on a longer journey, and moving to the next one depends on having the right foundations in place, not only a higher score."]
  ]],
  ["Using SeedLine", [
    ["Can I use SeedLine individually?", "Yes. SeedLine is for individuals as well as couples and families. You don't need a spouse or other family members to take part."],
    ["How does household privacy work?", "Shared household features are still being designed, and they will be built on consent: each person decides what they share, and nobody is required to disclose everything. Shared household accounts aren't available yet."],
    ["Is SeedLine exclusively for Muslims?", "No. SeedLine is for every household. Islamic principles, such as stewardship and fairness, are part of our identity and governance and inform how we think about money."],
    ["Does SeedLine provide financial or religious advice?", "No. SeedLine offers financial education and tools to help you understand your position and plan. It isn't investment, legal, tax or religious advice, and it doesn't issue religious rulings or call products Sharia-compliant without qualified review. For personal decisions, speak to an appropriately licensed or qualified professional."],
    ["Does SeedLine hold or manage my money?", "No. SeedLine doesn't take deposits, hold money or manage investments."]
  ]],
  ["What's available", [
    ["When will the new Financial Health Assessment be available?", "We don't have a date to share yet. Some thresholds and stage rules are still being validated, and we would rather launch it right than launch it early. You can ask to be told when it opens through the contact page."],
    ["What is available today, and what is still being developed?", "Available today: this website, which explains the SeedLine framework, and a way to contact us. In development: the Financial Health Assessment, your financial health picture, growth stages, prioritised actions, progress tracking and learning support. Planned: shared household views. An earlier workshop prototype also exists, but it uses an older framework and is not the current assessment."],
    ["What does SeedLine cost?", "Our services and pricing haven't been finalised, and nothing is for sale on this website."]
  ]]
];

export function Faqs() {
  usePage("Frequently asked questions · SeedLine", "Honest answers about financial health, the Financial Health Score and growth stages, using SeedLine individually or as a household, privacy, advice and what is available today.");
  return (
    <Shell>
      <section className="w-page-top" style={{ background: "#fff" }}><div className="w-wrap w-faq">
        <div><Eyebrow>FAQs</Eyebrow><h1>Honest answers.</h1><p className="w-lede">About financial health, about SeedLine, and about what exists today.</p><p style={{ marginTop: 18 }}><Link to="/contact" className="w-btn navy sm">Ask us something else <Arrow /></Link></p></div>
        <div>{FAQS.map(([group, items]) => <div className="w-group" key={group}><h2>{group}</h2>{items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>)}</div>
      </div></section>
      <Close title="Start with the whole picture." text="Six dimensions, four stages and one honest view of where your household stands." label="See how it works" to="/how-it-works" />
    </Shell>
  );
}

/* ============================== CONTACT ============================== */
const TOPICS: Record<string, string> = { general: "General enquiry", updates: "Tell me when the assessment opens", support: "Support", partnership: "Partnership" };

export function Contact() {
  usePage("Contact · SeedLine", "Get in touch with SeedLine for general enquiries, support, assessment updates or partnerships.");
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
          <h1>We'd like to hear from you.</h1>
          <p className="w-lede">A question, some feedback or an idea for working together. Every message is read by a person.</p>
          <ul className="w-routes">
            <li><b>General enquiries</b>What SeedLine is, how it thinks about financial health and where it is going.</li>
            <li><b>Support</b>Help with anything on this website or the earlier prototype.</li>
            <li><b>Partnerships</b>Financial institutions, employers, associations and professionals who share our approach.</li>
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

/* ============================== HEALTH CHECK (in development) ============================== */
const ASKS = [
  "After a normal month, is anything left, and do we keep it on purpose?",
  "If our main income stopped tomorrow, how long could we manage?",
  "How much of next month's money is already promised to someone else?",
  "Is what we own working towards our goals, and do we understand it?",
  "What would happen to the household if the main earner fell ill?",
  "Would the people we love know what we have, and what we want?"
];

export function HealthCheck() {
  usePage("Financial Health Assessment · SeedLine", "SeedLine's new Financial Health Assessment is in development. Six questions to start thinking about your household's financial health today.");
  return (
    <Shell>
      <Hero eyebrow="Financial Health Assessment · In development" title="A better assessment is on the way." lede="We are rebuilding it around six dimensions of financial health. It isn't open yet, and we would rather get it right than give you a score we can't stand behind.">
        <div className="w-ctas"><Link to="/contact?topic=updates" className="w-btn gold">Tell me when it opens <Arrow /></Link><Link to="/how-it-works" className="w-btn line">See how it will work</Link></div>
      </Hero>
      <section className="w-sec"><div className="w-wrap">
        <Head eyebrow="While you wait" title="Six questions worth asking at home." text="One for each dimension. No scoring, no right answers: just a good place to start the conversation." />
        <div className="w-asks">{ASKS.map((q, i) => <article key={q}><small>{DIMENSIONS[i][0]}</small><p>{q}</p></article>)}</div>
      </div></section>
    </Shell>
  );
}
