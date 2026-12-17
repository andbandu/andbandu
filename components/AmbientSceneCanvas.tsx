"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { getSectionIndex } from "@/lib/layout";
import { SCENE_SIGNAL } from "@/lib/sceneSignal";

const PARTICLE_COUNT = 72;

function createParticlePositions(): Float32Array {
  const positions = new Float32Array(PARTICLE_COUNT * 3);
  for (let i = 0; i < PARTICLE_COUNT; i += 1) {
    // Deterministic quasi-random distribution so render stays 100% pure
    const rx = Math.sin(i * 12.9898 + 1.23) * 43758.5453;
    const ry = Math.sin(i * 78.233 + 4.56) * 43758.5453;
    const rz = Math.sin(i * 39.425 + 7.89) * 43758.5453;
    const nx = rx - Math.floor(rx);
    const ny = ry - Math.floor(ry);
    const nz = rz - Math.floor(rz);

    positions[i * 3] = (nx - 0.5) * 12.5;
    positions[i * 3 + 1] = (ny - 0.5) * 7.8;
    positions[i * 3 + 2] = -0.6 - nz * 4.4;
  }
  return positions;
}

const PARTICLE_POSITIONS = createParticlePositions();

const CHIAROSCURO_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const CHIAROSCURO_FRAGMENT = /* glsl */ `
  precision highp float;

  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uPointer;
  uniform vec2 uFocus;
  uniform float uScrollEnergy;
  uniform vec2 uResolution;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 uv = vUv;
    vec2 scaledUv = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

    vec2 coralCenter = vec2((uFocus.x - 0.5) * aspect, uFocus.y - 0.5)
      + vec2(uPointer.x * 0.12, uPointer.y * 0.08);
    vec2 cyanCenter = vec2((1.0 - uFocus.x * 0.35 - 0.5) * aspect, 0.7 - 0.5)
      + vec2(-uPointer.x * 0.09, -uPointer.y * 0.06);

    float breathe = 0.5 + 0.5 * sin(uTime * 0.55);
    float dCoral = length(scaledUv - coralCenter);
    float dCyan = length(scaledUv - cyanCenter);

    float coralField = exp(-dCoral * dCoral * (2.3 - uScrollEnergy * 0.55));
    float cyanField = exp(-dCyan * dCyan * (2.8 - uScrollEnergy * 0.45));

    vec3 coralCol = vec3(0.941, 0.306, 0.306); // #F04E4E
    vec3 cyanCol = vec3(0.133, 0.827, 0.933);  // #22D3EE

    vec3 color = vec3(0.0);
    color += coralCol * coralField * (0.078 + 0.024 * breathe + 0.032 * uScrollEnergy);
    color += cyanCol * cyanField * (0.056 + 0.018 * (1.0 - breathe) + 0.024 * uScrollEnergy);

    // Subtle dithering grain to prevent gradient banding on dark displays
    float grain = (hash(uv * uResolution + fract(uTime) * 17.0) - 0.5) * 0.008;
    color = max(color + grain, 0.0);

    gl_FragColor = vec4(color, 1.0);
  }
`;

