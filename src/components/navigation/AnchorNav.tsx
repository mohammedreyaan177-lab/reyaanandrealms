"use client";

import { useEffect, useState } from "react";
import { REALMS } from "@/data/realms";
import { useBrushTransition } from "@/components/animations/BrushTransitionProvider";

interface AnchorNavProps {
  activeIndex: number;
  onSelectDoor?: (index: number) => void;
  includeThreshold?: boolean;
  adaptiveContrast?: boolean;
}

/**
 * Left-side numbered AnchorNav adapted from thorgal.com's AnchorNav.astro:
 * - Split-character reveal (0.3s easeInOut, 10ms stagger) inside overflow-y-clip
 * - Adapts pill contrast smoothly when scrolling over the #efeeed parchment editorial body
 */
export function AnchorNav({
  activeIndex,
  onSelectDoor,
  includeThreshold = true,
  adaptiveContrast = false,
}: AnchorNavProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [overLight, setOverLight] = useState(false);
  const { navigateWithBrush } = useBrushTransition();

  useEffect(() => {
    if (!adaptiveContrast) return;
    const heroEl = document.querySelector("[data-door-header]");
    const footerEl = document.querySelector("[data-door-footer]");
    let rafId = 0;

    const updateContrast = () => {
      rafId = 0;
      const midY = window.innerHeight * 0.5;
      const heroBottom = heroEl ? heroEl.getBoundingClientRect().bottom : 0;
      const footerTop = footerEl
        ? footerEl.getBoundingClientRect().top
        : Number.POSITIVE_INFINITY;
      const next = heroBottom < midY && footerTop > midY;
      setOverLight((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateContrast);
    };

    updateContrast();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, [adaptiveContrast]);

  const items = includeThreshold
    ? [
        { number: "00", label: "Threshold", href: "/" },
        ...REALMS.map((r) => ({
          number: r.number,
          label: r.title,
          href: r.href,
        })),
      ]
    : REALMS.map((r) => ({
        number: r.number,
        label: r.title,
        href: r.href,
      }));

  return (
    <nav
      aria-label="Door & Realm navigation"
      className="fixed left-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-start gap-2.5 lg:flex"
    >
      {items.map((item, idx) => {
        const isActive = idx === activeIndex;
        const isVisible =
          (isActive && !(adaptiveContrast && overLight)) || hoveredIndex === idx;
        const chars = Array.from(item.label);

        const pillStyle = isActive
          ? overLight
            ? "border-[#22201d] bg-[#22201d] text-[#efeeed]"
            : "border-[#b8a88a] bg-[#efeeed] text-[#22201d]"
          : overLight
          ? "border-[#22201d]/25 bg-[#efeeed]/90 text-[#22201d]/75 group-hover:border-[#22201d] group-hover:text-[#22201d]"
          : "border-[#efeeed]/25 bg-black/50 text-[#efeeed]/75 group-hover:border-[#efeeed]/70 group-hover:text-[#efeeed]";

        const labelColor = overLight ? "text-[#22201d]" : "text-[#efeeed]";

        return (
          <button
            key={item.number}
            type="button"
            onClick={() => {
              if (onSelectDoor) {
                onSelectDoor(idx);
              } else {
                navigateWithBrush(item.href, {
                  label: `${item.number} · ${item.label}`,
                });
              }
            }}
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
            aria-current={isActive ? "step" : undefined}
            className="group flex cursor-pointer items-center gap-3 py-0.5 focus-visible:outline-none"
          >
            <span
              className={`inline-flex h-7 min-w-[2.25rem] items-center justify-center rounded-sm border font-mono text-[11px] font-bold transition-colors ${pillStyle}`}
            >
              {item.number}
            </span>

            <span
              aria-hidden={!isVisible}
              className={`inline-flex overflow-y-clip rounded-xs font-display text-xs font-bold tracking-[0.16em] uppercase transition-colors ${
                isVisible && overLight
                  ? "bg-[#efeeed]/95 px-2 py-0.5 shadow-xs backdrop-blur-xs"
                  : ""
              }`}
            >
              {chars.map((char, cIdx) => (
                <span
                  key={cIdx}
                  style={{ transitionDelay: `${cIdx * 10}ms` }}
                  className={`inline-block transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:duration-0 motion-reduce:delay-0 ${
                    isVisible
                      ? `translate-y-0 ${labelColor}`
                      : "translate-y-full text-[#9AA7B0]"
                  }`}
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
