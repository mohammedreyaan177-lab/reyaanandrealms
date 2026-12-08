"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { RealmId } from "@/types/image";
import { ButtonOrnament } from "@/components/ui/Ornaments";
import { useBrushTransition } from "@/components/animations/BrushTransitionProvider";

interface ThorgalButtonProps {
  href?: string;
  portalRealmKey?: RealmId;
  onClick?: () => void;
  children: ReactNode;
  delay?: number;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  variant?: "dark" | "light";
}

/**
 * Faithful adaptation of thorgal.com's Button.astro:
 * - Solid carved block flanked by animated #ornement-btn-x side brackets
 * - Supports seamless portal expansion handoff when portalRealmKey is provided
 */
export function ThorgalButton({
  href,
  portalRealmKey,
  onClick,
  children,
  delay = 0.08,
  className = "",
  type = "button",
  disabled = false,
  variant = "dark",
}: ThorgalButtonProps) {
  const prefersReduced = useReducedMotion();
  const { navigateWithBrush } = useBrushTransition();

  const surfaceClasses =
    variant === "dark"
      ? "bg-[#22201d] text-[#efeeed] group-hover:bg-black group-hover:text-[#efeeed]"
      : "bg-[#efeeed] text-[#22201d] group-hover:bg-white group-hover:text-black";

  const ornamentColor =
    variant === "dark"
      ? "text-[#efeeed]/45 group-hover:text-[#efeeed]"
      : "text-[#22201d]/45 group-hover:text-[#22201d]";

  const content = (
    <span className="group relative inline-flex items-center justify-center font-display text-xs font-bold tracking-[0.14em] uppercase sm:text-sm">
      <ButtonOrnament
        className={`pointer-events-none absolute top-1/2 -left-5 z-10 -translate-y-1/2 -scale-x-100 transition-all duration-300 group-hover:-left-3.5 sm:-left-6 sm:group-hover:-left-4 ${ornamentColor}`}
      />
      <motion.span
        initial={
          prefersReduced
            ? { clipPath: "inset(0 0 0 0)" }
            : { clipPath: "inset(0 0 100% 0)" }
        }
        animate={{ clipPath: "inset(0 0 0 0)" }}
        transition={{
          duration: prefersReduced ? 0 : 0.4,
          ease: "easeOut",
          delay: prefersReduced ? 0 : delay,
        }}
        className={`inline-flex min-h-[44px] items-center justify-center rounded-sm px-6 py-3.5 transition-colors duration-300 sm:px-8 sm:py-5 ${surfaceClasses} ${className}`}
      >
        {children}
      </motion.span>
      <ButtonOrnament
        className={`pointer-events-none absolute top-1/2 -right-5 z-10 -translate-y-1/2 transition-all duration-300 group-hover:-right-3.5 sm:-right-6 sm:group-hover:-right-4 ${ornamentColor}`}
      />
    </span>
  );

  if (href) {
    return (
      <Link
        href={href}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey) return;
          e.preventDefault();
          navigateWithBrush(href, {
            portalRealmKey,
            label: typeof children === "string" ? children : undefined,
          });
        }}
        className="inline-flex focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c99d5a]"
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className="inline-flex cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
    >
      {content}
    </button>
  );
}