function ChiaroscuroField({
  sectionIndex,
  reducedMotion,
}: {
  sectionIndex: number;
  reducedMotion: boolean;
}) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uFocus: { value: new THREE.Vector2(0.5, 0.52) },
      uScrollEnergy: { value: 0 },
      uResolution: { value: new THREE.Vector2(1440, 900) },
    }),
    []
  );

  useFrame((state, delta) => {
    const mat = materialRef.current;
    if (!mat) return;

    const dt = Math.min(delta, 0.05);
    if (!reducedMotion) {
      mat.uniforms.uTime.value = state.clock.elapsedTime;
    }

    mat.uniforms.uResolution.value.set(state.size.width, state.size.height);

    // Route-aware chiaroscuro focal point: hero center on Home, subtle upper-right offset on subpages
    const targetX = sectionIndex <= 0 ? 0.49 : 0.72 - sectionIndex * 0.05;
    const targetY = sectionIndex <= 0 ? 0.54 : 0.62;
    mat.uniforms.uFocus.value.x = THREE.MathUtils.lerp(
      mat.uniforms.uFocus.value.x,
      targetX,
      1 - Math.exp(-3.2 * dt)
    );
    mat.uniforms.uFocus.value.y = THREE.MathUtils.lerp(
      mat.uniforms.uFocus.value.y,
      targetY,
      1 - Math.exp(-3.2 * dt)
    );

    mat.uniforms.uPointer.value.x = THREE.MathUtils.lerp(
      mat.uniforms.uPointer.value.x,
      SCENE_SIGNAL.pointerX,
      1 - Math.exp(-4.5 * dt)
    );
    mat.uniforms.uPointer.value.y = THREE.MathUtils.lerp(
      mat.uniforms.uPointer.value.y,
      SCENE_SIGNAL.pointerY,
      1 - Math.exp(-4.5 * dt)
    );

    const energy = Math.min(
      1,
      Math.abs(SCENE_SIGNAL.scrollProgress) * 0.7 +
        Math.abs(SCENE_SIGNAL.scrollImpulse) * 0.9
    );
    mat.uniforms.uScrollEnergy.value = THREE.MathUtils.lerp(
      mat.uniforms.uScrollEnergy.value,
      energy,
      1 - Math.exp(-6 * dt)
    );
  });

  return (
    <mesh frustumCulled={false} renderOrder={-10}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={CHIAROSCURO_VERTEX}
        fragmentShader={CHIAROSCURO_FRAGMENT}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}

