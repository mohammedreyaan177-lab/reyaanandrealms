"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { DiamondMark, ReyaanCrest } from "@/components/ui/Ornaments";
import { HamburgerDrawer } from "@/components/navigation/HamburgerDrawer";
import { useBrushTransition } from "@/components/animations/BrushTransitionProvider";
import type { RealmDefinition } from "@/types/realm";

interface ThorgalHeaderProps {
  currentRealm?: RealmDefinition;
  adaptiveContrast?: boolean;
}

/**
 * 7-column architectural split header adapted from thorgal.com's AppHeader.astro:
 * - Unpins on fast scroll down (>100px), re-pins on scroll up
 * - Switches cleanly to a solid frosted #efeeed bar when scrolled into parchment body
 *   so scrolling section headings never bleed behind the navbar.
 */
export function ThorgalHeader({
  adaptiveContrast = false,
}: ThorgalHeaderProps) {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const { navigateWithBrush } = useBrushTransition();
  const [menuOpen, setMenuOpen] = useState(false);
  const [pinned, setPinned] = useState(true);
  const [isOverLightSurface, setIsOverLightSurface] = useState(false);
  const lastYRef = useRef(0);

  useEffect(() => {
    const heroEl = adaptiveContrast
      ? document.querySelector("[data-door-header]")
      : null;
    const footerEl = adaptiveContrast
      ? document.querySelector("[data-door-footer]")
      : null;
    let rafId = 0;

    const updateFromScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      const delta = y - lastYRef.current;
      lastYRef.current = y;

      if (adaptiveContrast) {
        const heroBottom = heroEl
          ? heroEl.getBoundingClientRect().bottom
          : window.innerHeight * 0.85;
        const footerTop = footerEl
          ? footerEl.getBoundingClientRect().top
          : Number.POSITIVE_INFINITY;
        const nextOverLight = heroBottom < 84 && footerTop > 84;
        setIsOverLightSurface((prev) =>
          prev === nextOverLight ? prev : nextOverLight
        );
      } else {
        setIsOverLightSurface((prev) => (prev ? false : prev));
      }

      if (y < 100) {
        setPinned((prev) => (prev ? prev : true));
        return;
      }
      if (delta > 10) {
        setPinned((prev) => (prev ? false : prev));
      } else if (delta < -6) {
        setPinned((prev) => (prev ? prev : true));
      }
    };

    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateFromScroll);
    };

    updateFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, [adaptiveContrast, pathname]);

  const surfaceClasses = isOverLightSurface
    ? "bg-[#efeeed]/95 text-[#22201d] backdrop-blur-md border-b border-[#22201d]/10 shadow-xs"
    : "bg-transparent text-[#efeeed]";

  return (
    <>
      <motion.header
        initial={prefersReduced ? { y: 0 } : { y: -88 }}
        animate={{ y: pinned ? 0 : -92 }}
        transition={{ duration: prefersReduced ? 0 : 0.28, ease: "easeOut" }}
        className={`fixed inset-x-0 top-0 z-50 pt-[max(0.75rem,env(safe-area-inset-top))] pr-[max(0.75rem,env(safe-area-inset-right))] pb-3 pl-[max(0.75rem,env(safe-area-inset-left))] transition-colors duration-300 will-change-transform sm:px-6 sm:py-3.5 ${surfaceClasses}`}
      >
        <div className="grid h-12 w-full grid-cols-3 items-center justify-between lg:grid-cols-[8px_1fr_57px_auto_57px_1fr_8px]">
          {/* Left outer rounded bracket */}
          <div aria-hidden="true" className="hidden h-full lg:block">
            <svg
              width="8"
              height="48"
              viewBox="0 0 8 48"
              fill="none"
              className="size-full"
            >
              <path
                d="M6 47.5H64C71.4558 47.5 77.5 41.4558 77.5 34V14C77.5 6.54416 71.4558 0.5 64 0.5H6C2.96243 0.5 0.5 2.96243 0.5 6V42C0.5 45.0376 2.96243 47.5 6 47.5Z"
                stroke="currentColor"
                className="opacity-20"
              />
            </svg>
          </div>

          {/* Left wing: Hamburger Menu trigger */}
          <div className="relative flex h-full items-center border-current/20 pl-1 lg:border-y lg:pl-4">
            <button
              id="main-menu"
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open realm navigation menu"
              aria-expanded={menuOpen}
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-start gap-x-2.5 text-xs font-semibold tracking-[0.18em] uppercase transition-opacity hover:opacity-80 lg:min-h-0 lg:min-w-0"
            >
              <svg
                width="25"
                height="14"
                viewBox="0 0 25 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M25 5H3C1.89543 5 1 5.89543 1 7V7C1 8.10457 1.89543 9 3 9H25M25 13H1M25 1H1"
                  stroke="currentColor"
                  strokeWidth="1.25"
                />
              </svg>
              <span className="hidden md:inline">Menu</span>
            </button>
          </div>

          {/* Left diagonal frame connector */}
          <div aria-hidden="true" className="hidden h-full lg:block">
            <svg
              width="56"
              height="48"
              viewBox="0 0 56 48"
              fill="none"
              className="size-full"
            >
              <path
                d="M21.3262 48C29.2218 48 35.1248 41.1795 34.2741 33.7213L41.3408 42.5855C44.0659 46.0044 48.226 47.9993 52.6297 47.999H56V47.0195H52.6297C48.5297 47.0197 44.6562 45.1622 42.1191 41.979L12.975 5.41454C10.2499 1.99571 6.08971 9.14637e-05 1.68612 -4.76837e-07H0V0.979591H1.68612C5.78608 0.979683 9.65967 2.8379 12.1968 6.02105L32.9509 32.0596C34.9913 39.6006 29.2418 47.0204 21.3262 47.0204H0V48H21.3262Z"
                fill="currentColor"
                className="opacity-20"
              />
            </svg>
          </div>

          {/* Center Crest & Wordmark */}
          <div className="relative flex h-full items-center justify-center border-current/20 md:px-4 lg:border-b">
            <Link
              href="/"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey) return;
                e.preventDefault();
                navigateWithBrush("/");
              }}
              aria-label="REYAAN Home Threshold"
              className="inline-flex items-center gap-2.5 transition-opacity hover:opacity-80"
            >
              <ReyaanCrest className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" />
              <span className="font-display text-base font-bold tracking-[0.18em] uppercase min-[380px]:text-lg sm:text-xl sm:tracking-[0.26em]">
                REYAAN
              </span>
            </Link>
          </div>

          {/* Right diagonal frame connector */}
          <div aria-hidden="true" className="hidden h-full -scale-x-100 lg:block">
            <svg
              width="56"
              height="48"
              viewBox="0 0 56 48"
              fill="none"
              className="size-full"
            >
              <path
                d="M21.3262 48C29.2218 48 35.1248 41.1795 34.2741 33.7213L41.3408 42.5855C44.0659 46.0044 48.226 47.9993 52.6297 47.999H56V47.0195H52.6297C48.5297 47.0197 44.6562 45.1622 42.1191 41.979L12.975 5.41454C10.2499 1.99571 6.08971 9.14637e-05 1.68612 -4.76837e-07H0V0.979591H1.68612C5.78608 0.979683 9.65967 2.8379 12.1968 6.02105L32.9509 32.0596C34.9913 39.6006 29.2418 47.0204 21.3262 47.0204H0V48H21.3262Z"
                fill="currentColor"
                className="opacity-20"
              />
            </svg>
          </div>

          {/* Right wing: Quick link */}
          <div className="relative flex h-full items-center justify-end gap-x-4 border-current/20 pr-1 lg:border-y lg:pr-4">
            <Link
              href="/realms/gateway"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey) return;
                e.preventDefault();
                navigateWithBrush("/realms/gateway");
              }}
              aria-label="Open The Gateway contact page"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-end gap-x-2 text-xs font-semibold tracking-[0.18em] uppercase transition-opacity hover:opacity-80 lg:min-h-0 lg:min-w-0"
            >
              <DiamondMark className="h-2.5 w-2 text-[#c99d5a]" />
              <span className="hidden md:inline">Gateway</span>
            </Link>
          </div>

          {/* Right outer rounded bracket */}
          <div aria-hidden="true" className="hidden h-full -scale-x-100 lg:block">
            <svg
              width="8"
              height="48"
              viewBox="0 0 8 48"
              fill="none"
              className="size-full"
            >
              <path
                d="M6 47.5H64C71.4558 47.5 77.5 41.4558 77.5 34V14C77.5 6.54416 71.4558 0.5 64 0.5H6C2.96243 0.5 0.5 2.96243 0.5 6V42C0.5 45.0376 2.96243 47.5 6 47.5Z"
                stroke="currentColor"
                className="opacity-20"
              />
            </svg>
          </div>
        </div>
      </motion.header>

      <HamburgerDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        activePath={pathname}
      />
    </>
  );
}
