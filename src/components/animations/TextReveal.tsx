"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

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
 * Observes the outer non-translated container and includes a viewport fallback
 * so rapid/programmatic scrolls never leave headings clipped invisible.
 */
export function TextReveal({
  text,
  as: Tag = "p",
  className = "",
  delay = 0,
  mode = "inView",
}: TextRevealProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLHeadingElement & HTMLParagraphElement & HTMLSpanElement>(null);
  const inView = useInView(containerRef, { once: true, amount: "some" });
  const [revealed, setRevealed] = useState(mode === "mount");

  useEffect(() => {
    if (mode === "mount" || inView) {
      setRevealed(true);
      return;
    }

    const checkPosition = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.98 && rect.bottom >= 0) {
        setRevealed(true);
      }
    };

    checkPosition();
    window.addEventListener("scroll", checkPosition, { passive: true });
    window.addEventListener("resize", checkPosition, { passive: true });
    return () => {
      window.removeEventListener("scroll", checkPosition);
      window.removeEventListener("resize", checkPosition);
    };
  }, [inView, mode]);

  const words = text.split(" ");

  if (prefersReduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag ref={containerRef} className={className}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-y-clip align-bottom"
        >
          <motion.span
            initial={{ y: "105%", opacity: 0.2 }}
            animate={revealed ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0.2 }}
            transition={{
              duration: 0.42,
              ease: [0.22, 1, 0.36, 1],
              delay: revealed ? delay + index * 0.02 : 0,
            }}
            className="inline-block"
          >
            {word}
            {index < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
