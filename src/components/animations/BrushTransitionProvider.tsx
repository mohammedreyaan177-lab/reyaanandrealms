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

  const [phase, setPhase] = useState<"idle" | "covering" | "holding" | "unveiling">("idle");
  const pendingPathRef = useRef<string | null>(null);
  const timerRef = useRef<number | null>(null);
  const coverDoneRef = useRef(false);

  // Prefetch all realm routes on idle so page swaps behind the brush never stall without blocking LCP
  useEffect(() => {
    const prefetchAll = () => {
      router.prefetch("/");
      REALMS.forEach((r) => router.prefetch(r.href));
    };
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof win.requestIdleCallback === "function") {
      const idleId = win.requestIdleCallback(prefetchAll, { timeout: 1500 });
      return () => win.cancelIdleCallback?.(idleId);
    }
    const id = window.setTimeout(prefetchAll, 500);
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
      if (!href) return;
      if (phase === "covering" || phase === "holding") return;
      const targetPath = href.split("#")[0].split("?")[0];
      if (targetPath === pathname) return;

      if (prefersReduced) {
        forceInstantTop();
        router.push(href, { scroll: true });
        return;
      }

      clearTimers();
      coverDoneRef.current = false;
      pendingPathRef.current = targetPath;
      setPhase("covering");

      // Wait until the diagonal ink brush covers 100% of screen (410ms),
      // enter solid black holding state, jump scroll to y=0, and push next route.
      timerRef.current = window.setTimeout(() => {
        coverDoneRef.current = true;
        setPhase("holding");
        forceInstantTop();
        router.push(href, { scroll: false });
      }, 410);
    },
    [pathname, phase, prefersReduced, router]
  );

  // Intercept every internal <a href="/..."> page jump across the whole site so all routes use the ink wipe
  useEffect(() => {
    const onDocumentClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) {
        return;
      }

      try {
        const url = new URL(anchor.href, window.location.origin);
        if (url.origin !== window.location.origin) return;
        const nextPath = url.pathname + url.search + url.hash;
        if (url.pathname === pathname) return;
        e.preventDefault();
        navigateWithBrush(nextPath);
      } catch {
        // Ignore malformed URLs
      }
    };

    document.addEventListener("click", onDocumentClick);
    return () => document.removeEventListener("click", onDocumentClick);
  }, [navigateWithBrush, pathname]);

  useEffect(() => {
    if (
      (phase === "covering" || phase === "holding") &&
      pendingPathRef.current === pathname
    ) {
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
        timerRef.current = window.setTimeout(() => {
          coverDoneRef.current = true;
          setPhase("holding");
          startUnveil();
        }, 140);
      }
    }
  }, [pathname, phase]);

  // Safety guard so transitions never lock
  useEffect(() => {
    if (phase === "covering" || phase === "holding") {
      const safety = window.setTimeout(() => {
        forceInstantTop();
        setPhase("unveiling");
        window.setTimeout(() => {
          setPhase("idle");
        }, 460);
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
