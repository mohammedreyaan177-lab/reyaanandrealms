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
import { REALMS } from "@/data/realms";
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
  const pendingPathRef = useRef<string | null>(null);
  const timerRef = useRef<number | null>(null);
  const coverDoneRef = useRef(false);

  // Prefetch all realm routes on idle so page swaps behind the brush never stall
  useEffect(() => {
    const id = window.setTimeout(() => {
      router.prefetch("/");
      REALMS.forEach((r) => router.prefetch(r.href));
    }, 250);
    return () => window.clearTimeout(id);
  }, [router]);

  const clearTimers = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const forceInstantTop = () => {
    const html = document.documentElement;
    html.style.scrollBehavior = "auto";
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    html.scrollTop = 0;
    document.body.scrollTop = 0;
  };

  const navigateWithBrush = useCallback(
    (href: string, _options?: PortalHandoffOptions) => {
      if (!href || href === pathname) return;

      if (prefersReduced) {
        forceInstantTop();
        router.push(href, { scroll: true });
        return;
      }

      clearTimers();
      coverDoneRef.current = false;
      pendingPathRef.current = href.split("#")[0].split("?")[0];
      setPhase("covering");

      // Wait until the black ink lines completely cross & seal the screen (390ms),
      // jump scroll to y=0 invisibly behind solid black, then swap route cleanly.
      timerRef.current = window.setTimeout(() => {
        coverDoneRef.current = true;
        forceInstantTop();
        router.push(href, { scroll: false });
      }, 395);
    },
    [pathname, prefersReduced, router]
  );

  useEffect(() => {
    if (phase === "covering" && pendingPathRef.current === pathname) {
      pendingPathRef.current = null;
      clearTimers();

      const startUnveil = () => {
        forceInstantTop();
        let raf1 = 0;
        let raf2 = 0;
        raf1 = window.requestAnimationFrame(() => {
          forceInstantTop();
          raf2 = window.requestAnimationFrame(() => {
            forceInstantTop();
            setPhase("unveiling");
            timerRef.current = window.setTimeout(() => {
              setPhase("idle");
            }, 460);
          });
        });
        return () => {
          window.cancelAnimationFrame(raf1);
          window.cancelAnimationFrame(raf2);
        };
      };

      if (coverDoneRef.current) {
        return startUnveil();
      } else {
        // Wait for cover animation to finish sealing screen before unveiling
        timerRef.current = window.setTimeout(() => {
          coverDoneRef.current = true;
          startUnveil();
        }, 120);
      }
    }
  }, [pathname, phase]);

  // Safety guard so transitions never lock
  useEffect(() => {
    if (phase === "covering") {
      const safety = window.setTimeout(() => {
        forceInstantTop();
        setPhase("unveiling");
        window.setTimeout(() => {
          setPhase("idle");
        }, 480);
      }, 2200);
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

      {phase !== "idle" && <InkBrushWipe phase={phase} />}
    </BrushTransitionContext.Provider>
  );
}
