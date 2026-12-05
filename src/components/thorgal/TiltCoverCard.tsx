"use client";

import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { DiamondMark } from "@/components/ui/Ornaments";

interface TiltCoverCardProps {
  title: string;
  subtitle: string;
  badge?: string;
  imageSrc?: string;
  imageAlt?: string;
  customArtwork?: ReactNode;
  ctaLabel?: string;
  variant?: "album" | "character";
  onClick?: () => void;
}

/**
 * Exact 3D-tilt cover card adapted from thorgal.com's c-carousel & c-listing-albums / personnages:
 * - Pointer-tracked 3D perspective tilt (perspective 500px, maxTilt 12deg, scale 1.06 on hover)
 * - "album" variant: aspect-[270/400] with rising diamond CTA + title/subtitle below
 * - "character" variant: aspect-[270/370] with double inset frame borders (before:mx-3.5/my-5 & after:mx-5/my-3.5)
 */
export function TiltCoverCard({
  title,
  subtitle,
  badge,
  imageSrc,
  imageAlt,
  customArtwork,
  ctaLabel = "Inspect",
  variant = "album",
  onClick,
}: TiltCoverCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, z: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse" || !cardRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const maxTilt = 11;
    setTilt({
      rotateX: maxTilt * (0.5 - y / rect.height),
      rotateY: maxTilt * (x / rect.width - 0.5),
      z: -8,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, z: 0 });
  };

  if (variant === "character") {
    return (
      <button
        ref={cardRef}
        type="button"
        onClick={onClick}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          transform: `perspective(500px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateZ(${tilt.z}px)`,
        }}
        className="group relative flex aspect-[270/370] w-full cursor-pointer flex-col overflow-hidden rounded-xl bg-[#1B242C] text-center transition-transform duration-300 ease-out hover:z-20 hover:scale-[1.05] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c99d5a]"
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
              sizes="(max-width: 768px) 80vw, 25vw"
              className="object-cover select-none"
            />
          )
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/25 transition-opacity duration-300" />

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6">
          {badge && (
            <span className="mb-2 bg-[#e5e5e5] px-2 py-0.5 font-mono text-[10px] font-bold tracking-[0.14em] text-[#22201d] uppercase">
              {badge}
            </span>
          )}
          <p className="font-display text-2xl font-bold text-[#efeeed]">
            {title}
          </p>
          <p className="mt-1.5 font-sans text-xs tracking-wide text-[#efeeed]/80">
            {subtitle}
          </p>
        </div>

        <div className="relative z-10 flex w-full translate-y-full items-center justify-center pb-7 transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0">
          <span className="inline-flex items-center gap-2.5 border-b border-[#efeeed]/30 pb-1.5 font-display text-xs font-bold tracking-[0.16em] text-[#efeeed] uppercase">
            <DiamondMark className="h-2.5 w-2 text-[#b8a88a]" />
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
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: `perspective(500px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateZ(${tilt.z}px)`,
      }}
      className="group relative flex w-full cursor-pointer flex-col text-center transition-transform duration-300 ease-out hover:z-20 hover:scale-[1.05] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c99d5a]"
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
              sizes="(max-width: 768px) 80vw, 25vw"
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

          <div className="translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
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
