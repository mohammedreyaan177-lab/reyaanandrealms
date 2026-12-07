"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ChevronUp, ChevronDown } from "lucide-react";
import { IMAGE_MANIFEST } from "@/data/image-manifest";
import { REALMS } from "@/data/realms";
import { PROFILE } from "@/data/profile";
import { getOverlayGradient, getResponsiveImageStyle } from "@/lib/realm-styles";
import { ThorgalHeader } from "@/components/layout/ThorgalHeader";
import { AnchorNav } from "@/components/navigation/AnchorNav";
import { ScrollToExplore } from "@/components/animations/ScrollToExplore";
import { ThorgalBadge } from "@/components/ui/ThorgalBadge";
import { ThorgalButton } from "@/components/ui/ThorgalButton";

const AtmosphericParticles = dynamic(
  () =>
    import("@/components/three/AtmosphericParticles").then(
      (mod) => mod.AtmosphericParticles
    ),
  { ssr: false }
);

interface DoorSlide {
  index: number;
  badge: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  href?: string;
  manifestKey: keyof typeof IMAGE_MANIFEST;
  accentColor: string;
}

const DOOR_SLIDES: DoorSlide[] = [
  {
    index: 0,
    badge: `Threshold 00 · ${PROFILE.name}`,
    title: PROFILE.brand,
    subtitle: `${PROFILE.mantra} — ${PROFILE.tagline}`,
    ctaLabel: PROFILE.cta,
    manifestKey: "opening",
    accentColor: "#C99D5A",
  },
  ...REALMS.map((realm, idx) => ({
    index: idx + 1,
    badge: `Realm ${realm.number} · ${realm.domain}`,
    title: realm.title,
    subtitle: realm.summary,
    ctaLabel: `Discover ${realm.title}`,
    href: realm.href,
    manifestKey: realm.manifestKey,
    accentColor: realm.accentColor,
  })),
];

