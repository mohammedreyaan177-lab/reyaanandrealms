"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export interface LightboxSlide {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
}

interface RealmLightboxProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

/**
 * Full-screen visual inspection modal inspired by thorgal.com's PhotoSwipe gallery.
 * Uses createPortal(document.body) so it always renders cleanly above the header.
 */
export function RealmLightbox({
  slides,
  activeIndex,
  onClose,
  onChangeIndex,
}: RealmLightboxProps) {
  const [mounted, setMounted] = useState(false);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        onChangeIndex((activeIndex + 1) % slides.length);
      }
      if (e.key === "ArrowLeft") {
        onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeIndex, slides.length, onClose, onChangeIndex]);

  if (!mounted) return null;
  const current = activeIndex !== null ? slides[activeIndex] : null;

  return createPortal(
    <AnimatePresence>
      {current && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Inspecting ${current.title}`}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: prefersReduced ? 0 : 0.34, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[9998] flex flex-col justify-between bg-[#0C1014]/95 p-4 backdrop-blur-md sm:p-8"
        >
      <div className="flex items-center justify-between">
        <div>
          <p className="font-mono text-xs text-[#C99D5A]">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(slides.length).padStart(2, "0")}
          </p>
          <h3 className="font-display text-lg text-[#EFEEED]">{current.title}</h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/60 text-[#EFEEED] transition hover:border-[#C99D5A] hover:text-[#C99D5A]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative mx-auto my-4 flex w-full max-w-6xl flex-1 items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.22, ease: "easeOut" }}
            className="relative h-full min-h-[55vh] w-full overflow-hidden rounded-xl border border-white/10 bg-[#1B242C]"
          >
            {!failedSlides[current.id] && (
              <Image
                src={current.src}
                alt={current.alt}
                fill
                loading="eager"
                quality={95}
                sizes="95vw"
                onError={() =>
                  setFailedSlides((prev) => ({ ...prev, [current.id]: true }))
                }
                className="object-contain"
              />
            )}
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          onClick={() =>
            onChangeIndex((activeIndex - 1 + slides.length) % slides.length)
          }
          aria-label="Previous environment"
          className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#0C1014]/85 text-[#EFEEED] transition hover:border-[#C99D5A]"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => onChangeIndex((activeIndex + 1) % slides.length)}
          aria-label="Next environment"
          className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#0C1014]/85 text-[#EFEEED] transition hover:border-[#C99D5A]"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <p className="mx-auto max-w-2xl text-center text-sm text-[#9AA7B0]">
        {current.caption}
      </p>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
