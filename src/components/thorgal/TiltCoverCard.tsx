"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Image from "next/image";
import { DiamondMark } from "@/components/ui/Ornaments";

interface TiltCoverCardProps {
  title: string;
  subtitle: string;
  badge?: string;
  imageSrc?: string;
  imageAlt?: string;
  imagePosition?: string;
  customArtwork?: ReactNode;
  ctaLabel?: string;
  variant?: "album" | "character";
  isOpened?: boolean;
  onClick?: () => void;
  onInspectRect?: (rect: DOMRect) => void;
}

/**
 * Exact 3D-tilt cover card adapted from thorgal.com's c-carousel & c-listing-albums / personnages:
 * - Zero-re-render rAF GPU pointer-tracked 3D perspective tilt
 * - "album" variant: aspect-[270/400] with rising diamond CTA + title/subtitle below
 * - "character" variant: aspect-[270/370] with double inset frame borders
 */
export function TiltCoverCard({
  title,
  subtitle,
  badge,
  imageSrc,
  imageAlt,
  imagePosition = "center center",
  customArtwork,
  ctaLabel = "Inspect",
  variant = "album",
  isOpened = false,
  onClick,
  onInspectRect,
}: TiltCoverCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const rafRef = useRef(0);
  const currentRef = useRef({ rx: 0, ry: 0, z: 0, scale: 1 });
  const targetRef = useRef({ rx: 0, ry: 0, z: 0, scale: 1 });

  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const scheduleApply = () => {
    if (rafRef.current) return;
    const step = () => {
      const el = cardRef.current;
      if (!el) {
        rafRef.current = 0;
        return;
      }
      const c = currentRef.current;
      const t = targetRef.current;
      const factor = 0.16;
      c.rx += (t.rx - c.rx) * factor;
      c.ry += (t.ry - c.ry) * factor;
      c.z += (t.z - c.z) * factor;
      c.scale += (t.scale - c.scale) * factor;

      const done =
        Math.abs(t.rx - c.rx) < 0.02 &&
        Math.abs(t.ry - c.ry) < 0.02 &&
        Math.abs(t.z - c.z) < 0.02 &&
        Math.abs(t.scale - c.scale) < 0.0005;

      if (done) {
        c.rx = t.rx;
        c.ry = t.ry;
        c.z = t.z;
        c.scale = t.scale;
        el.style.transform = `perspective(560px) rotateX(${c.rx.toFixed(2)}deg) rotateY(${c.ry.toFixed(2)}deg) translateZ(${c.z.toFixed(2)}px) scale(${c.scale.toFixed(4)})`;
        rafRef.current = 0;
        return;
      }

      el.style.transform = `perspective(560px) rotateX(${c.rx.toFixed(2)}deg) rotateY(${c.ry.toFixed(2)}deg) translateZ(${c.z.toFixed(2)}px) scale(${c.scale.toFixed(4)})`;
      rafRef.current = window.requestAnimationFrame(step);
    };
    rafRef.current = window.requestAnimationFrame(step);
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse" || !cardRef.current) return;
    rectRef.current = cardRef.current.getBoundingClientRect();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse" || !cardRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = rectRef.current ?? cardRef.current.getBoundingClientRect();
    rectRef.current = rect;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const maxTilt = 11;
    targetRef.current = {
      rx: maxTilt * (0.5 - y / rect.height),
      ry: maxTilt * (x / rect.width - 0.5),
      z: -8,
      scale: 1.045,
    };
    scheduleApply();
  };

  const handlePointerLeave = () => {
    rectRef.current = null;
    targetRef.current = { rx: 0, ry: 0, z: 0, scale: 1 };
    scheduleApply();
  };

  const handleClick = () => {
    if (cardRef.current && onInspectRect) {
      onInspectRect(cardRef.current.getBoundingClientRect());
    }
    onClick?.();
  };

  if (variant === "character") {
    return (
      <button
        ref={cardRef}
        type="button"
        onClick={handleClick}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={`group relative flex aspect-[270/370] w-full cursor-pointer flex-col overflow-hidden rounded-xl bg-[#1B242C] text-center transition-opacity duration-200 will-change-transform hover:z-20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c99d5a] ${
          isOpened ? "opacity-0" : "opacity-100"
        }`}
      >
        {/* Double inset frame borders matching thorgal.com personnages cards */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 mx-3.5 my-5 rounded-xl border border-[#efeeed]/55"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 mx-5 my-3.5 rounded-xl border border-[#efeeed]/45"
        />

        {customArtwork ? (
          <div className="absolute inset-0">{customArtwork}</div>
        ) : (
          imageSrc && (
            <Image
              src={imageSrc}
              alt={imageAlt || title}
              fill
              loading="eager"
              quality={88}
              sizes="(max-width: 639px) 320px, (max-width: 1023px) 50vw, 25vw"
              style={{ objectPosition: imagePosition }}
              className="object-cover select-none"
            />
          )
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/62 to-black/36 transition-opacity duration-300" />

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6">
          {badge && (
            <span className="mb-2 bg-[#e5e5e5] px-2 py-0.5 font-mono text-[10px] font-bold tracking-[0.14em] text-[#22201d] uppercase">
              {badge}
            </span>
          )}
          <p className="font-display text-2xl font-bold text-[#efeeed] drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
            {title}
          </p>
          <p className="mt-1.5 font-sans text-xs font-medium tracking-wide text-[#efeeed]/90 drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">
            {subtitle}
          </p>
        </div>

        <div className="relative z-10 flex w-full translate-y-full items-center justify-center px-7 pb-7 text-center transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0 [@media(hover:none)]:translate-y-0">
          <span className="inline-flex max-w-full items-center gap-2 border-b border-[#efeeed]/30 pb-1.5 font-display text-[11px] font-bold tracking-[0.12em] text-[#efeeed] uppercase sm:gap-2.5 sm:text-xs sm:tracking-[0.16em]">
            <DiamondMark className="h-2.5 w-2 shrink-0 text-[#b8a88a]" />
            <span>{ctaLabel}</span>
          </span>
        </div>
      </button>
    );
  }

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={handleClick}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`group relative flex w-full cursor-pointer flex-col text-center transition-opacity duration-200 will-change-transform hover:z-20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c99d5a] ${
        isOpened ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="relative grid aspect-[270/400] w-full overflow-hidden rounded-xl bg-[#1B242C] shadow-lg">
        {customArtwork ? (
          <div className="absolute inset-0">{customArtwork}</div>
        ) : (
          imageSrc && (
            <Image
              src={imageSrc}
              alt={imageAlt || title}
              fill
              loading="eager"
              quality={88}
              sizes="(max-width: 639px) 320px, (max-width: 1023px) 50vw, 25vw"
              style={{ objectPosition: imagePosition }}
              className="object-cover select-none"
            />
          )
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080C10]/95 via-[#080C10]/35 to-transparent transition-opacity duration-300" />

        {/* Cover Editorial Overlay */}
        <div className="relative z-10 flex flex-col items-center justify-between p-5 text-[#efeeed]">
          <div className="flex w-full items-center justify-between font-mono text-[11px] tracking-[0.18em] text-[#b8a88a] uppercase">
            <span>{badge}</span>
            <DiamondMark className="h-2.5 w-2" />
          </div>

          <div
            className={`px-2 ${
              customArtwork ? "mt-auto pt-12 pb-3" : "my-auto"
            }`}
          >
            <h3 className="font-display text-xl font-bold tracking-wide text-[#efeeed] uppercase sm:text-2xl">
              {title}
            </h3>
            <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#efeeed]/80">
              {subtitle}
            </p>
          </div>

          <div className="translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100">
            <span className="inline-flex items-center gap-2.5 border-b-2 border-[#efeeed]/30 pb-1.5 font-display text-xs font-bold tracking-[0.16em] text-[#efeeed] uppercase">
              <DiamondMark className="h-2.5 w-2 text-[#b8a88a]" />
              <span>{ctaLabel}</span>
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-col items-center justify-center select-none">
        <p className="font-display text-lg font-bold text-[#22201d]">{title}</p>
        <p className="font-sans text-xs font-bold tracking-wide text-[#474747]/75 uppercase">
          {subtitle}
        </p>
      </div>
    </button>
  );
}
