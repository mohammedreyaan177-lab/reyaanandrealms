"use client";

import { useState } from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { CREATIVE_GALLERY_STUDIES } from "@/data/image-manifest";
import { RealmLightbox, type LightboxSlide } from "@/components/ui/RealmLightbox";

export function CreativeGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const slides: LightboxSlide[] = CREATIVE_GALLERY_STUDIES.map((study) => ({
    id: study.id,
    src: study.src,
    alt: study.alt,
    title: study.title,
    caption: `${study.subtitle} · ${study.license}`,
  }));

  return (
    <section aria-label="Environmental Art Direction Gallery">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-bold tracking-[0.22em] text-[#474747] uppercase">
            Visual Plates
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold tracking-wide text-[#22201d]">
            Environment &amp; Engineering Visual Studies
          </h3>
        </div>
        <span className="font-mono text-xs text-[#474747]">
          Click any plate to inspect full-screen
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {slides.map((slide, idx) => {
          const study = CREATIVE_GALLERY_STUDIES[idx];
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group relative aspect-video cursor-pointer overflow-hidden border border-[#22201d]/20 bg-[#151B20] text-left transition-colors hover:border-[#22201d]"
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                quality={90}
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                style={{ objectPosition: study?.objectPosition ?? "center center" }}
                className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C1014]/90 via-[#0C1014]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4">
                <span className="font-display text-sm font-bold tracking-wide text-[#efeeed]">
                  {slide.title}
                </span>
                <Maximize2 className="h-4 w-4 text-[#b8a88a] opacity-85 transition group-hover:opacity-100" />
              </div>
            </button>
          );
        })}
      </div>

      <RealmLightbox
        slides={slides}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </section>
  );
}
