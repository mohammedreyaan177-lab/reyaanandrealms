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
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0C1014] ${className}`}
    >
      <div className="animate-env-breathe absolute inset-0">
        <Image
          src={asset.src}
          alt={asset.alt}
          fill
          priority={priority}
          quality={95}
          sizes="100vw"
          style={getResponsiveImageStyle(asset)}
          className="realm-bg-image object-cover transition-transform duration-1000 ease-out"
        />
      </div>
      {/* Calibrated directional scrim per realm, never a uniform heavy wash */}
      <div className={`absolute inset-0 ${getOverlayGradient(asset.overlayStrength)}`} />
      {/* Subtle top vignette for header legibility */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0C1014]/70 to-transparent" />
    </div>
  );
}
