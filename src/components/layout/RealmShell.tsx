"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { REALMS } from "@/data/realms";
import { PROFILE } from "@/data/profile";
import { IMAGE_MANIFEST } from "@/data/image-manifest";
import { getOverlayGradient, getResponsiveImageStyle } from "@/lib/realm-styles";
import type { RealmDefinition } from "@/types/realm";
import { ThorgalHeader } from "@/components/layout/ThorgalHeader";
import { AnchorNav } from "@/components/navigation/AnchorNav";
import { ThorgalBadge } from "@/components/ui/ThorgalBadge";
import { ThorgalButton } from "@/components/ui/ThorgalButton";
import { ScrollToExplore } from "@/components/animations/ScrollToExplore";
import {
  BrushHorizonEdge,
  DiamondMark,
  SpearDivider,
} from "@/components/ui/Ornaments";
import { useBrushTransition } from "@/components/animations/BrushTransitionProvider";

const AtmosphericParticles = dynamic(
  () =>
    import("@/components/three/AtmosphericParticles").then(
      (mod) => mod.AtmosphericParticles
    ),
  { ssr: false }
);

interface RealmShellProps {
  realm: RealmDefinition;
  children: ReactNode;
}

/**
 * Full thorgal.com subpage architecture:
 * - Clean vertical spine grid in hero aligning Back link, REALM 0X spine tag,
 *   single-axis diamond-delimited H1, and SpearDivider + normal lining-nums editorial lead.
 * - Adaptive frosted header & AnchorNav over #efeeed parchment editorial body.
 * - Next-Realm Portal Footer with live OverscrollController transitioning to the next realm.
 */
