"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";

function SpatialSculpture({
  reducedMotionRef,
}: {
  reducedMotionRef: React.RefObject<boolean>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const targetRx = -state.pointer.y * 0.28;
    const targetRy = state.pointer.x * 0.36;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRx,
      0.05
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRy,
      0.05
    );

    if (!reducedMotionRef.current) {
      const dt = Math.min(delta, 0.05);
      if (outerRef.current) {
        outerRef.current.rotation.z += dt * 0.14;
        outerRef.current.rotation.x += dt * 0.09;
      }
      if (innerRef.current) {
        innerRef.current.rotation.y -= dt * 0.22;
      }
    }
  });

  return (
    <group ref={groupRef} scale={1.15}>
      {/* Architectural Outer Geodesic Wireframe */}
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[2.15, 1]} />
        <meshBasicMaterial color="#111110" wireframe transparent opacity={0.14} />
      </mesh>

      {/* Inner Sculpted Torus Knot */}
      <mesh ref={innerRef}>
        <torusKnotGeometry args={[1.05, 0.26, 128, 24, 2, 3]} />
        <meshStandardMaterial
          color="#efece3"
          roughness={0.35}
          metalness={0.15}
          wireframe
          transparent
          opacity={0.45}
        />
      </mesh>
    </group>
  );
}

export default function Scene() {
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-0 w-full h-full pointer-events-none opacity-85"
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6.2], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={1.1} />
        <directionalLight position={[4, 5, 4]} intensity={1.2} color="#f4eb82" />
        <directionalLight position={[-4, -3, 2]} intensity={0.7} color="#d94b2b" />
        <SpatialSculpture reducedMotionRef={reducedMotionRef} />
      </Canvas>
    </div>
  );
}
