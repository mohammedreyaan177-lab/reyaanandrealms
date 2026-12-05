"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { X, ArrowUpRight, Code2 } from "lucide-react";
import type { ProjectItem } from "@/types/realm";
import { PROFILE } from "@/data/profile";
import { DiamondMark } from "@/components/ui/Ornaments";
import { ThorgalBadge } from "@/components/ui/ThorgalBadge";
import { ProjectCoverArt } from "@/components/thorgal/ProjectCoverArt";

interface PreviewSheetModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

/**
 * Detail inspection sheet adapted from thorgal.com's c-preview-sheet.
 * Uses pointer-events-none on decorative cover/gradient layers and z-20 on
 * interactive overlay controls so "Open Live" links always receive clicks cleanly.
 */
export function PreviewSheetModal({
  project,
  onClose,
}: PreviewSheetModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  if (!mounted || !project) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
      className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-lg border border-[#22201d]/25 bg-[#efeeed] text-[#22201d] shadow-2xl"
      >
        <div className="relative h-52 w-full overflow-hidden bg-[#0D1318] sm:h-64">
          <div className="pointer-events-none absolute inset-0 z-0">
            <ProjectCoverArt projectId={project.id} variant="banner" />
          </div>
          <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#0C1014]/95 via-[#0C1014]/40 to-transparent" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close detail sheet"
            className="absolute top-4 right-4 z-30 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#efeeed]/40 bg-black/75 text-[#efeeed] transition hover:border-[#efeeed] hover:bg-black"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="absolute inset-x-6 bottom-5 z-20 flex flex-wrap items-end justify-between gap-4 text-[#efeeed]">
            <div>
              <ThorgalBadge>
                {project.index} · {project.kind}
              </ThorgalBadge>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-wide uppercase sm:text-4xl">
                {project.title}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} live website`}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-sm bg-[#efeeed] px-4 py-2.5 font-display text-xs font-bold tracking-[0.14em] text-[#22201d] uppercase transition hover:bg-white"
                >
                  <span>Open Live</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <a
                  href={project.githubUrl || PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} on Mohammed Reyaan's GitHub`}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[#efeeed]/45 bg-[#22201d]/90 px-4 py-2.5 font-display text-xs font-bold tracking-[0.14em] text-[#efeeed] uppercase transition hover:border-[#efeeed] hover:bg-black"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  <span>GitHub Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-9">
          <div>
            <p className="font-display text-lg font-bold text-[#22201d]">
              {project.tagline}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#474747] sm:text-base">
              {project.description}
            </p>
          </div>

          {project.quote && (
            <blockquote className="border-l-2 border-[#b8a88a] pl-4 font-display text-base italic text-[#22201d]">
              &ldquo;{project.quote}&rdquo;
            </blockquote>
          )}

          {project.note && (
            <p className="border border-[#22201d]/15 bg-white/70 px-4 py-3 text-xs leading-relaxed text-[#474747]">
              <strong className="text-[#22201d]">Architecture Note:</strong>{" "}
              {project.note}
            </p>
          )}

          <div>
            <h3 className="font-mono text-xs font-bold tracking-[0.18em] text-[#474747] uppercase">
              Key Capabilities
            </h3>
            <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {project.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 text-sm text-[#22201d]"
                >
                  <DiamondMark className="mt-1.5 h-2.5 w-2 shrink-0 text-[#b8a88a]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#22201d]/15 pt-5">
            <div>
              <h3 className="font-mono text-xs font-bold tracking-[0.18em] text-[#474747] uppercase">
                Technologies Used
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="bg-[#e5e5e5] px-3 py-1 font-mono text-xs font-semibold text-[#22201d]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-[0.14em] text-[#22201d] uppercase underline underline-offset-4 hover:text-black"
              >
                <span>{project.liveUrl.replace("https://", "")}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : (
              <Link
                href="/realms/gateway"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-[0.14em] text-[#22201d] uppercase underline underline-offset-4 hover:text-black"
              >
                <span>Request Walkthrough</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
