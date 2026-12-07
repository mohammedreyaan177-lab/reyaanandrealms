"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface ThorgalBadgeProps {
  children: ReactNode;
  direction?: "horizontal" | "vertical";
  delay?: number;
  className?: string;
}

/**
 * Exact adaptation of thorgal.com's Badge.astro:
 * Grey parchment tag (#e5e5e5) with #22201d ink, revealed via directional clip-path wipe.
 */
export function ThorgalBadge({
  children,
  direction = "horizontal",
  delay = 0,
  className = "",
}: ThorgalBadgeProps) {
  const prefersReduced = useReducedMotion();
  const isVertical = direction === "vertical";

  const initialClip = isVertical ? "inset(0 100% 0 0)" : "inset(0 0 100% 0)";

  return (
    <motion.div
      initial={prefersReduced ? { clipPath: "inset(0 0 0 0)" } : { clipPath: initialClip }}
      animate={{ clipPath: "inset(0 0 0 0)" }}
      transition={{
        duration: prefersReduced ? 0 : 0.62,
        ease: [0.16, 1, 0.3, 1],
        delay: prefersReduced ? 0 : delay,
      }}
      className={`inline-flex size-fit items-center bg-[#e5e5e5] px-2.5 py-1 font-sans text-[11px] font-bold tracking-[0.14em] text-[#22201d] uppercase ${
        isVertical
          ? "rotate-180 px-1.5 py-3 tracking-[0.2em] [writing-mode:vertical-rl]"
          : ""
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}
