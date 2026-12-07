import type * as THREE from "three";

export const UNIVERSE_PALETTE = {
  background: "#151B20",
  backgroundDeep: "#0D1216",
  primaryGold: "#D6BD8A",
  champagne: "#E8D7AF",
  secondaryMetallic: "#A99469",
  white: "#F3F0E8",
  obsidian: "#161D24",
  slateMetal: "#1F2933",
  coolRim: "#7A94A8",
} as const;

export type RenderQuality = "high" | "eco";

export interface SatelliteConfig {
  id: string;
  label: string;
  categoryId: string;
  categoryName: string;
  index: number;
  subRadius: number;
  subTiltX: number;
  subTiltZ: number;
  initialPhase: number;
  orbitSpeed: number;
  radius: number;
  yOffset: number;
}

export interface CategoryClusterConfig {
  id: string;
  category: string;
  index: number;
  orbitRadiusX: number;
  orbitRadiusZ: number;
  orbitYOffset: number;
  tiltX: number;
  tiltZ: number;
  initialAngle: number;
  orbitSpeed: number;
  bobAmplitude: number;
  bobPhase: number;
  planetRadius: number;
  hasDoubleRing: boolean;
  ringTiltX: number;
  ringTiltZ: number;
  satellites: SatelliteConfig[];
}

export interface CrossLinkConfig {
  id: string;
  fromCategoryId: string;
  toCategoryId: string;
}

export interface UniverseLayoutData {
  clusters: CategoryClusterConfig[];
  crossLinks: CrossLinkConfig[];
  allSatellites: SatelliteConfig[];
}

export interface SelectedTechState {
  label: string;
  categoryId: string;
  category: string;
}

export interface UniverseAnimProgress {
  core: number;
  rings: number;
  planets: number[];
  satellites: number[];
  connections: number;
}

export interface ProjectedLabelRefMap {
  [nodeId: string]: HTMLButtonElement | null;
}

export type NodeObjectMap = Map<string, THREE.Object3D>;
