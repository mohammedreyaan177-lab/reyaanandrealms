"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";
import {
  buildOrbitRingPoints,
  evaluateEllipticalOrbitPosition,
} from "./universeLayout";
import { createFresnelGlowMaterial } from "./universeMaterials";
import { TechSatellite } from "./TechSatellite";
import {
  UNIVERSE_PALETTE,
  type CategoryClusterConfig,
  type NodeObjectMap,
  type RenderQuality,
  type SatelliteConfig,
  type UniverseAnimProgress,
} from "./types";

interface OrbitalClusterProps {
  cluster: CategoryClusterConfig;
  glowTexture: THREE.CanvasTexture;
  metalMap: THREE.CanvasTexture;
  quality: RenderQuality;
  reducedMotion: boolean;
  activeCategory: string;
  hoveredCategory: string | null;
  hoveredTechId: string | null;
  selectedTechId: string | null;
  animProgressRef: React.MutableRefObject<UniverseAnimProgress>;
  nodeMapRef: React.MutableRefObject<NodeObjectMap>;
  onHoverCategory: (categoryId: string | null) => void;
  onSelectCategory: (categoryId: string) => void;
  onHoverTech: (sat: SatelliteConfig | null) => void;
  onSelectTech: (sat: SatelliteConfig) => void;
}

const TEMP_ORBIT_POS = new THREE.Vector3();
const COLOR_RING_IDLE = new THREE.Color(UNIVERSE_PALETTE.secondaryMetallic);
const COLOR_RING_ACTIVE = new THREE.Color(UNIVERSE_PALETTE.champagne);
const COLOR_RING_WHITE = new THREE.Color(UNIVERSE_PALETTE.white);

