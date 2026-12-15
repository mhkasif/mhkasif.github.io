import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { goTo, isCompact, snapToStation } from "./stage";

const SECTIONS = ["hero", "about", "experience", "skills", "work", "contact"];

/** Everything that reacts to scrolling: character stations and reveal effects. */
export default function useScrollScenes() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      // The character follows you from section to section.
      SECTIONS.forEach((id) => {
        if (id === "contact" && isCompact()) {
          // On phones the character only comes back for the empty patch of
          // floor at the very end, so it never stands on top of the text.
          ScrollTrigger.create({
            trigger: ".contact__stage",
            start: "top 78%",
            onEnter: () => goTo("contact"),
            onLeaveBack: () => goTo("work"),
          });
          return;
        }
        ScrollTrigger.create({
          trigger: `#${id}`,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && goTo(id),
        });
      });

      // The greeting belongs to the top of the page only.
      ScrollTrigger.create({
        trigger: "#hero",
        start: "top top-=60",
        onEnter: () => gsap.to(".hi-bubble, .hero__scroll", { autoAlpha: 0, duration: 0.3, overwrite: "auto" }),
        onLeaveBack: () => gsap.to(".hi-bubble, .hero__scroll", { autoAlpha: 1, duration: 0.3, overwrite: "auto" }),
      });

      if (reduced) return;

      // Hero drifts back in 3D as you leave it.
      gsap.to(".hero__content", {
        yPercent: -12,
        scale: 0.92,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true },
      });

      // Generic fade-up.
      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 44,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });

      // Headings: words rise out of a mask.
      gsap.utils.toArray("[data-words]").forEach((el) => {
        gsap.from(el.querySelectorAll(".word > span"), {
          yPercent: 115,
          rotate: 4,
          duration: 0.9,
          ease: "power4.out",
          stagger: 0.045,
          scrollTrigger: { trigger: el, start: "top 86%" },
        });
      });

      // About statement: words light up as you read.
      gsap.utils.toArray("[data-scrub-words]").forEach((el) => {
        gsap.fromTo(
          el.querySelectorAll(".word"),
          { opacity: 0.14 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
          }
        );
      });

      // Experience rows fold up out of the floor.
      gsap.utils.toArray(".xp__row").forEach((row) => {
        gsap.fromTo(
          row,
          { rotateX: -62, y: 70, opacity: 0, transformPerspective: 900, transformOrigin: "50% 100%" },
          {
            rotateX: 0,
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: { trigger: row, start: "top 98%", end: "top 62%", scrub: true },
          }
        );
      });

      // Project cards stack: the ones underneath sink back.
      const cards = gsap.utils.toArray(".project");
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        gsap.to(card.querySelector(".project__inner"), {
          scale: 0.92,
          "--dim": 0.62,
          rotateX: 4,
          transformPerspective: 1200,
          transformOrigin: "50% 0%",
          ease: "none",
          scrollTrigger: { trigger: next, start: "top 90%", end: "top 14%", scrub: true },
        });
      });

      // Marquee leans with scroll direction.
      gsap.fromTo(
        ".marquee__band--a",
        { xPercent: -6 },
        { xPercent: 4, ease: "none", scrollTrigger: { trigger: ".marquee", start: "top bottom", end: "bottom top", scrub: true } }
      );
      gsap.fromTo(
        ".marquee__band--b",
        { xPercent: 4 },
        { xPercent: -6, ease: "none", scrollTrigger: { trigger: ".marquee", start: "top bottom", end: "bottom top", scrub: true } }
      );

      // Contact headline scales up into view.
      gsap.from(".contact__title", {
        scale: 0.8,
        yPercent: 18,
        transformOrigin: "0% 100%",
        ease: "none",
        scrollTrigger: { trigger: ".contact", start: "top 95%", end: "top 30%", scrub: true },
      });
    });

    // Web fonts change text heights, so re-measure once they are in.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    let resizeTimer;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(snapToStation, 150);
    };
    window.addEventListener("resize", onResize);

    return () => {
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      ctx.revert();
    };
  }, []);
}
