"use client";

import { useMemo, useState } from "react";
import { TECH_CONSTELLATION } from "@/data/skills";
import { DiamondMark } from "@/components/ui/Ornaments";

const TECH_USAGE: Record<string, string[]> = {
  JavaScript: ["Full-Stack Web Apps", "REST APIs", "Interactive UIs"],
  Python: ["Workflow Automation", "Data Processing", "Django Backends"],
  Java: ["Core Computer Science", "Object-Oriented Systems"],
  "Express.js": ["REST APIs", "Middleware & Auth", "Server Architecture"],
  Django: ["Backend Services", "ORM & Admin Systems"],
  "REST APIs": ["Service Integrations", "Client-Server Contracts"],
  Authentication: ["User Accounts", "Session & Token Guards"],
  PostgreSQL: ["Relational Schemas", "Structured Persistence"],
  MySQL: ["Relational Data Modeling"],
  Firestore: ["Realtime Document Storage"],
  Supabase: ["Managed Postgres", "Auth & APIs"],
  "Supabase Storage / Buckets": ["Media & File Asset Buckets"],
  n8n: ["Multi-Node Orchestration", "25+ Automation Pipelines"],
  Selenium: ["Browser Automation", "UI Flow Scripting"],
  "Beautiful Soup": ["HTML Parsing", "Structured Web Extraction"],
  "Google Apps Script": ["Workspace Automation", "Sheet & Mail Triggers"],
  Postman: ["Endpoint Verification", "Collection Testing"],
  Requestly: ["HTTP Interception", "API Mocking & Debugging"],
  HTML: ["Semantic Markup", "Accessible Document Structure"],
  CSS: ["Responsive Layouts", "Design Token Systems"],
  React: ["Component Architectures", "Interactive Interfaces"],
  Pandas: ["Tabular Data Cleaning", "Dataset Transformation"],
  AWS: ["Cloud Hosting & Storage"],
  Docker: ["Reproducible Containers", "Service Isolation"],
  Canva: ["Posters, Pamphlets & Branding"],
  CapCut: ["Video & Motion Edits"],
  "Adobe Express": ["Promotional Graphics & Visuals"],
};

/**
 * Large, non-overlapping Technology Constellation (1160x720 viewBox):
 * - Full-width visual stage with radial outward labels so zero text overlaps
 * - Crisp 13px–14px typography, generous node spacing, and category hub badges
 * - Horizontal sword-crossed category filter strip below (c-family-tree style)
 */
