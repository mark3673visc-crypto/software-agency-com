import Reveal from "../components/Reveal.jsx";
import { PageHero, SectionHead, CtaBand, Loading } from "../components/Common.jsx";
import { useApi } from "../api.js";

export default function HowItWorks() {
  const { data, error } = useApi("/steps");

  return (
    <>
      <PageHero eyebrow="How it works" title={<>Five steps from idea to <em>implementation.</em></>}>
        A transparent process that adapts to your stage — whether you need a quick assessment or long-term support.
      </PageHero>

      <section className="section">
        <div className="container">
          {!data ? <Loading error={error} /> : (
            <ol className="timeline">
              {data.map((s, i) => {
                const n = String(i + 1).padStart(2, "0");
                return (
                  <Reveal as="li" key={s.title}>
                    <div>
                      <span className="step-node">{n}</span>
                      <p className="eyebrow">Step {n}</p>
                      <h2>{s.title}</h2>
                      <p className="lead">{s.text}</p>
                    </div>
                    <div>
                      <p className="label">Key questions</p>
                      <ul className="q" style={{ marginTop: ".75rem" }}>{s.questions.map(q => <li key={q}>{q}</li>)}</ul>
                      <div className="outcome"><p className="label">Outcome</p><p>{s.outcome}</p></div>
                    </div>
                  </Reveal>
                );
              })}
            </ol>
          )}
        </div>
      </section>

      <section className="section section-alt" style={{ marginBottom: "6rem" }}>
        <div className="container">
          <SectionHead
            center
            eyebrow="Flexible engagement"
            title={<>Start where it makes sense for <em>you.</em></>}
            lead="Some clients engage for a single step, such as an idea evaluation or technology assessment. Others work with us end to end. We agree on scope, deliverables and timeline before any work begins."
          />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
