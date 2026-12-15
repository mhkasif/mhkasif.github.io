/**
 * Everything that is specific to the 3D character lives here.
 *
 * To swap the placeholder for the real character later:
 *   1. Drop the new .glb into /public/models/ and point `url` at it.
 *   2. Map the logical clip names below to the clip names inside that file
 *      (Mixamo exports usually call them things like "Walking", "Jump", "Waving").
 *   3. If the model does not face the camera (+Z) by default, fix it with `facing`.
 *
 * Placeholder: "RobotExpressive" by Tomás Laulhé, CC0 (via the three.js examples).
 */
export const CHARACTER = {
  url: "/models/character.glb",

  // Extra Y rotation (radians) so that rotY = 0 means "looking at the camera".
  facing: 0,

  clips: {
    idle: "Idle",
    walk: "Walking",
    run: "Running",
    jump: "Jump",
    wave: "Wave",
    yes: "Yes",
    dance: "Dance",
    thumbsUp: "ThumbsUp",
  },

  // Where the "Hi!" speech bubble sits relative to the character, in units of
  // the character's height: `x` to the left of its centre, `y` above its feet.
  bubble: { x: 0.37, y: 0.9 },

  // Clips that should keep looping. Everything else plays once and then
  // falls back to the current loop clip.
  loops: ["idle", "walk", "run", "dance"],
};
