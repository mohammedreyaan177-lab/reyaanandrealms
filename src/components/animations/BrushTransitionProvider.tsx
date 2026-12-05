"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { useReducedMotion } from "framer-motion";
import { InkBrushWipe } from "@/components/animations/InkBrushWipe";
import type { RealmId } from "@/types/image";

interface PortalHandoffOptions {
  portalRealmKey?: RealmId;
  label?: string;
}

interface BrushTransitionContextValue {
  isTransitioning: boolean;
  navigateWithBrush: (href: string, options?: PortalHandoffOptions) => void;
}

const BrushTransitionContext = createContext<BrushTransitionContextValue>({
  isTransitioning: false,
  navigateWithBrush: () => {},
});

export function useBrushTransition() {
  return useContext(BrushTransitionContext);
}

/**
 * Coordinates the signature thorgal.com calligraphic ink-brush screen wipe
 * across all route navigations, menu selections, and footer overscroll transitions.
 */
export function BrushTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();

  const [phase, setPhase] = useState<"idle" | "covering" | "unveiling">("idle");
  const [transitionLabel, setTransitionLabel] = useState<string | null>(null);
  const pendingPathRef = useRef<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const navigateWithBrush = useCallback(
    (href: string, options?: PortalHandoffOptions) => {
      if (!href || href === pathname) return;

      if (prefersReduced) {
        router.push(href);
        return;
      }

      clearTimers();
      pendingPathRef.current = href;
      setTransitionLabel(options?.label ?? null);
      setPhase("covering");

      // Wait until jagged ink brush completely covers screen (470ms) before swapping route
      timerRef.current = window.setTimeout(() => {
        router.push(href);
      }, 470);
    },
    [pathname, prefersReduced, router]
  );

  useEffect(() => {
    if (phase === "covering" && pendingPathRef.current === pathname) {
      pendingPathRef.current = null;
      clearTimers();

      // Let new route settle at y=0 behind solid black ink, then sweep brush off to unveil
      timerRef.current = window.setTimeout(() => {
        setPhase("unveiling");
        timerRef.current = window.setTimeout(() => {
          setPhase("idle");
          setTransitionLabel(null);
        }, 640);
      }, 110);
    }
  }, [pathname, phase]);

  // Safety guard so transitions never lock
  useEffect(() => {
    if (phase === "covering") {
      const safety = window.setTimeout(() => {
        setPhase("unveiling");
        window.setTimeout(() => {
          setPhase("idle");
          setTransitionLabel(null);
        }, 640);
      }, 2400);
      return () => window.clearTimeout(safety);
    }
  }, [phase]);

  return (
    <BrushTransitionContext.Provider
      value={{
        isTransitioning: phase !== "idle",
        navigateWithBrush,
      }}
    >
      {children}

      {phase !== "idle" && (
        <>
          <InkBrushWipe phase={phase} />
          {transitionLabel && (
            <div
              aria-hidden="true"
              className={`pointer-events-none fixed inset-0 z-[9996] flex items-center justify-center transition-opacity duration-300 ${
                phase === "covering" ? "opacity-100" : "opacity-0"
              }`}
            >
              <span className="font-display text-xs font-bold tracking-[0.32em] text-[#b8a88a] uppercase">
                {transitionLabel}
              </span>
            </div>
          )}
        </>
      )}
    </BrushTransitionContext.Provider>
  );
}
