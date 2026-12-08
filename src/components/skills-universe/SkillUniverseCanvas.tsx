"use client";

import { Component, type ReactNode, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { SkillUniverseScene } from "./SkillUniverseScene";
import { UniverseHud } from "./UniverseHud";
import {
  type ProjectedLabelRefMap,
  type RenderQuality,
  type SatelliteConfig,
  type SelectedTechState,
  type UniverseLayoutData,
} from "./types";

interface SkillUniverseCanvasProps {
  layout: UniverseLayoutData;
  activeCategory: string;
  selectedTech: SelectedTechState;
  onSelectCategory: (categoryId: string) => void;
  onSelectTech: (tech: SelectedTechState) => void;
  onResetUniverse: () => void;
}

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function AccessibleFallbackGrid({
  layout,
  activeCategory,
  selectedTech,
  onSelectCategory,
  onSelectTech,
}: {
  layout: UniverseLayoutData;
  activeCategory: string;
  selectedTech: SelectedTechState;
  onSelectCategory: (id: string) => void;
  onSelectTech: (tech: SelectedTechState) => void;
}) {
  return (
    <div className="flex h-full flex-col justify-between overflow-y-auto p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D6BD8A]/20 pb-4">
        <div>
          <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#D6BD8A] uppercase">
            REYAAN · Systems Constellation
          </p>
          <p className="mt-1 text-xs text-[#F3F0E8]/75">
            Interactive category and technology index
          </p>
        </div>
      </div>
      <div className="my-auto grid grid-cols-1 gap-3 py-4 sm:grid-cols-2 lg:grid-cols-4">
        {layout.clusters.map((cat) => {
          const isCatActive = activeCategory === cat.id;
          return (
            <div
              key={cat.id}
              className={`rounded-sm border p-3.5 transition-colors ${
                isCatActive
                  ? "border-[#E8D7AF] bg-[#1D262F]"
                  : "border-[#D6BD8A]/25 bg-[#182027]/80"
              }`}
            >
              <button
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className="cursor-pointer font-mono text-[11px] font-bold tracking-[0.14em] text-[#E8D7AF] uppercase hover:text-[#F3F0E8]"
              >
                {cat.category}
              </button>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {cat.satellites.map((sat) => {
                  const active = selectedTech.label === sat.label;
                  return (
                    <button
                      key={sat.id}
                      type="button"
                      onClick={() =>
                        onSelectTech({
                          label: sat.label,
                          categoryId: sat.categoryId,
                          category: sat.categoryName,
                        })
                      }
                      className={`cursor-pointer rounded-xs px-2 py-0.5 text-xs transition-colors ${
                        active
                          ? "bg-[#D6BD8A] font-semibold text-[#151B20]"
                          : "bg-[#222C35] text-[#F3F0E8]/85 hover:bg-[#2C3844]"
                      }`}
                    >
                      {sat.label}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function SkillUniverseCanvas({
  layout,
  activeCategory,
  selectedTech,
  onSelectCategory,
  onSelectTech,
  onResetUniverse,
}: SkillUniverseCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<ProjectedLabelRefMap>({});

  const [webglSupported, setWebglSupported] = useState<boolean | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [quality, setQuality] = useState<RenderQuality>("high");
  const [isInView, setIsInView] = useState(true);
  const [tabHidden, setTabHidden] = useState(false);

  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [hoveredTech, setHoveredTech] = useState<SatelliteConfig | null>(null);
  const [showAllLabels, setShowAllLabels] = useState(false);
  const [showInfoCard, setShowInfoCard] = useState(false);
  const [hasExplicitTechSelection, setHasExplicitTechSelection] = useState(false);
  const isInitialTechRenderRef = useRef(true);
  const [resetNonce, setResetNonce] = useState(0);
  const [zoomCommand, setZoomCommand] = useState<{
    dir: 1 | -1;
    nonce: number;
  } | null>(null);

  // Detect WebGL support, reduced-motion preference, and device power profile
  useEffect(() => {
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(motionMq.matches);
    const onMotionChange = (e: MediaQueryListEvent) =>
      setReducedMotion(e.matches);
    motionMq.addEventListener("change", onMotionChange);

    const lowPowerDevice =
      window.innerWidth < 768 ||
      (typeof navigator.hardwareConcurrency === "number" &&
        navigator.hardwareConcurrency <= 4);
    if (lowPowerDevice) {
      setQuality("eco");
    }

    const onVisibilityChange = () => setTabHidden(document.hidden);
    setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibilityChange);

    try {
      const probe = document.createElement("canvas");
      const gl =
        probe.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
        probe.getContext("webgl", { failIfMajorPerformanceCaveat: false });
      setWebglSupported(Boolean(gl));
    } catch {
      setWebglSupported(false);
    }

    return () => {
      motionMq.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  // Pause 3D render loop when scrolled off-screen to conserve battery & GPU
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setIsInView(entry.isIntersecting);
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Escape key returns to complete universe
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && activeCategory !== "all") {
        onResetUniverse();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeCategory, onResetUniverse]);

  useEffect(() => {
    if (isInitialTechRenderRef.current) {
      isInitialTechRenderRef.current = false;
      return;
    }
    setHasExplicitTechSelection(true);
  }, [selectedTech.categoryId, selectedTech.label]);

  const handleSelectTechSatellite = (sat: SatelliteConfig) => {
    onSelectTech({
      label: sat.label,
      categoryId: sat.categoryId,
      category: sat.categoryName,
    });
    setHasExplicitTechSelection(true);
    setShowInfoCard(true);
  };

  const handleReset = () => {
    setHoveredCategory(null);
    setHoveredTech(null);
    setShowInfoCard(false);
    setHasExplicitTechSelection(false);
    setResetNonce((n) => n + 1);
    onResetUniverse();
  };

  const handleZoom = (dir: 1 | -1) => {
    setZoomCommand((prev) => ({ dir, nonce: (prev?.nonce ?? 0) + 1 }));
  };

  const selectedTechId = `${selectedTech.categoryId}::${selectedTech.label}`;

  const fallbackNode = (
    <AccessibleFallbackGrid
      layout={layout}
      activeCategory={activeCategory}
      selectedTech={selectedTech}
      onSelectCategory={onSelectCategory}
      onSelectTech={onSelectTech}
    />
  );

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label="Interactive 3D Skill Universe for Mohammed Reyaan"
      className="relative h-[390px] w-full overflow-hidden border border-[#22201d]/25 bg-[#151B20] text-[#F3F0E8] shadow-[0_20px_50px_-20px_rgba(12,16,20,0.7)] min-[420px]:h-[450px] sm:h-[540px] lg:h-[620px]"
    >
      {/* Subtle radial atmosphere vignette matching #151B20 palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(214,189,138,0.06)_0%,rgba(21,27,32,0)_55%,rgba(11,15,18,0.55)_100%)]"
      />

      {webglSupported === false ? (
        fallbackNode
      ) : webglSupported === true ? (
        <WebGLErrorBoundary fallback={fallbackNode}>
          <Canvas
            shadows={quality === "high" ? "soft" : false}
            dpr={quality === "high" ? [1, 1.5] : [1, 1.15]}
            frameloop={
              tabHidden ? "never" : isInView ? (reducedMotion ? "demand" : "always") : "demand"
            }
            camera={{ position: [0, 11.4, 22.8], fov: 38, near: 0.1, far: 160 }}
            gl={{
              antialias: quality === "high",
              alpha: false,
              powerPreference: quality === "eco" ? "low-power" : "high-performance",
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.08,
            }}
            onPointerMissed={() => {
              if (activeCategory !== "all") {
                handleReset();
              }
            }}
            className="h-full w-full touch-pan-y"
          >
            <SkillUniverseScene
              layout={layout}
              quality={quality}
              reducedMotion={reducedMotion}
              isInView={isInView}
              activeCategory={activeCategory}
              hoveredCategory={hoveredCategory}
              hoveredTechId={hoveredTech?.id ?? null}
              selectedTechId={hasExplicitTechSelection ? selectedTechId : null}
              showAllLabels={showAllLabels}
              resetNonce={resetNonce}
              zoomCommand={zoomCommand}
              labelRefs={labelRefs}
              onHoverCategory={setHoveredCategory}
              onSelectCategory={(catId) =>
                onSelectCategory(activeCategory === catId ? "all" : catId)
              }
              onHoverTech={setHoveredTech}
              onSelectTech={handleSelectTechSatellite}
              onResetUniverse={handleReset}
            />
          </Canvas>

          <UniverseHud
            layout={layout}
            activeCategory={activeCategory}
            hoveredCategory={hoveredCategory}
            selectedTech={selectedTech}
            hoveredTech={hoveredTech}
            showAllLabels={showAllLabels}
            showInfoCard={showInfoCard}
            quality={quality}
            reducedMotion={reducedMotion}
            labelRefs={labelRefs}
            onSelectCategory={(catId) =>
              onSelectCategory(activeCategory === catId ? "all" : catId)
            }
            onHoverCategory={setHoveredCategory}
            onSelectTech={handleSelectTechSatellite}
            onResetUniverse={handleReset}
            onZoom={handleZoom}
            onToggleLabels={() => setShowAllLabels((v) => !v)}
            onToggleQuality={() =>
              setQuality((q) => (q === "high" ? "eco" : "high"))
            }
            onToggleInfoCard={setShowInfoCard}
          />
        </WebGLErrorBoundary>
      ) : (
        <div className="flex h-full items-center justify-center">
          <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.18em] text-[#D6BD8A] uppercase">
            <span className="h-2 w-2 rounded-full bg-[#D6BD8A]" />
            <span>Initializing Skill Universe…</span>
          </div>
        </div>
      )}
    </div>
  );
}
