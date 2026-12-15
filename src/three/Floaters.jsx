import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { isCompact, stage } from "../lib/stage";

const ACCENT = "#d7ff3e";
const PAPER = "#f1ede4";

/**
 * Wireframe solids that drift past as the page scrolls.
 *   page  : where on the page the shape lives, in viewport heights from the top
 *   speed : > 1 moves faster than the content (feels closer), < 1 slower (further)
 */
const SHAPES = [
  { type: "ico", nx: 0.63, page: 0.16, speed: 1.25, size: 0.05, color: ACCENT },
  { type: "torus", nx: 0.93, page: 1.9, speed: 1.4, size: 0.09, color: PAPER },
  { type: "octa", nx: 0.36, page: 2.2, speed: 0.75, size: 0.05, color: ACCENT },
  { type: "ico", nx: 0.06, page: 3.9, speed: 1.3, size: 0.08, color: PAPER },
  { type: "knot", nx: 0.7, page: 4.1, speed: 0.8, size: 0.06, color: ACCENT },
  { type: "octa", nx: 0.95, page: 6.4, speed: 1.35, size: 0.07, color: ACCENT },
  { type: "torus", nx: 0.05, page: 7.6, speed: 1.2, size: 0.08, color: ACCENT },
  { type: "ico", nx: 0.55, page: 8.8, speed: 0.8, size: 0.05, color: PAPER },
  { type: "knot", nx: 0.94, page: 10.6, speed: 1.3, size: 0.07, color: PAPER },
];

function Geometry({ type }) {
  switch (type) {
    case "torus":
      return <torusGeometry args={[0.7, 0.28, 10, 22]} />;
    case "octa":
      return <octahedronGeometry args={[1, 0]} />;
    case "knot":
      return <torusKnotGeometry args={[0.62, 0.2, 56, 8]} />;
    default:
      return <icosahedronGeometry args={[1, 1]} />;
  }
}

export default function Floaters() {
  const group = useRef();
  const fade = useRef(0);

  useFrame((state, dt) => {
    const { width: vw, height: vh } = state.viewport;
    const pages = stage.scroll / window.innerHeight;
    // Phones are too narrow for shapes drifting over the text.
    const on = stage.introDone && !isCompact() ? 1 : 0;
    fade.current += (on - fade.current) * (1 - Math.exp(-dt * 2));
    const t = state.clock.elapsedTime;

    group.current.children.forEach((mesh, i) => {
      const s = SHAPES[i];
      const top = s.page - pages * s.speed; // 0 = top of viewport, 1 = bottom
      const onScreen = top > -0.3 && top < 1.3;
      mesh.visible = onScreen && fade.current > 0.01;
      if (!mesh.visible) return;

      const size = s.size * vh;
      mesh.position.set(
        (s.nx - 0.5) * vw + Math.sin(t * 0.4 + i) * 0.05 * vh,
        (0.5 - top) * vh,
        -1
      );
      mesh.scale.setScalar(size);
      mesh.rotation.x = t * 0.25 + i + pages * 0.6;
      mesh.rotation.y = t * 0.18 + i * 2;
      mesh.material.opacity = 0.3 * fade.current;
    });
  });

  return (
    <group ref={group}>
      {SHAPES.map((s, i) => (
        <mesh key={i} visible={false}>
          <Geometry type={s.type} />
          <meshBasicMaterial color={s.color} wireframe transparent opacity={0} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}
