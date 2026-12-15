import { Component, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import Character from "./Character";
import Rope from "./Rope";
import Floaters from "./Floaters";
import { stage } from "../lib/stage";

/** If WebGL or the model fails, the page keeps working without the 3D layer. */
class Boundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error) {
    stage.failed = true;
    console.warn("[3D] disabled:", error?.message || error);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function Scene() {
  return (
    <div className="webgl" aria-hidden="true">
      <Boundary>
        <Canvas
          dpr={[1, 1.75]}
          camera={{ fov: 30, position: [0, 0, 12], near: 0.1, far: 60 }}
          gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
          // The canvas sits on top of the page, so it must never swallow clicks.
          style={{ pointerEvents: "none" }}
        >
          <ambientLight intensity={1.5} />
          <directionalLight position={[4, 7, 9]} intensity={2.6} />
          <directionalLight position={[-7, 3, -3]} intensity={2.2} color="#d7ff3e" />
          <directionalLight position={[6, -2, 4]} intensity={0.6} color="#9fb4ff" />
          <Suspense fallback={null}>
            <Character />
          </Suspense>
          <Rope />
          <Floaters />
        </Canvas>
      </Boundary>
    </div>
  );
}
