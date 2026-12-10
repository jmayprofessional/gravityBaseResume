"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { LANDMARK_BY_ID } from "@/data/worldData";
import { LandmarkWrapper } from "./LandmarkWrapper";
import { PlinthBase, SunlitWindow } from "./ArchPrimitives";

export function IopFamilyCottageLandmark() {
  const config = LANDMARK_BY_ID["iop-family-cottage"];
  const murphyRef = useRef<THREE.Group>(null);
  const tailRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (murphyRef.current) {
      // Playful Boykin Spaniel bounce & fetch trot on the lawn
      murphyRef.current.position.x = 1.45 + Math.sin(t * 1.9) * 0.42;
      murphyRef.current.position.y = 0.24 + Math.abs(Math.sin(t * 4.5)) * 0.08;
      murphyRef.current.rotation.y = Math.cos(t * 1.9) > 0 ? 0.3 : Math.PI - 0.3;
    }
    if (tailRef.current) {
      tailRef.current.rotation.z = Math.sin(t * 14) * 0.45;
    }
  });

  return (
    <LandmarkWrapper config={config} pinHeight={5.0} ringRadius={3.4}>
      {({ windowGlow }) => (
        <group>
          <PlinthBase width={6.2} depth={5.4} height={0.2} color="#F3DFB8" />

          {/* Backyard Lawn Pad */}
          <mesh position={[0.4, 0.21, -0.3]} receiveShadow>
            <boxGeometry args={[5.4, 0.06, 3.6]} />
            <meshStandardMaterial color="#4D9A5A" roughness={0.85} />
          </mesh>

          {/* Elevated Lowcountry Beach Cottage */}
          <group position={[-0.9, 0.24, -0.7]}>
            {/* Wooden pilings */}
            {[
              [-1.25, -0.9],
              [1.25, -0.9],
              [-1.25, 0.9],
              [1.25, 0.9],
            ].map(([px, pz], i) => (
              <mesh key={i} position={[px, 0.24, pz]} castShadow>
                <cylinderGeometry args={[0.08, 0.09, 0.48, 6]} />
                <meshStandardMaterial color="#8E6747" roughness={0.85} />
              </mesh>
            ))}

            {/* Wrap-around porch deck */}
            <mesh position={[0, 0.48, 0.2]} castShadow receiveShadow>
              <boxGeometry args={[3.1, 0.14, 2.55]} />
              <meshStandardMaterial color="#D9B68C" roughness={0.82} />
            </mesh>

            {/* Seafoam Pastel Cottage Walls */}
            <mesh position={[0, 1.28, -0.05]} castShadow receiveShadow>
              <boxGeometry args={[2.65, 1.48, 1.85]} />
              <meshStandardMaterial color="#B7E4D3" roughness={0.76} />
            </mesh>

            {/* Warm Glowing Porch Windows */}
            <SunlitWindow
              position={[-0.58, 1.3, 0.9]}
              size={[0.65, 0.68, 0.06]}
              glow={windowGlow}
            />
            <SunlitWindow
              position={[0.58, 1.3, 0.9]}
              size={[0.65, 0.68, 0.06]}
              glow={windowGlow}
            />

            {/* Porch Columns */}
            {[-1.35, -0.45, 0.45, 1.35].map((cx, i) => (
              <mesh key={i} position={[cx, 1.24, 1.32]} castShadow>
                <cylinderGeometry args={[0.06, 0.06, 1.45, 7]} />
                <meshStandardMaterial color="#FFFFFF" roughness={0.74} />
              </mesh>
            ))}

            {/* Coral Metal Roof */}
            <mesh
              position={[0, 2.36, 0.15]}
              rotation={[0, Math.PI / 4, 0]}
              castShadow
            >
              <coneGeometry args={[2.35, 1.15, 4]} />
              <meshStandardMaterial color="#EB5E47" roughness={0.7} />
            </mesh>

            {/* Leaning Teal Kayak / Paddleboard for Outdoors */}
            <mesh
              position={[1.55, 0.85, 0.2]}
              rotation={[0.25, 0.1, -0.22]}
              castShadow
            >
              <capsuleGeometry args={[0.14, 1.15, 6, 8]} />
              <meshStandardMaterial color="#2FA4C4" roughness={0.55} />
            </mesh>
          </group>

          {/* Murphy the Boykin Spaniel (Rich liver-brown coat, floppy ears, wagging tail) */}
          <group ref={murphyRef} position={[1.45, 0.24, 0.65]}>
            {/* Body */}
            <mesh position={[0, 0.22, 0]} castShadow>
              <boxGeometry args={[0.52, 0.26, 0.24]} />
              <meshStandardMaterial color="#5B3422" roughness={0.82} />
            </mesh>
            {/* Head */}
            <mesh position={[0.28, 0.36, 0]} castShadow>
              <sphereGeometry args={[0.15, 9, 8]} />
              <meshStandardMaterial color="#5B3422" roughness={0.82} />
            </mesh>
            {/* Snout */}
            <mesh position={[0.41, 0.33, 0]}>
              <boxGeometry args={[0.12, 0.1, 0.11]} />
              <meshStandardMaterial color="#4A291A" roughness={0.8} />
            </mesh>
            {/* Floppy Boykin Ears */}
            <mesh position={[0.24, 0.32, 0.14]} rotation={[0.25, 0, 0.15]}>
              <boxGeometry args={[0.12, 0.18, 0.05]} />
              <meshStandardMaterial color="#422416" roughness={0.84} />
            </mesh>
            <mesh position={[0.24, 0.32, -0.14]} rotation={[-0.25, 0, 0.15]}>
              <boxGeometry args={[0.12, 0.18, 0.05]} />
              <meshStandardMaterial color="#422416" roughness={0.84} />
            </mesh>
            {/* 4 Legs */}
            {[
              [-0.16, 0.08],
              [0.16, 0.08],
              [-0.16, -0.08],
              [0.16, -0.08],
            ].map(([lx, lz], i) => (
              <mesh key={i} position={[lx, 0.08, lz]} castShadow>
                <cylinderGeometry args={[0.04, 0.04, 0.18, 6]} />
                <meshStandardMaterial color="#5B3422" roughness={0.82} />
              </mesh>
            ))}
            {/* Wagging Tail */}
            <mesh
              ref={tailRef}
              position={[-0.29, 0.31, 0]}
              rotation={[0, 0, 0.6]}
            >
              <cylinderGeometry args={[0.03, 0.04, 0.22, 6]} />
              <meshStandardMaterial color="#5B3422" roughness={0.82} />
            </mesh>
          </group>

          {/* Tennis Ball on Lawn */}
          <mesh position={[2.15, 0.3, 0.72]}>
            <sphereGeometry args={[0.08, 8, 8]} />
            <meshStandardMaterial color="#C8E64D" roughness={0.6} />
          </mesh>

          {/* Family Beach Chairs, Umbrella & Toddler Sandcastle on South Sand */}
          <group position={[0.2, 0.22, 1.88]}>
            <mesh position={[-1.4, 0.35, 0]} castShadow>
              <cylinderGeometry args={[0.025, 0.025, 0.72, 6]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.7} />
            </mesh>
            <mesh position={[-1.4, 0.7, 0]} castShadow>
              <coneGeometry args={[0.55, 0.24, 8]} />
              <meshStandardMaterial color="#F2C14E" roughness={0.75} />
            </mesh>
            <mesh position={[-1.05, 0.07, 0.1]} rotation={[0, 0.2, 0]}>
              <boxGeometry args={[0.42, 0.06, 0.24]} />
              <meshStandardMaterial color="#4EC2D9" roughness={0.75} />
            </mesh>
            <mesh position={[-1.75, 0.07, 0.1]} rotation={[0, -0.2, 0]}>
              <boxGeometry args={[0.42, 0.06, 0.24]} />
              <meshStandardMaterial color="#EB5E47" roughness={0.75} />
            </mesh>

            {/* Toddler Sandcastle */}
            <mesh position={[0.25, 0.1, 0.15]} castShadow>
              <cylinderGeometry args={[0.2, 0.25, 0.2, 8]} />
              <meshStandardMaterial color="#E6C994" roughness={0.9} />
            </mesh>
            <mesh position={[0.25, 0.26, 0.15]} castShadow>
              <coneGeometry args={[0.14, 0.16, 8]} />
              <meshStandardMaterial color="#E6C994" roughness={0.9} />
            </mesh>
          </group>
        </group>
      )}
    </LandmarkWrapper>
  );
}
