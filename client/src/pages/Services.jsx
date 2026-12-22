import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import Reveal from "../components/Reveal.jsx";
import { PageHero, CtaBand, Loading } from "../components/Common.jsx";
import { useApi } from "../api.js";

export default function Services() {
  const { data, error } = useApi("/services");

  return (
    <>
      <PageHero eyebrow="Services" title={<>Consulting that turns ideas into <em>working</em> solutions.</>}>
        Each practice can stand alone or combine with others — from evaluating an idea to architecting AI systems and managing delivery.
      </PageHero>

      <section className="section">
        <div className="container">
          {!data ? <Loading error={error} /> : data.map((s, i) => (
            <Reveal as="article" className="service-row" id={s.slug} key={s.slug}
              style={i === data.length - 1 ? { borderBottom: 0 } : undefined}>
              <div>
                <div className="card-top" style={{ margin: 0 }}>
                  <span className="icon-box"><Icon name={s.icon} /></span>
                  <span className="num">{String(i + 1).padStart(2, "0")} / {String(data.length).padStart(2, "0")}</span>
                </div>
                <h2>{s.title}</h2>
                <p className="lead">{s.summary}</p>
                <Link className="more" to={`/contact?service=${s.slug}`}>Talk to us about this <Icon name="arrow" /></Link>
              </div>
              <ul className="checks card">
                {s.items.map(item => <li key={item}><Icon name="check" />{item}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
