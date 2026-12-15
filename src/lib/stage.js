import { gsap } from "gsap";

/**
 * Shared, mutable "stage" state.
 *
 * GSAP tweens these numbers from the DOM side and the R3F scene reads them
 * every frame, so the HTML and the WebGL layer stay perfectly in sync without
 * any React re-renders.
 *
 * All positions are viewport fractions so they survive resizes:
 *   nx : 0 = left edge,   1 = right edge   (centre of the character)
 *   ny : 0 = bottom edge, 1 = top edge     (the character's feet)
 *   h  : character height as a fraction of the viewport height
 */
export const stage = {
  ready: false, // model has loaded
  failed: false, // WebGL / model failed, run the page without a character
  introDone: false,

  edge: 0, // right edge of the hero panel while it is being pulled in (0..1)

  nx: 0.13,
  ny: 0.05,
  h: 0.2,
  lift: 0, // jump arc, fraction of viewport height
  rotY: Math.PI / 2, // 0 = facing camera, +PI/2 = facing right
  squash: 1,
  rope: 1, // rope opacity
  look: 0, // how much the character follows the pointer (0..1)

  clip: "idle",
  loop: "idle",
  nonce: 0,

  station: "hero",
  scroll: 0,
  pointer: { x: 0.5, y: 0.4 },
};

/** Play a logical clip (see characterConfig). `loop` sets what to return to. */
export function play(clip, { loop } = {}) {
  if (loop) stage.loop = loop;
  stage.clip = clip;
  stage.nonce += 1;
}

export const isCompact = () => window.innerWidth < 900;

/** Height fraction that keeps the character inside `widthFrac` of the viewport width. */
function fit(maxH, widthFrac) {
  const { innerWidth: w, innerHeight: vh } = window;
  // The character is roughly 0.62 as wide as it is tall.
  return Math.min(maxH, (w * widthFrac) / 0.62 / vh);
}

/** Where the character stands in each section. */
export function getStations() {
  if (isCompact()) {
    const off = { nx: 1.3, ny: 0.03, h: 0.2, rotY: -0.3, clip: "idle", loop: "idle" };
    return {
      pull: { ny: 0.04, h: fit(0.17, 0.3), lead: 0.2 },
      hero: { nx: 0.76, ny: 0.05, h: fit(0.32, 0.36), rotY: -0.3, clip: "wave", loop: "idle" },
      about: off,
      experience: off,
      skills: off,
      work: off,
      contact: { nx: 0.5, ny: 0.12, h: fit(0.26, 0.4), rotY: 0, clip: "wave", loop: "idle" },
    };
  }
  return {
    pull: { ny: 0.05, h: fit(0.24, 0.12), lead: 0.13 },
    hero: { nx: 0.85, ny: 0.1, h: fit(0.62, 0.27), rotY: -0.32, clip: "wave", loop: "idle" },
    about: { nx: 0.14, ny: 0.1, h: fit(0.5, 0.22), rotY: 0.4, clip: "yes", loop: "idle" },
    experience: { nx: 0.87, ny: 0.1, h: fit(0.44, 0.2), rotY: -0.4, clip: "thumbsUp", loop: "idle" },
    skills: { nx: 0.15, ny: 0.08, h: fit(0.46, 0.22), rotY: 0.3, clip: "dance", loop: "dance" },
    work: { nx: 0.93, ny: 0.05, h: fit(0.28, 0.12), rotY: -0.5, clip: "thumbsUp", loop: "idle" },
    contact: { nx: 0.86, ny: 0.1, h: fit(0.5, 0.24), rotY: -0.32, clip: "wave", loop: "idle" },
  };
}

let travel;

/** Send the character to a section's station: run there, turn, then act. */
export function goTo(name, { force = false } = {}) {
  if (!stage.introDone) return;
  if (!force && stage.station === name) return;
  const s = getStations()[name];
  if (!s) return;
  stage.station = name;

  travel?.kill();
  gsap.killTweensOf(stage, "nx,ny,h,rotY,lift,squash,look");
  stage.lift = 0;
  stage.squash = 1;

  const dist = Math.abs(s.nx - stage.nx);
  travel = gsap.timeline();

  if (dist < 0.04) {
    travel
      .to(stage, { nx: s.nx, ny: s.ny, h: s.h, rotY: s.rotY, duration: 0.5, ease: "power2.out" })
      .call(() => play(s.clip, { loop: s.loop }))
      .to(stage, { look: 1, duration: 0.6 }, "<");
    return;
  }

  const dir = s.nx > stage.nx ? 1 : -1;
  const duration = 0.55 + dist * 0.9;
  play("run", { loop: "run" });
  travel
    .to(stage, { look: 0, duration: 0.2 }, 0)
    .to(stage, { rotY: (dir * Math.PI) / 2, duration: 0.22, ease: "power2.out" }, 0)
    .to(stage, { nx: s.nx, ny: s.ny, h: s.h, duration, ease: "power2.inOut" }, 0.05)
    .to(stage, { rotY: s.rotY, duration: 0.35, ease: "power2.out" }, `>-0.12`)
    .call(() => play(s.clip, { loop: s.loop }))
    .to(stage, { look: 1, duration: 0.6 });
}

/** Snap to the current station (used after a resize). */
export function snapToStation() {
  if (!stage.introDone) return;
  const s = getStations()[stage.station];
  if (!s) return;
  travel?.kill();
  gsap.to(stage, { nx: s.nx, ny: s.ny, h: s.h, rotY: s.rotY, duration: 0.4, overwrite: "auto" });
}
