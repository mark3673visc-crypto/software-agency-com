import Icon from "../components/Icon.jsx";
import Reveal from "../components/Reveal.jsx";
import { PageHero, SectionHead, CtaBand } from "../components/Common.jsx";
import ConnectVisual from "../components/ConnectVisual.jsx";
import { SITE } from "../config.js";

const VALUES = [
  { icon: "shield", title: "Integrity", text: "Honest advice, even when it isn't what you hoped to hear." },
  { icon: "search", title: "Curiosity", text: "We stay close to new technology and keep asking better questions." },
  { icon: "user", title: "Partnership", text: "We work with you, not just for you — sharing knowledge along the way." },
  { icon: "zap", title: "Impact", text: "Success is measured by real outcomes, not reports." },
];

const PRINCIPLES = [
  { title: "Consulting philosophy", text: "We believe good consulting is clear, practical and honest. We start by understanding your context deeply, challenge assumptions constructively, and focus on recommendations you can act on." },
  { title: "Technology & business expertise", text: "We work at the intersection of AI, software, data and business strategy — translating between technical possibilities and business goals so both sides of a project speak the same language." },
  { title: "Innovation & commitment", text: "We approach innovation with ambition and discipline: exploring new ideas while validating them carefully. We commit to transparency, confidentiality and to being a partner you can rely on." },
];

const bigText = { fontSize: "1.2rem", color: "var(--foreground)", lineHeight: 1.55 };

export default function About() {
  return (
    <>
      <PageHero eyebrow="About us" title={<>A consulting partner for the age of <em>AI.</em></>}>
        {SITE.brand} is an AI, business and technology consulting company. We help individuals and organizations transform innovative ideas into successful projects — combining strategic thinking with practical technical expertise.
      </PageHero>

      <section className="section">
        <div className="container grid cols-2">
          <Reveal><div className="card">
            <div className="card-top"><span className="icon-box"><Icon name="target" /></span></div>
            <p className="eyebrow">Mission</p>
            <p style={bigText}>To empower individuals and organizations to transform innovative ideas into successful projects through artificial intelligence, strategic consulting, technology, and business development.</p>
          </div></Reveal>
          <Reveal delay={1}><div className="card">
            <div className="card-top"><span className="icon-box"><Icon name="globe" /></span></div>
            <p className="eyebrow">Vision</p>
            <p style={bigText}>To become a trusted global consulting partner connecting innovative ideas, talented people, advanced technology, and business opportunities.</p>
          </div></Reveal>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container split even">
          <Reveal>
            <p className="eyebrow">Our approach</p>
            <h2>Connecting Ideas, Technology, and <em>Business.</em></h2>
            <p className="lead">Great ideas often fail not because they lack merit, but because strategy, technology and execution are handled in isolation. We bring them together.</p>
            <p className="lead">Our approach combines artificial intelligence, business strategy, research, engineering and practical implementation. That means every recommendation considers what is technically possible, commercially sensible and realistically achievable.</p>
            <ul className="chips" style={{ marginTop: "2rem" }}>
              {["Artificial intelligence", "Business strategy", "Research", "Engineering", "Practical implementation"].map(c => <li key={c}>{c}</li>)}
            </ul>
          </Reveal>
          <Reveal style={{ alignSelf: "center" }}>
            <ConnectVisual
              style={{ minHeight: 0, height: "auto", aspectRatio: "600/380" }}
              left={{ icon: "sparkles", label: "Ideas", chips: ["Research", "Vision", "Insight"] }}
              center={{ label: "Technology" }}
              right={{ icon: "briefcase", label: "Business", chips: ["Strategy", "Market", "Delivery"] }}
            />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Core values" title={<>What we stand <em>for.</em></>} />
          <div className="grid cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i}><div className="card hover">
                <div className="card-top"><span className="icon-box"><Icon name={v.icon} /></span></div>
                <h3>{v.title}</h3><p>{v.text}</p>
              </div></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt" style={{ marginBottom: "6rem" }}>
        <div className="container grid cols-3">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.title} delay={i}><div className="card">
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              <h3 style={{ marginTop: "1.5rem" }}>{p.title}</h3><p>{p.text}</p>
            </div></Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