export function TechConstellation() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedTech, setSelectedTech] = useState<{
    label: string;
    category: string;
  }>({ label: "Express.js", category: "Backend" });

  const layout = useMemo(() => {
    const cx = 580;
    const cy = 360;
    const hubRadius = 152;
    const baseLeafRadius = 258;

    const hubs: {
      id: string;
      label: string;
      x: number;
      y: number;
      angle: number;
    }[] = [];

    const leaves: {
      id: string;
      label: string;
      categoryId: string;
      category: string;
      x: number;
      y: number;
      hx: number;
      hy: number;
      labelX: number;
      labelY: number;
      anchor: "start" | "end" | "middle";
    }[] = [];

    TECH_CONSTELLATION.forEach((cat, hIdx) => {
      const angle = (hIdx / TECH_CONSTELLATION.length) * Math.PI * 2 - Math.PI / 2;
      const hx = cx + Math.cos(angle) * hubRadius;
      const hy = cy + Math.sin(angle) * hubRadius;
      hubs.push({ id: cat.id, label: cat.category, x: hx, y: hy, angle });

      // Wider angular fan for denser categories (e.g., 5-item Database & Storage)
      const spread =
        cat.items.length >= 5
          ? 0.66
          : cat.items.length === 4
          ? 0.56
          : cat.items.length === 3
          ? 0.44
          : 0.32;

      cat.items.forEach((item, lIdx) => {
        const offset =
          cat.items.length === 1
            ? 0
            : (lIdx / (cat.items.length - 1) - 0.5) * spread;
        const la = angle + offset;
        // Alternate slightly in radius for 5-item fans so outer labels stay spacious
        const radius =
          cat.items.length >= 5 && lIdx % 2 === 1
            ? baseLeafRadius + 24
            : baseLeafRadius;

        const lx = cx + Math.cos(la) * radius;
        const ly = cy + Math.sin(la) * radius;

        const cosA = Math.cos(la);
        const sinA = Math.sin(la);
        let anchor: "start" | "end" | "middle" = "middle";
        let labelX = lx;
        let labelY = ly;

        if (cosA > 0.28) {
          anchor = "start";
          labelX = lx + 15;
          labelY = ly + 4;
        } else if (cosA < -0.28) {
          anchor = "end";
          labelX = lx - 15;
          labelY = ly + 4;
        } else {
          anchor = "middle";
          labelX = lx;
          labelY = sinA < 0 ? ly - 16 : ly + 22;
        }

        leaves.push({
          id: `${cat.id}-${item}`,
          label: item,
          categoryId: cat.id,
          category: cat.category,
          x: lx,
          y: ly,
          hx,
          hy,
          labelX,
          labelY,
          anchor,
        });
      });
    });

    return { cx, cy, hubs, leaves };
  }, []);

  const activeCategoryObj = TECH_CONSTELLATION.find(
    (c) => c.id === activeCategory
  );

  return (
    <div className="space-y-6">
      {/* Full-Width Large Interactive Constellation Canvas */}
      <div className="overflow-hidden border border-[#22201d]/20 bg-[#151D24] p-3 text-[#efeeed] shadow-lg sm:p-6">
        <svg
          viewBox="0 0 1160 720"
          role="img"
          aria-label="Mohammed Reyaan Technology Constellation"
          className="mx-auto h-auto max-h-[680px] w-full"
        >
          {/* Subtle Concentric Orbital Rings */}
          <circle
            cx={layout.cx}
            cy={layout.cy}
            r={152}
            fill="none"
            stroke="#b8a88a"
            strokeOpacity="0.1"
            strokeDasharray="4 6"
          />
          <circle
            cx={layout.cx}
            cy={layout.cy}
            r={258}
            fill="none"
            stroke="#8d99a0"
            strokeOpacity="0.08"
            strokeDasharray="2 6"
          />

          {/* Core -> Hub Lines */}
          {layout.hubs.map((hub) => {
            const dim = activeCategory !== "all" && activeCategory !== hub.id;
            return (
              <line
                key={`core-${hub.id}`}
                x1={layout.cx}
                y1={layout.cy}
                x2={hub.x}
                y2={hub.y}
                stroke="#b8a88a"
                strokeOpacity={dim ? 0.14 : 0.55}
                strokeWidth={dim ? "1" : "1.8"}
              />
            );
          })}

          {/* Hub -> Leaf Lines */}
          {layout.leaves.map((leaf) => {
            const dim =
              activeCategory !== "all" && activeCategory !== leaf.categoryId;
            const isSelected = selectedTech.label === leaf.label;
            return (
              <line
                key={`line-${leaf.id}`}
                x1={leaf.hx}
                y1={leaf.hy}
                x2={leaf.x}
                y2={leaf.y}
                stroke={isSelected ? "#efeeed" : "#9AA7B0"}
                strokeOpacity={dim ? 0.1 : isSelected ? 0.95 : 0.42}
                strokeWidth={isSelected ? "2.2" : "1.3"}
              />
            );
          })}

          {/* Center REYAAN Core */}
          <g>
            <circle
              cx={layout.cx}
              cy={layout.cy}
              r="46"
              fill="#b8a88a"
              fillOpacity="0.08"
            />
            <circle
              cx={layout.cx}
              cy={layout.cy}
              r="36"
              fill="#22201d"
              stroke="#b8a88a"
              strokeWidth="2"
            />
            <text
              x={layout.cx}
              y={layout.cy + 5}
              textAnchor="middle"
              className="fill-[#efeeed] font-display text-[14px] font-bold tracking-[0.16em]"
            >
              REYAAN
            </text>
          </g>

          {/* Category Hubs */}
          {layout.hubs.map((hub) => {
            const dim = activeCategory !== "all" && activeCategory !== hub.id;
            const isActiveHub = activeCategory === hub.id;
            return (
              <g
                key={hub.id}
                onClick={() =>
                  setActiveCategory(activeCategory === hub.id ? "all" : hub.id)
                }
                className="cursor-pointer"
              >
                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r={isActiveHub ? "12" : "10"}
                  fill="#22201d"
                  stroke={isActiveHub ? "#efeeed" : "#b8a88a"}
                  strokeOpacity={dim ? 0.25 : 1}
                  strokeWidth="2"
                />
                <text
                  x={hub.x}
                  y={hub.y - 18}
                  textAnchor="middle"
                  className={`font-mono text-[11px] font-bold tracking-[0.1em] uppercase ${
                    dim ? "fill-[#8d99a0]/30" : "fill-[#d6b786]"
                  }`}
                >
                  {hub.label}
                </text>
              </g>
            );
          })}

          {/* Leaf Tech Nodes + Non-Overlapping Radial Labels */}
          {layout.leaves.map((leaf) => {
            const dim =
              activeCategory !== "all" && activeCategory !== leaf.categoryId;
            const isSelected = selectedTech.label === leaf.label;
            return (
              <g
                key={leaf.id}
                tabIndex={0}
                role="button"
                aria-label={`${leaf.label}, ${leaf.category}`}
                onClick={() =>
                  setSelectedTech({
                    label: leaf.label,
                    category: leaf.category,
                  })
                }
                onMouseEnter={() =>
                  setSelectedTech({
                    label: leaf.label,
                    category: leaf.category,
                  })
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedTech({
                      label: leaf.label,
                      category: leaf.category,
                    });
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <circle cx={leaf.x} cy={leaf.y} r="18" fill="transparent" />
                {isSelected && (
                  <circle
                    cx={leaf.x}
                    cy={leaf.y}
                    r="12"
                    fill="none"
                    stroke="#efeeed"
                    strokeOpacity="0.45"
                    strokeWidth="1.5"
                  />
                )}
                <circle
                  cx={leaf.x}
                  cy={leaf.y}
                  r={isSelected ? "7.5" : "5.5"}
                  fill={isSelected ? "#efeeed" : "#b8a88a"}
                  fillOpacity={dim ? 0.2 : 1}
                />
                <text
                  x={leaf.labelX}
                  y={leaf.labelY}
                  textAnchor={leaf.anchor}
                  className={`font-sans text-[13px] font-semibold tracking-wide ${
                    dim
                      ? "fill-[#8d99a0]/25"
                      : isSelected
                      ? "fill-[#ffffff] font-bold"
                      : "fill-[#efeeed]/90"
                  }`}
                >
                  {leaf.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Sword-Crossed Category Filter Bar */}
      <div className="relative flex items-center justify-center py-2">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-1/2 -z-10 h-px -translate-y-1/2 bg-[#22201d]/20"
        />
        <div className="flex flex-wrap justify-center gap-2 bg-[#efeeed] px-4">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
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
                onClick={() => setActiveCategory(active ? "all" : cat.id)}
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

      {/* Live Selected Node Inspection Bar */}
      <aside
        aria-live="polite"
        className="flex flex-col justify-between gap-6 border border-[#22201d]/15 bg-white/75 p-6 sm:flex-row sm:items-center"
      >
        <div>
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
            {TECH_USAGE[selectedTech.label]
              ? `Capabilities: ${TECH_USAGE[selectedTech.label].join(" · ")}`
              : "Part of the core engineering and creative workflow."}
          </p>
        </div>

        <div className="flex max-w-xl flex-wrap gap-1.5">
          {(activeCategory === "all"
            ? TECH_CONSTELLATION.flatMap((c) =>
                c.items.map((item) => ({ item, category: c.category }))
              )
            : TECH_CONSTELLATION.filter((c) => c.id === activeCategory).flatMap(
                (c) => c.items.map((item) => ({ item, category: c.category }))
              )
          ).map(({ item, category }) => (
            <button
              key={`${category}-${item}`}
              type="button"
              onClick={() => setSelectedTech({ label: item, category })}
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
