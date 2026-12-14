"use client";

import { useEffect, useMemo, useRef } from "react";
import type { MutableRefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const RINK_LENGTH = 18;
const RINK_WIDTH = 10;
const PLAYER_COUNT = 5;
const PLAYER_START = 3.8;
const LAP_SECONDS = 7.1;
const PLAYER_STAGGER = 0.32;
const LIGHTS_UP_AT = 13.8;

type FanPosition = {
  x: number;
  y: number;
  z: number;
  phone: boolean;
  phase: number;
};

function createCrowd(): FanPosition[] {
  const fans: FanPosition[] = [];

  for (let row = 0; row < 5; row += 1) {
    const y = 0.72 + row * 0.62;
    for (let column = 0; column < 25; column += 1) {
      const x = -12 + column;
      fans.push({
        x,
        y,
        z: 6.25 + row * 0.58,
        phone: (column + row) % 3 === 0,
        phase: column * 0.37 + row,
      });
      fans.push({
        x,
        y,
        z: -6.25 - row * 0.58,
        phone: (column + row + 1) % 3 === 0,
        phase: column * 0.29 + row * 1.7,
      });
    }

    for (let column = 0; column < 9; column += 1) {
      const z = -4.4 + column * 1.1;
      fans.push({
        x: 10.3 + row * 0.62,
        y,
        z,
        phone: (column + row) % 3 === 1,
        phase: column * 0.43 + row * 1.4,
      });
      fans.push({
        x: -10.3 - row * 0.62,
        y,
        z,
        phone: (column + row + 1) % 3 === 1,
        phase: column * 0.31 + row * 1.2,
      });
    }
  }

  return fans;
}

function Crowd({ elapsed }: { elapsed: MutableRefObject<number> }) {
  const fans = useMemo(createCrowd, []);
  const bodyRef = useRef<THREE.InstancedMesh>(null);
  const headRef = useRef<THREE.InstancedMesh>(null);
  const phoneRef = useRef<THREE.InstancedMesh>(null);
  const phoneFans = useMemo(() => fans.filter((fan) => fan.phone), [fans]);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const phoneColor = useMemo(() => new THREE.Color(), []);

  useEffect(() => {
    const bodies = bodyRef.current;
    const heads = headRef.current;
    if (!bodies || !heads) return;

    fans.forEach((fan, index) => {
      dummy.position.set(fan.x, fan.y, fan.z);
      dummy.rotation.set(0, Math.atan2(-fan.x, -fan.z), 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      bodies.setMatrixAt(index, dummy.matrix);

      dummy.position.set(fan.x, fan.y + 0.3, fan.z);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      heads.setMatrixAt(index, dummy.matrix);
      const hue = 0.55 + ((index * 17) % 38) / 100;
      bodies.setColorAt(index, phoneColor.setHSL(hue, 0.32, 0.18 + (index % 4) * 0.035));
    });

    bodies.instanceMatrix.needsUpdate = true;
    heads.instanceMatrix.needsUpdate = true;
    if (bodies.instanceColor) bodies.instanceColor.needsUpdate = true;
  }, [dummy, fans, phoneColor]);

  useFrame(() => {
    const phones = phoneRef.current;
    if (!phones) return;

    phoneFans.forEach((fan, index) => {
      const wave = Math.sin(elapsed.current * 3.2 + fan.phase);
      dummy.position.set(
        fan.x + Math.sin(elapsed.current * 1.4 + fan.phase) * 0.06,
        fan.y + 0.6 + wave * 0.18,
        fan.z
      );
      dummy.rotation.set(0, Math.sin(elapsed.current * 2.2 + fan.phase) * 0.16, wave * 0.16);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      phones.setMatrixAt(index, dummy.matrix);

      const glow = elapsed.current < 1.5
        ? 0.04
        : 0.58 + (Math.sin(elapsed.current * 4 + fan.phase) + 1) * 0.18;
      phones.setColorAt(index, phoneColor.setRGB(glow * 0.72, glow * 0.92, glow));
    });
    phones.instanceMatrix.needsUpdate = true;
    if (phones.instanceColor) phones.instanceColor.needsUpdate = true;
  });

  return (
    <>
      <instancedMesh ref={bodyRef} args={[undefined, undefined, fans.length]} frustumCulled={false}>
        <capsuleGeometry args={[0.16, 0.28, 2, 5]} />
        <meshStandardMaterial roughness={0.9} />
      </instancedMesh>
      <instancedMesh ref={headRef} args={[undefined, undefined, fans.length]} frustumCulled={false}>
        <sphereGeometry args={[0.13, 7, 6]} />
        <meshStandardMaterial color="#111A29" roughness={1} />
      </instancedMesh>
      <instancedMesh ref={phoneRef} args={[undefined, undefined, phoneFans.length]} frustumCulled={false}>
        <boxGeometry args={[0.075, 0.13, 0.035]} />
        <meshBasicMaterial color="#D8F7FF" toneMapped={false} />
      </instancedMesh>
    </>
  );
}

function Skater({
  index,
  elapsed,
}: {
  index: number;
  elapsed: MutableRefObject<number>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const staggeredStart = PLAYER_START + index * PLAYER_STAGGER;

  useFrame(() => {
    const time = elapsed.current - staggeredStart;
    const group = groupRef.current;
    if (!group) return;

    group.visible = time >= 0;
    if (time < 0) return;

    const lap = Math.min(1, time / LAP_SECONDS);
    const angle = Math.PI / 2 - lap * Math.PI * 2 - index * 0.14;
    const circleX = Math.cos(angle) * 6.2;
    const circleZ = Math.sin(angle) * 3.0;
    const lineUp = THREE.MathUtils.smoothstep(time, LAP_SECONDS, LAP_SECONDS + 1.25);
    const lineX = (index - (PLAYER_COUNT - 1) / 2) * 0.86;

    group.position.set(
      THREE.MathUtils.lerp(circleX, lineX, lineUp),
      0.16 + Math.sin(time * 10) * 0.035 * (1 - lineUp),
      THREE.MathUtils.lerp(circleZ, 0.25, lineUp)
    );
    group.rotation.y = THREE.MathUtils.lerp(
      Math.PI + angle,
      0,
      lineUp
    );
  });

  const colors = index % 2 === 0
    ? { jersey: "#0B2D67", stripe: "#D7193F" }
    : { jersey: "#F4F7FC", stripe: "#D7193F" };

  return (
    <group ref={groupRef} visible={false}>
      <mesh position={[0, 0.72, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.23, 0.46, 9]} />
        <meshStandardMaterial color={colors.jersey} roughness={0.58} />
      </mesh>
      <mesh position={[0, 0.79, 0]}>
        <torusGeometry args={[0.205, 0.035, 6, 12]} />
        <meshStandardMaterial color={colors.stripe} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.99, 0]}>
        <sphereGeometry args={[0.17, 10, 8]} />
        <meshStandardMaterial color={colors.jersey} roughness={0.52} />
      </mesh>
      <mesh position={[0, 0.42, 0]}>
        <cylinderGeometry args={[0.17, 0.2, 0.18, 8]} />
        <meshStandardMaterial color="#101B32" roughness={0.72} />
      </mesh>
      {[-0.13, 0.13].map((x) => (
        <group key={x} position={[x, 0.23, 0]} rotation={[0, 0, x < 0 ? 0.2 : -0.2]}>
          <mesh>
            <boxGeometry args={[0.1, 0.36, 0.12]} />
            <meshStandardMaterial color="#19243A" roughness={0.8} />
          </mesh>
          <mesh position={[0, -0.17, -0.12]}>
            <boxGeometry args={[0.13, 0.07, 0.32]} />
            <meshStandardMaterial color="#111827" roughness={0.65} />
          </mesh>
        </group>
      ))}
      <mesh position={[0.3, 0.34, -0.34]} rotation={[0.1, 0, -0.8]}>
        <boxGeometry args={[0.055, 0.75, 0.055]} />
        <meshStandardMaterial color="#AAB7C7" metalness={0.5} roughness={0.45} />
      </mesh>
      <mesh position={[0.49, 0.015, -0.57]} rotation={[0, 0.1, 0]}>
        <boxGeometry args={[0.31, 0.045, 0.08]} />
        <meshStandardMaterial color="#121722" roughness={0.5} />
      </mesh>
    </group>
  );
}

export function RinkExperience() {
  const { camera, size } = useThree();
  const elapsed = useRef(0);
  const startedAt = useRef<number | null>(null);
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const overheadRef = useRef<THREE.DirectionalLight>(null);
  const beamRefs = useRef<(THREE.Mesh | null)[]>([]);
  const beamMaterialRefs = useRef<(THREE.MeshBasicMaterial | null)[]>([]);
  const spotlightRefs = useRef<(THREE.SpotLight | null)[]>([]);
  const phoneSignal = elapsed;

  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height);
    const distance = aspect < 0.9 ? 37 : 30;
    camera.position.set(0, distance * 0.62, distance);
    camera.lookAt(0, 1, 0);
    camera.near = 0.1;
    camera.far = 160;
    camera.updateProjectionMatrix();
  }, [camera, size.height, size.width]);

  useFrame(({ clock }) => {
    if (startedAt.current === null) startedAt.current = clock.elapsedTime;
    const time = Math.max(0, clock.elapsedTime - startedAt.current);
    elapsed.current = time;

    const blackout = THREE.MathUtils.smoothstep(time, 0.2, 1.5);
    const houseLights = THREE.MathUtils.smoothstep(time, LIGHTS_UP_AT, LIGHTS_UP_AT + 2.1);
    if (ambientRef.current) ambientRef.current.intensity = 0.035 + houseLights * 0.42;
    if (overheadRef.current) overheadRef.current.intensity = 0.08 + houseLights * 0.34;

    beamRefs.current.forEach((beam, index) => {
      const material = beamMaterialRefs.current[index];
      const spotlight = spotlightRefs.current[index];
      if (!beam || !material || !spotlight) return;

      const ignition = THREE.MathUtils.smoothstep(time, 1.3 + index * 0.12, 2.7 + index * 0.12);
      const sweep = 0.78 + Math.sin(time * 1.25 + index * 1.1) * 0.16;
      const reveal = Math.max(ignition, houseLights * 0.8);
      material.opacity = blackout * reveal * sweep * 0.105;
      spotlight.intensity = blackout * reveal * sweep * 74;
      beam.rotation.z = Math.sin(time * 0.45 + index) * 0.04;
    });
  });

  const beamXs = [-10, -5, 0, 5, 10];
  const standRows = [0, 1, 2, 3, 4];

  return (
    <>
      <color attach="background" args={["#050914"]} />
      <fog attach="fog" args={["#050914", 42, 105]} />
      <ambientLight ref={ambientRef} intensity={0.035} color="#9CB6D8" />
      <directionalLight ref={overheadRef} position={[-8, 24, 10]} intensity={0.08} color="#D8E9FF" />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.42, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#080D19" roughness={0.98} />
      </mesh>

      {standRows.map((row) => (
        <group key={row}>
          <mesh position={[0, 0.38 + row * 0.64, 7.0 + row * 0.58]}>
            <boxGeometry args={[27, 0.58, 1.45]} />
            <meshStandardMaterial color={row % 2 ? "#111B2B" : "#172337"} roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.38 + row * 0.64, -7.0 - row * 0.58]}>
            <boxGeometry args={[27, 0.58, 1.45]} />
            <meshStandardMaterial color={row % 2 ? "#111B2B" : "#172337"} roughness={0.9} />
          </mesh>
          <mesh position={[11.1 + row * 0.62, 0.38 + row * 0.64, 0]}>
            <boxGeometry args={[1.45, 0.58, 12]} />
            <meshStandardMaterial color={row % 2 ? "#111B2B" : "#172337"} roughness={0.9} />
          </mesh>
          <mesh position={[-11.1 - row * 0.62, 0.38 + row * 0.64, 0]}>
            <boxGeometry args={[1.45, 0.58, 12]} />
            <meshStandardMaterial color={row % 2 ? "#111B2B" : "#172337"} roughness={0.9} />
          </mesh>
        </group>
      ))}

      <Crowd elapsed={phoneSignal} />

      <mesh position={[0, -0.02, 0]} receiveShadow>
        <boxGeometry args={[19.1, 0.72, 11.1]} />
        <meshStandardMaterial color="#152238" roughness={0.68} metalness={0.18} />
      </mesh>
      <mesh position={[0, 0.36, 0]}>
        <boxGeometry args={[18.5, 0.34, 10.5]} />
        <meshStandardMaterial color="#F1F8FB" emissive="#80B9D2" emissiveIntensity={0.08} roughness={0.27} />
      </mesh>

      <mesh position={[0, 0.545, 0]}>
        <boxGeometry args={[17.8, 0.018, 9.8]} />
        <meshStandardMaterial color="#D7EEF6" emissive="#A7D7E8" emissiveIntensity={0.12} roughness={0.24} />
      </mesh>
      <mesh position={[0, 0.56, 0]}>
        <boxGeometry args={[0.1, 0.012, 9.7]} />
        <meshBasicMaterial color="#D7263D" />
      </mesh>
      {[-4.35, 4.35].map((x) => (
        <mesh key={x} position={[x, 0.56, 0]}>
          <boxGeometry args={[0.075, 0.012, 9.7]} />
          <meshBasicMaterial color="#2064B0" />
        </mesh>
      ))}
      {[-7.05, 7.05].map((x) => (
        <mesh key={x} position={[x, 0.56, 0]}>
          <boxGeometry args={[0.055, 0.012, 9.7]} />
          <meshBasicMaterial color="#D7263D" />
        </mesh>
      ))}
      <mesh position={[0, 0.57, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.72, 0.78, 40]} />
        <meshBasicMaterial color="#2565B3" />
      </mesh>
      {[-5.65, 5.65].map((x) => (
        <group key={x}>
          <mesh position={[x, 0.57, -2.35]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.66, 0.72, 32]} />
            <meshBasicMaterial color="#D7263D" />
          </mesh>
          <mesh position={[x, 0.57, 2.35]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.66, 0.72, 32]} />
            <meshBasicMaterial color="#D7263D" />
          </mesh>
        </group>
      ))}

      {[-7.3, 7.3].map((x) => (
        <group key={x}>
          <mesh position={[x, 0.68, 0]}>
            <boxGeometry args={[0.18, 0.26, 1.45]} />
            <meshStandardMaterial color="#D7263D" roughness={0.38} />
          </mesh>
          <mesh position={[x, 0.8, 0]}>
            <boxGeometry args={[0.2, 0.025, 1.5]} />
            <meshStandardMaterial color="#F2F6FC" roughness={0.5} />
          </mesh>
        </group>
      ))}

      {beamXs.map((x, index) => (
        <group key={x}>
          <spotLight
            ref={(light) => { spotlightRefs.current[index] = light; }}
            position={[x, 17, -1]}
            angle={0.34}
            penumbra={0.65}
            distance={32}
            decay={1.4}
            intensity={0}
            color={index % 2 ? "#D5E9FF" : "#FFFFFF"}
          />
          <mesh
            ref={(beam) => { beamRefs.current[index] = beam; }}
            position={[x, 9, -1]}
            rotation={[Math.PI, 0, 0]}
          >
            <coneGeometry args={[2.6, 16, 24, 1, true]} />
            <meshBasicMaterial
              ref={(material) => { beamMaterialRefs.current[index] = material; }}
              color="#C8E6FF"
              transparent
              opacity={0}
              side={THREE.DoubleSide}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
              toneMapped={false}
            />
          </mesh>
        </group>
      ))}

      <group position={[0, 13.7, -1]}>
        <mesh>
          <boxGeometry args={[5.4, 1.1, 1.6]} />
          <meshStandardMaterial color="#0C1C3A" emissive="#0D2C5D" emissiveIntensity={0.55} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0, 0.83]}>
          <boxGeometry args={[4.8, 0.74, 0.035]} />
          <meshBasicMaterial color="#153B73" />
        </mesh>
      </group>

      {Array.from({ length: PLAYER_COUNT }, (_, index) => (
        <Skater key={index} index={index} elapsed={elapsed} />
      ))}
    </>
  );
}

export default RinkExperience;
