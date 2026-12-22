import Icon from "../components/Icon.jsx";
import Reveal from "../components/Reveal.jsx";
import { PageHero, CtaBand, Loading } from "../components/Common.jsx";
import { useApi } from "../api.js";

export default function Industries() {
  const { data, error } = useApi("/industries");

  return (
    <>
      <PageHero eyebrow="Industries" title={<>AI creates value differently in every <em>sector.</em></>}>
        We look at each industry's processes, constraints and opportunities to find where AI, technology and better strategy can make a measurable difference.
      </PageHero>

      <section className="section">
        <div className="container">
          {!data ? <Loading error={error} /> : (
            <div className="grid cols-2">
              {data.map((ind, i) => (
                <Reveal key={ind.title} delay={i}>
                  <div className="card hover">
                    <div className="card-top"><span className="icon-box"><Icon name={ind.icon} /></span><span className="num">{String(i + 1).padStart(2, "0")}</span></div>
                    <h3>{ind.title}</h3>
                    <p>{ind.text}</p>
                    <div className="kv">
                      <p className="label">Example areas</p>
                      <ul className="chips">{ind.areas.map(a => <li key={a}>{a}</li>)}</ul>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
          <Reveal as="p" className="note">
            Industry-specific services depend on our actual expertise and the scope of each project. Regulated sectors such as healthcare and finance may require additional specialists, which we will discuss openly during the initial consultation.
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
