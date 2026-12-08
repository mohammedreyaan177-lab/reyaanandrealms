"use client";

import { useEffect, useRef } from "react";
import { useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import {
  computeClusterFocusPose,
  computeOverviewCameraPose,
} from "./universeLayout";
import {
  easeExpoInOut,
  easePower3Out,
  runRafTween,
  type TweenHandle,
} from "./tween";
import type { NodeObjectMap } from "./types";

interface CameraRigProps {
  activeCategory: string;
  resetNonce: number;
  zoomCommand: { dir: 1 | -1; nonce: number } | null;
  reducedMotion: boolean;
  universeRootRef: React.RefObject<THREE.Group | null>;
  nodeMapRef: React.MutableRefObject<NodeObjectMap>;
  onUserInteractChange: (interacting: boolean) => void;
}

const TEMP_WORLD = new THREE.Vector3();
const TEMP_DIR = new THREE.Vector3();

export function CameraRig({
  activeCategory,
  resetNonce,
  zoomCommand,
  reducedMotion,
  universeRootRef,
  nodeMapRef,
  onUserInteractChange,
}: CameraRigProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const tweenRef = useRef<TweenHandle | null>(null);
  const hasInitializedRef = useRef(false);
  const userHasOrbitedRef = useRef(false);
  const prevCategoryRef = useRef(activeCategory);
  const prevResetNonceRef = useRef(resetNonce);

  const { camera, size, invalidate } = useThree();

  // Set initial responsive framing on mount, and re-adapt on resize if in untouched overview
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;

    if (!hasInitializedRef.current) {
      const pose = computeOverviewCameraPose(size.width, size.height);
      camera.position.copy(pose.position);
      controls.target.copy(pose.target);
      controls.update();
      hasInitializedRef.current = true;
      invalidate();
      return;
    }

    if (activeCategory === "all" && !userHasOrbitedRef.current) {
      const pose = computeOverviewCameraPose(size.width, size.height);
      camera.position.copy(pose.position);
      controls.target.copy(pose.target);
      controls.update();
      invalidate();
    }
  }, [size.width, size.height, activeCategory, camera, invalidate]);

  // Smooth GSAP camera transitions on category selection or universe reset
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls || !hasInitializedRef.current) return;
    if (
      prevCategoryRef.current === activeCategory &&
      prevResetNonceRef.current === resetNonce
    ) {
      return;
    }
    prevCategoryRef.current = activeCategory;
    prevResetNonceRef.current = resetNonce;

    tweenRef.current?.kill();

    let destPos: THREE.Vector3;
    let destTarget: THREE.Vector3;

    if (activeCategory === "all") {
      userHasOrbitedRef.current = false;
      const pose = computeOverviewCameraPose(size.width, size.height);
      destPos = pose.position;
      destTarget = pose.target;
    } else {
      universeRootRef.current?.updateWorldMatrix(true, true);
      const planetObj = nodeMapRef.current.get(`cat::${activeCategory}`);
      if (planetObj) {
        planetObj.getWorldPosition(TEMP_WORLD);
        const pose = computeClusterFocusPose(TEMP_WORLD, size.width, size.height);
        destPos = pose.position;
        destTarget = pose.target;
      } else {
        const pose = computeOverviewCameraPose(size.width, size.height);
        destPos = pose.position;
        destTarget = pose.target;
      }
    }

    if (reducedMotion) {
      camera.position.copy(destPos);
      controls.target.copy(destTarget);
      controls.update();
      invalidate();
      return;
    }

    const startPosX = camera.position.x;
    const startPosY = camera.position.y;
    const startPosZ = camera.position.z;
    const startTargetX = controls.target.x;
    const startTargetY = controls.target.y;
    const startTargetZ = controls.target.z;

    const handle = runRafTween(1280, easeExpoInOut, (p) => {
      camera.position.set(
        startPosX + (destPos.x - startPosX) * p,
        startPosY + (destPos.y - startPosY) * p,
        startPosZ + (destPos.z - startPosZ) * p
      );
      controls.target.set(
        startTargetX + (destTarget.x - startTargetX) * p,
        startTargetY + (destTarget.y - startTargetY) * p,
        startTargetZ + (destTarget.z - startTargetZ) * p
      );
      controls.update();
      invalidate();
    });

    tweenRef.current = handle;

    return () => {
      handle.kill();
    };
  }, [
    activeCategory,
    resetNonce,
    reducedMotion,
    camera,
    size.width,
    size.height,
    nodeMapRef,
    universeRootRef,
    invalidate,
  ]);

  // Explicit HUD +/- zoom buttons (avoids wheel zoom hijacking page scroll)
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls || !zoomCommand) return;

    tweenRef.current?.kill();

    TEMP_DIR.copy(camera.position).sub(controls.target);
    const currentDist = TEMP_DIR.length();
    if (currentDist < 0.01) return;

    const factor = zoomCommand.dir > 0 ? 0.8 : 1.24;
    const nextDist = THREE.MathUtils.clamp(currentDist * factor, 3.4, 70);
    TEMP_DIR.normalize().multiplyScalar(nextDist);
    const dest = controls.target.clone().add(TEMP_DIR);

    if (reducedMotion) {
      camera.position.copy(dest);
      controls.update();
      invalidate();
      return;
    }

    const startPosX = camera.position.x;
    const startPosY = camera.position.y;
    const startPosZ = camera.position.z;

    const handle = runRafTween(620, easePower3Out, (p) => {
      camera.position.set(
        startPosX + (dest.x - startPosX) * p,
        startPosY + (dest.y - startPosY) * p,
        startPosZ + (dest.z - startPosZ) * p
      );
      controls.update();
      invalidate();
    });
    tweenRef.current = handle;

    return () => {
      handle.kill();
    };
  }, [zoomCommand, camera, reducedMotion, invalidate]);

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.052}
      enablePan={false}
      enableZoom={false}
      rotateSpeed={0.62}
      minDistance={3.2}
      maxDistance={72}
      minPolarAngle={Math.PI * 0.14}
      maxPolarAngle={Math.PI * 0.78}
      onStart={() => {
        userHasOrbitedRef.current = true;
        tweenRef.current?.kill();
        onUserInteractChange(true);
      }}
      onEnd={() => {
        onUserInteractChange(false);
      }}
    />
  );
}
