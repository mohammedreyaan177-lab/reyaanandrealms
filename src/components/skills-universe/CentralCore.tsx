"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { buildNeuralSphereWeb } from "./universeLayout";
import { createFresnelGlowMaterial } from "./universeMaterials";
import { UNIVERSE_PALETTE, type RenderQuality, type UniverseAnimProgress } from "./types";

interface CentralCoreProps {
  glowTexture: THREE.CanvasTexture;
  metalMap: THREE.CanvasTexture;
  quality: RenderQuality;
  reducedMotion: boolean;
  isDimmed: boolean;
  animProgressRef: React.MutableRefObject<UniverseAnimProgress>;
  onSelectCore: () => void;
  registerNode: (id: string, obj: THREE.Object3D | null) => void;
}

const CORE_RADIUS = 1.12;

export function CentralCore({
  glowTexture,
  metalMap,
  quality,
  reducedMotion,
  isDimmed,
  animProgressRef,
  onSelectCore,
  registerNode,
}: CentralCoreProps) {
  const rootRef = useRef<THREE.Group>(null);
  const sphereGroupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const nodesMeshRef = useRef<THREE.InstancedMesh>(null);
  const haloSpriteRef = useRef<THREE.Sprite>(null);
  const webLineMatRef = useRef<THREE.LineBasicMaterial>(null);

  const segments = quality === "high" ? 40 : 24;

  const { neuralGeo, nodes, nodeGeo, nodeMat, fresnelMat } = useMemo(() => {
    const web = buildNeuralSphereWeb(
      CORE_RADIUS * 1.018,
      quality === "high" ? 46 : 30
    );
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(web.edges, 3));

    const nGeo = new THREE.SphereGeometry(0.025, 10, 10);
    const nMat = new THREE.MeshBasicMaterial({
      color: UNIVERSE_PALETTE.champagne,
      transparent: true,
      opacity: 0.95,
    });
    const fMat = createFresnelGlowMaterial(UNIVERSE_PALETTE.primaryGold, 2.8, 0.78);

    return {
      neuralGeo: geo,
      nodes: web.nodes,
      nodeGeo: nGeo,
      nodeMat: nMat,
      fresnelMat: fMat,
    };
  }, [quality]);

  // Populate instanced neural junction spheres on surface
  useEffect(() => {
    const mesh = nodesMeshRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    nodes.forEach((pt, idx) => {
      dummy.position.copy(pt);
      const scale = idx % 4 === 0 ? 1.35 : 0.85;
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [nodes]);

  useEffect(() => {
    neuralGeo.attributes.position.needsUpdate = true;
    registerNode("core::REYAAN", rootRef.current);
    return () => {
      registerNode("core::REYAAN", null);
      neuralGeo.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      fresnelMat.dispose();
    };
  }, [registerNode, neuralGeo, nodeGeo, nodeMat, fresnelMat]);

  useFrame((state, delta) => {
    const reveal = animProgressRef.current.core;
    const ringReveal = animProgressRef.current.rings;
    const t = state.clock.elapsedTime;

    if (rootRef.current) {
      const targetScale = THREE.MathUtils.clamp(reveal, 0.001, 1);
      rootRef.current.scale.setScalar(targetScale);
      if (!reducedMotion) {
        rootRef.current.position.y = Math.sin(t * 0.7) * 0.06;
      } else {
        rootRef.current.position.y = 0;
      }
    }

    if (sphereGroupRef.current && !reducedMotion) {
      sphereGroupRef.current.rotation.y += delta * 0.1;
      sphereGroupRef.current.rotation.x = Math.sin(t * 0.28) * 0.08;
    }

    if (ring1Ref.current) {
      ring1Ref.current.scale.setScalar(Math.max(0.001, ringReveal));
      if (!reducedMotion) ring1Ref.current.rotation.z += delta * 0.14;
    }
    if (ring2Ref.current) {
      ring2Ref.current.scale.setScalar(Math.max(0.001, ringReveal));
      if (!reducedMotion) ring2Ref.current.rotation.z -= delta * 0.1;
    }
    if (ring3Ref.current) {
      ring3Ref.current.scale.setScalar(Math.max(0.001, ringReveal));
      if (!reducedMotion) ring3Ref.current.rotation.y += delta * 0.08;
    }

    const dimFactor = isDimmed ? 0.55 : 1;
    const targetIntensity = 0.78 * dimFactor * reveal;
    fresnelMat.uniforms.uIntensity.value = reducedMotion
      ? targetIntensity
      : THREE.MathUtils.damp(
          fresnelMat.uniforms.uIntensity.value,
          targetIntensity,
          5,
          delta
        );

    if (webLineMatRef.current) {
      webLineMatRef.current.opacity = 0.58 * dimFactor * reveal;
    }
    if (haloSpriteRef.current) {
      const pulse = reducedMotion ? 1 : 1 + Math.sin(t * 1.4) * 0.04;
      haloSpriteRef.current.scale.setScalar(4.4 * pulse * reveal);
      haloSpriteRef.current.material.opacity = 0.28 * dimFactor * reveal;
    }
  });

  return (
    <group ref={rootRef}>
      {/* Soft warm atmospheric radial glow behind central core */}
      <sprite ref={haloSpriteRef} scale={[4.4, 4.4, 1]}>
        <spriteMaterial
          map={glowTexture}
          transparent
          opacity={0.28}
          depthWrite={false}
          fog={false}
          blending={THREE.AdditiveBlending}
        />
      </sprite>

      {/* Warm internal golden point light illuminating surrounding orbital rings */}
      <pointLight
        color={UNIVERSE_PALETTE.champagne}
        intensity={isDimmed ? 1.5 : 3.2}
        distance={22}
        decay={1.45}
      />

      {/* Rotating core sphere + geometric neural web */}
      <group
        ref={sphereGroupRef}
        onClick={(e) => {
          e.stopPropagation();
          onSelectCore();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        <mesh castShadow={quality === "high"} receiveShadow={quality === "high"}>
          <sphereGeometry args={[CORE_RADIUS, segments, segments]} />
          <meshPhysicalMaterial
            color={UNIVERSE_PALETTE.obsidian}
            metalness={0.9}
            roughness={0.22}
            roughnessMap={metalMap}
            bumpMap={metalMap}
            bumpScale={0.006}
            clearcoat={0.85}
            clearcoatRoughness={0.14}
            envMapIntensity={1.7}
            emissive="#3A2D18"
            emissiveIntensity={0.22}
          />
        </mesh>

        {/* Subtle golden inner lattice mesh */}
        <mesh>
          <icosahedronGeometry args={[CORE_RADIUS * 1.006, 2]} />
          <meshBasicMaterial
            color={UNIVERSE_PALETTE.secondaryMetallic}
            wireframe
            transparent
            opacity={0.14}
          />
        </mesh>

        {/* Neural-network geodesic connections across the sphere */}
        <lineSegments geometry={neuralGeo}>
          <lineBasicMaterial
            ref={webLineMatRef}
            color={UNIVERSE_PALETTE.champagne}
            transparent
            opacity={0.58}
          />
        </lineSegments>

        {/* Glowing neural junction points */}
        <instancedMesh
          ref={nodesMeshRef}
          args={[nodeGeo, nodeMat, nodes.length]}
        />

        {/* Atmospheric Fresnel rim halo */}
        <mesh material={fresnelMat}>
          <sphereGeometry args={[CORE_RADIUS * 1.045, segments, segments]} />
        </mesh>
      </group>

      {/* Two refined metallic orbital gimbal rings tightly hugging REYAAN core */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 2.35, 0.32, 0]}>
        <torusGeometry args={[1.44, 0.011, 12, 96]} />
        <meshStandardMaterial
          color={UNIVERSE_PALETTE.primaryGold}
          metalness={0.94}
          roughness={0.22}
          emissive={UNIVERSE_PALETTE.primaryGold}
          emissiveIntensity={0.22}
        />
      </mesh>

      <mesh ref={ring2Ref} rotation={[-Math.PI / 3.2, -0.48, 0.35]}>
        <torusGeometry args={[1.64, 0.0075, 10, 96]} />
        <meshStandardMaterial
          color={UNIVERSE_PALETTE.champagne}
          metalness={0.92}
          roughness={0.25}
          emissive={UNIVERSE_PALETTE.champagne}
          emissiveIntensity={0.18}
          transparent
          opacity={0.72}
        />
      </mesh>

      <mesh ref={ring3Ref} visible={false}>
        <torusGeometry args={[1.72, 0.004, 6, 16]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>
    </group>
  );
}
