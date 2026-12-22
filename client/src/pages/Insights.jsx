import { useEffect, useState } from "react";
import Icon from "../components/Icon.jsx";
import Reveal from "../components/Reveal.jsx";
import NewsletterForm from "../components/NewsletterForm.jsx";
import { PageHero, Loading } from "../components/Common.jsx";
import { useApi } from "../api.js";

const formatDate = d => new Date(`${d}T00:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

export default function Insights() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");

  // Wait until the user stops typing for 250ms before asking the server.
  useEffect(() => {
    const id = setTimeout(() => setQuery(search), 250);
    return () => clearTimeout(id);
  }, [search]);

  const { data, loading, error } = useApi(`/posts?category=${encodeURIComponent(category)}&q=${encodeURIComponent(query)}`);
  const [categories, setCategories] = useState(["All"]);
  useEffect(() => { if (data) setCategories(data.categories); }, [data]);

  return (
    <>
      <PageHero eyebrow="Insights" title={<>Ideas, analysis and practical <em>guidance.</em></>}>
        Our knowledge center on artificial intelligence, technology and business — written to help you make better decisions.
      </PageHero>

      <section className="section" style={{ paddingTop: "4rem" }}>
        <div className="container">
          <div className="search">
            <label className="sr-only" htmlFor="post-search">Search articles</label>
            <Icon name="search" />
            <input className="input" id="post-search" type="search" placeholder="Search articles…"
              value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div className="filters" role="group" aria-label="Filter by category">
            {categories.map(c => (
              <button key={c} type="button" className={c === category ? "active" : ""}
                aria-pressed={c === category} onClick={() => setCategory(c)}>{c}</button>
            ))}
          </div>

          {!data ? <Loading error={error} /> : (
            <div className="grid cols-3" style={{ opacity: loading ? 0.5 : 1, transition: "opacity .2s" }}>
              {data.posts.map((p, i) => (
                <Reveal key={p.slug} delay={i}>
                  <article className="card hover">
                    <div className="post-meta"><span className="label">{p.category}</span><span className="muted">{p.minutes} min read</span></div>
                    <h3>{p.title}</h3>
                    <p>{p.excerpt}</p>
                    <p className="post-date">{formatDate(p.date)}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
          {data && data.posts.length === 0 && <p className="empty" style={{ display: "block" }}>No articles match your search.</p>}

          <Reveal className="cta" style={{ marginBottom: 0, marginTop: "5rem" }}>
            <div className="bg-glow" />
            <h2 style={{ fontSize: "clamp(1.6rem,3vw,2.2rem)" }}>Get new insights in your inbox</h2>
            <p className="lead">Occasional, useful articles. No spam — unsubscribe anytime.</p>
            <div style={{ marginTop: "2rem" }}><NewsletterForm compact={false} label="Email address" /></div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
