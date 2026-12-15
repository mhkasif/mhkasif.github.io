import { useEffect, useRef } from "react";
import { SKILLS, SKILL_GROUPS } from "../data/content";
import { SectionLabel, Words } from "./ui";

/** Skills laid out on a sphere that spins in 3D and follows the pointer. */
function TagSphere({ items }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const tags = Array.from(el.children);
    const n = tags.length;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Fibonacci sphere: evenly spread points.
    const points = tags.map((_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / n);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return [Math.cos(theta) * Math.sin(phi), Math.cos(phi), Math.sin(theta) * Math.sin(phi)];
    });

    const idle = { x: 0.0016, y: 0.0042 };
    const speed = { ...idle };
    const target = { ...idle };
    let raf = 0;
    let active = false;

    const render = () => {
      const radius = el.clientWidth * 0.4;
      speed.x += (target.x - speed.x) * 0.05;
      speed.y += (target.y - speed.y) * 0.05;
      const [cx, sx] = [Math.cos(speed.x), Math.sin(speed.x)];
      const [cy, sy] = [Math.cos(speed.y), Math.sin(speed.y)];

      points.forEach((p, i) => {
        // rotate around X, then Y
        const y1 = p[1] * cx - p[2] * sx;
        const z1 = p[1] * sx + p[2] * cx;
        const x2 = p[0] * cy + z1 * sy;
        const z2 = -p[0] * sy + z1 * cy;
        p[0] = x2;
        p[1] = y1;
        p[2] = z2;

        const depth = (z2 + 1) / 2; // 0 = back, 1 = front
        const tag = tags[i];
        tag.style.transform = `translate(-50%, -50%) translate3d(${x2 * radius}px, ${y1 * radius}px, 0) scale(${0.55 + depth * 0.75})`;
        tag.style.opacity = String(0.12 + depth * 0.88);
        tag.style.zIndex = String(Math.round(depth * 100));
        tag.classList.toggle("is-front", depth > 0.82);
      });
    };

    const loop = () => {
      render();
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
      const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      target.y = dx * 0.05;
      target.x = -dy * 0.05;
    };
    const onLeave = () => {
      target.x = idle.x;
      target.y = idle.y;
    };

    render();
    const io = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting && !reduced;
      if (visible && !active) raf = requestAnimationFrame(loop);
      if (!visible) cancelAnimationFrame(raf);
      active = visible;
    });
    io.observe(el);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", render);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", render);
    };
  }, []);

  return (
    <div className="sphere" ref={ref} data-cursor aria-hidden="true">
      {items.map((item) => (
        <span className="sphere__tag" key={item}>
          {item}
        </span>
      ))}
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section skills char-left">
      <SectionLabel index="03">Skills</SectionLabel>

      <div className="skills__grid">
        <div className="skills__copy">
          <h2 className="heading" data-words>
            <Words text="The stack" /> <span className="serif"><Words text="I ship with." /></span>
          </h2>

          <div className="skills__groups">
            {SKILL_GROUPS.map((group) => (
              <div className="skills__group" key={group.title} data-reveal>
                <h3 className="mono">{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <TagSphere items={SKILLS} />
      </div>
    </section>
  );
}
