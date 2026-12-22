import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import Reveal from "../components/Reveal.jsx";
import HeroScene from "../components/HeroScene.jsx";
import DashboardVisual from "../components/DashboardVisual.jsx";
import ConnectVisual from "../components/ConnectVisual.jsx";
import { SectionHead, CtaBand, Loading } from "../components/Common.jsx";
import { useApi } from "../api.js";

const AUDIENCES = [
  { icon: "user", title: "Entrepreneurs", challenge: "You have an idea but need to know if it can become a viable business.", help: "We evaluate the opportunity, shape the business model and map the first concrete steps." },
  { icon: "rocket", title: "Startup Founders", challenge: "You need to validate quickly, build the right MVP and prepare to raise.", help: "We bring structure to validation, product scope, team planning and investor readiness." },
  { icon: "store", title: "Small & Medium Businesses", challenge: "You want to grow and modernize without wasting resources.", help: "We identify practical AI and digital opportunities and turn them into a phased plan." },
  { icon: "building", title: "Established Companies", challenge: "You need to innovate and adopt AI while managing risk at scale.", help: "We design AI strategies, architectures and governance that fit your organization." },
];

const REASONS = [
  { icon: "cpu", title: "AI & technology expertise", text: "Grounded understanding of modern AI, software and data systems." },
  { icon: "target", title: "Business-oriented thinking", text: "Every technical recommendation is tied to business value." },
  { icon: "layers", title: "Customized solutions", text: "No templates — consulting shaped around your context." },
  { icon: "zap", title: "Practical, actionable strategies", text: "Clear next steps you can actually execute." },
  { icon: "sparkles", title: "Innovation-driven approach", text: "We look for new possibilities, not just incremental fixes." },
  { icon: "globe", title: "International perspective", text: "Thinking that works across markets and cultures." },
  { icon: "route", title: "End-to-end support", text: "From first idea to implementation and improvement." },
];

