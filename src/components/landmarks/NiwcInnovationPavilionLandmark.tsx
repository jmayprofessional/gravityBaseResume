"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { LANDMARK_BY_ID } from "@/data/worldData";
import { LandmarkWrapper } from "./LandmarkWrapper";
import { PlinthBase, SunlitWindow } from "./ArchPrimitives";

export function NiwcInnovationPavilionLandmark() {
  const config = LANDMARK_BY_ID["niwc-innovation-pavilion"];
  const starRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (starRef.current) {
      starRef.current.rotation.y = clock.getElapsedTime() * 0.9;
    }
  });

  return (
    <LandmarkWrapper config={config} pinHeight={6.2}>
      {({ windowGlow }) => (
        <group>
          <PlinthBase width={7.0} depth={6.8} height={0.22} />

          {/* Main Pavilion Core */}
          <mesh position={[0, 1.55, -0.2]} castShadow receiveShadow>
            <boxGeometry args={[4.8, 2.6, 4.2]} />
            <meshStandardMaterial color="#F7F5EE" roughness={0.75} />
          </mesh>

          {/* Sage-Emerald Vue.js SDK Accent Band */}
          <mesh position={[0, 2.75, -0.2]} castShadow>
            <boxGeometry args={[5.05, 0.28, 4.45]} />
            <meshStandardMaterial color="#3D7A5E" roughness={0.72} />
          </mesh>

          {/* Sweeping Cantilevered Coastal Roof */}
          <mesh
            position={[0, 3.25, 0.1]}
            rotation={[0.06, 0, 0]}
            castShadow
          >
            <boxGeometry args={[5.9, 0.24, 5.4]} />
            <meshStandardMaterial color="#EFE7D6" roughness={0.74} />
          </mesh>

          {/* Front Glass Vitrine & Columns */}
          <SunlitWindow
            position={[0, 1.45, 1.92]}
            size={[3.7, 1.85, 0.08]}
            glow={windowGlow}
          />
          <SunlitWindow
            position={[-2.42, 1.45, -0.2]}
            size={[0.08, 1.6, 2.8]}
            glow={windowGlow}
          />
          <SunlitWindow
            position={[2.42, 1.45, -0.2]}
            size={[0.08, 1.6, 2.8]}
            glow={windowGlow}
          />

          {/* Striped Coastal Awning over Front Porch */}
          {[-1.5, -0.5, 0.5, 1.5].map((ax, idx) => (
            <mesh
              key={idx}
              position={[ax, 2.15, 2.38]}
              rotation={[0.38, 0, 0]}
              castShadow
            >
              <boxGeometry args={[0.96, 0.08, 1.1]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? "#3D7A5E" : "#FFFFFF"}
                roughness={0.76}
              />
            </mesh>
          ))}

          {/* Porch Pillars */}
          {[-2.2, 2.2].map((px) => (
            <mesh key={px} position={[px, 1.65, 2.45]} castShadow>
              <cylinderGeometry args={[0.11, 0.12, 2.85, 8]} />
              <meshStandardMaterial color="#DDD7C8" roughness={0.78} />
            </mesh>
          ))}

          {/* Rotating NIWC Innovation Star Award on Roof */}
          <group ref={starRef} position={[0, 4.15, 0.1]}>
            <mesh castShadow>
              <octahedronGeometry args={[0.58, 0]} />
              <meshStandardMaterial
                color="#F2C14E"
                emissive="#FFE08A"
                emissiveIntensity={0.48}
                roughness={0.32}
                metalness={0.45}
              />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.85, 0.05, 8, 24]} />
              <meshStandardMaterial color="#3D7A5E" roughness={0.5} />
            </mesh>
          </group>
        </group>
      )}
    </LandmarkWrapper>
  );
}
