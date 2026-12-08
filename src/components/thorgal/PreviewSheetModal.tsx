"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X, ArrowUpRight, Code2 } from "lucide-react";
import type { ProjectItem } from "@/types/realm";
import { PROFILE } from "@/data/profile";
import { PROJECT_MEDIA_ASSETS } from "@/data/image-manifest";
import { DiamondMark } from "@/components/ui/Ornaments";
import { ThorgalBadge } from "@/components/ui/ThorgalBadge";

export interface ModalOriginRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface PreviewSheetModalProps {
  project: ProjectItem | null;
  originRect?: ModalOriginRect | null;
  onClose: () => void;
}

/**
 * Detail inspection sheet adapted from thorgal.com's c-preview-sheet:
 * - Preserves exact modal aesthetic & layout while performing a 3D card turn-up / flip
 *   directly from the clicked project card when originRect is supplied.
 * - Uses pointer-events-none on decorative cover/gradient layers and z-20 on
 *   interactive overlay controls so "Open Live" links always receive clicks cleanly.
 */
export function PreviewSheetModal({
  project,
  originRect = null,
  onClose,
}: PreviewSheetModalProps) {
  const [mounted, setMounted] = useState(false);
  const [flipSettled, setFlipSettled] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setFlipSettled(false);
  }, [project?.id]);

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

  if (!mounted) return null;

  const getFlipOrigin = () => {
    if (prefersReduced) {
      return { x: 0, y: 0, scale: 1, rotateY: 0, rotateX: 0 };
    }
    if (!originRect || typeof window === "undefined") {
      return { x: 0, y: 24, scale: 0.96, rotateY: 0, rotateX: 0 };
    }
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const cardCx = originRect.left + originRect.width * 0.5;
    const cardCy = originRect.top + originRect.height * 0.5;
    const maxDx = vw * 0.24;
    const maxDy = vh * 0.24;
    const dx = Math.max(-maxDx, Math.min(maxDx, cardCx - vw * 0.5));
    const dy = Math.max(-maxDy, Math.min(maxDy, cardCy - vh * 0.5));
    const startScale = vw < 640 ? 0.56 : 0.46;

    return {
      x: dx,
      y: dy,
      scale: startScale,
      rotateY: 180,
      rotateX: 12,
    };
  };

  const flipInitial = getFlipOrigin();

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          key={project.id}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} details`}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: prefersReduced ? 0 : 0.34, ease: [0.16, 1, 0.3, 1] }}
          style={{ perspective: 1800 }}
          className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/80 p-3 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-sm sm:p-8"
          onClick={onClose}
        >
          <motion.div
            initial={
              prefersReduced
                ? { opacity: 1 }
                : {
                    opacity: 0.92,
                    x: flipInitial.x,
                    y: flipInitial.y,
                    scale: flipInitial.scale,
                    rotateY: flipInitial.rotateY,
                    rotateX: flipInitial.rotateX,
                  }
            }
            animate={{
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
              rotateY: 0,
              rotateX: 0,
            }}
            exit={
              prefersReduced
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    y: 22,
                    scale: 0.92,
                    rotateX: -10,
                    transition: { duration: 0.28, ease: [0.4, 0, 0.2, 1] },
                  }
            }
            transition={{
              duration: prefersReduced ? 0 : 0.78,
              ease: [0.16, 1, 0.3, 1],
            }}
            onAnimationComplete={() => {
              if (project) setFlipSettled(true);
            }}
            onClick={(e) => e.stopPropagation()}
            style={{
              transformStyle: flipSettled ? "flat" : "preserve-3d",
            }}
            className="relative w-full max-w-4xl will-change-transform"
          >
            {/* Back Face of Flipping Card (exact dark Nordic cover visible at start of turn-up) */}
            {!prefersReduced && !flipSettled && originRect && (
              <div
                aria-hidden="true"
                style={{
                  transform: "rotateY(180deg)",
                  backfaceVisibility: "hidden",
                }}
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-lg border border-[#C99D5A]/45 bg-[#1B242C] shadow-[0_28px_80px_rgba(0,0,0,0.8)]"
              >
                <div className="absolute inset-0">
                  <Image
                    src={PROJECT_MEDIA_ASSETS[project.id].banner.src}
                    alt={PROJECT_MEDIA_ASSETS[project.id].banner.alt}
                    fill
                    loading="eager"
                    quality={88}
                    sizes="(max-width: 896px) 100vw, 896px"
                    style={{
                      objectPosition: PROJECT_MEDIA_ASSETS[project.id].banner.objectPosition,
                    }}
                    className="object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#080C10]/95 via-[#080C10]/45 to-[#080C10]/25" />
                <div className="relative z-10 flex h-full flex-col items-center justify-between p-8 text-center text-[#efeeed]">
                  <div className="flex w-full items-center justify-between font-mono text-xs tracking-[0.2em] text-[#b8a88a] uppercase">
                    <span>{project.index}</span>
                    <DiamondMark className="h-3 w-3" />
                  </div>
                  <div className="my-auto">
                    <p className="font-mono text-xs tracking-[0.22em] text-[#b8a88a] uppercase">
                      {project.kind}
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-bold tracking-wide uppercase sm:text-5xl">
                      {project.title}
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] tracking-[0.22em] text-[#b8a88a]/85 uppercase">
                    Opening Chapter…
                  </span>
                </div>
              </div>
            )}

            {/* Front Face (Exact Project Details Modal Sheet) */}
            <div
              style={{
                backfaceVisibility: flipSettled ? "visible" : "hidden",
              }}
              className="relative max-h-[90dvh] w-full overflow-x-hidden overflow-y-auto rounded-lg border border-[#22201d]/25 bg-[#efeeed] text-[#22201d] shadow-2xl"
            >
        <div className="relative flex min-h-[196px] w-full flex-col justify-between overflow-hidden bg-[#0D1318] p-4 sm:min-h-[256px] sm:p-6">
          <div className="pointer-events-none absolute inset-0 z-0">
            <Image
              src={PROJECT_MEDIA_ASSETS[project.id].banner.src}
              alt={PROJECT_MEDIA_ASSETS[project.id].banner.alt}
              fill
              loading="eager"
              quality={90}
              sizes="(max-width: 896px) 100vw, 896px"
              style={{
                objectPosition: PROJECT_MEDIA_ASSETS[project.id].banner.objectPosition,
              }}
              className="object-cover"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#0C1014]/95 via-[#0C1014]/45 to-transparent" />

          <div className="relative z-30 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close detail sheet"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#efeeed]/40 bg-black/75 text-[#efeeed] transition hover:border-[#efeeed] hover:bg-black sm:h-10 sm:w-10"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative z-20 mt-4 flex flex-wrap items-end justify-between gap-4 text-[#efeeed]">
            <div className="min-w-0">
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
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-sm bg-[#efeeed] px-4 py-2.5 font-display text-xs font-bold tracking-[0.14em] text-[#22201d] uppercase transition hover:bg-white"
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
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-sm border border-[#efeeed]/45 bg-[#22201d]/90 px-4 py-2.5 font-display text-xs font-bold tracking-[0.14em] text-[#efeeed] uppercase transition hover:border-[#efeeed] hover:bg-black"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  <span>GitHub Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6 p-5 sm:p-9">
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
