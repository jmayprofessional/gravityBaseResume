"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { LANDMARK_BY_ID } from "@/data/worldData";
import { LandmarkWrapper } from "./LandmarkWrapper";
import { SunlitWindow } from "./ArchPrimitives";

export function ShimanoHarborPierLandmark() {
  const config = LANDMARK_BY_ID["shimano-harbor-pier"];
  const flagRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (flagRef.current) {
      flagRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 2.4) * 0.25;
    }
  });

  // Pilings extend down to y = -1.28 into Charleston Harbor
  const pilingPositions: [number, number][] = [
    [-3.4, -2.5],
    [0, -2.5],
    [3.4, -2.5],
    [-3.4, 1.5],
    [0, 1.5],
    [3.4, 1.5],
    [-3.4, 5.1],
    [0, 5.1],
    [3.4, 5.1],
  ];

  return (
    <LandmarkWrapper config={config} pinHeight={4.6} ringRadius={4.1}>
      {({ windowGlow }) => (
        <group>
          {/* Wooden Boardwalk Deck extending over water (z in [-3.6, +5.5]) */}
          <mesh position={[0, 0.1, 0.9]} castShadow receiveShadow>
            <boxGeometry args={[7.4, 0.22, 9.1]} />
            <meshStandardMaterial color="#C89B6E" roughness={0.84} />
          </mesh>
          {/* Plank trim border */}
          <mesh position={[0, 0.22, -3.55]} receiveShadow>
            <boxGeometry args={[7.5, 0.08, 0.3]} />
            <meshStandardMaterial color="#B5835A" roughness={0.84} />
          </mesh>

          {/* Harbor Pilings descending below water y = -1.28 */}
          {pilingPositions.map(([px, pz], idx) => (
            <mesh key={idx} position={[px, -0.45, pz]} castShadow>
              <cylinderGeometry args={[0.16, 0.18, 1.66, 8]} />
              <meshStandardMaterial color="#7C5E44" roughness={0.88} />
            </mesh>
          ))}

          {/* Dockhouse / Tackle & Gear Pavilion */}
          <mesh position={[-0.2, 1.25, -0.3]} castShadow receiveShadow>
            <boxGeometry args={[4.4, 2.1, 3.2]} />
            <meshStandardMaterial color="#F6F3EA" roughness={0.78} />
          </mesh>
          <SunlitWindow
            position={[-0.2, 1.32, 1.32]}
            size={[2.9, 0.95, 0.06]}
            glow={windowGlow}
          />

          {/* Striped Blue & Cream Dockhouse Awning */}
          {[-1.8, -0.9, 0, 0.9, 1.8].map((ax, idx) => (
            <mesh
              key={idx}
              position={[ax - 0.1, 2.48, 0.1]}
              rotation={[0.16, 0, 0]}
              castShadow
            >
              <boxGeometry args={[0.88, 0.14, 4.3]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? "#2FA4C4" : "#FFFFFF"}
                roughness={0.76}
              />
            </mesh>
          ))}

          {/* Gear & Rod Display Rack (Shimano / G.Loomis / PowerPro motif) */}
          <group position={[2.55, 0.22, 1.4]}>
            <mesh position={[0, 0.65, 0]} castShadow>
              <boxGeometry args={[0.75, 1.3, 0.35]} />
              <meshStandardMaterial color="#234236" roughness={0.78} />
            </mesh>
            {[-0.2, 0, 0.2].map((rx, idx) => (
              <mesh
                key={idx}
                position={[rx, 1.1, 0.2]}
                rotation={[0.12, 0, 0]}
                castShadow
              >
                <cylinderGeometry args={[0.025, 0.035, 1.9, 6]} />
                <meshStandardMaterial
                  color={idx === 1 ? "#EB5E47" : "#4EC2D9"}
                  roughness={0.5}
                />
              </mesh>
            ))}
          </group>

          {/* Life Preserver Ring */}
          <mesh position={[-2.95, 0.9, 5.25]} rotation={[0.2, 0, 0]}>
            <torusGeometry args={[0.32, 0.09, 8, 16]} />
            <meshStandardMaterial color="#EB5E47" roughness={0.65} />
          </mesh>

          {/* Harbor Flagpole & Pennant */}
          <mesh position={[-2.9, 1.75, 2.8]} castShadow>
            <cylinderGeometry args={[0.04, 0.055, 3.1, 8]} />
            <meshStandardMaterial color="#F6F3EA" roughness={0.6} />
          </mesh>
          <mesh
            ref={flagRef}
            position={[-2.42, 2.95, 2.8]}
            rotation={[0, 0, -0.05]}
            castShadow
          >
            <boxGeometry args={[0.92, 0.48, 0.04]} />
            <meshStandardMaterial color="#2F6F95" roughness={0.75} />
          </mesh>

          {/* Harbor Bollard Lanterns */}
          {[-3.2, 3.2].map((lx, idx) => (
            <group key={idx} position={[lx, 0.22, 4.9]}>
              <mesh position={[0, 0.35, 0]} castShadow>
                <cylinderGeometry args={[0.09, 0.11, 0.7, 8]} />
                <meshStandardMaterial color="#2A3E3A" roughness={0.6} />
              </mesh>
              <mesh position={[0, 0.78, 0]}>
                <sphereGeometry args={[0.12, 8, 8]} />
                <meshStandardMaterial
                  color="#FFF4CC"
                  emissive="#FFE08A"
                  emissiveIntensity={windowGlow}
                />
              </mesh>
            </group>
          ))}
        </group>
      )}
    </LandmarkWrapper>
  );
}
