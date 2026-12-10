"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { LANDMARK_BY_ID } from "@/data/worldData";
import { LandmarkWrapper } from "./LandmarkWrapper";
import { PlinthBase } from "./ArchPrimitives";

export function SullivansOutdoorsLandmark() {
  const config = LANDMARK_BY_ID["sullivans-outdoors"];
  const beaconRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (beaconRef.current) {
      beaconRef.current.rotation.y = clock.getElapsedTime() * 1.1;
    }
  });

  return (
    <LandmarkWrapper config={config} pinHeight={5.6} ringRadius={3.4}>
      {({ windowGlow }) => (
        <group>
          <PlinthBase width={6.2} depth={5.4} height={0.2} color="#F3DFB8" />

          {/* Coastal Marsh & Trail Lawn */}
          <mesh position={[-0.2, 0.21, -0.1]} receiveShadow>
            <boxGeometry args={[5.4, 0.06, 4.3]} />
            <meshStandardMaterial color="#4D9A5A" roughness={0.85} />
          </mesh>

          {/* Winding Wooden Boardwalk Trail */}
          <mesh position={[-0.4, 0.26, 0.85]} rotation={[0, -0.12, 0]} receiveShadow>
            <boxGeometry args={[4.4, 0.07, 0.78]} />
            <meshStandardMaterial color="#C89B6E" roughness={0.84} />
          </mesh>
          <mesh position={[0.45, 0.26, -0.45]} rotation={[0, 0.35, 0]} receiveShadow>
            <boxGeometry args={[2.8, 0.07, 0.7]} />
            <meshStandardMaterial color="#C89B6E" roughness={0.84} />
          </mesh>

          {/* Iconic Sullivan's Island Triangular Black & White Lighthouse */}
          <group position={[-1.15, 0.24, -0.65]}>
            {/* Stone base */}
            <mesh position={[0, 0.16, 0]} castShadow>
              <cylinderGeometry args={[0.92, 1.05, 0.32, 3]} />
              <meshStandardMaterial color="#EAE4D6" roughness={0.8} />
            </mesh>
            {/* Lower White Shaft (3-sided triangular prism) */}
            <mesh position={[0, 1.18, 0]} castShadow>
              <cylinderGeometry args={[0.72, 0.88, 1.85, 3]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.74} />
            </mesh>
            {/* Upper Black Shaft */}
            <mesh position={[0, 2.7, 0]} castShadow>
              <cylinderGeometry args={[0.56, 0.72, 1.25, 3]} />
              <meshStandardMaterial color="#1C2B29" roughness={0.68} />
            </mesh>
            {/* Lantern Gallery & Glowing Beacon */}
            <mesh position={[0, 3.4, 0]} castShadow>
              <cylinderGeometry args={[0.58, 0.58, 0.16, 12]} />
              <meshStandardMaterial color="#EAE4D6" roughness={0.75} />
            </mesh>
            <group ref={beaconRef} position={[0, 3.72, 0]}>
              <mesh>
                <cylinderGeometry args={[0.32, 0.32, 0.45, 10]} />
                <meshStandardMaterial
                  color="#FFF4CC"
                  emissive="#FFE08A"
                  emissiveIntensity={Math.max(1.2, windowGlow)}
                />
              </mesh>
              <mesh position={[0, 0.36, 0]}>
                <coneGeometry args={[0.4, 0.38, 10]} />
                <meshStandardMaterial color="#EB5E47" roughness={0.6} />
              </mesh>
            </group>
          </group>

          {/* Coastal Kayak & Trailhead Shelter */}
          <group position={[1.4, 0.24, -0.6]}>
            <mesh position={[0, 0.45, 0]} castShadow>
              <boxGeometry args={[1.6, 0.9, 1.1]} />
              <meshStandardMaterial color="#F6F3EA" roughness={0.78} />
            </mesh>
            <mesh position={[0, 1.05, 0]} rotation={[0.1, 0, 0]} castShadow>
              <boxGeometry args={[1.9, 0.16, 1.4]} />
              <meshStandardMaterial color="#3D7A5E" roughness={0.72} />
            </mesh>
            {/* Two Kayaks on Rack */}
            <mesh position={[0.1, 0.34, 0.85]} rotation={[0, 0.1, Math.PI / 2]} castShadow>
              <capsuleGeometry args={[0.14, 1.3, 6, 8]} />
              <meshStandardMaterial color="#2FA4C4" roughness={0.55} />
            </mesh>
            <mesh position={[0.1, 0.65, 0.85]} rotation={[0, -0.05, Math.PI / 2]} castShadow>
              <capsuleGeometry args={[0.13, 1.25, 6, 8]} />
              <meshStandardMaterial color="#F2C14E" roughness={0.55} />
            </mesh>
          </group>

          {/* Picnic Bench & Firepit Glow for Outdoors */}
          <group position={[1.4, 0.24, 1.25]}>
            <mesh position={[0, 0.22, 0]} castShadow>
              <boxGeometry args={[0.95, 0.08, 0.45]} />
              <meshStandardMaterial color="#B5835A" roughness={0.82} />
            </mesh>
            <mesh position={[-1.4, 0.12, 0]} castShadow>
              <cylinderGeometry args={[0.38, 0.44, 0.22, 10]} />
              <meshStandardMaterial color="#8E867B" roughness={0.85} />
            </mesh>
            <mesh position={[-1.4, 0.26, 0]}>
              <sphereGeometry args={[0.18, 8, 6]} />
              <meshStandardMaterial
                color="#EB5E47"
                emissive="#FFE08A"
                emissiveIntensity={1.1}
              />
            </mesh>
          </group>
        </group>
      )}
    </LandmarkWrapper>
  );
}
