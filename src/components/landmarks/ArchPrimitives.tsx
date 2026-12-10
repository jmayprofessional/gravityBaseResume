"use client";

import React from "react";

export function SunlitWindow({
  position,
  size,
  glow,
  rotation = [0, 0, 0],
}: {
  position: [number, number, number];
  size: [number, number, number];
  glow: number;
  rotation?: [number, number, number];
}) {
  return (
    <mesh position={position} rotation={rotation}>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color="#FFF4CC"
        emissive="#FFE08A"
        emissiveIntensity={glow}
        roughness={0.22}
      />
    </mesh>
  );
}

export function PlinthBase({
  width = 7.1,
  depth = 7.1,
  height = 0.24,
  color = "#EAE4D6",
}: {
  width?: number;
  depth?: number;
  height?: number;
  color?: string;
}) {
  return (
    <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
      <boxGeometry args={[width, height, depth]} />
      <meshStandardMaterial color={color} roughness={0.82} />
    </mesh>
  );
}
