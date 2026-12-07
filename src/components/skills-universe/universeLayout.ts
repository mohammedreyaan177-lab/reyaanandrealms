import * as THREE from "three";
import type { TechCategory } from "@/types/realm";
import type {
  CategoryClusterConfig,
  CrossLinkConfig,
  SatelliteConfig,
  UniverseLayoutData,
} from "./types";

/**
 * Balanced radial sector angles (in radians) arranged so the 8 categories
 * spread symmetrically across left/right/upper/lower quadrants without
 * lining up along the camera's central X=0 sightline or crowding neighbors.
 */
const SECTOR_ANGLES_RAD = [
  -2.68, // 0: Languages        (back-left-inner)
  -0.44, // 1: Backend          (back-right-inner)
  2.66,  // 2: Database         (front-left-mid)
  0.46,  // 3: Automation       (front-right-mid)
  -1.98, // 4: API & Testing    (back-left-outer)
  1.12,  // 5: Frontend         (front-right-outer)
  -1.06, // 6: Data & Infra     (back-right-outer)
  2.02,  // 7: Design & Creative(front-left-outer)
];

/**
 * Deterministic spatial layout derived directly from TECH_CONSTELLATION.
 * Assigns each category its own non-intersecting elliptical orbit with
 * generous separation from the central REYAAN sphere and neighboring clusters.
 */
export function buildUniverseLayout(
  categories: TechCategory[]
): UniverseLayoutData {
  const clusters: CategoryClusterConfig[] = categories.map((cat, idx) => {
    const baseRadius = 3.65 + idx * 0.96;
    const orbitRadiusX = baseRadius * 1.18; // Wider horizontal spread for 16:10 frame
    const orbitRadiusZ = baseRadius * 0.85;

    // Gentle coaxial plane progression so rings never criss-cross in 3D space
    const tiltX = 0.035 + (idx - (categories.length - 1) / 2) * 0.011;
    const tiltZ = ((idx % 2 === 0 ? 1 : -1) * 0.022);
    const orbitYOffset = ((idx % 2 === 0 ? 1 : -1) * 0.07) + (idx - 3.5) * 0.02;

    const initialAngle =
      idx < SECTOR_ANGLES_RAD.length
        ? SECTOR_ANGLES_RAD[idx]
        : (idx / Math.max(1, categories.length)) * Math.PI * 2 + 0.32;

    const planetRadius = 0.33 + Math.min(cat.items.length, 6) * 0.018;

    const satellites: SatelliteConfig[] = cat.items.map((tech, sIdx) => {
      const count = Math.max(1, cat.items.length);
      const basePhase = (sIdx / count) * Math.PI * 2 + idx * 0.55;
      const subRadius =
        count >= 5
          ? 0.64 + (sIdx % 2) * 0.14
          : count === 4
          ? 0.64 + (sIdx % 2) * 0.09
          : 0.62 + (sIdx % 2) * 0.06;

      return {
        id: `${cat.id}::${tech}`,
        label: tech,
        categoryId: cat.id,
        categoryName: cat.category,
        index: sIdx,
        subRadius,
        subTiltX: (sIdx % 2 === 0 ? 1 : -1) * (0.24 + sIdx * 0.05),
        subTiltZ: (sIdx % 3 === 0 ? -1 : 1) * (0.16 + sIdx * 0.04),
        initialPhase: basePhase,
        orbitSpeed: 0.075 + (sIdx % 3) * 0.016,
        radius: 0.102 + (sIdx === 0 ? 0.012 : 0),
        yOffset: ((sIdx % 2) - 0.5) * 0.12,
      };
    });

    return {
      id: cat.id,
      category: cat.category,
      index: idx,
      orbitRadiusX,
      orbitRadiusZ,
      orbitYOffset,
      tiltX,
      tiltZ,
      initialAngle,
      // Subtle harmonized orbital drift keeping radial spacing intact over time
      orbitSpeed: 0.013 - idx * 0.00055,
      bobAmplitude: 0.055,
      bobPhase: idx * 0.85,
      planetRadius,
      hasDoubleRing: cat.items.length >= 4,
      ringTiltX: 0.48 + (idx % 3) * 0.1,
      ringTiltZ: (idx % 2 === 0 ? 1 : -1) * 0.28,
      satellites,
    };
  });

  const crossLinks: CrossLinkConfig[] = [];
  const allSatellites = clusters.flatMap((c) => c.satellites);

  return { clusters, crossLinks, allSatellites };
}

/**
 * Samples local 3D coordinates along an inclined elliptical orbital ring.
 */
export function buildOrbitRingPoints(
  radiusX: number,
  radiusZ: number,
  tiltX: number,
  tiltZ: number,
  yOffset = 0,
  segments = 112
): THREE.Vector3[] {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    const pt = new THREE.Vector3();
    evaluateEllipticalOrbitPosition(
      radiusX,
      radiusZ,
      a,
      tiltX,
      tiltZ,
      yOffset,
      pt
    );
    pts.push(pt);
  }
  return pts;
}

/**
 * Evaluates a point on a tilted elliptical (or circular when radiusX===radiusZ)
 * orbital plane without allocating objects per frame.
 */
