"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { LANDMARK_BY_ID } from "@/data/worldData";
import { LandmarkWrapper } from "./LandmarkWrapper";
import { PlinthBase } from "./ArchPrimitives";

export function IndependentAiConservatoryLandmark() {
  const config = LANDMARK_BY_ID["independent-ai-conservatory"];
  const graphRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (graphRef.current) {
      graphRef.current.rotation.y = clock.getElapsedTime() * 0.55;
      graphRef.current.position.y =
        1.95 + Math.sin(clock.getElapsedTime() * 1.8) * 0.1;
    }
  });

  const nodeOffsets: [number, number, number][] = [
    [0, 0.65, 0],
    [-0.75, -0.1, 0.45],
    [0.75, -0.1, 0.45],
    [0, -0.15, -0.75],
  ];

  return (
    <LandmarkWrapper config={config} pinHeight={5.6}>
      {({ windowGlow }) => (
        <group>
          <PlinthBase width={7.0} depth={6.8} height={0.24} color="#E6E1D3" />

          {/* Masonry Base Curb Wall */}
          <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
            <boxGeometry args={[5.4, 0.58, 4.4]} />
            <meshStandardMaterial color="#EFE9DB" roughness={0.8} />
          </mesh>

          {/* Translucent Glass Conservatory Body */}
          <mesh position={[0, 1.75, 0]}>
            <boxGeometry args={[5.15, 1.9, 4.15]} />
            <meshStandardMaterial
              color="#D4F2E8"
              emissive="#A8E6CF"
              emissiveIntensity={windowGlow * 0.4}
              transparent
              opacity={0.58}
              roughness={0.2}
            />
          </mesh>

          {/* Arched Conservatory Barrel Roof */}
          <mesh
            position={[0, 2.7, 0]}
            rotation={[0, 0, Math.PI / 2]}
            castShadow
          >
            <cylinderGeometry
              args={[2.08, 2.08, 5.2, 20, 1, false, 0, Math.PI]}
            />
            <meshStandardMaterial
              color="#C8ECE1"
              emissive="#FFF4CC"
              emissiveIntensity={windowGlow * 0.32}
              transparent
              opacity={0.62}
              roughness={0.22}
            />
          </mesh>

          {/* Structural Emerald Ribs */}
          {[-2.45, -1.2, 0, 1.2, 2.45].map((rx, idx) => (
            <group key={idx} position={[rx, 0, 0]}>
              <mesh position={[0, 1.75, 2.09]} castShadow>
                <boxGeometry args={[0.1, 2.0, 0.1]} />
                <meshStandardMaterial color="#2C6B4F" roughness={0.65} />
              </mesh>
              <mesh position={[0, 1.75, -2.09]} castShadow>
                <boxGeometry args={[0.1, 2.0, 0.1]} />
                <meshStandardMaterial color="#2C6B4F" roughness={0.65} />
              </mesh>
              <mesh position={[0, 2.7, 0]} rotation={[0, Math.PI / 2, 0]}>
                <torusGeometry args={[2.1, 0.055, 6, 18, Math.PI]} />
                <meshStandardMaterial color="#2C6B4F" roughness={0.65} />
              </mesh>
            </group>
          ))}

          {/* Floating LangGraph / RAG Knowledge Graph Cluster inside glass */}
          <group ref={graphRef} position={[0, 1.95, 0]}>
            {nodeOffsets.map((pos, idx) => (
              <mesh key={idx} position={pos}>
                <sphereGeometry args={[idx === 0 ? 0.34 : 0.24, 12, 10]} />
                <meshStandardMaterial
                  color={idx === 0 ? "#F2C14E" : "#4EC2D9"}
                  emissive={idx === 0 ? "#FFE08A" : "#4EC2D9"}
                  emissiveIntensity={0.85}
                  roughness={0.25}
                />
              </mesh>
            ))}
          </group>

          {/* Perimeter Flowerbeds */}
          {[-1.7, 0, 1.7].map((fx, idx) => (
            <group key={idx} position={[fx, 0.28, 2.65]}>
              <mesh castShadow>
                <boxGeometry args={[1.1, 0.2, 0.55]} />
                <meshStandardMaterial color="#589A6D" roughness={0.85} />
              </mesh>
              <mesh position={[-0.25, 0.14, 0]}>
                <sphereGeometry args={[0.12, 6, 6]} />
                <meshStandardMaterial color="#F3B6C1" roughness={0.75} />
              </mesh>
              <mesh position={[0.25, 0.14, 0]}>
                <sphereGeometry args={[0.12, 6, 6]} />
                <meshStandardMaterial color="#FFE08A" roughness={0.75} />
              </mesh>
            </group>
          ))}
        </group>
      )}
    </LandmarkWrapper>
  );
}
