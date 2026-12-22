import { useId, useState } from "react";
import { api } from "../api.js";
import Icon from "./Icon.jsx";

// Email signup that saves to the backend (POST /api/newsletter).
export default function NewsletterForm({ label = "Subscribe to our insights", compact = true }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState({ text: "", error: false });
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await api("/newsletter", { method: "POST", body: { email } });
      setMsg({ text: res.message, error: false });
      setEmail("");
    } catch (err) {
      setMsg({ text: err.message, error: true });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate>
      <label className={compact ? "label" : "sr-only"} htmlFor={id} style={{ display: compact ? "block" : undefined, marginBottom: ".75rem" }}>
        {label}
      </label>
      <div className="inline-form" style={compact ? undefined : { margin: "0 auto" }}>
        <input className="input" id={id} type="email" placeholder="you@company.com"
          value={email} onChange={e => setEmail(e.target.value)} required />
        <button className="btn btn-primary" type="submit" disabled={busy} aria-label="Subscribe">
          {compact ? <Icon name="send" /> : busy ? "…" : "Subscribe"}
        </button>
      </div>
      <p className="form-msg" role="status" style={{ color: msg.error ? "var(--danger)" : undefined }}>{msg.text}</p>
    </form>
  );
}
