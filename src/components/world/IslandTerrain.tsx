"use client";

import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { TOWN_GRID } from "@/data/worldData";
import { useWorldStore } from "@/store/worldStore";

// Programmatic clearance check keeping trees and lamps outside every landmark,
// road avenue, park core, and the south waterfront pier corridor.
function isClearOfLandmarks(x: number, z: number, margin = 4.1): boolean {
  const blocks = Object.values(TOWN_GRID.blockCenters);
  for (const [bx, , bz] of blocks) {
    if (Math.abs(x - bx) < margin && Math.abs(z - bz) < margin) {
      return false;
    }
  }
  // Waterfront pier corridor
  if (x >= -4.8 && x <= 4.8 && z >= 11.2 && z <= 22.5) {
    return false;
  }
  // North-center park pond/court core
  if (Math.abs(x - 0) < 3.4 && Math.abs(z - -11.0) < 3.4) {
    return false;
  }
  // Downtown avenues (x = ±5.5, z = ±5.5)
  if (Math.abs(x - -5.5) < 1.9 || Math.abs(x - 5.5) < 1.9) return false;
  if (Math.abs(z - -5.5) < 1.9 || Math.abs(z - 5.5) < 1.9) return false;
  return true;
}

function SabalPalmetto({
  position,
  scale = 1,
  lean = 0.08,
}: {
  position: [number, number, number];
  scale?: number;
  lean?: number;
}) {
  const frondAngles = [0, 1, 2, 3, 4, 5, 6].map((i) => (i / 7) * Math.PI * 2);
  return (
    <group position={position} scale={scale}>
      <mesh position={[lean * 0.4, 0.72, 0]} rotation={[0, 0, -lean]} castShadow>
        <cylinderGeometry args={[0.1, 0.16, 1.48, 7]} />
        <meshStandardMaterial color="#8E755B" roughness={0.88} />
      </mesh>
      <mesh
        position={[lean * 1.05, 1.88, 0]}
        rotation={[0, 0, -lean * 1.6]}
        castShadow
      >
        <cylinderGeometry args={[0.075, 0.1, 1.05, 7]} />
        <meshStandardMaterial color="#9A8166" roughness={0.86} />
      </mesh>
      <group position={[lean * 1.48, 2.42, 0]}>
        {frondAngles.map((angle, idx) => (
          <group key={idx} rotation={[0, angle, 0]}>
            <mesh
              position={[0.38, 0.05, 0]}
              rotation={[0, 0, -0.35]}
              castShadow
            >
              <coneGeometry args={[0.24, 0.86, 5]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? "#4D9A5A" : "#6CB862"}
                roughness={0.78}
              />
            </mesh>
          </group>
        ))}
        <mesh position={[0, 0.1, 0]} castShadow>
          <sphereGeometry args={[0.16, 7, 6]} />
          <meshStandardMaterial color="#7BC950" roughness={0.75} />
        </mesh>
      </group>
    </group>
  );
}

function CanopyTree({
  position,
  variant = "lime",
  scale = 1,
}: {
  position: [number, number, number];
  variant?: "lime" | "olive" | "pine" | "blossom";
  scale?: number;
}) {
  if (variant === "pine") {
    return (
      <group position={position} scale={scale}>
        <mesh position={[0, 0.42, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.14, 0.85, 7]} />
          <meshStandardMaterial color="#7C5E46" roughness={0.88} />
        </mesh>
        <mesh position={[0, 1.18, 0]} castShadow>
          <coneGeometry args={[0.62, 1.18, 7]} />
          <meshStandardMaterial color="#2C6B4F" roughness={0.8} />
        </mesh>
        <mesh position={[0, 1.8, 0]} castShadow>
          <coneGeometry args={[0.46, 0.94, 7]} />
          <meshStandardMaterial color="#387D5C" roughness={0.8} />
        </mesh>
      </group>
    );
  }

  const crownColor =
    variant === "blossom"
      ? "#F3B6C1"
      : variant === "olive"
        ? "#A3D95B"
        : "#7BC950";

  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.52, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.15, 1.05, 7]} />
        <meshStandardMaterial color="#7E624A" roughness={0.88} />
      </mesh>
      <mesh position={[0, 1.32, 0]} castShadow>
        <sphereGeometry args={[0.62, 10, 8]} />
        <meshStandardMaterial color={crownColor} roughness={0.76} />
      </mesh>
      <mesh position={[0.25, 1.08, 0.18]} castShadow>
        <sphereGeometry args={[0.38, 8, 7]} />
        <meshStandardMaterial color={crownColor} roughness={0.78} />
      </mesh>
    </group>
  );
}

function StreetLamp({
  position,
  isSunset,
}: {
  position: [number, number, number];
  isSunset: boolean;
}) {
  return (
    <group position={position}>
      <mesh position={[0, 0.08, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.11, 0.15, 8]} />
        <meshStandardMaterial color="#2A3E3A" roughness={0.5} metalness={0.3} />
      </mesh>
      <mesh position={[0, 0.98, 0]} castShadow>
        <cylinderGeometry args={[0.036, 0.05, 1.78, 7]} />
        <meshStandardMaterial color="#2A3E3A" roughness={0.45} metalness={0.35} />
      </mesh>
      <mesh position={[0, 1.9, 0]}>
        <sphereGeometry args={[0.13, 10, 8]} />
        <meshStandardMaterial
          color="#FFF4CC"
          emissive="#FFE08A"
          emissiveIntensity={isSunset ? 2.4 : 0.35}
          roughness={0.25}
        />
      </mesh>
    </group>
  );
}

