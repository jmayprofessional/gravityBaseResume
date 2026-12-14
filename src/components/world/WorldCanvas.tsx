"use client";

import React, { Component, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { DEFAULT_CAMERA } from "@/data/worldData";
import { useWorldStore } from "@/store/worldStore";
import { IslandTerrain } from "./IslandTerrain";
import { CharlestonBridges } from "./CharlestonBridges";
import { AmbientLife } from "./AmbientLife";
import { CameraRig } from "./CameraRig";
import { CloudLoader } from "./CloudLoader";
import { AmbientAudio } from "./AmbientAudio";
import { LandmarksGroup } from "@/components/landmarks/LandmarksGroup";
import { RinkExperience } from "./RinkExperience";

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; onErrorFallback: () => void },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onErrorFallback();
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

function SceneLighting() {
  const timeOfDay = useWorldStore((s) => s.timeOfDay);
  const spotlightMode = useWorldStore((s) => s.spotlightMode);
  const isSunset = timeOfDay === "sunset";

  const dim = spotlightMode ? 0.54 : 1.0;

  const skyHex = spotlightMode
    ? isSunset
      ? "#9E8098"
      : "#8FAEC4"
    : isSunset
      ? "#F8C9A5"
      : "#EAF5F8";

  return (
    <>
      <color attach="background" args={[skyHex]} />
      <fog attach="fog" args={[skyHex, 118, 255]} />

      <ambientLight
        intensity={(isSunset ? 0.65 : 0.78) * dim}
        color={isSunset ? "#FFD7B8" : "#FFFFFF"}
      />
      <hemisphereLight
        args={[
          isSunset ? "#FFE0B5" : "#F4FAFC",
          isSunset ? "#7A5B6B" : "#5D8A76",
          (isSunset ? 0.62 : 0.55) * dim,
        ]}
      />
      <directionalLight
        position={isSunset ? [42, 18, 28] : [36, 46, 32]}
        intensity={(isSunset ? 1.85 : 1.38) * dim}
        color={isSunset ? "#FFB478" : "#FFFBF0"}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={5}
        shadow-camera-far={160}
        shadow-camera-left={-48}
        shadow-camera-right={48}
        shadow-camera-top={48}
        shadow-camera-bottom={-48}
        shadow-bias={-0.0004}
      />
      <directionalLight
        position={[-28, 22, -24]}
        intensity={(isSunset ? 0.42 : 0.36) * dim}
        color={isSunset ? "#B994C2" : "#D6EFF7"}
      />
    </>
  );
}

export function WorldCanvas() {
  const rinkMode = useWorldStore((s) => s.rinkMode);
  const viewMode = useWorldStore((s) => s.viewMode);
  const setViewMode = useWorldStore((s) => s.setViewMode);
  const setSelectedLandmark = useWorldStore((s) => s.setSelectedLandmark);
  const setDirectoryOpen = useWorldStore((s) => s.setDirectoryOpen);

  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      if (!gl) {
        setWebglReady(false);
        setViewMode("atlas");
      }
    } catch {
      setWebglReady(false);
      setViewMode("atlas");
    }
  }, [setViewMode]);

  return (
    <div className="relative h-full w-full select-none">
      {webglReady && (
        <WebGLErrorBoundary onErrorFallback={() => setViewMode("atlas")}>
          <Canvas
            shadows="percentage"
            dpr={[1, 2]}
            frameloop={viewMode === "3d" ? "always" : "never"}
            camera={{
              position: DEFAULT_CAMERA.position,
              fov: 28,
              near: 0.5,
              far: 340,
            }}
            gl={{ antialias: true, powerPreference: "high-performance" }}
            onPointerMissed={() => {
              setSelectedLandmark(null);
              setDirectoryOpen(false);
            }}
          >
            {rinkMode ? (
              <RinkExperience />
            ) : (
              <>
                <SceneLighting />
                <IslandTerrain />
                <CharlestonBridges />
                <LandmarksGroup />
                <AmbientLife />
                <CameraRig />
              </>
            )}
          </Canvas>
        </WebGLErrorBoundary>
      )}
      <CloudLoader />
      <AmbientAudio />
    </div>
  );
}

export default WorldCanvas;
