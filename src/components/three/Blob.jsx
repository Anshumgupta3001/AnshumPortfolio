import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshDistortMaterial } from "@react-three/drei";
import { COLORS } from "../../lib/theme";

const SEGMENTS = 64;

// The orange distorted sphere shared by the hero and contact scenes.
export default function Blob({ radius = 1.7, animate = true, spin = 0 }) {
  const mesh = useRef(null);

  useFrame((_, delta) => {
    if (animate && spin) mesh.current.rotation.y += Math.min(delta, 0.05) * spin;
  });

  return (
    <mesh ref={mesh}>
      <sphereGeometry args={[radius, SEGMENTS, SEGMENTS]} />
      <MeshDistortMaterial
        color={COLORS.orange}
        distort={0.38}
        speed={animate ? 1.6 : 0}
        roughness={0.18}
        metalness={0.15}
        clearcoat={1}
      />
    </mesh>
  );
}

// Shared lighting (replaces the HDRI environment map).
export function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[5, 5, 5]} intensity={1.6} />
      <pointLight color={COLORS.amber} position={[-4, -2, 3]} intensity={20} />
    </>
  );
}

// Canvas props shared by every scene. `active` is false while another canvas
// is rendering or this one is off screen.
export function canvasProps({ active, lowPower, reduced }) {
  return {
    dpr: lowPower ? 1 : [1, 1.5],
    gl: { antialias: false, powerPreference: "high-performance", alpha: true },
    performance: { min: 0.5 },
    frameloop: reduced ? "demand" : active ? "always" : "never",
  };
}