export default function Home() {
  const services = useApi("/services");
  const steps = useApi("/steps");
  const concepts = useApi("/concepts");

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="hero">
        <div className="bg-glow" /><div className="bg-grid" />
        <div className="blob blob-a" /><div className="blob blob-b" />
        <div className="container hero-grid">
          <div>
            <p className="eyebrow pill fade-up"><span className="dot" />AI · Strategy · Technology</p>
            <h1 className="fade-up d1">Transform Your Ideas Into <em className="shimmer">Intelligent</em> Business Solutions.</h1>
            <p className="lead fade-up d2">We help entrepreneurs, startups, researchers, and businesses turn ambitious ideas into real-world projects through AI innovation, strategic consulting, and technology development.</p>
            <div className="hero-actions fade-up d3">
              <Link className="btn btn-primary" to="/services">Explore Our Services <Icon name="arrow" /></Link>
              <Link className="btn btn-ghost" to="/contact">Book a Free Consultation</Link>
            </div>
            <dl className="hero-stats fade-up d4">
              <div><dt>AI</dt><dd>Consulting &amp; development</dd></div>
              <div><dt>Strategy</dt><dd>Business &amp; startup</dd></div>
              <div><dt>Delivery</dt><dd>Planning to implementation</dd></div>
            </dl>
          </div>
          <div className="hero-visual fade-up d2">
            <div className="halo" />
            <div className="frame"><HeroScene /></div>
            <div className="float-tag one">
              <span className="tag-icon"><Icon name="sparkles" /></span>
              <div>
                <p className="eyebrow">Idea</p>
                <p className="tag-title">Validated &amp; scoped</p>
                <p className="tag-meta"><span className="tag-dot" />Feasibility 92%</p>
              </div>
            </div>
            <div className="float-tag two">
              <span className="tag-icon ok"><Icon name="check" /></span>
              <div>
                <p className="eyebrow">Solution</p>
                <p className="tag-title">Intelligent &amp; deployed</p>
                <span className="tag-bar"><span /></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section className="section" id="services">
        <div className="container">
          <SectionHead
            eyebrow="Our services"
            title={<>Expertise across the full journey from <em>idea</em> to impact.</>}
            lead="Six connected practices that combine artificial intelligence, business strategy and technology delivery."
            action={<Link className="btn btn-ghost btn-sm" to="/services">All services <Icon name="arrow" /></Link>}
          />
          {!services.data ? <Loading error={services.error} /> : (
            <div className="grid cols-3">
              {services.data.map((s, i) => (
                <Reveal key={s.slug} delay={i}>
                  <Link className="card" to={`/services#${s.slug}`}>
                    <div className="card-top"><span className="icon-box"><Icon name={s.icon} /></span><span className="num">{String(i + 1).padStart(2, "0")}</span></div>
                    <h3>{s.title}</h3>
                    <p>{s.summary}</p>
                    <ul className="checks">{s.items.slice(0, 3).map(item => <li key={item}><Icon name="check" />{item}</li>)}</ul>
                    <span className="more">Learn More <Icon name="arrow" /></span>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ============ WHO WE HELP ============ */}
      <section className="section section-alt">
        <div className="container">
          <SectionHead
            eyebrow="Who we help"
            title={<>Built for people with ambitious <em>ideas.</em></>}
            lead="Different starting points, the same goal: turning an idea into something real, valuable and sustainable."
          />
          <div className="split">
            <div className="grid cols-2">
              {AUDIENCES.map((a, i) => (
                <Reveal key={a.title} delay={i}>
                  <div className="card hover">
                    <div className="card-top"><span className="icon-box"><Icon name={a.icon} /></span></div>
                    <h3>{a.title}</h3>
                    <div className="kv"><p className="label">The challenge</p><p>{a.challenge}</p></div>
                    <div className="kv"><p className="label">How we help</p><p>{a.help}</p></div>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal><DashboardVisual /></Reveal>
          </div>
        </div>
      </section>

      {/* ============ PROCESS ============ */}
      <section className="section" id="process">
        <div className="container">
          <SectionHead
            center
            eyebrow="How we work"
            title={<>A clear path from first conversation to <em>results.</em></>}
            lead="A simple, transparent five-step process that adapts to the size and stage of your project."
          />
          {!steps.data ? <Loading error={steps.error} /> : (
            <ol className="steps">
              {steps.data.map((s, i) => {
                const n = String(i + 1).padStart(2, "0");
                return (
                  <Reveal as="li" key={s.title} delay={i}>
                    <span className="node">{n}</span>
                    <p className="eyebrow">Step {n}</p>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </Reveal>
                );
              })}
            </ol>
          )}
          <Reveal style={{ marginTop: "3.5rem", textAlign: "center" }}>
            <Link className="btn btn-ghost" to="/how-it-works">See the process in detail <Icon name="arrow" /></Link>
          </Reveal>
        </div>
      </section>

      {/* ============ WHY US ============ */}
      <section className="section section-alt">
        <div className="container">
          <div className="split even">
            <Reveal>
              <p className="eyebrow">Why choose us</p>
              <h2>Where technology meets business <em>sense.</em></h2>
              <p className="lead">We bring together AI expertise, strategic thinking and practical delivery — so recommendations are both ambitious and achievable.</p>
              <ConnectVisual style={{ marginTop: "2.5rem", minHeight: 0, height: "auto", aspectRatio: "600/380" }} />
            </Reveal>
            <ul className="features">
              {REASONS.map((r, i) => (
                <Reveal as="li" key={r.title} delay={i}>
                  <span className="icon-box"><Icon name={r.icon} /></span>
                  <div><h3>{r.title}</h3><p>{r.text}</p></div>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal as="p" className="note">Client testimonials will appear here once our first engagements are complete.</Reveal>
        </div>
      </section>

      {/* ============ FEATURED CONCEPTS ============ */}
      <section className="section" id="projects">
        <div className="container">
          <SectionHead
            eyebrow="Featured concepts"
            title={<>The kind of solutions we help <em>create.</em></>}
            lead="Illustrative sample concepts showing how we approach common challenges. These are examples — not completed client projects."
          />
          {!concepts.data ? <Loading error={concepts.error} /> : (
            <div className="grid cols-3">
              {concepts.data.map((c, i) => (
                <Reveal key={c.title} delay={i}>
                  <div className="card hover">
                    <div className="post-meta"><span className="label">{c.tag}</span><span className="badge">Sample concept</span></div>
                    <h3>{c.title}</h3>
                    <div className="kv"><p className="label">Problem</p><p>{c.problem}</p></div>
                    <div className="kv"><p className="label">Expected impact</p><p>{c.impact}</p></div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