function ParkBench({
  position,
  rotation = 0,
}: {
  position: [number, number, number];
  rotation?: number;
}) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh position={[0, 0.22, 0]} castShadow>
        <boxGeometry args={[0.85, 0.07, 0.32]} />
        <meshStandardMaterial color="#B5835A" roughness={0.82} />
      </mesh>
      <mesh position={[0, 0.39, -0.13]} rotation={[-0.15, 0, 0]} castShadow>
        <boxGeometry args={[0.85, 0.24, 0.06]} />
        <meshStandardMaterial color="#B5835A" roughness={0.82} />
      </mesh>
      <mesh position={[-0.33, 0.11, 0]} castShadow>
        <boxGeometry args={[0.06, 0.22, 0.28]} />
        <meshStandardMaterial color="#2A3E3A" roughness={0.6} />
      </mesh>
      <mesh position={[0.33, 0.11, 0]} castShadow>
        <boxGeometry args={[0.06, 0.22, 0.28]} />
        <meshStandardMaterial color="#2A3E3A" roughness={0.6} />
      </mesh>
    </group>
  );
}

function MarionSquarePark() {
  const duck1Ref = useRef<THREE.Group>(null);
  const duck2Ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (duck1Ref.current) {
      duck1Ref.current.position.x = -1.4 + Math.cos(t * 0.7) * 0.52;
      duck1Ref.current.position.z = -0.2 + Math.sin(t * 0.7) * 0.38;
      duck1Ref.current.rotation.y = -t * 0.7;
    }
    if (duck2Ref.current) {
      duck2Ref.current.position.x = -1.4 + Math.cos(t * 0.7 + 2.6) * 0.44;
      duck2Ref.current.position.z = -0.2 + Math.sin(t * 0.7 + 2.6) * 0.32;
      duck2Ref.current.rotation.y = -(t * 0.7 + 2.6);
    }
  });

  return (
    <group position={TOWN_GRID.parkCenter}>
      {/* Stone curb & park lawn */}
      <mesh position={[0, 0.015, 0]} receiveShadow>
        <boxGeometry args={[8.1, 0.06, 8.1]} />
        <meshStandardMaterial color="#DDD7C8" roughness={0.82} />
      </mesh>
      <mesh position={[0, 0.035, 0]} receiveShadow>
        <boxGeometry args={[7.7, 0.04, 7.7]} />
        <meshStandardMaterial color="#407F61" roughness={0.85} />
      </mesh>

      {/* Duck Pond */}
      <group position={[-1.4, 0.06, -0.2]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <circleGeometry args={[1.75, 24]} />
          <meshStandardMaterial color="#DDD7C8" roughness={0.82} />
        </mesh>
        <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[1.5, 24]} />
          <meshStandardMaterial
            color="#4EC2D9"
            roughness={0.22}
            metalness={0.12}
          />
        </mesh>
        <group position={[0, 0.14, 0]} rotation={[0, 0.35, 0]}>
          <mesh position={[0, 0.16, 0]} castShadow>
            <boxGeometry args={[2.1, 0.09, 0.64]} />
            <meshStandardMaterial color="#B98456" roughness={0.82} />
          </mesh>
          <mesh position={[0, 0.38, 0.28]} castShadow>
            <boxGeometry args={[1.95, 0.06, 0.05]} />
            <meshStandardMaterial color="#8E5F39" roughness={0.84} />
          </mesh>
          <mesh position={[0, 0.38, -0.28]} castShadow>
            <boxGeometry args={[1.95, 0.06, 0.05]} />
            <meshStandardMaterial color="#8E5F39" roughness={0.84} />
          </mesh>
        </group>
      </group>

      {/* Animated Ducks */}
      <group ref={duck1Ref} position={[-1.4, 0.1, -0.2]}>
        <mesh castShadow>
          <sphereGeometry args={[0.1, 8, 6]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.7} />
        </mesh>
        <mesh position={[0.08, 0.09, 0]}>
          <sphereGeometry args={[0.06, 8, 6]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.7} />
        </mesh>
      </group>
      <group ref={duck2Ref} position={[-1.0, 0.1, 0.1]}>
        <mesh castShadow>
          <sphereGeometry args={[0.09, 8, 6]} />
          <meshStandardMaterial color="#FFF6E0" roughness={0.7} />
        </mesh>
        <mesh position={[0.07, 0.08, 0]}>
          <sphereGeometry args={[0.055, 8, 6]} />
          <meshStandardMaterial color="#FFF6E0" roughness={0.7} />
        </mesh>
      </group>

      {/* Terracotta Court */}
      <group position={[1.7, 0.065, 0.2]}>
        <mesh receiveShadow>
          <boxGeometry args={[2.8, 0.05, 3.7]} />
          <meshStandardMaterial color="#D97A54" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.032, 0]}>
          <boxGeometry args={[2.45, 0.01, 0.07]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.72, -1.7]} castShadow>
          <cylinderGeometry args={[0.045, 0.055, 1.4, 6]} />
          <meshStandardMaterial color="#2F3E46" roughness={0.5} />
        </mesh>
        <mesh position={[0, 1.32, -1.56]} castShadow>
          <boxGeometry args={[0.65, 0.4, 0.05]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.5} />
        </mesh>
      </group>

      <ParkBench position={[-1.1, 0.05, 2.75]} rotation={0} />
      <ParkBench position={[1.4, 0.05, -2.65]} rotation={Math.PI} />
      <CanopyTree position={[-3.1, 0.05, -2.9]} variant="lime" scale={1.05} />
      <CanopyTree position={[3.1, 0.05, -2.8]} variant="blossom" scale={0.95} />
      <CanopyTree position={[-3.1, 0.05, 2.8]} variant="pine" scale={0.98} />
      <SabalPalmetto position={[3.1, 0.05, 2.8]} scale={0.96} lean={0.08} />
    </group>
  );
}

