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
      return "bg-gradient-to-r from-[#0C1014]/75 via-[#0C1014]/35 to-transparent";
    case "directional-left":
      return "bg-gradient-to-r from-[#0C1014]/88 via-[#0C1014]/52 to-[#0C1014]/15";
    case "directional-bottom":
      return "bg-gradient-to-t from-[#0C1014]/92 via-[#0C1014]/45 to-[#0C1014]/25";
    case "medium":
    default:
      return "bg-gradient-to-b from-[#0C1014]/65 via-[#0C1014]/45 to-[#0C1014]/85";
  }
}
