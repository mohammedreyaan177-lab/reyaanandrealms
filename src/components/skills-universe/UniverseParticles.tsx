"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  UNIVERSE_PALETTE,
  type NodeObjectMap,
  type RenderQuality,
  type UniverseAnimProgress,
  type UniverseLayoutData,
} from "./types";

interface UniverseParticlesProps {
  layout: UniverseLayoutData;
  universeRootRef: React.RefObject<THREE.Group | null>;
  nodeMapRef: React.MutableRefObject<NodeObjectMap>;
  glowTexture: THREE.CanvasTexture;
  quality: RenderQuality;
  reducedMotion: boolean;
  activeCategory: string;
  hoveredCategory: string | null;
  animProgressRef: React.MutableRefObject<UniverseAnimProgress>;
}

interface PulseDescriptor {
  kind: "core" | "sat";
  categoryId: string;
  satelliteId?: string;
  phase: number;
  speed: number;
  arcLift: number;
}

const TEMP_A = new THREE.Vector3();
const TEMP_B = new THREE.Vector3();
const TEMP_CTRL = new THREE.Vector3();
const TEMP_POS = new THREE.Vector3();
const TEMP_POINTER = new THREE.Vector3();
const DUMMY_OBJ = new THREE.Object3D();

export function UniverseParticles({
  layout,
  universeRootRef,
  nodeMapRef,
  glowTexture,
  quality,
  reducedMotion,
  activeCategory,
  hoveredCategory,
  animProgressRef,
}: UniverseParticlesProps) {
  const dustRef = useRef<THREE.Points>(null);
  const pulseMeshRef = useRef<THREE.InstancedMesh>(null);

  const dustCount = quality === "high" ? 210 : 85;

  const {
    dustBasePositions,
    dustLivePositions,
    dustGeo,
    dustMat,
    pulses,
    pulseGeo,
    pulseMat,
  } = useMemo(() => {
    const base = new Float32Array(dustCount * 3);
    const live = new Float32Array(dustCount * 3);
    const colors = new Float32Array(dustCount * 3);

    const paletteColors = [
      new THREE.Color(UNIVERSE_PALETTE.primaryGold),
      new THREE.Color(UNIVERSE_PALETTE.champagne),
      new THREE.Color(UNIVERSE_PALETTE.white),
      new THREE.Color(UNIVERSE_PALETTE.secondaryMetallic),
    ];

    for (let i = 0; i < dustCount; i++) {
      // Deterministic golden-spiral distribution spanning the wider elliptical system
      const t = (i + 0.5) / dustCount;
      const radius = 3.2 + ((i * 1.6180339) % 1) * 10.6;
      const phi = Math.acos(1 - 2 * t);
      const theta = i * 2.3999632;

      const x = radius * Math.sin(phi) * Math.cos(theta) * 1.15;
      const y = radius * Math.cos(phi) * 0.24; // Calm wide galactic disk proportion
      const z = radius * Math.sin(phi) * Math.sin(theta) * 0.88;

      base[i * 3] = x;
      base[i * 3 + 1] = y;
      base[i * 3 + 2] = z;
      live[i * 3] = x;
      live[i * 3 + 1] = y;
      live[i * 3 + 2] = z;

      const c = paletteColors[i % paletteColors.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const dGeo = new THREE.BufferGeometry();
    dGeo.setAttribute("position", new THREE.BufferAttribute(live, 3));
    dGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const dMat = new THREE.PointsMaterial({
      size: quality === "high" ? 0.12 : 0.14,
      map: glowTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      sizeAttenuation: true,
      depthWrite: false,
      fog: false,
      blending: THREE.AdditiveBlending,
    });

    // Traveling energy pulses along network filaments
    const pulseList: PulseDescriptor[] = [];
    layout.clusters.forEach((cat, idx) => {
      pulseList.push({
        kind: "core",
        categoryId: cat.id,
        phase: (idx * 0.17) % 1,
        speed: 0.18 + (idx % 3) * 0.04,
        arcLift: 0.36,
      });

      const satStep = quality === "high" ? 1 : 2;
      cat.satellites.forEach((sat, sIdx) => {
        if (sIdx % satStep !== 0) return;
        pulseList.push({
          kind: "sat",
          categoryId: cat.id,
          satelliteId: sat.id,
          phase: ((idx * 0.23 + sIdx * 0.31) % 1),
          speed: 0.26 + (sIdx % 2) * 0.06,
          arcLift: 0.14,
        });
      });
    });

    const pGeo = new THREE.SphereGeometry(0.036, 8, 8);
    const pMat = new THREE.MeshBasicMaterial({
      color: UNIVERSE_PALETTE.champagne,
      transparent: true,
      opacity: 0.92,
      fog: false,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    return {
      dustBasePositions: base,
      dustLivePositions: live,
      dustGeo: dGeo,
      dustMat: dMat,
      pulses: pulseList,
      pulseGeo: pGeo,
      pulseMat: pMat,
    };
  }, [dustCount, glowTexture, layout, quality]);

  useEffect(() => {
    dustGeo.attributes.position.needsUpdate = true;
    dustGeo.attributes.color.needsUpdate = true;
    return () => {
      dustGeo.dispose();
      dustMat.dispose();
      pulseGeo.dispose();
      pulseMat.dispose();
    };
  }, [dustGeo, dustMat, pulseGeo, pulseMat]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const connReveal = animProgressRef.current.connections;
    const distScale = THREE.MathUtils.clamp(state.camera.position.length() / 25.5, 1, 2);

    if (dustRef.current) {
      if (!reducedMotion) {
        dustRef.current.rotation.y += dt * 0.012;
      }

      dustMat.size = (quality === "high" ? 0.125 : 0.14) * distScale;

      // Subtle cursor proximity wave on dust particles
      TEMP_POINTER.set(state.pointer.x * 11.5, state.pointer.y * 5.8, 0);
      const posAttr = dustGeo.attributes.position as THREE.BufferAttribute;

      for (let i = 0; i < dustCount; i++) {
        const ix = i * 3;
        const bx = dustBasePositions[ix];
        const by = dustBasePositions[ix + 1];
        const bz = dustBasePositions[ix + 2];

        const floatY = reducedMotion ? 0 : Math.sin(t * 0.55 + i * 0.7) * 0.08;
        let tx = bx;
        let ty = by + floatY;
        let tz = bz;

        if (!reducedMotion) {
          const dx = bx - TEMP_POINTER.x;
          const dy = by - TEMP_POINTER.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 5.5 && distSq > 0.001) {
            const push = (1 - distSq / 5.5) * 0.34;
            const invDist = 1 / Math.sqrt(distSq);
            tx += dx * invDist * push;
            ty += dy * invDist * push;
            tz += push * 0.4;
          }
        }

        dustLivePositions[ix] = THREE.MathUtils.damp(dustLivePositions[ix], tx, 4, dt);
        dustLivePositions[ix + 1] = THREE.MathUtils.damp(dustLivePositions[ix + 1], ty, 4, dt);
        dustLivePositions[ix + 2] = THREE.MathUtils.damp(dustLivePositions[ix + 2], tz, 4, dt);
      }
      posAttr.needsUpdate = true;
      dustMat.opacity = 0.62 * Math.max(0.25, animProgressRef.current.core);
    }

    // Update traveling energy pulses along live filaments
    const mesh = pulseMeshRef.current;
    const root = universeRootRef.current;
    if (mesh && root) {
      const map = nodeMapRef.current;
      const isFocused = activeCategory !== "all";

      for (let i = 0; i < pulses.length; i++) {
        const pulse = pulses[i];
        if (!reducedMotion) {
          pulse.phase = (pulse.phase + dt * pulse.speed) % 1;
        }

        let valid = false;
        if (pulse.kind === "core") {
          const catObj = map.get(`cat::${pulse.categoryId}`);
          if (catObj) {
            catObj.getWorldPosition(TEMP_B);
            root.worldToLocal(TEMP_B);
            TEMP_A.copy(TEMP_B).normalize().multiplyScalar(1.06);
            valid = true;
          }
        } else if (pulse.satelliteId) {
          const catObj = map.get(`cat::${pulse.categoryId}`);
          const satObj = map.get(`sat::${pulse.satelliteId}`);
          if (catObj && satObj) {
            catObj.getWorldPosition(TEMP_A);
            root.worldToLocal(TEMP_A);
            satObj.getWorldPosition(TEMP_B);
            root.worldToLocal(TEMP_B);
            valid = true;
          }
        }

        if (!valid || connReveal < 0.05 || reducedMotion) {
          DUMMY_OBJ.position.set(0, 0, 0);
          DUMMY_OBJ.scale.setScalar(0.0001);
          DUMMY_OBJ.updateMatrix();
          mesh.setMatrixAt(i, DUMMY_OBJ.matrix);
          continue;
        }

        TEMP_CTRL.copy(TEMP_A).add(TEMP_B).multiplyScalar(0.5);
        TEMP_CTRL.y += pulse.arcLift;

        const u = pulse.phase;
        const inv = 1 - u;
        TEMP_POS.set(
          inv * inv * TEMP_A.x + 2 * inv * u * TEMP_CTRL.x + u * u * TEMP_B.x,
          inv * inv * TEMP_A.y + 2 * inv * u * TEMP_CTRL.y + u * u * TEMP_B.y,
          inv * inv * TEMP_A.z + 2 * inv * u * TEMP_CTRL.z + u * u * TEMP_B.z
        );

        const activeCluster =
          activeCategory === pulse.categoryId || hoveredCategory === pulse.categoryId;
        const dimmed = isFocused && activeCategory !== pulse.categoryId;
        const envelope = Math.sin(u * Math.PI);
        const s =
          connReveal *
          envelope *
          (0.8 + (distScale - 1) * 0.65) *
          (activeCluster ? 1.45 : dimmed ? 0.28 : 0.95);

        DUMMY_OBJ.position.copy(TEMP_POS);
        DUMMY_OBJ.scale.setScalar(Math.max(0.0001, s));
        DUMMY_OBJ.updateMatrix();
        mesh.setMatrixAt(i, DUMMY_OBJ.matrix);
      }

      mesh.instanceMatrix.needsUpdate = true;
      pulseMat.opacity = 0.88 * connReveal;
    }
  });

  return (
    <group>
      <points ref={dustRef} geometry={dustGeo} material={dustMat} />
      <instancedMesh
        ref={pulseMeshRef}
        args={[pulseGeo, pulseMat, pulses.length]}
        frustumCulled={false}
      />
    </group>
  );
}
