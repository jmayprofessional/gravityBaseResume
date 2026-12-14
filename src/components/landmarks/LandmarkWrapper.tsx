"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import type { LandmarkConfig } from "@/types/world";
import { useWorldStore } from "@/store/worldStore";

interface LandmarkWrapperProps {
  config: LandmarkConfig;
  pinHeight: number;
  ringRadius?: number;
  showRing?: boolean;
  onSelect?: () => void;
  children: (ctx: {
    windowGlow: number;
    isActive: boolean;
    spotlightMode: boolean;
  }) => React.ReactNode;
}

export function LandmarkWrapper({
  config,
  pinHeight,
  ringRadius = 3.85,
  showRing = true,
  onSelect,
  children,
}: LandmarkWrapperProps) {
  const groupRef = useRef<THREE.Group>(null);

  const selectedLandmark = useWorldStore((s) => s.selectedLandmark);
  const hoveredLandmark = useWorldStore((s) => s.hoveredLandmark);
  const spotlightMode = useWorldStore((s) => s.spotlightMode);
  const timeOfDay = useWorldStore((s) => s.timeOfDay);
  const activeModal = useWorldStore((s) => s.activeModal);
  const viewMode = useWorldStore((s) => s.viewMode);
  const hasEntered = useWorldStore((s) => s.hasEntered);

  const setSelectedLandmark = useWorldStore((s) => s.setSelectedLandmark);
  const setHoveredLandmark = useWorldStore((s) => s.setHoveredLandmark);

  const isSelected = selectedLandmark === config.id;
  const isHovered = hoveredLandmark === config.id;
  const isActive = isSelected || isHovered;
  const isSunset = timeOfDay === "sunset";

  const selectLandmark = () => {
    if (onSelect) {
      onSelect();
    } else {
      setSelectedLandmark(config.id);
    }
  };

  const showPin =
    selectedLandmark === null &&
    activeModal === null &&
    viewMode === "3d" &&
    hasEntered &&
    (spotlightMode || isHovered);

  const windowGlow = isSelected
    ? 1.5
    : isHovered
      ? 1.25
      : spotlightMode
        ? 1.15
        : isSunset
          ? 1.35
          : 0.38;

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetScale = isHovered && !isSelected ? 1.055 : 1.0;
    const targetY = isHovered && !isSelected ? 0.14 : isSelected ? 0.08 : 0.0;
    const k = Math.min(1, delta * 11);
    groupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, k)
    );
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      targetY,
      k
    );
  });

  return (
    <group
      position={config.position}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHoveredLandmark(config.id);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        if (hoveredLandmark === config.id) {
          setHoveredLandmark(null);
        }
        document.body.style.cursor = "auto";
      }}
      onClick={(e) => {
        e.stopPropagation();
        if (e.delta > 6) return;
        selectLandmark();
      }}
    >
      {/* Accent ground ring when hovered, selected, or in Spotlight Mode */}
      {showRing && (isActive || spotlightMode) && (
        <mesh position={[0, 0.07, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[ringRadius - 0.16, ringRadius, 40]} />
          <meshBasicMaterial
            color={config.accentColor}
            transparent
            opacity={isSelected ? 0.85 : spotlightMode ? 0.62 : 0.72}
          />
        </mesh>
      )}

      {/* Soft spotlight accent on the building in Spotlight Mode or active state */}
      {(spotlightMode || isActive) && (
        <pointLight
          position={[0, pinHeight - 0.5, 0]}
          color="#FFF4CC"
          intensity={isActive ? 5.5 : 3.2}
          distance={12}
          decay={1.8}
        />
      )}

      <group ref={groupRef}>
        {children({ windowGlow, isActive, spotlightMode })}
      </group>

      {showPin && (
        <Html
          position={[0, pinHeight, 0]}
          center
          zIndexRange={[10, 0]}
          style={{ pointerEvents: "auto" }}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              selectLandmark();
            }}
            className="group relative flex items-center gap-2 whitespace-nowrap rounded-full border border-black/5 bg-white px-3 py-1.5 text-xs font-semibold text-[#1C2B29] shadow-[0_6px_20px_rgba(28,43,41,0.16)] transition-transform duration-150 hover:scale-105"
          >
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: config.accentColor }}
            />
            <span>{config.shortLabel}</span>
            <span
              aria-hidden="true"
              className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 border-b border-r border-black/5 bg-white"
            />
          </button>
        </Html>
      )}
    </group>
  );
}
