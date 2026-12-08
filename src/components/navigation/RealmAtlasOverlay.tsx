"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Compass, ArrowUpRight } from "lucide-react";
import { REALMS } from "@/data/realms";
import { IMAGE_MANIFEST } from "@/data/image-manifest";
import type { SixRealmSlug } from "@/types/realm";

interface RealmAtlasOverlayProps {
  open: boolean;
  onClose: () => void;
  activeRealm?: SixRealmSlug;
}

export function RealmAtlasOverlay({
  open,
  onClose,
  activeRealm,
}: RealmAtlasOverlayProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Six Realms Atlas Navigation"
      className="fixed inset-0 z-[61] flex flex-col bg-[#0C1014]/95 backdrop-blur-md"
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between border-b border-white/10 px-4 py-4 sm:px-6 sm:py-5">
        <div className="flex items-center gap-3">
          <Compass className="h-5 w-5 text-[#C99D5A]" />
          <span className="font-display text-xs tracking-[0.2em] text-[#E4EAEE] uppercase sm:text-sm sm:tracking-[0.22em]">
            Atlas of the Six Realms
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close realm navigation"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#E4EAEE] transition hover:border-[#C99D5A]/60 hover:text-[#C99D5A]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-4 overflow-y-auto px-4 py-6 sm:grid-cols-2 sm:px-6 sm:py-8 lg:grid-cols-3">
        {REALMS.map((realm) => {
          const asset = IMAGE_MANIFEST[realm.manifestKey];
          const isCurrent = activeRealm === realm.id;

          return (
            <Link
              key={realm.id}
              href={realm.href}
              onClick={onClose}
              className={`group relative flex min-h-[200px] flex-col justify-end overflow-hidden rounded-lg border p-5 transition sm:min-h-[220px] sm:p-6 ${
                isCurrent
                  ? "border-[#C99D5A] ring-1 ring-[#C99D5A]/50"
                  : "border-white/10 hover:border-[#C99D5A]/60"
              }`}
            >
              <Image
                src={asset.src}
                alt={asset.alt}
                fill
                loading="eager"
                quality={90}
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C1014]/95 via-[#0C1014]/55 to-[#0C1014]/25" />
              <div className="relative z-10">
                <div className="flex items-center justify-between text-xs tracking-[0.2em] text-[#C99D5A] uppercase">
                  <span>
                    {realm.number} — {realm.domain}
                  </span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <h2 className="mt-2 overflow-y-clip font-display text-2xl tracking-wide text-[#EFEEED]">
                  {Array.from(realm.title).map((char, cIdx) => (
                    <span
                      key={cIdx}
                      style={{ transitionDelay: `${cIdx * 35}ms` }}
                      className="inline-block transition-transform duration-700 ease-out motion-reduce:duration-0 motion-reduce:delay-0 group-hover:-translate-y-0.5"
                    >
                      {char === " " ? "\u00A0" : char}
                    </span>
                  ))}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#9AA7B0]">
                  {realm.summary}
                </p>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="border-t border-white/10 px-6 py-4 text-center">
        <Link
          href="/"
          onClick={onClose}
          className="text-xs tracking-[0.22em] text-[#9AA7B0] uppercase transition hover:text-[#C99D5A]"
        >
          Return to Opening Threshold
        </Link>
      </div>
    </div>
  );
}