// Decorative Rainbow Row pastel Charleston townhouses on Downtown NE corner
function RainbowRowPlaza({
  position,
  windowGlow,
}: {
  position: [number, number, number];
  windowGlow: number;
}) {
  const houses = [
    { x: -2.1, color: "#F2A699", h: 1.9 },
    { x: -0.7, color: "#F6DF98", h: 2.15 },
    { x: 0.7, color: "#A7DBC8", h: 1.95 },
    { x: 2.1, color: "#B8CBE6", h: 2.1 },
  ];
  return (
    <group position={position}>
      <mesh position={[0, 0.015, 0]} receiveShadow>
        <boxGeometry args={[8.1, 0.06, 8.1]} />
        <meshStandardMaterial color="#DDD7C8" roughness={0.82} />
      </mesh>
      <mesh position={[0, 0.035, 0]} receiveShadow>
        <boxGeometry args={[7.7, 0.04, 7.7]} />
        <meshStandardMaterial color="#3D7A5E" roughness={0.84} />
      </mesh>
      <mesh position={[0, 0.14, -0.4]} castShadow receiveShadow>
        <boxGeometry args={[6.4, 0.2, 4.4]} />
        <meshStandardMaterial color="#EAE4D6" roughness={0.82} />
      </mesh>
      {houses.map((h, i) => (
        <group key={i} position={[h.x, 0.24 + h.h / 2, -0.5]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[1.28, h.h, 2.4]} />
            <meshStandardMaterial color={h.color} roughness={0.78} />
          </mesh>
          <mesh position={[0, h.h / 2 + 0.12, 0]} castShadow>
            <boxGeometry args={[1.34, 0.2, 2.5]} />
            <meshStandardMaterial color="#F6F3EA" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.2, 1.22]}>
            <boxGeometry args={[0.68, 0.56, 0.05]} />
            <meshStandardMaterial
              color="#FFF4CC"
              emissive="#FFE08A"
              emissiveIntensity={windowGlow}
            />
          </mesh>
        </group>
      ))}
      {/* Historic Holy City Steeple peeking behind Rainbow Row */}
      <group position={[-1.95, 0.24, -2.35]}>
        <mesh position={[0, 1.35, 0]} castShadow>
          <boxGeometry args={[1.1, 2.7, 1.1]} />
          <meshStandardMaterial color="#F7F3EA" roughness={0.78} />
        </mesh>
        <mesh position={[0, 3.0, 0]} castShadow>
          <cylinderGeometry args={[0.38, 0.48, 0.72, 8]} />
          <meshStandardMaterial color="#FFFDF8" roughness={0.74} />
        </mesh>
        <mesh position={[0, 4.3, 0]} castShadow>
          <coneGeometry args={[0.38, 2.0, 8]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.72} />
        </mesh>
        <mesh position={[0, 5.42, 0]}>
          <sphereGeometry args={[0.08, 6, 6]} />
          <meshStandardMaterial color="#E0B24C" roughness={0.35} metalness={0.45} />
        </mesh>
      </group>
      <SabalPalmetto position={[-2.6, 0.05, 2.5]} scale={0.92} lean={0.07} />
      <SabalPalmetto position={[2.6, 0.05, 2.5]} scale={0.92} lean={-0.07} />
    </group>
  );
}

