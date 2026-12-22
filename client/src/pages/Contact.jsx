import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import Reveal from "../components/Reveal.jsx";
import { PageHero } from "../components/Common.jsx";
import { api, useApi } from "../api.js";
import { SITE } from "../config.js";

const BUDGETS = ["Under $5,000", "$5,000 – $20,000", "$20,000 – $50,000", "$50,000 – $100,000", "Over $100,000"];
const EMPTY = { name: "", email: "", company: "", role: "", country: "", category: "", budget: "", date: "", description: "", website: "" };

// One labelled form field with its error message.
function Field({ id, label, required, error, full, children }) {
  return (
    <div className={`field ${error ? "invalid" : ""} ${full ? "full" : ""}`}>
      <label htmlFor={id}>{label} {required && <span>*</span>}</label>
      {children}
      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default function Contact() {
  const { data: services } = useApi("/services");
  const [params] = useSearchParams();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "", text: "" });
  const [busy, setBusy] = useState(false);
  const statusRef = useRef(null);

  // Coming from "Talk to us about this" on the services page pre-selects that service.
  useEffect(() => {
    const s = services?.find(x => x.slug === params.get("service"));
    if (s) setForm(f => ({ ...f, category: s.title }));
  }, [services, params]);

  const set = key => e => {
    setForm(f => ({ ...f, [key]: e.target.value }));
    setErrors(er => ({ ...er, [key]: undefined }));
  };

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setStatus({ type: "", text: "" });
    try {
      await api("/contact", { method: "POST", body: form });
      setStatus({ type: "ok", text: `Thank you, ${form.name.split(" ")[0]}! Your consultation request has been received. We'll reply by email within 1–2 business days.` });
      setForm(EMPTY);
      setErrors({});
    } catch (err) {
      if (err.data?.errors) {
        setErrors(err.data.errors);
        document.getElementById(Object.keys(err.data.errors)[0])?.focus();
      } else {
        setStatus({ type: "error", text: "We couldn't send your request. Please check the server is running and try again." });
      }
    } finally {
      setBusy(false);
      setTimeout(() => statusRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 0);
    }
  }

  return (
    <>
      <PageHero eyebrow="Contact & consultation" title={<>Let's turn your idea into an intelligent <em>solution.</em></>}>
        Tell us about your project. The more context you share, the more useful our first conversation will be.
      </PageHero>

      <section className="section" style={{ paddingTop: "4.5rem" }}>
        <div className="container split form">
          <aside className="sticky">
            <Reveal className="card">
              <p className="eyebrow">What happens next</p>
              <ol className="contact-steps">
                <li><span className="node">1</span><div><p>We review your request</p><p>Every submission is read by a consultant — not an automated system.</p></div></li>
                <li><span className="node">2</span><div><p>We reply by email</p><p>We confirm whether we're the right fit and suggest times for a first call.</p></div></li>
                <li><span className="node">3</span><div><p>Discovery consultation</p><p>A focused conversation about your goals, constraints and possible approaches.</p></div></li>
              </ol>
            </Reveal>
            <Reveal className="card" style={{ marginTop: "1.25rem", height: "auto" }}>
              <p className="eyebrow">Get in touch</p>
              <ul className="contact-list">
                <li><span className="icon-box"><Icon name="mail" /></span><div><p>Email</p><p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p></div></li>
                <li><span className="icon-box"><Icon name="phone" /></span><div><p>Phone</p><p>{SITE.phone}</p></div></li>
                <li><span className="icon-box"><Icon name="pin" /></span><div><p>Office</p><p>{SITE.address}</p></div></li>
              </ul>
            </Reveal>
          </aside>

          <Reveal className="card" style={{ padding: "clamp(1.5rem,4vw,2.5rem)" }}>
            <div ref={statusRef}>
              {status.text && (
                <div className={`form-status show ${status.type === "error" ? "is-error" : ""}`} role="status" style={{ marginBottom: "1.5rem" }}>
                  {status.text}
                </div>
              )}
            </div>
            <form className="form-grid two" onSubmit={submit} noValidate>
              <Field id="name" label="Full Name" required error={errors.name}>
                <input className="input" id="name" autoComplete="name" value={form.name} onChange={set("name")} />
              </Field>
              <Field id="email" label="Email Address" required error={errors.email}>
                <input className="input" id="email" type="email" autoComplete="email" value={form.email} onChange={set("email")} />
              </Field>
              <Field id="company" label="Company Name (optional)">
                <input className="input" id="company" autoComplete="organization" value={form.company} onChange={set("company")} />
              </Field>
              <Field id="role" label="Position or Role" required error={errors.role}>
                <input className="input" id="role" value={form.role} onChange={set("role")} />
              </Field>
              <Field id="country" label="Country" required error={errors.country}>
                <input className="input" id="country" autoComplete="country-name" value={form.country} onChange={set("country")} />
              </Field>
              <Field id="category" label="Project Category" required error={errors.category}>
                <select className="input" id="category" value={form.category} onChange={set("category")}>
                  <option value="">Choose a category</option>
                  {services?.map(s => <option key={s.slug}>{s.title}</option>)}
                  <option>Not sure yet</option>
                </select>
              </Field>
              <Field id="budget" label="Estimated Project Budget (optional)" error={errors.budget}>
                <select className="input" id="budget" value={form.budget} onChange={set("budget")}>
                  <option value="">Select a range</option>
                  {BUDGETS.map(b => <option key={b}>{b}</option>)}
                </select>
              </Field>
              <Field id="date" label="Preferred Consultation Date (optional)">
                <input className="input" id="date" type="date" style={{ colorScheme: "dark" }} value={form.date} onChange={set("date")} />
              </Field>
              <Field id="description" label="Project Description" required error={errors.description} full>
                <textarea className="input" id="description" maxLength={5000} value={form.description} onChange={set("description")}
                  placeholder="What are you trying to build or solve? What stage are you at?" />
                <span className="counter">{form.description.length} / 5000</span>
              </Field>

              {/* Honeypot: hidden from people, bots fill it in, and the server ignores those requests. */}
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"
                value={form.website} onChange={set("website")} style={{ position: "absolute", left: "-9999px" }} />

              <div className="full" style={{ display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center", justifyContent: "space-between" }}>
                <p className="muted" style={{ fontSize: ".85rem" }}>Fields marked <span style={{ color: "var(--primary-glow)" }}>*</span> are required. We use your details only to respond to your request.</p>
                <button className="btn btn-primary" type="submit" disabled={busy}>
                  {busy ? "Sending…" : <>Submit Consultation Request <Icon name="arrow" /></>}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
