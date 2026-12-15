import { EXPERIENCE } from "../data/content";
import { SectionLabel, Words } from "./ui";

export default function Experience() {
  return (
    <section id="experience" className="section xp char-right">
      <SectionLabel index="02">Experience</SectionLabel>

      <h2 className="heading" data-words>
        <Words text="Seven years," /> <span className="serif"><Words text="three teams." /></span>
      </h2>

      <ol className="xp__list">
        {EXPERIENCE.map((job) => (
          <li className="xp__row" key={job.company} data-cursor>
            <span className="xp__year">{job.year}</span>
            <span className="xp__role">
              {job.role}
              <small className="mono">{job.period}</small>
            </span>
            <span className="xp__company">
              <span className="serif">at</span> {job.company}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
