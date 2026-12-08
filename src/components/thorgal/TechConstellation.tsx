"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import {
  CATEGORY_SUMMARIES,
  TECH_CONSTELLATION,
  TECH_DETAILS,
} from "@/data/skills";
import { DiamondMark } from "@/components/ui/Ornaments";
import { buildUniverseLayout } from "@/components/skills-universe/universeLayout";
import type { SelectedTechState } from "@/components/skills-universe/types";

const SkillUniverseCanvas = dynamic(
  () =>
    import("@/components/skills-universe/SkillUniverseCanvas").then(
      (mod) => mod.SkillUniverseCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[390px] w-full items-center justify-center overflow-hidden border border-[#22201d]/25 bg-[#151B20] text-[#D6BD8A] shadow-lg min-[420px]:h-[450px] sm:h-[540px] lg:h-[620px]">
        <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.18em] uppercase">
          <span className="h-2 w-2 rounded-full bg-[#D6BD8A]" />
          <span>Loading 3D Skill Universe…</span>
        </div>
      </div>
    ),
  }
);

/**
 * Interactive 3D Planetary Skill Universe + synchronized Sword-Crossed Category Bar
 * and accessible Selected Node Inspection Bar, constrained cleanly inside the
 * existing Bastion skills container.
 */
export function TechConstellation() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedTech, setSelectedTech] = useState<SelectedTechState>({
    label: "Express.js",
    categoryId: "backend",
    category: "Backend",
  });

  const universeLayout = useMemo(
    () => buildUniverseLayout(TECH_CONSTELLATION),
    []
  );

  const activeCategoryObj = TECH_CONSTELLATION.find(
    (c) => c.id === activeCategory
  );

  const handleSelectCategory = (categoryId: string) => {
    setActiveCategory(categoryId);
    if (categoryId !== "all") {
      const cat = TECH_CONSTELLATION.find((c) => c.id === categoryId);
      if (cat && selectedTech.categoryId !== cat.id && cat.items.length > 0) {
        setSelectedTech({
          label: cat.items[0],
          categoryId: cat.id,
          category: cat.category,
        });
      }
    }
  };

  const handleResetUniverse = () => {
    setActiveCategory("all");
  };

  const techDetail = TECH_DETAILS[selectedTech.label];
  const categorySummary = CATEGORY_SUMMARIES[selectedTech.categoryId];

  return (
    <div className="space-y-6">
      {/* Constrained 3D Planetary Skill Universe Container */}
      <SkillUniverseCanvas
        layout={universeLayout}
        activeCategory={activeCategory}
        selectedTech={selectedTech}
        onSelectCategory={handleSelectCategory}
        onSelectTech={setSelectedTech}
        onResetUniverse={handleResetUniverse}
      />

      {/* Sword-Crossed Category Filter Bar */}
      <div className="relative flex items-center justify-center py-2">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-1/2 -z-10 h-px -translate-y-1/2 bg-[#22201d]/20"
        />
        <div className="flex flex-wrap justify-center gap-2 bg-[#efeeed] px-4">
          <button
            type="button"
            onClick={handleResetUniverse}
            aria-pressed={activeCategory === "all"}
            className={`cursor-pointer border px-4 py-2 font-display text-xs font-bold tracking-[0.14em] uppercase transition-colors ${
              activeCategory === "all"
                ? "border-[#22201d] bg-[#22201d] text-[#efeeed]"
                : "border-[#22201d]/25 bg-[#efeeed] text-[#22201d] hover:border-[#22201d]"
            }`}
          >
            All Systems
          </button>
          {TECH_CONSTELLATION.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleSelectCategory(active ? "all" : cat.id)}
                aria-pressed={active}
                className={`cursor-pointer border px-3.5 py-2 font-display text-xs font-bold tracking-[0.12em] uppercase transition-colors ${
                  active
                    ? "border-[#22201d] bg-[#22201d] text-[#efeeed]"
                    : "border-[#22201d]/25 bg-[#efeeed] text-[#22201d] hover:border-[#22201d]"
                }`}
              >
                {cat.category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Selected Node Inspection Bar (accessible keyboard/screen-reader & touch index) */}
      <aside
        aria-live="polite"
        className="flex flex-col justify-between gap-6 border border-[#22201d]/15 bg-white/75 p-5 sm:p-6 md:flex-row md:items-center"
      >
        <div className="max-w-lg">
          <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-[0.18em] text-[#474747] uppercase">
            <DiamondMark className="h-2.5 w-2 text-[#b8a88a]" />
            <span>
              {activeCategoryObj
                ? `${activeCategoryObj.category} · ${selectedTech.label}`
                : selectedTech.category}
            </span>
          </div>
          <h3 className="mt-2 font-display text-2xl font-bold text-[#22201d]">
            {selectedTech.label}
          </h3>
          <p className="mt-1 text-sm text-[#474747]">
            {techDetail?.role ??
              categorySummary ??
              "Part of the core engineering and creative workflow."}
          </p>
          {techDetail?.capabilities && (
            <p className="mt-1.5 font-mono text-[11px] text-[#474747]">
              Capabilities: {techDetail.capabilities.join(" · ")}
            </p>
          )}
        </div>

        <div className="flex max-w-xl flex-wrap gap-1.5">
          {(activeCategory === "all"
            ? TECH_CONSTELLATION.flatMap((c) =>
                c.items.map((item) => ({
                  item,
                  categoryId: c.id,
                  category: c.category,
                }))
              )
            : TECH_CONSTELLATION.filter((c) => c.id === activeCategory).flatMap(
                (c) =>
                  c.items.map((item) => ({
                    item,
                    categoryId: c.id,
                    category: c.category,
                  }))
              )
          ).map(({ item, categoryId, category }) => (
            <button
              key={`${categoryId}-${item}`}
              type="button"
              onClick={() =>
                setSelectedTech({ label: item, categoryId, category })
              }
              aria-pressed={selectedTech.label === item}
              className={`cursor-pointer px-2.5 py-1 font-mono text-[11px] transition-colors ${
                selectedTech.label === item
                  ? "bg-[#22201d] text-[#efeeed]"
                  : "bg-[#e5e5e5] text-[#22201d] hover:bg-[#d5d3ce]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </aside>
    </div>
  );
}
