import { Fragment, useEffect, useRef } from "react";
import { gsap } from "gsap";

/** Splits text into words wrapped in masks so they can be animated. */
export function Words({ text }) {
  return text.split(" ").map((word, i) => (
    <Fragment key={i}>
      <span className="word">
        <span>{word}</span>
      </span>{" "}
    </Fragment>
  ));
}

/** Small "(01) — Title" label that opens every section. */
export function SectionLabel({ index, children }) {
  return (
    <div className="label" data-reveal>
      <span className="label__index">({index})</span>
      <span className="label__line" />
      <span>{children}</span>
    </div>
  );
}

/** Element that leans toward the pointer while hovered. */
export function Magnetic({ children, strength = 0.35, className = "", as: Tag = "span", ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
    const move = (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const leave = () => {
      xTo(0);
      yTo(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [strength]);

  return (
    <Tag ref={ref} className={`magnetic ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}
