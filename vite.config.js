import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// User site on GitHub Pages (mhkasif.github.io) is served from the domain root.
// Output goes to /build so `npm run deploy` (gh-pages -d build) keeps working.
export default defineConfig({
  plugins: [react()],
  base: "/",
  build: {
    outDir: "build",
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        // React and GSAP are needed up front. Everything three.js-related is
        // only imported by the lazy <Scene />, so it stays out of the first load.
        manualChunks(id) {
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return "react";
          if (/node_modules\/(gsap|lenis)\//.test(id)) return "gsap";
        },
      },
    },
  },
  server: { port: 3000 },
});
