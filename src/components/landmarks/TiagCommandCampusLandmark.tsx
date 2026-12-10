"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { LANDMARK_BY_ID } from "@/data/worldData";
import { LandmarkWrapper } from "./LandmarkWrapper";
import { PlinthBase, SunlitWindow } from "./ArchPrimitives";

export function TiagCommandCampusLandmark() {
  const config = LANDMARK_BY_ID["tiag-command-campus"];
  const dishRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (dishRef.current) {
      dishRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.9) * 0.7;
    }
  });

  return (
    <LandmarkWrapper config={config} pinHeight={6.4}>
      {({ windowGlow }) => (
        <group>
          <PlinthBase width={7.2} depth={6.8} height={0.24} />

          {/* Left Wing */}
          <mesh position={[-1.8, 1.55, -0.2]} castShadow receiveShadow>
            <boxGeometry args={[2.3, 2.65, 4.2]} />
            <meshStandardMaterial color="#EFE7D6" roughness={0.78} />
          </mesh>
          <mesh position={[-1.8, 3.05, -0.2]} castShadow>
            <boxGeometry args={[2.52, 0.36, 4.42]} />
            <meshStandardMaterial color="#5465B8" roughness={0.74} />
          </mesh>

          {/* Right Wing */}
          <mesh position={[1.8, 1.55, -0.2]} castShadow receiveShadow>
            <boxGeometry args={[2.3, 2.65, 4.2]} />
            <meshStandardMaterial color="#EFE7D6" roughness={0.78} />
          </mesh>
          <mesh position={[1.8, 3.05, -0.2]} castShadow>
            <boxGeometry args={[2.52, 0.36, 4.42]} />
            <meshStandardMaterial color="#5465B8" roughness={0.74} />
          </mesh>

          {/* Central Bridge / Command Skyway */}
          <mesh position={[0, 2.25, -0.2]} castShadow receiveShadow>
            <boxGeometry args={[1.6, 1.3, 2.4]} />
            <meshStandardMaterial color="#F7F3EA" roughness={0.76} />
          </mesh>
          <mesh position={[0, 3.05, -0.2]} castShadow>
            <boxGeometry args={[1.8, 0.36, 2.6]} />
            <meshStandardMaterial color="#5465B8" roughness={0.74} />
          </mesh>

          {/* Arched Courtyard Entry Pillars */}
          <mesh position={[-0.75, 0.9, 0.9]} castShadow>
            <cylinderGeometry args={[0.15, 0.18, 1.4, 8]} />
            <meshStandardMaterial color="#DDD7C8" roughness={0.78} />
          </mesh>
          <mesh position={[0.75, 0.9, 0.9]} castShadow>
            <cylinderGeometry args={[0.15, 0.18, 1.4, 8]} />
            <meshStandardMaterial color="#DDD7C8" roughness={0.78} />
          </mesh>

          {/* Wing Windows */}
          {[-1.8, 1.8].map((wx, wIdx) =>
            [1.15, 2.2].map((wy, yIdx) => (
              <group key={`wing-${wIdx}-${yIdx}`}>
                <SunlitWindow
                  position={[wx, wy, 1.92]}
                  size={[1.35, 0.56, 0.06]}
                  glow={windowGlow}
                />
                <SunlitWindow
                  position={[wx, wy, -2.32]}
                  size={[1.35, 0.56, 0.06]}
                  glow={windowGlow}
                />
              </group>
            ))
          )}
          <SunlitWindow
            position={[0, 2.28, 1.02]}
            size={[0.95, 0.68, 0.06]}
            glow={windowGlow}
          />

          {/* Rooftop DVEIVR Telemetry / Compass Finial */}
          <group position={[0, 3.55, -0.2]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.45, 0.55, 0.65, 12]} />
              <meshStandardMaterial color="#F6F3EA" roughness={0.76} />
            </mesh>
            <group ref={dishRef} position={[0, 0.68, 0]}>
              <mesh rotation={[0.5, 0, 0]} castShadow>
                <cylinderGeometry args={[0.62, 0.12, 0.25, 14]} />
                <meshStandardMaterial color="#E0B24C" roughness={0.4} metalness={0.35} />
              </mesh>
              <mesh position={[0, 0.28, 0.12]}>
                <sphereGeometry args={[0.12, 8, 8]} />
                <meshStandardMaterial
                  color="#4EC2D9"
                  emissive="#4EC2D9"
                  emissiveIntensity={0.8}
                />
              </mesh>
            </group>
          </group>
        </group>
      )}
    </LandmarkWrapper>
  );
}
