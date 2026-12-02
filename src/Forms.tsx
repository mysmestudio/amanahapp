// @ts-nocheck
// Contact and booking pages. Forms open the visitor's email app; payment runs on a Paystack payment page.
import { useState } from "react";
import { Shell } from "./Shell";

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
    <form className="lp-form lp" style={{ background: "transparent" }} onSubmit={submit}>
      {fields.map(([n, label, type, opts]) => <label key={n}>{label}
        {type === "area" ? <textarea name={n} rows={4} /> : type === "select" ? <select name={n}>{opts.map(o => <option key={o}>{o}</option>)}</select> : <input name={n} type={type} required={n === "name" || n === "email"} />}
      </label>)}
      <button className="btn block" type="submit">{button}</button>
      {sent && <p role="status">Your email app should have opened. Press send there to finish. If nothing opened, write to {EMAIL}.</p>}
      {sent && after}
    </form>
  );
}

export function Contact() {
  return (
    <Shell words="Talk to us" title="Let's talk about your" mark="financial future." lede="A question about SeedLine, our services or how we can help? We'd love to hear from you.">
      <section className="in-light"><div className="h2-wrap"><div className="in-form"><MailForm subject="SeedLine enquiry" button="Send message" fields={[["name", "Full name", "text"], ["email", "Email address", "email"], ["phone", "Phone number (optional)", "tel"], ["topic", "What would you like to discuss?", "select", ["General enquiry", "Partnership", "Support"]], ["message", "Your message", "area"]]} /></div></div></section>
    </Shell>
  );
}

export function Book() {
  return (
    <Shell words="Book your plan" title="Book your" mark="family's plan." lede="Family Wealth Plan, ₦75,000 one-off. Tell us when suits you. We confirm your session by email.">
      <section className="in-light"><div className="h2-wrap"><div className="in-form"><MailForm subject="Family Wealth Plan booking" button="Request my session" fields={[["name", "Full name", "text"], ["email", "Email address", "email"], ["phone", "WhatsApp number", "tel"], ["date", "Preferred date", "date"], ["time", "Preferred time", "select", ["Morning", "Afternoon", "Evening"]], ["message", "Anything we should know?", "area"]]}
        after={PAYSTACK ? <a className="btn gold" href={PAYSTACK} target="_blank" rel="noreferrer">Pay ₦75,000 with Paystack</a> : <p>Online payment is not open yet. We will send payment details when we confirm.</p>} /></div></div></section>
    </Shell>
  );
}
