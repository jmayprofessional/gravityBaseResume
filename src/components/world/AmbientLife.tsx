"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useWorldStore } from "@/store/worldStore";

interface CarSpec {
  axis: "x" | "z";
  laneCoord: number;
  min: number;
  max: number;
  speed: number;
  phase: number;
  dir: 1 | -1;
  color: string;
  bridgeProfile?: "ravenel" | "don-holt";
}

function getBridgeDeckY(
  x: number,
  profile?: "ravenel" | "don-holt"
): number {
  if (profile === "ravenel") {
    if (x <= 14.8) return 0.06;
    if (x < 17.2) return 0.06 + ((x - 14.8) / 2.4) * 1.6;
    if (x <= 23.0) return 1.66;
    if (x < 25.4) return 1.66 - ((x - 23.0) / 2.4) * 1.6;
    return 0.06;
  }
  if (profile === "don-holt") {
    if (x <= 14.8) return 0.06;
    if (x < 17.2) return 0.06 + ((x - 14.8) / 2.4) * 1.44;
    if (x <= 23.0) return 1.5;
    if (x < 25.0) return 1.5 - ((x - 23.0) / 2.0) * 1.44;
    return 0.06;
  }
  return 0.06;
}

function MiniCar({
  spec,
  isSunset,
}: {
  spec: CarSpec;
  isSunset: boolean;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    const span = spec.max - spec.min;
    const raw = ((t * spec.speed + spec.phase) % span + span) % span;
    const coord = spec.dir === 1 ? spec.min + raw : spec.max - raw;

    if (spec.axis === "x") {
      const y = getBridgeDeckY(coord, spec.bridgeProfile);
      ref.current.position.set(coord, y, spec.laneCoord);
      ref.current.rotation.y = spec.dir === 1 ? 0 : Math.PI;
    } else {
      ref.current.position.set(spec.laneCoord, 0.06, coord);
      ref.current.rotation.y = spec.dir === 1 ? -Math.PI / 2 : Math.PI / 2;
    }
  });

  return (
    <group ref={ref}>
      <mesh position={[0, 0.13, 0]} castShadow>
        <boxGeometry args={[0.62, 0.2, 0.34]} />
        <meshStandardMaterial color={spec.color} roughness={0.65} />
      </mesh>
      <mesh position={[-0.04, 0.27, 0]} castShadow>
        <boxGeometry args={[0.34, 0.14, 0.28]} />
        <meshStandardMaterial color="#EAF5F8" roughness={0.35} />
      </mesh>
      <mesh position={[0.31, 0.14, 0.1]}>
        <boxGeometry args={[0.04, 0.05, 0.07]} />
        <meshStandardMaterial
          color="#FFF4CC"
          emissive="#FFE08A"
          emissiveIntensity={isSunset ? 2.5 : 0.2}
        />
      </mesh>
      <mesh position={[0.31, 0.14, -0.1]}>
        <boxGeometry args={[0.04, 0.05, 0.07]} />
        <meshStandardMaterial
          color="#FFF4CC"
          emissive="#FFE08A"
          emissiveIntensity={isSunset ? 2.5 : 0.2}
        />
      </mesh>
    </group>
  );
}

function Sailboat({
  basePos,
  orbitRadius,
  speed,
  phase,
  sailColor,
}: {
  basePos: [number, number, number];
  orbitRadius: number;
  speed: number;
  phase: number;
  sailColor: string;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime() * speed + phase;
    ref.current.position.x = basePos[0] + Math.cos(t) * orbitRadius;
    ref.current.position.z = basePos[2] + Math.sin(t) * (orbitRadius * 0.65);
    ref.current.position.y = -0.5 + Math.sin(t * 2.5) * 0.04;
    ref.current.rotation.y = -t;
    ref.current.rotation.z = Math.sin(t * 2.1) * 0.05;
  });

  return (
    <group ref={ref} position={basePos}>
      <mesh position={[0, 0.08, 0]} castShadow>
        <boxGeometry args={[1.25, 0.2, 0.52]} />
        <meshStandardMaterial color="#F6F3EA" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.2, 0]} castShadow>
        <boxGeometry args={[1.1, 0.06, 0.44]} />
        <meshStandardMaterial color="#B5835A" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.8, 0]} castShadow>
        <cylinderGeometry args={[0.024, 0.028, 1.25, 6]} />
        <meshStandardMaterial color="#DDD7C8" roughness={0.7} />
      </mesh>
      <mesh position={[0.13, 0.85, 0]} rotation={[0, 0, -0.1]} castShadow>
        <coneGeometry args={[0.38, 1.0, 3]} />
        <meshStandardMaterial color={sailColor} roughness={0.75} />
      </mesh>
    </group>
  );
}

