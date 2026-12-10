"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { LANDMARK_BY_ID } from "@/data/worldData";
import { LandmarkWrapper } from "./LandmarkWrapper";
import { PlinthBase, SunlitWindow } from "./ArchPrimitives";

export function AiEngineeringLabLandmark() {
  const config = LANDMARK_BY_ID["ai-engineering-lab"];
  const orbRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (orbRef.current) {
      orbRef.current.rotation.y = clock.getElapsedTime() * 0.8;
      orbRef.current.position.y =
        4.8 + Math.sin(clock.getElapsedTime() * 2.0) * 0.1;
    }
  });

  return (
    <LandmarkWrapper config={config} pinHeight={6.6}>
      {({ windowGlow }) => (
        <group>
          <PlinthBase width={7.0} depth={7.0} height={0.22} />

          {/* Main Modern Loft */}
          <mesh position={[-0.4, 1.75, -0.3]} castShadow receiveShadow>
            <boxGeometry args={[4.6, 3.1, 4.4]} />
            <meshStandardMaterial color="#F7F2E8" roughness={0.76} />
          </mesh>

          {/* Coral Terracotta Architectural Roof Slab */}
          <mesh position={[-0.4, 3.45, -0.3]} castShadow>
            <boxGeometry args={[5.1, 0.34, 4.9]} />
            <meshStandardMaterial color="#E26D53" roughness={0.72} />
          </mesh>

          {/* Glowing Skylight */}
          <mesh position={[-0.4, 3.68, -0.3]}>
            <cylinderGeometry args={[0.95, 1.05, 0.16, 16]} />
            <meshStandardMaterial
              color="#D9F6FB"
              emissive="#4EC2D9"
              emissiveIntensity={0.55}
              roughness={0.25}
            />
          </mesh>

          {/* Large Studio Glass Windows */}
          <SunlitWindow
            position={[-0.4, 1.85, 1.92]}
            size={[3.5, 1.85, 0.08]}
            glow={windowGlow}
          />
          <SunlitWindow
            position={[1.92, 1.85, -0.3]}
            size={[0.08, 1.85, 3.2]}
            glow={windowGlow}
          />

          {/* Vertical Timber Louvers on West Facade */}
          {[-1.5, -0.9, -0.3, 0.3, 0.9].map((z, idx) => (
            <mesh key={idx} position={[-2.74, 1.85, z]} castShadow>
              <boxGeometry args={[0.12, 2.4, 0.16]} />
              <meshStandardMaterial color="#C88D58" roughness={0.8} />
            </mesh>
          ))}

          {/* Outdoor Pergola Terrace on SE corner */}
          <group position={[1.4, 0.22, 1.85]}>
            {[-1.0, 1.0].map((px) =>
              [-0.7, 0.7].map((pz) => (
                <mesh
                  key={`post-${px}-${pz}`}
                  position={[px, 0.75, pz]}
                  castShadow
                >
                  <boxGeometry args={[0.14, 1.5, 0.14]} />
                  <meshStandardMaterial color="#B57E4F" roughness={0.82} />
                </mesh>
              ))
            )}
            {[-0.5, 0, 0.5].map((rz, idx) => (
              <mesh key={`beam-${idx}`} position={[0, 1.55, rz]} castShadow>
                <boxGeometry args={[2.35, 0.1, 0.14]} />
                <meshStandardMaterial color="#C88D58" roughness={0.8} />
              </mesh>
            ))}
          </group>

          {/* Animated Spec-Driven AI Rooftop Neural Orb */}
          <group ref={orbRef} position={[-0.4, 4.8, -0.3]}>
            <mesh>
              <icosahedronGeometry args={[0.45, 1]} />
              <meshStandardMaterial
                color="#F2C14E"
                emissive="#FFE08A"
                emissiveIntensity={0.75}
                roughness={0.25}
              />
            </mesh>
            <mesh rotation={[Math.PI / 3, 0.2, 0]}>
              <torusGeometry args={[0.82, 0.04, 8, 24]} />
              <meshStandardMaterial
                color="#4EC2D9"
                emissive="#4EC2D9"
                emissiveIntensity={0.45}
              />
            </mesh>
            <mesh rotation={[-Math.PI / 3, -0.4, 0.4]}>
              <torusGeometry args={[0.82, 0.04, 8, 24]} />
              <meshStandardMaterial
                color="#EB5E47"
                emissive="#EB5E47"
                emissiveIntensity={0.45}
              />
            </mesh>
          </group>
        </group>
      )}
    </LandmarkWrapper>
  );
}
