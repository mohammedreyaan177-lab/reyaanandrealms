"use client";

import { motion, useReducedMotion } from "framer-motion";

interface TextRevealProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  delay?: number;
  /** "mount" reveals immediately on render (required for above-the-fold heroes); "inView" reveals on scroll */
  mode?: "mount" | "inView";
}

/**
 * Masked word-by-word reveal adapted from thorgal.com's TextReveal.astro.
 */
export function TextReveal({
  text,
  as: Tag = "p",
  className = "",
  delay = 0,
  mode = "inView",
}: TextRevealProps) {
  const prefersReduced = useReducedMotion();
  const words = text.split(" ");

  if (prefersReduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-y-clip align-bottom"
        >
          <motion.span
            initial={{ y: "105%", opacity: 0.2 }}
            animate={mode === "mount" ? { y: "0%", opacity: 1 } : undefined}
            whileInView={mode === "inView" ? { y: "0%", opacity: 1 } : undefined}
            viewport={mode === "inView" ? { once: true, amount: 0.05 } : undefined}
            transition={{
              duration: 0.62,
              ease: [0.16, 1, 0.3, 1],
              delay: delay + index * 0.028,
            }}
            className="inline-block will-change-transform"
          >
            {word}
            {index < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
