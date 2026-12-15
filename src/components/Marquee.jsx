import { HOBBIES } from "../data/content";

function Band({ variant }) {
  // Repeated enough times to always overflow the viewport.
  const items = [...HOBBIES, ...HOBBIES, ...HOBBIES, ...HOBBIES];
  return (
    <div className={`marquee__band marquee__band--${variant}`}>
      <div className="marquee__track">
        {[0, 1].map((n) => (
          <div className="marquee__group" key={n} aria-hidden={n === 1}>
            {items.map((item, i) => (
              <span key={i}>
                {item} <i>✦</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <section className="marquee" aria-label="Off the clock">
      <p className="marquee__caption mono">Off the clock</p>
      <Band variant="a" />
      <Band variant="b" />
    </section>
  );
}
