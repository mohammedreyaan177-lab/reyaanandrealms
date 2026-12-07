"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Minus,
  Plus,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import { CATEGORY_SUMMARIES, TECH_DETAILS } from "@/data/skills";
import { DiamondMark } from "@/components/ui/Ornaments";
import type {
  ProjectedLabelRefMap,
  RenderQuality,
  SatelliteConfig,
  SelectedTechState,
  UniverseLayoutData,
} from "./types";

interface UniverseHudProps {
  layout: UniverseLayoutData;
  activeCategory: string;
  hoveredCategory: string | null;
  selectedTech: SelectedTechState;
  hoveredTech: SatelliteConfig | null;
  showAllLabels: boolean;
  showInfoCard: boolean;
  quality: RenderQuality;
  reducedMotion: boolean;
  labelRefs: React.MutableRefObject<ProjectedLabelRefMap>;
  onSelectCategory: (categoryId: string) => void;
  onHoverCategory: (categoryId: string | null) => void;
  onSelectTech: (sat: SatelliteConfig) => void;
  onResetUniverse: () => void;
  onZoom: (dir: 1 | -1) => void;
  onToggleLabels: () => void;
  onToggleQuality: () => void;
  onToggleInfoCard: (visible: boolean) => void;
}

export function UniverseHud({
  layout,
  activeCategory,
  hoveredCategory,
  selectedTech,
  hoveredTech,
  showAllLabels,
  showInfoCard,
  quality,
  reducedMotion,
  labelRefs,
  onSelectCategory,
  onHoverCategory,
  onSelectTech,
  onResetUniverse,
  onZoom,
  onToggleLabels,
  onToggleQuality,
  onToggleInfoCard,
}: UniverseHudProps) {
  const activeCluster = layout.clusters.find((c) => c.id === activeCategory);
  const inspectedTech = hoveredTech
    ? {
        label: hoveredTech.label,
        categoryId: hoveredTech.categoryId,
        category: hoveredTech.categoryName,
      }
    : selectedTech;

  const techDetail = TECH_DETAILS[inspectedTech.label];
  const categorySummary = CATEGORY_SUMMARIES[inspectedTech.categoryId];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      {/* Projected 3D Labels Layer (clipped cleanly within container bounds) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Core REYAAN label */}
        <button
          ref={(el) => {
            labelRefs.current["core::REYAAN"] = el;
          }}
          type="button"
          onClick={onResetUniverse}
          aria-label="REYAAN Core — Return to complete universe"
          style={{ opacity: 0, left: 0, top: 0 }}
          className="absolute cursor-pointer rounded-sm border border-[#D6BD8A]/55 bg-[#151B20]/88 px-2.5 py-0.5 font-display text-[10px] font-bold tracking-[0.2em] text-[#F3F0E8] uppercase shadow-[0_6px_18px_rgba(0,0,0,0.45)] backdrop-blur-xs transition-colors hover:border-[#E8D7AF] hover:text-[#E8D7AF] focus-visible:outline-2 focus-visible:outline-[#E8D7AF] sm:px-3 sm:py-1 sm:text-[11px]"
        >
          REYAAN
        </button>

        {/* 8 Category Planet Labels with subtle connecting stems */}
        {layout.clusters.map((cluster) => {
          const active =
            activeCategory === cluster.id || hoveredCategory === cluster.id;
          return (
            <button
              key={`label-cat-${cluster.id}`}
              ref={(el) => {
                labelRefs.current[`cat::${cluster.id}`] = el;
              }}
              type="button"
              onClick={() => onSelectCategory(cluster.id)}
              onMouseEnter={() => onHoverCategory(cluster.id)}
              onMouseLeave={() => onHoverCategory(null)}
              aria-label={`Focus ${cluster.category} orbital cluster (${cluster.satellites.length} technologies)`}
              style={{ opacity: 0, left: 0, top: 0 }}
              className="group absolute flex cursor-pointer flex-col items-center focus-visible:outline-none"
            >
              <span
                className={`inline-flex items-center gap-1 rounded-sm border px-1.5 py-0.5 font-mono text-[8.5px] font-bold tracking-[0.06em] whitespace-nowrap uppercase shadow-[0_4px_14px_rgba(0,0,0,0.5)] backdrop-blur-xs transition-colors group-focus-visible:outline-2 group-focus-visible:outline-[#E8D7AF] sm:gap-1.5 sm:px-2.5 sm:text-[10px] sm:tracking-[0.12em] ${
                  active
                    ? "border-[#E8D7AF] bg-[#1C242C]/95 text-[#F3F0E8]"
                    : "border-[#D6BD8A]/35 bg-[#151B20]/84 text-[#E8D7AF] group-hover:border-[#E8D7AF]/80"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-1 w-1 rounded-full sm:h-1.5 sm:w-1.5 ${
                    active ? "bg-[#F3F0E8]" : "bg-[#D6BD8A]"
                  }`}
                />
                <span>{cluster.category}</span>
              </span>
              <span
                aria-hidden="true"
                className={`h-1.5 w-px transition-colors sm:h-2 ${
                  active ? "bg-[#E8D7AF]/85" : "bg-[#D6BD8A]/45"
                }`}
              />
            </button>
          );
        })}

        {/* 27 Technology Satellite Labels */}
        {layout.allSatellites.map((sat) => {
          const isSelected = selectedTech.label === sat.label;
          const isHovered = hoveredTech?.id === sat.id;
          return (
            <button
              key={`label-sat-${sat.id}`}
              ref={(el) => {
                labelRefs.current[`sat::${sat.id}`] = el;
              }}
              type="button"
              onClick={() => onSelectTech(sat)}
              aria-label={`Inspect ${sat.label} in ${sat.categoryName}`}
              style={{ opacity: 0, left: 0, top: 0 }}
              className={`absolute cursor-pointer rounded-sm border px-1.5 py-0.5 font-sans text-[10px] font-semibold tracking-wide whitespace-nowrap shadow-[0_4px_12px_rgba(0,0,0,0.55)] backdrop-blur-xs transition-colors focus-visible:outline-2 focus-visible:outline-[#E8D7AF] sm:px-2 sm:text-[11px] ${
                isSelected || isHovered
                  ? "border-[#F3F0E8]/85 bg-[#202A33]/95 text-[#F3F0E8]"
                  : "border-[#D6BD8A]/30 bg-[#151B20]/84 text-[#E8D7AF]"
              }`}
            >
              {sat.label}
            </button>
          );
        })}
      </div>

      {/* Unified Non-Overlapping Top Bar (Status/Return + Controls) */}
      <div className="pointer-events-none absolute inset-x-3 top-3 z-30 flex items-center justify-between gap-2 sm:inset-x-4 sm:top-4">
        <div className="pointer-events-auto flex min-w-0 items-center gap-1.5 sm:gap-2">
          <div className="inline-flex min-w-0 items-center gap-1.5 rounded-sm border border-[#D6BD8A]/30 bg-[#151B20]/88 px-2 py-1 font-mono text-[9.5px] tracking-[0.12em] text-[#E8D7AF] uppercase backdrop-blur-sm sm:gap-2 sm:px-3 sm:py-1.5 sm:text-[11px] sm:tracking-[0.16em]">
            <DiamondMark className="h-2 w-2 shrink-0 text-[#D6BD8A] sm:h-2.5" />
            <span className="truncate sm:hidden">
              {activeCluster
                ? activeCluster.category
                : `${layout.clusters.length} Clusters · ${layout.allSatellites.length}`}
            </span>
            <span className="hidden sm:inline">
              {activeCluster
                ? `${activeCluster.category} · ${activeCluster.satellites.length} Nodes`
                : `Skill Universe · ${layout.clusters.length} Clusters · ${layout.allSatellites.length} Nodes`}
            </span>
          </div>

          {activeCategory !== "all" && (
            <button
              type="button"
              onClick={onResetUniverse}
              className="inline-flex h-7 shrink-0 cursor-pointer items-center gap-1 rounded-sm border border-[#E8D7AF]/70 bg-[#D6BD8A] px-2 font-mono text-[9.5px] font-bold tracking-[0.1em] text-[#151B20] uppercase shadow-md transition-colors hover:bg-[#E8D7AF] focus-visible:outline-2 focus-visible:outline-[#F3F0E8] sm:h-8 sm:gap-1.5 sm:px-3 sm:text-[11px] sm:tracking-[0.12em]"
            >
              <ArrowLeft className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              <span>Universe</span>
            </button>
          )}
        </div>

        <div className="pointer-events-auto flex shrink-0 items-center gap-1 sm:gap-1.5">
          <button
            type="button"
            onClick={onToggleLabels}
            aria-pressed={showAllLabels}
            title={showAllLabels ? "Show focused labels only" : "Show all satellite labels"}
            aria-label={showAllLabels ? "Switch to smart labels" : "Show all satellite labels"}
            className={`inline-flex h-7 cursor-pointer items-center gap-1 rounded-sm border px-2 font-mono text-[10px] font-bold tracking-[0.1em] uppercase backdrop-blur-sm transition-colors sm:h-8 sm:gap-1.5 sm:px-2.5 sm:tracking-[0.12em] ${
              showAllLabels
                ? "border-[#E8D7AF] bg-[#D6BD8A]/20 text-[#F3F0E8]"
                : "border-[#D6BD8A]/30 bg-[#151B20]/88 text-[#E8D7AF] hover:border-[#E8D7AF]/70"
            }`}
          >
            {showAllLabels ? (
              <Eye className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            ) : (
              <EyeOff className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            )}
            <span className="hidden sm:inline">
              {showAllLabels ? "All Tags" : "Smart Tags"}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleQuality}
            aria-pressed={quality === "eco"}
            title={quality === "high" ? "Switch to Eco rendering mode" : "Switch to High detail mode"}
            aria-label={quality === "high" ? "Enable low-power Eco mode" : "Enable High detail mode"}
            className={`hidden h-7 cursor-pointer items-center gap-1 rounded-sm border px-2 font-mono text-[10px] font-bold tracking-[0.12em] uppercase backdrop-blur-sm transition-colors sm:inline-flex sm:h-8 sm:px-2.5 ${
              quality === "eco"
                ? "border-[#E8D7AF]/60 bg-[#D6BD8A]/18 text-[#F3F0E8]"
                : "border-[#D6BD8A]/30 bg-[#151B20]/88 text-[#E8D7AF] hover:border-[#E8D7AF]/70"
            }`}
          >
            <Sparkles className="h-3 w-3" />
            <span className="hidden md:inline">{quality === "high" ? "HD" : "Eco"}</span>
          </button>

          <div className="flex items-center overflow-hidden rounded-sm border border-[#D6BD8A]/30 bg-[#151B20]/88 backdrop-blur-sm">
            <button
              type="button"
              onClick={() => onZoom(1)}
              aria-label="Zoom in 3D universe"
              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center text-[#E8D7AF] transition-colors hover:bg-[#D6BD8A]/15 hover:text-[#F3F0E8] sm:h-8 sm:w-8"
            >
              <Plus className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onZoom(-1)}
              aria-label="Zoom out 3D universe"
              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center border-l border-[#D6BD8A]/20 text-[#E8D7AF] transition-colors hover:bg-[#D6BD8A]/15 hover:text-[#F3F0E8] sm:h-8 sm:w-8"
            >
              <Minus className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            </button>
            <button
              type="button"
              onClick={onResetUniverse}
              aria-label="Reset camera and view complete universe"
              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center border-l border-[#D6BD8A]/20 text-[#E8D7AF] transition-colors hover:bg-[#D6BD8A]/15 hover:text-[#F3F0E8] sm:h-8 sm:w-8"
            >
              <RotateCcw className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom-Left Compact Floating Technology Info Panel (collapsed by default in overview) */}
      <div className="pointer-events-auto absolute bottom-3 left-3 z-30 max-w-[calc(100%-1.5rem)] sm:bottom-4 sm:left-4 sm:max-w-[252px]">
        <AnimatePresence mode="wait">
          {showInfoCard || hoveredTech !== null ? (
            <motion.div
              key={inspectedTech.label}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.98 }}
              transition={{ duration: reducedMotion ? 0 : 0.18, ease: "easeOut" }}
              className="rounded-sm border border-[#D6BD8A]/40 bg-[#151B20]/90 p-2.5 text-[#F3F0E8] shadow-[0_12px_28px_rgba(0,0,0,0.52)] backdrop-blur-md"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-mono text-[9px] font-bold tracking-[0.16em] text-[#D6BD8A] uppercase">
                    {inspectedTech.category}
                  </p>
                  <h3 className="truncate font-display text-sm font-bold tracking-wide text-[#F3F0E8] sm:text-base">
                    {inspectedTech.label}
                  </h3>
                </div>
                {showInfoCard && (
                  <button
                    type="button"
                    onClick={() => onToggleInfoCard(false)}
                    aria-label="Close technology panel"
                    className="inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-sm text-[#A99469] transition-colors hover:bg-white/10 hover:text-[#F3F0E8]"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>

              <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-[#F3F0E8]/82">
                {techDetail?.role ?? categorySummary}
              </p>

              {techDetail?.capabilities && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {techDetail.capabilities.slice(0, 2).map((cap) => (
                    <span
                      key={cap}
                      className="rounded-xs border border-[#D6BD8A]/25 bg-[#1D252D] px-1.5 py-0.5 font-mono text-[9px] text-[#E8D7AF]"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
              )}

              {activeCategory !== inspectedTech.categoryId && (
                <button
                  type="button"
                  onClick={() => onSelectCategory(inspectedTech.categoryId)}
                  className="mt-2 inline-flex cursor-pointer items-center gap-1 font-mono text-[9px] font-bold tracking-[0.12em] text-[#D6BD8A] uppercase underline underline-offset-4 hover:text-[#F3F0E8]"
                >
                  <span>Focus {inspectedTech.category}</span>
                </button>
              )}
            </motion.div>
          ) : (
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.16 }}
              onClick={() => onToggleInfoCard(true)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[#D6BD8A]/35 bg-[#151B20]/86 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#E8D7AF] shadow-md backdrop-blur-sm transition-colors hover:border-[#E8D7AF] hover:text-[#F3F0E8]"
            >
              <DiamondMark className="h-2 w-2 text-[#D6BD8A]" />
              <span>
                {inspectedTech.label} · {inspectedTech.category}
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom-Right Subtle Spatial Controls Hint */}
      <div className="pointer-events-none absolute right-4 bottom-4 z-20 hidden rounded-sm border border-[#D6BD8A]/20 bg-[#151B20]/70 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-[#A99469] uppercase backdrop-blur-xs md:block">
        Drag to orbit · Click planet or node
      </div>
    </div>
  );
}
