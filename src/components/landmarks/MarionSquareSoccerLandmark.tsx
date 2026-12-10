"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { LANDMARK_BY_ID } from "@/data/worldData";
import { LandmarkWrapper } from "./LandmarkWrapper";

interface SoccerPlayerProps {
  phase: number;
  laneX: number;
  laneZ: number;
  rangeX: number;
  rangeZ: number;
  shirtColor: string;
  sleeveColor: string;
  shortsColor: string;
}

const SOCCER_BALL_RADIUS = 0.12;
const SOCCER_BALL_HEX_PANEL_SCALE = 2 / 3;

function orientOutward(points: THREE.Vector3[]) {
  const normal = new THREE.Vector3()
    .crossVectors(
      points[1].clone().sub(points[0]),
      points[2].clone().sub(points[0])
    )
    .normalize();
  const center = points.reduce(
    (sum, point) => sum.add(point),
    new THREE.Vector3()
  );
  if (normal.dot(center) < 0) points.reverse();
}

function geometryFromPolygons(polygons: THREE.Vector3[][]) {
  const positions: number[] = [];
  for (const polygon of polygons) {
    for (let index = 1; index < polygon.length - 1; index += 1) {
      for (const point of [polygon[0], polygon[index], polygon[index + 1]]) {
        positions.push(point.x, point.y, point.z);
      }
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return geometry;
}

function createSoccerBallGeometries() {
  const icosahedron = new THREE.IcosahedronGeometry(1, 0);
  const positionAttribute = icosahedron.getAttribute("position");
  const vertices: THREE.Vector3[] = [];
  const vertexIndices = new Map<string, number>();
  const triangles: number[][] = [];

  for (let offset = 0; offset < positionAttribute.count; offset += 3) {
    const triangle: number[] = [];
    for (let corner = 0; corner < 3; corner += 1) {
      const vertex = new THREE.Vector3(
        positionAttribute.getX(offset + corner),
        positionAttribute.getY(offset + corner),
        positionAttribute.getZ(offset + corner)
      );
      const key = [vertex.x, vertex.y, vertex.z]
        .map((coordinate) => coordinate.toFixed(5))
        .join(",");
      let index = vertexIndices.get(key);
      if (index === undefined) {
        index = vertices.length;
        vertexIndices.set(key, index);
        vertices.push(vertex);
      }
      triangle.push(index);
    }
    const [first, second, third] = triangle.map((index) => vertices[index]);
    const normal = new THREE.Vector3().crossVectors(
      second.clone().sub(first),
      third.clone().sub(first)
    );
    if (normal.dot(first.clone().add(second).add(third)) < 0) {
      triangle.reverse();
    }
    triangles.push(triangle);
  }
  icosahedron.dispose();

  const neighbors = vertices.map(() => new Set<number>());
  for (const [first, second, third] of triangles) {
    neighbors[first].add(second).add(third);
    neighbors[second].add(first).add(third);
    neighbors[third].add(first).add(second);
  }

  const directedVertices = new Map<string, THREE.Vector3>();
  const truncate = (from: number, to: number) => {
    const key = `${from}:${to}`;
    let point = directedVertices.get(key);
    if (!point) {
      point = vertices[from]
        .clone()
        .multiplyScalar(2 / 3)
        .addScaledVector(vertices[to], 1 / 3)
        .normalize()
        .multiplyScalar(SOCCER_BALL_RADIUS);
      directedVertices.set(key, point);
    }
    return point.clone();
  };

  const hexagons = triangles.map(([a, b, c]) => {
    const points = [
      truncate(a, b),
      truncate(b, a),
      truncate(b, c),
      truncate(c, b),
      truncate(c, a),
      truncate(a, c),
    ];
    orientOutward(points);
    return points;
  });

  const pentagons = vertices.map((vertex, index) => {
    const normal = vertex.clone().normalize();
    const reference =
      Math.abs(normal.y) < 0.9
        ? new THREE.Vector3(0, 1, 0)
        : new THREE.Vector3(1, 0, 0);
    const tangentU = new THREE.Vector3()
      .crossVectors(normal, reference)
      .normalize();
    const tangentV = new THREE.Vector3()
      .crossVectors(normal, tangentU)
      .normalize();
    const points = [...neighbors[index]]
      .map((neighbor) => {
        const point = truncate(index, neighbor);
        const direction = point.clone().normalize();
        const tangent = direction.addScaledVector(
          normal,
          -direction.dot(normal)
        );
        return {
          point,
          angle: Math.atan2(tangent.dot(tangentV), tangent.dot(tangentU)),
        };
      })
      .sort((a, b) => a.angle - b.angle)
      .map(({ point }) => point);
    orientOutward(points);
    return points;
  });

  const shell = geometryFromPolygons([...hexagons, ...pentagons]);
  const insetHexagons = hexagons.map((hexagon) => {
    const center = hexagon.reduce(
      (sum, point) => sum.add(point),
      new THREE.Vector3()
    ).divideScalar(hexagon.length);
    const normal = new THREE.Vector3()
      .crossVectors(
        hexagon[1].clone().sub(hexagon[0]),
        hexagon[2].clone().sub(hexagon[0])
      )
      .normalize();
    if (normal.dot(center) < 0) normal.negate();
    return hexagon.map((point) =>
      center
        .clone()
        .addScaledVector(
          point.clone().sub(center),
          SOCCER_BALL_HEX_PANEL_SCALE
        )
        .addScaledVector(normal, 0.0015)
    );
  });

  return {
    shell,
    whitePanels: geometryFromPolygons(insetHexagons),
  };
}

const SOCCER_BALL_GEOMETRIES = createSoccerBallGeometries();

function SoccerPlayer({
  phase,
  laneX,
  laneZ,
  rangeX,
  rangeZ,
  shirtColor,
  sleeveColor,
  shortsColor,
}: SoccerPlayerProps) {
  const bodyRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime() * 0.9 + phase;
    if (bodyRef.current) {
      bodyRef.current.position.x = laneX + Math.sin(time) * rangeX;
      bodyRef.current.position.z = laneZ + Math.cos(time * 0.72) * rangeZ;
      bodyRef.current.rotation.y = Math.atan2(
        Math.cos(time) * rangeX,
        Math.sin(time * 0.72) * rangeZ
      );
    }

    const stride = Math.sin(time * 5) * 0.42;
    if (leftLegRef.current) leftLegRef.current.rotation.x = stride;
    if (rightLegRef.current) rightLegRef.current.rotation.x = -stride;
    if (leftArmRef.current) leftArmRef.current.rotation.x = -stride * 0.7;
    if (rightArmRef.current) rightArmRef.current.rotation.x = stride * 0.7;
  });

  return (
    <group ref={bodyRef} position={[laneX, 0.14, laneZ]}>
      <mesh position={[0, 0.39, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.15, 0.28, 8]} />
        <meshStandardMaterial color={shirtColor} roughness={0.72} />
      </mesh>
      <mesh position={[0, 0.59, 0]} castShadow>
        <sphereGeometry args={[0.085, 8, 7]} />
        <meshStandardMaterial color="#D8A77C" roughness={0.82} />
      </mesh>
      <mesh position={[0, 0.19, 0]} castShadow>
        <boxGeometry args={[0.23, 0.14, 0.16]} />
        <meshStandardMaterial color={shortsColor} roughness={0.76} />
      </mesh>

      {[-1, 1].map((side) => (
        <group
          key={`arm-${side}`}
          ref={side < 0 ? leftArmRef : rightArmRef}
          position={[side * 0.16, 0.43, 0]}
          rotation={[0, 0, side * 0.22]}
        >
          <mesh position={[0, -0.065, 0]} castShadow>
            <cylinderGeometry args={[0.035, 0.04, 0.17, 6]} />
            <meshStandardMaterial color={sleeveColor} roughness={0.78} />
          </mesh>
        </group>
      ))}

      {[-1, 1].map((side) => (
        <group
          key={`leg-${side}`}
          ref={side < 0 ? leftLegRef : rightLegRef}
          position={[side * 0.065, 0.13, 0]}
        >
          <mesh position={[0, -0.07, 0]} castShadow>
            <cylinderGeometry args={[0.032, 0.04, 0.15, 6]} />
            <meshStandardMaterial color={shortsColor} roughness={0.82} />
          </mesh>
          <mesh position={[0, -0.15, -0.015]} castShadow>
            <boxGeometry args={[0.09, 0.04, 0.13]} />
            <meshStandardMaterial color="#29333A" roughness={0.78} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function MarionSquareSoccerLandmark() {
  const config = LANDMARK_BY_ID["marion-square-soccer"];
  const ballRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();
    if (ballRef.current) {
      ballRef.current.position.x = Math.sin(time * 1.1) * 1.7;
      ballRef.current.position.z = Math.cos(time * 0.83) * 1.65;
      ballRef.current.position.y = 0.25 + Math.abs(Math.sin(time * 2.2)) * 0.08;
      ballRef.current.rotation.set(time * 1.7, time * 2.2, time * 1.1);
    }
  });

  return (
    <LandmarkWrapper
      config={config}
      pinHeight={3.1}
      ringRadius={4.2}
      showRing={false}
    >
      {({ isActive, spotlightMode }) => (
        <group>
          <mesh position={[0, 0.08, 0]} receiveShadow>
            <boxGeometry args={[7.62, 0.05, 7.62]} />
            <meshStandardMaterial color="#DDD7C8" roughness={0.82} />
          </mesh>
          <mesh position={[0, 0.116, 0]} receiveShadow>
            <boxGeometry args={[7.38, 0.024, 7.38]} />
            <meshStandardMaterial color="#2F8C52" roughness={0.84} />
          </mesh>

          {[-2.95, -1.475, 0, 1.475, 2.95].map((x, index) => (
            <mesh key={`mow-${index}`} position={[x, 0.132, 0]}>
              <boxGeometry args={[1.476, 0.006, 7.34]} />
              <meshStandardMaterial
                color={index % 2 === 0 ? "#348F55" : "#3C9C5E"}
                roughness={0.82}
              />
            </mesh>
          ))}

          {(isActive || spotlightMode) && (
            <group position={[0, 0.15, 0]}>
              {[-3.65, 3.65].map((z) => (
                <mesh key={`highlight-end-${z}`} position={[0, 0, z]}>
                  <boxGeometry args={[7.48, 0.018, 0.1]} />
                  <meshBasicMaterial
                    color={config.accentColor}
                    transparent
                    opacity={0.92}
                  />
                </mesh>
              ))}
              {[-3.65, 3.65].map((x) => (
                <mesh key={`highlight-side-${x}`} position={[x, 0, 0]}>
                  <boxGeometry args={[0.1, 0.018, 7.48]} />
                  <meshBasicMaterial
                    color={config.accentColor}
                    transparent
                    opacity={0.92}
                  />
                </mesh>
              ))}
            </group>
          )}

          <mesh position={[0, 0.137, 0]}>
            <boxGeometry args={[7.32, 0.008, 0.025]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
          {[-3.61, 3.61].map((z) => (
            <mesh key={`end-${z}`} position={[0, 0.137, z]}>
              <boxGeometry args={[7.32, 0.008, 0.025]} />
              <meshBasicMaterial color="#FFFFFF" />
            </mesh>
          ))}
          {[-3.61, 3.61].map((x) => (
            <mesh key={`side-${x}`} position={[x, 0.137, 0]}>
              <boxGeometry args={[0.025, 0.008, 7.32]} />
              <meshBasicMaterial color="#FFFFFF" />
            </mesh>
          ))}

          <mesh
            position={[0, 0.143, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <ringGeometry args={[0.97, 1.01, 32]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
          <mesh
            position={[0, 0.144, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <circleGeometry args={[0.075, 16]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>

          {[-1, 1].map((end) => (
            <group key={`goal-${end}`} position={[0, 0.14, end * 3.58]}>
              <mesh position={[-0.9, 0.42, 0]} castShadow>
                <cylinderGeometry args={[0.035, 0.035, 0.84, 6]} />
                <meshStandardMaterial color="#FFFFFF" roughness={0.6} />
              </mesh>
              <mesh position={[0.9, 0.42, 0]} castShadow>
                <cylinderGeometry args={[0.035, 0.035, 0.84, 6]} />
                <meshStandardMaterial color="#FFFFFF" roughness={0.6} />
              </mesh>
              <mesh position={[0, 0.84, 0]} castShadow>
                <boxGeometry args={[1.86, 0.05, 0.05]} />
                <meshStandardMaterial color="#FFFFFF" roughness={0.6} />
              </mesh>
              <mesh position={[0, 0.42, end * 0.22]}>
                <boxGeometry args={[1.8, 0.8, 0.44]} />
                <meshBasicMaterial
                  color="#FFFFFF"
                  wireframe
                  transparent
                  opacity={0.48}
                />
              </mesh>
            </group>
          ))}

          {[-1, 1].map((end) => (
            <group key={`penalty-${end}`}>
              <mesh position={[0, 0.137, end * 2.47]}>
                <boxGeometry args={[3.05, 0.008, 0.025]} />
                <meshBasicMaterial color="#FFFFFF" />
              </mesh>
              {[-1.525, 1.525].map((x) => (
                <mesh
                  key={`penalty-side-${end}-${x}`}
                  position={[x, 0.137, end * 3.03]}
                >
                  <boxGeometry args={[0.025, 0.008, 1.14]} />
                  <meshBasicMaterial color="#FFFFFF" />
                </mesh>
              ))}
            </group>
          ))}

          <SoccerPlayer
            phase={0}
            laneX={-1.75}
            laneZ={-1.85}
            rangeX={0.75}
            rangeZ={0.9}
            shirtColor="#DB0007"
            sleeveColor="#FFFFFF"
            shortsColor="#FFFFFF"
          />
          <SoccerPlayer
            phase={2.1}
            laneX={-0.9}
            laneZ={0.2}
            rangeX={1.1}
            rangeZ={0.8}
            shirtColor="#DB0007"
            sleeveColor="#FFFFFF"
            shortsColor="#FFFFFF"
          />
          <SoccerPlayer
            phase={3.4}
            laneX={-1.65}
            laneZ={1.85}
            rangeX={0.8}
            rangeZ={0.85}
            shirtColor="#DB0007"
            sleeveColor="#FFFFFF"
            shortsColor="#FFFFFF"
          />
          <SoccerPlayer
            phase={1.1}
            laneX={1.75}
            laneZ={1.85}
            rangeX={0.75}
            rangeZ={0.9}
            shirtColor="#2F6F95"
            sleeveColor="#EAF4F8"
            shortsColor="#263B4B"
          />
          <SoccerPlayer
            phase={3.2}
            laneX={0.9}
            laneZ={-0.2}
            rangeX={1.1}
            rangeZ={0.8}
            shirtColor="#2F6F95"
            sleeveColor="#EAF4F8"
            shortsColor="#263B4B"
          />
          <SoccerPlayer
            phase={5.3}
            laneX={1.65}
            laneZ={-1.85}
            rangeX={0.8}
            rangeZ={0.85}
            shirtColor="#2F6F95"
            sleeveColor="#EAF4F8"
            shortsColor="#263B4B"
          />

          <group ref={ballRef} position={[0, 0.25, 0]}>
            <mesh
              geometry={SOCCER_BALL_GEOMETRIES.shell}
              castShadow
              receiveShadow
            >
              <meshStandardMaterial
                color="#171C21"
                roughness={0.82}
              />
            </mesh>
            <mesh
              geometry={SOCCER_BALL_GEOMETRIES.whitePanels}
              castShadow
              receiveShadow
            >
              <meshStandardMaterial color="#F8F8F5" roughness={0.68} />
            </mesh>
          </group>
        </group>
      )}
    </LandmarkWrapper>
  );
}
