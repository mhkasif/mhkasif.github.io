import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getStations, play, stage } from "./stage";
import { CHARACTER } from "../three/characterConfig";

const MAX_WAIT = 9; // seconds to wait for the model before starting anyway

/** Put the "Hi!" bubble next to the character's head at the hero station. */
function placeBubble() {
  const bubble = document.querySelector(".hi-bubble");
  if (!bubble) return;
  const { hero } = getStations();
  const { innerWidth: w, innerHeight: vh } = window;
  bubble.style.left = `${hero.nx * w - hero.h * vh * CHARACTER.bubble.x}px`;
  bubble.style.bottom = `${(hero.ny + hero.h * CHARACTER.bubble.y) * vh}px`;
}

/**
 * The opening sequence:
 *   1. page is locked, the hero panel sits off-screen to the left
 *   2. the character pulls it in, left to right, on a rope
 *   3. the character lets go, jumps into the right 30% of the hero and waves
 *   4. scrolling is unlocked
 */
export default function useIntro(lenisRef) {
  useEffect(() => {
    const root = document.documentElement;
    const panel = document.querySelector(".hero__panel");
    const count = document.querySelector(".loader__count");
    const skip = document.querySelector(".intro-skip");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    root.classList.add("is-locked", "is-intro");
    lenisRef.current?.stop();

    const S = getStations();
    const applyPanel = () => {
      panel.style.transform = `translate3d(${(stage.edge - 1) * 100}%,0,0)`;
    };

    Object.assign(stage, {
      introDone: false,
      edge: 0,
      nx: S.pull.lead,
      ny: S.pull.ny,
      h: S.pull.h,
      lift: 0,
      squash: 1,
      rope: 1,
      look: 0,
      rotY: Math.PI / 2,
      station: "hero",
    });
    applyPanel();
    placeBubble();

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      stage.introDone = true;
      stage.rope = 0;
      panel.style.transform = "";
      root.classList.remove("is-locked", "is-intro");
      root.classList.add("is-ready");
      lenisRef.current?.start();
      ScrollTrigger.refresh();
    };

    const ctx = gsap.context(() => {
      gsap.set("[data-in]", { autoAlpha: 0, y: 28 });
      gsap.set(".nav", { autoAlpha: 0, y: -20 });
      gsap.set(".hi-bubble", { autoAlpha: 0, scale: 0.3, transformOrigin: "100% 100%" });
    });

    const reveal = (tl, at) => {
      tl.to("[data-in]", { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.08 }, at)
        .to(".nav", { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out" }, at)
        .to(".hi-bubble", { autoAlpha: 1, scale: 1, duration: 0.5, ease: "back.out(2.2)" }, at);
    };

    let tl;
    ctx.add(() => {
      tl = gsap.timeline({ paused: true, onComplete: finish });

      if (reduced) {
        // No theatrics: put everything in its final place.
        const H = S.hero;
        tl.set(stage, { edge: 1, nx: H.nx, ny: H.ny, h: H.h, rotY: H.rotY, rope: 0, look: 1 })
          .call(applyPanel)
          .set(".loader, .intro-skip", { autoAlpha: 0 });
        reveal(tl, 0);
        return;
      }

      const H = S.hero;
      const PULL_TO = 0.84;

      tl.to(".loader", { autoAlpha: 0, duration: 0.3 }, 0)
        .to(skip, { autoAlpha: 1, duration: 0.3 }, 0)
        .call(() => play("walk", { loop: "walk" }), null, 0.15)

        // 2 — pull the hero in, left to right
        .to(
          stage,
          {
            edge: PULL_TO,
            duration: 3,
            ease: "power1.inOut",
            onUpdate: () => {
              stage.nx = stage.edge + S.pull.lead;
              applyPanel();
            },
          },
          0.2
        )
        .addLabel("jump")

        // 3 — let go and jump into the right 30%
        .call(() => play("jump", { loop: "idle" }), null, "jump")
        .to(stage, { edge: 1, duration: 1, ease: "power3.out", onUpdate: applyPanel }, "jump")
        .to(stage, { rope: 0, duration: 0.2 }, "jump")
        .to(skip, { autoAlpha: 0, duration: 0.2 }, "jump")
        .to(stage, { nx: H.nx, ny: H.ny, h: H.h, duration: 0.9, ease: "power1.inOut" }, "jump+=0.08")
        .to(stage, { lift: 0.24, duration: 0.45, ease: "power2.out" }, "jump+=0.08")
        .to(stage, { lift: 0, duration: 0.45, ease: "power2.in" }, "jump+=0.53")
        .to(stage, { rotY: H.rotY, duration: 0.8, ease: "power2.inOut" }, "jump+=0.12")
        .addLabel("land", "jump+=0.98")
        .to(stage, { squash: 0.84, duration: 0.09, ease: "power2.out" }, "land")
        .to(stage, { squash: 1, duration: 0.6, ease: "elastic.out(1, 0.4)" }, "land+=0.09")

        // ...and say hi
        .call(() => play("wave", { loop: "idle" }), null, "land+=0.2")
        .to(stage, { look: 1, duration: 1 }, "land+=0.4");

      reveal(tl, "land+=0.15");
      tl.to({}, { duration: 0.35 }); // small beat before scrolling unlocks
    });

    // Loader: count up while the model loads, then start the show.
    const started = performance.now();
    let shown = 0;
    let running = false;
    const tick = () => {
      if (running) return;
      const elapsed = (performance.now() - started) / 1000;
      const done = stage.ready || stage.failed || elapsed > MAX_WAIT;
      const target = done ? 100 : Math.min(92, elapsed * 60);
      shown += (target - shown) * 0.12;
      if (count) count.textContent = String(Math.round(shown)).padStart(3, "0");
      if (done && shown > 99.2 && elapsed > 0.7) {
        running = true;
        gsap.ticker.remove(tick);
        if (count) count.textContent = "100";
        tl.play();
      }
    };
    gsap.ticker.add(tick);

    const onSkip = () => {
      if (!running) return;
      tl.progress(1);
    };
    skip?.addEventListener("click", onSkip);

    const onResize = () => {
      placeBubble();
    };
    window.addEventListener("resize", onResize);

    return () => {
      gsap.ticker.remove(tick);
      skip?.removeEventListener("click", onSkip);
      window.removeEventListener("resize", onResize);
      tl?.kill();
      ctx.revert();
      root.classList.remove("is-locked", "is-intro");
    };
  }, [lenisRef]);
}
