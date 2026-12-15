# MHK Asif — Portfolio

Single-page 3D portfolio. Vite + React, three.js via React Three Fiber, GSAP (ScrollTrigger) and Lenis for smooth scrolling.

## Scripts

```bash
npm install
npm start        # dev server on http://localhost:3000
npm run build    # production build into /build
npm run preview  # serve the production build locally
npm run deploy   # build + publish /build to GitHub Pages
```

## How it is put together

- `src/lib/stage.js` — shared state between the DOM and the 3D scene. GSAP tweens these numbers, the scene reads them every frame. Also holds where the character stands in each section (`getStations`).
- `src/lib/useIntro.js` — the opening sequence: the character pulls the hero in from the left, jumps into the right 30% of the hero, waves, then scrolling unlocks.
- `src/lib/useScrollScenes.js` — scroll-driven effects and the character moving between sections.
- `src/three/` — the fixed WebGL layer: character, rope, floating wireframe shapes.
- `src/components/` — the page sections.
- `src/data/content.js` — all text: about facts, projects, experience, skills, open-source contributions, links.
- `src/lib/useGitHub.js` — live repo and star counts from the public GitHub API, with fallback numbers in `content.js`.

## Swapping the 3D character

The current character is a placeholder ("RobotExpressive" by Tomás Laulhé, CC0, from the three.js examples).

1. Put the new `.glb` in `public/models/`.
2. Edit `src/three/characterConfig.js`: point `url` at the file and map the clip names (`idle`, `walk`, `run`, `jump`, `wave`, `yes`, `dance`, `thumbsUp`) to the animation names inside the new file. A clip that is missing is simply skipped.
3. If the model does not face the camera by default, adjust `facing`. Adjust `bubble` to move the "Hi!" bubble relative to the head.

The model is scaled automatically, so its original size does not matter.
