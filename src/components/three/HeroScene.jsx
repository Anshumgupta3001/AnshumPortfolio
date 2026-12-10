import { useEffect, useLayoutEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { AdaptiveDpr, AdaptiveEvents, ContactShadows, Float } from "@react-three/drei";
import { gsap } from "../../lib/gsap";
import { rafThrottle } from "../../lib/raf";
import { COLORS, EASE_SCRUB } from "../../lib/theme";
import Blob, { SceneLights, canvasProps } from "./Blob";

const ORBITS = [
  { radius: 2.6, speed: 0.4, size: 0.18, color: COLORS.ink, tilt: 0.35, phase: 0 },
  { radius: 3.1, speed: -0.3, size: 0.12, color: COLORS.amber, tilt: -0.5, phase: 2.1 },
  { radius: 2.2, speed: 0.55, size: 0.22, color: COLORS.white, tilt: 0.9, phase: 4.2 },
];
const TORUS_TILT = (70 * Math.PI) / 180;

function Orbiter({ radius, speed, size, color, tilt, phase, animate }) {
  const mesh = useRef(null);
  const place = (time) => {
    const a = phase + time * speed;
    mesh.current.position.set(
      Math.cos(a) * radius,
      Math.sin(a) * radius * Math.sin(tilt),
      Math.sin(a) * radius * Math.cos(tilt)
    );
  };

  useLayoutEffect(() => place(0), []);
  useFrame(({ clock }) => {
    if (animate) place(clock.elapsedTime);
  });

  return (
    <mesh ref={mesh}>
      <sphereGeometry args={[size, 24, 24]} />
      <meshStandardMaterial color={color} roughness={0.3} metalness={0.1} />
    </mesh>
  );
}

// Rotates its children toward the mouse. The listener sits on the hero
// section (`target`), not on window, and is throttled to one read per frame.
function MouseRig({ enabled, target, children }) {
  const group = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const el = enabled ? document.querySelector(target) : null;
    if (!el) return;
    const onMove = rafThrottle((e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    });
    el.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      onMove.cancel();
      el.removeEventListener("mousemove", onMove);
    };
  }, [enabled, target]);

  useFrame(() => {
    if (!enabled) return;
    const g = group.current;
    g.rotation.x += (mouse.current.y * 0.3 - g.rotation.x) * 0.06;
    g.rotation.y += (mouse.current.x * 0.5 - g.rotation.y) * 0.06;
  });

  return <group ref={group}>{children}</group>;
}

// Moves the object down and shrinks it as the hero scrolls out.
function ScrollRig({ enabled, trigger, children }) {
  const group = useRef(null);

  useEffect(() => {
    if (!enabled) return;
    const g = group.current;
    const scrollTrigger = { trigger, start: "top top", end: "bottom top", scrub: 0.5 };
    const ctx = gsap.context(() => {
      gsap.to(g.position, { y: -1.5, ease: EASE_SCRUB, scrollTrigger });
      gsap.to(g.scale, { x: 0.6, y: 0.6, z: 0.6, ease: EASE_SCRUB, scrollTrigger: { ...scrollTrigger } });
    });
    return () => ctx.revert();
  }, [enabled, trigger]);

  return <group ref={group}>{children}</group>;
}

export default function HeroScene({ active = true, lowPower = false, reduced = false, trigger = "#top" }) {
  const animate = !reduced;

  return (
    <Canvas {...canvasProps({ active, lowPower, reduced })} camera={{ position: [0, 0, 6], fov: 40 }}>
      <AdaptiveDpr pixelated />
      <AdaptiveEvents />
      <SceneLights />

      <ScrollRig enabled={animate} trigger={trigger}>
        <MouseRig enabled={animate} target={trigger}>
          <Float enabled={animate} speed={1.5} rotationIntensity={0.8} floatIntensity={1.2}>
            <Blob radius={1.7} animate={animate} />
            {ORBITS.map((orbit) => (
              <Orbiter key={orbit.radius} {...orbit} animate={animate} />
            ))}
            <mesh rotation={[TORUS_TILT, 0, 0]}>
              <torusGeometry args={[2.7, 0.008, 8, 120]} />
              <meshBasicMaterial color={COLORS.ink} transparent opacity={0.3} />
            </mesh>
          </Float>
        </MouseRig>
      </ScrollRig>

      {/* Baked once (frames={1}) at low resolution */}
      <ContactShadows position={[0, -2.2, 0]} opacity={0.35} blur={2.8} scale={10} color={COLORS.ink} frames={1} resolution={256} />
    </Canvas>
  );
}
