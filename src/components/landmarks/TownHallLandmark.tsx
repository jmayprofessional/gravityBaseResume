"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { LANDMARK_BY_ID } from "@/data/worldData";
import { LandmarkWrapper } from "./LandmarkWrapper";
import { PlinthBase } from "./ArchPrimitives";

export function TownHallLandmark() {
  const config = LANDMARK_BY_ID["town-hall"];
  const sprayRef = useRef<THREE.Group>(null);
  const rippleRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (sprayRef.current) {
      sprayRef.current.rotation.y = t * 0.55;
      sprayRef.current.position.y = 1.15 + Math.sin(t * 3.2) * 0.04;
    }
    if (rippleRef.current) {
      const s = 1 + Math.sin(t * 2.6) * 0.05;
      rippleRef.current.scale.set(s, s, 1);
    }
  });

  const leafAngles = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => (i / 8) * Math.PI * 2);
  const jetAngles = [0, 1, 2, 3, 4, 5].map((i) => (i / 6) * Math.PI * 2);

  return (
    <LandmarkWrapper config={config} pinHeight={5.4} ringRadius={3.9}>
      {({ windowGlow }) => (
        <group>
          {/* Waterfront Park Plaza Plinth */}
          <PlinthBase width={7.0} depth={7.0} height={0.22} color="#EFEAE0" />

          {/* Lower Fountain Basin */}
          <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[2.82, 2.94, 0.42, 28]} />
            <meshStandardMaterial color="#E6DFD1" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.54, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[2.56, 28]} />
            <meshStandardMaterial
              color="#4EC2D9"
              emissive="#2FA4C4"
              emissiveIntensity={0.18}
              roughness={0.2}
              metalness={0.12}
            />
          </mesh>
          {/* Animated Water Ripple Ring */}
          <mesh
            ref={rippleRef}
            position={[0, 0.56, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <ringGeometry args={[1.65, 1.85, 28]} />
            <meshBasicMaterial color="#E6FAFF" transparent opacity={0.55} />
          </mesh>

          {/* Fluted Center Column */}
          <mesh position={[0, 0.9, 0]} castShadow>
            <cylinderGeometry args={[0.62, 0.78, 0.95, 16]} />
            <meshStandardMaterial color="#F7F3EA" roughness={0.76} />
          </mesh>

          {/* Upper Tiered Basin */}
          <mesh position={[0, 1.32, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[1.62, 1.25, 0.34, 24]} />
            <meshStandardMaterial color="#EFE9DB" roughness={0.78} />
          </mesh>
          <mesh position={[0, 1.47, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[1.44, 24]} />
            <meshStandardMaterial
              color="#6ED7EC"
              emissive="#4EC2D9"
              emissiveIntensity={0.22}
              roughness={0.18}
            />
          </mesh>

          {/* Pedestal under the Pineapple */}
          <mesh position={[0, 1.68, 0]} castShadow>
            <cylinderGeometry args={[0.48, 0.58, 0.48, 16]} />
            <meshStandardMaterial color="#F8F4EC" roughness={0.75} />
          </mesh>

          {/* Sculpted Charleston Pineapple Body */}
          <group position={[0, 2.52, 0]}>
            <mesh scale={[0.84, 1.15, 0.84]} castShadow>
              <sphereGeometry args={[0.78, 16, 12]} />
              <meshStandardMaterial
                color="#E5A83B"
                roughness={0.55}
                metalness={0.12}
              />
            </mesh>
            {/* Pineapple Diamond Texture Bands */}
            {[-0.36, 0, 0.36].map((ry, idx) => (
              <mesh
                key={idx}
                position={[0, ry, 0]}
                rotation={[Math.PI / 2, 0, 0]}
              >
                <torusGeometry
                  args={[idx === 1 ? 0.66 : 0.56, 0.045, 6, 14]}
                />
                <meshStandardMaterial color="#C88A28" roughness={0.6} />
              </mesh>
            ))}
          </group>

          {/* Lush Emerald Pineapple Crown of Leaves */}
          <group position={[0, 3.45, 0]}>
            <mesh position={[0, 0.42, 0]} castShadow>
              <coneGeometry args={[0.24, 0.95, 7]} />
              <meshStandardMaterial color="#3D7A5E" roughness={0.74} />
            </mesh>
            {leafAngles.map((angle, idx) => (
              <group key={idx} rotation={[0, angle, 0]}>
                <mesh
                  position={[0.32, idx % 2 === 0 ? 0.14 : 0.28, 0]}
                  rotation={[0, 0, idx % 2 === 0 ? -0.68 : -0.45]}
                  castShadow
                >
                  <coneGeometry args={[0.16, 0.78, 5]} />
                  <meshStandardMaterial
                    color={idx % 2 === 0 ? "#4D9A5A" : "#7BC950"}
                    roughness={0.75}
                  />
                </mesh>
              </group>
            ))}
          </group>

          {/* Cascading Fountain Water Arcs */}
          <group ref={sprayRef} position={[0, 1.15, 0]}>
            {jetAngles.map((a, idx) => (
              <group key={idx} rotation={[0, a, 0]}>
                <mesh position={[1.75, -0.18, 0]} rotation={[0, 0, -0.62]}>
                  <cylinderGeometry args={[0.04, 0.08, 0.95, 6]} />
                  <meshStandardMaterial
                    color="#CCF4FC"
                    emissive="#4EC2D9"
                    emissiveIntensity={0.35}
                    transparent
                    opacity={0.78}
                  />
                </mesh>
              </group>
            ))}
          </group>

          {/* 4 Corner Waterfront Park Planters & Glowing Lanterns */}
          {[
            [-2.75, -2.75],
            [2.75, -2.75],
            [-2.75, 2.75],
            [2.75, 2.75],
          ].map(([lx, lz], idx) => (
            <group key={idx} position={[lx, 0.22, lz]}>
              <mesh position={[0, 0.22, 0]} castShadow>
                <boxGeometry args={[0.56, 0.44, 0.56]} />
                <meshStandardMaterial color="#DDD7C8" roughness={0.82} />
              </mesh>
              <mesh position={[0, 0.62, 0]} castShadow>
                <cylinderGeometry args={[0.045, 0.06, 0.55, 6]} />
                <meshStandardMaterial color="#234236" roughness={0.55} />
              </mesh>
              <mesh position={[0, 0.95, 0]}>
                <sphereGeometry args={[0.15, 10, 8]} />
                <meshStandardMaterial
                  color="#FFF4CC"
                  emissive="#FFE08A"
                  emissiveIntensity={windowGlow}
                  roughness={0.22}
                />
              </mesh>
            </group>
          ))}
        </group>
      )}
    </LandmarkWrapper>
  );
}
