import { useRef } from "react";
import { PROJECTS } from "../data/content";
import { Arrow, SectionLabel, Words } from "./ui";

/* Little CSS-only "screens" that hint at what each product looks like. */

function DiskPilotMock() {
  const blocks = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"];
  return (
    <div className="mock mock--disk">
      <div className="mock__side">
        <b />
        <b />
        <b />
        <b />
      </div>
      <div className="mock__main">
        <div className="mock__bar">
          <span style={{ width: "62%" }} />
        </div>
        <div className="treemap">
          {blocks.map((b) => (
            <i key={b} className={`t-${b}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

function TajeerMock() {
  return (
    <div className="mock mock--tajeer">
      <div className="mock__tiles">
        <div>
          <small>Fleet</small>
          <strong>248</strong>
        </div>
        <div>
          <small>On rent</small>
          <strong>173</strong>
        </div>
        <div className="is-accent">
          <small>Contracts</small>
          <strong>1.2k</strong>
        </div>
      </div>
      <div className="mock__rows">
        {["ok", "ok", "wait", "ok", "wait"].map((state, i) => (
          <div key={i}>
            <b />
            <span />
            <span className="short" />
            <em className={state} />
          </div>
        ))}
      </div>
    </div>
  );
}

function KnowMock() {
  return (
    <div className="mock mock--know">
      <div className="mock__banner">
        <span />
        <span className="short" />
      </div>
      <div className="mock__booths">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i}>
            <b />
            <span />
            <span className="short" />
          </div>
        ))}
      </div>
    </div>
  );
}

function StoundMock() {
  return (
    <div className="mock mock--stound">
      <div className="swipe">
        <div className="swipe__card swipe__card--back" />
        <div className="swipe__card">
          <div className="swipe__photo">
            <em>For rent</em>
          </div>
          <div className="swipe__body">
            <strong>$4,500</strong>
            <span />
            <span className="short" />
          </div>
        </div>
      </div>
      <div className="swipe__actions">
        <b className="no">✕</b>
        <b className="chat" />
        <b className="yes">♥</b>
      </div>
      <div className="swipe__tabs">
        <i className="on" />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

function VoteChainMock() {
  const votes = [72, 54, 31];
  return (
    <div className="mock mock--vote">
      <div className="chain">
        {["#1041", "#1042", "#1043"].map((block) => (
          <div key={block}>
            <small>Block</small>
            <strong>{block}</strong>
            <span />
          </div>
        ))}
      </div>
      <div className="tally">
        {votes.map((v, i) => (
          <div key={i}>
            <b />
            <span>
              <i style={{ width: `${v}%` }} />
            </span>
            <small>{v}%</small>
          </div>
        ))}
      </div>
      <div className="verified">
        <em>✓</em> Fingerprint verified — vote recorded
      </div>
    </div>
  );
}

const MOCKS = {
  diskpilot: DiskPilotMock,
  tajeer: TajeerMock,
  know: KnowMock,
  stound: StoundMock,
  votechain: VoteChainMock,
};

function Project({ project, index, total }) {
  const screen = useRef(null);
  const Mock = MOCKS[project.id];
  const isPhone = project.device === "phone";
  // Resting tilt of the product screen, in degrees.
  const rest = isPhone ? { x: 6, y: -20 } : { x: 7, y: -16 };

  // The product screen tilts in 3D toward the pointer.
  const onMove = (e) => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    screen.current.style.setProperty("--ry", `${rest.y + px * 22}deg`);
    screen.current.style.setProperty("--rx", `${rest.x - py * 16}deg`);
  };
  const onLeave = () => {
    screen.current.style.setProperty("--ry", `${rest.y}deg`);
    screen.current.style.setProperty("--rx", `${rest.x}deg`);
  };

  return (
    <article
      className={`project project--${project.id}`}
      style={{ "--i": index }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div className="project__inner">
        <div className="project__info">
          <div className="project__meta mono">
            <span>
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <span>{project.kind}</span>
          </div>

          <h3 className="project__title">{project.title}</h3>
          <p className="project__desc">{project.description}</p>
          {project.note && <p className="project__note mono">{project.note}</p>}

          <ul className="project__features">
            {project.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>

          <div className="project__bottom">
            <ul className="project__tags mono">
              {project.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <div className="project__links">
              {project.liveUrl && (
                <a className="btn btn--solid" href={project.liveUrl} target="_blank" rel="noopener noreferrer" data-cursor>
                  Live <Arrow />
                </a>
              )}
              {project.githubUrl && (
                <a
                  className={`btn ${project.liveUrl ? "btn--ghost" : "btn--solid"}`}
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor
                >
                  {project.liveUrl ? "GitHub" : "View code"} <Arrow />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="project__stage" aria-hidden="true">
          <div
            className={`project__screen ${isPhone ? "project__screen--phone" : ""}`}
            style={{ "--rx": `${rest.x}deg`, "--ry": `${rest.y}deg` }}
            ref={screen}
          >
            {isPhone ? (
              <div className="project__notch" />
            ) : (
              <div className="project__chrome">
                <i />
                <i />
                <i />
                <span>{project.title}</span>
              </div>
            )}
            <Mock />
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="work" className="section work">
      <SectionLabel index="04">Selected work</SectionLabel>

      <h2 className="heading" data-words>
        <Words text="Things I've" /> <span className="serif"><Words text="built & shipped." /></span>
      </h2>

      <div className="work__stack">
        {PROJECTS.map((project, i) => (
          <Project key={project.id} project={project} index={i} total={PROJECTS.length} />
        ))}
      </div>
    </section>
  );
}
