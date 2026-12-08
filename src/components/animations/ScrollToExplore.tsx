"use client";

import { motion, useReducedMotion } from "framer-motion";

interface ScrollToExploreProps {
  label?: string;
  href?: string;
  onClick?: () => void;
}

/**
 * Character-wave prompt adapted from thorgal.com's ScrollToExplore.astro:
 * y: [0, -6, 0], duration 0.4s, stagger 0.03s, repeating every ~4s without unmounting nodes.
 */
export function ScrollToExplore({
  label = "Scroll to explore",
  href,
  onClick,
}: ScrollToExploreProps) {
  const prefersReduced = useReducedMotion();
  const chars = Array.from(label);

  const inner = (
    <span className="flex flex-col items-center gap-1.5 font-display text-[10px] font-bold tracking-[0.16em] text-[#efeeed] uppercase sm:gap-3 sm:text-xs sm:tracking-[0.22em]">
      <span className="inline-flex whitespace-nowrap" aria-label={label}>
        {chars.map((char, idx) =>
          prefersReduced ? (
            <span key={idx}>{char === " " ? "\u00A0" : char}</span>
          ) : (
            <motion.span
              key={idx}
              initial={{ y: 0 }}
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 0.4,
                ease: "easeInOut",
                delay: idx * 0.03,
                repeat: Infinity,
                repeatDelay: 3.4,
              }}
              className="inline-block will-change-transform"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          )
        )}
      </span>
      <span className="block h-7 w-px bg-gradient-to-t from-[#efeeed] from-25% to-transparent sm:h-14 [@media(max-height:540px)]:h-4" />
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
      onClick={(e) => {
        if (href?.startsWith("#")) {
          const target = document.querySelector(href);
          if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
          }
        }
      }}
      className="group inline-flex focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c99d5a]"
    >
      {inner}
    </a>
  );
}