export function evaluateEllipticalOrbitPosition(
  radiusX: number,
  radiusZ: number,
  angle: number,
  tiltX: number,
  tiltZ: number,
  yOffset: number,
  out: THREE.Vector3
): THREE.Vector3 {
  const x = Math.cos(angle) * radiusX;
  const z = Math.sin(angle) * radiusZ;

  const cosX = Math.cos(tiltX);
  const sinX = Math.sin(tiltX);
  const y1 = -z * sinX;
  const z1 = z * cosX;

  const cosZ = Math.cos(tiltZ);
  const sinZ = Math.sin(tiltZ);
  const x2 = x * cosZ - y1 * sinZ;
  const y2 = x * sinZ + y1 * cosZ;

  out.set(x2, y2 + yOffset, z1);
  return out;
}

/**
 * Circular sub-orbit convenience wrapper for technology satellites.
 */
export function evaluateOrbitPosition(
  radius: number,
  angle: number,
  tiltX: number,
  tiltZ: number,
  bobY: number,
  out: THREE.Vector3
): THREE.Vector3 {
  return evaluateEllipticalOrbitPosition(
    radius,
    radius,
    angle,
    tiltX,
    tiltZ,
    bobY,
    out
  );
}

/**
 * Generates geodesic Fibonacci vertices and chord-connected neural web pairs
 * on a sphere surface for the central REYAAN object.
 */
export function buildNeuralSphereWeb(
  radius: number,
  nodeCount = 46
): { nodes: THREE.Vector3[]; edges: Float32Array } {
  const nodes: THREE.Vector3[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < nodeCount; i++) {
    const y = 1 - (i / (nodeCount - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    nodes.push(
      new THREE.Vector3(
        Math.cos(theta) * r * radius,
        y * radius,
        Math.sin(theta) * r * radius
      )
    );
  }

  const pairCoords: number[] = [];
  const minDist = radius * 0.42;
  const maxDist = radius * 0.78;
  const mid = new THREE.Vector3();
  const aVec = new THREE.Vector3();
  const bVec = new THREE.Vector3();

  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const d = nodes[i].distanceTo(nodes[j]);
      if (d >= minDist && d <= maxDist) {
        const steps = 3;
        for (let s = 0; s < steps; s++) {
          aVec
            .copy(nodes[i])
            .lerp(nodes[j], s / steps)
            .normalize()
            .multiplyScalar(radius);
          bVec
            .copy(nodes[i])
            .lerp(nodes[j], (s + 1) / steps)
            .normalize()
            .multiplyScalar(radius);
          mid.copy(aVec);
          pairCoords.push(mid.x, mid.y, mid.z, bVec.x, bVec.y, bVec.z);
        }
      }
    }
  }

  return { nodes, edges: new Float32Array(pairCoords) };
}

/**
 * Computes responsive overview camera position for FOV 38 so the expanded
 * 12.2-unit elliptical universe fits symmetrically without clipping or
 * excessive perspective distortion across desktop and mobile containers.
 * On portrait/square mobile viewports, elevates the camera angle so elliptical
 * orbits open vertically instead of flattening into a cramped horizontal band.
 */
export function computeOverviewCameraPose(width: number, height: number): {
  position: THREE.Vector3;
  target: THREE.Vector3;
} {
  const aspect = width / Math.max(1, height);

  if (aspect >= 1.48) {
    return {
      position: new THREE.Vector3(0, 11.4, 22.8),
      target: new THREE.Vector3(0, -0.25, 0),
    };
  }

  // Smoothly elevate and pull back as aspect narrows toward mobile portrait
  const narrowT = THREE.MathUtils.clamp((1.48 - aspect) / (1.48 - 0.72), 0, 1);
  const scale = Math.min(2.1, 1.48 / Math.max(0.58, aspect));

  const y = THREE.MathUtils.lerp(11.4 * scale, 19.8 * scale, narrowT);
  const z = THREE.MathUtils.lerp(22.8 * scale, 20.1 * scale, narrowT);

  return {
    position: new THREE.Vector3(0, y, z),
    target: new THREE.Vector3(0, -0.1, 0),
  };
}

/**
 * Computes an oblique, well-spaced camera vantage point focused on a selected
 * category cluster while keeping the central REYAAN core gently visible.
 */
export function computeClusterFocusPose(
  planetWorldPos: THREE.Vector3,
  width: number,
  height: number
): { position: THREE.Vector3; target: THREE.Vector3 } {
  const aspect = width / Math.max(1, height);
  const mobileScale = aspect < 1 ? 1.3 : 1;

  const radialDir = planetWorldPos.clone();
  if (radialDir.lengthSq() < 0.01) {
    radialDir.set(0, 0, 1);
  } else {
    radialDir.normalize();
  }

  const sideTangent = new THREE.Vector3(-radialDir.z, 0, radialDir.x).normalize();

  const target = planetWorldPos.clone().multiplyScalar(0.92);
  const offset = radialDir
    .clone()
    .multiplyScalar(3.4 * mobileScale)
    .addScaledVector(sideTangent, 1.35 * mobileScale);
  offset.y += 1.65 * mobileScale;

  const position = target.clone().add(offset);
  return { position, target };
}
