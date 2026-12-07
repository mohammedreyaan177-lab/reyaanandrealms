"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ParticleFieldProps {
  color: string;
  count?: number;
}

function ParticleField({ color, count = 90 }: ParticleFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.015;
    pointsRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.15;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color={color}
        transparent
        opacity={0.45}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export function AtmosphericParticles({
  color = "#C99D5A",
  active = true,
}: {
  color?: string;
  active?: boolean;
}) {
  const [canRenderWebGL, setCanRenderWebGL] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const onVisibilityChange = () => {
      setTabHidden(document.hidden);
    };
    setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibilityChange);

    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("webgl2");
      if (gl) setCanRenderWebGL(true);
    } catch {
      setCanRenderWebGL(false);
    }

    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  if (!canRenderWebGL) return null;

  const isRunning = active && !tabHidden;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-10 transition-opacity duration-300 ${
        isRunning ? "opacity-70" : "opacity-0"
      }`}
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={[1, 1.25]}
        frameloop={isRunning ? "always" : "never"}
        gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
      >
        <ParticleField color={color} />
      </Canvas>
    </div>
  );
}
