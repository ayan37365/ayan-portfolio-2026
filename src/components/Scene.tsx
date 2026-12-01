"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const silkVertexShader = `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uScroll;
  varying vec2 vUv;
  varying float vElevation;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float distToMouse = distance(uv, uMouse * 0.5 + 0.5);
    float mouseRipple = exp(-distToMouse * 4.2) * sin(distToMouse * 17.0 - uTime * 3.0) * 0.65;

    float wave1 = sin(pos.x * 0.42 + uTime * 0.6) * cos(pos.y * 0.52 + uTime * 0.42) * 0.95;
    float wave2 = sin((pos.x + pos.y) * 0.34 - uTime * 0.48 + uScroll * 3.2) * 0.6;
    float wave3 = cos(pos.x * 0.85 - pos.y * 0.68 + uTime * 0.75) * 0.25;

    float elevation = wave1 + wave2 + wave3 + mouseRipple;
    pos.z += elevation;

    vElevation = elevation;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const silkFragmentShader = `
  uniform float uTime;
  uniform vec2 uMouse;
  varying vec2 vUv;
  varying float vElevation;

  void main() {
    vec3 deepVelvet = vec3(0.075, 0.024, 0.149);
    vec3 royalPlum = vec3(0.18, 0.06, 0.36);
    vec3 electricOrchid = vec3(0.49, 0.23, 0.93);
    vec3 softLilac = vec3(0.77, 0.68, 0.99);
    vec3 pearlWhite = vec3(0.98, 0.96, 1.0);

    float fold = clamp((vElevation + 1.45) * 0.35, 0.0, 1.0);
    float crest = smoothstep(0.68, 0.98, fold);

    vec3 baseColor = mix(deepVelvet, royalPlum, smoothstep(0.05, 0.45, fold));
    baseColor = mix(baseColor, electricOrchid, smoothstep(0.38, 0.78, fold) * 0.78);
    baseColor = mix(baseColor, softLilac, crest * 0.55);
    baseColor = mix(baseColor, pearlWhite, smoothstep(0.86, 1.0, fold) * 0.42);

    float cursorDist = distance(vUv, uMouse * 0.5 + 0.5);
    float cursorGlow = exp(-cursorDist * 3.8) * 0.36;
    baseColor = mix(baseColor, softLilac, cursorGlow);

    float edgeDist = distance(vUv, vec2(0.5));
    float edgeFade = smoothstep(0.82, 0.18, edgeDist);
    vec3 finalColor = mix(deepVelvet, baseColor, edgeFade);

    gl_FragColor = vec4(finalColor, 0.92);
  }
`;

function LiquidSilkRibbon({
  scrollProgressRef,
  reducedMotionRef,
}: {
  scrollProgressRef: React.RefObject<number>;
  reducedMotionRef: React.RefObject<boolean>;
}) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const smoothMouse = useRef(new THREE.Vector2(0, 0));

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
    }),
    []
  );

  useFrame((state, delta) => {
    const scrollProgress = scrollProgressRef.current;
    smoothMouse.current.lerp(state.pointer, 0.06);

    if (materialRef.current) {
      if (!reducedMotionRef.current) {
        materialRef.current.uniforms.uTime.value += Math.min(delta, 0.05);
      }
      materialRef.current.uniforms.uMouse.value.copy(smoothMouse.current);
      materialRef.current.uniforms.uScroll.value = scrollProgress;
    }

    if (meshRef.current) {
      meshRef.current.rotation.z = THREE.MathUtils.lerp(
        meshRef.current.rotation.z,
        -0.16 + smoothMouse.current.x * 0.07 + scrollProgress * 0.28,
        0.04
      );
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        -0.42 + smoothMouse.current.y * 0.07,
        0.04
      );
    }
  });

  return (
    <mesh ref={meshRef} position={[0, -0.35, -2.5]} rotation={[-0.42, 0, -0.16]}>
      <planeGeometry args={[28, 18, 120, 120]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={silkVertexShader}
        fragmentShader={silkFragmentShader}
        uniforms={uniforms}
        transparent
      />
    </mesh>
  );
}

function AtmosphericMotes({
  count,
  color,
  size,
  speed,
  radiusRange,
  opacity,
  reducedMotionRef,
}: {
  count: number;
  color: string;
  size: number;
  speed: number;
  radiusRange: [number, number];
  opacity: number;
  reducedMotionRef: React.RefObject<boolean>;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const seededUnit = (seed: number) => {
      const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
      return x - Math.floor(x);
    };

    const arr = new Float32Array(count * 3);
    const [minR, maxR] = radiusRange;
    const baseSeed = count * 17 + Math.round(minR * 100);

    for (let i = 0; i < count; i++) {
      const theta = seededUnit(baseSeed + i * 3 + 1) * Math.PI * 2;
      const phi = Math.acos(seededUnit(baseSeed + i * 3 + 2) * 2 - 1);
      const r = minR + seededUnit(baseSeed + i * 3 + 3) * (maxR - minR);

      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta) * 1.45;
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi) - 1.5;
    }
    return arr;
  }, [count, radiusRange]);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      if (!reducedMotionRef.current) {
        const clampedDelta = Math.min(delta, 0.05);
        pointsRef.current.rotation.y += clampedDelta * speed;
        pointsRef.current.rotation.x += clampedDelta * (speed * 0.45);
      }
      pointsRef.current.position.x = THREE.MathUtils.lerp(
        pointsRef.current.position.x,
        state.pointer.x * 0.45,
        0.03
      );
      pointsRef.current.position.y = THREE.MathUtils.lerp(
        pointsRef.current.position.y,
        state.pointer.y * 0.35,
        0.03
      );
    }
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color={color}
        size={size}
        sizeAttenuation
        depthWrite={false}
        opacity={opacity}
      />
    </Points>
  );
}

function CameraRig({
  scrollProgressRef,
}: {
  scrollProgressRef: React.RefObject<number>;
}) {
  useFrame((state) => {
    const scrollProgress = scrollProgressRef.current;

    const targetZ = 7.5 - scrollProgress * 4.5;
    const targetY = -scrollProgress * 1.1;

    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.05);
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      state.pointer.x * 0.35,
      0.04
    );
  });
  return null;
}

export default function Scene() {
  const scrollProgressRef = useRef(0);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollProgressRef.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 h-screen w-full pointer-events-none">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 7.5], fov: 48 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <CameraRig scrollProgressRef={scrollProgressRef} />
        <LiquidSilkRibbon
          scrollProgressRef={scrollProgressRef}
          reducedMotionRef={reducedMotionRef}
        />
        <AtmosphericMotes
          count={700}
          color="#ffffff"
          size={0.042}
          speed={0.024}
          radiusRange={[3.4, 7.0]}
          opacity={0.72}
          reducedMotionRef={reducedMotionRef}
        />
        <AtmosphericMotes
          count={500}
          color="#d8b4fe"
          size={0.058}
          speed={-0.018}
          radiusRange={[3.8, 7.8]}
          opacity={0.48}
          reducedMotionRef={reducedMotionRef}
        />
      </Canvas>
    </div>
  );
}