export function OpeningExperience() {
  const router = useRouter();
  const prefersReduced = useReducedMotion();
  const [activeDoor, setActiveDoor] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const rawPointerX = useMotionValue(0);
  const rawPointerY = useMotionValue(0);
  const pointerX = useSpring(rawPointerX, { stiffness: 68, damping: 24, mass: 0.6 });
  const pointerY = useSpring(rawPointerY, { stiffness: 68, damping: 24, mass: 0.6 });
  const isLockedRef = useRef(false);
  const lockTimerRef = useRef<number | null>(null);
  const wheelAccumRef = useRef(0);
  const wheelInTailRef = useRef(false);
  const wheelTriggeredAtRef = useRef(0);
  const wheelTriggeredDirRef = useRef<1 | -1>(1);
  const wheelLastTimeRef = useRef(0);
  const wheelPrevAbsRef = useRef(0);
  const wheelMinAbsRef = useRef(0);
  const touchStartYRef = useRef(0);
  const touchConsumedRef = useRef(false);
  const activeDoorRef = useRef(0);

  // Prefetch realm routes on idle so entering a realm is instant
  useEffect(() => {
    const timer = window.setTimeout(() => {
      REALMS.forEach((r) => router.prefetch(r.href));
    }, 350);
    return () => window.clearTimeout(timer);
  }, [router]);

  const totalDoors = DOOR_SLIDES.length;
  const currentSlide = DOOR_SLIDES[activeDoor];
  const currentAsset = IMAGE_MANIFEST[currentSlide.manifestKey];

  useEffect(() => {
    activeDoorRef.current = activeDoor;
  }, [activeDoor]);

  const goToDoor = useCallback(
    (nextIndex: number) => {
      if (isLockedRef.current) return;
      const current = activeDoorRef.current;
      const wrapped =
        nextIndex >= totalDoors ? 0 : nextIndex < 0 ? totalDoors - 1 : nextIndex;
      if (wrapped === current) return;

      setDirection(nextIndex > current ? 1 : -1);
      isLockedRef.current = true;
      activeDoorRef.current = wrapped;
      setActiveDoor(wrapped);

      if (lockTimerRef.current !== null) {
        window.clearTimeout(lockTimerRef.current);
      }
      lockTimerRef.current = window.setTimeout(() => {
        isLockedRef.current = false;
        lockTimerRef.current = null;
      }, 600);
    },
    [totalDoors]
  );

  useEffect(() => {
    return () => {
      if (lockTimerRef.current !== null) {
        window.clearTimeout(lockTimerRef.current);
      }
    };
  }, []);

  // Balanced one-scroll / one-motion = one-door controller:
  // ignores tiny accidental twitches (<4px / <26px total), triggers cleanly on natural two-finger travel,
  // and absorbs single-flick inertia without requiring rough scrolling.
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (document.body.style.overflow === "hidden") return;

      const absY = Math.abs(e.deltaY);
      if (absY < 4) return;

      const now = performance.now();
      const dir: 1 | -1 = e.deltaY >= 0 ? 1 : -1;

      if (isLockedRef.current) {
        if (wheelInTailRef.current) {
          wheelPrevAbsRef.current = absY;
          wheelMinAbsRef.current = Math.min(wheelMinAbsRef.current, absY);
          wheelLastTimeRef.current = now;
        }
        return;
      }

      if (wheelInTailRef.current) {
        const sinceTrigger = now - wheelTriggeredAtRef.current;
        const sinceLast = now - wheelLastTimeRef.current;
        const isSameDir = dir === wheelTriggeredDirRef.current;
        const isNewPush =
          absY >= 10 &&
          absY > wheelPrevAbsRef.current + 2 &&
          absY > wheelMinAbsRef.current * 1.45;

        const stillDecayingTail =
          sinceTrigger < 920 &&
          sinceLast < 90 &&
          isSameDir &&
          !isNewPush &&
          absY <= wheelPrevAbsRef.current + 5;

        if (stillDecayingTail) {
          wheelPrevAbsRef.current = absY;
          wheelMinAbsRef.current = Math.min(wheelMinAbsRef.current, absY);
          wheelLastTimeRef.current = now;
          return;
        }

        wheelInTailRef.current = false;
        wheelAccumRef.current = 0;
      }

      if (
        (wheelAccumRef.current !== 0 &&
          Math.sign(e.deltaY) !== Math.sign(wheelAccumRef.current)) ||
        now - wheelLastTimeRef.current > 160
      ) {
        wheelAccumRef.current = 0;
      }

      wheelAccumRef.current += e.deltaY;
      wheelLastTimeRef.current = now;

      if (absY >= 22 || Math.abs(wheelAccumRef.current) >= 26) {
        const stepDir: 1 | -1 = wheelAccumRef.current >= 0 ? 1 : -1;
        wheelAccumRef.current = 0;
        wheelInTailRef.current = true;
        wheelTriggeredAtRef.current = now;
        wheelTriggeredDirRef.current = stepDir;
        wheelPrevAbsRef.current = absY;
        wheelMinAbsRef.current = absY;
        goToDoor(activeDoorRef.current + stepDir);
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0].clientY;
      touchConsumedRef.current = false;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (document.body.style.overflow === "hidden") return;
      if (touchConsumedRef.current || isLockedRef.current) return;
      const deltaY = touchStartYRef.current - e.touches[0].clientY;
      if (Math.abs(deltaY) < 28) return;
      touchConsumedRef.current = true;
      goToDoor(deltaY > 0 ? activeDoorRef.current + 1 : activeDoorRef.current - 1);
    };

    const onTouchEnd = () => {
      touchConsumedRef.current = false;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (document.body.style.overflow === "hidden") return;
      if (e.repeat) return;
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        goToDoor(activeDoorRef.current + 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        goToDoor(activeDoorRef.current - 1);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [goToDoor]);

  // Subtle camera mouse-parallax driven off-thread via MotionValue + spring (0 React re-renders)
  useEffect(() => {
    if (prefersReduced) {
      rawPointerX.set(0);
      rawPointerY.set(0);
      return;
    }
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      rawPointerX.set(nx * -10);
      rawPointerY.set(ny * -8);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [prefersReduced, rawPointerX, rawPointerY]);

  const titleWords = currentSlide.title.split(" ");
  const stackTwoWords =
    titleWords.length === 2 && currentSlide.title.length > 16;

  return (
    <div className="relative h-svh w-full overflow-hidden bg-[#0C1014] text-[#EFEEED]">
      <ThorgalHeader />

      {/* Organic Cross-Dissolve Environmental Backdrop + Camera Sway */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0C1014]"
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={currentAsset.id}
            initial={
              prefersReduced
                ? { opacity: 1 }
                : { opacity: 0, scale: 1.06 }
            }
            animate={{
              opacity: 1,
              scale: 1.02,
            }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
            transition={{
              opacity: { duration: 1.05, ease: [0.16, 1, 0.3, 1] },
              scale: { duration: 1.35, ease: [0.16, 1, 0.3, 1] },
            }}
            style={prefersReduced ? undefined : { x: pointerX, y: pointerY }}
            className="absolute inset-[-18px] will-change-transform"
          >
            <div className="animate-env-breathe absolute inset-0">
              <Image
                src={currentAsset.src}
                alt={currentAsset.alt}
                fill
                priority
                quality={95}
                sizes="100vw"
                style={getResponsiveImageStyle(currentAsset)}
                className="realm-bg-image object-cover"
              />
            </div>
            <div
              style={{
                background: `radial-gradient(ellipse 65% 55% at 52% 45%, ${currentSlide.accentColor}2e 0%, transparent 72%)`,
              }}
              className="animate-env-sheen pointer-events-none absolute inset-0 mix-blend-screen"
            />
          </motion.div>
        </AnimatePresence>

        {/* Per-realm calibrated readability scrim + soft vignette */}
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${getOverlayGradient(
            currentAsset.overlayStrength
          )}`}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(12,16,20,0.18)_0%,rgba(12,16,20,0.62)_100%)]" />
      </div>

      <AtmosphericParticles color={currentSlide.accentColor} />

      {/* Left-Side Numbered AnchorNav (00..06) */}
      <AnchorNav activeIndex={activeDoor} onSelectDoor={goToDoor} />

      {/* Centered Full-Screen Door Stage with Silky Synced Directional Glide */}
      <main
        id="main"
        className="relative z-20 flex h-svh w-full flex-col items-center justify-center overflow-hidden px-6 text-center"
      >
        <AnimatePresence mode="sync" custom={direction}>
          <motion.div
            key={currentSlide.index}
            custom={direction}
            initial={
              prefersReduced
                ? { opacity: 1 }
                : { opacity: 0, y: direction > 0 ? 52 : -52, scale: 0.985 }
            }
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              transition: prefersReduced
                ? { duration: 0 }
                : { duration: 0.72, delay: 0.08, ease: [0.16, 1, 0.3, 1] },
            }}
            exit={
              prefersReduced
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    y: direction > 0 ? -44 : 44,
                    scale: 1.015,
                    transition: { duration: 0.44, ease: [0.4, 0, 0.2, 1] },
                  }
            }
            className="absolute inset-0 mx-auto flex max-w-4xl flex-col items-center justify-center gap-y-7 px-6 sm:gap-y-9"
          >
            <ThorgalBadge>{currentSlide.badge}</ThorgalBadge>

            <h1
              aria-label={currentSlide.title}
              className={`flex justify-center gap-x-[0.32em] gap-y-1 font-display text-[calc(26px+3.8vw)] leading-[1.05] font-bold tracking-[-0.03em] text-[#efeeed] uppercase ${
                stackTwoWords ? "flex-col items-center" : "flex-wrap items-center"
              }`}
            >
              {(() => {
                let charOffset = 0;
                return titleWords.map((word, wIdx) => {
                  const chars = Array.from(word);
                  const wordStart = charOffset;
                  charOffset += chars.length + 1;
                  return (
                    <span
                      key={`${word}-${wIdx}`}
                      className="inline-flex whitespace-nowrap"
                    >
                      {chars.map((char, cIdx) =>
                        prefersReduced ? (
                          <span key={cIdx}>{char}</span>
                        ) : (
                          <span
                            key={cIdx}
                            className="inline-block overflow-y-clip align-bottom"
                          >
                            <motion.span
                              initial={{ y: "105%" }}
                              animate={{ y: "0%" }}
                              transition={{
                                duration: 0.56,
                                ease: [0.16, 1, 0.3, 1],
                                delay: 0.06 + (wordStart + cIdx) * 0.013,
                              }}
                              className="inline-block"
                            >
                              {char}
                            </motion.span>
                          </span>
                        )
                      )}
                    </span>
                  );
                });
              })()}
            </h1>

            <p className="max-w-xl text-sm leading-relaxed tracking-wide text-[#efeeed]/85 sm:text-base">
              {currentSlide.subtitle}
            </p>

            <div className="pt-2">
              {currentSlide.href ? (
                <ThorgalButton href={currentSlide.href} delay={0.12}>
                  {currentSlide.ctaLabel}
                </ThorgalButton>
              ) : (
                <ThorgalButton onClick={() => goToDoor(1)} delay={0.12}>
                  {currentSlide.ctaLabel}
                </ThorgalButton>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Mobile Door Step Controls */}
      <div className="fixed right-5 bottom-5 z-30 flex items-center gap-2 lg:hidden">
        <button
          type="button"
          onClick={() => goToDoor(activeDoor - 1)}
          aria-label="Previous door"
          className="inline-flex size-10 items-center justify-center rounded-sm border border-[#efeeed]/30 bg-black/60 text-[#efeeed]"
        >
          <ChevronUp className="h-4 w-4" />
        </button>
        <span className="font-mono text-xs text-[#efeeed]/85 tabular-nums">
          {String(activeDoor).padStart(2, "0")}/{String(totalDoors - 1).padStart(2, "0")}
        </span>
        <button
          type="button"
          onClick={() => goToDoor(activeDoor + 1)}
          aria-label="Next door"
          className="inline-flex size-10 items-center justify-center rounded-sm border border-[#efeeed]/30 bg-black/60 text-[#efeeed]"
        >
          <ChevronDown className="h-4 w-4" />
        </button>
      </div>

      {/* Bottom-center ScrollToExplore matching thorgal.com */}
      <div className="fixed bottom-0 left-1/2 z-20 -translate-x-1/2">
        <ScrollToExplore
          label={
            activeDoor === totalDoors - 1
              ? "Scroll to return"
              : "Scroll to explore"
          }
          onClick={() => goToDoor(activeDoor + 1)}
        />
      </div>

      {/* Crawlable semantic directory links for search engines */}
      <nav aria-label="Six Realms directory" className="sr-only">
        {REALMS.map((realm) => (
          <Link key={realm.id} href={realm.href}>
            {realm.number} — {realm.title}: {realm.domain}
          </Link>
        ))}
        <a href={PROFILE.github} rel="me noopener noreferrer">
          Mohammed Reyaan GitHub
        </a>
        <a href={PROFILE.linkedin} rel="me noopener noreferrer">
          Mohammed Reyaan LinkedIn
        </a>
      </nav>
    </div>
  );
}
