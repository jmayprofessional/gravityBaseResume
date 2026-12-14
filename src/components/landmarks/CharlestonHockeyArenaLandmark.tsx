"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { LANDMARK_BY_ID } from "@/data/worldData";
import { useWorldStore } from "@/store/worldStore";
import { LandmarkWrapper } from "./LandmarkWrapper";
import { PlinthBase, SunlitWindow } from "./ArchPrimitives";

export function CharlestonHockeyArenaLandmark() {
  const config = LANDMARK_BY_ID["charleston-hockey-arena"];
  const toggleRinkMode = useWorldStore((s) => s.toggleRinkMode);
  const skater1Ref = useRef<THREE.Group>(null);
  const skater2Ref = useRef<THREE.Group>(null);
  const puckRef = useRef<THREE.Mesh>(null);
  const jumbotronRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (skater1Ref.current) {
      skater1Ref.current.position.x = Math.cos(t * 1.6) * 1.45;
      skater1Ref.current.position.z = Math.sin(t * 1.6) * 0.72;
      skater1Ref.current.rotation.y = -t * 1.6;
    }
    if (skater2Ref.current) {
      skater2Ref.current.position.x = Math.cos(t * 1.6 + Math.PI) * 1.25;
      skater2Ref.current.position.z = Math.sin(t * 1.6 + Math.PI) * 0.62;
      skater2Ref.current.rotation.y = -(t * 1.6 + Math.PI);
    }
    if (puckRef.current) {
      puckRef.current.position.x = Math.sin(t * 2.5) * 1.65;
      puckRef.current.position.z = Math.cos(t * 2.0) * 0.5;
    }
    if (jumbotronRef.current) {
      jumbotronRef.current.rotation.y = t * 0.5;
    }
  });

  return (
    <LandmarkWrapper
      config={config}
      pinHeight={6.6}
      ringRadius={3.9}
      onSelect={toggleRinkMode}
    >
      {({ windowGlow }) => (
        <group>
          <PlinthBase width={7.0} depth={6.4} height={0.24} color="#EAE4D6" />

          {/* Lower Stadium Concourse Base */}
          <mesh position={[0, 1.15, 0]} castShadow receiveShadow>
            <boxGeometry args={[6.1, 1.85, 4.9]} />
            <meshStandardMaterial color="#F6F3EA" roughness={0.76} />
          </mesh>

          {/* Coastal Hockey Blue Ribbon & Coral Goal-Horn Stripe */}
          <mesh position={[0, 0.62, 0]} castShadow>
            <boxGeometry args={[6.22, 0.45, 5.02]} />
            <meshStandardMaterial color="#2F6F95" roughness={0.68} />
          </mesh>
          <mesh position={[0, 1.98, 0]} castShadow>
            <boxGeometry args={[6.26, 0.22, 5.06]} />
            <meshStandardMaterial color="#EB5E47" roughness={0.65} />
          </mesh>

          {/* Rounded Stadium End Caps (East & West) */}
          {[-3.05, 3.05].map((ex, i) => (
            <mesh key={i} position={[ex, 1.15, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[1.95, 2.05, 1.8, 16]} />
              <meshStandardMaterial color="#EFE9DB" roughness={0.76} />
            </mesh>
          ))}

          {/* Illuminated Glass Concourse Windows */}
          <SunlitWindow
            position={[0, 1.32, 2.47]}
            size={[4.4, 0.85, 0.06]}
            glow={windowGlow}
          />
          <SunlitWindow
            position={[0, 1.32, -2.47]}
            size={[4.4, 0.85, 0.06]}
            glow={windowGlow}
          />

          {/* Panoramic Translucent Ice Skylight Barrel Roof */}
          <mesh
            position={[0, 2.08, 0]}
            rotation={[0, 0, Math.PI / 2]}
            castShadow
          >
            <cylinderGeometry
              args={[2.4, 2.4, 5.6, 20, 1, false, 0, Math.PI]}
            />
            <meshStandardMaterial
              color="#D9F4FC"
              emissive="#AEE7F8"
              emissiveIntensity={0.28}
              transparent
              opacity={0.42}
              roughness={0.18}
            />
          </mesh>

          {/* Structural Steel Barrel-Vault Roof Ribs */}
          {[-2.4, -1.2, 0, 1.2, 2.4].map((rx, idx) => (
            <mesh
              key={idx}
              position={[rx, 2.08, 0]}
              rotation={[0, Math.PI / 2, 0]}
              castShadow
            >
              <torusGeometry args={[2.44, 0.09, 8, 22, Math.PI]} />
              <meshStandardMaterial
                color="#3D5973"
                roughness={0.5}
                metalness={0.3}
              />
            </mesh>
          ))}

          {/* Interior Glowing Ice Sheet visible through the Skylight */}
          <mesh position={[0, 2.12, 0]}>
            <boxGeometry args={[4.9, 0.06, 2.8]} />
            <meshStandardMaterial
              color="#E6F8FD"
              emissive="#B8ECFA"
              emissiveIntensity={0.35}
              roughness={0.15}
            />
          </mesh>
          {/* Red Center Line & Blue Lines */}
          <mesh position={[0, 2.16, 0]}>
            <boxGeometry args={[0.09, 0.015, 2.74]} />
            <meshStandardMaterial color="#EB5E47" roughness={0.4} />
          </mesh>
          {[-0.9, 0.9].map((bx, i) => (
            <mesh key={i} position={[bx, 2.16, 0]}>
              <boxGeometry args={[0.08, 0.015, 2.74]} />
              <meshStandardMaterial color="#2F6F95" roughness={0.4} />
            </mesh>
          ))}
          <mesh position={[0, 2.165, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.4, 0.46, 20]} />
            <meshBasicMaterial color="#2F6F95" />
          </mesh>

          {/* Two Coral Hockey Goals inside Arena */}
          {[-2.15, 2.15].map((gx, idx) => (
            <mesh key={idx} position={[gx, 2.28, 0]}>
              <boxGeometry args={[0.24, 0.26, 0.56]} />
              <meshStandardMaterial color="#EB5E47" roughness={0.45} />
            </mesh>
          ))}

          {/* Animated Skaters & Puck on the Arena Ice */}
          <group ref={skater1Ref} position={[1.2, 2.2, 0]}>
            <mesh position={[0, 0.2, 0]}>
              <cylinderGeometry args={[0.1, 0.12, 0.3, 8]} />
              <meshStandardMaterial color="#EB5E47" roughness={0.5} />
            </mesh>
            <mesh position={[0, 0.4, 0]}>
              <sphereGeometry args={[0.09, 8, 8]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.5} />
            </mesh>
          </group>
          <group ref={skater2Ref} position={[-1.1, 2.2, 0]}>
            <mesh position={[0, 0.2, 0]}>
              <cylinderGeometry args={[0.1, 0.12, 0.3, 8]} />
              <meshStandardMaterial color="#2F6F95" roughness={0.5} />
            </mesh>
            <mesh position={[0, 0.4, 0]}>
              <sphereGeometry args={[0.09, 8, 8]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.5} />
            </mesh>
          </group>
          <mesh ref={puckRef} position={[0, 2.18, 0]}>
            <cylinderGeometry args={[0.07, 0.07, 0.04, 8]} />
            <meshStandardMaterial color="#1C2B29" roughness={0.4} />
          </mesh>

          {/* Front Arena Entrance Canopy & Crossed Hockey Sticks Marquee */}
          <group position={[0, 0.24, 2.75]}>
            <mesh position={[0, 0.9, 0]} castShadow>
              <boxGeometry args={[2.6, 0.22, 0.8]} />
              <meshStandardMaterial color="#2F6F95" roughness={0.65} />
            </mesh>
            {[-1.05, 1.05].map((px, i) => (
              <mesh key={i} position={[px, 0.45, 0.25]} castShadow>
                <cylinderGeometry args={[0.08, 0.09, 0.9, 8]} />
                <meshStandardMaterial color="#EAE4D6" roughness={0.75} />
              </mesh>
            ))}
            {/* Crossed Hockey Sticks Emblem */}
            <mesh position={[0, 1.38, 0.1]} rotation={[0, 0, 0.65]} castShadow>
              <boxGeometry args={[0.08, 1.05, 0.06]} />
              <meshStandardMaterial color="#E0B24C" roughness={0.45} />
            </mesh>
            <mesh position={[0, 1.38, 0.1]} rotation={[0, 0, -0.65]} castShadow>
              <boxGeometry args={[0.08, 1.05, 0.06]} />
              <meshStandardMaterial color="#E0B24C" roughness={0.45} />
            </mesh>
            {/* Red Goal Light */}
            <mesh position={[0, 1.14, 0.24]}>
              <sphereGeometry args={[0.14, 10, 8]} />
              <meshStandardMaterial
                color="#EB5E47"
                emissive="#EB5E47"
                emissiveIntensity={1.2}
              />
            </mesh>
          </group>

          {/* Rooftop Rotating Jumbotron / Analytics Crest */}
          <group ref={jumbotronRef} position={[0, 5.02, 0]}>
            <mesh castShadow>
              <boxGeometry args={[1.05, 0.68, 1.05]} />
              <meshStandardMaterial color="#1C2B29" roughness={0.5} />
            </mesh>
            <mesh position={[0, 0, 0.54]}>
              <boxGeometry args={[0.82, 0.46, 0.03]} />
              <meshStandardMaterial
                color="#4EC2D9"
                emissive="#4EC2D9"
                emissiveIntensity={0.9}
              />
            </mesh>
            <mesh position={[0, 0, -0.54]}>
              <boxGeometry args={[0.82, 0.46, 0.03]} />
              <meshStandardMaterial
                color="#F2C14E"
                emissive="#FFE08A"
                emissiveIntensity={0.9}
              />
            </mesh>
            <mesh position={[0.54, 0, 0]}>
              <boxGeometry args={[0.03, 0.46, 0.82]} />
              <meshStandardMaterial
                color="#EB5E47"
                emissive="#EB5E47"
                emissiveIntensity={0.9}
              />
            </mesh>
            <mesh position={[-0.54, 0, 0]}>
              <boxGeometry args={[0.03, 0.46, 0.82]} />
              <meshStandardMaterial
                color="#4EC2D9"
                emissive="#4EC2D9"
                emissiveIntensity={0.9}
              />
            </mesh>
          </group>
        </group>
      )}
    </LandmarkWrapper>
  );
}
