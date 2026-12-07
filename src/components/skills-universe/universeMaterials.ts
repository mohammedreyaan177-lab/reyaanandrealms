import * as THREE from "three";
import { UNIVERSE_PALETTE } from "./types";

/**
 * Creates a smooth radial glow texture on an offscreen canvas (no external image fetches).
 */
export function createRadialGlowTexture(
  innerHex = "#FFF6E3",
  midHex = UNIVERSE_PALETTE.champagne,
  size = 128
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, innerHex);
    grad.addColorStop(0.24, midHex);
    grad.addColorStop(0.55, "rgba(214, 189, 138, 0.22)");
    grad.addColorStop(1, "rgba(21, 27, 32, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Creates a subtle brushed-metal roughness variation texture for dark spheres.
 */
export function createBrushedMetalMap(size = 256): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#949494";
    ctx.fillRect(0, 0, size, size);

    for (let y = 0; y < size; y += 2) {
      const shade = 125 + Math.floor(Math.sin(y * 0.37) * 20 + Math.cos(y * 0.13) * 14);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, size, 1);
    }

    // Subtle longitude/latitude micro-seam engraving
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.lineWidth = 1;
    for (let i = 1; i < 6; i++) {
      const pos = (size / 6) * i;
      ctx.beginPath();
      ctx.moveTo(0, pos);
      ctx.lineTo(size, pos);
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Custom GLSL Fresnel rim shader material for soft atmospheric metallic glow
 * without heavy full-screen post-processing bloom.
 */
export function createFresnelGlowMaterial(
  colorHex: string = UNIVERSE_PALETTE.champagne,
  power = 3.2,
  intensity = 0.72
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uPower: { value: power },
      uIntensity: { value: intensity },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormalWorld;
      varying vec3 vViewDir;

      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vNormalWorld = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - worldPos.xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uPower;
      uniform float uIntensity;
      varying vec3 vNormalWorld;
      varying vec3 vViewDir;

      void main() {
        float ndotv = clamp(dot(normalize(vNormalWorld), normalize(vViewDir)), 0.0, 1.0);
        float rim = pow(1.0 - ndotv, uPower) * uIntensity;
        gl_FragColor = vec4(uColor * rim, clamp(rim, 0.0, 0.92));
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.FrontSide,
  });
}
