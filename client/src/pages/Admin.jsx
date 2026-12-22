import { useState } from "react";
import Icon from "../components/Icon.jsx";
import { api } from "../api.js";

// Simple admin page: enter the ADMIN_KEY from server/.env to see saved submissions.
export default function Admin() {
  const [key, setKey] = useState(() => sessionStorage.getItem("adminKey") || "");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  async function load(e) {
    e?.preventDefault();
    setError("");
    try {
      const res = await api("/admin/submissions", { headers: { "x-admin-key": key } });
      sessionStorage.setItem("adminKey", key);
      setData(res);
    } catch (err) {
      setData(null);
      setError(err.message);
    }
  }

  return (
    <section className="page-hero" style={{ minHeight: "80vh" }}>
      <div className="bg-glow" /><div className="bg-grid" />
      <div className="container" style={{ position: "relative" }}>
        <p className="eyebrow">Team sign-in</p>
        <h1 style={{ fontSize: "clamp(2rem,4vw,3rem)" }}>Submissions <em>dashboard</em></h1>

        <form onSubmit={load} className="inline-form" style={{ marginTop: "2rem" }}>
          <label className="sr-only" htmlFor="admin-key">Admin key</label>
          <input className="input" id="admin-key" type="password" placeholder="Admin key" value={key} onChange={e => setKey(e.target.value)} />
          <button className="btn btn-primary" type="submit"><Icon name="lock" /> {data ? "Refresh" : "Sign in"}</button>
        </form>
        {error && <p className="form-msg" style={{ color: "var(--danger)" }}>{error}</p>}

        {data && (
          <>
            <h2 className="admin-title">Consultation requests ({data.contacts.length})</h2>
            {data.contacts.length === 0 ? <p className="muted">No requests yet.</p> : (
              <div className="table-wrap">
                <table className="table">
                  <thead><tr><th>Received</th><th>Name</th><th>Email</th><th>Company / Role</th><th>Country</th><th>Category</th><th>Budget</th><th>Description</th></tr></thead>
                  <tbody>
                    {data.contacts.map(c => (
                      <tr key={c.id}>
                        <td>{new Date(c.createdAt).toLocaleString()}</td>
                        <td>{c.name}</td>
                        <td><a href={`mailto:${c.email}`}>{c.email}</a></td>
                        <td>{[c.company, c.role].filter(Boolean).join(" · ")}</td>
                        <td>{c.country}</td>
                        <td>{c.category}</td>
                        <td>{c.budget || "—"}</td>
                        <td className="desc">{c.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <h2 className="admin-title">Newsletter subscribers ({data.subscribers.length})</h2>
            {data.subscribers.length === 0 ? <p className="muted">No subscribers yet.</p> : (
              <ul className="chips">{data.subscribers.map(s => <li key={s.email}>{s.email}</li>)}</ul>
            )}
          </>
        )}
      </div>
    </section>
  );
}
