"use client";

import { useState } from "react";
import Image from "next/image";
import type { ImageManifestEntry } from "@/types/image";
import { getOverlayGradient, getResponsiveImageStyle } from "@/lib/realm-styles";

interface EnvironmentBackdropProps {
  asset: ImageManifestEntry;
  priority?: boolean;
  className?: string;
}

export function EnvironmentBackdrop({
  asset,
  priority = false,
  className = "",
}: EnvironmentBackdropProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0C1014] ${className}`}
    >
      {!failed && (
        <Image
          src={asset.src}
          alt={asset.alt}
          fill
          preload={priority}
          loading={priority ? undefined : "eager"}
          quality={90}
          sizes="100vw"
          onError={() => setFailed(true)}
          style={getResponsiveImageStyle(asset)}
          className="realm-bg-image object-cover"
        />
      )}
      {/* Calibrated directional scrim per realm, never a uniform heavy wash */}
      <div className={`absolute inset-0 ${getOverlayGradient(asset.overlayStrength)}`} />
      {/* Subtle top vignette for header legibility */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0C1014]/70 to-transparent" />
    </div>
  );
}
