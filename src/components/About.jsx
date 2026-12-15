import { ABOUT } from "../data/content";
import { SectionLabel, Words } from "./ui";

export default function About() {
  return (
    <section id="about" className="section about char-left">
      <SectionLabel index="01">About — {ABOUT.tagline}</SectionLabel>

      <h2 className="statement" data-scrub-words>
        <Words text={ABOUT.statement} />
      </h2>

      <div className="about__cols">
        <p className="about__tag mono" data-reveal>
          Who I am
        </p>
        <div className="about__body">
          {ABOUT.body.map((p) => (
            <p key={p.slice(0, 24)} data-reveal>
              {p}
            </p>
          ))}
        </div>
      </div>

      <dl className="facts">
        {ABOUT.facts.map((fact) => (
          <div className="facts__row" key={fact.key} data-reveal>
            <dt className="mono">{fact.key}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>

      <ul className="stats">
        {ABOUT.stats.map((s) => (
          <li key={s.label} data-reveal>
            <strong>{s.value}</strong>
            <span className="mono">{s.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
