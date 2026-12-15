import { RESUME } from "../data/content";
import { Arrow, Magnetic } from "./ui";

export default function Hero() {
  return (
    <section id="hero" className="hero">
      {/* What you see before the character drags the hero in. */}
      <div className="hero__base" aria-hidden="true">
        <div className="hero__base-top mono">
          <span>MHK® Portfolio</span>
          <span>2026 Edition</span>
        </div>
        <div className="loader mono">
          <span>Hold on, pulling the page in</span>
          <span className="loader__num">
            <span className="loader__count">000</span>%
          </span>
        </div>
      </div>

      <div className="hero__panel">
        <div className="hero__floor" aria-hidden="true" />
        <div className="hero__glow" aria-hidden="true" />

        <div className="hero__content">
          <p className="hero__eyebrow mono">
            <i /> Full Stack Engineer <span>/</span> Pakistan <span>/</span> Since 2018
          </p>

          <h1 className="hero__title">
            <span className="hero__hola serif">Hola! I'm</span>
            <span className="hero__line">MHK</span>
            <span className="hero__line hero__line--indent">
              Asif<em>.</em>
            </span>
          </h1>

          <div className="hero__foot">
            <p className="hero__lede" data-in>
              I'm a Full Stack developer from Pakistan and available for full-time roles.
            </p>
            <div className="hero__cta" data-in>
              <Magnetic as="a" className="btn btn--solid" href="#work" data-cursor>
                See my work <Arrow />
              </Magnetic>
              <a className="btn btn--ghost" href={RESUME.href} download={RESUME.download} data-cursor>
                Resume
              </a>
            </div>
          </div>
        </div>

        <div className="hi-bubble" aria-hidden="true">
          Hi! <span>👋</span>
        </div>

        <div className="hero__scroll mono" data-in aria-hidden="true">
          <span className="hero__scroll-line" />
          Scroll
        </div>
      </div>

      <button className="intro-skip mono" type="button">
        Skip intro
      </button>
    </section>
  );
}
