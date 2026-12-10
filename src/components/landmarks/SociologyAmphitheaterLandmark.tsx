"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { LANDMARK_BY_ID } from "@/data/worldData";
import { LandmarkWrapper } from "./LandmarkWrapper";
import { SunlitWindow } from "./ArchPrimitives";

export function SociologyAmphitheaterLandmark() {
  const config = LANDMARK_BY_ID["sociology-amphitheater"];
  const crestRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (crestRef.current) {
      crestRef.current.rotation.y = clock.getElapsedTime() * 0.5;
    }
  });

  return (
    <LandmarkWrapper config={config} pinHeight={5.6} ringRadius={3.72}>
      {({ windowGlow }) => (
        <group>
          {/* Circular Marble Plaza fitting cleanly inside Center Roundabout */}
          <mesh position={[0, 0.11, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[3.45, 3.55, 0.22, 36]} />
            <meshStandardMaterial color="#EAE4D6" roughness={0.82} />
          </mesh>

          {/* Backstage Terracotta Masonry Wall */}
          <mesh position={[0, 1.72, -1.35]} castShadow receiveShadow>
            <boxGeometry args={[4.4, 3.0, 1.25]} />
            <meshStandardMaterial color="#D46B43" roughness={0.76} />
          </mesh>

          {/* Glowing Stage Backdrop Arch */}
          <SunlitWindow
            position={[0, 1.45, -0.7]}
            size={[2.75, 1.65, 0.08]}
            glow={windowGlow}
          />

          {/* Striped Coral & Cream Canopy Awning */}
          {[-1.56, -0.78, 0, 0.78, 1.56].map((ax, idx) => (
            <mesh
              key={idx}
              position={[ax, 3.08, -0.45]}
              rotation={[0.35, 0, 0]}
              castShadow
            >
              <boxGeometry args={[0.76, 0.13, 2.05]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? "#EB5E47" : "#FFF8EE"}
                roughness={0.75}
              />
            </mesh>
          ))}

          {/* Semicircular Stage Floor */}
          <mesh position={[0, 0.31, -0.1]} castShadow receiveShadow>
            <cylinderGeometry
              args={[1.95, 2.0, 0.2, 24, 1, false, -Math.PI / 2, Math.PI]}
            />
            <meshStandardMaterial color="#E6BA8A" roughness={0.8} />
          </mesh>

          {/* Curved Tiered Amphitheater Seating */}
          {[
            { r: 2.42, y: 0.29 },
            { r: 2.88, y: 0.46 },
          ].map((tier, idx) => (
            <mesh
              key={idx}
              position={[0, tier.y, 0.12]}
              rotation={[Math.PI / 2, 0, 0]}
              castShadow
            >
              <torusGeometry args={[tier.r, 0.16, 6, 20, Math.PI]} />
              <meshStandardMaterial color="#C89364" roughness={0.82} />
            </mesh>
          ))}

          {/* Rotating Sunburst / Community Crest above Stage */}
          <group ref={crestRef} position={[0, 4.05, -1.3]}>
            <mesh castShadow>
              <octahedronGeometry args={[0.38, 0]} />
              <meshStandardMaterial
                color="#F2C14E"
                emissive="#FFE08A"
                emissiveIntensity={0.6}
                roughness={0.35}
              />
            </mesh>
            {[0, 1, 2, 3].map((i) => (
              <mesh
                key={i}
                rotation={[0, 0, (i * Math.PI) / 4]}
                castShadow
              >
                <boxGeometry args={[1.2, 0.075, 0.075]} />
                <meshStandardMaterial color="#F2C14E" roughness={0.4} />
              </mesh>
            ))}
          </group>
        </group>
      )}
    </LandmarkWrapper>
  );
}
