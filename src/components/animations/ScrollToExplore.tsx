"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface ScrollToExploreProps {
  label?: string;
  href?: string;
  onClick?: () => void;
}

/**
 * Character-wave prompt adapted from thorgal.com's ScrollToExplore.astro:
 * y: [0, -6, 0], duration 0.4s, stagger 0.03s, repeating every 4000ms.
 */
export function ScrollToExplore({
  label = "Scroll to explore",
  href,
  onClick,
}: ScrollToExploreProps) {
  const prefersReduced = useReducedMotion();
  const [pulseKey, setPulseKey] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const id = window.setInterval(() => {
      setPulseKey((k) => k + 1);
    }, 4000);
    return () => window.clearInterval(id);
  }, [prefersReduced]);

  const chars = Array.from(label);

  const inner = (
    <span className="flex flex-col items-center gap-3 font-display text-xs font-bold tracking-[0.22em] text-[#efeeed] uppercase">
      <span className="inline-flex" aria-label={label}>
        {chars.map((char, idx) =>
          prefersReduced ? (
            <span key={idx}>{char === " " ? "\u00A0" : char}</span>
          ) : (
            <motion.span
              key={`${pulseKey}-${idx}`}
              initial={{ y: 0 }}
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 0.4,
                ease: "easeInOut",
                delay: idx * 0.03,
              }}
              className="inline-block"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          )
        )}
      </span>
      <span className="block h-14 w-px bg-gradient-to-t from-[#efeeed] from-25% to-transparent" />
    </span>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c99d5a]"
      >
        {inner}
      </button>
    );
  }

  return (
    <a
      href={href || "#main"}
      className="group inline-flex focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c99d5a]"
    >
      {inner}
    </a>
  );
}
