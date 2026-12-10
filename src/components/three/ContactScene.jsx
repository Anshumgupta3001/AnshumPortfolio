import { Canvas } from "@react-three/fiber";
import { AdaptiveDpr, AdaptiveEvents, Sparkles } from "@react-three/drei";
import { COLORS } from "../../lib/theme";
import Blob, { SceneLights, canvasProps } from "./Blob";

export default function ContactScene({ active = true, lowPower = false, reduced = false }) {
  const animate = !reduced;

  return (
    <Canvas {...canvasProps({ active, lowPower, reduced })} camera={{ position: [0, 0, 7], fov: 45 }}>
      <AdaptiveDpr pixelated />
      <AdaptiveEvents />
      <SceneLights />
      <Blob radius={2.2} animate={animate} spin={0.12} />
      <Sparkles count={40} scale={12} size={3} speed={animate ? 0.4 : 0} color={COLORS.amber} />
    </Canvas>
  );
}
