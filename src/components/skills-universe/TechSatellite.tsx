"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { evaluateOrbitPosition } from "./universeLayout";
import {
  UNIVERSE_PALETTE,
  type NodeObjectMap,
  type RenderQuality,
  type SatelliteConfig,
  type UniverseAnimProgress,
} from "./types";

interface TechSatelliteProps {
  satellite: SatelliteConfig;
  clusterIndex: number;
  glowTexture: THREE.CanvasTexture;
  metalMap: THREE.CanvasTexture;
  quality: RenderQuality;
  reducedMotion: boolean;
  isSelected: boolean;
  isHovered: boolean;
  isClusterActive: boolean;
  isDimmed: boolean;
  animProgressRef: React.MutableRefObject<UniverseAnimProgress>;
  nodeMapRef: React.MutableRefObject<NodeObjectMap>;
  onHoverTech: (sat: SatelliteConfig | null) => void;
  onSelectTech: (sat: SatelliteConfig) => void;
}

const TEMP_LOCAL = new THREE.Vector3();
const COLOR_BASE = new THREE.Color("#9B865F");
const COLOR_ACTIVE = new THREE.Color(UNIVERSE_PALETTE.champagne);
const COLOR_SELECTED = new THREE.Color(UNIVERSE_PALETTE.white);
const COLOR_EMISSIVE_IDLE = new THREE.Color("#5A492D");
const COLOR_EMISSIVE_ACTIVE = new THREE.Color(UNIVERSE_PALETTE.champagne);

