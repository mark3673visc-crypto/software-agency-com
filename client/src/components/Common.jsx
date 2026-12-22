import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";
import Reveal from "./Reveal.jsx";

// Small reusable building blocks shared by the pages.

export function PageHero({ eyebrow, title, children }) {
  return (
    <section className="page-hero">
      <div className="bg-glow" /><div className="bg-grid" />
      <div className="container" style={{ position: "relative" }}>
        <p className="eyebrow fade-up">{eyebrow}</p>
        <h1 className="fade-up d1">{title}</h1>
        <p className="lead fade-up d2">{children}</p>
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, lead, center, action }) {
  return (
    <div className={`section-head ${center ? "center" : ""}`}>
      <Reveal>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {lead && <p className="lead">{lead}</p>}
      </Reveal>
      {action && <Reveal>{action}</Reveal>}
    </div>
  );
}

export function CtaBand() {
  return (
    <div className="container">
      <Reveal className="cta">
        <div className="bg-glow" /><div className="bg-grid" />
        <p className="eyebrow">Let's talk</p>
        <h2>Have an Idea? Let's Build Something <em>Extraordinary.</em></h2>
        <p className="lead">Whether you are developing an AI product, launching a startup, or transforming your business, we are ready to help you take the next step.</p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to="/contact">Start Your Project <Icon name="arrow" /></Link>
          <Link className="btn btn-ghost" to="/contact">Schedule a Consultation</Link>
        </div>
      </Reveal>
    </div>
  );
}

export function Loading({ error }) {
  return <p className="loading">{error ? `Could not load data: ${error.message}. Is the server running?` : "Loading…"}</p>;
}
