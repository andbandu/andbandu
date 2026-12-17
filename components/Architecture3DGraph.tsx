"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { ArchitectureNode } from "@/data/projects";

function getNodePositions(count: number): THREE.Vector3[] {
  const span = count <= 3 ? 3.8 : 4.8;
  return Array.from({ length: count }, (_, idx) => {
    const t = count <= 1 ? 0.5 : idx / (count - 1);
    const x = (t - 0.5) * span;
    const y = Math.sin(t * Math.PI) * 0.28 - 0.08;
    const z = Math.cos(t * Math.PI * 1.5) * 0.28;
    return new THREE.Vector3(x, y, z);
  });
}

function StageNodeMesh({
  position,
  isActive,
  isHovered,
  reducedMotion,
  index,
  onSelect,
  onHover,
}: {
  position: THREE.Vector3;
  isActive: boolean;
  isHovered: boolean;
  reducedMotion: boolean;
  index: number;
  onSelect: () => void;
  onHover: (hovering: boolean) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      const targetScale = isActive ? 1.24 : isHovered ? 1.14 : 1;
      const s = THREE.MathUtils.lerp(
        groupRef.current.scale.x,
        targetScale,
        1 - Math.exp(-9 * dt)
      );
      groupRef.current.scale.setScalar(s);

      if (!reducedMotion) {
        groupRef.current.position.y =
          position.y + Math.sin(t * 1.6 + index * 1.1) * 0.045;
      }
    }

    if (coreRef.current && !reducedMotion) {
      coreRef.current.rotation.y += dt * (isActive ? 1.15 : 0.45);
      coreRef.current.rotation.x += dt * 0.3;
    }

    if (ringRef.current && !reducedMotion) {
      ringRef.current.rotation.z -= dt * (isActive ? 1.3 : 0.5);
      ringRef.current.rotation.x = 0.75 + Math.sin(t * 0.9 + index) * 0.2;
    }
  });

  const color = isActive ? "#F04E4E" : "#22D3EE";

  return (
    <group
      ref={groupRef}
      position={[position.x, position.y, position.z]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = "pointer";
        onHover(true);
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
        onHover(false);
      }}
    >
      {/* Invisible hit target for easy pointer clicking */}
      <mesh visible={false}>
        <sphereGeometry args={[0.42, 12, 12]} />
        <meshBasicMaterial />
      </mesh>

      <mesh ref={coreRef}>
        <octahedronGeometry args={[0.19, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isActive ? 0.85 : 0.35}
          metalness={0.35}
          roughness={0.25}
        />
      </mesh>

      <mesh ref={ringRef}>
        <torusGeometry args={[0.31, 0.015, 12, 48]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={isActive ? 0.9 : 0.38}
        />
      </mesh>
    </group>
  );
}

function PipelineScene({
  nodes,
  activeIndex,
  onSelectStage,
  reducedMotion,
}: {
  nodes: ArchitectureNode[];
  activeIndex: number;
  onSelectStage: (idx: number) => void;
  reducedMotion: boolean;
}) {
  const pipelineGroupRef = useRef<THREE.Group>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const packetARef = useRef<THREE.Mesh>(null);
  const packetBRef = useRef<THREE.Mesh>(null);

  const positions = useMemo(
    () => getNodePositions(nodes.length),
    [nodes.length]
  );

  const curve = useMemo(
    () => new THREE.CatmullRomCurve3(positions),
    [positions]
  );

  const tubeGeometry = useMemo(
    () => new THREE.TubeGeometry(curve, 56, 0.018, 8, false),
    [curve]
  );

  useEffect(() => {
    return () => {
      tubeGeometry.dispose();
      document.body.style.cursor = "auto";
    };
  }, [tubeGeometry]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const focusPos = positions[activeIndex] ?? positions[0];

    if (focusPos && pipelineGroupRef.current) {
      pipelineGroupRef.current.position.x = THREE.MathUtils.lerp(
        pipelineGroupRef.current.position.x,
        -focusPos.x * 0.14,
        1 - Math.exp(-4.5 * dt)
      );
      pipelineGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        pipelineGroupRef.current.rotation.y,
        -focusPos.x * 0.04,
        1 - Math.exp(-4.5 * dt)
      );
    }

    if (!reducedMotion) {
      if (packetARef.current) {
        const uA = (t * 0.28) % 1;
        packetARef.current.position.copy(curve.getPointAt(uA));
      }
      if (packetBRef.current) {
        const uB = (t * 0.28 + 0.5) % 1;
        packetBRef.current.position.copy(curve.getPointAt(uB));
      }
    }
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[2, 3, 4]} intensity={2.2} color="#ffffff" />
      <pointLight position={[-3, -2, 3]} intensity={1.1} color="#22D3EE" />

      <group ref={pipelineGroupRef}>
        <mesh geometry={tubeGeometry}>
          <meshBasicMaterial color="#22D3EE" transparent opacity={0.28} />
        </mesh>

        {!reducedMotion && (
          <>
            <mesh ref={packetARef}>
              <sphereGeometry args={[0.048, 14, 14]} />
              <meshBasicMaterial color="#22D3EE" />
            </mesh>
            <mesh ref={packetBRef}>
              <sphereGeometry args={[0.048, 14, 14]} />
              <meshBasicMaterial color="#F04E4E" />
            </mesh>
          </>
        )}

        {nodes.map((node, idx) => (
          <StageNodeMesh
            key={node.stage}
            position={positions[idx]}
            index={idx}
            isActive={idx === activeIndex}
            isHovered={idx === hoveredIdx}
            reducedMotion={reducedMotion}
            onSelect={() => onSelectStage(idx)}
            onHover={(hovering) => setHoveredIdx(hovering ? idx : null)}
          />
        ))}
      </group>
    </>
  );
}

export function Architecture3DGraph({
  nodes,
  activeIndex,
  onSelectStage,
  reducedMotion,
}: {
  nodes: ArchitectureNode[];
  activeIndex: number;
  onSelectStage: (idx: number) => void;
  reducedMotion: boolean;
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={reducedMotion ? "demand" : "always"}
      camera={{ position: [0, 0.15, 3.6], fov: 40, near: 0.1, far: 20 }}
      gl={{ alpha: true, antialias: true }}
      fallback={null}
      style={{ width: "100%", height: "100%" }}
    >
      <PipelineScene
        nodes={nodes}
        activeIndex={activeIndex}
        onSelectStage={onSelectStage}
        reducedMotion={reducedMotion}
      />
    </Canvas>
  );
}