function SpatialArchitectureLayer({
  sectionIndex,
  reducedMotion,
}: {
  sectionIndex: number;
  reducedMotion: boolean;
}) {
  const worldGroupRef = useRef<THREE.Group>(null);
  const orbitGroupRef = useRef<THREE.Group>(null);
  const leftArcRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const dotRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);

  const particleGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(PARTICLE_POSITIONS.slice(), 3)
    );
    return geometry;
  }, []);

  useEffect(() => {
    return () => {
      particleGeometry.dispose();
    };
  }, [particleGeometry]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    // Decay transient impulse cleanly inside the single animation loop
    SCENE_SIGNAL.scrollImpulse *= Math.exp(-3.4 * dt);
    if (Math.abs(SCENE_SIGNAL.scrollImpulse) < 0.002) {
      SCENE_SIGNAL.scrollImpulse = 0;
    }

    const scrollShift =
      SCENE_SIGNAL.scrollProgress * 0.25 + SCENE_SIGNAL.scrollImpulse * 0.45;

    // Route-aware subtle depth and parallax framing on group ref
    const idx = Math.max(0, sectionIndex);
    const targetWorldX = -SCENE_SIGNAL.pointerX * 0.14;
    const targetWorldY = -SCENE_SIGNAL.pointerY * 0.1 + scrollShift * 0.35;
    const targetWorldZ = idx * 0.12 + Math.abs(scrollShift) * 0.25;

    if (!reducedMotion && worldGroupRef.current) {
      worldGroupRef.current.position.x = THREE.MathUtils.lerp(
        worldGroupRef.current.position.x,
        targetWorldX,
        1 - Math.exp(-4 * dt)
      );
      worldGroupRef.current.position.y = THREE.MathUtils.lerp(
        worldGroupRef.current.position.y,
        targetWorldY,
        1 - Math.exp(-4 * dt)
      );
      worldGroupRef.current.position.z = THREE.MathUtils.lerp(
        worldGroupRef.current.position.z,
        targetWorldZ,
        1 - Math.exp(-4 * dt)
      );
    }

    if (orbitGroupRef.current) {
      // Positioned in deep right backdrop field, cleanly separated from foreground text
      const targetPosX = idx === 0 ? 2.65 : 2.35;
      const targetPosY = idx === 0 ? 0.85 : 0.45;
      orbitGroupRef.current.position.x = THREE.MathUtils.lerp(
        orbitGroupRef.current.position.x,
        targetPosX + SCENE_SIGNAL.pointerX * 0.18,
        1 - Math.exp(-3 * dt)
      );
      orbitGroupRef.current.position.y = THREE.MathUtils.lerp(
        orbitGroupRef.current.position.y,
        targetPosY +
          SCENE_SIGNAL.pointerY * 0.12 +
          (reducedMotion ? 0 : Math.sin(t * 0.55) * 0.08) +
          scrollShift * 0.4,
        1 - Math.exp(-3 * dt)
      );

      if (!reducedMotion) {
        orbitGroupRef.current.rotation.x = THREE.MathUtils.lerp(
          orbitGroupRef.current.rotation.x,
          0.35 + idx * 0.18 + SCENE_SIGNAL.pointerY * 0.2,
          1 - Math.exp(-3 * dt)
        );
        orbitGroupRef.current.rotation.y = THREE.MathUtils.lerp(
          orbitGroupRef.current.rotation.y,
          -0.45 + idx * 0.25 + SCENE_SIGNAL.pointerX * 0.25 + t * 0.06,
          1 - Math.exp(-3 * dt)
        );
      }
    }

    if (innerRingRef.current && !reducedMotion) {
      innerRingRef.current.rotation.z = -t * 0.22 - idx * 0.4;
      innerRingRef.current.rotation.x = 0.65 + Math.cos(t * 0.4) * 0.12;
    }

    if (dotRef.current && !reducedMotion) {
      dotRef.current.position.x = Math.cos(t * 0.6 + idx) * 1.15;
      dotRef.current.position.y = Math.sin(t * 0.6 + idx) * 0.72 - 0.5;
    }

    if (pointsRef.current && !reducedMotion) {
      pointsRef.current.rotation.y =
        t * 0.015 + SCENE_SIGNAL.pointerX * 0.05 + idx * 0.15;
      pointsRef.current.position.y =
        Math.sin(t * 0.2) * 0.08 + scrollShift * 0.6;
    }

    if (leftArcRef.current) {
      const showScale = idx === 0 ? 1 : 0.45;
      const s = THREE.MathUtils.lerp(
        leftArcRef.current.scale.x,
        showScale,
        1 - Math.exp(-3 * dt)
      );
      leftArcRef.current.scale.setScalar(s);
      if (!reducedMotion) {
        leftArcRef.current.rotation.z = t * 0.08;
        leftArcRef.current.rotation.y =
          0.45 + SCENE_SIGNAL.pointerX * 0.18 + Math.sin(t * 0.35) * 0.12;
      }
    }
  });

  return (
    <>
      <ChiaroscuroField
        sectionIndex={sectionIndex}
        reducedMotion={reducedMotion}
      />

      <group ref={worldGroupRef}>
        {/* Deep subtle left wing counter-balance ring for Home chiaroscuro depth */}
        <mesh ref={leftArcRef} position={[-2.95, -0.35, -2.2]}>
          <torusGeometry args={[1.55, 0.007, 14, 110]} />
          <meshBasicMaterial color="#22D3EE" transparent opacity={0.11} />
        </mesh>

        {/* Deep ambient geometric orbital wireframe matching Cyan/Coral signature */}
        <group ref={orbitGroupRef} position={[2.65, 0.85, -1.8]}>
          <mesh>
            <torusGeometry args={[1.38, 0.007, 16, 120]} />
            <meshBasicMaterial color="#22D3EE" transparent opacity={0.2} />
          </mesh>

          <mesh ref={innerRingRef} position={[0.42, 0.34, 0.25]}>
            <torusGeometry args={[0.48, 0.007, 16, 84]} />
            <meshBasicMaterial color="#F04E4E" transparent opacity={0.28} />
          </mesh>

          <mesh ref={dotRef} position={[0.9, -0.6, 0.3]}>
            <sphereGeometry args={[0.055, 20, 20]} />
            <meshBasicMaterial color="#22D3EE" transparent opacity={0.34} />
          </mesh>
        </group>

        {/* Subtle telemetry particle depth field */}
        <points ref={pointsRef} geometry={particleGeometry}>
          <pointsMaterial
            color="#D4D4D4"
            size={0.032}
            sizeAttenuation
            transparent
            opacity={0.38}
            depthWrite={false}
          />
        </points>
      </group>
    </>
  );
}

export function AmbientSceneCanvas({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const pathname = usePathname();
  const sectionIndex = getSectionIndex(pathname);

  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={reducedMotion ? "demand" : "always"}
      camera={{ position: [0, 0, 5.4], fov: 45, near: 0.1, far: 30 }}
      gl={{ alpha: false, antialias: true, powerPreference: "default" }}
      fallback={null}
      style={{ width: "100%", height: "100%" }}
    >
      <color attach="background" args={["#000000"]} />
      <SpatialArchitectureLayer
        sectionIndex={sectionIndex}
        reducedMotion={reducedMotion}
      />
    </Canvas>
  );
}