export function TechSatellite({
  satellite,
  clusterIndex,
  glowTexture,
  metalMap,
  quality,
  reducedMotion,
  isSelected,
  isHovered,
  isClusterActive,
  isDimmed,
  animProgressRef,
  nodeMapRef,
  onHoverTech,
  onSelectTech,
}: TechSatelliteProps) {
  const groupRef = useRef<THREE.Group>(null);
  const sphereMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const haloRingRef = useRef<THREE.Mesh>(null);
  const haloRingMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const glowSpriteRef = useRef<THREE.Sprite>(null);

  const angleRef = useRef(satellite.initialPhase);
  const speedRef = useRef(satellite.orbitSpeed);
  const scaleRef = useRef(1);

  const segments = quality === "high" ? 22 : 14;
  const hitRadius = useMemo(() => Math.max(0.27, satellite.radius * 2.6), [satellite.radius]);

  useEffect(() => {
    const key = `sat::${satellite.id}`;
    const map = nodeMapRef.current;
    if (groupRef.current) {
      map.set(key, groupRef.current);
    }
    return () => {
      map.delete(key);
    };
  }, [satellite.id, nodeMapRef]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const reveal = animProgressRef.current.satellites[clusterIndex] ?? 1;
    const t = state.clock.elapsedTime;

    const highlighted = isSelected || isHovered;
    const slowDown = highlighted || isClusterActive;
    const targetSpeed = reducedMotion
      ? 0
      : slowDown
      ? satellite.orbitSpeed * 0.12
      : satellite.orbitSpeed;

    speedRef.current = THREE.MathUtils.damp(speedRef.current, targetSpeed, 3.2, dt);
    angleRef.current += dt * speedRef.current;

    const bob = reducedMotion
      ? satellite.yOffset
      : satellite.yOffset + Math.sin(t * 1.15 + satellite.initialPhase) * 0.04;

    if (groupRef.current) {
      evaluateOrbitPosition(
        satellite.subRadius,
        angleRef.current,
        satellite.subTiltX,
        satellite.subTiltZ,
        bob,
        TEMP_LOCAL
      );
      groupRef.current.position.copy(TEMP_LOCAL);

      const targetScale =
        reveal <= 0.001
          ? 0.001
          : reveal * (isSelected ? 1.42 : isHovered ? 1.32 : isClusterActive ? 1.12 : 1.0);
      scaleRef.current = reducedMotion
        ? targetScale
        : THREE.MathUtils.damp(scaleRef.current, targetScale, 6.5, dt);
      groupRef.current.scale.setScalar(Math.max(0.001, scaleRef.current));
    }

    if (sphereMatRef.current) {
      const lerpAlpha = reducedMotion ? 1 : Math.min(1, dt * 7);
      const targetColor = isSelected
        ? COLOR_SELECTED
        : isHovered || isClusterActive
        ? COLOR_ACTIVE
        : COLOR_BASE;
      sphereMatRef.current.color.lerp(targetColor, lerpAlpha);

      const targetEmissive = highlighted ? COLOR_EMISSIVE_ACTIVE : COLOR_EMISSIVE_IDLE;
      sphereMatRef.current.emissive.lerp(targetEmissive, lerpAlpha);

      const targetEmissiveIntensity = isSelected
        ? 0.85
        : isHovered
        ? 0.68
        : isClusterActive
        ? 0.36
        : isDimmed
        ? 0.06
        : 0.22;
      sphereMatRef.current.emissiveIntensity = reducedMotion
        ? targetEmissiveIntensity
        : THREE.MathUtils.damp(
            sphereMatRef.current.emissiveIntensity,
            targetEmissiveIntensity,
            7,
            dt
          );
      sphereMatRef.current.opacity = reducedMotion
        ? isDimmed
          ? 0.35
          : 1
        : THREE.MathUtils.damp(
            sphereMatRef.current.opacity,
            isDimmed ? 0.35 : 1,
            6,
            dt
          );
    }

    if (haloRingRef.current && haloRingMatRef.current) {
      const ringTarget = highlighted ? 1 : 0.001;
      const s = reducedMotion
        ? ringTarget
        : THREE.MathUtils.damp(haloRingRef.current.scale.x, ringTarget, 7, dt);
      haloRingRef.current.scale.setScalar(Math.max(0.001, s));
      if (!reducedMotion) {
        haloRingRef.current.rotation.z += dt * 0.9;
      }
      const targetRingOp = highlighted ? (isSelected ? 0.92 : 0.72) : 0;
      haloRingMatRef.current.opacity = reducedMotion
        ? targetRingOp
        : THREE.MathUtils.damp(haloRingMatRef.current.opacity, targetRingOp, 7, dt);
    }

    if (glowSpriteRef.current) {
      const targetOpacity =
        (isSelected
          ? 0.72
          : isHovered
          ? 0.56
          : isClusterActive
          ? 0.24
          : isDimmed
          ? 0.03
          : 0.14) * reveal;
      glowSpriteRef.current.material.opacity = reducedMotion
        ? targetOpacity
        : THREE.MathUtils.damp(glowSpriteRef.current.material.opacity, targetOpacity, 6, dt);
      const glowScale = highlighted ? satellite.radius * 7.5 : satellite.radius * 4.2;
      glowSpriteRef.current.scale.setScalar(glowScale);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Generous invisible hit sphere for effortless mouse & touch picking */}
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onSelectTech(satellite);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = "pointer";
          onHoverTech(satellite);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          document.body.style.cursor = "auto";
          onHoverTech(null);
        }}
      >
        <sphereGeometry args={[hitRadius, 12, 12]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      {/* Soft additive aura sprite */}
      <sprite ref={glowSpriteRef} scale={[0.45, 0.45, 1]}>
        <spriteMaterial
          map={glowTexture}
          transparent
          opacity={0.14}
          depthWrite={false}
          fog={false}
          blending={THREE.AdditiveBlending}
        />
      </sprite>

      {/* Metallic Satellite Sphere */}
      <mesh castShadow={quality === "high"} receiveShadow={quality === "high"}>
        <sphereGeometry args={[satellite.radius, segments, segments]} />
        <meshPhysicalMaterial
          ref={sphereMatRef}
          color={COLOR_BASE}
          metalness={0.86}
          roughness={0.22}
          roughnessMap={metalMap}
          clearcoat={0.65}
          clearcoatRoughness={0.18}
          emissive={COLOR_EMISSIVE_IDLE}
          emissiveIntensity={0.22}
          transparent
          opacity={1}
          envMapIntensity={1.45}
        />
      </mesh>

      {/* Selection / Hover Equatorial Halo */}
      <mesh ref={haloRingRef} rotation={[Math.PI / 2.6, 0.35, 0]} scale={0.001}>
        <torusGeometry args={[satellite.radius * 1.75, 0.01, 8, 36]} />
        <meshBasicMaterial
          ref={haloRingMatRef}
          color={UNIVERSE_PALETTE.white}
          transparent
          opacity={0}
        />
      </mesh>
    </group>
  );
}