// Decorative Charleston Holy City historic churches & City Market blocks
function CharlestonGardenBlock({
  position,
  variant,
  windowGlow = 0.35,
}: {
  position: [number, number, number];
  variant: "st-michaels" | "huguenot" | "market";
  windowGlow?: number;
}) {
  return (
    <group position={position}>
      <mesh position={[0, 0.015, 0]} receiveShadow>
        <boxGeometry args={[8.1, 0.06, 8.1]} />
        <meshStandardMaterial color="#DDD7C8" roughness={0.82} />
      </mesh>
      <mesh position={[0, 0.035, 0]} receiveShadow>
        <boxGeometry args={[7.7, 0.04, 7.7]} />
        <meshStandardMaterial color="#3D7A5E" roughness={0.84} />
      </mesh>

      {variant === "market" ? (
        // Historic Charleston City Market open-air shed
        <group position={[0, 0.12, 0]}>
          <mesh position={[0, 0.05, 0]} castShadow receiveShadow>
            <boxGeometry args={[5.4, 0.16, 3.4]} />
            <meshStandardMaterial color="#EAE4D6" roughness={0.82} />
          </mesh>
          {[-2.1, -0.7, 0.7, 2.1].map((px, i) => (
            <group key={i}>
              <mesh position={[px, 0.72, 1.25]} castShadow>
                <cylinderGeometry args={[0.09, 0.1, 1.2, 8]} />
                <meshStandardMaterial color="#F6F3EA" roughness={0.78} />
              </mesh>
              <mesh position={[px, 0.72, -1.25]} castShadow>
                <cylinderGeometry args={[0.09, 0.1, 1.2, 8]} />
                <meshStandardMaterial color="#F6F3EA" roughness={0.78} />
              </mesh>
            </group>
          ))}
          <mesh position={[0, 1.48, 0]} castShadow>
            <boxGeometry args={[5.7, 0.36, 3.6]} />
            <meshStandardMaterial color="#D46B43" roughness={0.76} />
          </mesh>
          <SabalPalmetto position={[-2.9, 0.05, 2.6]} scale={0.88} lean={0.06} />
          <SabalPalmetto position={[2.9, 0.05, -2.6]} scale={0.88} lean={-0.06} />
        </group>
      ) : variant === "st-michaels" ? (
        // St. Michael's-inspired Classic White Steeple Church
        <group position={[0, 0.06, 0]}>
          <mesh position={[0, 0.1, 0]} castShadow receiveShadow>
            <boxGeometry args={[5.2, 0.2, 5.4]} />
            <meshStandardMaterial color="#EAE4D6" roughness={0.82} />
          </mesh>
          {/* Main Sanctuary Nave */}
          <mesh position={[0, 1.15, -0.3]} castShadow receiveShadow>
            <boxGeometry args={[3.2, 1.9, 3.6]} />
            <meshStandardMaterial color="#FAF7F0" roughness={0.76} />
          </mesh>
          {/* Gabled Roof */}
          <mesh position={[0, 2.35, -0.3]} rotation={[0, Math.PI / 4, 0]} castShadow>
            <coneGeometry args={[2.55, 0.85, 4]} />
            <meshStandardMaterial color="#5A727B" roughness={0.72} />
          </mesh>
          {/* Front Portico Columns */}
          {[-0.9, -0.3, 0.3, 0.9].map((cx, i) => (
            <mesh key={i} position={[cx, 1.05, 1.85]} castShadow>
              <cylinderGeometry args={[0.08, 0.09, 1.7, 8]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.74} />
            </mesh>
          ))}
          <mesh position={[0, 1.95, 1.82]} castShadow>
            <boxGeometry args={[2.4, 0.22, 0.55]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.74} />
          </mesh>
          {/* Arched Sanctuary Windows */}
          {[-0.6, 0.4].map((wz, i) => (
            <group key={i}>
              <mesh position={[1.62, 1.15, wz]}>
                <boxGeometry args={[0.05, 0.72, 0.42]} />
                <meshStandardMaterial color="#FFF4CC" emissive="#FFE08A" emissiveIntensity={windowGlow} />
              </mesh>
              <mesh position={[-1.62, 1.15, wz]}>
                <boxGeometry args={[0.05, 0.72, 0.42]} />
                <meshStandardMaterial color="#FFF4CC" emissive="#FFE08A" emissiveIntensity={windowGlow} />
              </mesh>
            </group>
          ))}
          {/* Tiered Belfry & Tall White Steeple */}
          <group position={[0, 2.1, 1.0]}>
            <mesh position={[0, 0.75, 0]} castShadow>
              <boxGeometry args={[1.15, 1.5, 1.15]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.74} />
            </mesh>
            <mesh position={[0, 1.85, 0]} castShadow>
              <cylinderGeometry args={[0.45, 0.56, 0.85, 8]} />
              <meshStandardMaterial color="#FFFDF8" roughness={0.74} />
            </mesh>
            <mesh position={[0, 3.35, 0]} castShadow>
              <coneGeometry args={[0.45, 2.25, 8]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.7} />
            </mesh>
            {/* Gold Finial Cross */}
            <mesh position={[0, 4.68, 0]}>
              <boxGeometry args={[0.06, 0.42, 0.06]} />
              <meshStandardMaterial color="#E0B24C" roughness={0.35} metalness={0.45} />
            </mesh>
            <mesh position={[0, 4.74, 0]}>
              <boxGeometry args={[0.24, 0.06, 0.06]} />
              <meshStandardMaterial color="#E0B24C" roughness={0.35} metalness={0.45} />
            </mesh>
          </group>
          <SabalPalmetto position={[-2.7, 0, 2.6]} scale={0.86} lean={0.07} />
          <CanopyTree position={[2.7, 0, -2.5]} variant="blossom" scale={0.85} />
        </group>
      ) : (
        // Historic French Huguenot / St. Philip's-inspired Steeple Church
        <group position={[0, 0.06, 0]}>
          <mesh position={[0, 0.1, 0]} castShadow receiveShadow>
            <boxGeometry args={[5.0, 0.2, 5.2]} />
            <meshStandardMaterial color="#EAE4D6" roughness={0.82} />
          </mesh>
          {/* Warm Limestone-Cream Nave */}
          <mesh position={[0, 1.08, -0.25]} castShadow receiveShadow>
            <boxGeometry args={[2.9, 1.75, 3.4]} />
            <meshStandardMaterial color="#EFE3C8" roughness={0.78} />
          </mesh>
          <mesh position={[0, 2.2, -0.25]} rotation={[0, Math.PI / 4, 0]} castShadow>
            <coneGeometry args={[2.3, 0.8, 4]} />
            <meshStandardMaterial color="#4C736B" roughness={0.72} />
          </mesh>
          {/* Glowing Lancet Windows */}
          {[-0.65, 0.35].map((wz, i) => (
            <group key={i}>
              <mesh position={[1.47, 1.1, wz]}>
                <boxGeometry args={[0.05, 0.78, 0.36]} />
                <meshStandardMaterial color="#FFF4CC" emissive="#FFE08A" emissiveIntensity={windowGlow} />
              </mesh>
              <mesh position={[-1.47, 1.1, wz]}>
                <boxGeometry args={[0.05, 0.78, 0.36]} />
                <meshStandardMaterial color="#FFF4CC" emissive="#FFE08A" emissiveIntensity={windowGlow} />
              </mesh>
            </group>
          ))}
          {/* Bell Tower & Slender Copper-Tipped Steeple */}
          <group position={[0, 2.0, 0.95]}>
            <mesh position={[0, 0.7, 0]} castShadow>
              <boxGeometry args={[1.05, 1.4, 1.05]} />
              <meshStandardMaterial color="#F3E8D0" roughness={0.76} />
            </mesh>
            <mesh position={[0, 1.72, 0]} castShadow>
              <cylinderGeometry args={[0.4, 0.5, 0.72, 8]} />
              <meshStandardMaterial color="#FAF5E8" roughness={0.74} />
            </mesh>
            <mesh position={[0, 3.1, 0]} castShadow>
              <coneGeometry args={[0.42, 2.1, 8]} />
              <meshStandardMaterial color="#588A7D" roughness={0.68} />
            </mesh>
            <mesh position={[0, 4.3, 0]}>
              <sphereGeometry args={[0.08, 6, 6]} />
              <meshStandardMaterial color="#E0B24C" roughness={0.35} metalness={0.45} />
            </mesh>
          </group>
          <SabalPalmetto position={[-2.6, 0, -2.5]} scale={0.86} lean={0.07} />
          <SabalPalmetto position={[2.6, 0, 2.5]} scale={0.88} lean={-0.07} />
        </group>
      )}
    </group>
  );
}

