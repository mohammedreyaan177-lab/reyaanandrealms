export type RealmId =
  | "opening"
  | "origin"
  | "bastion"
  | "automation"
  | "archives"
  | "creative"
  | "gateway";

export type ImageSuitability = "approved" | "rejected" | "replaced";

export type ImageUsage =
  | "full-screen-background"
  | "hero-environment"
  | "mobile-background"
  | "secondary-detail"
  | "discipline-card"
  | "project-card"
  | "project-banner"
  | "gallery-plate";

export interface ImageDimensions {
  width: number;
  height: number;
}

export interface ResponsiveObjectPosition {
  desktop: string;
  tablet: string;
  mobile: string;
}

export interface CropRecommendation {
  desktop: string;
  tablet: string;
  mobile: string;
}

export interface ImageManifestEntry {
  id: string;
  originalFilename: string;
  sourceOrigin: "screens" | "generated" | "wikimedia" | "nasa";
  src: string;
  realm: RealmId;
  usage: ImageUsage;
  suitability: ImageSuitability;
  replacementRequired: boolean;
  qualityAssessment: string;
  focalPoint: string;
  dominantColors: string[];
  lighting: string;
  overlayStrength: "light" | "medium" | "directional-left" | "directional-bottom";
  objectPosition: ResponsiveObjectPosition;
  cropRecommendation: CropRecommendation;
  dimensions: ImageDimensions;
  aspectRatio: number;
  alt: string;
}

export interface RejectedScreenAsset {
  originalFilename: string;
  dimensions: ImageDimensions;
  aspectRatio: number;
  reason: string;
  decision: "rejected";
  replacedBy?: string;
}

export interface CuratedMediaAsset {
  id: string;
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  dimensions: ImageDimensions;
  aspectRatio: number;
  sourceOrigin: "screens" | "wikimedia" | "nasa";
  license: string;
  objectPosition: string;
  usage: ImageUsage;
}
