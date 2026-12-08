"use client";

import { useAmbientAudio } from "@/hooks/useAmbientAudio";

/**
 * Bottom-left 5-bar audio visualizer button adapted from thorgal.com's WebGLAudio.astro.
 * OFF by default per user/portfolio specification.
 */
export function WebGLAudioButton() {
  const { enabled, toggle } = useAmbientAudio();

  return (
    <div className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-[max(0.75rem,env(safe-area-inset-left))] z-30 sm:bottom-5 sm:left-5">
      <button
        type="button"
        onClick={toggle}
        aria-pressed={enabled}
        aria-label={enabled ? "Disable ambient sound" : "Enable ambient sound"}
        title={enabled ? "Ambient Sound: On" : "Ambient Sound: Off"}
        className="group flex size-11 cursor-pointer items-center justify-center gap-[3px] rounded-sm border border-[#efeeed]/30 bg-black/60 text-[#efeeed] backdrop-blur-sm transition-colors hover:border-[#efeeed]/60 sm:size-10"
      >
        {[0, 1, 2, 3, 4].map((idx) => (
          <span
            key={idx}
            className={`audio-bar ${enabled ? "is-playing" : ""}`}
            style={{ animationDelay: `${(idx % 4) * 0.1}s` }}
          />
        ))}
        <span className="sr-only">Toggle ambient audio</span>
      </button>
    </div>
  );
}