function RedPhoneBooth({
  position,
  onOpenContact,
}: {
  position: [number, number, number];
  onOpenContact: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetY = hovered ? 0.14 : 0;
    const targetScale = hovered ? 1.12 : 1;
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      targetY,
      Math.min(1, delta * 10)
    );
    groupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, Math.min(1, delta * 10))
    );
  });

  return (
    <group
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
      onClick={(e) => {
        e.stopPropagation();
        if (e.delta > 6) return;
        onOpenContact();
      }}
    >
      <group ref={groupRef}>
        <mesh position={[0, 0.05, 0]} castShadow>
          <boxGeometry args={[0.68, 0.1, 0.68]} />
          <meshStandardMaterial color="#DDD7C8" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.7, 0]} castShadow>
          <boxGeometry args={[0.52, 1.2, 0.52]} />
          <meshStandardMaterial color="#D94032" roughness={0.55} />
        </mesh>
        <mesh position={[0, 0.76, 0.265]}>
          <boxGeometry args={[0.35, 0.8, 0.02]} />
          <meshStandardMaterial
            color="#FFF4CC"
            emissive="#FFE08A"
            emissiveIntensity={hovered ? 1.1 : 0.4}
            roughness={0.2}
          />
        </mesh>
        <mesh position={[0.265, 0.76, 0]}>
          <boxGeometry args={[0.02, 0.8, 0.35]} />
          <meshStandardMaterial
            color="#FFF4CC"
            emissive="#FFE08A"
            emissiveIntensity={hovered ? 1.1 : 0.4}
            roughness={0.2}
          />
        </mesh>
        <mesh position={[0, 1.36, 0]} castShadow>
          <sphereGeometry args={[0.26, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#D94032" roughness={0.55} />
        </mesh>
      </group>
    </group>
  );
}

