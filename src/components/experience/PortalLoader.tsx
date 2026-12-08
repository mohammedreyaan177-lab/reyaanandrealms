"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ButtonOrnament } from "@/components/ui/Ornaments";
import { LoaderEtchingMural } from "@/components/experience/LoaderEtchingMural";
import { InkBrushWipe } from "@/components/animations/InkBrushWipe";

const LOADER_SESSION_KEY = "reyaan_portal_entered_v2";

/**
 * Thorgal.com preloader adaptation matching Attachment 6:
 * - Subtle engraved Nordic + Computer schematic mural across #efeeed parchment
 * - Top & bottom animated vertical #b8a88a progress hairlines with 0->100 counters
 * - Tracked subtitle above + chiseled Skranji REYAAN display wordmark (#9E8B6E) + subtitle below
 * - Ornate ENTER THE WORLD button triggering InkBrushWipe canvas sweep exit
 */
export function PortalLoader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [exitStage, setExitStage] = useState<"idle" | "covering" | "unveiling">(
    "idle"
  );

  useEffect(() => {
    try {
      if (sessionStorage.getItem(LOADER_SESSION_KEY) === "1") {
        setVisible(false);
        return;
      }
    } catch {
      // Ignore storage failures
    }

    if (prefersReduced) {
      setVisible(false);
      return;
    }

    setVisible(true);
    let current = 0;
    const interval = window.setInterval(() => {
      current = Math.min(100, current + Math.floor(Math.random() * 14) + 10);
      setProgress(current);
      if (current >= 100) {
        window.clearInterval(interval);
        window.setTimeout(() => setReady(true), 160);
      }
    }, 60);

    return () => window.clearInterval(interval);
  }, [prefersReduced]);

  const handleEnter = () => {
    if (exitStage !== "idle") return;
    try {
      sessionStorage.setItem(LOADER_SESSION_KEY, "1");
    } catch {
      // Ignore
    }

    setExitStage("covering");
    // Once black ink brush covers loader completely, unveil opening realm cleanly
    window.setTimeout(() => {
      setExitStage("unveiling");
      window.setTimeout(() => {
        setVisible(false);
      }, 460);
    }, 420);
  };

  if (!visible) return null;

  return (
    <>
      {exitStage !== "unveiling" && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Entering REYAAN: The Six Realms"
          className="fixed inset-0 z-[9990] flex h-dvh items-center justify-center overflow-hidden bg-[#efeeed] px-4 py-[max(1rem,env(safe-area-inset-top))] text-[#22201d]"
        >
          {/* Radial parchment vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.55)_0%,rgba(222,216,204,0.75)_100%)]"
          />

          {/* Engraved Nordic-Tech Mural Background (matching Attachment 6) */}
          <LoaderEtchingMural />

          <div className="relative z-10 flex h-full w-full max-w-2xl flex-col items-center justify-evenly gap-y-4 py-3 sm:gap-y-10 sm:py-6">
            {/* Top vertical hairline & counter */}
            <div className="relative min-h-8 w-1 grow bg-white/80 sm:h-20">
              <div
                style={{ transform: `scaleY(${progress / 100})` }}
                className="absolute inset-0 origin-top bg-[#b8a88a] transition-transform duration-150 ease-out will-change-transform"
              />
              <span
                style={{ transform: `translate3d(0, ${Math.min(68, progress * 0.68)}px, 0)` }}
                className="absolute top-0 left-3 font-sans text-xs font-bold text-[#9e8b6e] tabular-nums transition-transform duration-150 ease-out will-change-transform"
              >
                {progress}
              </span>
            </div>

            {/* Centerpiece Lockup Matching Attachment 6 Proportions */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="relative flex flex-col items-center px-4 text-center sm:px-6"
            >
              <span className="font-sans text-[10px] font-semibold tracking-[0.22em] text-[#9e8b6e] uppercase min-[380px]:text-[11px] sm:text-xs sm:tracking-[0.42em]">
                Automation · Backend · Design
              </span>

              <h2 className="font-nordic mt-1 text-5xl leading-[0.95] font-bold tracking-[0.04em] text-[#9e8b6e] uppercase min-[380px]:text-6xl sm:text-8xl [@media(max-height:480px)]:text-4xl">
                REYAAN
              </h2>

              <span className="mt-2 font-sans text-[10px] font-semibold tracking-[0.26em] text-[#9e8b6e] uppercase min-[380px]:text-[11px] sm:text-xs sm:tracking-[0.48em]">
                The Six Realms
              </span>

              <div className="mt-6 min-h-[52px] sm:mt-9 sm:min-h-[58px] [@media(max-height:480px)]:mt-4">
                <motion.button
                  type="button"
                  onClick={handleEnter}
                  disabled={!ready}
                  initial={{ opacity: 0, y: 10 }}
                  animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="group relative inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-sm bg-[#22201d] px-6 py-3.5 font-display text-xs font-bold tracking-[0.18em] text-[#efeeed] uppercase transition-colors hover:bg-black disabled:pointer-events-none sm:px-8 sm:py-4 sm:text-sm sm:tracking-[0.2em]"
                >
                  <ButtonOrnament className="pointer-events-none absolute top-1/2 -left-5 -translate-y-1/2 -scale-x-100 text-[#474747]/65 transition-all duration-300 group-hover:-left-3.5 group-hover:text-[#22201d] sm:-left-6 sm:group-hover:-left-4" />
                  <span>Enter the World</span>
                  <ButtonOrnament className="pointer-events-none absolute top-1/2 -right-5 -translate-y-1/2 text-[#474747]/65 transition-all duration-300 group-hover:-right-3.5 group-hover:text-[#22201d] sm:-right-6 sm:group-hover:-right-4" />
                </motion.button>
              </div>
            </motion.div>

            {/* Bottom vertical hairline & counter */}
            <div className="relative min-h-8 w-1 grow bg-white/80 sm:h-20">
              <div
                style={{ transform: `scaleY(${progress / 100})` }}
                className="absolute inset-0 origin-bottom bg-[#b8a88a] transition-transform duration-150 ease-out will-change-transform"
              />
              <span
                style={{ transform: `translate3d(0, ${-Math.min(68, progress * 0.68)}px, 0)` }}
                className="absolute bottom-0 left-3 font-sans text-xs font-bold text-[#9e8b6e] tabular-nums transition-transform duration-150 ease-out will-change-transform"
              >
                {progress}
              </span>
            </div>
          </div>
        </div>
      )}

      {exitStage !== "idle" && <InkBrushWipe phase={exitStage} />}
    </>
  );
}
