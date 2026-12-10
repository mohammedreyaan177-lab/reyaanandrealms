"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { ChevronUp, ChevronDown } from "lucide-react";
import { IMAGE_MANIFEST } from "@/data/image-manifest";
import { REALMS } from "@/data/realms";
import { PROFILE } from "@/data/profile";
import { getOverlayGradient, getResponsiveImageStyle } from "@/lib/realm-styles";
import {
  DOOR_TRANSITION_CONFIG,
  createDoorWheelState,
  evaluateDoorWheel,
} from "@/lib/door-scroll";
import { AtmosphericParticles } from "@/components/three/AtmosphericParticles";
import { ThorgalHeader } from "@/components/layout/ThorgalHeader";
import { AnchorNav } from "@/components/navigation/AnchorNav";
import { ScrollToExplore } from "@/components/animations/ScrollToExplore";
import { ThorgalBadge } from "@/components/ui/ThorgalBadge";
import { ThorgalButton } from "@/components/ui/ThorgalButton";
import { DeveloperCreditLink } from "@/components/layout/DeveloperCreditLink";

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
  const prefersReduced = useReducedMotion();
  const [activeDoor, setActiveDoor] = useState(0);
  const [fadingPrevDoor, setFadingPrevDoor] = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const isLockedRef = useRef(false);
  const lockTimerRef = useRef<number | null>(null);
  const prevClearTimerRef = useRef<number | null>(null);
  const wheelStateRef = useRef(createDoorWheelState());
  const touchStartYRef = useRef(0);
  const touchConsumedRef = useRef(false);
  const activeDoorRef = useRef(0);

  const totalDoors = DOOR_SLIDES.length;
  const currentSlide = DOOR_SLIDES[activeDoor];
  const currentAsset = IMAGE_MANIFEST[currentSlide.manifestKey];

  useEffect(() => {
    activeDoorRef.current = activeDoor;
  }, [activeDoor]);

  const goToDoor = useCallback(
    (nextIndex: number, bypassLock = false) => {
      if (isLockedRef.current && !bypassLock) return;
      const current = activeDoorRef.current;
      const wrapped =
        nextIndex >= totalDoors ? 0 : nextIndex < 0 ? totalDoors - 1 : nextIndex;
      if (wrapped === current) return;

      setFadingPrevDoor(current);
      if (prevClearTimerRef.current !== null) {
        window.clearTimeout(prevClearTimerRef.current);
      }
      prevClearTimerRef.current = window.setTimeout(() => {
        setFadingPrevDoor(null);
        prevClearTimerRef.current = null;
      }, DOOR_TRANSITION_CONFIG.backdropFadeDurationMs + 30);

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
      }, DOOR_TRANSITION_CONFIG.lockDurationMs);
    },
    [totalDoors]
  );

  useEffect(() => {
    return () => {
      if (lockTimerRef.current !== null) {
        window.clearTimeout(lockTimerRef.current);
      }
      if (prevClearTimerRef.current !== null) {
        window.clearTimeout(prevClearTimerRef.current);
      }
    };
  }, []);

  // Unified bidirectional scroll configuration shared across all 00 <-> 06 transitions
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (document.body.style.overflow === "hidden") return;
      const wasLocked = isLockedRef.current;
      const step = evaluateDoorWheel(
        wheelStateRef.current,
        e.deltaY,
        performance.now(),
        wasLocked
      );
      if (step !== 0) {
        goToDoor(activeDoorRef.current + step, wasLocked);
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
      if (Math.abs(deltaY) < DOOR_TRANSITION_CONFIG.touch.swipeThresholdPx) return;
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

  const titleWords = currentSlide.title.split(" ");
  const stackTwoWords =
    titleWords.length === 2 && currentSlide.title.length > 16;

  return (
    <div className="relative h-svh w-full overflow-hidden bg-[#0C1014] text-[#EFEEED]">
      <ThorgalHeader />

      {/* Persistent Stacked Environmental Backdrops (preloaded, never unmounted on door change) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0C1014]"
      >
        {DOOR_SLIDES.map((slide) => {
          const slideAsset = IMAGE_MANIFEST[slide.manifestKey];
          const isCurrent = slide.index === activeDoor;
          const isPrevious = slide.index === fadingPrevDoor && fadingPrevDoor !== activeDoor;
          const isFailed = failedImages[slideAsset.id];

          return (
            <div
              key={slideAsset.id}
              className={`absolute inset-0 will-change-[opacity] ${
                isCurrent
                  ? "z-[2] opacity-100 transition-opacity duration-300 ease-out"
                  : isPrevious
                  ? "z-[1] opacity-100"
                  : "z-0 opacity-0"
              }`}
            >
              {!isFailed && (
                <Image
                  src={slideAsset.src}
                  alt={slideAsset.alt}
                  fill
                  preload={slide.index === 0}
                  loading={slide.index === 0 ? undefined : "eager"}
                  decoding={slide.index === 0 ? "sync" : "async"}
                  quality={90}
                  sizes="100vw"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [slideAsset.id]: true }))
                  }
                  style={getResponsiveImageStyle(slideAsset)}
                  className="realm-bg-image object-cover"
                />
              )}
              <div
                style={{
                  background: `radial-gradient(ellipse 65% 55% at 52% 45%, ${slide.accentColor}22 0%, transparent 72%)`,
                }}
                className="pointer-events-none absolute inset-0 mix-blend-screen"
              />
            </div>
          );
        })}

        {/* Per-realm calibrated readability scrim + deep obsidian edge vignette */}
        <div
          className={`relative z-[2] h-full w-full transition-opacity duration-300 ${getOverlayGradient(
            currentAsset.overlayStrength
          )}`}
        />
        <div className="absolute inset-0 z-[3] bg-[radial-gradient(ellipse_60%_56%_at_50%_50%,rgba(12,16,20,0.34)_0%,rgba(12,16,20,0.78)_72%,rgba(12,16,20,0.95)_100%)]" />
      </div>

      <AtmosphericParticles color={currentSlide.accentColor} />

      {/* Left-Side Numbered AnchorNav (00..06) */}
      <AnchorNav activeIndex={activeDoor} onSelectDoor={goToDoor} />

      {/* Centered Full-Screen Door Stage with Crisp Grounded Transition */}
      <main
        id="main"
        className="relative z-20 flex h-svh w-full flex-col items-center justify-center overflow-hidden px-4 pt-[calc(4.75rem+env(safe-area-inset-top))] pb-32 text-center sm:px-6 sm:pb-28 [@media(max-height:540px)]:py-16"
      >
        <AnimatePresence mode="sync" custom={direction}>
          <motion.div
            key={currentSlide.index}
            custom={direction}
            initial={
              prefersReduced
                ? { opacity: 1 }
                : {
                    opacity: 0,
                    y:
                      direction > 0
                        ? DOOR_TRANSITION_CONFIG.stage.enterOffsetY
                        : -DOOR_TRANSITION_CONFIG.stage.enterOffsetY,
                  }
            }
            animate={{
              opacity: 1,
              y: 0,
              transition: prefersReduced
                ? { duration: 0 }
                : {
                    duration: DOOR_TRANSITION_CONFIG.stage.enterDuration,
                    delay: DOOR_TRANSITION_CONFIG.stage.enterDelay,
                    ease: DOOR_TRANSITION_CONFIG.stage.enterEase,
                  },
            }}
            exit={
              prefersReduced
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    y:
                      direction > 0
                        ? -DOOR_TRANSITION_CONFIG.stage.exitOffsetY
                        : DOOR_TRANSITION_CONFIG.stage.exitOffsetY,
                    transition: {
                      duration: DOOR_TRANSITION_CONFIG.stage.exitDuration,
                      ease: DOOR_TRANSITION_CONFIG.stage.exitEase,
                    },
                  }
            }
            className="absolute inset-x-0 top-[calc(4.25rem+env(safe-area-inset-top))] bottom-36 mx-auto flex max-w-4xl flex-col items-center justify-center gap-y-4 px-5 sm:top-0 sm:bottom-28 sm:gap-y-9 sm:px-6 lg:bottom-0 [@media(max-height:540px)]:top-14 [@media(max-height:540px)]:bottom-14 [@media(max-height:540px)]:gap-y-2.5"
          >
            <ThorgalBadge>{currentSlide.badge}</ThorgalBadge>

            <h1
              aria-label={currentSlide.title}
              className={`flex max-w-full justify-center gap-x-[0.28em] gap-y-1 font-display text-[clamp(1.75rem,6.4vw,4.75rem)] leading-[1.04] font-bold tracking-[-0.03em] text-[#efeeed] uppercase [@media(max-height:540px)]:text-[clamp(1.45rem,4.5vw,2.75rem)] ${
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
                                duration: DOOR_TRANSITION_CONFIG.titleChar.duration,
                                ease: DOOR_TRANSITION_CONFIG.titleChar.ease,
                                delay:
                                  DOOR_TRANSITION_CONFIG.titleChar.delayBase +
                                  (wordStart + cIdx) *
                                    DOOR_TRANSITION_CONFIG.titleChar.stagger,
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

            <p className="max-w-xl text-sm leading-relaxed tracking-wide text-[#efeeed]/85 sm:text-base [@media(max-height:500px)]:text-xs [@media(max-height:500px)]:leading-snug">
              {currentSlide.subtitle}
            </p>

            <div className="pt-1 sm:pt-2 [@media(max-height:500px)]:pt-0">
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
      <div className="fixed right-[max(0.75rem,env(safe-area-inset-right))] bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-30 flex items-center gap-2 sm:right-5 sm:bottom-5 lg:hidden">
        <button
          type="button"
          onClick={() => goToDoor(activeDoor - 1)}
          aria-label="Previous door"
          className="inline-flex size-11 cursor-pointer items-center justify-center rounded-sm border border-[#efeeed]/30 bg-black/60 text-[#efeeed] sm:size-10"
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
          className="inline-flex size-11 cursor-pointer items-center justify-center rounded-sm border border-[#efeeed]/30 bg-black/60 text-[#efeeed] sm:size-10"
        >
          <ChevronDown className="h-4 w-4" />
        </button>
      </div>

      {/* Bottom-center ScrollToExplore (positioned cleanly above corner controls & footer credit on mobile/tablet) */}
      <div className="fixed bottom-[max(5.5rem,calc(env(safe-area-inset-bottom)+5.1rem))] left-1/2 z-20 -translate-x-1/2 sm:bottom-8 lg:bottom-0 [@media(max-height:520px)]:hidden">
        <ScrollToExplore
          label={
            activeDoor === totalDoors - 1
              ? "Scroll to return"
              : "Scroll to explore"
          }
          onClick={() => goToDoor(activeDoor + 1)}
        />
      </div>

      {/* Persistent Footer Credit across Threshold doors */}
      <footer
        aria-label="Developer attribution"
        className="fixed inset-x-4 bottom-[max(3.65rem,calc(env(safe-area-inset-bottom)+3.35rem))] z-30 flex justify-center sm:inset-x-auto sm:bottom-1.5 sm:left-1/2 sm:-translate-x-1/2 lg:right-5 lg:bottom-4 lg:left-auto lg:translate-x-0 max-lg:[@media(max-height:520px)]:hidden"
      >
        <DeveloperCreditLink compact />
      </footer>

      {/* Crawlable semantic directory links for search engines */}
      <nav aria-label="Six Realms directory" className="sr-only">
        <p>Reyaan · Mohammed Reyaan · Mohammed Reyaan N — Official Portfolio</p>
        {REALMS.map((realm) => (
          <Link key={realm.id} href={realm.href}>
            {realm.number} — {realm.title}: {realm.domain}
          </Link>
        ))}
        <a href={PROFILE.github} rel="me noopener noreferrer">
          Mohammed Reyaan N (Reyaan) GitHub
        </a>
        <a href={PROFILE.linkedin} rel="me noopener noreferrer">
          Mohammed Reyaan N (Reyaan) LinkedIn
        </a>
      </nav>
    </div>
  );
}
