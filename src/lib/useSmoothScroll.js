import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { stage } from "./stage";

gsap.registerPlugin(ScrollTrigger);

/** Lenis smooth scrolling, driven by the GSAP ticker and synced to ScrollTrigger. */
export default function useSmoothScroll() {
  const ref = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.1, anchors: true });
    ref.current = lenis;
    window.__lenis = lenis;

    const onScroll = () => {
      stage.scroll = lenis.scroll;
      ScrollTrigger.update();
    };
    lenis.on("scroll", onScroll);

    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const onPointer = (e) => {
      stage.pointer.x = e.clientX / window.innerWidth;
      stage.pointer.y = e.clientY / window.innerHeight;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onPointer);
      gsap.ticker.remove(raf);
      lenis.destroy();
      ref.current = null;
    };
  }, []);

  return ref;
}
