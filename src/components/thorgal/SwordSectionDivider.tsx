"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SpearDivider } from "@/components/ui/Ornaments";

/**
 * Animated vertical spear divider adapted from thorgal.com's c-sword-divider
 * (col-start-13 col-end-15 between left badge/visual column and right drop-cap prose).
 */
export function SwordSectionDivider({ className = "" }: { className?: string }) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`hidden h-full flex-col items-center lg:flex ${className}`}
    >
      <SpearDivider className="h-36 w-5 shrink-0 text-[#22201d]/75" />
      <motion.div
        initial={prefersReduced ? { scaleY: 1 } : { scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mt-2 h-full min-h-[80px] w-px grow origin-top bg-gradient-to-b from-[#22201d]/35 via-[#b8a88a]/60 to-transparent"
      />
    </div>
  );
}