export function OrbitalCluster({
  cluster,
  glowTexture,
  metalMap,
  quality,
  reducedMotion,
  activeCategory,
  hoveredCategory,
  hoveredTechId,
  selectedTechId,
  animProgressRef,
  nodeMapRef,
  onHoverCategory,
  onSelectCategory,
  onHoverTech,
  onSelectTech,
}: OrbitalClusterProps) {
  const planetGroupRef = useRef<THREE.Group>(null);
  const planetBodyRef = useRef<THREE.Group>(null);
  const planetMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const primaryRingMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const glowSpriteRef = useRef<THREE.Sprite>(null);
  const orbitLineRef = useRef<any>(null);
  const subOrbitLineRef = useRef<any>(null);

  const angleRef = useRef(cluster.initialAngle);
  const speedRef = useRef(cluster.orbitSpeed);
  const scaleRef = useRef(1);

  const isSelected = activeCategory === cluster.id;
  const isHovered = hoveredCategory === cluster.id;
  const isFocusedMode = activeCategory !== "all";
  const isDimmed = isFocusedMode && !isSelected;

  const segments = quality === "high" ? 30 : 18;

  const { orbitPoints, subOrbitPoints, fresnelMat } = useMemo(() => {
    const oPts = buildOrbitRingPoints(
      cluster.orbitRadiusX,
      cluster.orbitRadiusZ,
      cluster.tiltX,
      cluster.tiltZ,
      cluster.orbitYOffset,
      quality === "high" ? 120 : 72
    );
    const sPts = buildOrbitRingPoints(0.68, 0.68, 0.2, -0.15, 0, 56);
    const fMat = createFresnelGlowMaterial(UNIVERSE_PALETTE.champagne, 2.6, 0.55);
    return { orbitPoints: oPts, subOrbitPoints: sPts, fresnelMat: fMat };
  }, [
    cluster.orbitRadiusX,
    cluster.orbitRadiusZ,
    cluster.tiltX,
    cluster.tiltZ,
    cluster.orbitYOffset,
    quality,
  ]);

  useEffect(() => {
    const key = `cat::${cluster.id}`;
    const map = nodeMapRef.current;
    if (planetGroupRef.current) {
      map.set(key, planetGroupRef.current);
    }
    return () => {
      map.delete(key);
      fresnelMat.dispose();
    };
  }, [cluster.id, nodeMapRef, fresnelMat]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const planetReveal = animProgressRef.current.planets[cluster.index] ?? 1;
    const ringReveal = animProgressRef.current.rings;

    // Pause orbital revolution smoothly when selected or hovered so picking satellites is effortless
    const targetSpeed = reducedMotion
      ? 0
      : isSelected
      ? 0
      : isHovered
      ? cluster.orbitSpeed * 0.14
      : cluster.orbitSpeed;

    speedRef.current = THREE.MathUtils.damp(speedRef.current, targetSpeed, 3.2, dt);
    angleRef.current += dt * speedRef.current;

    const bob = reducedMotion
      ? 0
      : Math.sin(t * 0.85 + cluster.bobPhase) * cluster.bobAmplitude;

    if (planetGroupRef.current) {
      evaluateEllipticalOrbitPosition(
        cluster.orbitRadiusX,
        cluster.orbitRadiusZ,
        angleRef.current,
        cluster.tiltX,
        cluster.tiltZ,
        cluster.orbitYOffset + bob,
        TEMP_ORBIT_POS
      );
      planetGroupRef.current.position.copy(TEMP_ORBIT_POS);
    }

    if (planetBodyRef.current) {
      const targetScale =
        planetReveal <= 0.001
          ? 0.001
          : planetReveal * (isSelected ? 1.24 : isHovered ? 1.18 : isDimmed ? 0.86 : 1.0);
      scaleRef.current = reducedMotion
        ? targetScale
        : THREE.MathUtils.damp(scaleRef.current, targetScale, 6.5, dt);
      planetBodyRef.current.scale.setScalar(Math.max(0.001, scaleRef.current));
      if (!reducedMotion) {
        planetBodyRef.current.rotation.y += dt * 0.16;
      }
    }

    if (planetMatRef.current) {
      const targetEmissive = isSelected ? 0.42 : isHovered ? 0.34 : isDimmed ? 0.03 : 0.12;
      planetMatRef.current.emissiveIntensity = reducedMotion
        ? targetEmissive
        : THREE.MathUtils.damp(
            planetMatRef.current.emissiveIntensity,
            targetEmissive,
            7,
            dt
          );
      planetMatRef.current.opacity = reducedMotion
        ? isDimmed
          ? 0.38
          : 1
        : THREE.MathUtils.damp(
            planetMatRef.current.opacity,
            isDimmed ? 0.38 : 1,
            6,
            dt
          );
    }

    if (primaryRingMatRef.current) {
      const targetRingColor = isSelected
        ? COLOR_RING_WHITE
        : isHovered
        ? COLOR_RING_ACTIVE
        : COLOR_RING_IDLE;
      primaryRingMatRef.current.color.lerp(
        targetRingColor,
        reducedMotion ? 1 : Math.min(1, dt * 7)
      );
      const targetRingEmissive = isSelected
        ? 0.65
        : isHovered
        ? 0.52
        : isDimmed
        ? 0.04
        : 0.22;
      primaryRingMatRef.current.emissiveIntensity = reducedMotion
        ? targetRingEmissive
        : THREE.MathUtils.damp(
            primaryRingMatRef.current.emissiveIntensity,
            targetRingEmissive,
            6,
            dt
          );
      const targetRingOp = isDimmed ? 0.24 : 0.92;
      primaryRingMatRef.current.opacity = reducedMotion
        ? targetRingOp
        : THREE.MathUtils.damp(primaryRingMatRef.current.opacity, targetRingOp, 6, dt);
    }

    const targetFresnel =
      (isSelected ? 1.05 : isHovered ? 0.92 : isDimmed ? 0.12 : 0.52) * planetReveal;
    fresnelMat.uniforms.uIntensity.value = reducedMotion
      ? targetFresnel
      : THREE.MathUtils.damp(fresnelMat.uniforms.uIntensity.value, targetFresnel, 6, dt);

    if (glowSpriteRef.current) {
      const targetOp = (isSelected ? 0.48 : isHovered ? 0.4 : isDimmed ? 0.05 : 0.18) * planetReveal;
      glowSpriteRef.current.material.opacity = reducedMotion
        ? targetOp
        : THREE.MathUtils.damp(glowSpriteRef.current.material.opacity, targetOp, 6, dt);
      glowSpriteRef.current.scale.setScalar(
        cluster.planetRadius * (isSelected || isHovered ? 6.2 : 4.4)
      );
    }

    // Update orbital track visibility & highlight smoothly
    if (orbitLineRef.current?.material) {
      const mat = orbitLineRef.current.material;
      const targetOpacity =
        ringReveal *
        (isSelected ? 0.78 : isHovered ? 0.62 : isDimmed ? 0.08 : 0.28);
      mat.opacity = reducedMotion
        ? targetOpacity
        : THREE.MathUtils.damp(mat.opacity ?? 0.28, targetOpacity, 6, dt);
      if (mat.color) {
        mat.color.lerp(
          isSelected || isHovered ? COLOR_RING_ACTIVE : COLOR_RING_IDLE,
          reducedMotion ? 1 : Math.min(1, dt * 6)
        );
      }
    }

    if (subOrbitLineRef.current?.material) {
      const mat = subOrbitLineRef.current.material;
      const targetSubOp =
        ringReveal *
        (isSelected ? 0.42 : isHovered ? 0.34 : isDimmed ? 0.04 : 0.12);
      mat.opacity = reducedMotion
        ? targetSubOp
        : THREE.MathUtils.damp(mat.opacity ?? 0.12, targetSubOp, 6, dt);
    }
  });

  return (
    <group>
      {/* Major inclined planetary orbital ring around the central REYAAN sphere */}
      <Line
        ref={orbitLineRef}
        points={orbitPoints}
        color={UNIVERSE_PALETTE.secondaryMetallic}
        lineWidth={isSelected || isHovered ? 1.65 : 0.95}
        transparent
        opacity={0.22}
      />

      {/* Orbiting Category Planet & its Technology Satellites */}
      <group ref={planetGroupRef}>
        {/* Generous invisible hit collider for planet */}
        <mesh
          onClick={(e) => {
            e.stopPropagation();
            onSelectCategory(cluster.id);
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            document.body.style.cursor = "pointer";
            onHoverCategory(cluster.id);
          }}
          onPointerOut={(e) => {
            e.stopPropagation();
            document.body.style.cursor = "auto";
            onHoverCategory(null);
          }}
        >
          <sphereGeometry args={[cluster.planetRadius * 1.9, 14, 14]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>

        {/* Soft halo behind category planet */}
        <sprite ref={glowSpriteRef} scale={[1.6, 1.6, 1]}>
          <spriteMaterial
            map={glowTexture}
            transparent
            opacity={0.18}
            depthWrite={false}
            fog={false}
            blending={THREE.AdditiveBlending}
          />
        </sprite>

        {/* Planet metallic body + Saturn-like golden equatorial rings */}
        <group ref={planetBodyRef}>
          <mesh castShadow={quality === "high"} receiveShadow={quality === "high"}>
            <sphereGeometry args={[cluster.planetRadius, segments, segments]} />
            <meshPhysicalMaterial
              ref={planetMatRef}
              color={UNIVERSE_PALETTE.slateMetal}
              metalness={0.86}
              roughness={0.26}
              roughnessMap={metalMap}
              bumpMap={metalMap}
              bumpScale={0.004}
              clearcoat={0.62}
              clearcoatRoughness={0.2}
              emissive={UNIVERSE_PALETTE.primaryGold}
              emissiveIntensity={0.12}
              transparent
              opacity={1}
              envMapIntensity={1.5}
            />
          </mesh>

          {/* Fresnel metallic rim shell */}
          <mesh material={fresnelMat}>
            <sphereGeometry args={[cluster.planetRadius * 1.05, segments, segments]} />
          </mesh>

          {/* Tilted Metallic Planetary Ring */}
          <mesh rotation={[cluster.ringTiltX, 0, cluster.ringTiltZ]}>
            <torusGeometry args={[cluster.planetRadius * 1.62, 0.015, 10, 64]} />
            <meshStandardMaterial
              ref={primaryRingMatRef}
              color={UNIVERSE_PALETTE.secondaryMetallic}
              metalness={0.92}
              roughness={0.22}
              emissive={UNIVERSE_PALETTE.primaryGold}
              emissiveIntensity={0.22}
              transparent
              opacity={0.92}
            />
          </mesh>

          {cluster.hasDoubleRing && (
            <mesh rotation={[cluster.ringTiltX + 0.14, 0, cluster.ringTiltZ - 0.1]}>
              <torusGeometry args={[cluster.planetRadius * 1.94, 0.007, 8, 64]} />
              <meshStandardMaterial
                color={UNIVERSE_PALETTE.champagne}
                metalness={0.9}
                roughness={0.28}
                transparent
                opacity={isDimmed ? 0.15 : 0.45}
              />
            </mesh>
          )}
        </group>

        {/* Subtle local satellite sub-orbit ring */}
        <Line
          ref={subOrbitLineRef}
          points={subOrbitPoints}
          color={UNIVERSE_PALETTE.primaryGold}
          lineWidth={0.8}
          dashed
          dashSize={0.14}
          gapSize={0.1}
          transparent
          opacity={0.12}
        />

        {/* Orbiting Technology Satellites */}
        {cluster.satellites.map((sat) => (
          <TechSatellite
            key={sat.id}
            satellite={sat}
            clusterIndex={cluster.index}
            glowTexture={glowTexture}
            metalMap={metalMap}
            quality={quality}
            reducedMotion={reducedMotion}
            isSelected={selectedTechId === sat.id}
            isHovered={hoveredTechId === sat.id}
            isClusterActive={isSelected || isHovered}
            isDimmed={isDimmed}
            animProgressRef={animProgressRef}
            nodeMapRef={nodeMapRef}
            onHoverTech={onHoverTech}
            onSelectTech={onSelectTech}
          />
        ))}
      </group>
    </group>
  );
}
