import { lazy, Suspense } from "react";
import useSmoothScroll from "./lib/useSmoothScroll";
import useIntro from "./lib/useIntro";
import useScrollScenes from "./lib/useScrollScenes";
import Nav from "./components/Nav";
import Cursor from "./components/Cursor";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Marquee from "./components/Marquee";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import OpenSource from "./components/OpenSource";
import Contact from "./components/Contact";

// three.js is the heaviest part of the bundle, so it loads in its own chunk.
const Scene = lazy(() => import("./three/Scene"));

export default function App() {
  const lenis = useSmoothScroll();
  useScrollScenes();
  useIntro(lenis);

  return (
    <>
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Marquee />
        <Skills />
        <Projects />
        <OpenSource />
        <Contact />
      </main>
      <div className="grain" aria-hidden="true" />
    </>
  );
}
