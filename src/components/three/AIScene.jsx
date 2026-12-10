import { useLayoutEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { AdaptiveDpr, AdaptiveEvents } from "@react-three/drei";
import * as THREE from "three";
import { COLORS } from "../../lib/theme";
import { canvasProps } from "./Blob";

// A 3-layer neural network: 12 / 16 / 12 nodes (40 in total, the cap), half of
// that in lowPower mode. All connections are one LineSegments geometry (a
// single draw call), and at most 3 pulses travel at a time.
const LAYERS = [12, 16, 12];
const LAYER_X = [-1.7, 0, 1.7];
const SLICE_Z = [0];
const HEIGHT = 3;
const PULSE_POOL = 3;
const PULSE_EVERY = 0.3; // seconds
const PULSE_TRAVEL = 0.9; // seconds
const ROTATION_SPEED = 0.15; // rad/s

function buildNetwork(lowPower) {
  const counts = lowPower ? LAYERS.map((n) => n / 2) : LAYERS;
  const nodes = [];
  const edges = [];

  SLICE_Z.forEach((z) => {
    const layers = counts.map((count, layer) =>
      Array.from({ length: count }, (_, i) => {
        const y = count === 1 ? 0 : (i / (count - 1) - 0.5) * HEIGHT;
        const node = new THREE.Vector3(LAYER_X[layer], y, z);
        nodes.push(node);
        return node;
      })
    );
    for (let l = 0; l < layers.length - 1; l++) {
      layers[l].forEach((a) => layers[l + 1].forEach((b) => edges.push([a, b])));
    }
  });

  const linePositions = new Float32Array(edges.length * 6);
  edges.forEach(([a, b], i) => {
    a.toArray(linePositions, i * 6);
    b.toArray(linePositions, i * 6 + 3);
  });

  return { nodes, edges, linePositions };
}

function Network({ lowPower, animate }) {
  const group = useRef(null);
  const nodeMesh = useRef(null);
  const pulseMesh = useRef(null);
  const { nodes, edges, linePositions } = useMemo(() => buildNetwork(lowPower), [lowPower]);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const pulses = useRef(Array.from({ length: PULSE_POOL }, () => ({ edge: 0, t: 1 })));
  const sinceSpawn = useRef(0);

  // Place the nodes once; hide every pulse until it is spawned.
  useLayoutEffect(() => {
    nodes.forEach((node, i) => {
      dummy.position.copy(node);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      nodeMesh.current.setMatrixAt(i, dummy.matrix);
    });
    nodeMesh.current.instanceMatrix.needsUpdate = true;

    dummy.scale.setScalar(0);
    dummy.updateMatrix();
    for (let i = 0; i < PULSE_POOL; i++) pulseMesh.current.setMatrixAt(i, dummy.matrix);
    pulseMesh.current.instanceMatrix.needsUpdate = true;
    pulses.current.forEach((p) => (p.t = 1));
  }, [nodes, dummy]);

  useFrame((_, rawDelta) => {
    if (!animate) return;
    const delta = Math.min(rawDelta, 0.05);
    group.current.rotation.y += delta * ROTATION_SPEED;

    sinceSpawn.current += delta;
    if (sinceSpawn.current >= PULSE_EVERY) {
      sinceSpawn.current = 0;
      const free = pulses.current.find((p) => p.t >= 1);
      if (free) {
        free.edge = Math.floor(Math.random() * edges.length);
        free.t = 0;
      }
    }

    pulses.current.forEach((p, i) => {
      if (p.t < 1) {
        p.t = Math.min(1, p.t + delta / PULSE_TRAVEL);
        const [a, b] = edges[p.edge];
        dummy.position.lerpVectors(a, b, p.t);
        dummy.scale.setScalar(p.t >= 1 ? 0 : 1);
      } else {
        dummy.scale.setScalar(0);
      }
      dummy.updateMatrix();
      pulseMesh.current.setMatrixAt(i, dummy.matrix);
    });
    pulseMesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group ref={group} rotation={[0.15, -0.5, 0]}>
      <instancedMesh key={`nodes-${nodes.length}`} ref={nodeMesh} args={[undefined, undefined, nodes.length]}>
        <sphereGeometry args={[0.05, 10, 10]} />
        <meshBasicMaterial color={COLORS.orange} />
      </instancedMesh>

      <lineSegments key={`lines-${edges.length}`}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={COLORS.cream} transparent opacity={0.15} />
      </lineSegments>

      <instancedMesh ref={pulseMesh} args={[undefined, undefined, PULSE_POOL]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshBasicMaterial color={COLORS.amber} />
      </instancedMesh>
    </group>
  );
}

export default function AIScene({ active = true, lowPower = false, reduced = false }) {
  return (
    <Canvas {...canvasProps({ active, lowPower, reduced })} camera={{ position: [0, 0, 6.2], fov: 40 }}>
      <AdaptiveDpr pixelated />
      <AdaptiveEvents />
      <Network lowPower={lowPower} animate={!reduced} />
    </Canvas>
  );
}
