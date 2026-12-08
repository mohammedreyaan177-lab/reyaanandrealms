import type { CSSProperties } from "react";
import type { ImageManifestEntry } from "@/types/image";

/**
 * Generates CSS custom properties for responsive object-position
 * defined in image-manifest.ts.
 */
export function getResponsiveImageStyle(entry: ImageManifestEntry): CSSProperties {
  return {
    "--obj-pos-desktop": entry.objectPosition.desktop,
    "--obj-pos-tablet": entry.objectPosition.tablet,
    "--obj-pos-mobile": entry.objectPosition.mobile,
  } as CSSProperties;
}

/**
 * Returns a tailored overlay class based on the image's inspected
 * brightness, negative space, and focal point—never a uniform heavy black wash.
 */
export function getOverlayGradient(strength: ImageManifestEntry["overlayStrength"]): string {
  switch (strength) {
    case "light":
      return "bg-gradient-to-r from-[#0C1014]/78 via-[#0C1014]/40 to-transparent";
    case "directional-left":
      return "bg-gradient-to-r from-[#0C1014]/90 via-[#0C1014]/56 to-[#0C1014]/22";
    case "directional-bottom":
      return "bg-gradient-to-t from-[#0C1014]/94 via-[#0C1014]/58 to-[#0C1014]/42";
    case "medium":
    default:
      return "bg-gradient-to-b from-[#0C1014]/70 via-[#0C1014]/50 to-[#0C1014]/88";
  }
}