export function IslandTerrain() {
  const timeOfDay = useWorldStore((s) => s.timeOfDay);
  const spotlightMode = useWorldStore((s) => s.spotlightMode);
  const selectedLandmark = useWorldStore((s) => s.selectedLandmark);
  const activeModal = useWorldStore((s) => s.activeModal);
  const viewMode = useWorldStore((s) => s.viewMode);
  const hasEntered = useWorldStore((s) => s.hasEntered);
  const setActiveModal = useWorldStore((s) => s.setActiveModal);

  const isSunset = timeOfDay === "sunset";
  const waterRef = useRef<THREE.MeshStandardMaterial>(null);

  const showRegionBadges =
    !spotlightMode &&
    selectedLandmark === null &&
    activeModal === null &&
    viewMode === "3d" &&
    hasEntered;

  useFrame(({ clock }) => {
    if (waterRef.current) {
      const shimmer = 0.06 + Math.sin(clock.getElapsedTime() * 1.1) * 0.03;
      waterRef.current.emissiveIntensity = shimmer;
    }
  });

  const lamps = useMemo(() => {
    const pts: [number, number, number][] = [
      [-4.0, 0, -7.2],
      [4.0, 0, -7.2],
      [-4.0, 0, 7.2],
      [4.0, 0, 7.2],
      [-7.2, 0, -4.0],
      [7.2, 0, -4.0],
      [-7.2, 0, 4.0],
      [7.2, 0, 4.0],
      // Upper Peninsula lamps
      [4.0, 0, -19.5],
      [7.2, 0, -25.8],
      // Mount Pleasant lamps
      [26.2, 0, -4.0],
      [33.8, 0, -4.0],
      // Daniel Island lamps
      [26.2, 0, -25.8],
      [33.8, 0, -25.8],
    ];
    return pts.filter(([x, , z]) => isClearOfLandmarks(x, z, 3.8));
  }, []);

  const crosswalkOffsets = [-8.4, -2.8, 2.8, 8.4];

  return (
    <group>
      {/* Charleston Harbor & Cooper River Water Plane */}
      <mesh
        position={[0, -0.6, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[580, 580]} />
        <meshStandardMaterial
          ref={waterRef}
          color={isSunset ? "#3D8FA6" : "#4EC2D9"}
          emissive={isSunset ? "#D97A54" : "#2FA4C4"}
          emissiveIntensity={0.08}
          roughness={0.28}
          metalness={0.14}
        />
      </mesh>

      {/* ====================================================================
          1. CENTER: DOWNTOWN CHARLESTON PENINSULA (Extended & Tapered North)
         ==================================================================== */}
      <group>
        {/* Lower Historic Core Seawall & Lawn */}
        <mesh position={[0, -0.45, 0.3]} receiveShadow>
          <boxGeometry args={[30.8, 0.78, 31.6]} />
          <meshStandardMaterial color="#D8CEBC" roughness={0.85} />
        </mesh>
        <mesh position={[0, -0.045, -0.2]} receiveShadow>
          <boxGeometry args={[30.2, 0.06, 30.0]} />
          <meshStandardMaterial color="#3D7A5E" roughness={0.85} />
        </mesh>

        {/* Tapered Southern Battery Tip Promontory */}
        <mesh position={[0, -0.45, 16.5]} receiveShadow>
          <boxGeometry args={[21.6, 0.78, 2.6]} />
          <meshStandardMaterial color="#D8CEBC" roughness={0.85} />
        </mesh>
        <mesh position={[0, -0.14, 16.6]} receiveShadow>
          <boxGeometry args={[21.2, 0.24, 2.4]} />
          <meshStandardMaterial color="#F3DFB8" roughness={0.86} />
        </mesh>

        {/* Midtown Peninsula Band (z ∈ [-25.0, -15.2], tapers west Ashley bank to x = -9.6) */}
        <mesh position={[2.9, -0.45, -20.1]} receiveShadow>
          <boxGeometry args={[25.0, 0.78, 9.8]} />
          <meshStandardMaterial color="#D8CEBC" roughness={0.85} />
        </mesh>
        <mesh position={[2.9, -0.045, -20.1]} receiveShadow>
          <boxGeometry args={[24.4, 0.06, 9.6]} />
          <meshStandardMaterial color="#3D7A5E" roughness={0.85} />
        </mesh>

        {/* Upper Peninsula Neck Band (z ∈ [-34.2, -25.0], tapers west bank to x = -6.8) */}
        <mesh position={[4.3, -0.45, -29.6]} receiveShadow>
          <boxGeometry args={[22.2, 0.78, 9.2]} />
          <meshStandardMaterial color="#D8CEBC" roughness={0.85} />
        </mesh>
        <mesh position={[4.3, -0.045, -29.6]} receiveShadow>
          <boxGeometry args={[21.6, 0.06, 8.8]} />
          <meshStandardMaterial color="#3D7A5E" roughness={0.85} />
        </mesh>

        {/* South Battery Sand Shoreline & Umbrellas */}
        <mesh position={[0, -0.14, 15.8]} receiveShadow>
          <boxGeometry args={[30.6, 0.24, 3.0]} />
          <meshStandardMaterial color="#F3DFB8" roughness={0.86} />
        </mesh>
        {[
          { x: -8.6, z: 16.1, color: "#EB5E47" },
          { x: -6.4, z: 16.4, color: "#F6C958" },
          { x: 6.4, z: 16.4, color: "#4EC2D9" },
          { x: 8.6, z: 16.1, color: "#EB5E47" },
        ].map((u, idx) => (
          <group key={idx} position={[u.x, -0.02, u.z]}>
            <mesh position={[0, 0.42, 0]} castShadow>
              <cylinderGeometry args={[0.028, 0.028, 0.84, 6]} />
              <meshStandardMaterial color="#F6F3EA" roughness={0.7} />
            </mesh>
            <mesh position={[0, 0.8, 0]} castShadow>
              <coneGeometry args={[0.62, 0.3, 8]} />
              <meshStandardMaterial color={u.color} roughness={0.78} />
            </mesh>
          </group>
        ))}

        {/* Downtown Cream Avenues (Extended north up the Peninsula) */}
        <mesh position={[-5.5, -0.02, -4.5]} receiveShadow>
          <boxGeometry args={[2.6, 0.04, 39.2]} />
          <meshStandardMaterial color="#F6F3EA" roughness={0.82} />
        </mesh>
        <mesh position={[5.5, -0.02, -9.1]} receiveShadow>
          <boxGeometry args={[2.6, 0.04, 48.2]} />
          <meshStandardMaterial color="#F6F3EA" roughness={0.82} />
        </mesh>
        {[-5.5, 5.5].map((z) => (
          <mesh key={`dt-ew-${z}`} position={[0, -0.018, z]} receiveShadow>
            <boxGeometry args={[30.6, 0.04, 2.6]} />
            <meshStandardMaterial color="#F6F3EA" roughness={0.82} />
          </mesh>
        ))}
        {/* Upper Neck I-526 / Don Holt Connector Avenue (z = -27.3) */}
        <mesh position={[10.4, -0.018, -27.3]} receiveShadow>
          <boxGeometry args={[10.2, 0.04, 2.2]} />
          <meshStandardMaterial color="#F6F3EA" roughness={0.82} />
        </mesh>

        {/* Upper Midtown Hockey Arena Block Pad ([-0.2, 0, -21.2]) */}
        <group position={[-0.2, 0.02, -21.2]}>
          <mesh position={[0, 0.01, 0]} receiveShadow>
            <boxGeometry args={[7.8, 0.05, 7.2]} />
            <meshStandardMaterial color="#DDD7C8" roughness={0.82} />
          </mesh>
          <mesh position={[0, 0.03, 0]} receiveShadow>
            <boxGeometry args={[7.4, 0.04, 6.8]} />
            <meshStandardMaterial color="#3D7A5E" roughness={0.84} />
          </mesh>
        </group>

        {/* Upper King Pastel Row & Holy City Steeples on Upper Peninsula */}
        <RainbowRowPlaza
          position={[11.0, 0, -21.0]}
          windowGlow={isSunset ? 1.2 : 0.35}
        />
        <CharlestonGardenBlock
          position={[10.8, 0, -31.8]}
          variant="st-michaels"
          windowGlow={isSunset ? 1.2 : 0.35}
        />
        {/* Upper Ashley Riverfront Hampton Park Gazebo & Marsh Edge */}
        <group position={[-1.4, 0, -30.5]}>
          <mesh position={[0, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[1.45, 20]} />
            <meshStandardMaterial color="#F3DFB8" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.78, 0]} castShadow>
            <cylinderGeometry args={[0.8, 0.95, 0.14, 8]} />
            <meshStandardMaterial color="#F6F3EA" roughness={0.78} />
          </mesh>
          <mesh position={[0, 1.32, 0]} castShadow>
            <coneGeometry args={[1.0, 0.85, 8]} />
            <meshStandardMaterial color="#4C9F86" roughness={0.7} />
          </mesh>
          <SabalPalmetto position={[-2.8, 0, -1.8]} scale={0.95} lean={0.09} />
          <CanopyTree position={[3.2, 0, -1.6]} variant="lime" scale={0.95} />
          <SabalPalmetto position={[-2.5, 0, 2.2]} scale={0.9} lean={-0.06} />
          <CanopyTree position={[2.4, 0, 2.0]} variant="blossom" scale={0.9} />
        </group>

        {/* Crisp White Crosswalks */}
        {[-5.5, 5.5].map((roadCoord) =>
          crosswalkOffsets.map((offset) =>
            [-0.75, -0.25, 0.25, 0.75].map((stripe, idx) => (
              <group key={`cw-${roadCoord}-${offset}-${idx}`}>
                <mesh position={[roadCoord + stripe, 0.007, offset]}>
                  <boxGeometry args={[0.24, 0.01, 0.9]} />
                  <meshStandardMaterial color="#FFFFFF" roughness={0.7} />
                </mesh>
                <mesh position={[offset, 0.007, roadCoord + stripe]}>
                  <boxGeometry args={[0.9, 0.01, 0.24]} />
                  <meshStandardMaterial color="#FFFFFF" roughness={0.7} />
                </mesh>
              </group>
            ))
          )
        )}

        {/* Center Roundabout Curb & Lawn for Town Hall */}
        <mesh position={[0, 0.015, 0]} receiveShadow>
          <cylinderGeometry args={[4.15, 4.2, 0.06, 36]} />
          <meshStandardMaterial color="#DDD7C8" roughness={0.82} />
        </mesh>
        <mesh position={[0, 0.035, 0]} receiveShadow>
          <cylinderGeometry args={[3.78, 3.78, 0.04, 36]} />
          <meshStandardMaterial color="#3D7A5E" roughness={0.84} />
        </mesh>

        {/* SW & SE Downtown Landmark Block Pads */}
        {[
          [-11.0, 10.2],
          [11.0, 10.2],
        ].map(([bx, bz], i) => (
          <group key={`dt-pad-${i}`}>
            <mesh position={[bx, 0.015, bz]} receiveShadow>
              <boxGeometry args={[8.1, 0.06, 8.1]} />
              <meshStandardMaterial color="#DDD7C8" roughness={0.82} />
            </mesh>
            <mesh position={[bx, 0.035, bz]} receiveShadow>
              <boxGeometry args={[7.7, 0.04, 7.7]} />
              <meshStandardMaterial color="#3D7A5E" roughness={0.84} />
            </mesh>
          </group>
        ))}

        {/* Downtown Park & Historic Neighborhood Blocks */}
        <MarionSquarePark />
        <RainbowRowPlaza
          position={[11.0, 0, -11.0]}
          windowGlow={isSunset ? 1.2 : 0.35}
        />
        <CharlestonGardenBlock
          position={[-11.0, 0, -11.0]}
          variant="st-michaels"
          windowGlow={isSunset ? 1.2 : 0.35}
        />
        <CharlestonGardenBlock
          position={[-11.0, 0, 0]}
          variant="huguenot"
          windowGlow={isSunset ? 1.2 : 0.35}
        />
        <CharlestonGardenBlock position={[11.0, 0, 0]} variant="market" />

        {/* Clickable Vintage Red Phone Booth -> Contact Modal */}
        <RedPhoneBooth
          position={TOWN_GRID.phoneBoothPosition}
          onOpenContact={() => setActiveModal("contact")}
        />
      </group>

      {/* ====================================================================
          2. EAST: MOUNT PLEASANT (x ∈ [+25.0, +36.2], across Ravenel Bridge)
         ==================================================================== */}
      <group>
        <mesh position={[30.6, -0.45, -3.4]} receiveShadow>
          <boxGeometry args={[11.2, 0.78, 23.2]} />
          <meshStandardMaterial color="#D8CEBC" roughness={0.85} />
        </mesh>
        <mesh position={[30.6, -0.045, -3.4]} receiveShadow>
          <boxGeometry args={[10.6, 0.06, 22.6]} />
          <meshStandardMaterial color="#3D7A5E" roughness={0.85} />
        </mesh>
        {/* Shem Creek Coastal Sand Edge */}
        <mesh position={[30.6, -0.14, 8.2]} receiveShadow>
          <boxGeometry args={[10.8, 0.24, 1.4]} />
          <meshStandardMaterial color="#F3DFB8" roughness={0.86} />
        </mesh>

        {/* Cream Avenue off Ravenel Bridge (z = -5.5) & N-S Connector Roads to Sullivan's + IOP */}
        <mesh position={[30.5, -0.018, -5.5]} receiveShadow>
          <boxGeometry args={[11.0, 0.04, 2.6]} />
          <meshStandardMaterial color="#F6F3EA" roughness={0.82} />
        </mesh>
        {/* East N-S avenue feeding Cooper River Bridge (north) & IOP Connector (south) */}
        <mesh position={[35.0, -0.018, -3.4]} receiveShadow>
          <boxGeometry args={[1.8, 0.04, 23.2]} />
          <meshStandardMaterial color="#F6F3EA" roughness={0.82} />
        </mesh>
        {/* West N-S avenue feeding Sullivan's Island Bridge (x = 26.0) */}
        <mesh position={[26.0, -0.018, 1.3]} receiveShadow>
          <boxGeometry args={[1.8, 0.04, 13.8]} />
          <meshStandardMaterial color="#F6F3EA" roughness={0.82} />
        </mesh>

        {/* Mount Pleasant Landmark Block Pads */}
        {[
          [30.4, -10.5],
          [30.4, 2.5],
        ].map(([bx, bz], i) => (
          <group key={`mp-pad-${i}`}>
            <mesh position={[bx, 0.015, bz]} receiveShadow>
              <boxGeometry args={[8.4, 0.06, 8.2]} />
              <meshStandardMaterial color="#DDD7C8" roughness={0.82} />
            </mesh>
            <mesh position={[bx, 0.035, bz]} receiveShadow>
              <boxGeometry args={[8.0, 0.04, 7.8]} />
              <meshStandardMaterial color="#3D7A5E" roughness={0.84} />
            </mesh>
          </group>
        ))}

        {/* Mount Pleasant Palmettos & Coastal Trees */}
        <SabalPalmetto position={[25.8, 0, -13.6]} scale={0.95} lean={0.08} />
        <SabalPalmetto position={[28.2, 0, 7.2]} scale={0.95} lean={-0.07} />
        <CanopyTree position={[33.2, 0, 7.2]} variant="blossom" scale={0.9} />
        <CanopyTree position={[25.8, 0, -2.2]} variant="lime" scale={0.9} />
      </group>

      {/* ====================================================================
          2B. SOUTH OF MOUNT PLEASANT: SULLIVAN'S ISLAND & ISLE OF PALMS (IOP)
         ==================================================================== */}
      <group>
        {/* Sullivan's Island (centered [25.4, 0, 15.6]) */}
        <mesh position={[25.4, -0.45, 15.6]} receiveShadow>
          <boxGeometry args={[7.6, 0.78, 7.2]} />
          <meshStandardMaterial color="#D8CEBC" roughness={0.85} />
        </mesh>
        <mesh position={[25.4, -0.045, 15.4]} receiveShadow>
          <boxGeometry args={[7.1, 0.06, 6.6]} />
          <meshStandardMaterial color="#3D7A5E" roughness={0.85} />
        </mesh>
        {/* Sullivan's Atlantic Beach Shoreline */}
        <mesh position={[25.4, -0.14, 19.0]} receiveShadow>
          <boxGeometry args={[7.4, 0.24, 1.4]} />
          <meshStandardMaterial color="#F3DFB8" roughness={0.86} />
        </mesh>
        {/* Bridge arrival road */}
        <mesh position={[26.0, -0.018, 12.5]} receiveShadow>
          <boxGeometry args={[1.8, 0.04, 1.2]} />
          <meshStandardMaterial color="#F6F3EA" roughness={0.82} />
        </mesh>
        <SabalPalmetto position={[22.2, 0, 12.8]} scale={0.88} lean={0.08} />
        <SabalPalmetto position={[28.6, 0, 18.3]} scale={0.88} lean={-0.07} />

        {/* Isle of Palms / IOP (centered [35.4, 0, 15.6]) */}
        <mesh position={[35.4, -0.45, 15.6]} receiveShadow>
          <boxGeometry args={[7.6, 0.78, 7.2]} />
          <meshStandardMaterial color="#D8CEBC" roughness={0.85} />
        </mesh>
        <mesh position={[35.4, -0.045, 15.4]} receiveShadow>
          <boxGeometry args={[7.1, 0.06, 6.6]} />
          <meshStandardMaterial color="#3D7A5E" roughness={0.85} />
        </mesh>
        {/* IOP Atlantic Beach Shoreline */}
        <mesh position={[35.4, -0.14, 19.0]} receiveShadow>
          <boxGeometry args={[7.4, 0.24, 1.4]} />
          <meshStandardMaterial color="#F3DFB8" roughness={0.86} />
        </mesh>
        {/* IOP Connector arrival road */}
        <mesh position={[35.0, -0.018, 12.5]} receiveShadow>
          <boxGeometry args={[1.8, 0.04, 1.2]} />
          <meshStandardMaterial color="#F6F3EA" roughness={0.82} />
        </mesh>
        <SabalPalmetto position={[32.1, 0, 18.3]} scale={0.88} lean={0.07} />
        <SabalPalmetto position={[38.6, 0, 12.8]} scale={0.88} lean={-0.08} />
      </group>

      {/* ====================================================================
          3. NORTH OF MOUNT PLEASANT: DANIEL ISLAND (x ∈ [24.8, 36.4], z ∈ [-36.2, -18.6])
         ==================================================================== */}
      <group>
        <mesh position={[30.6, -0.45, -27.4]} receiveShadow>
          <boxGeometry args={[11.6, 0.78, 17.6]} />
          <meshStandardMaterial color="#D8CEBC" roughness={0.85} />
        </mesh>
        <mesh position={[30.6, -0.045, -27.4]} receiveShadow>
          <boxGeometry args={[11.0, 0.06, 17.0]} />
          <meshStandardMaterial color="#3D7A5E" roughness={0.85} />
        </mesh>

        {/* Cream Avenue off Don Holt Bridge (z = -27.3) + East I-526 Link (x = 35.0) */}
        <mesh position={[30.4, -0.018, -27.3]} receiveShadow>
          <boxGeometry args={[11.2, 0.04, 2.2]} />
          <meshStandardMaterial color="#F6F3EA" roughness={0.82} />
        </mesh>
        <mesh position={[35.0, -0.018, -23.0]} receiveShadow>
          <boxGeometry args={[1.8, 0.04, 9.0]} />
          <meshStandardMaterial color="#F6F3EA" roughness={0.82} />
        </mesh>

        {/* Daniel Island Landmark Block Pads */}
        {[
          [30.5, -32.1],
          [30.5, -22.5],
        ].map(([bx, bz], i) => (
          <group key={`di-pad-${i}`}>
            <mesh position={[bx, 0.015, bz]} receiveShadow>
              <boxGeometry args={[8.2, 0.06, 7.6]} />
              <meshStandardMaterial color="#DDD7C8" roughness={0.82} />
            </mesh>
            <mesh position={[bx, 0.035, bz]} receiveShadow>
              <boxGeometry args={[7.8, 0.04, 7.2]} />
              <meshStandardMaterial color="#3D7A5E" roughness={0.84} />
            </mesh>
          </group>
        ))}

        {/* Daniel Island Marsh & Palmetto Accents */}
        <SabalPalmetto position={[25.6, 0, -19.6]} scale={0.94} lean={0.08} />
        <SabalPalmetto position={[25.6, 0, -35.0]} scale={0.92} lean={-0.07} />
        <CanopyTree position={[35.2, 0, -35.0]} variant="pine" scale={0.94} />
        <CanopyTree position={[25.8, 0, -29.8]} variant="lime" scale={0.88} />
      </group>

      {/* Streetlamps */}
      {lamps.map((pos, idx) => (
        <StreetLamp key={`lamp-${idx}`} position={pos} isSunset={isSunset} />
      ))}

      {/* Subtle Charleston Region Badges in Default Overview */}
      {showRegionBadges && (
        <>
          <Html
            position={[36.4, 1.2, -33.8]}
            center
            zIndexRange={[8, 0]}
            style={{ pointerEvents: "none" }}
          >
            <span className="whitespace-nowrap rounded-full border border-white/80 bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-[#1C2B29] shadow-sm backdrop-blur-sm">
              Daniel Island
            </span>
          </Html>
          <Html
            position={[-10.4, 2.2, -23.5]}
            center
            zIndexRange={[8, 0]}
            style={{ pointerEvents: "none" }}
          >
            <span className="whitespace-nowrap rounded-full border border-white/80 bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-[#1C2B29] shadow-sm backdrop-blur-sm">
              Downtown Charleston
            </span>
          </Html>
          <Html
            position={[30.5, 0.7, 8.2]}
            center
            zIndexRange={[8, 0]}
            style={{ pointerEvents: "none" }}
          >
            <span className="whitespace-nowrap rounded-full border border-white/80 bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-[#1C2B29] shadow-sm backdrop-blur-sm">
              Mount Pleasant
            </span>
          </Html>
          <Html
            position={[25.4, 0.7, 19.6]}
            center
            zIndexRange={[8, 0]}
            style={{ pointerEvents: "none" }}
          >
            <span className="whitespace-nowrap rounded-full border border-white/80 bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-[#1C2B29] shadow-sm backdrop-blur-sm">
              Sullivan&apos;s Island
            </span>
          </Html>
          <Html
            position={[35.4, 0.7, 19.6]}
            center
            zIndexRange={[8, 0]}
            style={{ pointerEvents: "none" }}
          >
            <span className="whitespace-nowrap rounded-full border border-white/80 bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-[#1C2B29] shadow-sm backdrop-blur-sm">
              Isle of Palms (IOP)
            </span>
          </Html>
        </>
      )}
    </group>
  );
}
