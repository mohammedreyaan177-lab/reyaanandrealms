"use client";

import { useCallback, useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { createBrushedMetalMap, createRadialGlowTexture } from "./universeMaterials";
import {
  clamp01,
  easeBackOut,
  easePower2InOut,
  easePower2Out,
  easePower3Out,
} from "./tween";
import { CentralCore } from "./CentralCore";
import { OrbitalCluster } from "./OrbitalCluster";
import { ConnectionLines } from "./ConnectionLines";
import { UniverseParticles } from "./UniverseParticles";
import { CameraRig } from "./CameraRig";
import {
  UNIVERSE_PALETTE,
  type NodeObjectMap,
  type ProjectedLabelRefMap,
  type RenderQuality,
  type SatelliteConfig,
  type UniverseAnimProgress,
  type UniverseLayoutData,
} from "./types";

interface SkillUniverseSceneProps {
  layout: UniverseLayoutData;
  quality: RenderQuality;
  reducedMotion: boolean;
  isInView: boolean;
  activeCategory: string;
  hoveredCategory: string | null;
  hoveredTechId: string | null;
  selectedTechId: string | null;
  showAllLabels: boolean;
  resetNonce: number;
  zoomCommand: { dir: 1 | -1; nonce: number } | null;
  labelRefs: React.MutableRefObject<ProjectedLabelRefMap>;
  onHoverCategory: (id: string | null) => void;
  onSelectCategory: (id: string) => void;
  onHoverTech: (sat: SatelliteConfig | null) => void;
  onSelectTech: (sat: SatelliteConfig) => void;
  onResetUniverse: () => void;
}

const TEMP_WORLD = new THREE.Vector3();
const TEMP_NDC = new THREE.Vector3();

interface ProjectedItem {
  id: string;
  sx: number;
  sy: number;
  smoothSx: number;
  smoothSy: number;
  w: number;
  h: number;
  depth: number;
  isVisible: boolean;
  opacity: number;
  isSatellite: boolean;
  isClusterLabel: boolean;
  wasHidden: boolean;
  lastStyleKey: string;
}

export function SkillUniverseScene({
  layout,
  quality,
  reducedMotion,
  isInView,
  activeCategory,
  hoveredCategory,
  hoveredTechId,
  selectedTechId,
  showAllLabels,
  resetNonce,
  zoomCommand,
  labelRefs,
  onHoverCategory,
  onSelectCategory,
  onHoverTech,
  onSelectTech,
  onResetUniverse,
}: SkillUniverseSceneProps) {
  const universeRootRef = useRef<THREE.Group>(null);
  const fogRef = useRef<THREE.Fog>(null);
  const nodeMapRef = useRef<NodeObjectMap>(new Map());
  const isUserOrbitingRef = useRef(false);
  const hasPlayedEntranceRef = useRef(false);
  const measuredBucketRef = useRef<"sm" | "lg" | null>(null);

  const { camera, size, invalidate } = useThree();

  const animProgressRef = useRef<UniverseAnimProgress>({
    core: reducedMotion ? 1 : 0,
    rings: reducedMotion ? 1 : 0,
    planets: layout.clusters.map(() => (reducedMotion ? 1 : 0)),
    satellites: layout.clusters.map(() => (reducedMotion ? 1 : 0)),
    connections: reducedMotion ? 1 : 0,
  });

  const { glowTexture, metalMap } = useMemo(() => {
    const glow = createRadialGlowTexture("#FFF8E8", UNIVERSE_PALETTE.champagne, 128);
    const metal = createBrushedMetalMap(256);
    return {
      glowTexture: glow,
      metalMap: metal,
    };
  }, []);

  useEffect(() => {
    glowTexture.needsUpdate = true;
    metalMap.needsUpdate = true;
    return () => {
      glowTexture.dispose();
      metalMap.dispose();
    };
  }, [glowTexture, metalMap]);

  useEffect(() => {
    invalidate();
  }, [
    activeCategory,
    hoveredCategory,
    hoveredTechId,
    selectedTechId,
    showAllLabels,
    quality,
    invalidate,
  ]);

  const registerNode = useCallback((id: string, obj: THREE.Object3D | null) => {
    if (obj) {
      nodeMapRef.current.set(id, obj);
    } else {
      nodeMapRef.current.delete(id);
    }
  }, []);

  // Zero-dependency rAF entrance choreography when container becomes visible
  useEffect(() => {
    const prog = animProgressRef.current;

    if (reducedMotion) {
      prog.core = 1;
      prog.rings = 1;
      prog.connections = 1;
      for (let i = 0; i < prog.planets.length; i++) {
        prog.planets[i] = 1;
        prog.satellites[i] = 1;
      }
      hasPlayedEntranceRef.current = true;
      invalidate();
      return;
    }

    if (!isInView || hasPlayedEntranceRef.current) return;
    hasPlayedEntranceRef.current = true;

    const backEase = easeBackOut(1.4);
    const maxSec = 0.68 + 0.85;
    const startMs = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const tSec = (now - startMs) / 1000;
      prog.core = easePower3Out(clamp01(tSec / 0.65));
      prog.rings = easePower2Out(clamp01((tSec - 0.18) / 0.85));

      for (let i = 0; i < prog.planets.length; i++) {
        const pT = clamp01((tSec - (0.28 + i * 0.06)) / 0.65);
        prog.planets[i] = pT >= 1 ? 1 : backEase(pT);
        const sT = clamp01((tSec - (0.55 + i * 0.055)) / 0.55);
        prog.satellites[i] = easePower2Out(sT);
      }

      prog.connections = easePower2InOut(clamp01((tSec - 0.68) / 0.85));
      invalidate();

      if (tSec < maxSec) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [isInView, reducedMotion, layout.clusters, invalidate]);

  // Pre-allocated projection buffer array to prevent per-frame allocations
  const projectedBuffer = useMemo<ProjectedItem[]>(() => {
    const items: ProjectedItem[] = [
      {
        id: "core::REYAAN",
        sx: 0,
        sy: 0,
        smoothSx: 0,
        smoothSy: 0,
        w: 88,
        h: 28,
        depth: 0,
        isVisible: true,
        opacity: 1,
        isSatellite: false,
        isClusterLabel: false,
        wasHidden: false,
        lastStyleKey: "",
      },
    ];
    layout.clusters.forEach((c) => {
      items.push({
        id: `cat::${c.id}`,
        sx: 0,
        sy: 0,
        smoothSx: 0,
        smoothSy: 0,
        w: Math.max(80, c.category.length * 6.5 + 24),
        h: 28,
        depth: 0,
        isVisible: true,
        opacity: 1,
        isSatellite: false,
        isClusterLabel: true,
        wasHidden: false,
        lastStyleKey: "",
      });
      c.satellites.forEach((s) => {
        items.push({
          id: `sat::${s.id}`,
          sx: 0,
          sy: 0,
          smoothSx: 0,
          smoothSy: 0,
          w: Math.max(64, s.label.length * 6.2 + 18),
          h: 22,
          depth: 0,
          isVisible: false,
          opacity: 0,
          isSatellite: true,
          isClusterLabel: false,
          wasHidden: true,
          lastStyleKey: "",
        });
      });
    });
    return items;
  }, [layout]);

  const satConfigByNodeId = useMemo(() => {
    const map = new Map<string, SatelliteConfig>();
    layout.allSatellites.forEach((s) => map.set(`sat::${s.id}`, s));
    return map;
  }, [layout]);

  // Subtle mouse parallax + zero-allocation 3D-to-DOM label projection
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const root = universeRootRef.current;
    if (!root) return;

    if (fogRef.current) {
      const camDist = camera.position.length();
      fogRef.current.near = Math.max(28, camDist + 4);
      fogRef.current.far = Math.max(66, camDist + 38);
    }

    if (!reducedMotion && !isUserOrbitingRef.current) {
      const parallaxAmp = activeCategory === "all" ? 1 : 0.42;
      const targetRotY = state.pointer.x * 0.085 * parallaxAmp;
      const targetRotX = -state.pointer.y * 0.052 * parallaxAmp;
      root.rotation.y = THREE.MathUtils.damp(root.rotation.y, targetRotY, 2.6, dt);
      root.rotation.x = THREE.MathUtils.damp(root.rotation.x, targetRotX, 2.6, dt);
    }

    root.updateMatrixWorld();
    const halfW = size.width * 0.5;
    const halfH = size.height * 0.5;
    const isNarrow = size.width < 640;
    const marginX = 6;
    const marginY = 6;
    const isFocused = activeCategory !== "all";

    let coreScreenX = halfW;
    let coreScreenY = halfH;

    // 1. Measure DOM label widths only when viewport breakpoint changes (0 layout thrash per frame)
    const bucket: "sm" | "lg" = isNarrow ? "sm" : "lg";
    const needsMeasure = measuredBucketRef.current !== bucket;
    if (needsMeasure) {
      let measuredAll = true;
      for (let i = 0; i < projectedBuffer.length; i++) {
        const item = projectedBuffer[i];
        const el = labelRefs.current[item.id];
        if (el && el.offsetWidth > 0) {
          item.w = el.offsetWidth;
          item.h = el.offsetHeight;
        } else {
          measuredAll = false;
        }
      }
      if (measuredAll) measuredBucketRef.current = bucket;
    }

    // Project 3D anchors into container screen space
    for (let i = 0; i < projectedBuffer.length; i++) {
      const item = projectedBuffer[i];
      const obj = nodeMapRef.current.get(item.id);
      if (!obj) {
        item.isVisible = false;
        item.opacity = 0;
        continue;
      }

      obj.getWorldPosition(TEMP_WORLD);
      TEMP_NDC.copy(TEMP_WORLD).project(camera);

      // Behind camera check
      if (TEMP_NDC.z < -1 || TEMP_NDC.z > 1) {
        item.isVisible = false;
        item.opacity = 0;
        continue;
      }

      const sx = TEMP_NDC.x * halfW + halfW;
      const sy = -TEMP_NDC.y * halfH + halfH;

      item.sx = sx;
      item.sy = sy;
      item.depth = TEMP_NDC.z;

      const edgeFadeX = Math.min(
        1,
        Math.max(0, Math.min(sx, size.width - sx) / marginX)
      );
      const edgeFadeY = Math.min(
        1,
        Math.max(0, Math.min(sy, size.height - sy) / marginY)
      );
      const edgeFade = Math.min(edgeFadeX, edgeFadeY);
      const depthFade = THREE.MathUtils.clamp(1.06 - TEMP_NDC.z * 0.22, 0.78, 1);

      if (item.id === "core::REYAAN") {
        coreScreenX = sx;
        coreScreenY = sy;
        item.sy += isNarrow ? 30 : 40;
        item.isVisible = animProgressRef.current.core > 0.25;
        item.opacity =
          animProgressRef.current.core * (isFocused ? 0.55 : 0.96);
      } else if (item.isClusterLabel) {
        const catId = item.id.slice(5);
        const idx = layout.clusters.findIndex((c) => c.id === catId);
        const reveal = animProgressRef.current.planets[idx] ?? 1;
        const catActive = activeCategory === catId || hoveredCategory === catId;
        const dimmed = isFocused && activeCategory !== catId;
        item.sy -= isNarrow ? 16 : 26;
        item.isVisible = reveal > 0.25 && edgeFade > 0.05;
        item.opacity =
          reveal *
          edgeFade *
          depthFade *
          (catActive ? 1 : dimmed ? 0.24 : 0.94);
      } else if (item.isSatellite) {
        const sat = satConfigByNodeId.get(item.id);
        if (!sat) {
          item.isVisible = false;
          item.opacity = 0;
          continue;
        }
        const clusterIdx = layout.clusters.findIndex(
          (c) => c.id === sat.categoryId
        );
        const reveal = animProgressRef.current.satellites[clusterIdx] ?? 1;
        const satId = sat.id;
        const shouldShow =
          showAllLabels ||
          selectedTechId === satId ||
          hoveredTechId === satId ||
          activeCategory === sat.categoryId ||
          hoveredCategory === sat.categoryId;

        item.sy -= 14;
        item.isVisible = shouldShow && reveal > 0.3 && edgeFade > 0.05;
        const dimmed = isFocused && activeCategory !== sat.categoryId;
        item.opacity = item.isVisible
          ? reveal * edgeFade * depthFade * (dimmed ? 0.22 : 1)
          : 0;
      }
    }

    // 2. Core sphere exclusion zone so no category or satellite label covers REYAAN
    const coreExclX = isNarrow ? 54 : 84;
    const coreExclY = isNarrow ? 42 : 62;
    for (let i = 0; i < projectedBuffer.length; i++) {
      const item = projectedBuffer[i];
      if (!item.isVisible || item.id === "core::REYAAN") continue;
      const dx = item.sx - coreScreenX;
      const dy = item.sy - coreScreenY;
      const normDistSq =
        (dx * dx) / (coreExclX * coreExclX) + (dy * dy) / (coreExclY * coreExclY);
      if (normDistSq < 1 && normDistSq > 0.0001) {
        const factor = 1 / Math.sqrt(normDistSq);
        item.sx = coreScreenX + dx * factor;
        item.sy = coreScreenY + dy * factor;
      }
    }

    // 3. Multi-pass width-aware 2D separation across all visible labels + clamping
    const topSafeY = isNarrow ? 66 : 62;
    const botSafeY = size.height - (isNarrow ? 34 : 18);

    for (let pass = 0; pass < 5; pass++) {
      for (let i = 0; i < projectedBuffer.length; i++) {
        const a = projectedBuffer[i];
        if (!a.isVisible) continue;

        for (let j = i + 1; j < projectedBuffer.length; j++) {
          const b = projectedBuffer[j];
          if (!b.isVisible) continue;
          if (a.id === "core::REYAAN" && b.id === "core::REYAAN") continue;

          const minW = (a.w + b.w) * 0.5 + (isNarrow ? 6 : 10);
          const minH = (a.h + b.h) * 0.5 + (isNarrow ? 4 : 6);

          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const absDx = Math.abs(dx);
          const absDy = Math.abs(dy);

          if (absDx < minW && absDy < minH) {
            const overlapY = minH - absDy;
            const overlapX = minW - absDx;
            let wA = a.isClusterLabel && !b.isClusterLabel ? 0.25 : 0.5;
            let wB = 1 - wA;
            if (a.id === "core::REYAAN") {
              wA = 0;
              wB = 1;
            } else if (b.id === "core::REYAAN") {
              wA = 1;
              wB = 0;
            }

            if (overlapY <= overlapX * 0.65) {
              const signY = dy >= 0 ? 1 : -1;
              a.sy += signY * overlapY * wA;
              b.sy -= signY * overlapY * wB;
            } else {
              const signX = dx >= 0 ? 1 : -1;
              a.sx += signX * overlapX * 0.45 * wA;
              b.sx -= signX * overlapX * 0.45 * wB;
              const signY = dy >= 0 ? 1 : -1;
              a.sy += signY * overlapY * 0.3 * wA;
              b.sy -= signY * overlapY * 0.3 * wB;
            }
          }
        }

        if (a.id !== "core::REYAAN") {
          const halfLabelW = a.w * 0.5 + 8;
          a.sx = THREE.MathUtils.clamp(
            a.sx,
            halfLabelW,
            Math.max(halfLabelW, size.width - halfLabelW)
          );
          a.sy = THREE.MathUtils.clamp(
            a.sy,
            topSafeY + a.h,
            Math.max(topSafeY + a.h, botSafeY)
          );
        }
      }
    }

    // 4. Batch DOM style writes, skipping unchanged or already-hidden pills
    for (let i = 0; i < projectedBuffer.length; i++) {
      const item = projectedBuffer[i];
      const el = labelRefs.current[item.id];
      if (!el) continue;

      if (!item.isVisible || item.opacity <= 0.02) {
        if (!item.wasHidden) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          item.wasHidden = true;
          item.lastStyleKey = "";
        }
        continue;
      }

      const halfLabelW = item.w * 0.5 + 6;
      const clampedX = THREE.MathUtils.clamp(
        item.sx,
        halfLabelW,
        Math.max(halfLabelW, size.width - halfLabelW)
      );
      const clampedY = THREE.MathUtils.clamp(
        item.sy,
        item.id === "core::REYAAN" ? 30 : topSafeY + item.h,
        Math.max(30, size.height - 10)
      );

      if (item.wasHidden || (item.smoothSx === 0 && item.smoothSy === 0)) {
        item.smoothSx = clampedX;
        item.smoothSy = clampedY;
      } else {
        item.smoothSx = THREE.MathUtils.damp(item.smoothSx, clampedX, 18, dt);
        item.smoothSy = THREE.MathUtils.damp(item.smoothSy, clampedY, 18, dt);
      }

      const depthScale =
        item.id === "core::REYAAN"
          ? 1
          : THREE.MathUtils.clamp(1.02 - item.depth * 0.09, 0.9, 1.02);

      const rx = item.smoothSx.toFixed(1);
      const ry = item.smoothSy.toFixed(1);
      const rs = depthScale.toFixed(3);
      const ro = item.opacity.toFixed(2);
      const rz = String(Math.max(1, Math.round((1 - item.depth) * 40)));
      const nextKey = `${rx}|${ry}|${rs}|${ro}|${rz}`;

      if (item.wasHidden) {
        el.style.pointerEvents = "auto";
        item.wasHidden = false;
      }
      if (item.lastStyleKey !== nextKey) {
        el.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -100%) scale(${rs})`;
        el.style.opacity = ro;
        el.style.zIndex = rz;
        item.lastStyleKey = nextKey;
      }
    }
  });

  return (
    <>
      <color attach="background" args={[UNIVERSE_PALETTE.background]} />
      <fog ref={fogRef} attach="fog" args={[UNIVERSE_PALETTE.background, 28, 66]} />

      {/* Local Procedural Studio Reflections (zero external HDRI requests) */}
      <Environment resolution={quality === "high" ? 256 : 128} frames={1}>
        <Lightformer
          form="rect"
          intensity={3.2}
          color={UNIVERSE_PALETTE.champagne}
          scale={[10, 4, 1]}
          position={[6, 7, 5]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#6C8BA6"
          scale={[10, 5, 1]}
          position={[-8, 3, -2]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.2}
          color={UNIVERSE_PALETTE.primaryGold}
          scale={[6, 6, 1]}
          position={[0, -6, 2]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.8}
          color={UNIVERSE_PALETTE.secondaryMetallic}
          scale={[12, 3, 1]}
          position={[0, 2, -10]}
          target={[0, 0, 0]}
        />
      </Environment>

      {/* Cinematic Directional + Ambient Illumination */}
      <ambientLight color="#C8D4DF" intensity={0.3} />
      <directionalLight
        color="#FFF3DB"
        intensity={2.1}
        position={[7, 9, 8]}
        castShadow={quality === "high"}
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight
        color="#7C9CB5"
        intensity={0.85}
        position={[-8, -3, -6]}
      />

      <group ref={universeRootRef}>
        <CentralCore
          glowTexture={glowTexture}
          metalMap={metalMap}
          quality={quality}
          reducedMotion={reducedMotion}
          isDimmed={activeCategory !== "all"}
          animProgressRef={animProgressRef}
          onSelectCore={onResetUniverse}
          registerNode={registerNode}
        />

        {layout.clusters.map((cluster) => (
          <OrbitalCluster
            key={cluster.id}
            cluster={cluster}
            glowTexture={glowTexture}
            metalMap={metalMap}
            quality={quality}
            reducedMotion={reducedMotion}
            activeCategory={activeCategory}
            hoveredCategory={hoveredCategory}
            hoveredTechId={hoveredTechId}
            selectedTechId={selectedTechId}
            animProgressRef={animProgressRef}
            nodeMapRef={nodeMapRef}
            onHoverCategory={onHoverCategory}
            onSelectCategory={onSelectCategory}
            onHoverTech={onHoverTech}
            onSelectTech={onSelectTech}
          />
        ))}

        <ConnectionLines
          layout={layout}
          universeRootRef={universeRootRef}
          nodeMapRef={nodeMapRef}
          quality={quality}
          reducedMotion={reducedMotion}
          activeCategory={activeCategory}
          hoveredCategory={hoveredCategory}
          hoveredTechId={hoveredTechId}
          selectedTechId={selectedTechId}
          animProgressRef={animProgressRef}
        />

        <UniverseParticles
          layout={layout}
          universeRootRef={universeRootRef}
          nodeMapRef={nodeMapRef}
          glowTexture={glowTexture}
          quality={quality}
          reducedMotion={reducedMotion}
          activeCategory={activeCategory}
          hoveredCategory={hoveredCategory}
          animProgressRef={animProgressRef}
        />
      </group>

      <CameraRig
        activeCategory={activeCategory}
        resetNonce={resetNonce}
        zoomCommand={zoomCommand}
        reducedMotion={reducedMotion}
        universeRootRef={universeRootRef}
        nodeMapRef={nodeMapRef}
        onUserInteractChange={(interacting) => {
          isUserOrbitingRef.current = interacting;
        }}
      />
    </>
  );
}
