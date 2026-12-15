import { GITHUB, OPEN_SOURCE } from "../data/content";
import useGitHub from "../lib/useGitHub";
import { Arrow, SectionLabel, Words } from "./ui";

export default function OpenSource() {
  const gh = useGitHub();

  return (
    <section id="open-source" className="section oss">
      <div className="oss__inner">
        <SectionLabel index="05">Open source</SectionLabel>

        <h2 className="heading" data-words>
          <Words text="Giving back to" /> <span className="serif"><Words text="the tools I use." /></span>
        </h2>

        <div className="oss__grid">
          <div className="oss__side">
            <ul className="oss__stats">
              <li data-reveal>
                <strong>{gh.repos}</strong>
                <span className="mono">Public repos</span>
              </li>
              <li data-reveal>
                <strong>{gh.stars}</strong>
                <span className="mono">Stars on DiskPilot</span>
              </li>
              <li data-reveal>
                <strong>{gh.since}</strong>
                <span className="mono">On GitHub since</span>
              </li>
            </ul>
            <a className="btn btn--ghost" href={GITHUB.url} target="_blank" rel="noopener noreferrer" data-cursor data-reveal>
              github.com/{GITHUB.user} <Arrow />
            </a>
          </div>

          <div className="oss__list-wrap">
            <p className="mono muted" data-reveal>
              Merged pull requests
            </p>
            <ul className="oss__list">
              {OPEN_SOURCE.map((item) => (
                <li key={item.project} className={item.featured ? "is-featured" : ""} data-reveal>
                  <a href={item.url} target="_blank" rel="noopener noreferrer" data-cursor>
                    <span className="oss__project">
                      {item.project} <Arrow />
                    </span>
                    <span className="oss__note">{item.note}</span>
                    <span className="oss__year mono">{item.year}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
