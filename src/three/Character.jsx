import { useCallback, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useAnimations, useGLTF } from "@react-three/drei";
import { CHARACTER } from "./characterConfig";
import { stage } from "../lib/stage";

const FADE = 0.25;

function makeShadowTexture() {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(0,0,0,0.55)");
  g.addColorStop(0.6, "rgba(0,0,0,0.18)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

export default function Character() {
  const root = useRef();
  const shadow = useRef();
  const { scene, animations } = useGLTF(CHARACTER.url);
  const { actions, mixer } = useAnimations(animations, root);

  const current = useRef(null);
  const lastNonce = useRef(-1);
  const look = useRef({ x: 0, y: 0 });

  // Normalise the model: feet on y = 0, total height = 1 unit, centred on x/z.
  const fit = useMemo(() => {
    scene.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(scene);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const s = 1 / (size.y || 1);
    scene.traverse((o) => {
      if (o.isMesh) o.frustumCulled = false;
    });
    return { scale: s, position: [-center.x * s, -box.min.y * s, -center.z * s] };
  }, [scene]);

  const shadowTexture = useMemo(makeShadowTexture, []);

  const start = useCallback(
    (key) => {
      const next = actions[CHARACTER.clips[key]];
      if (!next) return;
      const loops = CHARACTER.loops.includes(key);
      const prev = current.current;

      next.reset();
      next.setLoop(loops ? THREE.LoopRepeat : THREE.LoopOnce, loops ? Infinity : 1);
      next.clampWhenFinished = true;
      next.setEffectiveTimeScale(1).setEffectiveWeight(1);

      if (prev && prev !== next) {
        prev.fadeOut(FADE);
        next.fadeIn(FADE);
      }
      next.play();
      current.current = next;
    },
    [actions]
  );

  // One-shot clips fall back to whatever the current loop is.
  useEffect(() => {
    const onFinished = (e) => {
      if (e.action === current.current) start(stage.loop);
    };
    mixer.addEventListener("finished", onFinished);
    return () => mixer.removeEventListener("finished", onFinished);
  }, [mixer, start]);

  useEffect(() => {
    stage.ready = true;
  }, []);

  useFrame((state, dt) => {
    if (lastNonce.current !== stage.nonce) {
      lastNonce.current = stage.nonce;
      start(stage.clip);
    }

    const { width: vw, height: vh } = state.viewport;
    const g = root.current;
    const H = stage.h * vh;
    const x = (stage.nx - 0.5) * vw;
    const floor = (stage.ny - 0.5) * vh;

    g.position.set(x, floor + stage.lift * vh, 0);
    const inv = 1 / Math.sqrt(stage.squash);
    g.scale.set(H * inv, H * stage.squash, H * inv);

    // Follow the pointer a little once the character is standing still.
    const p = stage.pointer;
    const targetY = THREE.MathUtils.clamp((p.x - stage.nx) * 1.1, -0.55, 0.55) * stage.look;
    const targetX =
      THREE.MathUtils.clamp((p.y - (1 - stage.ny - stage.h * 0.8)) * 0.3, -0.14, 0.14) * stage.look;
    const k = 1 - Math.exp(-dt * 6);
    look.current.y += (targetY - look.current.y) * k;
    look.current.x += (targetX - look.current.x) * k;
    g.rotation.set(look.current.x, stage.rotY + CHARACTER.facing + look.current.y, 0);

    // Blob shadow stays on the floor and shrinks while airborne.
    const air = Math.min(1, stage.lift * 4);
    const s = shadow.current;
    s.position.set(x, floor, -0.2);
    s.scale.set(H * 0.85 * (1 - air * 0.45), H * 0.13 * (1 - air * 0.45), 1);
    s.material.opacity = 0.9 * (1 - air * 0.6);
  });

  return (
    <>
      <group ref={root}>
        <group scale={fit.scale} position={fit.position}>
          <primitive object={scene} />
        </group>
      </group>
      <mesh ref={shadow} renderOrder={-1}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={shadowTexture} transparent depthWrite={false} />
      </mesh>
    </>
  );
}

useGLTF.preload(CHARACTER.url);
