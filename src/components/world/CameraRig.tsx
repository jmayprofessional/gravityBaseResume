"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { DEFAULT_CAMERA, LANDMARK_BY_ID } from "@/data/worldData";
import { useWorldStore } from "@/store/worldStore";

export function CameraRig() {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera, size } = useThree();

  const selectedLandmark = useWorldStore((s) => s.selectedLandmark);
  const cameraResetTick = useWorldStore((s) => s.cameraResetTick);

  const isTransitioningRef = useRef(false);
  const desiredPosRef = useRef(new THREE.Vector3(...DEFAULT_CAMERA.position));
  const desiredTargetRef = useRef(new THREE.Vector3(...DEFAULT_CAMERA.target));

  useEffect(() => {
    if (selectedLandmark) {
      const cfg = LANDMARK_BY_ID[selectedLandmark];
      const baseTarget = new THREE.Vector3(
        cfg.position[0] + cfg.lookAtOffset[0],
        cfg.position[1] + cfg.lookAtOffset[1],
        cfg.position[2] + cfg.lookAtOffset[2]
      );
      const basePos = new THREE.Vector3(
        cfg.position[0] + cfg.cameraOffset[0],
        cfg.position[1] + cfg.cameraOffset[1],
        cfg.position[2] + cfg.cameraOffset[2]
      );

      // On desktop (>= 768px), shift both target and camera along camera-right
      // so the focused landmark sits cleanly in the open left ~60% beside the right-hand card.
      if (typeof window !== "undefined" && window.innerWidth >= 768) {
        const forward = new THREE.Vector3()
          .subVectors(baseTarget, basePos)
          .normalize();
        const right = new THREE.Vector3()
          .crossVectors(forward, new THREE.Vector3(0, 1, 0))
          .normalize();
        const dist = basePos.distanceTo(baseTarget);
        const shift = right.multiplyScalar(dist * 0.13);
        baseTarget.add(shift);
        basePos.add(shift);
      }

      desiredTargetRef.current.copy(baseTarget);
      desiredPosRef.current.copy(basePos);
      isTransitioningRef.current = true;
    } else {
      const targetVec = new THREE.Vector3(...DEFAULT_CAMERA.target);
      const posVec = new THREE.Vector3(...DEFAULT_CAMERA.position);

      // Pull back slightly on narrower desktop/split-pane windows so both
      // the Don Holt Bridge (left) and Ravenel Bridge (right) stay in view.
      const aspect = size.width / Math.max(1, size.height);
      if (size.width >= 768 && aspect < 1.55) {
        const scale = Math.min(1.42, 1.55 / Math.max(0.85, aspect));
        posVec.sub(targetVec).multiplyScalar(scale).add(targetVec);
      }

      desiredPosRef.current.copy(posVec);
      desiredTargetRef.current.copy(targetVec);
      isTransitioningRef.current = true;
    }
  }, [selectedLandmark, cameraResetTick, size.width, size.height]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;

    if (isTransitioningRef.current) {
      const alpha = 1 - Math.exp(-5.2 * delta);
      camera.position.lerp(desiredPosRef.current, alpha);
      controls.target.lerp(desiredTargetRef.current, alpha);

      if (
        camera.position.distanceTo(desiredPosRef.current) < 0.08 &&
        controls.target.distanceTo(desiredTargetRef.current) < 0.08
      ) {
        camera.position.copy(desiredPosRef.current);
        controls.target.copy(desiredTargetRef.current);
        isTransitioningRef.current = false;
      }
    }

    // Clamp manual pan within extended peninsula + barrier islands bounds
    controls.target.x = THREE.MathUtils.clamp(controls.target.x, -26, 42);
    controls.target.z = THREE.MathUtils.clamp(controls.target.z, -38, 26);
    controls.target.y = THREE.MathUtils.clamp(controls.target.y, -1, 10);
    controls.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.07}
      rotateSpeed={0.68}
      zoomSpeed={0.85}
      panSpeed={0.75}
      minDistance={13}
      maxDistance={148}
      minPolarAngle={0.32}
      maxPolarAngle={Math.PI / 2 - 0.14}
      onStart={() => {
        // Yield immediately when the user grabs/orbits
        isTransitioningRef.current = false;
      }}
    />
  );
}
