"use client";

import { useState } from "react";
import { Html } from "@react-three/drei";
import { useWorldStore } from "@/store/worldStore";

/**
 * Connects the 3 Charleston landmasses across the Cooper River channels:
 * - East Channel (x = +15.0 .. +25.2, z = -5.5): Arthur Ravenel Jr. Bridge (Downtown <-> Mount Pleasant)
 * - West Channel (x = -25.2 .. -15.0, z = +5.5): Don Holt Bridge (Daniel Island <-> Downtown)
 */
export function CharlestonBridges() {
  const timeOfDay = useWorldStore((s) => s.timeOfDay);
  const selectedLandmark = useWorldStore((s) => s.selectedLandmark);
  const activeModal = useWorldStore((s) => s.activeModal);
  const viewMode = useWorldStore((s) => s.viewMode);
  const hasEntered = useWorldStore((s) => s.hasEntered);

  const [hoveredBridge, setHoveredBridge] = useState<
    "ravenel" | "don-holt" | "cooper-di" | "sullivans" | "iop" | null
  >(null);

  const isSunset = timeOfDay === "sunset";
  const canShowPin =
    selectedLandmark === null &&
    activeModal === null &&
    viewMode === "3d" &&
    hasEntered;

  const renderRavenelTower = (towerX: number, key: string) => {
    const legSpanZ = 1.54;
    const deckY = 1.56;
    const apexY = 9.4;
    const cablesPerSide = 4;

    return (
      <group key={key} position={[towerX, 0, 0]}>
        {/* Underwater / waterline concrete pier base */}
        <mesh position={[0, -0.62, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.05, 1.4, 3.7]} />
          <meshStandardMaterial color="#D6CFC2" roughness={0.85} />
        </mesh>

        {/* Lower inclined legs flaring pier -> deck */}
        {[-1, 1].map((side) => (
          <mesh
            key={`low-${side}`}
            position={[0, 0.78, side * 1.32]}
            rotation={[-side * 0.16, 0, 0]}
            castShadow
          >
            <boxGeometry args={[0.46, 2.15, 0.36]} />
            <meshStandardMaterial color="#EDE8DC" roughness={0.75} />
          </mesh>
        ))}

        {/* Horizontal deck crossbeam */}
        <mesh position={[0, deckY - 0.22, 0]} castShadow>
          <boxGeometry args={[0.52, 0.36, 3.3]} />
          <meshStandardMaterial color="#E2DDD1" roughness={0.78} />
        </mesh>

        {/* Upper diamond legs tapering INWARD to closed apex */}
        {[-1, 1].map((side) => (
          <mesh
            key={`up-${side}`}
            position={[0, 5.45, side * 0.8]}
            rotation={[side * 0.185, 0, 0]}
            castShadow
          >
            <boxGeometry args={[0.42, 7.9, 0.32]} />
            <meshStandardMaterial color="#F3EFE6" roughness={0.74} />
          </mesh>
        ))}

        {/* Upper collar tie-beam */}
        <mesh position={[0, 6.95, 0]} castShadow>
          <boxGeometry args={[0.36, 0.28, 1.0]} />
          <meshStandardMaterial color="#E2DDD1" roughness={0.78} />
        </mesh>

        {/* Closed Diamond Apex Spire Cap */}
        <mesh position={[0, apexY - 0.08, 0]} castShadow>
          <boxGeometry args={[0.42, 0.95, 0.44]} />
          <meshStandardMaterial color="#F7F4EC" roughness={0.7} />
        </mesh>
        <mesh position={[0, apexY + 0.48, 0]}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshStandardMaterial
            color="#EB5E47"
            emissive="#EB5E47"
            emissiveIntensity={isSunset ? 2.4 : 0.9}
          />
        </mesh>

        {/* Signature Harp Stay Cables */}
        {[-1, 1].map((xDir) =>
          [-1, 1].map((zSide) =>
            Array.from({ length: cablesPerSide }).map((_, idx) => {
              const t = (idx + 1) / cablesPerSide;
              const anchorY = 6.2 + t * 2.55;
              const anchorZ = zSide * (0.6 - t * 0.46);
              const deckX = xDir * (0.7 + idx * 0.56);
              const deckZ = zSide * (legSpanZ - 0.22);
              const dx = deckX;
              const dy = deckY - anchorY;
              const dz = deckZ - anchorZ;
              const len = Math.sqrt(dx * dx + dy * dy + dz * dz);
              const midX = dx / 2;
              const midY = (anchorY + deckY) / 2;
              const midZ = (anchorZ + deckZ) / 2;
              const rotZ = Math.atan2(dx, -dy);
              const rotX = Math.atan2(dz, Math.sqrt(dx * dx + dy * dy));

              return (
                <mesh
                  key={`cable-${xDir}-${zSide}-${idx}`}
                  position={[midX, midY, midZ]}
                  rotation={[rotX, 0, rotZ]}
                >
                  <cylinderGeometry args={[0.018, 0.018, len, 5]} />
                  <meshStandardMaterial
                    color="#FAF7F0"
                    emissive="#FFF4CC"
                    emissiveIntensity={isSunset ? 0.35 : 0.08}
                    roughness={0.45}
                  />
                </mesh>
              );
            })
          )
        )}
      </group>
    );
  };

  // Don Holt steel through-truss bay geometry spanning x = +16.6 to +23.4
  const renderDonHoltTruss = () => {
    const startX = 16.6;
    const endX = 23.4;
    const bays = 5;
    const bayWidth = (endX - startX) / bays;
    const deckY = 1.38;
    const nodeHeights = [1.9, 3.15, 4.0, 4.0, 3.15, 1.9];

    return (
      <group>
        {[startX, endX].map((px, idx) => (
          <group key={`dh-pier-${idx}`} position={[px, 0, 0]}>
            <mesh position={[0, -0.55, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.92, 1.45, 3.1]} />
              <meshStandardMaterial color="#CFC8BA" roughness={0.85} />
            </mesh>
            <mesh position={[0, 0.68, 0]} castShadow>
              <boxGeometry args={[0.72, 1.2, 2.75]} />
              <meshStandardMaterial color="#DED8CB" roughness={0.82} />
            </mesh>
          </group>
        ))}

        {[-1.08, 1.08].map((zEdge, sideIdx) => (
          <group key={`truss-side-${sideIdx}`} position={[0, 0, zEdge]}>
            {nodeHeights.map((h, i) => {
              const x = startX + i * bayWidth;
              return (
                <group key={`node-${i}`}>
                  <mesh position={[x, deckY + h / 2, 0]} castShadow>
                    <boxGeometry args={[0.12, h, 0.12]} />
                    <meshStandardMaterial
                      color="#587088"
                      roughness={0.55}
                      metalness={0.25}
                    />
                  </mesh>

                  {sideIdx === 0 && (
                    <mesh position={[x, deckY + h, 1.08]} castShadow>
                      <boxGeometry args={[0.12, 0.12, 2.26]} />
                      <meshStandardMaterial
                        color="#68829B"
                        roughness={0.55}
                        metalness={0.25}
                      />
                    </mesh>
                  )}

                  {i < bays && (() => {
                    const nextX = x + bayWidth;
                    const nextH = nodeHeights[i + 1];
                    const midX = (x + nextX) / 2;
                    const midTopY = deckY + (h + nextH) / 2;
                    const dx = nextX - x;
                    const dy = nextH - h;
                    const topLen = Math.hypot(dx, dy);
                    const topAngle = Math.atan2(dy, dx);

                    const diagY1 = i < bays / 2 ? deckY : deckY + h;
                    const diagY2 = i < bays / 2 ? deckY + nextH : deckY;
                    const diagMidY = (diagY1 + diagY2) / 2;
                    const diagDy = diagY2 - diagY1;
                    const diagLen = Math.hypot(dx, diagDy);
                    const diagAngle = Math.atan2(diagDy, dx);

                    return (
                      <group>
                        <mesh
                          position={[midX, midTopY, 0]}
                          rotation={[0, 0, topAngle]}
                          castShadow
                        >
                          <boxGeometry args={[topLen + 0.08, 0.14, 0.14]} />
                          <meshStandardMaterial
                            color="#4F667D"
                            roughness={0.55}
                            metalness={0.28}
                          />
                        </mesh>
                        <mesh
                          position={[midX, diagMidY, 0]}
                          rotation={[0, 0, diagAngle]}
                          castShadow
                        >
                          <boxGeometry args={[diagLen, 0.09, 0.09]} />
                          <meshStandardMaterial
                            color="#6E88A0"
                            roughness={0.58}
                            metalness={0.22}
                          />
                        </mesh>
                      </group>
                    );
                  })()}
                </group>
              );
            })}
          </group>
        ))}
      </group>
    );
  };

  return (
    <group>
      {/* ============================================================
          EAST CHANNEL: Arthur Ravenel Jr. Bridge (Downtown <-> Mount Pleasant, z = -5.5)
         ============================================================ */}
      <group
        position={[0, 0, -5.5]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredBridge("ravenel");
        }}
        onPointerOut={() => setHoveredBridge(null)}
      >
        {/* Downtown West ramp (x=14.8..17.2) */}
        <mesh
          position={[16.0, 0.78, 0]}
          rotation={[0, 0, 0.56]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[2.9, 0.24, 2.65]} />
          <meshStandardMaterial color="#F1ECE1" roughness={0.8} />
        </mesh>

        {/* Elevated cable-stayed deck across Cooper River (x=17.2..23.0) */}
        <mesh position={[20.1, 1.54, 0]} castShadow receiveShadow>
          <boxGeometry args={[6.2, 0.24, 2.65]} />
          <meshStandardMaterial color="#F6F3EA" roughness={0.78} />
        </mesh>

        {/* Mount Pleasant East ramp (x=23.0..25.4) */}
        <mesh
          position={[24.2, 0.78, 0]}
          rotation={[0, 0, -0.56]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[2.9, 0.24, 2.65]} />
          <meshStandardMaterial color="#F1ECE1" roughness={0.8} />
        </mesh>

        {/* Center divider & guardrails */}
        <mesh position={[20.1, 1.72, 0]}>
          <boxGeometry args={[6.1, 0.12, 0.14]} />
          <meshStandardMaterial color="#D8D2C5" roughness={0.82} />
        </mesh>
        {[-1.25, 1.25].map((zRail, idx) => (
          <mesh key={`r-rail-${idx}`} position={[20.1, 1.74, zRail]}>
            <boxGeometry args={[6.1, 0.14, 0.07]} />
            <meshStandardMaterial color="#E6E1D5" roughness={0.78} />
          </mesh>
        ))}

        {/* Sunset glowing deck lamps */}
        {[18.0, 20.1, 22.2].map((lx, idx) => (
          <group key={`r-lamp-${idx}`} position={[lx, 1.68, 0]}>
            <mesh position={[0, 0.38, 0]}>
              <cylinderGeometry args={[0.025, 0.03, 0.76, 6]} />
              <meshStandardMaterial color="#4A5A58" roughness={0.5} />
            </mesh>
            <mesh position={[0, 0.78, 0]}>
              <sphereGeometry args={[0.08, 8, 8]} />
              <meshStandardMaterial
                color="#FFF4CC"
                emissive="#FFE08A"
                emissiveIntensity={isSunset ? 2.2 : 0.35}
              />
            </mesh>
          </group>
        ))}

        {/* Dual Iconic Diamond Cable-Stayed Towers */}
        {renderRavenelTower(18.0, "ravenel-tower-west")}
        {renderRavenelTower(22.2, "ravenel-tower-east")}

        {hoveredBridge === "ravenel" && canShowPin && (
          <Html
            position={[20.1, 10.6, 0]}
            center
            zIndexRange={[10, 0]}
            style={{ pointerEvents: "none" }}
          >
            <div className="whitespace-nowrap rounded-full border border-white/80 bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#1C2B29] shadow-lg backdrop-blur-md">
              Arthur Ravenel Jr. Bridge · Downtown ↔ Mount Pleasant
            </div>
          </Html>
        )}
      </group>

      {/* ============================================================
          UPPER CHANNEL: Don Holt Bridge (Upper Peninsula <-> Daniel Island, z = -27.3)
         ============================================================ */}
      <group
        position={[0, 0, -27.3]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredBridge("don-holt");
        }}
        onPointerOut={() => setHoveredBridge(null)}
      >
        {/* Downtown Upper Peninsula West ramp (x=15.0..17.2) */}
        <mesh
          position={[16.0, 0.68, 0]}
          rotation={[0, 0, 0.52]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[2.7, 0.24, 2.3]} />
          <meshStandardMaterial color="#EFEAE0" roughness={0.8} />
        </mesh>

        {/* Elevated roadway deck through the steel truss (x=17.0..23.0) */}
        <mesh position={[20.0, 1.36, 0]} castShadow receiveShadow>
          <boxGeometry args={[6.5, 0.24, 2.3]} />
          <meshStandardMaterial color="#F6F3EA" roughness={0.78} />
        </mesh>

        {/* Daniel Island East ramp (x=23.0..25.0) */}
        <mesh
          position={[24.0, 0.68, 0]}
          rotation={[0, 0, -0.52]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[2.7, 0.24, 2.3]} />
          <meshStandardMaterial color="#EFEAE0" roughness={0.8} />
        </mesh>

        <mesh position={[20.0, 1.54, 0]}>
          <boxGeometry args={[6.3, 0.12, 0.12]} />
          <meshStandardMaterial color="#D8D2C5" roughness={0.82} />
        </mesh>

        {renderDonHoltTruss()}

        {[18.0, 20.0, 22.0].map((lx, idx) => (
          <group key={`dh-lamp-${idx}`} position={[lx, 1.52, 0]}>
            <mesh position={[0, 0.36, 0]}>
              <cylinderGeometry args={[0.025, 0.03, 0.72, 6]} />
              <meshStandardMaterial color="#4F667D" roughness={0.5} />
            </mesh>
            <mesh position={[0, 0.75, 0]}>
              <sphereGeometry args={[0.075, 8, 8]} />
              <meshStandardMaterial
                color="#FFF4CC"
                emissive="#FFE08A"
                emissiveIntensity={isSunset ? 2.2 : 0.35}
              />
            </mesh>
          </group>
        ))}

        {hoveredBridge === "don-holt" && canShowPin && (
          <Html
            position={[20.0, 6.4, 0]}
            center
            zIndexRange={[10, 0]}
            style={{ pointerEvents: "none" }}
          >
            <div className="whitespace-nowrap rounded-full border border-white/80 bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#1C2B29] shadow-lg backdrop-blur-md">
              Don Holt Bridge (I-526) · Downtown Peninsula ↔ Daniel Island
            </div>
          </Html>
        )}
      </group>

      {/* ============================================================
          NORTH OF MOUNT PLEASANT: Cooper / Wando River Bridge (x = 35.0, z = -18.8..-14.8)
         ============================================================ */}
      <group
        position={[35.0, 0, -16.8]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredBridge("cooper-di");
        }}
        onPointerOut={() => setHoveredBridge(null)}
      >
        <mesh position={[0, 0.56, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.82, 0.2, 3.6]} />
          <meshStandardMaterial color="#F6F3EA" roughness={0.78} />
        </mesh>
        <mesh position={[0, 0.28, -1.8]} rotation={[0.36, 0, 0]} castShadow>
          <boxGeometry args={[1.82, 0.18, 1.2]} />
          <meshStandardMaterial color="#EFEAE0" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.28, 1.8]} rotation={[-0.36, 0, 0]} castShadow>
          <boxGeometry args={[1.82, 0.18, 1.2]} />
          <meshStandardMaterial color="#EFEAE0" roughness={0.8} />
        </mesh>
        {[-1.0, 1.0].map((pz, idx) => (
          <mesh key={idx} position={[0, -0.25, pz]} castShadow>
            <boxGeometry args={[1.5, 1.45, 0.36]} />
            <meshStandardMaterial color="#DDD7C8" roughness={0.84} />
          </mesh>
        ))}
        {/* Sleek purple/indigo-slate side arches matching I-526 Wando span */}
        {[-0.84, 0.84].map((rx, idx) => (
          <mesh key={idx} position={[rx, 0.78, 0]} castShadow>
            <boxGeometry args={[0.1, 0.32, 3.5]} />
            <meshStandardMaterial color="#5465B8" roughness={0.55} />
          </mesh>
        ))}

        {hoveredBridge === "cooper-di" && canShowPin && (
          <Html
            position={[0, 2.1, 0]}
            center
            zIndexRange={[10, 0]}
            style={{ pointerEvents: "none" }}
          >
            <div className="whitespace-nowrap rounded-full border border-white/80 bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#1C2B29] shadow-lg backdrop-blur-md">
              Cooper River Bridge (I-526) · Daniel Island ↔ Mount Pleasant
            </div>
          </Html>
        )}
      </group>

      {/* ============================================================
          SOUTH OF MOUNT PLEASANT: Sullivan's Island Bridge (x = 26.0, z = 8.0..12.2)
         ============================================================ */}
      <group
        position={[26.0, 0, 10.1]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredBridge("sullivans");
        }}
        onPointerOut={() => setHoveredBridge(null)}
      >
        {/* Deck */}
        <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.68, 0.18, 4.4]} />
          <meshStandardMaterial color="#F6F3EA" roughness={0.78} />
        </mesh>
        {/* North & South Approach Ramps */}
        <mesh position={[0, 0.16, -2.0]} rotation={[0.25, 0, 0]} castShadow>
          <boxGeometry args={[1.68, 0.16, 1.0]} />
          <meshStandardMaterial color="#EFEAE0" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.16, 2.0]} rotation={[-0.25, 0, 0]} castShadow>
          <boxGeometry args={[1.68, 0.16, 1.0]} />
          <meshStandardMaterial color="#EFEAE0" roughness={0.8} />
        </mesh>
        {/* Center Swing-Pier & Coastal Pilings */}
        <mesh position={[0, -0.35, 0]} castShadow>
          <cylinderGeometry args={[0.42, 0.48, 1.25, 10]} />
          <meshStandardMaterial color="#D6CFC2" roughness={0.84} />
        </mesh>
        {/* Side Steel Truss Rails */}
        {[-0.78, 0.78].map((rx, idx) => (
          <mesh key={idx} position={[rx, 0.62, 0]} castShadow>
            <boxGeometry args={[0.1, 0.42, 3.6]} />
            <meshStandardMaterial color="#587088" roughness={0.55} />
          </mesh>
        ))}

        {hoveredBridge === "sullivans" && canShowPin && (
          <Html
            position={[0, 1.8, 0]}
            center
            zIndexRange={[10, 0]}
            style={{ pointerEvents: "none" }}
          >
            <div className="whitespace-nowrap rounded-full border border-white/80 bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#1C2B29] shadow-lg backdrop-blur-md">
              Ben Sawyer Bridge · Mount Pleasant ↔ Sullivan&apos;s Island
            </div>
          </Html>
        )}
      </group>

      {/* ============================================================
          SOUTH OF MOUNT PLEASANT: IOP Connector Bridge (x = 35.0, z = 8.0..12.2)
         ============================================================ */}
      <group
        position={[35.0, 0, 10.1]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredBridge("iop");
        }}
        onPointerOut={() => setHoveredBridge(null)}
      >
        <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.68, 0.18, 4.4]} />
          <meshStandardMaterial color="#F6F3EA" roughness={0.78} />
        </mesh>
        <mesh position={[0, 0.2, -2.0]} rotation={[0.3, 0, 0]} castShadow>
          <boxGeometry args={[1.68, 0.16, 1.05]} />
          <meshStandardMaterial color="#EFEAE0" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.2, 2.0]} rotation={[-0.3, 0, 0]} castShadow>
          <boxGeometry args={[1.68, 0.16, 1.05]} />
          <meshStandardMaterial color="#EFEAE0" roughness={0.8} />
        </mesh>
        {[-1.1, 1.1].map((pz, idx) => (
          <mesh key={idx} position={[0, -0.3, pz]} castShadow>
            <boxGeometry args={[1.45, 1.3, 0.36]} />
            <meshStandardMaterial color="#DDD7C8" roughness={0.84} />
          </mesh>
        ))}
        {[-0.78, 0.78].map((rx, idx) => (
          <mesh key={idx} position={[rx, 0.58, 0]} castShadow>
            <boxGeometry args={[0.08, 0.16, 4.2]} />
            <meshStandardMaterial color="#E2DDD1" roughness={0.78} />
          </mesh>
        ))}

        {hoveredBridge === "iop" && canShowPin && (
          <Html
            position={[0, 1.8, 0]}
            center
            zIndexRange={[10, 0]}
            style={{ pointerEvents: "none" }}
          >
            <div className="whitespace-nowrap rounded-full border border-white/80 bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#1C2B29] shadow-lg backdrop-blur-md">
              IOP Connector · Mount Pleasant ↔ Isle of Palms
            </div>
          </Html>
        )}
      </group>

      {/* Small Breach Inlet Bridge connecting Sullivan's Island <-> IOP */}
      <group position={[30.4, 0, 15.6]}>
        <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.8, 0.16, 1.35]} />
          <meshStandardMaterial color="#D9B68C" roughness={0.82} />
        </mesh>
        {[-0.6, 0.6].map((rz, idx) => (
          <mesh key={idx} position={[0, 0.44, rz]} castShadow>
            <boxGeometry args={[2.7, 0.12, 0.08]} />
            <meshStandardMaterial color="#8E6747" roughness={0.82} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
