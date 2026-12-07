"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  UNIVERSE_PALETTE,
  type CrossLinkConfig,
  type NodeObjectMap,
  type RenderQuality,
  type UniverseAnimProgress,
  type UniverseLayoutData,
} from "./types";

interface ConnectionLinesProps {
  layout: UniverseLayoutData;
  universeRootRef: React.RefObject<THREE.Group | null>;
  nodeMapRef: React.MutableRefObject<NodeObjectMap>;
  quality: RenderQuality;
  reducedMotion: boolean;
  activeCategory: string;
  hoveredCategory: string | null;
  hoveredTechId: string | null;
  selectedTechId: string | null;
  animProgressRef: React.MutableRefObject<UniverseAnimProgress>;
}

interface DynamicArc {
  id: string;
  kind: "core" | "sat" | "cross";
  categoryId: string;
  secondaryCategoryId?: string;
  satelliteId?: string;
  line: THREE.Line;
  positions: Float32Array;
  material: THREE.LineBasicMaterial;
  segments: number;
  arcLift: number;
}

const TEMP_A = new THREE.Vector3();
const TEMP_B = new THREE.Vector3();
const TEMP_MID = new THREE.Vector3();
const TEMP_CTRL = new THREE.Vector3();
const TEMP_PT = new THREE.Vector3();
const CORE_CENTER = new THREE.Vector3(0, 0, 0);

const COLOR_GOLD = new THREE.Color(UNIVERSE_PALETTE.primaryGold);
const COLOR_CHAMPAGNE = new THREE.Color(UNIVERSE_PALETTE.champagne);
const COLOR_WHITE = new THREE.Color(UNIVERSE_PALETTE.white);
const COLOR_SUBTLE = new THREE.Color(UNIVERSE_PALETTE.secondaryMetallic);

/**
 * Evaluates a quadratic Bezier point directly into `out` without allocations.
 */
function evalQuadBezier(
  p0: THREE.Vector3,
  p1: THREE.Vector3,
  p2: THREE.Vector3,
  t: number,
  out: THREE.Vector3
) {
  const inv = 1 - t;
  const inv2 = inv * inv;
  const twoInvT = 2 * inv * t;
  const t2 = t * t;
  out.set(
    inv2 * p0.x + twoInvT * p1.x + t2 * p2.x,
    inv2 * p0.y + twoInvT * p1.y + t2 * p2.y,
    inv2 * p0.z + twoInvT * p1.z + t2 * p2.z
  );
}