interface CargoShipSpec {
  axis: "x" | "z";
  channelCoord: number;
  min: number;
  max: number;
  speed: number;
  phase: number;
  dir: 1 | -1;
  scale?: number;
}

function CargoShip({
  spec,
  isSunset,
}: {
  spec: CargoShipSpec;
  isSunset: boolean;
}) {
  const ref = useRef<THREE.Group>(null);
  const scale = spec.scale ?? 1.0;

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    const span = spec.max - spec.min;
    const raw = ((t * spec.speed + spec.phase) % span + span) % span;
    const coord = spec.dir === 1 ? spec.min + raw : spec.max - raw;
    const bob = -0.52 + Math.sin(t * 1.8 + spec.phase) * 0.025;

    if (spec.axis === "x") {
      ref.current.position.set(coord, bob, spec.channelCoord);
      ref.current.rotation.y = spec.dir === 1 ? 0 : Math.PI;
    } else {
      ref.current.position.set(spec.channelCoord, bob, coord);
      ref.current.rotation.y = spec.dir === 1 ? -Math.PI / 2 : Math.PI / 2;
    }
    ref.current.rotation.z = Math.sin(t * 1.4 + spec.phase) * 0.018;
  });

  const containers = [
    { x: -0.55, z: -0.16, y: 0.34, color: "#EB5E47" },
    { x: -0.55, z: 0.16, y: 0.34, color: "#4EC2D9" },
    { x: 0.05, z: -0.16, y: 0.34, color: "#F2C14E" },
    { x: 0.05, z: 0.16, y: 0.34, color: "#3D7A5E" },
    { x: 0.65, z: -0.16, y: 0.34, color: "#5465B8" },
    { x: 0.65, z: 0.16, y: 0.34, color: "#EB5E47" },
    { x: -0.25, z: -0.16, y: 0.56, color: "#4EC2D9" },
    { x: 0.35, z: 0.16, y: 0.56, color: "#F2C14E" },
  ];

  return (
    <group ref={ref} scale={scale}>
      <mesh position={[0, 0.04, 0]}>
        <boxGeometry args={[3.2, 0.1, 0.88]} />
        <meshStandardMaterial color="#D9533F" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.16, 0]} castShadow>
        <boxGeometry args={[3.25, 0.18, 0.92]} />
        <meshStandardMaterial color="#2C3E4C" roughness={0.72} />
      </mesh>
      <mesh position={[1.76, 0.16, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <boxGeometry args={[0.64, 0.22, 0.64]} />
        <meshStandardMaterial color="#2C3E4C" roughness={0.72} />
      </mesh>
      <mesh position={[0.05, 0.26, 0]}>
        <boxGeometry args={[3.05, 0.04, 0.84]} />
        <meshStandardMaterial color="#EFE9DB" roughness={0.8} />
      </mesh>

      {containers.map((c, idx) => (
        <mesh key={idx} position={[c.x, c.y, c.z]} castShadow>
          <boxGeometry args={[0.52, 0.2, 0.28]} />
          <meshStandardMaterial color={c.color} roughness={0.74} />
        </mesh>
      ))}

      <group position={[-1.18, 0.52, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.48, 0.5, 0.72]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.72} />
        </mesh>
        <mesh position={[0.04, 0.16, 0]} castShadow>
          <boxGeometry args={[0.38, 0.12, 0.86]} />
          <meshStandardMaterial color="#F6F3EA" roughness={0.74} />
        </mesh>
        <mesh position={[0.25, 0.16, 0]}>
          <boxGeometry args={[0.03, 0.09, 0.62]} />
          <meshStandardMaterial
            color="#FFF4CC"
            emissive="#FFE08A"
            emissiveIntensity={isSunset ? 2.2 : 0.45}
          />
        </mesh>
        <mesh position={[-0.14, 0.34, 0]} castShadow>
          <cylinderGeometry args={[0.07, 0.09, 0.22, 8]} />
          <meshStandardMaterial color="#EB5E47" roughness={0.65} />
        </mesh>
      </group>

      <mesh position={[-2.25, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.35, 0.68]} />
        <meshBasicMaterial color="#FFFFFF" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}

function BoeingDreamlifter({ isSunset }: { isSunset: boolean }) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime() * 0.16;
    const rx = 25;
    const rz = 21;
    const cx = 8;
    const cz = -7;
    const x = cx + Math.cos(t) * rx;
    const z = cz + Math.sin(t) * rz;
    const dx = -Math.sin(t) * rx;
    const dz = Math.cos(t) * rz;

    ref.current.position.set(x, 14.4 + Math.sin(t * 2) * 0.45, z);
    ref.current.rotation.y = Math.atan2(-dz, dx);
    ref.current.rotation.x = -0.14;
    ref.current.rotation.z = 0.06 + Math.cos(t * 2) * 0.025;
  });

  return (
    <group ref={ref} scale={1.08}>
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
        <capsuleGeometry args={[0.34, 3.6, 8, 14]} />
        <meshStandardMaterial color="#FAFBFD" roughness={0.55} />
      </mesh>
      <mesh position={[1.95, -0.02, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <capsuleGeometry args={[0.26, 0.72, 8, 12]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.52} />
      </mesh>
      <mesh position={[1.55, 0.24, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <capsuleGeometry args={[0.22, 0.45, 6, 10]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.52} />
      </mesh>
      <mesh position={[1.78, 0.28, 0]}>
        <boxGeometry args={[0.2, 0.1, 0.26]} />
        <meshStandardMaterial
          color="#1D2E3F"
          emissive="#FFF4CC"
          emissiveIntensity={isSunset ? 0.6 : 0.1}
          roughness={0.25}
        />
      </mesh>
      <mesh position={[0.05, 0.24, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <capsuleGeometry args={[0.52, 2.15, 10, 16]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.52} />
      </mesh>
      {[-0.515, 0.515].map((sz, i) => (
        <mesh key={i} position={[0.1, 0.24, sz]}>
          <boxGeometry args={[1.65, 0.14, 0.03]} />
          <meshStandardMaterial color="#1352A2" roughness={0.45} />
        </mesh>
      ))}
      <mesh position={[-2.05, 0.12, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
        <coneGeometry args={[0.32, 1.05, 12]} />
        <meshStandardMaterial color="#FAFBFD" roughness={0.55} />
      </mesh>
      <mesh position={[-1.92, 0.85, 0]} rotation={[0, 0, 0.42]} castShadow>
        <boxGeometry args={[0.78, 1.18, 0.08]} />
        <meshStandardMaterial color="#1352A2" roughness={0.48} />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh
          key={`htail-${side}`}
          position={[-2.02, 0.18, side * 0.68]}
          rotation={[0, side * -0.45, 0]}
          castShadow
        >
          <boxGeometry args={[0.45, 0.05, 1.15]} />
          <meshStandardMaterial color="#E6ECF2" roughness={0.55} />
        </mesh>
      ))}
      {[-1, 1].map((side) => (
        <group key={`wing-${side}`}>
          <mesh
            position={[-0.15, -0.06, side * 1.48]}
            rotation={[0, side * -0.46, side * 0.05]}
            castShadow
          >
            <boxGeometry args={[0.88, 0.07, 2.75]} />
            <meshStandardMaterial color="#EFF4F8" roughness={0.52} />
          </mesh>
          {[
            { x: 0.25, z: side * 1.05 },
            { x: -0.25, z: side * 1.82 },
          ].map((eng, eIdx) => (
            <group key={eIdx} position={[eng.x, -0.22, eng.z]}>
              <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
                <cylinderGeometry args={[0.14, 0.13, 0.52, 10]} />
                <meshStandardMaterial color="#1352A2" roughness={0.42} />
              </mesh>
              <mesh position={[0.25, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.11, 0.11, 0.05, 10]} />
                <meshStandardMaterial color="#DCE4EB" roughness={0.35} />
              </mesh>
            </group>
          ))}
          <mesh position={[-0.78, 0.02, side * 2.68]}>
            <sphereGeometry args={[0.06, 6, 6]} />
            <meshStandardMaterial
              color={side === 1 ? "#4EC2D9" : "#EB5E47"}
              emissive={side === 1 ? "#4EC2D9" : "#EB5E47"}
              emissiveIntensity={isSunset ? 2.0 : 0.8}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function SkyCloud({
  angleOffset,
  radius,
  height,
  speed,
  scale,
}: {
  angleOffset: number;
  radius: number;
  height: number;
  speed: number;
  scale: number;
}) {
  const ref = useRef<THREE.Group>(null);
  const { camera } = useThree();
  const camXZ = useMemo(() => new THREE.Vector2(), []);
  const cloudXZ = useMemo(() => new THREE.Vector2(), []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime() * speed + angleOffset;
    const x = Math.cos(t) * radius;
    const z = Math.sin(t) * radius;
    ref.current.position.set(x, height, z);
    ref.current.rotation.y = -t;

    camXZ.set(camera.position.x, camera.position.z).normalize();
    cloudXZ.set(x, z).normalize();
    const dot = camXZ.dot(cloudXZ);
    const visibility = THREE.MathUtils.clamp((0.72 - dot) / 0.28, 0, 1);
    ref.current.scale.setScalar(scale * visibility);
  });

  return (
    <group ref={ref}>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[1.6, 10, 8]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.95} />
      </mesh>
      <mesh position={[-1.3, -0.25, 0.2]}>
        <sphereGeometry args={[1.15, 10, 8]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.95} />
      </mesh>
      <mesh position={[1.35, -0.2, -0.15]}>
        <sphereGeometry args={[1.2, 10, 8]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.95} />
      </mesh>
    </group>
  );
}

export function AmbientLife() {
  const timeOfDay = useWorldStore((s) => s.timeOfDay);
  const isSunset = timeOfDay === "sunset";

  const cars = useMemo<CarSpec[]>(
    () => [
      // Downtown <-> Mount Pleasant across Ravenel Bridge (z = -5.5)
      {
        axis: "x",
        laneCoord: -4.95,
        min: -14.2,
        max: 35.0,
        speed: 3.1,
        phase: 0,
        dir: 1,
        color: "#EB5E47",
        bridgeProfile: "ravenel",
      },
      {
        axis: "x",
        laneCoord: -6.05,
        min: -14.2,
        max: 35.0,
        speed: 2.7,
        phase: 22,
        dir: -1,
        color: "#4EC2D9",
        bridgeProfile: "ravenel",
      },
      // Upper Peninsula <-> Daniel Island across Don Holt Bridge (z = -27.3)
      {
        axis: "x",
        laneCoord: -26.85,
        min: 6.2,
        max: 35.0,
        speed: 2.9,
        phase: 10,
        dir: 1,
        color: "#F2C14E",
        bridgeProfile: "don-holt",
      },
      {
        axis: "x",
        laneCoord: -27.75,
        min: 6.2,
        max: 35.0,
        speed: 2.5,
        phase: 22,
        dir: -1,
        color: "#69B578",
        bridgeProfile: "don-holt",
      },
      // Downtown North-South Avenue cars (extended up the peninsula)
      {
        axis: "z",
        laneCoord: -4.95,
        min: -23.2,
        max: 13.8,
        speed: 2.2,
        phase: 4,
        dir: 1,
        color: "#5465B8",
      },
      {
        axis: "z",
        laneCoord: 6.05,
        min: -31.8,
        max: 13.8,
        speed: 2.5,
        phase: 17,
        dir: -1,
        color: "#E88D67",
      },
    ],
    []
  );

  const cargoShips = useMemo<CargoShipSpec[]>(
    () => [
      {
        axis: "z",
        channelCoord: 19.65,
        min: -39.0,
        max: 14.0,
        speed: 1.35,
        phase: 6,
        dir: -1,
        scale: 0.92,
      },
      {
        axis: "z",
        channelCoord: 20.65,
        min: -39.0,
        max: 14.0,
        speed: 1.15,
        phase: 31,
        dir: 1,
        scale: 0.88,
      },
      {
        axis: "x",
        channelCoord: 24.5,
        min: -24.0,
        max: 44.0,
        speed: 1.45,
        phase: 14,
        dir: 1,
        scale: 1.12,
      },
    ],
    []
  );

  const gullsRef = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (gullsRef.current) {
      const t = clock.getElapsedTime() * 0.25;
      gullsRef.current.position.x = Math.cos(t) * 14;
      gullsRef.current.position.z = 11 + Math.sin(t) * 9;
      gullsRef.current.rotation.y = -t;
    }
  });

  return (
    <group>
      {cars.map((spec, i) => (
        <MiniCar key={`car-${i}`} spec={spec} isSunset={isSunset} />
      ))}

      {cargoShips.map((spec, i) => (
        <CargoShip key={`cargo-${i}`} spec={spec} isSunset={isSunset} />
      ))}
      <BoeingDreamlifter isSunset={isSunset} />

      {/* Sailboats cruising Charleston Harbor & Cooper River channels */}
      <Sailboat
        basePos={[10.5, -0.5, 22.5]}
        orbitRadius={2.6}
        speed={0.22}
        phase={0.4}
        sailColor="#FFFFFF"
      />
      <Sailboat
        basePos={[-10.5, -0.5, 22.0]}
        orbitRadius={2.4}
        speed={0.18}
        phase={2.2}
        sailColor="#FFE08A"
      />
      <Sailboat
        basePos={[30.4, -0.5, 22.8]}
        orbitRadius={2.2}
        speed={0.2}
        phase={1.6}
        sailColor="#4EC2D9"
      />
      <Sailboat
        basePos={[20.1, -0.5, 5.5]}
        orbitRadius={1.9}
        speed={0.2}
        phase={1.1}
        sailColor="#EB5E47"
      />
      <Sailboat
        basePos={[20.1, -0.5, -16.5]}
        orbitRadius={2.0}
        speed={0.19}
        phase={3.8}
        sailColor="#FFFFFF"
      />
      <Sailboat
        basePos={[-18.5, -0.5, 2.0]}
        orbitRadius={2.5}
        speed={0.18}
        phase={2.4}
        sailColor="#F2C14E"
      />

      {/* Horizon Sky Clouds */}
      <SkyCloud angleOffset={0.2} radius={52} height={17.0} speed={0.018} scale={1.15} />
      <SkyCloud angleOffset={1.6} radius={55} height={18.5} speed={0.015} scale={1.3} />
      <SkyCloud angleOffset={3.1} radius={50} height={16.2} speed={0.02} scale={1.05} />
      <SkyCloud angleOffset={4.7} radius={56} height={19.0} speed={0.014} scale={1.25} />

      {/* Circling Harbor Seagulls */}
      <group ref={gullsRef} position={[8, 9.5, 16]}>
        {[0, 1.4, -1.1].map((offset, idx) => (
          <group key={idx} position={[offset, idx * 0.4, offset * 0.5]}>
            <mesh position={[-0.18, 0.04, 0]} rotation={[0, 0, 0.35]}>
              <boxGeometry args={[0.34, 0.03, 0.1]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.8} />
            </mesh>
            <mesh position={[0.18, 0.04, 0]} rotation={[0, 0, -0.35]}>
              <boxGeometry args={[0.34, 0.03, 0.1]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.8} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}
