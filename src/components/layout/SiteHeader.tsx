"use client";

import { useState } from "react";
import Link from "next/link";
import { Compass, Volume2, VolumeX, ArrowLeft } from "lucide-react";
import { useAmbientAudio } from "@/hooks/useAmbientAudio";
import { RealmAtlasOverlay } from "@/components/navigation/RealmAtlasOverlay";
import type { RealmDefinition } from "@/types/realm";

interface SiteHeaderProps {
  currentRealm?: RealmDefinition;
}

export function SiteHeader({ currentRealm }: SiteHeaderProps) {
  const [atlasOpen, setAtlasOpen] = useState(false);
  const { enabled: audioEnabled, toggle: toggleAudio } = useAmbientAudio();

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#0C1014]/55 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="font-display text-lg tracking-[0.26em] text-[#E4EAEE] transition hover:text-[#C99D5A]"
            >
              REYAAN
            </Link>
            {currentRealm && (
              <>
                <span className="hidden h-4 w-px bg-white/15 sm:inline-block" />
                <div className="hidden items-center gap-2 text-xs tracking-[0.18em] text-[#9AA7B0] uppercase sm:flex">
                  <span className="text-[#C99D5A]">{currentRealm.number}</span>
                  <span>{currentRealm.title}</span>
                </div>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {currentRealm && (
              <Link
                href="/"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 text-xs tracking-[0.14em] text-[#E4EAEE] uppercase transition hover:border-[#C99D5A]/60 hover:text-[#C99D5A]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Threshold</span>
              </Link>
            )}

            <button
              type="button"
              onClick={toggleAudio}
              aria-pressed={audioEnabled}
              aria-label={audioEnabled ? "Mute ambient sound" : "Enable ambient sound"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#9AA7B0] transition hover:border-[#C99D5A]/60 hover:text-[#E4EAEE]"
              title={audioEnabled ? "Ambient Sound: On" : "Ambient Sound: Off"}
            >
              {audioEnabled ? (
                <Volume2 className="h-4 w-4 text-[#C99D5A]" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setAtlasOpen(true)}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-[#C99D5A]/45 bg-[#1B242C]/80 px-4 text-xs tracking-[0.16em] text-[#E4EAEE] uppercase transition hover:border-[#C99D5A] hover:bg-[#1B242C]"
            >
              <Compass className="h-4 w-4 text-[#C99D5A]" />
              <span>Realms</span>
            </button>
          </div>
        </div>
      </header>

      <RealmAtlasOverlay
        open={atlasOpen}
        onClose={() => setAtlasOpen(false)}
        activeRealm={currentRealm?.id}
      />
    </>
  );
}