export function ConnectionLines({
  layout,
  universeRootRef,
  nodeMapRef,
  quality,
  reducedMotion,
  activeCategory,
  hoveredCategory,
  hoveredTechId,
  selectedTechId,
  animProgressRef,
}: ConnectionLinesProps) {
  const junctionMeshRef = useRef<THREE.InstancedMesh>(null);

  const { arcs, junctionGeo, junctionMat, junctionCount } = useMemo(() => {
    const list: DynamicArc[] = [];

    const makeArc = (
      id: string,
      kind: "core" | "sat" | "cross",
      categoryId: string,
      segments: number,
      arcLift: number,
      extra?: { secondaryCategoryId?: string; satelliteId?: string }
    ): DynamicArc => {
      const positions = new Float32Array((segments + 1) * 3);
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const material = new THREE.LineBasicMaterial({
        color: kind === "core" ? COLOR_GOLD : COLOR_SUBTLE,
        transparent: true,
        opacity: kind === "cross" ? 0.08 : 0.25,
        depthWrite: false,
      });
      const line = new THREE.Line(geometry, material);
      line.frustumCulled = false;

      return {
        id,
        kind,
        categoryId,
        secondaryCategoryId: extra?.secondaryCategoryId,
        satelliteId: extra?.satelliteId,
        line,
        positions,
        material,
        segments,
        arcLift,
      };
    };

    layout.clusters.forEach((cluster) => {
      list.push(
        makeArc(`core->${cluster.id}`, "core", cluster.id, 18, 0.36)
      );
      cluster.satellites.forEach((sat) => {
        list.push(
          makeArc(`sat->${sat.id}`, "sat", cluster.id, 10, 0.14, {
            satelliteId: sat.id,
          })
        );
      });
    });

    if (quality === "high") {
      layout.crossLinks.forEach((link: CrossLinkConfig) => {
        list.push(
          makeArc(
            link.id,
            "cross",
            link.fromCategoryId,
            18,
            0.48,
            { secondaryCategoryId: link.toCategoryId }
          )
        );
      });
    }

    const jGeo = new THREE.SphereGeometry(0.032, 8, 8);
    const jMat = new THREE.MeshBasicMaterial({
      color: UNIVERSE_PALETTE.champagne,
      transparent: true,
      opacity: 0.85,
    });

    return {
      arcs: list,
      junctionGeo: jGeo,
      junctionMat: jMat,
      junctionCount: layout.clusters.length,
    };
  }, [layout, quality]);

  useEffect(() => {
    return () => {
      arcs.forEach((a) => {
        a.line.geometry.dispose();
        a.material.dispose();
      });
      junctionGeo.dispose();
      junctionMat.dispose();
    };
  }, [arcs, junctionGeo, junctionMat]);

  const dummyMatrix = useMemo(() => new THREE.Matrix4(), []);
  const dummyScale = useMemo(() => new THREE.Vector3(), []);
  const dummyQuat = useMemo(() => new THREE.Quaternion(), []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const root = universeRootRef.current;
    const map = nodeMapRef.current;
    const connReveal = animProgressRef.current.connections;
    if (!root) return;

    const isFocused = activeCategory !== "all";
    let junctionIdx = 0;

    for (let i = 0; i < arcs.length; i++) {
      const arc = arcs[i];

      if (arc.kind === "core") {
        const catObj = map.get(`cat::${arc.categoryId}`);
        if (!catObj) continue;

        catObj.getWorldPosition(TEMP_B);
        root.worldToLocal(TEMP_B);

        // Start cleanly on REYAAN core sphere surface
        TEMP_A.copy(TEMP_B).normalize().multiplyScalar(1.06);
        TEMP_MID.copy(TEMP_A).add(TEMP_B).multiplyScalar(0.5);
        TEMP_CTRL.copy(TEMP_MID);
        TEMP_CTRL.y += arc.arcLift;

        if (junctionMeshRef.current && junctionIdx < junctionCount) {
          const isCatActive =
            activeCategory === arc.categoryId || hoveredCategory === arc.categoryId;
          const jScale = connReveal * (isCatActive ? 1.45 : 0.95);
          dummyScale.setScalar(Math.max(0.001, jScale));
          dummyMatrix.compose(TEMP_A, dummyQuat, dummyScale);
          junctionMeshRef.current.setMatrixAt(junctionIdx, dummyMatrix);
          junctionIdx++;
        }

        const catHighlighted =
          activeCategory === arc.categoryId || hoveredCategory === arc.categoryId;
        const dimmed = isFocused && activeCategory !== arc.categoryId;

        const targetOp =
          connReveal * (catHighlighted ? 0.8 : dimmed ? 0.05 : 0.19);
        arc.material.opacity = reducedMotion
          ? targetOp
          : THREE.MathUtils.damp(arc.material.opacity, targetOp, 7, dt);
        arc.material.color.lerp(
          catHighlighted ? COLOR_CHAMPAGNE : COLOR_GOLD,
          reducedMotion ? 1 : Math.min(1, dt * 6)
        );
      } else if (arc.kind === "sat" && arc.satelliteId) {
        const catObj = map.get(`cat::${arc.categoryId}`);
        const satObj = map.get(`sat::${arc.satelliteId}`);
        if (!catObj || !satObj) continue;

        catObj.getWorldPosition(TEMP_A);
        root.worldToLocal(TEMP_A);
        satObj.getWorldPosition(TEMP_B);
        root.worldToLocal(TEMP_B);

        TEMP_MID.copy(TEMP_A).add(TEMP_B).multiplyScalar(0.5);
        TEMP_CTRL.copy(TEMP_MID);
        TEMP_CTRL.y += arc.arcLift;

        const satHighlighted =
          selectedTechId === arc.satelliteId || hoveredTechId === arc.satelliteId;
        const catHighlighted =
          activeCategory === arc.categoryId || hoveredCategory === arc.categoryId;
        const dimmed = isFocused && activeCategory !== arc.categoryId;

        const targetOp =
          connReveal *
          (satHighlighted ? 0.92 : catHighlighted ? 0.58 : dimmed ? 0.05 : 0.2);
        arc.material.opacity = reducedMotion
          ? targetOp
          : THREE.MathUtils.damp(arc.material.opacity, targetOp, 7, dt);
        arc.material.color.lerp(
          satHighlighted ? COLOR_WHITE : catHighlighted ? COLOR_CHAMPAGNE : COLOR_SUBTLE,
          reducedMotion ? 1 : Math.min(1, dt * 7)
        );
      } else if (arc.kind === "cross" && arc.secondaryCategoryId) {
        const objA = map.get(`cat::${arc.categoryId}`);
        const objB = map.get(`cat::${arc.secondaryCategoryId}`);
        if (!objA || !objB) continue;

        objA.getWorldPosition(TEMP_A);
        root.worldToLocal(TEMP_A);
        objB.getWorldPosition(TEMP_B);
        root.worldToLocal(TEMP_B);

        TEMP_MID.copy(TEMP_A).add(TEMP_B).multiplyScalar(0.5);
        // Curve gently away from center for natural orbital lattice
        const radialOut = TEMP_MID.clone().sub(CORE_CENTER).normalize();
        TEMP_CTRL.copy(TEMP_MID).addScaledVector(radialOut, arc.arcLift);
        TEMP_CTRL.y += 0.28;

        const touchActive =
          activeCategory === arc.categoryId ||
          activeCategory === arc.secondaryCategoryId ||
          hoveredCategory === arc.categoryId ||
          hoveredCategory === arc.secondaryCategoryId;
        const dimmed =
          isFocused &&
          activeCategory !== arc.categoryId &&
          activeCategory !== arc.secondaryCategoryId;

        const targetOp = connReveal * (touchActive ? 0.34 : dimmed ? 0.025 : 0.1);
        arc.material.opacity = reducedMotion
          ? targetOp
          : THREE.MathUtils.damp(arc.material.opacity, targetOp, 6, dt);
        arc.material.color.lerp(
          touchActive ? COLOR_CHAMPAGNE : COLOR_SUBTLE,
          reducedMotion ? 1 : Math.min(1, dt * 6)
        );
      }

      // Write curve vertices directly into pre-allocated Float32Array
      for (let s = 0; s <= arc.segments; s++) {
        evalQuadBezier(TEMP_A, TEMP_CTRL, TEMP_B, s / arc.segments, TEMP_PT);
        const offset = s * 3;
        arc.positions[offset] = TEMP_PT.x;
        arc.positions[offset + 1] = TEMP_PT.y;
        arc.positions[offset + 2] = TEMP_PT.z;
      }
      arc.line.geometry.attributes.position.needsUpdate = true;
    }

    if (junctionMeshRef.current) {
      junctionMeshRef.current.instanceMatrix.needsUpdate = true;
      junctionMat.opacity = connReveal * (isFocused ? 0.65 : 0.88);
    }
  });

  return (
    <group>
      {arcs.map((arc) => (
        <primitive key={arc.id} object={arc.line} dispose={null} />
      ))}

      <instancedMesh
        ref={junctionMeshRef}
        args={[junctionGeo, junctionMat, junctionCount]}
      />
    </group>
  );
}
