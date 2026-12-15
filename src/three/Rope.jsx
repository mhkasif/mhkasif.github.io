import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { stage } from "../lib/stage";

/**
 * The rope between the edge of the hero panel (a DOM element) and the
 * character's hand. Both ends are derived from the shared stage values.
 */
export default function Rope() {
  const rope = useRef();
  const knot = useRef();

  useFrame((state) => {
    const visible = stage.rope > 0.01 && !stage.introDone;
    rope.current.visible = knot.current.visible = visible;
    if (!visible) return;

    const { width: vw, height: vh } = state.viewport;
    const camZ = state.camera.position.z;
    const H = stage.h * vh;
    const z = H * 0.16;
    // Compensate for perspective so the rope end sits exactly on the DOM edge.
    const k = (camZ - z) / camZ;

    const floor = (stage.ny - 0.5) * vh;
    const ax = ((stage.edge - 0.5) * vw - vw * 0.004) * k;
    const ay = (floor + H * 0.5) * k;
    const bx = ((stage.nx - 0.5) * vw - H * 0.1) * k;
    const by = (floor + stage.lift * vh + H * 0.5) * k;

    const dx = bx - ax;
    const dy = by - ay;
    const len = Math.hypot(dx, dy);
    const r = Math.max(vh * 0.0035, 0.012);

    rope.current.position.set((ax + bx) / 2, (ay + by) / 2, z);
    rope.current.rotation.z = Math.atan2(dy, dx) - Math.PI / 2;
    rope.current.scale.set(r, len, r);
    rope.current.material.opacity = stage.rope;

    knot.current.position.set(bx, by, z);
    knot.current.scale.setScalar(r * 2.6);
    knot.current.material.opacity = stage.rope;
  });

  return (
    <>
      <mesh ref={rope}>
        <cylinderGeometry args={[1, 1, 1, 10, 1]} />
        <meshBasicMaterial color="#0c0c0d" transparent />
      </mesh>
      <mesh ref={knot}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshBasicMaterial color="#0c0c0d" transparent />
      </mesh>
    </>
  );
}
