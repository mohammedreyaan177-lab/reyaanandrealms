"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import type { ProjectItem } from "@/types/realm";
import { DiamondMark } from "@/components/ui/Ornaments";
import { TiltCoverCard } from "@/components/thorgal/TiltCoverCard";
import {
  PreviewSheetModal,
  type ModalOriginRect,
} from "@/components/thorgal/PreviewSheetModal";
import { ProjectCoverArt } from "@/components/thorgal/ProjectCoverArt";

const CATEGORIES: { id: "all" | ProjectItem["category"]; label: string }[] = [
  { id: "all", label: "All Works" },
  { id: "platforms", label: "Platforms & Apps" },
  { id: "ai", label: "AI Systems" },
  { id: "automation", label: "Automation" },
  { id: "showcase", label: "Showcases" },
];

/**
 * Exact thorgal.com/albums pattern with uniform bespoke architectural ProjectCoverArt
 * tailored to each of the 6 projects.
 */
export function ArchivesExplorer() {
  const [filter, setFilter] = useState<"all" | ProjectItem["category"]>("all");
  const [selectedState, setSelectedState] = useState<{
    project: ProjectItem;
    originRect: ModalOriginRect | null;
  } | null>(null);

  const visibleProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="space-y-12">
      <div
        role="tablist"
        aria-label="Filter archived projects"
        className="inline-flex w-full items-center overflow-x-auto border-b border-[#22201d]/15 [scrollbar-width:none]"
      >
        {CATEGORIES.map((cat) => {
          const active = filter === cat.id;
          const count =
            cat.id === "all"
              ? PROJECTS.length
              : PROJECTS.filter((p) => p.category === cat.id).length;

          return (
            <button
              key={cat.id}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => setFilter(cat.id)}
              className={`group inline-flex cursor-pointer items-center border-b-2 px-4 py-3 text-sm font-bold whitespace-nowrap transition-colors ${
                active
                  ? "border-[#22201d] text-[#22201d]"
                  : "border-transparent text-[#8c8b89] hover:text-[#22201d]"
              }`}
            >
              <DiamondMark
                className={`mr-2.5 h-2.5 w-2 transition-colors ${
                  active
                    ? "text-[#22201d]"
                    : "text-[#b6b6b6] group-hover:text-[#22201d]"
                }`}
              />
              <span>{cat.label}</span>
              <span className="ml-1.5 font-mono text-xs opacity-60">
                ({count})
              </span>
            </button>
          );
        })}
      </div>

      {/* 3D Tilt Project Cover Grid using bespoke uniform ProjectCoverArt */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => (
          <div key={project.id} className="flex flex-col items-center">
            <TiltCoverCard
              variant="album"
              badge={project.index}
              title={project.title}
              subtitle={project.kind}
              isOpened={selectedState?.project.id === project.id}
              customArtwork={
                <ProjectCoverArt projectId={project.id} variant="card" />
              }
              ctaLabel="Open Chapter"
              onInspectRect={(rect) =>
                setSelectedState({
                  project,
                  originRect: {
                    left: rect.left,
                    top: rect.top,
                    width: rect.width,
                    height: rect.height,
                  },
                })
              }
            />
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live website`}
                className="mt-2.5 inline-flex items-center gap-1 font-mono text-[11px] font-bold tracking-[0.14em] text-[#22201d] uppercase underline underline-offset-4 hover:text-black"
              >
                <span>Open Live</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        ))}
      </div>

      <PreviewSheetModal
        project={selectedState?.project ?? null}
        originRect={selectedState?.originRect ?? null}
        onClose={() => setSelectedState(null)}
      />
    </div>
  );
}