export function RealmShell({ realm, children }: RealmShellProps) {
  const router = useRouter();
  const prefersReduced = useReducedMotion();
  const { navigateWithBrush, isTransitioning } = useBrushTransition();
  const heroRef = useRef<HTMLElement>(null);
  const [isHeroVisible, setIsHeroVisible] = useState(true);

  const rawPointerX = useMotionValue(0);
  const pointerX = useSpring(rawPointerX, {
    stiffness: 68,
    damping: 24,
    mass: 0.6,
  });

  const asset = IMAGE_MANIFEST[realm.manifestKey];
  const currentIndex = REALMS.findIndex((r) => r.id === realm.id);
  const nextRealm = REALMS[(currentIndex + 1) % REALMS.length];
  const nextAsset = IMAGE_MANIFEST[nextRealm.manifestKey];

  const { scrollYProgress: rawScrollProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroScrollProgress = useSpring(rawScrollProgress, {
    stiffness: 118,
    damping: 28,
    mass: 0.45,
    restDelta: 0.0004,
  });

  const bgScale = useTransform(heroScrollProgress, [0, 1], [1.03, 1.13]);
  const bgY = useTransform(heroScrollProgress, [0, 1], ["0%", "10%"]);
  const contentOpacity = useTransform(heroScrollProgress, [0, 0.78], [1, 0.15]);

  const progressRef = useRef(0);
  const displayProgressRef = useRef(0);
  const overscrollRafRef = useRef(0);
  const decayTimerRef = useRef<number | null>(null);
  const touchStartYRef = useRef(0);
  const triggeredRef = useRef(false);
  const maxScrollRef = useRef(0);

  const footerHorizonRef = useRef<HTMLDivElement>(null);
  const footerBgRef = useRef<HTMLDivElement>(null);
  const footerContentRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const progressLabelRef = useRef<HTMLSpanElement>(null);

  const writeOverscrollDom = (next: number) => {
    if (footerHorizonRef.current) {
      footerHorizonRef.current.style.transform = `translate3d(0, ${(-next * 36).toFixed(2)}px, 0)`;
    }
    if (footerBgRef.current) {
      footerBgRef.current.style.transform = `scale(${(1.02 + next * 0.1).toFixed(4)})`;
    }
    if (footerContentRef.current) {
      footerContentRef.current.style.opacity = String(1 - next * 0.4);
    }
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${next.toFixed(4)})`;
    }
    if (progressLabelRef.current) {
      progressLabelRef.current.textContent =
        next > 0.05
          ? `Crossing Threshold · ${Math.round(next * 100)}%`
          : "Keep scrolling down to enter next realm";
    }
  };

  const applyOverscrollDom = (next: number) => {
    progressRef.current = next;
    if (overscrollRafRef.current !== 0) return;

    const tick = () => {
      const target = progressRef.current;
      const curr = displayProgressRef.current;
      const diff = target - curr;
      if (Math.abs(diff) < 0.0015) {
        displayProgressRef.current = target;
        writeOverscrollDom(target);
        overscrollRafRef.current = 0;
        return;
      }
      displayProgressRef.current = curr + diff * 0.18;
      writeOverscrollDom(displayProgressRef.current);
      overscrollRafRef.current = window.requestAnimationFrame(tick);
    };

    overscrollRafRef.current = window.requestAnimationFrame(tick);
  };

  useEffect(() => {
    triggeredRef.current = false;
    progressRef.current = 0;
    displayProgressRef.current = 0;
    writeOverscrollDom(0);
    router.prefetch(nextRealm.href);
    return () => {
      if (overscrollRafRef.current !== 0) {
        window.cancelAnimationFrame(overscrollRafRef.current);
        overscrollRafRef.current = 0;
      }
    };
  }, [realm.id, router, nextRealm.href]);

  // Pause background WebGL particle loop when hero scrolls out of view
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setIsHeroVisible(entry.isIntersecting);
      },
      { threshold: 0.02 }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReduced) {
      rawPointerX.set(0);
      return;
    }
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      rawPointerX.set(nx * -8);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [prefersReduced, rawPointerX]);

  useEffect(() => {
    const updateMaxScroll = () => {
      maxScrollRef.current =
        document.documentElement.scrollHeight - window.innerHeight;
    };
    updateMaxScroll();

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(updateMaxScroll)
        : null;
    resizeObserver?.observe(document.documentElement);
    window.addEventListener("resize", updateMaxScroll, { passive: true });

    const scheduleDecay = () => {
      if (decayTimerRef.current !== null) {
        window.clearTimeout(decayTimerRef.current);
      }
      decayTimerRef.current = window.setTimeout(() => {
        progressRef.current = 0;
        applyOverscrollDom(0);
      }, 480);
    };

    const advanceOverscroll = (delta: number) => {
      if (triggeredRef.current || isTransitioning) return;
      if (document.body.style.overflow === "hidden") return;

      if (window.scrollY < maxScrollRef.current - 28) return;

      const rawNext = progressRef.current + delta * 0.0054;
      const next = rawNext >= 0.96 ? 1 : Math.min(1, rawNext);
      progressRef.current = next;
      applyOverscrollDom(next);

      if (next >= 1) {
        triggeredRef.current = true;
        navigateWithBrush(nextRealm.href, {
          portalRealmKey: nextRealm.manifestKey,
          label: `Realm ${nextRealm.number} · ${nextRealm.title}`,
        });
      } else {
        scheduleDecay();
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (e.deltaY > 0) advanceOverscroll(e.deltaY);
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0].clientY;
    };

    const onTouchMove = (e: TouchEvent) => {
      const deltaY = touchStartYRef.current - e.touches[0].clientY;
      touchStartYRef.current = e.touches[0].clientY;
      if (deltaY > 0) advanceOverscroll(deltaY * 1.4);
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", updateMaxScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      if (decayTimerRef.current !== null) {
        window.clearTimeout(decayTimerRef.current);
      }
    };
  }, [isTransitioning, navigateWithBrush, nextRealm.href, nextRealm.manifestKey, nextRealm.number, nextRealm.title]);

  const titleWords = realm.title.split(" ");

  return (
    <div key={realm.id} className="relative min-h-screen bg-[#efeeed] text-[#22201d]">
      <a
        href="#realm-body"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:rounded focus:bg-[#22201d] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#efeeed]"
      >
        Skip to realm content
      </a>

      <ThorgalHeader currentRealm={realm} adaptiveContrast />
      <AnchorNav activeIndex={currentIndex + 1} adaptiveContrast />

      {/* SECTION 1: Dark Environmental Hero with Unified Vertical Axis Alignment */}
      <section
        ref={heroRef}
        data-door={realm.id}
        data-door-header={realm.id}
        className="relative isolate flex min-h-svh flex-col justify-center overflow-hidden bg-[#0C1014] pt-28 pb-36 text-[#efeeed] lg:pt-32 lg:pb-40"
      >
        {/* Scroll-linked + Mouse-Parallax Realm Environment */}
        <motion.div
          aria-hidden="true"
          style={
            prefersReduced
              ? undefined
              : {
                  scale: bgScale,
                  y: bgY,
                  x: pointerX,
                }
          }
          className="pointer-events-none absolute inset-[-20px] z-0 will-change-transform"
        >
          <div className="animate-env-breathe absolute inset-0">
            <Image
              src={asset.src}
              alt={asset.alt}
              fill
              priority
              quality={95}
              sizes="100vw"
              style={getResponsiveImageStyle(asset)}
              className="realm-bg-image object-cover"
            />
          </div>
          <div
            style={{
              background: `radial-gradient(ellipse 68% 58% at 62% 45%, ${realm.accentColor}2c 0%, transparent 72%)`,
            }}
            className="animate-env-sheen pointer-events-none absolute inset-0 mix-blend-screen"
          />
          <div
            className={`absolute inset-0 ${getOverlayGradient(
              asset.overlayStrength
            )}`}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C1014]/84 via-[#0C1014]/42 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0C1014]/60 via-transparent to-[#0C1014]/75" />
        </motion.div>

        <AtmosphericParticles color={realm.accentColor} active={isHeroVisible} />

        {/* Aligned Grid: Spine Column (w-7) + Main Content Column */}
        <motion.div
          style={prefersReduced ? undefined : { opacity: contentOpacity }}
          className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 lg:pl-24"
        >
          <div className="grid max-w-4xl grid-cols-[28px_1fr] gap-x-4 sm:grid-cols-[34px_1fr] sm:gap-x-7">
            {/* Row 1: Empty spine cell + Back to Realms link aligned cleanly with title */}
            <div aria-hidden="true" />
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="mb-8 sm:mb-10"
            >
              <Link
                href="/"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey) return;
                  e.preventDefault();
                  navigateWithBrush("/");
                }}
                className="group inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] text-[#efeeed]/85 uppercase transition-colors hover:text-[#b8a88a]"
              >
                <DiamondMark className="h-2.5 w-2.5 text-[#b8a88a] transition-transform duration-300 group-hover:rotate-45" />
                <span>Back to Realms</span>
              </Link>
            </motion.div>

            {/* Row 2: Vertical Spine Tag + Monumental H1 */}
            <div className="flex justify-center pt-1.5">
              <ThorgalBadge direction="vertical">
                <span>Realm {realm.number}</span>
              </ThorgalBadge>
            </div>

            <div className="min-w-0">
              <motion.p
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.05 }}
                className="mb-3 font-mono text-[11px] font-bold tracking-[0.24em] text-[#b8a88a] uppercase"
              >
                {realm.domain} · {realm.atmosphereNote}
              </motion.p>

              <h1
                aria-label={realm.title}
                className="flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-[clamp(2.15rem,5vw,4.5rem)] leading-[0.98] font-bold tracking-[-0.02em] text-[#efeeed] uppercase drop-shadow-[0_6px_28px_rgba(0,0,0,0.65)] sm:gap-x-5"
              >
                {titleWords.map((word, idx) => (
                  <span
                    key={`${word}-${idx}`}
                    className="inline-flex items-center gap-x-3 sm:gap-x-5"
                  >
                    {idx > 0 && (
                      <motion.span
                        initial={
                          prefersReduced
                            ? { scale: 1, opacity: 1 }
                            : { scale: 0, opacity: 0 }
                        }
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{
                          duration: 0.35,
                          delay: 0.14 + idx * 0.09,
                        }}
                        className="inline-flex items-center"
                      >
                        <DiamondMark className="h-[0.22em] w-[0.22em] text-[#b8a88a]" />
                      </motion.span>
                    )}
                    <span className="inline-block overflow-y-clip py-0.5">
                      <motion.span
                        initial={
                          prefersReduced
                            ? { y: "0%", opacity: 1 }
                            : { y: "105%", opacity: 0 }
                        }
                        animate={{ y: "0%", opacity: 1 }}
                        transition={{
                          duration: 0.52,
                          ease: [0.22, 1, 0.36, 1],
                          delay: 0.06 + idx * 0.09,
                        }}
                        className="inline-block"
                      >
                        {word}
                      </motion.span>
                    </span>
                  </span>
                ))}
              </h1>
            </div>

            {/* Row 3: Aligned Spear Divider directly under spine tag + Crisp Sentence-Case Lead */}
            <div className="mt-10 flex justify-center sm:mt-12">
              <SpearDivider className="h-32 w-5 text-[#efeeed]/60" />
            </div>

            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.24,
              }}
              className="mt-10 max-w-xl pt-2 sm:mt-12"
            >
              <p className="font-sans text-base leading-[1.75] font-normal text-[#efeeed]/90 [font-variant-numeric:lining-nums] sm:text-lg">
                {realm.summary}
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom Scroll Cue above Torn Horizon */}
        <div className="pointer-events-auto absolute bottom-10 left-1/2 z-30 -translate-x-1/2 sm:bottom-12">
          <ScrollToExplore label="Scroll into realm" href="#realm-body" />
        </div>

        {/* Torn Parchment Horizon Edge transitioning into #efeeed body */}
        <div className="pointer-events-none absolute inset-x-0 -bottom-px z-20">
          <BrushHorizonEdge fill="#efeeed" />
        </div>
      </section>

      {/* SECTION 2: Warm Parchment Editorial Content (#efeeed / #22201d) */}
      <main
        id="realm-body"
        className="relative z-10 bg-[#efeeed] py-16 text-[#22201d] sm:py-24"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:pl-24">
          {children}
        </div>
      </main>

      {/* SECTION 3: Next-Realm Portal Footer with Live Overscroll Portal Handoff */}
      <footer
        data-door-footer={nextRealm.id}
        className="relative isolate flex min-h-[75svh] flex-col items-center justify-center overflow-hidden bg-[#0C1014] px-6 pt-36 pb-24 text-center text-[#efeeed]"
      >
        <div
          ref={footerHorizonRef}
          className="pointer-events-none absolute inset-x-0 -top-px z-20 transition-transform duration-150 ease-out will-change-transform"
        >
          <BrushHorizonEdge fill="#efeeed" flip />
        </div>

        <div
          ref={footerBgRef}
          aria-hidden="true"
          style={{ transform: "scale(1.02)" }}
          className="pointer-events-none absolute inset-0 z-0 transition-transform duration-150 ease-out will-change-transform"
        >
          <div className="animate-env-breathe absolute inset-0">
            <Image
              src={nextAsset.src}
              alt={nextAsset.alt}
              fill
              quality={95}
              sizes="100vw"
              style={getResponsiveImageStyle(nextAsset)}
              className="realm-bg-image object-cover opacity-80"
            />
          </div>
          <div
            style={{
              background: `radial-gradient(ellipse 65% 55% at 50% 42%, ${nextRealm.accentColor}28 0%, transparent 72%)`,
            }}
            className="animate-env-sheen pointer-events-none absolute inset-0 mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C1014]/90 via-[#0C1014]/50 to-[#0C1014]/65" />
        </div>

        <div
          ref={footerContentRef}
          className="relative z-10 flex max-w-3xl flex-col items-center gap-y-6 transition-opacity duration-150"
        >
          <ThorgalBadge>Next Realm · {nextRealm.number}</ThorgalBadge>

          <h2 className="font-display text-4xl font-bold tracking-[-0.02em] text-[#efeeed] uppercase sm:text-6xl">
            {nextRealm.title}
          </h2>

          <p className="max-w-lg font-sans text-base leading-relaxed text-[#efeeed]/85">
            {nextRealm.summary}
          </p>

          <div className="pt-3">
            <ThorgalButton
              href={nextRealm.href}
              portalRealmKey={nextRealm.manifestKey}
            >
              Enter {nextRealm.title}
            </ThorgalButton>
          </div>

          <div className="mt-8 flex flex-col items-center gap-3">
            <span
              ref={progressLabelRef}
              className="font-mono text-[11px] tracking-[0.22em] text-[#b8a88a] uppercase"
            >
              Keep scrolling down to enter next realm
            </span>
            <div className="h-1 w-48 overflow-hidden rounded-full bg-white/15">
              <div
                ref={progressBarRef}
                style={{ transform: "scaleX(0)" }}
                className="h-full origin-left bg-[#b8a88a] transition-transform duration-75"
              />
            </div>
          </div>

          {/* Crawlable Internal Realm Links & Verified Authority Backlinks */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-white/10 pt-6 font-mono text-[11px] tracking-[0.14em] text-[#9AA7B0] uppercase">
            {REALMS.map((r) => (
              <Link
                key={r.id}
                href={r.href}
                className="transition-colors hover:text-[#efeeed]"
              >
                {r.number} · {r.title}
              </Link>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-[11px] text-[#9AA7B0]">
            <a
              href="https://reyaan.me"
              rel="me"
              className="hover:text-[#b8a88a]"
            >
              reyaan.me
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="me noopener noreferrer"
              className="hover:text-[#b8a88a]"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="me noopener noreferrer"
              className="hover:text-[#b8a88a]"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
