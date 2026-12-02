// @ts-nocheck
// Contact and booking pages. Forms open the visitor's email app; payment runs on a Paystack payment page.
import { useState } from "react";
import { SiteNav, SiteFooter } from "./site";

const EMAIL = "Ebrahimdurosimi@outlook.com";
// Paste the Paystack payment page link here (https://paystack.com/pay/...). Empty = pay button hidden.
const PAYSTACK = "";

function MailForm({ subject, fields, button, after }) {
  const [sent, setSent] = useState(false);
  function submit(e) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = fields.map(f => f[1] + ": " + (d.get(f[0]) || "")).join("\n");
    location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    setSent(true);
  }
  return (
    <form className="lp-form" onSubmit={submit}>
      {fields.map(([n, label, type, opts]) => <label key={n}>{label}
        {type === "area" ? <textarea name={n} rows={4} /> : type === "select" ? <select name={n}>{opts.map(o => <option key={o}>{o}</option>)}</select> : <input name={n} type={type} required={n === "name" || n === "email"} />}
      </label>)}
      <button className="btn block" type="submit">{button}</button>
      {sent && <p role="status">Your email app should have opened. Press send there to finish. If nothing opened, write to {EMAIL}.</p>}
      {sent && after}
    </form>
  );
}

function Shell({ eyebrow, title, lede, children }) {
  return (
    <div className="lp">
      <SiteNav />
      <section className="lp-phero"><div className="lp-wrap lp-phero-in"><span className="lp-eyebrow gold">{eyebrow}</span><h1>{title}</h1><p className="lp-lede">{lede}</p></div></section>
      <section className="lp-sec"><div className="lp-wrap" style={{ maxWidth: 640 }}>{children}</div></section>
      <SiteFooter />
    </div>
  );
}

export function Contact() {
  return (
    <Shell eyebrow="Contact us" title="Let's talk about your financial future." lede="A question about SeedLine, our services or how we can help? We'd love to hear from you.">
      <MailForm subject="SeedLine enquiry" button="Send message" fields={[["name", "Full name", "text"], ["email", "Email address", "email"], ["phone", "Phone number (optional)", "tel"], ["topic", "What would you like to discuss?", "select", ["General enquiry", "Partnership", "Support"]], ["message", "Your message", "area"]]} />
    </Shell>
  );
}

export function Book() {
  return (
    <Shell eyebrow="Family Wealth Plan · ₦75,000 one-off" title="Book your family's plan." lede="Tell us when suits you. We confirm your session by email.">
      <MailForm subject="Family Wealth Plan booking" button="Request my session" fields={[["name", "Full name", "text"], ["email", "Email address", "email"], ["phone", "WhatsApp number", "tel"], ["date", "Preferred date", "date"], ["time", "Preferred time", "select", ["Morning", "Afternoon", "Evening"]], ["message", "Anything we should know?", "area"]]}
        after={PAYSTACK ? <a className="btn gold" href={PAYSTACK} target="_blank" rel="noreferrer">Pay ₦75,000 with Paystack</a> : <p>Online payment is not open yet. We will send payment details when we confirm.</p>} />
    </Shell>
  );
}
