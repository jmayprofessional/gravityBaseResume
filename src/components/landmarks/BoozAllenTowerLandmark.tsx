"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { LANDMARK_BY_ID } from "@/data/worldData";
import { LandmarkWrapper } from "./LandmarkWrapper";
import { PlinthBase, SunlitWindow } from "./ArchPrimitives";

export function BoozAllenTowerLandmark() {
  const config = LANDMARK_BY_ID["booz-allen-tower"];
  const beaconRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (beaconRef.current) {
      beaconRef.current.rotation.y = clock.getElapsedTime() * 0.55;
    }
  });

  return (
    <LandmarkWrapper config={config} pinHeight={10.1}>
      {({ windowGlow }) => (
        <group>
          <PlinthBase width={7.2} depth={7.2} height={0.24} />

          {/* Lower Modern Podium */}
          <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
            <boxGeometry args={[5.4, 1.65, 5.2]} />
            <meshStandardMaterial color="#F3EDE0" roughness={0.76} />
          </mesh>
          {/* Gold Podium Trim */}
          <mesh position={[0, 1.92, 0]} castShadow>
            <boxGeometry args={[5.62, 0.16, 5.42]} />
            <meshStandardMaterial
              color="#E0B24C"
              roughness={0.38}
              metalness={0.35}
            />
          </mesh>

          {/* Mid Tower Shaft */}
          <mesh position={[0, 3.6, 0]} castShadow receiveShadow>
            <boxGeometry args={[4.1, 3.2, 4.0]} />
            <meshStandardMaterial color="#E6EEF2" roughness={0.72} />
          </mesh>
          <mesh position={[0, 5.25, 0]} castShadow>
            <boxGeometry args={[4.3, 0.16, 4.2]} />
            <meshStandardMaterial
              color="#E0B24C"
              roughness={0.38}
              metalness={0.35}
            />
          </mesh>

          {/* Upper Crown Tier */}
          <mesh position={[0, 6.25, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.9, 1.85, 2.9]} />
            <meshStandardMaterial color="#3A6B8C" roughness={0.7} />
          </mesh>
          <mesh position={[0, 7.22, 0]} castShadow>
            <boxGeometry args={[3.1, 0.16, 3.1]} />
            <meshStandardMaterial
              color="#E0B24C"
              roughness={0.38}
              metalness={0.35}
            />
          </mesh>

          {/* Podium Entrance Arch + Window Ribbon */}
          <SunlitWindow
            position={[0, 1.0, 2.62]}
            size={[2.8, 0.9, 0.06]}
            glow={windowGlow}
          />
          <SunlitWindow
            position={[2.72, 1.0, 0]}
            size={[0.06, 0.9, 2.8]}
            glow={windowGlow}
          />

          {/* 3 Floors of Glowing Modular Windows (40+ 508 Components motif) */}
          {[2.65, 3.6, 4.55].map((y, rowIdx) =>
            [-1.15, 0, 1.15].map((x, colIdx) => (
              <group key={`win-${rowIdx}-${colIdx}`}>
                <SunlitWindow
                  position={[x, y, 2.02]}
                  size={[0.72, 0.56, 0.06]}
                  glow={windowGlow}
                />
                <SunlitWindow
                  position={[x, y, -2.02]}
                  size={[0.72, 0.56, 0.06]}
                  glow={windowGlow}
                />
                <SunlitWindow
                  position={[2.02, y, x]}
                  size={[0.06, 0.56, 0.72]}
                  glow={windowGlow}
                />
                <SunlitWindow
                  position={[-2.02, y, x]}
                  size={[0.06, 0.56, 0.72]}
                  glow={windowGlow}
                />
              </group>
            ))
          )}

          {/* Crown Windows */}
          {[-0.72, 0.72].map((offset, idx) => (
            <group key={`topwin-${idx}`}>
              <SunlitWindow
                position={[offset, 6.25, 1.47]}
                size={[0.78, 0.85, 0.06]}
                glow={windowGlow}
              />
              <SunlitWindow
                position={[1.47, 6.25, offset]}
                size={[0.06, 0.85, 0.78]}
                glow={windowGlow}
              />
            </group>
          ))}

          {/* Rooftop Spire & Rotating Telemetry Rings */}
          <mesh position={[0, 7.65, 0]} castShadow>
            <boxGeometry args={[1.5, 0.7, 1.5]} />
            <meshStandardMaterial color="#F6F3EA" roughness={0.75} />
          </mesh>
          <mesh position={[0, 8.6, 0]} castShadow>
            <cylinderGeometry args={[0.06, 0.1, 1.4, 8]} />
            <meshStandardMaterial
              color="#E0B24C"
              roughness={0.35}
              metalness={0.45}
            />
          </mesh>
          <group ref={beaconRef} position={[0, 8.35, 0]}>
            <mesh rotation={[0.45, 0, 0.2]}>
              <torusGeometry args={[0.92, 0.045, 8, 28]} />
              <meshStandardMaterial
                color="#4EC2D9"
                emissive="#4EC2D9"
                emissiveIntensity={0.4}
              />
            </mesh>
            <mesh rotation={[-0.45, 0.8, -0.2]}>
              <torusGeometry args={[0.68, 0.045, 8, 24]} />
              <meshStandardMaterial
                color="#F2C14E"
                emissive="#FFE08A"
                emissiveIntensity={0.45}
              />
            </mesh>
          </group>
        </group>
      )}
    </LandmarkWrapper>
  );
}
